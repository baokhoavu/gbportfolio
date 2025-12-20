function Ew(t, r) {
	for (var i = 0; i < r.length; i++) {
		const s = r[i];
		if (typeof s != "string" && !Array.isArray(s)) {
			for (const l in s)
				if (l !== "default" && !(l in t)) {
					const u = Object.getOwnPropertyDescriptor(s, l);
					u &&
						Object.defineProperty(
							t,
							l,
							u.get ? u : { enumerable: !0, get: () => s[l] },
						);
				}
		}
	}
	return Object.freeze(
		Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
	);
}
(function () {
	const r = document.createElement("link").relList;
	if (r && r.supports && r.supports("modulepreload")) return;
	for (const l of document.querySelectorAll('link[rel="modulepreload"]')) s(l);
	new MutationObserver((l) => {
		for (const u of l)
			if (u.type === "childList")
				for (const c of u.addedNodes)
					c.tagName === "LINK" && c.rel === "modulepreload" && s(c);
	}).observe(document, { childList: !0, subtree: !0 });
	function i(l) {
		const u = {};
		return (
			l.integrity && (u.integrity = l.integrity),
			l.referrerPolicy && (u.referrerPolicy = l.referrerPolicy),
			l.crossOrigin === "use-credentials"
				? (u.credentials = "include")
				: l.crossOrigin === "anonymous"
					? (u.credentials = "omit")
					: (u.credentials = "same-origin"),
			u
		);
	}
	function s(l) {
		if (l.ep) return;
		l.ep = !0;
		const u = i(l);
		fetch(l.href, u);
	}
})();
function kn(t) {
	return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")
		? t.default
		: t;
}
var _u = { exports: {} },
	ro = {},
	Ou = { exports: {} },
	ve = {};
var Dp;
function Pw() {
	if (Dp) return ve;
	Dp = 1;
	var t = Symbol.for("react.element"),
		r = Symbol.for("react.portal"),
		i = Symbol.for("react.fragment"),
		s = Symbol.for("react.strict_mode"),
		l = Symbol.for("react.profiler"),
		u = Symbol.for("react.provider"),
		c = Symbol.for("react.context"),
		d = Symbol.for("react.forward_ref"),
		h = Symbol.for("react.suspense"),
		m = Symbol.for("react.memo"),
		g = Symbol.for("react.lazy"),
		y = Symbol.iterator;
	function w(E) {
		return E === null || typeof E != "object"
			? null
			: ((E = (y && E[y]) || E["@@iterator"]),
				typeof E == "function" ? E : null);
	}
	var S = {
			isMounted: function () {
				return !1;
			},
			enqueueForceUpdate: function () {},
			enqueueReplaceState: function () {},
			enqueueSetState: function () {},
		},
		b = Object.assign,
		A = {};
	function P(E, L, ie) {
		(this.props = E),
			(this.context = L),
			(this.refs = A),
			(this.updater = ie || S);
	}
	(P.prototype.isReactComponent = {}),
		(P.prototype.setState = function (E, L) {
			if (typeof E != "object" && typeof E != "function" && E != null)
				throw Error(
					"setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
				);
			this.updater.enqueueSetState(this, E, L, "setState");
		}),
		(P.prototype.forceUpdate = function (E) {
			this.updater.enqueueForceUpdate(this, E, "forceUpdate");
		});
	function _() {}
	_.prototype = P.prototype;
	function M(E, L, ie) {
		(this.props = E),
			(this.context = L),
			(this.refs = A),
			(this.updater = ie || S);
	}
	var I = (M.prototype = new _());
	(I.constructor = M), b(I, P.prototype), (I.isPureReactComponent = !0);
	var H = Array.isArray,
		$ = Object.prototype.hasOwnProperty,
		Y = { current: null },
		G = { key: !0, ref: !0, __self: !0, __source: !0 };
	function Z(E, L, ie) {
		var ce,
			he = {},
			ge = null,
			ke = null;
		if (L != null)
			for (ce in (L.ref !== void 0 && (ke = L.ref),
			L.key !== void 0 && (ge = "" + L.key),
			L))
				$.call(L, ce) && !G.hasOwnProperty(ce) && (he[ce] = L[ce]);
		var we = arguments.length - 2;
		if (we === 1) he.children = ie;
		else if (1 < we) {
			for (var Se = Array(we), Je = 0; Je < we; Je++)
				Se[Je] = arguments[Je + 2];
			he.children = Se;
		}
		if (E && E.defaultProps)
			for (ce in ((we = E.defaultProps), we))
				he[ce] === void 0 && (he[ce] = we[ce]);
		return {
			$$typeof: t,
			type: E,
			key: ge,
			ref: ke,
			props: he,
			_owner: Y.current,
		};
	}
	function Ce(E, L) {
		return {
			$$typeof: t,
			type: E.type,
			key: L,
			ref: E.ref,
			props: E.props,
			_owner: E._owner,
		};
	}
	function Ae(E) {
		return typeof E == "object" && E !== null && E.$$typeof === t;
	}
	function re(E) {
		var L = { "=": "=0", ":": "=2" };
		return (
			"$" +
			E.replace(/[=:]/g, function (ie) {
				return L[ie];
			})
		);
	}
	var ae = /\/+/g;
	function fe(E, L) {
		return typeof E == "object" && E !== null && E.key != null
			? re("" + E.key)
			: L.toString(36);
	}
	function B(E, L, ie, ce, he) {
		var ge = typeof E;
		(ge === "undefined" || ge === "boolean") && (E = null);
		var ke = !1;
		if (E === null) ke = !0;
		else
			switch (ge) {
				case "string":
				case "number":
					ke = !0;
					break;
				case "object":
					switch (E.$$typeof) {
						case t:
						case r:
							ke = !0;
					}
			}
		if (ke)
			return (
				(ke = E),
				(he = he(ke)),
				(E = ce === "" ? "." + fe(ke, 0) : ce),
				H(he)
					? ((ie = ""),
						E != null && (ie = E.replace(ae, "$&/") + "/"),
						B(he, L, ie, "", function (Je) {
							return Je;
						}))
					: he != null &&
						(Ae(he) &&
							(he = Ce(
								he,
								ie +
									(!he.key || (ke && ke.key === he.key)
										? ""
										: ("" + he.key).replace(ae, "$&/") + "/") +
									E,
							)),
						L.push(he)),
				1
			);
		if (((ke = 0), (ce = ce === "" ? "." : ce + ":"), H(E)))
			for (var we = 0; we < E.length; we++) {
				ge = E[we];
				var Se = ce + fe(ge, we);
				ke += B(ge, L, ie, Se, he);
			}
		else if (((Se = w(E)), typeof Se == "function"))
			for (E = Se.call(E), we = 0; !(ge = E.next()).done; )
				(ge = ge.value), (Se = ce + fe(ge, we++)), (ke += B(ge, L, ie, Se, he));
		else if (ge === "object")
			throw (
				((L = String(E)),
				Error(
					"Objects are not valid as a React child (found: " +
						(L === "[object Object]"
							? "object with keys {" + Object.keys(E).join(", ") + "}"
							: L) +
						"). If you meant to render a collection of children, use an array instead.",
				))
			);
		return ke;
	}
	function be(E, L, ie) {
		if (E == null) return E;
		var ce = [],
			he = 0;
		return (
			B(E, ce, "", "", function (ge) {
				return L.call(ie, ge, he++);
			}),
			ce
		);
	}
	function me(E) {
		if (E._status === -1) {
			var L = E._result;
			(L = L()),
				L.then(
					function (ie) {
						(E._status === 0 || E._status === -1) &&
							((E._status = 1), (E._result = ie));
					},
					function (ie) {
						(E._status === 0 || E._status === -1) &&
							((E._status = 2), (E._result = ie));
					},
				),
				E._status === -1 && ((E._status = 0), (E._result = L));
		}
		if (E._status === 1) return E._result.default;
		throw E._result;
	}
	var te = { current: null },
		F = { transition: null },
		W = {
			ReactCurrentDispatcher: te,
			ReactCurrentBatchConfig: F,
			ReactCurrentOwner: Y,
		};
	function q() {
		throw Error("act(...) is not supported in production builds of React.");
	}
	return (
		(ve.Children = {
			map: be,
			forEach: function (E, L, ie) {
				be(
					E,
					function () {
						L.apply(this, arguments);
					},
					ie,
				);
			},
			count: function (E) {
				var L = 0;
				return (
					be(E, function () {
						L++;
					}),
					L
				);
			},
			toArray: function (E) {
				return (
					be(E, function (L) {
						return L;
					}) || []
				);
			},
			only: function (E) {
				if (!Ae(E))
					throw Error(
						"React.Children.only expected to receive a single React element child.",
					);
				return E;
			},
		}),
		(ve.Component = P),
		(ve.Fragment = i),
		(ve.Profiler = l),
		(ve.PureComponent = M),
		(ve.StrictMode = s),
		(ve.Suspense = h),
		(ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W),
		(ve.act = q),
		(ve.cloneElement = function (E, L, ie) {
			if (E == null)
				throw Error(
					"React.cloneElement(...): The argument must be a React element, but you passed " +
						E +
						".",
				);
			var ce = b({}, E.props),
				he = E.key,
				ge = E.ref,
				ke = E._owner;
			if (L != null) {
				if (
					(L.ref !== void 0 && ((ge = L.ref), (ke = Y.current)),
					L.key !== void 0 && (he = "" + L.key),
					E.type && E.type.defaultProps)
				)
					var we = E.type.defaultProps;
				for (Se in L)
					$.call(L, Se) &&
						!G.hasOwnProperty(Se) &&
						(ce[Se] = L[Se] === void 0 && we !== void 0 ? we[Se] : L[Se]);
			}
			var Se = arguments.length - 2;
			if (Se === 1) ce.children = ie;
			else if (1 < Se) {
				we = Array(Se);
				for (var Je = 0; Je < Se; Je++) we[Je] = arguments[Je + 2];
				ce.children = we;
			}
			return {
				$$typeof: t,
				type: E.type,
				key: he,
				ref: ge,
				props: ce,
				_owner: ke,
			};
		}),
		(ve.createContext = function (E) {
			return (
				(E = {
					$$typeof: c,
					_currentValue: E,
					_currentValue2: E,
					_threadCount: 0,
					Provider: null,
					Consumer: null,
					_defaultValue: null,
					_globalName: null,
				}),
				(E.Provider = { $$typeof: u, _context: E }),
				(E.Consumer = E)
			);
		}),
		(ve.createElement = Z),
		(ve.createFactory = function (E) {
			var L = Z.bind(null, E);
			return (L.type = E), L;
		}),
		(ve.createRef = function () {
			return { current: null };
		}),
		(ve.forwardRef = function (E) {
			return { $$typeof: d, render: E };
		}),
		(ve.isValidElement = Ae),
		(ve.lazy = function (E) {
			return { $$typeof: g, _payload: { _status: -1, _result: E }, _init: me };
		}),
		(ve.memo = function (E, L) {
			return { $$typeof: m, type: E, compare: L === void 0 ? null : L };
		}),
		(ve.startTransition = function (E) {
			var L = F.transition;
			F.transition = {};
			try {
				E();
			} finally {
				F.transition = L;
			}
		}),
		(ve.unstable_act = q),
		(ve.useCallback = function (E, L) {
			return te.current.useCallback(E, L);
		}),
		(ve.useContext = function (E) {
			return te.current.useContext(E);
		}),
		(ve.useDebugValue = function () {}),
		(ve.useDeferredValue = function (E) {
			return te.current.useDeferredValue(E);
		}),
		(ve.useEffect = function (E, L) {
			return te.current.useEffect(E, L);
		}),
		(ve.useId = function () {
			return te.current.useId();
		}),
		(ve.useImperativeHandle = function (E, L, ie) {
			return te.current.useImperativeHandle(E, L, ie);
		}),
		(ve.useInsertionEffect = function (E, L) {
			return te.current.useInsertionEffect(E, L);
		}),
		(ve.useLayoutEffect = function (E, L) {
			return te.current.useLayoutEffect(E, L);
		}),
		(ve.useMemo = function (E, L) {
			return te.current.useMemo(E, L);
		}),
		(ve.useReducer = function (E, L, ie) {
			return te.current.useReducer(E, L, ie);
		}),
		(ve.useRef = function (E) {
			return te.current.useRef(E);
		}),
		(ve.useState = function (E) {
			return te.current.useState(E);
		}),
		(ve.useSyncExternalStore = function (E, L, ie) {
			return te.current.useSyncExternalStore(E, L, ie);
		}),
		(ve.useTransition = function () {
			return te.current.useTransition();
		}),
		(ve.version = "18.3.1"),
		ve
	);
}
var Lp;
function Ao() {
	return Lp || ((Lp = 1), (Ou.exports = Pw())), Ou.exports;
}
var Ip;
function Aw() {
	if (Ip) return ro;
	Ip = 1;
	var t = Ao(),
		r = Symbol.for("react.element"),
		i = Symbol.for("react.fragment"),
		s = Object.prototype.hasOwnProperty,
		l = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
		u = { key: !0, ref: !0, __self: !0, __source: !0 };
	function c(d, h, m) {
		var g,
			y = {},
			w = null,
			S = null;
		m !== void 0 && (w = "" + m),
			h.key !== void 0 && (w = "" + h.key),
			h.ref !== void 0 && (S = h.ref);
		for (g in h) s.call(h, g) && !u.hasOwnProperty(g) && (y[g] = h[g]);
		if (d && d.defaultProps)
			for (g in ((h = d.defaultProps), h)) y[g] === void 0 && (y[g] = h[g]);
		return {
			$$typeof: r,
			type: d,
			key: w,
			ref: S,
			props: y,
			_owner: l.current,
		};
	}
	return (ro.Fragment = i), (ro.jsx = c), (ro.jsxs = c), ro;
}
var Np;
function bw() {
	return Np || ((Np = 1), (_u.exports = Aw())), _u.exports;
}
var k = bw(),
	D = Ao();
const Ke = kn(D),
	Rw = Ew({ __proto__: null, default: Ke }, [D]);
var Hs = {},
	Mu = { exports: {} },
	wt = {},
	Du = { exports: {} },
	Lu = {};
var Vp;
function jw() {
	return (
		Vp ||
			((Vp = 1),
			(function (t) {
				function r(F, W) {
					var q = F.length;
					F.push(W);
					e: for (; 0 < q; ) {
						var E = (q - 1) >>> 1,
							L = F[E];
						if (0 < l(L, W)) (F[E] = W), (F[q] = L), (q = E);
						else break e;
					}
				}
				function i(F) {
					return F.length === 0 ? null : F[0];
				}
				function s(F) {
					if (F.length === 0) return null;
					var W = F[0],
						q = F.pop();
					if (q !== W) {
						F[0] = q;
						e: for (var E = 0, L = F.length, ie = L >>> 1; E < ie; ) {
							var ce = 2 * (E + 1) - 1,
								he = F[ce],
								ge = ce + 1,
								ke = F[ge];
							if (0 > l(he, q))
								ge < L && 0 > l(ke, he)
									? ((F[E] = ke), (F[ge] = q), (E = ge))
									: ((F[E] = he), (F[ce] = q), (E = ce));
							else if (ge < L && 0 > l(ke, q))
								(F[E] = ke), (F[ge] = q), (E = ge);
							else break e;
						}
					}
					return W;
				}
				function l(F, W) {
					var q = F.sortIndex - W.sortIndex;
					return q !== 0 ? q : F.id - W.id;
				}
				if (
					typeof performance == "object" &&
					typeof performance.now == "function"
				) {
					var u = performance;
					t.unstable_now = function () {
						return u.now();
					};
				} else {
					var c = Date,
						d = c.now();
					t.unstable_now = function () {
						return c.now() - d;
					};
				}
				var h = [],
					m = [],
					g = 1,
					y = null,
					w = 3,
					S = !1,
					b = !1,
					A = !1,
					P = typeof setTimeout == "function" ? setTimeout : null,
					_ = typeof clearTimeout == "function" ? clearTimeout : null,
					M = typeof setImmediate < "u" ? setImmediate : null;
				typeof navigator < "u" &&
					navigator.scheduling !== void 0 &&
					navigator.scheduling.isInputPending !== void 0 &&
					navigator.scheduling.isInputPending.bind(navigator.scheduling);
				function I(F) {
					for (var W = i(m); W !== null; ) {
						if (W.callback === null) s(m);
						else if (W.startTime <= F)
							s(m), (W.sortIndex = W.expirationTime), r(h, W);
						else break;
						W = i(m);
					}
				}
				function H(F) {
					if (((A = !1), I(F), !b))
						if (i(h) !== null) (b = !0), me($);
						else {
							var W = i(m);
							W !== null && te(H, W.startTime - F);
						}
				}
				function $(F, W) {
					(b = !1), A && ((A = !1), _(Z), (Z = -1)), (S = !0);
					var q = w;
					try {
						for (
							I(W), y = i(h);
							y !== null && (!(y.expirationTime > W) || (F && !re()));
						) {
							var E = y.callback;
							if (typeof E == "function") {
								(y.callback = null), (w = y.priorityLevel);
								var L = E(y.expirationTime <= W);
								(W = t.unstable_now()),
									typeof L == "function"
										? (y.callback = L)
										: y === i(h) && s(h),
									I(W);
							} else s(h);
							y = i(h);
						}
						if (y !== null) var ie = !0;
						else {
							var ce = i(m);
							ce !== null && te(H, ce.startTime - W), (ie = !1);
						}
						return ie;
					} finally {
						(y = null), (w = q), (S = !1);
					}
				}
				var Y = !1,
					G = null,
					Z = -1,
					Ce = 5,
					Ae = -1;
				function re() {
					return !(t.unstable_now() - Ae < Ce);
				}
				function ae() {
					if (G !== null) {
						var F = t.unstable_now();
						Ae = F;
						var W = !0;
						try {
							W = G(!0, F);
						} finally {
							W ? fe() : ((Y = !1), (G = null));
						}
					} else Y = !1;
				}
				var fe;
				if (typeof M == "function")
					fe = function () {
						M(ae);
					};
				else if (typeof MessageChannel < "u") {
					var B = new MessageChannel(),
						be = B.port2;
					(B.port1.onmessage = ae),
						(fe = function () {
							be.postMessage(null);
						});
				} else
					fe = function () {
						P(ae, 0);
					};
				function me(F) {
					(G = F), Y || ((Y = !0), fe());
				}
				function te(F, W) {
					Z = P(function () {
						F(t.unstable_now());
					}, W);
				}
				(t.unstable_IdlePriority = 5),
					(t.unstable_ImmediatePriority = 1),
					(t.unstable_LowPriority = 4),
					(t.unstable_NormalPriority = 3),
					(t.unstable_Profiling = null),
					(t.unstable_UserBlockingPriority = 2),
					(t.unstable_cancelCallback = function (F) {
						F.callback = null;
					}),
					(t.unstable_continueExecution = function () {
						b || S || ((b = !0), me($));
					}),
					(t.unstable_forceFrameRate = function (F) {
						0 > F || 125 < F
							? console.error(
									"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
								)
							: (Ce = 0 < F ? Math.floor(1e3 / F) : 5);
					}),
					(t.unstable_getCurrentPriorityLevel = function () {
						return w;
					}),
					(t.unstable_getFirstCallbackNode = function () {
						return i(h);
					}),
					(t.unstable_next = function (F) {
						switch (w) {
							case 1:
							case 2:
							case 3:
								var W = 3;
								break;
							default:
								W = w;
						}
						var q = w;
						w = W;
						try {
							return F();
						} finally {
							w = q;
						}
					}),
					(t.unstable_pauseExecution = function () {}),
					(t.unstable_requestPaint = function () {}),
					(t.unstable_runWithPriority = function (F, W) {
						switch (F) {
							case 1:
							case 2:
							case 3:
							case 4:
							case 5:
								break;
							default:
								F = 3;
						}
						var q = w;
						w = F;
						try {
							return W();
						} finally {
							w = q;
						}
					}),
					(t.unstable_scheduleCallback = function (F, W, q) {
						var E = t.unstable_now();
						switch (
							(typeof q == "object" && q !== null
								? ((q = q.delay),
									(q = typeof q == "number" && 0 < q ? E + q : E))
								: (q = E),
							F)
						) {
							case 1:
								var L = -1;
								break;
							case 2:
								L = 250;
								break;
							case 5:
								L = 1073741823;
								break;
							case 4:
								L = 1e4;
								break;
							default:
								L = 5e3;
						}
						return (
							(L = q + L),
							(F = {
								id: g++,
								callback: W,
								priorityLevel: F,
								startTime: q,
								expirationTime: L,
								sortIndex: -1,
							}),
							q > E
								? ((F.sortIndex = q),
									r(m, F),
									i(h) === null &&
										F === i(m) &&
										(A ? (_(Z), (Z = -1)) : (A = !0), te(H, q - E)))
								: ((F.sortIndex = L), r(h, F), b || S || ((b = !0), me($))),
							F
						);
					}),
					(t.unstable_shouldYield = re),
					(t.unstable_wrapCallback = function (F) {
						var W = w;
						return function () {
							var q = w;
							w = W;
							try {
								return F.apply(this, arguments);
							} finally {
								w = q;
							}
						};
					});
			})(Lu)),
		Lu
	);
}
var zp;
function _w() {
	return zp || ((zp = 1), (Du.exports = jw())), Du.exports;
}
var Fp;
function Ow() {
	if (Fp) return wt;
	Fp = 1;
	var t = Ao(),
		r = _w();
	function i(e) {
		for (
			var n = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
				o = 1;
			o < arguments.length;
			o++
		)
			n += "&args[]=" + encodeURIComponent(arguments[o]);
		return (
			"Minified React error #" +
			e +
			"; visit " +
			n +
			" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
		);
	}
	var s = new Set(),
		l = {};
	function u(e, n) {
		c(e, n), c(e + "Capture", n);
	}
	function c(e, n) {
		for (l[e] = n, e = 0; e < n.length; e++) s.add(n[e]);
	}
	var d = !(
			typeof window > "u" ||
			typeof window.document > "u" ||
			typeof window.document.createElement > "u"
		),
		h = Object.prototype.hasOwnProperty,
		m =
			/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
		g = {},
		y = {};
	function w(e) {
		return h.call(y, e)
			? !0
			: h.call(g, e)
				? !1
				: m.test(e)
					? (y[e] = !0)
					: ((g[e] = !0), !1);
	}
	function S(e, n, o, a) {
		if (o !== null && o.type === 0) return !1;
		switch (typeof n) {
			case "function":
			case "symbol":
				return !0;
			case "boolean":
				return a
					? !1
					: o !== null
						? !o.acceptsBooleans
						: ((e = e.toLowerCase().slice(0, 5)),
							e !== "data-" && e !== "aria-");
			default:
				return !1;
		}
	}
	function b(e, n, o, a) {
		if (n === null || typeof n > "u" || S(e, n, o, a)) return !0;
		if (a) return !1;
		if (o !== null)
			switch (o.type) {
				case 3:
					return !n;
				case 4:
					return n === !1;
				case 5:
					return isNaN(n);
				case 6:
					return isNaN(n) || 1 > n;
			}
		return !1;
	}
	function A(e, n, o, a, f, p, v) {
		(this.acceptsBooleans = n === 2 || n === 3 || n === 4),
			(this.attributeName = a),
			(this.attributeNamespace = f),
			(this.mustUseProperty = o),
			(this.propertyName = e),
			(this.type = n),
			(this.sanitizeURL = p),
			(this.removeEmptyString = v);
	}
	var P = {};
	"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
		.split(" ")
		.forEach(function (e) {
			P[e] = new A(e, 0, !1, e, null, !1, !1);
		}),
		[
			["acceptCharset", "accept-charset"],
			["className", "class"],
			["htmlFor", "for"],
			["httpEquiv", "http-equiv"],
		].forEach(function (e) {
			var n = e[0];
			P[n] = new A(n, 1, !1, e[1], null, !1, !1);
		}),
		["contentEditable", "draggable", "spellCheck", "value"].forEach(
			function (e) {
				P[e] = new A(e, 2, !1, e.toLowerCase(), null, !1, !1);
			},
		),
		[
			"autoReverse",
			"externalResourcesRequired",
			"focusable",
			"preserveAlpha",
		].forEach(function (e) {
			P[e] = new A(e, 2, !1, e, null, !1, !1);
		}),
		"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
			.split(" ")
			.forEach(function (e) {
				P[e] = new A(e, 3, !1, e.toLowerCase(), null, !1, !1);
			}),
		["checked", "multiple", "muted", "selected"].forEach(function (e) {
			P[e] = new A(e, 3, !0, e, null, !1, !1);
		}),
		["capture", "download"].forEach(function (e) {
			P[e] = new A(e, 4, !1, e, null, !1, !1);
		}),
		["cols", "rows", "size", "span"].forEach(function (e) {
			P[e] = new A(e, 6, !1, e, null, !1, !1);
		}),
		["rowSpan", "start"].forEach(function (e) {
			P[e] = new A(e, 5, !1, e.toLowerCase(), null, !1, !1);
		});
	var _ = /[\-:]([a-z])/g;
	function M(e) {
		return e[1].toUpperCase();
	}
	"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
		.split(" ")
		.forEach(function (e) {
			var n = e.replace(_, M);
			P[n] = new A(n, 1, !1, e, null, !1, !1);
		}),
		"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
			.split(" ")
			.forEach(function (e) {
				var n = e.replace(_, M);
				P[n] = new A(n, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
			}),
		["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
			var n = e.replace(_, M);
			P[n] = new A(n, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
		}),
		["tabIndex", "crossOrigin"].forEach(function (e) {
			P[e] = new A(e, 1, !1, e.toLowerCase(), null, !1, !1);
		}),
		(P.xlinkHref = new A(
			"xlinkHref",
			1,
			!1,
			"xlink:href",
			"http://www.w3.org/1999/xlink",
			!0,
			!1,
		)),
		["src", "href", "action", "formAction"].forEach(function (e) {
			P[e] = new A(e, 1, !1, e.toLowerCase(), null, !0, !0);
		});
	function I(e, n, o, a) {
		var f = P.hasOwnProperty(n) ? P[n] : null;
		(f !== null
			? f.type !== 0
			: a ||
				!(2 < n.length) ||
				(n[0] !== "o" && n[0] !== "O") ||
				(n[1] !== "n" && n[1] !== "N")) &&
			(b(n, o, f, a) && (o = null),
			a || f === null
				? w(n) &&
					(o === null ? e.removeAttribute(n) : e.setAttribute(n, "" + o))
				: f.mustUseProperty
					? (e[f.propertyName] = o === null ? (f.type === 3 ? !1 : "") : o)
					: ((n = f.attributeName),
						(a = f.attributeNamespace),
						o === null
							? e.removeAttribute(n)
							: ((f = f.type),
								(o = f === 3 || (f === 4 && o === !0) ? "" : "" + o),
								a ? e.setAttributeNS(a, n, o) : e.setAttribute(n, o))));
	}
	var H = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
		$ = Symbol.for("react.element"),
		Y = Symbol.for("react.portal"),
		G = Symbol.for("react.fragment"),
		Z = Symbol.for("react.strict_mode"),
		Ce = Symbol.for("react.profiler"),
		Ae = Symbol.for("react.provider"),
		re = Symbol.for("react.context"),
		ae = Symbol.for("react.forward_ref"),
		fe = Symbol.for("react.suspense"),
		B = Symbol.for("react.suspense_list"),
		be = Symbol.for("react.memo"),
		me = Symbol.for("react.lazy"),
		te = Symbol.for("react.offscreen"),
		F = Symbol.iterator;
	function W(e) {
		return e === null || typeof e != "object"
			? null
			: ((e = (F && e[F]) || e["@@iterator"]),
				typeof e == "function" ? e : null);
	}
	var q = Object.assign,
		E;
	function L(e) {
		if (E === void 0)
			try {
				throw Error();
			} catch (o) {
				var n = o.stack.trim().match(/\n( *(at )?)/);
				E = (n && n[1]) || "";
			}
		return (
			`
` +
			E +
			e
		);
	}
	var ie = !1;
	function ce(e, n) {
		if (!e || ie) return "";
		ie = !0;
		var o = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			if (n)
				if (
					((n = function () {
						throw Error();
					}),
					Object.defineProperty(n.prototype, "props", {
						set: function () {
							throw Error();
						},
					}),
					typeof Reflect == "object" && Reflect.construct)
				) {
					try {
						Reflect.construct(n, []);
					} catch (O) {
						var a = O;
					}
					Reflect.construct(e, [], n);
				} else {
					try {
						n.call();
					} catch (O) {
						a = O;
					}
					e.call(n.prototype);
				}
			else {
				try {
					throw Error();
				} catch (O) {
					a = O;
				}
				e();
			}
		} catch (O) {
			if (O && a && typeof O.stack == "string") {
				for (
					var f = O.stack.split(`
`),
						p = a.stack.split(`
`),
						v = f.length - 1,
						x = p.length - 1;
					1 <= v && 0 <= x && f[v] !== p[x];
				)
					x--;
				for (; 1 <= v && 0 <= x; v--, x--)
					if (f[v] !== p[x]) {
						if (v !== 1 || x !== 1)
							do
								if ((v--, x--, 0 > x || f[v] !== p[x])) {
									var T =
										`
` + f[v].replace(" at new ", " at ");
									return (
										e.displayName &&
											T.includes("<anonymous>") &&
											(T = T.replace("<anonymous>", e.displayName)),
										T
									);
								}
							while (1 <= v && 0 <= x);
						break;
					}
			}
		} finally {
			(ie = !1), (Error.prepareStackTrace = o);
		}
		return (e = e ? e.displayName || e.name : "") ? L(e) : "";
	}
	function he(e) {
		switch (e.tag) {
			case 5:
				return L(e.type);
			case 16:
				return L("Lazy");
			case 13:
				return L("Suspense");
			case 19:
				return L("SuspenseList");
			case 0:
			case 2:
			case 15:
				return (e = ce(e.type, !1)), e;
			case 11:
				return (e = ce(e.type.render, !1)), e;
			case 1:
				return (e = ce(e.type, !0)), e;
			default:
				return "";
		}
	}
	function ge(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case G:
				return "Fragment";
			case Y:
				return "Portal";
			case Ce:
				return "Profiler";
			case Z:
				return "StrictMode";
			case fe:
				return "Suspense";
			case B:
				return "SuspenseList";
		}
		if (typeof e == "object")
			switch (e.$$typeof) {
				case re:
					return (e.displayName || "Context") + ".Consumer";
				case Ae:
					return (e._context.displayName || "Context") + ".Provider";
				case ae:
					var n = e.render;
					return (
						(e = e.displayName),
						e ||
							((e = n.displayName || n.name || ""),
							(e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
						e
					);
				case be:
					return (
						(n = e.displayName || null), n !== null ? n : ge(e.type) || "Memo"
					);
				case me:
					(n = e._payload), (e = e._init);
					try {
						return ge(e(n));
					} catch {}
			}
		return null;
	}
	function ke(e) {
		var n = e.type;
		switch (e.tag) {
			case 24:
				return "Cache";
			case 9:
				return (n.displayName || "Context") + ".Consumer";
			case 10:
				return (n._context.displayName || "Context") + ".Provider";
			case 18:
				return "DehydratedFragment";
			case 11:
				return (
					(e = n.render),
					(e = e.displayName || e.name || ""),
					n.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
				);
			case 7:
				return "Fragment";
			case 5:
				return n;
			case 4:
				return "Portal";
			case 3:
				return "Root";
			case 6:
				return "Text";
			case 16:
				return ge(n);
			case 8:
				return n === Z ? "StrictMode" : "Mode";
			case 22:
				return "Offscreen";
			case 12:
				return "Profiler";
			case 21:
				return "Scope";
			case 13:
				return "Suspense";
			case 19:
				return "SuspenseList";
			case 25:
				return "TracingMarker";
			case 1:
			case 0:
			case 17:
			case 2:
			case 14:
			case 15:
				if (typeof n == "function") return n.displayName || n.name || null;
				if (typeof n == "string") return n;
		}
		return null;
	}
	function we(e) {
		switch (typeof e) {
			case "boolean":
			case "number":
			case "string":
			case "undefined":
				return e;
			case "object":
				return e;
			default:
				return "";
		}
	}
	function Se(e) {
		var n = e.type;
		return (
			(e = e.nodeName) &&
			e.toLowerCase() === "input" &&
			(n === "checkbox" || n === "radio")
		);
	}
	function Je(e) {
		var n = Se(e) ? "checked" : "value",
			o = Object.getOwnPropertyDescriptor(e.constructor.prototype, n),
			a = "" + e[n];
		if (
			!e.hasOwnProperty(n) &&
			typeof o < "u" &&
			typeof o.get == "function" &&
			typeof o.set == "function"
		) {
			var f = o.get,
				p = o.set;
			return (
				Object.defineProperty(e, n, {
					configurable: !0,
					get: function () {
						return f.call(this);
					},
					set: function (v) {
						(a = "" + v), p.call(this, v);
					},
				}),
				Object.defineProperty(e, n, { enumerable: o.enumerable }),
				{
					getValue: function () {
						return a;
					},
					setValue: function (v) {
						a = "" + v;
					},
					stopTracking: function () {
						(e._valueTracker = null), delete e[n];
					},
				}
			);
		}
	}
	function un(e) {
		e._valueTracker || (e._valueTracker = Je(e));
	}
	function Ft(e) {
		if (!e) return !1;
		var n = e._valueTracker;
		if (!n) return !0;
		var o = n.getValue(),
			a = "";
		return (
			e && (a = Se(e) ? (e.checked ? "true" : "false") : e.value),
			(e = a),
			e !== o ? (n.setValue(e), !0) : !1
		);
	}
	function Lo(e) {
		if (
			((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
		)
			return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Va(e, n) {
		var o = n.checked;
		return q({}, n, {
			defaultChecked: void 0,
			defaultValue: void 0,
			value: void 0,
			checked: o ?? e._wrapperState.initialChecked,
		});
	}
	function $f(e, n) {
		var o = n.defaultValue == null ? "" : n.defaultValue,
			a = n.checked != null ? n.checked : n.defaultChecked;
		(o = we(n.value != null ? n.value : o)),
			(e._wrapperState = {
				initialChecked: a,
				initialValue: o,
				controlled:
					n.type === "checkbox" || n.type === "radio"
						? n.checked != null
						: n.value != null,
			});
	}
	function Bf(e, n) {
		(n = n.checked), n != null && I(e, "checked", n, !1);
	}
	function za(e, n) {
		Bf(e, n);
		var o = we(n.value),
			a = n.type;
		if (o != null)
			a === "number"
				? ((o === 0 && e.value === "") || e.value != o) && (e.value = "" + o)
				: e.value !== "" + o && (e.value = "" + o);
		else if (a === "submit" || a === "reset") {
			e.removeAttribute("value");
			return;
		}
		n.hasOwnProperty("value")
			? Fa(e, n.type, o)
			: n.hasOwnProperty("defaultValue") && Fa(e, n.type, we(n.defaultValue)),
			n.checked == null &&
				n.defaultChecked != null &&
				(e.defaultChecked = !!n.defaultChecked);
	}
	function Uf(e, n, o) {
		if (n.hasOwnProperty("value") || n.hasOwnProperty("defaultValue")) {
			var a = n.type;
			if (
				!(
					(a !== "submit" && a !== "reset") ||
					(n.value !== void 0 && n.value !== null)
				)
			)
				return;
			(n = "" + e._wrapperState.initialValue),
				o || n === e.value || (e.value = n),
				(e.defaultValue = n);
		}
		(o = e.name),
			o !== "" && (e.name = ""),
			(e.defaultChecked = !!e._wrapperState.initialChecked),
			o !== "" && (e.name = o);
	}
	function Fa(e, n, o) {
		(n !== "number" || Lo(e.ownerDocument) !== e) &&
			(o == null
				? (e.defaultValue = "" + e._wrapperState.initialValue)
				: e.defaultValue !== "" + o && (e.defaultValue = "" + o));
	}
	var yi = Array.isArray;
	function xr(e, n, o, a) {
		if (((e = e.options), n)) {
			n = {};
			for (var f = 0; f < o.length; f++) n["$" + o[f]] = !0;
			for (o = 0; o < e.length; o++)
				(f = n.hasOwnProperty("$" + e[o].value)),
					e[o].selected !== f && (e[o].selected = f),
					f && a && (e[o].defaultSelected = !0);
		} else {
			for (o = "" + we(o), n = null, f = 0; f < e.length; f++) {
				if (e[f].value === o) {
					(e[f].selected = !0), a && (e[f].defaultSelected = !0);
					return;
				}
				n !== null || e[f].disabled || (n = e[f]);
			}
			n !== null && (n.selected = !0);
		}
	}
	function $a(e, n) {
		if (n.dangerouslySetInnerHTML != null) throw Error(i(91));
		return q({}, n, {
			value: void 0,
			defaultValue: void 0,
			children: "" + e._wrapperState.initialValue,
		});
	}
	function Hf(e, n) {
		var o = n.value;
		if (o == null) {
			if (((o = n.children), (n = n.defaultValue), o != null)) {
				if (n != null) throw Error(i(92));
				if (yi(o)) {
					if (1 < o.length) throw Error(i(93));
					o = o[0];
				}
				n = o;
			}
			n == null && (n = ""), (o = n);
		}
		e._wrapperState = { initialValue: we(o) };
	}
	function Wf(e, n) {
		var o = we(n.value),
			a = we(n.defaultValue);
		o != null &&
			((o = "" + o),
			o !== e.value && (e.value = o),
			n.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)),
			a != null && (e.defaultValue = "" + a);
	}
	function Kf(e) {
		var n = e.textContent;
		n === e._wrapperState.initialValue &&
			n !== "" &&
			n !== null &&
			(e.value = n);
	}
	function qf(e) {
		switch (e) {
			case "svg":
				return "http://www.w3.org/2000/svg";
			case "math":
				return "http://www.w3.org/1998/Math/MathML";
			default:
				return "http://www.w3.org/1999/xhtml";
		}
	}
	function Ba(e, n) {
		return e == null || e === "http://www.w3.org/1999/xhtml"
			? qf(n)
			: e === "http://www.w3.org/2000/svg" && n === "foreignObject"
				? "http://www.w3.org/1999/xhtml"
				: e;
	}
	var Io,
		Gf = (function (e) {
			return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
				? function (n, o, a, f) {
						MSApp.execUnsafeLocalFunction(function () {
							return e(n, o, a, f);
						});
					}
				: e;
		})(function (e, n) {
			if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
				e.innerHTML = n;
			else {
				for (
					Io = Io || document.createElement("div"),
						Io.innerHTML = "<svg>" + n.valueOf().toString() + "</svg>",
						n = Io.firstChild;
					e.firstChild;
				)
					e.removeChild(e.firstChild);
				for (; n.firstChild; ) e.appendChild(n.firstChild);
			}
		});
	function wi(e, n) {
		if (n) {
			var o = e.firstChild;
			if (o && o === e.lastChild && o.nodeType === 3) {
				o.nodeValue = n;
				return;
			}
		}
		e.textContent = n;
	}
	var xi = {
			animationIterationCount: !0,
			aspectRatio: !0,
			borderImageOutset: !0,
			borderImageSlice: !0,
			borderImageWidth: !0,
			boxFlex: !0,
			boxFlexGroup: !0,
			boxOrdinalGroup: !0,
			columnCount: !0,
			columns: !0,
			flex: !0,
			flexGrow: !0,
			flexPositive: !0,
			flexShrink: !0,
			flexNegative: !0,
			flexOrder: !0,
			gridArea: !0,
			gridRow: !0,
			gridRowEnd: !0,
			gridRowSpan: !0,
			gridRowStart: !0,
			gridColumn: !0,
			gridColumnEnd: !0,
			gridColumnSpan: !0,
			gridColumnStart: !0,
			fontWeight: !0,
			lineClamp: !0,
			lineHeight: !0,
			opacity: !0,
			order: !0,
			orphans: !0,
			tabSize: !0,
			widows: !0,
			zIndex: !0,
			zoom: !0,
			fillOpacity: !0,
			floodOpacity: !0,
			stopOpacity: !0,
			strokeDasharray: !0,
			strokeDashoffset: !0,
			strokeMiterlimit: !0,
			strokeOpacity: !0,
			strokeWidth: !0,
		},
		R0 = ["Webkit", "ms", "Moz", "O"];
	Object.keys(xi).forEach(function (e) {
		R0.forEach(function (n) {
			(n = n + e.charAt(0).toUpperCase() + e.substring(1)), (xi[n] = xi[e]);
		});
	});
	function Yf(e, n, o) {
		return n == null || typeof n == "boolean" || n === ""
			? ""
			: o || typeof n != "number" || n === 0 || (xi.hasOwnProperty(e) && xi[e])
				? ("" + n).trim()
				: n + "px";
	}
	function Qf(e, n) {
		e = e.style;
		for (var o in n)
			if (n.hasOwnProperty(o)) {
				var a = o.indexOf("--") === 0,
					f = Yf(o, n[o], a);
				o === "float" && (o = "cssFloat"), a ? e.setProperty(o, f) : (e[o] = f);
			}
	}
	var j0 = q(
		{ menuitem: !0 },
		{
			area: !0,
			base: !0,
			br: !0,
			col: !0,
			embed: !0,
			hr: !0,
			img: !0,
			input: !0,
			keygen: !0,
			link: !0,
			meta: !0,
			param: !0,
			source: !0,
			track: !0,
			wbr: !0,
		},
	);
	function Ua(e, n) {
		if (n) {
			if (j0[e] && (n.children != null || n.dangerouslySetInnerHTML != null))
				throw Error(i(137, e));
			if (n.dangerouslySetInnerHTML != null) {
				if (n.children != null) throw Error(i(60));
				if (
					typeof n.dangerouslySetInnerHTML != "object" ||
					!("__html" in n.dangerouslySetInnerHTML)
				)
					throw Error(i(61));
			}
			if (n.style != null && typeof n.style != "object") throw Error(i(62));
		}
	}
	function Ha(e, n) {
		if (e.indexOf("-") === -1) return typeof n.is == "string";
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph":
				return !1;
			default:
				return !0;
		}
	}
	var Wa = null;
	function Ka(e) {
		return (
			(e = e.target || e.srcElement || window),
			e.correspondingUseElement && (e = e.correspondingUseElement),
			e.nodeType === 3 ? e.parentNode : e
		);
	}
	var qa = null,
		Sr = null,
		Tr = null;
	function Xf(e) {
		if ((e = Bi(e))) {
			if (typeof qa != "function") throw Error(i(280));
			var n = e.stateNode;
			n && ((n = os(n)), qa(e.stateNode, e.type, n));
		}
	}
	function Zf(e) {
		Sr ? (Tr ? Tr.push(e) : (Tr = [e])) : (Sr = e);
	}
	function Jf() {
		if (Sr) {
			var e = Sr,
				n = Tr;
			if (((Tr = Sr = null), Xf(e), n)) for (e = 0; e < n.length; e++) Xf(n[e]);
		}
	}
	function ed(e, n) {
		return e(n);
	}
	function td() {}
	var Ga = !1;
	function nd(e, n, o) {
		if (Ga) return e(n, o);
		Ga = !0;
		try {
			return ed(e, n, o);
		} finally {
			(Ga = !1), (Sr !== null || Tr !== null) && (td(), Jf());
		}
	}
	function Si(e, n) {
		var o = e.stateNode;
		if (o === null) return null;
		var a = os(o);
		if (a === null) return null;
		o = a[n];
		e: switch (n) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(a = !a.disabled) ||
					((e = e.type),
					(a = !(
						e === "button" ||
						e === "input" ||
						e === "select" ||
						e === "textarea"
					))),
					(e = !a);
				break e;
			default:
				e = !1;
		}
		if (e) return null;
		if (o && typeof o != "function") throw Error(i(231, n, typeof o));
		return o;
	}
	var Ya = !1;
	if (d)
		try {
			var Ti = {};
			Object.defineProperty(Ti, "passive", {
				get: function () {
					Ya = !0;
				},
			}),
				window.addEventListener("test", Ti, Ti),
				window.removeEventListener("test", Ti, Ti);
		} catch {
			Ya = !1;
		}
	function _0(e, n, o, a, f, p, v, x, T) {
		var O = Array.prototype.slice.call(arguments, 3);
		try {
			n.apply(o, O);
		} catch (V) {
			this.onError(V);
		}
	}
	var ki = !1,
		No = null,
		Vo = !1,
		Qa = null,
		O0 = {
			onError: function (e) {
				(ki = !0), (No = e);
			},
		};
	function M0(e, n, o, a, f, p, v, x, T) {
		(ki = !1), (No = null), _0.apply(O0, arguments);
	}
	function D0(e, n, o, a, f, p, v, x, T) {
		if ((M0.apply(this, arguments), ki)) {
			if (ki) {
				var O = No;
				(ki = !1), (No = null);
			} else throw Error(i(198));
			Vo || ((Vo = !0), (Qa = O));
		}
	}
	function Xn(e) {
		var n = e,
			o = e;
		if (e.alternate) for (; n.return; ) n = n.return;
		else {
			e = n;
			do (n = e), (n.flags & 4098) !== 0 && (o = n.return), (e = n.return);
			while (e);
		}
		return n.tag === 3 ? o : null;
	}
	function rd(e) {
		if (e.tag === 13) {
			var n = e.memoizedState;
			if (
				(n === null && ((e = e.alternate), e !== null && (n = e.memoizedState)),
				n !== null)
			)
				return n.dehydrated;
		}
		return null;
	}
	function id(e) {
		if (Xn(e) !== e) throw Error(i(188));
	}
	function L0(e) {
		var n = e.alternate;
		if (!n) {
			if (((n = Xn(e)), n === null)) throw Error(i(188));
			return n !== e ? null : e;
		}
		for (var o = e, a = n; ; ) {
			var f = o.return;
			if (f === null) break;
			var p = f.alternate;
			if (p === null) {
				if (((a = f.return), a !== null)) {
					o = a;
					continue;
				}
				break;
			}
			if (f.child === p.child) {
				for (p = f.child; p; ) {
					if (p === o) return id(f), e;
					if (p === a) return id(f), n;
					p = p.sibling;
				}
				throw Error(i(188));
			}
			if (o.return !== a.return) (o = f), (a = p);
			else {
				for (var v = !1, x = f.child; x; ) {
					if (x === o) {
						(v = !0), (o = f), (a = p);
						break;
					}
					if (x === a) {
						(v = !0), (a = f), (o = p);
						break;
					}
					x = x.sibling;
				}
				if (!v) {
					for (x = p.child; x; ) {
						if (x === o) {
							(v = !0), (o = p), (a = f);
							break;
						}
						if (x === a) {
							(v = !0), (a = p), (o = f);
							break;
						}
						x = x.sibling;
					}
					if (!v) throw Error(i(189));
				}
			}
			if (o.alternate !== a) throw Error(i(190));
		}
		if (o.tag !== 3) throw Error(i(188));
		return o.stateNode.current === o ? e : n;
	}
	function od(e) {
		return (e = L0(e)), e !== null ? sd(e) : null;
	}
	function sd(e) {
		if (e.tag === 5 || e.tag === 6) return e;
		for (e = e.child; e !== null; ) {
			var n = sd(e);
			if (n !== null) return n;
			e = e.sibling;
		}
		return null;
	}
	var ad = r.unstable_scheduleCallback,
		ld = r.unstable_cancelCallback,
		I0 = r.unstable_shouldYield,
		N0 = r.unstable_requestPaint,
		$e = r.unstable_now,
		V0 = r.unstable_getCurrentPriorityLevel,
		Xa = r.unstable_ImmediatePriority,
		ud = r.unstable_UserBlockingPriority,
		zo = r.unstable_NormalPriority,
		z0 = r.unstable_LowPriority,
		cd = r.unstable_IdlePriority,
		Fo = null,
		Jt = null;
	function F0(e) {
		if (Jt && typeof Jt.onCommitFiberRoot == "function")
			try {
				Jt.onCommitFiberRoot(Fo, e, void 0, (e.current.flags & 128) === 128);
			} catch {}
	}
	var $t = Math.clz32 ? Math.clz32 : U0,
		$0 = Math.log,
		B0 = Math.LN2;
	function U0(e) {
		return (e >>>= 0), e === 0 ? 32 : (31 - (($0(e) / B0) | 0)) | 0;
	}
	var $o = 64,
		Bo = 4194304;
	function Ci(e) {
		switch (e & -e) {
			case 1:
				return 1;
			case 2:
				return 2;
			case 4:
				return 4;
			case 8:
				return 8;
			case 16:
				return 16;
			case 32:
				return 32;
			case 64:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
				return e & 4194240;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
			case 67108864:
				return e & 130023424;
			case 134217728:
				return 134217728;
			case 268435456:
				return 268435456;
			case 536870912:
				return 536870912;
			case 1073741824:
				return 1073741824;
			default:
				return e;
		}
	}
	function Uo(e, n) {
		var o = e.pendingLanes;
		if (o === 0) return 0;
		var a = 0,
			f = e.suspendedLanes,
			p = e.pingedLanes,
			v = o & 268435455;
		if (v !== 0) {
			var x = v & ~f;
			x !== 0 ? (a = Ci(x)) : ((p &= v), p !== 0 && (a = Ci(p)));
		} else (v = o & ~f), v !== 0 ? (a = Ci(v)) : p !== 0 && (a = Ci(p));
		if (a === 0) return 0;
		if (
			n !== 0 &&
			n !== a &&
			(n & f) === 0 &&
			((f = a & -a), (p = n & -n), f >= p || (f === 16 && (p & 4194240) !== 0))
		)
			return n;
		if (((a & 4) !== 0 && (a |= o & 16), (n = e.entangledLanes), n !== 0))
			for (e = e.entanglements, n &= a; 0 < n; )
				(o = 31 - $t(n)), (f = 1 << o), (a |= e[o]), (n &= ~f);
		return a;
	}
	function H0(e, n) {
		switch (e) {
			case 1:
			case 2:
			case 4:
				return n + 250;
			case 8:
			case 16:
			case 32:
			case 64:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
				return n + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
			case 67108864:
				return -1;
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824:
				return -1;
			default:
				return -1;
		}
	}
	function W0(e, n) {
		for (
			var o = e.suspendedLanes,
				a = e.pingedLanes,
				f = e.expirationTimes,
				p = e.pendingLanes;
			0 < p;
		) {
			var v = 31 - $t(p),
				x = 1 << v,
				T = f[v];
			T === -1
				? ((x & o) === 0 || (x & a) !== 0) && (f[v] = H0(x, n))
				: T <= n && (e.expiredLanes |= x),
				(p &= ~x);
		}
	}
	function Za(e) {
		return (
			(e = e.pendingLanes & -1073741825),
			e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
		);
	}
	function fd() {
		var e = $o;
		return ($o <<= 1), ($o & 4194240) === 0 && ($o = 64), e;
	}
	function Ja(e) {
		for (var n = [], o = 0; 31 > o; o++) n.push(e);
		return n;
	}
	function Ei(e, n, o) {
		(e.pendingLanes |= n),
			n !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
			(e = e.eventTimes),
			(n = 31 - $t(n)),
			(e[n] = o);
	}
	function K0(e, n) {
		var o = e.pendingLanes & ~n;
		(e.pendingLanes = n),
			(e.suspendedLanes = 0),
			(e.pingedLanes = 0),
			(e.expiredLanes &= n),
			(e.mutableReadLanes &= n),
			(e.entangledLanes &= n),
			(n = e.entanglements);
		var a = e.eventTimes;
		for (e = e.expirationTimes; 0 < o; ) {
			var f = 31 - $t(o),
				p = 1 << f;
			(n[f] = 0), (a[f] = -1), (e[f] = -1), (o &= ~p);
		}
	}
	function el(e, n) {
		var o = (e.entangledLanes |= n);
		for (e = e.entanglements; o; ) {
			var a = 31 - $t(o),
				f = 1 << a;
			(f & n) | (e[a] & n) && (e[a] |= n), (o &= ~f);
		}
	}
	var Pe = 0;
	function dd(e) {
		return (
			(e &= -e),
			1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
		);
	}
	var hd,
		tl,
		pd,
		md,
		gd,
		nl = !1,
		Ho = [],
		En = null,
		Pn = null,
		An = null,
		Pi = new Map(),
		Ai = new Map(),
		bn = [],
		q0 =
			"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
				" ",
			);
	function vd(e, n) {
		switch (e) {
			case "focusin":
			case "focusout":
				En = null;
				break;
			case "dragenter":
			case "dragleave":
				Pn = null;
				break;
			case "mouseover":
			case "mouseout":
				An = null;
				break;
			case "pointerover":
			case "pointerout":
				Pi.delete(n.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture":
				Ai.delete(n.pointerId);
		}
	}
	function bi(e, n, o, a, f, p) {
		return e === null || e.nativeEvent !== p
			? ((e = {
					blockedOn: n,
					domEventName: o,
					eventSystemFlags: a,
					nativeEvent: p,
					targetContainers: [f],
				}),
				n !== null && ((n = Bi(n)), n !== null && tl(n)),
				e)
			: ((e.eventSystemFlags |= a),
				(n = e.targetContainers),
				f !== null && n.indexOf(f) === -1 && n.push(f),
				e);
	}
	function G0(e, n, o, a, f) {
		switch (n) {
			case "focusin":
				return (En = bi(En, e, n, o, a, f)), !0;
			case "dragenter":
				return (Pn = bi(Pn, e, n, o, a, f)), !0;
			case "mouseover":
				return (An = bi(An, e, n, o, a, f)), !0;
			case "pointerover":
				var p = f.pointerId;
				return Pi.set(p, bi(Pi.get(p) || null, e, n, o, a, f)), !0;
			case "gotpointercapture":
				return (
					(p = f.pointerId), Ai.set(p, bi(Ai.get(p) || null, e, n, o, a, f)), !0
				);
		}
		return !1;
	}
	function yd(e) {
		var n = Zn(e.target);
		if (n !== null) {
			var o = Xn(n);
			if (o !== null) {
				if (((n = o.tag), n === 13)) {
					if (((n = rd(o)), n !== null)) {
						(e.blockedOn = n),
							gd(e.priority, function () {
								pd(o);
							});
						return;
					}
				} else if (n === 3 && o.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Wo(e) {
		if (e.blockedOn !== null) return !1;
		for (var n = e.targetContainers; 0 < n.length; ) {
			var o = il(e.domEventName, e.eventSystemFlags, n[0], e.nativeEvent);
			if (o === null) {
				o = e.nativeEvent;
				var a = new o.constructor(o.type, o);
				(Wa = a), o.target.dispatchEvent(a), (Wa = null);
			} else return (n = Bi(o)), n !== null && tl(n), (e.blockedOn = o), !1;
			n.shift();
		}
		return !0;
	}
	function wd(e, n, o) {
		Wo(e) && o.delete(n);
	}
	function Y0() {
		(nl = !1),
			En !== null && Wo(En) && (En = null),
			Pn !== null && Wo(Pn) && (Pn = null),
			An !== null && Wo(An) && (An = null),
			Pi.forEach(wd),
			Ai.forEach(wd);
	}
	function Ri(e, n) {
		e.blockedOn === n &&
			((e.blockedOn = null),
			nl ||
				((nl = !0),
				r.unstable_scheduleCallback(r.unstable_NormalPriority, Y0)));
	}
	function ji(e) {
		function n(f) {
			return Ri(f, e);
		}
		if (0 < Ho.length) {
			Ri(Ho[0], e);
			for (var o = 1; o < Ho.length; o++) {
				var a = Ho[o];
				a.blockedOn === e && (a.blockedOn = null);
			}
		}
		for (
			En !== null && Ri(En, e),
				Pn !== null && Ri(Pn, e),
				An !== null && Ri(An, e),
				Pi.forEach(n),
				Ai.forEach(n),
				o = 0;
			o < bn.length;
			o++
		)
			(a = bn[o]), a.blockedOn === e && (a.blockedOn = null);
		for (; 0 < bn.length && ((o = bn[0]), o.blockedOn === null); )
			yd(o), o.blockedOn === null && bn.shift();
	}
	var kr = H.ReactCurrentBatchConfig,
		Ko = !0;
	function Q0(e, n, o, a) {
		var f = Pe,
			p = kr.transition;
		kr.transition = null;
		try {
			(Pe = 1), rl(e, n, o, a);
		} finally {
			(Pe = f), (kr.transition = p);
		}
	}
	function X0(e, n, o, a) {
		var f = Pe,
			p = kr.transition;
		kr.transition = null;
		try {
			(Pe = 4), rl(e, n, o, a);
		} finally {
			(Pe = f), (kr.transition = p);
		}
	}
	function rl(e, n, o, a) {
		if (Ko) {
			var f = il(e, n, o, a);
			if (f === null) Sl(e, n, a, qo, o), vd(e, a);
			else if (G0(f, e, n, o, a)) a.stopPropagation();
			else if ((vd(e, a), n & 4 && -1 < q0.indexOf(e))) {
				for (; f !== null; ) {
					var p = Bi(f);
					if (
						(p !== null && hd(p),
						(p = il(e, n, o, a)),
						p === null && Sl(e, n, a, qo, o),
						p === f)
					)
						break;
					f = p;
				}
				f !== null && a.stopPropagation();
			} else Sl(e, n, a, null, o);
		}
	}
	var qo = null;
	function il(e, n, o, a) {
		if (((qo = null), (e = Ka(a)), (e = Zn(e)), e !== null))
			if (((n = Xn(e)), n === null)) e = null;
			else if (((o = n.tag), o === 13)) {
				if (((e = rd(n)), e !== null)) return e;
				e = null;
			} else if (o === 3) {
				if (n.stateNode.current.memoizedState.isDehydrated)
					return n.tag === 3 ? n.stateNode.containerInfo : null;
				e = null;
			} else n !== e && (e = null);
		return (qo = e), null;
	}
	function xd(e) {
		switch (e) {
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart":
				return 1;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "toggle":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave":
				return 4;
			case "message":
				switch (V0()) {
					case Xa:
						return 1;
					case ud:
						return 4;
					case zo:
					case z0:
						return 16;
					case cd:
						return 536870912;
					default:
						return 16;
				}
			default:
				return 16;
		}
	}
	var Rn = null,
		ol = null,
		Go = null;
	function Sd() {
		if (Go) return Go;
		var e,
			n = ol,
			o = n.length,
			a,
			f = "value" in Rn ? Rn.value : Rn.textContent,
			p = f.length;
		for (e = 0; e < o && n[e] === f[e]; e++);
		var v = o - e;
		for (a = 1; a <= v && n[o - a] === f[p - a]; a++);
		return (Go = f.slice(e, 1 < a ? 1 - a : void 0));
	}
	function Yo(e) {
		var n = e.keyCode;
		return (
			"charCode" in e
				? ((e = e.charCode), e === 0 && n === 13 && (e = 13))
				: (e = n),
			e === 10 && (e = 13),
			32 <= e || e === 13 ? e : 0
		);
	}
	function Qo() {
		return !0;
	}
	function Td() {
		return !1;
	}
	function kt(e) {
		function n(o, a, f, p, v) {
			(this._reactName = o),
				(this._targetInst = f),
				(this.type = a),
				(this.nativeEvent = p),
				(this.target = v),
				(this.currentTarget = null);
			for (var x in e)
				e.hasOwnProperty(x) && ((o = e[x]), (this[x] = o ? o(p) : p[x]));
			return (
				(this.isDefaultPrevented = (
					p.defaultPrevented != null
						? p.defaultPrevented
						: p.returnValue === !1
				)
					? Qo
					: Td),
				(this.isPropagationStopped = Td),
				this
			);
		}
		return (
			q(n.prototype, {
				preventDefault: function () {
					this.defaultPrevented = !0;
					var o = this.nativeEvent;
					o &&
						(o.preventDefault
							? o.preventDefault()
							: typeof o.returnValue != "unknown" && (o.returnValue = !1),
						(this.isDefaultPrevented = Qo));
				},
				stopPropagation: function () {
					var o = this.nativeEvent;
					o &&
						(o.stopPropagation
							? o.stopPropagation()
							: typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0),
						(this.isPropagationStopped = Qo));
				},
				persist: function () {},
				isPersistent: Qo,
			}),
			n
		);
	}
	var Cr = {
			eventPhase: 0,
			bubbles: 0,
			cancelable: 0,
			timeStamp: function (e) {
				return e.timeStamp || Date.now();
			},
			defaultPrevented: 0,
			isTrusted: 0,
		},
		sl = kt(Cr),
		_i = q({}, Cr, { view: 0, detail: 0 }),
		Z0 = kt(_i),
		al,
		ll,
		Oi,
		Xo = q({}, _i, {
			screenX: 0,
			screenY: 0,
			clientX: 0,
			clientY: 0,
			pageX: 0,
			pageY: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			getModifierState: cl,
			button: 0,
			buttons: 0,
			relatedTarget: function (e) {
				return e.relatedTarget === void 0
					? e.fromElement === e.srcElement
						? e.toElement
						: e.fromElement
					: e.relatedTarget;
			},
			movementX: function (e) {
				return "movementX" in e
					? e.movementX
					: (e !== Oi &&
							(Oi && e.type === "mousemove"
								? ((al = e.screenX - Oi.screenX), (ll = e.screenY - Oi.screenY))
								: (ll = al = 0),
							(Oi = e)),
						al);
			},
			movementY: function (e) {
				return "movementY" in e ? e.movementY : ll;
			},
		}),
		kd = kt(Xo),
		J0 = q({}, Xo, { dataTransfer: 0 }),
		e1 = kt(J0),
		t1 = q({}, _i, { relatedTarget: 0 }),
		ul = kt(t1),
		n1 = q({}, Cr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
		r1 = kt(n1),
		i1 = q({}, Cr, {
			clipboardData: function (e) {
				return "clipboardData" in e ? e.clipboardData : window.clipboardData;
			},
		}),
		o1 = kt(i1),
		s1 = q({}, Cr, { data: 0 }),
		Cd = kt(s1),
		a1 = {
			Esc: "Escape",
			Spacebar: " ",
			Left: "ArrowLeft",
			Up: "ArrowUp",
			Right: "ArrowRight",
			Down: "ArrowDown",
			Del: "Delete",
			Win: "OS",
			Menu: "ContextMenu",
			Apps: "ContextMenu",
			Scroll: "ScrollLock",
			MozPrintableKey: "Unidentified",
		},
		l1 = {
			8: "Backspace",
			9: "Tab",
			12: "Clear",
			13: "Enter",
			16: "Shift",
			17: "Control",
			18: "Alt",
			19: "Pause",
			20: "CapsLock",
			27: "Escape",
			32: " ",
			33: "PageUp",
			34: "PageDown",
			35: "End",
			36: "Home",
			37: "ArrowLeft",
			38: "ArrowUp",
			39: "ArrowRight",
			40: "ArrowDown",
			45: "Insert",
			46: "Delete",
			112: "F1",
			113: "F2",
			114: "F3",
			115: "F4",
			116: "F5",
			117: "F6",
			118: "F7",
			119: "F8",
			120: "F9",
			121: "F10",
			122: "F11",
			123: "F12",
			144: "NumLock",
			145: "ScrollLock",
			224: "Meta",
		},
		u1 = {
			Alt: "altKey",
			Control: "ctrlKey",
			Meta: "metaKey",
			Shift: "shiftKey",
		};
	function c1(e) {
		var n = this.nativeEvent;
		return n.getModifierState
			? n.getModifierState(e)
			: (e = u1[e])
				? !!n[e]
				: !1;
	}
	function cl() {
		return c1;
	}
	var f1 = q({}, _i, {
			key: function (e) {
				if (e.key) {
					var n = a1[e.key] || e.key;
					if (n !== "Unidentified") return n;
				}
				return e.type === "keypress"
					? ((e = Yo(e)), e === 13 ? "Enter" : String.fromCharCode(e))
					: e.type === "keydown" || e.type === "keyup"
						? l1[e.keyCode] || "Unidentified"
						: "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: cl,
			charCode: function (e) {
				return e.type === "keypress" ? Yo(e) : 0;
			},
			keyCode: function (e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function (e) {
				return e.type === "keypress"
					? Yo(e)
					: e.type === "keydown" || e.type === "keyup"
						? e.keyCode
						: 0;
			},
		}),
		d1 = kt(f1),
		h1 = q({}, Xo, {
			pointerId: 0,
			width: 0,
			height: 0,
			pressure: 0,
			tangentialPressure: 0,
			tiltX: 0,
			tiltY: 0,
			twist: 0,
			pointerType: 0,
			isPrimary: 0,
		}),
		Ed = kt(h1),
		p1 = q({}, _i, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: cl,
		}),
		m1 = kt(p1),
		g1 = q({}, Cr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
		v1 = kt(g1),
		y1 = q({}, Xo, {
			deltaX: function (e) {
				return "deltaX" in e
					? e.deltaX
					: "wheelDeltaX" in e
						? -e.wheelDeltaX
						: 0;
			},
			deltaY: function (e) {
				return "deltaY" in e
					? e.deltaY
					: "wheelDeltaY" in e
						? -e.wheelDeltaY
						: "wheelDelta" in e
							? -e.wheelDelta
							: 0;
			},
			deltaZ: 0,
			deltaMode: 0,
		}),
		w1 = kt(y1),
		x1 = [9, 13, 27, 32],
		fl = d && "CompositionEvent" in window,
		Mi = null;
	d && "documentMode" in document && (Mi = document.documentMode);
	var S1 = d && "TextEvent" in window && !Mi,
		Pd = d && (!fl || (Mi && 8 < Mi && 11 >= Mi)),
		Ad = " ",
		bd = !1;
	function Rd(e, n) {
		switch (e) {
			case "keyup":
				return x1.indexOf(n.keyCode) !== -1;
			case "keydown":
				return n.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout":
				return !0;
			default:
				return !1;
		}
	}
	function jd(e) {
		return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
	}
	var Er = !1;
	function T1(e, n) {
		switch (e) {
			case "compositionend":
				return jd(n);
			case "keypress":
				return n.which !== 32 ? null : ((bd = !0), Ad);
			case "textInput":
				return (e = n.data), e === Ad && bd ? null : e;
			default:
				return null;
		}
	}
	function k1(e, n) {
		if (Er)
			return e === "compositionend" || (!fl && Rd(e, n))
				? ((e = Sd()), (Go = ol = Rn = null), (Er = !1), e)
				: null;
		switch (e) {
			case "paste":
				return null;
			case "keypress":
				if (!(n.ctrlKey || n.altKey || n.metaKey) || (n.ctrlKey && n.altKey)) {
					if (n.char && 1 < n.char.length) return n.char;
					if (n.which) return String.fromCharCode(n.which);
				}
				return null;
			case "compositionend":
				return Pd && n.locale !== "ko" ? null : n.data;
			default:
				return null;
		}
	}
	var C1 = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0,
	};
	function _d(e) {
		var n = e && e.nodeName && e.nodeName.toLowerCase();
		return n === "input" ? !!C1[e.type] : n === "textarea";
	}
	function Od(e, n, o, a) {
		Zf(a),
			(n = ns(n, "onChange")),
			0 < n.length &&
				((o = new sl("onChange", "change", null, o, a)),
				e.push({ event: o, listeners: n }));
	}
	var Di = null,
		Li = null;
	function E1(e) {
		Qd(e, 0);
	}
	function Zo(e) {
		var n = jr(e);
		if (Ft(n)) return e;
	}
	function P1(e, n) {
		if (e === "change") return n;
	}
	var Md = !1;
	if (d) {
		var dl;
		if (d) {
			var hl = "oninput" in document;
			if (!hl) {
				var Dd = document.createElement("div");
				Dd.setAttribute("oninput", "return;"),
					(hl = typeof Dd.oninput == "function");
			}
			dl = hl;
		} else dl = !1;
		Md = dl && (!document.documentMode || 9 < document.documentMode);
	}
	function Ld() {
		Di && (Di.detachEvent("onpropertychange", Id), (Li = Di = null));
	}
	function Id(e) {
		if (e.propertyName === "value" && Zo(Li)) {
			var n = [];
			Od(n, Li, e, Ka(e)), nd(E1, n);
		}
	}
	function A1(e, n, o) {
		e === "focusin"
			? (Ld(), (Di = n), (Li = o), Di.attachEvent("onpropertychange", Id))
			: e === "focusout" && Ld();
	}
	function b1(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown")
			return Zo(Li);
	}
	function R1(e, n) {
		if (e === "click") return Zo(n);
	}
	function j1(e, n) {
		if (e === "input" || e === "change") return Zo(n);
	}
	function _1(e, n) {
		return (e === n && (e !== 0 || 1 / e === 1 / n)) || (e !== e && n !== n);
	}
	var Bt = typeof Object.is == "function" ? Object.is : _1;
	function Ii(e, n) {
		if (Bt(e, n)) return !0;
		if (
			typeof e != "object" ||
			e === null ||
			typeof n != "object" ||
			n === null
		)
			return !1;
		var o = Object.keys(e),
			a = Object.keys(n);
		if (o.length !== a.length) return !1;
		for (a = 0; a < o.length; a++) {
			var f = o[a];
			if (!h.call(n, f) || !Bt(e[f], n[f])) return !1;
		}
		return !0;
	}
	function Nd(e) {
		for (; e && e.firstChild; ) e = e.firstChild;
		return e;
	}
	function Vd(e, n) {
		var o = Nd(e);
		e = 0;
		for (var a; o; ) {
			if (o.nodeType === 3) {
				if (((a = e + o.textContent.length), e <= n && a >= n))
					return { node: o, offset: n - e };
				e = a;
			}
			e: {
				for (; o; ) {
					if (o.nextSibling) {
						o = o.nextSibling;
						break e;
					}
					o = o.parentNode;
				}
				o = void 0;
			}
			o = Nd(o);
		}
	}
	function zd(e, n) {
		return e && n
			? e === n
				? !0
				: e && e.nodeType === 3
					? !1
					: n && n.nodeType === 3
						? zd(e, n.parentNode)
						: "contains" in e
							? e.contains(n)
							: e.compareDocumentPosition
								? !!(e.compareDocumentPosition(n) & 16)
								: !1
			: !1;
	}
	function Fd() {
		for (var e = window, n = Lo(); n instanceof e.HTMLIFrameElement; ) {
			try {
				var o = typeof n.contentWindow.location.href == "string";
			} catch {
				o = !1;
			}
			if (o) e = n.contentWindow;
			else break;
			n = Lo(e.document);
		}
		return n;
	}
	function pl(e) {
		var n = e && e.nodeName && e.nodeName.toLowerCase();
		return (
			n &&
			((n === "input" &&
				(e.type === "text" ||
					e.type === "search" ||
					e.type === "tel" ||
					e.type === "url" ||
					e.type === "password")) ||
				n === "textarea" ||
				e.contentEditable === "true")
		);
	}
	function O1(e) {
		var n = Fd(),
			o = e.focusedElem,
			a = e.selectionRange;
		if (
			n !== o &&
			o &&
			o.ownerDocument &&
			zd(o.ownerDocument.documentElement, o)
		) {
			if (a !== null && pl(o)) {
				if (
					((n = a.start),
					(e = a.end),
					e === void 0 && (e = n),
					"selectionStart" in o)
				)
					(o.selectionStart = n),
						(o.selectionEnd = Math.min(e, o.value.length));
				else if (
					((e = ((n = o.ownerDocument || document) && n.defaultView) || window),
					e.getSelection)
				) {
					e = e.getSelection();
					var f = o.textContent.length,
						p = Math.min(a.start, f);
					(a = a.end === void 0 ? p : Math.min(a.end, f)),
						!e.extend && p > a && ((f = a), (a = p), (p = f)),
						(f = Vd(o, p));
					var v = Vd(o, a);
					f &&
						v &&
						(e.rangeCount !== 1 ||
							e.anchorNode !== f.node ||
							e.anchorOffset !== f.offset ||
							e.focusNode !== v.node ||
							e.focusOffset !== v.offset) &&
						((n = n.createRange()),
						n.setStart(f.node, f.offset),
						e.removeAllRanges(),
						p > a
							? (e.addRange(n), e.extend(v.node, v.offset))
							: (n.setEnd(v.node, v.offset), e.addRange(n)));
				}
			}
			for (n = [], e = o; (e = e.parentNode); )
				e.nodeType === 1 &&
					n.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
			for (typeof o.focus == "function" && o.focus(), o = 0; o < n.length; o++)
				(e = n[o]),
					(e.element.scrollLeft = e.left),
					(e.element.scrollTop = e.top);
		}
	}
	var M1 = d && "documentMode" in document && 11 >= document.documentMode,
		Pr = null,
		ml = null,
		Ni = null,
		gl = !1;
	function $d(e, n, o) {
		var a =
			o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
		gl ||
			Pr == null ||
			Pr !== Lo(a) ||
			((a = Pr),
			"selectionStart" in a && pl(a)
				? (a = { start: a.selectionStart, end: a.selectionEnd })
				: ((a = (
						(a.ownerDocument && a.ownerDocument.defaultView) ||
						window
					).getSelection()),
					(a = {
						anchorNode: a.anchorNode,
						anchorOffset: a.anchorOffset,
						focusNode: a.focusNode,
						focusOffset: a.focusOffset,
					})),
			(Ni && Ii(Ni, a)) ||
				((Ni = a),
				(a = ns(ml, "onSelect")),
				0 < a.length &&
					((n = new sl("onSelect", "select", null, n, o)),
					e.push({ event: n, listeners: a }),
					(n.target = Pr))));
	}
	function Jo(e, n) {
		var o = {};
		return (
			(o[e.toLowerCase()] = n.toLowerCase()),
			(o["Webkit" + e] = "webkit" + n),
			(o["Moz" + e] = "moz" + n),
			o
		);
	}
	var Ar = {
			animationend: Jo("Animation", "AnimationEnd"),
			animationiteration: Jo("Animation", "AnimationIteration"),
			animationstart: Jo("Animation", "AnimationStart"),
			transitionend: Jo("Transition", "TransitionEnd"),
		},
		vl = {},
		Bd = {};
	d &&
		((Bd = document.createElement("div").style),
		"AnimationEvent" in window ||
			(delete Ar.animationend.animation,
			delete Ar.animationiteration.animation,
			delete Ar.animationstart.animation),
		"TransitionEvent" in window || delete Ar.transitionend.transition);
	function es(e) {
		if (vl[e]) return vl[e];
		if (!Ar[e]) return e;
		var n = Ar[e],
			o;
		for (o in n) if (n.hasOwnProperty(o) && o in Bd) return (vl[e] = n[o]);
		return e;
	}
	var Ud = es("animationend"),
		Hd = es("animationiteration"),
		Wd = es("animationstart"),
		Kd = es("transitionend"),
		qd = new Map(),
		Gd =
			"abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
				" ",
			);
	function jn(e, n) {
		qd.set(e, n), u(n, [e]);
	}
	for (var yl = 0; yl < Gd.length; yl++) {
		var wl = Gd[yl],
			D1 = wl.toLowerCase(),
			L1 = wl[0].toUpperCase() + wl.slice(1);
		jn(D1, "on" + L1);
	}
	jn(Ud, "onAnimationEnd"),
		jn(Hd, "onAnimationIteration"),
		jn(Wd, "onAnimationStart"),
		jn("dblclick", "onDoubleClick"),
		jn("focusin", "onFocus"),
		jn("focusout", "onBlur"),
		jn(Kd, "onTransitionEnd"),
		c("onMouseEnter", ["mouseout", "mouseover"]),
		c("onMouseLeave", ["mouseout", "mouseover"]),
		c("onPointerEnter", ["pointerout", "pointerover"]),
		c("onPointerLeave", ["pointerout", "pointerover"]),
		u(
			"onChange",
			"change click focusin focusout input keydown keyup selectionchange".split(
				" ",
			),
		),
		u(
			"onSelect",
			"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
				" ",
			),
		),
		u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
		u(
			"onCompositionEnd",
			"compositionend focusout keydown keypress keyup mousedown".split(" "),
		),
		u(
			"onCompositionStart",
			"compositionstart focusout keydown keypress keyup mousedown".split(" "),
		),
		u(
			"onCompositionUpdate",
			"compositionupdate focusout keydown keypress keyup mousedown".split(" "),
		);
	var Vi =
			"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
				" ",
			),
		I1 = new Set(
			"cancel close invalid load scroll toggle".split(" ").concat(Vi),
		);
	function Yd(e, n, o) {
		var a = e.type || "unknown-event";
		(e.currentTarget = o), D0(a, n, void 0, e), (e.currentTarget = null);
	}
	function Qd(e, n) {
		n = (n & 4) !== 0;
		for (var o = 0; o < e.length; o++) {
			var a = e[o],
				f = a.event;
			a = a.listeners;
			e: {
				var p = void 0;
				if (n)
					for (var v = a.length - 1; 0 <= v; v--) {
						var x = a[v],
							T = x.instance,
							O = x.currentTarget;
						if (((x = x.listener), T !== p && f.isPropagationStopped()))
							break e;
						Yd(f, x, O), (p = T);
					}
				else
					for (v = 0; v < a.length; v++) {
						if (
							((x = a[v]),
							(T = x.instance),
							(O = x.currentTarget),
							(x = x.listener),
							T !== p && f.isPropagationStopped())
						)
							break e;
						Yd(f, x, O), (p = T);
					}
			}
		}
		if (Vo) throw ((e = Qa), (Vo = !1), (Qa = null), e);
	}
	function je(e, n) {
		var o = n[Al];
		o === void 0 && (o = n[Al] = new Set());
		var a = e + "__bubble";
		o.has(a) || (Xd(n, e, 2, !1), o.add(a));
	}
	function xl(e, n, o) {
		var a = 0;
		n && (a |= 4), Xd(o, e, a, n);
	}
	var ts = "_reactListening" + Math.random().toString(36).slice(2);
	function zi(e) {
		if (!e[ts]) {
			(e[ts] = !0),
				s.forEach(function (o) {
					o !== "selectionchange" && (I1.has(o) || xl(o, !1, e), xl(o, !0, e));
				});
			var n = e.nodeType === 9 ? e : e.ownerDocument;
			n === null || n[ts] || ((n[ts] = !0), xl("selectionchange", !1, n));
		}
	}
	function Xd(e, n, o, a) {
		switch (xd(n)) {
			case 1:
				var f = Q0;
				break;
			case 4:
				f = X0;
				break;
			default:
				f = rl;
		}
		(o = f.bind(null, n, o, e)),
			(f = void 0),
			!Ya ||
				(n !== "touchstart" && n !== "touchmove" && n !== "wheel") ||
				(f = !0),
			a
				? f !== void 0
					? e.addEventListener(n, o, { capture: !0, passive: f })
					: e.addEventListener(n, o, !0)
				: f !== void 0
					? e.addEventListener(n, o, { passive: f })
					: e.addEventListener(n, o, !1);
	}
	function Sl(e, n, o, a, f) {
		var p = a;
		if ((n & 1) === 0 && (n & 2) === 0 && a !== null)
			e: for (;;) {
				if (a === null) return;
				var v = a.tag;
				if (v === 3 || v === 4) {
					var x = a.stateNode.containerInfo;
					if (x === f || (x.nodeType === 8 && x.parentNode === f)) break;
					if (v === 4)
						for (v = a.return; v !== null; ) {
							var T = v.tag;
							if (
								(T === 3 || T === 4) &&
								((T = v.stateNode.containerInfo),
								T === f || (T.nodeType === 8 && T.parentNode === f))
							)
								return;
							v = v.return;
						}
					for (; x !== null; ) {
						if (((v = Zn(x)), v === null)) return;
						if (((T = v.tag), T === 5 || T === 6)) {
							a = p = v;
							continue e;
						}
						x = x.parentNode;
					}
				}
				a = a.return;
			}
		nd(function () {
			var O = p,
				V = Ka(o),
				z = [];
			e: {
				var N = qd.get(e);
				if (N !== void 0) {
					var Q = sl,
						J = e;
					switch (e) {
						case "keypress":
							if (Yo(o) === 0) break e;
						case "keydown":
						case "keyup":
							Q = d1;
							break;
						case "focusin":
							(J = "focus"), (Q = ul);
							break;
						case "focusout":
							(J = "blur"), (Q = ul);
							break;
						case "beforeblur":
						case "afterblur":
							Q = ul;
							break;
						case "click":
							if (o.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							Q = kd;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							Q = e1;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							Q = m1;
							break;
						case Ud:
						case Hd:
						case Wd:
							Q = r1;
							break;
						case Kd:
							Q = v1;
							break;
						case "scroll":
							Q = Z0;
							break;
						case "wheel":
							Q = w1;
							break;
						case "copy":
						case "cut":
						case "paste":
							Q = o1;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							Q = Ed;
					}
					var ee = (n & 4) !== 0,
						Be = !ee && e === "scroll",
						R = ee ? (N !== null ? N + "Capture" : null) : N;
					ee = [];
					for (var C = O, j; C !== null; ) {
						j = C;
						var U = j.stateNode;
						if (
							(j.tag === 5 &&
								U !== null &&
								((j = U),
								R !== null &&
									((U = Si(C, R)), U != null && ee.push(Fi(C, U, j)))),
							Be)
						)
							break;
						C = C.return;
					}
					0 < ee.length &&
						((N = new Q(N, J, null, o, V)),
						z.push({ event: N, listeners: ee }));
				}
			}
			if ((n & 7) === 0) {
				e: {
					if (
						((N = e === "mouseover" || e === "pointerover"),
						(Q = e === "mouseout" || e === "pointerout"),
						N &&
							o !== Wa &&
							(J = o.relatedTarget || o.fromElement) &&
							(Zn(J) || J[cn]))
					)
						break e;
					if (
						(Q || N) &&
						((N =
							V.window === V
								? V
								: (N = V.ownerDocument)
									? N.defaultView || N.parentWindow
									: window),
						Q
							? ((J = o.relatedTarget || o.toElement),
								(Q = O),
								(J = J ? Zn(J) : null),
								J !== null &&
									((Be = Xn(J)), J !== Be || (J.tag !== 5 && J.tag !== 6)) &&
									(J = null))
							: ((Q = null), (J = O)),
						Q !== J)
					) {
						if (
							((ee = kd),
							(U = "onMouseLeave"),
							(R = "onMouseEnter"),
							(C = "mouse"),
							(e === "pointerout" || e === "pointerover") &&
								((ee = Ed),
								(U = "onPointerLeave"),
								(R = "onPointerEnter"),
								(C = "pointer")),
							(Be = Q == null ? N : jr(Q)),
							(j = J == null ? N : jr(J)),
							(N = new ee(U, C + "leave", Q, o, V)),
							(N.target = Be),
							(N.relatedTarget = j),
							(U = null),
							Zn(V) === O &&
								((ee = new ee(R, C + "enter", J, o, V)),
								(ee.target = j),
								(ee.relatedTarget = Be),
								(U = ee)),
							(Be = U),
							Q && J)
						)
							t: {
								for (ee = Q, R = J, C = 0, j = ee; j; j = br(j)) C++;
								for (j = 0, U = R; U; U = br(U)) j++;
								for (; 0 < C - j; ) (ee = br(ee)), C--;
								for (; 0 < j - C; ) (R = br(R)), j--;
								for (; C--; ) {
									if (ee === R || (R !== null && ee === R.alternate)) break t;
									(ee = br(ee)), (R = br(R));
								}
								ee = null;
							}
						else ee = null;
						Q !== null && Zd(z, N, Q, ee, !1),
							J !== null && Be !== null && Zd(z, Be, J, ee, !0);
					}
				}
				e: {
					if (
						((N = O ? jr(O) : window),
						(Q = N.nodeName && N.nodeName.toLowerCase()),
						Q === "select" || (Q === "input" && N.type === "file"))
					)
						var ne = P1;
					else if (_d(N))
						if (Md) ne = j1;
						else {
							ne = b1;
							var oe = A1;
						}
					else
						(Q = N.nodeName) &&
							Q.toLowerCase() === "input" &&
							(N.type === "checkbox" || N.type === "radio") &&
							(ne = R1);
					if (ne && (ne = ne(e, O))) {
						Od(z, ne, o, V);
						break e;
					}
					oe && oe(e, N, O),
						e === "focusout" &&
							(oe = N._wrapperState) &&
							oe.controlled &&
							N.type === "number" &&
							Fa(N, "number", N.value);
				}
				switch (((oe = O ? jr(O) : window), e)) {
					case "focusin":
						(_d(oe) || oe.contentEditable === "true") &&
							((Pr = oe), (ml = O), (Ni = null));
						break;
					case "focusout":
						Ni = ml = Pr = null;
						break;
					case "mousedown":
						gl = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						(gl = !1), $d(z, o, V);
						break;
					case "selectionchange":
						if (M1) break;
					case "keydown":
					case "keyup":
						$d(z, o, V);
				}
				var se;
				if (fl)
					e: {
						switch (e) {
							case "compositionstart":
								var ue = "onCompositionStart";
								break e;
							case "compositionend":
								ue = "onCompositionEnd";
								break e;
							case "compositionupdate":
								ue = "onCompositionUpdate";
								break e;
						}
						ue = void 0;
					}
				else
					Er
						? Rd(e, o) && (ue = "onCompositionEnd")
						: e === "keydown" &&
							o.keyCode === 229 &&
							(ue = "onCompositionStart");
				ue &&
					(Pd &&
						o.locale !== "ko" &&
						(Er || ue !== "onCompositionStart"
							? ue === "onCompositionEnd" && Er && (se = Sd())
							: ((Rn = V),
								(ol = "value" in Rn ? Rn.value : Rn.textContent),
								(Er = !0))),
					(oe = ns(O, ue)),
					0 < oe.length &&
						((ue = new Cd(ue, e, null, o, V)),
						z.push({ event: ue, listeners: oe }),
						se
							? (ue.data = se)
							: ((se = jd(o)), se !== null && (ue.data = se)))),
					(se = S1 ? T1(e, o) : k1(e, o)) &&
						((O = ns(O, "onBeforeInput")),
						0 < O.length &&
							((V = new Cd("onBeforeInput", "beforeinput", null, o, V)),
							z.push({ event: V, listeners: O }),
							(V.data = se)));
			}
			Qd(z, n);
		});
	}
	function Fi(e, n, o) {
		return { instance: e, listener: n, currentTarget: o };
	}
	function ns(e, n) {
		for (var o = n + "Capture", a = []; e !== null; ) {
			var f = e,
				p = f.stateNode;
			f.tag === 5 &&
				p !== null &&
				((f = p),
				(p = Si(e, o)),
				p != null && a.unshift(Fi(e, p, f)),
				(p = Si(e, n)),
				p != null && a.push(Fi(e, p, f))),
				(e = e.return);
		}
		return a;
	}
	function br(e) {
		if (e === null) return null;
		do e = e.return;
		while (e && e.tag !== 5);
		return e || null;
	}
	function Zd(e, n, o, a, f) {
		for (var p = n._reactName, v = []; o !== null && o !== a; ) {
			var x = o,
				T = x.alternate,
				O = x.stateNode;
			if (T !== null && T === a) break;
			x.tag === 5 &&
				O !== null &&
				((x = O),
				f
					? ((T = Si(o, p)), T != null && v.unshift(Fi(o, T, x)))
					: f || ((T = Si(o, p)), T != null && v.push(Fi(o, T, x)))),
				(o = o.return);
		}
		v.length !== 0 && e.push({ event: n, listeners: v });
	}
	var N1 = /\r\n?/g,
		V1 = /\u0000|\uFFFD/g;
	function Jd(e) {
		return (typeof e == "string" ? e : "" + e)
			.replace(
				N1,
				`
`,
			)
			.replace(V1, "");
	}
	function rs(e, n, o) {
		if (((n = Jd(n)), Jd(e) !== n && o)) throw Error(i(425));
	}
	function is() {}
	var Tl = null,
		kl = null;
	function Cl(e, n) {
		return (
			e === "textarea" ||
			e === "noscript" ||
			typeof n.children == "string" ||
			typeof n.children == "number" ||
			(typeof n.dangerouslySetInnerHTML == "object" &&
				n.dangerouslySetInnerHTML !== null &&
				n.dangerouslySetInnerHTML.__html != null)
		);
	}
	var El = typeof setTimeout == "function" ? setTimeout : void 0,
		z1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
		eh = typeof Promise == "function" ? Promise : void 0,
		F1 =
			typeof queueMicrotask == "function"
				? queueMicrotask
				: typeof eh < "u"
					? function (e) {
							return eh.resolve(null).then(e).catch($1);
						}
					: El;
	function $1(e) {
		setTimeout(function () {
			throw e;
		});
	}
	function Pl(e, n) {
		var o = n,
			a = 0;
		do {
			var f = o.nextSibling;
			if ((e.removeChild(o), f && f.nodeType === 8))
				if (((o = f.data), o === "/$")) {
					if (a === 0) {
						e.removeChild(f), ji(n);
						return;
					}
					a--;
				} else (o !== "$" && o !== "$?" && o !== "$!") || a++;
			o = f;
		} while (o);
		ji(n);
	}
	function _n(e) {
		for (; e != null; e = e.nextSibling) {
			var n = e.nodeType;
			if (n === 1 || n === 3) break;
			if (n === 8) {
				if (((n = e.data), n === "$" || n === "$!" || n === "$?")) break;
				if (n === "/$") return null;
			}
		}
		return e;
	}
	function th(e) {
		e = e.previousSibling;
		for (var n = 0; e; ) {
			if (e.nodeType === 8) {
				var o = e.data;
				if (o === "$" || o === "$!" || o === "$?") {
					if (n === 0) return e;
					n--;
				} else o === "/$" && n++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	var Rr = Math.random().toString(36).slice(2),
		en = "__reactFiber$" + Rr,
		$i = "__reactProps$" + Rr,
		cn = "__reactContainer$" + Rr,
		Al = "__reactEvents$" + Rr,
		B1 = "__reactListeners$" + Rr,
		U1 = "__reactHandles$" + Rr;
	function Zn(e) {
		var n = e[en];
		if (n) return n;
		for (var o = e.parentNode; o; ) {
			if ((n = o[cn] || o[en])) {
				if (
					((o = n.alternate),
					n.child !== null || (o !== null && o.child !== null))
				)
					for (e = th(e); e !== null; ) {
						if ((o = e[en])) return o;
						e = th(e);
					}
				return n;
			}
			(e = o), (o = e.parentNode);
		}
		return null;
	}
	function Bi(e) {
		return (
			(e = e[en] || e[cn]),
			!e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
				? null
				: e
		);
	}
	function jr(e) {
		if (e.tag === 5 || e.tag === 6) return e.stateNode;
		throw Error(i(33));
	}
	function os(e) {
		return e[$i] || null;
	}
	var bl = [],
		_r = -1;
	function On(e) {
		return { current: e };
	}
	function _e(e) {
		0 > _r || ((e.current = bl[_r]), (bl[_r] = null), _r--);
	}
	function Re(e, n) {
		_r++, (bl[_r] = e.current), (e.current = n);
	}
	var Mn = {},
		rt = On(Mn),
		pt = On(!1),
		Jn = Mn;
	function Or(e, n) {
		var o = e.type.contextTypes;
		if (!o) return Mn;
		var a = e.stateNode;
		if (a && a.__reactInternalMemoizedUnmaskedChildContext === n)
			return a.__reactInternalMemoizedMaskedChildContext;
		var f = {},
			p;
		for (p in o) f[p] = n[p];
		return (
			a &&
				((e = e.stateNode),
				(e.__reactInternalMemoizedUnmaskedChildContext = n),
				(e.__reactInternalMemoizedMaskedChildContext = f)),
			f
		);
	}
	function mt(e) {
		return (e = e.childContextTypes), e != null;
	}
	function ss() {
		_e(pt), _e(rt);
	}
	function nh(e, n, o) {
		if (rt.current !== Mn) throw Error(i(168));
		Re(rt, n), Re(pt, o);
	}
	function rh(e, n, o) {
		var a = e.stateNode;
		if (((n = n.childContextTypes), typeof a.getChildContext != "function"))
			return o;
		a = a.getChildContext();
		for (var f in a) if (!(f in n)) throw Error(i(108, ke(e) || "Unknown", f));
		return q({}, o, a);
	}
	function as(e) {
		return (
			(e =
				((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
				Mn),
			(Jn = rt.current),
			Re(rt, e),
			Re(pt, pt.current),
			!0
		);
	}
	function ih(e, n, o) {
		var a = e.stateNode;
		if (!a) throw Error(i(169));
		o
			? ((e = rh(e, n, Jn)),
				(a.__reactInternalMemoizedMergedChildContext = e),
				_e(pt),
				_e(rt),
				Re(rt, e))
			: _e(pt),
			Re(pt, o);
	}
	var fn = null,
		ls = !1,
		Rl = !1;
	function oh(e) {
		fn === null ? (fn = [e]) : fn.push(e);
	}
	function H1(e) {
		(ls = !0), oh(e);
	}
	function Dn() {
		if (!Rl && fn !== null) {
			Rl = !0;
			var e = 0,
				n = Pe;
			try {
				var o = fn;
				for (Pe = 1; e < o.length; e++) {
					var a = o[e];
					do a = a(!0);
					while (a !== null);
				}
				(fn = null), (ls = !1);
			} catch (f) {
				throw (fn !== null && (fn = fn.slice(e + 1)), ad(Xa, Dn), f);
			} finally {
				(Pe = n), (Rl = !1);
			}
		}
		return null;
	}
	var Mr = [],
		Dr = 0,
		us = null,
		cs = 0,
		jt = [],
		_t = 0,
		er = null,
		dn = 1,
		hn = "";
	function tr(e, n) {
		(Mr[Dr++] = cs), (Mr[Dr++] = us), (us = e), (cs = n);
	}
	function sh(e, n, o) {
		(jt[_t++] = dn), (jt[_t++] = hn), (jt[_t++] = er), (er = e);
		var a = dn;
		e = hn;
		var f = 32 - $t(a) - 1;
		(a &= ~(1 << f)), (o += 1);
		var p = 32 - $t(n) + f;
		if (30 < p) {
			var v = f - (f % 5);
			(p = (a & ((1 << v) - 1)).toString(32)),
				(a >>= v),
				(f -= v),
				(dn = (1 << (32 - $t(n) + f)) | (o << f) | a),
				(hn = p + e);
		} else (dn = (1 << p) | (o << f) | a), (hn = e);
	}
	function jl(e) {
		e.return !== null && (tr(e, 1), sh(e, 1, 0));
	}
	function _l(e) {
		for (; e === us; )
			(us = Mr[--Dr]), (Mr[Dr] = null), (cs = Mr[--Dr]), (Mr[Dr] = null);
		for (; e === er; )
			(er = jt[--_t]),
				(jt[_t] = null),
				(hn = jt[--_t]),
				(jt[_t] = null),
				(dn = jt[--_t]),
				(jt[_t] = null);
	}
	var Ct = null,
		Et = null,
		De = !1,
		Ut = null;
	function ah(e, n) {
		var o = Lt(5, null, null, 0);
		(o.elementType = "DELETED"),
			(o.stateNode = n),
			(o.return = e),
			(n = e.deletions),
			n === null ? ((e.deletions = [o]), (e.flags |= 16)) : n.push(o);
	}
	function lh(e, n) {
		switch (e.tag) {
			case 5:
				var o = e.type;
				return (
					(n =
						n.nodeType !== 1 || o.toLowerCase() !== n.nodeName.toLowerCase()
							? null
							: n),
					n !== null
						? ((e.stateNode = n), (Ct = e), (Et = _n(n.firstChild)), !0)
						: !1
				);
			case 6:
				return (
					(n = e.pendingProps === "" || n.nodeType !== 3 ? null : n),
					n !== null ? ((e.stateNode = n), (Ct = e), (Et = null), !0) : !1
				);
			case 13:
				return (
					(n = n.nodeType !== 8 ? null : n),
					n !== null
						? ((o = er !== null ? { id: dn, overflow: hn } : null),
							(e.memoizedState = {
								dehydrated: n,
								treeContext: o,
								retryLane: 1073741824,
							}),
							(o = Lt(18, null, null, 0)),
							(o.stateNode = n),
							(o.return = e),
							(e.child = o),
							(Ct = e),
							(Et = null),
							!0)
						: !1
				);
			default:
				return !1;
		}
	}
	function Ol(e) {
		return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
	}
	function Ml(e) {
		if (De) {
			var n = Et;
			if (n) {
				var o = n;
				if (!lh(e, n)) {
					if (Ol(e)) throw Error(i(418));
					n = _n(o.nextSibling);
					var a = Ct;
					n && lh(e, n)
						? ah(a, o)
						: ((e.flags = (e.flags & -4097) | 2), (De = !1), (Ct = e));
				}
			} else {
				if (Ol(e)) throw Error(i(418));
				(e.flags = (e.flags & -4097) | 2), (De = !1), (Ct = e);
			}
		}
	}
	function uh(e) {
		for (
			e = e.return;
			e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
		)
			e = e.return;
		Ct = e;
	}
	function fs(e) {
		if (e !== Ct) return !1;
		if (!De) return uh(e), (De = !0), !1;
		var n;
		if (
			((n = e.tag !== 3) &&
				!(n = e.tag !== 5) &&
				((n = e.type),
				(n = n !== "head" && n !== "body" && !Cl(e.type, e.memoizedProps))),
			n && (n = Et))
		) {
			if (Ol(e)) throw (ch(), Error(i(418)));
			for (; n; ) ah(e, n), (n = _n(n.nextSibling));
		}
		if ((uh(e), e.tag === 13)) {
			if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
				throw Error(i(317));
			e: {
				for (e = e.nextSibling, n = 0; e; ) {
					if (e.nodeType === 8) {
						var o = e.data;
						if (o === "/$") {
							if (n === 0) {
								Et = _n(e.nextSibling);
								break e;
							}
							n--;
						} else (o !== "$" && o !== "$!" && o !== "$?") || n++;
					}
					e = e.nextSibling;
				}
				Et = null;
			}
		} else Et = Ct ? _n(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ch() {
		for (var e = Et; e; ) e = _n(e.nextSibling);
	}
	function Lr() {
		(Et = Ct = null), (De = !1);
	}
	function Dl(e) {
		Ut === null ? (Ut = [e]) : Ut.push(e);
	}
	var W1 = H.ReactCurrentBatchConfig;
	function Ui(e, n, o) {
		if (
			((e = o.ref),
			e !== null && typeof e != "function" && typeof e != "object")
		) {
			if (o._owner) {
				if (((o = o._owner), o)) {
					if (o.tag !== 1) throw Error(i(309));
					var a = o.stateNode;
				}
				if (!a) throw Error(i(147, e));
				var f = a,
					p = "" + e;
				return n !== null &&
					n.ref !== null &&
					typeof n.ref == "function" &&
					n.ref._stringRef === p
					? n.ref
					: ((n = function (v) {
							var x = f.refs;
							v === null ? delete x[p] : (x[p] = v);
						}),
						(n._stringRef = p),
						n);
			}
			if (typeof e != "string") throw Error(i(284));
			if (!o._owner) throw Error(i(290, e));
		}
		return e;
	}
	function ds(e, n) {
		throw (
			((e = Object.prototype.toString.call(n)),
			Error(
				i(
					31,
					e === "[object Object]"
						? "object with keys {" + Object.keys(n).join(", ") + "}"
						: e,
				),
			))
		);
	}
	function fh(e) {
		var n = e._init;
		return n(e._payload);
	}
	function dh(e) {
		function n(R, C) {
			if (e) {
				var j = R.deletions;
				j === null ? ((R.deletions = [C]), (R.flags |= 16)) : j.push(C);
			}
		}
		function o(R, C) {
			if (!e) return null;
			for (; C !== null; ) n(R, C), (C = C.sibling);
			return null;
		}
		function a(R, C) {
			for (R = new Map(); C !== null; )
				C.key !== null ? R.set(C.key, C) : R.set(C.index, C), (C = C.sibling);
			return R;
		}
		function f(R, C) {
			return (R = Bn(R, C)), (R.index = 0), (R.sibling = null), R;
		}
		function p(R, C, j) {
			return (
				(R.index = j),
				e
					? ((j = R.alternate),
						j !== null
							? ((j = j.index), j < C ? ((R.flags |= 2), C) : j)
							: ((R.flags |= 2), C))
					: ((R.flags |= 1048576), C)
			);
		}
		function v(R) {
			return e && R.alternate === null && (R.flags |= 2), R;
		}
		function x(R, C, j, U) {
			return C === null || C.tag !== 6
				? ((C = Eu(j, R.mode, U)), (C.return = R), C)
				: ((C = f(C, j)), (C.return = R), C);
		}
		function T(R, C, j, U) {
			var ne = j.type;
			return ne === G
				? V(R, C, j.props.children, U, j.key)
				: C !== null &&
						(C.elementType === ne ||
							(typeof ne == "object" &&
								ne !== null &&
								ne.$$typeof === me &&
								fh(ne) === C.type))
					? ((U = f(C, j.props)), (U.ref = Ui(R, C, j)), (U.return = R), U)
					: ((U = Is(j.type, j.key, j.props, null, R.mode, U)),
						(U.ref = Ui(R, C, j)),
						(U.return = R),
						U);
		}
		function O(R, C, j, U) {
			return C === null ||
				C.tag !== 4 ||
				C.stateNode.containerInfo !== j.containerInfo ||
				C.stateNode.implementation !== j.implementation
				? ((C = Pu(j, R.mode, U)), (C.return = R), C)
				: ((C = f(C, j.children || [])), (C.return = R), C);
		}
		function V(R, C, j, U, ne) {
			return C === null || C.tag !== 7
				? ((C = ur(j, R.mode, U, ne)), (C.return = R), C)
				: ((C = f(C, j)), (C.return = R), C);
		}
		function z(R, C, j) {
			if ((typeof C == "string" && C !== "") || typeof C == "number")
				return (C = Eu("" + C, R.mode, j)), (C.return = R), C;
			if (typeof C == "object" && C !== null) {
				switch (C.$$typeof) {
					case $:
						return (
							(j = Is(C.type, C.key, C.props, null, R.mode, j)),
							(j.ref = Ui(R, null, C)),
							(j.return = R),
							j
						);
					case Y:
						return (C = Pu(C, R.mode, j)), (C.return = R), C;
					case me:
						var U = C._init;
						return z(R, U(C._payload), j);
				}
				if (yi(C) || W(C))
					return (C = ur(C, R.mode, j, null)), (C.return = R), C;
				ds(R, C);
			}
			return null;
		}
		function N(R, C, j, U) {
			var ne = C !== null ? C.key : null;
			if ((typeof j == "string" && j !== "") || typeof j == "number")
				return ne !== null ? null : x(R, C, "" + j, U);
			if (typeof j == "object" && j !== null) {
				switch (j.$$typeof) {
					case $:
						return j.key === ne ? T(R, C, j, U) : null;
					case Y:
						return j.key === ne ? O(R, C, j, U) : null;
					case me:
						return (ne = j._init), N(R, C, ne(j._payload), U);
				}
				if (yi(j) || W(j)) return ne !== null ? null : V(R, C, j, U, null);
				ds(R, j);
			}
			return null;
		}
		function Q(R, C, j, U, ne) {
			if ((typeof U == "string" && U !== "") || typeof U == "number")
				return (R = R.get(j) || null), x(C, R, "" + U, ne);
			if (typeof U == "object" && U !== null) {
				switch (U.$$typeof) {
					case $:
						return (
							(R = R.get(U.key === null ? j : U.key) || null), T(C, R, U, ne)
						);
					case Y:
						return (
							(R = R.get(U.key === null ? j : U.key) || null), O(C, R, U, ne)
						);
					case me:
						var oe = U._init;
						return Q(R, C, j, oe(U._payload), ne);
				}
				if (yi(U) || W(U)) return (R = R.get(j) || null), V(C, R, U, ne, null);
				ds(C, U);
			}
			return null;
		}
		function J(R, C, j, U) {
			for (
				var ne = null, oe = null, se = C, ue = (C = 0), Xe = null;
				se !== null && ue < j.length;
				ue++
			) {
				se.index > ue ? ((Xe = se), (se = null)) : (Xe = se.sibling);
				var Te = N(R, se, j[ue], U);
				if (Te === null) {
					se === null && (se = Xe);
					break;
				}
				e && se && Te.alternate === null && n(R, se),
					(C = p(Te, C, ue)),
					oe === null ? (ne = Te) : (oe.sibling = Te),
					(oe = Te),
					(se = Xe);
			}
			if (ue === j.length) return o(R, se), De && tr(R, ue), ne;
			if (se === null) {
				for (; ue < j.length; ue++)
					(se = z(R, j[ue], U)),
						se !== null &&
							((C = p(se, C, ue)),
							oe === null ? (ne = se) : (oe.sibling = se),
							(oe = se));
				return De && tr(R, ue), ne;
			}
			for (se = a(R, se); ue < j.length; ue++)
				(Xe = Q(se, R, ue, j[ue], U)),
					Xe !== null &&
						(e &&
							Xe.alternate !== null &&
							se.delete(Xe.key === null ? ue : Xe.key),
						(C = p(Xe, C, ue)),
						oe === null ? (ne = Xe) : (oe.sibling = Xe),
						(oe = Xe));
			return (
				e &&
					se.forEach(function (Un) {
						return n(R, Un);
					}),
				De && tr(R, ue),
				ne
			);
		}
		function ee(R, C, j, U) {
			var ne = W(j);
			if (typeof ne != "function") throw Error(i(150));
			if (((j = ne.call(j)), j == null)) throw Error(i(151));
			for (
				var oe = (ne = null), se = C, ue = (C = 0), Xe = null, Te = j.next();
				se !== null && !Te.done;
				ue++, Te = j.next()
			) {
				se.index > ue ? ((Xe = se), (se = null)) : (Xe = se.sibling);
				var Un = N(R, se, Te.value, U);
				if (Un === null) {
					se === null && (se = Xe);
					break;
				}
				e && se && Un.alternate === null && n(R, se),
					(C = p(Un, C, ue)),
					oe === null ? (ne = Un) : (oe.sibling = Un),
					(oe = Un),
					(se = Xe);
			}
			if (Te.done) return o(R, se), De && tr(R, ue), ne;
			if (se === null) {
				for (; !Te.done; ue++, Te = j.next())
					(Te = z(R, Te.value, U)),
						Te !== null &&
							((C = p(Te, C, ue)),
							oe === null ? (ne = Te) : (oe.sibling = Te),
							(oe = Te));
				return De && tr(R, ue), ne;
			}
			for (se = a(R, se); !Te.done; ue++, Te = j.next())
				(Te = Q(se, R, ue, Te.value, U)),
					Te !== null &&
						(e &&
							Te.alternate !== null &&
							se.delete(Te.key === null ? ue : Te.key),
						(C = p(Te, C, ue)),
						oe === null ? (ne = Te) : (oe.sibling = Te),
						(oe = Te));
			return (
				e &&
					se.forEach(function (Cw) {
						return n(R, Cw);
					}),
				De && tr(R, ue),
				ne
			);
		}
		function Be(R, C, j, U) {
			if (
				(typeof j == "object" &&
					j !== null &&
					j.type === G &&
					j.key === null &&
					(j = j.props.children),
				typeof j == "object" && j !== null)
			) {
				switch (j.$$typeof) {
					case $:
						e: {
							for (var ne = j.key, oe = C; oe !== null; ) {
								if (oe.key === ne) {
									if (((ne = j.type), ne === G)) {
										if (oe.tag === 7) {
											o(R, oe.sibling),
												(C = f(oe, j.props.children)),
												(C.return = R),
												(R = C);
											break e;
										}
									} else if (
										oe.elementType === ne ||
										(typeof ne == "object" &&
											ne !== null &&
											ne.$$typeof === me &&
											fh(ne) === oe.type)
									) {
										o(R, oe.sibling),
											(C = f(oe, j.props)),
											(C.ref = Ui(R, oe, j)),
											(C.return = R),
											(R = C);
										break e;
									}
									o(R, oe);
									break;
								} else n(R, oe);
								oe = oe.sibling;
							}
							j.type === G
								? ((C = ur(j.props.children, R.mode, U, j.key)),
									(C.return = R),
									(R = C))
								: ((U = Is(j.type, j.key, j.props, null, R.mode, U)),
									(U.ref = Ui(R, C, j)),
									(U.return = R),
									(R = U));
						}
						return v(R);
					case Y:
						e: {
							for (oe = j.key; C !== null; ) {
								if (C.key === oe)
									if (
										C.tag === 4 &&
										C.stateNode.containerInfo === j.containerInfo &&
										C.stateNode.implementation === j.implementation
									) {
										o(R, C.sibling),
											(C = f(C, j.children || [])),
											(C.return = R),
											(R = C);
										break e;
									} else {
										o(R, C);
										break;
									}
								else n(R, C);
								C = C.sibling;
							}
							(C = Pu(j, R.mode, U)), (C.return = R), (R = C);
						}
						return v(R);
					case me:
						return (oe = j._init), Be(R, C, oe(j._payload), U);
				}
				if (yi(j)) return J(R, C, j, U);
				if (W(j)) return ee(R, C, j, U);
				ds(R, j);
			}
			return (typeof j == "string" && j !== "") || typeof j == "number"
				? ((j = "" + j),
					C !== null && C.tag === 6
						? (o(R, C.sibling), (C = f(C, j)), (C.return = R), (R = C))
						: (o(R, C), (C = Eu(j, R.mode, U)), (C.return = R), (R = C)),
					v(R))
				: o(R, C);
		}
		return Be;
	}
	var Ir = dh(!0),
		hh = dh(!1),
		hs = On(null),
		ps = null,
		Nr = null,
		Ll = null;
	function Il() {
		Ll = Nr = ps = null;
	}
	function Nl(e) {
		var n = hs.current;
		_e(hs), (e._currentValue = n);
	}
	function Vl(e, n, o) {
		for (; e !== null; ) {
			var a = e.alternate;
			if (
				((e.childLanes & n) !== n
					? ((e.childLanes |= n), a !== null && (a.childLanes |= n))
					: a !== null && (a.childLanes & n) !== n && (a.childLanes |= n),
				e === o)
			)
				break;
			e = e.return;
		}
	}
	function Vr(e, n) {
		(ps = e),
			(Ll = Nr = null),
			(e = e.dependencies),
			e !== null &&
				e.firstContext !== null &&
				((e.lanes & n) !== 0 && (gt = !0), (e.firstContext = null));
	}
	function Ot(e) {
		var n = e._currentValue;
		if (Ll !== e)
			if (((e = { context: e, memoizedValue: n, next: null }), Nr === null)) {
				if (ps === null) throw Error(i(308));
				(Nr = e), (ps.dependencies = { lanes: 0, firstContext: e });
			} else Nr = Nr.next = e;
		return n;
	}
	var nr = null;
	function zl(e) {
		nr === null ? (nr = [e]) : nr.push(e);
	}
	function ph(e, n, o, a) {
		var f = n.interleaved;
		return (
			f === null ? ((o.next = o), zl(n)) : ((o.next = f.next), (f.next = o)),
			(n.interleaved = o),
			pn(e, a)
		);
	}
	function pn(e, n) {
		e.lanes |= n;
		var o = e.alternate;
		for (o !== null && (o.lanes |= n), o = e, e = e.return; e !== null; )
			(e.childLanes |= n),
				(o = e.alternate),
				o !== null && (o.childLanes |= n),
				(o = e),
				(e = e.return);
		return o.tag === 3 ? o.stateNode : null;
	}
	var Ln = !1;
	function Fl(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: { pending: null, interleaved: null, lanes: 0 },
			effects: null,
		};
	}
	function mh(e, n) {
		(e = e.updateQueue),
			n.updateQueue === e &&
				(n.updateQueue = {
					baseState: e.baseState,
					firstBaseUpdate: e.firstBaseUpdate,
					lastBaseUpdate: e.lastBaseUpdate,
					shared: e.shared,
					effects: e.effects,
				});
	}
	function mn(e, n) {
		return {
			eventTime: e,
			lane: n,
			tag: 0,
			payload: null,
			callback: null,
			next: null,
		};
	}
	function In(e, n, o) {
		var a = e.updateQueue;
		if (a === null) return null;
		if (((a = a.shared), (xe & 2) !== 0)) {
			var f = a.pending;
			return (
				f === null ? (n.next = n) : ((n.next = f.next), (f.next = n)),
				(a.pending = n),
				pn(e, o)
			);
		}
		return (
			(f = a.interleaved),
			f === null ? ((n.next = n), zl(a)) : ((n.next = f.next), (f.next = n)),
			(a.interleaved = n),
			pn(e, o)
		);
	}
	function ms(e, n, o) {
		if (
			((n = n.updateQueue), n !== null && ((n = n.shared), (o & 4194240) !== 0))
		) {
			var a = n.lanes;
			(a &= e.pendingLanes), (o |= a), (n.lanes = o), el(e, o);
		}
	}
	function gh(e, n) {
		var o = e.updateQueue,
			a = e.alternate;
		if (a !== null && ((a = a.updateQueue), o === a)) {
			var f = null,
				p = null;
			if (((o = o.firstBaseUpdate), o !== null)) {
				do {
					var v = {
						eventTime: o.eventTime,
						lane: o.lane,
						tag: o.tag,
						payload: o.payload,
						callback: o.callback,
						next: null,
					};
					p === null ? (f = p = v) : (p = p.next = v), (o = o.next);
				} while (o !== null);
				p === null ? (f = p = n) : (p = p.next = n);
			} else f = p = n;
			(o = {
				baseState: a.baseState,
				firstBaseUpdate: f,
				lastBaseUpdate: p,
				shared: a.shared,
				effects: a.effects,
			}),
				(e.updateQueue = o);
			return;
		}
		(e = o.lastBaseUpdate),
			e === null ? (o.firstBaseUpdate = n) : (e.next = n),
			(o.lastBaseUpdate = n);
	}
	function gs(e, n, o, a) {
		var f = e.updateQueue;
		Ln = !1;
		var p = f.firstBaseUpdate,
			v = f.lastBaseUpdate,
			x = f.shared.pending;
		if (x !== null) {
			f.shared.pending = null;
			var T = x,
				O = T.next;
			(T.next = null), v === null ? (p = O) : (v.next = O), (v = T);
			var V = e.alternate;
			V !== null &&
				((V = V.updateQueue),
				(x = V.lastBaseUpdate),
				x !== v &&
					(x === null ? (V.firstBaseUpdate = O) : (x.next = O),
					(V.lastBaseUpdate = T)));
		}
		if (p !== null) {
			var z = f.baseState;
			(v = 0), (V = O = T = null), (x = p);
			do {
				var N = x.lane,
					Q = x.eventTime;
				if ((a & N) === N) {
					V !== null &&
						(V = V.next =
							{
								eventTime: Q,
								lane: 0,
								tag: x.tag,
								payload: x.payload,
								callback: x.callback,
								next: null,
							});
					e: {
						var J = e,
							ee = x;
						switch (((N = n), (Q = o), ee.tag)) {
							case 1:
								if (((J = ee.payload), typeof J == "function")) {
									z = J.call(Q, z, N);
									break e;
								}
								z = J;
								break e;
							case 3:
								J.flags = (J.flags & -65537) | 128;
							case 0:
								if (
									((J = ee.payload),
									(N = typeof J == "function" ? J.call(Q, z, N) : J),
									N == null)
								)
									break e;
								z = q({}, z, N);
								break e;
							case 2:
								Ln = !0;
						}
					}
					x.callback !== null &&
						x.lane !== 0 &&
						((e.flags |= 64),
						(N = f.effects),
						N === null ? (f.effects = [x]) : N.push(x));
				} else
					(Q = {
						eventTime: Q,
						lane: N,
						tag: x.tag,
						payload: x.payload,
						callback: x.callback,
						next: null,
					}),
						V === null ? ((O = V = Q), (T = z)) : (V = V.next = Q),
						(v |= N);
				if (((x = x.next), x === null)) {
					if (((x = f.shared.pending), x === null)) break;
					(N = x),
						(x = N.next),
						(N.next = null),
						(f.lastBaseUpdate = N),
						(f.shared.pending = null);
				}
			} while (!0);
			if (
				(V === null && (T = z),
				(f.baseState = T),
				(f.firstBaseUpdate = O),
				(f.lastBaseUpdate = V),
				(n = f.shared.interleaved),
				n !== null)
			) {
				f = n;
				do (v |= f.lane), (f = f.next);
				while (f !== n);
			} else p === null && (f.shared.lanes = 0);
			(or |= v), (e.lanes = v), (e.memoizedState = z);
		}
	}
	function vh(e, n, o) {
		if (((e = n.effects), (n.effects = null), e !== null))
			for (n = 0; n < e.length; n++) {
				var a = e[n],
					f = a.callback;
				if (f !== null) {
					if (((a.callback = null), (a = o), typeof f != "function"))
						throw Error(i(191, f));
					f.call(a);
				}
			}
	}
	var Hi = {},
		tn = On(Hi),
		Wi = On(Hi),
		Ki = On(Hi);
	function rr(e) {
		if (e === Hi) throw Error(i(174));
		return e;
	}
	function $l(e, n) {
		switch ((Re(Ki, n), Re(Wi, e), Re(tn, Hi), (e = n.nodeType), e)) {
			case 9:
			case 11:
				n = (n = n.documentElement) ? n.namespaceURI : Ba(null, "");
				break;
			default:
				(e = e === 8 ? n.parentNode : n),
					(n = e.namespaceURI || null),
					(e = e.tagName),
					(n = Ba(n, e));
		}
		_e(tn), Re(tn, n);
	}
	function zr() {
		_e(tn), _e(Wi), _e(Ki);
	}
	function yh(e) {
		rr(Ki.current);
		var n = rr(tn.current),
			o = Ba(n, e.type);
		n !== o && (Re(Wi, e), Re(tn, o));
	}
	function Bl(e) {
		Wi.current === e && (_e(tn), _e(Wi));
	}
	var Ie = On(0);
	function vs(e) {
		for (var n = e; n !== null; ) {
			if (n.tag === 13) {
				var o = n.memoizedState;
				if (
					o !== null &&
					((o = o.dehydrated), o === null || o.data === "$?" || o.data === "$!")
				)
					return n;
			} else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
				if ((n.flags & 128) !== 0) return n;
			} else if (n.child !== null) {
				(n.child.return = n), (n = n.child);
				continue;
			}
			if (n === e) break;
			for (; n.sibling === null; ) {
				if (n.return === null || n.return === e) return null;
				n = n.return;
			}
			(n.sibling.return = n.return), (n = n.sibling);
		}
		return null;
	}
	var Ul = [];
	function Hl() {
		for (var e = 0; e < Ul.length; e++)
			Ul[e]._workInProgressVersionPrimary = null;
		Ul.length = 0;
	}
	var ys = H.ReactCurrentDispatcher,
		Wl = H.ReactCurrentBatchConfig,
		ir = 0,
		Ne = null,
		qe = null,
		Ye = null,
		ws = !1,
		qi = !1,
		Gi = 0,
		K1 = 0;
	function it() {
		throw Error(i(321));
	}
	function Kl(e, n) {
		if (n === null) return !1;
		for (var o = 0; o < n.length && o < e.length; o++)
			if (!Bt(e[o], n[o])) return !1;
		return !0;
	}
	function ql(e, n, o, a, f, p) {
		if (
			((ir = p),
			(Ne = n),
			(n.memoizedState = null),
			(n.updateQueue = null),
			(n.lanes = 0),
			(ys.current = e === null || e.memoizedState === null ? Q1 : X1),
			(e = o(a, f)),
			qi)
		) {
			p = 0;
			do {
				if (((qi = !1), (Gi = 0), 25 <= p)) throw Error(i(301));
				(p += 1),
					(Ye = qe = null),
					(n.updateQueue = null),
					(ys.current = Z1),
					(e = o(a, f));
			} while (qi);
		}
		if (
			((ys.current = Ts),
			(n = qe !== null && qe.next !== null),
			(ir = 0),
			(Ye = qe = Ne = null),
			(ws = !1),
			n)
		)
			throw Error(i(300));
		return e;
	}
	function Gl() {
		var e = Gi !== 0;
		return (Gi = 0), e;
	}
	function nn() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null,
		};
		return Ye === null ? (Ne.memoizedState = Ye = e) : (Ye = Ye.next = e), Ye;
	}
	function Mt() {
		if (qe === null) {
			var e = Ne.alternate;
			e = e !== null ? e.memoizedState : null;
		} else e = qe.next;
		var n = Ye === null ? Ne.memoizedState : Ye.next;
		if (n !== null) (Ye = n), (qe = e);
		else {
			if (e === null) throw Error(i(310));
			(qe = e),
				(e = {
					memoizedState: qe.memoizedState,
					baseState: qe.baseState,
					baseQueue: qe.baseQueue,
					queue: qe.queue,
					next: null,
				}),
				Ye === null ? (Ne.memoizedState = Ye = e) : (Ye = Ye.next = e);
		}
		return Ye;
	}
	function Yi(e, n) {
		return typeof n == "function" ? n(e) : n;
	}
	function Yl(e) {
		var n = Mt(),
			o = n.queue;
		if (o === null) throw Error(i(311));
		o.lastRenderedReducer = e;
		var a = qe,
			f = a.baseQueue,
			p = o.pending;
		if (p !== null) {
			if (f !== null) {
				var v = f.next;
				(f.next = p.next), (p.next = v);
			}
			(a.baseQueue = f = p), (o.pending = null);
		}
		if (f !== null) {
			(p = f.next), (a = a.baseState);
			var x = (v = null),
				T = null,
				O = p;
			do {
				var V = O.lane;
				if ((ir & V) === V)
					T !== null &&
						(T = T.next =
							{
								lane: 0,
								action: O.action,
								hasEagerState: O.hasEagerState,
								eagerState: O.eagerState,
								next: null,
							}),
						(a = O.hasEagerState ? O.eagerState : e(a, O.action));
				else {
					var z = {
						lane: V,
						action: O.action,
						hasEagerState: O.hasEagerState,
						eagerState: O.eagerState,
						next: null,
					};
					T === null ? ((x = T = z), (v = a)) : (T = T.next = z),
						(Ne.lanes |= V),
						(or |= V);
				}
				O = O.next;
			} while (O !== null && O !== p);
			T === null ? (v = a) : (T.next = x),
				Bt(a, n.memoizedState) || (gt = !0),
				(n.memoizedState = a),
				(n.baseState = v),
				(n.baseQueue = T),
				(o.lastRenderedState = a);
		}
		if (((e = o.interleaved), e !== null)) {
			f = e;
			do (p = f.lane), (Ne.lanes |= p), (or |= p), (f = f.next);
			while (f !== e);
		} else f === null && (o.lanes = 0);
		return [n.memoizedState, o.dispatch];
	}
	function Ql(e) {
		var n = Mt(),
			o = n.queue;
		if (o === null) throw Error(i(311));
		o.lastRenderedReducer = e;
		var a = o.dispatch,
			f = o.pending,
			p = n.memoizedState;
		if (f !== null) {
			o.pending = null;
			var v = (f = f.next);
			do (p = e(p, v.action)), (v = v.next);
			while (v !== f);
			Bt(p, n.memoizedState) || (gt = !0),
				(n.memoizedState = p),
				n.baseQueue === null && (n.baseState = p),
				(o.lastRenderedState = p);
		}
		return [p, a];
	}
	function wh() {}
	function xh(e, n) {
		var o = Ne,
			a = Mt(),
			f = n(),
			p = !Bt(a.memoizedState, f);
		if (
			(p && ((a.memoizedState = f), (gt = !0)),
			(a = a.queue),
			Xl(kh.bind(null, o, a, e), [e]),
			a.getSnapshot !== n || p || (Ye !== null && Ye.memoizedState.tag & 1))
		) {
			if (
				((o.flags |= 2048),
				Qi(9, Th.bind(null, o, a, f, n), void 0, null),
				Qe === null)
			)
				throw Error(i(349));
			(ir & 30) !== 0 || Sh(o, n, f);
		}
		return f;
	}
	function Sh(e, n, o) {
		(e.flags |= 16384),
			(e = { getSnapshot: n, value: o }),
			(n = Ne.updateQueue),
			n === null
				? ((n = { lastEffect: null, stores: null }),
					(Ne.updateQueue = n),
					(n.stores = [e]))
				: ((o = n.stores), o === null ? (n.stores = [e]) : o.push(e));
	}
	function Th(e, n, o, a) {
		(n.value = o), (n.getSnapshot = a), Ch(n) && Eh(e);
	}
	function kh(e, n, o) {
		return o(function () {
			Ch(n) && Eh(e);
		});
	}
	function Ch(e) {
		var n = e.getSnapshot;
		e = e.value;
		try {
			var o = n();
			return !Bt(e, o);
		} catch {
			return !0;
		}
	}
	function Eh(e) {
		var n = pn(e, 1);
		n !== null && qt(n, e, 1, -1);
	}
	function Ph(e) {
		var n = nn();
		return (
			typeof e == "function" && (e = e()),
			(n.memoizedState = n.baseState = e),
			(e = {
				pending: null,
				interleaved: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Yi,
				lastRenderedState: e,
			}),
			(n.queue = e),
			(e = e.dispatch = Y1.bind(null, Ne, e)),
			[n.memoizedState, e]
		);
	}
	function Qi(e, n, o, a) {
		return (
			(e = { tag: e, create: n, destroy: o, deps: a, next: null }),
			(n = Ne.updateQueue),
			n === null
				? ((n = { lastEffect: null, stores: null }),
					(Ne.updateQueue = n),
					(n.lastEffect = e.next = e))
				: ((o = n.lastEffect),
					o === null
						? (n.lastEffect = e.next = e)
						: ((a = o.next), (o.next = e), (e.next = a), (n.lastEffect = e))),
			e
		);
	}
	function Ah() {
		return Mt().memoizedState;
	}
	function xs(e, n, o, a) {
		var f = nn();
		(Ne.flags |= e),
			(f.memoizedState = Qi(1 | n, o, void 0, a === void 0 ? null : a));
	}
	function Ss(e, n, o, a) {
		var f = Mt();
		a = a === void 0 ? null : a;
		var p = void 0;
		if (qe !== null) {
			var v = qe.memoizedState;
			if (((p = v.destroy), a !== null && Kl(a, v.deps))) {
				f.memoizedState = Qi(n, o, p, a);
				return;
			}
		}
		(Ne.flags |= e), (f.memoizedState = Qi(1 | n, o, p, a));
	}
	function bh(e, n) {
		return xs(8390656, 8, e, n);
	}
	function Xl(e, n) {
		return Ss(2048, 8, e, n);
	}
	function Rh(e, n) {
		return Ss(4, 2, e, n);
	}
	function jh(e, n) {
		return Ss(4, 4, e, n);
	}
	function _h(e, n) {
		if (typeof n == "function")
			return (
				(e = e()),
				n(e),
				function () {
					n(null);
				}
			);
		if (n != null)
			return (
				(e = e()),
				(n.current = e),
				function () {
					n.current = null;
				}
			);
	}
	function Oh(e, n, o) {
		return (
			(o = o != null ? o.concat([e]) : null), Ss(4, 4, _h.bind(null, n, e), o)
		);
	}
	function Zl() {}
	function Mh(e, n) {
		var o = Mt();
		n = n === void 0 ? null : n;
		var a = o.memoizedState;
		return a !== null && n !== null && Kl(n, a[1])
			? a[0]
			: ((o.memoizedState = [e, n]), e);
	}
	function Dh(e, n) {
		var o = Mt();
		n = n === void 0 ? null : n;
		var a = o.memoizedState;
		return a !== null && n !== null && Kl(n, a[1])
			? a[0]
			: ((e = e()), (o.memoizedState = [e, n]), e);
	}
	function Lh(e, n, o) {
		return (ir & 21) === 0
			? (e.baseState && ((e.baseState = !1), (gt = !0)), (e.memoizedState = o))
			: (Bt(o, n) ||
					((o = fd()), (Ne.lanes |= o), (or |= o), (e.baseState = !0)),
				n);
	}
	function q1(e, n) {
		var o = Pe;
		(Pe = o !== 0 && 4 > o ? o : 4), e(!0);
		var a = Wl.transition;
		Wl.transition = {};
		try {
			e(!1), n();
		} finally {
			(Pe = o), (Wl.transition = a);
		}
	}
	function Ih() {
		return Mt().memoizedState;
	}
	function G1(e, n, o) {
		var a = Fn(e);
		if (
			((o = {
				lane: a,
				action: o,
				hasEagerState: !1,
				eagerState: null,
				next: null,
			}),
			Nh(e))
		)
			Vh(n, o);
		else if (((o = ph(e, n, o, a)), o !== null)) {
			var f = ft();
			qt(o, e, a, f), zh(o, n, a);
		}
	}
	function Y1(e, n, o) {
		var a = Fn(e),
			f = {
				lane: a,
				action: o,
				hasEagerState: !1,
				eagerState: null,
				next: null,
			};
		if (Nh(e)) Vh(n, f);
		else {
			var p = e.alternate;
			if (
				e.lanes === 0 &&
				(p === null || p.lanes === 0) &&
				((p = n.lastRenderedReducer), p !== null)
			)
				try {
					var v = n.lastRenderedState,
						x = p(v, o);
					if (((f.hasEagerState = !0), (f.eagerState = x), Bt(x, v))) {
						var T = n.interleaved;
						T === null
							? ((f.next = f), zl(n))
							: ((f.next = T.next), (T.next = f)),
							(n.interleaved = f);
						return;
					}
				} catch {}
			(o = ph(e, n, f, a)),
				o !== null && ((f = ft()), qt(o, e, a, f), zh(o, n, a));
		}
	}
	function Nh(e) {
		var n = e.alternate;
		return e === Ne || (n !== null && n === Ne);
	}
	function Vh(e, n) {
		qi = ws = !0;
		var o = e.pending;
		o === null ? (n.next = n) : ((n.next = o.next), (o.next = n)),
			(e.pending = n);
	}
	function zh(e, n, o) {
		if ((o & 4194240) !== 0) {
			var a = n.lanes;
			(a &= e.pendingLanes), (o |= a), (n.lanes = o), el(e, o);
		}
	}
	var Ts = {
			readContext: Ot,
			useCallback: it,
			useContext: it,
			useEffect: it,
			useImperativeHandle: it,
			useInsertionEffect: it,
			useLayoutEffect: it,
			useMemo: it,
			useReducer: it,
			useRef: it,
			useState: it,
			useDebugValue: it,
			useDeferredValue: it,
			useTransition: it,
			useMutableSource: it,
			useSyncExternalStore: it,
			useId: it,
			unstable_isNewReconciler: !1,
		},
		Q1 = {
			readContext: Ot,
			useCallback: function (e, n) {
				return (nn().memoizedState = [e, n === void 0 ? null : n]), e;
			},
			useContext: Ot,
			useEffect: bh,
			useImperativeHandle: function (e, n, o) {
				return (
					(o = o != null ? o.concat([e]) : null),
					xs(4194308, 4, _h.bind(null, n, e), o)
				);
			},
			useLayoutEffect: function (e, n) {
				return xs(4194308, 4, e, n);
			},
			useInsertionEffect: function (e, n) {
				return xs(4, 2, e, n);
			},
			useMemo: function (e, n) {
				var o = nn();
				return (
					(n = n === void 0 ? null : n),
					(e = e()),
					(o.memoizedState = [e, n]),
					e
				);
			},
			useReducer: function (e, n, o) {
				var a = nn();
				return (
					(n = o !== void 0 ? o(n) : n),
					(a.memoizedState = a.baseState = n),
					(e = {
						pending: null,
						interleaved: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: e,
						lastRenderedState: n,
					}),
					(a.queue = e),
					(e = e.dispatch = G1.bind(null, Ne, e)),
					[a.memoizedState, e]
				);
			},
			useRef: function (e) {
				var n = nn();
				return (e = { current: e }), (n.memoizedState = e);
			},
			useState: Ph,
			useDebugValue: Zl,
			useDeferredValue: function (e) {
				return (nn().memoizedState = e);
			},
			useTransition: function () {
				var e = Ph(!1),
					n = e[0];
				return (e = q1.bind(null, e[1])), (nn().memoizedState = e), [n, e];
			},
			useMutableSource: function () {},
			useSyncExternalStore: function (e, n, o) {
				var a = Ne,
					f = nn();
				if (De) {
					if (o === void 0) throw Error(i(407));
					o = o();
				} else {
					if (((o = n()), Qe === null)) throw Error(i(349));
					(ir & 30) !== 0 || Sh(a, n, o);
				}
				f.memoizedState = o;
				var p = { value: o, getSnapshot: n };
				return (
					(f.queue = p),
					bh(kh.bind(null, a, p, e), [e]),
					(a.flags |= 2048),
					Qi(9, Th.bind(null, a, p, o, n), void 0, null),
					o
				);
			},
			useId: function () {
				var e = nn(),
					n = Qe.identifierPrefix;
				if (De) {
					var o = hn,
						a = dn;
					(o = (a & ~(1 << (32 - $t(a) - 1))).toString(32) + o),
						(n = ":" + n + "R" + o),
						(o = Gi++),
						0 < o && (n += "H" + o.toString(32)),
						(n += ":");
				} else (o = K1++), (n = ":" + n + "r" + o.toString(32) + ":");
				return (e.memoizedState = n);
			},
			unstable_isNewReconciler: !1,
		},
		X1 = {
			readContext: Ot,
			useCallback: Mh,
			useContext: Ot,
			useEffect: Xl,
			useImperativeHandle: Oh,
			useInsertionEffect: Rh,
			useLayoutEffect: jh,
			useMemo: Dh,
			useReducer: Yl,
			useRef: Ah,
			useState: function () {
				return Yl(Yi);
			},
			useDebugValue: Zl,
			useDeferredValue: function (e) {
				var n = Mt();
				return Lh(n, qe.memoizedState, e);
			},
			useTransition: function () {
				var e = Yl(Yi)[0],
					n = Mt().memoizedState;
				return [e, n];
			},
			useMutableSource: wh,
			useSyncExternalStore: xh,
			useId: Ih,
			unstable_isNewReconciler: !1,
		},
		Z1 = {
			readContext: Ot,
			useCallback: Mh,
			useContext: Ot,
			useEffect: Xl,
			useImperativeHandle: Oh,
			useInsertionEffect: Rh,
			useLayoutEffect: jh,
			useMemo: Dh,
			useReducer: Ql,
			useRef: Ah,
			useState: function () {
				return Ql(Yi);
			},
			useDebugValue: Zl,
			useDeferredValue: function (e) {
				var n = Mt();
				return qe === null ? (n.memoizedState = e) : Lh(n, qe.memoizedState, e);
			},
			useTransition: function () {
				var e = Ql(Yi)[0],
					n = Mt().memoizedState;
				return [e, n];
			},
			useMutableSource: wh,
			useSyncExternalStore: xh,
			useId: Ih,
			unstable_isNewReconciler: !1,
		};
	function Ht(e, n) {
		if (e && e.defaultProps) {
			(n = q({}, n)), (e = e.defaultProps);
			for (var o in e) n[o] === void 0 && (n[o] = e[o]);
			return n;
		}
		return n;
	}
	function Jl(e, n, o, a) {
		(n = e.memoizedState),
			(o = o(a, n)),
			(o = o == null ? n : q({}, n, o)),
			(e.memoizedState = o),
			e.lanes === 0 && (e.updateQueue.baseState = o);
	}
	var ks = {
		isMounted: function (e) {
			return (e = e._reactInternals) ? Xn(e) === e : !1;
		},
		enqueueSetState: function (e, n, o) {
			e = e._reactInternals;
			var a = ft(),
				f = Fn(e),
				p = mn(a, f);
			(p.payload = n),
				o != null && (p.callback = o),
				(n = In(e, p, f)),
				n !== null && (qt(n, e, f, a), ms(n, e, f));
		},
		enqueueReplaceState: function (e, n, o) {
			e = e._reactInternals;
			var a = ft(),
				f = Fn(e),
				p = mn(a, f);
			(p.tag = 1),
				(p.payload = n),
				o != null && (p.callback = o),
				(n = In(e, p, f)),
				n !== null && (qt(n, e, f, a), ms(n, e, f));
		},
		enqueueForceUpdate: function (e, n) {
			e = e._reactInternals;
			var o = ft(),
				a = Fn(e),
				f = mn(o, a);
			(f.tag = 2),
				n != null && (f.callback = n),
				(n = In(e, f, a)),
				n !== null && (qt(n, e, a, o), ms(n, e, a));
		},
	};
	function Fh(e, n, o, a, f, p, v) {
		return (
			(e = e.stateNode),
			typeof e.shouldComponentUpdate == "function"
				? e.shouldComponentUpdate(a, p, v)
				: n.prototype && n.prototype.isPureReactComponent
					? !Ii(o, a) || !Ii(f, p)
					: !0
		);
	}
	function $h(e, n, o) {
		var a = !1,
			f = Mn,
			p = n.contextType;
		return (
			typeof p == "object" && p !== null
				? (p = Ot(p))
				: ((f = mt(n) ? Jn : rt.current),
					(a = n.contextTypes),
					(p = (a = a != null) ? Or(e, f) : Mn)),
			(n = new n(o, p)),
			(e.memoizedState =
				n.state !== null && n.state !== void 0 ? n.state : null),
			(n.updater = ks),
			(e.stateNode = n),
			(n._reactInternals = e),
			a &&
				((e = e.stateNode),
				(e.__reactInternalMemoizedUnmaskedChildContext = f),
				(e.__reactInternalMemoizedMaskedChildContext = p)),
			n
		);
	}
	function Bh(e, n, o, a) {
		(e = n.state),
			typeof n.componentWillReceiveProps == "function" &&
				n.componentWillReceiveProps(o, a),
			typeof n.UNSAFE_componentWillReceiveProps == "function" &&
				n.UNSAFE_componentWillReceiveProps(o, a),
			n.state !== e && ks.enqueueReplaceState(n, n.state, null);
	}
	function eu(e, n, o, a) {
		var f = e.stateNode;
		(f.props = o), (f.state = e.memoizedState), (f.refs = {}), Fl(e);
		var p = n.contextType;
		typeof p == "object" && p !== null
			? (f.context = Ot(p))
			: ((p = mt(n) ? Jn : rt.current), (f.context = Or(e, p))),
			(f.state = e.memoizedState),
			(p = n.getDerivedStateFromProps),
			typeof p == "function" && (Jl(e, n, p, o), (f.state = e.memoizedState)),
			typeof n.getDerivedStateFromProps == "function" ||
				typeof f.getSnapshotBeforeUpdate == "function" ||
				(typeof f.UNSAFE_componentWillMount != "function" &&
					typeof f.componentWillMount != "function") ||
				((n = f.state),
				typeof f.componentWillMount == "function" && f.componentWillMount(),
				typeof f.UNSAFE_componentWillMount == "function" &&
					f.UNSAFE_componentWillMount(),
				n !== f.state && ks.enqueueReplaceState(f, f.state, null),
				gs(e, o, f, a),
				(f.state = e.memoizedState)),
			typeof f.componentDidMount == "function" && (e.flags |= 4194308);
	}
	function Fr(e, n) {
		try {
			var o = "",
				a = n;
			do (o += he(a)), (a = a.return);
			while (a);
			var f = o;
		} catch (p) {
			f =
				`
Error generating stack: ` +
				p.message +
				`
` +
				p.stack;
		}
		return { value: e, source: n, stack: f, digest: null };
	}
	function tu(e, n, o) {
		return { value: e, source: null, stack: o ?? null, digest: n ?? null };
	}
	function nu(e, n) {
		try {
			console.error(n.value);
		} catch (o) {
			setTimeout(function () {
				throw o;
			});
		}
	}
	var J1 = typeof WeakMap == "function" ? WeakMap : Map;
	function Uh(e, n, o) {
		(o = mn(-1, o)), (o.tag = 3), (o.payload = { element: null });
		var a = n.value;
		return (
			(o.callback = function () {
				js || ((js = !0), (vu = a)), nu(e, n);
			}),
			o
		);
	}
	function Hh(e, n, o) {
		(o = mn(-1, o)), (o.tag = 3);
		var a = e.type.getDerivedStateFromError;
		if (typeof a == "function") {
			var f = n.value;
			(o.payload = function () {
				return a(f);
			}),
				(o.callback = function () {
					nu(e, n);
				});
		}
		var p = e.stateNode;
		return (
			p !== null &&
				typeof p.componentDidCatch == "function" &&
				(o.callback = function () {
					nu(e, n),
						typeof a != "function" &&
							(Vn === null ? (Vn = new Set([this])) : Vn.add(this));
					var v = n.stack;
					this.componentDidCatch(n.value, {
						componentStack: v !== null ? v : "",
					});
				}),
			o
		);
	}
	function Wh(e, n, o) {
		var a = e.pingCache;
		if (a === null) {
			a = e.pingCache = new J1();
			var f = new Set();
			a.set(n, f);
		} else (f = a.get(n)), f === void 0 && ((f = new Set()), a.set(n, f));
		f.has(o) || (f.add(o), (e = hw.bind(null, e, n, o)), n.then(e, e));
	}
	function Kh(e) {
		do {
			var n;
			if (
				((n = e.tag === 13) &&
					((n = e.memoizedState),
					(n = n !== null ? n.dehydrated !== null : !0)),
				n)
			)
				return e;
			e = e.return;
		} while (e !== null);
		return null;
	}
	function qh(e, n, o, a, f) {
		return (e.mode & 1) === 0
			? (e === n
					? (e.flags |= 65536)
					: ((e.flags |= 128),
						(o.flags |= 131072),
						(o.flags &= -52805),
						o.tag === 1 &&
							(o.alternate === null
								? (o.tag = 17)
								: ((n = mn(-1, 1)), (n.tag = 2), In(o, n, 1))),
						(o.lanes |= 1)),
				e)
			: ((e.flags |= 65536), (e.lanes = f), e);
	}
	var ew = H.ReactCurrentOwner,
		gt = !1;
	function ct(e, n, o, a) {
		n.child = e === null ? hh(n, null, o, a) : Ir(n, e.child, o, a);
	}
	function Gh(e, n, o, a, f) {
		o = o.render;
		var p = n.ref;
		return (
			Vr(n, f),
			(a = ql(e, n, o, a, p, f)),
			(o = Gl()),
			e !== null && !gt
				? ((n.updateQueue = e.updateQueue),
					(n.flags &= -2053),
					(e.lanes &= ~f),
					gn(e, n, f))
				: (De && o && jl(n), (n.flags |= 1), ct(e, n, a, f), n.child)
		);
	}
	function Yh(e, n, o, a, f) {
		if (e === null) {
			var p = o.type;
			return typeof p == "function" &&
				!Cu(p) &&
				p.defaultProps === void 0 &&
				o.compare === null &&
				o.defaultProps === void 0
				? ((n.tag = 15), (n.type = p), Qh(e, n, p, a, f))
				: ((e = Is(o.type, null, a, n, n.mode, f)),
					(e.ref = n.ref),
					(e.return = n),
					(n.child = e));
		}
		if (((p = e.child), (e.lanes & f) === 0)) {
			var v = p.memoizedProps;
			if (
				((o = o.compare), (o = o !== null ? o : Ii), o(v, a) && e.ref === n.ref)
			)
				return gn(e, n, f);
		}
		return (
			(n.flags |= 1),
			(e = Bn(p, a)),
			(e.ref = n.ref),
			(e.return = n),
			(n.child = e)
		);
	}
	function Qh(e, n, o, a, f) {
		if (e !== null) {
			var p = e.memoizedProps;
			if (Ii(p, a) && e.ref === n.ref)
				if (((gt = !1), (n.pendingProps = a = p), (e.lanes & f) !== 0))
					(e.flags & 131072) !== 0 && (gt = !0);
				else return (n.lanes = e.lanes), gn(e, n, f);
		}
		return ru(e, n, o, a, f);
	}
	function Xh(e, n, o) {
		var a = n.pendingProps,
			f = a.children,
			p = e !== null ? e.memoizedState : null;
		if (a.mode === "hidden")
			if ((n.mode & 1) === 0)
				(n.memoizedState = {
					baseLanes: 0,
					cachePool: null,
					transitions: null,
				}),
					Re(Br, Pt),
					(Pt |= o);
			else {
				if ((o & 1073741824) === 0)
					return (
						(e = p !== null ? p.baseLanes | o : o),
						(n.lanes = n.childLanes = 1073741824),
						(n.memoizedState = {
							baseLanes: e,
							cachePool: null,
							transitions: null,
						}),
						(n.updateQueue = null),
						Re(Br, Pt),
						(Pt |= e),
						null
					);
				(n.memoizedState = {
					baseLanes: 0,
					cachePool: null,
					transitions: null,
				}),
					(a = p !== null ? p.baseLanes : o),
					Re(Br, Pt),
					(Pt |= a);
			}
		else
			p !== null ? ((a = p.baseLanes | o), (n.memoizedState = null)) : (a = o),
				Re(Br, Pt),
				(Pt |= a);
		return ct(e, n, f, o), n.child;
	}
	function Zh(e, n) {
		var o = n.ref;
		((e === null && o !== null) || (e !== null && e.ref !== o)) &&
			((n.flags |= 512), (n.flags |= 2097152));
	}
	function ru(e, n, o, a, f) {
		var p = mt(o) ? Jn : rt.current;
		return (
			(p = Or(n, p)),
			Vr(n, f),
			(o = ql(e, n, o, a, p, f)),
			(a = Gl()),
			e !== null && !gt
				? ((n.updateQueue = e.updateQueue),
					(n.flags &= -2053),
					(e.lanes &= ~f),
					gn(e, n, f))
				: (De && a && jl(n), (n.flags |= 1), ct(e, n, o, f), n.child)
		);
	}
	function Jh(e, n, o, a, f) {
		if (mt(o)) {
			var p = !0;
			as(n);
		} else p = !1;
		if ((Vr(n, f), n.stateNode === null))
			Es(e, n), $h(n, o, a), eu(n, o, a, f), (a = !0);
		else if (e === null) {
			var v = n.stateNode,
				x = n.memoizedProps;
			v.props = x;
			var T = v.context,
				O = o.contextType;
			typeof O == "object" && O !== null
				? (O = Ot(O))
				: ((O = mt(o) ? Jn : rt.current), (O = Or(n, O)));
			var V = o.getDerivedStateFromProps,
				z =
					typeof V == "function" ||
					typeof v.getSnapshotBeforeUpdate == "function";
			z ||
				(typeof v.UNSAFE_componentWillReceiveProps != "function" &&
					typeof v.componentWillReceiveProps != "function") ||
				((x !== a || T !== O) && Bh(n, v, a, O)),
				(Ln = !1);
			var N = n.memoizedState;
			(v.state = N),
				gs(n, a, v, f),
				(T = n.memoizedState),
				x !== a || N !== T || pt.current || Ln
					? (typeof V == "function" && (Jl(n, o, V, a), (T = n.memoizedState)),
						(x = Ln || Fh(n, o, x, a, N, T, O))
							? (z ||
									(typeof v.UNSAFE_componentWillMount != "function" &&
										typeof v.componentWillMount != "function") ||
									(typeof v.componentWillMount == "function" &&
										v.componentWillMount(),
									typeof v.UNSAFE_componentWillMount == "function" &&
										v.UNSAFE_componentWillMount()),
								typeof v.componentDidMount == "function" &&
									(n.flags |= 4194308))
							: (typeof v.componentDidMount == "function" &&
									(n.flags |= 4194308),
								(n.memoizedProps = a),
								(n.memoizedState = T)),
						(v.props = a),
						(v.state = T),
						(v.context = O),
						(a = x))
					: (typeof v.componentDidMount == "function" && (n.flags |= 4194308),
						(a = !1));
		} else {
			(v = n.stateNode),
				mh(e, n),
				(x = n.memoizedProps),
				(O = n.type === n.elementType ? x : Ht(n.type, x)),
				(v.props = O),
				(z = n.pendingProps),
				(N = v.context),
				(T = o.contextType),
				typeof T == "object" && T !== null
					? (T = Ot(T))
					: ((T = mt(o) ? Jn : rt.current), (T = Or(n, T)));
			var Q = o.getDerivedStateFromProps;
			(V =
				typeof Q == "function" ||
				typeof v.getSnapshotBeforeUpdate == "function") ||
				(typeof v.UNSAFE_componentWillReceiveProps != "function" &&
					typeof v.componentWillReceiveProps != "function") ||
				((x !== z || N !== T) && Bh(n, v, a, T)),
				(Ln = !1),
				(N = n.memoizedState),
				(v.state = N),
				gs(n, a, v, f);
			var J = n.memoizedState;
			x !== z || N !== J || pt.current || Ln
				? (typeof Q == "function" && (Jl(n, o, Q, a), (J = n.memoizedState)),
					(O = Ln || Fh(n, o, O, a, N, J, T) || !1)
						? (V ||
								(typeof v.UNSAFE_componentWillUpdate != "function" &&
									typeof v.componentWillUpdate != "function") ||
								(typeof v.componentWillUpdate == "function" &&
									v.componentWillUpdate(a, J, T),
								typeof v.UNSAFE_componentWillUpdate == "function" &&
									v.UNSAFE_componentWillUpdate(a, J, T)),
							typeof v.componentDidUpdate == "function" && (n.flags |= 4),
							typeof v.getSnapshotBeforeUpdate == "function" &&
								(n.flags |= 1024))
						: (typeof v.componentDidUpdate != "function" ||
								(x === e.memoizedProps && N === e.memoizedState) ||
								(n.flags |= 4),
							typeof v.getSnapshotBeforeUpdate != "function" ||
								(x === e.memoizedProps && N === e.memoizedState) ||
								(n.flags |= 1024),
							(n.memoizedProps = a),
							(n.memoizedState = J)),
					(v.props = a),
					(v.state = J),
					(v.context = T),
					(a = O))
				: (typeof v.componentDidUpdate != "function" ||
						(x === e.memoizedProps && N === e.memoizedState) ||
						(n.flags |= 4),
					typeof v.getSnapshotBeforeUpdate != "function" ||
						(x === e.memoizedProps && N === e.memoizedState) ||
						(n.flags |= 1024),
					(a = !1));
		}
		return iu(e, n, o, a, p, f);
	}
	function iu(e, n, o, a, f, p) {
		Zh(e, n);
		var v = (n.flags & 128) !== 0;
		if (!a && !v) return f && ih(n, o, !1), gn(e, n, p);
		(a = n.stateNode), (ew.current = n);
		var x =
			v && typeof o.getDerivedStateFromError != "function" ? null : a.render();
		return (
			(n.flags |= 1),
			e !== null && v
				? ((n.child = Ir(n, e.child, null, p)), (n.child = Ir(n, null, x, p)))
				: ct(e, n, x, p),
			(n.memoizedState = a.state),
			f && ih(n, o, !0),
			n.child
		);
	}
	function ep(e) {
		var n = e.stateNode;
		n.pendingContext
			? nh(e, n.pendingContext, n.pendingContext !== n.context)
			: n.context && nh(e, n.context, !1),
			$l(e, n.containerInfo);
	}
	function tp(e, n, o, a, f) {
		return Lr(), Dl(f), (n.flags |= 256), ct(e, n, o, a), n.child;
	}
	var ou = { dehydrated: null, treeContext: null, retryLane: 0 };
	function su(e) {
		return { baseLanes: e, cachePool: null, transitions: null };
	}
	function np(e, n, o) {
		var a = n.pendingProps,
			f = Ie.current,
			p = !1,
			v = (n.flags & 128) !== 0,
			x;
		if (
			((x = v) ||
				(x = e !== null && e.memoizedState === null ? !1 : (f & 2) !== 0),
			x
				? ((p = !0), (n.flags &= -129))
				: (e === null || e.memoizedState !== null) && (f |= 1),
			Re(Ie, f & 1),
			e === null)
		)
			return (
				Ml(n),
				(e = n.memoizedState),
				e !== null && ((e = e.dehydrated), e !== null)
					? ((n.mode & 1) === 0
							? (n.lanes = 1)
							: e.data === "$!"
								? (n.lanes = 8)
								: (n.lanes = 1073741824),
						null)
					: ((v = a.children),
						(e = a.fallback),
						p
							? ((a = n.mode),
								(p = n.child),
								(v = { mode: "hidden", children: v }),
								(a & 1) === 0 && p !== null
									? ((p.childLanes = 0), (p.pendingProps = v))
									: (p = Ns(v, a, 0, null)),
								(e = ur(e, a, o, null)),
								(p.return = n),
								(e.return = n),
								(p.sibling = e),
								(n.child = p),
								(n.child.memoizedState = su(o)),
								(n.memoizedState = ou),
								e)
							: au(n, v))
			);
		if (((f = e.memoizedState), f !== null && ((x = f.dehydrated), x !== null)))
			return tw(e, n, v, a, x, f, o);
		if (p) {
			(p = a.fallback), (v = n.mode), (f = e.child), (x = f.sibling);
			var T = { mode: "hidden", children: a.children };
			return (
				(v & 1) === 0 && n.child !== f
					? ((a = n.child),
						(a.childLanes = 0),
						(a.pendingProps = T),
						(n.deletions = null))
					: ((a = Bn(f, T)), (a.subtreeFlags = f.subtreeFlags & 14680064)),
				x !== null ? (p = Bn(x, p)) : ((p = ur(p, v, o, null)), (p.flags |= 2)),
				(p.return = n),
				(a.return = n),
				(a.sibling = p),
				(n.child = a),
				(a = p),
				(p = n.child),
				(v = e.child.memoizedState),
				(v =
					v === null
						? su(o)
						: {
								baseLanes: v.baseLanes | o,
								cachePool: null,
								transitions: v.transitions,
							}),
				(p.memoizedState = v),
				(p.childLanes = e.childLanes & ~o),
				(n.memoizedState = ou),
				a
			);
		}
		return (
			(p = e.child),
			(e = p.sibling),
			(a = Bn(p, { mode: "visible", children: a.children })),
			(n.mode & 1) === 0 && (a.lanes = o),
			(a.return = n),
			(a.sibling = null),
			e !== null &&
				((o = n.deletions),
				o === null ? ((n.deletions = [e]), (n.flags |= 16)) : o.push(e)),
			(n.child = a),
			(n.memoizedState = null),
			a
		);
	}
	function au(e, n) {
		return (
			(n = Ns({ mode: "visible", children: n }, e.mode, 0, null)),
			(n.return = e),
			(e.child = n)
		);
	}
	function Cs(e, n, o, a) {
		return (
			a !== null && Dl(a),
			Ir(n, e.child, null, o),
			(e = au(n, n.pendingProps.children)),
			(e.flags |= 2),
			(n.memoizedState = null),
			e
		);
	}
	function tw(e, n, o, a, f, p, v) {
		if (o)
			return n.flags & 256
				? ((n.flags &= -257), (a = tu(Error(i(422)))), Cs(e, n, v, a))
				: n.memoizedState !== null
					? ((n.child = e.child), (n.flags |= 128), null)
					: ((p = a.fallback),
						(f = n.mode),
						(a = Ns({ mode: "visible", children: a.children }, f, 0, null)),
						(p = ur(p, f, v, null)),
						(p.flags |= 2),
						(a.return = n),
						(p.return = n),
						(a.sibling = p),
						(n.child = a),
						(n.mode & 1) !== 0 && Ir(n, e.child, null, v),
						(n.child.memoizedState = su(v)),
						(n.memoizedState = ou),
						p);
		if ((n.mode & 1) === 0) return Cs(e, n, v, null);
		if (f.data === "$!") {
			if (((a = f.nextSibling && f.nextSibling.dataset), a)) var x = a.dgst;
			return (
				(a = x), (p = Error(i(419))), (a = tu(p, a, void 0)), Cs(e, n, v, a)
			);
		}
		if (((x = (v & e.childLanes) !== 0), gt || x)) {
			if (((a = Qe), a !== null)) {
				switch (v & -v) {
					case 4:
						f = 2;
						break;
					case 16:
						f = 8;
						break;
					case 64:
					case 128:
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072:
					case 262144:
					case 524288:
					case 1048576:
					case 2097152:
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432:
					case 67108864:
						f = 32;
						break;
					case 536870912:
						f = 268435456;
						break;
					default:
						f = 0;
				}
				(f = (f & (a.suspendedLanes | v)) !== 0 ? 0 : f),
					f !== 0 &&
						f !== p.retryLane &&
						((p.retryLane = f), pn(e, f), qt(a, e, f, -1));
			}
			return ku(), (a = tu(Error(i(421)))), Cs(e, n, v, a);
		}
		return f.data === "$?"
			? ((n.flags |= 128),
				(n.child = e.child),
				(n = pw.bind(null, e)),
				(f._reactRetry = n),
				null)
			: ((e = p.treeContext),
				(Et = _n(f.nextSibling)),
				(Ct = n),
				(De = !0),
				(Ut = null),
				e !== null &&
					((jt[_t++] = dn),
					(jt[_t++] = hn),
					(jt[_t++] = er),
					(dn = e.id),
					(hn = e.overflow),
					(er = n)),
				(n = au(n, a.children)),
				(n.flags |= 4096),
				n);
	}
	function rp(e, n, o) {
		e.lanes |= n;
		var a = e.alternate;
		a !== null && (a.lanes |= n), Vl(e.return, n, o);
	}
	function lu(e, n, o, a, f) {
		var p = e.memoizedState;
		p === null
			? (e.memoizedState = {
					isBackwards: n,
					rendering: null,
					renderingStartTime: 0,
					last: a,
					tail: o,
					tailMode: f,
				})
			: ((p.isBackwards = n),
				(p.rendering = null),
				(p.renderingStartTime = 0),
				(p.last = a),
				(p.tail = o),
				(p.tailMode = f));
	}
	function ip(e, n, o) {
		var a = n.pendingProps,
			f = a.revealOrder,
			p = a.tail;
		if ((ct(e, n, a.children, o), (a = Ie.current), (a & 2) !== 0))
			(a = (a & 1) | 2), (n.flags |= 128);
		else {
			if (e !== null && (e.flags & 128) !== 0)
				e: for (e = n.child; e !== null; ) {
					if (e.tag === 13) e.memoizedState !== null && rp(e, o, n);
					else if (e.tag === 19) rp(e, o, n);
					else if (e.child !== null) {
						(e.child.return = e), (e = e.child);
						continue;
					}
					if (e === n) break e;
					for (; e.sibling === null; ) {
						if (e.return === null || e.return === n) break e;
						e = e.return;
					}
					(e.sibling.return = e.return), (e = e.sibling);
				}
			a &= 1;
		}
		if ((Re(Ie, a), (n.mode & 1) === 0)) n.memoizedState = null;
		else
			switch (f) {
				case "forwards":
					for (o = n.child, f = null; o !== null; )
						(e = o.alternate),
							e !== null && vs(e) === null && (f = o),
							(o = o.sibling);
					(o = f),
						o === null
							? ((f = n.child), (n.child = null))
							: ((f = o.sibling), (o.sibling = null)),
						lu(n, !1, f, o, p);
					break;
				case "backwards":
					for (o = null, f = n.child, n.child = null; f !== null; ) {
						if (((e = f.alternate), e !== null && vs(e) === null)) {
							n.child = f;
							break;
						}
						(e = f.sibling), (f.sibling = o), (o = f), (f = e);
					}
					lu(n, !0, o, null, p);
					break;
				case "together":
					lu(n, !1, null, null, void 0);
					break;
				default:
					n.memoizedState = null;
			}
		return n.child;
	}
	function Es(e, n) {
		(n.mode & 1) === 0 &&
			e !== null &&
			((e.alternate = null), (n.alternate = null), (n.flags |= 2));
	}
	function gn(e, n, o) {
		if (
			(e !== null && (n.dependencies = e.dependencies),
			(or |= n.lanes),
			(o & n.childLanes) === 0)
		)
			return null;
		if (e !== null && n.child !== e.child) throw Error(i(153));
		if (n.child !== null) {
			for (
				e = n.child, o = Bn(e, e.pendingProps), n.child = o, o.return = n;
				e.sibling !== null;
			)
				(e = e.sibling),
					(o = o.sibling = Bn(e, e.pendingProps)),
					(o.return = n);
			o.sibling = null;
		}
		return n.child;
	}
	function nw(e, n, o) {
		switch (n.tag) {
			case 3:
				ep(n), Lr();
				break;
			case 5:
				yh(n);
				break;
			case 1:
				mt(n.type) && as(n);
				break;
			case 4:
				$l(n, n.stateNode.containerInfo);
				break;
			case 10:
				var a = n.type._context,
					f = n.memoizedProps.value;
				Re(hs, a._currentValue), (a._currentValue = f);
				break;
			case 13:
				if (((a = n.memoizedState), a !== null))
					return a.dehydrated !== null
						? (Re(Ie, Ie.current & 1), (n.flags |= 128), null)
						: (o & n.child.childLanes) !== 0
							? np(e, n, o)
							: (Re(Ie, Ie.current & 1),
								(e = gn(e, n, o)),
								e !== null ? e.sibling : null);
				Re(Ie, Ie.current & 1);
				break;
			case 19:
				if (((a = (o & n.childLanes) !== 0), (e.flags & 128) !== 0)) {
					if (a) return ip(e, n, o);
					n.flags |= 128;
				}
				if (
					((f = n.memoizedState),
					f !== null &&
						((f.rendering = null), (f.tail = null), (f.lastEffect = null)),
					Re(Ie, Ie.current),
					a)
				)
					break;
				return null;
			case 22:
			case 23:
				return (n.lanes = 0), Xh(e, n, o);
		}
		return gn(e, n, o);
	}
	var op, uu, sp, ap;
	(op = function (e, n) {
		for (var o = n.child; o !== null; ) {
			if (o.tag === 5 || o.tag === 6) e.appendChild(o.stateNode);
			else if (o.tag !== 4 && o.child !== null) {
				(o.child.return = o), (o = o.child);
				continue;
			}
			if (o === n) break;
			for (; o.sibling === null; ) {
				if (o.return === null || o.return === n) return;
				o = o.return;
			}
			(o.sibling.return = o.return), (o = o.sibling);
		}
	}),
		(uu = function () {}),
		(sp = function (e, n, o, a) {
			var f = e.memoizedProps;
			if (f !== a) {
				(e = n.stateNode), rr(tn.current);
				var p = null;
				switch (o) {
					case "input":
						(f = Va(e, f)), (a = Va(e, a)), (p = []);
						break;
					case "select":
						(f = q({}, f, { value: void 0 })),
							(a = q({}, a, { value: void 0 })),
							(p = []);
						break;
					case "textarea":
						(f = $a(e, f)), (a = $a(e, a)), (p = []);
						break;
					default:
						typeof f.onClick != "function" &&
							typeof a.onClick == "function" &&
							(e.onclick = is);
				}
				Ua(o, a);
				var v;
				o = null;
				for (O in f)
					if (!a.hasOwnProperty(O) && f.hasOwnProperty(O) && f[O] != null)
						if (O === "style") {
							var x = f[O];
							for (v in x) x.hasOwnProperty(v) && (o || (o = {}), (o[v] = ""));
						} else
							O !== "dangerouslySetInnerHTML" &&
								O !== "children" &&
								O !== "suppressContentEditableWarning" &&
								O !== "suppressHydrationWarning" &&
								O !== "autoFocus" &&
								(l.hasOwnProperty(O)
									? p || (p = [])
									: (p = p || []).push(O, null));
				for (O in a) {
					var T = a[O];
					if (
						((x = f?.[O]),
						a.hasOwnProperty(O) && T !== x && (T != null || x != null))
					)
						if (O === "style")
							if (x) {
								for (v in x)
									!x.hasOwnProperty(v) ||
										(T && T.hasOwnProperty(v)) ||
										(o || (o = {}), (o[v] = ""));
								for (v in T)
									T.hasOwnProperty(v) &&
										x[v] !== T[v] &&
										(o || (o = {}), (o[v] = T[v]));
							} else o || (p || (p = []), p.push(O, o)), (o = T);
						else
							O === "dangerouslySetInnerHTML"
								? ((T = T ? T.__html : void 0),
									(x = x ? x.__html : void 0),
									T != null && x !== T && (p = p || []).push(O, T))
								: O === "children"
									? (typeof T != "string" && typeof T != "number") ||
										(p = p || []).push(O, "" + T)
									: O !== "suppressContentEditableWarning" &&
										O !== "suppressHydrationWarning" &&
										(l.hasOwnProperty(O)
											? (T != null && O === "onScroll" && je("scroll", e),
												p || x === T || (p = []))
											: (p = p || []).push(O, T));
				}
				o && (p = p || []).push("style", o);
				var O = p;
				(n.updateQueue = O) && (n.flags |= 4);
			}
		}),
		(ap = function (e, n, o, a) {
			o !== a && (n.flags |= 4);
		});
	function Xi(e, n) {
		if (!De)
			switch (e.tailMode) {
				case "hidden":
					n = e.tail;
					for (var o = null; n !== null; )
						n.alternate !== null && (o = n), (n = n.sibling);
					o === null ? (e.tail = null) : (o.sibling = null);
					break;
				case "collapsed":
					o = e.tail;
					for (var a = null; o !== null; )
						o.alternate !== null && (a = o), (o = o.sibling);
					a === null
						? n || e.tail === null
							? (e.tail = null)
							: (e.tail.sibling = null)
						: (a.sibling = null);
			}
	}
	function ot(e) {
		var n = e.alternate !== null && e.alternate.child === e.child,
			o = 0,
			a = 0;
		if (n)
			for (var f = e.child; f !== null; )
				(o |= f.lanes | f.childLanes),
					(a |= f.subtreeFlags & 14680064),
					(a |= f.flags & 14680064),
					(f.return = e),
					(f = f.sibling);
		else
			for (f = e.child; f !== null; )
				(o |= f.lanes | f.childLanes),
					(a |= f.subtreeFlags),
					(a |= f.flags),
					(f.return = e),
					(f = f.sibling);
		return (e.subtreeFlags |= a), (e.childLanes = o), n;
	}
	function rw(e, n, o) {
		var a = n.pendingProps;
		switch ((_l(n), n.tag)) {
			case 2:
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
				return ot(n), null;
			case 1:
				return mt(n.type) && ss(), ot(n), null;
			case 3:
				return (
					(a = n.stateNode),
					zr(),
					_e(pt),
					_e(rt),
					Hl(),
					a.pendingContext &&
						((a.context = a.pendingContext), (a.pendingContext = null)),
					(e === null || e.child === null) &&
						(fs(n)
							? (n.flags |= 4)
							: e === null ||
								(e.memoizedState.isDehydrated && (n.flags & 256) === 0) ||
								((n.flags |= 1024), Ut !== null && (xu(Ut), (Ut = null)))),
					uu(e, n),
					ot(n),
					null
				);
			case 5:
				Bl(n);
				var f = rr(Ki.current);
				if (((o = n.type), e !== null && n.stateNode != null))
					sp(e, n, o, a, f),
						e.ref !== n.ref && ((n.flags |= 512), (n.flags |= 2097152));
				else {
					if (!a) {
						if (n.stateNode === null) throw Error(i(166));
						return ot(n), null;
					}
					if (((e = rr(tn.current)), fs(n))) {
						(a = n.stateNode), (o = n.type);
						var p = n.memoizedProps;
						switch (((a[en] = n), (a[$i] = p), (e = (n.mode & 1) !== 0), o)) {
							case "dialog":
								je("cancel", a), je("close", a);
								break;
							case "iframe":
							case "object":
							case "embed":
								je("load", a);
								break;
							case "video":
							case "audio":
								for (f = 0; f < Vi.length; f++) je(Vi[f], a);
								break;
							case "source":
								je("error", a);
								break;
							case "img":
							case "image":
							case "link":
								je("error", a), je("load", a);
								break;
							case "details":
								je("toggle", a);
								break;
							case "input":
								$f(a, p), je("invalid", a);
								break;
							case "select":
								(a._wrapperState = { wasMultiple: !!p.multiple }),
									je("invalid", a);
								break;
							case "textarea":
								Hf(a, p), je("invalid", a);
						}
						Ua(o, p), (f = null);
						for (var v in p)
							if (p.hasOwnProperty(v)) {
								var x = p[v];
								v === "children"
									? typeof x == "string"
										? a.textContent !== x &&
											(p.suppressHydrationWarning !== !0 &&
												rs(a.textContent, x, e),
											(f = ["children", x]))
										: typeof x == "number" &&
											a.textContent !== "" + x &&
											(p.suppressHydrationWarning !== !0 &&
												rs(a.textContent, x, e),
											(f = ["children", "" + x]))
									: l.hasOwnProperty(v) &&
										x != null &&
										v === "onScroll" &&
										je("scroll", a);
							}
						switch (o) {
							case "input":
								un(a), Uf(a, p, !0);
								break;
							case "textarea":
								un(a), Kf(a);
								break;
							case "select":
							case "option":
								break;
							default:
								typeof p.onClick == "function" && (a.onclick = is);
						}
						(a = f), (n.updateQueue = a), a !== null && (n.flags |= 4);
					} else {
						(v = f.nodeType === 9 ? f : f.ownerDocument),
							e === "http://www.w3.org/1999/xhtml" && (e = qf(o)),
							e === "http://www.w3.org/1999/xhtml"
								? o === "script"
									? ((e = v.createElement("div")),
										(e.innerHTML = "<script></script>"),
										(e = e.removeChild(e.firstChild)))
									: typeof a.is == "string"
										? (e = v.createElement(o, { is: a.is }))
										: ((e = v.createElement(o)),
											o === "select" &&
												((v = e),
												a.multiple
													? (v.multiple = !0)
													: a.size && (v.size = a.size)))
								: (e = v.createElementNS(e, o)),
							(e[en] = n),
							(e[$i] = a),
							op(e, n, !1, !1),
							(n.stateNode = e);
						e: {
							switch (((v = Ha(o, a)), o)) {
								case "dialog":
									je("cancel", e), je("close", e), (f = a);
									break;
								case "iframe":
								case "object":
								case "embed":
									je("load", e), (f = a);
									break;
								case "video":
								case "audio":
									for (f = 0; f < Vi.length; f++) je(Vi[f], e);
									f = a;
									break;
								case "source":
									je("error", e), (f = a);
									break;
								case "img":
								case "image":
								case "link":
									je("error", e), je("load", e), (f = a);
									break;
								case "details":
									je("toggle", e), (f = a);
									break;
								case "input":
									$f(e, a), (f = Va(e, a)), je("invalid", e);
									break;
								case "option":
									f = a;
									break;
								case "select":
									(e._wrapperState = { wasMultiple: !!a.multiple }),
										(f = q({}, a, { value: void 0 })),
										je("invalid", e);
									break;
								case "textarea":
									Hf(e, a), (f = $a(e, a)), je("invalid", e);
									break;
								default:
									f = a;
							}
							Ua(o, f), (x = f);
							for (p in x)
								if (x.hasOwnProperty(p)) {
									var T = x[p];
									p === "style"
										? Qf(e, T)
										: p === "dangerouslySetInnerHTML"
											? ((T = T ? T.__html : void 0), T != null && Gf(e, T))
											: p === "children"
												? typeof T == "string"
													? (o !== "textarea" || T !== "") && wi(e, T)
													: typeof T == "number" && wi(e, "" + T)
												: p !== "suppressContentEditableWarning" &&
													p !== "suppressHydrationWarning" &&
													p !== "autoFocus" &&
													(l.hasOwnProperty(p)
														? T != null && p === "onScroll" && je("scroll", e)
														: T != null && I(e, p, T, v));
								}
							switch (o) {
								case "input":
									un(e), Uf(e, a, !1);
									break;
								case "textarea":
									un(e), Kf(e);
									break;
								case "option":
									a.value != null && e.setAttribute("value", "" + we(a.value));
									break;
								case "select":
									(e.multiple = !!a.multiple),
										(p = a.value),
										p != null
											? xr(e, !!a.multiple, p, !1)
											: a.defaultValue != null &&
												xr(e, !!a.multiple, a.defaultValue, !0);
									break;
								default:
									typeof f.onClick == "function" && (e.onclick = is);
							}
							switch (o) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									a = !!a.autoFocus;
									break e;
								case "img":
									a = !0;
									break e;
								default:
									a = !1;
							}
						}
						a && (n.flags |= 4);
					}
					n.ref !== null && ((n.flags |= 512), (n.flags |= 2097152));
				}
				return ot(n), null;
			case 6:
				if (e && n.stateNode != null) ap(e, n, e.memoizedProps, a);
				else {
					if (typeof a != "string" && n.stateNode === null) throw Error(i(166));
					if (((o = rr(Ki.current)), rr(tn.current), fs(n))) {
						if (
							((a = n.stateNode),
							(o = n.memoizedProps),
							(a[en] = n),
							(p = a.nodeValue !== o) && ((e = Ct), e !== null))
						)
							switch (e.tag) {
								case 3:
									rs(a.nodeValue, o, (e.mode & 1) !== 0);
									break;
								case 5:
									e.memoizedProps.suppressHydrationWarning !== !0 &&
										rs(a.nodeValue, o, (e.mode & 1) !== 0);
							}
						p && (n.flags |= 4);
					} else
						(a = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(a)),
							(a[en] = n),
							(n.stateNode = a);
				}
				return ot(n), null;
			case 13:
				if (
					(_e(Ie),
					(a = n.memoizedState),
					e === null ||
						(e.memoizedState !== null && e.memoizedState.dehydrated !== null))
				) {
					if (De && Et !== null && (n.mode & 1) !== 0 && (n.flags & 128) === 0)
						ch(), Lr(), (n.flags |= 98560), (p = !1);
					else if (((p = fs(n)), a !== null && a.dehydrated !== null)) {
						if (e === null) {
							if (!p) throw Error(i(318));
							if (
								((p = n.memoizedState),
								(p = p !== null ? p.dehydrated : null),
								!p)
							)
								throw Error(i(317));
							p[en] = n;
						} else
							Lr(),
								(n.flags & 128) === 0 && (n.memoizedState = null),
								(n.flags |= 4);
						ot(n), (p = !1);
					} else Ut !== null && (xu(Ut), (Ut = null)), (p = !0);
					if (!p) return n.flags & 65536 ? n : null;
				}
				return (n.flags & 128) !== 0
					? ((n.lanes = o), n)
					: ((a = a !== null),
						a !== (e !== null && e.memoizedState !== null) &&
							a &&
							((n.child.flags |= 8192),
							(n.mode & 1) !== 0 &&
								(e === null || (Ie.current & 1) !== 0
									? Ge === 0 && (Ge = 3)
									: ku())),
						n.updateQueue !== null && (n.flags |= 4),
						ot(n),
						null);
			case 4:
				return (
					zr(),
					uu(e, n),
					e === null && zi(n.stateNode.containerInfo),
					ot(n),
					null
				);
			case 10:
				return Nl(n.type._context), ot(n), null;
			case 17:
				return mt(n.type) && ss(), ot(n), null;
			case 19:
				if ((_e(Ie), (p = n.memoizedState), p === null)) return ot(n), null;
				if (((a = (n.flags & 128) !== 0), (v = p.rendering), v === null))
					if (a) Xi(p, !1);
					else {
						if (Ge !== 0 || (e !== null && (e.flags & 128) !== 0))
							for (e = n.child; e !== null; ) {
								if (((v = vs(e)), v !== null)) {
									for (
										n.flags |= 128,
											Xi(p, !1),
											a = v.updateQueue,
											a !== null && ((n.updateQueue = a), (n.flags |= 4)),
											n.subtreeFlags = 0,
											a = o,
											o = n.child;
										o !== null;
									)
										(p = o),
											(e = a),
											(p.flags &= 14680066),
											(v = p.alternate),
											v === null
												? ((p.childLanes = 0),
													(p.lanes = e),
													(p.child = null),
													(p.subtreeFlags = 0),
													(p.memoizedProps = null),
													(p.memoizedState = null),
													(p.updateQueue = null),
													(p.dependencies = null),
													(p.stateNode = null))
												: ((p.childLanes = v.childLanes),
													(p.lanes = v.lanes),
													(p.child = v.child),
													(p.subtreeFlags = 0),
													(p.deletions = null),
													(p.memoizedProps = v.memoizedProps),
													(p.memoizedState = v.memoizedState),
													(p.updateQueue = v.updateQueue),
													(p.type = v.type),
													(e = v.dependencies),
													(p.dependencies =
														e === null
															? null
															: {
																	lanes: e.lanes,
																	firstContext: e.firstContext,
																})),
											(o = o.sibling);
									return Re(Ie, (Ie.current & 1) | 2), n.child;
								}
								e = e.sibling;
							}
						p.tail !== null &&
							$e() > Ur &&
							((n.flags |= 128), (a = !0), Xi(p, !1), (n.lanes = 4194304));
					}
				else {
					if (!a)
						if (((e = vs(v)), e !== null)) {
							if (
								((n.flags |= 128),
								(a = !0),
								(o = e.updateQueue),
								o !== null && ((n.updateQueue = o), (n.flags |= 4)),
								Xi(p, !0),
								p.tail === null &&
									p.tailMode === "hidden" &&
									!v.alternate &&
									!De)
							)
								return ot(n), null;
						} else
							2 * $e() - p.renderingStartTime > Ur &&
								o !== 1073741824 &&
								((n.flags |= 128), (a = !0), Xi(p, !1), (n.lanes = 4194304));
					p.isBackwards
						? ((v.sibling = n.child), (n.child = v))
						: ((o = p.last),
							o !== null ? (o.sibling = v) : (n.child = v),
							(p.last = v));
				}
				return p.tail !== null
					? ((n = p.tail),
						(p.rendering = n),
						(p.tail = n.sibling),
						(p.renderingStartTime = $e()),
						(n.sibling = null),
						(o = Ie.current),
						Re(Ie, a ? (o & 1) | 2 : o & 1),
						n)
					: (ot(n), null);
			case 22:
			case 23:
				return (
					Tu(),
					(a = n.memoizedState !== null),
					e !== null && (e.memoizedState !== null) !== a && (n.flags |= 8192),
					a && (n.mode & 1) !== 0
						? (Pt & 1073741824) !== 0 &&
							(ot(n), n.subtreeFlags & 6 && (n.flags |= 8192))
						: ot(n),
					null
				);
			case 24:
				return null;
			case 25:
				return null;
		}
		throw Error(i(156, n.tag));
	}
	function iw(e, n) {
		switch ((_l(n), n.tag)) {
			case 1:
				return (
					mt(n.type) && ss(),
					(e = n.flags),
					e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
				);
			case 3:
				return (
					zr(),
					_e(pt),
					_e(rt),
					Hl(),
					(e = n.flags),
					(e & 65536) !== 0 && (e & 128) === 0
						? ((n.flags = (e & -65537) | 128), n)
						: null
				);
			case 5:
				return Bl(n), null;
			case 13:
				if (
					(_e(Ie), (e = n.memoizedState), e !== null && e.dehydrated !== null)
				) {
					if (n.alternate === null) throw Error(i(340));
					Lr();
				}
				return (
					(e = n.flags), e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
				);
			case 19:
				return _e(Ie), null;
			case 4:
				return zr(), null;
			case 10:
				return Nl(n.type._context), null;
			case 22:
			case 23:
				return Tu(), null;
			case 24:
				return null;
			default:
				return null;
		}
	}
	var Ps = !1,
		st = !1,
		ow = typeof WeakSet == "function" ? WeakSet : Set,
		X = null;
	function $r(e, n) {
		var o = e.ref;
		if (o !== null)
			if (typeof o == "function")
				try {
					o(null);
				} catch (a) {
					ze(e, n, a);
				}
			else o.current = null;
	}
	function cu(e, n, o) {
		try {
			o();
		} catch (a) {
			ze(e, n, a);
		}
	}
	var lp = !1;
	function sw(e, n) {
		if (((Tl = Ko), (e = Fd()), pl(e))) {
			if ("selectionStart" in e)
				var o = { start: e.selectionStart, end: e.selectionEnd };
			else
				e: {
					o = ((o = e.ownerDocument) && o.defaultView) || window;
					var a = o.getSelection && o.getSelection();
					if (a && a.rangeCount !== 0) {
						o = a.anchorNode;
						var f = a.anchorOffset,
							p = a.focusNode;
						a = a.focusOffset;
						try {
							o.nodeType, p.nodeType;
						} catch {
							o = null;
							break e;
						}
						var v = 0,
							x = -1,
							T = -1,
							O = 0,
							V = 0,
							z = e,
							N = null;
						t: for (;;) {
							for (
								var Q;
								z !== o || (f !== 0 && z.nodeType !== 3) || (x = v + f),
									z !== p || (a !== 0 && z.nodeType !== 3) || (T = v + a),
									z.nodeType === 3 && (v += z.nodeValue.length),
									(Q = z.firstChild) !== null;
							)
								(N = z), (z = Q);
							for (;;) {
								if (z === e) break t;
								if (
									(N === o && ++O === f && (x = v),
									N === p && ++V === a && (T = v),
									(Q = z.nextSibling) !== null)
								)
									break;
								(z = N), (N = z.parentNode);
							}
							z = Q;
						}
						o = x === -1 || T === -1 ? null : { start: x, end: T };
					} else o = null;
				}
			o = o || { start: 0, end: 0 };
		} else o = null;
		for (
			kl = { focusedElem: e, selectionRange: o }, Ko = !1, X = n;
			X !== null;
		)
			if (((n = X), (e = n.child), (n.subtreeFlags & 1028) !== 0 && e !== null))
				(e.return = n), (X = e);
			else
				for (; X !== null; ) {
					n = X;
					try {
						var J = n.alternate;
						if ((n.flags & 1024) !== 0)
							switch (n.tag) {
								case 0:
								case 11:
								case 15:
									break;
								case 1:
									if (J !== null) {
										var ee = J.memoizedProps,
											Be = J.memoizedState,
											R = n.stateNode,
											C = R.getSnapshotBeforeUpdate(
												n.elementType === n.type ? ee : Ht(n.type, ee),
												Be,
											);
										R.__reactInternalSnapshotBeforeUpdate = C;
									}
									break;
								case 3:
									var j = n.stateNode.containerInfo;
									j.nodeType === 1
										? (j.textContent = "")
										: j.nodeType === 9 &&
											j.documentElement &&
											j.removeChild(j.documentElement);
									break;
								case 5:
								case 6:
								case 4:
								case 17:
									break;
								default:
									throw Error(i(163));
							}
					} catch (U) {
						ze(n, n.return, U);
					}
					if (((e = n.sibling), e !== null)) {
						(e.return = n.return), (X = e);
						break;
					}
					X = n.return;
				}
		return (J = lp), (lp = !1), J;
	}
	function Zi(e, n, o) {
		var a = n.updateQueue;
		if (((a = a !== null ? a.lastEffect : null), a !== null)) {
			var f = (a = a.next);
			do {
				if ((f.tag & e) === e) {
					var p = f.destroy;
					(f.destroy = void 0), p !== void 0 && cu(n, o, p);
				}
				f = f.next;
			} while (f !== a);
		}
	}
	function As(e, n) {
		if (
			((n = n.updateQueue), (n = n !== null ? n.lastEffect : null), n !== null)
		) {
			var o = (n = n.next);
			do {
				if ((o.tag & e) === e) {
					var a = o.create;
					o.destroy = a();
				}
				o = o.next;
			} while (o !== n);
		}
	}
	function fu(e) {
		var n = e.ref;
		if (n !== null) {
			var o = e.stateNode;
			e.tag, (e = o), typeof n == "function" ? n(e) : (n.current = e);
		}
	}
	function up(e) {
		var n = e.alternate;
		n !== null && ((e.alternate = null), up(n)),
			(e.child = null),
			(e.deletions = null),
			(e.sibling = null),
			e.tag === 5 &&
				((n = e.stateNode),
				n !== null &&
					(delete n[en],
					delete n[$i],
					delete n[Al],
					delete n[B1],
					delete n[U1])),
			(e.stateNode = null),
			(e.return = null),
			(e.dependencies = null),
			(e.memoizedProps = null),
			(e.memoizedState = null),
			(e.pendingProps = null),
			(e.stateNode = null),
			(e.updateQueue = null);
	}
	function cp(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 4;
	}
	function fp(e) {
		e: for (;;) {
			for (; e.sibling === null; ) {
				if (e.return === null || cp(e.return)) return null;
				e = e.return;
			}
			for (
				e.sibling.return = e.return, e = e.sibling;
				e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
			) {
				if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
				(e.child.return = e), (e = e.child);
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function du(e, n, o) {
		var a = e.tag;
		if (a === 5 || a === 6)
			(e = e.stateNode),
				n
					? o.nodeType === 8
						? o.parentNode.insertBefore(e, n)
						: o.insertBefore(e, n)
					: (o.nodeType === 8
							? ((n = o.parentNode), n.insertBefore(e, o))
							: ((n = o), n.appendChild(e)),
						(o = o._reactRootContainer),
						o != null || n.onclick !== null || (n.onclick = is));
		else if (a !== 4 && ((e = e.child), e !== null))
			for (du(e, n, o), e = e.sibling; e !== null; )
				du(e, n, o), (e = e.sibling);
	}
	function hu(e, n, o) {
		var a = e.tag;
		if (a === 5 || a === 6)
			(e = e.stateNode), n ? o.insertBefore(e, n) : o.appendChild(e);
		else if (a !== 4 && ((e = e.child), e !== null))
			for (hu(e, n, o), e = e.sibling; e !== null; )
				hu(e, n, o), (e = e.sibling);
	}
	var et = null,
		Wt = !1;
	function Nn(e, n, o) {
		for (o = o.child; o !== null; ) dp(e, n, o), (o = o.sibling);
	}
	function dp(e, n, o) {
		if (Jt && typeof Jt.onCommitFiberUnmount == "function")
			try {
				Jt.onCommitFiberUnmount(Fo, o);
			} catch {}
		switch (o.tag) {
			case 5:
				st || $r(o, n);
			case 6:
				var a = et,
					f = Wt;
				(et = null),
					Nn(e, n, o),
					(et = a),
					(Wt = f),
					et !== null &&
						(Wt
							? ((e = et),
								(o = o.stateNode),
								e.nodeType === 8
									? e.parentNode.removeChild(o)
									: e.removeChild(o))
							: et.removeChild(o.stateNode));
				break;
			case 18:
				et !== null &&
					(Wt
						? ((e = et),
							(o = o.stateNode),
							e.nodeType === 8
								? Pl(e.parentNode, o)
								: e.nodeType === 1 && Pl(e, o),
							ji(e))
						: Pl(et, o.stateNode));
				break;
			case 4:
				(a = et),
					(f = Wt),
					(et = o.stateNode.containerInfo),
					(Wt = !0),
					Nn(e, n, o),
					(et = a),
					(Wt = f);
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				if (
					!st &&
					((a = o.updateQueue), a !== null && ((a = a.lastEffect), a !== null))
				) {
					f = a = a.next;
					do {
						var p = f,
							v = p.destroy;
						(p = p.tag),
							v !== void 0 && ((p & 2) !== 0 || (p & 4) !== 0) && cu(o, n, v),
							(f = f.next);
					} while (f !== a);
				}
				Nn(e, n, o);
				break;
			case 1:
				if (
					!st &&
					($r(o, n),
					(a = o.stateNode),
					typeof a.componentWillUnmount == "function")
				)
					try {
						(a.props = o.memoizedProps),
							(a.state = o.memoizedState),
							a.componentWillUnmount();
					} catch (x) {
						ze(o, n, x);
					}
				Nn(e, n, o);
				break;
			case 21:
				Nn(e, n, o);
				break;
			case 22:
				o.mode & 1
					? ((st = (a = st) || o.memoizedState !== null), Nn(e, n, o), (st = a))
					: Nn(e, n, o);
				break;
			default:
				Nn(e, n, o);
		}
	}
	function hp(e) {
		var n = e.updateQueue;
		if (n !== null) {
			e.updateQueue = null;
			var o = e.stateNode;
			o === null && (o = e.stateNode = new ow()),
				n.forEach(function (a) {
					var f = mw.bind(null, e, a);
					o.has(a) || (o.add(a), a.then(f, f));
				});
		}
	}
	function Kt(e, n) {
		var o = n.deletions;
		if (o !== null)
			for (var a = 0; a < o.length; a++) {
				var f = o[a];
				try {
					var p = e,
						v = n,
						x = v;
					e: for (; x !== null; ) {
						switch (x.tag) {
							case 5:
								(et = x.stateNode), (Wt = !1);
								break e;
							case 3:
								(et = x.stateNode.containerInfo), (Wt = !0);
								break e;
							case 4:
								(et = x.stateNode.containerInfo), (Wt = !0);
								break e;
						}
						x = x.return;
					}
					if (et === null) throw Error(i(160));
					dp(p, v, f), (et = null), (Wt = !1);
					var T = f.alternate;
					T !== null && (T.return = null), (f.return = null);
				} catch (O) {
					ze(f, n, O);
				}
			}
		if (n.subtreeFlags & 12854)
			for (n = n.child; n !== null; ) pp(n, e), (n = n.sibling);
	}
	function pp(e, n) {
		var o = e.alternate,
			a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if ((Kt(n, e), rn(e), a & 4)) {
					try {
						Zi(3, e, e.return), As(3, e);
					} catch (ee) {
						ze(e, e.return, ee);
					}
					try {
						Zi(5, e, e.return);
					} catch (ee) {
						ze(e, e.return, ee);
					}
				}
				break;
			case 1:
				Kt(n, e), rn(e), a & 512 && o !== null && $r(o, o.return);
				break;
			case 5:
				if (
					(Kt(n, e),
					rn(e),
					a & 512 && o !== null && $r(o, o.return),
					e.flags & 32)
				) {
					var f = e.stateNode;
					try {
						wi(f, "");
					} catch (ee) {
						ze(e, e.return, ee);
					}
				}
				if (a & 4 && ((f = e.stateNode), f != null)) {
					var p = e.memoizedProps,
						v = o !== null ? o.memoizedProps : p,
						x = e.type,
						T = e.updateQueue;
					if (((e.updateQueue = null), T !== null))
						try {
							x === "input" && p.type === "radio" && p.name != null && Bf(f, p),
								Ha(x, v);
							var O = Ha(x, p);
							for (v = 0; v < T.length; v += 2) {
								var V = T[v],
									z = T[v + 1];
								V === "style"
									? Qf(f, z)
									: V === "dangerouslySetInnerHTML"
										? Gf(f, z)
										: V === "children"
											? wi(f, z)
											: I(f, V, z, O);
							}
							switch (x) {
								case "input":
									za(f, p);
									break;
								case "textarea":
									Wf(f, p);
									break;
								case "select":
									var N = f._wrapperState.wasMultiple;
									f._wrapperState.wasMultiple = !!p.multiple;
									var Q = p.value;
									Q != null
										? xr(f, !!p.multiple, Q, !1)
										: N !== !!p.multiple &&
											(p.defaultValue != null
												? xr(f, !!p.multiple, p.defaultValue, !0)
												: xr(f, !!p.multiple, p.multiple ? [] : "", !1));
							}
							f[$i] = p;
						} catch (ee) {
							ze(e, e.return, ee);
						}
				}
				break;
			case 6:
				if ((Kt(n, e), rn(e), a & 4)) {
					if (e.stateNode === null) throw Error(i(162));
					(f = e.stateNode), (p = e.memoizedProps);
					try {
						f.nodeValue = p;
					} catch (ee) {
						ze(e, e.return, ee);
					}
				}
				break;
			case 3:
				if (
					(Kt(n, e), rn(e), a & 4 && o !== null && o.memoizedState.isDehydrated)
				)
					try {
						ji(n.containerInfo);
					} catch (ee) {
						ze(e, e.return, ee);
					}
				break;
			case 4:
				Kt(n, e), rn(e);
				break;
			case 13:
				Kt(n, e),
					rn(e),
					(f = e.child),
					f.flags & 8192 &&
						((p = f.memoizedState !== null),
						(f.stateNode.isHidden = p),
						!p ||
							(f.alternate !== null && f.alternate.memoizedState !== null) ||
							(gu = $e())),
					a & 4 && hp(e);
				break;
			case 22:
				if (
					((V = o !== null && o.memoizedState !== null),
					e.mode & 1 ? ((st = (O = st) || V), Kt(n, e), (st = O)) : Kt(n, e),
					rn(e),
					a & 8192)
				) {
					if (
						((O = e.memoizedState !== null),
						(e.stateNode.isHidden = O) && !V && (e.mode & 1) !== 0)
					)
						for (X = e, V = e.child; V !== null; ) {
							for (z = X = V; X !== null; ) {
								switch (((N = X), (Q = N.child), N.tag)) {
									case 0:
									case 11:
									case 14:
									case 15:
										Zi(4, N, N.return);
										break;
									case 1:
										$r(N, N.return);
										var J = N.stateNode;
										if (typeof J.componentWillUnmount == "function") {
											(a = N), (o = N.return);
											try {
												(n = a),
													(J.props = n.memoizedProps),
													(J.state = n.memoizedState),
													J.componentWillUnmount();
											} catch (ee) {
												ze(a, o, ee);
											}
										}
										break;
									case 5:
										$r(N, N.return);
										break;
									case 22:
										if (N.memoizedState !== null) {
											vp(z);
											continue;
										}
								}
								Q !== null ? ((Q.return = N), (X = Q)) : vp(z);
							}
							V = V.sibling;
						}
					e: for (V = null, z = e; ; ) {
						if (z.tag === 5) {
							if (V === null) {
								V = z;
								try {
									(f = z.stateNode),
										O
											? ((p = f.style),
												typeof p.setProperty == "function"
													? p.setProperty("display", "none", "important")
													: (p.display = "none"))
											: ((x = z.stateNode),
												(T = z.memoizedProps.style),
												(v =
													T != null && T.hasOwnProperty("display")
														? T.display
														: null),
												(x.style.display = Yf("display", v)));
								} catch (ee) {
									ze(e, e.return, ee);
								}
							}
						} else if (z.tag === 6) {
							if (V === null)
								try {
									z.stateNode.nodeValue = O ? "" : z.memoizedProps;
								} catch (ee) {
									ze(e, e.return, ee);
								}
						} else if (
							((z.tag !== 22 && z.tag !== 23) ||
								z.memoizedState === null ||
								z === e) &&
							z.child !== null
						) {
							(z.child.return = z), (z = z.child);
							continue;
						}
						if (z === e) break e;
						for (; z.sibling === null; ) {
							if (z.return === null || z.return === e) break e;
							V === z && (V = null), (z = z.return);
						}
						V === z && (V = null),
							(z.sibling.return = z.return),
							(z = z.sibling);
					}
				}
				break;
			case 19:
				Kt(n, e), rn(e), a & 4 && hp(e);
				break;
			case 21:
				break;
			default:
				Kt(n, e), rn(e);
		}
	}
	function rn(e) {
		var n = e.flags;
		if (n & 2) {
			try {
				e: {
					for (var o = e.return; o !== null; ) {
						if (cp(o)) {
							var a = o;
							break e;
						}
						o = o.return;
					}
					throw Error(i(160));
				}
				switch (a.tag) {
					case 5:
						var f = a.stateNode;
						a.flags & 32 && (wi(f, ""), (a.flags &= -33));
						var p = fp(e);
						hu(e, p, f);
						break;
					case 3:
					case 4:
						var v = a.stateNode.containerInfo,
							x = fp(e);
						du(e, x, v);
						break;
					default:
						throw Error(i(161));
				}
			} catch (T) {
				ze(e, e.return, T);
			}
			e.flags &= -3;
		}
		n & 4096 && (e.flags &= -4097);
	}
	function aw(e, n, o) {
		(X = e), mp(e);
	}
	function mp(e, n, o) {
		for (var a = (e.mode & 1) !== 0; X !== null; ) {
			var f = X,
				p = f.child;
			if (f.tag === 22 && a) {
				var v = f.memoizedState !== null || Ps;
				if (!v) {
					var x = f.alternate,
						T = (x !== null && x.memoizedState !== null) || st;
					x = Ps;
					var O = st;
					if (((Ps = v), (st = T) && !O))
						for (X = f; X !== null; )
							(v = X),
								(T = v.child),
								v.tag === 22 && v.memoizedState !== null
									? yp(f)
									: T !== null
										? ((T.return = v), (X = T))
										: yp(f);
					for (; p !== null; ) (X = p), mp(p), (p = p.sibling);
					(X = f), (Ps = x), (st = O);
				}
				gp(e);
			} else
				(f.subtreeFlags & 8772) !== 0 && p !== null
					? ((p.return = f), (X = p))
					: gp(e);
		}
	}
	function gp(e) {
		for (; X !== null; ) {
			var n = X;
			if ((n.flags & 8772) !== 0) {
				var o = n.alternate;
				try {
					if ((n.flags & 8772) !== 0)
						switch (n.tag) {
							case 0:
							case 11:
							case 15:
								st || As(5, n);
								break;
							case 1:
								var a = n.stateNode;
								if (n.flags & 4 && !st)
									if (o === null) a.componentDidMount();
									else {
										var f =
											n.elementType === n.type
												? o.memoizedProps
												: Ht(n.type, o.memoizedProps);
										a.componentDidUpdate(
											f,
											o.memoizedState,
											a.__reactInternalSnapshotBeforeUpdate,
										);
									}
								var p = n.updateQueue;
								p !== null && vh(n, p, a);
								break;
							case 3:
								var v = n.updateQueue;
								if (v !== null) {
									if (((o = null), n.child !== null))
										switch (n.child.tag) {
											case 5:
												o = n.child.stateNode;
												break;
											case 1:
												o = n.child.stateNode;
										}
									vh(n, v, o);
								}
								break;
							case 5:
								var x = n.stateNode;
								if (o === null && n.flags & 4) {
									o = x;
									var T = n.memoizedProps;
									switch (n.type) {
										case "button":
										case "input":
										case "select":
										case "textarea":
											T.autoFocus && o.focus();
											break;
										case "img":
											T.src && (o.src = T.src);
									}
								}
								break;
							case 6:
								break;
							case 4:
								break;
							case 12:
								break;
							case 13:
								if (n.memoizedState === null) {
									var O = n.alternate;
									if (O !== null) {
										var V = O.memoizedState;
										if (V !== null) {
											var z = V.dehydrated;
											z !== null && ji(z);
										}
									}
								}
								break;
							case 19:
							case 17:
							case 21:
							case 22:
							case 23:
							case 25:
								break;
							default:
								throw Error(i(163));
						}
					st || (n.flags & 512 && fu(n));
				} catch (N) {
					ze(n, n.return, N);
				}
			}
			if (n === e) {
				X = null;
				break;
			}
			if (((o = n.sibling), o !== null)) {
				(o.return = n.return), (X = o);
				break;
			}
			X = n.return;
		}
	}
	function vp(e) {
		for (; X !== null; ) {
			var n = X;
			if (n === e) {
				X = null;
				break;
			}
			var o = n.sibling;
			if (o !== null) {
				(o.return = n.return), (X = o);
				break;
			}
			X = n.return;
		}
	}
	function yp(e) {
		for (; X !== null; ) {
			var n = X;
			try {
				switch (n.tag) {
					case 0:
					case 11:
					case 15:
						var o = n.return;
						try {
							As(4, n);
						} catch (T) {
							ze(n, o, T);
						}
						break;
					case 1:
						var a = n.stateNode;
						if (typeof a.componentDidMount == "function") {
							var f = n.return;
							try {
								a.componentDidMount();
							} catch (T) {
								ze(n, f, T);
							}
						}
						var p = n.return;
						try {
							fu(n);
						} catch (T) {
							ze(n, p, T);
						}
						break;
					case 5:
						var v = n.return;
						try {
							fu(n);
						} catch (T) {
							ze(n, v, T);
						}
				}
			} catch (T) {
				ze(n, n.return, T);
			}
			if (n === e) {
				X = null;
				break;
			}
			var x = n.sibling;
			if (x !== null) {
				(x.return = n.return), (X = x);
				break;
			}
			X = n.return;
		}
	}
	var lw = Math.ceil,
		bs = H.ReactCurrentDispatcher,
		pu = H.ReactCurrentOwner,
		Dt = H.ReactCurrentBatchConfig,
		xe = 0,
		Qe = null,
		He = null,
		tt = 0,
		Pt = 0,
		Br = On(0),
		Ge = 0,
		Ji = null,
		or = 0,
		Rs = 0,
		mu = 0,
		eo = null,
		vt = null,
		gu = 0,
		Ur = 1 / 0,
		vn = null,
		js = !1,
		vu = null,
		Vn = null,
		_s = !1,
		zn = null,
		Os = 0,
		to = 0,
		yu = null,
		Ms = -1,
		Ds = 0;
	function ft() {
		return (xe & 6) !== 0 ? $e() : Ms !== -1 ? Ms : (Ms = $e());
	}
	function Fn(e) {
		return (e.mode & 1) === 0
			? 1
			: (xe & 2) !== 0 && tt !== 0
				? tt & -tt
				: W1.transition !== null
					? (Ds === 0 && (Ds = fd()), Ds)
					: ((e = Pe),
						e !== 0 ||
							((e = window.event), (e = e === void 0 ? 16 : xd(e.type))),
						e);
	}
	function qt(e, n, o, a) {
		if (50 < to) throw ((to = 0), (yu = null), Error(i(185)));
		Ei(e, o, a),
			((xe & 2) === 0 || e !== Qe) &&
				(e === Qe && ((xe & 2) === 0 && (Rs |= o), Ge === 4 && $n(e, tt)),
				yt(e, a),
				o === 1 &&
					xe === 0 &&
					(n.mode & 1) === 0 &&
					((Ur = $e() + 500), ls && Dn()));
	}
	function yt(e, n) {
		var o = e.callbackNode;
		W0(e, n);
		var a = Uo(e, e === Qe ? tt : 0);
		if (a === 0)
			o !== null && ld(o), (e.callbackNode = null), (e.callbackPriority = 0);
		else if (((n = a & -a), e.callbackPriority !== n)) {
			if ((o != null && ld(o), n === 1))
				e.tag === 0 ? H1(xp.bind(null, e)) : oh(xp.bind(null, e)),
					F1(function () {
						(xe & 6) === 0 && Dn();
					}),
					(o = null);
			else {
				switch (dd(a)) {
					case 1:
						o = Xa;
						break;
					case 4:
						o = ud;
						break;
					case 16:
						o = zo;
						break;
					case 536870912:
						o = cd;
						break;
					default:
						o = zo;
				}
				o = bp(o, wp.bind(null, e));
			}
			(e.callbackPriority = n), (e.callbackNode = o);
		}
	}
	function wp(e, n) {
		if (((Ms = -1), (Ds = 0), (xe & 6) !== 0)) throw Error(i(327));
		var o = e.callbackNode;
		if (Hr() && e.callbackNode !== o) return null;
		var a = Uo(e, e === Qe ? tt : 0);
		if (a === 0) return null;
		if ((a & 30) !== 0 || (a & e.expiredLanes) !== 0 || n) n = Ls(e, a);
		else {
			n = a;
			var f = xe;
			xe |= 2;
			var p = Tp();
			(Qe !== e || tt !== n) && ((vn = null), (Ur = $e() + 500), ar(e, n));
			do
				try {
					fw();
					break;
				} catch (x) {
					Sp(e, x);
				}
			while (!0);
			Il(),
				(bs.current = p),
				(xe = f),
				He !== null ? (n = 0) : ((Qe = null), (tt = 0), (n = Ge));
		}
		if (n !== 0) {
			if (
				(n === 2 && ((f = Za(e)), f !== 0 && ((a = f), (n = wu(e, f)))),
				n === 1)
			)
				throw ((o = Ji), ar(e, 0), $n(e, a), yt(e, $e()), o);
			if (n === 6) $n(e, a);
			else {
				if (
					((f = e.current.alternate),
					(a & 30) === 0 &&
						!uw(f) &&
						((n = Ls(e, a)),
						n === 2 && ((p = Za(e)), p !== 0 && ((a = p), (n = wu(e, p)))),
						n === 1))
				)
					throw ((o = Ji), ar(e, 0), $n(e, a), yt(e, $e()), o);
				switch (((e.finishedWork = f), (e.finishedLanes = a), n)) {
					case 0:
					case 1:
						throw Error(i(345));
					case 2:
						lr(e, vt, vn);
						break;
					case 3:
						if (
							($n(e, a),
							(a & 130023424) === a && ((n = gu + 500 - $e()), 10 < n))
						) {
							if (Uo(e, 0) !== 0) break;
							if (((f = e.suspendedLanes), (f & a) !== a)) {
								ft(), (e.pingedLanes |= e.suspendedLanes & f);
								break;
							}
							e.timeoutHandle = El(lr.bind(null, e, vt, vn), n);
							break;
						}
						lr(e, vt, vn);
						break;
					case 4:
						if (($n(e, a), (a & 4194240) === a)) break;
						for (n = e.eventTimes, f = -1; 0 < a; ) {
							var v = 31 - $t(a);
							(p = 1 << v), (v = n[v]), v > f && (f = v), (a &= ~p);
						}
						if (
							((a = f),
							(a = $e() - a),
							(a =
								(120 > a
									? 120
									: 480 > a
										? 480
										: 1080 > a
											? 1080
											: 1920 > a
												? 1920
												: 3e3 > a
													? 3e3
													: 4320 > a
														? 4320
														: 1960 * lw(a / 1960)) - a),
							10 < a)
						) {
							e.timeoutHandle = El(lr.bind(null, e, vt, vn), a);
							break;
						}
						lr(e, vt, vn);
						break;
					case 5:
						lr(e, vt, vn);
						break;
					default:
						throw Error(i(329));
				}
			}
		}
		return yt(e, $e()), e.callbackNode === o ? wp.bind(null, e) : null;
	}
	function wu(e, n) {
		var o = eo;
		return (
			e.current.memoizedState.isDehydrated && (ar(e, n).flags |= 256),
			(e = Ls(e, n)),
			e !== 2 && ((n = vt), (vt = o), n !== null && xu(n)),
			e
		);
	}
	function xu(e) {
		vt === null ? (vt = e) : vt.push.apply(vt, e);
	}
	function uw(e) {
		for (var n = e; ; ) {
			if (n.flags & 16384) {
				var o = n.updateQueue;
				if (o !== null && ((o = o.stores), o !== null))
					for (var a = 0; a < o.length; a++) {
						var f = o[a],
							p = f.getSnapshot;
						f = f.value;
						try {
							if (!Bt(p(), f)) return !1;
						} catch {
							return !1;
						}
					}
			}
			if (((o = n.child), n.subtreeFlags & 16384 && o !== null))
				(o.return = n), (n = o);
			else {
				if (n === e) break;
				for (; n.sibling === null; ) {
					if (n.return === null || n.return === e) return !0;
					n = n.return;
				}
				(n.sibling.return = n.return), (n = n.sibling);
			}
		}
		return !0;
	}
	function $n(e, n) {
		for (
			n &= ~mu,
				n &= ~Rs,
				e.suspendedLanes |= n,
				e.pingedLanes &= ~n,
				e = e.expirationTimes;
			0 < n;
		) {
			var o = 31 - $t(n),
				a = 1 << o;
			(e[o] = -1), (n &= ~a);
		}
	}
	function xp(e) {
		if ((xe & 6) !== 0) throw Error(i(327));
		Hr();
		var n = Uo(e, 0);
		if ((n & 1) === 0) return yt(e, $e()), null;
		var o = Ls(e, n);
		if (e.tag !== 0 && o === 2) {
			var a = Za(e);
			a !== 0 && ((n = a), (o = wu(e, a)));
		}
		if (o === 1) throw ((o = Ji), ar(e, 0), $n(e, n), yt(e, $e()), o);
		if (o === 6) throw Error(i(345));
		return (
			(e.finishedWork = e.current.alternate),
			(e.finishedLanes = n),
			lr(e, vt, vn),
			yt(e, $e()),
			null
		);
	}
	function Su(e, n) {
		var o = xe;
		xe |= 1;
		try {
			return e(n);
		} finally {
			(xe = o), xe === 0 && ((Ur = $e() + 500), ls && Dn());
		}
	}
	function sr(e) {
		zn !== null && zn.tag === 0 && (xe & 6) === 0 && Hr();
		var n = xe;
		xe |= 1;
		var o = Dt.transition,
			a = Pe;
		try {
			if (((Dt.transition = null), (Pe = 1), e)) return e();
		} finally {
			(Pe = a), (Dt.transition = o), (xe = n), (xe & 6) === 0 && Dn();
		}
	}
	function Tu() {
		(Pt = Br.current), _e(Br);
	}
	function ar(e, n) {
		(e.finishedWork = null), (e.finishedLanes = 0);
		var o = e.timeoutHandle;
		if ((o !== -1 && ((e.timeoutHandle = -1), z1(o)), He !== null))
			for (o = He.return; o !== null; ) {
				var a = o;
				switch ((_l(a), a.tag)) {
					case 1:
						(a = a.type.childContextTypes), a != null && ss();
						break;
					case 3:
						zr(), _e(pt), _e(rt), Hl();
						break;
					case 5:
						Bl(a);
						break;
					case 4:
						zr();
						break;
					case 13:
						_e(Ie);
						break;
					case 19:
						_e(Ie);
						break;
					case 10:
						Nl(a.type._context);
						break;
					case 22:
					case 23:
						Tu();
				}
				o = o.return;
			}
		if (
			((Qe = e),
			(He = e = Bn(e.current, null)),
			(tt = Pt = n),
			(Ge = 0),
			(Ji = null),
			(mu = Rs = or = 0),
			(vt = eo = null),
			nr !== null)
		) {
			for (n = 0; n < nr.length; n++)
				if (((o = nr[n]), (a = o.interleaved), a !== null)) {
					o.interleaved = null;
					var f = a.next,
						p = o.pending;
					if (p !== null) {
						var v = p.next;
						(p.next = f), (a.next = v);
					}
					o.pending = a;
				}
			nr = null;
		}
		return e;
	}
	function Sp(e, n) {
		do {
			var o = He;
			try {
				if ((Il(), (ys.current = Ts), ws)) {
					for (var a = Ne.memoizedState; a !== null; ) {
						var f = a.queue;
						f !== null && (f.pending = null), (a = a.next);
					}
					ws = !1;
				}
				if (
					((ir = 0),
					(Ye = qe = Ne = null),
					(qi = !1),
					(Gi = 0),
					(pu.current = null),
					o === null || o.return === null)
				) {
					(Ge = 1), (Ji = n), (He = null);
					break;
				}
				e: {
					var p = e,
						v = o.return,
						x = o,
						T = n;
					if (
						((n = tt),
						(x.flags |= 32768),
						T !== null && typeof T == "object" && typeof T.then == "function")
					) {
						var O = T,
							V = x,
							z = V.tag;
						if ((V.mode & 1) === 0 && (z === 0 || z === 11 || z === 15)) {
							var N = V.alternate;
							N
								? ((V.updateQueue = N.updateQueue),
									(V.memoizedState = N.memoizedState),
									(V.lanes = N.lanes))
								: ((V.updateQueue = null), (V.memoizedState = null));
						}
						var Q = Kh(v);
						if (Q !== null) {
							(Q.flags &= -257),
								qh(Q, v, x, p, n),
								Q.mode & 1 && Wh(p, O, n),
								(n = Q),
								(T = O);
							var J = n.updateQueue;
							if (J === null) {
								var ee = new Set();
								ee.add(T), (n.updateQueue = ee);
							} else J.add(T);
							break e;
						} else {
							if ((n & 1) === 0) {
								Wh(p, O, n), ku();
								break e;
							}
							T = Error(i(426));
						}
					} else if (De && x.mode & 1) {
						var Be = Kh(v);
						if (Be !== null) {
							(Be.flags & 65536) === 0 && (Be.flags |= 256),
								qh(Be, v, x, p, n),
								Dl(Fr(T, x));
							break e;
						}
					}
					(p = T = Fr(T, x)),
						Ge !== 4 && (Ge = 2),
						eo === null ? (eo = [p]) : eo.push(p),
						(p = v);
					do {
						switch (p.tag) {
							case 3:
								(p.flags |= 65536), (n &= -n), (p.lanes |= n);
								var R = Uh(p, T, n);
								gh(p, R);
								break e;
							case 1:
								x = T;
								var C = p.type,
									j = p.stateNode;
								if (
									(p.flags & 128) === 0 &&
									(typeof C.getDerivedStateFromError == "function" ||
										(j !== null &&
											typeof j.componentDidCatch == "function" &&
											(Vn === null || !Vn.has(j))))
								) {
									(p.flags |= 65536), (n &= -n), (p.lanes |= n);
									var U = Hh(p, x, n);
									gh(p, U);
									break e;
								}
						}
						p = p.return;
					} while (p !== null);
				}
				Cp(o);
			} catch (ne) {
				(n = ne), He === o && o !== null && (He = o = o.return);
				continue;
			}
			break;
		} while (!0);
	}
	function Tp() {
		var e = bs.current;
		return (bs.current = Ts), e === null ? Ts : e;
	}
	function ku() {
		(Ge === 0 || Ge === 3 || Ge === 2) && (Ge = 4),
			Qe === null ||
				((or & 268435455) === 0 && (Rs & 268435455) === 0) ||
				$n(Qe, tt);
	}
	function Ls(e, n) {
		var o = xe;
		xe |= 2;
		var a = Tp();
		(Qe !== e || tt !== n) && ((vn = null), ar(e, n));
		do
			try {
				cw();
				break;
			} catch (f) {
				Sp(e, f);
			}
		while (!0);
		if ((Il(), (xe = o), (bs.current = a), He !== null)) throw Error(i(261));
		return (Qe = null), (tt = 0), Ge;
	}
	function cw() {
		for (; He !== null; ) kp(He);
	}
	function fw() {
		for (; He !== null && !I0(); ) kp(He);
	}
	function kp(e) {
		var n = Ap(e.alternate, e, Pt);
		(e.memoizedProps = e.pendingProps),
			n === null ? Cp(e) : (He = n),
			(pu.current = null);
	}
	function Cp(e) {
		var n = e;
		do {
			var o = n.alternate;
			if (((e = n.return), (n.flags & 32768) === 0)) {
				if (((o = rw(o, n, Pt)), o !== null)) {
					He = o;
					return;
				}
			} else {
				if (((o = iw(o, n)), o !== null)) {
					(o.flags &= 32767), (He = o);
					return;
				}
				if (e !== null)
					(e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
				else {
					(Ge = 6), (He = null);
					return;
				}
			}
			if (((n = n.sibling), n !== null)) {
				He = n;
				return;
			}
			He = n = e;
		} while (n !== null);
		Ge === 0 && (Ge = 5);
	}
	function lr(e, n, o) {
		var a = Pe,
			f = Dt.transition;
		try {
			(Dt.transition = null), (Pe = 1), dw(e, n, o, a);
		} finally {
			(Dt.transition = f), (Pe = a);
		}
		return null;
	}
	function dw(e, n, o, a) {
		do Hr();
		while (zn !== null);
		if ((xe & 6) !== 0) throw Error(i(327));
		o = e.finishedWork;
		var f = e.finishedLanes;
		if (o === null) return null;
		if (((e.finishedWork = null), (e.finishedLanes = 0), o === e.current))
			throw Error(i(177));
		(e.callbackNode = null), (e.callbackPriority = 0);
		var p = o.lanes | o.childLanes;
		if (
			(K0(e, p),
			e === Qe && ((He = Qe = null), (tt = 0)),
			((o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0) ||
				_s ||
				((_s = !0),
				bp(zo, function () {
					return Hr(), null;
				})),
			(p = (o.flags & 15990) !== 0),
			(o.subtreeFlags & 15990) !== 0 || p)
		) {
			(p = Dt.transition), (Dt.transition = null);
			var v = Pe;
			Pe = 1;
			var x = xe;
			(xe |= 4),
				(pu.current = null),
				sw(e, o),
				pp(o, e),
				O1(kl),
				(Ko = !!Tl),
				(kl = Tl = null),
				(e.current = o),
				aw(o),
				N0(),
				(xe = x),
				(Pe = v),
				(Dt.transition = p);
		} else e.current = o;
		if (
			(_s && ((_s = !1), (zn = e), (Os = f)),
			(p = e.pendingLanes),
			p === 0 && (Vn = null),
			F0(o.stateNode),
			yt(e, $e()),
			n !== null)
		)
			for (a = e.onRecoverableError, o = 0; o < n.length; o++)
				(f = n[o]), a(f.value, { componentStack: f.stack, digest: f.digest });
		if (js) throw ((js = !1), (e = vu), (vu = null), e);
		return (
			(Os & 1) !== 0 && e.tag !== 0 && Hr(),
			(p = e.pendingLanes),
			(p & 1) !== 0 ? (e === yu ? to++ : ((to = 0), (yu = e))) : (to = 0),
			Dn(),
			null
		);
	}
	function Hr() {
		if (zn !== null) {
			var e = dd(Os),
				n = Dt.transition,
				o = Pe;
			try {
				if (((Dt.transition = null), (Pe = 16 > e ? 16 : e), zn === null))
					var a = !1;
				else {
					if (((e = zn), (zn = null), (Os = 0), (xe & 6) !== 0))
						throw Error(i(331));
					var f = xe;
					for (xe |= 4, X = e.current; X !== null; ) {
						var p = X,
							v = p.child;
						if ((X.flags & 16) !== 0) {
							var x = p.deletions;
							if (x !== null) {
								for (var T = 0; T < x.length; T++) {
									var O = x[T];
									for (X = O; X !== null; ) {
										var V = X;
										switch (V.tag) {
											case 0:
											case 11:
											case 15:
												Zi(8, V, p);
										}
										var z = V.child;
										if (z !== null) (z.return = V), (X = z);
										else
											for (; X !== null; ) {
												V = X;
												var N = V.sibling,
													Q = V.return;
												if ((up(V), V === O)) {
													X = null;
													break;
												}
												if (N !== null) {
													(N.return = Q), (X = N);
													break;
												}
												X = Q;
											}
									}
								}
								var J = p.alternate;
								if (J !== null) {
									var ee = J.child;
									if (ee !== null) {
										J.child = null;
										do {
											var Be = ee.sibling;
											(ee.sibling = null), (ee = Be);
										} while (ee !== null);
									}
								}
								X = p;
							}
						}
						if ((p.subtreeFlags & 2064) !== 0 && v !== null)
							(v.return = p), (X = v);
						else
							e: for (; X !== null; ) {
								if (((p = X), (p.flags & 2048) !== 0))
									switch (p.tag) {
										case 0:
										case 11:
										case 15:
											Zi(9, p, p.return);
									}
								var R = p.sibling;
								if (R !== null) {
									(R.return = p.return), (X = R);
									break e;
								}
								X = p.return;
							}
					}
					var C = e.current;
					for (X = C; X !== null; ) {
						v = X;
						var j = v.child;
						if ((v.subtreeFlags & 2064) !== 0 && j !== null)
							(j.return = v), (X = j);
						else
							e: for (v = C; X !== null; ) {
								if (((x = X), (x.flags & 2048) !== 0))
									try {
										switch (x.tag) {
											case 0:
											case 11:
											case 15:
												As(9, x);
										}
									} catch (ne) {
										ze(x, x.return, ne);
									}
								if (x === v) {
									X = null;
									break e;
								}
								var U = x.sibling;
								if (U !== null) {
									(U.return = x.return), (X = U);
									break e;
								}
								X = x.return;
							}
					}
					if (
						((xe = f),
						Dn(),
						Jt && typeof Jt.onPostCommitFiberRoot == "function")
					)
						try {
							Jt.onPostCommitFiberRoot(Fo, e);
						} catch {}
					a = !0;
				}
				return a;
			} finally {
				(Pe = o), (Dt.transition = n);
			}
		}
		return !1;
	}
	function Ep(e, n, o) {
		(n = Fr(o, n)),
			(n = Uh(e, n, 1)),
			(e = In(e, n, 1)),
			(n = ft()),
			e !== null && (Ei(e, 1, n), yt(e, n));
	}
	function ze(e, n, o) {
		if (e.tag === 3) Ep(e, e, o);
		else
			for (; n !== null; ) {
				if (n.tag === 3) {
					Ep(n, e, o);
					break;
				} else if (n.tag === 1) {
					var a = n.stateNode;
					if (
						typeof n.type.getDerivedStateFromError == "function" ||
						(typeof a.componentDidCatch == "function" &&
							(Vn === null || !Vn.has(a)))
					) {
						(e = Fr(o, e)),
							(e = Hh(n, e, 1)),
							(n = In(n, e, 1)),
							(e = ft()),
							n !== null && (Ei(n, 1, e), yt(n, e));
						break;
					}
				}
				n = n.return;
			}
	}
	function hw(e, n, o) {
		var a = e.pingCache;
		a !== null && a.delete(n),
			(n = ft()),
			(e.pingedLanes |= e.suspendedLanes & o),
			Qe === e &&
				(tt & o) === o &&
				(Ge === 4 || (Ge === 3 && (tt & 130023424) === tt && 500 > $e() - gu)
					? ar(e, 0)
					: (mu |= o)),
			yt(e, n);
	}
	function Pp(e, n) {
		n === 0 &&
			((e.mode & 1) === 0
				? (n = 1)
				: ((n = Bo), (Bo <<= 1), (Bo & 130023424) === 0 && (Bo = 4194304)));
		var o = ft();
		(e = pn(e, n)), e !== null && (Ei(e, n, o), yt(e, o));
	}
	function pw(e) {
		var n = e.memoizedState,
			o = 0;
		n !== null && (o = n.retryLane), Pp(e, o);
	}
	function mw(e, n) {
		var o = 0;
		switch (e.tag) {
			case 13:
				var a = e.stateNode,
					f = e.memoizedState;
				f !== null && (o = f.retryLane);
				break;
			case 19:
				a = e.stateNode;
				break;
			default:
				throw Error(i(314));
		}
		a !== null && a.delete(n), Pp(e, o);
	}
	var Ap;
	Ap = function (e, n, o) {
		if (e !== null)
			if (e.memoizedProps !== n.pendingProps || pt.current) gt = !0;
			else {
				if ((e.lanes & o) === 0 && (n.flags & 128) === 0)
					return (gt = !1), nw(e, n, o);
				gt = (e.flags & 131072) !== 0;
			}
		else (gt = !1), De && (n.flags & 1048576) !== 0 && sh(n, cs, n.index);
		switch (((n.lanes = 0), n.tag)) {
			case 2:
				var a = n.type;
				Es(e, n), (e = n.pendingProps);
				var f = Or(n, rt.current);
				Vr(n, o), (f = ql(null, n, a, e, f, o));
				var p = Gl();
				return (
					(n.flags |= 1),
					typeof f == "object" &&
					f !== null &&
					typeof f.render == "function" &&
					f.$$typeof === void 0
						? ((n.tag = 1),
							(n.memoizedState = null),
							(n.updateQueue = null),
							mt(a) ? ((p = !0), as(n)) : (p = !1),
							(n.memoizedState =
								f.state !== null && f.state !== void 0 ? f.state : null),
							Fl(n),
							(f.updater = ks),
							(n.stateNode = f),
							(f._reactInternals = n),
							eu(n, a, e, o),
							(n = iu(null, n, a, !0, p, o)))
						: ((n.tag = 0), De && p && jl(n), ct(null, n, f, o), (n = n.child)),
					n
				);
			case 16:
				a = n.elementType;
				e: {
					switch (
						(Es(e, n),
						(e = n.pendingProps),
						(f = a._init),
						(a = f(a._payload)),
						(n.type = a),
						(f = n.tag = vw(a)),
						(e = Ht(a, e)),
						f)
					) {
						case 0:
							n = ru(null, n, a, e, o);
							break e;
						case 1:
							n = Jh(null, n, a, e, o);
							break e;
						case 11:
							n = Gh(null, n, a, e, o);
							break e;
						case 14:
							n = Yh(null, n, a, Ht(a.type, e), o);
							break e;
					}
					throw Error(i(306, a, ""));
				}
				return n;
			case 0:
				return (
					(a = n.type),
					(f = n.pendingProps),
					(f = n.elementType === a ? f : Ht(a, f)),
					ru(e, n, a, f, o)
				);
			case 1:
				return (
					(a = n.type),
					(f = n.pendingProps),
					(f = n.elementType === a ? f : Ht(a, f)),
					Jh(e, n, a, f, o)
				);
			case 3:
				e: {
					if ((ep(n), e === null)) throw Error(i(387));
					(a = n.pendingProps),
						(p = n.memoizedState),
						(f = p.element),
						mh(e, n),
						gs(n, a, null, o);
					var v = n.memoizedState;
					if (((a = v.element), p.isDehydrated))
						if (
							((p = {
								element: a,
								isDehydrated: !1,
								cache: v.cache,
								pendingSuspenseBoundaries: v.pendingSuspenseBoundaries,
								transitions: v.transitions,
							}),
							(n.updateQueue.baseState = p),
							(n.memoizedState = p),
							n.flags & 256)
						) {
							(f = Fr(Error(i(423)), n)), (n = tp(e, n, a, o, f));
							break e;
						} else if (a !== f) {
							(f = Fr(Error(i(424)), n)), (n = tp(e, n, a, o, f));
							break e;
						} else
							for (
								Et = _n(n.stateNode.containerInfo.firstChild),
									Ct = n,
									De = !0,
									Ut = null,
									o = hh(n, null, a, o),
									n.child = o;
								o;
							)
								(o.flags = (o.flags & -3) | 4096), (o = o.sibling);
					else {
						if ((Lr(), a === f)) {
							n = gn(e, n, o);
							break e;
						}
						ct(e, n, a, o);
					}
					n = n.child;
				}
				return n;
			case 5:
				return (
					yh(n),
					e === null && Ml(n),
					(a = n.type),
					(f = n.pendingProps),
					(p = e !== null ? e.memoizedProps : null),
					(v = f.children),
					Cl(a, f) ? (v = null) : p !== null && Cl(a, p) && (n.flags |= 32),
					Zh(e, n),
					ct(e, n, v, o),
					n.child
				);
			case 6:
				return e === null && Ml(n), null;
			case 13:
				return np(e, n, o);
			case 4:
				return (
					$l(n, n.stateNode.containerInfo),
					(a = n.pendingProps),
					e === null ? (n.child = Ir(n, null, a, o)) : ct(e, n, a, o),
					n.child
				);
			case 11:
				return (
					(a = n.type),
					(f = n.pendingProps),
					(f = n.elementType === a ? f : Ht(a, f)),
					Gh(e, n, a, f, o)
				);
			case 7:
				return ct(e, n, n.pendingProps, o), n.child;
			case 8:
				return ct(e, n, n.pendingProps.children, o), n.child;
			case 12:
				return ct(e, n, n.pendingProps.children, o), n.child;
			case 10:
				e: {
					if (
						((a = n.type._context),
						(f = n.pendingProps),
						(p = n.memoizedProps),
						(v = f.value),
						Re(hs, a._currentValue),
						(a._currentValue = v),
						p !== null)
					)
						if (Bt(p.value, v)) {
							if (p.children === f.children && !pt.current) {
								n = gn(e, n, o);
								break e;
							}
						} else
							for (p = n.child, p !== null && (p.return = n); p !== null; ) {
								var x = p.dependencies;
								if (x !== null) {
									v = p.child;
									for (var T = x.firstContext; T !== null; ) {
										if (T.context === a) {
											if (p.tag === 1) {
												(T = mn(-1, o & -o)), (T.tag = 2);
												var O = p.updateQueue;
												if (O !== null) {
													O = O.shared;
													var V = O.pending;
													V === null
														? (T.next = T)
														: ((T.next = V.next), (V.next = T)),
														(O.pending = T);
												}
											}
											(p.lanes |= o),
												(T = p.alternate),
												T !== null && (T.lanes |= o),
												Vl(p.return, o, n),
												(x.lanes |= o);
											break;
										}
										T = T.next;
									}
								} else if (p.tag === 10) v = p.type === n.type ? null : p.child;
								else if (p.tag === 18) {
									if (((v = p.return), v === null)) throw Error(i(341));
									(v.lanes |= o),
										(x = v.alternate),
										x !== null && (x.lanes |= o),
										Vl(v, o, n),
										(v = p.sibling);
								} else v = p.child;
								if (v !== null) v.return = p;
								else
									for (v = p; v !== null; ) {
										if (v === n) {
											v = null;
											break;
										}
										if (((p = v.sibling), p !== null)) {
											(p.return = v.return), (v = p);
											break;
										}
										v = v.return;
									}
								p = v;
							}
					ct(e, n, f.children, o), (n = n.child);
				}
				return n;
			case 9:
				return (
					(f = n.type),
					(a = n.pendingProps.children),
					Vr(n, o),
					(f = Ot(f)),
					(a = a(f)),
					(n.flags |= 1),
					ct(e, n, a, o),
					n.child
				);
			case 14:
				return (
					(a = n.type),
					(f = Ht(a, n.pendingProps)),
					(f = Ht(a.type, f)),
					Yh(e, n, a, f, o)
				);
			case 15:
				return Qh(e, n, n.type, n.pendingProps, o);
			case 17:
				return (
					(a = n.type),
					(f = n.pendingProps),
					(f = n.elementType === a ? f : Ht(a, f)),
					Es(e, n),
					(n.tag = 1),
					mt(a) ? ((e = !0), as(n)) : (e = !1),
					Vr(n, o),
					$h(n, a, f),
					eu(n, a, f, o),
					iu(null, n, a, !0, e, o)
				);
			case 19:
				return ip(e, n, o);
			case 22:
				return Xh(e, n, o);
		}
		throw Error(i(156, n.tag));
	};
	function bp(e, n) {
		return ad(e, n);
	}
	function gw(e, n, o, a) {
		(this.tag = e),
			(this.key = o),
			(this.sibling =
				this.child =
				this.return =
				this.stateNode =
				this.type =
				this.elementType =
					null),
			(this.index = 0),
			(this.ref = null),
			(this.pendingProps = n),
			(this.dependencies =
				this.memoizedState =
				this.updateQueue =
				this.memoizedProps =
					null),
			(this.mode = a),
			(this.subtreeFlags = this.flags = 0),
			(this.deletions = null),
			(this.childLanes = this.lanes = 0),
			(this.alternate = null);
	}
	function Lt(e, n, o, a) {
		return new gw(e, n, o, a);
	}
	function Cu(e) {
		return (e = e.prototype), !(!e || !e.isReactComponent);
	}
	function vw(e) {
		if (typeof e == "function") return Cu(e) ? 1 : 0;
		if (e != null) {
			if (((e = e.$$typeof), e === ae)) return 11;
			if (e === be) return 14;
		}
		return 2;
	}
	function Bn(e, n) {
		var o = e.alternate;
		return (
			o === null
				? ((o = Lt(e.tag, n, e.key, e.mode)),
					(o.elementType = e.elementType),
					(o.type = e.type),
					(o.stateNode = e.stateNode),
					(o.alternate = e),
					(e.alternate = o))
				: ((o.pendingProps = n),
					(o.type = e.type),
					(o.flags = 0),
					(o.subtreeFlags = 0),
					(o.deletions = null)),
			(o.flags = e.flags & 14680064),
			(o.childLanes = e.childLanes),
			(o.lanes = e.lanes),
			(o.child = e.child),
			(o.memoizedProps = e.memoizedProps),
			(o.memoizedState = e.memoizedState),
			(o.updateQueue = e.updateQueue),
			(n = e.dependencies),
			(o.dependencies =
				n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
			(o.sibling = e.sibling),
			(o.index = e.index),
			(o.ref = e.ref),
			o
		);
	}
	function Is(e, n, o, a, f, p) {
		var v = 2;
		if (((a = e), typeof e == "function")) Cu(e) && (v = 1);
		else if (typeof e == "string") v = 5;
		else
			e: switch (e) {
				case G:
					return ur(o.children, f, p, n);
				case Z:
					(v = 8), (f |= 8);
					break;
				case Ce:
					return (
						(e = Lt(12, o, n, f | 2)), (e.elementType = Ce), (e.lanes = p), e
					);
				case fe:
					return (e = Lt(13, o, n, f)), (e.elementType = fe), (e.lanes = p), e;
				case B:
					return (e = Lt(19, o, n, f)), (e.elementType = B), (e.lanes = p), e;
				case te:
					return Ns(o, f, p, n);
				default:
					if (typeof e == "object" && e !== null)
						switch (e.$$typeof) {
							case Ae:
								v = 10;
								break e;
							case re:
								v = 9;
								break e;
							case ae:
								v = 11;
								break e;
							case be:
								v = 14;
								break e;
							case me:
								(v = 16), (a = null);
								break e;
						}
					throw Error(i(130, e == null ? e : typeof e, ""));
			}
		return (
			(n = Lt(v, o, n, f)), (n.elementType = e), (n.type = a), (n.lanes = p), n
		);
	}
	function ur(e, n, o, a) {
		return (e = Lt(7, e, a, n)), (e.lanes = o), e;
	}
	function Ns(e, n, o, a) {
		return (
			(e = Lt(22, e, a, n)),
			(e.elementType = te),
			(e.lanes = o),
			(e.stateNode = { isHidden: !1 }),
			e
		);
	}
	function Eu(e, n, o) {
		return (e = Lt(6, e, null, n)), (e.lanes = o), e;
	}
	function Pu(e, n, o) {
		return (
			(n = Lt(4, e.children !== null ? e.children : [], e.key, n)),
			(n.lanes = o),
			(n.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation,
			}),
			n
		);
	}
	function yw(e, n, o, a, f) {
		(this.tag = n),
			(this.containerInfo = e),
			(this.finishedWork =
				this.pingCache =
				this.current =
				this.pendingChildren =
					null),
			(this.timeoutHandle = -1),
			(this.callbackNode = this.pendingContext = this.context = null),
			(this.callbackPriority = 0),
			(this.eventTimes = Ja(0)),
			(this.expirationTimes = Ja(-1)),
			(this.entangledLanes =
				this.finishedLanes =
				this.mutableReadLanes =
				this.expiredLanes =
				this.pingedLanes =
				this.suspendedLanes =
				this.pendingLanes =
					0),
			(this.entanglements = Ja(0)),
			(this.identifierPrefix = a),
			(this.onRecoverableError = f),
			(this.mutableSourceEagerHydrationData = null);
	}
	function Au(e, n, o, a, f, p, v, x, T) {
		return (
			(e = new yw(e, n, o, x, T)),
			n === 1 ? ((n = 1), p === !0 && (n |= 8)) : (n = 0),
			(p = Lt(3, null, null, n)),
			(e.current = p),
			(p.stateNode = e),
			(p.memoizedState = {
				element: a,
				isDehydrated: o,
				cache: null,
				transitions: null,
				pendingSuspenseBoundaries: null,
			}),
			Fl(p),
			e
		);
	}
	function ww(e, n, o) {
		var a =
			3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: Y,
			key: a == null ? null : "" + a,
			children: e,
			containerInfo: n,
			implementation: o,
		};
	}
	function Rp(e) {
		if (!e) return Mn;
		e = e._reactInternals;
		e: {
			if (Xn(e) !== e || e.tag !== 1) throw Error(i(170));
			var n = e;
			do {
				switch (n.tag) {
					case 3:
						n = n.stateNode.context;
						break e;
					case 1:
						if (mt(n.type)) {
							n = n.stateNode.__reactInternalMemoizedMergedChildContext;
							break e;
						}
				}
				n = n.return;
			} while (n !== null);
			throw Error(i(171));
		}
		if (e.tag === 1) {
			var o = e.type;
			if (mt(o)) return rh(e, o, n);
		}
		return n;
	}
	function jp(e, n, o, a, f, p, v, x, T) {
		return (
			(e = Au(o, a, !0, e, f, p, v, x, T)),
			(e.context = Rp(null)),
			(o = e.current),
			(a = ft()),
			(f = Fn(o)),
			(p = mn(a, f)),
			(p.callback = n ?? null),
			In(o, p, f),
			(e.current.lanes = f),
			Ei(e, f, a),
			yt(e, a),
			e
		);
	}
	function Vs(e, n, o, a) {
		var f = n.current,
			p = ft(),
			v = Fn(f);
		return (
			(o = Rp(o)),
			n.context === null ? (n.context = o) : (n.pendingContext = o),
			(n = mn(p, v)),
			(n.payload = { element: e }),
			(a = a === void 0 ? null : a),
			a !== null && (n.callback = a),
			(e = In(f, n, v)),
			e !== null && (qt(e, f, v, p), ms(e, f, v)),
			v
		);
	}
	function zs(e) {
		return (
			(e = e.current), e.child ? (e.child.tag === 5, e.child.stateNode) : null
		);
	}
	function _p(e, n) {
		if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
			var o = e.retryLane;
			e.retryLane = o !== 0 && o < n ? o : n;
		}
	}
	function bu(e, n) {
		_p(e, n), (e = e.alternate) && _p(e, n);
	}
	function xw() {
		return null;
	}
	var Op =
		typeof reportError == "function"
			? reportError
			: function (e) {
					console.error(e);
				};
	function Ru(e) {
		this._internalRoot = e;
	}
	(Fs.prototype.render = Ru.prototype.render =
		function (e) {
			var n = this._internalRoot;
			if (n === null) throw Error(i(409));
			Vs(e, n, null, null);
		}),
		(Fs.prototype.unmount = Ru.prototype.unmount =
			function () {
				var e = this._internalRoot;
				if (e !== null) {
					this._internalRoot = null;
					var n = e.containerInfo;
					sr(function () {
						Vs(null, e, null, null);
					}),
						(n[cn] = null);
				}
			});
	function Fs(e) {
		this._internalRoot = e;
	}
	Fs.prototype.unstable_scheduleHydration = function (e) {
		if (e) {
			var n = md();
			e = { blockedOn: null, target: e, priority: n };
			for (var o = 0; o < bn.length && n !== 0 && n < bn[o].priority; o++);
			bn.splice(o, 0, e), o === 0 && yd(e);
		}
	};
	function ju(e) {
		return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
	}
	function $s(e) {
		return !(
			!e ||
			(e.nodeType !== 1 &&
				e.nodeType !== 9 &&
				e.nodeType !== 11 &&
				(e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
		);
	}
	function Mp() {}
	function Sw(e, n, o, a, f) {
		if (f) {
			if (typeof a == "function") {
				var p = a;
				a = function () {
					var O = zs(v);
					p.call(O);
				};
			}
			var v = jp(n, a, e, 0, null, !1, !1, "", Mp);
			return (
				(e._reactRootContainer = v),
				(e[cn] = v.current),
				zi(e.nodeType === 8 ? e.parentNode : e),
				sr(),
				v
			);
		}
		for (; (f = e.lastChild); ) e.removeChild(f);
		if (typeof a == "function") {
			var x = a;
			a = function () {
				var O = zs(T);
				x.call(O);
			};
		}
		var T = Au(e, 0, !1, null, null, !1, !1, "", Mp);
		return (
			(e._reactRootContainer = T),
			(e[cn] = T.current),
			zi(e.nodeType === 8 ? e.parentNode : e),
			sr(function () {
				Vs(n, T, o, a);
			}),
			T
		);
	}
	function Bs(e, n, o, a, f) {
		var p = o._reactRootContainer;
		if (p) {
			var v = p;
			if (typeof f == "function") {
				var x = f;
				f = function () {
					var T = zs(v);
					x.call(T);
				};
			}
			Vs(n, v, e, f);
		} else v = Sw(o, n, e, f, a);
		return zs(v);
	}
	(hd = function (e) {
		switch (e.tag) {
			case 3:
				var n = e.stateNode;
				if (n.current.memoizedState.isDehydrated) {
					var o = Ci(n.pendingLanes);
					o !== 0 &&
						(el(n, o | 1),
						yt(n, $e()),
						(xe & 6) === 0 && ((Ur = $e() + 500), Dn()));
				}
				break;
			case 13:
				sr(function () {
					var a = pn(e, 1);
					if (a !== null) {
						var f = ft();
						qt(a, e, 1, f);
					}
				}),
					bu(e, 1);
		}
	}),
		(tl = function (e) {
			if (e.tag === 13) {
				var n = pn(e, 134217728);
				if (n !== null) {
					var o = ft();
					qt(n, e, 134217728, o);
				}
				bu(e, 134217728);
			}
		}),
		(pd = function (e) {
			if (e.tag === 13) {
				var n = Fn(e),
					o = pn(e, n);
				if (o !== null) {
					var a = ft();
					qt(o, e, n, a);
				}
				bu(e, n);
			}
		}),
		(md = function () {
			return Pe;
		}),
		(gd = function (e, n) {
			var o = Pe;
			try {
				return (Pe = e), n();
			} finally {
				Pe = o;
			}
		}),
		(qa = function (e, n, o) {
			switch (n) {
				case "input":
					if ((za(e, o), (n = o.name), o.type === "radio" && n != null)) {
						for (o = e; o.parentNode; ) o = o.parentNode;
						for (
							o = o.querySelectorAll(
								"input[name=" + JSON.stringify("" + n) + '][type="radio"]',
							),
								n = 0;
							n < o.length;
							n++
						) {
							var a = o[n];
							if (a !== e && a.form === e.form) {
								var f = os(a);
								if (!f) throw Error(i(90));
								Ft(a), za(a, f);
							}
						}
					}
					break;
				case "textarea":
					Wf(e, o);
					break;
				case "select":
					(n = o.value), n != null && xr(e, !!o.multiple, n, !1);
			}
		}),
		(ed = Su),
		(td = sr);
	var Tw = { usingClientEntryPoint: !1, Events: [Bi, jr, os, Zf, Jf, Su] },
		no = {
			findFiberByHostInstance: Zn,
			bundleType: 0,
			version: "18.3.1",
			rendererPackageName: "react-dom",
		},
		kw = {
			bundleType: no.bundleType,
			version: no.version,
			rendererPackageName: no.rendererPackageName,
			rendererConfig: no.rendererConfig,
			overrideHookState: null,
			overrideHookStateDeletePath: null,
			overrideHookStateRenamePath: null,
			overrideProps: null,
			overridePropsDeletePath: null,
			overridePropsRenamePath: null,
			setErrorHandler: null,
			setSuspenseHandler: null,
			scheduleUpdate: null,
			currentDispatcherRef: H.ReactCurrentDispatcher,
			findHostInstanceByFiber: function (e) {
				return (e = od(e)), e === null ? null : e.stateNode;
			},
			findFiberByHostInstance: no.findFiberByHostInstance || xw,
			findHostInstancesForRefresh: null,
			scheduleRefresh: null,
			scheduleRoot: null,
			setRefreshHandler: null,
			getCurrentFiber: null,
			reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
		};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Us = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Us.isDisabled && Us.supportsFiber)
			try {
				(Fo = Us.inject(kw)), (Jt = Us);
			} catch {}
	}
	return (
		(wt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Tw),
		(wt.createPortal = function (e, n) {
			var o =
				2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
			if (!ju(n)) throw Error(i(200));
			return ww(e, n, null, o);
		}),
		(wt.createRoot = function (e, n) {
			if (!ju(e)) throw Error(i(299));
			var o = !1,
				a = "",
				f = Op;
			return (
				n != null &&
					(n.unstable_strictMode === !0 && (o = !0),
					n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
					n.onRecoverableError !== void 0 && (f = n.onRecoverableError)),
				(n = Au(e, 1, !1, null, null, o, !1, a, f)),
				(e[cn] = n.current),
				zi(e.nodeType === 8 ? e.parentNode : e),
				new Ru(n)
			);
		}),
		(wt.findDOMNode = function (e) {
			if (e == null) return null;
			if (e.nodeType === 1) return e;
			var n = e._reactInternals;
			if (n === void 0)
				throw typeof e.render == "function"
					? Error(i(188))
					: ((e = Object.keys(e).join(",")), Error(i(268, e)));
			return (e = od(n)), (e = e === null ? null : e.stateNode), e;
		}),
		(wt.flushSync = function (e) {
			return sr(e);
		}),
		(wt.hydrate = function (e, n, o) {
			if (!$s(n)) throw Error(i(200));
			return Bs(null, e, n, !0, o);
		}),
		(wt.hydrateRoot = function (e, n, o) {
			if (!ju(e)) throw Error(i(405));
			var a = (o != null && o.hydratedSources) || null,
				f = !1,
				p = "",
				v = Op;
			if (
				(o != null &&
					(o.unstable_strictMode === !0 && (f = !0),
					o.identifierPrefix !== void 0 && (p = o.identifierPrefix),
					o.onRecoverableError !== void 0 && (v = o.onRecoverableError)),
				(n = jp(n, null, e, 1, o ?? null, f, !1, p, v)),
				(e[cn] = n.current),
				zi(e),
				a)
			)
				for (e = 0; e < a.length; e++)
					(o = a[e]),
						(f = o._getVersion),
						(f = f(o._source)),
						n.mutableSourceEagerHydrationData == null
							? (n.mutableSourceEagerHydrationData = [o, f])
							: n.mutableSourceEagerHydrationData.push(o, f);
			return new Fs(n);
		}),
		(wt.render = function (e, n, o) {
			if (!$s(n)) throw Error(i(200));
			return Bs(null, e, n, !1, o);
		}),
		(wt.unmountComponentAtNode = function (e) {
			if (!$s(e)) throw Error(i(40));
			return e._reactRootContainer
				? (sr(function () {
						Bs(null, null, e, !1, function () {
							(e._reactRootContainer = null), (e[cn] = null);
						});
					}),
					!0)
				: !1;
		}),
		(wt.unstable_batchedUpdates = Su),
		(wt.unstable_renderSubtreeIntoContainer = function (e, n, o, a) {
			if (!$s(o)) throw Error(i(200));
			if (e == null || e._reactInternals === void 0) throw Error(i(38));
			return Bs(e, n, o, !1, a);
		}),
		(wt.version = "18.3.1-next-f1338f8080-20240426"),
		wt
	);
}
var $p;
function Hc() {
	if ($p) return Mu.exports;
	$p = 1;
	function t() {
		if (
			!(
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
			)
		)
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
			} catch (r) {
				console.error(r);
			}
	}
	return t(), (Mu.exports = Ow()), Mu.exports;
}
var Bp;
function Mw() {
	if (Bp) return Hs;
	Bp = 1;
	var t = Hc();
	return (Hs.createRoot = t.createRoot), (Hs.hydrateRoot = t.hydrateRoot), Hs;
}
var Dw = Mw();
const Lw = kn(Dw);
Hc();
function aa() {
	return (
		(aa = Object.assign
			? Object.assign.bind()
			: function (t) {
					for (var r = 1; r < arguments.length; r++) {
						var i = arguments[r];
						for (var s in i)
							Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s]);
					}
					return t;
				}),
		aa.apply(this, arguments)
	);
}
var Kn;
(function (t) {
	(t.Pop = "POP"), (t.Push = "PUSH"), (t.Replace = "REPLACE");
})(Kn || (Kn = {}));
const Up = "popstate";
function Iw(t) {
	t === void 0 && (t = {});
	function r(s, l) {
		let { pathname: u, search: c, hash: d } = s.location;
		return fc(
			"",
			{ pathname: u, search: c, hash: d },
			(l.state && l.state.usr) || null,
			(l.state && l.state.key) || "default",
		);
	}
	function i(s, l) {
		return typeof l == "string" ? l : qg(l);
	}
	return Vw(r, i, null, t);
}
function Tt(t, r) {
	if (t === !1 || t === null || typeof t > "u") throw new Error(r);
}
function Kg(t, r) {
	if (!t) {
		typeof console < "u" && console.warn(r);
		try {
			throw new Error(r);
		} catch {}
	}
}
function Nw() {
	return Math.random().toString(36).substr(2, 8);
}
function Hp(t, r) {
	return { usr: t.state, key: t.key, idx: r };
}
function fc(t, r, i, s) {
	return (
		i === void 0 && (i = null),
		aa(
			{ pathname: typeof t == "string" ? t : t.pathname, search: "", hash: "" },
			typeof r == "string" ? ka(r) : r,
			{ state: i, key: (r && r.key) || s || Nw() },
		)
	);
}
function qg(t) {
	let { pathname: r = "/", search: i = "", hash: s = "" } = t;
	return (
		i && i !== "?" && (r += i.charAt(0) === "?" ? i : "?" + i),
		s && s !== "#" && (r += s.charAt(0) === "#" ? s : "#" + s),
		r
	);
}
function ka(t) {
	let r = {};
	if (t) {
		let i = t.indexOf("#");
		i >= 0 && ((r.hash = t.substr(i)), (t = t.substr(0, i)));
		let s = t.indexOf("?");
		s >= 0 && ((r.search = t.substr(s)), (t = t.substr(0, s))),
			t && (r.pathname = t);
	}
	return r;
}
function Vw(t, r, i, s) {
	s === void 0 && (s = {});
	let { window: l = document.defaultView, v5Compat: u = !1 } = s,
		c = l.history,
		d = Kn.Pop,
		h = null,
		m = g();
	m == null && ((m = 0), c.replaceState(aa({}, c.state, { idx: m }), ""));
	function g() {
		return (c.state || { idx: null }).idx;
	}
	function y() {
		d = Kn.Pop;
		let P = g(),
			_ = P == null ? null : P - m;
		(m = P), h && h({ action: d, location: A.location, delta: _ });
	}
	function w(P, _) {
		d = Kn.Push;
		let M = fc(A.location, P, _);
		m = g() + 1;
		let I = Hp(M, m),
			H = A.createHref(M);
		try {
			c.pushState(I, "", H);
		} catch ($) {
			if ($ instanceof DOMException && $.name === "DataCloneError") throw $;
			l.location.assign(H);
		}
		u && h && h({ action: d, location: A.location, delta: 1 });
	}
	function S(P, _) {
		d = Kn.Replace;
		let M = fc(A.location, P, _);
		m = g();
		let I = Hp(M, m),
			H = A.createHref(M);
		c.replaceState(I, "", H),
			u && h && h({ action: d, location: A.location, delta: 0 });
	}
	function b(P) {
		let _ = l.location.origin !== "null" ? l.location.origin : l.location.href,
			M = typeof P == "string" ? P : qg(P);
		return (
			(M = M.replace(/ $/, "%20")),
			Tt(
				_,
				"No window.location.(origin|href) available to create URL for href: " +
					M,
			),
			new URL(M, _)
		);
	}
	let A = {
		get action() {
			return d;
		},
		get location() {
			return t(l, c);
		},
		listen(P) {
			if (h) throw new Error("A history only accepts one active listener");
			return (
				l.addEventListener(Up, y),
				(h = P),
				() => {
					l.removeEventListener(Up, y), (h = null);
				}
			);
		},
		createHref(P) {
			return r(l, P);
		},
		createURL: b,
		encodeLocation(P) {
			let _ = b(P);
			return { pathname: _.pathname, search: _.search, hash: _.hash };
		},
		push: w,
		replace: S,
		go(P) {
			return c.go(P);
		},
	};
	return A;
}
var Wp;
(function (t) {
	(t.data = "data"),
		(t.deferred = "deferred"),
		(t.redirect = "redirect"),
		(t.error = "error");
})(Wp || (Wp = {}));
function zw(t, r, i) {
	return i === void 0 && (i = "/"), Fw(t, r, i);
}
function Fw(t, r, i, s) {
	let l = typeof r == "string" ? ka(r) : r,
		u = Qg(l.pathname || "/", i);
	if (u == null) return null;
	let c = Gg(t);
	$w(c);
	let d = null;
	for (let h = 0; d == null && h < c.length; ++h) {
		let m = Jw(u);
		d = Qw(c[h], m);
	}
	return d;
}
function Gg(t, r, i, s) {
	r === void 0 && (r = []), i === void 0 && (i = []), s === void 0 && (s = "");
	let l = (u, c, d) => {
		let h = {
			relativePath: d === void 0 ? u.path || "" : d,
			caseSensitive: u.caseSensitive === !0,
			childrenIndex: c,
			route: u,
		};
		h.relativePath.startsWith("/") &&
			(Tt(
				h.relativePath.startsWith(s),
				'Absolute route path "' +
					h.relativePath +
					'" nested under path ' +
					('"' + s + '" is not valid. An absolute child route path ') +
					"must start with the combined path of all its parent routes.",
			),
			(h.relativePath = h.relativePath.slice(s.length)));
		let m = ei([s, h.relativePath]),
			g = i.concat(h);
		u.children &&
			u.children.length > 0 &&
			(Tt(
				u.index !== !0,
				"Index routes must not have child routes. Please remove " +
					('all child routes from route path "' + m + '".'),
			),
			Gg(u.children, r, g, m)),
			!(u.path == null && !u.index) &&
				r.push({ path: m, score: Gw(m, u.index), routesMeta: g });
	};
	return (
		t.forEach((u, c) => {
			var d;
			if (u.path === "" || !((d = u.path) != null && d.includes("?"))) l(u, c);
			else for (let h of Yg(u.path)) l(u, c, h);
		}),
		r
	);
}
function Yg(t) {
	let r = t.split("/");
	if (r.length === 0) return [];
	let [i, ...s] = r,
		l = i.endsWith("?"),
		u = i.replace(/\?$/, "");
	if (s.length === 0) return l ? [u, ""] : [u];
	let c = Yg(s.join("/")),
		d = [];
	return (
		d.push(...c.map((h) => (h === "" ? u : [u, h].join("/")))),
		l && d.push(...c),
		d.map((h) => (t.startsWith("/") && h === "" ? "/" : h))
	);
}
function $w(t) {
	t.sort((r, i) =>
		r.score !== i.score
			? i.score - r.score
			: Yw(
					r.routesMeta.map((s) => s.childrenIndex),
					i.routesMeta.map((s) => s.childrenIndex),
				),
	);
}
const Bw = /^:[\w-]+$/,
	Uw = 3,
	Hw = 2,
	Ww = 1,
	Kw = 10,
	qw = -2,
	Kp = (t) => t === "*";
function Gw(t, r) {
	let i = t.split("/"),
		s = i.length;
	return (
		i.some(Kp) && (s += qw),
		r && (s += Hw),
		i
			.filter((l) => !Kp(l))
			.reduce((l, u) => l + (Bw.test(u) ? Uw : u === "" ? Ww : Kw), s)
	);
}
function Yw(t, r) {
	return t.length === r.length && t.slice(0, -1).every((s, l) => s === r[l])
		? t[t.length - 1] - r[r.length - 1]
		: 0;
}
function Qw(t, r, i) {
	let { routesMeta: s } = t,
		l = {},
		u = "/",
		c = [];
	for (let d = 0; d < s.length; ++d) {
		let h = s[d],
			m = d === s.length - 1,
			g = u === "/" ? r : r.slice(u.length) || "/",
			y = Xw(
				{ path: h.relativePath, caseSensitive: h.caseSensitive, end: m },
				g,
			),
			w = h.route;
		if (!y) return null;
		Object.assign(l, y.params),
			c.push({
				params: l,
				pathname: ei([u, y.pathname]),
				pathnameBase: ex(ei([u, y.pathnameBase])),
				route: w,
			}),
			y.pathnameBase !== "/" && (u = ei([u, y.pathnameBase]));
	}
	return c;
}
function Xw(t, r) {
	typeof t == "string" && (t = { path: t, caseSensitive: !1, end: !0 });
	let [i, s] = Zw(t.path, t.caseSensitive, t.end),
		l = r.match(i);
	if (!l) return null;
	let u = l[0],
		c = u.replace(/(.)\/+$/, "$1"),
		d = l.slice(1);
	return {
		params: s.reduce((m, g, y) => {
			let { paramName: w, isOptional: S } = g;
			if (w === "*") {
				let A = d[y] || "";
				c = u.slice(0, u.length - A.length).replace(/(.)\/+$/, "$1");
			}
			const b = d[y];
			return (
				S && !b ? (m[w] = void 0) : (m[w] = (b || "").replace(/%2F/g, "/")), m
			);
		}, {}),
		pathname: u,
		pathnameBase: c,
		pattern: t,
	};
}
function Zw(t, r, i) {
	r === void 0 && (r = !1),
		i === void 0 && (i = !0),
		Kg(
			t === "*" || !t.endsWith("*") || t.endsWith("/*"),
			'Route path "' +
				t +
				'" will be treated as if it were ' +
				('"' + t.replace(/\*$/, "/*") + '" because the `*` character must ') +
				"always follow a `/` in the pattern. To get rid of this warning, " +
				('please change the route path to "' + t.replace(/\*$/, "/*") + '".'),
		);
	let s = [],
		l =
			"^" +
			t
				.replace(/\/*\*?$/, "")
				.replace(/^\/*/, "/")
				.replace(/[\\.*+^${}|()[\]]/g, "\\$&")
				.replace(
					/\/:([\w-]+)(\?)?/g,
					(c, d, h) => (
						s.push({ paramName: d, isOptional: h != null }),
						h ? "/?([^\\/]+)?" : "/([^\\/]+)"
					),
				);
	return (
		t.endsWith("*")
			? (s.push({ paramName: "*" }),
				(l += t === "*" || t === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
			: i
				? (l += "\\/*$")
				: t !== "" && t !== "/" && (l += "(?:(?=\\/|$))"),
		[new RegExp(l, r ? void 0 : "i"), s]
	);
}
function Jw(t) {
	try {
		return t
			.split("/")
			.map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
			.join("/");
	} catch (r) {
		return (
			Kg(
				!1,
				'The URL path "' +
					t +
					'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
					("encoding (" + r + ")."),
			),
			t
		);
	}
}
function Qg(t, r) {
	if (r === "/") return t;
	if (!t.toLowerCase().startsWith(r.toLowerCase())) return null;
	let i = r.endsWith("/") ? r.length - 1 : r.length,
		s = t.charAt(i);
	return s && s !== "/" ? null : t.slice(i) || "/";
}
const ei = (t) => t.join("/").replace(/\/\/+/g, "/"),
	ex = (t) => t.replace(/\/+$/, "").replace(/^\/*/, "/");
function tx(t) {
	return (
		t != null &&
		typeof t.status == "number" &&
		typeof t.statusText == "string" &&
		typeof t.internal == "boolean" &&
		"data" in t
	);
}
const Xg = ["post", "put", "patch", "delete"];
new Set(Xg);
const nx = ["get", ...Xg];
new Set(nx);
function la() {
	return (
		(la = Object.assign
			? Object.assign.bind()
			: function (t) {
					for (var r = 1; r < arguments.length; r++) {
						var i = arguments[r];
						for (var s in i)
							Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s]);
					}
					return t;
				}),
		la.apply(this, arguments)
	);
}
const rx = D.createContext(null),
	ix = D.createContext(null),
	Zg = D.createContext(null),
	Ca = D.createContext(null),
	Ea = D.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
	Jg = D.createContext(null);
function Wc() {
	return D.useContext(Ca) != null;
}
function ox() {
	return Wc() || Tt(!1), D.useContext(Ca).location;
}
function sx(t, r) {
	return ax(t, r);
}
function ax(t, r, i, s) {
	Wc() || Tt(!1);
	let { navigator: l } = D.useContext(Zg),
		{ matches: u } = D.useContext(Ea),
		c = u[u.length - 1],
		d = c ? c.params : {};
	c && c.pathname;
	let h = c ? c.pathnameBase : "/";
	c && c.route;
	let m = ox(),
		g;
	if (r) {
		var y;
		let P = typeof r == "string" ? ka(r) : r;
		h === "/" || ((y = P.pathname) != null && y.startsWith(h)) || Tt(!1),
			(g = P);
	} else g = m;
	let w = g.pathname || "/",
		S = w;
	if (h !== "/") {
		let P = h.replace(/^\//, "").split("/");
		S = "/" + w.replace(/^\//, "").split("/").slice(P.length).join("/");
	}
	let b = zw(t, { pathname: S }),
		A = dx(
			b &&
				b.map((P) =>
					Object.assign({}, P, {
						params: Object.assign({}, d, P.params),
						pathname: ei([
							h,
							l.encodeLocation
								? l.encodeLocation(P.pathname).pathname
								: P.pathname,
						]),
						pathnameBase:
							P.pathnameBase === "/"
								? h
								: ei([
										h,
										l.encodeLocation
											? l.encodeLocation(P.pathnameBase).pathname
											: P.pathnameBase,
									]),
					}),
				),
			u,
			i,
			s,
		);
	return r && A
		? D.createElement(
				Ca.Provider,
				{
					value: {
						location: la(
							{
								pathname: "/",
								search: "",
								hash: "",
								state: null,
								key: "default",
							},
							g,
						),
						navigationType: Kn.Pop,
					},
				},
				A,
			)
		: A;
}
function lx() {
	let t = gx(),
		r = tx(t)
			? t.status + " " + t.statusText
			: t instanceof Error
				? t.message
				: JSON.stringify(t),
		i = t instanceof Error ? t.stack : null,
		l = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
	return D.createElement(
		D.Fragment,
		null,
		D.createElement("h2", null, "Unexpected Application Error!"),
		D.createElement("h3", { style: { fontStyle: "italic" } }, r),
		i ? D.createElement("pre", { style: l }, i) : null,
		null,
	);
}
const ux = D.createElement(lx, null);
class cx extends D.Component {
	constructor(r) {
		super(r),
			(this.state = {
				location: r.location,
				revalidation: r.revalidation,
				error: r.error,
			});
	}
	static getDerivedStateFromError(r) {
		return { error: r };
	}
	static getDerivedStateFromProps(r, i) {
		return i.location !== r.location ||
			(i.revalidation !== "idle" && r.revalidation === "idle")
			? { error: r.error, location: r.location, revalidation: r.revalidation }
			: {
					error: r.error !== void 0 ? r.error : i.error,
					location: i.location,
					revalidation: r.revalidation || i.revalidation,
				};
	}
	componentDidCatch(r, i) {
		console.error(
			"React Router caught the following error during render",
			r,
			i,
		);
	}
	render() {
		return this.state.error !== void 0
			? D.createElement(
					Ea.Provider,
					{ value: this.props.routeContext },
					D.createElement(Jg.Provider, {
						value: this.state.error,
						children: this.props.component,
					}),
				)
			: this.props.children;
	}
}
function fx(t) {
	let { routeContext: r, match: i, children: s } = t,
		l = D.useContext(rx);
	return (
		l &&
			l.static &&
			l.staticContext &&
			(i.route.errorElement || i.route.ErrorBoundary) &&
			(l.staticContext._deepestRenderedBoundaryId = i.route.id),
		D.createElement(Ea.Provider, { value: r }, s)
	);
}
function dx(t, r, i, s) {
	var l;
	if (
		(r === void 0 && (r = []),
		i === void 0 && (i = null),
		s === void 0 && (s = null),
		t == null)
	) {
		var u;
		if (!i) return null;
		if (i.errors) t = i.matches;
		else if (
			(u = s) != null &&
			u.v7_partialHydration &&
			r.length === 0 &&
			!i.initialized &&
			i.matches.length > 0
		)
			t = i.matches;
		else return null;
	}
	let c = t,
		d = (l = i) == null ? void 0 : l.errors;
	if (d != null) {
		let g = c.findIndex((y) => y.route.id && d?.[y.route.id] !== void 0);
		g >= 0 || Tt(!1), (c = c.slice(0, Math.min(c.length, g + 1)));
	}
	let h = !1,
		m = -1;
	if (i && s && s.v7_partialHydration)
		for (let g = 0; g < c.length; g++) {
			let y = c[g];
			if (
				((y.route.HydrateFallback || y.route.hydrateFallbackElement) && (m = g),
				y.route.id)
			) {
				let { loaderData: w, errors: S } = i,
					b =
						y.route.loader &&
						w[y.route.id] === void 0 &&
						(!S || S[y.route.id] === void 0);
				if (y.route.lazy || b) {
					(h = !0), m >= 0 ? (c = c.slice(0, m + 1)) : (c = [c[0]]);
					break;
				}
			}
		}
	return c.reduceRight((g, y, w) => {
		let S,
			b = !1,
			A = null,
			P = null;
		i &&
			((S = d && y.route.id ? d[y.route.id] : void 0),
			(A = y.route.errorElement || ux),
			h &&
				(m < 0 && w === 0
					? (vx("route-fallback"), (b = !0), (P = null))
					: m === w &&
						((b = !0), (P = y.route.hydrateFallbackElement || null))));
		let _ = r.concat(c.slice(0, w + 1)),
			M = () => {
				let I;
				return (
					S
						? (I = A)
						: b
							? (I = P)
							: y.route.Component
								? (I = D.createElement(y.route.Component, null))
								: y.route.element
									? (I = y.route.element)
									: (I = g),
					D.createElement(fx, {
						match: y,
						routeContext: { outlet: g, matches: _, isDataRoute: i != null },
						children: I,
					})
				);
			};
		return i && (y.route.ErrorBoundary || y.route.errorElement || w === 0)
			? D.createElement(cx, {
					location: i.location,
					revalidation: i.revalidation,
					component: A,
					error: S,
					children: M(),
					routeContext: { outlet: null, matches: _, isDataRoute: !0 },
				})
			: M();
	}, null);
}
var ev = (function (t) {
	return (
		(t.UseBlocker = "useBlocker"),
		(t.UseLoaderData = "useLoaderData"),
		(t.UseActionData = "useActionData"),
		(t.UseRouteError = "useRouteError"),
		(t.UseNavigation = "useNavigation"),
		(t.UseRouteLoaderData = "useRouteLoaderData"),
		(t.UseMatches = "useMatches"),
		(t.UseRevalidator = "useRevalidator"),
		(t.UseNavigateStable = "useNavigate"),
		(t.UseRouteId = "useRouteId"),
		t
	);
})(ev || {});
function hx(t) {
	let r = D.useContext(ix);
	return r || Tt(!1), r;
}
function px(t) {
	let r = D.useContext(Ea);
	return r || Tt(!1), r;
}
function mx(t) {
	let r = px(),
		i = r.matches[r.matches.length - 1];
	return i.route.id || Tt(!1), i.route.id;
}
function gx() {
	var t;
	let r = D.useContext(Jg),
		i = hx(ev.UseRouteError),
		s = mx();
	return r !== void 0 ? r : (t = i.errors) == null ? void 0 : t[s];
}
const qp = {};
function vx(t, r, i) {
	qp[t] || (qp[t] = !0);
}
function yx(t, r) {
	t?.v7_startTransition, t?.v7_relativeSplatPath;
}
function uo(t) {
	Tt(!1);
}
function wx(t) {
	let {
		basename: r = "/",
		children: i = null,
		location: s,
		navigationType: l = Kn.Pop,
		navigator: u,
		static: c = !1,
		future: d,
	} = t;
	Wc() && Tt(!1);
	let h = r.replace(/^\/*/, "/"),
		m = D.useMemo(
			() => ({
				basename: h,
				navigator: u,
				static: c,
				future: la({ v7_relativeSplatPath: !1 }, d),
			}),
			[h, d, u, c],
		);
	typeof s == "string" && (s = ka(s));
	let {
			pathname: g = "/",
			search: y = "",
			hash: w = "",
			state: S = null,
			key: b = "default",
		} = s,
		A = D.useMemo(() => {
			let P = Qg(g, h);
			return P == null
				? null
				: {
						location: { pathname: P, search: y, hash: w, state: S, key: b },
						navigationType: l,
					};
		}, [h, g, y, w, S, b, l]);
	return A == null
		? null
		: D.createElement(
				Zg.Provider,
				{ value: m },
				D.createElement(Ca.Provider, { children: i, value: A }),
			);
}
function xx(t) {
	let { children: r, location: i } = t;
	return sx(dc(r), i);
}
new Promise(() => {});
function dc(t, r) {
	r === void 0 && (r = []);
	let i = [];
	return (
		D.Children.forEach(t, (s, l) => {
			if (!D.isValidElement(s)) return;
			let u = [...r, l];
			if (s.type === D.Fragment) {
				i.push.apply(i, dc(s.props.children, u));
				return;
			}
			s.type !== uo && Tt(!1), !s.props.index || !s.props.children || Tt(!1);
			let c = {
				id: s.props.id || u.join("-"),
				caseSensitive: s.props.caseSensitive,
				element: s.props.element,
				Component: s.props.Component,
				index: s.props.index,
				path: s.props.path,
				loader: s.props.loader,
				action: s.props.action,
				errorElement: s.props.errorElement,
				ErrorBoundary: s.props.ErrorBoundary,
				hasErrorBoundary:
					s.props.ErrorBoundary != null || s.props.errorElement != null,
				shouldRevalidate: s.props.shouldRevalidate,
				handle: s.props.handle,
				lazy: s.props.lazy,
			};
			s.props.children && (c.children = dc(s.props.children, u)), i.push(c);
		}),
		i
	);
}
const Sx = "6";
try {
	window.__reactRouterVersion = Sx;
} catch {}
const Tx = "startTransition",
	Gp = Rw[Tx];
function kx(t) {
	let { basename: r, children: i, future: s, window: l } = t,
		u = D.useRef();
	u.current == null && (u.current = Iw({ window: l, v5Compat: !0 }));
	let c = u.current,
		[d, h] = D.useState({ action: c.action, location: c.location }),
		{ v7_startTransition: m } = s || {},
		g = D.useCallback(
			(y) => {
				m && Gp ? Gp(() => h(y)) : h(y);
			},
			[h, m],
		);
	return (
		D.useLayoutEffect(() => c.listen(g), [c, g]),
		D.useEffect(() => yx(s), [s]),
		D.createElement(wx, {
			basename: r,
			children: i,
			location: d.location,
			navigationType: d.action,
			navigator: c,
			future: s,
		})
	);
}
var Yp;
(function (t) {
	(t.UseScrollRestoration = "useScrollRestoration"),
		(t.UseSubmit = "useSubmit"),
		(t.UseSubmitFetcher = "useSubmitFetcher"),
		(t.UseFetcher = "useFetcher"),
		(t.useViewTransitionState = "useViewTransitionState");
})(Yp || (Yp = {}));
var Qp;
(function (t) {
	(t.UseFetcher = "useFetcher"),
		(t.UseFetchers = "useFetchers"),
		(t.UseScrollRestoration = "useScrollRestoration");
})(Qp || (Qp = {}));
var Iu, Xp;
function Cx() {
	if (Xp) return Iu;
	Xp = 1;
	var t = typeof Element < "u",
		r = typeof Map == "function",
		i = typeof Set == "function",
		s = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
	function l(u, c) {
		if (u === c) return !0;
		if (u && c && typeof u == "object" && typeof c == "object") {
			if (u.constructor !== c.constructor) return !1;
			var d, h, m;
			if (Array.isArray(u)) {
				if (((d = u.length), d != c.length)) return !1;
				for (h = d; h-- !== 0; ) if (!l(u[h], c[h])) return !1;
				return !0;
			}
			var g;
			if (r && u instanceof Map && c instanceof Map) {
				if (u.size !== c.size) return !1;
				for (g = u.entries(); !(h = g.next()).done; )
					if (!c.has(h.value[0])) return !1;
				for (g = u.entries(); !(h = g.next()).done; )
					if (!l(h.value[1], c.get(h.value[0]))) return !1;
				return !0;
			}
			if (i && u instanceof Set && c instanceof Set) {
				if (u.size !== c.size) return !1;
				for (g = u.entries(); !(h = g.next()).done; )
					if (!c.has(h.value[0])) return !1;
				return !0;
			}
			if (s && ArrayBuffer.isView(u) && ArrayBuffer.isView(c)) {
				if (((d = u.length), d != c.length)) return !1;
				for (h = d; h-- !== 0; ) if (u[h] !== c[h]) return !1;
				return !0;
			}
			if (u.constructor === RegExp)
				return u.source === c.source && u.flags === c.flags;
			if (
				u.valueOf !== Object.prototype.valueOf &&
				typeof u.valueOf == "function" &&
				typeof c.valueOf == "function"
			)
				return u.valueOf() === c.valueOf();
			if (
				u.toString !== Object.prototype.toString &&
				typeof u.toString == "function" &&
				typeof c.toString == "function"
			)
				return u.toString() === c.toString();
			if (((m = Object.keys(u)), (d = m.length), d !== Object.keys(c).length))
				return !1;
			for (h = d; h-- !== 0; )
				if (!Object.prototype.hasOwnProperty.call(c, m[h])) return !1;
			if (t && u instanceof Element) return !1;
			for (h = d; h-- !== 0; )
				if (
					!(
						(m[h] === "_owner" || m[h] === "__v" || m[h] === "__o") &&
						u.$$typeof
					) &&
					!l(u[m[h]], c[m[h]])
				)
					return !1;
			return !0;
		}
		return u !== u && c !== c;
	}
	return (
		(Iu = function (c, d) {
			try {
				return l(c, d);
			} catch (h) {
				if ((h.message || "").match(/stack|recursion/i))
					return (
						console.warn("react-fast-compare cannot handle circular refs"), !1
					);
				throw h;
			}
		}),
		Iu
	);
}
var Ex = Cx();
const tv = kn(Ex);
var Nu, Zp;
function Px() {
	if (Zp) return Nu;
	Zp = 1;
	var t = function (r, i, s, l, u, c, d, h) {
		if (!r) {
			var m;
			if (i === void 0)
				m = new Error(
					"Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.",
				);
			else {
				var g = [s, l, u, c, d, h],
					y = 0;
				(m = new Error(
					i.replace(/%s/g, function () {
						return g[y++];
					}),
				)),
					(m.name = "Invariant Violation");
			}
			throw ((m.framesToPop = 1), m);
		}
	};
	return (Nu = t), Nu;
}
var Ax = Px();
const Jp = kn(Ax);
var Vu, em;
function bx() {
	return (
		em ||
			((em = 1),
			(Vu = function (r, i, s, l) {
				var u = s ? s.call(l, r, i) : void 0;
				if (u !== void 0) return !!u;
				if (r === i) return !0;
				if (typeof r != "object" || !r || typeof i != "object" || !i) return !1;
				var c = Object.keys(r),
					d = Object.keys(i);
				if (c.length !== d.length) return !1;
				for (
					var h = Object.prototype.hasOwnProperty.bind(i), m = 0;
					m < c.length;
					m++
				) {
					var g = c[m];
					if (!h(g)) return !1;
					var y = r[g],
						w = i[g];
					if (
						((u = s ? s.call(l, y, w, g) : void 0),
						u === !1 || (u === void 0 && y !== w))
					)
						return !1;
				}
				return !0;
			})),
		Vu
	);
}
var Rx = bx();
const jx = kn(Rx);
var nv = ((t) => (
		(t.BASE = "base"),
		(t.BODY = "body"),
		(t.HEAD = "head"),
		(t.HTML = "html"),
		(t.LINK = "link"),
		(t.META = "meta"),
		(t.NOSCRIPT = "noscript"),
		(t.SCRIPT = "script"),
		(t.STYLE = "style"),
		(t.TITLE = "title"),
		(t.FRAGMENT = "Symbol(react.fragment)"),
		t
	))(nv || {}),
	zu = {
		link: { rel: ["amphtml", "canonical", "alternate"] },
		script: { type: ["application/ld+json"] },
		meta: {
			charset: "",
			name: ["generator", "robots", "description"],
			property: [
				"og:type",
				"og:title",
				"og:url",
				"og:image",
				"og:image:alt",
				"og:description",
				"twitter:url",
				"twitter:title",
				"twitter:description",
				"twitter:image",
				"twitter:image:alt",
				"twitter:card",
				"twitter:site",
			],
		},
	},
	tm = Object.values(nv),
	Kc = {
		accesskey: "accessKey",
		charset: "charSet",
		class: "className",
		contenteditable: "contentEditable",
		contextmenu: "contextMenu",
		"http-equiv": "httpEquiv",
		itemprop: "itemProp",
		tabindex: "tabIndex",
	},
	_x = Object.entries(Kc).reduce((t, [r, i]) => ((t[i] = r), t), {}),
	Yt = "data-rh",
	ti = {
		DEFAULT_TITLE: "defaultTitle",
		DEFER: "defer",
		ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
		ON_CHANGE_CLIENT_STATE: "onChangeClientState",
		TITLE_TEMPLATE: "titleTemplate",
		PRIORITIZE_SEO_TAGS: "prioritizeSeoTags",
	},
	ni = (t, r) => {
		for (let i = t.length - 1; i >= 0; i -= 1) {
			const s = t[i];
			if (Object.prototype.hasOwnProperty.call(s, r)) return s[r];
		}
		return null;
	},
	Ox = (t) => {
		let r = ni(t, "title");
		const i = ni(t, ti.TITLE_TEMPLATE);
		if ((Array.isArray(r) && (r = r.join("")), i && r))
			return i.replace(/%s/g, () => r);
		const s = ni(t, ti.DEFAULT_TITLE);
		return r || s || void 0;
	},
	Mx = (t) => ni(t, ti.ON_CHANGE_CLIENT_STATE) || (() => {}),
	Fu = (t, r) =>
		r
			.filter((i) => typeof i[t] < "u")
			.map((i) => i[t])
			.reduce((i, s) => ({ ...i, ...s }), {}),
	Dx = (t, r) =>
		r
			.filter((i) => typeof i.base < "u")
			.map((i) => i.base)
			.reverse()
			.reduce((i, s) => {
				if (!i.length) {
					const l = Object.keys(s);
					for (let u = 0; u < l.length; u += 1) {
						const d = l[u].toLowerCase();
						if (t.indexOf(d) !== -1 && s[d]) return i.concat(s);
					}
				}
				return i;
			}, []),
	Lx = (t) => console && typeof console.warn == "function" && console.warn(t),
	io = (t, r, i) => {
		const s = {};
		return i
			.filter((l) =>
				Array.isArray(l[t])
					? !0
					: (typeof l[t] < "u" &&
							Lx(
								`Helmet: ${t} should be of type "Array". Instead found type "${typeof l[t]}"`,
							),
						!1),
			)
			.map((l) => l[t])
			.reverse()
			.reduce((l, u) => {
				const c = {};
				u.filter((h) => {
					let m;
					const g = Object.keys(h);
					for (let w = 0; w < g.length; w += 1) {
						const S = g[w],
							b = S.toLowerCase();
						r.indexOf(b) !== -1 &&
							!(m === "rel" && h[m].toLowerCase() === "canonical") &&
							!(b === "rel" && h[b].toLowerCase() === "stylesheet") &&
							(m = b),
							r.indexOf(S) !== -1 &&
								(S === "innerHTML" || S === "cssText" || S === "itemprop") &&
								(m = S);
					}
					if (!m || !h[m]) return !1;
					const y = h[m].toLowerCase();
					return (
						s[m] || (s[m] = {}),
						c[m] || (c[m] = {}),
						s[m][y] ? !1 : ((c[m][y] = !0), !0)
					);
				})
					.reverse()
					.forEach((h) => l.push(h));
				const d = Object.keys(c);
				for (let h = 0; h < d.length; h += 1) {
					const m = d[h],
						g = { ...s[m], ...c[m] };
					s[m] = g;
				}
				return l;
			}, [])
			.reverse();
	},
	Ix = (t, r) => {
		if (Array.isArray(t) && t.length) {
			for (let i = 0; i < t.length; i += 1) if (t[i][r]) return !0;
		}
		return !1;
	},
	Nx = (t) => ({
		baseTag: Dx(["href"], t),
		bodyAttributes: Fu("bodyAttributes", t),
		defer: ni(t, ti.DEFER),
		encode: ni(t, ti.ENCODE_SPECIAL_CHARACTERS),
		htmlAttributes: Fu("htmlAttributes", t),
		linkTags: io("link", ["rel", "href"], t),
		metaTags: io(
			"meta",
			["name", "charset", "http-equiv", "property", "itemprop"],
			t,
		),
		noscriptTags: io("noscript", ["innerHTML"], t),
		onChangeClientState: Mx(t),
		scriptTags: io("script", ["src", "innerHTML"], t),
		styleTags: io("style", ["cssText"], t),
		title: Ox(t),
		titleAttributes: Fu("titleAttributes", t),
		prioritizeSeoTags: Ix(t, ti.PRIORITIZE_SEO_TAGS),
	}),
	rv = (t) => (Array.isArray(t) ? t.join("") : t),
	Vx = (t, r) => {
		const i = Object.keys(t);
		for (let s = 0; s < i.length; s += 1)
			if (r[i[s]] && r[i[s]].includes(t[i[s]])) return !0;
		return !1;
	},
	$u = (t, r) =>
		Array.isArray(t)
			? t.reduce(
					(i, s) => (Vx(s, r) ? i.priority.push(s) : i.default.push(s), i),
					{ priority: [], default: [] },
				)
			: { default: t, priority: [] },
	nm = (t, r) => ({ ...t, [r]: void 0 }),
	zx = ["noscript", "script", "style"],
	hc = (t, r = !0) =>
		r === !1
			? String(t)
			: String(t)
					.replace(/&/g, "&amp;")
					.replace(/</g, "&lt;")
					.replace(/>/g, "&gt;")
					.replace(/"/g, "&quot;")
					.replace(/'/g, "&#x27;"),
	iv = (t) =>
		Object.keys(t).reduce((r, i) => {
			const s = typeof t[i] < "u" ? `${i}="${t[i]}"` : `${i}`;
			return r ? `${r} ${s}` : s;
		}, ""),
	Fx = (t, r, i, s) => {
		const l = iv(i),
			u = rv(r);
		return l
			? `<${t} ${Yt}="true" ${l}>${hc(u, s)}</${t}>`
			: `<${t} ${Yt}="true">${hc(u, s)}</${t}>`;
	},
	$x = (t, r, i = !0) =>
		r.reduce((s, l) => {
			const u = l,
				c = Object.keys(u)
					.filter((m) => !(m === "innerHTML" || m === "cssText"))
					.reduce((m, g) => {
						const y = typeof u[g] > "u" ? g : `${g}="${hc(u[g], i)}"`;
						return m ? `${m} ${y}` : y;
					}, ""),
				d = u.innerHTML || u.cssText || "",
				h = zx.indexOf(t) === -1;
			return `${s}<${t} ${Yt}="true" ${c}${h ? "/>" : `>${d}</${t}>`}`;
		}, ""),
	ov = (t, r = {}) =>
		Object.keys(t).reduce((i, s) => {
			const l = Kc[s];
			return (i[l || s] = t[s]), i;
		}, r),
	Bx = (t, r, i) => {
		const s = { key: r, [Yt]: !0 },
			l = ov(i, s);
		return [Ke.createElement("title", l, r)];
	},
	Xs = (t, r) =>
		r.map((i, s) => {
			const l = { key: s, [Yt]: !0 };
			return (
				Object.keys(i).forEach((u) => {
					const d = Kc[u] || u;
					if (d === "innerHTML" || d === "cssText") {
						const h = i.innerHTML || i.cssText;
						l.dangerouslySetInnerHTML = { __html: h };
					} else l[d] = i[u];
				}),
				Ke.createElement(t, l)
			);
		}),
	Vt = (t, r, i = !0) => {
		switch (t) {
			case "title":
				return {
					toComponent: () => Bx(t, r.title, r.titleAttributes),
					toString: () => Fx(t, r.title, r.titleAttributes, i),
				};
			case "bodyAttributes":
			case "htmlAttributes":
				return { toComponent: () => ov(r), toString: () => iv(r) };
			default:
				return { toComponent: () => Xs(t, r), toString: () => $x(t, r, i) };
		}
	},
	Ux = ({ metaTags: t, linkTags: r, scriptTags: i, encode: s }) => {
		const l = $u(t, zu.meta),
			u = $u(r, zu.link),
			c = $u(i, zu.script);
		return {
			priorityMethods: {
				toComponent: () => [
					...Xs("meta", l.priority),
					...Xs("link", u.priority),
					...Xs("script", c.priority),
				],
				toString: () =>
					`${Vt("meta", l.priority, s)} ${Vt("link", u.priority, s)} ${Vt("script", c.priority, s)}`,
			},
			metaTags: l.default,
			linkTags: u.default,
			scriptTags: c.default,
		};
	},
	Hx = (t) => {
		const {
			baseTag: r,
			bodyAttributes: i,
			encode: s = !0,
			htmlAttributes: l,
			noscriptTags: u,
			styleTags: c,
			title: d = "",
			titleAttributes: h,
			prioritizeSeoTags: m,
		} = t;
		let { linkTags: g, metaTags: y, scriptTags: w } = t,
			S = { toComponent: () => {}, toString: () => "" };
		return (
			m &&
				({
					priorityMethods: S,
					linkTags: g,
					metaTags: y,
					scriptTags: w,
				} = Ux(t)),
			{
				priority: S,
				base: Vt("base", r, s),
				bodyAttributes: Vt("bodyAttributes", i, s),
				htmlAttributes: Vt("htmlAttributes", l, s),
				link: Vt("link", g, s),
				meta: Vt("meta", y, s),
				noscript: Vt("noscript", u, s),
				script: Vt("script", w, s),
				style: Vt("style", c, s),
				title: Vt("title", { title: d, titleAttributes: h }, s),
			}
		);
	},
	pc = Hx,
	Ws = [],
	sv = !!(
		typeof window < "u" &&
		window.document &&
		window.document.createElement
	),
	mc = class {
		instances = [];
		canUseDOM = sv;
		context;
		value = {
			setHelmet: (t) => {
				this.context.helmet = t;
			},
			helmetInstances: {
				get: () => (this.canUseDOM ? Ws : this.instances),
				add: (t) => {
					(this.canUseDOM ? Ws : this.instances).push(t);
				},
				remove: (t) => {
					const r = (this.canUseDOM ? Ws : this.instances).indexOf(t);
					(this.canUseDOM ? Ws : this.instances).splice(r, 1);
				},
			},
		};
		constructor(t, r) {
			(this.context = t),
				(this.canUseDOM = r || !1),
				r ||
					(t.helmet = pc({
						baseTag: [],
						bodyAttributes: {},
						htmlAttributes: {},
						linkTags: [],
						metaTags: [],
						noscriptTags: [],
						scriptTags: [],
						styleTags: [],
						title: "",
						titleAttributes: {},
					}));
		}
	},
	Wx = {},
	av = Ke.createContext(Wx),
	lv = class uv extends D.Component {
		static canUseDOM = sv;
		helmetData;
		constructor(r) {
			super(r),
				(this.helmetData = new mc(this.props.context || {}, uv.canUseDOM));
		}
		render() {
			return Ke.createElement(
				av.Provider,
				{ value: this.helmetData.value },
				this.props.children,
			);
		}
	},
	Wr = (t, r) => {
		const i = document.head || document.querySelector("head"),
			s = i.querySelectorAll(`${t}[${Yt}]`),
			l = [].slice.call(s),
			u = [];
		let c;
		return (
			r &&
				r.length &&
				r.forEach((d) => {
					const h = document.createElement(t);
					for (const m in d)
						if (Object.prototype.hasOwnProperty.call(d, m))
							if (m === "innerHTML") h.innerHTML = d.innerHTML;
							else if (m === "cssText")
								h.styleSheet
									? (h.styleSheet.cssText = d.cssText)
									: h.appendChild(document.createTextNode(d.cssText));
							else {
								const g = m,
									y = typeof d[g] > "u" ? "" : d[g];
								h.setAttribute(m, y);
							}
					h.setAttribute(Yt, "true"),
						l.some((m, g) => ((c = g), h.isEqualNode(m)))
							? l.splice(c, 1)
							: u.push(h);
				}),
			l.forEach((d) => d.parentNode?.removeChild(d)),
			u.forEach((d) => i.appendChild(d)),
			{ oldTags: l, newTags: u }
		);
	},
	gc = (t, r) => {
		const i = document.getElementsByTagName(t)[0];
		if (!i) return;
		const s = i.getAttribute(Yt),
			l = s ? s.split(",") : [],
			u = [...l],
			c = Object.keys(r);
		for (const d of c) {
			const h = r[d] || "";
			i.getAttribute(d) !== h && i.setAttribute(d, h),
				l.indexOf(d) === -1 && l.push(d);
			const m = u.indexOf(d);
			m !== -1 && u.splice(m, 1);
		}
		for (let d = u.length - 1; d >= 0; d -= 1) i.removeAttribute(u[d]);
		l.length === u.length
			? i.removeAttribute(Yt)
			: i.getAttribute(Yt) !== c.join(",") && i.setAttribute(Yt, c.join(","));
	},
	Kx = (t, r) => {
		typeof t < "u" && document.title !== t && (document.title = rv(t)),
			gc("title", r);
	},
	rm = (t, r) => {
		const {
			baseTag: i,
			bodyAttributes: s,
			htmlAttributes: l,
			linkTags: u,
			metaTags: c,
			noscriptTags: d,
			onChangeClientState: h,
			scriptTags: m,
			styleTags: g,
			title: y,
			titleAttributes: w,
		} = t;
		gc("body", s), gc("html", l), Kx(y, w);
		const S = {
				baseTag: Wr("base", i),
				linkTags: Wr("link", u),
				metaTags: Wr("meta", c),
				noscriptTags: Wr("noscript", d),
				scriptTags: Wr("script", m),
				styleTags: Wr("style", g),
			},
			b = {},
			A = {};
		Object.keys(S).forEach((P) => {
			const { newTags: _, oldTags: M } = S[P];
			_.length && (b[P] = _), M.length && (A[P] = S[P].oldTags);
		}),
			r && r(),
			h(t, b, A);
	},
	oo = null,
	qx = (t) => {
		oo && cancelAnimationFrame(oo),
			t.defer
				? (oo = requestAnimationFrame(() => {
						rm(t, () => {
							oo = null;
						});
					}))
				: (rm(t), (oo = null));
	},
	Gx = qx,
	im = class extends D.Component {
		rendered = !1;
		shouldComponentUpdate(t) {
			return !jx(t, this.props);
		}
		componentDidUpdate() {
			this.emitChange();
		}
		componentWillUnmount() {
			const { helmetInstances: t } = this.props.context;
			t.remove(this), this.emitChange();
		}
		emitChange() {
			const { helmetInstances: t, setHelmet: r } = this.props.context;
			let i = null;
			const s = Nx(
				t.get().map((l) => {
					const u = { ...l.props };
					return delete u.context, u;
				}),
			);
			lv.canUseDOM ? Gx(s) : pc && (i = pc(s)), r(i);
		}
		init() {
			if (this.rendered) return;
			this.rendered = !0;
			const { helmetInstances: t } = this.props.context;
			t.add(this), this.emitChange();
		}
		render() {
			return this.init(), null;
		}
	},
	Yx = class extends D.Component {
		static defaultProps = {
			defer: !0,
			encodeSpecialCharacters: !0,
			prioritizeSeoTags: !1,
		};
		shouldComponentUpdate(r) {
			return !tv(nm(this.props, "helmetData"), nm(r, "helmetData"));
		}
		mapNestedChildrenToProps(r, i) {
			if (!i) return null;
			switch (r.type) {
				case "script":
				case "noscript":
					return { innerHTML: i };
				case "style":
					return { cssText: i };
				default:
					throw new Error(
						`<${r.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`,
					);
			}
		}
		flattenArrayTypeChildren(r, i, s, l) {
			return {
				...i,
				[r.type]: [
					...(i[r.type] || []),
					{ ...s, ...this.mapNestedChildrenToProps(r, l) },
				],
			};
		}
		mapObjectTypeChildren(r, i, s, l) {
			switch (r.type) {
				case "title":
					return { ...i, [r.type]: l, titleAttributes: { ...s } };
				case "body":
					return { ...i, bodyAttributes: { ...s } };
				case "html":
					return { ...i, htmlAttributes: { ...s } };
				default:
					return { ...i, [r.type]: { ...s } };
			}
		}
		mapArrayTypeChildrenToProps(r, i) {
			let s = { ...i };
			return (
				Object.keys(r).forEach((l) => {
					s = { ...s, [l]: r[l] };
				}),
				s
			);
		}
		warnOnInvalidChildren(r, i) {
			return (
				Jp(
					tm.some((s) => r.type === s),
					typeof r.type == "function"
						? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information."
						: `Only elements types ${tm.join(", ")} are allowed. Helmet does not support rendering <${r.type}> elements. Refer to our API for more information.`,
				),
				Jp(
					!i ||
						typeof i == "string" ||
						(Array.isArray(i) && !i.some((s) => typeof s != "string")),
					`Helmet expects a string as a child of <${r.type}>. Did you forget to wrap your children in braces? ( <${r.type}>{\`\`}</${r.type}> ) Refer to our API for more information.`,
				),
				!0
			);
		}
		mapChildrenToProps(r, i) {
			let s = {};
			return (
				Ke.Children.forEach(r, (l) => {
					if (!l || !l.props) return;
					const { children: u, ...c } = l.props,
						d = Object.keys(c).reduce(
							(m, g) => ((m[_x[g] || g] = c[g]), m),
							{},
						);
					let { type: h } = l;
					switch (
						(typeof h == "symbol"
							? (h = h.toString())
							: this.warnOnInvalidChildren(l, u),
						h)
					) {
						case "Symbol(react.fragment)":
							i = this.mapChildrenToProps(u, i);
							break;
						case "link":
						case "meta":
						case "noscript":
						case "script":
						case "style":
							s = this.flattenArrayTypeChildren(l, s, d, u);
							break;
						default:
							i = this.mapObjectTypeChildren(l, i, d, u);
							break;
					}
				}),
				this.mapArrayTypeChildrenToProps(s, i)
			);
		}
		render() {
			const { children: r, ...i } = this.props;
			let s = { ...i },
				{ helmetData: l } = i;
			if ((r && (s = this.mapChildrenToProps(r, s)), l && !(l instanceof mc))) {
				const u = l;
				(l = new mc(u.context, !0)), delete s.helmetData;
			}
			return l
				? Ke.createElement(im, { ...s, context: l.value })
				: Ke.createElement(av.Consumer, null, (u) =>
						Ke.createElement(im, { ...s, context: u }),
					);
		}
	},
	Bu = { exports: {} },
	Uu,
	om;
function Qx() {
	if (om) return Uu;
	om = 1;
	var t = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
	return (Uu = t), Uu;
}
var Hu, sm;
function Xx() {
	if (sm) return Hu;
	sm = 1;
	var t = Qx();
	function r() {}
	function i() {}
	return (
		(i.resetWarningCache = r),
		(Hu = function () {
			function s(c, d, h, m, g, y) {
				if (y !== t) {
					var w = new Error(
						"Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
					);
					throw ((w.name = "Invariant Violation"), w);
				}
			}
			s.isRequired = s;
			function l() {
				return s;
			}
			var u = {
				array: s,
				bigint: s,
				bool: s,
				func: s,
				number: s,
				object: s,
				string: s,
				symbol: s,
				any: s,
				arrayOf: l,
				element: s,
				elementType: s,
				instanceOf: l,
				node: s,
				objectOf: l,
				oneOf: l,
				oneOfType: l,
				shape: l,
				exact: l,
				checkPropTypes: i,
				resetWarningCache: r,
			};
			return (u.PropTypes = u), u;
		}),
		Hu
	);
}
var am;
function Zx() {
	return am || ((am = 1), (Bu.exports = Xx()())), Bu.exports;
}
var Jx = Zx();
const K = kn(Jx),
	Cn = D.createContext({
		isIntroDone: !1,
		setIsIntroDone: () => {},
		darkMode: !0,
		setDarkMode: () => {},
	}),
	bo = ({ children: t, initialState: r }) => {
		const [i, s] = D.useState(r);
		return k.jsx(Cn.Provider, {
			value: { state: i, setState: s },
			children: t,
		});
	};
bo.propTypes = {
	children: K.any.isRequired,
	initialState: K.shape({
		isIntroDone: K.bool.isRequired,
		darkMode: K.bool.isRequired,
	}).isRequired,
};
const ii = (t, r = 0.25) => {
		const [i, s] = D.useState(!1);
		return (
			D.useEffect(() => {
				const l = t.current,
					u = new IntersectionObserver(
						([c]) => {
							c.isIntersecting && (s(!0), u.unobserve(c.target));
						},
						{ threshold: r },
					);
				return (
					l && setTimeout(() => u.observe(l), 3500),
					() => {
						u.unobserve(l);
					}
				);
			}, [t, r]),
			i
		);
	},
	eS = () => {
		const { state: t, setState: r } = D.useContext(Cn);
		return (
			D.useEffect(() => {
				const i = "(prefers-color-scheme: dark)",
					s = (l) => {
						l.matches ? r({ ...t, darkMode: !0 }) : r({ ...t, darkMode: !1 });
					};
				return (
					window.matchMedia &&
						window.matchMedia(i).matches &&
						r({ ...t, darkMode: !0 }),
					window.matchMedia(i).addEventListener("change", s),
					() => {
						window.matchMedia(i).removeEventListener("change", s);
					}
				);
			}, []),
			t.darkMode
		);
	};
var Wu, lm;
function tS() {
	if (lm) return Wu;
	lm = 1;
	function t(d) {
		return d && typeof d == "object" && "default" in d ? d.default : d;
	}
	var r = Ao(),
		i = t(r);
	function s(d, h, m) {
		return (
			h in d
				? Object.defineProperty(d, h, {
						value: m,
						enumerable: !0,
						configurable: !0,
						writable: !0,
					})
				: (d[h] = m),
			d
		);
	}
	function l(d, h) {
		(d.prototype = Object.create(h.prototype)),
			(d.prototype.constructor = d),
			(d.__proto__ = h);
	}
	var u = !!(
		typeof window < "u" &&
		window.document &&
		window.document.createElement
	);
	function c(d, h, m) {
		if (typeof d != "function")
			throw new Error("Expected reducePropsToState to be a function.");
		if (typeof h != "function")
			throw new Error("Expected handleStateChangeOnClient to be a function.");
		if (typeof m < "u" && typeof m != "function")
			throw new Error(
				"Expected mapStateOnServer to either be undefined or a function.",
			);
		function g(y) {
			return y.displayName || y.name || "Component";
		}
		return function (w) {
			if (typeof w != "function")
				throw new Error("Expected WrappedComponent to be a React component.");
			var S = [],
				b;
			function A() {
				(b = d(
					S.map(function (_) {
						return _.props;
					}),
				)),
					P.canUseDOM ? h(b) : m && (b = m(b));
			}
			var P = (function (_) {
				l(M, _);
				function M() {
					return _.apply(this, arguments) || this;
				}
				(M.peek = function () {
					return b;
				}),
					(M.rewind = function () {
						if (M.canUseDOM)
							throw new Error(
								"You may only call rewind() on the server. Call peek() to read the current state.",
							);
						var $ = b;
						return (b = void 0), (S = []), $;
					});
				var I = M.prototype;
				return (
					(I.UNSAFE_componentWillMount = function () {
						S.push(this), A();
					}),
					(I.componentDidUpdate = function () {
						A();
					}),
					(I.componentWillUnmount = function () {
						var $ = S.indexOf(this);
						S.splice($, 1), A();
					}),
					(I.render = function () {
						return i.createElement(w, this.props);
					}),
					M
				);
			})(r.PureComponent);
			return (
				s(P, "displayName", "SideEffect(" + g(w) + ")"), s(P, "canUseDOM", u), P
			);
		};
	}
	return (Wu = c), Wu;
}
var nS = tS();
const rS = kn(nS);
var Ku, um;
function iS() {
	if (um) return Ku;
	um = 1;
	var t = Object.getOwnPropertySymbols,
		r = Object.prototype.hasOwnProperty,
		i = Object.prototype.propertyIsEnumerable;
	function s(u) {
		if (u == null)
			throw new TypeError(
				"Object.assign cannot be called with null or undefined",
			);
		return Object(u);
	}
	function l() {
		try {
			if (!Object.assign) return !1;
			var u = new String("abc");
			if (((u[5] = "de"), Object.getOwnPropertyNames(u)[0] === "5")) return !1;
			for (var c = {}, d = 0; d < 10; d++) c["_" + String.fromCharCode(d)] = d;
			var h = Object.getOwnPropertyNames(c).map(function (g) {
				return c[g];
			});
			if (h.join("") !== "0123456789") return !1;
			var m = {};
			return (
				"abcdefghijklmnopqrst".split("").forEach(function (g) {
					m[g] = g;
				}),
				Object.keys(Object.assign({}, m)).join("") === "abcdefghijklmnopqrst"
			);
		} catch {
			return !1;
		}
	}
	return (
		(Ku = l()
			? Object.assign
			: function (u, c) {
					for (var d, h = s(u), m, g = 1; g < arguments.length; g++) {
						d = Object(arguments[g]);
						for (var y in d) r.call(d, y) && (h[y] = d[y]);
						if (t) {
							m = t(d);
							for (var w = 0; w < m.length; w++)
								i.call(d, m[w]) && (h[m[w]] = d[m[w]]);
						}
					}
					return h;
				}),
		Ku
	);
}
var oS = iS();
const sS = kn(oS);
var mr = {
		BODY: "bodyAttributes",
		HTML: "htmlAttributes",
		TITLE: "titleAttributes",
	},
	de = {
		BASE: "base",
		BODY: "body",
		HEAD: "head",
		HTML: "html",
		LINK: "link",
		META: "meta",
		NOSCRIPT: "noscript",
		SCRIPT: "script",
		STYLE: "style",
		TITLE: "title",
	};
Object.keys(de).map(function (t) {
	return de[t];
});
var Le = {
		CHARSET: "charset",
		CSS_TEXT: "cssText",
		HREF: "href",
		HTTPEQUIV: "http-equiv",
		INNER_HTML: "innerHTML",
		ITEM_PROP: "itemprop",
		NAME: "name",
		PROPERTY: "property",
		REL: "rel",
		SRC: "src",
		TARGET: "target",
	},
	ua = {
		accesskey: "accessKey",
		charset: "charSet",
		class: "className",
		contenteditable: "contentEditable",
		contextmenu: "contextMenu",
		"http-equiv": "httpEquiv",
		itemprop: "itemProp",
		tabindex: "tabIndex",
	},
	xo = {
		DEFAULT_TITLE: "defaultTitle",
		DEFER: "defer",
		ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
		ON_CHANGE_CLIENT_STATE: "onChangeClientState",
		TITLE_TEMPLATE: "titleTemplate",
	},
	aS = Object.keys(ua).reduce(function (t, r) {
		return (t[ua[r]] = r), t;
	}, {}),
	lS = [de.NOSCRIPT, de.SCRIPT, de.STYLE],
	Qt = "data-react-helmet",
	uS =
		typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
			? function (t) {
					return typeof t;
				}
			: function (t) {
					return t &&
						typeof Symbol == "function" &&
						t.constructor === Symbol &&
						t !== Symbol.prototype
						? "symbol"
						: typeof t;
				},
	cS = function (t, r) {
		if (!(t instanceof r))
			throw new TypeError("Cannot call a class as a function");
	},
	fS = (function () {
		function t(r, i) {
			for (var s = 0; s < i.length; s++) {
				var l = i[s];
				(l.enumerable = l.enumerable || !1),
					(l.configurable = !0),
					"value" in l && (l.writable = !0),
					Object.defineProperty(r, l.key, l);
			}
		}
		return function (r, i, s) {
			return i && t(r.prototype, i), s && t(r, s), r;
		};
	})(),
	xt =
		Object.assign ||
		function (t) {
			for (var r = 1; r < arguments.length; r++) {
				var i = arguments[r];
				for (var s in i)
					Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s]);
			}
			return t;
		},
	dS = function (t, r) {
		if (typeof r != "function" && r !== null)
			throw new TypeError(
				"Super expression must either be null or a function, not " + typeof r,
			);
		(t.prototype = Object.create(r && r.prototype, {
			constructor: { value: t, enumerable: !1, writable: !0, configurable: !0 },
		})),
			r &&
				(Object.setPrototypeOf
					? Object.setPrototypeOf(t, r)
					: (t.__proto__ = r));
	},
	cm = function (t, r) {
		var i = {};
		for (var s in t)
			r.indexOf(s) >= 0 ||
				(Object.prototype.hasOwnProperty.call(t, s) && (i[s] = t[s]));
		return i;
	},
	hS = function (t, r) {
		if (!t)
			throw new ReferenceError(
				"this hasn't been initialised - super() hasn't been called",
			);
		return r && (typeof r == "object" || typeof r == "function") ? r : t;
	},
	vc = function (r) {
		var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
		return i === !1
			? String(r)
			: String(r)
					.replace(/&/g, "&amp;")
					.replace(/</g, "&lt;")
					.replace(/>/g, "&gt;")
					.replace(/"/g, "&quot;")
					.replace(/'/g, "&#x27;");
	},
	pS = function (r) {
		var i = ri(r, de.TITLE),
			s = ri(r, xo.TITLE_TEMPLATE);
		if (s && i)
			return s.replace(/%s/g, function () {
				return Array.isArray(i) ? i.join("") : i;
			});
		var l = ri(r, xo.DEFAULT_TITLE);
		return i || l || void 0;
	},
	mS = function (r) {
		return ri(r, xo.ON_CHANGE_CLIENT_STATE) || function () {};
	},
	qu = function (r, i) {
		return i
			.filter(function (s) {
				return typeof s[r] < "u";
			})
			.map(function (s) {
				return s[r];
			})
			.reduce(function (s, l) {
				return xt({}, s, l);
			}, {});
	},
	gS = function (r, i) {
		return i
			.filter(function (s) {
				return typeof s[de.BASE] < "u";
			})
			.map(function (s) {
				return s[de.BASE];
			})
			.reverse()
			.reduce(function (s, l) {
				if (!s.length)
					for (var u = Object.keys(l), c = 0; c < u.length; c++) {
						var d = u[c],
							h = d.toLowerCase();
						if (r.indexOf(h) !== -1 && l[h]) return s.concat(l);
					}
				return s;
			}, []);
	},
	so = function (r, i, s) {
		var l = {};
		return s
			.filter(function (u) {
				return Array.isArray(u[r])
					? !0
					: (typeof u[r] < "u" &&
							xS(
								"Helmet: " +
									r +
									' should be of type "Array". Instead found type "' +
									uS(u[r]) +
									'"',
							),
						!1);
			})
			.map(function (u) {
				return u[r];
			})
			.reverse()
			.reduce(function (u, c) {
				var d = {};
				c.filter(function (w) {
					for (var S = void 0, b = Object.keys(w), A = 0; A < b.length; A++) {
						var P = b[A],
							_ = P.toLowerCase();
						i.indexOf(_) !== -1 &&
							!(S === Le.REL && w[S].toLowerCase() === "canonical") &&
							!(_ === Le.REL && w[_].toLowerCase() === "stylesheet") &&
							(S = _),
							i.indexOf(P) !== -1 &&
								(P === Le.INNER_HTML ||
									P === Le.CSS_TEXT ||
									P === Le.ITEM_PROP) &&
								(S = P);
					}
					if (!S || !w[S]) return !1;
					var M = w[S].toLowerCase();
					return (
						l[S] || (l[S] = {}),
						d[S] || (d[S] = {}),
						l[S][M] ? !1 : ((d[S][M] = !0), !0)
					);
				})
					.reverse()
					.forEach(function (w) {
						return u.push(w);
					});
				for (var h = Object.keys(d), m = 0; m < h.length; m++) {
					var g = h[m],
						y = sS({}, l[g], d[g]);
					l[g] = y;
				}
				return u;
			}, [])
			.reverse();
	},
	ri = function (r, i) {
		for (var s = r.length - 1; s >= 0; s--) {
			var l = r[s];
			if (l.hasOwnProperty(i)) return l[i];
		}
		return null;
	},
	vS = function (r) {
		return {
			baseTag: gS([Le.HREF, Le.TARGET], r),
			bodyAttributes: qu(mr.BODY, r),
			defer: ri(r, xo.DEFER),
			encode: ri(r, xo.ENCODE_SPECIAL_CHARACTERS),
			htmlAttributes: qu(mr.HTML, r),
			linkTags: so(de.LINK, [Le.REL, Le.HREF], r),
			metaTags: so(
				de.META,
				[Le.NAME, Le.CHARSET, Le.HTTPEQUIV, Le.PROPERTY, Le.ITEM_PROP],
				r,
			),
			noscriptTags: so(de.NOSCRIPT, [Le.INNER_HTML], r),
			onChangeClientState: mS(r),
			scriptTags: so(de.SCRIPT, [Le.SRC, Le.INNER_HTML], r),
			styleTags: so(de.STYLE, [Le.CSS_TEXT], r),
			title: pS(r),
			titleAttributes: qu(mr.TITLE, r),
		};
	},
	yc = (function () {
		var t = Date.now();
		return function (r) {
			var i = Date.now();
			i - t > 16
				? ((t = i), r(i))
				: setTimeout(function () {
						yc(r);
					}, 0);
		};
	})(),
	fm = function (r) {
		return clearTimeout(r);
	},
	yS =
		typeof window < "u"
			? (window.requestAnimationFrame &&
					window.requestAnimationFrame.bind(window)) ||
				window.webkitRequestAnimationFrame ||
				window.mozRequestAnimationFrame ||
				yc
			: global.requestAnimationFrame || yc,
	wS =
		typeof window < "u"
			? window.cancelAnimationFrame ||
				window.webkitCancelAnimationFrame ||
				window.mozCancelAnimationFrame ||
				fm
			: global.cancelAnimationFrame || fm,
	xS = function (r) {
		return console && typeof console.warn == "function" && console.warn(r);
	},
	ao = null,
	SS = function (r) {
		ao && wS(ao),
			r.defer
				? (ao = yS(function () {
						dm(r, function () {
							ao = null;
						});
					}))
				: (dm(r), (ao = null));
	},
	dm = function (r, i) {
		var s = r.baseTag,
			l = r.bodyAttributes,
			u = r.htmlAttributes,
			c = r.linkTags,
			d = r.metaTags,
			h = r.noscriptTags,
			m = r.onChangeClientState,
			g = r.scriptTags,
			y = r.styleTags,
			w = r.title,
			S = r.titleAttributes;
		wc(de.BODY, l), wc(de.HTML, u), TS(w, S);
		var b = {
				baseTag: Kr(de.BASE, s),
				linkTags: Kr(de.LINK, c),
				metaTags: Kr(de.META, d),
				noscriptTags: Kr(de.NOSCRIPT, h),
				scriptTags: Kr(de.SCRIPT, g),
				styleTags: Kr(de.STYLE, y),
			},
			A = {},
			P = {};
		Object.keys(b).forEach(function (_) {
			var M = b[_],
				I = M.newTags,
				H = M.oldTags;
			I.length && (A[_] = I), H.length && (P[_] = b[_].oldTags);
		}),
			i && i(),
			m(r, A, P);
	},
	cv = function (r) {
		return Array.isArray(r) ? r.join("") : r;
	},
	TS = function (r, i) {
		typeof r < "u" && document.title !== r && (document.title = cv(r)),
			wc(de.TITLE, i);
	},
	wc = function (r, i) {
		var s = document.getElementsByTagName(r)[0];
		if (s) {
			for (
				var l = s.getAttribute(Qt),
					u = l ? l.split(",") : [],
					c = [].concat(u),
					d = Object.keys(i),
					h = 0;
				h < d.length;
				h++
			) {
				var m = d[h],
					g = i[m] || "";
				s.getAttribute(m) !== g && s.setAttribute(m, g),
					u.indexOf(m) === -1 && u.push(m);
				var y = c.indexOf(m);
				y !== -1 && c.splice(y, 1);
			}
			for (var w = c.length - 1; w >= 0; w--) s.removeAttribute(c[w]);
			u.length === c.length
				? s.removeAttribute(Qt)
				: s.getAttribute(Qt) !== d.join(",") && s.setAttribute(Qt, d.join(","));
		}
	},
	Kr = function (r, i) {
		var s = document.head || document.querySelector(de.HEAD),
			l = s.querySelectorAll(r + "[" + Qt + "]"),
			u = Array.prototype.slice.call(l),
			c = [],
			d = void 0;
		return (
			i &&
				i.length &&
				i.forEach(function (h) {
					var m = document.createElement(r);
					for (var g in h)
						if (h.hasOwnProperty(g))
							if (g === Le.INNER_HTML) m.innerHTML = h.innerHTML;
							else if (g === Le.CSS_TEXT)
								m.styleSheet
									? (m.styleSheet.cssText = h.cssText)
									: m.appendChild(document.createTextNode(h.cssText));
							else {
								var y = typeof h[g] > "u" ? "" : h[g];
								m.setAttribute(g, y);
							}
					m.setAttribute(Qt, "true"),
						u.some(function (w, S) {
							return (d = S), m.isEqualNode(w);
						})
							? u.splice(d, 1)
							: c.push(m);
				}),
			u.forEach(function (h) {
				return h.parentNode.removeChild(h);
			}),
			c.forEach(function (h) {
				return s.appendChild(h);
			}),
			{ oldTags: u, newTags: c }
		);
	},
	fv = function (r) {
		return Object.keys(r).reduce(function (i, s) {
			var l = typeof r[s] < "u" ? s + '="' + r[s] + '"' : "" + s;
			return i ? i + " " + l : l;
		}, "");
	},
	kS = function (r, i, s, l) {
		var u = fv(s),
			c = cv(i);
		return u
			? "<" + r + " " + Qt + '="true" ' + u + ">" + vc(c, l) + "</" + r + ">"
			: "<" + r + " " + Qt + '="true">' + vc(c, l) + "</" + r + ">";
	},
	CS = function (r, i, s) {
		return i.reduce(function (l, u) {
			var c = Object.keys(u)
					.filter(function (m) {
						return !(m === Le.INNER_HTML || m === Le.CSS_TEXT);
					})
					.reduce(function (m, g) {
						var y = typeof u[g] > "u" ? g : g + '="' + vc(u[g], s) + '"';
						return m ? m + " " + y : y;
					}, ""),
				d = u.innerHTML || u.cssText || "",
				h = lS.indexOf(r) === -1;
			return (
				l +
				"<" +
				r +
				" " +
				Qt +
				'="true" ' +
				c +
				(h ? "/>" : ">" + d + "</" + r + ">")
			);
		}, "");
	},
	dv = function (r) {
		var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		return Object.keys(r).reduce(function (s, l) {
			return (s[ua[l] || l] = r[l]), s;
		}, i);
	},
	ES = function (r) {
		var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		return Object.keys(r).reduce(function (s, l) {
			return (s[aS[l] || l] = r[l]), s;
		}, i);
	},
	PS = function (r, i, s) {
		var l,
			u = ((l = { key: i }), (l[Qt] = !0), l),
			c = dv(s, u);
		return [Ke.createElement(de.TITLE, c, i)];
	},
	AS = function (r, i) {
		return i.map(function (s, l) {
			var u,
				c = ((u = { key: l }), (u[Qt] = !0), u);
			return (
				Object.keys(s).forEach(function (d) {
					var h = ua[d] || d;
					if (h === Le.INNER_HTML || h === Le.CSS_TEXT) {
						var m = s.innerHTML || s.cssText;
						c.dangerouslySetInnerHTML = { __html: m };
					} else c[h] = s[d];
				}),
				Ke.createElement(r, c)
			);
		});
	},
	yn = function (r, i, s) {
		switch (r) {
			case de.TITLE:
				return {
					toComponent: function () {
						return PS(r, i.title, i.titleAttributes);
					},
					toString: function () {
						return kS(r, i.title, i.titleAttributes, s);
					},
				};
			case mr.BODY:
			case mr.HTML:
				return {
					toComponent: function () {
						return dv(i);
					},
					toString: function () {
						return fv(i);
					},
				};
			default:
				return {
					toComponent: function () {
						return AS(r, i);
					},
					toString: function () {
						return CS(r, i, s);
					},
				};
		}
	},
	hv = function (r) {
		var i = r.baseTag,
			s = r.bodyAttributes,
			l = r.encode,
			u = r.htmlAttributes,
			c = r.linkTags,
			d = r.metaTags,
			h = r.noscriptTags,
			m = r.scriptTags,
			g = r.styleTags,
			y = r.title,
			w = y === void 0 ? "" : y,
			S = r.titleAttributes;
		return {
			base: yn(de.BASE, i, l),
			bodyAttributes: yn(mr.BODY, s, l),
			htmlAttributes: yn(mr.HTML, u, l),
			link: yn(de.LINK, c, l),
			meta: yn(de.META, d, l),
			noscript: yn(de.NOSCRIPT, h, l),
			script: yn(de.SCRIPT, m, l),
			style: yn(de.STYLE, g, l),
			title: yn(de.TITLE, { title: w, titleAttributes: S }, l),
		};
	},
	bS = function (r) {
		var i, s;
		return (
			(s = i =
				(function (l) {
					dS(u, l);
					function u() {
						return cS(this, u), hS(this, l.apply(this, arguments));
					}
					return (
						(u.prototype.shouldComponentUpdate = function (d) {
							return !tv(this.props, d);
						}),
						(u.prototype.mapNestedChildrenToProps = function (d, h) {
							if (!h) return null;
							switch (d.type) {
								case de.SCRIPT:
								case de.NOSCRIPT:
									return { innerHTML: h };
								case de.STYLE:
									return { cssText: h };
							}
							throw new Error(
								"<" +
									d.type +
									" /> elements are self-closing and can not contain children. Refer to our API for more information.",
							);
						}),
						(u.prototype.flattenArrayTypeChildren = function (d) {
							var h,
								m = d.child,
								g = d.arrayTypeChildren,
								y = d.newChildProps,
								w = d.nestedChildren;
							return xt(
								{},
								g,
								((h = {}),
								(h[m.type] = [].concat(g[m.type] || [], [
									xt({}, y, this.mapNestedChildrenToProps(m, w)),
								])),
								h),
							);
						}),
						(u.prototype.mapObjectTypeChildren = function (d) {
							var h,
								m,
								g = d.child,
								y = d.newProps,
								w = d.newChildProps,
								S = d.nestedChildren;
							switch (g.type) {
								case de.TITLE:
									return xt(
										{},
										y,
										((h = {}),
										(h[g.type] = S),
										(h.titleAttributes = xt({}, w)),
										h),
									);
								case de.BODY:
									return xt({}, y, { bodyAttributes: xt({}, w) });
								case de.HTML:
									return xt({}, y, { htmlAttributes: xt({}, w) });
							}
							return xt({}, y, ((m = {}), (m[g.type] = xt({}, w)), m));
						}),
						(u.prototype.mapArrayTypeChildrenToProps = function (d, h) {
							var m = xt({}, h);
							return (
								Object.keys(d).forEach(function (g) {
									var y;
									m = xt({}, m, ((y = {}), (y[g] = d[g]), y));
								}),
								m
							);
						}),
						(u.prototype.warnOnInvalidChildren = function (d, h) {
							return !0;
						}),
						(u.prototype.mapChildrenToProps = function (d, h) {
							var m = this,
								g = {};
							return (
								Ke.Children.forEach(d, function (y) {
									if (!(!y || !y.props)) {
										var w = y.props,
											S = w.children,
											b = cm(w, ["children"]),
											A = ES(b);
										switch ((m.warnOnInvalidChildren(y, S), y.type)) {
											case de.LINK:
											case de.META:
											case de.NOSCRIPT:
											case de.SCRIPT:
											case de.STYLE:
												g = m.flattenArrayTypeChildren({
													child: y,
													arrayTypeChildren: g,
													newChildProps: A,
													nestedChildren: S,
												});
												break;
											default:
												h = m.mapObjectTypeChildren({
													child: y,
													newProps: h,
													newChildProps: A,
													nestedChildren: S,
												});
												break;
										}
									}
								}),
								(h = this.mapArrayTypeChildrenToProps(g, h)),
								h
							);
						}),
						(u.prototype.render = function () {
							var d = this.props,
								h = d.children,
								m = cm(d, ["children"]),
								g = xt({}, m);
							return (
								h && (g = this.mapChildrenToProps(h, g)), Ke.createElement(r, g)
							);
						}),
						fS(u, null, [
							{
								key: "canUseDOM",
								set: function (d) {
									r.canUseDOM = d;
								},
							},
						]),
						u
					);
				})(Ke.Component)),
			(i.propTypes = {
				base: K.object,
				bodyAttributes: K.object,
				children: K.oneOfType([K.arrayOf(K.node), K.node]),
				defaultTitle: K.string,
				defer: K.bool,
				encodeSpecialCharacters: K.bool,
				htmlAttributes: K.object,
				link: K.arrayOf(K.object),
				meta: K.arrayOf(K.object),
				noscript: K.arrayOf(K.object),
				onChangeClientState: K.func,
				script: K.arrayOf(K.object),
				style: K.arrayOf(K.object),
				title: K.string,
				titleAttributes: K.object,
				titleTemplate: K.string,
			}),
			(i.defaultProps = { defer: !0, encodeSpecialCharacters: !0 }),
			(i.peek = r.peek),
			(i.rewind = function () {
				var l = r.rewind();
				return (
					l ||
						(l = hv({
							baseTag: [],
							bodyAttributes: {},
							htmlAttributes: {},
							linkTags: [],
							metaTags: [],
							noscriptTags: [],
							scriptTags: [],
							styleTags: [],
							title: "",
							titleAttributes: {},
						})),
					l
				);
			}),
			s
		);
	},
	RS = function () {
		return null;
	},
	jS = rS(vS, SS, hv)(RS),
	ca = bS(jS);
ca.renderStatic = ca.rewind;
var St = function () {
	return (
		(St =
			Object.assign ||
			function (r) {
				for (var i, s = 1, l = arguments.length; s < l; s++) {
					i = arguments[s];
					for (var u in i)
						Object.prototype.hasOwnProperty.call(i, u) && (r[u] = i[u]);
				}
				return r;
			}),
		St.apply(this, arguments)
	);
};
function fa(t, r, i) {
	if (i || arguments.length === 2)
		for (var s = 0, l = r.length, u; s < l; s++)
			(u || !(s in r)) &&
				(u || (u = Array.prototype.slice.call(r, 0, s)), (u[s] = r[s]));
	return t.concat(u || Array.prototype.slice.call(r));
}
var Oe = "-ms-",
	mo = "-moz-",
	Ee = "-webkit-",
	pv = "comm",
	Pa = "rule",
	qc = "decl",
	_S = "@import",
	mv = "@keyframes",
	OS = "@layer",
	gv = Math.abs,
	Gc = String.fromCharCode,
	xc = Object.assign;
function MS(t, r) {
	return Ze(t, 0) ^ 45
		? (((((((r << 2) ^ Ze(t, 0)) << 2) ^ Ze(t, 1)) << 2) ^ Ze(t, 2)) << 2) ^
				Ze(t, 3)
		: 0;
}
function vv(t) {
	return t.trim();
}
function wn(t, r) {
	return (t = r.exec(t)) ? t[0] : t;
}
function pe(t, r, i) {
	return t.replace(r, i);
}
function Zs(t, r, i) {
	return t.indexOf(r, i);
}
function Ze(t, r) {
	return t.charCodeAt(r) | 0;
}
function oi(t, r, i) {
	return t.slice(r, i);
}
function on(t) {
	return t.length;
}
function yv(t) {
	return t.length;
}
function co(t, r) {
	return r.push(t), t;
}
function DS(t, r) {
	return t.map(r).join("");
}
function hm(t, r) {
	return t.filter(function (i) {
		return !wn(i, r);
	});
}
var Aa = 1,
	si = 1,
	wv = 0,
	zt = 0,
	We = 0,
	pi = "";
function ba(t, r, i, s, l, u, c, d) {
	return {
		value: t,
		root: r,
		parent: i,
		type: s,
		props: l,
		children: u,
		line: Aa,
		column: si,
		length: c,
		return: "",
		siblings: d,
	};
}
function Hn(t, r) {
	return xc(
		ba("", null, null, "", null, null, 0, t.siblings),
		t,
		{ length: -t.length },
		r,
	);
}
function qr(t) {
	for (; t.root; ) t = Hn(t.root, { children: [t] });
	co(t, t.siblings);
}
function LS() {
	return We;
}
function IS() {
	return (
		(We = zt > 0 ? Ze(pi, --zt) : 0), si--, We === 10 && ((si = 1), Aa--), We
	);
}
function Zt() {
	return (
		(We = zt < wv ? Ze(pi, zt++) : 0), si++, We === 10 && ((si = 1), Aa++), We
	);
}
function gr() {
	return Ze(pi, zt);
}
function Js() {
	return zt;
}
function Ra(t, r) {
	return oi(pi, t, r);
}
function Sc(t) {
	switch (t) {
		case 0:
		case 9:
		case 10:
		case 13:
		case 32:
			return 5;
		case 33:
		case 43:
		case 44:
		case 47:
		case 62:
		case 64:
		case 126:
		case 59:
		case 123:
		case 125:
			return 4;
		case 58:
			return 3;
		case 34:
		case 39:
		case 40:
		case 91:
			return 2;
		case 41:
		case 93:
			return 1;
	}
	return 0;
}
function NS(t) {
	return (Aa = si = 1), (wv = on((pi = t))), (zt = 0), [];
}
function VS(t) {
	return (pi = ""), t;
}
function Gu(t) {
	return vv(Ra(zt - 1, Tc(t === 91 ? t + 2 : t === 40 ? t + 1 : t)));
}
function zS(t) {
	for (; (We = gr()) && We < 33; ) Zt();
	return Sc(t) > 2 || Sc(We) > 3 ? "" : " ";
}
function FS(t, r) {
	for (
		;
		--r &&
		Zt() &&
		!(We < 48 || We > 102 || (We > 57 && We < 65) || (We > 70 && We < 97));
	);
	return Ra(t, Js() + (r < 6 && gr() == 32 && Zt() == 32));
}
function Tc(t) {
	for (; Zt(); )
		switch (We) {
			case t:
				return zt;
			case 34:
			case 39:
				t !== 34 && t !== 39 && Tc(We);
				break;
			case 40:
				t === 41 && Tc(t);
				break;
			case 92:
				Zt();
				break;
		}
	return zt;
}
function $S(t, r) {
	for (; Zt() && t + We !== 57; ) if (t + We === 84 && gr() === 47) break;
	return "/*" + Ra(r, zt - 1) + "*" + Gc(t === 47 ? t : Zt());
}
function BS(t) {
	for (; !Sc(gr()); ) Zt();
	return Ra(t, zt);
}
function US(t) {
	return VS(ea("", null, null, null, [""], (t = NS(t)), 0, [0], t));
}
function ea(t, r, i, s, l, u, c, d, h) {
	for (
		var m = 0,
			g = 0,
			y = c,
			w = 0,
			S = 0,
			b = 0,
			A = 1,
			P = 1,
			_ = 1,
			M = 0,
			I = "",
			H = l,
			$ = u,
			Y = s,
			G = I;
		P;
	)
		switch (((b = M), (M = Zt()))) {
			case 40:
				if (b != 108 && Ze(G, y - 1) == 58) {
					Zs((G += pe(Gu(M), "&", "&\f")), "&\f", gv(m ? d[m - 1] : 0)) != -1 &&
						(_ = -1);
					break;
				}
			case 34:
			case 39:
			case 91:
				G += Gu(M);
				break;
			case 9:
			case 10:
			case 13:
			case 32:
				G += zS(b);
				break;
			case 92:
				G += FS(Js() - 1, 7);
				continue;
			case 47:
				switch (gr()) {
					case 42:
					case 47:
						co(HS($S(Zt(), Js()), r, i, h), h);
						break;
					default:
						G += "/";
				}
				break;
			case 123 * A:
				d[m++] = on(G) * _;
			case 125 * A:
			case 59:
			case 0:
				switch (M) {
					case 0:
					case 125:
						P = 0;
					case 59 + g:
						_ == -1 && (G = pe(G, /\f/g, "")),
							S > 0 &&
								on(G) - y &&
								co(
									S > 32
										? mm(G + ";", s, i, y - 1, h)
										: mm(pe(G, " ", "") + ";", s, i, y - 2, h),
									h,
								);
						break;
					case 59:
						G += ";";
					default:
						if (
							(co(
								(Y = pm(G, r, i, m, g, l, d, I, (H = []), ($ = []), y, u)),
								u,
							),
							M === 123)
						)
							if (g === 0) ea(G, r, Y, Y, H, u, y, d, $);
							else
								switch (w === 99 && Ze(G, 3) === 110 ? 100 : w) {
									case 100:
									case 108:
									case 109:
									case 115:
										ea(
											t,
											Y,
											Y,
											s && co(pm(t, Y, Y, 0, 0, l, d, I, l, (H = []), y, $), $),
											l,
											$,
											y,
											d,
											s ? H : $,
										);
										break;
									default:
										ea(G, Y, Y, Y, [""], $, 0, d, $);
								}
				}
				(m = g = S = 0), (A = _ = 1), (I = G = ""), (y = c);
				break;
			case 58:
				(y = 1 + on(G)), (S = b);
			default:
				if (A < 1) {
					if (M == 123) --A;
					else if (M == 125 && A++ == 0 && IS() == 125) continue;
				}
				switch (((G += Gc(M)), M * A)) {
					case 38:
						_ = g > 0 ? 1 : ((G += "\f"), -1);
						break;
					case 44:
						(d[m++] = (on(G) - 1) * _), (_ = 1);
						break;
					case 64:
						gr() === 45 && (G += Gu(Zt())),
							(w = gr()),
							(g = y = on((I = G += BS(Js())))),
							M++;
						break;
					case 45:
						b === 45 && on(G) == 2 && (A = 0);
				}
		}
	return u;
}
function pm(t, r, i, s, l, u, c, d, h, m, g, y) {
	for (
		var w = l - 1, S = l === 0 ? u : [""], b = yv(S), A = 0, P = 0, _ = 0;
		A < s;
		++A
	)
		for (var M = 0, I = oi(t, w + 1, (w = gv((P = c[A])))), H = t; M < b; ++M)
			(H = vv(P > 0 ? S[M] + " " + I : pe(I, /&\f/g, S[M]))) && (h[_++] = H);
	return ba(t, r, i, l === 0 ? Pa : d, h, m, g, y);
}
function HS(t, r, i, s) {
	return ba(t, r, i, pv, Gc(LS()), oi(t, 2, -2), 0, s);
}
function mm(t, r, i, s, l) {
	return ba(t, r, i, qc, oi(t, 0, s), oi(t, s + 1, -1), s, l);
}
function xv(t, r, i) {
	switch (MS(t, r)) {
		case 5103:
			return Ee + "print-" + t + t;
		case 5737:
		case 4201:
		case 3177:
		case 3433:
		case 1641:
		case 4457:
		case 2921:
		case 5572:
		case 6356:
		case 5844:
		case 3191:
		case 6645:
		case 3005:
		case 6391:
		case 5879:
		case 5623:
		case 6135:
		case 4599:
		case 4855:
		case 4215:
		case 6389:
		case 5109:
		case 5365:
		case 5621:
		case 3829:
			return Ee + t + t;
		case 4789:
			return mo + t + t;
		case 5349:
		case 4246:
		case 4810:
		case 6968:
		case 2756:
			return Ee + t + mo + t + Oe + t + t;
		case 5936:
			switch (Ze(t, r + 11)) {
				case 114:
					return Ee + t + Oe + pe(t, /[svh]\w+-[tblr]{2}/, "tb") + t;
				case 108:
					return Ee + t + Oe + pe(t, /[svh]\w+-[tblr]{2}/, "tb-rl") + t;
				case 45:
					return Ee + t + Oe + pe(t, /[svh]\w+-[tblr]{2}/, "lr") + t;
			}
		case 6828:
		case 4268:
		case 2903:
			return Ee + t + Oe + t + t;
		case 6165:
			return Ee + t + Oe + "flex-" + t + t;
		case 5187:
			return (
				Ee + t + pe(t, /(\w+).+(:[^]+)/, Ee + "box-$1$2" + Oe + "flex-$1$2") + t
			);
		case 5443:
			return (
				Ee +
				t +
				Oe +
				"flex-item-" +
				pe(t, /flex-|-self/g, "") +
				(wn(t, /flex-|baseline/)
					? ""
					: Oe + "grid-row-" + pe(t, /flex-|-self/g, "")) +
				t
			);
		case 4675:
			return (
				Ee +
				t +
				Oe +
				"flex-line-pack" +
				pe(t, /align-content|flex-|-self/g, "") +
				t
			);
		case 5548:
			return Ee + t + Oe + pe(t, "shrink", "negative") + t;
		case 5292:
			return Ee + t + Oe + pe(t, "basis", "preferred-size") + t;
		case 6060:
			return (
				Ee +
				"box-" +
				pe(t, "-grow", "") +
				Ee +
				t +
				Oe +
				pe(t, "grow", "positive") +
				t
			);
		case 4554:
			return Ee + pe(t, /([^-])(transform)/g, "$1" + Ee + "$2") + t;
		case 6187:
			return (
				pe(
					pe(pe(t, /(zoom-|grab)/, Ee + "$1"), /(image-set)/, Ee + "$1"),
					t,
					"",
				) + t
			);
		case 5495:
		case 3959:
			return pe(t, /(image-set\([^]*)/, Ee + "$1$`$1");
		case 4968:
			return (
				pe(
					pe(t, /(.+:)(flex-)?(.*)/, Ee + "box-pack:$3" + Oe + "flex-pack:$3"),
					/s.+-b[^;]+/,
					"justify",
				) +
				Ee +
				t +
				t
			);
		case 4200:
			if (!wn(t, /flex-|baseline/))
				return Oe + "grid-column-align" + oi(t, r) + t;
			break;
		case 2592:
		case 3360:
			return Oe + pe(t, "template-", "") + t;
		case 4384:
		case 3616:
			return i &&
				i.some(function (s, l) {
					return (r = l), wn(s.props, /grid-\w+-end/);
				})
				? ~Zs(t + (i = i[r].value), "span", 0)
					? t
					: Oe +
						pe(t, "-start", "") +
						t +
						Oe +
						"grid-row-span:" +
						(~Zs(i, "span", 0) ? wn(i, /\d+/) : +wn(i, /\d+/) - +wn(t, /\d+/)) +
						";"
				: Oe + pe(t, "-start", "") + t;
		case 4896:
		case 4128:
			return i &&
				i.some(function (s) {
					return wn(s.props, /grid-\w+-start/);
				})
				? t
				: Oe + pe(pe(t, "-end", "-span"), "span ", "") + t;
		case 4095:
		case 3583:
		case 4068:
		case 2532:
			return pe(t, /(.+)-inline(.+)/, Ee + "$1$2") + t;
		case 8116:
		case 7059:
		case 5753:
		case 5535:
		case 5445:
		case 5701:
		case 4933:
		case 4677:
		case 5533:
		case 5789:
		case 5021:
		case 4765:
			if (on(t) - 1 - r > 6)
				switch (Ze(t, r + 1)) {
					case 109:
						if (Ze(t, r + 4) !== 45) break;
					case 102:
						return (
							pe(
								t,
								/(.+:)(.+)-([^]+)/,
								"$1" +
									Ee +
									"$2-$3$1" +
									mo +
									(Ze(t, r + 3) == 108 ? "$3" : "$2-$3"),
							) + t
						);
					case 115:
						return ~Zs(t, "stretch", 0)
							? xv(pe(t, "stretch", "fill-available"), r, i) + t
							: t;
				}
			break;
		case 5152:
		case 5920:
			return pe(
				t,
				/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,
				function (s, l, u, c, d, h, m) {
					return (
						Oe +
						l +
						":" +
						u +
						m +
						(c ? Oe + l + "-span:" + (d ? h : +h - +u) + m : "") +
						t
					);
				},
			);
		case 4949:
			if (Ze(t, r + 6) === 121) return pe(t, ":", ":" + Ee) + t;
			break;
		case 6444:
			switch (Ze(t, Ze(t, 14) === 45 ? 18 : 11)) {
				case 120:
					return (
						pe(
							t,
							/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,
							"$1" +
								Ee +
								(Ze(t, 14) === 45 ? "inline-" : "") +
								"box$3$1" +
								Ee +
								"$2$3$1" +
								Oe +
								"$2box$3",
						) + t
					);
				case 100:
					return pe(t, ":", ":" + Oe) + t;
			}
			break;
		case 5719:
		case 2647:
		case 2135:
		case 3927:
		case 2391:
			return pe(t, "scroll-", "scroll-snap-") + t;
	}
	return t;
}
function da(t, r) {
	for (var i = "", s = 0; s < t.length; s++) i += r(t[s], s, t, r) || "";
	return i;
}
function WS(t, r, i, s) {
	switch (t.type) {
		case OS:
			if (t.children.length) break;
		case _S:
		case qc:
			return (t.return = t.return || t.value);
		case pv:
			return "";
		case mv:
			return (t.return = t.value + "{" + da(t.children, s) + "}");
		case Pa:
			if (!on((t.value = t.props.join(",")))) return "";
	}
	return on((i = da(t.children, s)))
		? (t.return = t.value + "{" + i + "}")
		: "";
}
function KS(t) {
	var r = yv(t);
	return function (i, s, l, u) {
		for (var c = "", d = 0; d < r; d++) c += t[d](i, s, l, u) || "";
		return c;
	};
}
function qS(t) {
	return function (r) {
		r.root || ((r = r.return) && t(r));
	};
}
function GS(t, r, i, s) {
	if (t.length > -1 && !t.return)
		switch (t.type) {
			case qc:
				t.return = xv(t.value, t.length, i);
				return;
			case mv:
				return da([Hn(t, { value: pe(t.value, "@", "@" + Ee) })], s);
			case Pa:
				if (t.length)
					return DS((i = t.props), function (l) {
						switch (wn(l, (s = /(::plac\w+|:read-\w+)/))) {
							case ":read-only":
							case ":read-write":
								qr(Hn(t, { props: [pe(l, /:(read-\w+)/, ":" + mo + "$1")] })),
									qr(Hn(t, { props: [l] })),
									xc(t, { props: hm(i, s) });
								break;
							case "::placeholder":
								qr(
									Hn(t, {
										props: [pe(l, /:(plac\w+)/, ":" + Ee + "input-$1")],
									}),
								),
									qr(Hn(t, { props: [pe(l, /:(plac\w+)/, ":" + mo + "$1")] })),
									qr(Hn(t, { props: [pe(l, /:(plac\w+)/, Oe + "input-$1")] })),
									qr(Hn(t, { props: [l] })),
									xc(t, { props: hm(i, s) });
								break;
						}
						return "";
					});
		}
}
var YS = {
		animationIterationCount: 1,
		aspectRatio: 1,
		borderImageOutset: 1,
		borderImageSlice: 1,
		borderImageWidth: 1,
		boxFlex: 1,
		boxFlexGroup: 1,
		boxOrdinalGroup: 1,
		columnCount: 1,
		columns: 1,
		flex: 1,
		flexGrow: 1,
		flexPositive: 1,
		flexShrink: 1,
		flexNegative: 1,
		flexOrder: 1,
		gridRow: 1,
		gridRowEnd: 1,
		gridRowSpan: 1,
		gridRowStart: 1,
		gridColumn: 1,
		gridColumnEnd: 1,
		gridColumnSpan: 1,
		gridColumnStart: 1,
		msGridRow: 1,
		msGridRowSpan: 1,
		msGridColumn: 1,
		msGridColumnSpan: 1,
		fontWeight: 1,
		lineHeight: 1,
		opacity: 1,
		order: 1,
		orphans: 1,
		tabSize: 1,
		widows: 1,
		zIndex: 1,
		zoom: 1,
		WebkitLineClamp: 1,
		fillOpacity: 1,
		floodOpacity: 1,
		stopOpacity: 1,
		strokeDasharray: 1,
		strokeDashoffset: 1,
		strokeMiterlimit: 1,
		strokeOpacity: 1,
		strokeWidth: 1,
	},
	At = {},
	ai =
		(typeof process < "u" &&
			At !== void 0 &&
			(At.REACT_APP_SC_ATTR || At.SC_ATTR)) ||
		"data-styled",
	Sv = "active",
	Tv = "data-styled-version",
	ja = "6.1.19",
	Yc = `/*!sc*/
`,
	ha = typeof window < "u" && typeof document < "u",
	QS = !!(typeof SC_DISABLE_SPEEDY == "boolean"
		? SC_DISABLE_SPEEDY
		: typeof process < "u" &&
				At !== void 0 &&
				At.REACT_APP_SC_DISABLE_SPEEDY !== void 0 &&
				At.REACT_APP_SC_DISABLE_SPEEDY !== ""
			? At.REACT_APP_SC_DISABLE_SPEEDY !== "false" &&
				At.REACT_APP_SC_DISABLE_SPEEDY
			: typeof process < "u" &&
				At !== void 0 &&
				At.SC_DISABLE_SPEEDY !== void 0 &&
				At.SC_DISABLE_SPEEDY !== "" &&
				At.SC_DISABLE_SPEEDY !== "false" &&
				At.SC_DISABLE_SPEEDY),
	_a = Object.freeze([]),
	li = Object.freeze({});
function XS(t, r, i) {
	return (
		i === void 0 && (i = li), (t.theme !== i.theme && t.theme) || r || i.theme
	);
}
var kv = new Set([
		"a",
		"abbr",
		"address",
		"area",
		"article",
		"aside",
		"audio",
		"b",
		"base",
		"bdi",
		"bdo",
		"big",
		"blockquote",
		"body",
		"br",
		"button",
		"canvas",
		"caption",
		"cite",
		"code",
		"col",
		"colgroup",
		"data",
		"datalist",
		"dd",
		"del",
		"details",
		"dfn",
		"dialog",
		"div",
		"dl",
		"dt",
		"em",
		"embed",
		"fieldset",
		"figcaption",
		"figure",
		"footer",
		"form",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"header",
		"hgroup",
		"hr",
		"html",
		"i",
		"iframe",
		"img",
		"input",
		"ins",
		"kbd",
		"keygen",
		"label",
		"legend",
		"li",
		"link",
		"main",
		"map",
		"mark",
		"menu",
		"menuitem",
		"meta",
		"meter",
		"nav",
		"noscript",
		"object",
		"ol",
		"optgroup",
		"option",
		"output",
		"p",
		"param",
		"picture",
		"pre",
		"progress",
		"q",
		"rp",
		"rt",
		"ruby",
		"s",
		"samp",
		"script",
		"section",
		"select",
		"small",
		"source",
		"span",
		"strong",
		"style",
		"sub",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"textarea",
		"tfoot",
		"th",
		"thead",
		"time",
		"tr",
		"track",
		"u",
		"ul",
		"use",
		"var",
		"video",
		"wbr",
		"circle",
		"clipPath",
		"defs",
		"ellipse",
		"foreignObject",
		"g",
		"image",
		"line",
		"linearGradient",
		"marker",
		"mask",
		"path",
		"pattern",
		"polygon",
		"polyline",
		"radialGradient",
		"rect",
		"stop",
		"svg",
		"text",
		"tspan",
	]),
	ZS = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,
	JS = /(^-|-$)/g;
function gm(t) {
	return t.replace(ZS, "-").replace(JS, "");
}
var eT = /(a)(d)/gi,
	Ks = 52,
	vm = function (t) {
		return String.fromCharCode(t + (t > 25 ? 39 : 97));
	};
function kc(t) {
	var r,
		i = "";
	for (r = Math.abs(t); r > Ks; r = (r / Ks) | 0) i = vm(r % Ks) + i;
	return (vm(r % Ks) + i).replace(eT, "$1-$2");
}
var Yu,
	Cv = 5381,
	Gr = function (t, r) {
		for (var i = r.length; i; ) t = (33 * t) ^ r.charCodeAt(--i);
		return t;
	},
	Ev = function (t) {
		return Gr(Cv, t);
	};
function tT(t) {
	return kc(Ev(t) >>> 0);
}
function nT(t) {
	return t.displayName || t.name || "Component";
}
function Qu(t) {
	return typeof t == "string" && !0;
}
var Pv = typeof Symbol == "function" && Symbol.for,
	Av = Pv ? Symbol.for("react.memo") : 60115,
	rT = Pv ? Symbol.for("react.forward_ref") : 60112,
	iT = {
		childContextTypes: !0,
		contextType: !0,
		contextTypes: !0,
		defaultProps: !0,
		displayName: !0,
		getDefaultProps: !0,
		getDerivedStateFromError: !0,
		getDerivedStateFromProps: !0,
		mixins: !0,
		propTypes: !0,
		type: !0,
	},
	oT = {
		name: !0,
		length: !0,
		prototype: !0,
		caller: !0,
		callee: !0,
		arguments: !0,
		arity: !0,
	},
	bv = {
		$$typeof: !0,
		compare: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
		type: !0,
	},
	sT =
		(((Yu = {})[rT] = {
			$$typeof: !0,
			render: !0,
			defaultProps: !0,
			displayName: !0,
			propTypes: !0,
		}),
		(Yu[Av] = bv),
		Yu);
function ym(t) {
	return ("type" in (r = t) && r.type.$$typeof) === Av
		? bv
		: "$$typeof" in t
			? sT[t.$$typeof]
			: iT;
	var r;
}
var aT = Object.defineProperty,
	lT = Object.getOwnPropertyNames,
	wm = Object.getOwnPropertySymbols,
	uT = Object.getOwnPropertyDescriptor,
	cT = Object.getPrototypeOf,
	xm = Object.prototype;
function Rv(t, r, i) {
	if (typeof r != "string") {
		if (xm) {
			var s = cT(r);
			s && s !== xm && Rv(t, s, i);
		}
		var l = lT(r);
		wm && (l = l.concat(wm(r)));
		for (var u = ym(t), c = ym(r), d = 0; d < l.length; ++d) {
			var h = l[d];
			if (!(h in oT || (i && i[h]) || (c && h in c) || (u && h in u))) {
				var m = uT(r, h);
				try {
					aT(t, h, m);
				} catch {}
			}
		}
	}
	return t;
}
function ui(t) {
	return typeof t == "function";
}
function Qc(t) {
	return typeof t == "object" && "styledComponentId" in t;
}
function hr(t, r) {
	return t && r ? "".concat(t, " ").concat(r) : t || r || "";
}
function Sm(t, r) {
	if (t.length === 0) return "";
	for (var i = t[0], s = 1; s < t.length; s++) i += t[s];
	return i;
}
function So(t) {
	return (
		t !== null &&
		typeof t == "object" &&
		t.constructor.name === Object.name &&
		!("props" in t && t.$$typeof)
	);
}
function Cc(t, r, i) {
	if ((i === void 0 && (i = !1), !i && !So(t) && !Array.isArray(t))) return r;
	if (Array.isArray(r))
		for (var s = 0; s < r.length; s++) t[s] = Cc(t[s], r[s]);
	else if (So(r)) for (var s in r) t[s] = Cc(t[s], r[s]);
	return t;
}
function Xc(t, r) {
	Object.defineProperty(t, "toString", { value: r });
}
function Ro(t) {
	for (var r = [], i = 1; i < arguments.length; i++) r[i - 1] = arguments[i];
	return new Error(
		"An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#"
			.concat(t, " for more information.")
			.concat(r.length > 0 ? " Args: ".concat(r.join(", ")) : ""),
	);
}
var fT = (function () {
		function t(r) {
			(this.groupSizes = new Uint32Array(512)),
				(this.length = 512),
				(this.tag = r);
		}
		return (
			(t.prototype.indexOfGroup = function (r) {
				for (var i = 0, s = 0; s < r; s++) i += this.groupSizes[s];
				return i;
			}),
			(t.prototype.insertRules = function (r, i) {
				if (r >= this.groupSizes.length) {
					for (var s = this.groupSizes, l = s.length, u = l; r >= u; )
						if ((u <<= 1) < 0) throw Ro(16, "".concat(r));
					(this.groupSizes = new Uint32Array(u)),
						this.groupSizes.set(s),
						(this.length = u);
					for (var c = l; c < u; c++) this.groupSizes[c] = 0;
				}
				for (
					var d = this.indexOfGroup(r + 1), h = ((c = 0), i.length);
					c < h;
					c++
				)
					this.tag.insertRule(d, i[c]) && (this.groupSizes[r]++, d++);
			}),
			(t.prototype.clearGroup = function (r) {
				if (r < this.length) {
					var i = this.groupSizes[r],
						s = this.indexOfGroup(r),
						l = s + i;
					this.groupSizes[r] = 0;
					for (var u = s; u < l; u++) this.tag.deleteRule(s);
				}
			}),
			(t.prototype.getGroup = function (r) {
				var i = "";
				if (r >= this.length || this.groupSizes[r] === 0) return i;
				for (
					var s = this.groupSizes[r],
						l = this.indexOfGroup(r),
						u = l + s,
						c = l;
					c < u;
					c++
				)
					i += "".concat(this.tag.getRule(c)).concat(Yc);
				return i;
			}),
			t
		);
	})(),
	ta = new Map(),
	pa = new Map(),
	na = 1,
	qs = function (t) {
		if (ta.has(t)) return ta.get(t);
		for (; pa.has(na); ) na++;
		var r = na++;
		return ta.set(t, r), pa.set(r, t), r;
	},
	dT = function (t, r) {
		(na = r + 1), ta.set(t, r), pa.set(r, t);
	},
	hT = "style[".concat(ai, "][").concat(Tv, '="').concat(ja, '"]'),
	pT = new RegExp(
		"^".concat(ai, '\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),
	),
	mT = function (t, r, i) {
		for (var s, l = i.split(","), u = 0, c = l.length; u < c; u++)
			(s = l[u]) && t.registerName(r, s);
	},
	gT = function (t, r) {
		for (
			var i,
				s = ((i = r.textContent) !== null && i !== void 0 ? i : "").split(Yc),
				l = [],
				u = 0,
				c = s.length;
			u < c;
			u++
		) {
			var d = s[u].trim();
			if (d) {
				var h = d.match(pT);
				if (h) {
					var m = 0 | parseInt(h[1], 10),
						g = h[2];
					m !== 0 && (dT(g, m), mT(t, g, h[3]), t.getTag().insertRules(m, l)),
						(l.length = 0);
				} else l.push(d);
			}
		}
	},
	Tm = function (t) {
		for (
			var r = document.querySelectorAll(hT), i = 0, s = r.length;
			i < s;
			i++
		) {
			var l = r[i];
			l &&
				l.getAttribute(ai) !== Sv &&
				(gT(t, l), l.parentNode && l.parentNode.removeChild(l));
		}
	};
function vT() {
	return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : null;
}
var jv = function (t) {
		var r = document.head,
			i = t || r,
			s = document.createElement("style"),
			l = (function (d) {
				var h = Array.from(d.querySelectorAll("style[".concat(ai, "]")));
				return h[h.length - 1];
			})(i),
			u = l !== void 0 ? l.nextSibling : null;
		s.setAttribute(ai, Sv), s.setAttribute(Tv, ja);
		var c = vT();
		return c && s.setAttribute("nonce", c), i.insertBefore(s, u), s;
	},
	yT = (function () {
		function t(r) {
			(this.element = jv(r)),
				this.element.appendChild(document.createTextNode("")),
				(this.sheet = (function (i) {
					if (i.sheet) return i.sheet;
					for (var s = document.styleSheets, l = 0, u = s.length; l < u; l++) {
						var c = s[l];
						if (c.ownerNode === i) return c;
					}
					throw Ro(17);
				})(this.element)),
				(this.length = 0);
		}
		return (
			(t.prototype.insertRule = function (r, i) {
				try {
					return this.sheet.insertRule(i, r), this.length++, !0;
				} catch {
					return !1;
				}
			}),
			(t.prototype.deleteRule = function (r) {
				this.sheet.deleteRule(r), this.length--;
			}),
			(t.prototype.getRule = function (r) {
				var i = this.sheet.cssRules[r];
				return i && i.cssText ? i.cssText : "";
			}),
			t
		);
	})(),
	wT = (function () {
		function t(r) {
			(this.element = jv(r)),
				(this.nodes = this.element.childNodes),
				(this.length = 0);
		}
		return (
			(t.prototype.insertRule = function (r, i) {
				if (r <= this.length && r >= 0) {
					var s = document.createTextNode(i);
					return (
						this.element.insertBefore(s, this.nodes[r] || null),
						this.length++,
						!0
					);
				}
				return !1;
			}),
			(t.prototype.deleteRule = function (r) {
				this.element.removeChild(this.nodes[r]), this.length--;
			}),
			(t.prototype.getRule = function (r) {
				return r < this.length ? this.nodes[r].textContent : "";
			}),
			t
		);
	})(),
	xT = (function () {
		function t(r) {
			(this.rules = []), (this.length = 0);
		}
		return (
			(t.prototype.insertRule = function (r, i) {
				return (
					r <= this.length && (this.rules.splice(r, 0, i), this.length++, !0)
				);
			}),
			(t.prototype.deleteRule = function (r) {
				this.rules.splice(r, 1), this.length--;
			}),
			(t.prototype.getRule = function (r) {
				return r < this.length ? this.rules[r] : "";
			}),
			t
		);
	})(),
	km = ha,
	ST = { isServer: !ha, useCSSOMInjection: !QS },
	_v = (function () {
		function t(r, i, s) {
			r === void 0 && (r = li), i === void 0 && (i = {});
			var l = this;
			(this.options = St(St({}, ST), r)),
				(this.gs = i),
				(this.names = new Map(s)),
				(this.server = !!r.isServer),
				!this.server && ha && km && ((km = !1), Tm(this)),
				Xc(this, function () {
					return (function (u) {
						for (
							var c = u.getTag(),
								d = c.length,
								h = "",
								m = function (y) {
									var w = (function (_) {
										return pa.get(_);
									})(y);
									if (w === void 0) return "continue";
									var S = u.names.get(w),
										b = c.getGroup(y);
									if (S === void 0 || !S.size || b.length === 0)
										return "continue";
									var A = ""
											.concat(ai, ".g")
											.concat(y, '[id="')
											.concat(w, '"]'),
										P = "";
									S !== void 0 &&
										S.forEach(function (_) {
											_.length > 0 && (P += "".concat(_, ","));
										}),
										(h += ""
											.concat(b)
											.concat(A, '{content:"')
											.concat(P, '"}')
											.concat(Yc));
								},
								g = 0;
							g < d;
							g++
						)
							m(g);
						return h;
					})(l);
				});
		}
		return (
			(t.registerId = function (r) {
				return qs(r);
			}),
			(t.prototype.rehydrate = function () {
				!this.server && ha && Tm(this);
			}),
			(t.prototype.reconstructWithOptions = function (r, i) {
				return (
					i === void 0 && (i = !0),
					new t(
						St(St({}, this.options), r),
						this.gs,
						(i && this.names) || void 0,
					)
				);
			}),
			(t.prototype.allocateGSInstance = function (r) {
				return (this.gs[r] = (this.gs[r] || 0) + 1);
			}),
			(t.prototype.getTag = function () {
				return (
					this.tag ||
					(this.tag =
						((r = (function (i) {
							var s = i.useCSSOMInjection,
								l = i.target;
							return i.isServer ? new xT(l) : s ? new yT(l) : new wT(l);
						})(this.options)),
						new fT(r)))
				);
				var r;
			}),
			(t.prototype.hasNameForId = function (r, i) {
				return this.names.has(r) && this.names.get(r).has(i);
			}),
			(t.prototype.registerName = function (r, i) {
				if ((qs(r), this.names.has(r))) this.names.get(r).add(i);
				else {
					var s = new Set();
					s.add(i), this.names.set(r, s);
				}
			}),
			(t.prototype.insertRules = function (r, i, s) {
				this.registerName(r, i), this.getTag().insertRules(qs(r), s);
			}),
			(t.prototype.clearNames = function (r) {
				this.names.has(r) && this.names.get(r).clear();
			}),
			(t.prototype.clearRules = function (r) {
				this.getTag().clearGroup(qs(r)), this.clearNames(r);
			}),
			(t.prototype.clearTag = function () {
				this.tag = void 0;
			}),
			t
		);
	})(),
	TT = /&/g,
	kT = /^\s*\/\/.*$/gm;
function Ov(t, r) {
	return t.map(function (i) {
		return (
			i.type === "rule" &&
				((i.value = "".concat(r, " ").concat(i.value)),
				(i.value = i.value.replaceAll(",", ",".concat(r, " "))),
				(i.props = i.props.map(function (s) {
					return "".concat(r, " ").concat(s);
				}))),
			Array.isArray(i.children) &&
				i.type !== "@keyframes" &&
				(i.children = Ov(i.children, r)),
			i
		);
	});
}
function CT(t) {
	var r,
		i,
		s,
		l = li,
		u = l.options,
		c = u === void 0 ? li : u,
		d = l.plugins,
		h = d === void 0 ? _a : d,
		m = function (w, S, b) {
			return b.startsWith(i) && b.endsWith(i) && b.replaceAll(i, "").length > 0
				? ".".concat(r)
				: w;
		},
		g = h.slice();
	g.push(function (w) {
		w.type === Pa &&
			w.value.includes("&") &&
			(w.props[0] = w.props[0].replace(TT, i).replace(s, m));
	}),
		c.prefix && g.push(GS),
		g.push(WS);
	var y = function (w, S, b, A) {
		S === void 0 && (S = ""),
			b === void 0 && (b = ""),
			A === void 0 && (A = "&"),
			(r = A),
			(i = S),
			(s = new RegExp("\\".concat(i, "\\b"), "g"));
		var P = w.replace(kT, ""),
			_ = US(b || S ? "".concat(b, " ").concat(S, " { ").concat(P, " }") : P);
		c.namespace && (_ = Ov(_, c.namespace));
		var M = [];
		return (
			da(
				_,
				KS(
					g.concat(
						qS(function (I) {
							return M.push(I);
						}),
					),
				),
			),
			M
		);
	};
	return (
		(y.hash = h.length
			? h
					.reduce(function (w, S) {
						return S.name || Ro(15), Gr(w, S.name);
					}, Cv)
					.toString()
			: ""),
		y
	);
}
var ET = new _v(),
	Ec = CT(),
	Mv = Ke.createContext({
		shouldForwardProp: void 0,
		styleSheet: ET,
		stylis: Ec,
	});
Mv.Consumer;
Ke.createContext(void 0);
function Cm() {
	return D.useContext(Mv);
}
var PT = (function () {
		function t(r, i) {
			var s = this;
			(this.inject = function (l, u) {
				u === void 0 && (u = Ec);
				var c = s.name + u.hash;
				l.hasNameForId(s.id, c) ||
					l.insertRules(s.id, c, u(s.rules, c, "@keyframes"));
			}),
				(this.name = r),
				(this.id = "sc-keyframes-".concat(r)),
				(this.rules = i),
				Xc(this, function () {
					throw Ro(12, String(s.name));
				});
		}
		return (
			(t.prototype.getName = function (r) {
				return r === void 0 && (r = Ec), this.name + r.hash;
			}),
			t
		);
	})(),
	AT = function (t) {
		return t >= "A" && t <= "Z";
	};
function Em(t) {
	for (var r = "", i = 0; i < t.length; i++) {
		var s = t[i];
		if (i === 1 && s === "-" && t[0] === "-") return t;
		AT(s) ? (r += "-" + s.toLowerCase()) : (r += s);
	}
	return r.startsWith("ms-") ? "-" + r : r;
}
var Dv = function (t) {
		return t == null || t === !1 || t === "";
	},
	Lv = function (t) {
		var r,
			i,
			s = [];
		for (var l in t) {
			var u = t[l];
			t.hasOwnProperty(l) &&
				!Dv(u) &&
				((Array.isArray(u) && u.isCss) || ui(u)
					? s.push("".concat(Em(l), ":"), u, ";")
					: So(u)
						? s.push.apply(
								s,
								fa(fa(["".concat(l, " {")], Lv(u), !1), ["}"], !1),
							)
						: s.push(
								""
									.concat(Em(l), ": ")
									.concat(
										((r = l),
										(i = u) == null || typeof i == "boolean" || i === ""
											? ""
											: typeof i != "number" ||
													i === 0 ||
													r in YS ||
													r.startsWith("--")
												? String(i).trim()
												: "".concat(i, "px")),
										";",
									),
							));
		}
		return s;
	};
function vr(t, r, i, s) {
	if (Dv(t)) return [];
	if (Qc(t)) return [".".concat(t.styledComponentId)];
	if (ui(t)) {
		if (!ui((u = t)) || (u.prototype && u.prototype.isReactComponent) || !r)
			return [t];
		var l = t(r);
		return vr(l, r, i, s);
	}
	var u;
	return t instanceof PT
		? i
			? (t.inject(i, s), [t.getName(s)])
			: [t]
		: So(t)
			? Lv(t)
			: Array.isArray(t)
				? Array.prototype.concat.apply(
						_a,
						t.map(function (c) {
							return vr(c, r, i, s);
						}),
					)
				: [t.toString()];
}
function bT(t) {
	for (var r = 0; r < t.length; r += 1) {
		var i = t[r];
		if (ui(i) && !Qc(i)) return !1;
	}
	return !0;
}
var RT = Ev(ja),
	jT = (function () {
		function t(r, i, s) {
			(this.rules = r),
				(this.staticRulesId = ""),
				(this.isStatic = (s === void 0 || s.isStatic) && bT(r)),
				(this.componentId = i),
				(this.baseHash = Gr(RT, i)),
				(this.baseStyle = s),
				_v.registerId(i);
		}
		return (
			(t.prototype.generateAndInjectStyles = function (r, i, s) {
				var l = this.baseStyle
					? this.baseStyle.generateAndInjectStyles(r, i, s)
					: "";
				if (this.isStatic && !s.hash)
					if (
						this.staticRulesId &&
						i.hasNameForId(this.componentId, this.staticRulesId)
					)
						l = hr(l, this.staticRulesId);
					else {
						var u = Sm(vr(this.rules, r, i, s)),
							c = kc(Gr(this.baseHash, u) >>> 0);
						if (!i.hasNameForId(this.componentId, c)) {
							var d = s(u, ".".concat(c), void 0, this.componentId);
							i.insertRules(this.componentId, c, d);
						}
						(l = hr(l, c)), (this.staticRulesId = c);
					}
				else {
					for (
						var h = Gr(this.baseHash, s.hash), m = "", g = 0;
						g < this.rules.length;
						g++
					) {
						var y = this.rules[g];
						if (typeof y == "string") m += y;
						else if (y) {
							var w = Sm(vr(y, r, i, s));
							(h = Gr(h, w + g)), (m += w);
						}
					}
					if (m) {
						var S = kc(h >>> 0);
						i.hasNameForId(this.componentId, S) ||
							i.insertRules(
								this.componentId,
								S,
								s(m, ".".concat(S), void 0, this.componentId),
							),
							(l = hr(l, S));
					}
				}
				return l;
			}),
			t
		);
	})(),
	Iv = Ke.createContext(void 0);
Iv.Consumer;
var Xu = {};
function _T(t, r, i) {
	var s = Qc(t),
		l = t,
		u = !Qu(t),
		c = r.attrs,
		d = c === void 0 ? _a : c,
		h = r.componentId,
		m =
			h === void 0
				? (function (H, $) {
						var Y = typeof H != "string" ? "sc" : gm(H);
						Xu[Y] = (Xu[Y] || 0) + 1;
						var G = "".concat(Y, "-").concat(tT(ja + Y + Xu[Y]));
						return $ ? "".concat($, "-").concat(G) : G;
					})(r.displayName, r.parentComponentId)
				: h,
		g = r.displayName,
		y =
			g === void 0
				? (function (H) {
						return Qu(H) ? "styled.".concat(H) : "Styled(".concat(nT(H), ")");
					})(t)
				: g,
		w =
			r.displayName && r.componentId
				? "".concat(gm(r.displayName), "-").concat(r.componentId)
				: r.componentId || m,
		S = s && l.attrs ? l.attrs.concat(d).filter(Boolean) : d,
		b = r.shouldForwardProp;
	if (s && l.shouldForwardProp) {
		var A = l.shouldForwardProp;
		if (r.shouldForwardProp) {
			var P = r.shouldForwardProp;
			b = function (H, $) {
				return A(H, $) && P(H, $);
			};
		} else b = A;
	}
	var _ = new jT(i, w, s ? l.componentStyle : void 0);
	function M(H, $) {
		return (function (Y, G, Z) {
			var Ce = Y.attrs,
				Ae = Y.componentStyle,
				re = Y.defaultProps,
				ae = Y.foldedComponentIds,
				fe = Y.styledComponentId,
				B = Y.target,
				be = Ke.useContext(Iv),
				me = Cm(),
				te = Y.shouldForwardProp || me.shouldForwardProp,
				F = XS(G, be, re) || li,
				W = (function (he, ge, ke) {
					for (
						var we,
							Se = St(St({}, ge), { className: void 0, theme: ke }),
							Je = 0;
						Je < he.length;
						Je += 1
					) {
						var un = ui((we = he[Je])) ? we(Se) : we;
						for (var Ft in un)
							Se[Ft] =
								Ft === "className"
									? hr(Se[Ft], un[Ft])
									: Ft === "style"
										? St(St({}, Se[Ft]), un[Ft])
										: un[Ft];
					}
					return (
						ge.className && (Se.className = hr(Se.className, ge.className)), Se
					);
				})(Ce, G, F),
				q = W.as || B,
				E = {};
			for (var L in W)
				W[L] === void 0 ||
					L[0] === "$" ||
					L === "as" ||
					(L === "theme" && W.theme === F) ||
					(L === "forwardedAs"
						? (E.as = W.forwardedAs)
						: (te && !te(L, q)) || (E[L] = W[L]));
			var ie = (function (he, ge) {
					var ke = Cm(),
						we = he.generateAndInjectStyles(ge, ke.styleSheet, ke.stylis);
					return we;
				})(Ae, W),
				ce = hr(ae, fe);
			return (
				ie && (ce += " " + ie),
				W.className && (ce += " " + W.className),
				(E[Qu(q) && !kv.has(q) ? "class" : "className"] = ce),
				Z && (E.ref = Z),
				D.createElement(q, E)
			);
		})(I, H, $);
	}
	M.displayName = y;
	var I = Ke.forwardRef(M);
	return (
		(I.attrs = S),
		(I.componentStyle = _),
		(I.displayName = y),
		(I.shouldForwardProp = b),
		(I.foldedComponentIds = s
			? hr(l.foldedComponentIds, l.styledComponentId)
			: ""),
		(I.styledComponentId = w),
		(I.target = s ? l.target : t),
		Object.defineProperty(I, "defaultProps", {
			get: function () {
				return this._foldedDefaultProps;
			},
			set: function (H) {
				this._foldedDefaultProps = s
					? (function ($) {
							for (var Y = [], G = 1; G < arguments.length; G++)
								Y[G - 1] = arguments[G];
							for (var Z = 0, Ce = Y; Z < Ce.length; Z++) Cc($, Ce[Z], !0);
							return $;
						})({}, l.defaultProps, H)
					: H;
			},
		}),
		Xc(I, function () {
			return ".".concat(I.styledComponentId);
		}),
		u &&
			Rv(I, t, {
				attrs: !0,
				componentStyle: !0,
				displayName: !0,
				foldedComponentIds: !0,
				shouldForwardProp: !0,
				styledComponentId: !0,
				target: !0,
			}),
		I
	);
}
function Pm(t, r) {
	for (var i = [t[0]], s = 0, l = r.length; s < l; s += 1)
		i.push(r[s], t[s + 1]);
	return i;
}
var Am = function (t) {
	return Object.assign(t, { isCss: !0 });
};
function OT(t) {
	for (var r = [], i = 1; i < arguments.length; i++) r[i - 1] = arguments[i];
	if (ui(t) || So(t)) return Am(vr(Pm(_a, fa([t], r, !0))));
	var s = t;
	return r.length === 0 && s.length === 1 && typeof s[0] == "string"
		? vr(s)
		: Am(vr(Pm(s, r)));
}
function Pc(t, r, i) {
	if ((i === void 0 && (i = li), !r)) throw Ro(1, r);
	var s = function (l) {
		for (var u = [], c = 1; c < arguments.length; c++) u[c - 1] = arguments[c];
		return t(r, i, OT.apply(void 0, fa([l], u, !1)));
	};
	return (
		(s.attrs = function (l) {
			return Pc(
				t,
				r,
				St(St({}, i), {
					attrs: Array.prototype.concat(i.attrs, l).filter(Boolean),
				}),
			);
		}),
		(s.withConfig = function (l) {
			return Pc(t, r, St(St({}, i), l));
		}),
		s
	);
}
var Nv = function (t) {
		return Pc(_T, t);
	},
	ye = Nv;
kv.forEach(function (t) {
	ye[t] = Nv(t);
});
const Vv = D.createContext({});
function zv(t) {
	const r = D.useRef(null);
	return r.current === null && (r.current = t()), r.current;
}
const Zc = D.createContext(null),
	Fv = D.createContext({
		transformPagePoint: (t) => t,
		isStatic: !1,
		reducedMotion: "never",
	});
function MT(t = !0) {
	const r = D.useContext(Zc);
	if (r === null) return [!0, null];
	const { isPresent: i, onExitComplete: s, register: l } = r,
		u = D.useId();
	D.useEffect(() => {
		t && l(u);
	}, [t]);
	const c = D.useCallback(() => t && s && s(u), [u, s, t]);
	return !i && s ? [!1, c] : [!0];
}
const Jc = typeof window < "u",
	$v = Jc ? D.useLayoutEffect : D.useEffect,
	bt = (t) => t;
let Bv = bt;
function ef(t) {
	let r;
	return () => (r === void 0 && (r = t()), r);
}
const ci = (t, r, i) => {
		const s = r - t;
		return s === 0 ? 1 : (i - t) / s;
	},
	xn = (t) => t * 1e3,
	Sn = (t) => t / 1e3,
	DT = { useManualTiming: !1 };
function LT(t) {
	let r = new Set(),
		i = new Set(),
		s = !1,
		l = !1;
	const u = new WeakSet();
	let c = { delta: 0, timestamp: 0, isProcessing: !1 };
	function d(m) {
		u.has(m) && (h.schedule(m), t()), m(c);
	}
	const h = {
		schedule: (m, g = !1, y = !1) => {
			const S = y && s ? r : i;
			return g && u.add(m), S.has(m) || S.add(m), m;
		},
		cancel: (m) => {
			i.delete(m), u.delete(m);
		},
		process: (m) => {
			if (((c = m), s)) {
				l = !0;
				return;
			}
			(s = !0),
				([r, i] = [i, r]),
				r.forEach(d),
				r.clear(),
				(s = !1),
				l && ((l = !1), h.process(m));
		},
	};
	return h;
}
const Gs = [
		"read",
		"resolveKeyframes",
		"update",
		"preRender",
		"render",
		"postRender",
	],
	IT = 40;
function Uv(t, r) {
	let i = !1,
		s = !0;
	const l = { delta: 0, timestamp: 0, isProcessing: !1 },
		u = () => (i = !0),
		c = Gs.reduce((_, M) => ((_[M] = LT(u)), _), {}),
		{
			read: d,
			resolveKeyframes: h,
			update: m,
			preRender: g,
			render: y,
			postRender: w,
		} = c,
		S = () => {
			const _ = performance.now();
			(i = !1),
				(l.delta = s ? 1e3 / 60 : Math.max(Math.min(_ - l.timestamp, IT), 1)),
				(l.timestamp = _),
				(l.isProcessing = !0),
				d.process(l),
				h.process(l),
				m.process(l),
				g.process(l),
				y.process(l),
				w.process(l),
				(l.isProcessing = !1),
				i && r && ((s = !1), t(S));
		},
		b = () => {
			(i = !0), (s = !0), l.isProcessing || t(S);
		};
	return {
		schedule: Gs.reduce((_, M) => {
			const I = c[M];
			return (_[M] = (H, $ = !1, Y = !1) => (i || b(), I.schedule(H, $, Y))), _;
		}, {}),
		cancel: (_) => {
			for (let M = 0; M < Gs.length; M++) c[Gs[M]].cancel(_);
		},
		state: l,
		steps: c,
	};
}
const {
		schedule: Me,
		cancel: qn,
		state: nt,
		steps: Zu,
	} = Uv(typeof requestAnimationFrame < "u" ? requestAnimationFrame : bt, !0),
	Hv = D.createContext({ strict: !1 }),
	bm = {
		animation: [
			"animate",
			"variants",
			"whileHover",
			"whileTap",
			"exit",
			"whileInView",
			"whileFocus",
			"whileDrag",
		],
		exit: ["exit"],
		drag: ["drag", "dragControls"],
		focus: ["whileFocus"],
		hover: ["whileHover", "onHoverStart", "onHoverEnd"],
		tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
		pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
		inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
		layout: ["layout", "layoutId"],
	},
	fi = {};
for (const t in bm) fi[t] = { isEnabled: (r) => bm[t].some((i) => !!r[i]) };
function NT(t) {
	for (const r in t) fi[r] = { ...fi[r], ...t[r] };
}
const VT = new Set([
	"animate",
	"exit",
	"variants",
	"initial",
	"style",
	"values",
	"variants",
	"transition",
	"transformTemplate",
	"custom",
	"inherit",
	"onBeforeLayoutMeasure",
	"onAnimationStart",
	"onAnimationComplete",
	"onUpdate",
	"onDragStart",
	"onDrag",
	"onDragEnd",
	"onMeasureDragConstraints",
	"onDirectionLock",
	"onDragTransitionEnd",
	"_dragX",
	"_dragY",
	"onHoverStart",
	"onHoverEnd",
	"onViewportEnter",
	"onViewportLeave",
	"globalTapTarget",
	"ignoreStrict",
	"viewport",
]);
function ma(t) {
	return (
		t.startsWith("while") ||
		(t.startsWith("drag") && t !== "draggable") ||
		t.startsWith("layout") ||
		t.startsWith("onTap") ||
		t.startsWith("onPan") ||
		t.startsWith("onLayout") ||
		VT.has(t)
	);
}
let Wv = (t) => !ma(t);
function zT(t) {
	t && (Wv = (r) => (r.startsWith("on") ? !ma(r) : t(r)));
}
try {
	zT(require("@emotion/is-prop-valid").default);
} catch {}
function FT(t, r, i) {
	const s = {};
	for (const l in t)
		(l === "values" && typeof t.values == "object") ||
			((Wv(l) ||
				(i === !0 && ma(l)) ||
				(!r && !ma(l)) ||
				(t.draggable && l.startsWith("onDrag"))) &&
				(s[l] = t[l]));
	return s;
}
function $T(t) {
	if (typeof Proxy > "u") return t;
	const r = new Map(),
		i = (...s) => t(...s);
	return new Proxy(i, {
		get: (s, l) =>
			l === "create" ? t : (r.has(l) || r.set(l, t(l)), r.get(l)),
	});
}
const Oa = D.createContext({});
function To(t) {
	return typeof t == "string" || Array.isArray(t);
}
function Ma(t) {
	return t !== null && typeof t == "object" && typeof t.start == "function";
}
const tf = [
		"animate",
		"whileInView",
		"whileFocus",
		"whileHover",
		"whileTap",
		"whileDrag",
		"exit",
	],
	nf = ["initial", ...tf];
function Da(t) {
	return Ma(t.animate) || nf.some((r) => To(t[r]));
}
function Kv(t) {
	return !!(Da(t) || t.variants);
}
function BT(t, r) {
	if (Da(t)) {
		const { initial: i, animate: s } = t;
		return {
			initial: i === !1 || To(i) ? i : void 0,
			animate: To(s) ? s : void 0,
		};
	}
	return t.inherit !== !1 ? r : {};
}
function UT(t) {
	const { initial: r, animate: i } = BT(t, D.useContext(Oa));
	return D.useMemo(() => ({ initial: r, animate: i }), [Rm(r), Rm(i)]);
}
function Rm(t) {
	return Array.isArray(t) ? t.join(" ") : t;
}
const HT = Symbol.for("motionComponentSymbol");
function Yr(t) {
	return (
		t &&
		typeof t == "object" &&
		Object.prototype.hasOwnProperty.call(t, "current")
	);
}
function WT(t, r, i) {
	return D.useCallback(
		(s) => {
			s && t.onMount && t.onMount(s),
				r && (s ? r.mount(s) : r.unmount()),
				i && (typeof i == "function" ? i(s) : Yr(i) && (i.current = s));
		},
		[r],
	);
}
const rf = (t) => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
	KT = "framerAppearId",
	qv = "data-" + rf(KT),
	{ schedule: of } = Uv(queueMicrotask, !1),
	Gv = D.createContext({});
function qT(t, r, i, s, l) {
	var u, c;
	const { visualElement: d } = D.useContext(Oa),
		h = D.useContext(Hv),
		m = D.useContext(Zc),
		g = D.useContext(Fv).reducedMotion,
		y = D.useRef(null);
	(s = s || h.renderer),
		!y.current &&
			s &&
			(y.current = s(t, {
				visualState: r,
				parent: d,
				props: i,
				presenceContext: m,
				blockInitialAnimation: m ? m.initial === !1 : !1,
				reducedMotionConfig: g,
			}));
	const w = y.current,
		S = D.useContext(Gv);
	w &&
		!w.projection &&
		l &&
		(w.type === "html" || w.type === "svg") &&
		GT(y.current, i, l, S);
	const b = D.useRef(!1);
	D.useInsertionEffect(() => {
		w && b.current && w.update(i, m);
	});
	const A = i[qv],
		P = D.useRef(
			!!A &&
				!(
					!((u = window.MotionHandoffIsComplete) === null || u === void 0) &&
					u.call(window, A)
				) &&
				((c = window.MotionHasOptimisedAnimation) === null || c === void 0
					? void 0
					: c.call(window, A)),
		);
	return (
		$v(() => {
			w &&
				((b.current = !0),
				(window.MotionIsMounted = !0),
				w.updateFeatures(),
				of.render(w.render),
				P.current && w.animationState && w.animationState.animateChanges());
		}),
		D.useEffect(() => {
			w &&
				(!P.current && w.animationState && w.animationState.animateChanges(),
				P.current &&
					(queueMicrotask(() => {
						var _;
						(_ = window.MotionHandoffMarkAsComplete) === null ||
							_ === void 0 ||
							_.call(window, A);
					}),
					(P.current = !1)));
		}),
		w
	);
}
function GT(t, r, i, s) {
	const {
		layoutId: l,
		layout: u,
		drag: c,
		dragConstraints: d,
		layoutScroll: h,
		layoutRoot: m,
	} = r;
	(t.projection = new i(
		t.latestValues,
		r["data-framer-portal-id"] ? void 0 : Yv(t.parent),
	)),
		t.projection.setOptions({
			layoutId: l,
			layout: u,
			alwaysMeasureLayout: !!c || (d && Yr(d)),
			visualElement: t,
			animationType: typeof u == "string" ? u : "both",
			initialPromotionConfig: s,
			layoutScroll: h,
			layoutRoot: m,
		});
}
function Yv(t) {
	if (t) return t.options.allowProjection !== !1 ? t.projection : Yv(t.parent);
}
function YT({
	preloadedFeatures: t,
	createVisualElement: r,
	useRender: i,
	useVisualState: s,
	Component: l,
}) {
	var u, c;
	t && NT(t);
	function d(m, g) {
		let y;
		const w = { ...D.useContext(Fv), ...m, layoutId: QT(m) },
			{ isStatic: S } = w,
			b = UT(m),
			A = s(m, S);
		if (!S && Jc) {
			XT();
			const P = ZT(w);
			(y = P.MeasureLayout),
				(b.visualElement = qT(l, A, w, r, P.ProjectionNode));
		}
		return k.jsxs(Oa.Provider, {
			value: b,
			children: [
				y && b.visualElement
					? k.jsx(y, { visualElement: b.visualElement, ...w })
					: null,
				i(l, m, WT(A, b.visualElement, g), A, S, b.visualElement),
			],
		});
	}
	d.displayName = `motion.${typeof l == "string" ? l : `create(${(c = (u = l.displayName) !== null && u !== void 0 ? u : l.name) !== null && c !== void 0 ? c : ""})`}`;
	const h = D.forwardRef(d);
	return (h[HT] = l), h;
}
function QT({ layoutId: t }) {
	const r = D.useContext(Vv).id;
	return r && t !== void 0 ? r + "-" + t : t;
}
function XT(t, r) {
	D.useContext(Hv).strict;
}
function ZT(t) {
	const { drag: r, layout: i } = fi;
	if (!r && !i) return {};
	const s = { ...r, ...i };
	return {
		MeasureLayout:
			r?.isEnabled(t) || i?.isEnabled(t) ? s.MeasureLayout : void 0,
		ProjectionNode: s.ProjectionNode,
	};
}
const JT = [
	"animate",
	"circle",
	"defs",
	"desc",
	"ellipse",
	"g",
	"image",
	"line",
	"filter",
	"marker",
	"mask",
	"metadata",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"rect",
	"stop",
	"switch",
	"symbol",
	"svg",
	"text",
	"tspan",
	"use",
	"view",
];
function sf(t) {
	return typeof t != "string" || t.includes("-")
		? !1
		: !!(JT.indexOf(t) > -1 || /[A-Z]/u.test(t));
}
function jm(t) {
	const r = [{}, {}];
	return (
		t?.values.forEach((i, s) => {
			(r[0][s] = i.get()), (r[1][s] = i.getVelocity());
		}),
		r
	);
}
function af(t, r, i, s) {
	if (typeof r == "function") {
		const [l, u] = jm(s);
		r = r(i !== void 0 ? i : t.custom, l, u);
	}
	if (
		(typeof r == "string" && (r = t.variants && t.variants[r]),
		typeof r == "function")
	) {
		const [l, u] = jm(s);
		r = r(i !== void 0 ? i : t.custom, l, u);
	}
	return r;
}
const Ac = (t) => Array.isArray(t),
	ek = (t) => !!(t && typeof t == "object" && t.mix && t.toValue),
	tk = (t) => (Ac(t) ? t[t.length - 1] || 0 : t),
	ut = (t) => !!(t && t.getVelocity);
function ra(t) {
	const r = ut(t) ? t.get() : t;
	return ek(r) ? r.toValue() : r;
}
function nk(
	{ scrapeMotionValuesFromProps: t, createRenderState: r, onUpdate: i },
	s,
	l,
	u,
) {
	const c = { latestValues: rk(s, l, u, t), renderState: r() };
	return (
		i &&
			((c.onMount = (d) => i({ props: s, current: d, ...c })),
			(c.onUpdate = (d) => i(d))),
		c
	);
}
const Qv = (t) => (r, i) => {
	const s = D.useContext(Oa),
		l = D.useContext(Zc),
		u = () => nk(t, r, s, l);
	return i ? u() : zv(u);
};
function rk(t, r, i, s) {
	const l = {},
		u = s(t, {});
	for (const w in u) l[w] = ra(u[w]);
	let { initial: c, animate: d } = t;
	const h = Da(t),
		m = Kv(t);
	r &&
		m &&
		!h &&
		t.inherit !== !1 &&
		(c === void 0 && (c = r.initial), d === void 0 && (d = r.animate));
	let g = i ? i.initial === !1 : !1;
	g = g || c === !1;
	const y = g ? d : c;
	if (y && typeof y != "boolean" && !Ma(y)) {
		const w = Array.isArray(y) ? y : [y];
		for (let S = 0; S < w.length; S++) {
			const b = af(t, w[S]);
			if (b) {
				const { transitionEnd: A, transition: P, ..._ } = b;
				for (const M in _) {
					let I = _[M];
					if (Array.isArray(I)) {
						const H = g ? I.length - 1 : 0;
						I = I[H];
					}
					I !== null && (l[M] = I);
				}
				for (const M in A) l[M] = A[M];
			}
		}
	}
	return l;
}
const mi = [
		"transformPerspective",
		"x",
		"y",
		"z",
		"translateX",
		"translateY",
		"translateZ",
		"scale",
		"scaleX",
		"scaleY",
		"rotate",
		"rotateX",
		"rotateY",
		"rotateZ",
		"skew",
		"skewX",
		"skewY",
	],
	wr = new Set(mi),
	Xv = (t) => (r) => typeof r == "string" && r.startsWith(t),
	Zv = Xv("--"),
	ik = Xv("var(--"),
	lf = (t) => (ik(t) ? ok.test(t.split("/*")[0].trim()) : !1),
	ok =
		/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
	Jv = (t, r) => (r && typeof t == "number" ? r.transform(t) : t),
	Tn = (t, r, i) => (i > r ? r : i < t ? t : i),
	gi = {
		test: (t) => typeof t == "number",
		parse: parseFloat,
		transform: (t) => t,
	},
	ko = { ...gi, transform: (t) => Tn(0, 1, t) },
	Ys = { ...gi, default: 1 },
	jo = (t) => ({
		test: (r) =>
			typeof r == "string" && r.endsWith(t) && r.split(" ").length === 1,
		parse: parseFloat,
		transform: (r) => `${r}${t}`,
	}),
	Wn = jo("deg"),
	sn = jo("%"),
	le = jo("px"),
	sk = jo("vh"),
	ak = jo("vw"),
	_m = {
		...sn,
		parse: (t) => sn.parse(t) / 100,
		transform: (t) => sn.transform(t * 100),
	},
	lk = {
		borderWidth: le,
		borderTopWidth: le,
		borderRightWidth: le,
		borderBottomWidth: le,
		borderLeftWidth: le,
		borderRadius: le,
		radius: le,
		borderTopLeftRadius: le,
		borderTopRightRadius: le,
		borderBottomRightRadius: le,
		borderBottomLeftRadius: le,
		width: le,
		maxWidth: le,
		height: le,
		maxHeight: le,
		top: le,
		right: le,
		bottom: le,
		left: le,
		padding: le,
		paddingTop: le,
		paddingRight: le,
		paddingBottom: le,
		paddingLeft: le,
		margin: le,
		marginTop: le,
		marginRight: le,
		marginBottom: le,
		marginLeft: le,
		backgroundPositionX: le,
		backgroundPositionY: le,
	},
	uk = {
		rotate: Wn,
		rotateX: Wn,
		rotateY: Wn,
		rotateZ: Wn,
		scale: Ys,
		scaleX: Ys,
		scaleY: Ys,
		scaleZ: Ys,
		skew: Wn,
		skewX: Wn,
		skewY: Wn,
		distance: le,
		translateX: le,
		translateY: le,
		translateZ: le,
		x: le,
		y: le,
		z: le,
		perspective: le,
		transformPerspective: le,
		opacity: ko,
		originX: _m,
		originY: _m,
		originZ: le,
	},
	Om = { ...gi, transform: Math.round },
	uf = {
		...lk,
		...uk,
		zIndex: Om,
		size: le,
		fillOpacity: ko,
		strokeOpacity: ko,
		numOctaves: Om,
	},
	ck = {
		x: "translateX",
		y: "translateY",
		z: "translateZ",
		transformPerspective: "perspective",
	},
	fk = mi.length;
function dk(t, r, i) {
	let s = "",
		l = !0;
	for (let u = 0; u < fk; u++) {
		const c = mi[u],
			d = t[c];
		if (d === void 0) continue;
		let h = !0;
		if (
			(typeof d == "number"
				? (h = d === (c.startsWith("scale") ? 1 : 0))
				: (h = parseFloat(d) === 0),
			!h || i)
		) {
			const m = Jv(d, uf[c]);
			if (!h) {
				l = !1;
				const g = ck[c] || c;
				s += `${g}(${m}) `;
			}
			i && (r[c] = m);
		}
	}
	return (s = s.trim()), i ? (s = i(r, l ? "" : s)) : l && (s = "none"), s;
}
function cf(t, r, i) {
	const { style: s, vars: l, transformOrigin: u } = t;
	let c = !1,
		d = !1;
	for (const h in r) {
		const m = r[h];
		if (wr.has(h)) {
			c = !0;
			continue;
		} else if (Zv(h)) {
			l[h] = m;
			continue;
		} else {
			const g = Jv(m, uf[h]);
			h.startsWith("origin") ? ((d = !0), (u[h] = g)) : (s[h] = g);
		}
	}
	if (
		(r.transform ||
			(c || i
				? (s.transform = dk(r, t.transform, i))
				: s.transform && (s.transform = "none")),
		d)
	) {
		const { originX: h = "50%", originY: m = "50%", originZ: g = 0 } = u;
		s.transformOrigin = `${h} ${m} ${g}`;
	}
}
const hk = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
	pk = { offset: "strokeDashoffset", array: "strokeDasharray" };
function mk(t, r, i = 1, s = 0, l = !0) {
	t.pathLength = 1;
	const u = l ? hk : pk;
	t[u.offset] = le.transform(-s);
	const c = le.transform(r),
		d = le.transform(i);
	t[u.array] = `${c} ${d}`;
}
function Mm(t, r, i) {
	return typeof t == "string" ? t : le.transform(r + i * t);
}
function gk(t, r, i) {
	const s = Mm(r, t.x, t.width),
		l = Mm(i, t.y, t.height);
	return `${s} ${l}`;
}
function ff(
	t,
	{
		attrX: r,
		attrY: i,
		attrScale: s,
		originX: l,
		originY: u,
		pathLength: c,
		pathSpacing: d = 1,
		pathOffset: h = 0,
		...m
	},
	g,
	y,
) {
	if ((cf(t, m, y), g)) {
		t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
		return;
	}
	(t.attrs = t.style), (t.style = {});
	const { attrs: w, style: S, dimensions: b } = t;
	w.transform && (b && (S.transform = w.transform), delete w.transform),
		b &&
			(l !== void 0 || u !== void 0 || S.transform) &&
			(S.transformOrigin = gk(
				b,
				l !== void 0 ? l : 0.5,
				u !== void 0 ? u : 0.5,
			)),
		r !== void 0 && (w.x = r),
		i !== void 0 && (w.y = i),
		s !== void 0 && (w.scale = s),
		c !== void 0 && mk(w, c, d, h, !1);
}
const df = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }),
	ey = () => ({ ...df(), attrs: {} }),
	hf = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function ty(t, { style: r, vars: i }, s, l) {
	Object.assign(t.style, r, l && l.getProjectionStyles(s));
	for (const u in i) t.style.setProperty(u, i[u]);
}
const ny = new Set([
	"baseFrequency",
	"diffuseConstant",
	"kernelMatrix",
	"kernelUnitLength",
	"keySplines",
	"keyTimes",
	"limitingConeAngle",
	"markerHeight",
	"markerWidth",
	"numOctaves",
	"targetX",
	"targetY",
	"surfaceScale",
	"specularConstant",
	"specularExponent",
	"stdDeviation",
	"tableValues",
	"viewBox",
	"gradientTransform",
	"pathLength",
	"startOffset",
	"textLength",
	"lengthAdjust",
]);
function ry(t, r, i, s) {
	ty(t, r, void 0, s);
	for (const l in r.attrs) t.setAttribute(ny.has(l) ? l : rf(l), r.attrs[l]);
}
const ga = {};
function vk(t) {
	Object.assign(ga, t);
}
function iy(t, { layout: r, layoutId: i }) {
	return (
		wr.has(t) ||
		t.startsWith("origin") ||
		((r || i !== void 0) && (!!ga[t] || t === "opacity"))
	);
}
function pf(t, r, i) {
	var s;
	const { style: l } = t,
		u = {};
	for (const c in l)
		(ut(l[c]) ||
			(r.style && ut(r.style[c])) ||
			iy(c, t) ||
			((s = i?.getValue(c)) === null || s === void 0 ? void 0 : s.liveStyle) !==
				void 0) &&
			(u[c] = l[c]);
	return u;
}
function oy(t, r, i) {
	const s = pf(t, r, i);
	for (const l in t)
		if (ut(t[l]) || ut(r[l])) {
			const u =
				mi.indexOf(l) !== -1
					? "attr" + l.charAt(0).toUpperCase() + l.substring(1)
					: l;
			s[u] = t[l];
		}
	return s;
}
function yk(t, r) {
	try {
		r.dimensions =
			typeof t.getBBox == "function" ? t.getBBox() : t.getBoundingClientRect();
	} catch {
		r.dimensions = { x: 0, y: 0, width: 0, height: 0 };
	}
}
const Dm = ["x", "y", "width", "height", "cx", "cy", "r"],
	wk = {
		useVisualState: Qv({
			scrapeMotionValuesFromProps: oy,
			createRenderState: ey,
			onUpdate: ({
				props: t,
				prevProps: r,
				current: i,
				renderState: s,
				latestValues: l,
			}) => {
				if (!i) return;
				let u = !!t.drag;
				if (!u) {
					for (const d in l)
						if (wr.has(d)) {
							u = !0;
							break;
						}
				}
				if (!u) return;
				let c = !r;
				if (r)
					for (let d = 0; d < Dm.length; d++) {
						const h = Dm[d];
						t[h] !== r[h] && (c = !0);
					}
				c &&
					Me.read(() => {
						yk(i, s),
							Me.render(() => {
								ff(s, l, hf(i.tagName), t.transformTemplate), ry(i, s);
							});
					});
			},
		}),
	},
	xk = {
		useVisualState: Qv({
			scrapeMotionValuesFromProps: pf,
			createRenderState: df,
		}),
	};
function sy(t, r, i) {
	for (const s in r) !ut(r[s]) && !iy(s, i) && (t[s] = r[s]);
}
function Sk({ transformTemplate: t }, r) {
	return D.useMemo(() => {
		const i = df();
		return cf(i, r, t), Object.assign({}, i.vars, i.style);
	}, [r]);
}
function Tk(t, r) {
	const i = t.style || {},
		s = {};
	return sy(s, i, t), Object.assign(s, Sk(t, r)), s;
}
function kk(t, r) {
	const i = {},
		s = Tk(t, r);
	return (
		t.drag &&
			t.dragListener !== !1 &&
			((i.draggable = !1),
			(s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none"),
			(s.touchAction =
				t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`)),
		t.tabIndex === void 0 &&
			(t.onTap || t.onTapStart || t.whileTap) &&
			(i.tabIndex = 0),
		(i.style = s),
		i
	);
}
function Ck(t, r, i, s) {
	const l = D.useMemo(() => {
		const u = ey();
		return (
			ff(u, r, hf(s), t.transformTemplate),
			{ ...u.attrs, style: { ...u.style } }
		);
	}, [r]);
	if (t.style) {
		const u = {};
		sy(u, t.style, t), (l.style = { ...u, ...l.style });
	}
	return l;
}
function Ek(t = !1) {
	return (i, s, l, { latestValues: u }, c) => {
		const h = (sf(i) ? Ck : kk)(s, u, c, i),
			m = FT(s, typeof i == "string", t),
			g = i !== D.Fragment ? { ...m, ...h, ref: l } : {},
			{ children: y } = s,
			w = D.useMemo(() => (ut(y) ? y.get() : y), [y]);
		return D.createElement(i, { ...g, children: w });
	};
}
function Pk(t, r) {
	return function (s, { forwardMotionProps: l } = { forwardMotionProps: !1 }) {
		const c = {
			...(sf(s) ? wk : xk),
			preloadedFeatures: t,
			useRender: Ek(l),
			createVisualElement: r,
			Component: s,
		};
		return YT(c);
	};
}
function ay(t, r) {
	if (!Array.isArray(r)) return !1;
	const i = r.length;
	if (i !== t.length) return !1;
	for (let s = 0; s < i; s++) if (r[s] !== t[s]) return !1;
	return !0;
}
function La(t, r, i) {
	const s = t.getProps();
	return af(s, r, i !== void 0 ? i : s.custom, t);
}
const Ak = ef(() => window.ScrollTimeline !== void 0);
class bk {
	constructor(r) {
		(this.stop = () => this.runAll("stop")),
			(this.animations = r.filter(Boolean));
	}
	get finished() {
		return Promise.all(
			this.animations.map((r) => ("finished" in r ? r.finished : r)),
		);
	}
	getAll(r) {
		return this.animations[0][r];
	}
	setAll(r, i) {
		for (let s = 0; s < this.animations.length; s++) this.animations[s][r] = i;
	}
	attachTimeline(r, i) {
		const s = this.animations.map((l) => {
			if (Ak() && l.attachTimeline) return l.attachTimeline(r);
			if (typeof i == "function") return i(l);
		});
		return () => {
			s.forEach((l, u) => {
				l && l(), this.animations[u].stop();
			});
		};
	}
	get time() {
		return this.getAll("time");
	}
	set time(r) {
		this.setAll("time", r);
	}
	get speed() {
		return this.getAll("speed");
	}
	set speed(r) {
		this.setAll("speed", r);
	}
	get startTime() {
		return this.getAll("startTime");
	}
	get duration() {
		let r = 0;
		for (let i = 0; i < this.animations.length; i++)
			r = Math.max(r, this.animations[i].duration);
		return r;
	}
	runAll(r) {
		this.animations.forEach((i) => i[r]());
	}
	flatten() {
		this.runAll("flatten");
	}
	play() {
		this.runAll("play");
	}
	pause() {
		this.runAll("pause");
	}
	cancel() {
		this.runAll("cancel");
	}
	complete() {
		this.runAll("complete");
	}
}
class Rk extends bk {
	then(r, i) {
		return Promise.all(this.animations).then(r).catch(i);
	}
}
function mf(t, r) {
	return t ? t[r] || t.default || t : void 0;
}
const bc = 2e4;
function ly(t) {
	let r = 0;
	const i = 50;
	let s = t.next(r);
	for (; !s.done && r < bc; ) (r += i), (s = t.next(r));
	return r >= bc ? 1 / 0 : r;
}
function gf(t) {
	return typeof t == "function";
}
function Lm(t, r) {
	(t.timeline = r), (t.onfinish = null);
}
const vf = (t) => Array.isArray(t) && typeof t[0] == "number",
	jk = { linearEasing: void 0 };
function _k(t, r) {
	const i = ef(t);
	return () => {
		var s;
		return (s = jk[r]) !== null && s !== void 0 ? s : i();
	};
}
const va = _k(() => {
		try {
			document
				.createElement("div")
				.animate({ opacity: 0 }, { easing: "linear(0, 1)" });
		} catch {
			return !1;
		}
		return !0;
	}, "linearEasing"),
	uy = (t, r, i = 10) => {
		let s = "";
		const l = Math.max(Math.round(r / i), 2);
		for (let u = 0; u < l; u++) s += t(ci(0, l - 1, u)) + ", ";
		return `linear(${s.substring(0, s.length - 2)})`;
	};
function cy(t) {
	return !!(
		(typeof t == "function" && va()) ||
		!t ||
		(typeof t == "string" && (t in Rc || va())) ||
		vf(t) ||
		(Array.isArray(t) && t.every(cy))
	);
}
const fo = ([t, r, i, s]) => `cubic-bezier(${t}, ${r}, ${i}, ${s})`,
	Rc = {
		linear: "linear",
		ease: "ease",
		easeIn: "ease-in",
		easeOut: "ease-out",
		easeInOut: "ease-in-out",
		circIn: fo([0, 0.65, 0.55, 1]),
		circOut: fo([0.55, 0, 1, 0.45]),
		backIn: fo([0.31, 0.01, 0.66, -0.59]),
		backOut: fo([0.33, 1.53, 0.69, 0.99]),
	};
function fy(t, r) {
	if (t)
		return typeof t == "function" && va()
			? uy(t, r)
			: vf(t)
				? fo(t)
				: Array.isArray(t)
					? t.map((i) => fy(i, r) || Rc.easeOut)
					: Rc[t];
}
const Gt = { x: !1, y: !1 };
function dy() {
	return Gt.x || Gt.y;
}
function Ok(t, r, i) {
	var s;
	if (t instanceof Element) return [t];
	if (typeof t == "string") {
		let l = document;
		const u = (s = void 0) !== null && s !== void 0 ? s : l.querySelectorAll(t);
		return u ? Array.from(u) : [];
	}
	return Array.from(t);
}
function hy(t, r) {
	const i = Ok(t),
		s = new AbortController(),
		l = { passive: !0, ...r, signal: s.signal };
	return [i, l, () => s.abort()];
}
function Im(t) {
	return (r) => {
		r.pointerType === "touch" || dy() || t(r);
	};
}
function Mk(t, r, i = {}) {
	const [s, l, u] = hy(t, i),
		c = Im((d) => {
			const { target: h } = d,
				m = r(d);
			if (typeof m != "function" || !h) return;
			const g = Im((y) => {
				m(y), h.removeEventListener("pointerleave", g);
			});
			h.addEventListener("pointerleave", g, l);
		});
	return (
		s.forEach((d) => {
			d.addEventListener("pointerenter", c, l);
		}),
		u
	);
}
const py = (t, r) => (r ? (t === r ? !0 : py(t, r.parentElement)) : !1),
	yf = (t) =>
		t.pointerType === "mouse"
			? typeof t.button != "number" || t.button <= 0
			: t.isPrimary !== !1,
	Dk = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function Lk(t) {
	return Dk.has(t.tagName) || t.tabIndex !== -1;
}
const ho = new WeakSet();
function Nm(t) {
	return (r) => {
		r.key === "Enter" && t(r);
	};
}
function Ju(t, r) {
	t.dispatchEvent(
		new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 }),
	);
}
const Ik = (t, r) => {
	const i = t.currentTarget;
	if (!i) return;
	const s = Nm(() => {
		if (ho.has(i)) return;
		Ju(i, "down");
		const l = Nm(() => {
				Ju(i, "up");
			}),
			u = () => Ju(i, "cancel");
		i.addEventListener("keyup", l, r), i.addEventListener("blur", u, r);
	});
	i.addEventListener("keydown", s, r),
		i.addEventListener("blur", () => i.removeEventListener("keydown", s), r);
};
function Vm(t) {
	return yf(t) && !dy();
}
function Nk(t, r, i = {}) {
	const [s, l, u] = hy(t, i),
		c = (d) => {
			const h = d.currentTarget;
			if (!Vm(d) || ho.has(h)) return;
			ho.add(h);
			const m = r(d),
				g = (S, b) => {
					window.removeEventListener("pointerup", y),
						window.removeEventListener("pointercancel", w),
						!(!Vm(S) || !ho.has(h)) &&
							(ho.delete(h), typeof m == "function" && m(S, { success: b }));
				},
				y = (S) => {
					g(S, i.useGlobalTarget || py(h, S.target));
				},
				w = (S) => {
					g(S, !1);
				};
			window.addEventListener("pointerup", y, l),
				window.addEventListener("pointercancel", w, l);
		};
	return (
		s.forEach((d) => {
			!Lk(d) && d.getAttribute("tabindex") === null && (d.tabIndex = 0),
				(i.useGlobalTarget ? window : d).addEventListener("pointerdown", c, l),
				d.addEventListener("focus", (m) => Ik(m, l), l);
		}),
		u
	);
}
function Vk(t) {
	return t === "x" || t === "y"
		? Gt[t]
			? null
			: ((Gt[t] = !0),
				() => {
					Gt[t] = !1;
				})
		: Gt.x || Gt.y
			? null
			: ((Gt.x = Gt.y = !0),
				() => {
					Gt.x = Gt.y = !1;
				});
}
const my = new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...mi,
]);
let ia;
function zk() {
	ia = void 0;
}
const an = {
	now: () => (
		ia === void 0 &&
			an.set(
				nt.isProcessing || DT.useManualTiming
					? nt.timestamp
					: performance.now(),
			),
		ia
	),
	set: (t) => {
		(ia = t), queueMicrotask(zk);
	},
};
function wf(t, r) {
	t.indexOf(r) === -1 && t.push(r);
}
function xf(t, r) {
	const i = t.indexOf(r);
	i > -1 && t.splice(i, 1);
}
class Sf {
	constructor() {
		this.subscriptions = [];
	}
	add(r) {
		return wf(this.subscriptions, r), () => xf(this.subscriptions, r);
	}
	notify(r, i, s) {
		const l = this.subscriptions.length;
		if (l)
			if (l === 1) this.subscriptions[0](r, i, s);
			else
				for (let u = 0; u < l; u++) {
					const c = this.subscriptions[u];
					c && c(r, i, s);
				}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
}
function gy(t, r) {
	return r ? t * (1e3 / r) : 0;
}
const zm = 30,
	Fk = (t) => !isNaN(parseFloat(t));
class $k {
	constructor(r, i = {}) {
		(this.version = "11.18.2"),
			(this.canTrackVelocity = null),
			(this.events = {}),
			(this.updateAndNotify = (s, l = !0) => {
				const u = an.now();
				this.updatedAt !== u && this.setPrevFrameValue(),
					(this.prev = this.current),
					this.setCurrent(s),
					this.current !== this.prev &&
						this.events.change &&
						this.events.change.notify(this.current),
					l &&
						this.events.renderRequest &&
						this.events.renderRequest.notify(this.current);
			}),
			(this.hasAnimated = !1),
			this.setCurrent(r),
			(this.owner = i.owner);
	}
	setCurrent(r) {
		(this.current = r),
			(this.updatedAt = an.now()),
			this.canTrackVelocity === null &&
				r !== void 0 &&
				(this.canTrackVelocity = Fk(this.current));
	}
	setPrevFrameValue(r = this.current) {
		(this.prevFrameValue = r), (this.prevUpdatedAt = this.updatedAt);
	}
	onChange(r) {
		return this.on("change", r);
	}
	on(r, i) {
		this.events[r] || (this.events[r] = new Sf());
		const s = this.events[r].add(i);
		return r === "change"
			? () => {
					s(),
						Me.read(() => {
							this.events.change.getSize() || this.stop();
						});
				}
			: s;
	}
	clearListeners() {
		for (const r in this.events) this.events[r].clear();
	}
	attach(r, i) {
		(this.passiveEffect = r), (this.stopPassiveEffect = i);
	}
	set(r, i = !0) {
		!i || !this.passiveEffect
			? this.updateAndNotify(r, i)
			: this.passiveEffect(r, this.updateAndNotify);
	}
	setWithVelocity(r, i, s) {
		this.set(i),
			(this.prev = void 0),
			(this.prevFrameValue = r),
			(this.prevUpdatedAt = this.updatedAt - s);
	}
	jump(r, i = !0) {
		this.updateAndNotify(r),
			(this.prev = r),
			(this.prevUpdatedAt = this.prevFrameValue = void 0),
			i && this.stop(),
			this.stopPassiveEffect && this.stopPassiveEffect();
	}
	get() {
		return this.current;
	}
	getPrevious() {
		return this.prev;
	}
	getVelocity() {
		const r = an.now();
		if (
			!this.canTrackVelocity ||
			this.prevFrameValue === void 0 ||
			r - this.updatedAt > zm
		)
			return 0;
		const i = Math.min(this.updatedAt - this.prevUpdatedAt, zm);
		return gy(parseFloat(this.current) - parseFloat(this.prevFrameValue), i);
	}
	start(r) {
		return (
			this.stop(),
			new Promise((i) => {
				(this.hasAnimated = !0),
					(this.animation = r(i)),
					this.events.animationStart && this.events.animationStart.notify();
			}).then(() => {
				this.events.animationComplete && this.events.animationComplete.notify(),
					this.clearAnimation();
			})
		);
	}
	stop() {
		this.animation &&
			(this.animation.stop(),
			this.events.animationCancel && this.events.animationCancel.notify()),
			this.clearAnimation();
	}
	isAnimating() {
		return !!this.animation;
	}
	clearAnimation() {
		delete this.animation;
	}
	destroy() {
		this.clearListeners(),
			this.stop(),
			this.stopPassiveEffect && this.stopPassiveEffect();
	}
}
function Co(t, r) {
	return new $k(t, r);
}
function Bk(t, r, i) {
	t.hasValue(r) ? t.getValue(r).set(i) : t.addValue(r, Co(i));
}
function Tf(t, r) {
	const i = La(t, r);
	let { transitionEnd: s = {}, transition: l = {}, ...u } = i || {};
	u = { ...u, ...s };
	for (const c in u) {
		const d = tk(u[c]);
		Bk(t, c, d);
	}
}
function Uk(t) {
	return !!(ut(t) && t.add);
}
function jc(t, r) {
	const i = t.getValue("willChange");
	if (Uk(i)) return i.add(r);
}
function vy(t) {
	return t.props[qv];
}
const yy = (t, r, i) =>
		(((1 - 3 * i + 3 * r) * t + (3 * i - 6 * r)) * t + 3 * r) * t,
	Hk = 1e-7,
	Wk = 12;
function Kk(t, r, i, s, l) {
	let u,
		c,
		d = 0;
	do (c = r + (i - r) / 2), (u = yy(c, s, l) - t), u > 0 ? (i = c) : (r = c);
	while (Math.abs(u) > Hk && ++d < Wk);
	return c;
}
function _o(t, r, i, s) {
	if (t === r && i === s) return bt;
	const l = (u) => Kk(u, 0, 1, t, i);
	return (u) => (u === 0 || u === 1 ? u : yy(l(u), r, s));
}
const wy = (t) => (r) => (r <= 0.5 ? t(2 * r) / 2 : (2 - t(2 * (1 - r))) / 2),
	xy = (t) => (r) => 1 - t(1 - r),
	Sy = _o(0.33, 1.53, 0.69, 0.99),
	kf = xy(Sy),
	Ty = wy(kf),
	ky = (t) =>
		(t *= 2) < 1 ? 0.5 * kf(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))),
	Cf = (t) => 1 - Math.sin(Math.acos(t)),
	Cy = xy(Cf),
	Ey = wy(Cf),
	Py = (t) => /^0[^.\s]+$/u.test(t);
function qk(t) {
	return typeof t == "number"
		? t === 0
		: t !== null
			? t === "none" || t === "0" || Py(t)
			: !0;
}
const go = (t) => Math.round(t * 1e5) / 1e5,
	Ef = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Gk(t) {
	return t == null;
}
const Yk =
		/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
	Pf = (t, r) => (i) =>
		!!(
			(typeof i == "string" && Yk.test(i) && i.startsWith(t)) ||
			(r && !Gk(i) && Object.prototype.hasOwnProperty.call(i, r))
		),
	Ay = (t, r, i) => (s) => {
		if (typeof s != "string") return s;
		const [l, u, c, d] = s.match(Ef);
		return {
			[t]: parseFloat(l),
			[r]: parseFloat(u),
			[i]: parseFloat(c),
			alpha: d !== void 0 ? parseFloat(d) : 1,
		};
	},
	Qk = (t) => Tn(0, 255, t),
	ec = { ...gi, transform: (t) => Math.round(Qk(t)) },
	pr = {
		test: Pf("rgb", "red"),
		parse: Ay("red", "green", "blue"),
		transform: ({ red: t, green: r, blue: i, alpha: s = 1 }) =>
			"rgba(" +
			ec.transform(t) +
			", " +
			ec.transform(r) +
			", " +
			ec.transform(i) +
			", " +
			go(ko.transform(s)) +
			")",
	};
function Xk(t) {
	let r = "",
		i = "",
		s = "",
		l = "";
	return (
		t.length > 5
			? ((r = t.substring(1, 3)),
				(i = t.substring(3, 5)),
				(s = t.substring(5, 7)),
				(l = t.substring(7, 9)))
			: ((r = t.substring(1, 2)),
				(i = t.substring(2, 3)),
				(s = t.substring(3, 4)),
				(l = t.substring(4, 5)),
				(r += r),
				(i += i),
				(s += s),
				(l += l)),
		{
			red: parseInt(r, 16),
			green: parseInt(i, 16),
			blue: parseInt(s, 16),
			alpha: l ? parseInt(l, 16) / 255 : 1,
		}
	);
}
const _c = { test: Pf("#"), parse: Xk, transform: pr.transform },
	Qr = {
		test: Pf("hsl", "hue"),
		parse: Ay("hue", "saturation", "lightness"),
		transform: ({ hue: t, saturation: r, lightness: i, alpha: s = 1 }) =>
			"hsla(" +
			Math.round(t) +
			", " +
			sn.transform(go(r)) +
			", " +
			sn.transform(go(i)) +
			", " +
			go(ko.transform(s)) +
			")",
	},
	at = {
		test: (t) => pr.test(t) || _c.test(t) || Qr.test(t),
		parse: (t) =>
			pr.test(t) ? pr.parse(t) : Qr.test(t) ? Qr.parse(t) : _c.parse(t),
		transform: (t) =>
			typeof t == "string"
				? t
				: t.hasOwnProperty("red")
					? pr.transform(t)
					: Qr.transform(t),
	},
	Zk =
		/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Jk(t) {
	var r, i;
	return (
		isNaN(t) &&
		typeof t == "string" &&
		(((r = t.match(Ef)) === null || r === void 0 ? void 0 : r.length) || 0) +
			(((i = t.match(Zk)) === null || i === void 0 ? void 0 : i.length) || 0) >
			0
	);
}
const by = "number",
	Ry = "color",
	eC = "var",
	tC = "var(",
	Fm = "${}",
	nC =
		/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Eo(t) {
	const r = t.toString(),
		i = [],
		s = { color: [], number: [], var: [] },
		l = [];
	let u = 0;
	const d = r
		.replace(
			nC,
			(h) => (
				at.test(h)
					? (s.color.push(u), l.push(Ry), i.push(at.parse(h)))
					: h.startsWith(tC)
						? (s.var.push(u), l.push(eC), i.push(h))
						: (s.number.push(u), l.push(by), i.push(parseFloat(h))),
				++u,
				Fm
			),
		)
		.split(Fm);
	return { values: i, split: d, indexes: s, types: l };
}
function jy(t) {
	return Eo(t).values;
}
function _y(t) {
	const { split: r, types: i } = Eo(t),
		s = r.length;
	return (l) => {
		let u = "";
		for (let c = 0; c < s; c++)
			if (((u += r[c]), l[c] !== void 0)) {
				const d = i[c];
				d === by
					? (u += go(l[c]))
					: d === Ry
						? (u += at.transform(l[c]))
						: (u += l[c]);
			}
		return u;
	};
}
const rC = (t) => (typeof t == "number" ? 0 : t);
function iC(t) {
	const r = jy(t);
	return _y(t)(r.map(rC));
}
const Gn = {
		test: Jk,
		parse: jy,
		createTransformer: _y,
		getAnimatableNone: iC,
	},
	oC = new Set(["brightness", "contrast", "saturate", "opacity"]);
function sC(t) {
	const [r, i] = t.slice(0, -1).split("(");
	if (r === "drop-shadow") return t;
	const [s] = i.match(Ef) || [];
	if (!s) return t;
	const l = i.replace(s, "");
	let u = oC.has(r) ? 1 : 0;
	return s !== i && (u *= 100), r + "(" + u + l + ")";
}
const aC = /\b([a-z-]*)\(.*?\)/gu,
	Oc = {
		...Gn,
		getAnimatableNone: (t) => {
			const r = t.match(aC);
			return r ? r.map(sC).join(" ") : t;
		},
	},
	lC = {
		...uf,
		color: at,
		backgroundColor: at,
		outlineColor: at,
		fill: at,
		stroke: at,
		borderColor: at,
		borderTopColor: at,
		borderRightColor: at,
		borderBottomColor: at,
		borderLeftColor: at,
		filter: Oc,
		WebkitFilter: Oc,
	},
	Af = (t) => lC[t];
function Oy(t, r) {
	let i = Af(t);
	return (
		i !== Oc && (i = Gn), i.getAnimatableNone ? i.getAnimatableNone(r) : void 0
	);
}
const uC = new Set(["auto", "none", "0"]);
function cC(t, r, i) {
	let s = 0,
		l;
	for (; s < t.length && !l; ) {
		const u = t[s];
		typeof u == "string" && !uC.has(u) && Eo(u).values.length && (l = t[s]),
			s++;
	}
	if (l && i) for (const u of r) t[u] = Oy(i, l);
}
const $m = (t) => t === gi || t === le,
	Bm = (t, r) => parseFloat(t.split(", ")[r]),
	Um =
		(t, r) =>
		(i, { transform: s }) => {
			if (s === "none" || !s) return 0;
			const l = s.match(/^matrix3d\((.+)\)$/u);
			if (l) return Bm(l[1], r);
			{
				const u = s.match(/^matrix\((.+)\)$/u);
				return u ? Bm(u[1], t) : 0;
			}
		},
	fC = new Set(["x", "y", "z"]),
	dC = mi.filter((t) => !fC.has(t));
function hC(t) {
	const r = [];
	return (
		dC.forEach((i) => {
			const s = t.getValue(i);
			s !== void 0 &&
				(r.push([i, s.get()]), s.set(i.startsWith("scale") ? 1 : 0));
		}),
		r
	);
}
const di = {
	width: ({ x: t }, { paddingLeft: r = "0", paddingRight: i = "0" }) =>
		t.max - t.min - parseFloat(r) - parseFloat(i),
	height: ({ y: t }, { paddingTop: r = "0", paddingBottom: i = "0" }) =>
		t.max - t.min - parseFloat(r) - parseFloat(i),
	top: (t, { top: r }) => parseFloat(r),
	left: (t, { left: r }) => parseFloat(r),
	bottom: ({ y: t }, { top: r }) => parseFloat(r) + (t.max - t.min),
	right: ({ x: t }, { left: r }) => parseFloat(r) + (t.max - t.min),
	x: Um(4, 13),
	y: Um(5, 14),
};
di.translateX = di.x;
di.translateY = di.y;
const yr = new Set();
let Mc = !1,
	Dc = !1;
function My() {
	if (Dc) {
		const t = Array.from(yr).filter((s) => s.needsMeasurement),
			r = new Set(t.map((s) => s.element)),
			i = new Map();
		r.forEach((s) => {
			const l = hC(s);
			l.length && (i.set(s, l), s.render());
		}),
			t.forEach((s) => s.measureInitialState()),
			r.forEach((s) => {
				s.render();
				const l = i.get(s);
				l &&
					l.forEach(([u, c]) => {
						var d;
						(d = s.getValue(u)) === null || d === void 0 || d.set(c);
					});
			}),
			t.forEach((s) => s.measureEndState()),
			t.forEach((s) => {
				s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
			});
	}
	(Dc = !1), (Mc = !1), yr.forEach((t) => t.complete()), yr.clear();
}
function Dy() {
	yr.forEach((t) => {
		t.readKeyframes(), t.needsMeasurement && (Dc = !0);
	});
}
function pC() {
	Dy(), My();
}
class bf {
	constructor(r, i, s, l, u, c = !1) {
		(this.isComplete = !1),
			(this.isAsync = !1),
			(this.needsMeasurement = !1),
			(this.isScheduled = !1),
			(this.unresolvedKeyframes = [...r]),
			(this.onComplete = i),
			(this.name = s),
			(this.motionValue = l),
			(this.element = u),
			(this.isAsync = c);
	}
	scheduleResolve() {
		(this.isScheduled = !0),
			this.isAsync
				? (yr.add(this),
					Mc || ((Mc = !0), Me.read(Dy), Me.resolveKeyframes(My)))
				: (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		const {
			unresolvedKeyframes: r,
			name: i,
			element: s,
			motionValue: l,
		} = this;
		for (let u = 0; u < r.length; u++)
			if (r[u] === null)
				if (u === 0) {
					const c = l?.get(),
						d = r[r.length - 1];
					if (c !== void 0) r[0] = c;
					else if (s && i) {
						const h = s.readValue(i, d);
						h != null && (r[0] = h);
					}
					r[0] === void 0 && (r[0] = d), l && c === void 0 && l.set(r[0]);
				} else r[u] = r[u - 1];
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete() {
		(this.isComplete = !0),
			this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
			yr.delete(this);
	}
	cancel() {
		this.isComplete || ((this.isScheduled = !1), yr.delete(this));
	}
	resume() {
		this.isComplete || this.scheduleResolve();
	}
}
const Ly = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),
	mC = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function gC(t) {
	const r = mC.exec(t);
	if (!r) return [,];
	const [, i, s, l] = r;
	return [`--${i ?? s}`, l];
}
function Iy(t, r, i = 1) {
	const [s, l] = gC(t);
	if (!s) return;
	const u = window.getComputedStyle(r).getPropertyValue(s);
	if (u) {
		const c = u.trim();
		return Ly(c) ? parseFloat(c) : c;
	}
	return lf(l) ? Iy(l, r, i + 1) : l;
}
const Ny = (t) => (r) => r.test(t),
	vC = { test: (t) => t === "auto", parse: (t) => t },
	Vy = [gi, le, sn, Wn, ak, sk, vC],
	Hm = (t) => Vy.find(Ny(t));
class zy extends bf {
	constructor(r, i, s, l, u) {
		super(r, i, s, l, u, !0);
	}
	readKeyframes() {
		const { unresolvedKeyframes: r, element: i, name: s } = this;
		if (!i || !i.current) return;
		super.readKeyframes();
		for (let h = 0; h < r.length; h++) {
			let m = r[h];
			if (typeof m == "string" && ((m = m.trim()), lf(m))) {
				const g = Iy(m, i.current);
				g !== void 0 && (r[h] = g),
					h === r.length - 1 && (this.finalKeyframe = m);
			}
		}
		if ((this.resolveNoneKeyframes(), !my.has(s) || r.length !== 2)) return;
		const [l, u] = r,
			c = Hm(l),
			d = Hm(u);
		if (c !== d)
			if ($m(c) && $m(d))
				for (let h = 0; h < r.length; h++) {
					const m = r[h];
					typeof m == "string" && (r[h] = parseFloat(m));
				}
			else this.needsMeasurement = !0;
	}
	resolveNoneKeyframes() {
		const { unresolvedKeyframes: r, name: i } = this,
			s = [];
		for (let l = 0; l < r.length; l++) qk(r[l]) && s.push(l);
		s.length && cC(r, s, i);
	}
	measureInitialState() {
		const { element: r, unresolvedKeyframes: i, name: s } = this;
		if (!r || !r.current) return;
		s === "height" && (this.suspendedScrollY = window.pageYOffset),
			(this.measuredOrigin = di[s](
				r.measureViewportBox(),
				window.getComputedStyle(r.current),
			)),
			(i[0] = this.measuredOrigin);
		const l = i[i.length - 1];
		l !== void 0 && r.getValue(s, l).jump(l, !1);
	}
	measureEndState() {
		var r;
		const { element: i, name: s, unresolvedKeyframes: l } = this;
		if (!i || !i.current) return;
		const u = i.getValue(s);
		u && u.jump(this.measuredOrigin, !1);
		const c = l.length - 1,
			d = l[c];
		(l[c] = di[s](i.measureViewportBox(), window.getComputedStyle(i.current))),
			d !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = d),
			!((r = this.removedTransforms) === null || r === void 0) &&
				r.length &&
				this.removedTransforms.forEach(([h, m]) => {
					i.getValue(h).set(m);
				}),
			this.resolveNoneKeyframes();
	}
}
const Wm = (t, r) =>
	r === "zIndex"
		? !1
		: !!(
				typeof t == "number" ||
				Array.isArray(t) ||
				(typeof t == "string" &&
					(Gn.test(t) || t === "0") &&
					!t.startsWith("url("))
			);
function yC(t) {
	const r = t[0];
	if (t.length === 1) return !0;
	for (let i = 0; i < t.length; i++) if (t[i] !== r) return !0;
}
function wC(t, r, i, s) {
	const l = t[0];
	if (l === null) return !1;
	if (r === "display" || r === "visibility") return !0;
	const u = t[t.length - 1],
		c = Wm(l, r),
		d = Wm(u, r);
	return !c || !d ? !1 : yC(t) || ((i === "spring" || gf(i)) && s);
}
const xC = (t) => t !== null;
function Ia(t, { repeat: r, repeatType: i = "loop" }, s) {
	const l = t.filter(xC),
		u = r && i !== "loop" && r % 2 === 1 ? 0 : l.length - 1;
	return !u || s === void 0 ? l[u] : s;
}
const SC = 40;
class Fy {
	constructor({
		autoplay: r = !0,
		delay: i = 0,
		type: s = "keyframes",
		repeat: l = 0,
		repeatDelay: u = 0,
		repeatType: c = "loop",
		...d
	}) {
		(this.isStopped = !1),
			(this.hasAttemptedResolve = !1),
			(this.createdAt = an.now()),
			(this.options = {
				autoplay: r,
				delay: i,
				type: s,
				repeat: l,
				repeatDelay: u,
				repeatType: c,
				...d,
			}),
			this.updateFinishedPromise();
	}
	calcStartTime() {
		return this.resolvedAt
			? this.resolvedAt - this.createdAt > SC
				? this.resolvedAt
				: this.createdAt
			: this.createdAt;
	}
	get resolved() {
		return !this._resolved && !this.hasAttemptedResolve && pC(), this._resolved;
	}
	onKeyframesResolved(r, i) {
		(this.resolvedAt = an.now()), (this.hasAttemptedResolve = !0);
		const {
			name: s,
			type: l,
			velocity: u,
			delay: c,
			onComplete: d,
			onUpdate: h,
			isGenerator: m,
		} = this.options;
		if (!m && !wC(r, s, l, u))
			if (c) this.options.duration = 0;
			else {
				h && h(Ia(r, this.options, i)), d && d(), this.resolveFinishedPromise();
				return;
			}
		const g = this.initPlayback(r, i);
		g !== !1 &&
			((this._resolved = { keyframes: r, finalKeyframe: i, ...g }),
			this.onPostResolved());
	}
	onPostResolved() {}
	then(r, i) {
		return this.currentFinishedPromise.then(r, i);
	}
	flatten() {
		(this.options.type = "keyframes"), (this.options.ease = "linear");
	}
	updateFinishedPromise() {
		this.currentFinishedPromise = new Promise((r) => {
			this.resolveFinishedPromise = r;
		});
	}
}
const Ve = (t, r, i) => t + (r - t) * i;
function tc(t, r, i) {
	return (
		i < 0 && (i += 1),
		i > 1 && (i -= 1),
		i < 1 / 6
			? t + (r - t) * 6 * i
			: i < 1 / 2
				? r
				: i < 2 / 3
					? t + (r - t) * (2 / 3 - i) * 6
					: t
	);
}
function TC({ hue: t, saturation: r, lightness: i, alpha: s }) {
	(t /= 360), (r /= 100), (i /= 100);
	let l = 0,
		u = 0,
		c = 0;
	if (!r) l = u = c = i;
	else {
		const d = i < 0.5 ? i * (1 + r) : i + r - i * r,
			h = 2 * i - d;
		(l = tc(h, d, t + 1 / 3)), (u = tc(h, d, t)), (c = tc(h, d, t - 1 / 3));
	}
	return {
		red: Math.round(l * 255),
		green: Math.round(u * 255),
		blue: Math.round(c * 255),
		alpha: s,
	};
}
function ya(t, r) {
	return (i) => (i > 0 ? r : t);
}
const nc = (t, r, i) => {
		const s = t * t,
			l = i * (r * r - s) + s;
		return l < 0 ? 0 : Math.sqrt(l);
	},
	kC = [_c, pr, Qr],
	CC = (t) => kC.find((r) => r.test(t));
function Km(t) {
	const r = CC(t);
	if (!r) return !1;
	let i = r.parse(t);
	return r === Qr && (i = TC(i)), i;
}
const qm = (t, r) => {
		const i = Km(t),
			s = Km(r);
		if (!i || !s) return ya(t, r);
		const l = { ...i };
		return (u) => (
			(l.red = nc(i.red, s.red, u)),
			(l.green = nc(i.green, s.green, u)),
			(l.blue = nc(i.blue, s.blue, u)),
			(l.alpha = Ve(i.alpha, s.alpha, u)),
			pr.transform(l)
		);
	},
	EC = (t, r) => (i) => r(t(i)),
	Oo = (...t) => t.reduce(EC),
	Lc = new Set(["none", "hidden"]);
function PC(t, r) {
	return Lc.has(t) ? (i) => (i <= 0 ? t : r) : (i) => (i >= 1 ? r : t);
}
function AC(t, r) {
	return (i) => Ve(t, r, i);
}
function Rf(t) {
	return typeof t == "number"
		? AC
		: typeof t == "string"
			? lf(t)
				? ya
				: at.test(t)
					? qm
					: jC
			: Array.isArray(t)
				? $y
				: typeof t == "object"
					? at.test(t)
						? qm
						: bC
					: ya;
}
function $y(t, r) {
	const i = [...t],
		s = i.length,
		l = t.map((u, c) => Rf(u)(u, r[c]));
	return (u) => {
		for (let c = 0; c < s; c++) i[c] = l[c](u);
		return i;
	};
}
function bC(t, r) {
	const i = { ...t, ...r },
		s = {};
	for (const l in i)
		t[l] !== void 0 && r[l] !== void 0 && (s[l] = Rf(t[l])(t[l], r[l]));
	return (l) => {
		for (const u in s) i[u] = s[u](l);
		return i;
	};
}
function RC(t, r) {
	var i;
	const s = [],
		l = { color: 0, var: 0, number: 0 };
	for (let u = 0; u < r.values.length; u++) {
		const c = r.types[u],
			d = t.indexes[c][l[c]],
			h = (i = t.values[d]) !== null && i !== void 0 ? i : 0;
		(s[u] = h), l[c]++;
	}
	return s;
}
const jC = (t, r) => {
	const i = Gn.createTransformer(r),
		s = Eo(t),
		l = Eo(r);
	return s.indexes.var.length === l.indexes.var.length &&
		s.indexes.color.length === l.indexes.color.length &&
		s.indexes.number.length >= l.indexes.number.length
		? (Lc.has(t) && !l.values.length) || (Lc.has(r) && !s.values.length)
			? PC(t, r)
			: Oo($y(RC(s, l), l.values), i)
		: ya(t, r);
};
function By(t, r, i) {
	return typeof t == "number" && typeof r == "number" && typeof i == "number"
		? Ve(t, r, i)
		: Rf(t)(t, r);
}
const _C = 5;
function Uy(t, r, i) {
	const s = Math.max(r - _C, 0);
	return gy(i - t(s), r - s);
}
const Fe = {
		stiffness: 100,
		damping: 10,
		mass: 1,
		velocity: 0,
		duration: 800,
		bounce: 0.3,
		visualDuration: 0.3,
		restSpeed: { granular: 0.01, default: 2 },
		restDelta: { granular: 0.005, default: 0.5 },
		minDuration: 0.01,
		maxDuration: 10,
		minDamping: 0.05,
		maxDamping: 1,
	},
	rc = 0.001;
function OC({
	duration: t = Fe.duration,
	bounce: r = Fe.bounce,
	velocity: i = Fe.velocity,
	mass: s = Fe.mass,
}) {
	let l,
		u,
		c = 1 - r;
	(c = Tn(Fe.minDamping, Fe.maxDamping, c)),
		(t = Tn(Fe.minDuration, Fe.maxDuration, Sn(t))),
		c < 1
			? ((l = (m) => {
					const g = m * c,
						y = g * t,
						w = g - i,
						S = Ic(m, c),
						b = Math.exp(-y);
					return rc - (w / S) * b;
				}),
				(u = (m) => {
					const y = m * c * t,
						w = y * i + i,
						S = Math.pow(c, 2) * Math.pow(m, 2) * t,
						b = Math.exp(-y),
						A = Ic(Math.pow(m, 2), c);
					return ((-l(m) + rc > 0 ? -1 : 1) * ((w - S) * b)) / A;
				}))
			: ((l = (m) => {
					const g = Math.exp(-m * t),
						y = (m - i) * t + 1;
					return -rc + g * y;
				}),
				(u = (m) => {
					const g = Math.exp(-m * t),
						y = (i - m) * (t * t);
					return g * y;
				}));
	const d = 5 / t,
		h = DC(l, u, d);
	if (((t = xn(t)), isNaN(h)))
		return { stiffness: Fe.stiffness, damping: Fe.damping, duration: t };
	{
		const m = Math.pow(h, 2) * s;
		return { stiffness: m, damping: c * 2 * Math.sqrt(s * m), duration: t };
	}
}
const MC = 12;
function DC(t, r, i) {
	let s = i;
	for (let l = 1; l < MC; l++) s = s - t(s) / r(s);
	return s;
}
function Ic(t, r) {
	return t * Math.sqrt(1 - r * r);
}
const LC = ["duration", "bounce"],
	IC = ["stiffness", "damping", "mass"];
function Gm(t, r) {
	return r.some((i) => t[i] !== void 0);
}
function NC(t) {
	let r = {
		velocity: Fe.velocity,
		stiffness: Fe.stiffness,
		damping: Fe.damping,
		mass: Fe.mass,
		isResolvedFromDuration: !1,
		...t,
	};
	if (!Gm(t, IC) && Gm(t, LC))
		if (t.visualDuration) {
			const i = t.visualDuration,
				s = (2 * Math.PI) / (i * 1.2),
				l = s * s,
				u = 2 * Tn(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(l);
			r = { ...r, mass: Fe.mass, stiffness: l, damping: u };
		} else {
			const i = OC(t);
			(r = { ...r, ...i, mass: Fe.mass }), (r.isResolvedFromDuration = !0);
		}
	return r;
}
function Hy(t = Fe.visualDuration, r = Fe.bounce) {
	const i =
		typeof t != "object"
			? { visualDuration: t, keyframes: [0, 1], bounce: r }
			: t;
	let { restSpeed: s, restDelta: l } = i;
	const u = i.keyframes[0],
		c = i.keyframes[i.keyframes.length - 1],
		d = { done: !1, value: u },
		{
			stiffness: h,
			damping: m,
			mass: g,
			duration: y,
			velocity: w,
			isResolvedFromDuration: S,
		} = NC({ ...i, velocity: -Sn(i.velocity || 0) }),
		b = w || 0,
		A = m / (2 * Math.sqrt(h * g)),
		P = c - u,
		_ = Sn(Math.sqrt(h / g)),
		M = Math.abs(P) < 5;
	s || (s = M ? Fe.restSpeed.granular : Fe.restSpeed.default),
		l || (l = M ? Fe.restDelta.granular : Fe.restDelta.default);
	let I;
	if (A < 1) {
		const $ = Ic(_, A);
		I = (Y) => {
			const G = Math.exp(-A * _ * Y);
			return (
				c - G * (((b + A * _ * P) / $) * Math.sin($ * Y) + P * Math.cos($ * Y))
			);
		};
	} else if (A === 1) I = ($) => c - Math.exp(-_ * $) * (P + (b + _ * P) * $);
	else {
		const $ = _ * Math.sqrt(A * A - 1);
		I = (Y) => {
			const G = Math.exp(-A * _ * Y),
				Z = Math.min($ * Y, 300);
			return (
				c - (G * ((b + A * _ * P) * Math.sinh(Z) + $ * P * Math.cosh(Z))) / $
			);
		};
	}
	const H = {
		calculatedDuration: (S && y) || null,
		next: ($) => {
			const Y = I($);
			if (S) d.done = $ >= y;
			else {
				let G = 0;
				A < 1 && (G = $ === 0 ? xn(b) : Uy(I, $, Y));
				const Z = Math.abs(G) <= s,
					Ce = Math.abs(c - Y) <= l;
				d.done = Z && Ce;
			}
			return (d.value = d.done ? c : Y), d;
		},
		toString: () => {
			const $ = Math.min(ly(H), bc),
				Y = uy((G) => H.next($ * G).value, $, 30);
			return $ + "ms " + Y;
		},
	};
	return H;
}
function Ym({
	keyframes: t,
	velocity: r = 0,
	power: i = 0.8,
	timeConstant: s = 325,
	bounceDamping: l = 10,
	bounceStiffness: u = 500,
	modifyTarget: c,
	min: d,
	max: h,
	restDelta: m = 0.5,
	restSpeed: g,
}) {
	const y = t[0],
		w = { done: !1, value: y },
		S = (Z) => (d !== void 0 && Z < d) || (h !== void 0 && Z > h),
		b = (Z) =>
			d === void 0
				? h
				: h === void 0 || Math.abs(d - Z) < Math.abs(h - Z)
					? d
					: h;
	let A = i * r;
	const P = y + A,
		_ = c === void 0 ? P : c(P);
	_ !== P && (A = _ - y);
	const M = (Z) => -A * Math.exp(-Z / s),
		I = (Z) => _ + M(Z),
		H = (Z) => {
			const Ce = M(Z),
				Ae = I(Z);
			(w.done = Math.abs(Ce) <= m), (w.value = w.done ? _ : Ae);
		};
	let $, Y;
	const G = (Z) => {
		S(w.value) &&
			(($ = Z),
			(Y = Hy({
				keyframes: [w.value, b(w.value)],
				velocity: Uy(I, Z, w.value),
				damping: l,
				stiffness: u,
				restDelta: m,
				restSpeed: g,
			})));
	};
	return (
		G(0),
		{
			calculatedDuration: null,
			next: (Z) => {
				let Ce = !1;
				return (
					!Y && $ === void 0 && ((Ce = !0), H(Z), G(Z)),
					$ !== void 0 && Z >= $ ? Y.next(Z - $) : (!Ce && H(Z), w)
				);
			},
		}
	);
}
const VC = _o(0.42, 0, 1, 1),
	zC = _o(0, 0, 0.58, 1),
	Wy = _o(0.42, 0, 0.58, 1),
	FC = (t) => Array.isArray(t) && typeof t[0] != "number",
	$C = {
		linear: bt,
		easeIn: VC,
		easeInOut: Wy,
		easeOut: zC,
		circIn: Cf,
		circInOut: Ey,
		circOut: Cy,
		backIn: kf,
		backInOut: Ty,
		backOut: Sy,
		anticipate: ky,
	},
	Qm = (t) => {
		if (vf(t)) {
			Bv(t.length === 4);
			const [r, i, s, l] = t;
			return _o(r, i, s, l);
		} else if (typeof t == "string") return $C[t];
		return t;
	};
function BC(t, r, i) {
	const s = [],
		l = i || By,
		u = t.length - 1;
	for (let c = 0; c < u; c++) {
		let d = l(t[c], t[c + 1]);
		if (r) {
			const h = Array.isArray(r) ? r[c] || bt : r;
			d = Oo(h, d);
		}
		s.push(d);
	}
	return s;
}
function UC(t, r, { clamp: i = !0, ease: s, mixer: l } = {}) {
	const u = t.length;
	if ((Bv(u === r.length), u === 1)) return () => r[0];
	if (u === 2 && r[0] === r[1]) return () => r[1];
	const c = t[0] === t[1];
	t[0] > t[u - 1] && ((t = [...t].reverse()), (r = [...r].reverse()));
	const d = BC(r, s, l),
		h = d.length,
		m = (g) => {
			if (c && g < t[0]) return r[0];
			let y = 0;
			if (h > 1) for (; y < t.length - 2 && !(g < t[y + 1]); y++);
			const w = ci(t[y], t[y + 1], g);
			return d[y](w);
		};
	return i ? (g) => m(Tn(t[0], t[u - 1], g)) : m;
}
function HC(t, r) {
	const i = t[t.length - 1];
	for (let s = 1; s <= r; s++) {
		const l = ci(0, r, s);
		t.push(Ve(i, 1, l));
	}
}
function WC(t) {
	const r = [0];
	return HC(r, t.length - 1), r;
}
function KC(t, r) {
	return t.map((i) => i * r);
}
function qC(t, r) {
	return t.map(() => r || Wy).splice(0, t.length - 1);
}
function wa({
	duration: t = 300,
	keyframes: r,
	times: i,
	ease: s = "easeInOut",
}) {
	const l = FC(s) ? s.map(Qm) : Qm(s),
		u = { done: !1, value: r[0] },
		c = KC(i && i.length === r.length ? i : WC(r), t),
		d = UC(c, r, { ease: Array.isArray(l) ? l : qC(r, l) });
	return {
		calculatedDuration: t,
		next: (h) => ((u.value = d(h)), (u.done = h >= t), u),
	};
}
const GC = (t) => {
		const r = ({ timestamp: i }) => t(i);
		return {
			start: () => Me.update(r, !0),
			stop: () => qn(r),
			now: () => (nt.isProcessing ? nt.timestamp : an.now()),
		};
	},
	YC = { decay: Ym, inertia: Ym, tween: wa, keyframes: wa, spring: Hy },
	QC = (t) => t / 100;
class jf extends Fy {
	constructor(r) {
		super(r),
			(this.holdTime = null),
			(this.cancelTime = null),
			(this.currentTime = 0),
			(this.playbackSpeed = 1),
			(this.pendingPlayState = "running"),
			(this.startTime = null),
			(this.state = "idle"),
			(this.stop = () => {
				if (
					(this.resolver.cancel(), (this.isStopped = !0), this.state === "idle")
				)
					return;
				this.teardown();
				const { onStop: h } = this.options;
				h && h();
			});
		const { name: i, motionValue: s, element: l, keyframes: u } = this.options,
			c = l?.KeyframeResolver || bf,
			d = (h, m) => this.onKeyframesResolved(h, m);
		(this.resolver = new c(u, d, i, s, l)), this.resolver.scheduleResolve();
	}
	flatten() {
		super.flatten(),
			this._resolved &&
				Object.assign(
					this._resolved,
					this.initPlayback(this._resolved.keyframes),
				);
	}
	initPlayback(r) {
		const {
				type: i = "keyframes",
				repeat: s = 0,
				repeatDelay: l = 0,
				repeatType: u,
				velocity: c = 0,
			} = this.options,
			d = gf(i) ? i : YC[i] || wa;
		let h, m;
		d !== wa &&
			typeof r[0] != "number" &&
			((h = Oo(QC, By(r[0], r[1]))), (r = [0, 100]));
		const g = d({ ...this.options, keyframes: r });
		u === "mirror" &&
			(m = d({ ...this.options, keyframes: [...r].reverse(), velocity: -c })),
			g.calculatedDuration === null && (g.calculatedDuration = ly(g));
		const { calculatedDuration: y } = g,
			w = y + l,
			S = w * (s + 1) - l;
		return {
			generator: g,
			mirroredGenerator: m,
			mapPercentToKeyframes: h,
			calculatedDuration: y,
			resolvedDuration: w,
			totalDuration: S,
		};
	}
	onPostResolved() {
		const { autoplay: r = !0 } = this.options;
		this.play(),
			this.pendingPlayState === "paused" || !r
				? this.pause()
				: (this.state = this.pendingPlayState);
	}
	tick(r, i = !1) {
		const { resolved: s } = this;
		if (!s) {
			const { keyframes: Z } = this.options;
			return { done: !0, value: Z[Z.length - 1] };
		}
		const {
			finalKeyframe: l,
			generator: u,
			mirroredGenerator: c,
			mapPercentToKeyframes: d,
			keyframes: h,
			calculatedDuration: m,
			totalDuration: g,
			resolvedDuration: y,
		} = s;
		if (this.startTime === null) return u.next(0);
		const {
			delay: w,
			repeat: S,
			repeatType: b,
			repeatDelay: A,
			onUpdate: P,
		} = this.options;
		this.speed > 0
			? (this.startTime = Math.min(this.startTime, r))
			: this.speed < 0 &&
				(this.startTime = Math.min(r - g / this.speed, this.startTime)),
			i
				? (this.currentTime = r)
				: this.holdTime !== null
					? (this.currentTime = this.holdTime)
					: (this.currentTime = Math.round(r - this.startTime) * this.speed);
		const _ = this.currentTime - w * (this.speed >= 0 ? 1 : -1),
			M = this.speed >= 0 ? _ < 0 : _ > g;
		(this.currentTime = Math.max(_, 0)),
			this.state === "finished" &&
				this.holdTime === null &&
				(this.currentTime = g);
		let I = this.currentTime,
			H = u;
		if (S) {
			const Z = Math.min(this.currentTime, g) / y;
			let Ce = Math.floor(Z),
				Ae = Z % 1;
			!Ae && Z >= 1 && (Ae = 1),
				Ae === 1 && Ce--,
				(Ce = Math.min(Ce, S + 1)),
				Ce % 2 &&
					(b === "reverse"
						? ((Ae = 1 - Ae), A && (Ae -= A / y))
						: b === "mirror" && (H = c)),
				(I = Tn(0, 1, Ae) * y);
		}
		const $ = M ? { done: !1, value: h[0] } : H.next(I);
		d && ($.value = d($.value));
		let { done: Y } = $;
		!M &&
			m !== null &&
			(Y = this.speed >= 0 ? this.currentTime >= g : this.currentTime <= 0);
		const G =
			this.holdTime === null &&
			(this.state === "finished" || (this.state === "running" && Y));
		return (
			G && l !== void 0 && ($.value = Ia(h, this.options, l)),
			P && P($.value),
			G && this.finish(),
			$
		);
	}
	get duration() {
		const { resolved: r } = this;
		return r ? Sn(r.calculatedDuration) : 0;
	}
	get time() {
		return Sn(this.currentTime);
	}
	set time(r) {
		(r = xn(r)),
			(this.currentTime = r),
			this.holdTime !== null || this.speed === 0
				? (this.holdTime = r)
				: this.driver && (this.startTime = this.driver.now() - r / this.speed);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(r) {
		const i = this.playbackSpeed !== r;
		(this.playbackSpeed = r), i && (this.time = Sn(this.currentTime));
	}
	play() {
		if (
			(this.resolver.isScheduled || this.resolver.resume(), !this._resolved)
		) {
			this.pendingPlayState = "running";
			return;
		}
		if (this.isStopped) return;
		const { driver: r = GC, onPlay: i, startTime: s } = this.options;
		this.driver || (this.driver = r((u) => this.tick(u))), i && i();
		const l = this.driver.now();
		this.holdTime !== null
			? (this.startTime = l - this.holdTime)
			: this.startTime
				? this.state === "finished" && (this.startTime = l)
				: (this.startTime = s ?? this.calcStartTime()),
			this.state === "finished" && this.updateFinishedPromise(),
			(this.cancelTime = this.startTime),
			(this.holdTime = null),
			(this.state = "running"),
			this.driver.start();
	}
	pause() {
		var r;
		if (!this._resolved) {
			this.pendingPlayState = "paused";
			return;
		}
		(this.state = "paused"),
			(this.holdTime = (r = this.currentTime) !== null && r !== void 0 ? r : 0);
	}
	complete() {
		this.state !== "running" && this.play(),
			(this.pendingPlayState = this.state = "finished"),
			(this.holdTime = null);
	}
	finish() {
		this.teardown(), (this.state = "finished");
		const { onComplete: r } = this.options;
		r && r();
	}
	cancel() {
		this.cancelTime !== null && this.tick(this.cancelTime),
			this.teardown(),
			this.updateFinishedPromise();
	}
	teardown() {
		(this.state = "idle"),
			this.stopDriver(),
			this.resolveFinishedPromise(),
			this.updateFinishedPromise(),
			(this.startTime = this.cancelTime = null),
			this.resolver.cancel();
	}
	stopDriver() {
		this.driver && (this.driver.stop(), (this.driver = void 0));
	}
	sample(r) {
		return (this.startTime = 0), this.tick(r, !0);
	}
}
const XC = new Set(["opacity", "clipPath", "filter", "transform"]);
function ZC(
	t,
	r,
	i,
	{
		delay: s = 0,
		duration: l = 300,
		repeat: u = 0,
		repeatType: c = "loop",
		ease: d = "easeInOut",
		times: h,
	} = {},
) {
	const m = { [r]: i };
	h && (m.offset = h);
	const g = fy(d, l);
	return (
		Array.isArray(g) && (m.easing = g),
		t.animate(m, {
			delay: s,
			duration: l,
			easing: Array.isArray(g) ? "linear" : g,
			fill: "both",
			iterations: u + 1,
			direction: c === "reverse" ? "alternate" : "normal",
		})
	);
}
const JC = ef(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
	xa = 10,
	eE = 2e4;
function tE(t) {
	return gf(t.type) || t.type === "spring" || !cy(t.ease);
}
function nE(t, r) {
	const i = new jf({
		...r,
		keyframes: t,
		repeat: 0,
		delay: 0,
		isGenerator: !0,
	});
	let s = { done: !1, value: t[0] };
	const l = [];
	let u = 0;
	for (; !s.done && u < eE; ) (s = i.sample(u)), l.push(s.value), (u += xa);
	return { times: void 0, keyframes: l, duration: u - xa, ease: "linear" };
}
const Ky = { anticipate: ky, backInOut: Ty, circInOut: Ey };
function rE(t) {
	return t in Ky;
}
class Xm extends Fy {
	constructor(r) {
		super(r);
		const { name: i, motionValue: s, element: l, keyframes: u } = this.options;
		(this.resolver = new zy(
			u,
			(c, d) => this.onKeyframesResolved(c, d),
			i,
			s,
			l,
		)),
			this.resolver.scheduleResolve();
	}
	initPlayback(r, i) {
		let {
			duration: s = 300,
			times: l,
			ease: u,
			type: c,
			motionValue: d,
			name: h,
			startTime: m,
		} = this.options;
		if (!d.owner || !d.owner.current) return !1;
		if (
			(typeof u == "string" && va() && rE(u) && (u = Ky[u]), tE(this.options))
		) {
			const {
					onComplete: y,
					onUpdate: w,
					motionValue: S,
					element: b,
					...A
				} = this.options,
				P = nE(r, A);
			(r = P.keyframes),
				r.length === 1 && (r[1] = r[0]),
				(s = P.duration),
				(l = P.times),
				(u = P.ease),
				(c = "keyframes");
		}
		const g = ZC(d.owner.current, h, r, {
			...this.options,
			duration: s,
			times: l,
			ease: u,
		});
		return (
			(g.startTime = m ?? this.calcStartTime()),
			this.pendingTimeline
				? (Lm(g, this.pendingTimeline), (this.pendingTimeline = void 0))
				: (g.onfinish = () => {
						const { onComplete: y } = this.options;
						d.set(Ia(r, this.options, i)),
							y && y(),
							this.cancel(),
							this.resolveFinishedPromise();
					}),
			{ animation: g, duration: s, times: l, type: c, ease: u, keyframes: r }
		);
	}
	get duration() {
		const { resolved: r } = this;
		if (!r) return 0;
		const { duration: i } = r;
		return Sn(i);
	}
	get time() {
		const { resolved: r } = this;
		if (!r) return 0;
		const { animation: i } = r;
		return Sn(i.currentTime || 0);
	}
	set time(r) {
		const { resolved: i } = this;
		if (!i) return;
		const { animation: s } = i;
		s.currentTime = xn(r);
	}
	get speed() {
		const { resolved: r } = this;
		if (!r) return 1;
		const { animation: i } = r;
		return i.playbackRate;
	}
	set speed(r) {
		const { resolved: i } = this;
		if (!i) return;
		const { animation: s } = i;
		s.playbackRate = r;
	}
	get state() {
		const { resolved: r } = this;
		if (!r) return "idle";
		const { animation: i } = r;
		return i.playState;
	}
	get startTime() {
		const { resolved: r } = this;
		if (!r) return null;
		const { animation: i } = r;
		return i.startTime;
	}
	attachTimeline(r) {
		if (!this._resolved) this.pendingTimeline = r;
		else {
			const { resolved: i } = this;
			if (!i) return bt;
			const { animation: s } = i;
			Lm(s, r);
		}
		return bt;
	}
	play() {
		if (this.isStopped) return;
		const { resolved: r } = this;
		if (!r) return;
		const { animation: i } = r;
		i.playState === "finished" && this.updateFinishedPromise(), i.play();
	}
	pause() {
		const { resolved: r } = this;
		if (!r) return;
		const { animation: i } = r;
		i.pause();
	}
	stop() {
		if ((this.resolver.cancel(), (this.isStopped = !0), this.state === "idle"))
			return;
		this.resolveFinishedPromise(), this.updateFinishedPromise();
		const { resolved: r } = this;
		if (!r) return;
		const {
			animation: i,
			keyframes: s,
			duration: l,
			type: u,
			ease: c,
			times: d,
		} = r;
		if (i.playState === "idle" || i.playState === "finished") return;
		if (this.time) {
			const {
					motionValue: m,
					onUpdate: g,
					onComplete: y,
					element: w,
					...S
				} = this.options,
				b = new jf({
					...S,
					keyframes: s,
					duration: l,
					type: u,
					ease: c,
					times: d,
					isGenerator: !0,
				}),
				A = xn(this.time);
			m.setWithVelocity(b.sample(A - xa).value, b.sample(A).value, xa);
		}
		const { onStop: h } = this.options;
		h && h(), this.cancel();
	}
	complete() {
		const { resolved: r } = this;
		r && r.animation.finish();
	}
	cancel() {
		const { resolved: r } = this;
		r && r.animation.cancel();
	}
	static supports(r) {
		const {
			motionValue: i,
			name: s,
			repeatDelay: l,
			repeatType: u,
			damping: c,
			type: d,
		} = r;
		if (!i || !i.owner || !(i.owner.current instanceof HTMLElement)) return !1;
		const { onUpdate: h, transformTemplate: m } = i.owner.getProps();
		return (
			JC() &&
			s &&
			XC.has(s) &&
			!h &&
			!m &&
			!l &&
			u !== "mirror" &&
			c !== 0 &&
			d !== "inertia"
		);
	}
}
const iE = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
	oE = (t) => ({
		type: "spring",
		stiffness: 550,
		damping: t === 0 ? 2 * Math.sqrt(550) : 30,
		restSpeed: 10,
	}),
	sE = { type: "keyframes", duration: 0.8 },
	aE = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
	lE = (t, { keyframes: r }) =>
		r.length > 2
			? sE
			: wr.has(t)
				? t.startsWith("scale")
					? oE(r[1])
					: iE
				: aE;
function uE({
	when: t,
	delay: r,
	delayChildren: i,
	staggerChildren: s,
	staggerDirection: l,
	repeat: u,
	repeatType: c,
	repeatDelay: d,
	from: h,
	elapsed: m,
	...g
}) {
	return !!Object.keys(g).length;
}
const _f =
	(t, r, i, s = {}, l, u) =>
	(c) => {
		const d = mf(s, t) || {},
			h = d.delay || s.delay || 0;
		let { elapsed: m = 0 } = s;
		m = m - xn(h);
		let g = {
			keyframes: Array.isArray(i) ? i : [null, i],
			ease: "easeOut",
			velocity: r.getVelocity(),
			...d,
			delay: -m,
			onUpdate: (w) => {
				r.set(w), d.onUpdate && d.onUpdate(w);
			},
			onComplete: () => {
				c(), d.onComplete && d.onComplete();
			},
			name: t,
			motionValue: r,
			element: u ? void 0 : l,
		};
		uE(d) || (g = { ...g, ...lE(t, g) }),
			g.duration && (g.duration = xn(g.duration)),
			g.repeatDelay && (g.repeatDelay = xn(g.repeatDelay)),
			g.from !== void 0 && (g.keyframes[0] = g.from);
		let y = !1;
		if (
			((g.type === !1 || (g.duration === 0 && !g.repeatDelay)) &&
				((g.duration = 0), g.delay === 0 && (y = !0)),
			y && !u && r.get() !== void 0)
		) {
			const w = Ia(g.keyframes, d);
			if (w !== void 0)
				return (
					Me.update(() => {
						g.onUpdate(w), g.onComplete();
					}),
					new Rk([])
				);
		}
		return !u && Xm.supports(g) ? new Xm(g) : new jf(g);
	};
function cE({ protectedKeys: t, needsAnimating: r }, i) {
	const s = t.hasOwnProperty(i) && r[i] !== !0;
	return (r[i] = !1), s;
}
function qy(t, r, { delay: i = 0, transitionOverride: s, type: l } = {}) {
	var u;
	let { transition: c = t.getDefaultTransition(), transitionEnd: d, ...h } = r;
	s && (c = s);
	const m = [],
		g = l && t.animationState && t.animationState.getState()[l];
	for (const y in h) {
		const w = t.getValue(
				y,
				(u = t.latestValues[y]) !== null && u !== void 0 ? u : null,
			),
			S = h[y];
		if (S === void 0 || (g && cE(g, y))) continue;
		const b = { delay: i, ...mf(c || {}, y) };
		let A = !1;
		if (window.MotionHandoffAnimation) {
			const _ = vy(t);
			if (_) {
				const M = window.MotionHandoffAnimation(_, y, Me);
				M !== null && ((b.startTime = M), (A = !0));
			}
		}
		jc(t, y),
			w.start(
				_f(y, w, S, t.shouldReduceMotion && my.has(y) ? { type: !1 } : b, t, A),
			);
		const P = w.animation;
		P && m.push(P);
	}
	return (
		d &&
			Promise.all(m).then(() => {
				Me.update(() => {
					d && Tf(t, d);
				});
			}),
		m
	);
}
function Nc(t, r, i = {}) {
	var s;
	const l = La(
		t,
		r,
		i.type === "exit"
			? (s = t.presenceContext) === null || s === void 0
				? void 0
				: s.custom
			: void 0,
	);
	let { transition: u = t.getDefaultTransition() || {} } = l || {};
	i.transitionOverride && (u = i.transitionOverride);
	const c = l ? () => Promise.all(qy(t, l, i)) : () => Promise.resolve(),
		d =
			t.variantChildren && t.variantChildren.size
				? (m = 0) => {
						const {
							delayChildren: g = 0,
							staggerChildren: y,
							staggerDirection: w,
						} = u;
						return fE(t, r, g + m, y, w, i);
					}
				: () => Promise.resolve(),
		{ when: h } = u;
	if (h) {
		const [m, g] = h === "beforeChildren" ? [c, d] : [d, c];
		return m().then(() => g());
	} else return Promise.all([c(), d(i.delay)]);
}
function fE(t, r, i = 0, s = 0, l = 1, u) {
	const c = [],
		d = (t.variantChildren.size - 1) * s,
		h = l === 1 ? (m = 0) => m * s : (m = 0) => d - m * s;
	return (
		Array.from(t.variantChildren)
			.sort(dE)
			.forEach((m, g) => {
				m.notify("AnimationStart", r),
					c.push(
						Nc(m, r, { ...u, delay: i + h(g) }).then(() =>
							m.notify("AnimationComplete", r),
						),
					);
			}),
		Promise.all(c)
	);
}
function dE(t, r) {
	return t.sortNodePosition(r);
}
function Gy(t, r, i = {}) {
	t.notify("AnimationStart", r);
	let s;
	if (Array.isArray(r)) {
		const l = r.map((u) => Nc(t, u, i));
		s = Promise.all(l);
	} else if (typeof r == "string") s = Nc(t, r, i);
	else {
		const l = typeof r == "function" ? La(t, r, i.custom) : r;
		s = Promise.all(qy(t, l, i));
	}
	return s.then(() => {
		t.notify("AnimationComplete", r);
	});
}
const hE = nf.length;
function Yy(t) {
	if (!t) return;
	if (!t.isControllingVariants) {
		const i = t.parent ? Yy(t.parent) || {} : {};
		return t.props.initial !== void 0 && (i.initial = t.props.initial), i;
	}
	const r = {};
	for (let i = 0; i < hE; i++) {
		const s = nf[i],
			l = t.props[s];
		(To(l) || l === !1) && (r[s] = l);
	}
	return r;
}
const pE = [...tf].reverse(),
	mE = tf.length;
function gE(t) {
	return (r) =>
		Promise.all(r.map(({ animation: i, options: s }) => Gy(t, i, s)));
}
function vE(t) {
	let r = gE(t),
		i = Zm(),
		s = !0;
	const l = (h) => (m, g) => {
		var y;
		const w = La(
			t,
			g,
			h === "exit"
				? (y = t.presenceContext) === null || y === void 0
					? void 0
					: y.custom
				: void 0,
		);
		if (w) {
			const { transition: S, transitionEnd: b, ...A } = w;
			m = { ...m, ...A, ...b };
		}
		return m;
	};
	function u(h) {
		r = h(t);
	}
	function c(h) {
		const { props: m } = t,
			g = Yy(t.parent) || {},
			y = [],
			w = new Set();
		let S = {},
			b = 1 / 0;
		for (let P = 0; P < mE; P++) {
			const _ = pE[P],
				M = i[_],
				I = m[_] !== void 0 ? m[_] : g[_],
				H = To(I),
				$ = _ === h ? M.isActive : null;
			$ === !1 && (b = P);
			let Y = I === g[_] && I !== m[_] && H;
			if (
				(Y && s && t.manuallyAnimateOnMount && (Y = !1),
				(M.protectedKeys = { ...S }),
				(!M.isActive && $ === null) ||
					(!I && !M.prevProp) ||
					Ma(I) ||
					typeof I == "boolean")
			)
				continue;
			const G = yE(M.prevProp, I);
			let Z = G || (_ === h && M.isActive && !Y && H) || (P > b && H),
				Ce = !1;
			const Ae = Array.isArray(I) ? I : [I];
			let re = Ae.reduce(l(_), {});
			$ === !1 && (re = {});
			const { prevResolvedValues: ae = {} } = M,
				fe = { ...ae, ...re },
				B = (te) => {
					(Z = !0),
						w.has(te) && ((Ce = !0), w.delete(te)),
						(M.needsAnimating[te] = !0);
					const F = t.getValue(te);
					F && (F.liveStyle = !1);
				};
			for (const te in fe) {
				const F = re[te],
					W = ae[te];
				if (S.hasOwnProperty(te)) continue;
				let q = !1;
				Ac(F) && Ac(W) ? (q = !ay(F, W)) : (q = F !== W),
					q
						? F != null
							? B(te)
							: w.add(te)
						: F !== void 0 && w.has(te)
							? B(te)
							: (M.protectedKeys[te] = !0);
			}
			(M.prevProp = I),
				(M.prevResolvedValues = re),
				M.isActive && (S = { ...S, ...re }),
				s && t.blockInitialAnimation && (Z = !1),
				Z &&
					(!(Y && G) || Ce) &&
					y.push(...Ae.map((te) => ({ animation: te, options: { type: _ } })));
		}
		if (w.size) {
			const P = {};
			w.forEach((_) => {
				const M = t.getBaseTarget(_),
					I = t.getValue(_);
				I && (I.liveStyle = !0), (P[_] = M ?? null);
			}),
				y.push({ animation: P });
		}
		let A = !!y.length;
		return (
			s &&
				(m.initial === !1 || m.initial === m.animate) &&
				!t.manuallyAnimateOnMount &&
				(A = !1),
			(s = !1),
			A ? r(y) : Promise.resolve()
		);
	}
	function d(h, m) {
		var g;
		if (i[h].isActive === m) return Promise.resolve();
		(g = t.variantChildren) === null ||
			g === void 0 ||
			g.forEach((w) => {
				var S;
				return (S = w.animationState) === null || S === void 0
					? void 0
					: S.setActive(h, m);
			}),
			(i[h].isActive = m);
		const y = c(h);
		for (const w in i) i[w].protectedKeys = {};
		return y;
	}
	return {
		animateChanges: c,
		setActive: d,
		setAnimateFunction: u,
		getState: () => i,
		reset: () => {
			(i = Zm()), (s = !0);
		},
	};
}
function yE(t, r) {
	return typeof r == "string" ? r !== t : Array.isArray(r) ? !ay(r, t) : !1;
}
function cr(t = !1) {
	return {
		isActive: t,
		protectedKeys: {},
		needsAnimating: {},
		prevResolvedValues: {},
	};
}
function Zm() {
	return {
		animate: cr(!0),
		whileInView: cr(),
		whileHover: cr(),
		whileTap: cr(),
		whileDrag: cr(),
		whileFocus: cr(),
		exit: cr(),
	};
}
class Qn {
	constructor(r) {
		(this.isMounted = !1), (this.node = r);
	}
	update() {}
}
class wE extends Qn {
	constructor(r) {
		super(r), r.animationState || (r.animationState = vE(r));
	}
	updateAnimationControlsSubscription() {
		const { animate: r } = this.node.getProps();
		Ma(r) && (this.unmountControls = r.subscribe(this.node));
	}
	mount() {
		this.updateAnimationControlsSubscription();
	}
	update() {
		const { animate: r } = this.node.getProps(),
			{ animate: i } = this.node.prevProps || {};
		r !== i && this.updateAnimationControlsSubscription();
	}
	unmount() {
		var r;
		this.node.animationState.reset(),
			(r = this.unmountControls) === null || r === void 0 || r.call(this);
	}
}
let xE = 0;
class SE extends Qn {
	constructor() {
		super(...arguments), (this.id = xE++);
	}
	update() {
		if (!this.node.presenceContext) return;
		const { isPresent: r, onExitComplete: i } = this.node.presenceContext,
			{ isPresent: s } = this.node.prevPresenceContext || {};
		if (!this.node.animationState || r === s) return;
		const l = this.node.animationState.setActive("exit", !r);
		i && !r && l.then(() => i(this.id));
	}
	mount() {
		const { register: r } = this.node.presenceContext || {};
		r && (this.unmount = r(this.id));
	}
	unmount() {}
}
const TE = { animation: { Feature: wE }, exit: { Feature: SE } };
function Po(t, r, i, s = { passive: !0 }) {
	return t.addEventListener(r, i, s), () => t.removeEventListener(r, i);
}
function Mo(t) {
	return { point: { x: t.pageX, y: t.pageY } };
}
const kE = (t) => (r) => yf(r) && t(r, Mo(r));
function vo(t, r, i, s) {
	return Po(t, r, kE(i), s);
}
const Jm = (t, r) => Math.abs(t - r);
function CE(t, r) {
	const i = Jm(t.x, r.x),
		s = Jm(t.y, r.y);
	return Math.sqrt(i ** 2 + s ** 2);
}
class Qy {
	constructor(
		r,
		i,
		{ transformPagePoint: s, contextWindow: l, dragSnapToOrigin: u = !1 } = {},
	) {
		if (
			((this.startEvent = null),
			(this.lastMoveEvent = null),
			(this.lastMoveEventInfo = null),
			(this.handlers = {}),
			(this.contextWindow = window),
			(this.updatePoint = () => {
				if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
				const y = oc(this.lastMoveEventInfo, this.history),
					w = this.startEvent !== null,
					S = CE(y.offset, { x: 0, y: 0 }) >= 3;
				if (!w && !S) return;
				const { point: b } = y,
					{ timestamp: A } = nt;
				this.history.push({ ...b, timestamp: A });
				const { onStart: P, onMove: _ } = this.handlers;
				w ||
					(P && P(this.lastMoveEvent, y),
					(this.startEvent = this.lastMoveEvent)),
					_ && _(this.lastMoveEvent, y);
			}),
			(this.handlePointerMove = (y, w) => {
				(this.lastMoveEvent = y),
					(this.lastMoveEventInfo = ic(w, this.transformPagePoint)),
					Me.update(this.updatePoint, !0);
			}),
			(this.handlePointerUp = (y, w) => {
				this.end();
				const { onEnd: S, onSessionEnd: b, resumeAnimation: A } = this.handlers;
				if (
					(this.dragSnapToOrigin && A && A(),
					!(this.lastMoveEvent && this.lastMoveEventInfo))
				)
					return;
				const P = oc(
					y.type === "pointercancel"
						? this.lastMoveEventInfo
						: ic(w, this.transformPagePoint),
					this.history,
				);
				this.startEvent && S && S(y, P), b && b(y, P);
			}),
			!yf(r))
		)
			return;
		(this.dragSnapToOrigin = u),
			(this.handlers = i),
			(this.transformPagePoint = s),
			(this.contextWindow = l || window);
		const c = Mo(r),
			d = ic(c, this.transformPagePoint),
			{ point: h } = d,
			{ timestamp: m } = nt;
		this.history = [{ ...h, timestamp: m }];
		const { onSessionStart: g } = i;
		g && g(r, oc(d, this.history)),
			(this.removeListeners = Oo(
				vo(this.contextWindow, "pointermove", this.handlePointerMove),
				vo(this.contextWindow, "pointerup", this.handlePointerUp),
				vo(this.contextWindow, "pointercancel", this.handlePointerUp),
			));
	}
	updateHandlers(r) {
		this.handlers = r;
	}
	end() {
		this.removeListeners && this.removeListeners(), qn(this.updatePoint);
	}
}
function ic(t, r) {
	return r ? { point: r(t.point) } : t;
}
function eg(t, r) {
	return { x: t.x - r.x, y: t.y - r.y };
}
function oc({ point: t }, r) {
	return {
		point: t,
		delta: eg(t, Xy(r)),
		offset: eg(t, EE(r)),
		velocity: PE(r, 0.1),
	};
}
function EE(t) {
	return t[0];
}
function Xy(t) {
	return t[t.length - 1];
}
function PE(t, r) {
	if (t.length < 2) return { x: 0, y: 0 };
	let i = t.length - 1,
		s = null;
	const l = Xy(t);
	for (; i >= 0 && ((s = t[i]), !(l.timestamp - s.timestamp > xn(r))); ) i--;
	if (!s) return { x: 0, y: 0 };
	const u = Sn(l.timestamp - s.timestamp);
	if (u === 0) return { x: 0, y: 0 };
	const c = { x: (l.x - s.x) / u, y: (l.y - s.y) / u };
	return c.x === 1 / 0 && (c.x = 0), c.y === 1 / 0 && (c.y = 0), c;
}
const Zy = 1e-4,
	AE = 1 - Zy,
	bE = 1 + Zy,
	Jy = 0.01,
	RE = 0 - Jy,
	jE = 0 + Jy;
function Rt(t) {
	return t.max - t.min;
}
function _E(t, r, i) {
	return Math.abs(t - r) <= i;
}
function tg(t, r, i, s = 0.5) {
	(t.origin = s),
		(t.originPoint = Ve(r.min, r.max, t.origin)),
		(t.scale = Rt(i) / Rt(r)),
		(t.translate = Ve(i.min, i.max, t.origin) - t.originPoint),
		((t.scale >= AE && t.scale <= bE) || isNaN(t.scale)) && (t.scale = 1),
		((t.translate >= RE && t.translate <= jE) || isNaN(t.translate)) &&
			(t.translate = 0);
}
function yo(t, r, i, s) {
	tg(t.x, r.x, i.x, s ? s.originX : void 0),
		tg(t.y, r.y, i.y, s ? s.originY : void 0);
}
function ng(t, r, i) {
	(t.min = i.min + r.min), (t.max = t.min + Rt(r));
}
function OE(t, r, i) {
	ng(t.x, r.x, i.x), ng(t.y, r.y, i.y);
}
function rg(t, r, i) {
	(t.min = r.min - i.min), (t.max = t.min + Rt(r));
}
function wo(t, r, i) {
	rg(t.x, r.x, i.x), rg(t.y, r.y, i.y);
}
function ME(t, { min: r, max: i }, s) {
	return (
		r !== void 0 && t < r
			? (t = s ? Ve(r, t, s.min) : Math.max(t, r))
			: i !== void 0 && t > i && (t = s ? Ve(i, t, s.max) : Math.min(t, i)),
		t
	);
}
function ig(t, r, i) {
	return {
		min: r !== void 0 ? t.min + r : void 0,
		max: i !== void 0 ? t.max + i - (t.max - t.min) : void 0,
	};
}
function DE(t, { top: r, left: i, bottom: s, right: l }) {
	return { x: ig(t.x, i, l), y: ig(t.y, r, s) };
}
function og(t, r) {
	let i = r.min - t.min,
		s = r.max - t.max;
	return r.max - r.min < t.max - t.min && ([i, s] = [s, i]), { min: i, max: s };
}
function LE(t, r) {
	return { x: og(t.x, r.x), y: og(t.y, r.y) };
}
function IE(t, r) {
	let i = 0.5;
	const s = Rt(t),
		l = Rt(r);
	return (
		l > s
			? (i = ci(r.min, r.max - s, t.min))
			: s > l && (i = ci(t.min, t.max - l, r.min)),
		Tn(0, 1, i)
	);
}
function NE(t, r) {
	const i = {};
	return (
		r.min !== void 0 && (i.min = r.min - t.min),
		r.max !== void 0 && (i.max = r.max - t.min),
		i
	);
}
const Vc = 0.35;
function VE(t = Vc) {
	return (
		t === !1 ? (t = 0) : t === !0 && (t = Vc),
		{ x: sg(t, "left", "right"), y: sg(t, "top", "bottom") }
	);
}
function sg(t, r, i) {
	return { min: ag(t, r), max: ag(t, i) };
}
function ag(t, r) {
	return typeof t == "number" ? t : t[r] || 0;
}
const lg = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
	Xr = () => ({ x: lg(), y: lg() }),
	ug = () => ({ min: 0, max: 0 }),
	Ue = () => ({ x: ug(), y: ug() });
function Nt(t) {
	return [t("x"), t("y")];
}
function e0({ top: t, left: r, right: i, bottom: s }) {
	return { x: { min: r, max: i }, y: { min: t, max: s } };
}
function zE({ x: t, y: r }) {
	return { top: r.min, right: t.max, bottom: r.max, left: t.min };
}
function FE(t, r) {
	if (!r) return t;
	const i = r({ x: t.left, y: t.top }),
		s = r({ x: t.right, y: t.bottom });
	return { top: i.y, left: i.x, bottom: s.y, right: s.x };
}
function sc(t) {
	return t === void 0 || t === 1;
}
function zc({ scale: t, scaleX: r, scaleY: i }) {
	return !sc(t) || !sc(r) || !sc(i);
}
function fr(t) {
	return (
		zc(t) ||
		t0(t) ||
		t.z ||
		t.rotate ||
		t.rotateX ||
		t.rotateY ||
		t.skewX ||
		t.skewY
	);
}
function t0(t) {
	return cg(t.x) || cg(t.y);
}
function cg(t) {
	return t && t !== "0%";
}
function Sa(t, r, i) {
	const s = t - i,
		l = r * s;
	return i + l;
}
function fg(t, r, i, s, l) {
	return l !== void 0 && (t = Sa(t, l, s)), Sa(t, i, s) + r;
}
function Fc(t, r = 0, i = 1, s, l) {
	(t.min = fg(t.min, r, i, s, l)), (t.max = fg(t.max, r, i, s, l));
}
function n0(t, { x: r, y: i }) {
	Fc(t.x, r.translate, r.scale, r.originPoint),
		Fc(t.y, i.translate, i.scale, i.originPoint);
}
const dg = 0.999999999999,
	hg = 1.0000000000001;
function $E(t, r, i, s = !1) {
	const l = i.length;
	if (!l) return;
	r.x = r.y = 1;
	let u, c;
	for (let d = 0; d < l; d++) {
		(u = i[d]), (c = u.projectionDelta);
		const { visualElement: h } = u.options;
		(h && h.props.style && h.props.style.display === "contents") ||
			(s &&
				u.options.layoutScroll &&
				u.scroll &&
				u !== u.root &&
				Jr(t, { x: -u.scroll.offset.x, y: -u.scroll.offset.y }),
			c && ((r.x *= c.x.scale), (r.y *= c.y.scale), n0(t, c)),
			s && fr(u.latestValues) && Jr(t, u.latestValues));
	}
	r.x < hg && r.x > dg && (r.x = 1), r.y < hg && r.y > dg && (r.y = 1);
}
function Zr(t, r) {
	(t.min = t.min + r), (t.max = t.max + r);
}
function pg(t, r, i, s, l = 0.5) {
	const u = Ve(t.min, t.max, l);
	Fc(t, r, i, u, s);
}
function Jr(t, r) {
	pg(t.x, r.x, r.scaleX, r.scale, r.originX),
		pg(t.y, r.y, r.scaleY, r.scale, r.originY);
}
function r0(t, r) {
	return e0(FE(t.getBoundingClientRect(), r));
}
function BE(t, r, i) {
	const s = r0(t, i),
		{ scroll: l } = r;
	return l && (Zr(s.x, l.offset.x), Zr(s.y, l.offset.y)), s;
}
const i0 = ({ current: t }) => (t ? t.ownerDocument.defaultView : null),
	UE = new WeakMap();
class HE {
	constructor(r) {
		(this.openDragLock = null),
			(this.isDragging = !1),
			(this.currentDirection = null),
			(this.originPoint = { x: 0, y: 0 }),
			(this.constraints = !1),
			(this.hasMutatedConstraints = !1),
			(this.elastic = Ue()),
			(this.visualElement = r);
	}
	start(r, { snapToCursor: i = !1 } = {}) {
		const { presenceContext: s } = this.visualElement;
		if (s && s.isPresent === !1) return;
		const l = (g) => {
				const { dragSnapToOrigin: y } = this.getProps();
				y ? this.pauseAnimation() : this.stopAnimation(),
					i && this.snapToCursor(Mo(g).point);
			},
			u = (g, y) => {
				const { drag: w, dragPropagation: S, onDragStart: b } = this.getProps();
				if (
					w &&
					!S &&
					(this.openDragLock && this.openDragLock(),
					(this.openDragLock = Vk(w)),
					!this.openDragLock)
				)
					return;
				(this.isDragging = !0),
					(this.currentDirection = null),
					this.resolveConstraints(),
					this.visualElement.projection &&
						((this.visualElement.projection.isAnimationBlocked = !0),
						(this.visualElement.projection.target = void 0)),
					Nt((P) => {
						let _ = this.getAxisMotionValue(P).get() || 0;
						if (sn.test(_)) {
							const { projection: M } = this.visualElement;
							if (M && M.layout) {
								const I = M.layout.layoutBox[P];
								I && (_ = Rt(I) * (parseFloat(_) / 100));
							}
						}
						this.originPoint[P] = _;
					}),
					b && Me.postRender(() => b(g, y)),
					jc(this.visualElement, "transform");
				const { animationState: A } = this.visualElement;
				A && A.setActive("whileDrag", !0);
			},
			c = (g, y) => {
				const {
					dragPropagation: w,
					dragDirectionLock: S,
					onDirectionLock: b,
					onDrag: A,
				} = this.getProps();
				if (!w && !this.openDragLock) return;
				const { offset: P } = y;
				if (S && this.currentDirection === null) {
					(this.currentDirection = WE(P)),
						this.currentDirection !== null && b && b(this.currentDirection);
					return;
				}
				this.updateAxis("x", y.point, P),
					this.updateAxis("y", y.point, P),
					this.visualElement.render(),
					A && A(g, y);
			},
			d = (g, y) => this.stop(g, y),
			h = () =>
				Nt((g) => {
					var y;
					return (
						this.getAnimationState(g) === "paused" &&
						((y = this.getAxisMotionValue(g).animation) === null || y === void 0
							? void 0
							: y.play())
					);
				}),
			{ dragSnapToOrigin: m } = this.getProps();
		this.panSession = new Qy(
			r,
			{
				onSessionStart: l,
				onStart: u,
				onMove: c,
				onSessionEnd: d,
				resumeAnimation: h,
			},
			{
				transformPagePoint: this.visualElement.getTransformPagePoint(),
				dragSnapToOrigin: m,
				contextWindow: i0(this.visualElement),
			},
		);
	}
	stop(r, i) {
		const s = this.isDragging;
		if ((this.cancel(), !s)) return;
		const { velocity: l } = i;
		this.startAnimation(l);
		const { onDragEnd: u } = this.getProps();
		u && Me.postRender(() => u(r, i));
	}
	cancel() {
		this.isDragging = !1;
		const { projection: r, animationState: i } = this.visualElement;
		r && (r.isAnimationBlocked = !1),
			this.panSession && this.panSession.end(),
			(this.panSession = void 0);
		const { dragPropagation: s } = this.getProps();
		!s &&
			this.openDragLock &&
			(this.openDragLock(), (this.openDragLock = null)),
			i && i.setActive("whileDrag", !1);
	}
	updateAxis(r, i, s) {
		const { drag: l } = this.getProps();
		if (!s || !Qs(r, l, this.currentDirection)) return;
		const u = this.getAxisMotionValue(r);
		let c = this.originPoint[r] + s[r];
		this.constraints &&
			this.constraints[r] &&
			(c = ME(c, this.constraints[r], this.elastic[r])),
			u.set(c);
	}
	resolveConstraints() {
		var r;
		const { dragConstraints: i, dragElastic: s } = this.getProps(),
			l =
				this.visualElement.projection && !this.visualElement.projection.layout
					? this.visualElement.projection.measure(!1)
					: (r = this.visualElement.projection) === null || r === void 0
						? void 0
						: r.layout,
			u = this.constraints;
		i && Yr(i)
			? this.constraints || (this.constraints = this.resolveRefConstraints())
			: i && l
				? (this.constraints = DE(l.layoutBox, i))
				: (this.constraints = !1),
			(this.elastic = VE(s)),
			u !== this.constraints &&
				l &&
				this.constraints &&
				!this.hasMutatedConstraints &&
				Nt((c) => {
					this.constraints !== !1 &&
						this.getAxisMotionValue(c) &&
						(this.constraints[c] = NE(l.layoutBox[c], this.constraints[c]));
				});
	}
	resolveRefConstraints() {
		const { dragConstraints: r, onMeasureDragConstraints: i } = this.getProps();
		if (!r || !Yr(r)) return !1;
		const s = r.current,
			{ projection: l } = this.visualElement;
		if (!l || !l.layout) return !1;
		const u = BE(s, l.root, this.visualElement.getTransformPagePoint());
		let c = LE(l.layout.layoutBox, u);
		if (i) {
			const d = i(zE(c));
			(this.hasMutatedConstraints = !!d), d && (c = e0(d));
		}
		return c;
	}
	startAnimation(r) {
		const {
				drag: i,
				dragMomentum: s,
				dragElastic: l,
				dragTransition: u,
				dragSnapToOrigin: c,
				onDragTransitionEnd: d,
			} = this.getProps(),
			h = this.constraints || {},
			m = Nt((g) => {
				if (!Qs(g, i, this.currentDirection)) return;
				let y = (h && h[g]) || {};
				c && (y = { min: 0, max: 0 });
				const w = l ? 200 : 1e6,
					S = l ? 40 : 1e7,
					b = {
						type: "inertia",
						velocity: s ? r[g] : 0,
						bounceStiffness: w,
						bounceDamping: S,
						timeConstant: 750,
						restDelta: 1,
						restSpeed: 10,
						...u,
						...y,
					};
				return this.startAxisValueAnimation(g, b);
			});
		return Promise.all(m).then(d);
	}
	startAxisValueAnimation(r, i) {
		const s = this.getAxisMotionValue(r);
		return (
			jc(this.visualElement, r), s.start(_f(r, s, 0, i, this.visualElement, !1))
		);
	}
	stopAnimation() {
		Nt((r) => this.getAxisMotionValue(r).stop());
	}
	pauseAnimation() {
		Nt((r) => {
			var i;
			return (i = this.getAxisMotionValue(r).animation) === null || i === void 0
				? void 0
				: i.pause();
		});
	}
	getAnimationState(r) {
		var i;
		return (i = this.getAxisMotionValue(r).animation) === null || i === void 0
			? void 0
			: i.state;
	}
	getAxisMotionValue(r) {
		const i = `_drag${r.toUpperCase()}`,
			s = this.visualElement.getProps(),
			l = s[i];
		return (
			l ||
			this.visualElement.getValue(r, (s.initial ? s.initial[r] : void 0) || 0)
		);
	}
	snapToCursor(r) {
		Nt((i) => {
			const { drag: s } = this.getProps();
			if (!Qs(i, s, this.currentDirection)) return;
			const { projection: l } = this.visualElement,
				u = this.getAxisMotionValue(i);
			if (l && l.layout) {
				const { min: c, max: d } = l.layout.layoutBox[i];
				u.set(r[i] - Ve(c, d, 0.5));
			}
		});
	}
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		const { drag: r, dragConstraints: i } = this.getProps(),
			{ projection: s } = this.visualElement;
		if (!Yr(i) || !s || !this.constraints) return;
		this.stopAnimation();
		const l = { x: 0, y: 0 };
		Nt((c) => {
			const d = this.getAxisMotionValue(c);
			if (d && this.constraints !== !1) {
				const h = d.get();
				l[c] = IE({ min: h, max: h }, this.constraints[c]);
			}
		});
		const { transformTemplate: u } = this.visualElement.getProps();
		(this.visualElement.current.style.transform = u ? u({}, "") : "none"),
			s.root && s.root.updateScroll(),
			s.updateLayout(),
			this.resolveConstraints(),
			Nt((c) => {
				if (!Qs(c, r, null)) return;
				const d = this.getAxisMotionValue(c),
					{ min: h, max: m } = this.constraints[c];
				d.set(Ve(h, m, l[c]));
			});
	}
	addListeners() {
		if (!this.visualElement.current) return;
		UE.set(this.visualElement, this);
		const r = this.visualElement.current,
			i = vo(r, "pointerdown", (h) => {
				const { drag: m, dragListener: g = !0 } = this.getProps();
				m && g && this.start(h);
			}),
			s = () => {
				const { dragConstraints: h } = this.getProps();
				Yr(h) && h.current && (this.constraints = this.resolveRefConstraints());
			},
			{ projection: l } = this.visualElement,
			u = l.addEventListener("measure", s);
		l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()),
			Me.read(s);
		const c = Po(window, "resize", () => this.scalePositionWithinConstraints()),
			d = l.addEventListener(
				"didUpdate",
				({ delta: h, hasLayoutChanged: m }) => {
					this.isDragging &&
						m &&
						(Nt((g) => {
							const y = this.getAxisMotionValue(g);
							y &&
								((this.originPoint[g] += h[g].translate),
								y.set(y.get() + h[g].translate));
						}),
						this.visualElement.render());
				},
			);
		return () => {
			c(), i(), u(), d && d();
		};
	}
	getProps() {
		const r = this.visualElement.getProps(),
			{
				drag: i = !1,
				dragDirectionLock: s = !1,
				dragPropagation: l = !1,
				dragConstraints: u = !1,
				dragElastic: c = Vc,
				dragMomentum: d = !0,
			} = r;
		return {
			...r,
			drag: i,
			dragDirectionLock: s,
			dragPropagation: l,
			dragConstraints: u,
			dragElastic: c,
			dragMomentum: d,
		};
	}
}
function Qs(t, r, i) {
	return (r === !0 || r === t) && (i === null || i === t);
}
function WE(t, r = 10) {
	let i = null;
	return Math.abs(t.y) > r ? (i = "y") : Math.abs(t.x) > r && (i = "x"), i;
}
class KE extends Qn {
	constructor(r) {
		super(r),
			(this.removeGroupControls = bt),
			(this.removeListeners = bt),
			(this.controls = new HE(r));
	}
	mount() {
		const { dragControls: r } = this.node.getProps();
		r && (this.removeGroupControls = r.subscribe(this.controls)),
			(this.removeListeners = this.controls.addListeners() || bt);
	}
	unmount() {
		this.removeGroupControls(), this.removeListeners();
	}
}
const mg = (t) => (r, i) => {
	t && Me.postRender(() => t(r, i));
};
class qE extends Qn {
	constructor() {
		super(...arguments), (this.removePointerDownListener = bt);
	}
	onPointerDown(r) {
		this.session = new Qy(r, this.createPanHandlers(), {
			transformPagePoint: this.node.getTransformPagePoint(),
			contextWindow: i0(this.node),
		});
	}
	createPanHandlers() {
		const {
			onPanSessionStart: r,
			onPanStart: i,
			onPan: s,
			onPanEnd: l,
		} = this.node.getProps();
		return {
			onSessionStart: mg(r),
			onStart: mg(i),
			onMove: s,
			onEnd: (u, c) => {
				delete this.session, l && Me.postRender(() => l(u, c));
			},
		};
	}
	mount() {
		this.removePointerDownListener = vo(this.node.current, "pointerdown", (r) =>
			this.onPointerDown(r),
		);
	}
	update() {
		this.session && this.session.updateHandlers(this.createPanHandlers());
	}
	unmount() {
		this.removePointerDownListener(), this.session && this.session.end();
	}
}
const oa = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function gg(t, r) {
	return r.max === r.min ? 0 : (t / (r.max - r.min)) * 100;
}
const lo = {
		correct: (t, r) => {
			if (!r.target) return t;
			if (typeof t == "string")
				if (le.test(t)) t = parseFloat(t);
				else return t;
			const i = gg(t, r.target.x),
				s = gg(t, r.target.y);
			return `${i}% ${s}%`;
		},
	},
	GE = {
		correct: (t, { treeScale: r, projectionDelta: i }) => {
			const s = t,
				l = Gn.parse(t);
			if (l.length > 5) return s;
			const u = Gn.createTransformer(t),
				c = typeof l[0] != "number" ? 1 : 0,
				d = i.x.scale * r.x,
				h = i.y.scale * r.y;
			(l[0 + c] /= d), (l[1 + c] /= h);
			const m = Ve(d, h, 0.5);
			return (
				typeof l[2 + c] == "number" && (l[2 + c] /= m),
				typeof l[3 + c] == "number" && (l[3 + c] /= m),
				u(l)
			);
		},
	};
class YE extends D.Component {
	componentDidMount() {
		const {
				visualElement: r,
				layoutGroup: i,
				switchLayoutGroup: s,
				layoutId: l,
			} = this.props,
			{ projection: u } = r;
		vk(QE),
			u &&
				(i.group && i.group.add(u),
				s && s.register && l && s.register(u),
				u.root.didUpdate(),
				u.addEventListener("animationComplete", () => {
					this.safeToRemove();
				}),
				u.setOptions({
					...u.options,
					onExitComplete: () => this.safeToRemove(),
				})),
			(oa.hasEverUpdated = !0);
	}
	getSnapshotBeforeUpdate(r) {
		const {
				layoutDependency: i,
				visualElement: s,
				drag: l,
				isPresent: u,
			} = this.props,
			c = s.projection;
		return (
			c &&
				((c.isPresent = u),
				l || r.layoutDependency !== i || i === void 0
					? c.willUpdate()
					: this.safeToRemove(),
				r.isPresent !== u &&
					(u
						? c.promote()
						: c.relegate() ||
							Me.postRender(() => {
								const d = c.getStack();
								(!d || !d.members.length) && this.safeToRemove();
							}))),
			null
		);
	}
	componentDidUpdate() {
		const { projection: r } = this.props.visualElement;
		r &&
			(r.root.didUpdate(),
			of.postRender(() => {
				!r.currentAnimation && r.isLead() && this.safeToRemove();
			}));
	}
	componentWillUnmount() {
		const {
				visualElement: r,
				layoutGroup: i,
				switchLayoutGroup: s,
			} = this.props,
			{ projection: l } = r;
		l &&
			(l.scheduleCheckAfterUnmount(),
			i && i.group && i.group.remove(l),
			s && s.deregister && s.deregister(l));
	}
	safeToRemove() {
		const { safeToRemove: r } = this.props;
		r && r();
	}
	render() {
		return null;
	}
}
function o0(t) {
	const [r, i] = MT(),
		s = D.useContext(Vv);
	return k.jsx(YE, {
		...t,
		layoutGroup: s,
		switchLayoutGroup: D.useContext(Gv),
		isPresent: r,
		safeToRemove: i,
	});
}
const QE = {
	borderRadius: {
		...lo,
		applyTo: [
			"borderTopLeftRadius",
			"borderTopRightRadius",
			"borderBottomLeftRadius",
			"borderBottomRightRadius",
		],
	},
	borderTopLeftRadius: lo,
	borderTopRightRadius: lo,
	borderBottomLeftRadius: lo,
	borderBottomRightRadius: lo,
	boxShadow: GE,
};
function XE(t, r, i) {
	const s = ut(t) ? t : Co(t);
	return s.start(_f("", s, r, i)), s.animation;
}
function ZE(t) {
	return t instanceof SVGElement && t.tagName !== "svg";
}
const JE = (t, r) => t.depth - r.depth;
class eP {
	constructor() {
		(this.children = []), (this.isDirty = !1);
	}
	add(r) {
		wf(this.children, r), (this.isDirty = !0);
	}
	remove(r) {
		xf(this.children, r), (this.isDirty = !0);
	}
	forEach(r) {
		this.isDirty && this.children.sort(JE),
			(this.isDirty = !1),
			this.children.forEach(r);
	}
}
function tP(t, r) {
	const i = an.now(),
		s = ({ timestamp: l }) => {
			const u = l - i;
			u >= r && (qn(s), t(u - r));
		};
	return Me.read(s, !0), () => qn(s);
}
const s0 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
	nP = s0.length,
	vg = (t) => (typeof t == "string" ? parseFloat(t) : t),
	yg = (t) => typeof t == "number" || le.test(t);
function rP(t, r, i, s, l, u) {
	l
		? ((t.opacity = Ve(0, i.opacity !== void 0 ? i.opacity : 1, iP(s))),
			(t.opacityExit = Ve(r.opacity !== void 0 ? r.opacity : 1, 0, oP(s))))
		: u &&
			(t.opacity = Ve(
				r.opacity !== void 0 ? r.opacity : 1,
				i.opacity !== void 0 ? i.opacity : 1,
				s,
			));
	for (let c = 0; c < nP; c++) {
		const d = `border${s0[c]}Radius`;
		let h = wg(r, d),
			m = wg(i, d);
		if (h === void 0 && m === void 0) continue;
		h || (h = 0),
			m || (m = 0),
			h === 0 || m === 0 || yg(h) === yg(m)
				? ((t[d] = Math.max(Ve(vg(h), vg(m), s), 0)),
					(sn.test(m) || sn.test(h)) && (t[d] += "%"))
				: (t[d] = m);
	}
	(r.rotate || i.rotate) && (t.rotate = Ve(r.rotate || 0, i.rotate || 0, s));
}
function wg(t, r) {
	return t[r] !== void 0 ? t[r] : t.borderRadius;
}
const iP = a0(0, 0.5, Cy),
	oP = a0(0.5, 0.95, bt);
function a0(t, r, i) {
	return (s) => (s < t ? 0 : s > r ? 1 : i(ci(t, r, s)));
}
function xg(t, r) {
	(t.min = r.min), (t.max = r.max);
}
function It(t, r) {
	xg(t.x, r.x), xg(t.y, r.y);
}
function Sg(t, r) {
	(t.translate = r.translate),
		(t.scale = r.scale),
		(t.originPoint = r.originPoint),
		(t.origin = r.origin);
}
function Tg(t, r, i, s, l) {
	return (
		(t -= r), (t = Sa(t, 1 / i, s)), l !== void 0 && (t = Sa(t, 1 / l, s)), t
	);
}
function sP(t, r = 0, i = 1, s = 0.5, l, u = t, c = t) {
	if (
		(sn.test(r) &&
			((r = parseFloat(r)), (r = Ve(c.min, c.max, r / 100) - c.min)),
		typeof r != "number")
	)
		return;
	let d = Ve(u.min, u.max, s);
	t === u && (d -= r),
		(t.min = Tg(t.min, r, i, d, l)),
		(t.max = Tg(t.max, r, i, d, l));
}
function kg(t, r, [i, s, l], u, c) {
	sP(t, r[i], r[s], r[l], r.scale, u, c);
}
const aP = ["x", "scaleX", "originX"],
	lP = ["y", "scaleY", "originY"];
function Cg(t, r, i, s) {
	kg(t.x, r, aP, i ? i.x : void 0, s ? s.x : void 0),
		kg(t.y, r, lP, i ? i.y : void 0, s ? s.y : void 0);
}
function Eg(t) {
	return t.translate === 0 && t.scale === 1;
}
function l0(t) {
	return Eg(t.x) && Eg(t.y);
}
function Pg(t, r) {
	return t.min === r.min && t.max === r.max;
}
function uP(t, r) {
	return Pg(t.x, r.x) && Pg(t.y, r.y);
}
function Ag(t, r) {
	return (
		Math.round(t.min) === Math.round(r.min) &&
		Math.round(t.max) === Math.round(r.max)
	);
}
function u0(t, r) {
	return Ag(t.x, r.x) && Ag(t.y, r.y);
}
function bg(t) {
	return Rt(t.x) / Rt(t.y);
}
function Rg(t, r) {
	return (
		t.translate === r.translate &&
		t.scale === r.scale &&
		t.originPoint === r.originPoint
	);
}
class cP {
	constructor() {
		this.members = [];
	}
	add(r) {
		wf(this.members, r), r.scheduleRender();
	}
	remove(r) {
		if (
			(xf(this.members, r),
			r === this.prevLead && (this.prevLead = void 0),
			r === this.lead)
		) {
			const i = this.members[this.members.length - 1];
			i && this.promote(i);
		}
	}
	relegate(r) {
		const i = this.members.findIndex((l) => r === l);
		if (i === 0) return !1;
		let s;
		for (let l = i; l >= 0; l--) {
			const u = this.members[l];
			if (u.isPresent !== !1) {
				s = u;
				break;
			}
		}
		return s ? (this.promote(s), !0) : !1;
	}
	promote(r, i) {
		const s = this.lead;
		if (r !== s && ((this.prevLead = s), (this.lead = r), r.show(), s)) {
			s.instance && s.scheduleRender(),
				r.scheduleRender(),
				(r.resumeFrom = s),
				i && (r.resumeFrom.preserveOpacity = !0),
				s.snapshot &&
					((r.snapshot = s.snapshot),
					(r.snapshot.latestValues = s.animationValues || s.latestValues)),
				r.root && r.root.isUpdating && (r.isLayoutDirty = !0);
			const { crossfade: l } = r.options;
			l === !1 && s.hide();
		}
	}
	exitAnimationComplete() {
		this.members.forEach((r) => {
			const { options: i, resumingFrom: s } = r;
			i.onExitComplete && i.onExitComplete(),
				s && s.options.onExitComplete && s.options.onExitComplete();
		});
	}
	scheduleRender() {
		this.members.forEach((r) => {
			r.instance && r.scheduleRender(!1);
		});
	}
	removeLeadSnapshot() {
		this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
	}
}
function fP(t, r, i) {
	let s = "";
	const l = t.x.translate / r.x,
		u = t.y.translate / r.y,
		c = i?.z || 0;
	if (
		((l || u || c) && (s = `translate3d(${l}px, ${u}px, ${c}px) `),
		(r.x !== 1 || r.y !== 1) && (s += `scale(${1 / r.x}, ${1 / r.y}) `),
		i)
	) {
		const {
			transformPerspective: m,
			rotate: g,
			rotateX: y,
			rotateY: w,
			skewX: S,
			skewY: b,
		} = i;
		m && (s = `perspective(${m}px) ${s}`),
			g && (s += `rotate(${g}deg) `),
			y && (s += `rotateX(${y}deg) `),
			w && (s += `rotateY(${w}deg) `),
			S && (s += `skewX(${S}deg) `),
			b && (s += `skewY(${b}deg) `);
	}
	const d = t.x.scale * r.x,
		h = t.y.scale * r.y;
	return (d !== 1 || h !== 1) && (s += `scale(${d}, ${h})`), s || "none";
}
const dr = {
		type: "projectionFrame",
		totalNodes: 0,
		resolvedTargetDeltas: 0,
		recalculatedProjection: 0,
	},
	po = typeof window < "u" && window.MotionDebug !== void 0,
	ac = ["", "X", "Y", "Z"],
	dP = { visibility: "hidden" },
	jg = 1e3;
let hP = 0;
function lc(t, r, i, s) {
	const { latestValues: l } = r;
	l[t] && ((i[t] = l[t]), r.setStaticValue(t, 0), s && (s[t] = 0));
}
function c0(t) {
	if (((t.hasCheckedOptimisedAppear = !0), t.root === t)) return;
	const { visualElement: r } = t.options;
	if (!r) return;
	const i = vy(r);
	if (window.MotionHasOptimisedAnimation(i, "transform")) {
		const { layout: l, layoutId: u } = t.options;
		window.MotionCancelOptimisedAnimation(i, "transform", Me, !(l || u));
	}
	const { parent: s } = t;
	s && !s.hasCheckedOptimisedAppear && c0(s);
}
function f0({
	attachResizeListener: t,
	defaultParent: r,
	measureScroll: i,
	checkIsScrollRoot: s,
	resetTransform: l,
}) {
	return class {
		constructor(c = {}, d = r?.()) {
			(this.id = hP++),
				(this.animationId = 0),
				(this.children = new Set()),
				(this.options = {}),
				(this.isTreeAnimating = !1),
				(this.isAnimationBlocked = !1),
				(this.isLayoutDirty = !1),
				(this.isProjectionDirty = !1),
				(this.isSharedProjectionDirty = !1),
				(this.isTransformDirty = !1),
				(this.updateManuallyBlocked = !1),
				(this.updateBlockedByResize = !1),
				(this.isUpdating = !1),
				(this.isSVG = !1),
				(this.needsReset = !1),
				(this.shouldResetTransform = !1),
				(this.hasCheckedOptimisedAppear = !1),
				(this.treeScale = { x: 1, y: 1 }),
				(this.eventHandlers = new Map()),
				(this.hasTreeAnimated = !1),
				(this.updateScheduled = !1),
				(this.scheduleUpdate = () => this.update()),
				(this.projectionUpdateScheduled = !1),
				(this.checkUpdateFailed = () => {
					this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
				}),
				(this.updateProjection = () => {
					(this.projectionUpdateScheduled = !1),
						po &&
							(dr.totalNodes =
								dr.resolvedTargetDeltas =
								dr.recalculatedProjection =
									0),
						this.nodes.forEach(gP),
						this.nodes.forEach(SP),
						this.nodes.forEach(TP),
						this.nodes.forEach(vP),
						po && window.MotionDebug.record(dr);
				}),
				(this.resolvedRelativeTargetAt = 0),
				(this.hasProjected = !1),
				(this.isVisible = !0),
				(this.animationProgress = 0),
				(this.sharedNodes = new Map()),
				(this.latestValues = c),
				(this.root = d ? d.root || d : this),
				(this.path = d ? [...d.path, d] : []),
				(this.parent = d),
				(this.depth = d ? d.depth + 1 : 0);
			for (let h = 0; h < this.path.length; h++)
				this.path[h].shouldResetTransform = !0;
			this.root === this && (this.nodes = new eP());
		}
		addEventListener(c, d) {
			return (
				this.eventHandlers.has(c) || this.eventHandlers.set(c, new Sf()),
				this.eventHandlers.get(c).add(d)
			);
		}
		notifyListeners(c, ...d) {
			const h = this.eventHandlers.get(c);
			h && h.notify(...d);
		}
		hasListeners(c) {
			return this.eventHandlers.has(c);
		}
		mount(c, d = this.root.hasTreeAnimated) {
			if (this.instance) return;
			(this.isSVG = ZE(c)), (this.instance = c);
			const { layoutId: h, layout: m, visualElement: g } = this.options;
			if (
				(g && !g.current && g.mount(c),
				this.root.nodes.add(this),
				this.parent && this.parent.children.add(this),
				d && (m || h) && (this.isLayoutDirty = !0),
				t)
			) {
				let y;
				const w = () => (this.root.updateBlockedByResize = !1);
				t(c, () => {
					(this.root.updateBlockedByResize = !0),
						y && y(),
						(y = tP(w, 250)),
						oa.hasAnimatedSinceResize &&
							((oa.hasAnimatedSinceResize = !1), this.nodes.forEach(Og));
				});
			}
			h && this.root.registerSharedNode(h, this),
				this.options.animate !== !1 &&
					g &&
					(h || m) &&
					this.addEventListener(
						"didUpdate",
						({
							delta: y,
							hasLayoutChanged: w,
							hasRelativeTargetChanged: S,
							layout: b,
						}) => {
							if (this.isTreeAnimationBlocked()) {
								(this.target = void 0), (this.relativeTarget = void 0);
								return;
							}
							const A =
									this.options.transition || g.getDefaultTransition() || AP,
								{ onLayoutAnimationStart: P, onLayoutAnimationComplete: _ } =
									g.getProps(),
								M = !this.targetLayout || !u0(this.targetLayout, b) || S,
								I = !w && S;
							if (
								this.options.layoutRoot ||
								(this.resumeFrom && this.resumeFrom.instance) ||
								I ||
								(w && (M || !this.currentAnimation))
							) {
								this.resumeFrom &&
									((this.resumingFrom = this.resumeFrom),
									(this.resumingFrom.resumingFrom = void 0)),
									this.setAnimationOrigin(y, I);
								const H = { ...mf(A, "layout"), onPlay: P, onComplete: _ };
								(g.shouldReduceMotion || this.options.layoutRoot) &&
									((H.delay = 0), (H.type = !1)),
									this.startAnimation(H);
							} else
								w || Og(this),
									this.isLead() &&
										this.options.onExitComplete &&
										this.options.onExitComplete();
							this.targetLayout = b;
						},
					);
		}
		unmount() {
			this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
			const c = this.getStack();
			c && c.remove(this),
				this.parent && this.parent.children.delete(this),
				(this.instance = void 0),
				qn(this.updateProjection);
		}
		blockUpdate() {
			this.updateManuallyBlocked = !0;
		}
		unblockUpdate() {
			this.updateManuallyBlocked = !1;
		}
		isUpdateBlocked() {
			return this.updateManuallyBlocked || this.updateBlockedByResize;
		}
		isTreeAnimationBlocked() {
			return (
				this.isAnimationBlocked ||
				(this.parent && this.parent.isTreeAnimationBlocked()) ||
				!1
			);
		}
		startUpdate() {
			this.isUpdateBlocked() ||
				((this.isUpdating = !0),
				this.nodes && this.nodes.forEach(kP),
				this.animationId++);
		}
		getTransformTemplate() {
			const { visualElement: c } = this.options;
			return c && c.getProps().transformTemplate;
		}
		willUpdate(c = !0) {
			if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
				this.options.onExitComplete && this.options.onExitComplete();
				return;
			}
			if (
				(window.MotionCancelOptimisedAnimation &&
					!this.hasCheckedOptimisedAppear &&
					c0(this),
				!this.root.isUpdating && this.root.startUpdate(),
				this.isLayoutDirty)
			)
				return;
			this.isLayoutDirty = !0;
			for (let g = 0; g < this.path.length; g++) {
				const y = this.path[g];
				(y.shouldResetTransform = !0),
					y.updateScroll("snapshot"),
					y.options.layoutRoot && y.willUpdate(!1);
			}
			const { layoutId: d, layout: h } = this.options;
			if (d === void 0 && !h) return;
			const m = this.getTransformTemplate();
			(this.prevTransformTemplateValue = m ? m(this.latestValues, "") : void 0),
				this.updateSnapshot(),
				c && this.notifyListeners("willUpdate");
		}
		update() {
			if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
				this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(_g);
				return;
			}
			this.isUpdating || this.nodes.forEach(wP),
				(this.isUpdating = !1),
				this.nodes.forEach(xP),
				this.nodes.forEach(pP),
				this.nodes.forEach(mP),
				this.clearAllSnapshots();
			const d = an.now();
			(nt.delta = Tn(0, 1e3 / 60, d - nt.timestamp)),
				(nt.timestamp = d),
				(nt.isProcessing = !0),
				Zu.update.process(nt),
				Zu.preRender.process(nt),
				Zu.render.process(nt),
				(nt.isProcessing = !1);
		}
		didUpdate() {
			this.updateScheduled ||
				((this.updateScheduled = !0), of.read(this.scheduleUpdate));
		}
		clearAllSnapshots() {
			this.nodes.forEach(yP), this.sharedNodes.forEach(CP);
		}
		scheduleUpdateProjection() {
			this.projectionUpdateScheduled ||
				((this.projectionUpdateScheduled = !0),
				Me.preRender(this.updateProjection, !1, !0));
		}
		scheduleCheckAfterUnmount() {
			Me.postRender(() => {
				this.isLayoutDirty
					? this.root.didUpdate()
					: this.root.checkUpdateFailed();
			});
		}
		updateSnapshot() {
			this.snapshot || !this.instance || (this.snapshot = this.measure());
		}
		updateLayout() {
			if (
				!this.instance ||
				(this.updateScroll(),
				!(this.options.alwaysMeasureLayout && this.isLead()) &&
					!this.isLayoutDirty)
			)
				return;
			if (this.resumeFrom && !this.resumeFrom.instance)
				for (let h = 0; h < this.path.length; h++) this.path[h].updateScroll();
			const c = this.layout;
			(this.layout = this.measure(!1)),
				(this.layoutCorrected = Ue()),
				(this.isLayoutDirty = !1),
				(this.projectionDelta = void 0),
				this.notifyListeners("measure", this.layout.layoutBox);
			const { visualElement: d } = this.options;
			d &&
				d.notify(
					"LayoutMeasure",
					this.layout.layoutBox,
					c ? c.layoutBox : void 0,
				);
		}
		updateScroll(c = "measure") {
			let d = !!(this.options.layoutScroll && this.instance);
			if (
				(this.scroll &&
					this.scroll.animationId === this.root.animationId &&
					this.scroll.phase === c &&
					(d = !1),
				d)
			) {
				const h = s(this.instance);
				this.scroll = {
					animationId: this.root.animationId,
					phase: c,
					isRoot: h,
					offset: i(this.instance),
					wasRoot: this.scroll ? this.scroll.isRoot : h,
				};
			}
		}
		resetTransform() {
			if (!l) return;
			const c =
					this.isLayoutDirty ||
					this.shouldResetTransform ||
					this.options.alwaysMeasureLayout,
				d = this.projectionDelta && !l0(this.projectionDelta),
				h = this.getTransformTemplate(),
				m = h ? h(this.latestValues, "") : void 0,
				g = m !== this.prevTransformTemplateValue;
			c &&
				(d || fr(this.latestValues) || g) &&
				(l(this.instance, m),
				(this.shouldResetTransform = !1),
				this.scheduleRender());
		}
		measure(c = !0) {
			const d = this.measurePageBox();
			let h = this.removeElementScroll(d);
			return (
				c && (h = this.removeTransform(h)),
				bP(h),
				{
					animationId: this.root.animationId,
					measuredBox: d,
					layoutBox: h,
					latestValues: {},
					source: this.id,
				}
			);
		}
		measurePageBox() {
			var c;
			const { visualElement: d } = this.options;
			if (!d) return Ue();
			const h = d.measureViewportBox();
			if (
				!(
					((c = this.scroll) === null || c === void 0 ? void 0 : c.wasRoot) ||
					this.path.some(RP)
				)
			) {
				const { scroll: g } = this.root;
				g && (Zr(h.x, g.offset.x), Zr(h.y, g.offset.y));
			}
			return h;
		}
		removeElementScroll(c) {
			var d;
			const h = Ue();
			if (
				(It(h, c), !((d = this.scroll) === null || d === void 0) && d.wasRoot)
			)
				return h;
			for (let m = 0; m < this.path.length; m++) {
				const g = this.path[m],
					{ scroll: y, options: w } = g;
				g !== this.root &&
					y &&
					w.layoutScroll &&
					(y.wasRoot && It(h, c), Zr(h.x, y.offset.x), Zr(h.y, y.offset.y));
			}
			return h;
		}
		applyTransform(c, d = !1) {
			const h = Ue();
			It(h, c);
			for (let m = 0; m < this.path.length; m++) {
				const g = this.path[m];
				!d &&
					g.options.layoutScroll &&
					g.scroll &&
					g !== g.root &&
					Jr(h, { x: -g.scroll.offset.x, y: -g.scroll.offset.y }),
					fr(g.latestValues) && Jr(h, g.latestValues);
			}
			return fr(this.latestValues) && Jr(h, this.latestValues), h;
		}
		removeTransform(c) {
			const d = Ue();
			It(d, c);
			for (let h = 0; h < this.path.length; h++) {
				const m = this.path[h];
				if (!m.instance || !fr(m.latestValues)) continue;
				zc(m.latestValues) && m.updateSnapshot();
				const g = Ue(),
					y = m.measurePageBox();
				It(g, y),
					Cg(d, m.latestValues, m.snapshot ? m.snapshot.layoutBox : void 0, g);
			}
			return fr(this.latestValues) && Cg(d, this.latestValues), d;
		}
		setTargetDelta(c) {
			(this.targetDelta = c),
				this.root.scheduleUpdateProjection(),
				(this.isProjectionDirty = !0);
		}
		setOptions(c) {
			this.options = {
				...this.options,
				...c,
				crossfade: c.crossfade !== void 0 ? c.crossfade : !0,
			};
		}
		clearMeasurements() {
			(this.scroll = void 0),
				(this.layout = void 0),
				(this.snapshot = void 0),
				(this.prevTransformTemplateValue = void 0),
				(this.targetDelta = void 0),
				(this.target = void 0),
				(this.isLayoutDirty = !1);
		}
		forceRelativeParentToResolveTarget() {
			this.relativeParent &&
				this.relativeParent.resolvedRelativeTargetAt !== nt.timestamp &&
				this.relativeParent.resolveTargetDelta(!0);
		}
		resolveTargetDelta(c = !1) {
			var d;
			const h = this.getLead();
			this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty),
				this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty),
				this.isSharedProjectionDirty ||
					(this.isSharedProjectionDirty = h.isSharedProjectionDirty);
			const m = !!this.resumingFrom || this !== h;
			if (
				!(
					c ||
					(m && this.isSharedProjectionDirty) ||
					this.isProjectionDirty ||
					(!((d = this.parent) === null || d === void 0) &&
						d.isProjectionDirty) ||
					this.attemptToResolveRelativeTarget ||
					this.root.updateBlockedByResize
				)
			)
				return;
			const { layout: y, layoutId: w } = this.options;
			if (!(!this.layout || !(y || w))) {
				if (
					((this.resolvedRelativeTargetAt = nt.timestamp),
					!this.targetDelta && !this.relativeTarget)
				) {
					const S = this.getClosestProjectingParent();
					S && S.layout && this.animationProgress !== 1
						? ((this.relativeParent = S),
							this.forceRelativeParentToResolveTarget(),
							(this.relativeTarget = Ue()),
							(this.relativeTargetOrigin = Ue()),
							wo(
								this.relativeTargetOrigin,
								this.layout.layoutBox,
								S.layout.layoutBox,
							),
							It(this.relativeTarget, this.relativeTargetOrigin))
						: (this.relativeParent = this.relativeTarget = void 0);
				}
				if (!(!this.relativeTarget && !this.targetDelta)) {
					if (
						(this.target ||
							((this.target = Ue()), (this.targetWithTransforms = Ue())),
						this.relativeTarget &&
						this.relativeTargetOrigin &&
						this.relativeParent &&
						this.relativeParent.target
							? (this.forceRelativeParentToResolveTarget(),
								OE(
									this.target,
									this.relativeTarget,
									this.relativeParent.target,
								))
							: this.targetDelta
								? (this.resumingFrom
										? (this.target = this.applyTransform(this.layout.layoutBox))
										: It(this.target, this.layout.layoutBox),
									n0(this.target, this.targetDelta))
								: It(this.target, this.layout.layoutBox),
						this.attemptToResolveRelativeTarget)
					) {
						this.attemptToResolveRelativeTarget = !1;
						const S = this.getClosestProjectingParent();
						S &&
						!!S.resumingFrom == !!this.resumingFrom &&
						!S.options.layoutScroll &&
						S.target &&
						this.animationProgress !== 1
							? ((this.relativeParent = S),
								this.forceRelativeParentToResolveTarget(),
								(this.relativeTarget = Ue()),
								(this.relativeTargetOrigin = Ue()),
								wo(this.relativeTargetOrigin, this.target, S.target),
								It(this.relativeTarget, this.relativeTargetOrigin))
							: (this.relativeParent = this.relativeTarget = void 0);
					}
					po && dr.resolvedTargetDeltas++;
				}
			}
		}
		getClosestProjectingParent() {
			if (
				!(
					!this.parent ||
					zc(this.parent.latestValues) ||
					t0(this.parent.latestValues)
				)
			)
				return this.parent.isProjecting()
					? this.parent
					: this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return !!(
				(this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
				this.layout
			);
		}
		calcProjection() {
			var c;
			const d = this.getLead(),
				h = !!this.resumingFrom || this !== d;
			let m = !0;
			if (
				((this.isProjectionDirty ||
					(!((c = this.parent) === null || c === void 0) &&
						c.isProjectionDirty)) &&
					(m = !1),
				h &&
					(this.isSharedProjectionDirty || this.isTransformDirty) &&
					(m = !1),
				this.resolvedRelativeTargetAt === nt.timestamp && (m = !1),
				m)
			)
				return;
			const { layout: g, layoutId: y } = this.options;
			if (
				((this.isTreeAnimating = !!(
					(this.parent && this.parent.isTreeAnimating) ||
					this.currentAnimation ||
					this.pendingAnimation
				)),
				this.isTreeAnimating ||
					(this.targetDelta = this.relativeTarget = void 0),
				!this.layout || !(g || y))
			)
				return;
			It(this.layoutCorrected, this.layout.layoutBox);
			const w = this.treeScale.x,
				S = this.treeScale.y;
			$E(this.layoutCorrected, this.treeScale, this.path, h),
				d.layout &&
					!d.target &&
					(this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
					((d.target = d.layout.layoutBox), (d.targetWithTransforms = Ue()));
			const { target: b } = d;
			if (!b) {
				this.prevProjectionDelta &&
					(this.createProjectionDeltas(), this.scheduleRender());
				return;
			}
			!this.projectionDelta || !this.prevProjectionDelta
				? this.createProjectionDeltas()
				: (Sg(this.prevProjectionDelta.x, this.projectionDelta.x),
					Sg(this.prevProjectionDelta.y, this.projectionDelta.y)),
				yo(this.projectionDelta, this.layoutCorrected, b, this.latestValues),
				(this.treeScale.x !== w ||
					this.treeScale.y !== S ||
					!Rg(this.projectionDelta.x, this.prevProjectionDelta.x) ||
					!Rg(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
					((this.hasProjected = !0),
					this.scheduleRender(),
					this.notifyListeners("projectionUpdate", b)),
				po && dr.recalculatedProjection++;
		}
		hide() {
			this.isVisible = !1;
		}
		show() {
			this.isVisible = !0;
		}
		scheduleRender(c = !0) {
			var d;
			if (
				((d = this.options.visualElement) === null ||
					d === void 0 ||
					d.scheduleRender(),
				c)
			) {
				const h = this.getStack();
				h && h.scheduleRender();
			}
			this.resumingFrom &&
				!this.resumingFrom.instance &&
				(this.resumingFrom = void 0);
		}
		createProjectionDeltas() {
			(this.prevProjectionDelta = Xr()),
				(this.projectionDelta = Xr()),
				(this.projectionDeltaWithTransform = Xr());
		}
		setAnimationOrigin(c, d = !1) {
			const h = this.snapshot,
				m = h ? h.latestValues : {},
				g = { ...this.latestValues },
				y = Xr();
			(!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
				(this.relativeTarget = this.relativeTargetOrigin = void 0),
				(this.attemptToResolveRelativeTarget = !d);
			const w = Ue(),
				S = h ? h.source : void 0,
				b = this.layout ? this.layout.source : void 0,
				A = S !== b,
				P = this.getStack(),
				_ = !P || P.members.length <= 1,
				M = !!(A && !_ && this.options.crossfade === !0 && !this.path.some(PP));
			this.animationProgress = 0;
			let I;
			(this.mixTargetDelta = (H) => {
				const $ = H / 1e3;
				Mg(y.x, c.x, $),
					Mg(y.y, c.y, $),
					this.setTargetDelta(y),
					this.relativeTarget &&
						this.relativeTargetOrigin &&
						this.layout &&
						this.relativeParent &&
						this.relativeParent.layout &&
						(wo(w, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
						EP(this.relativeTarget, this.relativeTargetOrigin, w, $),
						I && uP(this.relativeTarget, I) && (this.isProjectionDirty = !1),
						I || (I = Ue()),
						It(I, this.relativeTarget)),
					A &&
						((this.animationValues = g), rP(g, m, this.latestValues, $, M, _)),
					this.root.scheduleUpdateProjection(),
					this.scheduleRender(),
					(this.animationProgress = $);
			}),
				this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(c) {
			this.notifyListeners("animationStart"),
				this.currentAnimation && this.currentAnimation.stop(),
				this.resumingFrom &&
					this.resumingFrom.currentAnimation &&
					this.resumingFrom.currentAnimation.stop(),
				this.pendingAnimation &&
					(qn(this.pendingAnimation), (this.pendingAnimation = void 0)),
				(this.pendingAnimation = Me.update(() => {
					(oa.hasAnimatedSinceResize = !0),
						(this.currentAnimation = XE(0, jg, {
							...c,
							onUpdate: (d) => {
								this.mixTargetDelta(d), c.onUpdate && c.onUpdate(d);
							},
							onComplete: () => {
								c.onComplete && c.onComplete(), this.completeAnimation();
							},
						})),
						this.resumingFrom &&
							(this.resumingFrom.currentAnimation = this.currentAnimation),
						(this.pendingAnimation = void 0);
				}));
		}
		completeAnimation() {
			this.resumingFrom &&
				((this.resumingFrom.currentAnimation = void 0),
				(this.resumingFrom.preserveOpacity = void 0));
			const c = this.getStack();
			c && c.exitAnimationComplete(),
				(this.resumingFrom =
					this.currentAnimation =
					this.animationValues =
						void 0),
				this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			this.currentAnimation &&
				(this.mixTargetDelta && this.mixTargetDelta(jg),
				this.currentAnimation.stop()),
				this.completeAnimation();
		}
		applyTransformsToTarget() {
			const c = this.getLead();
			let {
				targetWithTransforms: d,
				target: h,
				layout: m,
				latestValues: g,
			} = c;
			if (!(!d || !h || !m)) {
				if (
					this !== c &&
					this.layout &&
					m &&
					d0(this.options.animationType, this.layout.layoutBox, m.layoutBox)
				) {
					h = this.target || Ue();
					const y = Rt(this.layout.layoutBox.x);
					(h.x.min = c.target.x.min), (h.x.max = h.x.min + y);
					const w = Rt(this.layout.layoutBox.y);
					(h.y.min = c.target.y.min), (h.y.max = h.y.min + w);
				}
				It(d, h),
					Jr(d, g),
					yo(this.projectionDeltaWithTransform, this.layoutCorrected, d, g);
			}
		}
		registerSharedNode(c, d) {
			this.sharedNodes.has(c) || this.sharedNodes.set(c, new cP()),
				this.sharedNodes.get(c).add(d);
			const m = d.options.initialPromotionConfig;
			d.promote({
				transition: m ? m.transition : void 0,
				preserveFollowOpacity:
					m && m.shouldPreserveFollowOpacity
						? m.shouldPreserveFollowOpacity(d)
						: void 0,
			});
		}
		isLead() {
			const c = this.getStack();
			return c ? c.lead === this : !0;
		}
		getLead() {
			var c;
			const { layoutId: d } = this.options;
			return d
				? ((c = this.getStack()) === null || c === void 0 ? void 0 : c.lead) ||
						this
				: this;
		}
		getPrevLead() {
			var c;
			const { layoutId: d } = this.options;
			return d
				? (c = this.getStack()) === null || c === void 0
					? void 0
					: c.prevLead
				: void 0;
		}
		getStack() {
			const { layoutId: c } = this.options;
			if (c) return this.root.sharedNodes.get(c);
		}
		promote({ needsReset: c, transition: d, preserveFollowOpacity: h } = {}) {
			const m = this.getStack();
			m && m.promote(this, h),
				c && ((this.projectionDelta = void 0), (this.needsReset = !0)),
				d && this.setOptions({ transition: d });
		}
		relegate() {
			const c = this.getStack();
			return c ? c.relegate(this) : !1;
		}
		resetSkewAndRotation() {
			const { visualElement: c } = this.options;
			if (!c) return;
			let d = !1;
			const { latestValues: h } = c;
			if (
				((h.z ||
					h.rotate ||
					h.rotateX ||
					h.rotateY ||
					h.rotateZ ||
					h.skewX ||
					h.skewY) &&
					(d = !0),
				!d)
			)
				return;
			const m = {};
			h.z && lc("z", c, m, this.animationValues);
			for (let g = 0; g < ac.length; g++)
				lc(`rotate${ac[g]}`, c, m, this.animationValues),
					lc(`skew${ac[g]}`, c, m, this.animationValues);
			c.render();
			for (const g in m)
				c.setStaticValue(g, m[g]),
					this.animationValues && (this.animationValues[g] = m[g]);
			c.scheduleRender();
		}
		getProjectionStyles(c) {
			var d, h;
			if (!this.instance || this.isSVG) return;
			if (!this.isVisible) return dP;
			const m = { visibility: "" },
				g = this.getTransformTemplate();
			if (this.needsReset)
				return (
					(this.needsReset = !1),
					(m.opacity = ""),
					(m.pointerEvents = ra(c?.pointerEvents) || ""),
					(m.transform = g ? g(this.latestValues, "") : "none"),
					m
				);
			const y = this.getLead();
			if (!this.projectionDelta || !this.layout || !y.target) {
				const A = {};
				return (
					this.options.layoutId &&
						((A.opacity =
							this.latestValues.opacity !== void 0
								? this.latestValues.opacity
								: 1),
						(A.pointerEvents = ra(c?.pointerEvents) || "")),
					this.hasProjected &&
						!fr(this.latestValues) &&
						((A.transform = g ? g({}, "") : "none"), (this.hasProjected = !1)),
					A
				);
			}
			const w = y.animationValues || y.latestValues;
			this.applyTransformsToTarget(),
				(m.transform = fP(
					this.projectionDeltaWithTransform,
					this.treeScale,
					w,
				)),
				g && (m.transform = g(w, m.transform));
			const { x: S, y: b } = this.projectionDelta;
			(m.transformOrigin = `${S.origin * 100}% ${b.origin * 100}% 0`),
				y.animationValues
					? (m.opacity =
							y === this
								? (h =
										(d = w.opacity) !== null && d !== void 0
											? d
											: this.latestValues.opacity) !== null && h !== void 0
									? h
									: 1
								: this.preserveOpacity
									? this.latestValues.opacity
									: w.opacityExit)
					: (m.opacity =
							y === this
								? w.opacity !== void 0
									? w.opacity
									: ""
								: w.opacityExit !== void 0
									? w.opacityExit
									: 0);
			for (const A in ga) {
				if (w[A] === void 0) continue;
				const { correct: P, applyTo: _ } = ga[A],
					M = m.transform === "none" ? w[A] : P(w[A], y);
				if (_) {
					const I = _.length;
					for (let H = 0; H < I; H++) m[_[H]] = M;
				} else m[A] = M;
			}
			return (
				this.options.layoutId &&
					(m.pointerEvents = y === this ? ra(c?.pointerEvents) || "" : "none"),
				m
			);
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((c) => {
				var d;
				return (d = c.currentAnimation) === null || d === void 0
					? void 0
					: d.stop();
			}),
				this.root.nodes.forEach(_g),
				this.root.sharedNodes.clear();
		}
	};
}
function pP(t) {
	t.updateLayout();
}
function mP(t) {
	var r;
	const i =
		((r = t.resumeFrom) === null || r === void 0 ? void 0 : r.snapshot) ||
		t.snapshot;
	if (t.isLead() && t.layout && i && t.hasListeners("didUpdate")) {
		const { layoutBox: s, measuredBox: l } = t.layout,
			{ animationType: u } = t.options,
			c = i.source !== t.layout.source;
		u === "size"
			? Nt((y) => {
					const w = c ? i.measuredBox[y] : i.layoutBox[y],
						S = Rt(w);
					(w.min = s[y].min), (w.max = w.min + S);
				})
			: d0(u, i.layoutBox, s) &&
				Nt((y) => {
					const w = c ? i.measuredBox[y] : i.layoutBox[y],
						S = Rt(s[y]);
					(w.max = w.min + S),
						t.relativeTarget &&
							!t.currentAnimation &&
							((t.isProjectionDirty = !0),
							(t.relativeTarget[y].max = t.relativeTarget[y].min + S));
				});
		const d = Xr();
		yo(d, s, i.layoutBox);
		const h = Xr();
		c ? yo(h, t.applyTransform(l, !0), i.measuredBox) : yo(h, s, i.layoutBox);
		const m = !l0(d);
		let g = !1;
		if (!t.resumeFrom) {
			const y = t.getClosestProjectingParent();
			if (y && !y.resumeFrom) {
				const { snapshot: w, layout: S } = y;
				if (w && S) {
					const b = Ue();
					wo(b, i.layoutBox, w.layoutBox);
					const A = Ue();
					wo(A, s, S.layoutBox),
						u0(b, A) || (g = !0),
						y.options.layoutRoot &&
							((t.relativeTarget = A),
							(t.relativeTargetOrigin = b),
							(t.relativeParent = y));
				}
			}
		}
		t.notifyListeners("didUpdate", {
			layout: s,
			snapshot: i,
			delta: h,
			layoutDelta: d,
			hasLayoutChanged: m,
			hasRelativeTargetChanged: g,
		});
	} else if (t.isLead()) {
		const { onExitComplete: s } = t.options;
		s && s();
	}
	t.options.transition = void 0;
}
function gP(t) {
	po && dr.totalNodes++,
		t.parent &&
			(t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty),
			t.isSharedProjectionDirty ||
				(t.isSharedProjectionDirty = !!(
					t.isProjectionDirty ||
					t.parent.isProjectionDirty ||
					t.parent.isSharedProjectionDirty
				)),
			t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function vP(t) {
	t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function yP(t) {
	t.clearSnapshot();
}
function _g(t) {
	t.clearMeasurements();
}
function wP(t) {
	t.isLayoutDirty = !1;
}
function xP(t) {
	const { visualElement: r } = t.options;
	r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"),
		t.resetTransform();
}
function Og(t) {
	t.finishAnimation(),
		(t.targetDelta = t.relativeTarget = t.target = void 0),
		(t.isProjectionDirty = !0);
}
function SP(t) {
	t.resolveTargetDelta();
}
function TP(t) {
	t.calcProjection();
}
function kP(t) {
	t.resetSkewAndRotation();
}
function CP(t) {
	t.removeLeadSnapshot();
}
function Mg(t, r, i) {
	(t.translate = Ve(r.translate, 0, i)),
		(t.scale = Ve(r.scale, 1, i)),
		(t.origin = r.origin),
		(t.originPoint = r.originPoint);
}
function Dg(t, r, i, s) {
	(t.min = Ve(r.min, i.min, s)), (t.max = Ve(r.max, i.max, s));
}
function EP(t, r, i, s) {
	Dg(t.x, r.x, i.x, s), Dg(t.y, r.y, i.y, s);
}
function PP(t) {
	return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const AP = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
	Lg = (t) =>
		typeof navigator < "u" &&
		navigator.userAgent &&
		navigator.userAgent.toLowerCase().includes(t),
	Ig = Lg("applewebkit/") && !Lg("chrome/") ? Math.round : bt;
function Ng(t) {
	(t.min = Ig(t.min)), (t.max = Ig(t.max));
}
function bP(t) {
	Ng(t.x), Ng(t.y);
}
function d0(t, r, i) {
	return (
		t === "position" || (t === "preserve-aspect" && !_E(bg(r), bg(i), 0.2))
	);
}
function RP(t) {
	var r;
	return (
		t !== t.root &&
		((r = t.scroll) === null || r === void 0 ? void 0 : r.wasRoot)
	);
}
const jP = f0({
		attachResizeListener: (t, r) => Po(t, "resize", r),
		measureScroll: () => ({
			x: document.documentElement.scrollLeft || document.body.scrollLeft,
			y: document.documentElement.scrollTop || document.body.scrollTop,
		}),
		checkIsScrollRoot: () => !0,
	}),
	uc = { current: void 0 },
	h0 = f0({
		measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
		defaultParent: () => {
			if (!uc.current) {
				const t = new jP({});
				t.mount(window), t.setOptions({ layoutScroll: !0 }), (uc.current = t);
			}
			return uc.current;
		},
		resetTransform: (t, r) => {
			t.style.transform = r !== void 0 ? r : "none";
		},
		checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed",
	}),
	_P = {
		pan: { Feature: qE },
		drag: { Feature: KE, ProjectionNode: h0, MeasureLayout: o0 },
	};
function Vg(t, r, i) {
	const { props: s } = t;
	t.animationState &&
		s.whileHover &&
		t.animationState.setActive("whileHover", i === "Start");
	const l = "onHover" + i,
		u = s[l];
	u && Me.postRender(() => u(r, Mo(r)));
}
class OP extends Qn {
	mount() {
		const { current: r } = this.node;
		r &&
			(this.unmount = Mk(
				r,
				(i) => (Vg(this.node, i, "Start"), (s) => Vg(this.node, s, "End")),
			));
	}
	unmount() {}
}
class MP extends Qn {
	constructor() {
		super(...arguments), (this.isActive = !1);
	}
	onFocus() {
		let r = !1;
		try {
			r = this.node.current.matches(":focus-visible");
		} catch {
			r = !0;
		}
		!r ||
			!this.node.animationState ||
			(this.node.animationState.setActive("whileFocus", !0),
			(this.isActive = !0));
	}
	onBlur() {
		!this.isActive ||
			!this.node.animationState ||
			(this.node.animationState.setActive("whileFocus", !1),
			(this.isActive = !1));
	}
	mount() {
		this.unmount = Oo(
			Po(this.node.current, "focus", () => this.onFocus()),
			Po(this.node.current, "blur", () => this.onBlur()),
		);
	}
	unmount() {}
}
function zg(t, r, i) {
	const { props: s } = t;
	t.animationState &&
		s.whileTap &&
		t.animationState.setActive("whileTap", i === "Start");
	const l = "onTap" + (i === "End" ? "" : i),
		u = s[l];
	u && Me.postRender(() => u(r, Mo(r)));
}
class DP extends Qn {
	mount() {
		const { current: r } = this.node;
		r &&
			(this.unmount = Nk(
				r,
				(i) => (
					zg(this.node, i, "Start"),
					(s, { success: l }) => zg(this.node, s, l ? "End" : "Cancel")
				),
				{ useGlobalTarget: this.node.props.globalTapTarget },
			));
	}
	unmount() {}
}
const $c = new WeakMap(),
	cc = new WeakMap(),
	LP = (t) => {
		const r = $c.get(t.target);
		r && r(t);
	},
	IP = (t) => {
		t.forEach(LP);
	};
function NP({ root: t, ...r }) {
	const i = t || document;
	cc.has(i) || cc.set(i, {});
	const s = cc.get(i),
		l = JSON.stringify(r);
	return s[l] || (s[l] = new IntersectionObserver(IP, { root: t, ...r })), s[l];
}
function VP(t, r, i) {
	const s = NP(r);
	return (
		$c.set(t, i),
		s.observe(t),
		() => {
			$c.delete(t), s.unobserve(t);
		}
	);
}
const zP = { some: 0, all: 1 };
class FP extends Qn {
	constructor() {
		super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
	}
	startObserver() {
		this.unmount();
		const { viewport: r = {} } = this.node.getProps(),
			{ root: i, margin: s, amount: l = "some", once: u } = r,
			c = {
				root: i ? i.current : void 0,
				rootMargin: s,
				threshold: typeof l == "number" ? l : zP[l],
			},
			d = (h) => {
				const { isIntersecting: m } = h;
				if (
					this.isInView === m ||
					((this.isInView = m), u && !m && this.hasEnteredView)
				)
					return;
				m && (this.hasEnteredView = !0),
					this.node.animationState &&
						this.node.animationState.setActive("whileInView", m);
				const { onViewportEnter: g, onViewportLeave: y } = this.node.getProps(),
					w = m ? g : y;
				w && w(h);
			};
		return VP(this.node.current, c, d);
	}
	mount() {
		this.startObserver();
	}
	update() {
		if (typeof IntersectionObserver > "u") return;
		const { props: r, prevProps: i } = this.node;
		["amount", "margin", "root"].some($P(r, i)) && this.startObserver();
	}
	unmount() {}
}
function $P({ viewport: t = {} }, { viewport: r = {} } = {}) {
	return (i) => t[i] !== r[i];
}
const BP = {
		inView: { Feature: FP },
		tap: { Feature: DP },
		focus: { Feature: MP },
		hover: { Feature: OP },
	},
	UP = { layout: { ProjectionNode: h0, MeasureLayout: o0 } },
	Bc = { current: null },
	p0 = { current: !1 };
function HP() {
	if (((p0.current = !0), !!Jc))
		if (window.matchMedia) {
			const t = window.matchMedia("(prefers-reduced-motion)"),
				r = () => (Bc.current = t.matches);
			t.addListener(r), r();
		} else Bc.current = !1;
}
const WP = [...Vy, at, Gn],
	KP = (t) => WP.find(Ny(t)),
	Fg = new WeakMap();
function qP(t, r, i) {
	for (const s in r) {
		const l = r[s],
			u = i[s];
		if (ut(l)) t.addValue(s, l);
		else if (ut(u)) t.addValue(s, Co(l, { owner: t }));
		else if (u !== l)
			if (t.hasValue(s)) {
				const c = t.getValue(s);
				c.liveStyle === !0 ? c.jump(l) : c.hasAnimated || c.set(l);
			} else {
				const c = t.getStaticValue(s);
				t.addValue(s, Co(c !== void 0 ? c : l, { owner: t }));
			}
	}
	for (const s in i) r[s] === void 0 && t.removeValue(s);
	return r;
}
const $g = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete",
];
class GP {
	scrapeMotionValuesFromProps(r, i, s) {
		return {};
	}
	constructor(
		{
			parent: r,
			props: i,
			presenceContext: s,
			reducedMotionConfig: l,
			blockInitialAnimation: u,
			visualState: c,
		},
		d = {},
	) {
		(this.current = null),
			(this.children = new Set()),
			(this.isVariantNode = !1),
			(this.isControllingVariants = !1),
			(this.shouldReduceMotion = null),
			(this.values = new Map()),
			(this.KeyframeResolver = bf),
			(this.features = {}),
			(this.valueSubscriptions = new Map()),
			(this.prevMotionValues = {}),
			(this.events = {}),
			(this.propEventSubscriptions = {}),
			(this.notifyUpdate = () => this.notify("Update", this.latestValues)),
			(this.render = () => {
				this.current &&
					(this.triggerBuild(),
					this.renderInstance(
						this.current,
						this.renderState,
						this.props.style,
						this.projection,
					));
			}),
			(this.renderScheduledAt = 0),
			(this.scheduleRender = () => {
				const S = an.now();
				this.renderScheduledAt < S &&
					((this.renderScheduledAt = S), Me.render(this.render, !1, !0));
			});
		const { latestValues: h, renderState: m, onUpdate: g } = c;
		(this.onUpdate = g),
			(this.latestValues = h),
			(this.baseTarget = { ...h }),
			(this.initialValues = i.initial ? { ...h } : {}),
			(this.renderState = m),
			(this.parent = r),
			(this.props = i),
			(this.presenceContext = s),
			(this.depth = r ? r.depth + 1 : 0),
			(this.reducedMotionConfig = l),
			(this.options = d),
			(this.blockInitialAnimation = !!u),
			(this.isControllingVariants = Da(i)),
			(this.isVariantNode = Kv(i)),
			this.isVariantNode && (this.variantChildren = new Set()),
			(this.manuallyAnimateOnMount = !!(r && r.current));
		const { willChange: y, ...w } = this.scrapeMotionValuesFromProps(
			i,
			{},
			this,
		);
		for (const S in w) {
			const b = w[S];
			h[S] !== void 0 && ut(b) && b.set(h[S], !1);
		}
	}
	mount(r) {
		(this.current = r),
			Fg.set(r, this),
			this.projection && !this.projection.instance && this.projection.mount(r),
			this.parent &&
				this.isVariantNode &&
				!this.isControllingVariants &&
				(this.removeFromVariantTree = this.parent.addVariantChild(this)),
			this.values.forEach((i, s) => this.bindToMotionValue(s, i)),
			p0.current || HP(),
			(this.shouldReduceMotion =
				this.reducedMotionConfig === "never"
					? !1
					: this.reducedMotionConfig === "always"
						? !0
						: Bc.current),
			this.parent && this.parent.children.add(this),
			this.update(this.props, this.presenceContext);
	}
	unmount() {
		Fg.delete(this.current),
			this.projection && this.projection.unmount(),
			qn(this.notifyUpdate),
			qn(this.render),
			this.valueSubscriptions.forEach((r) => r()),
			this.valueSubscriptions.clear(),
			this.removeFromVariantTree && this.removeFromVariantTree(),
			this.parent && this.parent.children.delete(this);
		for (const r in this.events) this.events[r].clear();
		for (const r in this.features) {
			const i = this.features[r];
			i && (i.unmount(), (i.isMounted = !1));
		}
		this.current = null;
	}
	bindToMotionValue(r, i) {
		this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)();
		const s = wr.has(r),
			l = i.on("change", (d) => {
				(this.latestValues[r] = d),
					this.props.onUpdate && Me.preRender(this.notifyUpdate),
					s && this.projection && (this.projection.isTransformDirty = !0);
			}),
			u = i.on("renderRequest", this.scheduleRender);
		let c;
		window.MotionCheckAppearSync &&
			(c = window.MotionCheckAppearSync(this, r, i)),
			this.valueSubscriptions.set(r, () => {
				l(), u(), c && c(), i.owner && i.stop();
			});
	}
	sortNodePosition(r) {
		return !this.current ||
			!this.sortInstanceNodePosition ||
			this.type !== r.type
			? 0
			: this.sortInstanceNodePosition(this.current, r.current);
	}
	updateFeatures() {
		let r = "animation";
		for (r in fi) {
			const i = fi[r];
			if (!i) continue;
			const { isEnabled: s, Feature: l } = i;
			if (
				(!this.features[r] &&
					l &&
					s(this.props) &&
					(this.features[r] = new l(this)),
				this.features[r])
			) {
				const u = this.features[r];
				u.isMounted ? u.update() : (u.mount(), (u.isMounted = !0));
			}
		}
	}
	triggerBuild() {
		this.build(this.renderState, this.latestValues, this.props);
	}
	measureViewportBox() {
		return this.current
			? this.measureInstanceViewportBox(this.current, this.props)
			: Ue();
	}
	getStaticValue(r) {
		return this.latestValues[r];
	}
	setStaticValue(r, i) {
		this.latestValues[r] = i;
	}
	update(r, i) {
		(r.transformTemplate || this.props.transformTemplate) &&
			this.scheduleRender(),
			(this.prevProps = this.props),
			(this.props = r),
			(this.prevPresenceContext = this.presenceContext),
			(this.presenceContext = i);
		for (let s = 0; s < $g.length; s++) {
			const l = $g[s];
			this.propEventSubscriptions[l] &&
				(this.propEventSubscriptions[l](),
				delete this.propEventSubscriptions[l]);
			const u = "on" + l,
				c = r[u];
			c && (this.propEventSubscriptions[l] = this.on(l, c));
		}
		(this.prevMotionValues = qP(
			this,
			this.scrapeMotionValuesFromProps(r, this.prevProps, this),
			this.prevMotionValues,
		)),
			this.handleChildMotionValue && this.handleChildMotionValue(),
			this.onUpdate && this.onUpdate(this);
	}
	getProps() {
		return this.props;
	}
	getVariant(r) {
		return this.props.variants ? this.props.variants[r] : void 0;
	}
	getDefaultTransition() {
		return this.props.transition;
	}
	getTransformPagePoint() {
		return this.props.transformPagePoint;
	}
	getClosestVariantNode() {
		return this.isVariantNode
			? this
			: this.parent
				? this.parent.getClosestVariantNode()
				: void 0;
	}
	addVariantChild(r) {
		const i = this.getClosestVariantNode();
		if (i)
			return (
				i.variantChildren && i.variantChildren.add(r),
				() => i.variantChildren.delete(r)
			);
	}
	addValue(r, i) {
		const s = this.values.get(r);
		i !== s &&
			(s && this.removeValue(r),
			this.bindToMotionValue(r, i),
			this.values.set(r, i),
			(this.latestValues[r] = i.get()));
	}
	removeValue(r) {
		this.values.delete(r);
		const i = this.valueSubscriptions.get(r);
		i && (i(), this.valueSubscriptions.delete(r)),
			delete this.latestValues[r],
			this.removeValueFromRenderState(r, this.renderState);
	}
	hasValue(r) {
		return this.values.has(r);
	}
	getValue(r, i) {
		if (this.props.values && this.props.values[r]) return this.props.values[r];
		let s = this.values.get(r);
		return (
			s === void 0 &&
				i !== void 0 &&
				((s = Co(i === null ? void 0 : i, { owner: this })),
				this.addValue(r, s)),
			s
		);
	}
	readValue(r, i) {
		var s;
		let l =
			this.latestValues[r] !== void 0 || !this.current
				? this.latestValues[r]
				: (s = this.getBaseTargetFromProps(this.props, r)) !== null &&
						s !== void 0
					? s
					: this.readValueFromInstance(this.current, r, this.options);
		return (
			l != null &&
				(typeof l == "string" && (Ly(l) || Py(l))
					? (l = parseFloat(l))
					: !KP(l) && Gn.test(i) && (l = Oy(r, i)),
				this.setBaseTarget(r, ut(l) ? l.get() : l)),
			ut(l) ? l.get() : l
		);
	}
	setBaseTarget(r, i) {
		this.baseTarget[r] = i;
	}
	getBaseTarget(r) {
		var i;
		const { initial: s } = this.props;
		let l;
		if (typeof s == "string" || typeof s == "object") {
			const c = af(
				this.props,
				s,
				(i = this.presenceContext) === null || i === void 0 ? void 0 : i.custom,
			);
			c && (l = c[r]);
		}
		if (s && l !== void 0) return l;
		const u = this.getBaseTargetFromProps(this.props, r);
		return u !== void 0 && !ut(u)
			? u
			: this.initialValues[r] !== void 0 && l === void 0
				? void 0
				: this.baseTarget[r];
	}
	on(r, i) {
		return this.events[r] || (this.events[r] = new Sf()), this.events[r].add(i);
	}
	notify(r, ...i) {
		this.events[r] && this.events[r].notify(...i);
	}
}
class m0 extends GP {
	constructor() {
		super(...arguments), (this.KeyframeResolver = zy);
	}
	sortInstanceNodePosition(r, i) {
		return r.compareDocumentPosition(i) & 2 ? 1 : -1;
	}
	getBaseTargetFromProps(r, i) {
		return r.style ? r.style[i] : void 0;
	}
	removeValueFromRenderState(r, { vars: i, style: s }) {
		delete i[r], delete s[r];
	}
	handleChildMotionValue() {
		this.childSubscription &&
			(this.childSubscription(), delete this.childSubscription);
		const { children: r } = this.props;
		ut(r) &&
			(this.childSubscription = r.on("change", (i) => {
				this.current && (this.current.textContent = `${i}`);
			}));
	}
}
function YP(t) {
	return window.getComputedStyle(t);
}
class QP extends m0 {
	constructor() {
		super(...arguments), (this.type = "html"), (this.renderInstance = ty);
	}
	readValueFromInstance(r, i) {
		if (wr.has(i)) {
			const s = Af(i);
			return (s && s.default) || 0;
		} else {
			const s = YP(r),
				l = (Zv(i) ? s.getPropertyValue(i) : s[i]) || 0;
			return typeof l == "string" ? l.trim() : l;
		}
	}
	measureInstanceViewportBox(r, { transformPagePoint: i }) {
		return r0(r, i);
	}
	build(r, i, s) {
		cf(r, i, s.transformTemplate);
	}
	scrapeMotionValuesFromProps(r, i, s) {
		return pf(r, i, s);
	}
}
class XP extends m0 {
	constructor() {
		super(...arguments),
			(this.type = "svg"),
			(this.isSVGTag = !1),
			(this.measureInstanceViewportBox = Ue);
	}
	getBaseTargetFromProps(r, i) {
		return r[i];
	}
	readValueFromInstance(r, i) {
		if (wr.has(i)) {
			const s = Af(i);
			return (s && s.default) || 0;
		}
		return (i = ny.has(i) ? i : rf(i)), r.getAttribute(i);
	}
	scrapeMotionValuesFromProps(r, i, s) {
		return oy(r, i, s);
	}
	build(r, i, s) {
		ff(r, i, this.isSVGTag, s.transformTemplate);
	}
	renderInstance(r, i, s, l) {
		ry(r, i, s, l);
	}
	mount(r) {
		(this.isSVGTag = hf(r.tagName)), super.mount(r);
	}
}
const ZP = (t, r) =>
		sf(t) ? new XP(r) : new QP(r, { allowProjection: t !== D.Fragment }),
	JP = Pk({ ...TE, ...BP, ..._P, ...UP }, ZP),
	ht = $T(JP);
function e2(t) {
	t.values.forEach((r) => r.stop());
}
function Uc(t, r) {
	[...r].reverse().forEach((s) => {
		const l = t.getVariant(s);
		l && Tf(t, l),
			t.variantChildren &&
				t.variantChildren.forEach((u) => {
					Uc(u, r);
				});
	});
}
function t2(t, r) {
	if (Array.isArray(r)) return Uc(t, r);
	if (typeof r == "string") return Uc(t, [r]);
	Tf(t, r);
}
function n2() {
	const t = new Set(),
		r = {
			subscribe(i) {
				return (
					t.add(i),
					() => {
						t.delete(i);
					}
				);
			},
			start(i, s) {
				const l = [];
				return (
					t.forEach((u) => {
						l.push(Gy(u, i, { transitionOverride: s }));
					}),
					Promise.all(l)
				);
			},
			set(i) {
				return t.forEach((s) => {
					t2(s, i);
				});
			},
			stop() {
				t.forEach((i) => {
					e2(i);
				});
			},
			mount() {
				return () => {
					r.stop();
				};
			},
		};
	return r;
}
function r2() {
	const t = zv(n2);
	return $v(t.mount, []), t;
}
const Xt = r2,
	{ colors: g0, fonts: eA } = require("../../config"),
	i2 = { breakpoints: { lg: "1200px" } },
	Yn = { colors: g0.lightTheme },
	hi = { colors: g0.darkTheme },
	v0 = (t) => t < parseInt(i2.breakpoints.lg.match(/\d+/gi).join("")),
	y0 = typeof window > "u",
	ln = ye.div`
  max-width: ${({ theme: t }) => t.pageWidth};
  margin: 0 auto;
  padding: 0 2.5rem;
`,
	dt = {
		site: { url: "https://your-portfolio.com" },
		social: {
			linkedin: "https://www.linkedin.com/in/baokhoadvu/",
			github: "https://github.com/baokhoavu",
		},
		projects: {
			kristeenajs: {
				github: "https://github.com/baokhoavu/kristeenajs",
				demo: "https://kristeenajs.vercel.app/",
			},
			baocovidmap: {
				github: "https://github.com/baokhoavu/baocovidmap",
				demo: "https://baocovidmap.vercel.app/",
			},
			serverOci: {
				github: "https://github.com/baokhoavu/server_oci",
				demo: "https://baokhoavu.com/ab20_oci/",
			},
			baolog: { github: "https://github.com/baokhoavu/baolog" },
		},
		contact: { email: "baokhoadev@gmail.com" },
	},
	w0 = {
		siteShortTitle: "BV",
		socialMedia: [
			{ name: "Linkedin", url: dt.social.linkedin },
			{ name: "Github", url: dt.social.github },
		],
		navLinks: {
			menu: [
				{ name: "About Me", url: "/#about" },
				{ name: "Projects", url: "/#projects" },
			],
			button: { name: "Contact", url: "/#contact" },
		},
		footerLinks: [
			{ name: "Privacy", url: "/privacy" },
			{ name: "Imprint", url: "/imprint" },
		],
	},
	{ navLinks: x0, footerLinks: o2, socialMedia: Bg } = w0,
	{ siteShortTitle: s2 } = w0,
	a2 = ye.div`
  position: relative;
  z-index: 13;

  font-size: ${({ size: t }) => t || "1.75rem"};
  font-weight: 900;
  color: ${({ theme: t, color: r }) => t.colors[r] || r};

  /* Disable effects when sidebar is open */
  filter: none !important;
  pointer-events: auto !important;
  user-select: auto !important;
`,
	Na = ({ size: t, color: r }) =>
		k.jsx(a2, { color: r, size: t, children: s2 });
Na.propTypes = { size: K.string, color: K.string };
const l2 = ye.div`
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 9;
  transition: all 0.3s ease-in-out;
  display: ${({ open: t }) => (t ? "block" : "none")};
  @media (min-width: ${({ theme: t }) => t.breakpoints.lg}) {
    display: none;
  }
`,
	u2 = ye.div`
  display: block;
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 100vh;
  outline: 0;
  z-index: 10;
  transition: all 0.3s ease-in-out;
  transform: ${({ open: t }) => (t ? "translateX(0)" : "translateX(100%)")};
  visibility: ${({ open: t }) => (t ? "visible" : "hidden")};
  @media (min-width: ${({ theme: t }) => t.breakpoints.lg}) {
    display: none;
  }
`,
	c2 = ye.nav`
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: ${({ theme: t }) => t.colors.background};
  height: 100vh;
  width: 55%;
  text-align: left;
  padding: 2rem;
  position: relative;
  right: 0;
  margin-left: auto;
  a {
    color: ${({ theme: t }) => t.colors.primary};
  }
  .nav-link {
    font-size: 1.5rem;
    font-weight: 700;
    text-align: center;
    padding: 1.5rem 0;
  }
  .cta-btn {
    width: auto;
    height: auto;
    margin: 1.5rem auto;
    padding: 1rem 1.5rem;
    font-weight: 700;
    font-size: 1.5rem;
    border-radius: ${({ theme: t }) => t.borderRadius};
    border: 0.125rem solid ${({ theme: t }) => t.colors.primary};
    background: ${({ theme: t }) => t.colors.background};
  }
`,
	S0 = ({ open: t, setOpen: r }) => {
		const { menu: i, button: s } = x0;
		return k.jsxs(k.Fragment, {
			children: [
				k.jsx(u2, {
					open: t,
					"aria-hidden": !t,
					tabIndex: t ? 1 : -1,
					children: k.jsxs(c2, {
						children: [
							i.map(({ name: l, url: u }, c) =>
								k.jsx(
									Link,
									{
										className: "nav-link",
										to: u,
										onClick: () => r(!t),
										children: l,
									},
									c,
								),
							),
							k.jsx(Link, {
								className: "cta-btn",
								to: s.url,
								onClick: () => r(!t),
								children: s.name,
							}),
						],
					}),
				}),
				k.jsx(l2, { open: t }),
			],
		});
	};
S0.propTypes = { open: K.bool.isRequired, setOpen: K.func.isRequired };
const f2 = ye.nav`
  display: none;
  @media (min-width: ${({ theme: t }) => t.breakpoints.lg}) {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 31.25rem;
    background: ${({ theme: t }) => t.colors.background};
    a {
      color: ${({ theme: t }) => t.colors.primary};
    }
  }
  .nav-link {
    font-size: 1rem;
    font-weight: 700;
    text-align: center;
    position: relative;
    margin: 0 0 0 1.25rem;
    padding: 0;
    &::before {
      transition: 200ms ease-out;
      height: 0.1563rem;
      content: "";
      position: absolute;
      background-color: ${({ theme: t }) => t.colors.primary};
      width: 0%;
      bottom: -0.125rem;
    }
    &:hover::before {
      width: 100%;
    }
  }
  .cta-btn {
    width: auto;
    height: auto;
    font-weight: 700;
    border-radius: ${({ theme: t }) => t.borderRadius};
    border: 0.125rem solid ${({ theme: t }) => t.colors.primary};
    background: ${({ theme: t }) => t.colors.background};
    transition: 20ms ease-out;
    font-size: 1rem;
    padding: 0.5rem 1.5rem;
    margin: 0;
    &:hover {
      background: ${({ theme: t }) => t.colors.primary};
      color: ${({ theme: t }) => t.colors.background};
    }
  }
`,
	d2 = () => {
		const { menu: t, button: r } = x0;
		return k.jsxs(f2, {
			children: [
				t.map(({ name: i, url: s }, l) =>
					k.jsx(Link, { className: "nav-link", to: s, children: i }, l),
				),
				k.jsx(Link, { className: "cta-btn", to: r.url, children: r.name }),
			],
		});
	},
	h2 = ht.custom(ye.header`
  width: 100%;
  height: ${({ theme: t }) => t.headerHeight};
  background: ${({ theme: t }) => t.colors.background};
`),
	p2 = ye(ln)`
  && {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
`,
	m2 = ye.button`
  z-index: 12;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 2rem;
  height: 2rem;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;

  &:focus {
    outline: none;
  }

  @media (min-width: ${({ theme: t }) => t.breakpoints.lg}) {
    display: none;
  }

  div {
    width: 2rem;
    height: 0.25rem;
    background: ${({ theme: t }) => t.colors.primary};
    border-radius: 0.625rem;
    transition: all 0.3s ease-in-out;
    position: relative;
    transform-origin: 1px;

    :first-child {
      transform: ${({ open: t }) => (t ? "rotate(45deg)" : "rotate(0)")};
    }

    :nth-child(2) {
      opacity: ${({ open: t }) => (t ? "0" : "1")};
      transform: ${({ open: t }) => (t ? "translateX(20px)" : "translateX(0)")};
    }

    :nth-child(3) {
      transform: ${({ open: t }) => (t ? "rotate(-45deg)" : "rotate(0)")};
    }
  }
`,
	g2 = () => {
		const { isIntroDone: t } = D.useContext(Cn).state,
			[r, i] = D.useState(!1),
			[s, l] = D.useState(0);
		D.useEffect(() => {
			let d;
			return (
				y0 || ((d = () => l(window.innerWidth)), l(window.innerWidth)),
				window.addEventListener("resize", d),
				() => window.removeEventListener("resize", d)
			);
		}, [s]);
		const u = Xt();
		D.useEffect(() => {
			t && u.start({ opacity: 1, y: 0, transition: { delay: 0.2 } });
		}, [t, u]);
		let c;
		return (
			v0(s)
				? (c = k.jsxs(k.Fragment, {
						children: [
							k.jsxs(m2, {
								"aria-controls": "sidebar",
								open: r,
								onClick: () => i(!r),
								children: [
									k.jsx("div", {}),
									k.jsx("div", {}),
									k.jsx("div", {}),
								],
							}),
							k.jsx(S0, { id: "sidebar", open: r, setOpen: i }),
						],
					}))
				: (c = k.jsx(d2, {})),
			k.jsxs(h2, {
				initial: { opacity: 0, y: -10 },
				animate: u,
				children: [
					k.jsx(ca, { bodyAttributes: { class: r ? "blur" : "" } }),
					k.jsxs(p2, {
						children: [
							k.jsx(Link, {
								to: "/",
								"aria-label": "home",
								children: k.jsx(Na, {}),
							}),
							c,
						],
					}),
				],
			})
		);
	},
	v2 = ye.footer`
  width: 100%;
  height: ${({ theme: t }) => t.footerHeight};
  background: ${({ theme: t, darkMode: r }) => (r ? t.colors.background : t.colors.primary)};
  border-top: ${({ theme: t, darkMode: r }) => (r ? `3px solid ${t.colors.boxShadowHover}` : null)};
  margin-top: 10rem;
`,
	y2 = ye(ln)`
  && {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .footer-links {
      /* Adjust width of links wrapper accordingly */
      width: 10rem;
      display: flex;
      justify-content: space-between;
      @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
        width: 15rem;
      }
    }
  }
`,
	w2 = ye(Link)`
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  color: ${({ theme: t, $darkMode: r }) => (r ? t.colors.primary : t.colors.background)};
  letter-spacing: 1px;
`,
	x2 = () => {
		const { darkMode: t } = D.useContext(Cn).state;
		return k.jsx(v2, {
			darkMode: t,
			children: k.jsxs(y2, {
				children: [
					k.jsx(Link, {
						to: "/",
						"aria-label": "home",
						children: k.jsx(Na, {
							size: "1.5rem",
							color: t ? hi.colors.primary : Yn.colors.background,
						}),
					}),
					k.jsx("div", {
						className: "footer-links",
						"data-testid": "footer-links",
						children: o2.map(({ name: r, url: i }, s) =>
							k.jsx(w2, { to: i, $darkMode: t, children: r }, s),
						),
					}),
				],
			}),
		});
	},
	Do = ({ children: t }) => {
		const r = eS();
		return k.jsxs("div", {
			className: `w-full min-h-screen mx-auto grid grid-rows-[auto_1fr_auto] grid-cols-1 ${r ? "dark" : ""}`,
			children: [
				k.jsx(g2, {}),
				k.jsx("main", { id: "main-content", className: "flex-1", children: t }),
				k.jsx(x2, {}),
			],
		});
	};
Do.propTypes = { children: K.any };
const Ug = {
		description: "A clean and modern one-page portfolio using React and Vite",
		author: "Baokhoa Vu",
	},
	vi = ({ description: t, lang: r, meta: i, title: s }) => {
		const l = t || Ug.description;
		return k.jsx(Yx, {
			htmlAttributes: { lang: r },
			title: s,
			titleTemplate: "%s",
			meta: [
				{ name: "description", content: l },
				{ property: "og:title", content: s },
				{ property: "og:site_name", content: s },
				{ property: "og:description", content: l },
				{ property: "og:type", content: "website" },
				{ name: "twitter:card", content: "summary" },
				{ name: "twitter:creator", content: Ug.author },
				{ name: "twitter:title", content: s },
				{ name: "twitter:description", content: l },
				{ name: "msapplication-TileColor", content: Yn.colors.primary },
				{ name: "theme-color", content: Yn.colors.primary },
			].concat(i),
		});
	};
vi.propTypes = {
	title: K.string,
	description: K.string,
	meta: K.array,
	lang: K.string,
};
vi.defaultProps = { lang: "en", meta: [], description: "" };
const Of = ye.span`
  box-shadow: inset 0 ${({ big: t }) => (t ? "-1rem" : "-.5rem")} 0
    ${({ theme: t, highlight: r }) => (r ? t.colors.secondary : t.colors.tertiary)};
  transition: box-shadow 0.3s ease-out;
  &:hover {
    box-shadow: inset 0 ${({ big: t }) => (t ? "-2rem" : "-1rem")} 0
      ${({ theme: t }) => t.colors.secondary};
  }
`,
	Mf = ({ color: t }) =>
		k.jsx("svg", {
			version: "1.1",
			xmlns: "http://www.w3.org/2000/svg",
			role: "img",
			fill: t,
			x: "0px",
			y: "0px",
			viewBox: "250 -250 1000 1000",
			children: k.jsx("g", {
				children: k.jsx("path", {
					d: `M862.8,740L643.7,355.8L983.8-240h229L872.6,355.8L1091.8,740H862.8z M503.1,443.7l170.1-280L545.6-60.9H329.7\r
            l127.5,224.6l-170.1,280H503.1z`,
				}),
			}),
		});
Mf.propTypes = { color: K.string };
Mf.defaultProps = { color: "#000000" };
const Df = ({ color: t }) =>
	k.jsx("svg", {
		version: "1.1",
		xmlns: "http://www.w3.org/2000/svg",
		role: "img",
		fill: t,
		x: "0px",
		y: "0px",
		width: "430.117px",
		height: "430.117px",
		viewBox: "0 0 430.117 430.117",
		children: k.jsx("g", {
			children: k.jsx("path", {
				d: `M430.117,261.543V420.56h-92.188V272.193c0-37.271-13.334-62.707-46.703-62.707\r
		c-25.473,0-40.632,17.142-47.301,33.724c-2.432,5.928-3.058,14.179-3.058,22.477V420.56h-92.219c0,0,1.242-251.285,0-277.32h92.21\r
		v39.309c-0.187,0.294-0.43,0.611-0.606,0.896h0.606v-0.896c12.251-18.869,34.13-45.824,83.102-45.824\r
		C384.633,136.724,430.117,176.361,430.117,261.543z M52.183,9.558C20.635,9.558,0,30.251,0,57.463\r
		c0,26.619,20.038,47.94,50.959,47.94h0.616c32.159,0,52.159-21.317,52.159-47.94C103.128,30.251,83.734,9.558,52.183,9.558z\r
		 M5.477,420.56h92.184v-277.32H5.477V420.56z`,
			}),
		}),
	});
Df.propTypes = { color: K.string };
Df.defaultProps = { color: "#000000" };
const Lf = ({ color: t }) =>
	k.jsx("svg", {
		version: "1.1",
		xmlns: "http://www.w3.org/2000/svg",
		role: "img",
		fill: t,
		x: "0px",
		y: "0px",
		viewBox: "-237 239 24 24",
		children: k.jsx("path", {
			d: `M-234.2,245.9c0-0.3-0.1-0.6-0.3-0.8l-2.2-2.7V242h7l5.4,11.8l4.7-11.8h6.6v0.4l-1.9,1.8c-0.2,0.1-0.2,0.3-0.2,0.5v13.5\r
	c0,0.2,0,0.4,0.2,0.5l1.9,1.8v0.4h-9.4v-0.4l1.9-1.9c0.2-0.2,0.2-0.2,0.2-0.5v-10.9l-5.4,13.7h-0.7l-6.3-13.7v9.2\r
	c-0.1,0.4,0.1,0.8,0.3,1.1l2.5,3.1v0.4h-7.1v-0.4l2.5-3.1c0.3-0.3,0.4-0.7,0.3-1.1C-234.2,256.5-234.2,245.9-234.2,245.9z`,
		}),
	});
Lf.propTypes = { color: K.string };
Lf.defaultProps = { color: "#000000" };
const If = ({ color: t }) =>
	k.jsx("svg", {
		version: "1.1",
		role: "img",
		fill: t,
		xmlns: "http://www.w3.org/2000/svg",
		x: "0px",
		y: "0px",
		viewBox: "262 -262 1024 1024",
		children: k.jsx("path", {
			d: `M774-249.4c-282.9,0-512,229.1-512,512c0,226.6,146.6,417.9,350.1,485.8c25.6,4.5,35.2-10.9,35.2-24.3\r
	c0-12.2-0.6-52.5-0.6-95.4c-128.6,23.7-161.9-31.4-172.2-60.2c-5.8-14.7-30.7-60.2-52.5-72.3c-17.9-9.6-43.5-33.3-0.6-33.9\r
	c40.3-0.6,69.1,37.1,78.7,52.5c46.1,77.4,119.7,55.7,149.1,42.2c4.5-33.3,17.9-55.7,32.6-68.5c-113.9-12.8-233-57-233-252.8\r
	c0-55.7,19.8-101.8,52.5-137.6c-5.1-12.8-23-65.3,5.1-135.7c0,0,42.9-13.4,140.8,52.5c41-11.5,84.5-17.3,128-17.3\r
	c43.5,0,87,5.8,128,17.3c97.9-66.6,140.8-52.5,140.8-52.5c28.2,70.4,10.2,122.9,5.1,135.7c32.6,35.8,52.5,81.3,52.5,137.6\r
	c0,196.5-119.7,240-233.6,252.8c18.6,16,34.6,46.7,34.6,94.7c0,68.5-0.6,123.5-0.6,140.8c0,13.4,9.6,29.4,35.2,24.3\r
	c202.2-67.8,348.8-259.8,348.8-485.8C1286-20.2,1056.9-249.4,774-249.4z`,
		}),
	});
If.propTypes = { color: K.string };
If.defaultProps = { color: "#000000" };
const Nf = ({ color: t }) =>
	k.jsxs("svg", {
		version: "1.1",
		role: "img",
		fill: t,
		xmlns: "http://www.w3.org/2000/svg",
		x: "0px",
		y: "0px",
		width: "430.123px",
		height: "430.123px",
		viewBox: "0 0 430.123 430.123",
		children: [
			k.jsx("g", {
				children: k.jsx("path", {
					id: "Behance",
					d: `M388.432,119.12H280.659V92.35h107.782v26.77H388.432z M208.912,228.895\r
		c6.954,10.771,10.429,23.849,10.429,39.203c0,15.878-3.918,30.122-11.889,42.704c-5.071,8.326-11.367,15.359-18.932,21.021\r
		c-8.52,6.548-18.607,11.038-30.203,13.437c-11.633,2.403-24.224,3.617-37.787,3.617H0V81.247h129.25\r
		c32.579,0.53,55.676,9.969,69.315,28.506c8.184,11.369,12.239,25.011,12.239,40.868c0,16.362-4.104,29.454-12.368,39.401\r
		c-4.597,5.577-11.388,10.65-20.378,15.229C191.675,210.236,202.007,218.086,208.912,228.895z M61.722,186.76h56.632\r
		c11.638,0,21.046-2.212,28.292-6.634c7.241-4.415,10.854-12.263,10.854-23.531c0-12.449-4.784-20.712-14.375-24.689\r
		c-8.244-2.763-18.792-4.186-31.591-4.186H61.722V186.76z M162.953,264.275c0-13.902-5.682-23.513-17.023-28.67\r
		c-6.342-2.931-15.29-4.429-26.763-4.536H61.722v71.322h56.556c11.619,0,20.612-1.521,27.102-4.694\r
		C157.084,291.863,162.953,280.76,162.953,264.275z M428.419,220.736c1.302,8.756,1.891,21.46,1.652,38.065H290.493\r
		c0.77,19.266,7.421,32.739,20.035,40.449c7.607,4.835,16.83,7.196,27.63,7.196c11.388,0,20.67-2.879,27.815-8.797\r
		c3.893-3.137,7.327-7.565,10.296-13.152h51.16c-1.34,11.379-7.5,22.92-18.57,34.648c-17.151,18.641-41.205,27.988-72.097,27.988\r
		c-25.52,0-48.011-7.883-67.533-23.592C249.772,307.777,240,282.211,240,246.746c0-33.257,8.773-58.712,26.378-76.43\r
		c17.67-17.751,40.474-26.586,68.583-26.586c16.661,0,31.68,2.978,45.079,8.965c13.357,5.993,24.396,15.425,33.09,28.388\r
		C420.998,192.499,426.058,205.699,428.419,220.736z M378.062,225.73c-0.938-13.322-5.386-23.405-13.395-30.296\r
		c-7.943-6.91-17.866-10.379-29.706-10.379c-12.886,0-22.836,3.708-29.906,10.996c-7.118,7.273-11.547,17.161-13.362,29.68H378.062\r
		L378.062,225.73z`,
				}),
			}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
			k.jsx("g", {}),
		],
	});
Nf.propTypes = { color: K.string };
Nf.defaultProps = { color: "#000000" };
const Vf = ({ color: t }) =>
	k.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 194.818 194.818",
		x: "0px",
		y: "0px",
		role: "img",
		fill: t,
		width: "194.818px",
		height: "194.818px",
		children: k.jsxs("g", {
			children: [
				k.jsx("path", {
					d: `M185.8,2.2l-56.6,0c-4.8,0-9,3.6-9.3,8.4c-0.3,5.2,3.8,9.6,9,9.6h13.5c8.1,0,12.1,9.7,6.4,15.4L78,106.2\r
		c-3.6,3.6-3.8,9.6-0.1,13.1c1.7,1.7,4,2.5,6.2,2.5c2.3,0,4.6-0.9,6.4-2.6l70.9-70.9c5.7-5.7,15.4-1.7,15.4,6.4v13.1\r
		c0,4.8,3.6,9,8.4,9.3c5.2,0.3,9.6-3.8,9.6-9v-57C194.8,6.2,190.8,2.2,185.8,2.2z`,
				}),
				k.jsx("path", {
					d: `M147.7,77.3c-4.5,0.6-7.7,4.7-7.7,9.2c0,14.6,0,59.7,0,79.1c0,5-4.1,9-9,9H27c-5,0-9-4.1-9-9V61.7c0-5,4.1-9,9-9l84.4,0\r
		c4.8,0,9-3.6,9.3-8.4c0.3-5.2-3.8-9.6-9-9.6H9c-5,0-9,4.1-9,9v139.9c0,5,4.1,9,9,9H149c5,0,9-4.1,9-9V86.2\r
		C158,80.8,153.2,76.5,147.7,77.3z`,
				}),
			],
		}),
	});
Vf.propTypes = { color: K.string };
Vf.defaultProps = { color: "#000000" };
const Ta = ({ name: t, color: r }) => {
	switch (t.toLowerCase()) {
		case "xing":
			return k.jsx(Mf, { color: r });
		case "linkedin":
			return k.jsx(Df, { color: r });
		case "medium":
			return k.jsx(Lf, { color: r });
		case "github":
			return k.jsx(If, { color: r });
		case "behance":
			return k.jsx(Nf, { color: r });
		case "external":
			return k.jsx(Vf, { color: r });
		default:
			return null;
	}
};
Ta.propTypes = { name: K.string.isRequired, color: K.string };
const S2 = ye.div`
  display: grid;
  /* Calculate columns, depending on how many profiles there are */
  grid-template-columns: repeat(${({ itemCount: t }) => t + 1}, auto);
  justify-content: start;
  justify-items: start;

  margin-left: -2.5rem;
  margin-right: -2.5rem;
  padding-left: 2.5rem;
  padding-right: 2.5rem;

  overflow-x: scroll;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: ${({ theme: t }) => t.breakpoints.lg}) {
    overflow: visible;
  }

  /* Workaround: https://stackoverflow.com/questions/38993170/last-margin-padding-collapsing-in-flexbox-grid-layout */
  &::after {
    content: "";
    width: 2.5rem;
  }

  /* Show scrollbar if desktop and wrapper width > viewport width */
  @media (hover: hover) {
    scrollbar-color: ${({ theme: t }) => t.colors.scrollBar} transparent; //Firefox only
    &::-webkit-scrollbar {
      display: block;
      -webkit-appearance: none;
    }

    &::-webkit-scrollbar:horizontal {
      height: 0.8rem;
    }

    &::-webkit-scrollbar-thumb {
      border-radius: 8px;
      border: 0.2rem solid ${({ theme: t }) => t.colors.background};
      background-color: ${({ theme: t }) => t.colors.scrollBar};
    }

    &::-webkit-scrollbar-track {
      background-color: ${({ theme: t }) => t.colors.background};
      border-radius: 8px;
    }
  }

  a {
    margin-right: 0.5rem;
    margin-bottom: 0.75rem;
    @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
      margin-right: 1rem;
    }
  }
`,
	T2 = ye.a`
  width: ${({ width: t }) => t || "auto"};
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  background: linear-gradient(
    to right,
    ${({ theme: t }) => t.colors.primary} 50%,
    ${({ theme: t }) => t.colors.background} 50%
  );
  background-size: 205% 100%;
  background-position: right bottom;
  border-radius: ${({ theme: t }) => t.borderRadius};
  border: 0.125rem solid ${({ theme: t }) => t.colors.primary};
  padding: ${({ padding: t }) => t || ".3rem 1.25rem"};
  transition: all 0.1s ease-out;
  font-size: ${({ fontSize: t }) => t || "1rem"};
  font-weight: 500;
  color: ${({ theme: t }) => t.colors.primary};
  &:hover {
    background-position: left bottom;
    color: ${({ theme: t }) => t.colors.background};
  }
  &:hover svg {
    filter: invert(1);
  }
  svg {
    height: 1rem;
    width: 1rem;
    margin-right: 0.5rem;
    margin-bottom: -0.05rem;
  }
`,
	zf = ({ width: t, padding: r, fontSize: i, fontWeight: s, withIcon: l }) => {
		const { darkMode: u } = D.useContext(Cn).state;
		return k.jsx(S2, {
			itemCount: Bg.length,
			children: Bg.map(({ name: c, url: d }, h) =>
				k.jsxs(
					T2,
					{
						href: d,
						target: "_blank",
						rel: "nofollow noopener noreferrer",
						"aria-label": c,
						width: t,
						padding: r,
						fontSize: i,
						fontWeight: s,
						children: [
							l
								? k.jsx(Ta, {
										name: c,
										color: u ? hi.colors.primary : Yn.colors.primary,
									})
								: null,
							" ",
							c,
						],
					},
					h,
				),
			),
		});
	};
zf.propTypes = {
	width: K.string,
	padding: K.string,
	fontSize: K.string,
	fontWeight: K.string,
	withIcon: K.bool,
};
const k2 = ye(ht.div)`
  position: fixed;
  top: 0;
  left: 0%;
  z-index: 900;
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme: t, darkMode: r }) => (r ? t.colors.background : t.colors.primary)};
  .logo-wrapper {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    width: auto;
    height: 4rem;
  }
  .backdrop {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1000;
    width: 100%;
    height: 100%;
    background-color: ${({ theme: t, darkMode: r }) => (r ? t.colors.background : t.colors.primary)};
  }
`,
	C2 = () => {
		const { state: t, setState: r } = D.useContext(Cn),
			i = Xt(),
			s = Xt();
		return (
			D.useEffect(() => {
				(async () => (
					await i.start({ opacity: 1 }),
					await s.start({ height: "0%", transition: { delay: 0.8 } }),
					await i.start({ opacity: 0, transition: { delay: 0.6 } }),
					r({ ...t, isIntroDone: !0 })
				))();
			}, [i, s, r, t]),
			k.jsxs(k2, {
				initial: { opacity: 0 },
				animate: i,
				darkMode: t.darkMode,
				children: [
					k.jsx(ca, {
						bodyAttributes: { class: t.isIntroDone ? "" : "splashScreen" },
					}),
					k.jsxs("div", {
						className: "logo-wrapper",
						children: [
							k.jsx(ht.div, {
								className: "backdrop",
								initial: { height: "100%" },
								animate: s,
							}),
							k.jsx(Na, {
								size: "3rem",
								color: t.darkMode ? hi.colors.primary : Yn.colors.background,
							}),
						],
					}),
				],
			})
		);
	},
	lt = {
		index: { seoTitle: "Bao Portfolio" },
		hero: {
			greetings: "Woof",
			icon: "/content/index/hero/psyduck.png",
			title: "Baokhoa Vu",
			subtitlePrefix: "Full Stack",
			subtitle: "Developer",
			description:
				"Welcome to my portfolio! I'm a passionate full-stack developer with expertise in modern web technologies.",
		},
		about: {
			title: "About Me",
			body: "I'm a passionate full-stack developer...",
			image: "/content/index/about/profile.jpg",
		},
		interests: {
			title: "Interests",
			shownItems: 6,
			interests: [
				{ name: "React", icon: "/icons/react.png" },
				{ name: "Node.js", icon: "/icons/nodejs.png" },
			],
		},
		projects: [
			{
				title: "KristeeNAJS",
				description:
					"A modern e-commerce platform built with Next.js and Snipcart",
				external: !0,
				github: dt.projects.kristeenajs.github,
				demo: dt.projects.kristeenajs.demo,
				tags: ["Next.js", "TypeScript", "Snipcart", "SCSS"],
				visible: !0,
				position: 1,
			},
			{
				title: "BaoCovidMap",
				description: "Interactive COVID-19 data visualization dashboard",
				external: !0,
				github: dt.projects.baocovidmap.github,
				demo: dt.projects.baocovidmap.demo,
				tags: ["React", "Leaflet", "COVID-19 API"],
				visible: !0,
				position: 2,
			},
			{
				title: "Server OCI",
				description:
					"Backend API server built with Node.js and deployed on Oracle Cloud",
				external: !0,
				github: dt.projects.serverOci.github,
				demo: dt.projects.serverOci.demo,
				tags: ["Node.js", "Oracle Cloud", "API"],
				visible: !0,
				position: 3,
			},
			{
				title: "BaoLog",
				description: "Personal blog and content management system",
				external: !0,
				github: dt.projects.baolog.github,
				tags: ["Gatsby", "MDX", "Sanity CMS"],
				visible: !0,
				position: 4,
			},
		],
		contact: {
			title: "Contact",
			name: "Baokhoa Vu",
			email: dt.contact.email,
			profileImage: "/content/male.png",
		},
	},
	E2 = "/assets/city-B1WWQJDA.gif",
	P2 = ye.section`
	width: 100%;
	height: auto;
	// background: url('${({ theme: t }) => t.colors.vbackground}');
	
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23c6f0ff' fill-opacity='0.52'%3E%3Cpath opacity='.5' d='M96 95h4v1h-4v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9zm-1 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9z'/%3E%3Cpath d='M6 5V0H5v5H0v1h5v94h1V6h94V5H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
	
	// background: url(${E2}) 0 50%;
	
	// background-repeat: no-repeat;
	// background-size: cover;

	background-repeat: repeat;
	background-size: auto;

	animation: animatedBackground 15s linear infinite;
	-moz-animation: animatedBackground 15s linear infinite;
	-webkit-animation: animatedBackground 15s linear infinite;
	-ms-animation: animatedBackground 15s linear infinite;
	-o-animation: animatedBackground 15s linear infinite;

	@keyframes animatedBackground {
		0% { background-position: 0 0; }
		100% { background-position: -300px 0; }
	}
	@-moz-keyframes animatedBackground {
		0% { background-position: 0 0; }
		100% { background-position: -300px 0; }
	}
	@-webkit-keyframes animatedBackground {
		0% { background-position: 0 0; }
		100% { background-position: -300px 0; }
	}
	@-ms-keyframes animatedBackground {
		0% { background-position: 0 0; }
		100% { background-position: -300px 0; }
	}
	@-o-keyframes animatedBackground {
		0% { background-position: 0 0; }
		100% { background-position: -300px 0; }
	}
`,
	A2 = ye(ln)`
  && {
    width: 100%;
    height: 100%;
    min-height: 60vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 6rem;
    @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
      margin-bottom: 4rem;
    }
    .greetings {
      display: flex;
      justify-content: flex-start;
      align-items: center;
    }
    .emoji {
      margin-left: 0.75rem;
      width: 2.2rem;
      height: 2.2rem;
      @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
        margin-left: 1rem;
        width: 3rem;
        height: 3rem;
      }
    }
    .title {
      margin-bottom: 1.5rem;
      @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
        margin-bottom: 0;
      }
    }
    .subtitle {
      margin-top: -0.75rem;
    }
    .description {
      font-size: 1.125rem;
      margin-bottom: 2rem;
    }
  }
`,
	b2 = ht.custom(Of),
	T0 = () => {
		const { isIntroDone: t, darkMode: r } = D.useContext(Cn).state,
			i = Xt(),
			s = Xt(),
			l = Xt(),
			u = Xt();
		return (
			D.useEffect(() => {
				(async () =>
					t &&
					(s.start({
						rotate: [0, -10, 12, -10, 9, 0, 0, 0, 0, 0, 0],
						transition: { duration: 2.5, loop: 3, repeatDelay: 1 },
					}),
					await i.start({ opacity: 1, y: 0, transition: { delay: 0.4 } }),
					await l.start({ opacity: 1, x: 0 }),
					await u.start({
						boxShadow: `inset 0 -2rem 0 ${r ? hi.colors.secondary : Yn.colors.secondary}`,
						transition: { delay: 0.4, ease: "circOut" },
					})))();
			}, [t, r, s, i, l, u]),
			k.jsxs(P2, {
				id: "hero",
				children: [
					!t && k.jsx(C2, {}),
					k.jsxs(A2, {
						children: [
							k.jsxs(ht.div, {
								initial: { opacity: 0, y: 20 },
								animate: i,
								"data-testid": "animated-heading",
								children: [
									k.jsx("h1", {
										className: "title",
										children: k.jsxs("div", {
											className: "greetings",
											children: [
												lt.hero.greetings,
												k.jsx(ht.div, {
													animate: s,
													style: { originX: 0.7, originY: 0.7 },
													children: k.jsx("img", {
														className: "emoji",
														src: lt.hero.icon,
														alt: "Hero icon",
													}),
												}),
											],
										}),
									}),
									k.jsxs("h2", {
										className: "subtitle",
										children: [
											k.jsx(b2, {
												animate: u,
												big: !0,
												children: lt.hero.subtitlePrefix,
											}),
											" ",
											lt.hero.subtitle,
										],
									}),
									k.jsx("div", {
										className: "description",
										children: k.jsx("p", {
											children:
												lt.hero.description || "Welcome to my portfolio!",
										}),
									}),
								],
							}),
							k.jsx(ht.div, {
								initial: { opacity: 0, x: 20 },
								animate: l,
								children: k.jsx(zf, {
									fontSize: ".95rem",
									padding: ".3rem 1.25rem",
									width: "auto",
								}),
							}),
						],
					}),
				],
			})
		);
	};
T0.propTypes = {};
const R2 = ye.section`
  width: 100%;
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  margin-top: 4rem;
`,
	j2 = ye(ln)`
  && {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
      flex-direction: row;
      justify-content: space-between;
    }
    .section-title {
      margin-bottom: 2rem;
    }
    .inner-wrapper {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .text-content {
      width: 100%;
      max-width: 31.25rem;
    }
    .image-content {
      width: 100%;
      max-width: 18rem;
      margin-top: 4rem;
      margin-left: 0;
      @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
        margin-left: 2rem;
      }
    }
    .about-author {
      border-radius: ${({ theme: t }) => t.borderRadius};
      box-shadow: 0 0 2.5rem rgba(0, 0, 0, 0.16);
      filter: grayscale(20%) contrast(1) brightness(90%);
      transition: all 0.25s ease-out;
      &:hover {
        filter: grayscale(50%) contrast(1) brightness(90%);
        transform: translate3d(0px, -0.125rem, 0px);
        box-shadow: 0 0 2.5rem rgba(0, 0, 0, 0.32);
      }
    }
  }
`,
	k0 = () => {
		const { isIntroDone: t } = D.useContext(Cn).state,
			r = Xt(),
			i = Xt(),
			s = D.useRef(),
			l = ii(s),
			u = D.useRef(),
			c = ii(u);
		return (
			D.useEffect(() => {
				t &&
					(l && r.start({ opacity: 1, y: 0 }),
					c && i.start({ opacity: 1, x: 0 }));
			}, [t, r, i, l, c]),
			k.jsx(R2, {
				id: "about",
				children: k.jsxs(j2, {
					children: [
						k.jsxs(ht.div, {
							className: "inner-wrapper",
							ref: s,
							initial: { opacity: 0, y: 5 },
							animate: r,
							children: [
								k.jsx("h3", {
									className: "section-title",
									children: lt.about.title,
								}),
								k.jsx("div", {
									className: "text-content",
									children: k.jsx("p", { children: lt.about.body }),
								}),
							],
						}),
						k.jsx(ht.div, {
							className: "image-content",
							ref: u,
							initial: { opacity: 0, x: 5 },
							animate: i,
							children: k.jsx("img", {
								className: "about-author",
								src: lt.about.image,
								alt: "About author",
							}),
						}),
					],
				}),
			})
		);
	};
k0.propTypes = {};
const _2 = ye.button`
  width: 15.625rem;
  height: 3rem;
  background-color: ${({ theme: t }) => t.colors.primary};
  color: ${({ theme: t }) => t.colors.background};
  padding: 1rem;
  margin: 0 ${({ center: t }) => (t ? "auto" : "0")};
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  border: none;
  border-radius: ${({ theme: t }) => t.borderRadius};
  text-decoration: none;
  text-align: ${({ textAlign: t }) => t || "left"};

  &:hover,
  &:focus,
  &:active {
    cursor: pointer;
    outline: none;
  }
  svg {
    height: 1rem;
    width: 1rem;
    margin-right: 0.3rem;
    margin-bottom: -0.175rem;
  }
`,
	Ff = ({ onClick: t, textAlign: r, center: i, children: s }) =>
		k.jsx(_2, { onClick: t, textAlign: r, center: i, children: s });
Ff.propTypes = {
	onClick: K.func,
	textAlign: K.string,
	center: K.bool,
	children: K.oneOfType([K.arrayOf(K.node), K.node]).isRequired,
};
const O2 = ye.section`
  width: 100%;
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  margin-top: 6rem;
`,
	M2 = ye(ln)`
  && {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-right: 0;
    padding-left: 0;
    @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
      padding-right: 2.5rem;
      padding-left: 2.5rem;
    }
    .section-title {
      padding-right: 2.5rem;
      padding-left: 2.5rem;
      @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
        padding-right: 0;
        padding-left: 0;
      }
    }
  }
`,
	D2 = ye.div`
  display: grid;
  /* Calculate how many columns are needed, depending on interests count */
  grid-template-columns: repeat(
    ${({ itemCount: t }) => Math.ceil(t / 2)},
    15.625rem
  );
  grid-template-rows: repeat(2, auto);
  grid-auto-flow: column;
  column-gap: 1rem;
  row-gap: 1rem;
  padding: 0 2.5rem 1.25rem 2.5rem;
  overflow-x: scroll;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  &::-webkit-scrollbar {
    display: none;
  }
  /* Workaround: https://stackoverflow.com/questions/38993170/last-margin-padding-collapsing-in-flexbox-grid-layout */
  &::after {
    content: "";
    width: ${({ itemCount: t }) => (Math.ceil(t / 2) % 2 === 1 ? "17.125rem" : "2.5rem")};
  }
  @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
    grid-auto-flow: row;
    grid-template-columns: repeat(3, 15.625rem);
    overflow: visible;
    padding: 0;
  }
  /* Show scrollbar if desktop and wrapper width > viewport width */
  @media (hover: hover) {
    scrollbar-color: ${({ theme: t }) => t.colors.scrollBar} transparent; // Firefox only
    &::-webkit-scrollbar {
      display: block;
      -webkit-appearance: none;
    }

    &::-webkit-scrollbar:horizontal {
      height: 0.8rem;
    }

    &::-webkit-scrollbar-thumb {
      border-radius: 8px;
      border: 0.2rem solid ${({ theme: t }) => t.colors.background};
      background-color: ${({ theme: t }) => t.colors.scrollBar};
    }

    &::-webkit-scrollbar-track {
      background-color: ${({ theme: t }) => t.colors.background};
      border-radius: 8px;
    }
  }

  .interest {
    width: 15.625rem;
    height: 3rem;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 1rem;
    border: 0.125rem solid ${({ theme: t }) => t.colors.primary};
    border-radius: ${({ theme: t }) => t.borderRadius};
    background: ${({ theme: t }) => t.colors.card};
    .icon {
      margin-right: 0.5rem;
    }
  }
`,
	C0 = () => {
		const { shownItems: t, interests: r } = lt.interests,
			[i, s] = D.useState(t),
			l = D.useRef(),
			u = ii(l),
			c = Xt(),
			d = Xt();
		D.useEffect(() => {
			!y0 && v0(window.innerWidth) && s(r.length);
		}, [r]),
			D.useEffect(() => {
				(async () =>
					u &&
					(await c.start((g) => ({
						opacity: 1,
						scaleY: 1,
						transition: { delay: g * 0.1 },
					})),
					await d.start({ opacity: 1, scaleY: 1 })))();
			}, [u, i, c, d]);
		const h = () => s(i + 4);
		return k.jsx(O2, {
			id: "interests",
			children: k.jsxs(M2, {
				children: [
					k.jsx("h3", {
						className: "section-title",
						children: lt.interests.title,
					}),
					k.jsxs(D2, {
						itemCount: r.length,
						ref: l,
						children: [
							r
								.slice(0, i)
								.map(({ name: m, icon: g }, y) =>
									k.jsxs(
										ht.div,
										{
											className: "interest",
											custom: y,
											initial: { opacity: 0, scaleY: 0 },
											animate: c,
											children: [
												k.jsx("img", { className: "icon", src: g, alt: m }),
												" ",
												m,
											],
										},
										y,
									),
								),
							i < r.length &&
								k.jsx(ht.div, {
									initial: { opacity: 0, scaleY: 0 },
									animate: d,
									children: k.jsx(Ff, {
										onClick: () => h(),
										type: "button",
										textAlign: "left",
										children: "+ Load more",
									}),
								}),
						],
					}),
				],
			}),
		});
	};
C0.propTypes = {};
var sa = { exports: {} },
	L2 = sa.exports,
	Hg;
function I2() {
	return (
		Hg ||
			((Hg = 1),
			(function (t, r) {
				(function (s, l) {
					t.exports = l(Ao(), Hc());
				})(L2, function (i, s) {
					return (function (l) {
						var u = {};
						function c(d) {
							if (u[d]) return u[d].exports;
							var h = (u[d] = { i: d, l: !1, exports: {} });
							return (
								l[d].call(h.exports, h, h.exports, c), (h.l = !0), h.exports
							);
						}
						return (
							(c.m = l),
							(c.c = u),
							(c.d = function (d, h, m) {
								c.o(d, h) ||
									Object.defineProperty(d, h, { enumerable: !0, get: m });
							}),
							(c.r = function (d) {
								typeof Symbol < "u" &&
									Symbol.toStringTag &&
									Object.defineProperty(d, Symbol.toStringTag, {
										value: "Module",
									}),
									Object.defineProperty(d, "__esModule", { value: !0 });
							}),
							(c.t = function (d, h) {
								if (
									(h & 1 && (d = c(d)),
									h & 8 || (h & 4 && typeof d == "object" && d && d.__esModule))
								)
									return d;
								var m = Object.create(null);
								if (
									(c.r(m),
									Object.defineProperty(m, "default", {
										enumerable: !0,
										value: d,
									}),
									h & 2 && typeof d != "string")
								)
									for (var g in d)
										c.d(
											m,
											g,
											function (y) {
												return d[y];
											}.bind(null, g),
										);
								return m;
							}),
							(c.n = function (d) {
								var h =
									d && d.__esModule
										? function () {
												return d.default;
											}
										: function () {
												return d;
											};
								return c.d(h, "a", h), h;
							}),
							(c.o = function (d, h) {
								return Object.prototype.hasOwnProperty.call(d, h);
							}),
							(c.p = ""),
							c((c.s = 4))
						);
					})([
						function (l, u, c) {
							l.exports = c(5)();
						},
						function (l, u) {
							l.exports = i;
						},
						function (l, u) {
							l.exports = s;
						},
						function (l, u) {
							l.exports = function (c, d, h) {
								var m = c.direction,
									g = c.value;
								switch (m) {
									case "top":
										return (
											h.top + g < d.top &&
											h.bottom > d.bottom &&
											h.left < d.left &&
											h.right > d.right
										);
									case "left":
										return (
											h.left + g < d.left &&
											h.bottom > d.bottom &&
											h.top < d.top &&
											h.right > d.right
										);
									case "bottom":
										return (
											h.bottom - g > d.bottom &&
											h.left < d.left &&
											h.right > d.right &&
											h.top < d.top
										);
									case "right":
										return (
											h.right - g > d.right &&
											h.left < d.left &&
											h.top < d.top &&
											h.bottom > d.bottom
										);
								}
							};
						},
						function (l, u, c) {
							c.r(u),
								c.d(u, "default", function () {
									return Ae;
								});
							var d = c(1),
								h = c.n(d),
								m = c(2),
								g = c.n(m),
								y = c(0),
								w = c.n(y),
								S = c(3),
								b = c.n(S);
							function A(re) {
								return (
									typeof Symbol == "function" &&
									typeof Symbol.iterator == "symbol"
										? (A = function (fe) {
												return typeof fe;
											})
										: (A = function (fe) {
												return fe &&
													typeof Symbol == "function" &&
													fe.constructor === Symbol &&
													fe !== Symbol.prototype
													? "symbol"
													: typeof fe;
											}),
									A(re)
								);
							}
							function P(re, ae) {
								if (!(re instanceof ae))
									throw new TypeError("Cannot call a class as a function");
							}
							function _(re, ae) {
								for (var fe = 0; fe < ae.length; fe++) {
									var B = ae[fe];
									(B.enumerable = B.enumerable || !1),
										(B.configurable = !0),
										"value" in B && (B.writable = !0),
										Object.defineProperty(re, B.key, B);
								}
							}
							function M(re, ae, fe) {
								return ae && _(re.prototype, ae), re;
							}
							function I(re, ae) {
								return ae && (A(ae) === "object" || typeof ae == "function")
									? ae
									: $(re);
							}
							function H(re) {
								return (
									(H = Object.setPrototypeOf
										? Object.getPrototypeOf
										: function (fe) {
												return fe.__proto__ || Object.getPrototypeOf(fe);
											}),
									H(re)
								);
							}
							function $(re) {
								if (re === void 0)
									throw new ReferenceError(
										"this hasn't been initialised - super() hasn't been called",
									);
								return re;
							}
							function Y(re, ae) {
								if (typeof ae != "function" && ae !== null)
									throw new TypeError(
										"Super expression must either be null or a function",
									);
								(re.prototype = Object.create(ae && ae.prototype, {
									constructor: { value: re, writable: !0, configurable: !0 },
								})),
									ae && G(re, ae);
							}
							function G(re, ae) {
								return (
									(G =
										Object.setPrototypeOf ||
										function (B, be) {
											return (B.__proto__ = be), B;
										}),
									G(re, ae)
								);
							}
							function Z(re, ae, fe) {
								return (
									ae in re
										? Object.defineProperty(re, ae, {
												value: fe,
												enumerable: !0,
												configurable: !0,
												writable: !0,
											})
										: (re[ae] = fe),
									re
								);
							}
							function Ce(re) {
								return (
									re.width === void 0 && (re.width = re.right - re.left),
									re.height === void 0 && (re.height = re.bottom - re.top),
									re
								);
							}
							var Ae = (function (re) {
								Y(ae, re);
								function ae(fe) {
									var B;
									return (
										P(this, ae),
										(B = I(this, H(ae).call(this, fe))),
										Z($(B), "getContainer", function () {
											return B.props.containment || window;
										}),
										Z($(B), "addEventListener", function (be, me, te, F) {
											B.debounceCheck || (B.debounceCheck = {});
											var W,
												q,
												E = function () {
													(W = null), B.check();
												};
											F > -1
												? (q = function () {
														W || (W = setTimeout(E, F || 0));
													})
												: (q = function () {
														clearTimeout(W), (W = setTimeout(E, te || 0));
													});
											var L = {
												target: be,
												fn: q,
												getLastTimeout: function () {
													return W;
												},
											};
											be.addEventListener(me, L.fn), (B.debounceCheck[me] = L);
										}),
										Z($(B), "startWatching", function () {
											B.debounceCheck ||
												B.interval ||
												(B.props.intervalCheck &&
													(B.interval = setInterval(
														B.check,
														B.props.intervalDelay,
													)),
												B.props.scrollCheck &&
													B.addEventListener(
														B.getContainer(),
														"scroll",
														B.props.scrollDelay,
														B.props.scrollThrottle,
													),
												B.props.resizeCheck &&
													B.addEventListener(
														window,
														"resize",
														B.props.resizeDelay,
														B.props.resizeThrottle,
													),
												!B.props.delayedCall && B.check());
										}),
										Z($(B), "stopWatching", function () {
											if (B.debounceCheck) {
												for (var be in B.debounceCheck)
													if (B.debounceCheck.hasOwnProperty(be)) {
														var me = B.debounceCheck[be];
														clearTimeout(me.getLastTimeout()),
															me.target.removeEventListener(be, me.fn),
															(B.debounceCheck[be] = null);
													}
											}
											(B.debounceCheck = null),
												B.interval && (B.interval = clearInterval(B.interval));
										}),
										Z($(B), "check", function () {
											var be = B.node,
												me,
												te;
											if (!be) return B.state;
											if (
												((me = Ce(B.roundRectDown(be.getBoundingClientRect()))),
												B.props.containment)
											) {
												var F = B.props.containment.getBoundingClientRect();
												te = {
													top: F.top,
													left: F.left,
													bottom: F.bottom,
													right: F.right,
												};
											} else
												te = {
													top: 0,
													left: 0,
													bottom:
														window.innerHeight ||
														document.documentElement.clientHeight,
													right:
														window.innerWidth ||
														document.documentElement.clientWidth,
												};
											var W = B.props.offset || {},
												q = A(W) === "object";
											q &&
												((te.top += W.top || 0),
												(te.left += W.left || 0),
												(te.bottom -= W.bottom || 0),
												(te.right -= W.right || 0));
											var E = {
													top: me.top >= te.top,
													left: me.left >= te.left,
													bottom: me.bottom <= te.bottom,
													right: me.right <= te.right,
												},
												L = me.height > 0 && me.width > 0,
												ie = L && E.top && E.left && E.bottom && E.right;
											if (L && B.props.partialVisibility) {
												var ce =
													me.top <= te.bottom &&
													me.bottom >= te.top &&
													me.left <= te.right &&
													me.right >= te.left;
												typeof B.props.partialVisibility == "string" &&
													(ce = E[B.props.partialVisibility]),
													(ie = B.props.minTopValue
														? ce && me.top <= te.bottom - B.props.minTopValue
														: ce);
											}
											typeof W.direction == "string" &&
												typeof W.value == "number" &&
												(console.warn(
													"[notice] offset.direction and offset.value have been deprecated. They still work for now, but will be removed in next major version. Please upgrade to the new syntax: { %s: %d }",
													W.direction,
													W.value,
												),
												(ie = b()(W, me, te)));
											var he = B.state;
											return (
												B.state.isVisible !== ie &&
													((he = { isVisible: ie, visibilityRect: E }),
													B.setState(he),
													B.props.onChange && B.props.onChange(ie)),
												he
											);
										}),
										(B.state = { isVisible: null, visibilityRect: {} }),
										B
									);
								}
								return (
									M(ae, [
										{
											key: "componentDidMount",
											value: function () {
												(this.node = g.a.findDOMNode(this)),
													this.props.active && this.startWatching();
											},
										},
										{
											key: "componentWillUnmount",
											value: function () {
												this.stopWatching();
											},
										},
										{
											key: "componentDidUpdate",
											value: function (B) {
												(this.node = g.a.findDOMNode(this)),
													this.props.active && !B.active
														? (this.setState({
																isVisible: null,
																visibilityRect: {},
															}),
															this.startWatching())
														: this.props.active || this.stopWatching();
											},
										},
										{
											key: "roundRectDown",
											value: function (B) {
												return {
													top: Math.floor(B.top),
													left: Math.floor(B.left),
													bottom: Math.floor(B.bottom),
													right: Math.floor(B.right),
												};
											},
										},
										{
											key: "render",
											value: function () {
												return this.props.children instanceof Function
													? this.props.children({
															isVisible: this.state.isVisible,
															visibilityRect: this.state.visibilityRect,
														})
													: h.a.Children.only(this.props.children);
											},
										},
									]),
									ae
								);
							})(h.a.Component);
							Z(Ae, "defaultProps", {
								active: !0,
								partialVisibility: !1,
								minTopValue: 0,
								scrollCheck: !1,
								scrollDelay: 250,
								scrollThrottle: -1,
								resizeCheck: !1,
								resizeDelay: 250,
								resizeThrottle: -1,
								intervalCheck: !0,
								intervalDelay: 100,
								delayedCall: !1,
								offset: {},
								containment: null,
								children: h.a.createElement("span", null),
							}),
								Z(Ae, "propTypes", {
									onChange: w.a.func,
									active: w.a.bool,
									partialVisibility: w.a.oneOfType([
										w.a.bool,
										w.a.oneOf(["top", "right", "bottom", "left"]),
									]),
									delayedCall: w.a.bool,
									offset: w.a.oneOfType([
										w.a.shape({
											top: w.a.number,
											left: w.a.number,
											bottom: w.a.number,
											right: w.a.number,
										}),
										w.a.shape({
											direction: w.a.oneOf(["top", "right", "bottom", "left"]),
											value: w.a.number,
										}),
									]),
									scrollCheck: w.a.bool,
									scrollDelay: w.a.number,
									scrollThrottle: w.a.number,
									resizeCheck: w.a.bool,
									resizeDelay: w.a.number,
									resizeThrottle: w.a.number,
									intervalCheck: w.a.bool,
									intervalDelay: w.a.number,
									containment:
										typeof window < "u"
											? w.a.instanceOf(window.Element)
											: w.a.any,
									children: w.a.oneOfType([w.a.element, w.a.func]),
									minTopValue: w.a.number,
								});
						},
						function (l, u, c) {
							var d = c(6);
							function h() {}
							function m() {}
							(m.resetWarningCache = h),
								(l.exports = function () {
									function g(S, b, A, P, _, M) {
										if (M !== d) {
											var I = new Error(
												"Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
											);
											throw ((I.name = "Invariant Violation"), I);
										}
									}
									g.isRequired = g;
									function y() {
										return g;
									}
									var w = {
										array: g,
										bool: g,
										func: g,
										number: g,
										object: g,
										string: g,
										symbol: g,
										any: g,
										arrayOf: y,
										element: g,
										elementType: g,
										instanceOf: y,
										node: g,
										objectOf: y,
										oneOf: y,
										oneOfType: y,
										shape: y,
										exact: y,
										checkPropTypes: m,
										resetWarningCache: h,
									};
									return (w.PropTypes = w), w;
								});
						},
						function (l, u, c) {
							var d = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
							l.exports = d;
						},
					]);
				});
			})(sa)),
		sa.exports
	);
}
var N2 = I2();
const Wg = kn(N2),
	V2 = ye.section`
  width: 100%;
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  margin-top: 6rem;
  .cta-btn {
    display: block;
    text-align: center;
    margin: 2rem auto;
    @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
      margin: 0 auto;
    }
  }
`,
	z2 = ye(ln)`
  && {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-right: 0;
    padding-left: 0;
    @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
      padding-right: 2.5rem;
      padding-left: 2.5rem;
    }
    .section-title {
      padding-right: 2.5rem;
      padding-left: 2.5rem;
      @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
        padding-right: 0;
        padding-left: 0;
      }
    }
    .projects {
      display: flex;
      flex-direction: row;
      margin-top: -2.5rem;
      padding: 2.5rem 2.5rem;
      overflow-x: scroll;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      &::-webkit-scrollbar {
        display: none;
      }
      @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
        flex-direction: column;
        margin-top: 0;
        padding: 0;
        overflow: visible;
      }
      /* Show scrollbar if desktop and wrapper width > viewport width */
      @media (hover: hover) {
        scrollbar-color: ${({ theme: t }) => t.colors.scrollBar} transparent; // Firefox only
        &::-webkit-scrollbar {
          display: block;
          -webkit-appearance: none;
        }

        &::-webkit-scrollbar:horizontal {
          height: 0.8rem;
        }

        &::-webkit-scrollbar-thumb {
          border-radius: 8px;
          border: 0.2rem solid ${({ theme: t }) => t.colors.background};
          background-color: ${({ theme: t }) => t.colors.scrollBar};
        }

        &::-webkit-scrollbar-track {
          background-color: ${({ theme: t }) => t.colors.background};
          border-radius: 8px;
        }
      }
    }
    .counter {
      position: absolute;
      top: 2.2rem;
      right: 2.5rem;
      font-size: 1.125rem;
      font-weight: 500;
      @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
        display: none;
      }
    }
  }
`,
	F2 = ye(ht.div)`
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  align-items: center;
  margin-top: 0;
  margin-bottom: 2rem;
  flex-shrink: 0;
  padding-right: 2.5rem;
  max-width: 20rem;
  @media (min-width: ${({ theme: t }) => t.breakpoints.xs}) {
    max-width: 25rem;
    margin-top: 2rem;
    padding-right: 5rem;
  }
  @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
    justify-content: space-between;
    flex-shrink: 1;
    max-width: 62.5rem;
    margin-bottom: 10rem;
    padding-right: 0;
    /* Positioning of image and details should vary */
    flex-direction: ${({ position: t }) => (t % 2 !== 0 ? "row" : "row-reverse")};
  }
  .details {
    width: 100%;
    max-width: 25rem;
    display: flex;
    flex-direction: column;
    margin-top: 3rem;
    @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
      margin-top: 0;
    }
    .category {
      font-size: 0.875rem;
      line-height: 1rem;
      text-transform: uppercase;
      letter-spacing: +1px;
    }
    .title {
      margin-top: 0.625rem;
      margin-bottom: 0.625rem;
      font-size: 1.375rem;
      line-height: 1.625rem;
      font-weight: 700;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      margin-top: 1.5rem;
      line-height: 1.2rem;
      span {
        margin-right: 1rem;
        margin-bottom: 1rem;
      }
    }
    .links {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      width: 100%;
      margin-top: 1rem;
      a {
        display: inline-block;
        margin-right: 2rem;
      }
      svg {
        width: 1.3rem;
        height: 1.3rem;
        transition: all 0.3s ease-out;
      }
      svg:hover {
        fill: ${({ theme: t }) => t.colors.primary};
      }
    }
  }
  .screenshot {
    width: 100%;
    max-width: 25rem;
    height: 15rem;
    border-radius: ${({ theme: t }) => t.borderRadius};
    box-shadow: 0 0 2.5rem rgba(0, 0, 0, 0.16);
    transition: all 0.3s ease-out;
    &:hover {
      transform: translate3d(0px, -0.125rem, 0px);
      box-shadow: 0 0 2.5rem rgba(0, 0, 0, 0.32);
    }
    @media (min-width: ${({ theme: t }) => t.breakpoints.md}) {
      height: 18.75rem;
    }
  }
`,
	E0 = ({ content: t }) => {
		const { darkMode: r } = D.useContext(Cn).state,
			i = t[0].node,
			s = t.slice(1, t.length),
			[l, u] = D.useState(1),
			[c, d] = D.useState({}),
			h = (P) => {
				if (!c[P]) {
					const _ = { ...c };
					(_[P] = !0), d(_);
				}
			},
			m = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
		D.useEffect(() => {
			u(1);
			let P = {};
			s.forEach((_) => {
				P[_.node.frontmatter.position] = !1;
			}),
				d(P);
		}, []);
		const g = D.useRef(),
			y = ii(g),
			w = { hidden: { opacity: 0 }, visible: { opacity: 1 } },
			S = D.useRef(),
			b = ii(S),
			A = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
		return k.jsxs(V2, {
			id: "projects",
			children: [
				k.jsxs(z2, {
					children: [
						k.jsxs(ht.div, {
							ref: g,
							variants: w,
							animate: y ? "visible" : "hidden",
							children: [
								k.jsx("h3", {
									className: "section-title",
									children: i.frontmatter.title,
								}),
								k.jsxs("div", {
									className: "counter",
									children: [l, " / ", s.length],
								}),
							],
						}),
						k.jsx("div", {
							className: "projects",
							children: s.map((P) => {
								const { body: _, frontmatter: M } = P.node;
								return k.jsx(
									Wg,
									{
										onChange: () => h(M.position),
										partialVisibility: !0,
										minTopValue: 100,
										children: k.jsxs(F2, {
											position: M.position,
											variants: m,
											animate: c[M.position] ? "visible" : "hidden",
											children: [
												k.jsxs("div", {
													className: "details",
													children: [
														k.jsx("div", {
															className: "title",
															children: M.title,
														}),
														k.jsx(MDXRenderer, { children: _ }),
														k.jsx("div", {
															className: "tags",
															children: M.tags.map((I) =>
																k.jsx(Of, { highlight: !0, children: I }, I),
															),
														}),
														k.jsxs("div", {
															className: "links",
															children: [
																M.external &&
																	k.jsx("a", {
																		href: M.external,
																		target: "_blank",
																		rel: "nofollow noopener noreferrer",
																		"aria-label": "External Link",
																		children: k.jsx(Ta, {
																			name: "external",
																			color: r
																				? hi.colors.subtext
																				: Yn.colors.subtext,
																		}),
																	}),
																M.github &&
																	k.jsx("a", {
																		href: M.github,
																		target: "_blank",
																		rel: "nofollow noopener noreferrer",
																		"aria-label": "External Link",
																		children: k.jsx(Ta, {
																			name: "github",
																			color: r
																				? hi.colors.subtext
																				: Yn.colors.subtext,
																		}),
																	}),
															],
														}),
													],
												}),
												k.jsx(Wg, {
													onChange: () => u(M.position),
													children: k.jsx(Img, {
														className: "screenshot",
														fluid: M.screenshot.childImageSharp.fluid,
													}),
												}),
											],
										}),
									},
									M.position,
								);
							}),
						}),
					],
				}),
				i.frontmatter.buttonVisible &&
					k.jsx(ht.a, {
						ref: S,
						variants: A,
						animate: b ? "visible" : "hidden",
						className: "cta-btn project",
						href: i.frontmatter.buttonUrl,
						target: "_blank",
						rel: "nofollow noopener noreferrer",
						"aria-label": "External Link",
						children: k.jsx(Ff, {
							type: "button",
							textAlign: "center",
							center: !0,
							children: i.frontmatter.buttonText,
						}),
					}),
			],
		});
	};
E0.propTypes = {
	content: K.arrayOf(
		K.shape({
			node: K.shape({
				body: K.string.isRequired,
				frontmatter: K.object.isRequired,
			}).isRequired,
		}).isRequired,
	).isRequired,
};
const $2 = ye(ht.section)`
  width: 100%;
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  margin-top: 6rem;
  display: flex;
  justify-content: center;
`,
	B2 = ye(ln)`
  && {
    width: 100%;
    /* Don't stretch container over the full page width */
    max-width: 45rem;
    height: 100%;
    display: inline-block;
    p {
      margin-top: 0;
      margin-bottom: 0;
    }
    .profile {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      margin-top: 3rem;
      margin-bottom: 2rem;
      @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
        flex-direction: row;
        align-items: center;
        margin-bottom: 3rem;
      }
      .avatar {
        width: 100%;
        max-width: 8.75rem;
        border-radius: 50%;
        margin-right: 4rem;
        margin-bottom: 2rem;
        @media (min-width: ${({ theme: t }) => t.breakpoints.sm}) {
          margin-bottom: 0;
        }
      }
      .details {
        font-size: 1.125rem;
        line-height: 2rem;
      }
    }
  }
`,
	P0 = ({ content: t }) => {
		const { body: r, frontmatter: i } = t[0].node,
			s = D.useRef(),
			l = ii(s),
			u = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
		return k.jsx($2, {
			id: "contact",
			ref: s,
			variants: u,
			animate: l ? "visible" : "hidden",
			children: k.jsxs(B2, {
				children: [
					k.jsx("h3", { children: i.title }),
					k.jsx(MDXRenderer, { children: r }),
					k.jsxs("div", {
						className: "profile",
						children: [
							k.jsx(Img, {
								className: "avatar",
								fluid: i.profileImage.childImageSharp.fluid,
							}),
							k.jsxs("div", {
								className: "details",
								children: [
									k.jsx("strong", { children: i.name }),
									k.jsx("br", {}),
									k.jsx("a", {
										href: `mailto:${i.email}`,
										children: k.jsx(Of, { highlight: !0, children: i.email }),
									}),
								],
							}),
						],
					}),
					k.jsx(zf, { width: "9rem", padding: "0.5rem 1.25rem", withIcon: !0 }),
				],
			}),
		});
	};
P0.propTypes = {
	content: K.arrayOf(
		K.shape({
			node: K.shape({
				body: K.string.isRequired,
				frontmatter: K.object.isRequired,
			}).isRequired,
		}).isRequired,
	).isRequired,
};
const U2 = () => {
		const { seoTitle: t } = lt.index,
			r = { isIntroDone: !0, darkMode: !1 };
		return k.jsx(bo, {
			initialState: r,
			children: k.jsxs(Do, {
				children: [
					k.jsx(vi, { title: `${t}` }),
					k.jsx(T0, { content: [lt.hero] }),
					k.jsx(k0, { content: [lt.about] }),
					k.jsx(C0, { content: [lt.interests] }),
					k.jsx(E0, { content: lt.projects }),
					k.jsx(P0, { content: [lt.contact] }),
				],
			}),
		});
	},
	H2 = ye.section`
  width: 100%;
  max-width: 62.5rem;
  margin: 0 auto;
  padding: 0 2.5rem;
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  h1 {
    font-size: 1.5rem;
  }
  h2 {
    font-size: 1.25rem;
  }
  h3 {
    font-size: 1rem;
    margin-bottom: 1rem;
  }
`,
	W2 = ye(ln)`
  && {
    width: 100%;
    max-width: 36rem;
    margin: 0;
    padding: 0;
    height: 100%;
  }
`,
	A0 = () => {
		const t = { isIntroDone: !0, darkMode: !1 };
		return k.jsx(bo, {
			initialState: t,
			children: k.jsxs(Do, {
				children: [
					k.jsx(vi, {
						title: `Imprint - ${dt.seoTitleSuffix}`,
						meta: [{ name: "robots", content: "noindex" }],
					}),
					k.jsx(H2, {
						children: k.jsxs(W2, {
							children: [
								k.jsx("h1", { "data-testid": "heading", children: "Imprint" }),
								k.jsx("h2", { children: "Legal Information" }),
								k.jsx("p", {
									children:
										"This is a portfolio website created by Baokhoa Vu.",
								}),
								k.jsx("h3", { children: "Contact" }),
								k.jsxs("p", { children: ["Email: ", dt.site.email] }),
								k.jsxs("p", { children: ["Website: ", dt.site.url] }),
							],
						}),
					}),
				],
			}),
		});
	};
A0.propTypes = {
	data: K.shape({
		imprint: K.shape({
			edges: K.arrayOf(
				K.shape({
					node: K.shape({
						body: K.string.isRequired,
						frontmatter: K.object.isRequired,
					}).isRequired,
				}).isRequired,
			).isRequired,
		}).isRequired,
	}).isRequired,
};
graphql`
  {
    imprint: allMdx(filter: { fileAbsolutePath: { regex: "/imprint/" } }) {
      edges {
        node {
          body
          frontmatter {
            title
            seoTitle
            useSeoTitleSuffix
            useSplashScreen
          }
        }
      }
    }
  }
`;
const K2 = ye.section`
  width: 100%;
  max-width: 62.5rem;
  margin: 0 auto;
  padding: 0 2.5rem;
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  h1 {
    font-size: 1.5rem;
  }
  h2 {
    font-size: 1.25rem;
  }
  h3 {
    font-size: 1rem;
    margin-bottom: 1rem;
  }
`,
	q2 = ye(ln)`
  && {
    width: 100%;
    max-width: 36rem;
    margin: 0;
    padding: 0;
    height: 100%;
  }
`,
	b0 = () => {
		const t = { isIntroDone: !0, darkMode: !1 };
		return k.jsx(bo, {
			initialState: t,
			children: k.jsxs(Do, {
				children: [
					k.jsx(vi, {
						title: `Privacy Policy - ${dt.seoTitleSuffix}`,
						meta: [{ name: "robots", content: "noindex" }],
					}),
					k.jsx(K2, {
						children: k.jsxs(q2, {
							children: [
								k.jsx("h1", {
									"data-testid": "heading",
									children: "Privacy Policy",
								}),
								k.jsx("h2", { children: "Data Collection" }),
								k.jsx("p", {
									children:
										"This website does not collect any personal data from visitors.",
								}),
								k.jsx("h3", { children: "Cookies" }),
								k.jsx("p", {
									children:
										"This website uses minimal cookies for functionality only.",
								}),
								k.jsx("h3", { children: "Contact" }),
								k.jsxs("p", {
									children: [
										"For privacy concerns, please contact: ",
										dt.site.email,
									],
								}),
							],
						}),
					}),
				],
			}),
		});
	};
b0.propTypes = {
	data: K.shape({
		privacy: K.shape({
			edges: K.arrayOf(
				K.shape({
					node: K.shape({
						body: K.string.isRequired,
						frontmatter: K.object.isRequired,
					}).isRequired,
				}).isRequired,
			).isRequired,
		}).isRequired,
	}).isRequired,
};
graphql`
  {
    privacy: allMdx(filter: { fileAbsolutePath: { regex: "/privacy/" } }) {
      edges {
        node {
          body
          frontmatter {
            title
            seoTitle
            useSeoTitleSuffix
            useSplashScreen
          }
        }
      }
    }
  }
`;
const G2 = ye.section`
  width: 100%;
  max-width: 62.5rem;
  margin: 0 auto;
  padding: 0 2.5rem;
  height: auto;
  background: ${({ theme: t }) => t.colors.background};
  h1 {
    font-size: 1.5rem;
  }
`,
	Y2 = ye(ln)`
  && {
    width: 100%;
    max-width: 36rem;
    margin: 0;
    padding: 0;
    height: 100%;
  }
`,
	Q2 = () => {
		const t = { isIntroDone: !0, darkMode: !1 };
		return k.jsx(bo, {
			initialState: t,
			children: k.jsxs(Do, {
				children: [
					k.jsx(vi, {
						title: "404: Not found",
						meta: [{ name: "robots", content: "noindex" }],
					}),
					k.jsx(G2, {
						children: k.jsxs(Y2, {
							children: [
								k.jsx("h1", {
									"data-testid": "heading",
									children: "NOT FOUND",
								}),
								k.jsx("p", {
									children:
										"You just hit a route that doesn't exist... the sadness.",
								}),
							],
						}),
					}),
				],
			}),
		});
	};
function X2() {
	return k.jsxs(xx, {
		children: [
			k.jsx(uo, { path: "/", element: k.jsx(U2, {}) }),
			k.jsx(uo, { path: "/imprint", element: k.jsx(A0, {}) }),
			k.jsx(uo, { path: "/privacy", element: k.jsx(b0, {}) }),
			k.jsx(uo, { path: "*", element: k.jsx(Q2, {}) }),
		],
	});
}
Lw.createRoot(document.getElementById("root")).render(
	k.jsx(Ke.StrictMode, {
		children: k.jsx(lv, { children: k.jsx(kx, { children: k.jsx(X2, {}) }) }),
	}),
);
