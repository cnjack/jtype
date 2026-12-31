import * as e from "react";
import t, { Fragment as n, cloneElement as r, createContext as i, createElement as a, createRef as o, forwardRef as s, isValidElement as c, useCallback as l, useContext as u, useDebugValue as d, useEffect as f, useId as p, useId as m, useId as h, useLayoutEffect as g, useMemo as _, useReducer as v, useRef as y, useState as b, useSyncExternalStore as x } from "react";
import { Fragment as S, jsx as C, jsxs as w } from "react/jsx-runtime";
import * as T from "react-dom";
import { createPortal as E, flushSync as D } from "react-dom";
//#region node_modules/@lingui/react/dist/shared/react.DZONiYSA.mjs
var O = /<([a-zA-Z0-9]+)>([\s\S]*?)<\/\1>|<([a-zA-Z0-9]+)\/>/, k = {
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
	menuitem: !0
};
function A(e, t = {}) {
	let n = e.split(O);
	if (n.length === 1) return e;
	let i = M(0, "$lingui$"), a = [], o = n.shift();
	o && a.push(o);
	for (let [e, o, s] of j(n)) {
		let n = e === void 0 ? void 0 : t[e];
		(!n || k[n.type] && o) && (console.error(n ? `${n.type} is a void element tag therefore it must have no children` : `Can't use element at index '${e}' as it is not declared in the original translation`), n = /* @__PURE__ */ C(S, {})), Array.isArray(n) && (n = /* @__PURE__ */ C(S, { children: n })), a.push(r(n, { key: i() }, o ? A(o, t) : n.props.children)), s && a.push(s);
	}
	return a.length === 1 ? a[0] : a;
}
function j(e) {
	if (!e.length) return [];
	let [t, n, r, i] = e.slice(0, 4);
	return [[
		t || r,
		n || "",
		i
	]].concat(j(e.slice(4, e.length)));
}
var M = (e = 0, t = "") => () => `${t}_${e++}`;
function N(e) {
	let { render: t, component: n, id: r, message: i, formats: a, lingui: { i18n: o, defaultComponent: s } } = e, { values: c, components: l } = F(e), u = o && typeof o._ == "function" ? o._(r, c, {
		message: i,
		formats: a
	}) : r, d = u ? A(u, l) : null;
	if (t === null || n === null) return d;
	let f = s || P, p = {
		id: r,
		message: i,
		translation: d,
		children: d
	};
	if (t && n) console.error("You can't use both `component` and `render` prop at the same time. `component` is ignored.");
	else if (t && typeof t != "function") console.error(`Invalid value supplied to prop \`render\`. It must be a function, provided ${t}`);
	else if (n && typeof n != "function") return console.error(`Invalid value supplied to prop \`component\`. It must be a React component, provided ${n}`), /* @__PURE__ */ C(f, {
		...p,
		children: d
	});
	return typeof t == "function" ? t(p) : /* @__PURE__ */ C(n || f, {
		...p,
		children: d
	});
}
var P = ({ children: e }) => e, F = (e) => {
	if (!e.values) return {
		values: void 0,
		components: e.components
	};
	let t = { ...e.values }, n = { ...e.components };
	return Object.entries(e.values).forEach(([e, r]) => {
		if (typeof r == "string" || typeof r == "number") return;
		let i = Object.keys(n).length;
		n[i] = /* @__PURE__ */ C(S, { children: r }), t[e] = `<${i}/>`;
	}), {
		values: t,
		components: n
	};
}, I = i(null), L = (e) => u(I);
function R() {
	return L();
}
var ee = ({ i18n: e, defaultComponent: t, children: n }) => {
	let r = y(e.locale || null), i = l(() => ({
		i18n: new Proxy(e, {}),
		defaultComponent: t,
		_: e.t.bind(e)
	}), [e, t]), [a, o] = b(i);
	return f(() => {
		let t = () => {
			r.current = e.locale || null, o(i());
		}, n = e.on("change", t);
		return r.current !== e.locale && t(), n;
	}, [e, i]), r.current === null ? null : /* @__PURE__ */ C(I.Provider, {
		value: a,
		children: n
	});
};
function z(e) {
	let t = L(void 0);
	return /* @__PURE__ */ C(N, {
		...e,
		lingui: t
	});
}
//#endregion
//#region node_modules/@heroicons/react/24/outline/esm/ExclamationTriangleIcon.js
function B({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
	}));
}
var V = /*#__PURE__*/ e.forwardRef(B);
//#endregion
//#region node_modules/@heroicons/react/24/outline/esm/XMarkIcon.js
function te({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6 18 18 6M6 6l12 12"
	}));
}
var H = /*#__PURE__*/ e.forwardRef(te), U = (e) => typeof e == "string", ne = (e) => typeof e == "function", re = /* @__PURE__ */ new Map(), ie = "en";
function ae(e) {
	return [...Array.isArray(e) ? e : [e], ie];
}
function oe(e, t, n) {
	let r = ae(e);
	n ||= "default";
	let i;
	if (typeof n == "string") switch (i = {
		day: "numeric",
		month: "short",
		year: "numeric"
	}, n) {
		case "full": i.weekday = "long";
		case "long":
			i.month = "long";
			break;
		case "short":
			i.month = "numeric";
			break;
	}
	else i = n;
	return le(() => ue("date", r, n), () => new Intl.DateTimeFormat(r, i)).format(U(t) ? new Date(t) : t);
}
function W(e, t, n) {
	let r;
	if (n ||= "default", typeof n == "string") switch (r = {
		second: "numeric",
		minute: "numeric",
		hour: "numeric"
	}, n) {
		case "full":
		case "long":
			r.timeZoneName = "short";
			break;
		case "short": delete r.second;
	}
	else r = n;
	return oe(e, t, r);
}
function se(e, t, n) {
	let r = ae(e);
	return le(() => ue("number", r, n), () => new Intl.NumberFormat(r, n)).format(t);
}
function ce(e, t, n, { offset: r = 0, ...i }) {
	let a = ae(e), o = t ? le(() => ue("plural-ordinal", a), () => new Intl.PluralRules(a, { type: "ordinal" })) : le(() => ue("plural-cardinal", a), () => new Intl.PluralRules(a, { type: "cardinal" }));
	return i[n] ?? i[o.select(n - r)] ?? i.other;
}
function le(e, t) {
	let n = e(), r = re.get(n);
	return r || (r = t(), re.set(n, r)), r;
}
function ue(e, t, n) {
	return `${e}-${t.join("-")}-${JSON.stringify(n)}`;
}
var de = /\\u[a-fA-F0-9]{4}|\\x[a-fA-F0-9]{2}/, fe = (e) => e.replace(/\\u([a-fA-F0-9]{4})|\\x([a-fA-F0-9]{2})/g, (e, t, n) => {
	if (t) {
		let e = parseInt(t, 16);
		return String.fromCharCode(e);
	} else {
		let e = parseInt(n, 16);
		return String.fromCharCode(e);
	}
}), pe = "%__lingui_octothorpe__%", me = (e, t, n = {}) => {
	let r = t || e, i = (e) => typeof e == "object" ? e : n[e], a = (e, t) => {
		let a = Object.keys(n).length ? i("number") : void 0, o = se(r, e, a);
		return t.replace(new RegExp(pe, "g"), o);
	};
	return {
		plural: (e, t) => {
			let { offset: n = 0 } = t, i = ce(r, !1, e, t);
			return a(e - n, i);
		},
		selectordinal: (e, t) => {
			let { offset: n = 0 } = t, i = ce(r, !0, e, t);
			return a(e - n, i);
		},
		select: he,
		number: (e, t) => se(r, e, i(t) || { style: t }),
		date: (e, t) => oe(r, e, i(t) || t),
		time: (e, t) => W(r, e, i(t) || t)
	};
}, he = (e, t) => t[e] ?? t.other;
function ge(e, t, n) {
	return (r = {}, i) => {
		let a = me(t, n, i), o = (e, t = !1) => Array.isArray(e) ? e.reduce((e, n) => {
			if (n === "#" && t) return e + pe;
			if (U(n)) return e + n;
			let [i, s, c] = n, l = {};
			s === "plural" || s === "selectordinal" || s === "select" ? Object.entries(c).forEach(([e, t]) => {
				l[e] = o(t, s === "plural" || s === "selectordinal");
			}) : l = c;
			let u;
			if (s) {
				let e = a[s];
				u = e(r[i], l);
			} else u = r[i];
			return u == null ? e : e + u;
		}, "") : e, s = o(e);
		return U(s) && de.test(s) ? fe(s) : U(s) ? s : s ? String(s) : "";
	};
}
var _e = class {
	_events = {};
	on(e, t) {
		return this._events[e] ??= /* @__PURE__ */ new Set(), this._events[e].add(t), () => this.removeListener(e, t);
	}
	removeListener(e, t) {
		let n = this._events[e];
		n?.delete(t), n?.size === 0 && delete this._events[e];
	}
	emit(e, ...t) {
		let n = this._events[e];
		if (n) for (let e of [...n]) e.apply(this, t);
	}
}, ve = class extends _e {
	_locale = "";
	_locales;
	_messages = {};
	_missing;
	_messageCompiler;
	constructor(e) {
		super(), e.missing != null && (this._missing = e.missing), e.messages != null && this.load(e.messages), (typeof e.locale == "string" || e.locales) && this.activate(e.locale ?? ie, e.locales);
	}
	get locale() {
		return this._locale;
	}
	get locales() {
		return this._locales;
	}
	get messages() {
		return this._messages[this._locale] ?? {};
	}
	setMessagesCompiler(e) {
		return this._messageCompiler = e, this;
	}
	_load(e, t) {
		let n = this._messages[e];
		n ? Object.assign(n, t) : this._messages[e] = t;
	}
	load(e, t) {
		typeof e == "string" && typeof t == "object" ? this._load(e, t) : Object.entries(e).forEach(([e, t]) => this._load(e, t)), this.emit("change");
	}
	loadAndActivate({ locale: e, locales: t, messages: n }) {
		this._locale = e, this._locales = t || void 0, this._messages[this._locale] = n, this.emit("change");
	}
	activate(e, t) {
		this._locale = e, this._locales = t, this.emit("change");
	}
	_(e, t, n) {
		if (!this.locale) throw Error("Lingui: Attempted to call a translation function without setting a locale.\nMake sure to call `i18n.activate(locale)` before using Lingui functions.\nThis issue may also occur due to a race condition in your initialization logic.");
		let r = n?.message;
		e ||= "", U(e) || (t = e.values || t, r = e.message, e = e.id);
		let i = this.messages[e], a = i === void 0, o = this._missing;
		if (o && a) return ne(o) ? o(this._locale, e) : o;
		a && this.emit("missing", {
			id: e,
			locale: this._locale
		});
		let s = i || r || e;
		return U(s) && (this._messageCompiler ? s = this._messageCompiler(s) : console.warn(`Uncompiled message detected! Message:

> ${s}

That means you use raw catalog or your catalog doesn't have a translation for the message and fallback was used.
ICU features such as interpolation and plurals will not work properly for that message.

Please compile your catalog first.
`)), U(s) && de.test(s) ? fe(s) : U(s) ? s : ge(s, this._locale, this._locales)(t, n?.formats);
	}
	t = this._.bind(this);
	date(e, t) {
		return oe(this._locales || this._locale, e, t);
	}
	number(e, t) {
		return se(this._locales || this._locale, e, t);
	}
};
function ye(e = {}) {
	return new ve(e);
}
var G = ye();
//#endregion
//#region ../../shared/i18n/labels.ts
function be(e) {
	switch (e) {
		case "urgent": return G._({ id: "BBUDfW" });
		case "high": return G._({ id: "yx_fMc" });
		case "medium": return G._({ id: "agPptk" });
		case "low": return G._({ id: "nTWWCZ" });
		case "none": return G._({ id: "-X4ual" });
		default: return e;
	}
}
function xe(e, t) {
	let n = (e instanceof Error ? e.message : String(e ?? "")).replace(/^Error: /, "");
	switch (n.toLowerCase()) {
		case "invalid credentials":
		case "invalid username or password": return G._({ id: "clDl83" });
		case "username already exists": return G._({ id: "K1JdNl" });
		case "email already in use": return G._({ id: "AcnTuz" });
		case "invalid verification code":
		case "wrong code":
		case "invalid code": return G._({ id: "ytfMNZ" });
		case "invalid or expired code":
		case "code expired, request a new one": return G._({ id: "djfhG_" });
		case "too many wrong attempts, request a new code": return G._({ id: "MS48bT" });
		case "request a login code first": return G._({ id: "szyaU9" });
		case "username must be 3-80 chars: a-z, 0-9, - or _": return G._({ id: "IuQG_E" });
		case "password must be at least 6 characters": return G._({ id: "BfZAc7" });
		case "workspace name must be 1-160 characters": return G._({ id: "ZqJduB" });
		case "verification link is invalid or expired": return G._({ id: "aMEBsU" });
		case "reset link is invalid or expired": return G._({ id: "B2LnGC" });
		case "set an email in your profile first": return G._({ id: "SKWSnC" });
		case "this link no longer matches your current email": return G._({ id: "UhD68A" });
		case "unauthorized": return G._({ id: "yWup0j" });
		case "forbidden":
		case "permission denied": return G._({ id: "sJK6pq" });
		case "not found": return G._({ id: "KPx1UV" });
		case "failed to fetch":
		case "load failed": return G._({ id: "oVypmZ" });
		case "board configuration must be a json object.": return G._({ id: "Voo7YI" });
		case "board configuration is missing a non-empty id.": return G._({ id: "3cUooX" });
		case "board configuration must contain columns with string key and name values.": return G._({ id: "7SUoE7" });
		case "board configuration has invalid project metadata.": return G._({ id: "MsF_aB" });
		case "board configuration has an invalid swimlane migration.": return G._({ id: "JZAAUD" });
		case "empty diagram.": return G._({ id: "wA6_17" });
		case "could not parse the diagram xml.": return G._({ id: "zYCHDe" });
		case "could not decompress the diagram data.": return G._({ id: "ndd33D" });
		case "no diagram content found in this file.": return G._({ id: "awe7Et" });
		default: {
			let e = t || G._({ id: "_3O5R_" });
			return n ? `${e} · ${n}` : e;
		}
	}
}
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/AdjustmentsHorizontalIcon.js
function Se({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
	}));
}
var Ce = /*#__PURE__*/ e.forwardRef(Se);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArchiveBoxIcon.js
function we({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
	}));
}
var Te = /*#__PURE__*/ e.forwardRef(we);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowDownIcon.js
function Ee({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
	}));
}
var De = /*#__PURE__*/ e.forwardRef(Ee);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowLeftIcon.js
function Oe({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
	}));
}
var ke = /*#__PURE__*/ e.forwardRef(Oe);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowPathIcon.js
function Ae({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
	}));
}
var je = /*#__PURE__*/ e.forwardRef(Ae);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowRightIcon.js
function Me({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
	}));
}
var Ne = /*#__PURE__*/ e.forwardRef(Me);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowTopRightOnSquareIcon.js
function Pe({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
	}));
}
var Fe = /*#__PURE__*/ e.forwardRef(Pe);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowUpTrayIcon.js
function Ie({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
	}));
}
var Le = /*#__PURE__*/ e.forwardRef(Ie);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowUpIcon.js
function Re({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18"
	}));
}
var ze = /*#__PURE__*/ e.forwardRef(Re);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowUturnLeftIcon.js
function Be({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
	}));
}
var Ve = /*#__PURE__*/ e.forwardRef(Be);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowsPointingInIcon.js
function He({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9 9V4.5M9 9H4.5M9 9 3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25"
	}));
}
var Ue = /*#__PURE__*/ e.forwardRef(He);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ArrowsPointingOutIcon.js
function We({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
	}));
}
var Ge = /*#__PURE__*/ e.forwardRef(We);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/Bars3Icon.js
function Ke({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
	}));
}
var qe = /*#__PURE__*/ e.forwardRef(Ke);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/BarsArrowDownIcon.js
function Je({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3 4.5h14.25M3 9h9.75M3 13.5h9.75m4.5-4.5v12m0 0-3.75-3.75M17.25 21 21 17.25"
	}));
}
var Ye = /*#__PURE__*/ e.forwardRef(Je);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/BellAlertIcon.js
function Xe({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5"
	}));
}
var Ze = /*#__PURE__*/ e.forwardRef(Xe);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/BookmarkIcon.js
function Qe({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
	}));
}
var $e = /*#__PURE__*/ e.forwardRef(Qe);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/BriefcaseIcon.js
function et({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
	}));
}
var tt = /*#__PURE__*/ e.forwardRef(et);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/CalendarDaysIcon.js
function nt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
	}));
}
var rt = /*#__PURE__*/ e.forwardRef(nt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ChartBarIcon.js
function it({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
	}));
}
var at = /*#__PURE__*/ e.forwardRef(it);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ChatBubbleLeftEllipsisIcon.js
function ot({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
	}));
}
var st = /*#__PURE__*/ e.forwardRef(ot);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ChatBubbleLeftIcon.js
function ct({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
	}));
}
var lt = /*#__PURE__*/ e.forwardRef(ct);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/CheckCircleIcon.js
function ut({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
	}));
}
var dt = /*#__PURE__*/ e.forwardRef(ut);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/CheckIcon.js
function ft({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m4.5 12.75 6 6 9-13.5"
	}));
}
var pt = /*#__PURE__*/ e.forwardRef(ft);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ChevronDownIcon.js
function mt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m19.5 8.25-7.5 7.5-7.5-7.5"
	}));
}
var ht = /*#__PURE__*/ e.forwardRef(mt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ChevronLeftIcon.js
function K({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M15.75 19.5 8.25 12l7.5-7.5"
	}));
}
var gt = /*#__PURE__*/ e.forwardRef(K);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ChevronRightIcon.js
function _t({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m8.25 4.5 7.5 7.5-7.5 7.5"
	}));
}
var vt = /*#__PURE__*/ e.forwardRef(_t);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ChevronUpDownIcon.js
function yt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9"
	}));
}
var bt = /*#__PURE__*/ e.forwardRef(yt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ClipboardDocumentListIcon.js
function xt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"
	}));
}
var St = /*#__PURE__*/ e.forwardRef(xt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ClipboardDocumentIcon.js
function Ct({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 0 0-9-9Z"
	}));
}
var wt = /*#__PURE__*/ e.forwardRef(Ct);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ClockIcon.js
function Tt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
	}));
}
var Et = /*#__PURE__*/ e.forwardRef(Tt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/Cog6ToothIcon.js
function Dt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
	}), /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
	}));
}
var Ot = /*#__PURE__*/ e.forwardRef(Dt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/DocumentDuplicateIcon.js
function kt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
	}));
}
var At = /*#__PURE__*/ e.forwardRef(kt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/EllipsisHorizontalIcon.js
function jt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
	}));
}
var Mt = /*#__PURE__*/ e.forwardRef(jt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ExclamationTriangleIcon.js
function Nt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
	}));
}
var Pt = /*#__PURE__*/ e.forwardRef(Nt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/EyeIcon.js
function Ft({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
	}), /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
	}));
}
var It = /*#__PURE__*/ e.forwardRef(Ft);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/FaceSmileIcon.js
function Lt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z"
	}));
}
var Rt = /*#__PURE__*/ e.forwardRef(Lt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/FlagIcon.js
function zt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"
	}));
}
var Bt = /*#__PURE__*/ e.forwardRef(zt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/FunnelIcon.js
function Vt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
	}));
}
var Ht = /*#__PURE__*/ e.forwardRef(Vt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/InboxIcon.js
function Ut({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z"
	}));
}
var Wt = /*#__PURE__*/ e.forwardRef(Ut);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/InformationCircleIcon.js
function Gt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
	}));
}
var Kt = /*#__PURE__*/ e.forwardRef(Gt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/LinkIcon.js
function qt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
	}));
}
var Jt = /*#__PURE__*/ e.forwardRef(qt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/LockClosedIcon.js
function Yt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
	}));
}
var Xt = /*#__PURE__*/ e.forwardRef(Yt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/MagnifyingGlassIcon.js
function Zt({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
	}));
}
var Qt = /*#__PURE__*/ e.forwardRef(Zt);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/PaperClipIcon.js
function $t({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"
	}));
}
var en = /*#__PURE__*/ e.forwardRef($t);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/PencilSquareIcon.js
function tn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
	}));
}
var nn = /*#__PURE__*/ e.forwardRef(tn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/PencilIcon.js
function rn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
	}));
}
var an = /*#__PURE__*/ e.forwardRef(rn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/PlusIcon.js
function on({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M12 4.5v15m7.5-7.5h-15"
	}));
}
var sn = /*#__PURE__*/ e.forwardRef(on);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/QueueListIcon.js
function cn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z"
	}));
}
var ln = /*#__PURE__*/ e.forwardRef(cn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/RectangleGroupIcon.js
function un({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 0 1-1.125-1.125v-3.75ZM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-8.25ZM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-2.25Z"
	}));
}
var dn = /*#__PURE__*/ e.forwardRef(un);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/RectangleStackIcon.js
function fn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6 6.878V6a2.25 2.25 0 0 1 2.25-2.25h7.5A2.25 2.25 0 0 1 18 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 0 0 4.5 9v.878m13.5-3A2.25 2.25 0 0 1 19.5 9v.878m0 0a2.246 2.246 0 0 0-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0 1 21 12v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6c0-.98.626-1.813 1.5-2.122"
	}));
}
var pn = /*#__PURE__*/ e.forwardRef(fn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/Squares2X2Icon.js
function mn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
	}));
}
var hn = /*#__PURE__*/ e.forwardRef(mn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/TableCellsIcon.js
function gn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 1.5v-1.5m0 0c0-.621.504-1.125 1.125-1.125m0 0h7.5"
	}));
}
var _n = /*#__PURE__*/ e.forwardRef(gn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/TagIcon.js
function vn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z"
	}), /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6 6h.008v.008H6V6Z"
	}));
}
var yn = /*#__PURE__*/ e.forwardRef(vn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/TrashIcon.js
function bn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
	}));
}
var xn = /*#__PURE__*/ e.forwardRef(bn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/UserCircleIcon.js
function Sn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
	}));
}
var Cn = /*#__PURE__*/ e.forwardRef(Sn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/UserIcon.js
function wn({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
	}));
}
var Tn = /*#__PURE__*/ e.forwardRef(wn);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/ViewColumnsIcon.js
function En({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z"
	}));
}
var Dn = /*#__PURE__*/ e.forwardRef(En);
//#endregion
//#region ../../node_modules/.pnpm/@heroicons+react@2.2.0_react@19.2.7/node_modules/@heroicons/react/24/outline/esm/XMarkIcon.js
function On({ title: t, titleId: n, ...r }, i) {
	return /*#__PURE__*/ e.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: i,
		"aria-labelledby": n
	}, r), t ? /*#__PURE__*/ e.createElement("title", { id: n }, t) : null, /*#__PURE__*/ e.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6 18 18 6M6 6l12 12"
	}));
}
var kn = /*#__PURE__*/ e.forwardRef(On);
//#endregion
//#region ../../shared/lib/frontmatter.ts
function An(e) {
	if (!e.startsWith("---\n") && !e.startsWith("---\r\n")) return {
		data: {},
		body: e,
		hasFrontmatter: !1
	};
	let t = e.replace(/\r\n/g, "\n"), n = t.indexOf("\n---", 4);
	if (n === -1) return {
		data: {},
		body: e,
		hasFrontmatter: !1
	};
	let r = t.slice(4, n).trim(), i = t.slice(n + 4).replace(/^\n/, ""), a = {};
	for (let e of r.split("\n")) {
		let t = e.indexOf(":");
		if (t > 0) {
			let n = e.slice(0, t).trim();
			a[n] = e.slice(t + 1).trim().replace(/^["']|["']$/g, "");
		}
	}
	return {
		data: a,
		body: i,
		hasFrontmatter: !0
	};
}
function jn(e, t) {
	let n = An(e), r = {
		...n.data,
		...t
	};
	return `---\n${Object.entries(r).filter(([, e]) => e !== "").map(([e, t]) => `${e}: ${t}`).join("\n")}\n---\n\n${n.body.trimStart()}`;
}
//#endregion
//#region ../../shared/lib/board.ts
function Mn(e, t = "Untitled board") {
	let n = JSON.parse(e), r = (e) => typeof e == "object" && !!e && !Array.isArray(e);
	if (!r(n)) throw Error("Board configuration must be a JSON object.");
	if (typeof n.id != "string" || n.id.trim() === "") throw Error("Board configuration is missing a non-empty id.");
	if (!Array.isArray(n.columns) || n.columns.some((e) => !r(e) || typeof e.key != "string" || typeof e.name != "string")) throw Error("Board configuration must contain columns with string key and name values.");
	for (let [e, t] of [
		["fields", ["key", "label"]],
		["labels", ["label"]],
		["swimlanes", ["key", "name"]]
	]) {
		let i = n[e];
		if (i !== void 0 && (!Array.isArray(i) || i.some((e) => !r(e) || t.some((t) => typeof e[t] != "string")))) throw Error(`Board configuration has an invalid ${e} array.`);
	}
	if (n.project !== void 0 && !r(n.project)) throw Error("Board configuration has invalid project metadata.");
	if (n.swimlaneMigration !== void 0) {
		let e = n.swimlaneMigration;
		if (!r(e) || !Array.isArray(e.mapping) || e.mapping.some((e) => !r(e) || typeof e.value != "string" || typeof e.swimlaneKey != "string")) throw Error("Board configuration has an invalid swimlane migration.");
	}
	return {
		...n,
		id: n.id,
		title: typeof n.title == "string" && n.title.trim() ? n.title : t,
		columns: n.columns
	};
}
function Nn(e) {
	return e.split(",").map((e) => e.trim()).filter(Boolean);
}
function Pn(e) {
	return e.join(", ");
}
var Fn = /* @__PURE__ */ new Set(/* @__PURE__ */ "id.relationKey.board.ticket.title.status.columnKey.position.priority.assignee.swimlane.swimlaneKey.start.due.reminder.archived.icon.tags.attachments.notes.taskDone.taskTotal.excerpt.blocked_by.blockedBy.blocks.relates.parent".split("."));
function In(e, t) {
	let { data: n, body: r } = An(e), i = { ...n };
	if (t.title !== void 0 && (i.title = t.title), t.columnKey !== void 0 && (i.status = t.columnKey), t.priority !== void 0 && (i.priority = t.priority ?? ""), t.assignee !== void 0 && (i.assignee = t.assignee ?? ""), t.swimlaneKey !== void 0 && (i.swimlane = t.swimlaneKey ?? ""), t.start !== void 0 && (i.start = t.start ?? ""), t.due !== void 0 && (i.due = t.due ?? ""), t.reminder !== void 0 && (i.reminder = t.reminder ?? ""), t.archived !== void 0 && (i.archived = t.archived ? "true" : ""), t.icon !== void 0 && (i.icon = t.icon ?? ""), t.tags !== void 0 && (i.tags = t.tags.map((e) => e.label).join(", ")), t.attachments !== void 0 && (i.attachments = Pn(t.attachments)), t.custom !== void 0) for (let [e, n] of Object.entries(t.custom)) Fn.has(e) || (i[e] = n ?? "");
	return t.blockedBy !== void 0 && (i.blocked_by = $n(t.blockedBy)), t.blocks !== void 0 && (i.blocks = $n(t.blocks)), t.relates !== void 0 && (i.relates = $n(t.relates)), t.parent !== void 0 && (i.parent = t.parent ? $n([t.parent]) : ""), jn(t.notes === void 0 ? r : t.notes, i);
}
function Ln(e) {
	let t = e.split(/[\\/]/).pop() || e;
	try {
		return decodeURIComponent(t.split("?")[0] || t);
	} catch {
		return t;
	}
}
function Rn(e) {
	let t = e.trim();
	if (!t) return !1;
	let n = /^([a-z][a-z0-9+.-]*):/i.exec(t);
	if (!n) return !0;
	let r = n[1].toLowerCase();
	return r === "http" || r === "https";
}
function zn(e, t) {
	let n = {};
	if (!e || !t) return n;
	for (let r of t) {
		let t = e[r.key];
		t !== void 0 && t !== "" && (n[r.key] = t);
	}
	return n;
}
var Bn = [
	"none",
	"low",
	"medium",
	"high",
	"urgent"
], Vn = [
	"urgent",
	"high",
	"medium",
	"low",
	"none"
], Hn = {
	urgent: 0,
	high: 1,
	medium: 2,
	low: 3,
	none: 4
}, Un = {
	urgent: "bg-red-100 text-red-700",
	high: "bg-amber-100 text-amber-700",
	medium: "bg-sky-100 text-sky-700",
	low: "bg-stone-100 text-stone-500"
}, Wn = [
	"#ef4444",
	"#f59e0b",
	"#eab308",
	"#22c55e",
	"#0ea5e9",
	"#6366f1",
	"#a855f7",
	"#ec4899",
	"#78716c"
], Gn = [
	"title",
	"relationKey",
	"board",
	"status",
	"position",
	"priority",
	"assignee",
	"swimlane",
	"start",
	"due",
	"reminder",
	"archived",
	"tags",
	"icon",
	"blocked_by",
	"blocks",
	"relates",
	"attachments",
	"parent"
];
function Kn(e) {
	let t = 0, n = 0;
	for (let r of e.split("\n")) {
		let e = r.replace(/^\s+/, "").match(/^[-*+] \[([ xX])\]/);
		e && (n += 1, e[1]?.toLowerCase() === "x" && (t += 1));
	}
	return {
		done: t,
		total: n
	};
}
function qn(e) {
	for (let t of e.split("\n")) {
		let e = t.trim().replace(/^[#>\-*+\s]+/, "").replace(/^\[[ xX]\]\s*/, "").trim();
		if (e) return e.length > 120 ? `${e.slice(0, 120)}…` : e;
	}
	return null;
}
function Jn(e) {
	return e.trim().replace(/^\[|\]$/g, "").split(",").map((e) => e.trim().replace(/^#/, "")).filter(Boolean);
}
var Yn = [
	"#ef4444",
	"#f59e0b",
	"#eab308",
	"#22c55e",
	"#14b8a6",
	"#0ea5e9",
	"#6366f1",
	"#a855f7",
	"#ec4899",
	"#78716c"
];
function Xn(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = Math.imul(t, 31) + e.charCodeAt(n) >>> 0;
	return Yn[t % Yn.length];
}
function Zn(e, t) {
	return e.map((e) => ({
		label: e,
		color: t?.find((t) => t.label === e)?.color ?? Xn(e)
	}));
}
function Qn(e) {
	return e.split(",").map((e) => e.trim().replace(/^\[\[/, "").replace(/\]\]$/, "").trim()).filter(Boolean);
}
function $n(e) {
	return e.map((e) => `[[${e}]]`).join(", ");
}
function er(e) {
	return (e.relationKey ?? e.id).replace(/\\/g, "/").replace(/^\.\/+/, "").replace(/\.md$/i, "");
}
function tr(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let i of e) {
		let e = er(i);
		t.set(e, i);
		let a = e.split("/").filter(Boolean), o = a[a.length - 1] ?? e, s = n.get(o);
		s ? s.push(i) : n.set(o, [i]);
		for (let e = 1; e < a.length - 1; e += 1) {
			let t = a.slice(e).join("/"), n = r.get(t);
			r.set(t, n === void 0 || n === i ? i : null);
		}
	}
	return (e) => {
		let i = e.replace(/\\/g, "/").replace(/^\.\/+/, "").replace(/\.md$/i, ""), a = t.get(i);
		if (a) return a;
		if (i.includes("/")) return r.get(i) ?? void 0;
		let o = n.get(i) ?? [];
		return o.length === 1 ? o[0] : void 0;
	};
}
function nr(e, t) {
	let n = t || "done", r = tr(e), i = (e) => !!e && e.columnKey !== n, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n = a.get(e);
		n || a.set(e, n = /* @__PURE__ */ new Set()), n.add(t.id);
	};
	for (let t of e) for (let e of t.blockedBy ?? []) {
		let n = r(e);
		i(n) && n.id !== t.id && o(t.id, n);
	}
	for (let t of e) if (i(t)) for (let e of t.blocks ?? []) {
		let n = r(e);
		n && n.id !== t.id && o(n.id, t);
	}
	return a;
}
function rr(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of nr(e, t)) n.set(r, i.size);
	return n;
}
function ir(e) {
	let t = tr(e), n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (!r.parent) continue;
		let e = t(r.parent);
		if (!e || e.id === r.id) continue;
		let i = n.get(e.id);
		i ? i.push(r) : n.set(e.id, [r]);
	}
	return n;
}
function ar(e, t) {
	let n = t || "done";
	return {
		done: e.filter((e) => e.columnKey === n).length,
		total: e.length
	};
}
function or() {
	let e = /* @__PURE__ */ new Date();
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function sr(e) {
	return e.toLowerCase().replace(/[^a-z0-9一-龥]+/g, "-").replace(/^-+|-+$/g, "") || "item";
}
var cr = /* @__PURE__ */ new Set([
	"status",
	"priority",
	"assignee"
]);
function lr(e) {
	return typeof e == "string" && cr.has(e) ? e : "status";
}
function ur(e) {
	return e === "custom" ? "custom" : typeof e == "string" && cr.has(e) ? e : void 0;
}
function dr(e) {
	return ur(e.swimlaneBy) ?? lr(e.groupBy);
}
function fr(e, t) {
	return e === "status" ? { columnKey: t } : e === "priority" ? { priority: t === "none" ? null : t } : e === "assignee" ? { assignee: t || null } : { swimlaneKey: t || null };
}
function pr(e, t, n = {}) {
	return e === "status" ? n.columnKey ?? t : e === "priority" ? Object.prototype.hasOwnProperty.call(n, "priority") ? n.priority || "none" : t : e === "assignee" ? Object.prototype.hasOwnProperty.call(n, "assignee") ? n.assignee || "" : t : Object.prototype.hasOwnProperty.call(n, "swimlaneKey") ? n.swimlaneKey || "" : t;
}
function mr(e, t = []) {
	let n = new Set(t), r = `lane_${sr(e).replace(/-/g, "_")}`;
	for (let e = 0; e < 20; e += 1) {
		let e = `${r}_${typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 8) : Math.random().toString(36).slice(2, 10).padEnd(8, "0")}`;
		if (!n.has(e)) return e;
	}
	return `${r}_${Date.now().toString(36)}`;
}
function hr(e, t, n) {
	let r = e.trim();
	return r ? r.length > 80 ? "Swimlane names can be at most 80 characters." : t.some((e) => e.key !== n && e.name.trim().toLocaleLowerCase() === r.toLocaleLowerCase()) ? "Swimlane names must be unique on this board." : null : "Swimlane name is required.";
}
function gr(e) {
	return e.swimlaneKey || "";
}
function _r(e, t) {
	let n = [], r = e.swimlanes ?? [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
	for (let e of r) {
		i.has(e.key) ? a.add(e.key) : i.add(e.key);
		let t = e.name.trim().toLocaleLowerCase();
		t && (o.has(t) ? s.add(t) : o.set(t, e.name.trim()));
	}
	for (let e of a) n.push({
		kind: "duplicate_swimlane_key",
		key: e
	});
	for (let e of s) n.push({
		kind: "duplicate_swimlane_name",
		name: o.get(e) ?? e
	});
	let c = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = gr(e);
		t && !i.has(t) && c.set(t, (c.get(t) ?? 0) + 1);
	}
	for (let [e, t] of c) n.push({
		kind: "dangling_swimlane",
		key: e,
		cardCount: t
	});
	return n;
}
function vr(e, t) {
	return t === "custom" ? gr(e) : t === "priority" ? e.priority || "none" : t === "assignee" ? e.assignee || "" : e.columnKey || "";
}
function yr(e, t) {
	let n = dr(t), r = vr(e, n);
	return n === "custom" && r && !(t.swimlanes ?? []).some((e) => e.key === r) ? "" : r;
}
function br(e, t, n, r) {
	if (n === "status") return e.columns;
	if (n === "priority") return Vn.map((e) => ({
		key: e,
		name: e === "none" ? r : `${e.charAt(0).toUpperCase()}${e.slice(1)}`
	}));
	let i = /* @__PURE__ */ new Set([""]);
	for (let e of t) i.add(vr(e, n));
	return [...i].sort((e, t) => e === "" ? 1 : t === "" ? -1 : e.localeCompare(t)).map((e) => ({
		key: e,
		name: e || r
	}));
}
function xr(e, t) {
	let n = e.swimlaneKey;
	return !!n && !(t ?? []).some((e) => e.key === n);
}
function Sr(e, t, n, r) {
	if (n !== "custom") return br(e, t, n, r);
	let i = /* @__PURE__ */ new Set();
	return [...(e.swimlanes ?? []).filter((e) => i.has(e.key) ? !1 : (i.add(e.key), !0)).map((e) => ({
		key: e.key,
		name: e.name,
		color: e.color
	})), {
		key: "",
		name: r
	}];
}
function Cr(e) {
	return new Set((e ?? []).map((e) => e.trim().toLowerCase()));
}
function wr(e, t) {
	let [n, r, i] = e.split("-").map(Number);
	return Mr(new Date(n, r - 1, i + t));
}
function Tr(e) {
	return !!(e.priorities?.length || e.assignees?.length || e.tags?.length || e.due || e.blocked || e.mine || e.archived !== void 0 && e.archived !== "active" || e.missingRow);
}
function Er(e) {
	return [
		!!e.priorities?.length,
		!!e.assignees?.length,
		!!e.tags?.length,
		!!e.due,
		!!e.blocked,
		!!e.mine,
		e.archived !== void 0 && e.archived !== "active",
		!!e.missingRow
	].filter(Boolean).length;
}
function Dr(e, t, n = {}) {
	let r = t.archived ?? "active";
	if (r === "active" && e.archived || r === "archived" && !e.archived) return !1;
	let i = Cr(t.priorities);
	if (i.size > 0 && !i.has((e.priority || "none").toLowerCase())) return !1;
	let a = Cr(t.assignees);
	if (a.size > 0 && !a.has((e.assignee || "").trim().toLowerCase())) return !1;
	let o = Cr(t.tags);
	if (o.size > 0 && !e.tags.some((e) => o.has(e.label.trim().toLowerCase()))) return !1;
	if (t.due) {
		let r = e.due && Nr(e.due) ? e.due : null, i = n.today && Nr(n.today) ? n.today : or();
		if (t.due === "none" && r || t.due !== "none" && !r || r && (t.due === "overdue" && r >= i || t.due === "today" && r !== i || t.due === "nextSevenDays" && (r < i || r > wr(i, 6)))) return !1;
	}
	if (t.blocked && !(n.blockedCardIds ? n.blockedCardIds.has(e.id) : (e.blockedBy?.length ?? 0) > 0)) return !1;
	if (t.mine) {
		let t = n.currentUser?.trim().toLowerCase();
		if (!t || e.assignee?.trim().toLowerCase() !== t) return !1;
	}
	return !(t.missingRow && !xr(e, n.config?.swimlanes));
}
function Or(e, t) {
	return !!(e.title.toLowerCase().includes(t) || e.ticket && e.ticket.toLowerCase().includes(t) || e.assignee && e.assignee.toLowerCase().includes(t) || e.tags.some((e) => e.label.toLowerCase().includes(t)) || e.notes && e.notes.toLowerCase().includes(t) || !e.notes && e.excerpt && e.excerpt.toLowerCase().includes(t));
}
function kr(e) {
	return e ? "prop" in e ? e.prop === "priority" ? { priorities: [e.value] } : e.prop === "assignee" ? { assignees: [e.value] } : e.prop === "tag" ? { tags: [e.value] } : { missingRow: !0 } : e : {};
}
function Ar(e, t, n, r, i = {}) {
	let a = t.trim().toLowerCase(), o = kr(n);
	return e.filter((e) => a && !Or(e, a) ? !1 : Dr(e, o, {
		...i,
		config: r
	}));
}
function jr(e, t) {
	let n = [...e];
	return t === "due" ? n.sort((e, t) => (Nr(e.due) ? e.due : "9999-99-99").localeCompare(Nr(t.due) ? t.due : "9999-99-99")) : t === "priority" ? n.sort((e, t) => (Hn[e.priority || "none"] ?? 5) - (Hn[t.priority || "none"] ?? 5)) : t === "title" ? n.sort((e, t) => e.title.localeCompare(t.title)) : n.sort((e, t) => e.position - t.position), n;
}
function Mr(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function Nr(e) {
	if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e)) return !1;
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === e;
}
function Pr() {
	return or().slice(0, 7);
}
function Fr(e, t) {
	let [n, r] = e.split("-"), i = new Date(Number(n), Number(r) - 1 + t, 1);
	return `${i.getFullYear()}-${String(i.getMonth() + 1).padStart(2, "0")}`;
}
function Ir(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!Nr(n.due)) continue;
		let e = t.get(n.due);
		e ? e.push(n) : t.set(n.due, [n]);
	}
	return t;
}
function Lr(e, t = 0) {
	let [n, r] = e.split("-"), i = Number(n), a = Number(r), o = (new Date(i, a - 1, 1).getDay() - t + 7) % 7, s = new Date(i, a - 1, 1 - o), c = [];
	for (let e = 0; e < 6; e++) {
		let t = [];
		for (let n = 0; n < 7; n++) t.push(Mr(new Date(s.getFullYear(), s.getMonth(), s.getDate() + e * 7 + n)));
		c.push(t);
	}
	return c;
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/domHelpers.mjs
var Rr = (e) => e?.ownerDocument ?? document, zr = (e) => e && "window" in e && e.window === e ? e : Rr(e).defaultView || window;
function Br(e) {
	return typeof e == "object" && !!e && "nodeType" in e && typeof e.nodeType == "number";
}
function Vr(e) {
	return Br(e) && e.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in e;
}
//#endregion
//#region ../../node_modules/.pnpm/react-stately@3.47.0_react@19.2.7/node_modules/react-stately/dist/private/flags/flags.mjs
var Hr = !1;
function Ur() {
	return Hr;
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs
function Wr(e, t) {
	if (!Ur()) return t && e ? e.contains(t) : !1;
	if (!e || !t) return !1;
	let n = t;
	for (; n !== null;) {
		if (n === e) return !0;
		n = n.tagName === "SLOT" && n.assignedSlot ? n.assignedSlot.parentNode : Vr(n) ? n.host : n.parentNode;
	}
	return !1;
}
var Gr = (e = document) => {
	if (!Ur()) return e.activeElement;
	let t = e.activeElement;
	for (; t && "shadowRoot" in t && t.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
};
function Kr(e) {
	if (Ur() && e.target instanceof Element && e.target.shadowRoot) {
		if ("composedPath" in e) return e.composedPath()[0] ?? null;
		if ("composedPath" in e.nativeEvent) return e.nativeEvent.composedPath()[0] ?? null;
	}
	return e.target;
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs
function qr(e) {
	if (Yr()) e.focus({ preventScroll: !0 });
	else {
		let t = Xr(e);
		e.focus(), Zr(t);
	}
}
var Jr = null;
function Yr() {
	if (Jr == null) {
		Jr = !1;
		try {
			document.createElement("div").focus({ get preventScroll() {
				return Jr = !0, !0;
			} });
		} catch {}
	}
	return Jr;
}
function Xr(e) {
	let t = e.parentNode, n = [], r = document.scrollingElement || document.documentElement;
	for (; t instanceof HTMLElement && t !== r;) (t.offsetHeight < t.scrollHeight || t.offsetWidth < t.scrollWidth) && n.push({
		element: t,
		scrollTop: t.scrollTop,
		scrollLeft: t.scrollLeft
	}), t = t.parentNode;
	return r instanceof HTMLElement && n.push({
		element: r,
		scrollTop: r.scrollTop,
		scrollLeft: r.scrollLeft
	}), n;
}
function Zr(e) {
	for (let { element: t, scrollTop: n, scrollLeft: r } of e) t.scrollTop = n, t.scrollLeft = r;
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs
var Qr = typeof document < "u" ? t.useLayoutEffect : () => {};
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/interactions/utils.mjs
function $r(e) {
	let t = e;
	return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t;
}
function ei(e, t) {
	Object.defineProperty(e, "target", { value: t }), Object.defineProperty(e, "currentTarget", { value: t });
}
function ti(e) {
	let t = y({
		isFocused: !1,
		observer: null
	});
	return Qr(() => {
		let e = t.current;
		return () => {
			e.observer &&= (e.observer.disconnect(), null);
		};
	}, []), l((n) => {
		let r = Kr(n);
		if (r instanceof HTMLButtonElement || r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement || r instanceof HTMLSelectElement) {
			t.current.isFocused = !0;
			let n = r;
			n.addEventListener("focusout", (r) => {
				if (t.current.isFocused = !1, n.disabled) {
					let t = $r(r);
					e?.(t);
				}
				t.current.observer && (t.current.observer.disconnect(), t.current.observer = null);
			}, { once: !0 }), t.current.observer = new MutationObserver(() => {
				if (t.current.isFocused && n.disabled) {
					t.current.observer?.disconnect();
					let e = n === Gr() ? null : Gr();
					n.dispatchEvent(new FocusEvent("blur", { relatedTarget: e })), n.dispatchEvent(new FocusEvent("focusout", {
						bubbles: !0,
						relatedTarget: e
					}));
				}
			}), t.current.observer.observe(n, {
				attributes: !0,
				attributeFilter: ["disabled"]
			});
		}
	}, [e]);
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/platform.mjs
function ni(e) {
	if (typeof window > "u" || window.navigator == null) return !1;
	let t = window.navigator.userAgentData?.brands;
	return Array.isArray(t) && t.some((t) => e.test(t.brand)) || e.test(window.navigator.userAgent);
}
function ri(e) {
	return typeof window < "u" && window.navigator != null && e.test(window.navigator.userAgentData?.platform || window.navigator.platform);
}
function ii(e) {
	let t = null;
	return () => (t ??= e(), t);
}
var ai = ii(function() {
	return ri(/^Mac/i);
}), oi = ii(function() {
	return ri(/^iPad/i) || ai() && navigator.maxTouchPoints > 1;
}), si = ii(function() {
	return ni(/AppleWebKit/i) && !ci();
}), ci = ii(function() {
	return ni(/Chrome/i);
}), li = ii(function() {
	return ni(/Android/i);
}), ui = ii(function() {
	return ni(/Firefox/i);
});
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs
function di(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : li() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/openLink.mjs
function fi(e, t, n = !0) {
	let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t;
	ui() && window.event?.type?.startsWith("key") && e.target === "_blank" && (ai() ? r = !0 : i = !0);
	let s = si() && ai() && !oi() ? new KeyboardEvent("keydown", {
		keyIdentifier: "Enter",
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o
	}) : new MouseEvent("click", {
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o,
		detail: 1,
		bubbles: !0,
		cancelable: !0
	});
	fi.isOpening = n, qr(e), e.dispatchEvent(s), fi.isOpening = !1;
}
fi.isOpening = !1;
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs
var pi = null, mi = /* @__PURE__ */ new Set(), hi = /* @__PURE__ */ new Map(), gi = !1, _i = !1, vi = {
	Tab: !0,
	Escape: !0
};
function yi(e, t) {
	for (let n of mi) n(e, t);
}
function bi(e) {
	return !(e.metaKey || !ai() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function xi(e) {
	gi = !0, !fi.isOpening && bi(e) && (pi = "keyboard", yi("keyboard", e));
}
function Si(e) {
	pi = "pointer", "pointerType" in e && e.pointerType, (e.type === "mousedown" || e.type === "pointerdown") && (gi = !0, yi("pointer", e));
}
function Ci(e) {
	!fi.isOpening && di(e) && (gi = !0, pi = "virtual");
}
function wi(e) {
	let t = zr(Kr(e)), n = Rr(Kr(e));
	Kr(e) === t || Kr(e) === n || !e.isTrusted || (!gi && !_i && (pi = "virtual", yi("virtual", e)), gi = !1, _i = !1);
}
function Ti() {
	gi = !1, _i = !0;
}
function Ei(e) {
	if (typeof window > "u" || typeof document > "u") return;
	let t = zr(e), n = Rr(e);
	if (hi.get(t)) return;
	let r = t.HTMLElement.prototype.focus;
	t.HTMLElement.prototype.focus = function() {
		gi = !0, r.apply(this, arguments);
	}, n.addEventListener("keydown", xi, !0), n.addEventListener("keyup", xi, !0), n.addEventListener("click", Ci, !0), t.addEventListener("focus", wi, !0), t.addEventListener("blur", Ti, !1), typeof PointerEvent < "u" && (n.addEventListener("pointerdown", Si, !0), n.addEventListener("pointermove", Si, !0), n.addEventListener("pointerup", Si, !0)), t.addEventListener("beforeunload", () => {
		Di(e);
	}, { once: !0 }), hi.set(t, { focus: r });
}
var Di = (e, t) => {
	let n = zr(e), r = Rr(e);
	t && r.removeEventListener("DOMContentLoaded", t), hi.has(n) && (n.HTMLElement.prototype.focus = hi.get(n).focus, r.removeEventListener("keydown", xi, !0), r.removeEventListener("keyup", xi, !0), r.removeEventListener("click", Ci, !0), n.removeEventListener("focus", wi, !0), n.removeEventListener("blur", Ti, !1), typeof PointerEvent < "u" && (r.removeEventListener("pointerdown", Si, !0), r.removeEventListener("pointermove", Si, !0), r.removeEventListener("pointerup", Si, !0)), hi.delete(n));
};
function Oi(e) {
	let t = Rr(e), n;
	return t.readyState === "loading" ? (n = () => {
		Ei(e);
	}, t.addEventListener("DOMContentLoaded", n)) : Ei(e), () => Di(e, n);
}
typeof document < "u" && Oi();
function ki() {
	return pi !== "pointer";
}
var Ai = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
function ji(e, t, n) {
	let r = n ? Kr(n) : void 0, i = Rr(r), a = zr(r), o = a === void 0 ? HTMLInputElement : a.HTMLInputElement, s = a === void 0 ? HTMLTextAreaElement : a.HTMLTextAreaElement, c = a === void 0 ? HTMLElement : a.HTMLElement, l = a === void 0 ? KeyboardEvent : a.KeyboardEvent, u = Gr(i);
	return e = e || u instanceof o && !Ai.has(u.type) || u instanceof s || u instanceof c && u.isContentEditable, !(e && t === "keyboard" && n instanceof l && !vi[n.key]);
}
function Mi(e, t, n) {
	Ei(), f(() => {
		if (n?.enabled === !1) return;
		let t = (t, r) => {
			ji(!!n?.isTextInput, t, r) && e(ki());
		};
		return mi.add(t), () => {
			mi.delete(t);
		};
	}, t);
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/interactions/useFocus.mjs
function Ni(e) {
	let { isDisabled: t, onFocus: n, onBlur: r, onFocusChange: i } = e, a = l((e) => {
		if (Kr(e) === e.currentTarget) return r && r(e), i && i(!1), !0;
	}, [r, i]), o = ti(a), s = l((e) => {
		let t = Kr(e), r = Rr(t), a = r ? Gr(r) : Gr();
		t === e.currentTarget && t === a && (n && n(e), i && i(!0), o(e));
	}, [
		i,
		n,
		o
	]);
	return { focusProps: {
		onFocus: !t && (n || i || r) ? s : void 0,
		onBlur: !t && (r || i) ? a : void 0
	} };
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs
function Pi() {
	let e = y(/* @__PURE__ */ new Map()), t = l((t, n, r, i) => {
		let a = i?.once ? (...t) => {
			e.current.delete(r), r(...t);
		} : r;
		e.current.set(r, {
			type: n,
			eventTarget: t,
			fn: a,
			options: i
		}), t.addEventListener(n, a, i);
	}, []), n = l((t, n, r, i) => {
		let a = e.current.get(r)?.fn || r;
		t.removeEventListener(n, a, i), e.current.delete(r);
	}, []), r = l(() => {
		e.current.forEach((e, t) => {
			n(e.eventTarget, e.type, t, e.options);
		});
	}, [n]);
	return f(() => r, [r]), {
		addGlobalListener: t,
		removeGlobalListener: n,
		removeAllGlobalListeners: r
	};
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs
function Fi(e) {
	let { isDisabled: t, onBlurWithin: n, onFocusWithin: r, onFocusWithinChange: i } = e, a = y({ isFocusWithin: !1 }), { addGlobalListener: o, removeAllGlobalListeners: s } = Pi(), c = l((e) => {
		Wr(e.currentTarget, Kr(e)) && a.current.isFocusWithin && !Wr(e.currentTarget, e.relatedTarget) && (a.current.isFocusWithin = !1, s(), n && n(e), i && i(!1));
	}, [
		n,
		i,
		a,
		s
	]), u = ti(c), d = l((e) => {
		if (!Wr(e.currentTarget, Kr(e))) return;
		let t = Kr(e), n = Rr(t), s = Gr(n);
		if (!a.current.isFocusWithin && s === t) {
			r && r(e), i && i(!0), a.current.isFocusWithin = !0, u(e);
			let t = e.currentTarget;
			o(n, "focus", (e) => {
				let r = Kr(e);
				if (a.current.isFocusWithin && !Wr(t, r)) {
					let e = new n.defaultView.FocusEvent("blur", { relatedTarget: r });
					ei(e, t);
					let i = $r(e);
					c(i);
				}
			}, { capture: !0 });
		}
	}, [
		r,
		i,
		u,
		o,
		c
	]);
	return t ? { focusWithinProps: {
		onFocus: void 0,
		onBlur: void 0
	} } : { focusWithinProps: {
		onFocus: d,
		onBlur: c
	} };
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/focus/useFocusRing.mjs
function Ii(e = {}) {
	let { autoFocus: t = !1, isTextInput: n, within: r } = e, i = y({
		isFocused: !1,
		isFocusVisible: t || ki()
	}), [a, o] = b(!1), [s, c] = b(() => i.current.isFocused && i.current.isFocusVisible), u = l(() => c(i.current.isFocused && i.current.isFocusVisible), []), d = l((e) => {
		i.current.isFocused = e, i.current.isFocusVisible = ki(), o(e), u();
	}, [u]);
	Mi((e) => {
		i.current.isFocusVisible = e, u();
	}, [n, a], {
		enabled: a,
		isTextInput: n
	});
	let { focusProps: f } = Ni({
		isDisabled: r,
		onFocusChange: d
	}), { focusWithinProps: p } = Fi({
		isDisabled: !r,
		onFocusWithinChange: d
	});
	return {
		isFocused: a,
		isFocusVisible: s,
		focusProps: r ? p : f
	};
}
//#endregion
//#region ../../node_modules/.pnpm/react-aria@3.49.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/react-aria/dist/private/interactions/useHover.mjs
var Li = !1, Ri = 0;
function zi() {
	Li = !0, setTimeout(() => {
		Li = !1;
	}, 500);
}
function Bi(e) {
	e.pointerType === "touch" && zi();
}
function Vi() {
	let e = Rr(null);
	if (e !== void 0) return Ri === 0 && typeof PointerEvent < "u" && e.addEventListener("pointerup", Bi), Ri++, () => {
		Ri--, !(Ri > 0) && typeof PointerEvent < "u" && e.removeEventListener("pointerup", Bi);
	};
}
function Hi(e) {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: i } = e, [a, o] = b(!1), s = y({
		isHovered: !1,
		ignoreEmulatedMouseEvents: !1,
		pointerType: "",
		target: null
	}).current;
	f(Vi, []);
	let { addGlobalListener: c, removeAllGlobalListeners: l } = Pi(), { hoverProps: u, triggerHoverEnd: d } = _(() => {
		let e = (e, r) => {
			if (s.pointerType = r, i || r === "touch" || s.isHovered || !Wr(e.currentTarget, Kr(e))) return;
			s.isHovered = !0;
			let l = e.currentTarget;
			s.target = l, c(Rr(Kr(e)), "pointerover", (e) => {
				s.isHovered && s.target && !Wr(s.target, Kr(e)) && a(e, e.pointerType);
			}, { capture: !0 }), t && t({
				type: "hoverstart",
				target: l,
				pointerType: r
			}), n && n(!0), o(!0);
		}, a = (e, t) => {
			let i = s.target;
			s.pointerType = "", s.target = null, !(t === "touch" || !s.isHovered || !i) && (s.isHovered = !1, l(), r && r({
				type: "hoverend",
				target: i,
				pointerType: t
			}), n && n(!1), o(!1));
		}, u = {};
		return typeof PointerEvent < "u" && (u.onPointerEnter = (t) => {
			Li && t.pointerType === "mouse" || e(t, t.pointerType);
		}, u.onPointerLeave = (e) => {
			!i && Wr(e.currentTarget, Kr(e)) && a(e, e.pointerType);
		}), {
			hoverProps: u,
			triggerHoverEnd: a
		};
	}, [
		t,
		n,
		r,
		i,
		s,
		c,
		l
	]);
	return f(() => {
		i && d({ currentTarget: s.target }, s.pointerType);
	}, [i]), {
		hoverProps: u,
		isHovered: a
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/env.js
var Ui = Object.defineProperty, Wi = (e, t, n) => t in e ? Ui(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Gi = (e, t, n) => (Wi(e, typeof t == "symbol" ? t : t + "", n), n), Ki = new class {
	constructor() {
		Gi(this, "current", this.detect()), Gi(this, "handoffState", "pending"), Gi(this, "currentId", 0);
	}
	set(e) {
		this.current !== e && (this.handoffState = "pending", this.currentId = 0, this.current = e);
	}
	reset() {
		this.set(this.detect());
	}
	nextId() {
		return ++this.currentId;
	}
	get isServer() {
		return this.current === "server";
	}
	get isClient() {
		return this.current === "client";
	}
	detect() {
		return typeof window > "u" || typeof document > "u" ? "server" : "client";
	}
	handoff() {
		this.handoffState === "pending" && (this.handoffState = "complete");
	}
	get isHandoffComplete() {
		return this.handoffState === "complete";
	}
}();
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/owner.js
function qi(e) {
	return Ki.isServer ? null : e == null ? document : e?.ownerDocument ?? document;
}
function Ji(e) {
	return Ki.isServer ? null : e == null ? document : (e?.getRootNode)?.call(e) ?? document;
}
function Yi(e) {
	return Ji(e)?.activeElement ?? null;
}
function Xi(e) {
	return Yi(e) === e;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/micro-task.js
function Zi(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((e) => setTimeout(() => {
		throw e;
	}));
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/disposables.js
function Qi() {
	let e = [], t = {
		addEventListener(e, n, r, i) {
			return e.addEventListener(n, r, i), t.add(() => e.removeEventListener(n, r, i));
		},
		requestAnimationFrame(...e) {
			let n = requestAnimationFrame(...e);
			return t.add(() => cancelAnimationFrame(n));
		},
		nextFrame(...e) {
			return t.requestAnimationFrame(() => t.requestAnimationFrame(...e));
		},
		setTimeout(...e) {
			let n = setTimeout(...e);
			return t.add(() => clearTimeout(n));
		},
		microTask(...e) {
			let n = { current: !0 };
			return Zi(() => {
				n.current && e[0]();
			}), t.add(() => {
				n.current = !1;
			});
		},
		style(e, t, n) {
			let r = e.style.getPropertyValue(t);
			return Object.assign(e.style, { [t]: n }), this.add(() => {
				Object.assign(e.style, { [t]: r });
			});
		},
		group(e) {
			let t = Qi();
			return e(t), this.add(() => t.dispose());
		},
		add(t) {
			return e.includes(t) || e.push(t), () => {
				let n = e.indexOf(t);
				if (n >= 0) for (let t of e.splice(n, 1)) t();
			};
		},
		dispose() {
			for (let t of e.splice(0)) t();
		}
	};
	return t;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-disposables.js
function $i() {
	let [e] = b(Qi);
	return f(() => () => e.dispose(), [e]), e;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js
var q = (e, t) => {
	Ki.isServer ? f(e, t) : g(e, t);
};
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-latest-value.js
function ea(e) {
	let t = y(e);
	return q(() => {
		t.current = e;
	}, [e]), t;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-event.js
var J = function(e) {
	let n = ea(e);
	return t.useCallback((...e) => n.current(...e), [n]);
};
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-active-press.js
function ta(e) {
	let t = e.width / 2, n = e.height / 2;
	return {
		top: e.clientY - n,
		right: e.clientX + t,
		bottom: e.clientY + n,
		left: e.clientX - t
	};
}
function na(e, t) {
	return !(!e || !t || e.right < t.left || e.left > t.right || e.bottom < t.top || e.top > t.bottom);
}
function ra({ disabled: e = !1 } = {}) {
	let t = y(null), [n, r] = b(!1), i = $i(), a = J(() => {
		t.current = null, r(!1), i.dispose();
	}), o = J((e) => {
		if (i.dispose(), t.current === null) {
			t.current = e.currentTarget, r(!0);
			{
				let n = qi(e.currentTarget);
				i.addEventListener(n, "pointerup", a, !1), i.addEventListener(n, "pointermove", (e) => {
					if (t.current) {
						let n = ta(e);
						r(na(n, t.current.getBoundingClientRect()));
					}
				}, !1), i.addEventListener(n, "pointercancel", a, !1);
			}
		}
	});
	return {
		pressed: n,
		pressProps: e ? {} : {
			onPointerDown: o,
			onPointerUp: a,
			onClick: a
		}
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-slot.js
function ia(e) {
	return _(() => e, Object.values(e));
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/internal/disabled.js
var aa = i(void 0);
function oa() {
	return u(aa);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/class-names.js
function sa(...e) {
	return Array.from(new Set(e.flatMap((e) => typeof e == "string" ? e.split(" ") : []))).filter(Boolean).join(" ");
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/match.js
function ca(e, t, ...n) {
	if (e in t) {
		let r = t[e];
		return typeof r == "function" ? r(...n) : r;
	}
	let r = /* @__PURE__ */ Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((e) => `"${e}"`).join(", ")}.`);
	throw Error.captureStackTrace && Error.captureStackTrace(r, ca), r;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/render.js
var la = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(la || {}), ua = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(ua || {});
function Y() {
	let e = pa();
	return l((t) => da({
		mergeRefs: e,
		...t
	}), [e]);
}
function da({ ourProps: e, theirProps: t, slot: n, defaultTag: r, features: i, visible: a = !0, name: o, mergeRefs: s }) {
	s ??= ma;
	let c = ha(t, e);
	if (a) return fa(c, n, r, o, s);
	let l = i ?? 0;
	if (l & 2) {
		let { static: e = !1, ...t } = c;
		if (e) return fa(t, n, r, o, s);
	}
	if (l & 1) {
		let { unmount: e = !0, ...t } = c;
		return ca(+!e, {
			0() {
				return null;
			},
			1() {
				return fa({
					...t,
					hidden: !0,
					style: { display: "none" }
				}, n, r, o, s);
			}
		});
	}
	return fa(c, n, r, o, s);
}
function fa(e, t = {}, n, i, o) {
	let { as: s = n, children: l, refName: u = "ref", ...d } = va(e, ["unmount", "static"]), f = e.ref === void 0 ? {} : { [u]: e.ref }, p = typeof l == "function" ? l(t) : l;
	p = ba(p), "className" in d && d.className && typeof d.className == "function" && (d.className = d.className(t)), d["aria-labelledby"] && d["aria-labelledby"] === d.id && (d["aria-labelledby"] = void 0);
	let m = {};
	if (t) {
		let e = !1, n = [];
		for (let [r, i] of Object.entries(t)) typeof i == "boolean" && (e = !0), i === !0 && n.push(r.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`));
		if (e) {
			m["data-headlessui-state"] = n.join(" ");
			for (let e of n) m[`data-${e}`] = "";
		}
	}
	if (xa(s) && (Object.keys(_a(d)).length > 0 || Object.keys(_a(m)).length > 0)) if (!c(p) || Array.isArray(p) && p.length > 1 || Sa(p)) {
		if (Object.keys(_a(d)).length > 0) throw Error([
			"Passing props on \"Fragment\"!",
			"",
			`The current component <${i} /> is rendering a "Fragment".`,
			"However we need to passthrough the following props:",
			Object.keys(_a(d)).concat(Object.keys(_a(m))).map((e) => `  - ${e}`).join("\n"),
			"",
			"You can apply a few solutions:",
			["Add an `as=\"...\"` prop, to ensure that we render an actual element instead of a \"Fragment\".", "Render a single element as the child so that we can forward the props onto that element."].map((e) => `  - ${e}`).join("\n")
		].join("\n"));
	} else {
		let e = p.props?.className, t = typeof e == "function" ? (...t) => sa(e(...t), d.className) : sa(e, d.className), n = t ? { className: t } : {}, i = ha(p.props, _a(va(d, ["ref"])));
		for (let e in m) e in i && delete m[e];
		return r(p, Object.assign({}, i, m, f, { ref: o(ya(p), f.ref) }, n));
	}
	return a(s, Object.assign({}, va(d, ["ref"]), !xa(s) && f, !xa(s) && m), p);
}
function pa() {
	let e = y([]), t = l((t) => {
		for (let n of e.current) n != null && (typeof n == "function" ? n(t) : n.current = t);
	}, []);
	return (...n) => {
		if (!n.every((e) => e == null)) return e.current = n, t;
	};
}
function ma(...e) {
	return e.every((e) => e == null) ? void 0 : (t) => {
		for (let n of e) n != null && (typeof n == "function" ? n(t) : n.current = t);
	};
}
function ha(...e) {
	if (e.length === 0) return {};
	if (e.length === 1) return e[0];
	let t = {}, n = {};
	for (let r of e) for (let e in r) e.startsWith("on") && typeof r[e] == "function" ? (n[e] ?? (n[e] = []), n[e].push(r[e])) : t[e] = r[e];
	if (t.disabled || t["aria-disabled"]) for (let e in n) /^(on(?:Click|Pointer|Mouse|Key)(?:Down|Up|Press)?)$/.test(e) && (n[e] = [(e) => (e?.preventDefault)?.call(e)]);
	for (let e in n) Object.assign(t, { [e](t, ...r) {
		let i = n[e];
		for (let e of i) {
			if ((t instanceof Event || t?.nativeEvent instanceof Event) && t.defaultPrevented) return;
			e(t, ...r);
		}
	} });
	return t;
}
function ga(...e) {
	if (e.length === 0) return {};
	if (e.length === 1) return e[0];
	let t = {}, n = {};
	for (let r of e) for (let e in r) e.startsWith("on") && typeof r[e] == "function" ? (n[e] ?? (n[e] = []), n[e].push(r[e])) : t[e] = r[e];
	for (let e in n) Object.assign(t, { [e](...t) {
		let r = n[e];
		for (let e of r) e?.(...t);
	} });
	return t;
}
function X(e) {
	return Object.assign(s(e), { displayName: e.displayName ?? e.name });
}
function _a(e) {
	let t = Object.assign({}, e);
	for (let e in t) t[e] === void 0 && delete t[e];
	return t;
}
function va(e, t = []) {
	let n = Object.assign({}, e);
	for (let e of t) e in n && delete n[e];
	return n;
}
function ya(e) {
	return t.version.split(".")[0] >= "19" ? e.props.ref : e.ref;
}
function ba(e) {
	if (e != null && e.$$typeof === Symbol.for("react.lazy")) {
		let t = e._payload;
		if (t != null && t.status === "fulfilled") return ba(t.value);
	}
	return e;
}
function xa(e) {
	return e === n || e === Symbol.for("react.fragment");
}
function Sa(e) {
	return xa(e.type);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-controllable.js
function Ca(e, t, n) {
	let [r, i] = b(n), a = e !== void 0, o = y(a), s = y(!1), c = y(!1);
	return a && !o.current && !s.current ? (s.current = !0, o.current = a, console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")) : !a && o.current && !c.current && (c.current = !0, o.current = a, console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")), [a ? e : r, J((e) => (a || D(() => i(e)), t?.(e)))];
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-default-value.js
function wa(e) {
	let [t] = b(e);
	return t;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/form.js
function Ta(e = {}, t = null, n = []) {
	for (let [r, i] of Object.entries(e)) Da(n, Ea(t, r), i);
	return n;
}
function Ea(e, t) {
	return e ? e + "[" + t + "]" : t;
}
function Da(e, t, n) {
	if (Array.isArray(n)) for (let [r, i] of n.entries()) Da(e, Ea(t, r.toString()), i);
	else n instanceof Date ? e.push([t, n.toISOString()]) : typeof n == "boolean" ? e.push([t, n ? "1" : "0"]) : typeof n == "string" ? e.push([t, n]) : typeof n == "number" ? e.push([t, `${n}`]) : n == null ? e.push([t, ""]) : ka(n) && !c(n) && Ta(n, t, e);
}
function Oa(e) {
	var t;
	let n = e?.form ?? e.closest("form");
	if (n) {
		for (let t of n.elements) if (t !== e && (t.tagName === "INPUT" && t.type === "submit" || t.tagName === "BUTTON" && t.type === "submit" || t.nodeName === "INPUT" && t.type === "image")) {
			t.click();
			return;
		}
		(t = n.requestSubmit) == null || t.call(n);
	}
}
function ka(e) {
	if (Object.prototype.toString.call(e) !== "[object Object]") return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || Object.getPrototypeOf(t) === null;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/internal/hidden.js
var Aa = "span", ja = ((e) => (e[e.None = 1] = "None", e[e.Focusable = 2] = "Focusable", e[e.Hidden = 4] = "Hidden", e))(ja || {});
function Ma(e, t) {
	let { features: n = 1, ...r } = e, i = {
		ref: t,
		"aria-hidden": (n & 2) == 2 ? !0 : r["aria-hidden"] ?? void 0,
		hidden: (n & 4) == 4 || void 0,
		style: {
			position: "fixed",
			top: 1,
			left: 1,
			width: 1,
			height: 0,
			padding: 0,
			margin: -1,
			overflow: "hidden",
			clip: "rect(0, 0, 0, 0)",
			whiteSpace: "nowrap",
			borderWidth: "0",
			...(n & 4) == 4 && (n & 2) != 2 && { display: "none" }
		}
	};
	return Y()({
		ourProps: i,
		theirProps: r,
		slot: {},
		defaultTag: Aa,
		name: "Hidden"
	});
}
var Na = X(Ma), Pa = i(null);
function Fa({ children: e }) {
	let n = u(Pa);
	if (!n) return t.createElement(t.Fragment, null, e);
	let { target: r } = n;
	return r ? E(t.createElement(t.Fragment, null, e), r) : null;
}
function Ia({ data: e, form: n, disabled: r, onReset: i, overrides: a }) {
	let [o, s] = b(null), c = $i();
	return f(() => {
		if (i && o) return c.addEventListener(o, "reset", i);
	}, [
		o,
		n,
		i
	]), t.createElement(Fa, null, t.createElement(La, {
		setForm: s,
		formId: n
	}), Ta(e).map(([e, i]) => t.createElement(Na, {
		features: ja.Hidden,
		..._a({
			key: e,
			as: "input",
			type: "hidden",
			hidden: !0,
			readOnly: !0,
			form: n,
			disabled: r,
			name: e,
			value: i,
			...a
		})
	})));
}
function La({ setForm: e, formId: n }) {
	return f(() => {
		if (n) {
			let t = document.getElementById(n);
			t && e(t);
		}
	}, [e, n]), n ? null : t.createElement(Na, {
		features: ja.Hidden,
		as: "input",
		type: "hidden",
		hidden: !0,
		readOnly: !0,
		ref: (t) => {
			if (!t) return;
			let n = t.closest("form");
			n && e(n);
		}
	});
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/internal/id.js
var Ra = i(void 0);
function za() {
	return u(Ra);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/dom.js
function Ba(e) {
	return typeof e != "object" || !e ? !1 : "nodeType" in e;
}
function Va(e) {
	return Ba(e) && "tagName" in e;
}
function Ha(e) {
	return Va(e) && "accessKey" in e;
}
function Ua(e) {
	return Va(e) && "tabIndex" in e;
}
function Wa(e) {
	return Va(e) && "style" in e;
}
function Ga(e) {
	return Ha(e) && e.nodeName === "IFRAME";
}
function Ka(e) {
	return Ha(e) && e.nodeName === "INPUT";
}
function qa(e) {
	return Ha(e) && e.nodeName === "LABEL";
}
function Ja(e) {
	return Ha(e) && e.nodeName === "FIELDSET";
}
function Ya(e) {
	return Ha(e) && e.nodeName === "LEGEND";
}
function Xa(e) {
	return Va(e) ? e.matches("a[href],audio[controls],button,details,embed,iframe,img[usemap],input:not([type=\"hidden\"]),label,select,textarea,video[controls]") : !1;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/bugs.js
function Za(e) {
	let t = e.parentElement, n = null;
	for (; t && !Ja(t);) Ya(t) && (n = t), t = t.parentElement;
	let r = t?.getAttribute("disabled") === "";
	return r && Qa(n) ? !1 : r;
}
function Qa(e) {
	if (!e) return !1;
	let t = e.previousElementSibling;
	for (; t !== null;) {
		if (Ya(t)) return !1;
		t = t.previousElementSibling;
	}
	return !0;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-sync-refs.js
var $a = Symbol();
function eo(e, t = !0) {
	return Object.assign(e, { [$a]: t });
}
function Z(...e) {
	let t = y(e);
	f(() => {
		t.current = e;
	}, [e]);
	let n = J((e) => {
		for (let n of t.current) n != null && (typeof n == "function" ? n(e) : n.current = e);
	});
	return e.every((e) => e == null || e?.[$a]) ? void 0 : n;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/description/description.js
var to = i(null);
to.displayName = "DescriptionContext";
function no() {
	let e = u(to);
	if (e === null) {
		let e = /* @__PURE__ */ Error("You used a <Description /> component, but it is not inside a relevant parent.");
		throw Error.captureStackTrace && Error.captureStackTrace(e, no), e;
	}
	return e;
}
function ro() {
	return u(to)?.value ?? void 0;
}
function io() {
	let [e, n] = b([]);
	return [e.length > 0 ? e.join(" ") : void 0, _(() => function(e) {
		let r = J((e) => (n((t) => [...t, e]), () => n((t) => {
			let n = t.slice(), r = n.indexOf(e);
			return r !== -1 && n.splice(r, 1), n;
		}))), i = _(() => ({
			register: r,
			slot: e.slot,
			name: e.name,
			props: e.props,
			value: e.value
		}), [
			r,
			e.slot,
			e.name,
			e.props,
			e.value
		]);
		return t.createElement(to.Provider, { value: i }, e.children);
	}, [n])];
}
var ao = "p";
function oo(e, t) {
	let n = m(), r = oa(), { id: i = `headlessui-description-${n}`, ...a } = e, o = no(), s = Z(t);
	q(() => o.register(i), [i, o.register]);
	let c = ia({
		...o.slot,
		disabled: r || !1
	}), l = {
		ref: s,
		...o.props,
		id: i
	};
	return Y()({
		ourProps: l,
		theirProps: a,
		slot: c,
		defaultTag: ao,
		name: o.name || "Description"
	});
}
var so = X(oo), co = Object.assign(so, {}), Q = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(Q || {}), lo = i(null);
lo.displayName = "LabelContext";
function uo() {
	let e = u(lo);
	if (e === null) {
		let e = /* @__PURE__ */ Error("You used a <Label /> component, but it is not inside a relevant parent.");
		throw Error.captureStackTrace && Error.captureStackTrace(e, uo), e;
	}
	return e;
}
function fo(e) {
	let t = u(lo)?.value ?? void 0;
	return (e?.length ?? 0) > 0 ? [t, ...e].filter(Boolean).join(" ") : t;
}
function po({ inherit: e = !1 } = {}) {
	let n = fo(), [r, i] = b([]), a = e ? [n, ...r].filter(Boolean) : r;
	return [a.length > 0 ? a.join(" ") : void 0, _(() => function(e) {
		let n = J((e) => (i((t) => [...t, e]), () => i((t) => {
			let n = t.slice(), r = n.indexOf(e);
			return r !== -1 && n.splice(r, 1), n;
		}))), r = _(() => ({
			register: n,
			slot: e.slot,
			name: e.name,
			props: e.props,
			value: e.value
		}), [
			n,
			e.slot,
			e.name,
			e.props,
			e.value
		]);
		return t.createElement(lo.Provider, { value: r }, e.children);
	}, [i])];
}
var mo = "label";
function ho(e, t) {
	let n = m(), r = uo(), i = za(), a = oa(), { id: o = `headlessui-label-${n}`, htmlFor: s = i ?? r.props?.htmlFor, passive: c = !1, ...l } = e, u = Z(t);
	q(() => r.register(o), [o, r.register]);
	let d = J((e) => {
		let t = e.currentTarget;
		if (!(e.target !== e.currentTarget && Xa(e.target)) && (qa(t) && e.preventDefault(), r.props && "onClick" in r.props && typeof r.props.onClick == "function" && r.props.onClick(e), qa(t))) {
			let e = document.getElementById(t.htmlFor);
			if (e) {
				let t = e.getAttribute("disabled");
				if (t === "true" || t === "") return;
				let n = e.getAttribute("aria-disabled");
				if (n === "true" || n === "") return;
				(Ka(e) && (e.type === "file" || e.type === "radio" || e.type === "checkbox") || e.role === "radio" || e.role === "checkbox" || e.role === "switch") && e.click(), e.focus({ preventScroll: !0 });
			}
		}
	}), f = ia({
		...r.slot,
		disabled: a || !1
	}), p = {
		ref: u,
		...r.props,
		id: o,
		htmlFor: s,
		onClick: d
	};
	return c && ("onClick" in p && (delete p.htmlFor, delete p.onClick), "onClick" in l && delete l.onClick), Y()({
		ourProps: p,
		theirProps: l,
		slot: f,
		defaultTag: s ? mo : "div",
		name: r.name || "Label"
	});
}
var go = X(ho), _o = Object.assign(go, {}), vo = i(() => {});
function yo({ value: e, children: n }) {
	return t.createElement(vo.Provider, { value: e }, n);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-by-comparator.js
function bo(e, t) {
	return e !== null && t !== null && typeof e == "object" && typeof t == "object" && "id" in e && "id" in t ? e.id === t.id : e === t;
}
function xo(e = bo) {
	return l((t, n) => {
		if (typeof e == "string") {
			let r = e;
			return t?.[r] === n?.[r];
		}
		return e(t, n);
	}, [e]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-element-size.js
function So(e) {
	if (e === null) return {
		width: 0,
		height: 0
	};
	let { width: t, height: n } = e.getBoundingClientRect();
	return {
		width: t,
		height: n
	};
}
function Co(e, t, n = !1) {
	let [r, i] = b(() => So(t));
	return q(() => {
		if (!t || !e) return;
		let n = Qi();
		return n.requestAnimationFrame(function e() {
			n.requestAnimationFrame(e), i((e) => {
				let n = So(t);
				return n.width === e.width && n.height === e.height ? e : n;
			});
		}), () => {
			n.dispose();
		};
	}, [t, e]), n ? {
		width: `${r.width}px`,
		height: `${r.height}px`
	} : r;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/mouse.js
var wo = ((e) => (e[e.Left = 0] = "Left", e[e.Right = 2] = "Right", e))(wo || {});
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-handle-toggle.js
function To(e) {
	let t = y(null);
	return {
		onPointerDown: J((n) => {
			t.current = n.pointerType, !Za(n.currentTarget) && n.pointerType === "mouse" && n.button === wo.Left && (n.preventDefault(), e(n));
		}),
		onClick: J((n) => {
			t.current !== "mouse" && (Za(n.currentTarget) || e(n));
		})
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/default-map.js
var Eo = class extends Map {
	constructor(e) {
		super(), this.factory = e;
	}
	get(e) {
		let t = super.get(e);
		return t === void 0 && (t = this.factory(e), this.set(e, t)), t;
	}
}, Do = Object.defineProperty, Oo = (e, t, n) => t in e ? Do(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ko = (e, t, n) => (Oo(e, typeof t == "symbol" ? t : t + "", n), n), Ao = (e, t, n) => {
	if (!t.has(e)) throw TypeError("Cannot " + n);
}, jo = (e, t, n) => (Ao(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Mo = (e, t, n) => {
	if (t.has(e)) throw TypeError("Cannot add the same private member more than once");
	t instanceof WeakSet ? t.add(e) : t.set(e, n);
}, No = (e, t, n, r) => (Ao(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), Po, Fo, Io, Lo = class {
	constructor(e) {
		Mo(this, Po, {}), Mo(this, Fo, new Eo(() => /* @__PURE__ */ new Set())), Mo(this, Io, /* @__PURE__ */ new Set()), ko(this, "disposables", Qi()), No(this, Po, e), Ki.isServer && this.disposables.microTask(() => {
			this.dispose();
		});
	}
	dispose() {
		this.disposables.dispose();
	}
	get state() {
		return jo(this, Po);
	}
	subscribe(e, t) {
		if (Ki.isServer) return () => {};
		let n = {
			selector: e,
			callback: t,
			current: e(jo(this, Po))
		};
		return jo(this, Io).add(n), this.disposables.add(() => {
			jo(this, Io).delete(n);
		});
	}
	on(e, t) {
		return Ki.isServer ? () => {} : (jo(this, Fo).get(e).add(t), this.disposables.add(() => {
			jo(this, Fo).get(e).delete(t);
		}));
	}
	send(e) {
		let t = this.reduce(jo(this, Po), e);
		if (t !== jo(this, Po)) {
			No(this, Po, t);
			for (let e of jo(this, Io)) {
				let t = e.selector(jo(this, Po));
				Ro(e.current, t) || (e.current = t, e.callback(t));
			}
			for (let t of jo(this, Fo).get(e.type)) t(jo(this, Po), e);
		}
	}
};
Po = /* @__PURE__ */ new WeakMap(), Fo = /* @__PURE__ */ new WeakMap(), Io = /* @__PURE__ */ new WeakMap();
function Ro(e, t) {
	return Object.is(e, t) ? !0 : typeof e != "object" || !e || typeof t != "object" || !t ? !1 : Array.isArray(e) && Array.isArray(t) ? e.length === t.length && zo(e[Symbol.iterator](), t[Symbol.iterator]()) : e instanceof Map && t instanceof Map || e instanceof Set && t instanceof Set ? e.size === t.size && zo(e.entries(), t.entries()) : Bo(e) && Bo(t) ? zo(Object.entries(e)[Symbol.iterator](), Object.entries(t)[Symbol.iterator]()) : !1;
}
function zo(e, t) {
	do {
		let n = e.next(), r = t.next();
		if (n.done && r.done) return !0;
		if (n.done || r.done || !Object.is(n.value, r.value)) return !1;
	} while (!0);
}
function Bo(e) {
	if (Object.prototype.toString.call(e) !== "[object Object]") return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || Object.getPrototypeOf(t) === null;
}
function Vo(e) {
	let [t, n] = e(), r = Qi();
	return (...e) => {
		t(...e), r.dispose(), r.microTask(n);
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/machines/stack-machine.js
var Ho = Object.defineProperty, Uo = (e, t, n) => t in e ? Ho(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Wo = (e, t, n) => (Uo(e, typeof t == "symbol" ? t : t + "", n), n), Go = ((e) => (e[e.Push = 0] = "Push", e[e.Pop = 1] = "Pop", e))(Go || {}), Ko = {
	0(e, t) {
		let n = t.id, r = e.stack, i = e.stack.indexOf(n);
		if (i !== -1) {
			let t = e.stack.slice();
			return t.splice(i, 1), t.push(n), r = t, {
				...e,
				stack: r
			};
		}
		return {
			...e,
			stack: [...e.stack, n]
		};
	},
	1(e, t) {
		let n = t.id, r = e.stack.indexOf(n);
		if (r === -1) return e;
		let i = e.stack.slice();
		return i.splice(r, 1), {
			...e,
			stack: i
		};
	}
}, qo = class e extends Lo {
	constructor() {
		super(...arguments), Wo(this, "actions", {
			push: (e) => this.send({
				type: 0,
				id: e
			}),
			pop: (e) => this.send({
				type: 1,
				id: e
			})
		}), Wo(this, "selectors", {
			isTop: (e, t) => e.stack[e.stack.length - 1] === t,
			inStack: (e, t) => e.stack.includes(t)
		});
	}
	static new() {
		return new e({ stack: [] });
	}
	reduce(e, t) {
		return ca(t.type, Ko, e, t);
	}
}, Jo = new Eo(() => qo.new()), Yo = typeof Object.is == "function" ? Object.is : (e, t) => e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
function Xo(e, t, n, r, i) {
	let a = y(null), o;
	a.current === null ? (o = {
		hasValue: !1,
		value: null
	}, a.current = o) : o = a.current;
	let [s, c] = _(() => {
		let e = !1, a, s, c = (t) => {
			if (!e) {
				e = !0, a = t;
				let n = r(t);
				if (i !== void 0 && o.hasValue) {
					let e = o.value;
					if (i(e, n)) return s = e, e;
				}
				return s = n, n;
			}
			let n = a, c = s;
			if (Yo(n, t)) return c;
			let l = r(t);
			return i !== void 0 && i(c, l) ? (a = t, c) : (a = t, s = l, l);
		}, l = n ?? null;
		return [() => c(t()), l === null ? void 0 : () => c(l())];
	}, [
		t,
		n,
		r,
		i
	]), l = x(e, s, c);
	return f(() => {
		o.hasValue = !0, o.value = l;
	}, [l]), d(l), l;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/react-glue.js
function Zo(e, t, n = Ro) {
	return Xo(J((t) => e.subscribe(Qo, t)), J(() => e.state), J(() => e.state), J(t), n);
}
function Qo(e) {
	return e;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-is-top-layer.js
function $o(e, t) {
	let n = p(), r = Jo.get(t), [i, a] = Zo(r, l((e) => [r.selectors.isTop(e, n), r.selectors.inStack(e, n)], [r, n]));
	return q(() => {
		if (e) return r.actions.push(n), () => r.actions.pop(n);
	}, [
		r,
		e,
		n
	]), e ? !a || i : !1;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-inert-others.js
var es = /* @__PURE__ */ new Map(), ts = /* @__PURE__ */ new Map();
function ns(e) {
	let t = ts.get(e) ?? 0;
	return ts.set(e, t + 1), t === 0 ? (es.set(e, {
		"aria-hidden": e.getAttribute("aria-hidden"),
		inert: e.inert
	}), e.setAttribute("aria-hidden", "true"), e.inert = !0, () => rs(e)) : () => rs(e);
}
function rs(e) {
	let t = ts.get(e) ?? 1;
	if (t === 1 ? ts.delete(e) : ts.set(e, t - 1), t !== 1) return;
	let n = es.get(e);
	n && (n["aria-hidden"] === null ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", n["aria-hidden"]), e.inert = n.inert, es.delete(e));
}
function is(e, { allowed: t, disallowed: n } = {}) {
	let r = $o(e, "inert-others");
	q(() => {
		if (!r) return;
		let e = Qi();
		for (let t of n?.() ?? []) t && e.add(ns(t));
		let i = t?.() ?? [];
		for (let t of i) {
			if (!t) continue;
			let n = qi(t);
			if (!n) continue;
			let r = t.parentElement;
			for (; r && r !== n.body;) {
				for (let t of r.children) i.some((e) => t.contains(e)) || e.add(ns(t));
				r = r.parentElement;
			}
		}
		return e.dispose;
	}, [
		r,
		t,
		n
	]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-on-disappear.js
function as(e, t, n) {
	let r = ea((e) => {
		let t = e.getBoundingClientRect();
		t.x === 0 && t.y === 0 && t.width === 0 && t.height === 0 && n();
	});
	f(() => {
		if (!e) return;
		let n = t === null ? null : Ha(t) ? t : t.current;
		if (!n) return;
		let i = Qi();
		if (typeof ResizeObserver < "u") {
			let e = new ResizeObserver(() => r.current(n));
			e.observe(n), i.add(() => e.disconnect());
		}
		if (typeof IntersectionObserver < "u") {
			let e = new IntersectionObserver(() => r.current(n));
			e.observe(n), i.add(() => e.disconnect());
		}
		return () => i.dispose();
	}, [
		t,
		r,
		e
	]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/focus-management.js
var os = [
	"[contentEditable=true]",
	"[tabindex]",
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"iframe",
	"input:not([disabled])",
	"select:not([disabled])",
	"details>summary",
	"textarea:not([disabled])"
].map((e) => `${e}:not([tabindex='-1'])`).join(","), ss = ["[data-autofocus]"].map((e) => `${e}:not([tabindex='-1'])`).join(","), cs = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e[e.AutoFocus = 64] = "AutoFocus", e))(cs || {}), ls = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(ls || {}), us = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(us || {});
function ds(e = document.body) {
	return e == null ? [] : Array.from(e.querySelectorAll(os)).sort((e, t) => Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)));
}
function fs(e = document.body) {
	return e == null ? [] : Array.from(e.querySelectorAll(ss)).sort((e, t) => Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)));
}
var ps = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(ps || {});
function ms(e, t = 0) {
	return e !== qi(e)?.body && ca(t, {
		0() {
			return e.matches(os);
		},
		1() {
			let t = e;
			for (; t !== null;) {
				if (t.matches(os)) return !0;
				t = t.parentElement;
			}
			return !1;
		}
	});
}
function hs(e) {
	Qi().nextFrame(() => {
		let t = Yi(e);
		t && Ua(t) && !ms(t, 0) && _s(e);
	});
}
var gs = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(gs || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
	e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
	e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0));
function _s(e) {
	e?.focus({ preventScroll: !0 });
}
var vs = ["textarea", "input"].join(",");
function ys(e) {
	return (e?.matches)?.call(e, vs) ?? !1;
}
function bs(e, t = (e) => e) {
	return e.slice().sort((e, n) => {
		let r = t(e), i = t(n);
		if (r === null || i === null) return 0;
		let a = r.compareDocumentPosition(i);
		return a & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
	});
}
function xs(e, t, n = e === null ? document.body : Ji(e)) {
	return Ss(ds(n), t, { relativeTo: e });
}
function Ss(e, t, { sorted: n = !0, relativeTo: r = null, skipElements: i = [] } = {}) {
	let a = Array.isArray(e) ? e.length > 0 ? Ji(e[0]) : document : Ji(e), o = Array.isArray(e) ? n ? bs(e) : e : t & 64 ? fs(e) : ds(e);
	i.length > 0 && o.length > 1 && (o = o.filter((e) => !i.some((t) => t != null && "current" in t ? t?.current === e : t === e))), r ??= a?.activeElement;
	let s = (() => {
		if (t & 5) return 1;
		if (t & 10) return -1;
		throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
	})(), c = (() => {
		if (t & 1) return 0;
		if (t & 2) return Math.max(0, o.indexOf(r)) - 1;
		if (t & 4) return Math.max(0, o.indexOf(r)) + 1;
		if (t & 8) return o.length - 1;
		throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
	})(), l = t & 32 ? { preventScroll: !0 } : {}, u = 0, d = o.length, f;
	do {
		if (u >= d || u + d <= 0) return 0;
		let e = c + u;
		if (t & 16) e = (e + d) % d;
		else {
			if (e < 0) return 3;
			if (e >= d) return 1;
		}
		f = o[e], f?.focus(l), u += s;
	} while (f !== Yi(f));
	return t & 6 && ys(f) && f.select(), 2;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/platform.js
function Cs() {
	return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function ws() {
	return /Android/gi.test(window.navigator.userAgent);
}
function Ts() {
	return Cs() || ws();
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-document-event.js
function Es(e, t, n, r) {
	let i = ea(n);
	f(() => {
		if (!e) return;
		function n(e) {
			i.current(e);
		}
		return document.addEventListener(t, n, r), () => document.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-window-event.js
function Ds(e, t, n, r) {
	let i = ea(n);
	f(() => {
		if (!e) return;
		function n(e) {
			i.current(e);
		}
		return window.addEventListener(t, n, r), () => window.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-outside-click.js
var Os = 30;
function ks(e, t, n) {
	let r = ea(n), i = l(function(e, n) {
		if (e.defaultPrevented) return;
		let i = n(e);
		if (i === null || !i.getRootNode().contains(i) || !i.isConnected) return;
		let a = function e(t) {
			return typeof t == "function" ? e(t()) : Array.isArray(t) || t instanceof Set ? t : [t];
		}(t);
		for (let t of a) if (t !== null && (t.contains(i) || e.composed && e.composedPath().includes(t))) return;
		return !ms(i, ps.Loose) && i.tabIndex !== -1 && e.preventDefault(), r.current(e, i);
	}, [r, t]), a = y(null);
	Es(e, "pointerdown", (e) => {
		Ts() || (a.current = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), Es(e, "pointerup", (e) => {
		if (Ts() || !a.current) return;
		let t = a.current;
		return a.current = null, i(e, () => t);
	}, !0);
	let o = y({
		x: 0,
		y: 0
	});
	Es(e, "touchstart", (e) => {
		o.current.x = e.touches[0].clientX, o.current.y = e.touches[0].clientY;
	}, !0), Es(e, "touchend", (e) => {
		let t = {
			x: e.changedTouches[0].clientX,
			y: e.changedTouches[0].clientY
		};
		if (!(Math.abs(t.x - o.current.x) >= Os || Math.abs(t.y - o.current.y) >= Os)) return i(e, () => Ua(e.target) ? e.target : null);
	}, !0), Ds(e, "blur", (e) => i(e, () => Ga(window.document.activeElement) ? window.document.activeElement : null), !0);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-owner.js
function As(...e) {
	return _(() => qi(...e), [...e]);
}
function js(...e) {
	return _(() => Ji(...e), [...e]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-quick-release.js
var Ms = ((e) => (e[e.Ignore = 0] = "Ignore", e[e.Select = 1] = "Select", e[e.Close = 2] = "Close", e))(Ms || {}), Ns = {
	Ignore: { kind: 0 },
	Select: (e) => ({
		kind: 1,
		target: e
	}),
	Close: { kind: 2 }
}, Ps = 200, Fs = 5;
function Is(e, { trigger: t, action: n, close: r, select: i }) {
	let a = y(null), o = y(null), s = y(null);
	Es(e && t !== null, "pointerdown", (e) => {
		Ba(e?.target) && t != null && t.contains(e.target) && (o.current = e.x, s.current = e.y, a.current = e.timeStamp);
	}), Es(e && t !== null, "pointerup", (e) => {
		let t = a.current;
		if (t === null || (a.current = null, !Ua(e.target)) || Math.abs(e.x - (o.current ?? e.x)) < Fs && Math.abs(e.y - (s.current ?? e.y)) < Fs) return;
		let c = n(e);
		switch (c.kind) {
			case 0: return;
			case 1:
				e.timeStamp - t > Ps && (i(c.target), r());
				break;
			case 2:
				r();
				break;
		}
	}, { capture: !0 });
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-event-listener.js
function Ls(e, t, n, r) {
	let i = ea(n);
	f(() => {
		e ??= window;
		function n(e) {
			i.current(e);
		}
		return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-resolve-button-type.js
function Rs(e, t) {
	return _(() => {
		if (e.type) return e.type;
		let n = e.as ?? "button";
		if (typeof n == "string" && n.toLowerCase() === "button" || t?.tagName === "BUTTON" && !t.hasAttribute("type")) return "button";
	}, [
		e.type,
		e.as,
		t
	]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-store.js
function zs(e) {
	return x(e.subscribe, e.getSnapshot, e.getSnapshot);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/store.js
function Bs(e, t) {
	let n = e(), r = /* @__PURE__ */ new Set();
	return {
		getSnapshot() {
			return n;
		},
		subscribe(e) {
			return r.add(e), () => r.delete(e);
		},
		dispatch(e, ...i) {
			let a = t[e].call(n, ...i);
			a && (n = a, r.forEach((e) => e()));
		}
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/document-overflow/adjust-scrollbar-padding.js
function Vs() {
	let e;
	return {
		before({ doc: t }) {
			let n = t.documentElement, r = t.defaultView ?? window;
			e = Math.max(0, r.innerWidth - n.clientWidth);
		},
		after({ doc: t, d: n }) {
			let r = t.documentElement, i = Math.max(0, r.clientWidth - r.offsetWidth), a = Math.max(0, e - i);
			n.style(r, "paddingRight", `${a}px`);
		}
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/document-overflow/handle-ios-locking.js
function Hs() {
	return Cs() ? { before({ doc: e, d: t, meta: n }) {
		function r(e) {
			for (let t of n().containers) for (let n of t()) if (n.contains(e)) return !0;
			return !1;
		}
		t.microTask(() => {
			if (window.getComputedStyle(e.documentElement).scrollBehavior !== "auto") {
				let n = Qi();
				n.style(e.documentElement, "scrollBehavior", "auto"), t.add(() => t.microTask(() => n.dispose()));
			}
			let n = window.scrollY ?? window.pageYOffset, i = null;
			t.addEventListener(e, "click", (t) => {
				if (Ua(t.target)) try {
					let n = t.target.closest("a");
					if (!n) return;
					let { hash: a } = new URL(n.href), o = e.querySelector(a);
					Ua(o) && !r(o) && (i = o);
				} catch {}
			}, !0), t.group((n) => {
				t.addEventListener(e, "touchstart", (e) => {
					if (n.dispose(), Ua(e.target) && Wa(e.target)) if (r(e.target)) {
						let t = e.target;
						for (; t.parentElement && r(t.parentElement);) t = t.parentElement;
						n.style(t, "overscrollBehavior", "contain");
					} else n.style(e.target, "touchAction", "none");
				});
			}), t.addEventListener(e, "touchmove", (e) => {
				if (Ua(e.target)) {
					if (Ka(e.target)) return;
					if (r(e.target)) {
						let t = e.target;
						for (; t.parentElement && t.dataset.headlessuiPortal !== "" && !(t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth);) t = t.parentElement;
						t.dataset.headlessuiPortal === "" && e.preventDefault();
					} else e.preventDefault();
				}
			}, { passive: !1 }), t.add(() => {
				let e = window.scrollY ?? window.pageYOffset;
				n !== e && window.scrollTo(0, n), i && i.isConnected && (i.scrollIntoView({ block: "nearest" }), i = null);
			});
		});
	} } : {};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/document-overflow/prevent-scroll.js
function Us() {
	return { before({ doc: e, d: t }) {
		t.style(e.documentElement, "overflow", "hidden");
	} };
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/document-overflow/overflow-store.js
function Ws(e) {
	let t = {};
	for (let n of e) Object.assign(t, n(t));
	return t;
}
var Gs = Bs(() => /* @__PURE__ */ new Map(), {
	PUSH(e, t) {
		let n = this.get(e) ?? {
			doc: e,
			count: 0,
			d: Qi(),
			meta: /* @__PURE__ */ new Set(),
			computedMeta: {}
		};
		return n.count++, n.meta.add(t), n.computedMeta = Ws(n.meta), this.set(e, n), this;
	},
	POP(e, t) {
		let n = this.get(e);
		return n && (n.count--, n.meta.delete(t), n.computedMeta = Ws(n.meta)), this;
	},
	SCROLL_PREVENT(e) {
		let t = {
			doc: e.doc,
			d: e.d,
			meta() {
				return e.computedMeta;
			}
		}, n = [
			Hs(),
			Vs(),
			Us()
		];
		n.forEach(({ before: e }) => e?.(t)), n.forEach(({ after: e }) => e?.(t));
	},
	SCROLL_ALLOW({ d: e }) {
		e.dispose();
	},
	TEARDOWN({ doc: e }) {
		this.delete(e);
	}
});
Gs.subscribe(() => {
	let e = Gs.getSnapshot(), t = /* @__PURE__ */ new Map();
	for (let [n] of e) t.set(n, n.documentElement.style.overflow);
	for (let n of e.values()) {
		let e = t.get(n.doc) === "hidden", r = n.count !== 0;
		(r && !e || !r && e) && Gs.dispatch(n.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", n), n.count === 0 && Gs.dispatch("TEARDOWN", n);
	}
});
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/document-overflow/use-document-overflow.js
function Ks(e, t, n = () => ({ containers: [] })) {
	let r = zs(Gs), i = t ? r.get(t) : void 0, a = i ? i.count > 0 : !1;
	return q(() => {
		if (!(!t || !e)) return Gs.dispatch("PUSH", t, n), () => Gs.dispatch("POP", t, n);
	}, [e, t]), a;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-scroll-lock.js
function qs(e, t, n = () => [document.body]) {
	Ks($o(e, "scroll-lock"), t, (e) => ({ containers: [...e.containers ?? [], n] }));
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-tracked-pointer.js
function Js(e) {
	return [e.screenX, e.screenY];
}
function Ys() {
	let e = y([-1, -1]);
	return {
		wasMoved(t) {
			let n = Js(t);
			return e.current[0] === n[0] && e.current[1] === n[1] ? !1 : (e.current = n, !0);
		},
		update(t) {
			e.current = Js(t);
		}
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-flags.js
function Xs(e = 0) {
	let [t, n] = b(e);
	return {
		flags: t,
		setFlag: l((e) => n(e), []),
		addFlag: l((e) => n((t) => t | e), []),
		hasFlag: l((e) => (t & e) === e, [t]),
		removeFlag: l((e) => n((t) => t & ~e), []),
		toggleFlag: l((e) => n((t) => t ^ e), [])
	};
}
typeof process < "u" && typeof globalThis < "u" && typeof Element < "u" && (process == null ? void 0 : process.env)?.NODE_ENV === "test" && (Element == null ? void 0 : Element.prototype)?.getAnimations === void 0 && (Element.prototype.getAnimations = function() {
	return console.warn([
		"Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.",
		"Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.",
		"",
		"Example usage:",
		"```js",
		"import { mockAnimationsApi } from 'jsdom-testing-mocks'",
		"mockAnimationsApi()",
		"```"
	].join("\n")), [];
});
var Zs = ((e) => (e[e.None = 0] = "None", e[e.Closed = 1] = "Closed", e[e.Enter = 2] = "Enter", e[e.Leave = 4] = "Leave", e))(Zs || {});
function Qs(e) {
	let t = {};
	for (let n in e) e[n] === !0 && (t[`data-${n}`] = "");
	return t;
}
function $s(e, t, n, r) {
	let [i, a] = b(n), { hasFlag: o, addFlag: s, removeFlag: c } = Xs(e && i ? 3 : 0), l = y(!1), u = y(!1);
	return q(() => {
		var i;
		if (e) {
			if (n && a(!0), !t) {
				n && s(3);
				return;
			}
			return (i = r?.start) == null || i.call(r, n), ec(t, {
				inFlight: l,
				prepare() {
					u.current ? u.current = !1 : u.current = l.current, l.current = !0, !u.current && (n ? (s(3), c(4)) : (s(4), c(2)));
				},
				run() {
					u.current ? n ? (c(3), s(4)) : (c(4), s(3)) : n ? c(1) : s(1);
				},
				done() {
					var e;
					u.current && rc(t) || (l.current = !1, c(7), n || a(!1), (e = r?.end) == null || e.call(r, n));
				}
			});
		}
	}, [
		e,
		n,
		t,
		$i()
	]), e ? [i, {
		closed: o(1),
		enter: o(2),
		leave: o(4),
		transition: o(2) || o(4)
	}] : [n, {
		closed: void 0,
		enter: void 0,
		leave: void 0,
		transition: void 0
	}];
}
function ec(e, { prepare: t, run: n, done: r, inFlight: i }) {
	let a = Qi();
	return nc(e, {
		prepare: t,
		inFlight: i
	}), a.nextFrame(() => {
		n(), a.requestAnimationFrame(() => {
			a.add(tc(e, r));
		});
	}), a.dispose;
}
function tc(e, t) {
	let n = Qi();
	if (!e) return n.dispose;
	let r = !1;
	n.add(() => {
		r = !0;
	});
	let i = e.getAnimations?.call(e).filter((e) => e instanceof CSSTransition) ?? [];
	return i.length === 0 ? (t(), n.dispose) : (Promise.allSettled(i.map((e) => e.finished)).then(() => {
		r || t();
	}), n.dispose);
}
function nc(e, { inFlight: t, prepare: n }) {
	if (t != null && t.current) {
		n();
		return;
	}
	let r = e.style.transition;
	e.style.transition = "none", n(), e.offsetHeight, e.style.transition = r;
}
function rc(e) {
	return (e.getAnimations?.call(e) ?? []).some((e) => e instanceof CSSTransition && e.playState !== "finished");
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-tree-walker.js
function ic(e, { container: t, accept: n, walk: r }) {
	let i = y(n), a = y(r);
	f(() => {
		i.current = n, a.current = r;
	}, [n, r]), q(() => {
		if (!t || !e) return;
		let n = qi(t);
		if (!n) return;
		let r = i.current, o = a.current, s = Object.assign((e) => r(e), { acceptNode: r }), c = n.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, s, !1);
		for (; c.nextNode();) o(c.currentNode);
	}, [
		t,
		e,
		i,
		a
	]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-watch.js
function ac(e, t) {
	let n = y([]), r = J(e);
	f(() => {
		let e = [...n.current];
		for (let [i, a] of t.entries()) if (n.current[i] !== a) {
			let i = r(t, e);
			return n.current = t, i;
		}
	}, [r, ...t]);
}
//#endregion
//#region ../../node_modules/.pnpm/@floating-ui+utils@0.2.11/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function oc() {
	return typeof window < "u";
}
function sc(e) {
	return uc(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function cc(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function lc(e) {
	return ((uc(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function uc(e) {
	return oc() ? e instanceof Node || e instanceof cc(e).Node : !1;
}
function dc(e) {
	return oc() ? e instanceof Element || e instanceof cc(e).Element : !1;
}
function fc(e) {
	return oc() ? e instanceof HTMLElement || e instanceof cc(e).HTMLElement : !1;
}
function pc(e) {
	return !oc() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof cc(e).ShadowRoot;
}
function mc(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Tc(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function hc(e) {
	return /^(table|td|th)$/.test(sc(e));
}
function gc(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var _c = /transform|translate|scale|rotate|perspective|filter/, vc = /paint|layout|strict|content/, yc = (e) => !!e && e !== "none", bc;
function xc(e) {
	let t = dc(e) ? Tc(e) : e;
	return yc(t.transform) || yc(t.translate) || yc(t.scale) || yc(t.rotate) || yc(t.perspective) || !Cc() && (yc(t.backdropFilter) || yc(t.filter)) || _c.test(t.willChange || "") || vc.test(t.contain || "");
}
function Sc(e) {
	let t = Dc(e);
	for (; fc(t) && !wc(t);) {
		if (xc(t)) return t;
		if (gc(t)) return null;
		t = Dc(t);
	}
	return null;
}
function Cc() {
	return bc ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), bc;
}
function wc(e) {
	return /^(html|body|#document)$/.test(sc(e));
}
function Tc(e) {
	return cc(e).getComputedStyle(e);
}
function Ec(e) {
	return dc(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Dc(e) {
	if (sc(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || pc(e) && e.host || lc(e);
	return pc(t) ? t.host : t;
}
function Oc(e) {
	let t = Dc(e);
	return wc(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : fc(t) && mc(t) ? t : Oc(t);
}
function kc(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Oc(e), i = r === e.ownerDocument?.body, a = cc(r);
	if (i) {
		let e = Ac(a);
		return t.concat(a, a.visualViewport || [], mc(r) ? r : [], e && n ? kc(e) : []);
	} else return t.concat(r, kc(r, [], n));
}
function Ac(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region ../../node_modules/.pnpm/@floating-ui+react@0.26.28_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@floating-ui/react/dist/floating-ui.react.utils.mjs
function jc() {
	let e = navigator.userAgentData;
	return e && Array.isArray(e.brands) ? e.brands.map((e) => {
		let { brand: t, version: n } = e;
		return t + "/" + n;
	}).join(" ") : navigator.userAgent;
}
//#endregion
//#region ../../node_modules/.pnpm/@floating-ui+utils@0.2.11/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var Mc = Math.min, Nc = Math.max, Pc = Math.round, Fc = Math.floor, Ic = (e) => ({
	x: e,
	y: e
}), Lc = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Rc(e, t, n) {
	return Nc(e, Mc(t, n));
}
function zc(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Bc(e) {
	return e.split("-")[0];
}
function Vc(e) {
	return e.split("-")[1];
}
function Hc(e) {
	return e === "x" ? "y" : "x";
}
function Uc(e) {
	return e === "y" ? "height" : "width";
}
function Wc(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Gc(e) {
	return Hc(Wc(e));
}
function Kc(e, t, n) {
	n === void 0 && (n = !1);
	let r = Vc(e), i = Gc(e), a = Uc(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = tl(o)), [o, tl(o)];
}
function qc(e) {
	let t = tl(e);
	return [
		Jc(e),
		t,
		Jc(t)
	];
}
function Jc(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Yc = ["left", "right"], Xc = ["right", "left"], Zc = ["top", "bottom"], Qc = ["bottom", "top"];
function $c(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Xc : Yc : t ? Yc : Xc;
		case "left":
		case "right": return t ? Zc : Qc;
		default: return [];
	}
}
function el(e, t, n, r) {
	let i = Vc(e), a = $c(Bc(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Jc)))), a;
}
function tl(e) {
	let t = Bc(e);
	return Lc[t] + e.slice(t.length);
}
function nl(e) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...e
	};
}
function rl(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : nl(e);
}
function il(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@floating-ui+core@1.7.5/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function al(e, t, n) {
	let { reference: r, floating: i } = e, a = Wc(t), o = Gc(t), s = Uc(o), c = Bc(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	switch (Vc(t)) {
		case "start":
			p[o] -= f * (n && l ? -1 : 1);
			break;
		case "end":
			p[o] += f * (n && l ? -1 : 1);
			break;
	}
	return p;
}
async function ol(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = zc(t, e), p = rl(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = il(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = il(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var sl = 50, cl = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: ol
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = al(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < sl && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = al(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, ll = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = zc(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Bc(r), _ = Wc(o), v = Bc(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [tl(o)] : qc(o)), x = p !== "none";
			!d && x && b.push(...el(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Kc(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (!(u === "alignment" && _ !== Wc(t)) || T.every((e) => Wc(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = Wc(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement":
						n = o;
						break;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, ul = /*#__PURE__*/ new Set(["left", "top"]);
async function dl(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Bc(n), s = Vc(n), c = Wc(n) === "y", l = ul.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = zc(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var fl = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await dl(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, pl = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = zc(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Wc(Bc(i)), p = Hc(f), m = u[p], h = u[f];
			if (o) {
				let e = p === "y" ? "top" : "left", t = p === "y" ? "bottom" : "right", n = m + d[e], r = m - d[t];
				m = Rc(n, m, r);
			}
			if (s) {
				let e = f === "y" ? "top" : "left", t = f === "y" ? "bottom" : "right", n = h + d[e], r = h - d[t];
				h = Rc(n, h, r);
			}
			let g = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, ml = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			var n, r;
			let { placement: i, rects: a, platform: o, elements: s } = t, { apply: c = () => {}, ...l } = zc(e, t), u = await o.detectOverflow(t, l), d = Bc(i), f = Vc(i), p = Wc(i) === "y", { width: m, height: h } = a.floating, g, _;
			d === "top" || d === "bottom" ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, g = f === "end" ? "top" : "bottom");
			let v = h - u.top - u.bottom, y = m - u.left - u.right, b = Mc(h - u[g], v), x = Mc(m - u[_], y), S = !t.middlewareData.shift, C = b, w = x;
			if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
				let e = Nc(u.left, 0), t = Nc(u.right, 0), n = Nc(u.top, 0), r = Nc(u.bottom, 0);
				p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : Nc(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : Nc(u.top, u.bottom));
			}
			await c({
				...t,
				availableWidth: w,
				availableHeight: C
			});
			let T = await o.getDimensions(s.floating);
			return m !== T.width || h !== T.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region ../../node_modules/.pnpm/@floating-ui+dom@1.7.6/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function hl(e) {
	let t = Tc(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = fc(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = Pc(n) !== a || Pc(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function gl(e) {
	return dc(e) ? e : e.contextElement;
}
function _l(e) {
	let t = gl(e);
	if (!fc(t)) return Ic(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = hl(t), o = (a ? Pc(n.width) : n.width) / r, s = (a ? Pc(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var vl = /*#__PURE__*/ Ic(0);
function yl(e) {
	let t = cc(e);
	return !Cc() || !t.visualViewport ? vl : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function bl(e, t, n) {
	return t === void 0 && (t = !1), !n || t && n !== cc(e) ? !1 : t;
}
function xl(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = gl(e), o = Ic(1);
	t && (r ? dc(r) && (o = _l(r)) : o = _l(e));
	let s = bl(a, n, r) ? yl(a) : Ic(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a) {
		let e = cc(a), t = r && dc(r) ? cc(r) : r, n = e, i = Ac(n);
		for (; i && r && t !== n;) {
			let e = _l(i), t = i.getBoundingClientRect(), r = Tc(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = cc(i), i = Ac(n);
		}
	}
	return il({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Sl(e, t) {
	let n = Ec(e).scrollLeft;
	return t ? t.left + n : xl(lc(e)).left + n;
}
function Cl(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Sl(e, n),
		y: n.top + t.scrollTop
	};
}
function wl(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = lc(r), s = t ? gc(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Ic(1), u = Ic(0), d = fc(r);
	if ((d || !d && !a) && ((sc(r) !== "body" || mc(o)) && (c = Ec(r)), d)) {
		let e = xl(r);
		l = _l(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Cl(o, c) : Ic(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Tl(e) {
	return Array.from(e.getClientRects());
}
function El(e) {
	let t = lc(e), n = Ec(e), r = e.ownerDocument.body, i = Nc(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = Nc(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight), o = -n.scrollLeft + Sl(e), s = -n.scrollTop;
	return Tc(r).direction === "rtl" && (o += Nc(t.clientWidth, r.clientWidth) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
var Dl = 25;
function Ol(e, t) {
	let n = cc(e), r = lc(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		let e = Cc();
		(!e || e && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	let l = Sl(r);
	if (l <= 0) {
		let e = r.ownerDocument, t = e.body, n = getComputedStyle(t), i = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, o = Math.abs(r.clientWidth - t.clientWidth - i);
		o <= Dl && (a -= o);
	} else l <= Dl && (a += l);
	return {
		width: a,
		height: o,
		x: s,
		y: c
	};
}
function kl(e, t) {
	let n = xl(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = fc(e) ? _l(e) : Ic(1);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Al(e, t, n) {
	let r;
	if (t === "viewport") r = Ol(e, n);
	else if (t === "document") r = El(lc(e));
	else if (dc(t)) r = kl(t, n);
	else {
		let n = yl(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return il(r);
}
function jl(e, t) {
	let n = Dc(e);
	return n === t || !dc(n) || wc(n) ? !1 : Tc(n).position === "fixed" || jl(n, t);
}
function Ml(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = kc(e, [], !1).filter((e) => dc(e) && sc(e) !== "body"), i = null, a = Tc(e).position === "fixed", o = a ? Dc(e) : e;
	for (; dc(o) && !wc(o);) {
		let t = Tc(o), n = xc(o);
		!n && t.position === "fixed" && (i = null), (a ? !n && !i : !n && t.position === "static" && i && (i.position === "absolute" || i.position === "fixed") || mc(o) && !n && jl(e, o)) ? r = r.filter((e) => e !== o) : i = t, o = Dc(o);
	}
	return t.set(e, r), r;
}
function Nl(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? gc(t) ? [] : Ml(t, this._c) : [].concat(n), r], o = Al(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Al(t, a[e], i);
		s = Nc(n.top, s), c = Mc(n.right, c), l = Mc(n.bottom, l), u = Nc(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Pl(e) {
	let { width: t, height: n } = hl(e);
	return {
		width: t,
		height: n
	};
}
function Fl(e, t, n) {
	let r = fc(t), i = lc(t), a = n === "fixed", o = xl(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Ic(0);
	function l() {
		c.x = Sl(i);
	}
	if (r || !r && !a) if ((sc(t) !== "body" || mc(i)) && (s = Ec(t)), r) {
		let e = xl(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	} else i && l();
	a && !r && i && l();
	let u = i && !r && !a ? Cl(i, s) : Ic(0);
	return {
		x: o.left + s.scrollLeft - c.x - u.x,
		y: o.top + s.scrollTop - c.y - u.y,
		width: o.width,
		height: o.height
	};
}
function Il(e) {
	return Tc(e).position === "static";
}
function Ll(e, t) {
	if (!fc(e) || Tc(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return lc(e) === n && (n = n.ownerDocument.body), n;
}
function Rl(e, t) {
	let n = cc(e);
	if (gc(e)) return n;
	if (!fc(e)) {
		let t = Dc(e);
		for (; t && !wc(t);) {
			if (dc(t) && !Il(t)) return t;
			t = Dc(t);
		}
		return n;
	}
	let r = Ll(e, t);
	for (; r && hc(r) && Il(r);) r = Ll(r, t);
	return r && wc(r) && Il(r) && !xc(r) ? n : r || Sc(e) || n;
}
var zl = async function(e) {
	let t = this.getOffsetParent || Rl, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Fl(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Bl(e) {
	return Tc(e).direction === "rtl";
}
var Vl = {
	convertOffsetParentRelativeRectToViewportRelativeRect: wl,
	getDocumentElement: lc,
	getClippingRect: Nl,
	getOffsetParent: Rl,
	getElementRects: zl,
	getClientRects: Tl,
	getDimensions: Pl,
	getScale: _l,
	isElement: dc,
	isRTL: Bl
};
function Hl(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ul(e, t) {
	let n = null, r, i = lc(e);
	function a() {
		var e;
		clearTimeout(r), (e = n) == null || e.disconnect(), n = null;
	}
	function o(s, c) {
		s === void 0 && (s = !1), c === void 0 && (c = 1), a();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (s || t(), !f || !p) return;
		let m = Fc(d), h = Fc(i.clientWidth - (u + f)), g = Fc(i.clientHeight - (d + p)), _ = Fc(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Nc(0, Mc(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (n !== c) {
				if (!y) return o();
				n ? o(!1, n) : r = setTimeout(() => {
					o(!1, 1e-7);
				}, 1e3);
			}
			n === 1 && !Hl(l, e.getBoundingClientRect()) && o(), y = !1;
		}
		try {
			n = new IntersectionObserver(b, {
				...v,
				root: i.ownerDocument
			});
		} catch {
			n = new IntersectionObserver(b, v);
		}
		n.observe(e);
	}
	return o(!0), a;
}
function Wl(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = gl(e), u = i || a ? [...l ? kc(l) : [], ...t ? kc(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n, { passive: !0 }), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Ul(l, n) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? xl(e) : null;
	c && g();
	function g() {
		let t = xl(e);
		h && !Hl(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Gl = ol, Kl = fl, ql = pl, Jl = ll, Yl = ml, Xl = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = {
		platform: Vl,
		...n
	}, a = {
		...i.platform,
		_c: r
	};
	return cl(e, t, {
		...i,
		platform: a
	});
}, Zl = typeof document < "u" ? g : function() {};
function Ql(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Ql(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Ql(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function $l(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function eu(e, t) {
	let n = $l(e);
	return Math.round(t * n) / n;
}
function tu(t) {
	let n = e.useRef(t);
	return Zl(() => {
		n.current = t;
	}), n;
}
function nu(t) {
	t === void 0 && (t = {});
	let { placement: n = "bottom", strategy: r = "absolute", middleware: i = [], platform: a, elements: { reference: o, floating: s } = {}, transform: c = !0, whileElementsMounted: l, open: u } = t, [d, f] = e.useState({
		x: 0,
		y: 0,
		strategy: r,
		placement: n,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = e.useState(i);
	Ql(p, i) || m(i);
	let [h, g] = e.useState(null), [_, v] = e.useState(null), y = e.useCallback((e) => {
		e !== C.current && (C.current = e, g(e));
	}, []), b = e.useCallback((e) => {
		e !== w.current && (w.current = e, v(e));
	}, []), x = o || h, S = s || _, C = e.useRef(null), w = e.useRef(null), E = e.useRef(d), D = l != null, O = tu(l), k = tu(a), A = tu(u), j = e.useCallback(() => {
		if (!C.current || !w.current) return;
		let e = {
			placement: n,
			strategy: r,
			middleware: p
		};
		k.current && (e.platform = k.current), Xl(C.current, w.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !Ql(E.current, t) && (E.current = t, T.flushSync(() => {
				f(t);
			}));
		});
	}, [
		p,
		n,
		r,
		k,
		A
	]);
	Zl(() => {
		u === !1 && E.current.isPositioned && (E.current.isPositioned = !1, f((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [u]);
	let M = e.useRef(!1);
	Zl(() => (M.current = !0, () => {
		M.current = !1;
	}), []), Zl(() => {
		if (x && (C.current = x), S && (w.current = S), x && S) {
			if (O.current) return O.current(x, S, j);
			j();
		}
	}, [
		x,
		S,
		j,
		O,
		D
	]);
	let N = e.useMemo(() => ({
		reference: C,
		floating: w,
		setReference: y,
		setFloating: b
	}), [y, b]), P = e.useMemo(() => ({
		reference: x,
		floating: S
	}), [x, S]), F = e.useMemo(() => {
		let e = {
			position: r,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = eu(P.floating, d.x), n = eu(P.floating, d.y);
		return c ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...$l(P.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: r,
			left: t,
			top: n
		};
	}, [
		r,
		c,
		P.floating,
		d.x,
		d.y
	]);
	return e.useMemo(() => ({
		...d,
		update: j,
		refs: N,
		elements: P,
		floatingStyles: F
	}), [
		d,
		j,
		N,
		P,
		F
	]);
}
var ru = (e, t) => {
	let n = Kl(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, iu = (e, t) => {
	let n = ql(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, au = (e, t) => {
	let n = Jl(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, ou = (e, t) => {
	let n = Yl(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, su = { ...e }, cu = su.useInsertionEffect || ((e) => e());
function lu(t) {
	let n = e.useRef(() => {});
	return cu(() => {
		n.current = t;
	}), e.useCallback(function() {
		var e = [...arguments];
		return n.current == null ? void 0 : n.current(...e);
	}, []);
}
var uu = "ArrowUp", du = "ArrowDown", fu = "ArrowLeft", pu = "ArrowRight", mu = typeof document < "u" ? g : f, hu = [fu, pu], gu = [uu, du];
[...hu, ...gu];
var _u = !1, vu = 0, yu = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + vu++;
function bu() {
	let [t, n] = e.useState(() => _u ? yu() : void 0);
	return mu(() => {
		t ?? n(yu());
	}, []), e.useEffect(() => {
		_u = !0;
	}, []), t;
}
var xu = su.useId || bu;
function Su() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			var r;
			(r = e.get(t)) == null || r.forEach((e) => e(n));
		},
		on(t, n) {
			e.set(t, [...e.get(t) || [], n]);
		},
		off(t, n) {
			e.set(t, e.get(t)?.filter((e) => e !== n) || []);
		}
	};
}
var Cu = /*#__PURE__*/ e.createContext(null), wu = /*#__PURE__*/ e.createContext(null), Tu = () => e.useContext(Cu)?.id || null, Eu = () => e.useContext(wu), Du = "data-floating-ui-focusable";
function Ou(t) {
	let { open: n = !1, onOpenChange: r, elements: i } = t, a = xu(), o = e.useRef({}), [s] = e.useState(() => Su()), c = Tu() != null, [l, u] = e.useState(i.reference), d = lu((e, t, n) => {
		o.current.openEvent = e ? t : void 0, s.emit("openchange", {
			open: e,
			event: t,
			reason: n,
			nested: c
		}), r?.(e, t, n);
	}), f = e.useMemo(() => ({ setPositionReference: u }), []), p = e.useMemo(() => ({
		reference: l || i.reference || null,
		floating: i.floating || null,
		domReference: i.reference
	}), [
		l,
		i.reference,
		i.floating
	]);
	return e.useMemo(() => ({
		dataRef: o,
		open: n,
		onOpenChange: d,
		elements: p,
		events: s,
		floatingId: a,
		refs: f
	}), [
		n,
		d,
		p,
		s,
		a,
		f
	]);
}
function ku(t) {
	t === void 0 && (t = {});
	let { nodeId: n } = t, r = Ou({
		...t,
		elements: {
			reference: null,
			floating: null,
			...t.elements
		}
	}), i = t.rootContext || r, a = i.elements, [o, s] = e.useState(null), [c, l] = e.useState(null), u = a?.domReference || o, d = e.useRef(null), f = Eu();
	mu(() => {
		u && (d.current = u);
	}, [u]);
	let p = nu({
		...t,
		elements: {
			...a,
			...c && { reference: c }
		}
	}), m = e.useCallback((e) => {
		let t = dc(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			contextElement: e
		} : e;
		l(t), p.refs.setReference(t);
	}, [p.refs]), h = e.useCallback((e) => {
		(dc(e) || e === null) && (d.current = e, s(e)), (dc(p.refs.reference.current) || p.refs.reference.current === null || e !== null && !dc(e)) && p.refs.setReference(e);
	}, [p.refs]), g = e.useMemo(() => ({
		...p.refs,
		setReference: h,
		setPositionReference: m,
		domReference: d
	}), [
		p.refs,
		h,
		m
	]), _ = e.useMemo(() => ({
		...p.elements,
		domReference: u
	}), [p.elements, u]), v = e.useMemo(() => ({
		...p,
		...i,
		refs: g,
		elements: _,
		nodeId: n
	}), [
		p,
		g,
		_,
		n,
		i
	]);
	return mu(() => {
		i.dataRef.current.floatingContext = v;
		let e = f?.nodesRef.current.find((e) => e.id === n);
		e && (e.context = v);
	}), e.useMemo(() => ({
		...p,
		context: v,
		refs: g,
		elements: _
	}), [
		p,
		g,
		_,
		v
	]);
}
var Au = "active", ju = "selected";
function Mu(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = n === "item", a = e;
	if (i && e) {
		let { [Au]: t, [ju]: n, ...r } = e;
		a = r;
	}
	return {
		...n === "floating" && {
			tabIndex: -1,
			[Du]: ""
		},
		...a,
		...t.map((t) => {
			let r = t ? t[n] : null;
			return typeof r == "function" ? e ? r(e) : null : r;
		}).concat(e).reduce((e, t) => (t && Object.entries(t).forEach((t) => {
			let [n, a] = t;
			if (!(i && [Au, ju].includes(n))) if (n.indexOf("on") === 0) {
				if (r.has(n) || r.set(n, []), typeof a == "function") {
					var o;
					(o = r.get(n)) == null || o.push(a), e[n] = function() {
						var e = [...arguments];
						return r.get(n)?.map((t) => t(...e)).find((e) => e !== void 0);
					};
				}
			} else e[n] = a;
		}), e), {})
	};
}
function Nu(t) {
	t === void 0 && (t = []);
	let n = t.map((e) => e?.reference), r = t.map((e) => e?.floating), i = t.map((e) => e?.item), a = e.useCallback((e) => Mu(e, t, "reference"), n), o = e.useCallback((e) => Mu(e, t, "floating"), r), s = e.useCallback((e) => Mu(e, t, "item"), i);
	return e.useMemo(() => ({
		getReferenceProps: a,
		getFloatingProps: o,
		getItemProps: s
	}), [
		a,
		o,
		s
	]);
}
function Pu(e, t) {
	return {
		...e,
		rects: {
			...e.rects,
			floating: {
				...e.rects.floating,
				height: t
			}
		}
	};
}
var Fu = (e) => ({
	name: "inner",
	options: e,
	async fn(t) {
		let { listRef: n, overflowRef: r, onFallbackChange: i, offset: a = 0, index: o = 0, minItemsVisible: s = 4, referenceOverflowThreshold: c = 0, scrollRef: l, ...u } = zc(e, t), { rects: d, elements: { floating: f } } = t, p = n.current[o], m = l?.current || f, h = f.clientTop || m.clientTop, g = f.clientTop !== 0, _ = m.clientTop !== 0, v = f === m;
		if (!p) return {};
		let y = {
			...t,
			...await ru(-p.offsetTop - f.clientTop - d.reference.height / 2 - p.offsetHeight / 2 - a).fn(t)
		}, b = await Gl(Pu(y, m.scrollHeight + h + f.clientTop), u), x = await Gl(y, {
			...u,
			elementContext: "reference"
		}), S = Nc(0, b.top), C = y.y + S, w = (m.scrollHeight > m.clientHeight ? (e) => e : Pc)(Nc(0, m.scrollHeight + (g && v || _ ? h * 2 : 0) - S - Nc(0, b.bottom)));
		if (m.style.maxHeight = w + "px", m.scrollTop = S, i) {
			let e = m.offsetHeight < p.offsetHeight * Mc(s, n.current.length) - 1 || x.top >= -c || x.bottom >= -c;
			T.flushSync(() => i(e));
		}
		return r && (r.current = await Gl(Pu({
			...y,
			y: C
		}, m.offsetHeight + h + f.clientTop), u)), { y: C };
	}
});
function Iu(t, n) {
	let { open: r, elements: i } = t, { enabled: a = !0, overflowRef: o, scrollRef: s, onChange: c } = n, l = lu(c), u = e.useRef(!1), d = e.useRef(null), f = e.useRef(null);
	e.useEffect(() => {
		if (!a) return;
		function e(e) {
			if (e.ctrlKey || !t || o.current == null) return;
			let n = e.deltaY, r = o.current.top >= -.5, i = o.current.bottom >= -.5, a = t.scrollHeight - t.clientHeight, s = n < 0 ? -1 : 1, c = n < 0 ? "max" : "min";
			t.scrollHeight <= t.clientHeight || (!r && n > 0 || !i && n < 0 ? (e.preventDefault(), T.flushSync(() => {
				l((e) => e + Math[c](n, a * s));
			})) : /firefox/i.test(jc()) && (t.scrollTop += n));
		}
		let t = s?.current || i.floating;
		if (r && t) return t.addEventListener("wheel", e), requestAnimationFrame(() => {
			d.current = t.scrollTop, o.current != null && (f.current = { ...o.current });
		}), () => {
			d.current = null, f.current = null, t.removeEventListener("wheel", e);
		};
	}, [
		a,
		r,
		i.floating,
		o,
		s,
		l
	]);
	let p = e.useMemo(() => ({
		onKeyDown() {
			u.current = !0;
		},
		onWheel() {
			u.current = !1;
		},
		onPointerMove() {
			u.current = !1;
		},
		onScroll() {
			let e = s?.current || i.floating;
			if (!(!o.current || !e || !u.current)) {
				if (d.current !== null) {
					let t = e.scrollTop - d.current;
					(o.current.bottom < -.5 && t < -1 || o.current.top < -.5 && t > 1) && T.flushSync(() => l((e) => e + t));
				}
				requestAnimationFrame(() => {
					d.current = e.scrollTop;
				});
			}
		}
	}), [
		i.floating,
		l,
		o,
		s
	]);
	return e.useMemo(() => a ? { floating: p } : {}, [a, p]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/internal/floating.js
var Lu = i({
	styles: void 0,
	setReference: () => {},
	setFloating: () => {},
	getReferenceProps: () => ({}),
	getFloatingProps: () => ({}),
	slot: {}
});
Lu.displayName = "FloatingContext";
var Ru = i(null);
Ru.displayName = "PlacementContext";
function zu(e) {
	return _(() => e ? typeof e == "string" ? { to: e } : e : null, [e]);
}
function Bu() {
	return u(Lu).setReference;
}
function Vu() {
	return u(Lu).getReferenceProps;
}
function Hu() {
	let { getFloatingProps: e, slot: t } = u(Lu);
	return l((...n) => Object.assign({}, e(...n), { "data-anchor": t.anchor }), [e, t]);
}
function Uu(e = null) {
	e === !1 && (e = null), typeof e == "string" && (e = { to: e });
	let t = u(Ru), n = _(() => e, [JSON.stringify(e, (e, t) => t?.outerHTML ?? t)]);
	q(() => {
		t?.(n ?? null);
	}, [t, n]);
	let r = u(Lu);
	return _(() => [r.setFloating, e ? r.styles : {}], [
		r.setFloating,
		e,
		r.styles
	]);
}
var Wu = 4;
function Gu({ children: t, enabled: n = !0 }) {
	let [r, i] = b(null), [a, o] = b(0), s = y(null), [c, l] = b(null);
	Ku(c);
	let u = n && r !== null && c !== null, { to: d = "bottom", gap: f = 0, offset: p = 0, padding: m = 0, inner: h } = qu(r, c), [g, v = "center"] = d.split(" ");
	q(() => {
		u && o(0);
	}, [u]);
	let { refs: x, floatingStyles: S, context: C } = ku({
		open: u,
		placement: g === "selection" ? v === "center" ? "bottom" : `bottom-${v}` : v === "center" ? `${g}` : `${g}-${v}`,
		strategy: "absolute",
		transform: !1,
		middleware: [
			ru({
				mainAxis: g === "selection" ? 0 : f,
				crossAxis: p
			}),
			iu({ padding: m }),
			g !== "selection" && au({ padding: m }),
			g === "selection" && h ? Fu({
				...h,
				padding: m,
				overflowRef: s,
				offset: a,
				minItemsVisible: Wu,
				referenceOverflowThreshold: m,
				onFallbackChange(e) {
					if (!e) return;
					let t = C.elements.floating;
					if (!t) return;
					let n = parseFloat(getComputedStyle(t).scrollPaddingBottom) || 0, r = Math.min(Wu, t.childElementCount), i = 0, a = 0;
					for (let e of C.elements.floating?.childNodes ?? []) if (Ha(e)) {
						let o = e.offsetTop, s = o + e.clientHeight + n, c = t.scrollTop, l = c + t.clientHeight;
						if (o >= c && s <= l) r--;
						else {
							a = Math.max(0, Math.min(s, l) - Math.max(o, c)), i = e.clientHeight;
							break;
						}
					}
					r >= 1 && o((e) => {
						let t = i * r - a + n;
						return e >= t ? e : t;
					});
				}
			}) : null,
			ou({
				padding: m,
				apply({ availableWidth: e, availableHeight: t, elements: n }) {
					Object.assign(n.floating.style, {
						overflow: "auto",
						maxWidth: `${e}px`,
						maxHeight: `min(var(--anchor-max-height, 100vh), ${t}px)`
					});
				}
			})
		].filter(Boolean),
		whileElementsMounted: Wl
	}), [w = g, T = v] = C.placement.split("-");
	g === "selection" && (w = "selection");
	let E = _(() => ({ anchor: [w, T].filter(Boolean).join(" ") }), [w, T]), { getReferenceProps: D, getFloatingProps: O } = Nu([Iu(C, {
		overflowRef: s,
		onChange: o
	})]), k = J((e) => {
		l(e), x.setFloating(e);
	});
	return e.createElement(Ru.Provider, { value: i }, e.createElement(Lu.Provider, { value: {
		setFloating: k,
		setReference: x.setReference,
		styles: S,
		getReferenceProps: D,
		getFloatingProps: O,
		slot: E
	} }, t));
}
function Ku(e) {
	q(() => {
		if (!e) return;
		let t = new MutationObserver(() => {
			let t = window.getComputedStyle(e).maxHeight, n = parseFloat(t);
			if (isNaN(n)) return;
			let r = parseInt(t);
			isNaN(r) || n !== r && (e.style.maxHeight = `${Math.ceil(n)}px`);
		});
		return t.observe(e, {
			attributes: !0,
			attributeFilter: ["style"]
		}), () => {
			t.disconnect();
		};
	}, [e]);
}
function qu(e, t) {
	let n = Ju(e?.gap ?? "var(--anchor-gap, 0)", t), r = Ju(e?.offset ?? "var(--anchor-offset, 0)", t), i = Ju(e?.padding ?? "var(--anchor-padding, 0)", t);
	return {
		...e,
		gap: n,
		offset: r,
		padding: i
	};
}
function Ju(e, t, n = void 0) {
	let r = $i(), i = J((e, t) => {
		if (e == null) return [n, null];
		if (typeof e == "number") return [e, null];
		if (typeof e == "string") {
			if (!t) return [n, null];
			let i = Xu(e, t);
			return [i, (n) => {
				let a = Yu(e);
				{
					let o = a.map((e) => window.getComputedStyle(t).getPropertyValue(e));
					r.requestAnimationFrame(function s() {
						r.nextFrame(s);
						let c = !1;
						for (let [e, n] of a.entries()) {
							let r = window.getComputedStyle(t).getPropertyValue(n);
							if (o[e] !== r) {
								o[e] = r, c = !0;
								break;
							}
						}
						if (!c) return;
						let l = Xu(e, t);
						i !== l && (n(l), i = l);
					});
				}
				return r.dispose;
			}];
		}
		return [n, null];
	}), a = _(() => i(e, t)[0], [e, t]), [o = a, s] = b();
	return q(() => {
		let [n, r] = i(e, t);
		if (s(n), r) return r(s);
	}, [e, t]), o;
}
function Yu(e) {
	let t = /var\((.*)\)/.exec(e);
	if (t) {
		let e = t[1].indexOf(",");
		if (e === -1) return [t[1]];
		let n = t[1].slice(0, e).trim(), r = t[1].slice(e + 1).trim();
		return r ? [n, ...Yu(r)] : [n];
	}
	return [];
}
function Xu(e, t) {
	let n = document.createElement("div");
	t.appendChild(n), n.style.setProperty("margin-top", "0px", "important"), n.style.setProperty("margin-top", e, "important");
	let r = parseFloat(window.getComputedStyle(n).marginTop) || 0;
	return t.removeChild(n), r;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/internal/frozen.js
function Zu({ children: e, freeze: n }, i) {
	let a = Qu(n, e);
	return c(a) ? r(a, { ref: i }) : t.createElement(t.Fragment, null, a);
}
t.forwardRef(Zu);
function Qu(e, t) {
	let [n, r] = b(t);
	return !e && n !== t && r(t), e ? n : t;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/internal/open-closed.js
var $u = i(null);
$u.displayName = "OpenClosedContext";
var ed = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(ed || {});
function td() {
	return u($u);
}
function nd({ value: e, children: n }) {
	return t.createElement($u.Provider, { value: e }, n);
}
function rd({ children: e }) {
	return t.createElement($u.Provider, { value: null }, e);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/document-ready.js
function id(e) {
	function t() {
		document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
	}
	typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/active-element-history.js
var ad = [];
id(() => {
	function e(e) {
		if (!Ua(e.target) || e.target === document.body || ad[0] === e.target) return;
		let t = e.target;
		t = t.closest(os), ad.unshift(t ?? e.target), ad = ad.filter((e) => e != null && e.isConnected), ad.splice(10);
	}
	window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/utils/calculate-active-index.js
function od(e) {
	throw Error("Unexpected object: " + e);
}
var $ = ((e) => (e[e.First = 0] = "First", e[e.Previous = 1] = "Previous", e[e.Next = 2] = "Next", e[e.Last = 3] = "Last", e[e.Specific = 4] = "Specific", e[e.Nothing = 5] = "Nothing", e))($ || {});
function sd(e, t) {
	let n = t.resolveItems();
	if (n.length <= 0) return null;
	let r = t.resolveActiveIndex(), i = r ?? -1;
	switch (e.focus) {
		case 0:
			for (let e = 0; e < n.length; ++e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 1:
			i === -1 && (i = n.length);
			for (let e = i - 1; e >= 0; --e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 2:
			for (let e = i + 1; e < n.length; ++e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 3:
			for (let e = n.length - 1; e >= 0; --e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 4:
			for (let r = 0; r < n.length; ++r) if (t.resolveId(n[r], r, n) === e.id) return r;
			return r;
		case 5: return null;
		default: od(e);
	}
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-on-unmount.js
function cd(e) {
	let t = J(e), n = y(!1);
	f(() => (n.current = !1, () => {
		n.current = !0, Zi(() => {
			n.current && t();
		});
	}), [t]);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js
function ld() {
	let t = typeof document > "u";
	return "useSyncExternalStore" in e && ((e) => e.useSyncExternalStore)(e)(() => () => {}, () => !1, () => !t);
}
function ud() {
	let t = ld(), [n, r] = e.useState(Ki.isHandoffComplete);
	return n && Ki.isHandoffComplete === !1 && r(!1), e.useEffect(() => {
		n !== !0 && r(!0);
	}, [n]), e.useEffect(() => Ki.handoff(), []), !t && n;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/internal/portal-force-root.js
var dd = i(!1);
function fd() {
	return u(dd);
}
function pd(e) {
	return t.createElement(dd.Provider, { value: e.force }, e.children);
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/portal/portal.js
function md(e) {
	let t = fd(), n = u(yd), [r, i] = b(() => {
		if (!t && n !== null) return n.current ?? null;
		if (Ki.isServer) return null;
		let r = e?.getElementById("headlessui-portal-root");
		if (r) return r;
		if (e === null) return null;
		let i = e.createElement("div");
		return i.setAttribute("id", "headlessui-portal-root"), e.body.appendChild(i);
	});
	return f(() => {
		r !== null && (e != null && e.body.contains(r) || e == null || e.body.appendChild(r));
	}, [r, e]), f(() => {
		t || n !== null && i(n.current);
	}, [
		n,
		i,
		t
	]), r;
}
var hd = n, gd = X(function(e, n) {
	let { ownerDocument: r = null, ...i } = e, a = y(null), o = Z(eo((e) => {
		a.current = e;
	}), n), s = As(a.current), c = md(r ?? s), l = u(xd), d = $i(), f = ud(), p = Y();
	return cd(() => {
		var e;
		c && c.childNodes.length <= 0 && ((e = c.parentElement) == null || e.removeChild(c));
	}), !c || !f ? null : E(t.createElement("div", {
		"data-headlessui-portal": "",
		ref: (e) => {
			d.dispose(), l && e && d.add(l.register(e));
		}
	}, p({
		ourProps: { ref: o },
		theirProps: i,
		slot: {},
		defaultTag: hd,
		name: "Portal"
	})), c);
});
function _d(e, n) {
	let r = Z(n), { enabled: i = !0, ownerDocument: a, ...o } = e, s = Y();
	return i ? t.createElement(gd, {
		...o,
		ownerDocument: a,
		ref: r
	}) : s({
		ourProps: { ref: r },
		theirProps: o,
		slot: {},
		defaultTag: hd,
		name: "Portal"
	});
}
var vd = n, yd = i(null);
function bd(e, n) {
	let { target: r, ...i } = e, a = { ref: Z(n) }, o = Y();
	return t.createElement(yd.Provider, { value: r }, o({
		ourProps: a,
		theirProps: i,
		defaultTag: vd,
		name: "Popover.Group"
	}));
}
var xd = i(null);
function Sd() {
	let e = u(xd), n = y([]), r = J((t) => (n.current.push(t), e && e.register(t), () => i(t))), i = J((t) => {
		let r = n.current.indexOf(t);
		r !== -1 && n.current.splice(r, 1), e && e.unregister(t);
	}), a = _(() => ({
		register: r,
		unregister: i,
		portals: n
	}), [
		r,
		i,
		n
	]);
	return [n, _(() => function({ children: e }) {
		return t.createElement(xd.Provider, { value: a }, e);
	}, [a])];
}
var Cd = X(_d), wd = X(bd), Td = Object.assign(Cd, { Group: wd }), Ed = {
	Idle: { kind: "Idle" },
	Tracked: (e) => ({
		kind: "Tracked",
		position: e
	}),
	Moved: { kind: "Moved" }
};
function Dd(e) {
	let t = e.getBoundingClientRect();
	return `${t.x},${t.y}`;
}
function Od(e, t, n) {
	let r = Qi();
	if (t.kind === "Tracked") {
		let i = function() {
			a !== Dd(e) && (r.dispose(), n());
		}, { position: a } = t, o = new ResizeObserver(i);
		o.observe(e), r.add(() => o.disconnect()), r.addEventListener(window, "scroll", i, { passive: !0 }), r.addEventListener(window, "resize", i);
	}
	return () => r.dispose();
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-escape.js
function kd(e, t = typeof document < "u" ? document.defaultView : null, n) {
	let r = $o(e, "escape");
	Ls(t, "keydown", (e) => {
		r && (e.defaultPrevented || e.key === Q.Escape && n(e));
	});
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-is-touch-device.js
function Ad() {
	let [e] = b(() => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(pointer: coarse)") : null), [t, n] = b(e?.matches ?? !1);
	return q(() => {
		if (!e) return;
		function t(e) {
			n(e.matches);
		}
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [e]), t;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-root-containers.js
function jd({ defaultContainers: e = [], portals: t, mainTreeNode: n } = {}) {
	let r = J(() => {
		let r = qi(n), i = [];
		for (let t of e) t !== null && (Va(t) ? i.push(t) : "current" in t && Va(t.current) && i.push(t.current));
		if (t != null && t.current) for (let e of t.current) i.push(e);
		for (let e of r?.querySelectorAll("html > *, body > *") ?? []) e !== document.body && e !== document.head && Va(e) && e.id !== "headlessui-portal-root" && (n && (e.contains(n) || e.contains(n?.getRootNode()?.host)) || i.some((t) => e.contains(t)) || i.push(e));
		return i;
	});
	return {
		resolveContainers: r,
		contains: J((e) => r().some((t) => t.contains(e)))
	};
}
var Md = i(null);
function Nd({ children: e, node: n }) {
	let [r, i] = b(null), a = Pd(n ?? r);
	return t.createElement(Md.Provider, { value: a }, e, a === null && t.createElement(Na, {
		features: ja.Hidden,
		ref: (e) => {
			if (e) {
				for (let t of qi(e)?.querySelectorAll("html > *, body > *") ?? []) if (t !== document.body && t !== document.head && Va(t) && t != null && t.contains(e)) {
					i(t);
					break;
				}
			}
		}
	}));
}
function Pd(e = null) {
	return u(Md) ?? e;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-is-mounted.js
function Fd() {
	let e = y(!1);
	return q(() => (e.current = !0, () => {
		e.current = !1;
	}), []), e;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-tab-direction.js
var Id = ((e) => (e[e.Forwards = 0] = "Forwards", e[e.Backwards = 1] = "Backwards", e))(Id || {});
function Ld() {
	let e = y(0);
	return Ds(!0, "keydown", (t) => {
		t.key === "Tab" && (e.current = +!!t.shiftKey);
	}, !0), e;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js
function Rd(e) {
	if (!e) return /* @__PURE__ */ new Set();
	if (typeof e == "function") return new Set(e());
	let t = /* @__PURE__ */ new Set();
	for (let n of e.current) Va(n.current) && t.add(n.current);
	return t;
}
var zd = "div", Bd = ((e) => (e[e.None = 0] = "None", e[e.InitialFocus = 1] = "InitialFocus", e[e.TabLock = 2] = "TabLock", e[e.FocusLock = 4] = "FocusLock", e[e.RestoreFocus = 8] = "RestoreFocus", e[e.AutoFocus = 16] = "AutoFocus", e))(Bd || {});
function Vd(e, n) {
	let r = y(null), i = Z(r, n), { initialFocus: a, initialFocusFallback: o, containers: s, features: c = 15, ...l } = e;
	ud() || (c = 0);
	let u = As(r.current);
	Gd(c, { ownerDocument: u });
	let d = Kd(c, {
		ownerDocument: u,
		container: r,
		initialFocus: a,
		initialFocusFallback: o
	});
	qd(c, {
		ownerDocument: u,
		container: r,
		containers: s,
		previousActiveElement: d
	});
	let f = Ld(), p = J((e) => {
		if (!Ha(r.current)) return;
		let t = r.current;
		((e) => e())(() => {
			ca(f.current, {
				[Id.Forwards]: () => {
					Ss(t, cs.First, { skipElements: [e.relatedTarget, o] });
				},
				[Id.Backwards]: () => {
					Ss(t, cs.Last, { skipElements: [e.relatedTarget, o] });
				}
			});
		});
	}), m = $o(!!(c & 2), "focus-trap#tab-lock"), h = $i(), g = y(!1), _ = {
		ref: i,
		onKeyDown(e) {
			e.key == "Tab" && (g.current = !0, h.requestAnimationFrame(() => {
				g.current = !1;
			}));
		},
		onBlur(e) {
			if (!(c & 4)) return;
			let t = Rd(s);
			Ha(r.current) && t.add(r.current);
			let n = e.relatedTarget;
			Ua(n) && n.dataset.headlessuiFocusGuard !== "true" && (Jd(t, n) || (g.current ? Ss(r.current, ca(f.current, {
				[Id.Forwards]: () => cs.Next,
				[Id.Backwards]: () => cs.Previous
			}) | cs.WrapAround, { relativeTo: e.target }) : Ua(e.target) && _s(e.target)));
		}
	}, v = Y();
	return t.createElement(t.Fragment, null, m && t.createElement(Na, {
		as: "button",
		type: "button",
		"data-headlessui-focus-guard": !0,
		onFocus: p,
		features: ja.Focusable
	}), v({
		ourProps: _,
		theirProps: l,
		defaultTag: zd,
		name: "FocusTrap"
	}), m && t.createElement(Na, {
		as: "button",
		type: "button",
		"data-headlessui-focus-guard": !0,
		onFocus: p,
		features: ja.Focusable
	}));
}
var Hd = X(Vd), Ud = Object.assign(Hd, { features: Bd });
function Wd(e = !0) {
	let t = y(ad.slice());
	return ac(([e], [n]) => {
		n === !0 && e === !1 && Zi(() => {
			t.current.splice(0);
		}), n === !1 && e === !0 && (t.current = ad.slice());
	}, [
		e,
		ad,
		t
	]), J(() => t.current.find((e) => e != null && e.isConnected) ?? null);
}
function Gd(e, { ownerDocument: t }) {
	let n = !!(e & 8), r = Wd(n);
	ac(() => {
		n || Xi(t?.body) && _s(r());
	}, [n]), cd(() => {
		n && _s(r());
	});
}
function Kd(e, { ownerDocument: t, container: n, initialFocus: r, initialFocusFallback: i }) {
	let a = y(null), o = $o(!!(e & 1), "focus-trap#initial-focus"), s = Fd();
	return ac(() => {
		if (e === 0) return;
		if (!o) {
			i != null && i.current && _s(i.current);
			return;
		}
		let c = n.current;
		c && Zi(() => {
			if (!s.current) return;
			let n = t?.activeElement;
			if (r != null && r.current) {
				if (r?.current === n) {
					a.current = n;
					return;
				}
			} else if (c.contains(n)) {
				a.current = n;
				return;
			}
			if (r != null && r.current) _s(r.current);
			else {
				if (e & 16) {
					if (Ss(c, cs.First | cs.AutoFocus) !== ls.Error) return;
				} else if (Ss(c, cs.First) !== ls.Error) return;
				if (i != null && i.current && (_s(i.current), t?.activeElement === i.current)) return;
				console.warn("There are no focusable elements inside the <FocusTrap />");
			}
			a.current = t?.activeElement;
		});
	}, [
		i,
		o,
		e
	]), a;
}
function qd(e, { ownerDocument: t, container: n, containers: r, previousActiveElement: i }) {
	let a = Fd(), o = !!(e & 4);
	Ls(t?.defaultView, "focus", (e) => {
		if (!o || !a.current) return;
		let t = Rd(r);
		Ha(n.current) && t.add(n.current);
		let s = i.current;
		if (!s) return;
		let c = e.target;
		Ha(c) ? Jd(t, c) ? (i.current = c, _s(c)) : (e.preventDefault(), e.stopPropagation(), _s(s)) : _s(i.current);
	}, !0);
}
function Jd(e, t) {
	for (let n of e) if (n.contains(t)) return !0;
	return !1;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/transition/transition.js
function Yd(e) {
	return !!(e.enter || e.enterFrom || e.enterTo || e.leave || e.leaveFrom || e.leaveTo) || !xa(e.as ?? rf) || t.Children.count(e.children) === 1;
}
var Xd = i(null);
Xd.displayName = "TransitionContext";
var Zd = ((e) => (e.Visible = "visible", e.Hidden = "hidden", e))(Zd || {});
function Qd() {
	let e = u(Xd);
	if (e === null) throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
	return e;
}
function $d() {
	let e = u(ef);
	if (e === null) throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
	return e;
}
var ef = i(null);
ef.displayName = "NestingContext";
function tf(e) {
	return "children" in e ? tf(e.children) : e.current.filter(({ el: e }) => e.current !== null).filter(({ state: e }) => e === "visible").length > 0;
}
function nf(e, t) {
	let n = ea(e), r = y([]), i = Fd(), a = $i(), o = J((e, t = ua.Hidden) => {
		let o = r.current.findIndex(({ el: t }) => t === e);
		o !== -1 && (ca(t, {
			[ua.Unmount]() {
				r.current.splice(o, 1);
			},
			[ua.Hidden]() {
				r.current[o].state = "hidden";
			}
		}), a.microTask(() => {
			var e;
			!tf(r) && i.current && ((e = n.current) == null || e.call(n));
		}));
	}), s = J((e) => {
		let t = r.current.find(({ el: t }) => t === e);
		return t ? t.state !== "visible" && (t.state = "visible") : r.current.push({
			el: e,
			state: "visible"
		}), () => o(e, ua.Unmount);
	}), c = y([]), l = y(Promise.resolve()), u = y({
		enter: [],
		leave: []
	}), d = J((e, n, r) => {
		c.current.splice(0), t && (t.chains.current[n] = t.chains.current[n].filter(([t]) => t !== e)), t?.chains.current[n].push([e, new Promise((e) => {
			c.current.push(e);
		})]), t?.chains.current[n].push([e, new Promise((e) => {
			Promise.all(u.current[n].map(([e, t]) => t)).then(() => e());
		})]), n === "enter" ? l.current = l.current.then(() => t?.wait.current).then(() => r(n)) : r(n);
	}), f = J((e, t, n) => {
		Promise.all(u.current[t].splice(0).map(([e, t]) => t)).then(() => {
			var e;
			(e = c.current.shift()) == null || e();
		}).then(() => n(t));
	});
	return _(() => ({
		children: r,
		register: s,
		unregister: o,
		onStart: d,
		onStop: f,
		wait: l,
		chains: u
	}), [
		s,
		o,
		r,
		d,
		f,
		u,
		l
	]);
}
var rf = n, af = la.RenderStrategy;
function of(e, n) {
	var r;
	let { transition: i = !0, beforeEnter: a, afterEnter: o, beforeLeave: s, afterLeave: c, enter: l, enterFrom: u, enterTo: d, entered: p, leave: m, leaveFrom: h, leaveTo: g, ..._ } = e, [v, x] = b(null), S = y(null), C = Yd(e), w = Z(...C ? [
		S,
		n,
		x
	] : n === null ? [] : [n]), T = (r = _.unmount) == null || r ? ua.Unmount : ua.Hidden, { show: E, appear: D, initial: O } = Qd(), [k, A] = b(E ? "visible" : "hidden"), j = $d(), { register: M, unregister: N } = j;
	q(() => M(S), [M, S]), q(() => {
		if (T === ua.Hidden && S.current) {
			if (E && k !== "visible") {
				A("visible");
				return;
			}
			return ca(k, {
				hidden: () => N(S),
				visible: () => M(S)
			});
		}
	}, [
		k,
		S,
		M,
		N,
		E,
		T
	]);
	let P = ud();
	q(() => {
		if (C && P && k === "visible" && S.current === null) throw Error("Did you forget to passthrough the `ref` to the actual DOM node?");
	}, [
		S,
		k,
		P,
		C
	]);
	let F = O && !D, I = D && E && O, L = y(!1), R = nf(() => {
		L.current || (A("hidden"), N(S));
	}, j), ee = J((e) => {
		L.current = !0;
		let t = e ? "enter" : "leave";
		R.onStart(S, t, (e) => {
			e === "enter" ? a?.() : e === "leave" && s?.();
		});
	}), z = J((e) => {
		let t = e ? "enter" : "leave";
		L.current = !1, R.onStop(S, t, (e) => {
			e === "enter" ? o?.() : e === "leave" && c?.();
		}), t === "leave" && !tf(R) && (A("hidden"), N(S));
	});
	f(() => {
		C && i || (ee(E), z(E));
	}, [
		E,
		C,
		i
	]);
	let [, B] = $s(!(!i || !C || !P || F), v, E, {
		start: ee,
		end: z
	}), V = _a({
		ref: w,
		className: sa(_.className, I && l, I && u, B.enter && l, B.enter && B.closed && u, B.enter && !B.closed && d, B.leave && m, B.leave && !B.closed && h, B.leave && B.closed && g, !B.transition && E && p)?.trim() || void 0,
		...Qs(B)
	}), te = 0;
	k === "visible" && (te |= ed.Open), k === "hidden" && (te |= ed.Closed), E && k === "hidden" && (te |= ed.Opening), !E && k === "visible" && (te |= ed.Closing);
	let H = Y();
	return t.createElement(ef.Provider, { value: R }, t.createElement(nd, { value: te }, H({
		ourProps: V,
		theirProps: _,
		defaultTag: rf,
		features: af,
		visible: k === "visible",
		name: "Transition.Child"
	})));
}
function sf(e, r) {
	let { show: i, appear: a = !1, unmount: o = !0, ...s } = e, c = y(null), l = Z(...Yd(e) ? [c, r] : r === null ? [] : [r]);
	ud();
	let u = td();
	if (i === void 0 && u !== null && (i = (u & ed.Open) === ed.Open), i === void 0) throw Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");
	let [d, f] = b(i ? "visible" : "hidden"), p = nf(() => {
		i || f("hidden");
	}), [m, h] = b(!0), g = y([i]);
	q(() => {
		m !== !1 && g.current[g.current.length - 1] !== i && (g.current.push(i), h(!1));
	}, [g, i]);
	let v = _(() => ({
		show: i,
		appear: a,
		initial: m
	}), [
		i,
		a,
		m
	]);
	q(() => {
		i ? f("visible") : !tf(p) && c.current !== null && f("hidden");
	}, [i, p]);
	let x = { unmount: o }, S = J(() => {
		var t;
		m && h(!1), (t = e.beforeEnter) == null || t.call(e);
	}), C = J(() => {
		var t;
		m && h(!1), (t = e.beforeLeave) == null || t.call(e);
	}), w = Y();
	return t.createElement(ef.Provider, { value: p }, t.createElement(Xd.Provider, { value: v }, w({
		ourProps: {
			...x,
			as: n,
			children: t.createElement(uf, {
				ref: l,
				...x,
				...s,
				beforeEnter: S,
				beforeLeave: C
			})
		},
		theirProps: {},
		defaultTag: n,
		features: af,
		visible: d === "visible",
		name: "Transition"
	})));
}
function cf(e, n) {
	let r = u(Xd) !== null, i = td() !== null;
	return t.createElement(t.Fragment, null, !r && i ? t.createElement(lf, {
		ref: n,
		...e
	}) : t.createElement(uf, {
		ref: n,
		...e
	}));
}
var lf = X(sf), uf = X(of), df = X(cf), ff = Object.assign(lf, {
	Child: df,
	Root: lf
}), pf = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(pf || {}), mf = ((e) => (e[e.SetTitleId = 0] = "SetTitleId", e))(mf || {}), hf = { 0(e, t) {
	return e.titleId === t.id ? e : {
		...e,
		titleId: t.id
	};
} }, gf = i(null);
gf.displayName = "DialogContext";
function _f(e) {
	let t = u(gf);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Dialog /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, _f), t;
	}
	return t;
}
function vf(e, t) {
	return ca(t.type, hf, e, t);
}
var yf = X(function(e, n) {
	let r = m(), { id: i = `headlessui-dialog-${r}`, open: a, onClose: s, initialFocus: c, role: u = "dialog", autoFocus: d = !0, __demoMode: f = !1, unmount: p = !1, ...h } = e, g = y(!1);
	u = function() {
		return u === "dialog" || u === "alertdialog" ? u : (g.current || (g.current = !0, console.warn(`Invalid role [${u}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`)), "dialog");
	}();
	let b = td();
	a === void 0 && b !== null && (a = (b & ed.Open) === ed.Open);
	let x = y(null), S = Z(x, n), C = As(x.current), w = +!a, [T, E] = v(vf, {
		titleId: null,
		descriptionId: null,
		panelRef: o()
	}), D = J(() => s(!1)), O = J((e) => E({
		type: 0,
		id: e
	})), k = ud() ? w === 0 : !1, [A, j] = Sd(), M = { get current() {
		return T.panelRef.current ?? x.current;
	} }, N = Pd(), { resolveContainers: P } = jd({
		mainTreeNode: N,
		portals: A,
		defaultContainers: [M]
	}), F = b !== null && (b & ed.Closing) === ed.Closing;
	is(f || F ? !1 : k, {
		allowed: J(() => [x.current?.closest("[data-headlessui-portal]") ?? null]),
		disallowed: J(() => [N?.closest("body > *:not(#headlessui-portal-root)") ?? null])
	});
	let I = Jo.get(null);
	q(() => {
		if (k) return I.actions.push(i), () => I.actions.pop(i);
	}, [
		I,
		i,
		k
	]);
	let L = Zo(I, l((e) => I.selectors.isTop(e, i), [I, i]));
	ks(L, P, (e) => {
		e.preventDefault(), D();
	}), kd(L, C?.defaultView, (e) => {
		e.preventDefault(), e.stopPropagation(), document.activeElement && "blur" in document.activeElement && typeof document.activeElement.blur == "function" && document.activeElement.blur(), D();
	}), qs(f || F ? !1 : k, C, P), as(k, x, D);
	let [R, ee] = io(), z = _(() => [{
		dialogState: w,
		close: D,
		setTitleId: O,
		unmount: p
	}, T], [
		w,
		D,
		O,
		p,
		T
	]), B = ia({ open: w === 0 }), V = {
		ref: S,
		id: i,
		role: u,
		tabIndex: -1,
		"aria-modal": f ? void 0 : w === 0 || void 0,
		"aria-labelledby": T.titleId,
		"aria-describedby": R,
		unmount: p
	}, te = !Ad(), H = Bd.None;
	k && !f && (H |= Bd.RestoreFocus, H |= Bd.TabLock, d && (H |= Bd.AutoFocus), te && (H |= Bd.InitialFocus));
	let U = Y();
	return t.createElement(rd, null, t.createElement(pd, { force: !0 }, t.createElement(Td, null, t.createElement(gf.Provider, { value: z }, t.createElement(wd, { target: x }, t.createElement(pd, { force: !1 }, t.createElement(ee, { slot: B }, t.createElement(j, null, t.createElement(Ud, {
		initialFocus: c,
		initialFocusFallback: x,
		containers: P,
		features: H
	}, t.createElement(yo, { value: D }, U({
		ourProps: V,
		theirProps: h,
		slot: B,
		defaultTag: bf,
		features: xf,
		visible: w === 0,
		name: "Dialog"
	})))))))))));
}), bf = "div", xf = la.RenderStrategy | la.Static;
function Sf(e, n) {
	let { transition: r = !1, open: i, ...a } = e, o = td(), s = e.hasOwnProperty("open") || o !== null, c = e.hasOwnProperty("onClose");
	if (!s && !c) throw Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");
	if (!s) throw Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");
	if (!c) throw Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");
	if (!o && typeof e.open != "boolean") throw Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${e.open}`);
	if (typeof e.onClose != "function") throw Error(`You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${e.onClose}`);
	return (i !== void 0 || r) && !a.static ? t.createElement(Nd, null, t.createElement(ff, {
		show: i,
		transition: r,
		unmount: a.unmount
	}, t.createElement(yf, {
		ref: n,
		...a
	}))) : t.createElement(Nd, null, t.createElement(yf, {
		ref: n,
		open: i,
		...a
	}));
}
var Cf = "div";
function wf(e, r) {
	let i = m(), { id: a = `headlessui-dialog-panel-${i}`, transition: o = !1, ...s } = e, [{ dialogState: c, unmount: l }, u] = _f("Dialog.Panel"), d = Z(r, u.panelRef), f = ia({ open: c === 0 }), p = {
		ref: d,
		id: a,
		onClick: J((e) => {
			e.stopPropagation();
		})
	}, h = o ? df : n, g = o ? { unmount: l } : {}, _ = Y();
	return t.createElement(h, { ...g }, _({
		ourProps: p,
		theirProps: s,
		slot: f,
		defaultTag: Cf,
		name: "Dialog.Panel"
	}));
}
var Tf = "div";
function Ef(e, r) {
	let { transition: i = !1, ...a } = e, [{ dialogState: o, unmount: s }] = _f("Dialog.Backdrop"), c = ia({ open: o === 0 }), l = {
		ref: r,
		"aria-hidden": !0
	}, u = i ? df : n, d = i ? { unmount: s } : {}, f = Y();
	return t.createElement(u, { ...d }, f({
		ourProps: l,
		theirProps: a,
		slot: c,
		defaultTag: Tf,
		name: "Dialog.Backdrop"
	}));
}
var Df = "h2";
function Of(e, t) {
	let n = m(), { id: r = `headlessui-dialog-title-${n}`, ...i } = e, [{ dialogState: a, setTitleId: o }] = _f("Dialog.Title"), s = Z(t);
	f(() => (o(r), () => o(null)), [r, o]);
	let c = ia({ open: a === 0 }), l = {
		ref: s,
		id: r
	};
	return Y()({
		ourProps: l,
		theirProps: i,
		slot: c,
		defaultTag: Df,
		name: "Dialog.Title"
	});
}
var kf = X(Sf), Af = X(wf), jf = X(Ef), Mf = X(Of), Nf = Object.assign(kf, {
	Panel: Af,
	Title: Mf,
	Description: co
}), Pf = t.startTransition ?? function(e) {
	e();
}, Ff = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Ff || {}), If = ((e) => (e[e.ToggleDisclosure = 0] = "ToggleDisclosure", e[e.CloseDisclosure = 1] = "CloseDisclosure", e[e.SetButtonId = 2] = "SetButtonId", e[e.SetPanelId = 3] = "SetPanelId", e[e.SetButtonElement = 4] = "SetButtonElement", e[e.SetPanelElement = 5] = "SetPanelElement", e))(If || {}), Lf = {
	0: (e) => ({
		...e,
		disclosureState: ca(e.disclosureState, {
			0: 1,
			1: 0
		})
	}),
	1: (e) => e.disclosureState === 1 ? e : {
		...e,
		disclosureState: 1
	},
	2(e, t) {
		return e.buttonId === t.buttonId ? e : {
			...e,
			buttonId: t.buttonId
		};
	},
	3(e, t) {
		return e.panelId === t.panelId ? e : {
			...e,
			panelId: t.panelId
		};
	},
	4(e, t) {
		return e.buttonElement === t.element ? e : {
			...e,
			buttonElement: t.element
		};
	},
	5(e, t) {
		return e.panelElement === t.element ? e : {
			...e,
			panelElement: t.element
		};
	}
}, Rf = i(null);
Rf.displayName = "DisclosureContext";
function zf(e) {
	let t = u(Rf);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Disclosure /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, zf), t;
	}
	return t;
}
var Bf = i(null);
Bf.displayName = "DisclosureAPIContext";
function Vf(e) {
	let t = u(Bf);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Disclosure /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, Vf), t;
	}
	return t;
}
var Hf = i(null);
Hf.displayName = "DisclosurePanelContext";
function Uf() {
	return u(Hf);
}
function Wf(e, t) {
	return ca(t.type, Lf, e, t);
}
var Gf = n;
function Kf(e, n) {
	let { defaultOpen: r = !1, ...i } = e, a = y(null), o = Z(n, eo((e) => {
		a.current = e;
	}, e.as === void 0 || xa(e.as))), s = v(Wf, {
		disclosureState: +!r,
		buttonElement: null,
		panelElement: null,
		buttonId: null,
		panelId: null
	}), [{ disclosureState: c, buttonId: l }, u] = s, d = J((e) => {
		u({ type: 1 });
		let t = qi(a.current);
		!t || !l || (e ? Ua(e) ? e : "current" in e && Ua(e.current) ? e.current : t.getElementById(l) : t.getElementById(l))?.focus();
	}), f = _(() => ({ close: d }), [d]), p = ia({
		open: c === 0,
		close: d
	}), m = { ref: o }, h = Y();
	return t.createElement(Rf.Provider, { value: s }, t.createElement(Bf.Provider, { value: f }, t.createElement(yo, { value: d }, t.createElement(nd, { value: ca(c, {
		0: ed.Open,
		1: ed.Closed
	}) }, h({
		ourProps: m,
		theirProps: i,
		slot: p,
		defaultTag: Gf,
		name: "Disclosure"
	})))));
}
var qf = "button";
function Jf(e, t) {
	let n = m(), { id: r = `headlessui-disclosure-button-${n}`, disabled: i = !1, autoFocus: a = !1, ...o } = e, [s, c] = zf("Disclosure.Button"), l = Uf(), u = l !== null && l === s.panelId, d = Z(y(null), t, J((e) => {
		if (!u) return c({
			type: 4,
			element: e
		});
	}));
	f(() => {
		if (!u) return c({
			type: 2,
			buttonId: r
		}), () => {
			c({
				type: 2,
				buttonId: null
			});
		};
	}, [
		r,
		c,
		u
	]);
	let p = J((e) => {
		var t;
		if (u) {
			if (s.disclosureState === 1) return;
			switch (e.key) {
				case Q.Space:
				case Q.Enter:
					e.preventDefault(), e.stopPropagation(), c({ type: 0 }), (t = s.buttonElement) == null || t.focus();
					break;
			}
		} else switch (e.key) {
			case Q.Space:
			case Q.Enter:
				e.preventDefault(), e.stopPropagation(), c({ type: 0 });
				break;
		}
	}), h = J((e) => {
		switch (e.key) {
			case Q.Space:
				e.preventDefault();
				break;
		}
	}), g = J((e) => {
		var t;
		Za(e.currentTarget) || i || (u ? (c({ type: 0 }), (t = s.buttonElement) == null || t.focus()) : c({ type: 0 }));
	}), { isFocusVisible: _, focusProps: v } = Ii({ autoFocus: a }), { isHovered: b, hoverProps: x } = Hi({ isDisabled: i }), { pressed: S, pressProps: C } = ra({ disabled: i }), w = ia({
		open: s.disclosureState === 0,
		hover: b,
		active: S,
		disabled: i,
		focus: _,
		autofocus: a
	}), T = Rs(e, s.buttonElement), E = ga(u ? {
		ref: d,
		type: T,
		disabled: i || void 0,
		autoFocus: a,
		onKeyDown: p,
		onClick: g
	} : {
		ref: d,
		id: r,
		type: T,
		"aria-expanded": s.disclosureState === 0,
		"aria-controls": s.panelElement ? s.panelId : void 0,
		disabled: i || void 0,
		autoFocus: a,
		onKeyDown: p,
		onKeyUp: h,
		onClick: g
	}, v, x, C);
	return Y()({
		ourProps: E,
		theirProps: o,
		slot: w,
		defaultTag: qf,
		name: "Disclosure.Button"
	});
}
var Yf = "div", Xf = la.RenderStrategy | la.Static;
function Zf(e, n) {
	let r = m(), { id: i = `headlessui-disclosure-panel-${r}`, transition: a = !1, ...o } = e, [s, c] = zf("Disclosure.Panel"), { close: l } = Vf("Disclosure.Panel"), [u, d] = b(null), p = Z(n, J((e) => {
		Pf(() => c({
			type: 5,
			element: e
		}));
	}), d);
	f(() => (c({
		type: 3,
		panelId: i
	}), () => {
		c({
			type: 3,
			panelId: null
		});
	}), [i, c]);
	let h = td(), [g, _] = $s(a, u, h === null ? s.disclosureState === 0 : (h & ed.Open) === ed.Open), v = ia({
		open: s.disclosureState === 0,
		close: l
	}), y = {
		ref: p,
		id: i,
		...Qs(_)
	}, x = Y();
	return t.createElement(rd, null, t.createElement(Hf.Provider, { value: s.panelId }, x({
		ourProps: y,
		theirProps: o,
		slot: v,
		defaultTag: Yf,
		features: Xf,
		visible: g,
		name: "Disclosure.Panel"
	})));
}
var Qf = X(Kf), $f = X(Jf), ep = X(Zf), tp = Object.assign(Qf, {
	Button: $f,
	Panel: ep
}), np = /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;
function rp(e) {
	let t = e.innerText ?? "", n = e.cloneNode(!0);
	if (!Ha(n)) return t;
	let r = !1;
	for (let e of n.querySelectorAll("[hidden],[aria-hidden],[role=\"img\"]")) e.remove(), r = !0;
	let i = r ? n.innerText ?? "" : t;
	return np.test(i) && (i = i.replace(np, "")), i;
}
function ip(e) {
	let t = e.getAttribute("aria-label");
	if (typeof t == "string") return t.trim();
	let n = e.getAttribute("aria-labelledby");
	if (n) {
		let e = n.split(" ").map((e) => {
			let t = document.getElementById(e);
			if (t) {
				let e = t.getAttribute("aria-label");
				return typeof e == "string" ? e.trim() : rp(t).trim();
			}
			return null;
		}).filter(Boolean);
		if (e.length > 0) return e.join(", ");
	}
	return rp(e).trim();
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/hooks/use-text-value.js
function ap(e) {
	let t = y(""), n = y("");
	return J(() => {
		let r = e.current;
		if (!r) return "";
		let i = r.innerText;
		if (t.current === i) return n.current;
		let a = ip(r).trim().toLowerCase();
		return t.current = i, n.current = a, a;
	});
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/listbox/listbox-machine.js
var op = Object.defineProperty, sp = (e, t, n) => t in e ? op(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, cp = (e, t, n) => (sp(e, typeof t == "symbol" ? t : t + "", n), n), lp = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(lp || {}), up = ((e) => (e[e.Single = 0] = "Single", e[e.Multi = 1] = "Multi", e))(up || {}), dp = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Other = 1] = "Other", e))(dp || {}), fp = ((e) => (e[e.OpenListbox = 0] = "OpenListbox", e[e.CloseListbox = 1] = "CloseListbox", e[e.GoToOption = 2] = "GoToOption", e[e.Search = 3] = "Search", e[e.ClearSearch = 4] = "ClearSearch", e[e.SelectOption = 5] = "SelectOption", e[e.RegisterOptions = 6] = "RegisterOptions", e[e.UnregisterOptions = 7] = "UnregisterOptions", e[e.SetButtonElement = 8] = "SetButtonElement", e[e.SetOptionsElement = 9] = "SetOptionsElement", e[e.SortOptions = 10] = "SortOptions", e[e.MarkButtonAsMoved = 11] = "MarkButtonAsMoved", e))(fp || {});
function pp(e, t = (e) => e) {
	let n = e.activeOptionIndex === null ? null : e.options[e.activeOptionIndex], r = bs(t(e.options.slice()), (e) => e.dataRef.current.domRef.current), i = n ? r.indexOf(n) : null;
	return i === -1 && (i = null), {
		options: r,
		activeOptionIndex: i
	};
}
var mp = {
	1(e) {
		if (e.dataRef.current.disabled || e.listboxState === 1) return e;
		let t = e.buttonElement ? Ed.Tracked(Dd(e.buttonElement)) : e.buttonPositionState;
		return {
			...e,
			activeOptionIndex: null,
			pendingFocus: { focus: $.Nothing },
			listboxState: 1,
			__demoMode: !1,
			buttonPositionState: t
		};
	},
	0(e, t) {
		if (e.dataRef.current.disabled || e.listboxState === 0) return e;
		let n = e.activeOptionIndex, { isSelected: r } = e.dataRef.current, i = e.options.findIndex((e) => r(e.dataRef.current.value));
		return i !== -1 && (n = i), {
			...e,
			frozenValue: !1,
			pendingFocus: t.focus,
			listboxState: 0,
			activeOptionIndex: n,
			__demoMode: !1,
			buttonPositionState: Ed.Idle
		};
	},
	2(e, t) {
		if (e.dataRef.current.disabled || e.listboxState === 1) return e;
		let n = {
			...e,
			searchQuery: "",
			activationTrigger: t.trigger ?? 1,
			__demoMode: !1
		};
		if (t.focus === $.Nothing) return {
			...n,
			activeOptionIndex: null
		};
		if (t.focus === $.Specific) return {
			...n,
			activeOptionIndex: e.options.findIndex((e) => e.id === t.id)
		};
		if (t.focus === $.Previous) {
			let r = e.activeOptionIndex;
			if (r !== null) {
				let i = e.options[r].dataRef.current.domRef, a = sd(t, {
					resolveItems: () => e.options,
					resolveActiveIndex: () => e.activeOptionIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.options[a].dataRef.current.domRef;
					if (i.current?.previousElementSibling === t.current || t.current?.previousElementSibling === null) return {
						...n,
						activeOptionIndex: a
					};
				}
			}
		} else if (t.focus === $.Next) {
			let r = e.activeOptionIndex;
			if (r !== null) {
				let i = e.options[r].dataRef.current.domRef, a = sd(t, {
					resolveItems: () => e.options,
					resolveActiveIndex: () => e.activeOptionIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.options[a].dataRef.current.domRef;
					if (i.current?.nextElementSibling === t.current || t.current?.nextElementSibling === null) return {
						...n,
						activeOptionIndex: a
					};
				}
			}
		}
		let r = pp(e), i = sd(t, {
			resolveItems: () => r.options,
			resolveActiveIndex: () => r.activeOptionIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		});
		return {
			...n,
			...r,
			activeOptionIndex: i
		};
	},
	3: (e, t) => {
		if (e.dataRef.current.disabled || e.listboxState === 1) return e;
		let n = +(e.searchQuery === ""), r = e.searchQuery + t.value.toLowerCase(), i = (e.activeOptionIndex === null ? e.options : e.options.slice(e.activeOptionIndex + n).concat(e.options.slice(0, e.activeOptionIndex + n))).find((e) => !e.dataRef.current.disabled && e.dataRef.current.textValue?.startsWith(r)), a = i ? e.options.indexOf(i) : -1;
		return a === -1 || a === e.activeOptionIndex ? {
			...e,
			searchQuery: r
		} : {
			...e,
			searchQuery: r,
			activeOptionIndex: a,
			activationTrigger: 1
		};
	},
	4(e) {
		return e.dataRef.current.disabled || e.listboxState === 1 || e.searchQuery === "" ? e : {
			...e,
			searchQuery: ""
		};
	},
	5(e) {
		return e.dataRef.current.mode === 0 ? {
			...e,
			frozenValue: !0
		} : { ...e };
	},
	6: (e, t) => {
		let n = e.options.concat(t.options), r = e.activeOptionIndex;
		if (e.pendingFocus.focus !== $.Nothing && (r = sd(e.pendingFocus, {
			resolveItems: () => n,
			resolveActiveIndex: () => e.activeOptionIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		})), e.activeOptionIndex === null) {
			let { isSelected: t } = e.dataRef.current;
			if (t) {
				let e = n.findIndex((e) => t?.(e.dataRef.current.value));
				e !== -1 && (r = e);
			}
		}
		return {
			...e,
			options: n,
			activeOptionIndex: r,
			pendingFocus: { focus: $.Nothing },
			pendingShouldSort: !0
		};
	},
	7: (e, t) => {
		let n = e.options, r = [], i = new Set(t.options);
		for (let [e, t] of n.entries()) if (i.has(t.id) && (r.push(e), i.delete(t.id), i.size === 0)) break;
		if (r.length > 0) {
			n = n.slice();
			for (let e of r.reverse()) n.splice(e, 1);
		}
		return {
			...e,
			options: n,
			activationTrigger: 1
		};
	},
	8: (e, t) => e.buttonElement === t.element ? e : {
		...e,
		buttonElement: t.element
	},
	9: (e, t) => e.optionsElement === t.element ? e : {
		...e,
		optionsElement: t.element
	},
	10: (e) => e.pendingShouldSort ? {
		...e,
		...pp(e),
		pendingShouldSort: !1
	} : e,
	11(e) {
		return e.buttonPositionState.kind === "Tracked" ? {
			...e,
			buttonPositionState: Ed.Moved
		} : e;
	}
}, hp = class e extends Lo {
	constructor(e) {
		super(e), cp(this, "actions", {
			onChange: (e) => {
				let { onChange: t, compare: n, mode: r, value: i } = this.state.dataRef.current;
				return ca(r, {
					0: () => t?.(e),
					1: () => {
						let r = i.slice(), a = r.findIndex((t) => n(t, e));
						return a === -1 ? r.push(e) : r.splice(a, 1), t?.(r);
					}
				});
			},
			registerOption: Vo(() => {
				let e = [], t = /* @__PURE__ */ new Set();
				return [(n, r) => {
					t.has(r) || (t.add(r), e.push({
						id: n,
						dataRef: r
					}));
				}, () => (t.clear(), this.send({
					type: 6,
					options: e.splice(0)
				}))];
			}),
			unregisterOption: Vo(() => {
				let e = [];
				return [(t) => e.push(t), () => {
					this.send({
						type: 7,
						options: e.splice(0)
					});
				}];
			}),
			goToOption: Vo(() => {
				let e = null;
				return [(t, n) => {
					e = {
						type: 2,
						...t,
						trigger: n
					};
				}, () => e && this.send(e)];
			}),
			closeListbox: () => {
				this.send({ type: 1 });
			},
			openListbox: (e) => {
				this.send({
					type: 0,
					focus: e
				});
			},
			selectActiveOption: () => {
				var e;
				if (this.state.activeOptionIndex !== null) {
					let { dataRef: e } = this.state.options[this.state.activeOptionIndex];
					this.actions.selectOption(e.current.value);
				} else this.state.dataRef.current.mode === 0 && (this.actions.closeListbox(), (e = this.state.buttonElement) == null || e.focus({ preventScroll: !0 }));
			},
			selectOption: (e) => {
				this.send({
					type: 5,
					value: e
				});
			},
			search: (e) => {
				this.send({
					type: 3,
					value: e
				});
			},
			clearSearch: () => {
				this.send({ type: 4 });
			},
			setButtonElement: (e) => {
				this.send({
					type: 8,
					element: e
				});
			},
			setOptionsElement: (e) => {
				this.send({
					type: 9,
					element: e
				});
			}
		}), cp(this, "selectors", {
			activeDescendantId(e) {
				var t;
				let n = e.activeOptionIndex, r = e.options;
				return n === null || (t = r[n]) == null ? void 0 : t.id;
			},
			isActive(e, t) {
				let n = e.activeOptionIndex, r = e.options;
				return n !== null && r[n]?.id === t;
			},
			hasFrozenValue(e) {
				return e.frozenValue;
			},
			shouldScrollIntoView(e, t) {
				return e.__demoMode || e.listboxState !== 0 || e.activationTrigger === 0 ? !1 : this.isActive(e, t);
			},
			didButtonMove(e) {
				return e.buttonPositionState.kind === "Moved";
			}
		}), this.on(6, () => {
			requestAnimationFrame(() => {
				this.send({ type: 10 });
			});
		});
		{
			let e = this.state.id, t = Jo.get(null);
			this.disposables.add(t.on(Go.Push, (n) => {
				!t.selectors.isTop(n, e) && this.state.listboxState === 0 && this.actions.closeListbox();
			})), this.on(0, () => t.actions.push(e)), this.on(1, () => t.actions.pop(e));
		}
		this.disposables.group((e) => {
			this.on(1, (t) => {
				t.buttonElement && (e.dispose(), e.add(Od(t.buttonElement, t.buttonPositionState, () => {
					this.send({ type: 11 });
				})));
			});
		}), this.on(5, (e, t) => {
			var n;
			this.actions.onChange(t.value), this.state.dataRef.current.mode === 0 && (this.actions.closeListbox(), (n = this.state.buttonElement) == null || n.focus({ preventScroll: !0 }));
		});
	}
	static new({ id: t, __demoMode: n = !1 }) {
		return new e({
			id: t,
			dataRef: { current: {} },
			listboxState: +!n,
			options: [],
			searchQuery: "",
			activeOptionIndex: null,
			activationTrigger: 1,
			buttonElement: null,
			optionsElement: null,
			pendingShouldSort: !1,
			pendingFocus: { focus: $.Nothing },
			frozenValue: !1,
			__demoMode: n,
			buttonPositionState: Ed.Idle
		});
	}
	reduce(e, t) {
		return ca(t.type, mp, e, t);
	}
}, gp = i(null);
function _p(e) {
	let t = u(gp);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Listbox /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, vp), t;
	}
	return t;
}
function vp({ id: e, __demoMode: t = !1 }) {
	let n = _(() => hp.new({
		id: e,
		__demoMode: t
	}), []);
	return cd(() => n.dispose()), n;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/listbox/listbox.js
var yp = i(null);
yp.displayName = "ListboxDataContext";
function bp(e) {
	let t = u(yp);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Listbox /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, bp), t;
	}
	return t;
}
var xp = n;
function Sp(e, n) {
	let r = m(), i = oa(), { value: a, defaultValue: o, form: s, name: c, onChange: u, by: d, invalid: f = !1, disabled: p = i || !1, horizontal: h = !1, multiple: g = !1, __demoMode: _ = !1, ...v } = e, b = h ? "horizontal" : "vertical", x = Z(n), S = wa(o), [C = g ? [] : void 0, w] = Ca(a, u, S), T = vp({
		id: r,
		__demoMode: _
	}), E = y({
		static: !1,
		hold: !1
	}), D = y(/* @__PURE__ */ new Map()), O = xo(d), k = l((e) => ca(A.mode, {
		[up.Multi]: () => C.some((t) => O(t, e)),
		[up.Single]: () => O(C, e)
	}), [C]), A = ia({
		value: C,
		disabled: p,
		invalid: f,
		mode: g ? up.Multi : up.Single,
		orientation: b,
		onChange: w,
		compare: O,
		isSelected: k,
		optionsPropsRef: E,
		listRef: D
	});
	q(() => {
		T.state.dataRef.current = A;
	}, [A]);
	let j = Zo(T, (e) => e.listboxState), M = Jo.get(null), N = Zo(M, l((e) => M.selectors.isTop(e, r), [M, r])), [P, F] = Zo(T, (e) => [e.buttonElement, e.optionsElement]);
	ks(N, [P, F], (e, t) => {
		T.send({ type: fp.CloseListbox }), ms(t, ps.Loose) || (e.preventDefault(), P?.focus());
	});
	let I = ia({
		open: j === lp.Open,
		disabled: p,
		invalid: f,
		value: C
	}), [L, R] = po({ inherit: !0 }), ee = { ref: x }, z = l(() => {
		if (S !== void 0) return w?.(S);
	}, [w, S]), B = Y();
	return t.createElement(R, {
		value: L,
		props: { htmlFor: P?.id },
		slot: {
			open: j === lp.Open,
			disabled: p
		}
	}, t.createElement(Gu, null, t.createElement(gp.Provider, { value: T }, t.createElement(yp.Provider, { value: A }, t.createElement(nd, { value: ca(j, {
		[lp.Open]: ed.Open,
		[lp.Closed]: ed.Closed
	}) }, c != null && C != null && t.createElement(Ia, {
		disabled: p,
		data: { [c]: C },
		form: s,
		onReset: z
	}), B({
		ourProps: ee,
		theirProps: v,
		slot: I,
		defaultTag: xp,
		name: "Listbox"
	}))))));
}
var Cp = "button";
function wp(e, t) {
	let n = m(), r = za(), i = bp("Listbox.Button"), a = _p("Listbox.Button"), { id: o = r || `headlessui-listbox-button-${n}`, disabled: s = i.disabled || !1, autoFocus: c = !1, ...u } = e, d = Z(t, Bu(), a.actions.setButtonElement), f = Vu(), [p, h, g] = Zo(a, (e) => [
		e.listboxState,
		e.buttonElement,
		e.optionsElement
	]);
	Is(p === lp.Open, {
		trigger: h,
		action: l((e) => {
			if (h != null && h.contains(e.target)) return Ns.Ignore;
			let t = e.target.closest("[role=\"option\"]:not([data-disabled])");
			return Ha(t) ? Ns.Select(t) : g != null && g.contains(e.target) ? Ns.Ignore : Ns.Close;
		}, [h, g]),
		close: a.actions.closeListbox,
		select: a.actions.selectActiveOption
	});
	let _ = J((e) => {
		switch (e.key) {
			case Q.Enter:
				Oa(e.currentTarget);
				break;
			case Q.Space:
			case Q.ArrowDown:
				e.preventDefault(), a.actions.openListbox({ focus: i.value ? $.Nothing : $.First });
				break;
			case Q.ArrowUp:
				e.preventDefault(), a.actions.openListbox({ focus: i.value ? $.Nothing : $.Last });
				break;
		}
	}), v = J((e) => {
		switch (e.key) {
			case Q.Space:
				e.preventDefault();
				break;
		}
	}), y = To((e) => {
		var t;
		a.state.listboxState === lp.Open ? (D(() => a.actions.closeListbox()), (t = a.state.buttonElement) == null || t.focus({ preventScroll: !0 })) : (e.preventDefault(), a.actions.openListbox({ focus: $.Nothing }));
	}), b = J((e) => e.preventDefault()), x = fo([o]), S = ro(), { isFocusVisible: C, focusProps: w } = Ii({ autoFocus: c }), { isHovered: T, hoverProps: E } = Hi({ isDisabled: s }), { pressed: O, pressProps: k } = ra({ disabled: s }), A = ia({
		open: p === lp.Open,
		active: O || p === lp.Open,
		disabled: s,
		invalid: i.invalid,
		value: i.value,
		hover: T,
		focus: C,
		autofocus: c
	}), j = Zo(a, (e) => e.listboxState === lp.Open), M = ga(f(), {
		ref: d,
		id: o,
		type: Rs(e, h),
		"aria-haspopup": "listbox",
		"aria-controls": g?.id,
		"aria-expanded": j,
		"aria-labelledby": x,
		"aria-describedby": S,
		disabled: s || void 0,
		autoFocus: c,
		onKeyDown: _,
		onKeyUp: v,
		onKeyPress: b
	}, y, w, E, k);
	return Y()({
		ourProps: M,
		theirProps: u,
		slot: A,
		defaultTag: Cp,
		name: "Listbox.Button"
	});
}
var Tp = i(!1), Ep = "div", Dp = la.RenderStrategy | la.Static;
function Op(e, n) {
	let r = m(), { id: i = `headlessui-listbox-options-${r}`, anchor: a, portal: o = !1, modal: s = !0, transition: c = !1, ...u } = e, d = zu(a), [p, h] = b(null);
	d && (o = !0);
	let g = bp("Listbox.Options"), v = _p("Listbox.Options"), [y, x, S, C] = Zo(v, (e) => [
		e.listboxState,
		e.buttonElement,
		e.optionsElement,
		e.__demoMode
	]), w = As(x), T = As(S), E = td(), [O, k] = $s(c, p, E === null ? y === lp.Open : (E & ed.Open) === ed.Open);
	as(O, x, v.actions.closeListbox), qs(!C && s && y === lp.Open, T), is(!C && s && y === lp.Open, { allowed: l(() => [x, S], [x, S]) });
	let A = !Zo(v, v.selectors.didButtonMove) && O, j = Qu(Zo(v, v.selectors.hasFrozenValue) && !e.static, g.value), M = l((e) => g.compare(j, e), [g.compare, j]), N = Zo(v, (e) => {
		var t;
		if (d == null || !((t = d?.to) != null && t.includes("selection"))) return null;
		let n = e.options.findIndex((e) => M(e.dataRef.current.value));
		return n === -1 && (n = 0), n;
	}), [P, F] = Uu((() => {
		if (d == null) return;
		if (N === null) return {
			...d,
			inner: void 0
		};
		let e = Array.from(g.listRef.current.values());
		return {
			...d,
			inner: {
				listRef: { current: e },
				index: N
			}
		};
	})()), I = Hu(), L = Z(n, d ? P : null, v.actions.setOptionsElement, h), R = $i();
	f(() => {
		let e = S;
		e && y === lp.Open && (Xi(e) || e == null || e.focus({ preventScroll: !0 }));
	}, [y, S]);
	let ee = J((e) => {
		var t;
		switch (R.dispose(), e.key) {
			case Q.Space: if (v.state.searchQuery !== "") return e.preventDefault(), e.stopPropagation(), v.actions.search(e.key);
			case Q.Enter:
				e.preventDefault(), e.stopPropagation(), v.actions.selectActiveOption();
				break;
			case ca(g.orientation, {
				vertical: Q.ArrowDown,
				horizontal: Q.ArrowRight
			}): return e.preventDefault(), e.stopPropagation(), v.actions.goToOption({ focus: $.Next });
			case ca(g.orientation, {
				vertical: Q.ArrowUp,
				horizontal: Q.ArrowLeft
			}): return e.preventDefault(), e.stopPropagation(), v.actions.goToOption({ focus: $.Previous });
			case Q.Home:
			case Q.PageUp: return e.preventDefault(), e.stopPropagation(), v.actions.goToOption({ focus: $.First });
			case Q.End:
			case Q.PageDown: return e.preventDefault(), e.stopPropagation(), v.actions.goToOption({ focus: $.Last });
			case Q.Escape:
				e.preventDefault(), e.stopPropagation(), D(() => v.actions.closeListbox()), (t = v.state.buttonElement) == null || t.focus({ preventScroll: !0 });
				return;
			case Q.Tab:
				e.preventDefault(), e.stopPropagation(), D(() => v.actions.closeListbox()), xs(v.state.buttonElement, e.shiftKey ? cs.Previous : cs.Next);
				break;
			default:
				e.key.length === 1 && (v.actions.search(e.key), R.setTimeout(() => v.actions.clearSearch(), 350));
				break;
		}
	}), z = Zo(v, (e) => e.buttonElement?.id), B = ia({ open: y === lp.Open }), V = ga(d ? I() : {}, {
		id: i,
		ref: L,
		"aria-activedescendant": Zo(v, v.selectors.activeDescendantId),
		"aria-multiselectable": g.mode === up.Multi || void 0,
		"aria-labelledby": z,
		"aria-orientation": g.orientation,
		onKeyDown: ee,
		role: "listbox",
		tabIndex: y === lp.Open ? 0 : void 0,
		style: {
			...u.style,
			...F,
			"--button-width": Co(O, x, !0).width
		},
		...Qs(k)
	}), te = Y(), H = _(() => g.mode === up.Multi ? g : {
		...g,
		isSelected: M
	}, [g, M]);
	return t.createElement(Td, {
		enabled: o ? e.static || O : !1,
		ownerDocument: w
	}, t.createElement(yp.Provider, { value: H }, te({
		ourProps: V,
		theirProps: u,
		slot: B,
		defaultTag: Ep,
		features: Dp,
		visible: A,
		name: "Listbox.Options"
	})));
}
var kp = "div";
function Ap(e, t) {
	let n = m(), { id: r = `headlessui-listbox-option-${n}`, disabled: i = !1, value: a, ...o } = e, s = u(Tp) === !0, c = bp("Listbox.Option"), l = _p("Listbox.Option"), d = Zo(l, (e) => l.selectors.isActive(e, r)), f = c.isSelected(a), p = y(null), h = ap(p), g = ea({
		disabled: i,
		value: a,
		domRef: p,
		get textValue() {
			return h();
		}
	}), _ = Z(t, p, (e) => {
		e ? c.listRef.current.set(r, e) : c.listRef.current.delete(r);
	}), v = Zo(l, (e) => l.selectors.shouldScrollIntoView(e, r));
	q(() => {
		if (v) return Qi().requestAnimationFrame(() => {
			var e, t;
			(t = (e = p.current)?.scrollIntoView) == null || t.call(e, { block: "nearest" });
		});
	}, [v, p]), q(() => {
		if (!s) return l.actions.registerOption(r, g), () => l.actions.unregisterOption(r);
	}, [
		g,
		r,
		s
	]);
	let b = J((e) => {
		if (i) return e.preventDefault();
		l.actions.selectOption(a);
	}), x = J(() => {
		if (i) return l.actions.goToOption({ focus: $.Nothing });
		l.actions.goToOption({
			focus: $.Specific,
			id: r
		});
	}), S = Ys(), C = J((e) => S.update(e)), w = J((e) => {
		S.wasMoved(e) && (i || d && l.state.activationTrigger === dp.Pointer || l.actions.goToOption({
			focus: $.Specific,
			id: r
		}, dp.Pointer));
	}), T = J((e) => {
		S.wasMoved(e) && (i || d && l.state.activationTrigger === dp.Pointer && l.actions.goToOption({ focus: $.Nothing }));
	}), E = ia({
		active: d,
		focus: d,
		selected: f,
		disabled: i,
		selectedOption: f && s
	}), D = s ? {} : {
		id: r,
		ref: _,
		role: "option",
		tabIndex: i === !0 ? void 0 : -1,
		"aria-disabled": i === !0 || void 0,
		"aria-selected": f,
		disabled: void 0,
		onClick: b,
		onFocus: x,
		onPointerEnter: C,
		onMouseEnter: C,
		onPointerMove: w,
		onMouseMove: w,
		onPointerLeave: T,
		onMouseLeave: T
	}, O = Y();
	return !f && s ? null : O({
		ourProps: D,
		theirProps: o,
		slot: E,
		defaultTag: kp,
		name: "Listbox.Option"
	});
}
var jp = n;
function Mp(e, n) {
	let { options: r, placeholder: i, ...a } = e, o = { ref: Z(n) }, s = bp("ListboxSelectedOption"), c = ia({}), l = s.value === void 0 || s.value === null || s.mode === up.Multi && Array.isArray(s.value) && s.value.length === 0, u = Y();
	return t.createElement(Tp.Provider, { value: !0 }, u({
		ourProps: o,
		theirProps: {
			...a,
			children: t.createElement(t.Fragment, null, i && l ? i : r)
		},
		slot: c,
		defaultTag: jp,
		name: "ListboxSelectedOption"
	}));
}
var Np = X(Sp), Pp = X(wp), Fp = _o, Ip = X(Op), Lp = X(Ap), Rp = X(Mp), zp = Object.assign(Np, {
	Button: Pp,
	Label: Fp,
	Options: Ip,
	Option: Lp,
	SelectedOption: Rp
}), Bp = Object.defineProperty, Vp = (e, t, n) => t in e ? Bp(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Hp = (e, t, n) => (Vp(e, typeof t == "symbol" ? t : t + "", n), n), Up = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Up || {}), Wp = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Other = 1] = "Other", e))(Wp || {}), Gp = ((e) => (e[e.OpenMenu = 0] = "OpenMenu", e[e.CloseMenu = 1] = "CloseMenu", e[e.GoToItem = 2] = "GoToItem", e[e.Search = 3] = "Search", e[e.ClearSearch = 4] = "ClearSearch", e[e.RegisterItems = 5] = "RegisterItems", e[e.UnregisterItems = 6] = "UnregisterItems", e[e.SetButtonElement = 7] = "SetButtonElement", e[e.SetItemsElement = 8] = "SetItemsElement", e[e.SortItems = 9] = "SortItems", e[e.MarkButtonAsMoved = 10] = "MarkButtonAsMoved", e))(Gp || {});
function Kp(e, t = (e) => e) {
	let n = e.activeItemIndex === null ? null : e.items[e.activeItemIndex], r = bs(t(e.items.slice()), (e) => e.dataRef.current.domRef.current), i = n ? r.indexOf(n) : null;
	return i === -1 && (i = null), {
		items: r,
		activeItemIndex: i
	};
}
var qp = {
	1(e) {
		if (e.menuState === 1) return e;
		let t = e.buttonElement ? Ed.Tracked(Dd(e.buttonElement)) : e.buttonPositionState;
		return {
			...e,
			activeItemIndex: null,
			pendingFocus: { focus: $.Nothing },
			menuState: 1,
			buttonPositionState: t
		};
	},
	0(e, t) {
		return e.menuState === 0 ? e : {
			...e,
			__demoMode: !1,
			pendingFocus: t.focus,
			menuState: 0,
			buttonPositionState: Ed.Idle
		};
	},
	2: (e, t) => {
		if (e.menuState === 1) return e;
		let n = {
			...e,
			searchQuery: "",
			activationTrigger: t.trigger ?? 1,
			__demoMode: !1
		};
		if (t.focus === $.Nothing) return {
			...n,
			activeItemIndex: null
		};
		if (t.focus === $.Specific) return {
			...n,
			activeItemIndex: e.items.findIndex((e) => e.id === t.id)
		};
		if (t.focus === $.Previous) {
			let r = e.activeItemIndex;
			if (r !== null) {
				let i = e.items[r].dataRef.current.domRef, a = sd(t, {
					resolveItems: () => e.items,
					resolveActiveIndex: () => e.activeItemIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.items[a].dataRef.current.domRef;
					if (i.current?.previousElementSibling === t.current || t.current?.previousElementSibling === null) return {
						...n,
						activeItemIndex: a
					};
				}
			}
		} else if (t.focus === $.Next) {
			let r = e.activeItemIndex;
			if (r !== null) {
				let i = e.items[r].dataRef.current.domRef, a = sd(t, {
					resolveItems: () => e.items,
					resolveActiveIndex: () => e.activeItemIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.items[a].dataRef.current.domRef;
					if (i.current?.nextElementSibling === t.current || t.current?.nextElementSibling === null) return {
						...n,
						activeItemIndex: a
					};
				}
			}
		}
		let r = Kp(e), i = sd(t, {
			resolveItems: () => r.items,
			resolveActiveIndex: () => r.activeItemIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		});
		return {
			...n,
			...r,
			activeItemIndex: i
		};
	},
	3: (e, t) => {
		let n = +(e.searchQuery === ""), r = e.searchQuery + t.value.toLowerCase(), i = (e.activeItemIndex === null ? e.items : e.items.slice(e.activeItemIndex + n).concat(e.items.slice(0, e.activeItemIndex + n))).find((e) => e.dataRef.current.textValue?.startsWith(r) && !e.dataRef.current.disabled), a = i ? e.items.indexOf(i) : -1;
		return a === -1 || a === e.activeItemIndex ? {
			...e,
			searchQuery: r
		} : {
			...e,
			searchQuery: r,
			activeItemIndex: a,
			activationTrigger: 1
		};
	},
	4(e) {
		return e.searchQuery === "" ? e : {
			...e,
			searchQuery: "",
			searchActiveItemIndex: null
		};
	},
	5: (e, t) => {
		let n = e.items.concat(t.items.map((e) => e)), r = e.activeItemIndex;
		return e.pendingFocus.focus !== $.Nothing && (r = sd(e.pendingFocus, {
			resolveItems: () => n,
			resolveActiveIndex: () => e.activeItemIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		})), {
			...e,
			items: n,
			activeItemIndex: r,
			pendingFocus: { focus: $.Nothing },
			pendingShouldSort: !0
		};
	},
	6: (e, t) => {
		let n = e.items, r = [], i = new Set(t.items);
		for (let [e, t] of n.entries()) if (i.has(t.id) && (r.push(e), i.delete(t.id), i.size === 0)) break;
		if (r.length > 0) {
			n = n.slice();
			for (let e of r.reverse()) n.splice(e, 1);
		}
		return {
			...e,
			items: n,
			activationTrigger: 1
		};
	},
	7: (e, t) => e.buttonElement === t.element ? e : {
		...e,
		buttonElement: t.element
	},
	8: (e, t) => e.itemsElement === t.element ? e : {
		...e,
		itemsElement: t.element
	},
	9: (e) => e.pendingShouldSort ? {
		...e,
		...Kp(e),
		pendingShouldSort: !1
	} : e,
	10(e) {
		return e.buttonPositionState.kind === "Tracked" ? {
			...e,
			buttonPositionState: Ed.Moved
		} : e;
	}
}, Jp = class e extends Lo {
	constructor(e) {
		super(e), Hp(this, "actions", {
			registerItem: Vo(() => {
				let e = [], t = /* @__PURE__ */ new Set();
				return [(n, r) => {
					t.has(r) || (t.add(r), e.push({
						id: n,
						dataRef: r
					}));
				}, () => (t.clear(), this.send({
					type: 5,
					items: e.splice(0)
				}))];
			}),
			unregisterItem: Vo(() => {
				let e = [];
				return [(t) => e.push(t), () => this.send({
					type: 6,
					items: e.splice(0)
				})];
			})
		}), Hp(this, "selectors", {
			activeDescendantId(e) {
				var t;
				let n = e.activeItemIndex, r = e.items;
				return n === null || (t = r[n]) == null ? void 0 : t.id;
			},
			isActive(e, t) {
				let n = e.activeItemIndex, r = e.items;
				return n !== null && r[n]?.id === t;
			},
			shouldScrollIntoView(e, t) {
				return e.__demoMode || e.menuState !== 0 || e.activationTrigger === 0 ? !1 : this.isActive(e, t);
			},
			didButtonMove(e) {
				return e.buttonPositionState.kind === "Moved";
			}
		}), this.on(5, () => {
			this.disposables.requestAnimationFrame(() => {
				this.send({ type: 9 });
			});
		});
		{
			let e = this.state.id, t = Jo.get(null);
			this.disposables.add(t.on(Go.Push, (n) => {
				!t.selectors.isTop(n, e) && this.state.menuState === 0 && this.send({ type: 1 });
			})), this.on(0, () => t.actions.push(e)), this.on(1, () => t.actions.pop(e));
		}
		this.disposables.group((e) => {
			this.on(1, (t) => {
				t.buttonElement && (e.dispose(), e.add(Od(t.buttonElement, t.buttonPositionState, () => {
					this.send({ type: 10 });
				})));
			});
		});
	}
	static new({ id: t, __demoMode: n = !1 }) {
		return new e({
			id: t,
			__demoMode: n,
			menuState: +!n,
			buttonElement: null,
			itemsElement: null,
			items: [],
			searchQuery: "",
			activeItemIndex: null,
			activationTrigger: 1,
			pendingShouldSort: !1,
			pendingFocus: { focus: $.Nothing },
			buttonPositionState: Ed.Idle
		});
	}
	reduce(e, t) {
		return ca(t.type, qp, e, t);
	}
}, Yp = i(null);
function Xp(e) {
	let t = u(Yp);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Menu /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, Zp), t;
	}
	return t;
}
function Zp({ id: e, __demoMode: t = !1 }) {
	let n = _(() => Jp.new({
		id: e,
		__demoMode: t
	}), []);
	return cd(() => n.dispose()), n;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/menu/menu.js
var Qp = n;
function $p(e, n) {
	let r = m(), { __demoMode: i = !1, ...a } = e, o = Zp({
		id: r,
		__demoMode: i
	}), [s, c, u] = Zo(o, (e) => [
		e.menuState,
		e.itemsElement,
		e.buttonElement
	]), d = Z(n), f = Jo.get(null);
	ks(Zo(f, l((e) => f.selectors.isTop(e, r), [f, r])), [u, c], (e, t) => {
		var n;
		o.send({ type: Gp.CloseMenu }), ms(t, ps.Loose) || (e.preventDefault(), (n = o.state.buttonElement) == null || n.focus());
	});
	let p = J(() => {
		o.send({ type: Gp.CloseMenu });
	}), h = ia({
		open: s === Up.Open,
		close: p
	}), g = { ref: d }, _ = Y();
	return t.createElement(Gu, null, t.createElement(Yp.Provider, { value: o }, t.createElement(nd, { value: ca(s, {
		[Up.Open]: ed.Open,
		[Up.Closed]: ed.Closed
	}) }, _({
		ourProps: g,
		theirProps: a,
		slot: h,
		defaultTag: Qp,
		name: "Menu"
	}))));
}
var em = "button";
function tm(e, t) {
	let n = Xp("Menu.Button"), r = m(), { id: i = `headlessui-menu-button-${r}`, disabled: a = !1, autoFocus: o = !1, ...s } = e, c = y(null), u = Vu(), d = Z(t, c, Bu(), J((e) => n.send({
		type: Gp.SetButtonElement,
		element: e
	}))), f = J((e) => {
		switch (e.key) {
			case Q.Space:
			case Q.Enter:
			case Q.ArrowDown:
				e.preventDefault(), e.stopPropagation(), n.send({
					type: Gp.OpenMenu,
					focus: { focus: $.First }
				});
				break;
			case Q.ArrowUp:
				e.preventDefault(), e.stopPropagation(), n.send({
					type: Gp.OpenMenu,
					focus: { focus: $.Last }
				});
				break;
		}
	}), p = J((e) => {
		switch (e.key) {
			case Q.Space:
				e.preventDefault();
				break;
		}
	}), [h, g, _] = Zo(n, (e) => [
		e.menuState,
		e.buttonElement,
		e.itemsElement
	]);
	Is(h === Up.Open, {
		trigger: g,
		action: l((e) => {
			if (g != null && g.contains(e.target)) return Ns.Ignore;
			let t = e.target.closest("[role=\"menuitem\"]:not([data-disabled])");
			return Ha(t) ? Ns.Select(t) : _ != null && _.contains(e.target) ? Ns.Ignore : Ns.Close;
		}, [g, _]),
		close: l(() => n.send({ type: Gp.CloseMenu }), []),
		select: l((e) => e.click(), [])
	});
	let v = To((e) => {
		var t;
		a || (h === Up.Open ? (D(() => n.send({ type: Gp.CloseMenu })), (t = c.current) == null || t.focus({ preventScroll: !0 })) : (e.preventDefault(), n.send({
			type: Gp.OpenMenu,
			focus: { focus: $.Nothing },
			trigger: Wp.Pointer
		})));
	}), { isFocusVisible: b, focusProps: x } = Ii({ autoFocus: o }), { isHovered: S, hoverProps: C } = Hi({ isDisabled: a }), { pressed: w, pressProps: T } = ra({ disabled: a }), E = ia({
		open: h === Up.Open,
		active: w || h === Up.Open,
		disabled: a,
		hover: S,
		focus: b,
		autofocus: o
	}), O = ga(u(), {
		ref: d,
		id: i,
		type: Rs(e, c.current),
		"aria-haspopup": "menu",
		"aria-controls": _?.id,
		"aria-expanded": h === Up.Open,
		disabled: a || void 0,
		autoFocus: o,
		onKeyDown: f,
		onKeyUp: p
	}, v, x, C, T);
	return Y()({
		ourProps: O,
		theirProps: s,
		slot: E,
		defaultTag: em,
		name: "Menu.Button"
	});
}
var nm = "div", rm = la.RenderStrategy | la.Static;
function im(e, n) {
	let r = m(), { id: i = `headlessui-menu-items-${r}`, anchor: a, portal: o = !1, modal: s = !0, transition: c = !1, ...u } = e, d = zu(a), p = Xp("Menu.Items"), [h, g] = Uu(d), _ = Hu(), [v, y] = b(null), x = Z(n, d ? h : null, J((e) => p.send({
		type: Gp.SetItemsElement,
		element: e
	})), y), [S, C] = Zo(p, (e) => [e.menuState, e.buttonElement]), w = As(C), T = As(v);
	d && (o = !0);
	let E = td(), [O, k] = $s(c, v, E === null ? S === Up.Open : (E & ed.Open) === ed.Open);
	as(O, C, () => {
		p.send({ type: Gp.CloseMenu });
	});
	let A = Zo(p, (e) => e.__demoMode);
	qs(!A && s && S === Up.Open, T), is(!A && s && S === Up.Open, { allowed: l(() => [C, v], [C, v]) });
	let j = !Zo(p, p.selectors.didButtonMove) && O;
	f(() => {
		let e = v;
		e && S === Up.Open && (Xi(e) || e.focus({ preventScroll: !0 }));
	}, [S, v]), ic(S === Up.Open, {
		container: v,
		accept(e) {
			return e.getAttribute("role") === "menuitem" ? NodeFilter.FILTER_REJECT : e.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT;
		},
		walk(e) {
			e.setAttribute("role", "none");
		}
	});
	let M = $i(), N = J((e) => {
		var t, n;
		switch (M.dispose(), e.key) {
			case Q.Space: if (p.state.searchQuery !== "") return e.preventDefault(), e.stopPropagation(), p.send({
				type: Gp.Search,
				value: e.key
			});
			case Q.Enter:
				if (e.preventDefault(), e.stopPropagation(), p.state.activeItemIndex !== null) {
					let { dataRef: e } = p.state.items[p.state.activeItemIndex];
					(t = e.current?.domRef.current) == null || t.click();
				}
				p.send({ type: Gp.CloseMenu }), hs(p.state.buttonElement);
				break;
			case Q.ArrowDown: return e.preventDefault(), e.stopPropagation(), p.send({
				type: Gp.GoToItem,
				focus: $.Next
			});
			case Q.ArrowUp: return e.preventDefault(), e.stopPropagation(), p.send({
				type: Gp.GoToItem,
				focus: $.Previous
			});
			case Q.Home:
			case Q.PageUp: return e.preventDefault(), e.stopPropagation(), p.send({
				type: Gp.GoToItem,
				focus: $.First
			});
			case Q.End:
			case Q.PageDown: return e.preventDefault(), e.stopPropagation(), p.send({
				type: Gp.GoToItem,
				focus: $.Last
			});
			case Q.Escape:
				e.preventDefault(), e.stopPropagation(), D(() => p.send({ type: Gp.CloseMenu })), (n = p.state.buttonElement) == null || n.focus({ preventScroll: !0 });
				break;
			case Q.Tab:
				e.preventDefault(), e.stopPropagation(), D(() => p.send({ type: Gp.CloseMenu })), xs(p.state.buttonElement, e.shiftKey ? cs.Previous : cs.Next);
				break;
			default:
				e.key.length === 1 && (p.send({
					type: Gp.Search,
					value: e.key
				}), M.setTimeout(() => p.send({ type: Gp.ClearSearch }), 350));
				break;
		}
	}), P = J((e) => {
		switch (e.key) {
			case Q.Space:
				e.preventDefault();
				break;
		}
	}), F = ia({ open: S === Up.Open }), I = ga(d ? _() : {}, {
		"aria-activedescendant": Zo(p, p.selectors.activeDescendantId),
		"aria-labelledby": Zo(p, (e) => e.buttonElement?.id),
		id: i,
		onKeyDown: N,
		onKeyUp: P,
		role: "menu",
		tabIndex: S === Up.Open ? 0 : void 0,
		ref: x,
		style: {
			...u.style,
			...g,
			"--button-width": Co(O, C, !0).width
		},
		...Qs(k)
	}), L = Y();
	return t.createElement(Td, {
		enabled: o ? e.static || O : !1,
		ownerDocument: w
	}, L({
		ourProps: I,
		theirProps: u,
		slot: F,
		defaultTag: nm,
		features: rm,
		visible: j,
		name: "Menu.Items"
	}));
}
var am = n;
function om(e, n) {
	let r = m(), { id: i = `headlessui-menu-item-${r}`, disabled: a = !1, ...o } = e, s = Xp("Menu.Item"), c = Zo(s, (e) => s.selectors.isActive(e, i)), l = y(null), u = Z(n, l), d = Zo(s, (e) => s.selectors.shouldScrollIntoView(e, i));
	q(() => {
		if (d) return Qi().requestAnimationFrame(() => {
			var e, t;
			(t = (e = l.current)?.scrollIntoView) == null || t.call(e, { block: "nearest" });
		});
	}, [d, l]);
	let f = ap(l), p = y({
		disabled: a,
		domRef: l,
		get textValue() {
			return f();
		}
	});
	q(() => {
		p.current.disabled = a;
	}, [p, a]), q(() => (s.actions.registerItem(i, p), () => s.actions.unregisterItem(i)), [p, i]);
	let h = J(() => {
		s.send({ type: Gp.CloseMenu });
	}), g = J((e) => {
		if (a) return e.preventDefault();
		s.send({ type: Gp.CloseMenu }), hs(s.state.buttonElement);
	}), _ = J(() => {
		if (a) return s.send({
			type: Gp.GoToItem,
			focus: $.Nothing
		});
		s.send({
			type: Gp.GoToItem,
			focus: $.Specific,
			id: i
		});
	}), v = Ys(), b = J((e) => v.update(e)), x = J((e) => {
		v.wasMoved(e) && (a || c || s.send({
			type: Gp.GoToItem,
			focus: $.Specific,
			id: i,
			trigger: Wp.Pointer
		}));
	}), S = J((e) => {
		v.wasMoved(e) && (a || c && s.state.activationTrigger === Wp.Pointer && s.send({
			type: Gp.GoToItem,
			focus: $.Nothing
		}));
	}), [C, w] = po(), [T, E] = io(), D = ia({
		active: c,
		focus: c,
		disabled: a,
		close: h
	}), O = {
		id: i,
		ref: u,
		role: "menuitem",
		tabIndex: a === !0 ? void 0 : -1,
		"aria-disabled": a === !0 || void 0,
		"aria-labelledby": C,
		"aria-describedby": T,
		disabled: void 0,
		onClick: g,
		onFocus: _,
		onPointerEnter: b,
		onMouseEnter: b,
		onPointerMove: x,
		onMouseMove: x,
		onPointerLeave: S,
		onMouseLeave: S
	}, k = Y();
	return t.createElement(w, null, t.createElement(E, null, k({
		ourProps: O,
		theirProps: o,
		slot: D,
		defaultTag: am,
		name: "Menu.Item"
	})));
}
var sm = "div";
function cm(e, n) {
	let [r, i] = po(), a = e, o = {
		ref: n,
		"aria-labelledby": r,
		role: "group"
	}, s = Y();
	return t.createElement(i, null, s({
		ourProps: o,
		theirProps: a,
		slot: {},
		defaultTag: sm,
		name: "Menu.Section"
	}));
}
var lm = "header";
function um(e, t) {
	let n = m(), { id: r = `headlessui-menu-heading-${n}`, ...i } = e, a = uo();
	q(() => a.register(r), [r, a.register]);
	let o = {
		id: r,
		ref: t,
		role: "presentation",
		...a.props
	};
	return Y()({
		ourProps: o,
		theirProps: i,
		slot: {},
		defaultTag: lm,
		name: "Menu.Heading"
	});
}
var dm = "div";
function fm(e, t) {
	let n = e, r = {
		ref: t,
		role: "separator"
	};
	return Y()({
		ourProps: r,
		theirProps: n,
		slot: {},
		defaultTag: dm,
		name: "Menu.Separator"
	});
}
var pm = X($p), mm = X(tm), hm = X(im), gm = X(om), _m = X(cm), vm = X(um), ym = X(fm), bm = Object.assign(pm, {
	Button: mm,
	Items: hm,
	Item: gm,
	Section: _m,
	Heading: vm,
	Separator: ym
}), xm = Object.defineProperty, Sm = (e, t, n) => t in e ? xm(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Cm = (e, t, n) => (Sm(e, typeof t == "symbol" ? t : t + "", n), n), wm = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(wm || {}), Tm = ((e) => (e[e.OpenPopover = 0] = "OpenPopover", e[e.ClosePopover = 1] = "ClosePopover", e[e.SetButton = 2] = "SetButton", e[e.SetButtonId = 3] = "SetButtonId", e[e.SetPanel = 4] = "SetPanel", e[e.SetPanelId = 5] = "SetPanelId", e))(Tm || {}), Em = {
	0: (e) => e.popoverState === 0 ? e : {
		...e,
		popoverState: 0,
		__demoMode: !1
	},
	1(e) {
		return e.popoverState === 1 ? e : {
			...e,
			popoverState: 1,
			__demoMode: !1
		};
	},
	2(e, t) {
		return e.button === t.button ? e : {
			...e,
			button: t.button
		};
	},
	3(e, t) {
		return e.buttonId === t.buttonId ? e : {
			...e,
			buttonId: t.buttonId
		};
	},
	4(e, t) {
		return e.panel === t.panel ? e : {
			...e,
			panel: t.panel
		};
	},
	5(e, t) {
		return e.panelId === t.panelId ? e : {
			...e,
			panelId: t.panelId
		};
	}
}, Dm = class e extends Lo {
	constructor(e) {
		super(e), Cm(this, "actions", {
			close: () => this.send({ type: 1 }),
			refocusableClose: (e) => {
				this.actions.close(), (e ? Ha(e) ? e : "current" in e && Ha(e.current) ? e.current : this.state.button : this.state.button)?.focus();
			},
			open: () => this.send({ type: 0 }),
			setButtonId: (e) => this.send({
				type: 3,
				buttonId: e
			}),
			setButton: (e) => this.send({
				type: 2,
				button: e
			}),
			setPanelId: (e) => this.send({
				type: 5,
				panelId: e
			}),
			setPanel: (e) => this.send({
				type: 4,
				panel: e
			})
		}), Cm(this, "selectors", { isPortalled: (e) => {
			if (!e.button || !e.panel) return !1;
			let t = qi(e.button) ?? document;
			for (let n of t.querySelectorAll("body > *")) if (Number(n?.contains(e.button)) ^ Number(n?.contains(e.panel))) return !0;
			let n = ds(t), r = n.indexOf(e.button), i = (r + n.length - 1) % n.length, a = (r + 1) % n.length, o = n[i], s = n[a];
			return !e.panel.contains(o) && !e.panel.contains(s);
		} });
		{
			let e = this.state.id, t = Jo.get(null);
			this.on(0, () => t.actions.push(e)), this.on(1, () => t.actions.pop(e));
		}
	}
	static new({ id: t, __demoMode: n = !1 }) {
		return new e({
			id: t,
			__demoMode: n,
			popoverState: +!n,
			buttons: { current: [] },
			button: null,
			buttonId: null,
			panel: null,
			panelId: null,
			beforePanelSentinel: { current: null },
			afterPanelSentinel: { current: null },
			afterButtonSentinel: { current: null }
		});
	}
	reduce(e, t) {
		return ca(t.type, Em, e, t);
	}
}, Om = i(null);
function km(e) {
	let t = u(Om);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Popover /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, km), t;
	}
	return t;
}
function Am({ id: e, __demoMode: t = !1 }) {
	let n = _(() => Dm.new({
		id: e,
		__demoMode: t
	}), []);
	return cd(() => n.dispose()), n;
}
//#endregion
//#region ../../node_modules/.pnpm/@headlessui+react@2.2.10_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@headlessui/react/dist/components/popover/popover.js
var jm = i(null);
jm.displayName = "PopoverGroupContext";
function Mm() {
	return u(jm);
}
var Nm = i(null);
Nm.displayName = "PopoverPanelContext";
function Pm() {
	return u(Nm);
}
var Fm = "div";
function Im(e, n) {
	let r = m(), { __demoMode: i = !1, ...a } = e, o = Am({
		id: r,
		__demoMode: i
	}), s = y(null), c = Z(n, eo((e) => {
		s.current = e;
	})), [u, d, p, h, g] = Zo(o, l((e) => [
		e.popoverState,
		e.button,
		e.panel,
		e.buttonId,
		e.panelId
	], [])), v = js(s.current ?? d), b = ea(h), x = ea(g), S = _(() => ({
		buttonId: b,
		panelId: x,
		close: o.actions.close
	}), [
		b,
		x,
		o
	]), C = Mm(), w = C?.registerPopover, T = J(() => {
		let e = Yi(s.current ?? d);
		return C?.isFocusWithinPopoverGroup() ?? (e && (d?.contains(e) || p?.contains(e)));
	});
	f(() => w?.(S), [w, S]);
	let [E, D] = Sd(), O = Pd(d), k = jd({
		mainTreeNode: O,
		portals: E,
		defaultContainers: [{ get current() {
			return o.state.button;
		} }, { get current() {
			return o.state.panel;
		} }]
	});
	Ls(v, "focus", (e) => {
		var t, n, r, i, a, s;
		e.target !== window && Ua(e.target) && o.state.popoverState === wm.Open && (T() || o.state.button && o.state.panel && (k.contains(e.target) || (n = (t = o.state.beforePanelSentinel.current)?.contains) != null && n.call(t, e.target) || (i = (r = o.state.afterPanelSentinel.current)?.contains) != null && i.call(r, e.target) || (s = (a = o.state.afterButtonSentinel.current)?.contains) != null && s.call(a, e.target) || o.actions.close()));
	}, !0), ks(u === wm.Open, k.resolveContainers, (e, t) => {
		o.actions.close(), ms(t, ps.Loose) || (e.preventDefault(), d?.focus());
	});
	let A = ia({
		open: u === wm.Open,
		close: o.actions.refocusableClose
	}), j = Zo(o, l((e) => ca(e.popoverState, {
		[wm.Open]: ed.Open,
		[wm.Closed]: ed.Closed
	}), [])), M = { ref: c }, N = Y();
	return t.createElement(Nd, { node: O }, t.createElement(Gu, null, t.createElement(Nm.Provider, { value: null }, t.createElement(Om.Provider, { value: o }, t.createElement(yo, { value: o.actions.refocusableClose }, t.createElement(nd, { value: j }, t.createElement(D, null, N({
		ourProps: M,
		theirProps: a,
		slot: A,
		defaultTag: Fm,
		name: "Popover"
	}))))))));
}
var Lm = "button";
function Rm(e, n) {
	let r = m(), { id: i = `headlessui-popover-button-${r}`, disabled: a = !1, autoFocus: o = !1, ...s } = e, c = km("Popover.Button"), [u, d, p, h, g, _, v] = Zo(c, l((e) => [
		e.popoverState,
		c.selectors.isPortalled(e),
		e.button,
		e.buttonId,
		e.panel,
		e.panelId,
		e.afterButtonSentinel
	], [])), x = y(null), S = `headlessui-focus-sentinel-${m()}`, C = Mm()?.closeOthers, w = Pm() !== null;
	f(() => {
		if (!w) return c.actions.setButtonId(i), () => c.actions.setButtonId(null);
	}, [
		w,
		i,
		c
	]);
	let [T] = b(() => Symbol()), E = Z(x, n, Bu(), J((e) => {
		if (!w) {
			if (e) c.state.buttons.current.push(T);
			else {
				let e = c.state.buttons.current.indexOf(T);
				e !== -1 && c.state.buttons.current.splice(e, 1);
			}
			c.state.buttons.current.length > 1 && console.warn("You are already using a <Popover.Button /> but only 1 <Popover.Button /> is supported."), e && c.actions.setButton(e);
		}
	})), D = Z(x, n), O = J((e) => {
		var t, n, r;
		if (w) {
			if (c.state.popoverState === wm.Closed) return;
			switch (e.key) {
				case Q.Space:
				case Q.Enter:
					e.preventDefault(), (n = (t = e.target).click) == null || n.call(t), c.actions.close(), (r = c.state.button) == null || r.focus();
					break;
			}
		} else switch (e.key) {
			case Q.Space:
			case Q.Enter:
				e.preventDefault(), e.stopPropagation(), c.state.popoverState === wm.Closed ? (C?.(c.state.buttonId), c.actions.open()) : c.actions.close();
				break;
			case Q.Escape:
				if (c.state.popoverState !== wm.Open) return C?.(c.state.buttonId);
				if (!x.current) return;
				let t = Yi(x.current);
				if (t && !x.current.contains(t)) return;
				e.preventDefault(), e.stopPropagation(), c.actions.close();
				break;
		}
	}), k = J((e) => {
		w || e.key === Q.Space && e.preventDefault();
	}), A = J((e) => {
		var t, n;
		Za(e.currentTarget) || a || (w ? (c.actions.close(), (t = c.state.button) == null || t.focus()) : (e.preventDefault(), e.stopPropagation(), c.state.popoverState === wm.Closed ? (C?.(c.state.buttonId), c.actions.open()) : c.actions.close(), (n = c.state.button) == null || n.focus()));
	}), j = J((e) => {
		e.preventDefault(), e.stopPropagation();
	}), { isFocusVisible: M, focusProps: N } = Ii({ autoFocus: o }), { isHovered: P, hoverProps: F } = Hi({ isDisabled: a }), { pressed: I, pressProps: L } = ra({ disabled: a }), R = u === wm.Open, ee = ia({
		open: R,
		active: I || R,
		disabled: a,
		hover: P,
		focus: M,
		autofocus: o
	}), z = Rs(e, p), B = ga(w ? {
		ref: D,
		type: z,
		onKeyDown: O,
		onClick: A,
		disabled: a || void 0,
		autoFocus: o
	} : {
		ref: E,
		id: h,
		type: z,
		"aria-expanded": u === wm.Open,
		"aria-controls": g ? _ : void 0,
		disabled: a || void 0,
		autoFocus: o,
		onKeyDown: O,
		onKeyUp: k,
		onClick: A,
		onMouseDown: j
	}, N, F, L), V = Ld(), te = J(() => {
		if (!Ha(c.state.panel)) return;
		let e = c.state.panel;
		function t() {
			ca(V.current, {
				[Id.Forwards]: () => Ss(e, cs.First),
				[Id.Backwards]: () => Ss(e, cs.Last)
			}) === ls.Error && Ss(ds(Ji(c.state.button)).filter((e) => e.dataset.headlessuiFocusGuard !== "true"), ca(V.current, {
				[Id.Forwards]: cs.Next,
				[Id.Backwards]: cs.Previous
			}), { relativeTo: c.state.button });
		}
		t();
	}), H = Y();
	return t.createElement(t.Fragment, null, H({
		ourProps: B,
		theirProps: s,
		slot: ee,
		defaultTag: Lm,
		name: "Popover.Button"
	}), R && !w && d && t.createElement(Na, {
		id: S,
		ref: v,
		features: ja.Focusable,
		"data-headlessui-focus-guard": !0,
		as: "button",
		type: "button",
		onFocus: te
	}));
}
var zm = "div", Bm = la.RenderStrategy | la.Static;
function Vm(e, t) {
	let n = m(), { id: r = `headlessui-popover-backdrop-${n}`, transition: i = !1, ...a } = e, o = km("Popover.Backdrop"), s = Zo(o, l((e) => e.popoverState, [])), [c, u] = b(null), d = Z(t, u), f = td(), [p, h] = $s(i, c, f === null ? s === wm.Open : (f & ed.Open) === ed.Open), g = J((e) => {
		if (Za(e.currentTarget)) return e.preventDefault();
		o.actions.close();
	}), _ = ia({ open: s === wm.Open }), v = {
		ref: d,
		id: r,
		"aria-hidden": !0,
		onClick: g,
		...Qs(h)
	};
	return Y()({
		ourProps: v,
		theirProps: a,
		slot: _,
		defaultTag: zm,
		features: Bm,
		visible: p,
		name: "Popover.Backdrop"
	});
}
var Hm = "div", Um = la.RenderStrategy | la.Static;
function Wm(e, n) {
	let r = m(), { id: i = `headlessui-popover-panel-${r}`, focus: a = !1, anchor: o, portal: s = !1, modal: c = !1, transition: u = !1, ...d } = e, p = km("Popover.Panel"), h = Zo(p, p.selectors.isPortalled), [g, _, v, x, S] = Zo(p, l((e) => [
		e.popoverState,
		e.button,
		e.__demoMode,
		e.beforePanelSentinel,
		e.afterPanelSentinel
	], [])), C = `headlessui-focus-sentinel-before-${r}`, w = `headlessui-focus-sentinel-after-${r}`, T = y(null), E = zu(o), [D, O] = Uu(E), k = Hu();
	E && (s = !0);
	let [A, j] = b(null), M = Z(T, n, E ? D : null, p.actions.setPanel, j), N = As(_), P = As(T.current);
	q(() => (p.actions.setPanelId(i), () => p.actions.setPanelId(null)), [i, p]);
	let F = td(), [I, L] = $s(u, A, F === null ? g === wm.Open : (F & ed.Open) === ed.Open);
	as(I, _, p.actions.close), qs(!v && c && I, P);
	let R = J((e) => {
		var t;
		switch (e.key) {
			case Q.Escape:
				if (p.state.popoverState !== wm.Open || !T.current) return;
				let n = Yi(T.current);
				if (n && !T.current.contains(n)) return;
				e.preventDefault(), e.stopPropagation(), p.actions.close(), (t = p.state.button) == null || t.focus();
				break;
		}
	});
	f(() => {
		var t;
		e.static || g === wm.Closed && ((t = e.unmount) == null || t) && p.actions.setPanel(null);
	}, [
		g,
		e.unmount,
		e.static,
		p
	]), f(() => {
		if (v || !a || g !== wm.Open || !T.current) return;
		let e = Yi(T.current);
		T.current.contains(e) || Ss(T.current, cs.First);
	}, [
		v,
		a,
		T.current,
		g
	]);
	let ee = ia({
		open: g === wm.Open,
		close: p.actions.refocusableClose
	}), z = ga(E ? k() : {}, {
		ref: M,
		id: i,
		onKeyDown: R,
		onBlur: a && g === wm.Open ? (e) => {
			var t, n, r, i, a;
			let o = e.relatedTarget;
			o && T.current && ((t = T.current) != null && t.contains(o) || (p.actions.close(), ((r = (n = x.current)?.contains) != null && r.call(n, o) || (a = (i = S.current)?.contains) != null && a.call(i, o)) && o.focus({ preventScroll: !0 })));
		} : void 0,
		tabIndex: -1,
		style: {
			...d.style,
			...O,
			"--button-width": Co(I, _, !0).width
		},
		...Qs(L)
	}), B = Ld(), V = J(() => {
		let e = T.current;
		if (!e) return;
		function t() {
			ca(B.current, {
				[Id.Forwards]: () => {
					var t;
					Ss(e, cs.First) === ls.Error && ((t = p.state.afterPanelSentinel.current) == null || t.focus());
				},
				[Id.Backwards]: () => {
					var e;
					(e = p.state.button) == null || e.focus({ preventScroll: !0 });
				}
			});
		}
		t();
	}), te = J(() => {
		let e = T.current;
		if (!e) return;
		function t() {
			ca(B.current, {
				[Id.Forwards]: () => {
					if (!p.state.button) return;
					let e = ds(Ji(p.state.button) ?? document.body), t = e.indexOf(p.state.button), n = e.slice(0, t + 1), r = [...e.slice(t + 1), ...n];
					for (let e of r.slice()) if (e.dataset.headlessuiFocusGuard === "true" || A != null && A.contains(e)) {
						let t = r.indexOf(e);
						t !== -1 && r.splice(t, 1);
					}
					Ss(r, cs.First, { sorted: !1 });
				},
				[Id.Backwards]: () => {
					var t;
					Ss(e, cs.Previous) === ls.Error && ((t = p.state.button) == null || t.focus());
				}
			});
		}
		t();
	}), H = Y();
	return t.createElement(rd, null, t.createElement(Nm.Provider, { value: i }, t.createElement(yo, { value: p.actions.refocusableClose }, t.createElement(Td, {
		enabled: s ? e.static || I : !1,
		ownerDocument: N
	}, I && h && t.createElement(Na, {
		id: C,
		ref: x,
		features: ja.Focusable,
		"data-headlessui-focus-guard": !0,
		as: "button",
		type: "button",
		onFocus: V
	}), H({
		ourProps: z,
		theirProps: d,
		slot: ee,
		defaultTag: Hm,
		features: Um,
		visible: I,
		name: "Popover.Panel"
	}), I && h && t.createElement(Na, {
		id: w,
		ref: S,
		features: ja.Focusable,
		"data-headlessui-focus-guard": !0,
		as: "button",
		type: "button",
		onFocus: te
	})))));
}
var Gm = "div";
function Km(e, n) {
	let r = y(null), i = Z(r, n), [a, o] = b([]), s = J((e) => {
		o((t) => {
			let n = t.indexOf(e);
			if (n !== -1) {
				let e = t.slice();
				return e.splice(n, 1), e;
			}
			return t;
		});
	}), c = J((e) => (o((t) => [...t, e]), () => s(e))), l = J(() => {
		var e;
		let t = Ji(r.current);
		if (!t) return !1;
		let n = Yi(r.current);
		return (e = r.current) != null && e.contains(n) ? !0 : a.some((e) => t.getElementById(e.buttonId.current)?.contains(n) || t.getElementById(e.panelId.current)?.contains(n));
	}), u = J((e) => {
		for (let t of a) t.buttonId.current !== e && t.close();
	}), d = _(() => ({
		registerPopover: c,
		unregisterPopover: s,
		isFocusWithinPopoverGroup: l,
		closeOthers: u
	}), [
		c,
		s,
		l,
		u
	]), f = ia({}), p = e, m = { ref: i }, h = Y();
	return t.createElement(Nd, null, t.createElement(jm.Provider, { value: d }, h({
		ourProps: m,
		theirProps: p,
		slot: f,
		defaultTag: Gm,
		name: "Popover.Group"
	})));
}
var qm = X(Im), Jm = X(Rm), Ym = X(Vm), Xm = X(Vm), Zm = X(Wm), Qm = X(Km), $m = Object.assign(qm, {
	Button: Jm,
	Backdrop: Xm,
	Overlay: Ym,
	Panel: Zm,
	Group: Qm
}), eh = ((e) => (e[e.RegisterOption = 0] = "RegisterOption", e[e.UnregisterOption = 1] = "UnregisterOption", e))(eh || {}), th = {
	0(e, t) {
		let n = [...e.options, {
			id: t.id,
			element: t.element,
			propsRef: t.propsRef
		}];
		return {
			...e,
			options: bs(n, (e) => e.element.current)
		};
	},
	1(e, t) {
		let n = e.options.slice(), r = e.options.findIndex((e) => e.id === t.id);
		return r === -1 ? e : (n.splice(r, 1), {
			...e,
			options: n
		});
	}
}, nh = i(null);
nh.displayName = "RadioGroupDataContext";
function rh(e) {
	let t = u(nh);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <RadioGroup /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, rh), t;
	}
	return t;
}
var ih = i(null);
ih.displayName = "RadioGroupActionsContext";
function ah(e) {
	let t = u(ih);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <RadioGroup /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, ah), t;
	}
	return t;
}
function oh(e, t) {
	return ca(t.type, th, e, t);
}
var sh = "div";
function ch(e, n) {
	let r = m(), i = oa(), { id: a = `headlessui-radiogroup-${r}`, value: o, form: s, name: c, onChange: u, by: d, disabled: f = i || !1, defaultValue: p, tabIndex: h = 0, ...g } = e, b = xo(d), [x, S] = v(oh, { options: [] }), C = x.options, [w, T] = po(), [E, D] = io(), O = y(null), k = Z(O, n), A = wa(p), [j, M] = Ca(o, u, A), N = _(() => C.find((e) => !e.propsRef.current.disabled), [C]), P = _(() => C.some((e) => b(e.propsRef.current.value, j)), [C, j]), F = J((e) => {
		if (f || b(e, j)) return !1;
		let t = C.find((t) => b(t.propsRef.current.value, e))?.propsRef.current;
		return t != null && t.disabled ? !1 : (M?.(e), !0);
	}), I = J((e) => {
		if (!O.current) return;
		let t = C.filter((e) => e.propsRef.current.disabled === !1).map((e) => e.element.current);
		switch (e.key) {
			case Q.Enter:
				Oa(e.currentTarget);
				break;
			case Q.ArrowLeft:
			case Q.ArrowUp:
				if (e.preventDefault(), e.stopPropagation(), Ss(t, cs.Previous | cs.WrapAround) === ls.Success) {
					let e = C.find((e) => Xi(e.element.current));
					e && F(e.propsRef.current.value);
				}
				break;
			case Q.ArrowRight:
			case Q.ArrowDown:
				if (e.preventDefault(), e.stopPropagation(), Ss(t, cs.Next | cs.WrapAround) === ls.Success) {
					let e = C.find((e) => Xi(e.element.current));
					e && F(e.propsRef.current.value);
				}
				break;
			case Q.Space:
				{
					e.preventDefault(), e.stopPropagation();
					let t = C.find((e) => Xi(e.element.current));
					t && F(t.propsRef.current.value);
				}
				break;
		}
	}), L = J((e) => (S({
		type: 0,
		...e
	}), () => S({
		type: 1,
		id: e.id
	}))), R = _(() => ({
		value: j,
		firstOption: N,
		containsCheckedOption: P,
		disabled: f,
		compare: b,
		tabIndex: h,
		...x
	}), [
		j,
		N,
		P,
		f,
		b,
		h,
		x
	]), ee = _(() => ({
		registerOption: L,
		change: F
	}), [L, F]), z = {
		ref: k,
		id: a,
		role: "radiogroup",
		"aria-labelledby": w,
		"aria-describedby": E,
		onKeyDown: I
	}, B = ia({ value: j }), V = l(() => {
		if (A !== void 0) return F(A);
	}, [F, A]), te = Y();
	return t.createElement(D, { name: "RadioGroup.Description" }, t.createElement(T, { name: "RadioGroup.Label" }, t.createElement(ih.Provider, { value: ee }, t.createElement(nh.Provider, { value: R }, c != null && t.createElement(Ia, {
		disabled: f,
		data: { [c]: j || "on" },
		overrides: {
			type: "radio",
			checked: j != null
		},
		form: s,
		onReset: V
	}), te({
		ourProps: z,
		theirProps: g,
		slot: B,
		defaultTag: sh,
		name: "RadioGroup"
	})))));
}
var lh = "div";
function uh(e, n) {
	let r = rh("RadioGroup.Option"), i = ah("RadioGroup.Option"), a = m(), { id: o = `headlessui-radiogroup-option-${a}`, value: s, disabled: c = r.disabled || !1, autoFocus: l = !1, ...u } = e, d = y(null), f = Z(d, n), [p, h] = po(), [g, _] = io(), v = ea({
		value: s,
		disabled: c
	});
	q(() => i.registerOption({
		id: o,
		element: d,
		propsRef: v
	}), [
		o,
		i,
		d,
		v
	]);
	let b = J((e) => {
		var t;
		if (Za(e.currentTarget)) return e.preventDefault();
		i.change(s) && ((t = d.current) == null || t.focus());
	}), x = r.firstOption?.id === o, { isFocusVisible: S, focusProps: C } = Ii({ autoFocus: l }), { isHovered: w, hoverProps: T } = Hi({ isDisabled: c }), E = r.compare(r.value, s), D = ga({
		ref: f,
		id: o,
		role: "radio",
		"aria-checked": E ? "true" : "false",
		"aria-labelledby": p,
		"aria-describedby": g,
		"aria-disabled": c ? !0 : void 0,
		tabIndex: c ? -1 : E || !r.containsCheckedOption && x ? r.tabIndex : -1,
		onClick: c ? void 0 : b,
		autoFocus: l
	}, C, T), O = ia({
		checked: E,
		disabled: c,
		active: S,
		hover: w,
		focus: S,
		autofocus: l
	}), k = Y();
	return t.createElement(_, { name: "RadioGroup.Description" }, t.createElement(h, { name: "RadioGroup.Label" }, k({
		ourProps: D,
		theirProps: u,
		slot: O,
		defaultTag: lh,
		name: "RadioGroup.Option"
	})));
}
var dh = "span";
function fh(e, t) {
	let n = rh("Radio"), r = ah("Radio"), i = m(), a = za(), o = oa(), { id: s = a || `headlessui-radio-${i}`, value: c, disabled: l = n.disabled || o || !1, autoFocus: u = !1, ...d } = e, f = y(null), p = Z(f, t), h = fo(), g = ro(), _ = ea({
		value: c,
		disabled: l
	});
	q(() => r.registerOption({
		id: s,
		element: f,
		propsRef: _
	}), [
		s,
		r,
		f,
		_
	]);
	let v = J((e) => {
		var t;
		if (Za(e.currentTarget)) return e.preventDefault();
		r.change(c) && ((t = f.current) == null || t.focus());
	}), { isFocusVisible: b, focusProps: x } = Ii({ autoFocus: u }), { isHovered: S, hoverProps: C } = Hi({ isDisabled: l }), w = n.firstOption?.id === s, T = n.compare(n.value, c), E = ga({
		ref: p,
		id: s,
		role: "radio",
		"aria-checked": T ? "true" : "false",
		"aria-labelledby": h,
		"aria-describedby": g,
		"aria-disabled": l ? !0 : void 0,
		tabIndex: l ? -1 : T || !n.containsCheckedOption && w ? n.tabIndex : -1,
		autoFocus: u,
		onClick: l ? void 0 : v
	}, x, C), D = ia({
		checked: T,
		disabled: l,
		hover: S,
		focus: b,
		autofocus: u
	});
	return Y()({
		ourProps: E,
		theirProps: d,
		slot: D,
		defaultTag: dh,
		name: "Radio"
	});
}
var ph = X(ch), mh = X(uh), hh = X(fh), gh = Object.assign(ph, {
	Option: mh,
	Radio: hh,
	Label: _o,
	Description: co
}), _h = "rounded-md border border-stone-200 bg-white px-1.5 py-1 text-xs text-stone-700 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand", vh = /* @__PURE__ */ "🚀.✅.🐞.📌.⭐.🔥.💡.📝.🎨.🛠️.📅.⚠️.🎯.🔧.📦.🧪.🚧.💬.📈.🔍.❤️.🏷️.📂.🧩.⏰.🌟.✏️.📊.🙌.🧠.🌈.🔑".split(".");
function yh({ value: e, options: t, onChange: n, disabled: r = !1, portalClassName: i }) {
	let a = t.find((t) => t.value === e);
	return /* @__PURE__ */ w(zp, {
		value: e,
		onChange: n,
		disabled: r,
		children: [/* @__PURE__ */ w(Pp, {
			className: `${_h} flex w-full items-center justify-between gap-1 disabled:cursor-not-allowed disabled:bg-stone-50 disabled:opacity-60`,
			children: [/* @__PURE__ */ w("span", {
				className: "flex min-w-0 items-center gap-1.5",
				children: [a?.warning ? /* @__PURE__ */ C(Pt, { className: "h-3.5 w-3.5 shrink-0 text-amber-500" }) : a?.color ? /* @__PURE__ */ C("span", {
					className: "h-2.5 w-2.5 shrink-0 rounded-full",
					style: { backgroundColor: a.color },
					"aria-hidden": !0
				}) : null, /* @__PURE__ */ C("span", {
					className: "truncate",
					children: a?.label ?? e
				})]
			}), /* @__PURE__ */ C(bt, { className: "h-3.5 w-3.5 shrink-0 text-stone-400" })]
		}), /* @__PURE__ */ C(Ip, {
			anchor: "bottom start",
			className: `z-[60] w-[var(--button-width)] rounded-md border border-black/[0.06] bg-white py-1 text-xs shadow-lg [--anchor-gap:4px] focus:outline-none${i ? ` ${i}` : ""}`,
			children: t.map((t) => /* @__PURE__ */ w(Lp, {
				value: t.value,
				className: "flex cursor-pointer items-center justify-between gap-1 px-2 py-1 text-stone-700 data-[focus]:bg-stone-100",
				children: [/* @__PURE__ */ w("span", {
					className: "flex min-w-0 items-center gap-1.5",
					children: [t.warning ? /* @__PURE__ */ C(Pt, { className: "h-3.5 w-3.5 shrink-0 text-amber-500" }) : t.color ? /* @__PURE__ */ C("span", {
						className: "h-2.5 w-2.5 shrink-0 rounded-full",
						style: { backgroundColor: t.color },
						"aria-hidden": !0
					}) : null, /* @__PURE__ */ C("span", {
						className: "truncate",
						children: t.label
					})]
				}), t.value === e && /* @__PURE__ */ C(pt, { className: "h-3.5 w-3.5 shrink-0 text-brand" })]
			}, t.value))
		})]
	});
}
function bh({ value: e, onChange: t, disabled: n = !1, portalClassName: r }) {
	return /* @__PURE__ */ C("div", { children: /* @__PURE__ */ w(bm, {
		as: "div",
		className: "relative inline-block",
		children: [/* @__PURE__ */ C(mm, {
			disabled: n,
			className: "flex h-7 w-9 items-center justify-center rounded-md border border-stone-200 bg-white text-base leading-none hover:border-brand focus:outline-none focus:ring-1 focus:ring-brand disabled:cursor-not-allowed disabled:bg-stone-50 disabled:opacity-60",
			children: e ? /* @__PURE__ */ C("span", { children: e }) : /* @__PURE__ */ C(Rt, { className: "h-4 w-4 text-stone-400" })
		}), /* @__PURE__ */ w(hm, {
			anchor: "bottom start",
			className: `z-[60] w-[232px] rounded-lg border border-black/[0.06] bg-white p-2 shadow-lg [--anchor-gap:4px] focus:outline-none${r ? ` ${r}` : ""}`,
			children: [/* @__PURE__ */ C("div", {
				className: "grid grid-cols-8 gap-0.5",
				children: vh.map((n) => /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ C("button", {
					type: "button",
					onClick: () => t(n),
					className: `flex h-6 w-6 items-center justify-center rounded text-base hover:bg-stone-100 data-[focus]:bg-stone-100 ${e === n ? "bg-brand-soft" : ""}`,
					children: n
				}) }, n))
			}), /* @__PURE__ */ C("div", {
				className: "mt-1 border-t border-black/[0.05] pt-1",
				children: /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					onClick: () => t(""),
					className: "flex w-full items-center gap-1 rounded px-2 py-1 text-xs text-stone-500 hover:bg-stone-100 data-[focus]:bg-stone-100",
					children: [/* @__PURE__ */ C(kn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "zOc0vf" })]
				}) })
			})]
		})]
	}) });
}
function xh({ value: e, options: t, onChange: n, disabled: r = !1, portalClassName: i, emptyLabel: a, emptyMessage: o }) {
	let s = (e) => e.value ?? e.label, c = new Map(t.map((e) => [s(e), e])), l = [...t, ...e.filter((e) => !c.has(e)).map((e) => ({
		value: e,
		label: e,
		color: null
	}))], u = (t) => n(e.includes(t) ? e.filter((e) => e !== t) : [...e, t]);
	return /* @__PURE__ */ w(bm, {
		as: "div",
		className: "relative inline-block w-full",
		children: [/* @__PURE__ */ w(mm, {
			disabled: r,
			className: `${_h} flex w-full items-center justify-between gap-1 disabled:cursor-not-allowed disabled:bg-stone-50 disabled:opacity-60`,
			children: [/* @__PURE__ */ C("span", {
				className: "truncate",
				children: e.length ? e.map((e) => c.get(e)?.label ?? e).join(", ") : a ?? G._({ id: "cfaWH-" })
			}), /* @__PURE__ */ C(bt, { className: "h-3.5 w-3.5 shrink-0 text-stone-400" })]
		}), /* @__PURE__ */ w(hm, {
			anchor: "bottom start",
			className: `z-[60] max-h-56 w-[var(--button-width)] overflow-y-auto rounded-md border border-black/[0.06] bg-white py-1 text-xs shadow-lg [--anchor-gap:4px] focus:outline-none${i ? ` ${i}` : ""}`,
			children: [l.length === 0 && /* @__PURE__ */ C("div", {
				className: "px-2 py-1 text-stone-400",
				children: o ?? G._({ id: "GKu3m4" })
			}), l.map((t) => {
				let n = s(t);
				return /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					onClick: (e) => {
						e.preventDefault(), u(n);
					},
					className: "flex w-full items-center gap-1.5 px-2 py-1 text-stone-700 data-[focus]:bg-stone-100",
					children: [
						/* @__PURE__ */ C("span", {
							className: `h-2.5 w-2.5 rounded-full ${t.color ? "" : "bg-stone-300"}`,
							style: t.color ? { backgroundColor: t.color } : void 0
						}),
						/* @__PURE__ */ C("span", {
							className: "flex-1 truncate text-left",
							children: t.label
						}),
						e.includes(n) && /* @__PURE__ */ C(pt, { className: "h-3.5 w-3.5 text-brand" })
					]
				}) }, n);
			})]
		})]
	});
}
//#endregion
//#region ../../shared/components/board/BoardPeek.tsx
function Sh({ card: e, boardTitle: t, statusOptions: n, swimlaneOptions: r, swimlaneDisabled: i, assigneeOptions: a, tagOptions: o, fields: s, onAddField: c, dependencyCards: u, childCards: d, onOpenCard: p, onAddChild: m, loadNotes: h, onUploadAttachment: g, loadComments: _, addComment: v, updateComment: x, deleteComment: T, toggleReaction: E, resolveComment: D, currentUser: O, loadActivity: k, renderMarkdownToContainer: A, renderMarkdownToHtml: j, portalClassName: M, supplement: N, readOnly: P, onBack: F, onChange: I, onCloseRequestReady: L, onClose: R, onDelete: ee, onOpenFull: B }) {
	let [V, te] = b(""), [H, U] = b(""), [ne, re] = b(!1), [ie, ae] = b(""), oe = y(0), [W, se] = b(e), [ce, le] = b(e.notes ?? ""), [ue, de] = b(P ? "preview" : "write"), [fe, pe] = b(""), [me, he] = b(!1), [ge, _e] = b([]), [ve, ye] = b(!1), [Se, Ce] = b(""), [we, Ee] = b(0), [De, Oe] = b(""), [Ae, Me] = b([]), [Ne, Pe] = b(!1), [Ie, Re] = b(""), [ze, Be] = b(0), [Ve, He] = b(""), [Ue, We] = b(0), [Ge, Ke] = b(!1), qe = y(null), Je = y(null), Ye = y(null), Xe = y({}), Qe = y(I), $e = y(null), et = y(null), tt = y(/* @__PURE__ */ new Set()), nt = y(!1), it = y(!!P);
	it.current = !!P;
	let at = l((e) => {
		if (it.current || Object.keys(e).length === 0) return Promise.resolve();
		let t;
		return We((e) => e + 1), t = Promise.resolve(Qe.current(e)).then(() => {
			let t = $e.current;
			if (!t) return;
			let n = Object.fromEntries(Object.entries(t).filter(([t]) => !Object.prototype.hasOwnProperty.call(e, t)));
			$e.current = Object.keys(n).length > 0 ? n : null, !$e.current && !et.current && He("");
		}, (t) => {
			$e.current = {
				...$e.current ?? {},
				...e
			}, He(xe(t, G._({ id: "5nNdrW" })));
		}).finally(() => {
			tt.current.delete(t), We((e) => Math.max(0, e - 1));
		}), tt.current.add(t), t;
	}, []), ot = l((e = {}) => {
		Ye.current && clearTimeout(Ye.current), Ye.current = null;
		let t = {
			...Xe.current,
			...e
		};
		return Xe.current = {}, at(t);
	}, [at]), st = l(async (e) => {
		if (!nt.current) {
			for (nt.current = !0, Ke(!0), await ot(); tt.current.size > 0;) await Promise.all([...tt.current]);
			if ($e.current || Object.keys(Xe.current).length > 0) {
				nt.current = !1, Ke(!1);
				return;
			}
			try {
				await e(), et.current = null, He("");
			} catch (t) {
				et.current = e, He(xe(t, G._({ id: "5nNdrW" })));
			} finally {
				nt.current = !1, Ke(!1);
			}
		}
	}, [ot]), ct = l(() => st(R), [R, st]);
	f(() => (L?.(() => {
		ct();
	}), () => L?.(null)), [L, ct]), f(() => {
		if (oe.current += 1, se(e), le(e.notes ?? ""), U(""), re(!1), ae(""), $e.current = null, et.current = null, Xe.current = {}, He(""), nt.current = !1, Ke(!1), h) {
			let t = !1;
			return h(e.id).then((e) => {
				t || le(e);
			}), () => {
				t = !0;
			};
		}
	}, [e.id]), f(() => {
		let e = window.setTimeout(() => qe.current?.focus(), 0);
		return () => window.clearTimeout(e);
	}, [e.id]), f(() => () => {
		ot();
	}, [e.id, ot]), f(() => {
		P && (Ye.current && clearTimeout(Ye.current), Ye.current = null, Xe.current = {}, $e.current = null, nt.current = !1, Ke(!1), He(""), de("preview"));
	}, [P]), f(() => {
		if (!_) {
			_e([]), ye(!1), Ce("");
			return;
		}
		let t = !1;
		return Oe(""), ye(!0), Ce(""), _(e.id).then((e) => {
			t || (_e(e), ye(!1));
		}).catch((e) => {
			t || (ye(!1), Ce(xe(e, G._({ id: "ntiMEf" }))));
		}), () => {
			t = !0;
		};
	}, [e.id, we]), f(() => {
		if (!k) {
			Me([]), Pe(!1), Re("");
			return;
		}
		let t = !1;
		return Me([]), Pe(!0), Re(""), k(e.id).then((e) => {
			t || (Me(e), Pe(!1));
		}).catch((e) => {
			t || (Pe(!1), Re(xe(e, G._({ id: "N2tLf0" }))));
		}), () => {
			t = !0;
		};
	}, [
		ze,
		e.id,
		k
	]);
	let ut = async () => {
		let t = De.trim();
		if (!(P || !t || !v)) try {
			let n = await v(e.id, t);
			_e((e) => [...e, n]), Oe("");
		} catch {}
	}, dt = async (e) => {
		if (!(P || !T)) try {
			await T(e), _e((t) => t.filter((t) => t.id !== e && t.parentId !== e));
		} catch {}
	}, ft = (e) => _e((t) => t.map((t) => t.id === e.id ? e : t)), pt = ge.filter((e) => !e.parentId), mt = /* @__PURE__ */ new Map();
	for (let e of ge) {
		if (!e.parentId) continue;
		let t = mt.get(e.parentId);
		t ? t.push(e) : mt.set(e.parentId, [e]);
	}
	let ht = l((e) => {
		P || (Xe.current = {
			...Xe.current,
			...e
		}, Qe.current = I, Ye.current && clearTimeout(Ye.current), Ye.current = setTimeout(() => ot(), 350));
	}, [
		ot,
		I,
		P
	]), K = (e, t = !1) => {
		P || (se((t) => ({
			...t,
			...e
		})), t ? (Qe.current = I, ot(e)) : ht(e));
	}, gt = (e) => {
		P || (le(e), ht({ notes: e }));
	};
	f(() => {
		if (!(ue !== "preview" || !Je.current)) {
			if (A) {
				A(ce, Je.current);
				return;
			}
			Je.current.textContent = ce;
		}
	}, [
		ue,
		ce,
		A
	]);
	let _t = W.tags.map((e) => e.label), yt = W.attachments ?? [], bt = (e) => K({ attachments: e }, !0), xt = (e) => {
		let t = e.trim();
		t && !yt.includes(t) && bt([...yt, t]);
	}, St = async () => {
		let e = H.trim();
		if (P || !e || !m || ne) return;
		let t = oe.current + 1;
		oe.current = t, re(!0), ae("");
		try {
			if (await m(e), oe.current !== t) return;
			U("");
		} catch {
			if (oe.current !== t) return;
			ae(G._({ id: "rfI3Fa" }));
		} finally {
			oe.current === t && re(!1);
		}
	}, Ct = async (e) => {
		if (!(P || !e || !g)) {
			he(!0);
			try {
				xt(await g(e));
			} finally {
				he(!1);
			}
		}
	}, wt = /* @__PURE__ */ new Map(), Tt = new Map((u ?? []).map((e) => [e.slug, e])), Dt = /* @__PURE__ */ new Map(), Ot = /* @__PURE__ */ new Map();
	for (let e of u ?? []) {
		wt.set(e.title, (wt.get(e.title) ?? 0) + 1);
		let t = e.slug.split("/").filter(Boolean), n = t[t.length - 1] ?? e.slug, r = Dt.get(n);
		r ? r.push(e) : Dt.set(n, [e]);
		for (let n = 1; n < t.length - 1; n += 1) {
			let r = t.slice(n).join("/"), i = Ot.get(r);
			Ot.set(r, i === void 0 || i === e ? e : null);
		}
	}
	let kt = (u ?? []).map((e) => ({
		value: e.slug,
		label: (wt.get(e.title) ?? 0) > 1 ? `${e.title} · ${e.slug}` : e.title
	})), At = (e) => {
		if (!e || Tt.has(e)) return e;
		if (!e.includes("/")) {
			let t = Dt.get(e) ?? [];
			return t.length === 1 ? t[0].slug : e;
		}
		return Ot.get(e)?.slug ?? e;
	}, jt = (e) => /* @__PURE__ */ C(xh, {
		value: (W[e] ?? []).map(At),
		options: kt,
		onChange: (t) => K({ [e]: t }, !0),
		disabled: P,
		portalClassName: M,
		emptyLabel: G._({ id: "AmiJYR" }),
		emptyMessage: G._({ id: "Zot9XS" })
	});
	return /* @__PURE__ */ w("div", {
		className: "flex h-full w-full flex-col overflow-hidden bg-white",
		children: [
			/* @__PURE__ */ w("header", {
				className: "flex h-14 shrink-0 items-center gap-2 border-b border-line px-5",
				children: [
					F && /* @__PURE__ */ C("button", {
						type: "button",
						onClick: () => void st(F),
						title: G._({ id: "z68Wjp" }),
						"aria-label": G._({ id: "z68Wjp" }),
						className: "-ml-2 rounded-lg p-1.5 text-stone-500 outline-none transition hover:bg-stone-100 hover:text-brand-dark focus-visible:ring-2 focus-visible:ring-brand",
						children: /* @__PURE__ */ C(ke, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ C("span", {
						className: "flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft text-brand-dark",
						children: W.icon ? /* @__PURE__ */ C("span", {
							className: "text-sm",
							children: W.icon
						}) : /* @__PURE__ */ C(pn, { className: "h-4 w-4" })
					}),
					t && /* @__PURE__ */ C("span", {
						className: "max-w-48 truncate text-xs font-medium text-brand-gray",
						children: t
					}),
					/* @__PURE__ */ C(vt, { className: "h-3.5 w-3.5 text-stone-300" }),
					/* @__PURE__ */ C("span", {
						className: "text-xs font-semibold text-stone-700",
						children: W.ticket ?? /* @__PURE__ */ C(z, { id: "kryGs-" })
					}),
					/* @__PURE__ */ w("div", {
						className: "ml-auto flex items-center gap-1",
						children: [
							B && /* @__PURE__ */ C("button", {
								type: "button",
								onClick: () => void st(B),
								disabled: Ge,
								title: G._({ id: "pKztsX" }),
								className: "rounded-lg p-1.5 text-stone-400 outline-none transition hover:bg-stone-100 hover:text-brand-dark focus-visible:ring-2 focus-visible:ring-brand",
								children: /* @__PURE__ */ C(Fe, { className: "h-4 w-4" })
							}),
							ee && !P && /* @__PURE__ */ C("button", {
								type: "button",
								onClick: () => void st(ee),
								disabled: Ge,
								title: G._({ id: "nabda1" }),
								className: "rounded-lg p-1.5 text-stone-400 outline-none transition hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-red-500",
								children: /* @__PURE__ */ C(xn, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ C("button", {
								type: "button",
								onClick: () => void ct(),
								disabled: Ge,
								title: G._({ id: "yz7wBu" }),
								"aria-label": G._({ id: "yz7wBu" }),
								className: "rounded-lg p-1.5 text-stone-400 outline-none transition hover:bg-stone-100 hover:text-stone-700 focus-visible:ring-2 focus-visible:ring-brand",
								children: /* @__PURE__ */ C(kn, { className: "h-4 w-4" })
							})
						]
					})
				]
			}),
			(Ve || Ue > 0) && /* @__PURE__ */ w("div", {
				className: `mx-4 mt-3 flex items-center gap-3 rounded-lg border px-3 py-2 text-xs ${Ve ? "border-red-100 bg-red-50 text-red-700" : "border-brand/15 bg-brand-soft/40 text-brand-dark"}`,
				role: Ve ? "alert" : "status",
				children: [/* @__PURE__ */ C("span", {
					className: "min-w-0 flex-1",
					children: Ve || G._({ id: "-yOx8u" })
				}), Ve && /* @__PURE__ */ w("button", {
					type: "button",
					disabled: P || !$e.current && !et.current,
					onClick: () => {
						let e = $e.current;
						e ? at(e) : et.current && st(et.current);
					},
					className: "inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-medium outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50",
					children: [/* @__PURE__ */ C(je, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "6gRgw8" })]
				})]
			}),
			/* @__PURE__ */ w("div", {
				className: "flex min-h-0 flex-1 flex-col lg:flex-row",
				children: [/* @__PURE__ */ w("main", {
					className: "min-h-0 min-w-0 flex-1 overflow-y-auto px-6 py-6 sm:px-8 lg:px-12",
					children: [
						/* @__PURE__ */ C("input", {
							ref: qe,
							autoFocus: !0,
							readOnly: P,
							className: "w-full bg-transparent text-2xl font-semibold tracking-[-0.025em] text-stone-950 outline-none placeholder:text-stone-300 focus-visible:ring-2 focus-visible:ring-brand sm:text-[1.75rem] read-only:cursor-default",
							placeholder: G._({ id: "gLDJuJ" }),
							value: W.title,
							onChange: (e) => K({ title: e.target.value })
						}),
						/* @__PURE__ */ w("section", {
							className: "mt-7",
							children: [/* @__PURE__ */ w("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ C("span", {
									className: "text-xs font-semibold text-stone-700",
									children: /* @__PURE__ */ C(z, { id: "Nu4oKW" })
								}), /* @__PURE__ */ C("button", {
									type: "button",
									onClick: () => de((e) => e === "write" ? "preview" : "write"),
									className: "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-stone-500 hover:bg-stone-100",
									children: ue === "write" ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C(It, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "rdUucN" })] }) : /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C(nn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "i4_LY_" })] })
								})]
							}), ue === "write" ? /* @__PURE__ */ C("textarea", {
								readOnly: P,
								className: "mt-2 min-h-[280px] w-full resize-y rounded-xl border border-stone-200 bg-stone-50/35 px-4 py-3 text-sm leading-6 text-stone-800 outline-none transition focus:border-brand/50 focus:bg-white focus:ring-4 focus:ring-brand/5",
								value: ce,
								placeholder: G._({ id: "abUZlY" }),
								onChange: (e) => gt(e.target.value)
							}) : /* @__PURE__ */ C("article", {
								ref: Je,
								className: `preview mt-2 min-h-[280px] rounded-xl border border-stone-100 bg-stone-50/20 px-4 py-3 text-sm${A ? "" : " whitespace-pre-wrap"}`
							})]
						}),
						(m || (d?.length ?? 0) > 0) && /* @__PURE__ */ w("section", {
							className: "mt-8 border-t border-line pt-6",
							children: [
								/* @__PURE__ */ w("span", {
									className: "text-xs font-semibold text-stone-700",
									children: [/* @__PURE__ */ C(z, { id: "bzjBcL" }), (d?.length ?? 0) > 0 && /* @__PURE__ */ w("span", {
										className: "ml-1.5 font-normal text-stone-400",
										children: [
											d.filter((e) => e.done).length,
											"/",
											d.length
										]
									})]
								}),
								/* @__PURE__ */ C("ul", {
									className: "mt-2 space-y-1.5",
									children: (d ?? []).map((e) => /* @__PURE__ */ C("li", { children: /* @__PURE__ */ w("button", {
										type: "button",
										className: "flex w-full items-center gap-2 rounded-xl border border-stone-100 bg-stone-50/55 px-3 py-2 text-left text-xs transition hover:border-brand/25 hover:bg-brand-soft/20",
										onClick: () => {
											p && st(() => p(e.id));
										},
										title: G._({ id: "fEqHZq" }),
										children: [
											/* @__PURE__ */ C("span", { className: `h-2 w-2 shrink-0 rounded-full ${e.done ? "bg-emerald-500" : "bg-stone-300"}` }),
											/* @__PURE__ */ w("span", {
												className: `min-w-0 flex-1 truncate ${e.done ? "text-stone-400 line-through" : "text-stone-700"}`,
												children: [e.icon && /* @__PURE__ */ C("span", {
													className: "mr-1",
													children: e.icon
												}), e.title]
											}),
											/* @__PURE__ */ C("span", {
												className: "shrink-0 text-[10px] text-stone-400",
												children: e.statusName
											})
										]
									}) }, e.id))
								}),
								m && !P && /* @__PURE__ */ w("form", {
									className: "mt-2",
									onSubmit: (e) => {
										e.preventDefault(), St();
									},
									children: [/* @__PURE__ */ C("input", {
										className: "rounded-md border border-stone-200 bg-white px-1.5 py-1 text-xs text-stone-700 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand w-full",
										placeholder: G._({ id: "OR4WQZ" }),
										value: H,
										disabled: ne,
										onChange: (e) => U(e.target.value),
										onKeyDown: (e) => {
											e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), St());
										}
									}), ie && /* @__PURE__ */ C("p", {
										className: "mt-1 text-[11px] text-red-600",
										role: "alert",
										children: ie
									})]
								})
							]
						}),
						/* @__PURE__ */ w("section", {
							className: "mt-8 border-t border-line pt-6",
							children: [
								/* @__PURE__ */ w("span", {
									className: "inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700",
									children: [/* @__PURE__ */ C(en, { className: "h-3.5 w-3.5 text-stone-400" }), /* @__PURE__ */ C(z, { id: "w_Sphq" })]
								}),
								yt.length > 0 && /* @__PURE__ */ C("div", {
									className: "mt-2 grid gap-1.5 sm:grid-cols-2",
									children: yt.map((e) => /* @__PURE__ */ w("div", {
										className: "flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-2 text-xs",
										children: [
											/* @__PURE__ */ C(en, { className: "h-3.5 w-3.5 shrink-0 text-stone-400" }),
											Rn(e) ? /* @__PURE__ */ C("a", {
												href: e,
												target: "_blank",
												rel: "noreferrer",
												className: "flex-1 truncate text-brand-dark hover:underline",
												title: e,
												children: Ln(e)
											}) : /* @__PURE__ */ w("span", {
												className: "flex-1 truncate text-stone-500",
												title: G._({
													id: "w7E-FA",
													values: { url: e }
												}),
												children: [
													Ln(e),
													" ",
													/* @__PURE__ */ w("span", {
														className: "text-red-500",
														children: [
															"(",
															G._({ id: "1lWHP7" }),
															")"
														]
													})
												]
											}),
											!P && /* @__PURE__ */ C("button", {
												type: "button",
												onClick: () => bt(yt.filter((t) => t !== e)),
												title: G._({ id: "t_YqKh" }),
												className: "rounded p-0.5 text-stone-400 hover:text-red-600",
												children: /* @__PURE__ */ C(kn, { className: "h-3.5 w-3.5" })
											})
										]
									}, e))
								}),
								!P && /* @__PURE__ */ w("div", {
									className: "mt-2 flex items-center gap-2",
									children: [/* @__PURE__ */ C("form", {
										className: "flex-1",
										onSubmit: (e) => {
											e.preventDefault(), xt(fe), pe("");
										},
										children: /* @__PURE__ */ C("input", {
											className: "rounded-md border border-stone-200 bg-white px-1.5 py-1 text-xs text-stone-700 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand w-full",
											placeholder: G._({ id: "Pvpx7b" }),
											value: fe,
											onChange: (e) => pe(e.target.value)
										})
									}), g && /* @__PURE__ */ w("label", {
										className: "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs text-stone-600 hover:border-brand/40 hover:text-brand-dark",
										children: [
											/* @__PURE__ */ C(Le, { className: "h-3.5 w-3.5" }),
											me ? /* @__PURE__ */ C(z, { id: "gANddk" }) : /* @__PURE__ */ C(z, { id: "ONWvwQ" }),
											/* @__PURE__ */ C("input", {
												type: "file",
												className: "hidden",
												disabled: me,
												onChange: (e) => {
													Ct(e.target.files?.[0]), e.target.value = "";
												}
											})
										]
									})]
								})
							]
						}),
						_ && /* @__PURE__ */ w("section", {
							className: "mt-8 border-t border-line pt-6",
							children: [
								/* @__PURE__ */ w("span", {
									className: "inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700",
									children: [/* @__PURE__ */ C(lt, { className: "h-3.5 w-3.5 text-stone-400" }), /* @__PURE__ */ C(z, { id: "VbyRUy" })]
								}),
								Se ? /* @__PURE__ */ w("div", {
									className: "mt-2 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700",
									role: "alert",
									children: [/* @__PURE__ */ C("span", {
										className: "min-w-0 flex-1 truncate",
										children: Se
									}), /* @__PURE__ */ w("button", {
										type: "button",
										onClick: () => Ee((e) => e + 1),
										className: "inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-medium outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-red-500",
										children: [/* @__PURE__ */ C(je, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "6gRgw8" })]
									})]
								}) : ve ? /* @__PURE__ */ w("div", {
									className: "mt-2 space-y-2",
									"aria-label": G._({ id: "tR1uEq" }),
									children: [/* @__PURE__ */ C("div", { className: "h-10 animate-pulse rounded-lg bg-stone-100" }), /* @__PURE__ */ C("div", { className: "h-10 animate-pulse rounded-lg bg-stone-100" })]
								}) : /* @__PURE__ */ w("ul", {
									className: "mt-2 space-y-2",
									children: [pt.map((t) => /* @__PURE__ */ C(Nh, {
										root: t,
										replies: mt.get(t.id) ?? [],
										currentUser: O,
										canReply: !!v && !P,
										onReply: v && !P ? async (n) => {
											let r = await v(e.id, n, t.id);
											_e((e) => [...e, r]);
										} : void 0,
										onEdit: x && !P ? async (e, t) => {
											let n = await x(e, t);
											ft(n);
										} : void 0,
										onDelete: T && !P ? (e) => void dt(e) : void 0,
										onReact: E && !P ? async (e, t) => {
											ft(await E(e, t));
										} : void 0,
										onResolve: D && !P ? async (e) => {
											ft(await D(t.id, e));
										} : void 0,
										renderMarkdownToHtml: j
									}, t.id)), ge.length === 0 && /* @__PURE__ */ C("li", {
										className: "text-xs text-stone-400",
										children: /* @__PURE__ */ C(z, { id: "Mm72la" })
									})]
								}),
								v && !P && /* @__PURE__ */ w("form", {
									className: "mt-3",
									onSubmit: (e) => {
										e.preventDefault(), ut();
									},
									children: [/* @__PURE__ */ C("textarea", {
										className: "w-full resize-y rounded-xl border border-stone-200 p-3 text-xs text-stone-800 outline-none focus:border-brand focus:ring-4 focus:ring-brand/5",
										rows: 3,
										placeholder: G._({ id: "HrmW6B" }),
										value: De,
										onChange: (e) => Oe(e.target.value),
										onKeyDown: (e) => {
											e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), ut());
										}
									}), /* @__PURE__ */ C("div", {
										className: "mt-2 flex justify-end",
										children: /* @__PURE__ */ C("button", {
											type: "submit",
											disabled: !De.trim(),
											className: "rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40",
											children: /* @__PURE__ */ C(z, { id: "NBdIgR" })
										})
									})]
								})
							]
						}),
						k && /* @__PURE__ */ w("section", {
							className: "mb-3 mt-8 border-t border-line pt-6",
							children: [/* @__PURE__ */ w("div", {
								className: "flex items-center gap-1.5 text-xs font-semibold text-stone-700",
								children: [
									/* @__PURE__ */ C(Et, { className: "h-3.5 w-3.5 text-stone-400" }),
									/* @__PURE__ */ C(z, { id: "XJOV1Y" }),
									Ne && /* @__PURE__ */ C("span", {
										className: "ml-auto text-[10px] font-normal text-stone-400",
										children: /* @__PURE__ */ C(z, { id: "Pwqkdw" })
									})
								]
							}), Ie ? /* @__PURE__ */ w("div", {
								className: "mt-2 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700",
								role: "alert",
								children: [/* @__PURE__ */ C("span", {
									className: "min-w-0 flex-1 truncate",
									children: Ie
								}), /* @__PURE__ */ w("button", {
									type: "button",
									onClick: () => Be((e) => e + 1),
									className: "inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-medium outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-red-500",
									children: [/* @__PURE__ */ C(je, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "6gRgw8" })]
								})]
							}) : Ne ? /* @__PURE__ */ w("div", {
								className: "mt-2 space-y-2",
								"aria-label": G._({ id: "-0gKc0" }),
								children: [/* @__PURE__ */ C("div", { className: "h-10 animate-pulse rounded-lg bg-stone-100" }), /* @__PURE__ */ C("div", { className: "h-10 animate-pulse rounded-lg bg-stone-100" })]
							}) : Ae.length === 0 ? /* @__PURE__ */ C("p", {
								className: "mt-2 text-xs text-stone-400",
								children: /* @__PURE__ */ C(z, { id: "aXFOuf" })
							}) : /* @__PURE__ */ C("ul", {
								className: "mt-2 space-y-2",
								children: Ae.map((e, t) => /* @__PURE__ */ C(Dh, { event: e }, e.id ?? `${e.at}-${t}`))
							})]
						})
					]
				}), /* @__PURE__ */ w("aside", {
					className: "max-h-[46%] shrink-0 overflow-y-auto border-t border-line bg-stone-50/70 px-5 py-5 lg:max-h-none lg:w-80 lg:border-l lg:border-t-0",
					children: [
						/* @__PURE__ */ C("h2", {
							className: "text-xs font-semibold text-stone-800",
							children: /* @__PURE__ */ C(z, { id: "l_UFPv" })
						}),
						/* @__PURE__ */ w("div", {
							className: "mt-4 space-y-1",
							children: [
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(Rt, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "wwu18a" }),
									children: /* @__PURE__ */ C(bh, {
										value: W.icon,
										onChange: (e) => K({ icon: e }, !0),
										disabled: P,
										portalClassName: M
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(pn, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "uAQUqI" }),
									children: /* @__PURE__ */ C(yh, {
										value: W.columnKey,
										options: n,
										onChange: (e) => K({ columnKey: e }, !0),
										disabled: P,
										portalClassName: M
									})
								}),
								r && /* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(pn, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "fVlS4-" }),
									children: /* @__PURE__ */ C(yh, {
										value: W.swimlaneKey ?? "",
										options: r,
										onChange: (e) => K({ swimlaneKey: e || null }, !0),
										disabled: i || P,
										portalClassName: M
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(Bt, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "1hKEom" }),
									children: /* @__PURE__ */ C(yh, {
										value: W.priority ?? "none",
										options: Bn.map((e) => ({
											value: e,
											label: be(e)
										})),
										onChange: (e) => K({ priority: e }, !0),
										disabled: P,
										portalClassName: M
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(Tn, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "ojKCLU" }),
									children: a ? /* @__PURE__ */ C(yh, {
										value: W.assignee ?? "",
										options: [{
											value: "",
											label: G._({ id: "EbMPZJ" })
										}, ...a],
										onChange: (e) => K({ assignee: e || null }, !0),
										disabled: P,
										portalClassName: M
									}) : /* @__PURE__ */ C("input", {
										className: `${_h} w-full`,
										value: W.assignee ?? "",
										placeholder: "—",
										readOnly: P,
										onChange: (e) => K({ assignee: e.target.value })
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(rt, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "tXkhj_" }),
									children: /* @__PURE__ */ C("input", {
										type: "date",
										"aria-label": G._({ id: "tXkhj_" }),
										className: `${_h} w-full read-only:cursor-default read-only:bg-stone-50 read-only:opacity-70`,
										value: W.start ?? "",
										readOnly: P,
										onChange: (e) => K({ start: e.target.value || null }, !0)
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(rt, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "Gpfctt" }),
									children: /* @__PURE__ */ C("input", {
										type: "date",
										"aria-label": G._({ id: "Gpfctt" }),
										className: `${_h} w-full read-only:cursor-default read-only:bg-stone-50 read-only:opacity-70`,
										value: W.due ?? "",
										readOnly: P,
										onChange: (e) => K({ due: e.target.value || null }, !0)
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(Ze, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "_kpR4w" }),
									children: /* @__PURE__ */ C("input", {
										type: "date",
										"aria-label": G._({ id: "_kpR4w" }),
										className: `${_h} w-full read-only:cursor-default read-only:bg-stone-50 read-only:opacity-70`,
										value: W.reminder ?? "",
										readOnly: P,
										onChange: (e) => K({ reminder: e.target.value || null }, !0)
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(Te, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "RS0o7b" }),
									children: /* @__PURE__ */ C(yh, {
										value: W.archived ? "archived" : "active",
										options: [{
											value: "active",
											label: G._({ id: "F6pfE9" })
										}, {
											value: "archived",
											label: G._({ id: "TdfEV7" })
										}],
										onChange: (e) => K({ archived: e === "archived" }, !0),
										disabled: P,
										portalClassName: M
									})
								}),
								/* @__PURE__ */ C(Oh, {
									icon: /* @__PURE__ */ C(yn, { className: "h-4 w-4" }),
									label: /* @__PURE__ */ C(z, { id: "OYHzN1" }),
									children: o ? /* @__PURE__ */ C(xh, {
										value: _t,
										options: o.map((e) => ({
											label: e.label,
											color: e.color
										})),
										onChange: (e) => K({ tags: e.map((e) => o.find((t) => t.label === e) ?? { label: e }) }, !0),
										disabled: P,
										portalClassName: M
									}) : /* @__PURE__ */ C("input", {
										className: `${_h} w-full`,
										value: _t.join(", "),
										placeholder: G._({ id: "S5Qbb1" }),
										readOnly: P,
										onChange: (e) => K({ tags: e.target.value.split(",").map((e) => e.trim()).filter(Boolean).map((e) => ({ label: e })) })
									})
								})
							]
						}),
						(s?.length || c) && /* @__PURE__ */ w("div", {
							className: "mt-6 border-t border-line pt-5",
							children: [/* @__PURE__ */ C("h3", {
								className: "text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-400",
								children: /* @__PURE__ */ C(z, { id: "oPwQt4" })
							}), /* @__PURE__ */ w("div", {
								className: "mt-2 space-y-2",
								children: [s?.map((e) => /* @__PURE__ */ w("label", {
									className: "block",
									children: [/* @__PURE__ */ C("span", {
										className: "mb-1 block truncate text-[11px] text-brand-gray",
										title: e.label,
										children: e.label
									}), /* @__PURE__ */ C("input", {
										type: e.type === "number" ? "number" : e.type === "date" ? "date" : "text",
										className: "rounded-md border border-stone-200 bg-white px-1.5 py-1 text-xs text-stone-700 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand w-full",
										value: W.custom?.[e.key] ?? "",
										readOnly: P,
										onChange: (t) => K({ custom: {
											...W.custom ?? {},
											[e.key]: t.target.value
										} }, e.type === "date" || e.type === "number")
									})]
								}, e.key)), c && !P && /* @__PURE__ */ C("form", {
									onSubmit: (e) => {
										e.preventDefault();
										let t = V.trim();
										t && (c(t), te(""));
									},
									children: /* @__PURE__ */ C("input", {
										className: "rounded-md border border-stone-200 bg-white px-1.5 py-1 text-xs text-stone-700 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand w-full",
										placeholder: G._({ id: "yEbJGs" }),
										value: V,
										onChange: (e) => te(e.target.value)
									})
								})]
							})]
						}),
						u && /* @__PURE__ */ w("div", {
							className: "mt-6 border-t border-line pt-5",
							children: [/* @__PURE__ */ C("h3", {
								className: "text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-400",
								children: /* @__PURE__ */ C(z, { id: "g87L9j" })
							}), /* @__PURE__ */ w("div", {
								className: "mt-2 space-y-2",
								children: [
									/* @__PURE__ */ C(kh, {
										label: /* @__PURE__ */ C(z, { id: "--lIxB" }),
										children: jt("blockedBy")
									}),
									/* @__PURE__ */ C(kh, {
										label: /* @__PURE__ */ C(z, { id: "7s3WlU" }),
										children: jt("blocks")
									}),
									/* @__PURE__ */ C(kh, {
										label: /* @__PURE__ */ C(z, { id: "hh4sEG" }),
										children: jt("relates")
									}),
									/* @__PURE__ */ C(kh, {
										label: /* @__PURE__ */ C(z, { id: "sujToP" }),
										children: /* @__PURE__ */ C(yh, {
											value: At(W.parent ?? ""),
											options: [{
												value: "",
												label: "—"
											}, ...kt],
											onChange: (e) => K({ parent: e || null }, !0),
											disabled: P,
											portalClassName: M
										})
									})
								]
							})]
						}),
						N != null && N !== !1 && N !== "" && /* @__PURE__ */ C("section", {
							"aria-label": G._({ id: "fOP7Wy" }),
							className: "mt-6 border-t border-line pt-5",
							children: N
						})
					]
				})]
			})
		]
	});
}
function Ch(e) {
	if (e == null || e === "") return "—";
	if (typeof e == "string") return e;
	if (typeof e == "number" || typeof e == "boolean") return String(e);
	try {
		let t = JSON.stringify(e);
		return t.length > 96 ? `${t.slice(0, 93)}…` : t;
	} catch {
		return String(e);
	}
}
function wh(e) {
	return {
		created: G._({ id: "d-F6q9" }),
		updated: G._({ id: "-b7T3G" }),
		archived: G._({ id: "TdfEV7" }),
		restored: G._({ id: "o8va6N" }),
		"card.created": G._({ id: "Z801fH" }),
		"card.updated": G._({ id: "b1MkzY" }),
		"card.deleted": G._({ id: "6_Ns5U" }),
		"card.status_changed": G._({ id: "A_X9M1" }),
		"card.assignee_changed": G._({ id: "lujQxb" }),
		"card.schedule_changed": G._({ id: "Evdel1" }),
		"card.labels_changed": G._({ id: "7z2Od5" }),
		"card.dependencies_changed": G._({ id: "CdL7Vl" }),
		"card.archived": G._({ id: "4WPwlg" }),
		"card.restored": G._({ id: "8cwUrg" }),
		"comment.created": G._({ id: "yp6eeC" }),
		"comment.updated": G._({ id: "yXjcFl" }),
		"comment.deleted": G._({ id: "sPHzr3" }),
		"comment.resolved": G._({ id: "-AW71f" }),
		"comment.reopened": G._({ id: "_0G8xR" }),
		"mention.created": G._({ id: "-MNaMX" })
	}[e] ?? e;
}
function Th(e) {
	return {
		title: G._({ id: "MHrjPM" }),
		notes: G._({ id: "Nu4oKW" }),
		status: G._({ id: "uAQUqI" }),
		column_key: G._({ id: "uAQUqI" }),
		swimlane_key: G._({ id: "fVlS4-" }),
		priority: G._({ id: "1hKEom" }),
		assignee: G._({ id: "ojKCLU" }),
		labels: G._({ id: "h8DugX" }),
		tags: G._({ id: "h8DugX" }),
		start: G._({ id: "WAjFYI" }),
		start_date: G._({ id: "WAjFYI" }),
		due: G._({ id: "XicmhT" }),
		due_date: G._({ id: "XicmhT" }),
		reminder: G._({ id: "_kpR4w" }),
		archived: G._({ id: "TdfEV7" }),
		blocked_by: G._({ id: "--lIxB" }),
		blocks: G._({ id: "7s3WlU" }),
		relates: G._({ id: "DXbQMt" }),
		parent: G._({ id: "CdZ3-n" }),
		dependencies: G._({ id: "xHe_7h" })
	}[e] ?? e.replace(/_/g, " ");
}
function Eh(e) {
	return e.label ? e.label : {
		desktop: G._({ id: "BBqGS9" }),
		web: G._({ id: "fw-TMi" }),
		mcp: "MCP",
		system: G._({ id: "D-NlUC" })
	}[e.kind.toLowerCase()] ?? e.kind;
}
function Dh({ event: e }) {
	let t = e.actor?.label || e.by || G._({ id: "PVNHB1" }), n = e.actor?.kind === "agent" ? "bg-sky-50 text-sky-700" : e.actor?.kind === "system" ? "bg-stone-100 text-stone-600" : "bg-brand-soft text-brand-dark";
	return /* @__PURE__ */ w("li", {
		className: "rounded-lg border border-line bg-stone-50/60 px-3 py-2.5 text-xs",
		children: [/* @__PURE__ */ w("div", {
			className: "flex flex-wrap items-center gap-1.5",
			children: [
				/* @__PURE__ */ C("span", {
					className: "font-semibold text-stone-700",
					children: wh(e.kind)
				}),
				/* @__PURE__ */ C("span", {
					className: `rounded-full px-2 py-0.5 text-[10px] font-medium ${n}`,
					children: t
				}),
				e.client && /* @__PURE__ */ C("span", {
					className: "rounded-full border border-stone-200 bg-white px-2 py-0.5 text-[10px] text-stone-500",
					children: Eh(e.client)
				}),
				e.token?.label && /* @__PURE__ */ C("span", {
					className: "rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] text-amber-700",
					children: e.token.label
				}),
				/* @__PURE__ */ C("time", {
					className: "ml-auto whitespace-nowrap text-[10px] text-stone-400",
					dateTime: e.at,
					children: e.at.slice(0, 16)
				})
			]
		}), !!e.changes?.length && /* @__PURE__ */ C("dl", {
			className: "mt-2 space-y-1 border-l-2 border-stone-200 pl-2",
			children: e.changes.map((e, t) => /* @__PURE__ */ w("div", {
				className: "grid grid-cols-[minmax(4.5rem,0.6fr)_minmax(0,1fr)] gap-2 text-[11px]",
				children: [/* @__PURE__ */ C("dt", {
					className: "truncate font-medium capitalize text-brand-gray",
					title: e.field,
					children: Th(e.field)
				}), /* @__PURE__ */ w("dd", {
					className: "flex min-w-0 items-center gap-1 text-stone-500",
					children: [
						/* @__PURE__ */ C("code", {
							className: "max-w-[42%] truncate rounded bg-white px-1 py-0.5",
							children: Ch(e.before)
						}),
						/* @__PURE__ */ C(vt, { className: "h-3 w-3 shrink-0 text-stone-300" }),
						/* @__PURE__ */ C("code", {
							className: "min-w-0 truncate rounded bg-white px-1 py-0.5 text-stone-700",
							children: Ch(e.after)
						})
					]
				})]
			}, `${e.field}-${t}`))
		})]
	});
}
function Oh({ icon: e, label: t, children: n }) {
	return /* @__PURE__ */ w("div", {
		className: "grid min-h-10 grid-cols-[88px_minmax(0,1fr)] items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-white",
		children: [/* @__PURE__ */ w("span", {
			className: "flex min-w-0 items-center gap-2 text-xs text-brand-gray",
			children: [/* @__PURE__ */ C("span", {
				className: "shrink-0 text-stone-400",
				children: e
			}), /* @__PURE__ */ C("span", {
				className: "truncate",
				children: t
			})]
		}), /* @__PURE__ */ C("div", {
			className: "min-w-0",
			children: n
		})]
	});
}
function kh({ label: e, children: t }) {
	return /* @__PURE__ */ w("label", {
		className: "block",
		children: [/* @__PURE__ */ C("span", {
			className: "mb-1 block text-[11px] text-brand-gray",
			children: e
		}), t]
	});
}
var Ah = [
	"👍",
	"❤️",
	"🎉",
	"😄",
	"👀",
	"✅"
];
function jh({ body: e, renderMarkdownToHtml: t }) {
	let n = y(null);
	return f(() => {
		if (!t) return;
		let r = !1;
		return t(e).then((e) => {
			!r && n.current && (n.current.innerHTML = e);
		}), () => {
			r = !0;
		};
	}, [e, t]), t ? /* @__PURE__ */ C("div", {
		ref: n,
		className: "comment-markdown mt-0.5 text-stone-700"
	}) : /* @__PURE__ */ C("div", {
		className: "mt-0.5 whitespace-pre-wrap text-stone-700",
		children: e
	});
}
function Mh({ comment: e, currentUser: t, onEdit: n, onDelete: r, onReact: i, extraActions: a, renderMarkdownToHtml: o }) {
	let [s, c] = b(!1), [l, u] = b(e.body), [d, f] = b(!1), p = !!t && e.author === t, m = async () => {
		let t = l.trim();
		!t || !n || (await n(e.id, t), c(!1));
	};
	return /* @__PURE__ */ w("div", {
		className: "group/comment",
		children: [
			/* @__PURE__ */ w("div", {
				className: "flex items-baseline gap-2",
				children: [
					/* @__PURE__ */ C("span", {
						className: "font-medium text-stone-700",
						children: e.author ?? /* @__PURE__ */ C(z, { id: "C6-ZRl" })
					}),
					/* @__PURE__ */ C("span", {
						className: "text-stone-400",
						children: e.createdAt.slice(0, 16)
					}),
					e.updatedAt && e.updatedAt !== e.createdAt && /* @__PURE__ */ C("span", {
						className: "text-[10px] text-stone-300",
						children: /* @__PURE__ */ C(z, { id: "k4b5_X" })
					}),
					/* @__PURE__ */ w("span", {
						className: "ml-auto flex items-center gap-0.5 opacity-0 transition-opacity focus-within:opacity-100 group-hover/comment:opacity-100",
						children: [
							i && /* @__PURE__ */ C("button", {
								type: "button",
								onClick: () => f((e) => !e),
								title: G._({ id: "9OEgyT" }),
								className: "rounded p-0.5 text-stone-300 hover:text-amber-500",
								children: /* @__PURE__ */ C(Rt, { className: "h-3.5 w-3.5" })
							}),
							a,
							p && n && !s && /* @__PURE__ */ C("button", {
								type: "button",
								onClick: () => {
									u(e.body), c(!0);
								},
								title: G._({ id: "rF8SEQ" }),
								className: "rounded p-0.5 text-stone-300 hover:text-brand-dark",
								children: /* @__PURE__ */ C(nn, { className: "h-3.5 w-3.5" })
							}),
							p && r && /* @__PURE__ */ C("button", {
								type: "button",
								onClick: () => r(e.id),
								title: G._({ id: "njJFtc" }),
								className: "rounded p-0.5 text-stone-300 hover:text-red-600",
								children: /* @__PURE__ */ C(kn, { className: "h-3.5 w-3.5" })
							})
						]
					})
				]
			}),
			s ? /* @__PURE__ */ w("div", {
				className: "mt-1",
				children: [/* @__PURE__ */ C("textarea", {
					className: "w-full resize-y rounded-lg border border-stone-200 p-2 text-xs text-stone-800 focus:border-brand focus:outline-none",
					rows: 2,
					value: l,
					autoFocus: !0,
					onChange: (e) => u(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), m()), e.key === "Escape" && c(!1);
					}
				}), /* @__PURE__ */ w("div", {
					className: "mt-1 flex justify-end gap-1",
					children: [/* @__PURE__ */ C("button", {
						type: "button",
						className: "rounded px-2 py-0.5 text-xs text-stone-500 hover:bg-stone-100",
						onClick: () => c(!1),
						children: /* @__PURE__ */ C(z, { id: "dEgA5A" })
					}), /* @__PURE__ */ C("button", {
						type: "button",
						className: "rounded-md bg-brand px-2 py-0.5 text-xs font-medium text-white disabled:opacity-40",
						disabled: !l.trim(),
						onClick: () => void m(),
						children: /* @__PURE__ */ C(z, { id: "tfDRzk" })
					})]
				})]
			}) : /* @__PURE__ */ C(jh, {
				body: e.body,
				renderMarkdownToHtml: o
			}),
			((e.reactions?.length ?? 0) > 0 || d) && /* @__PURE__ */ w("div", {
				className: "mt-1 flex flex-wrap items-center gap-1",
				children: [(e.reactions ?? []).map((t) => /* @__PURE__ */ w("button", {
					type: "button",
					disabled: !i,
					onClick: () => void i?.(e.id, t.emoji),
					className: `inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[11px] ${t.mine ? "border-brand/40 bg-brand-soft/40 text-brand-dark" : "border-stone-200 bg-white text-stone-600"}`,
					title: t.mine ? G._({ id: "KeYrQ5" }) : G._({ id: "UDb2YD" }),
					children: [
						t.emoji,
						" ",
						t.count
					]
				}, t.emoji)), d && i && /* @__PURE__ */ C("span", {
					className: "inline-flex items-center gap-0.5 rounded-full border border-stone-200 bg-white px-1 py-0.5",
					children: Ah.map((t) => /* @__PURE__ */ C("button", {
						type: "button",
						className: "rounded px-0.5 text-[13px] hover:bg-stone-100",
						onClick: () => {
							f(!1), i(e.id, t);
						},
						children: t
					}, t))
				})]
			})
		]
	});
}
function Nh({ root: e, replies: t, currentUser: n, canReply: r, onReply: i, onEdit: a, onDelete: o, onReact: s, onResolve: c, renderMarkdownToHtml: l }) {
	let [u, d] = b(!1), [f, p] = b(""), [m, h] = b(!1), g = !!e.resolvedAt, _ = async () => {
		let e = f.trim();
		!e || !i || (await i(e), p(""), d(!1));
	};
	return g && !m ? /* @__PURE__ */ C("li", {
		className: "rounded-lg border border-stone-100 bg-stone-50/40 text-xs",
		children: /* @__PURE__ */ w("button", {
			type: "button",
			className: "flex w-full items-center gap-2 p-2 text-left text-stone-400 hover:text-stone-600",
			onClick: () => h(!0),
			title: G._({ id: "pKKcSl" }),
			children: [
				/* @__PURE__ */ C(dt, { className: "h-3.5 w-3.5 shrink-0 text-emerald-500" }),
				/* @__PURE__ */ w("span", {
					className: "min-w-0 flex-1 truncate",
					children: [
						/* @__PURE__ */ C(z, { id: "O6H89R" }),
						" · ",
						e.body.split("\n")[0]
					]
				}),
				t.length > 0 && /* @__PURE__ */ C("span", {
					className: "shrink-0 text-stone-300",
					children: t.length
				})
			]
		})
	}) : /* @__PURE__ */ w("li", {
		className: `rounded-lg border p-2 text-xs ${g ? "border-emerald-100 bg-emerald-50/30" : "border-stone-100 bg-stone-50/60"}`,
		children: [
			/* @__PURE__ */ C(Mh, {
				comment: e,
				currentUser: n,
				onEdit: a,
				onDelete: o,
				onReact: s,
				renderMarkdownToHtml: l,
				extraActions: /* @__PURE__ */ w(S, { children: [r && i && /* @__PURE__ */ C("button", {
					type: "button",
					onClick: () => d((e) => !e),
					title: G._({ id: "ImOQa9" }),
					className: "rounded p-0.5 text-stone-300 hover:text-brand-dark",
					children: /* @__PURE__ */ C(Ve, { className: "h-3.5 w-3.5" })
				}), c && /* @__PURE__ */ C("button", {
					type: "button",
					onClick: () => void c(!g),
					title: g ? G._({ id: "QmZYQP" }) : G._({ id: "9OH3W0" }),
					className: `rounded p-0.5 ${g ? "text-emerald-500 hover:text-stone-400" : "text-stone-300 hover:text-emerald-600"}`,
					children: /* @__PURE__ */ C(dt, { className: "h-3.5 w-3.5" })
				})] })
			}),
			t.length > 0 && /* @__PURE__ */ C("ul", {
				className: "mt-2 space-y-2 border-l-2 border-stone-100 pl-2",
				children: t.map((e) => /* @__PURE__ */ C("li", { children: /* @__PURE__ */ C(Mh, {
					comment: e,
					currentUser: n,
					onEdit: a,
					onDelete: o,
					onReact: s,
					renderMarkdownToHtml: l
				}) }, e.id))
			}),
			g && /* @__PURE__ */ C("button", {
				type: "button",
				className: "mt-1.5 text-[10px] text-stone-400 hover:text-stone-600",
				onClick: () => h(!1),
				children: /* @__PURE__ */ C(z, { id: "66g_UW" })
			}),
			u && /* @__PURE__ */ w("form", {
				className: "mt-2 border-l-2 border-stone-100 pl-2",
				onSubmit: (e) => {
					e.preventDefault(), _();
				},
				children: [/* @__PURE__ */ C("textarea", {
					className: "w-full resize-y rounded-lg border border-stone-200 p-2 text-xs text-stone-800 focus:border-brand focus:outline-none",
					rows: 2,
					autoFocus: !0,
					placeholder: G._({ id: "MmYpxT" }),
					value: f,
					onChange: (e) => p(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), _()), e.key === "Escape" && d(!1);
					}
				}), /* @__PURE__ */ C("div", {
					className: "mt-1 flex justify-end",
					children: /* @__PURE__ */ C("button", {
						type: "submit",
						disabled: !f.trim(),
						className: "rounded-md bg-brand px-2 py-0.5 text-xs font-medium text-white disabled:opacity-40",
						children: /* @__PURE__ */ C(z, { id: "ImOQa9" })
					})
				})]
			})
		]
	});
}
//#endregion
//#region ../../shared/lib/boardViewState.ts
var Ph = /* @__PURE__ */ new Set([
	"board",
	"table",
	"calendar",
	"backlog",
	"gantt"
]), Fh = /* @__PURE__ */ new Set([
	"status",
	"priority",
	"assignee"
]), Ih = /* @__PURE__ */ new Set([
	"status",
	"priority",
	"assignee",
	"custom"
]), Lh = /* @__PURE__ */ new Set(["month", "agenda"]), Rh = /* @__PURE__ */ new Set([
	"manual",
	"due",
	"priority",
	"title"
]), zh = /* @__PURE__ */ new Set([
	"all",
	"my-work",
	"inbox"
]), Bh = /* @__PURE__ */ new Set([
	"overdue",
	"today",
	"nextSevenDays",
	"none"
]), Vh = /* @__PURE__ */ new Set([
	"active",
	"archived",
	"all"
]);
function Hh(e) {
	if (!Array.isArray(e)) return;
	let t = e.filter((e) => typeof e == "string");
	return t.length > 0 ? [...new Set(t)] : void 0;
}
function Uh(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return;
	let t = e, n = {};
	return n.priorities = Hh(t.priorities), n.assignees = Hh(t.assignees), n.tags = Hh(t.tags), typeof t.due == "string" && Bh.has(t.due) && (n.due = t.due), t.blocked === !0 && (n.blocked = !0), t.mine === !0 && (n.mine = !0), typeof t.archived == "string" && Vh.has(t.archived) && (n.archived = t.archived), t.missingRow === !0 && (n.missingRow = !0), Object.values(n).some((e) => e !== void 0) ? n : void 0;
}
function Wh(e) {
	let t = { version: 1 };
	if (!e || typeof e != "object" || Array.isArray(e)) return t;
	let n = e;
	return typeof n.viewType == "string" && Ph.has(n.viewType) && (t.viewType = n.viewType), typeof n.groupBy == "string" && Fh.has(n.groupBy) && (t.groupBy = n.groupBy), typeof n.swimlaneBy == "string" && Ih.has(n.swimlaneBy) && (t.swimlaneBy = n.swimlaneBy), typeof n.calendarMode == "string" && Lh.has(n.calendarMode) && (t.calendarMode = n.calendarMode), typeof n.sortBy == "string" && Rh.has(n.sortBy) && (t.sortBy = n.sortBy), typeof n.scope == "string" && zh.has(n.scope) && (t.scope = n.scope), t.filters = Uh(n.filters), t.collapsedGroupKeys = Hh(n.collapsedGroupKeys), t.dismissedInboxItemKeys = Hh(n.dismissedInboxItemKeys), t;
}
function Gh(e) {
	return Wh({
		version: 1,
		viewType: e.viewType,
		groupBy: e.groupBy,
		swimlaneBy: e.swimlaneBy,
		calendarMode: e.calendarMode,
		scope: "all",
		sortBy: "manual",
		filters: { archived: "active" }
	});
}
function Kh(e, t) {
	return Wh({
		...e,
		...t,
		version: 1
	});
}
function qh(e) {
	let [t, n, r] = e.split("-").map(Number);
	return Date.UTC(t, n - 1, r);
}
function Jh(e) {
	return new Date(e).toISOString().slice(0, 10);
}
function Yh(e) {
	return typeof e == "string" && Nr(e);
}
function Xh(e, t) {
	return Jh(qh(e) + t * 864e5);
}
function Zh(e, t) {
	return Math.round((qh(t) - qh(e)) / 864e5);
}
function Qh(e, t, n) {
	let r = [
		t?.startDate,
		n,
		...e.flatMap((e) => [e.start, e.due])
	].filter(Yh), i = [
		t?.targetDate,
		Xh(n, 30),
		...e.flatMap((e) => [e.start, e.due])
	].filter(Yh), a = r.sort()[0] ?? n, o = i.sort(), s = o[o.length - 1] ?? Xh(n, 30);
	if (Zh(a, s) < 13 && (s = Xh(a, 13)), Zh(a, s) + 1 > 548) {
		let e = Yh(t?.startDate) ? t.startDate : null;
		a = e && Math.abs(Zh(e, n)) < 548 / 2 && e < n ? e : Xh(n, -30), s = Xh(a, 547);
	}
	return {
		start: a,
		end: s,
		days: Zh(a, s) + 1
	};
}
function $h(e, t) {
	let n = Yh(e.start) ? e.start : Yh(e.due) ? e.due : null, r = Yh(e.due) ? e.due : n;
	if (!n || !r || r < n || r < t.start || n > t.end) return null;
	let i = n < t.start ? t.start : n, a = r > t.end ? t.end : r;
	return {
		card: e,
		start: n,
		end: r,
		offset: Zh(t.start, i),
		span: Zh(i, a) + 1,
		milestone: !Yh(e.start) && Yh(e.due)
	};
}
function eg(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (t.archived) continue;
		let e = n.get(t.columnKey) ?? [];
		e.push(t), n.set(t.columnKey, e);
	}
	let r = t.map((e) => ({
		key: e.key,
		name: e.name,
		cards: [...n.get(e.key) ?? []]
	})), i = new Set(t.map((e) => e.key)), a = e.filter((e) => !e.archived && !i.has(e.columnKey));
	return a.length > 0 && r.push({
		key: "",
		name: "Unassigned",
		cards: a
	}), r;
}
function tg(e, t) {
	let n = (Yh(e.due) ? e.due : "9999-99-99").localeCompare(Yh(t.due) ? t.due : "9999-99-99");
	if (n !== 0) return n;
	let r = (Hn[e.priority || "none"] ?? 5) - (Hn[t.priority || "none"] ?? 5);
	return r === 0 ? e.position - t.position || e.title.localeCompare(t.title) : r;
}
function ng(e, t, n, r, i) {
	let a = t?.trim().toLowerCase();
	if (!a) return [];
	let o = (e) => r && Yh(e.due) && e.due < r ? 0 : r && Yh(e.due) && e.due === r ? 1 : i?.has(e.id) ? 2 : 3;
	return e.filter((e) => !e.archived && e.columnKey !== n && e.assignee?.trim().toLowerCase() === a).sort((e, t) => o(e) - o(t) || tg(e, t));
}
function rg(e) {
	if (!e) return [];
	let t = e.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/g, " ").replace(/`[^`\n]*`/g, " ").replace(/!?\[[^\]]*\]\([^)]*\)/g, " "), n = /* @__PURE__ */ new Set();
	for (let e of t.matchAll(/(^|[\s([{>])@([a-zA-Z0-9][a-zA-Z0-9._-]{0,63})\b/g)) n.add(e[2].toLowerCase());
	return [...n];
}
function ig(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`(^|[\\s([{>])@${n}(?=$|[^a-zA-Z0-9._-])`, "i"), i = (e ?? "").replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/g, " ").replace(/`[^`\n]*`/g, " ").replace(/!?\[[^\]]*\]\([^)]*\)/g, " ").split("\n").map((e) => e.trim().replace(/\s+/g, " ")).filter((e) => r.test(e)).join("\n"), a = 2166136261;
	for (let e = 0; e < i.length; e += 1) a ^= i.charCodeAt(e), a = Math.imul(a, 16777619);
	return (a >>> 0).toString(36);
}
function ag(e) {
	let t = e.currentUser?.trim().toLowerCase();
	if (!t) return [];
	let n = e.dismissedKeys ?? /* @__PURE__ */ new Set(), r = [];
	for (let i of e.cards) {
		if (i.archived) continue;
		if (rg(i.notes).includes(t)) {
			let e = `${i.id}:mention:${t}:${ig(i.notes, t)}`;
			n.has(e) || r.push({
				key: e,
				cardId: i.id,
				kind: "mention",
				title: i.title,
				summary: `Mentioned @${t}`
			});
		}
		if (i.columnKey === e.doneColumn) continue;
		if (Yh(i.reminder) && i.reminder <= e.today) {
			let e = `${i.id}:reminder:${i.reminder}`;
			n.has(e) || r.push({
				key: e,
				cardId: i.id,
				kind: "reminder",
				title: i.title,
				summary: "Reminder due",
				date: i.reminder
			});
		}
		let a = i.assignee?.trim().toLowerCase() === t;
		if (a && Yh(i.due) && i.due <= e.today) {
			let t = `${i.id}:due:${i.due}`;
			n.has(t) || r.push({
				key: t,
				cardId: i.id,
				kind: "due",
				title: i.title,
				summary: i.due < e.today ? "Overdue" : "Due today",
				date: i.due
			});
		}
		if (a && e.blockedCardIds?.has(i.id)) {
			let t = [...e.blockerCardIds?.get(i.id) ?? []].sort().join(",") || "unknown", a = `${i.id}:blocked:${t}`;
			n.has(a) || r.push({
				key: a,
				cardId: i.id,
				kind: "blocked",
				title: i.title,
				summary: "Work is blocked"
			});
		}
	}
	return r.sort((e, t) => (e.date || "9999-99-99").localeCompare(t.date || "9999-99-99") || e.title.localeCompare(t.title));
}
function og(e, t) {
	let n = new Set(t.map((e) => e.key));
	return e.filter((e) => n.has(e));
}
//#endregion
//#region ../../shared/components/board/BoardFilterPopover.tsx
function sg(e, t) {
	let n = new Set(e ?? []);
	return n.has(t) ? n.delete(t) : n.add(t), n.size > 0 ? [...n] : void 0;
}
function cg({ selected: e, children: t, onClick: n, selectionRole: r = "checkbox" }) {
	return /* @__PURE__ */ w("button", {
		type: "button",
		role: r,
		"aria-checked": e,
		onClick: n,
		className: `flex min-h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-xs transition ${e ? "bg-brand-soft/70 font-medium text-brand-dark" : "text-stone-600 hover:bg-stone-50"}`,
		children: [/* @__PURE__ */ C("span", {
			className: `flex h-4 w-4 shrink-0 items-center justify-center border ${r === "radio" ? "rounded-full" : "rounded"} ${e ? "border-brand bg-brand text-white" : "border-stone-300 bg-white"}`,
			"aria-hidden": !0,
			children: e && /* @__PURE__ */ C(pt, { className: "h-3 w-3" })
		}), /* @__PURE__ */ C("span", {
			className: "min-w-0 flex-1 truncate",
			children: t
		})]
	});
}
function lg({ title: e, children: t }) {
	return /* @__PURE__ */ w("section", {
		className: "border-t border-line px-3 py-3 first:border-t-0",
		children: [/* @__PURE__ */ C("h3", {
			className: "mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand-gray",
			children: e
		}), t]
	});
}
function ug(e) {
	return e === "overdue" ? G._({ id: "ddrz1m" }) : e === "today" ? G._({ id: "1iShX0" }) : e === "nextSevenDays" ? G._({ id: "3CIp19" }) : G._({ id: "VXh9CK" });
}
function dg({ filters: e, onChange: t, assignees: r, tags: i, currentUser: a, visibleCount: o, totalCount: s, portalClassName: c }) {
	let l = Er(e), u = c ? ` ${c}` : "", d = (n, r) => t({
		...e,
		[n]: r
	}), f = (n) => {
		let r = { ...e };
		delete r[n], t(r);
	}, p = [];
	if (e.priorities?.length) {
		let t = e.priorities.map((e) => be(e));
		p.push({
			key: "priorities",
			label: G._({
				id: "-3Qbcm",
				values: { 0: t.join(", ") }
			})
		});
	}
	return e.assignees?.length && p.push({
		key: "assignees",
		label: G._({
			id: "vJvZPY",
			values: { 0: e.assignees.map((e) => e || G._({ id: "EbMPZJ" })).join(", ") }
		})
	}), e.tags?.length && p.push({
		key: "tags",
		label: G._({
			id: "5Oy0YM",
			values: { 0: e.tags.join(", ") }
		})
	}), e.due && p.push({
		key: "due",
		label: ug(e.due)
	}), e.blocked && p.push({
		key: "blocked",
		label: G._({ id: "32TndD" })
	}), e.mine && p.push({
		key: "mine",
		label: G._({ id: "YDa2KG" })
	}), e.archived && e.archived !== "active" && p.push({
		key: "archived",
		label: e.archived === "archived" ? G._({ id: "gWlA7i" }) : G._({ id: "Kfl94N" })
	}), e.missingRow && p.push({
		key: "missingRow",
		label: G._({ id: "WSbuWy" })
	}), /* @__PURE__ */ w(n, { children: [/* @__PURE__ */ w($m, {
		className: "relative",
		children: [/* @__PURE__ */ w(Jm, {
			className: `inline-flex h-7 items-center gap-1 rounded-md border px-2 text-xs transition ${l > 0 ? "border-brand/40 bg-brand-soft/60 font-medium text-brand-dark" : "border-stone-200 bg-white text-stone-600 hover:border-brand/40 hover:text-brand-dark"}`,
			"aria-label": l > 0 ? G._({
				id: "obId50",
				values: { activeCount: l }
			}) : G._({ id: "cSev-j" }),
			children: [
				/* @__PURE__ */ C(Ht, { className: "h-3.5 w-3.5" }),
				/* @__PURE__ */ C(z, { id: "cSev-j" }),
				l > 0 && /* @__PURE__ */ C("span", {
					className: "rounded-full bg-brand px-1.5 py-0.5 text-[9px] font-semibold leading-none text-white",
					children: l
				}),
				/* @__PURE__ */ C(ht, { className: "h-3 w-3 text-stone-400" })
			]
		}), /* @__PURE__ */ w(Zm, {
			anchor: "bottom start",
			className: `z-40 w-[min(22rem,calc(100vw-1rem))] overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-emerald-950/10 [--anchor-gap:6px] focus:outline-none${u}`,
			children: [/* @__PURE__ */ w("div", {
				className: "flex min-h-12 items-center gap-3 px-4",
				children: [/* @__PURE__ */ w("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ C("span", {
						className: "block text-xs font-semibold text-stone-800",
						children: /* @__PURE__ */ C(z, { id: "02N8r0" })
					}), /* @__PURE__ */ C("span", {
						className: "block text-[10px] text-brand-gray",
						children: /* @__PURE__ */ C(z, {
							id: "7pBic4",
							values: {
								visibleCount: o,
								totalCount: s
							}
						})
					})]
				}), l > 0 && /* @__PURE__ */ C("button", {
					type: "button",
					onClick: () => t({}),
					className: "rounded-lg px-2 py-1 text-[11px] font-medium text-brand-dark hover:bg-brand-soft",
					children: /* @__PURE__ */ C(z, { id: "yYxB17" })
				})]
			}), /* @__PURE__ */ w("div", {
				className: "max-h-[min(70vh,34rem)] overflow-y-auto",
				children: [
					/* @__PURE__ */ C(lg, {
						title: /* @__PURE__ */ C(z, { id: "1hKEom" }),
						children: /* @__PURE__ */ C("div", {
							className: "grid grid-cols-2 gap-1",
							children: Vn.map((t) => /* @__PURE__ */ C(cg, {
								selected: e.priorities?.includes(t) ?? !1,
								onClick: () => d("priorities", sg(e.priorities, t)),
								children: be(t)
							}, t))
						})
					}),
					/* @__PURE__ */ C(lg, {
						title: /* @__PURE__ */ C(z, { id: "ojKCLU" }),
						children: /* @__PURE__ */ w("div", {
							className: "space-y-1",
							children: [
								a && /* @__PURE__ */ C(cg, {
									selected: !!e.mine,
									onClick: () => d("mine", !e.mine || void 0),
									children: /* @__PURE__ */ w("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ C(Cn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "YDa2KG" })]
									})
								}),
								/* @__PURE__ */ C(cg, {
									selected: e.assignees?.includes("") ?? !1,
									onClick: () => d("assignees", sg(e.assignees, "")),
									children: /* @__PURE__ */ C(z, { id: "EbMPZJ" })
								}),
								r.map((t) => /* @__PURE__ */ C(cg, {
									selected: e.assignees?.includes(t) ?? !1,
									onClick: () => d("assignees", sg(e.assignees, t)),
									children: t
								}, t))
							]
						})
					}),
					i.length > 0 && /* @__PURE__ */ C(lg, {
						title: /* @__PURE__ */ C(z, { id: "h8DugX" }),
						children: /* @__PURE__ */ C("div", {
							className: "space-y-1",
							children: i.map((t) => /* @__PURE__ */ C(cg, {
								selected: e.tags?.includes(t) ?? !1,
								onClick: () => d("tags", sg(e.tags, t)),
								children: t
							}, t))
						})
					}),
					/* @__PURE__ */ C(lg, {
						title: /* @__PURE__ */ C(z, { id: "XicmhT" }),
						children: /* @__PURE__ */ C("div", {
							className: "grid grid-cols-2 gap-1",
							role: "radiogroup",
							"aria-label": G._({ id: "XicmhT" }),
							children: [
								"overdue",
								"today",
								"nextSevenDays",
								"none"
							].map((t) => /* @__PURE__ */ C(cg, {
								selected: e.due === t,
								selectionRole: "radio",
								onClick: () => d("due", t),
								children: ug(t)
							}, t))
						})
					}),
					/* @__PURE__ */ w(lg, {
						title: /* @__PURE__ */ C(z, { id: "YFdnVT" }),
						children: [
							/* @__PURE__ */ C("div", {
								className: "mb-2 grid grid-cols-3 gap-1",
								role: "radiogroup",
								"aria-label": G._({ id: "28IjHv" }),
								children: [
									"active",
									"archived",
									"all"
								].map((t) => /* @__PURE__ */ C(cg, {
									selected: (e.archived ?? "active") === t,
									selectionRole: "radio",
									onClick: () => d("archived", t),
									children: /* @__PURE__ */ w("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ C(Te, { className: "h-3.5 w-3.5" }), t === "active" ? G._({ id: "F6pfE9" }) : t === "archived" ? G._({ id: "TdfEV7" }) : G._({ id: "N40H-G" })]
									})
								}, t))
							}),
							/* @__PURE__ */ C(cg, {
								selected: !!e.blocked,
								onClick: () => d("blocked", !e.blocked || void 0),
								children: /* @__PURE__ */ w("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ C(Xt, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "9YTdO7" })]
								})
							}),
							e.missingRow && /* @__PURE__ */ C("div", {
								className: "mt-1",
								children: /* @__PURE__ */ C(cg, {
									selected: !0,
									onClick: () => d("missingRow", void 0),
									children: /* @__PURE__ */ C(z, { id: "JPB7_s" })
								})
							})
						]
					})
				]
			})]
		})]
	}), p.map((e) => /* @__PURE__ */ w("button", {
		type: "button",
		onClick: () => f(e.key),
		title: G._({ id: "rn2_2V" }),
		"aria-label": G._({
			id: "rT-mCe",
			values: { 0: e.label }
		}),
		className: "inline-flex h-7 max-w-48 items-center gap-1 rounded-full border border-brand/20 bg-brand-soft/45 px-2 text-[11px] font-medium text-brand-dark hover:border-brand/40 hover:bg-brand-soft",
		children: [/* @__PURE__ */ C("span", {
			className: "truncate",
			children: e.label
		}), /* @__PURE__ */ C(kn, { className: "h-3 w-3 shrink-0" })]
	}, e.key))] });
}
//#endregion
//#region ../../shared/components/board/BoardTable.tsx
function fg({ cards: e, statusName: t, today: n, doneKey: r, selectedId: i, onSelect: a }) {
	let o = "px-3 py-2 text-left text-[11px] font-medium uppercase tracking-wide text-brand-gray", s = "px-3 py-2 align-middle", c = /* @__PURE__ */ C("span", {
		className: "text-stone-300",
		children: "—"
	});
	return /* @__PURE__ */ C("div", {
		className: "min-h-0 flex-1 overflow-auto p-4",
		children: /* @__PURE__ */ w("table", {
			className: "w-full border-collapse text-sm",
			children: [/* @__PURE__ */ C("thead", {
				className: "sticky top-0 bg-stone-50",
				children: /* @__PURE__ */ w("tr", {
					className: "border-b border-black/[0.08]",
					children: [
						/* @__PURE__ */ C("th", {
							className: o,
							children: /* @__PURE__ */ C(z, { id: "MHrjPM" })
						}),
						/* @__PURE__ */ C("th", {
							className: o,
							children: /* @__PURE__ */ C(z, { id: "uAQUqI" })
						}),
						/* @__PURE__ */ C("th", {
							className: o,
							children: /* @__PURE__ */ C(z, { id: "1hKEom" })
						}),
						/* @__PURE__ */ C("th", {
							className: o,
							children: /* @__PURE__ */ C(z, { id: "ojKCLU" })
						}),
						/* @__PURE__ */ C("th", {
							className: o,
							children: /* @__PURE__ */ C(z, { id: "Gpfctt" })
						}),
						/* @__PURE__ */ C("th", {
							className: o,
							children: /* @__PURE__ */ C(z, { id: "OYHzN1" })
						})
					]
				})
			}), /* @__PURE__ */ w("tbody", { children: [e.map((e) => {
				let o = Nr(e.due) && e.due < n && e.columnKey !== r;
				return /* @__PURE__ */ w("tr", {
					role: "button",
					tabIndex: 0,
					onClick: () => a(e),
					onKeyDown: (t) => {
						(t.key === "Enter" || t.key === " ") && (t.preventDefault(), a(e));
					},
					className: `cursor-pointer border-b border-black/[0.04] outline-none transition-colors hover:bg-brand-soft/30 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand ${i === e.id ? "bg-brand-soft/40" : ""}`,
					children: [
						/* @__PURE__ */ C("td", {
							className: `${s} text-stone-800`,
							children: /* @__PURE__ */ w("span", {
								className: "flex items-center gap-1.5",
								children: [
									e.icon && /* @__PURE__ */ C("span", { children: e.icon }),
									/* @__PURE__ */ C("span", {
										className: "truncate",
										children: e.title
									}),
									(e.taskTotal ?? 0) > 0 && /* @__PURE__ */ w("span", {
										className: `inline-flex items-center gap-0.5 rounded px-1 text-[11px] font-medium ${e.taskDone === e.taskTotal ? "bg-emerald-50 text-emerald-600" : "bg-stone-100 text-stone-500"}`,
										children: [
											/* @__PURE__ */ C(dt, { className: "h-3 w-3" }),
											e.taskDone,
											"/",
											e.taskTotal
										]
									})
								]
							})
						}),
						/* @__PURE__ */ C("td", {
							className: `${s} text-stone-600`,
							children: t(e.columnKey)
						}),
						/* @__PURE__ */ C("td", {
							className: s,
							children: e.priority && e.priority !== "none" ? /* @__PURE__ */ C("span", {
								className: `rounded px-1.5 py-0.5 text-[11px] font-medium ${Un[e.priority] ?? "bg-stone-100 text-stone-500"}`,
								children: be(e.priority)
							}) : c
						}),
						/* @__PURE__ */ C("td", {
							className: `${s} text-stone-600`,
							children: e.assignee ? /* @__PURE__ */ w("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ C(Tn, { className: "h-3.5 w-3.5 text-brand-gray" }), e.assignee]
							}) : c
						}),
						/* @__PURE__ */ C("td", {
							className: s,
							children: e.due ? /* @__PURE__ */ w("span", {
								className: `inline-flex items-center gap-1 ${o ? "font-medium text-red-600" : "text-stone-600"}`,
								children: [/* @__PURE__ */ C(rt, { className: "h-3.5 w-3.5" }), e.due]
							}) : c
						}),
						/* @__PURE__ */ C("td", {
							className: s,
							children: e.tags.length ? /* @__PURE__ */ C("span", {
								className: "flex flex-wrap gap-1",
								children: e.tags.map((e) => /* @__PURE__ */ w("span", {
									className: "inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[11px] text-brand-dark",
									style: { backgroundColor: e.color ? `${e.color}22` : void 0 },
									children: [/* @__PURE__ */ C(yn, { className: "h-3 w-3" }), e.label]
								}, e.label))
							}) : c
						})
					]
				}, e.id);
			}), e.length === 0 && /* @__PURE__ */ C("tr", { children: /* @__PURE__ */ C("td", {
				colSpan: 6,
				className: "px-3 py-8 text-center text-sm text-stone-400",
				children: /* @__PURE__ */ C(z, { id: "Zot9XS" })
			}) })] })]
		})
	});
}
//#endregion
//#region ../../shared/components/board/BoardCalendar.tsx
function pg({ cards: e, today: t, doneKey: n, mode: r, onModeChange: i, selectedId: a, onSelect: o }) {
	let { i18n: s } = R(), c = s.locale || void 0, [l, u] = b(() => Pr()), d = Ir(e), [f, p] = l.split("-"), m = new Date(Number(f), Number(p) - 1, 1).toLocaleDateString(c, {
		year: "numeric",
		month: "long"
	}), h = _(() => Array.from({ length: 7 }, (e, t) => new Date(2023, 0, 1 + t).toLocaleDateString(c, { weekday: "short" })), [c]), g = (e) => Nr(e.due) && e.due < t && e.columnKey !== n, v = "inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-200 text-stone-500 outline-none hover:border-brand/40 hover:text-brand-dark focus-visible:ring-2 focus-visible:ring-brand", y = (e) => `rounded-md px-2 py-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand ${r === e ? "bg-brand-soft text-brand-dark" : "text-stone-500 hover:text-brand-dark"}`, x = (e, t) => {
		let n = g(e);
		return /* @__PURE__ */ w("button", {
			type: "button",
			onClick: () => o(e),
			title: e.title,
			className: `flex w-full items-center gap-1 rounded px-1 py-0.5 text-left text-[11px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand ${a === e.id ? "bg-brand-soft/60" : "bg-stone-100/70 hover:bg-brand-soft/40"} ${n ? "text-red-600" : "text-stone-700"}`,
			children: [
				e.priority && e.priority !== "none" && /* @__PURE__ */ C("span", { className: `h-1.5 w-1.5 shrink-0 rounded-full ${Un[e.priority]?.split(" ")[0] ?? "bg-stone-300"}` }),
				e.icon && /* @__PURE__ */ C("span", {
					className: "shrink-0",
					children: e.icon
				}),
				/* @__PURE__ */ C("span", {
					className: "truncate",
					children: e.title
				}),
				!t && (e.taskTotal ?? 0) > 0 && /* @__PURE__ */ w("span", {
					className: "ml-auto inline-flex shrink-0 items-center gap-0.5 text-[10px] text-stone-400",
					children: [
						/* @__PURE__ */ C(dt, { className: "h-2.5 w-2.5" }),
						e.taskDone,
						"/",
						e.taskTotal
					]
				})
			]
		}, e.id);
	}, T = /* @__PURE__ */ w("div", {
		className: "flex items-center gap-2 border-b border-black/[0.04] px-4 py-2",
		children: [r === "month" && /* @__PURE__ */ w(S, { children: [
			/* @__PURE__ */ C("button", {
				type: "button",
				className: v,
				title: G._({ id: "1xwZj_" }),
				"aria-label": G._({ id: "1xwZj_" }),
				onClick: () => u((e) => Fr(e, -1)),
				children: /* @__PURE__ */ C(gt, { className: "h-4 w-4" })
			}),
			/* @__PURE__ */ C("button", {
				type: "button",
				className: v,
				title: G._({ id: "g8JmSC" }),
				"aria-label": G._({ id: "g8JmSC" }),
				onClick: () => u((e) => Fr(e, 1)),
				children: /* @__PURE__ */ C(vt, { className: "h-4 w-4" })
			}),
			/* @__PURE__ */ C("span", {
				className: "min-w-[8rem] text-sm font-medium text-brand-dark",
				children: m
			}),
			/* @__PURE__ */ C("button", {
				type: "button",
				className: "rounded-md border border-stone-200 px-2 py-1 text-xs text-stone-600 hover:border-brand/40 hover:text-brand-dark",
				onClick: () => u(Pr()),
				children: /* @__PURE__ */ C(z, { id: "ecUA8p" })
			})
		] }), /* @__PURE__ */ w("div", {
			className: "ml-auto inline-flex items-center rounded-lg border border-stone-200 p-0.5",
			children: [/* @__PURE__ */ C("button", {
				type: "button",
				className: y("month"),
				onClick: () => i("month"),
				children: /* @__PURE__ */ C(z, { id: "HajiZl" })
			}), /* @__PURE__ */ C("button", {
				type: "button",
				className: y("agenda"),
				onClick: () => i("agenda"),
				children: /* @__PURE__ */ C(z, { id: "xDsmP9" })
			})]
		})]
	});
	if (r === "agenda") {
		let n = jr(e, "due"), r = n.filter((e) => Nr(e.due)), i = n.filter((e) => !Nr(e.due)), a = "";
		return /* @__PURE__ */ w("div", {
			className: "flex min-h-0 flex-1 flex-col",
			children: [T, /* @__PURE__ */ w("div", {
				className: "min-h-0 flex-1 overflow-auto p-4",
				children: [
					r.length === 0 && i.length === 0 && /* @__PURE__ */ C("div", {
						className: "px-3 py-8 text-center text-sm text-stone-400",
						children: /* @__PURE__ */ C(z, { id: "Zot9XS" })
					}),
					r.map((e) => {
						let n = e.due !== a;
						return a = e.due, /* @__PURE__ */ w("div", { children: [n && /* @__PURE__ */ w("div", {
							className: `mt-3 mb-1 text-xs font-medium ${e.due === t ? "text-brand-dark" : "text-brand-gray"}`,
							children: [e.due, e.due === t && /* @__PURE__ */ C("span", {
								className: "ml-1 rounded bg-brand-soft px-1 text-[10px] text-brand-dark",
								children: /* @__PURE__ */ C(z, { id: "ecUA8p" })
							})]
						}), /* @__PURE__ */ C("div", {
							className: "max-w-xl",
							children: x(e, !1)
						})] }, e.id);
					}),
					i.length > 0 && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", {
						className: "mt-4 mb-1 text-xs font-medium text-stone-400",
						children: /* @__PURE__ */ C(z, { id: "cJ44lA" })
					}), /* @__PURE__ */ C("div", {
						className: "max-w-xl space-y-0.5",
						children: i.map((e) => x(e, !1))
					})] })
				]
			})]
		});
	}
	let E = Lr(l);
	return /* @__PURE__ */ w("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			T,
			/* @__PURE__ */ C("div", {
				className: "grid grid-cols-7 border-b border-black/[0.04] bg-stone-50",
				children: h.map((e, t) => /* @__PURE__ */ C("div", {
					className: "px-2 py-1 text-center text-[11px] font-medium uppercase tracking-wide text-brand-gray",
					children: e
				}, t))
			}),
			/* @__PURE__ */ C("div", {
				className: "grid min-h-0 flex-1 grid-cols-7 grid-rows-6 overflow-auto",
				children: E.flat().map((e) => {
					let n = e.slice(0, 7) === l, r = e === t, i = d.get(e) ?? [];
					return /* @__PURE__ */ w("div", {
						className: `flex min-h-[5.5rem] flex-col gap-0.5 border-b border-r border-black/[0.04] p-1 ${n ? "" : "bg-stone-50/60"}`,
						children: [/* @__PURE__ */ C("div", {
							className: `mb-0.5 inline-flex h-5 w-5 items-center justify-center self-start rounded-full text-[11px] ${r ? "bg-brand text-white" : n ? "text-stone-500" : "text-stone-300"}`,
							children: Number(e.slice(8, 10))
						}), /* @__PURE__ */ w("div", {
							className: "flex flex-col gap-0.5 overflow-hidden",
							children: [i.slice(0, 4).map((e) => x(e, !0)), i.length > 4 && /* @__PURE__ */ w("span", {
								className: "px-1 text-[10px] text-stone-400",
								children: ["+", i.length - 4]
							})]
						})]
					}, e);
				})
			})
		]
	});
}
//#endregion
//#region ../../shared/components/board/BoardBacklog.tsx
function mg({ cards: e, columns: t, selectedId: n, selectedIds: r, readOnly: i, blockedCardIds: a, collapsedGroupKeys: o, onSelect: s, onToggleSelect: c, onToggleCollapsed: l }) {
	let u = e.filter((e) => e.archived);
	return /* @__PURE__ */ C("div", {
		className: "min-h-0 flex-1 overflow-auto bg-stone-50 px-4 py-4 sm:px-6",
		children: /* @__PURE__ */ C("div", {
			className: "mx-auto max-w-6xl space-y-3",
			children: [...eg(e, t), ...u.length > 0 ? [{
				key: "__archived",
				name: G._({ id: "TdfEV7" }),
				cards: u
			}] : []].map((e) => /* @__PURE__ */ C(tp, {
				as: "section",
				defaultOpen: !o?.has(e.key),
				className: "overflow-hidden rounded-xl border border-line bg-white shadow-sm",
				children: ({ open: t }) => /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ w($f, {
					onClick: () => l?.(e.key),
					className: "flex min-h-11 w-full cursor-pointer items-center gap-2 border-b border-line px-4 text-left text-xs font-semibold text-stone-700 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand",
					children: [
						/* @__PURE__ */ C(ht, { className: `h-3.5 w-3.5 text-stone-400 transition ${t ? "rotate-0" : "-rotate-90"}` }),
						/* @__PURE__ */ C("span", { children: e.key ? e.name : G._({ id: "EbMPZJ" }) }),
						/* @__PURE__ */ C("span", {
							className: "rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-500",
							children: e.cards.length
						})
					]
				}), /* @__PURE__ */ C(ep, { children: e.cards.length === 0 ? /* @__PURE__ */ C("div", {
					className: "px-4 py-5 text-xs text-stone-400",
					children: /* @__PURE__ */ C(z, { id: "KqBY_x" })
				}) : /* @__PURE__ */ C("div", {
					className: "divide-y divide-line",
					children: e.cards.map((e) => {
						let t = r?.has(e.id) ?? !1;
						return /* @__PURE__ */ w("div", {
							className: `flex min-h-12 items-center gap-2 px-3 py-1.5 transition hover:bg-brand-soft/25 ${n === e.id || t ? "bg-brand-soft/40" : ""}`,
							children: [!i && c && /* @__PURE__ */ C("button", {
								type: "button",
								"aria-label": t ? G._({ id: "vDFCs9" }) : G._({ id: "dgAb2R" }),
								"aria-pressed": t,
								onClick: () => c(e.id),
								className: `flex h-5 w-5 shrink-0 items-center justify-center rounded border outline-none focus-visible:ring-2 focus-visible:ring-brand ${t ? "border-brand bg-brand text-white" : "border-stone-300 bg-white"}`,
								children: t && /* @__PURE__ */ C(pt, { className: "h-3 w-3" })
							}), /* @__PURE__ */ w("button", {
								type: "button",
								"data-card-id": e.id,
								"aria-current": n === e.id ? "true" : void 0,
								onClick: (t) => {
									(t.metaKey || t.ctrlKey) && !i && c ? c(e.id) : s(e);
								},
								className: "grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-md px-1 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand",
								children: [/* @__PURE__ */ w("span", {
									className: "flex min-w-0 flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ C("span", {
											className: "shrink-0 text-base",
											"aria-hidden": !0,
											children: e.icon || "·"
										}),
										/* @__PURE__ */ C("span", {
											className: "min-w-24 flex-1 truncate text-sm font-medium text-stone-800",
											children: e.title
										}),
										e.priority && e.priority !== "none" && /* @__PURE__ */ w("span", {
											className: `hidden rounded px-1.5 py-0.5 text-[10px] font-medium sm:inline ${Un[e.priority] ?? "bg-stone-100 text-stone-500"}`,
											children: [/* @__PURE__ */ C(Bt, { className: "mr-0.5 inline h-3 w-3" }), be(e.priority)]
										}),
										a?.has(e.id) && /* @__PURE__ */ w("span", {
											className: "inline-flex items-center gap-1 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-700",
											children: [/* @__PURE__ */ C(Xt, { className: "h-3 w-3" }), /* @__PURE__ */ C(z, { id: "32TndD" })]
										}),
										e.tags.slice(0, 2).map((e) => /* @__PURE__ */ C("span", {
											className: "hidden max-w-28 truncate rounded-full bg-stone-100 px-2 py-0.5 text-[10px] text-stone-600 lg:inline",
											children: e.label
										}, e.label))
									]
								}), /* @__PURE__ */ w("span", {
									className: "flex shrink-0 items-center gap-3 text-[11px] text-brand-gray",
									children: [e.assignee && /* @__PURE__ */ w("span", {
										className: "hidden items-center gap-1 md:inline-flex",
										children: [/* @__PURE__ */ C(Tn, { className: "h-3.5 w-3.5" }), e.assignee]
									}), (e.start || e.due) && /* @__PURE__ */ w("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ C(rt, { className: "h-3.5 w-3.5" }), [e.start, e.due].filter(Boolean).join(" → ")]
									})]
								})]
							})]
						}, e.id);
					})
				}) })] })
			}, `${e.key}:${o?.has(e.key) ? "closed" : "open"}`))
		})
	});
}
//#endregion
//#region ../../shared/components/board/BoardGantt.tsx
var hg = 28, gg = 44;
function _g(e, t) {
	let n = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	return new Intl.DateTimeFormat(t || "en", {
		month: "short",
		day: "numeric",
		timeZone: "UTC"
	}).format(n);
}
function vg({ cards: e, project: t, today: n, selectedId: r, onSelect: i }) {
	let { i18n: a } = R(), o = Qh(e, t, n), s = e.map((e) => $h(e, o)).filter((e) => !!e), c = new Set(s.map((e) => e.card.id)), l = (e) => Yh(e.start) || Yh(e.due), u = e.filter((e) => l(e) && !c.has(e.id)), d = e.filter((e) => !l(e)), f = Array.from({ length: o.days }, (e, t) => {
		let n = /* @__PURE__ */ new Date(`${o.start}T00:00:00Z`);
		return n.setUTCDate(n.getUTCDate() + t), n.toISOString().slice(0, 10);
	});
	return /* @__PURE__ */ w("div", {
		className: "min-h-0 flex-1 overflow-auto bg-stone-50 p-4 sm:p-5",
		children: [
			/* @__PURE__ */ w("div", {
				className: "min-w-max overflow-hidden rounded-xl border border-line bg-white shadow-sm",
				children: [
					/* @__PURE__ */ w("div", {
						className: "sticky top-0 z-20 flex h-12 border-b border-line bg-white/95 backdrop-blur",
						children: [/* @__PURE__ */ C("div", {
							className: "sticky left-0 z-30 flex w-72 shrink-0 items-center border-r border-line bg-white px-4",
							children: /* @__PURE__ */ w("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ C("p", {
									className: "truncate text-xs font-semibold text-stone-800",
									children: t?.summary || /* @__PURE__ */ C(z, { id: "8vwDbf" })
								}), /* @__PURE__ */ w("p", {
									className: "text-[10px] text-brand-gray",
									children: [
										o.start,
										" – ",
										o.end
									]
								})]
							})
						}), /* @__PURE__ */ C("div", {
							className: "relative flex",
							style: { width: o.days * hg },
							children: f.map((e, t) => /* @__PURE__ */ C("div", {
								title: e,
								className: `flex w-7 shrink-0 items-end justify-center border-r border-line pb-1 text-[9px] ${e === n ? "bg-brand-soft font-semibold text-brand-dark" : t % 7 == 0 ? "bg-stone-50 text-stone-500" : "text-stone-400"}`,
								children: t % 7 == 0 || e === n ? _g(e, a.locale).replace(" ", "\n") : e.slice(8)
							}, e))
						})]
					}),
					s.map((e) => /* @__PURE__ */ C(bg, {
						item: e,
						days: o.days,
						selected: r === e.card.id,
						onSelect: i
					}, e.card.id)),
					s.length === 0 && /* @__PURE__ */ C("div", {
						className: "flex h-24 items-center justify-center text-xs text-stone-400",
						children: /* @__PURE__ */ C(z, { id: "qjtdW-" })
					})
				]
			}),
			/* @__PURE__ */ C(yg, {
				cards: u,
				title: /* @__PURE__ */ C(z, { id: "pKxJpM" }),
				onSelect: i
			}),
			/* @__PURE__ */ C(yg, {
				cards: d,
				title: /* @__PURE__ */ C(z, { id: "cJ44lA" }),
				onSelect: i
			})
		]
	});
}
function yg({ cards: e, title: t, onSelect: n }) {
	return e.length === 0 ? null : /* @__PURE__ */ w("section", {
		className: "mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-sm",
		children: [/* @__PURE__ */ w("header", {
			className: "flex items-center gap-2 border-b border-line px-4 py-3",
			children: [
				/* @__PURE__ */ C(rt, { className: "h-4 w-4 text-stone-400" }),
				/* @__PURE__ */ C("h3", {
					className: "text-xs font-semibold text-stone-700",
					children: t
				}),
				/* @__PURE__ */ C("span", {
					className: "rounded-full bg-stone-100 px-2 text-[10px] text-stone-500",
					children: e.length
				})
			]
		}), /* @__PURE__ */ C("div", {
			className: "grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-3",
			children: e.map((e) => /* @__PURE__ */ w("button", {
				type: "button",
				"data-card-id": e.id,
				onClick: () => n(e),
				className: "min-w-0 rounded-lg border border-line bg-stone-50 px-3 py-2 text-left text-xs font-medium text-stone-700 outline-none transition hover:border-brand/30 hover:bg-brand-soft/30 focus-visible:ring-2 focus-visible:ring-brand",
				children: [/* @__PURE__ */ C("span", {
					className: "mr-1.5",
					"aria-hidden": !0,
					children: e.icon
				}), e.title]
			}, e.id))
		})]
	});
}
function bg({ item: e, days: t, selected: n, onSelect: r }) {
	let i = Math.max(0, e.offset) * hg, a = Math.max(1, Math.min(e.span, t - Math.max(0, e.offset))) * hg;
	return /* @__PURE__ */ w("div", {
		className: `flex border-b border-line last:border-b-0 ${n ? "bg-brand-soft/25" : ""}`,
		style: { height: gg },
		children: [/* @__PURE__ */ w("button", {
			type: "button",
			"data-card-id": e.card.id,
			onClick: () => r(e.card),
			className: "sticky left-0 z-10 flex w-72 shrink-0 items-center gap-2 border-r border-line bg-white px-4 text-left outline-none hover:bg-brand-soft/25 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand",
			children: [/* @__PURE__ */ C("span", {
				"aria-hidden": !0,
				children: e.card.icon
			}), /* @__PURE__ */ C("span", {
				className: "truncate text-xs font-medium text-stone-700",
				children: e.card.title
			})]
		}), /* @__PURE__ */ C("div", {
			className: "relative bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px)] bg-[length:28px_100%]",
			style: { width: t * hg },
			children: e.milestone ? /* @__PURE__ */ C("button", {
				type: "button",
				title: `${e.card.title} · ${e.end}`,
				"aria-label": `${e.card.title}, ${G._({ id: "-yFTkm" })} ${e.end}`,
				onClick: () => r(e.card),
				className: "absolute top-1/2 -translate-y-1/2 text-brand outline-none focus-visible:ring-2 focus-visible:ring-brand",
				style: { left: i + hg / 2 - 8 },
				children: /* @__PURE__ */ C("span", {
					className: "block h-3.5 w-3.5 rotate-45 rounded-[2px] bg-brand shadow-sm",
					"aria-hidden": !0
				})
			}) : /* @__PURE__ */ C("button", {
				type: "button",
				title: `${e.card.title} · ${e.start} – ${e.end}`,
				"aria-label": `${e.card.title}, ${e.start} ${G._({ id: "dMtLDE" })} ${e.end}`,
				onClick: () => r(e.card),
				className: "absolute top-2.5 h-6 min-w-5 overflow-hidden rounded-md bg-brand px-2 text-left text-[10px] font-medium leading-6 text-white shadow-sm outline-none hover:bg-brand-dark focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
				style: {
					left: i,
					width: a
				},
				children: /* @__PURE__ */ C("span", {
					className: "block truncate",
					children: e.card.title
				})
			})
		})]
	});
}
//#endregion
//#region ../../shared/components/board/BoardWorkScope.tsx
var xg = {
	mention: st,
	reminder: Ze,
	due: rt,
	blocked: Xt
};
function Sg({ scope: e, cards: t, inboxItems: n, currentUser: r, selectedId: i, selectedIds: a, readOnly: o, statusName: s, doneKey: c, today: l, blockedCardIds: u, onSelect: d, onToggleSelect: f, onDismissInbox: p }) {
	let m = (e) => e.kind === "mention" ? G._({
		id: "PeXa8M",
		values: { 0: r?.trim() ?? "" }
	}) : e.kind === "reminder" ? G._({ id: "TXnokZ" }) : e.kind === "blocked" ? G._({ id: "oesHMm" }) : e.date && e.date < l ? G._({ id: "ddrz1m" }) : G._({ id: "1iShX0" });
	if (!r?.trim()) return /* @__PURE__ */ C(Cg, {
		icon: Cn,
		title: /* @__PURE__ */ C(z, { id: "_zI8pq" }),
		body: /* @__PURE__ */ C(z, { id: "lCu9N3" })
	});
	if (e === "inbox") return n.length === 0 ? /* @__PURE__ */ C(Cg, {
		icon: pt,
		title: /* @__PURE__ */ C(z, { id: "Gpw0dJ" }),
		body: /* @__PURE__ */ C(z, { id: "3SETeK" })
	}) : /* @__PURE__ */ C("div", {
		className: "min-h-0 flex-1 overflow-auto bg-stone-50 p-4 sm:p-6",
		children: /* @__PURE__ */ C("div", {
			className: "mx-auto max-w-4xl overflow-hidden rounded-xl border border-line bg-white shadow-sm",
			children: n.map((e) => {
				let n = t.find((t) => t.id === e.cardId);
				return /* @__PURE__ */ w("div", {
					className: "group flex min-h-16 items-center gap-3 border-b border-line px-4 last:border-b-0 hover:bg-brand-soft/20",
					children: [
						/* @__PURE__ */ C("span", {
							className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-dark",
							children: /* @__PURE__ */ C(xg[e.kind] ?? Pt, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ w("button", {
							type: "button",
							disabled: !n,
							"data-card-id": n?.id,
							onClick: () => n && d(n),
							className: "min-w-0 flex-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-default",
							children: [/* @__PURE__ */ C("span", {
								className: "block truncate text-sm font-medium text-stone-800",
								children: e.title
							}), /* @__PURE__ */ w("span", {
								className: "block truncate text-xs text-brand-gray",
								children: [m(e), e.date ? ` · ${e.date}` : ""]
							})]
						}),
						/* @__PURE__ */ C("button", {
							type: "button",
							onClick: () => p(e.key),
							title: G._({ id: "1QfxQT" }),
							"aria-label": G._({
								id: "LHvIwl",
								values: { 0: e.title }
							}),
							className: "rounded-md p-1.5 text-stone-400 opacity-60 outline-none hover:bg-white hover:text-stone-700 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-brand group-hover:opacity-100",
							children: /* @__PURE__ */ C(kn, { className: "h-4 w-4" })
						})
					]
				}, e.key);
			})
		})
	});
	let h = ng(t, r, c, l, u);
	return h.length === 0 ? /* @__PURE__ */ C(Cg, {
		icon: Cn,
		title: /* @__PURE__ */ C(z, { id: "7dA6V6" }),
		body: /* @__PURE__ */ C(z, { id: "t5Pdeu" })
	}) : /* @__PURE__ */ C("div", {
		className: "min-h-0 flex-1 overflow-auto bg-stone-50 p-4 sm:p-6",
		children: /* @__PURE__ */ C("div", {
			className: "mx-auto max-w-5xl overflow-hidden rounded-xl border border-line bg-white shadow-sm",
			children: h.map((e) => {
				let t = a?.has(e.id) ?? !1;
				return /* @__PURE__ */ w("div", {
					className: `flex items-center gap-2 border-b border-line px-3 py-1.5 last:border-b-0 hover:bg-brand-soft/20 ${i === e.id || t ? "bg-brand-soft/35" : ""}`,
					children: [!o && f && /* @__PURE__ */ C("button", {
						type: "button",
						"aria-pressed": t,
						"aria-label": t ? G._({ id: "vDFCs9" }) : G._({ id: "dgAb2R" }),
						onClick: () => f(e.id),
						className: `flex h-5 w-5 shrink-0 items-center justify-center rounded border outline-none focus-visible:ring-2 focus-visible:ring-brand ${t ? "border-brand bg-brand text-white" : "border-stone-300"}`,
						children: t && /* @__PURE__ */ C(pt, { className: "h-3 w-3" })
					}), /* @__PURE__ */ w("button", {
						type: "button",
						"data-card-id": e.id,
						onClick: (t) => {
							(t.metaKey || t.ctrlKey) && !o && f ? f(e.id) : d(e);
						},
						className: "grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-md px-1 py-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand",
						children: [/* @__PURE__ */ w("span", {
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ C("span", {
								"aria-hidden": !0,
								children: e.icon
							}), /* @__PURE__ */ w("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ C("span", {
									className: "block truncate text-sm font-medium text-stone-800",
									children: e.title
								}), /* @__PURE__ */ w("span", {
									className: "flex items-center gap-2 truncate text-[11px] text-brand-gray",
									children: [s(e.columnKey), u?.has(e.id) && /* @__PURE__ */ w("span", {
										className: "inline-flex items-center gap-1 text-amber-700",
										children: [/* @__PURE__ */ C(Xt, { className: "h-3 w-3" }), /* @__PURE__ */ C(z, { id: "32TndD" })]
									})]
								})]
							})]
						}), e.due && /* @__PURE__ */ w("span", {
							className: "inline-flex items-center gap-1 text-[11px] text-brand-gray",
							children: [/* @__PURE__ */ C(rt, { className: "h-3.5 w-3.5" }), e.due]
						})]
					})]
				}, e.id);
			})
		})
	});
}
function Cg({ icon: e, title: t, body: n }) {
	return /* @__PURE__ */ C("div", {
		className: "flex min-h-0 flex-1 items-center justify-center bg-stone-50 p-8 text-center",
		children: /* @__PURE__ */ w("div", {
			className: "max-w-sm",
			children: [
				/* @__PURE__ */ C("span", {
					className: "mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark",
					children: /* @__PURE__ */ C(e, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ C("h2", {
					className: "mt-3 text-sm font-semibold text-stone-800",
					children: t
				}),
				/* @__PURE__ */ C("p", {
					className: "mt-1 text-xs leading-5 text-brand-gray",
					children: n
				})
			]
		})
	});
}
//#endregion
//#region ../../shared/components/board/ProjectSettingsDialog.tsx
function wg({ open: e, project: t, portalClassName: n, onClose: r, onSave: i }) {
	let [a, o] = b(t ?? {}), [s, c] = b(!1), [l, u] = b(""), d = n ? ` ${n}` : "";
	return f(() => {
		e && (o(t ?? {}), u(""));
	}, [e, t]), /* @__PURE__ */ w(Nf, {
		open: e,
		onClose: s ? () => void 0 : r,
		className: `fixed inset-0 z-[70]${d}`,
		children: [/* @__PURE__ */ C(jf, { className: `fixed inset-0 bg-stone-950/20${d}` }), /* @__PURE__ */ C("div", {
			className: `fixed inset-0 flex items-center justify-center p-4${d}`,
			children: /* @__PURE__ */ w(Af, {
				className: `w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/[0.06]${d}`,
				children: [/* @__PURE__ */ w("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ C("span", {
							className: "flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand-dark",
							children: /* @__PURE__ */ C(St, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ w("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ C(Mf, {
								className: "text-sm font-semibold text-stone-900",
								children: /* @__PURE__ */ C(z, { id: "jXsah0" })
							}), /* @__PURE__ */ C("p", {
								className: "mt-0.5 text-xs text-brand-gray",
								children: /* @__PURE__ */ C(z, { id: "HX7utX" })
							})]
						}),
						/* @__PURE__ */ C("button", {
							type: "button",
							onClick: r,
							disabled: s,
							title: G._({ id: "yz7wBu" }),
							"aria-label": G._({ id: "yz7wBu" }),
							className: "rounded-lg p-1.5 text-stone-400 outline-none hover:bg-stone-100 hover:text-stone-700 focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50",
							children: /* @__PURE__ */ C(kn, { className: "h-4 w-4" })
						})
					]
				}), /* @__PURE__ */ w("form", {
					onSubmit: async (e) => {
						e.preventDefault();
						let t = Object.fromEntries(Object.entries(a).map(([e, t]) => [e, t?.trim() || void 0]));
						if ((t.key?.length ?? 0) > 32) {
							u(G._({ id: "7JA4uP" }));
							return;
						}
						if ((t.summary?.length ?? 0) > 280) {
							u(G._({ id: "DD5Nk7" }));
							return;
						}
						if (t.startDate && t.targetDate && t.startDate > t.targetDate) {
							u(G._({ id: "M0aIbs" }));
							return;
						}
						c(!0), u("");
						try {
							await i(Object.values(t).some(Boolean) ? t : void 0), r();
						} catch (e) {
							u(xe(e, G._({ id: "5ptOXn" })));
						} finally {
							c(!1);
						}
					},
					className: "mt-5 space-y-4",
					children: [
						/* @__PURE__ */ w("label", {
							className: "block",
							children: [/* @__PURE__ */ C("span", {
								className: "mb-1.5 block text-xs font-medium text-stone-700",
								children: /* @__PURE__ */ C(z, { id: "xt1ty_" })
							}), /* @__PURE__ */ C("input", {
								autoFocus: !0,
								maxLength: 32,
								className: `${_h} h-9 w-full px-3`,
								value: a.key ?? "",
								placeholder: G._({ id: "AL_kTn" }),
								onChange: (e) => o((t) => ({
									...t,
									key: e.target.value
								}))
							})]
						}),
						/* @__PURE__ */ w("label", {
							className: "block",
							children: [/* @__PURE__ */ C("span", {
								className: "mb-1.5 block text-xs font-medium text-stone-700",
								children: /* @__PURE__ */ C(z, { id: "dXoieq" })
							}), /* @__PURE__ */ C("textarea", {
								maxLength: 280,
								className: `${_h} min-h-20 w-full resize-y px-3 py-2`,
								value: a.summary ?? "",
								placeholder: G._({ id: "BC3Pra" }),
								onChange: (e) => o((t) => ({
									...t,
									summary: e.target.value
								}))
							})]
						}),
						/* @__PURE__ */ w("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ w("label", {
								className: "block",
								children: [/* @__PURE__ */ w("span", {
									className: "mb-1.5 flex items-center gap-1 text-xs font-medium text-stone-700",
									children: [/* @__PURE__ */ C(rt, { className: "h-3.5 w-3.5 text-stone-400" }), /* @__PURE__ */ C(z, { id: "WAjFYI" })]
								}), /* @__PURE__ */ C("input", {
									type: "date",
									className: `${_h} h-9 w-full px-2`,
									value: a.startDate ?? "",
									onChange: (e) => o((t) => ({
										...t,
										startDate: e.target.value
									}))
								})]
							}), /* @__PURE__ */ w("label", {
								className: "block",
								children: [/* @__PURE__ */ w("span", {
									className: "mb-1.5 flex items-center gap-1 text-xs font-medium text-stone-700",
									children: [/* @__PURE__ */ C(rt, { className: "h-3.5 w-3.5 text-stone-400" }), /* @__PURE__ */ C(z, { id: "ASPlZ6" })]
								}), /* @__PURE__ */ C("input", {
									type: "date",
									className: `${_h} h-9 w-full px-2`,
									value: a.targetDate ?? "",
									onChange: (e) => o((t) => ({
										...t,
										targetDate: e.target.value
									}))
								})]
							})]
						}),
						l && /* @__PURE__ */ C("p", {
							role: "alert",
							className: "rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700",
							children: l
						}),
						/* @__PURE__ */ w("div", {
							className: "flex justify-end gap-2 border-t border-line pt-4",
							children: [/* @__PURE__ */ C("button", {
								type: "button",
								disabled: s,
								onClick: r,
								className: "rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600 outline-none hover:bg-stone-50 focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50",
								children: /* @__PURE__ */ C(z, { id: "dEgA5A" })
							}), /* @__PURE__ */ C("button", {
								type: "submit",
								disabled: s,
								className: "rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white outline-none hover:bg-brand-dark focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-50",
								children: s ? /* @__PURE__ */ C(z, { id: "K_F6pa" }) : /* @__PURE__ */ C(z, { id: "_BsotH" })
							})]
						})
					]
				})]
			})
		})]
	});
}
//#endregion
//#region ../../shared/components/board/CardCreateDialog.tsx
function Tg({ open: e, boardTitle: t, laneName: n, initialStatus: r, initialPriority: i = "none", initialAssignee: a = "", statusOptions: o, assigneeOptions: s, tagOptions: c, portalClassName: l, onClose: u, onCreate: d }) {
	let [p, m] = b(""), [h, g] = b(""), [_, v] = b(r), [x, S] = b(i), [T, E] = b(a), [D, O] = b(""), [k, A] = b([]), [j, M] = b(""), [N, P] = b(!1), [F, I] = b(""), L = y(null), R = l ? ` ${l}` : "";
	f(() => {
		e && (m(""), g(""), v(r), S(i), E(a), O(""), A([]), M(""), P(!1), I(""), window.setTimeout(() => L.current?.focus(), 0));
	}, [
		a,
		i,
		r,
		e
	]);
	let ee = async () => {
		let e = p.trim();
		if (!(!e || N)) {
			P(!0), I("");
			try {
				await d({
					title: e,
					columnKey: _,
					priority: x,
					assignee: T || null,
					due: D || null,
					notes: h,
					tags: k.map((e) => c?.find((t) => t.label === e) ?? { label: e })
				}) !== !1 && u();
			} catch {
				I(G._({ id: "klk7Go" }));
			} finally {
				P(!1);
			}
		}
	};
	return /* @__PURE__ */ w(Nf, {
		open: e,
		onClose: N ? () => {} : u,
		className: `fixed inset-0 z-50${R}`,
		children: [/* @__PURE__ */ C(jf, { className: `fixed inset-0 bg-stone-950/25 backdrop-blur-[3px]${R}` }), /* @__PURE__ */ C("div", {
			className: `fixed inset-0 flex items-center justify-center overflow-y-auto p-3 sm:p-6${R}`,
			children: /* @__PURE__ */ w(Af, {
				className: `flex min-h-[430px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_28px_90px_rgba(28,25,23,0.22)] ring-1 ring-black/[0.06]${R}`,
				onKeyDown: (e) => {
					e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), ee());
				},
				children: [
					/* @__PURE__ */ w("div", {
						className: "flex items-center gap-2 px-6 pb-3 pt-5 text-xs text-brand-gray",
						children: [
							/* @__PURE__ */ C("span", {
								className: "max-w-[15rem] truncate font-medium text-stone-600",
								children: t
							}),
							/* @__PURE__ */ C(vt, { className: "h-3.5 w-3.5 shrink-0 text-stone-300" }),
							/* @__PURE__ */ C(Mf, {
								className: "font-semibold text-stone-800",
								children: /* @__PURE__ */ C(z, { id: "pnrmSP" })
							}),
							/* @__PURE__ */ C("span", {
								className: "ml-auto rounded-full bg-brand-soft px-2 py-1 font-medium text-brand-dark",
								children: n
							}),
							/* @__PURE__ */ C("button", {
								type: "button",
								onClick: u,
								disabled: N,
								title: G._({ id: "yz7wBu" }),
								"aria-label": G._({ id: "yz7wBu" }),
								className: "ml-1 rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 disabled:opacity-40",
								children: /* @__PURE__ */ C(kn, { className: "h-4 w-4" })
							})
						]
					}),
					/* @__PURE__ */ w("div", {
						className: "min-h-0 flex-1 px-6 pb-5",
						children: [/* @__PURE__ */ C("input", {
							ref: L,
							value: p,
							onChange: (e) => m(e.target.value),
							placeholder: G._({ id: "ZH7TVS" }),
							"aria-label": G._({ id: "ZH7TVS" }),
							className: "w-full bg-transparent text-[1.35rem] font-semibold tracking-[-0.02em] text-stone-900 outline-none placeholder:text-stone-300"
						}), /* @__PURE__ */ C("textarea", {
							value: h,
							onChange: (e) => g(e.target.value),
							placeholder: G._({ id: "3ESfuy" }),
							"aria-label": G._({ id: "Nu4oKW" }),
							className: "mt-3 min-h-44 w-full resize-none bg-transparent text-sm leading-6 text-stone-700 outline-none placeholder:text-stone-400"
						})]
					}),
					/* @__PURE__ */ C("div", {
						className: "border-t border-line px-5 py-3",
						children: /* @__PURE__ */ w("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ C(Eg, {
									icon: /* @__PURE__ */ C(Bt, { className: "h-3.5 w-3.5" }),
									children: /* @__PURE__ */ C(yh, {
										value: _,
										options: o,
										onChange: v,
										portalClassName: l
									})
								}),
								/* @__PURE__ */ C(Eg, {
									icon: /* @__PURE__ */ C(Bt, { className: "h-3.5 w-3.5" }),
									children: /* @__PURE__ */ C(yh, {
										value: x,
										options: Bn.map((e) => ({
											value: e,
											label: be(e)
										})),
										onChange: S,
										portalClassName: l
									})
								}),
								/* @__PURE__ */ C(Eg, {
									icon: /* @__PURE__ */ C(Tn, { className: "h-3.5 w-3.5" }),
									children: s ? /* @__PURE__ */ C(yh, {
										value: T,
										options: [{
											value: "",
											label: G._({ id: "EbMPZJ" })
										}, ...s],
										onChange: E,
										portalClassName: l
									}) : /* @__PURE__ */ C("input", {
										value: T,
										onChange: (e) => E(e.target.value),
										placeholder: G._({ id: "EbMPZJ" }),
										"aria-label": G._({ id: "ojKCLU" }),
										className: `${_h} w-28`
									})
								}),
								/* @__PURE__ */ C(Eg, {
									icon: /* @__PURE__ */ C(yn, { className: "h-3.5 w-3.5" }),
									children: c ? /* @__PURE__ */ C(xh, {
										value: k,
										options: c.map((e) => ({
											label: e.label,
											color: e.color
										})),
										onChange: A,
										portalClassName: l
									}) : /* @__PURE__ */ C("input", {
										value: j,
										onChange: (e) => {
											M(e.target.value), A(e.target.value.split(",").map((e) => e.trim()).filter(Boolean));
										},
										placeholder: G._({ id: "cfaWH-" }),
										"aria-label": G._({ id: "OYHzN1" }),
										className: `${_h} w-28`
									})
								}),
								/* @__PURE__ */ C(Eg, {
									icon: /* @__PURE__ */ C(rt, { className: "h-3.5 w-3.5" }),
									children: /* @__PURE__ */ C("input", {
										type: "date",
										value: D,
										onChange: (e) => O(e.target.value),
										"aria-label": G._({ id: "Gpfctt" }),
										className: _h
									})
								})
							]
						})
					}),
					/* @__PURE__ */ w("div", {
						className: "flex items-center gap-3 border-t border-line bg-stone-50/70 px-5 py-3",
						children: [
							F ? /* @__PURE__ */ C("span", {
								role: "alert",
								className: "text-[11px] font-medium text-red-600",
								children: F
							}) : /* @__PURE__ */ C("span", {
								className: "text-[11px] text-stone-400",
								children: /* @__PURE__ */ C(z, { id: "JKsLFA" })
							}),
							/* @__PURE__ */ C("span", {
								className: "ml-auto hidden text-[11px] text-stone-400 sm:inline",
								children: /* @__PURE__ */ C(z, { id: "3dmm5B" })
							}),
							/* @__PURE__ */ C("button", {
								type: "button",
								disabled: !p.trim() || N,
								onClick: () => void ee(),
								className: "rounded-lg bg-brand-dark px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-40",
								children: N ? /* @__PURE__ */ C(z, { id: "_DwR-n" }) : /* @__PURE__ */ C(z, { id: "dsLT3m" })
							})
						]
					})
				]
			})
		})]
	});
}
function Eg({ icon: e, children: t }) {
	return /* @__PURE__ */ w("div", {
		className: "flex min-h-8 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-1.5 text-stone-400 shadow-sm [&_button]:border-0 [&_button]:bg-transparent [&_button]:px-1 [&_button]:shadow-none [&_input]:border-0 [&_input]:bg-transparent [&_input]:px-1 [&_input]:shadow-none",
		children: [e, /* @__PURE__ */ C("div", {
			className: "min-w-24 text-stone-700",
			children: t
		})]
	});
}
//#endregion
//#region ../../shared/components/board/StatusActionsMenu.tsx
function Dg({ column: e, siblings: t, actions: n, doneKey: r, orientation: i, portalClassName: a, buttonClassName: o = "flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:bg-white hover:text-stone-600" }) {
	let s = t.findIndex((t) => t.key === e.key), c = r === e.key;
	if (!(n.renameColumn || n.reorderColumns || n.toggleDoneColumn || n.setColumnLimit || n.setColumnColor || n.deleteColumn)) return null;
	let l = a ? ` ${a}` : "", u = s > 0 ? t[s - 1] : void 0, d = s >= 0 && s < t.length - 1 ? t[s + 1] : void 0;
	return /* @__PURE__ */ w(bm, {
		as: "div",
		className: "relative shrink-0",
		children: [/* @__PURE__ */ C(mm, {
			title: G._({ id: "YHjvGb" }),
			"aria-label": G._({
				id: "RlLl3G",
				values: { 0: e.name }
			}),
			className: o,
			children: /* @__PURE__ */ C(Mt, { className: "h-4 w-4" })
		}), /* @__PURE__ */ w(hm, {
			anchor: "bottom end",
			className: `z-50 w-48 rounded-xl border border-line bg-white py-1 text-xs shadow-lg shadow-emerald-950/10 [--anchor-gap:4px] focus:outline-none${l}`,
			children: [
				n.renameColumn && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					onClick: () => void n.renameColumn?.(e.key),
					className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 data-[focus]:bg-stone-100",
					children: [/* @__PURE__ */ C(an, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "2wxgft" })]
				}) }),
				n.reorderColumns && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					disabled: !u,
					"aria-disabled": !u,
					onClick: () => {
						u && n.reorderColumns?.(e.key, u.key);
					},
					className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 aria-disabled:opacity-40 data-[focus]:bg-stone-100",
					children: [C(i === "horizontal" ? ke : ze, { className: "h-3.5 w-3.5" }), i === "horizontal" ? /* @__PURE__ */ C(z, { id: "iSLA_r" }) : /* @__PURE__ */ C(z, { id: "QyioBP" })]
				}) }), /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					disabled: !d,
					"aria-disabled": !d,
					onClick: () => {
						d && n.reorderColumns?.(e.key, d.key);
					},
					className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 aria-disabled:opacity-40 data-[focus]:bg-stone-100",
					children: [C(i === "horizontal" ? Ne : De, { className: "h-3.5 w-3.5" }), i === "horizontal" ? /* @__PURE__ */ C(z, { id: "Ubl2by" }) : /* @__PURE__ */ C(z, { id: "3Ib6FN" })]
				}) })] }),
				n.toggleDoneColumn && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					onClick: () => void n.toggleDoneColumn?.(e.key),
					className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 data-[focus]:bg-stone-100",
					children: [/* @__PURE__ */ C(dt, { className: "h-3.5 w-3.5" }), c ? /* @__PURE__ */ C(z, { id: "G4qrLy" }) : /* @__PURE__ */ C(z, { id: "wtw-au" })]
				}) }),
				n.setColumnLimit && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					onClick: () => void n.setColumnLimit?.(e.key),
					className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 data-[focus]:bg-stone-100",
					children: [/* @__PURE__ */ C(Ht, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "Iw6WJa" })]
				}) }),
				n.setColumnColor && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", { className: "my-1 border-t border-line" }), /* @__PURE__ */ w("div", {
					className: "px-3 py-2",
					children: [/* @__PURE__ */ C("span", {
						className: "text-[11px] text-brand-gray",
						children: /* @__PURE__ */ C(z, { id: "jZlrte" })
					}), /* @__PURE__ */ w("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: [Wn.map((t) => /* @__PURE__ */ C("button", {
							type: "button",
							onClick: () => void n.setColumnColor?.(e.key, t),
							title: t,
							className: `h-5 w-5 rounded-full ring-1 ring-black/10 ${e.color === t ? "ring-2 ring-brand ring-offset-2" : ""}`,
							style: { backgroundColor: t }
						}, t)), /* @__PURE__ */ C("button", {
							type: "button",
							title: G._({ id: "H_SQFv" }),
							onClick: () => void n.setColumnColor?.(e.key, null),
							className: "flex h-5 w-5 items-center justify-center rounded-full bg-white ring-1 ring-black/10",
							children: /* @__PURE__ */ C(kn, { className: "h-3 w-3 text-stone-400" })
						})]
					})]
				})] }),
				n.deleteColumn && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", { className: "my-1 border-t border-line" }), /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
					type: "button",
					disabled: t.length <= 1,
					"aria-disabled": t.length <= 1,
					onClick: () => {
						t.length > 1 && n.deleteColumn?.(e.key);
					},
					className: "flex w-full items-center gap-2 px-3 py-2 text-left text-red-600 aria-disabled:opacity-40 data-[focus]:bg-red-50",
					children: [/* @__PURE__ */ C(xn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "cnGeoo" })]
				}) })] })
			]
		})]
	});
}
//#endregion
//#region ../../shared/components/board/StatusManagerDialog.tsx
function Og({ open: e, config: t, actions: n, portalClassName: r, onClose: i }) {
	let [a, o] = b(!1), [s, c] = b(""), l = r ? ` ${r}` : "", u = t.doneColumn ?? "done";
	return /* @__PURE__ */ w(Nf, {
		open: e,
		onClose: i,
		className: `relative z-40${l}`,
		children: [/* @__PURE__ */ C(jf, { className: `fixed inset-0 bg-stone-950/30 backdrop-blur-sm${l}` }), /* @__PURE__ */ C("div", {
			className: `fixed inset-0 flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-4${l}`,
			children: /* @__PURE__ */ w(Af, {
				className: `flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl shadow-emerald-950/10 ring-1 ring-black/[0.06] sm:rounded-2xl${l}`,
				children: [
					/* @__PURE__ */ w("div", {
						className: "flex items-start gap-3 border-b border-line px-5 pb-4 pt-5",
						children: [
							/* @__PURE__ */ C("span", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark",
								children: /* @__PURE__ */ C(dn, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ w("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ C(Mf, {
									className: "text-base font-semibold tracking-tight text-stone-900",
									children: /* @__PURE__ */ C(z, { id: "rvpMpc" })
								}), /* @__PURE__ */ C("p", {
									className: "mt-1 text-xs leading-5 text-brand-gray",
									children: /* @__PURE__ */ C(z, { id: "0gvHNl" })
								})]
							}),
							/* @__PURE__ */ C("button", {
								type: "button",
								onClick: i,
								title: G._({ id: "yz7wBu" }),
								"aria-label": G._({ id: "yz7wBu" }),
								className: "rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600",
								children: /* @__PURE__ */ C(kn, { className: "h-4 w-4" })
							})
						]
					}),
					/* @__PURE__ */ w("div", {
						className: "min-h-0 flex-1 overflow-y-auto px-4 py-3",
						children: [/* @__PURE__ */ C("ul", {
							className: "space-y-1",
							"aria-label": G._({ id: "Db4W3_" }),
							children: t.columns.map((e) => {
								let i = u === e.key;
								return /* @__PURE__ */ w("li", {
									className: "group flex min-h-12 items-center gap-2 rounded-xl px-2 hover:bg-stone-50",
									children: [
										/* @__PURE__ */ C("span", {
											className: "h-4 w-4 shrink-0 rounded-full bg-stone-300 ring-1 ring-black/10",
											style: e.color ? { backgroundColor: e.color } : void 0
										}),
										/* @__PURE__ */ w("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ C("span", {
												className: "block truncate text-xs font-semibold text-stone-800",
												children: e.name
											}), /* @__PURE__ */ w("span", {
												className: "mt-0.5 block truncate text-[10px] text-brand-gray",
												children: [
													/* @__PURE__ */ C(z, { id: "YNYued" }),
													": ",
													/* @__PURE__ */ C("code", { children: e.key })
												]
											})]
										}),
										e.limit != null && /* @__PURE__ */ C("span", {
											className: "rounded bg-stone-100 px-1.5 py-0.5 text-[10px] tabular-nums text-brand-gray",
											children: G._({
												id: "pdVZUg",
												values: { 0: e.limit }
											})
										}),
										i && /* @__PURE__ */ C(dt, {
											className: "h-4 w-4 text-emerald-500",
											title: G._({ id: "_5CsXX" })
										}),
										/* @__PURE__ */ C(Dg, {
											column: e,
											siblings: t.columns,
											actions: n,
											doneKey: u,
											orientation: "vertical",
											portalClassName: r,
											buttonClassName: "flex h-9 w-9 items-center justify-center rounded-lg text-stone-400 hover:bg-white hover:text-stone-600"
										})
									]
								}, e.key);
							})
						}), n.addColumn && (a ? /* @__PURE__ */ w("form", {
							className: "mt-2 flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-brand/30 bg-brand-soft/20 px-3",
							onSubmit: (e) => {
								e.preventDefault();
								let t = s.trim();
								t && (o(!1), c(""), n.addColumn?.(t));
							},
							children: [
								/* @__PURE__ */ C(sn, { className: "h-4 w-4 text-brand-dark" }),
								/* @__PURE__ */ C("input", {
									autoFocus: !0,
									value: s,
									onChange: (e) => c(e.target.value),
									onKeyDown: (e) => {
										e.key === "Escape" && (o(!1), c(""));
									},
									placeholder: G._({ id: "P5cvAA" }),
									"aria-label": G._({ id: "P5cvAA" }),
									className: "h-8 min-w-0 flex-1 rounded-lg border border-stone-200 bg-white px-2 text-xs outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"
								}),
								/* @__PURE__ */ C("button", {
									type: "submit",
									className: "h-8 rounded-lg bg-brand-dark px-3 text-xs font-semibold text-white",
									children: /* @__PURE__ */ C(z, { id: "m16xKo" })
								})
							]
						}) : /* @__PURE__ */ w("button", {
							type: "button",
							onClick: () => o(!0),
							className: "mt-2 flex min-h-11 w-full items-center gap-2 rounded-xl border border-dashed border-brand/20 bg-brand-soft/20 px-3 text-xs font-semibold text-brand-dark hover:border-brand/40 hover:bg-brand-soft/40",
							children: [/* @__PURE__ */ C(sn, { className: "h-4 w-4" }), /* @__PURE__ */ C(z, { id: "1nUGn5" })]
						}))]
					}),
					/* @__PURE__ */ C("div", {
						className: "flex justify-end border-t border-line bg-stone-50 px-5 py-3",
						children: /* @__PURE__ */ C("button", {
							type: "button",
							onClick: i,
							className: "rounded-lg bg-brand-dark px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand",
							children: /* @__PURE__ */ C(z, { id: "DPfwMq" })
						})
					})
				]
			})
		})]
	});
}
//#endregion
//#region ../../shared/components/board/LaneDetailsPopover.tsx
function kg({ lane: e, cardCount: t, portalClassName: n, buttonClassName: r = "flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:bg-white hover:text-stone-600" }) {
	let [i, a] = b("idle"), o = y(null), s = n ? ` ${n}` : "";
	f(() => {
		a("idle");
	}, [e.key]), f(() => () => {
		o.current != null && window.clearTimeout(o.current);
	}, []);
	let c = async () => {
		try {
			if (!navigator.clipboard) throw Error("Clipboard unavailable");
			await navigator.clipboard.writeText(e.key), a("copied"), o.current != null && window.clearTimeout(o.current), o.current = window.setTimeout(() => a("idle"), 1600);
		} catch {
			a("error");
		}
	};
	return /* @__PURE__ */ w($m, {
		className: "relative shrink-0",
		children: [/* @__PURE__ */ C(Jm, {
			title: G._({ id: "-eTfgY" }),
			"aria-label": G._({
				id: "Q-Pe7U",
				values: { 0: e.name }
			}),
			className: r,
			children: /* @__PURE__ */ C(Kt, { className: "h-4 w-4" })
		}), /* @__PURE__ */ w(Zm, {
			anchor: "bottom end",
			className: `z-50 w-80 rounded-xl border border-line bg-white p-4 shadow-lg shadow-emerald-950/10 [--anchor-gap:4px] focus:outline-none${s}`,
			children: [
				/* @__PURE__ */ w("p", {
					className: "flex items-center gap-2 text-xs font-semibold text-stone-800",
					children: [/* @__PURE__ */ C(Kt, { className: "h-4 w-4 text-brand-dark" }), /* @__PURE__ */ C(z, { id: "-eTfgY" })]
				}),
				/* @__PURE__ */ w("dl", {
					className: "mt-3 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-x-2 gap-y-2 text-[11px]",
					children: [
						/* @__PURE__ */ C("dt", {
							className: "text-brand-gray",
							children: /* @__PURE__ */ C(z, { id: "6YtxFj" })
						}),
						/* @__PURE__ */ C("dd", {
							className: "truncate font-medium text-stone-700",
							children: e.name
						}),
						/* @__PURE__ */ C("dt", {
							className: "text-brand-gray",
							children: /* @__PURE__ */ C(z, { id: "arhExE" })
						}),
						/* @__PURE__ */ w("dd", {
							className: "flex min-w-0 items-center gap-1.5",
							children: [/* @__PURE__ */ C("code", {
								className: "min-w-0 flex-1 truncate rounded bg-stone-100 px-1.5 py-1 text-[10px] text-stone-600",
								children: e.key
							}), /* @__PURE__ */ w("button", {
								type: "button",
								title: G._({ id: "GNoXOd" }),
								"aria-label": G._({ id: "GNoXOd" }),
								onClick: () => void c(),
								className: "inline-flex h-7 items-center gap-1 rounded-lg border border-stone-200 px-2 text-[10px] font-medium text-brand-dark hover:border-brand/30",
								children: [/* @__PURE__ */ C(wt, { className: "h-3.5 w-3.5" }), i === "copied" ? G._({ id: "6V3Ea3" }) : G._({ id: "he3ygx" })]
							})]
						}),
						/* @__PURE__ */ C("dt", {
							className: "text-brand-gray",
							children: /* @__PURE__ */ C(z, { id: "xUOPoQ" })
						}),
						/* @__PURE__ */ C("dd", {
							className: "tabular-nums text-stone-700",
							children: /* @__PURE__ */ C(z, {
								id: "tF-_sn",
								values: { cardCount: t }
							})
						})
					]
				}),
				i === "error" && /* @__PURE__ */ C("p", {
					className: "mt-3 text-[11px] text-red-600",
					role: "alert",
					children: /* @__PURE__ */ C(z, { id: "vfYjJ_" })
				})
			]
		})]
	});
}
//#endregion
//#region ../../shared/components/board/SwimlaneDeleteDialog.tsx
function Ag({ lane: e, cardCount: t, targets: n, busy: r, progress: i, error: a, portalClassName: o, onClose: s, onConfirm: c }) {
	let [l, u] = b("keep"), [d, p] = b(""), m = y(null), h = n.length > 0;
	f(() => {
		let t = e?.key ?? null, r = m.current !== t;
		m.current = t, r && u("keep"), p((e) => r || !n.some((t) => t.value === e) ? n[0]?.value ?? "" : e);
	}, [e?.key, n]);
	let g = o ? ` ${o}` : "", _ = () => {
		r || s();
	};
	return /* @__PURE__ */ w(Nf, {
		open: !!e,
		onClose: _,
		className: `relative z-50${g}`,
		children: [/* @__PURE__ */ C(jf, { className: `fixed inset-0 bg-stone-950/30 backdrop-blur-sm${g}` }), /* @__PURE__ */ C("div", {
			className: `fixed inset-0 flex items-center justify-center overflow-y-auto p-4${g}`,
			children: /* @__PURE__ */ C(Af, {
				"aria-describedby": "swimlane-delete-description",
				className: `w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl shadow-emerald-950/10 ring-1 ring-black/[0.06]${g}`,
				children: e && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ w("div", {
					className: "px-5 pb-4 pt-5",
					children: [
						/* @__PURE__ */ C(Mf, {
							className: "text-base font-semibold tracking-tight text-stone-900",
							children: G._({
								id: "KpnwJK",
								values: { 0: e.name }
							})
						}),
						/* @__PURE__ */ C("p", {
							id: "swimlane-delete-description",
							className: "mt-1 text-xs leading-5 text-brand-gray",
							children: t > 0 ? G._({
								id: "RbsNko",
								values: { cardCount: t }
							}) : G._({ id: "MYx830" })
						}),
						t > 0 && /* @__PURE__ */ w(gh, {
							value: l,
							onChange: u,
							className: "mt-4 space-y-2",
							children: [/* @__PURE__ */ w(hh, {
								value: "keep",
								className: "group flex cursor-pointer gap-3 rounded-xl border border-line px-3 py-3 outline-none transition data-[checked]:border-brand/40 data-[checked]:bg-brand-soft/40 data-[focus]:ring-2 data-[focus]:ring-brand/30",
								children: [/* @__PURE__ */ C("span", {
									className: "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-stone-300 group-data-[checked]:border-brand",
									children: /* @__PURE__ */ C("span", { className: "h-2 w-2 rounded-full bg-brand opacity-0 group-data-[checked]:opacity-100" })
								}), /* @__PURE__ */ w("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ w("span", {
										className: "flex items-center justify-between gap-2 text-xs font-semibold text-stone-800",
										children: [/* @__PURE__ */ C(z, { id: "by_svU" }), /* @__PURE__ */ C("span", {
											className: "font-normal text-brand-dark",
											children: /* @__PURE__ */ C(z, { id: "WEYdDv" })
										})]
									}), /* @__PURE__ */ C("span", {
										className: "mt-1 block text-[11px] leading-4 text-brand-gray",
										children: /* @__PURE__ */ C(z, { id: "Y8bR2a" })
									})]
								})]
							}), /* @__PURE__ */ w(hh, {
								value: "move",
								className: "group flex cursor-pointer gap-3 rounded-xl border border-line px-3 py-3 outline-none transition data-[checked]:border-brand/40 data-[checked]:bg-brand-soft/40 data-[focus]:ring-2 data-[focus]:ring-brand/30",
								children: [/* @__PURE__ */ C("span", {
									className: "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-stone-300 group-data-[checked]:border-brand",
									children: /* @__PURE__ */ C("span", { className: "h-2 w-2 rounded-full bg-brand opacity-0 group-data-[checked]:opacity-100" })
								}), /* @__PURE__ */ w("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ C("span", {
										className: "text-xs font-semibold text-stone-800",
										children: /* @__PURE__ */ C(z, { id: "_TJomP" })
									}), /* @__PURE__ */ C("span", {
										className: "mt-1 block text-[11px] leading-4 text-brand-gray",
										children: /* @__PURE__ */ C(z, { id: "3CtQL6" })
									})]
								})]
							})]
						}),
						h && /* @__PURE__ */ C("div", {
							className: "mt-2 pl-7",
							children: /* @__PURE__ */ C(yh, {
								value: d,
								options: n,
								disabled: l !== "move",
								onChange: p,
								portalClassName: o
							})
						}),
						i && /* @__PURE__ */ w("div", {
							className: "mt-4",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ w("div", {
									className: "flex items-center justify-between text-[11px] text-brand-gray",
									children: [/* @__PURE__ */ C(z, { id: "Kd6eg7" }), /* @__PURE__ */ w("span", {
										className: "tabular-nums",
										children: [
											i.completed,
											"/",
											i.total
										]
									})]
								}),
								/* @__PURE__ */ C("div", {
									className: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-stone-100",
									children: /* @__PURE__ */ C("div", {
										className: "h-full rounded-full bg-brand transition-[width] duration-200",
										style: { width: `${i.total ? i.completed / i.total * 100 : 0}%` }
									})
								}),
								/* @__PURE__ */ C("p", {
									className: "mt-1.5 text-[11px] text-brand-gray",
									children: /* @__PURE__ */ C(z, { id: "HTKRVa" })
								})
							]
						}),
						a && /* @__PURE__ */ w("div", {
							className: "mt-4 flex gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800",
							role: "alert",
							children: [/* @__PURE__ */ C(Pt, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ C("span", { children: a })]
						})
					]
				}), /* @__PURE__ */ w("div", {
					className: "flex justify-end gap-2 border-t border-line bg-stone-50 px-5 py-3",
					children: [/* @__PURE__ */ C("button", {
						type: "button",
						onClick: _,
						"aria-disabled": r,
						className: "rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 hover:border-brand/30 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
						children: /* @__PURE__ */ C(z, { id: "dEgA5A" })
					}), /* @__PURE__ */ C("button", {
						type: "button",
						onClick: () => !r && !(t > 0 && l === "move" && n.length === 0) && void c(t === 0 || l === "keep" ? { mode: "keep" } : {
							mode: "move",
							targetKey: d || null
						}),
						"aria-disabled": r || t > 0 && l === "move" && n.length === 0,
						className: "rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
						children: r ? G._({ id: "XklovM" }) : t > 0 && l === "move" ? G._({ id: "NYTPDY" }) : G._({ id: "uAP6ov" })
					})]
				})] })
			})
		})]
	});
}
//#endregion
//#region ../../shared/components/board/SwimlaneManagerDialog.tsx
function jg({ open: e, lanes: t, cards: n, focusRequest: r, portalClassName: i, onClose: a, onSaveLanes: o, onUpdateCards: s, onShowAffected: c }) {
	let [l, u] = b(!1), [d, p] = b(""), [m, h] = b(null), [g, v] = b(""), [x, T] = b(null), [E, D] = b(!1), [O, k] = b(null), [A, j] = b(!1), [M, N] = b(""), [P, F] = b(null), [I, L] = b(""), R = y(null), [ee, B] = b(null), V = y(!1), te = y(null);
	f(() => {
		e || (u(!1), p(""), h(null), T(null), k(null), N(""), F(null), L(""));
	}, [e]), f(() => {
		if (!e || !r || te.current === r.id) return;
		let n = t.find((e) => e.key === r.laneKey);
		n && (te.current = r.id, r.action === "rename" ? (h(n.key), v(n.name), T(null)) : (N(""), F(null), k(n)));
	}, [
		r?.id,
		e,
		t
	]);
	let H = i ? ` ${i}` : "", U = _(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of n) t.swimlaneKey && e.set(t.swimlaneKey, (e.get(t.swimlaneKey) ?? 0) + 1);
		return e;
	}, [n]), ne = _(() => _r({ swimlanes: t }, n), [t, n]), re = ne.filter((e) => e.kind === "dangling_swimlane").reduce((e, t) => e + t.cardCount, 0), ie = ne.filter((e) => e.kind !== "dangling_swimlane"), ae = async (e, t = "dialog") => {
		if (!V.current) {
			V.current = !0, D(!0), T(null);
			try {
				await o(e);
			} catch (e) {
				throw T({
					key: t,
					message: xe(e)
				}), e;
			} finally {
				V.current = !1, D(!1);
			}
		}
	}, oe = (e, n) => {
		let r = t.findIndex((t) => t.key === e), i = r + n;
		if (r < 0 || i < 0 || i >= t.length || E) return;
		let a = [...t], [o] = a.splice(r, 1);
		o && (a.splice(i, 0, o), ae(a, e).then(() => L(G._({
			id: "CxcMyt",
			values: {
				0: o.name,
				1: i + 1,
				2: t.length
			}
		}))).catch(() => void 0));
	}, W = (e, n) => {
		if (e === n || E) return;
		let r = [...t], i = r.findIndex((t) => t.key === e), a = r.findIndex((e) => e.key === n);
		if (i < 0 || a < 0) return;
		let [o] = r.splice(i, 1);
		o && (r.splice(a, 0, o), ae(r, e).then(() => L(G._({
			id: "CxcMyt",
			values: {
				0: o.name,
				1: a + 1,
				2: t.length
			}
		}))).catch(() => void 0));
	}, se = (e, t) => {
		e.button !== 0 || E || (R.current = {
			key: t,
			x: e.clientX,
			y: e.clientY,
			moved: !1
		}, e.currentTarget.setPointerCapture?.(e.pointerId));
	}, ce = (e, t) => {
		let n = R.current;
		if (!(!n || n.key !== t) && !n.moved) {
			if (Math.abs(e.clientX - n.x) < 4 && Math.abs(e.clientY - n.y) < 4) return;
			n.moved = !0, B(t);
		}
	}, le = (e, t) => {
		let n = R.current;
		R.current = null, B(null);
		try {
			e.currentTarget.releasePointerCapture?.(e.pointerId);
		} catch {}
		if (!n?.moved || n.key !== t) return;
		let r = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-swimlane-row]")?.dataset.swimlaneRow;
		r && W(t, r);
	}, ue = (e) => {
		T(null), h(e.key), v(e.name);
	}, de = async (e) => {
		let n = hr(g, t, e.key);
		if (n) {
			T({
				key: e.key,
				message: n
			});
			return;
		}
		let r = g.trim();
		h(null), r !== e.name && await ae(t.map((t) => t.key === e.key ? {
			...t,
			name: r
		} : t), e.key).catch(() => {
			h(e.key);
		});
	}, fe = async () => {
		let e = hr(d, t);
		if (e) {
			T({
				key: "new",
				message: e
			});
			return;
		}
		let r = d.trim(), i = {
			key: mr(r, [...t.map((e) => e.key), ...n.map((e) => e.swimlaneKey).filter((e) => !!e)]),
			name: r
		};
		u(!1), p(""), await ae([...t, i], "new").catch(() => {
			u(!0), p(r);
		});
	}, pe = (e, n) => {
		E || ae(t.map((t) => t.key === e.key ? {
			...t,
			color: n
		} : t), e.key).catch(() => void 0);
	}, me = async (e) => {
		if (!O || A) return;
		let r = n.filter((e) => e.swimlaneKey === O.key);
		j(!0), N(""), F(null);
		try {
			if (e.mode === "move" && r.length > 0) {
				let t = r.map((t) => ({
					cardId: t.id,
					patch: { swimlaneKey: e.targetKey }
				}));
				F({
					completed: 0,
					total: t.length
				}), await s(t, (e, t) => F({
					completed: e,
					total: t
				}));
			}
			await o(t.filter((e) => e.key !== O.key)), k(null);
		} catch (e) {
			N(xe(e));
		} finally {
			j(!1);
		}
	}, he = O ? [{
		value: "",
		label: G._({ id: "EbMPZJ" })
	}, ...t.filter((e) => e.key !== O.key).map((e) => ({
		value: e.key,
		label: e.name,
		color: e.color
	}))] : [];
	return /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ w(Nf, {
		open: e,
		onClose: () => {
			!E && !A && a();
		},
		className: `relative z-40${H}`,
		children: [/* @__PURE__ */ C(jf, { className: `fixed inset-0 bg-stone-950/30 backdrop-blur-sm${H}` }), /* @__PURE__ */ C("div", {
			className: `fixed inset-0 flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-4${H}`,
			children: /* @__PURE__ */ w(Af, {
				"aria-describedby": "swimlane-manager-description",
				className: `flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl shadow-emerald-950/10 ring-1 ring-black/[0.06] sm:rounded-2xl${H}`,
				children: [
					/* @__PURE__ */ w("div", {
						className: "flex items-start gap-3 border-b border-line px-5 pb-4 pt-5",
						children: [
							/* @__PURE__ */ C("span", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark",
								children: /* @__PURE__ */ C(qe, { className: "h-4.5 w-4.5" })
							}),
							/* @__PURE__ */ w("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ C(Mf, {
										className: "text-base font-semibold tracking-tight text-stone-900",
										children: /* @__PURE__ */ C(z, { id: "pip_Rq" })
									}),
									/* @__PURE__ */ C("p", {
										id: "swimlane-manager-description",
										className: "mt-1 text-xs leading-5 text-brand-gray",
										children: /* @__PURE__ */ C(z, { id: "s8QaQC" })
									}),
									/* @__PURE__ */ C("span", {
										className: "sr-only",
										"aria-live": "polite",
										children: I
									})
								]
							}),
							/* @__PURE__ */ C("button", {
								type: "button",
								onClick: () => {
									E || a();
								},
								"aria-disabled": E,
								title: G._({ id: "yz7wBu" }),
								"aria-label": G._({ id: "yz7wBu" }),
								className: "rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
								children: /* @__PURE__ */ C(kn, { className: "h-4 w-4" })
							})
						]
					}),
					/* @__PURE__ */ w("div", {
						className: "min-h-0 flex-1 overflow-y-auto px-4 py-3",
						children: [
							/* @__PURE__ */ C("ul", {
								"aria-label": G._({ id: "nNGN_D" }),
								className: "space-y-1",
								children: t.map((e, n) => {
									let r = x?.key === e.key ? x.message : null;
									return /* @__PURE__ */ w("li", {
										"data-swimlane-row": e.key,
										className: `rounded-xl transition ${ee === e.key ? "opacity-50" : ""}`,
										children: [/* @__PURE__ */ w("div", {
											className: "group flex min-h-12 items-center gap-2 px-2 hover:bg-stone-50 focus-within:bg-stone-50",
											children: [
												/* @__PURE__ */ C("button", {
													type: "button",
													onPointerDown: (t) => se(t, e.key),
													onPointerMove: (t) => ce(t, e.key),
													onPointerUp: (t) => le(t, e.key),
													title: G._({ id: "KGi3u9" }),
													"aria-label": G._({
														id: "2BPVq8",
														values: { 0: e.name }
													}),
													className: "hidden h-9 w-7 shrink-0 touch-none items-center justify-center rounded-lg text-stone-300 hover:bg-white hover:text-stone-500 active:cursor-grabbing md:flex md:cursor-grab",
													children: /* @__PURE__ */ C(qe, { className: "h-4 w-4" })
												}),
												/* @__PURE__ */ w($m, {
													className: "relative shrink-0",
													children: [/* @__PURE__ */ C(Jm, {
														title: G._({ id: "KFiYGY" }),
														className: "flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30",
														children: /* @__PURE__ */ C("span", {
															className: "h-4 w-4 rounded-full bg-stone-300 ring-1 ring-black/10",
															style: e.color ? { backgroundColor: e.color } : void 0,
															"aria-hidden": !0
														})
													}), /* @__PURE__ */ w(Zm, {
														anchor: "bottom start",
														className: `z-50 w-52 rounded-xl border border-line bg-white p-3 shadow-lg shadow-emerald-950/10 [--anchor-gap:4px] focus:outline-none${H}`,
														children: [/* @__PURE__ */ C("p", {
															className: "text-[11px] font-medium text-brand-gray",
															children: /* @__PURE__ */ C(z, { id: "U0hizX" })
														}), /* @__PURE__ */ w("div", {
															className: "mt-2 flex flex-wrap gap-2",
															children: [Wn.map((t) => /* @__PURE__ */ C("button", {
																type: "button",
																onClick: () => pe(e, t),
																title: t,
																className: `h-5 w-5 rounded-full ring-1 ring-black/10 ${e.color === t ? "ring-2 ring-brand ring-offset-2" : ""}`,
																style: { backgroundColor: t }
															}, t)), /* @__PURE__ */ C("button", {
																type: "button",
																onClick: () => pe(e, null),
																title: G._({ id: "H_SQFv" }),
																className: `flex h-5 w-5 items-center justify-center rounded-full bg-white ring-1 ring-black/10 ${e.color ? "" : "ring-2 ring-brand ring-offset-2"}`,
																children: /* @__PURE__ */ C(kn, { className: "h-3 w-3 text-stone-400" })
															})]
														})]
													})]
												}),
												m === e.key ? /* @__PURE__ */ C("form", {
													className: "min-w-0 flex-1",
													onSubmit: (t) => {
														t.preventDefault(), de(e);
													},
													children: /* @__PURE__ */ C("input", {
														autoFocus: !0,
														value: g,
														maxLength: 80,
														onChange: (e) => v(e.target.value),
														onBlur: () => void de(e),
														onKeyDown: (e) => {
															e.key === "Escape" && (h(null), T(null));
														},
														"aria-label": G._({ id: "79Yvzu" }),
														className: "h-8 w-full rounded-lg border border-brand/40 bg-white px-2 text-xs font-medium text-stone-800 outline-none ring-2 ring-brand/10"
													})
												}) : /* @__PURE__ */ C("button", {
													type: "button",
													onDoubleClick: () => ue(e),
													className: "min-w-0 flex-1 truncate text-left text-xs font-semibold text-stone-800",
													title: e.name,
													children: e.name
												}),
												/* @__PURE__ */ C("span", {
													className: "shrink-0 tabular-nums text-[11px] text-brand-gray",
													children: /* @__PURE__ */ C(z, {
														id: "fFAIng",
														values: { 0: U.get(e.key) ?? 0 }
													})
												}),
												/* @__PURE__ */ w(bm, {
													as: "div",
													className: "relative shrink-0",
													children: [/* @__PURE__ */ C(mm, {
														title: G._({ id: "DGEEOQ" }),
														"aria-label": G._({
															id: "RlLl3G",
															values: { 0: e.name }
														}),
														className: "flex h-9 w-9 items-center justify-center rounded-lg text-stone-400 opacity-100 hover:bg-white hover:text-stone-600 md:opacity-0 md:group-hover:opacity-100 md:data-[open]:opacity-100",
														children: /* @__PURE__ */ C(Mt, { className: "h-4 w-4" })
													}), /* @__PURE__ */ w(hm, {
														anchor: "bottom end",
														className: `z-50 w-48 rounded-xl border border-line bg-white py-1 text-xs shadow-lg shadow-emerald-950/10 [--anchor-gap:4px] focus:outline-none${H}`,
														children: [
															/* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																type: "button",
																onClick: () => ue(e),
																className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 data-[focus]:bg-stone-100",
																children: [/* @__PURE__ */ C(an, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "2wxgft" })]
															}) }),
															/* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																type: "button",
																onClick: () => oe(e.key, -1),
																disabled: n === 0 || E,
																"aria-disabled": n === 0 || E,
																className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 aria-disabled:opacity-40 data-[focus]:bg-stone-100",
																children: [/* @__PURE__ */ C(ze, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "QyioBP" })]
															}) }),
															/* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																type: "button",
																onClick: () => oe(e.key, 1),
																disabled: n === t.length - 1 || E,
																"aria-disabled": n === t.length - 1 || E,
																className: "flex w-full items-center gap-2 px-3 py-2 text-left text-stone-700 aria-disabled:opacity-40 data-[focus]:bg-stone-100",
																children: [/* @__PURE__ */ C(De, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "3Ib6FN" })]
															}) }),
															/* @__PURE__ */ C("div", { className: "my-1 border-t border-line" }),
															/* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																type: "button",
																onClick: () => {
																	N(""), F(null), k(e);
																},
																className: "flex w-full items-center gap-2 px-3 py-2 text-left text-red-600 data-[focus]:bg-red-50",
																children: [/* @__PURE__ */ C(xn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "cnGeoo" })]
															}) })
														]
													})]
												}),
												/* @__PURE__ */ C(kg, {
													lane: e,
													cardCount: U.get(e.key) ?? 0,
													portalClassName: i,
													buttonClassName: "flex h-9 w-9 items-center justify-center rounded-lg text-stone-400 opacity-100 hover:bg-white hover:text-stone-600 md:opacity-0 md:group-hover:opacity-100 md:data-[open]:opacity-100"
												})
											]
										}), r && /* @__PURE__ */ w("div", {
											className: "mx-2 mb-1 flex items-center gap-1.5 rounded-lg bg-amber-50 px-2 py-1.5 text-[11px] text-amber-800",
											role: "alert",
											children: [/* @__PURE__ */ C(Pt, { className: "h-3.5 w-3.5 shrink-0" }), r]
										})]
									}, e.key);
								})
							}),
							l ? /* @__PURE__ */ w("form", {
								className: "mt-2 rounded-xl border border-dashed border-brand/30 bg-brand-soft/20 p-2",
								onSubmit: (e) => {
									e.preventDefault(), fe();
								},
								children: [/* @__PURE__ */ w("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ C("span", {
											className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand-dark",
											children: /* @__PURE__ */ C(sn, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ C("input", {
											autoFocus: !0,
											value: d,
											maxLength: 80,
											onChange: (e) => p(e.target.value),
											onKeyDown: (e) => {
												e.key === "Escape" && (u(!1), p(""), T(null));
											},
											placeholder: G._({ id: "79Yvzu" }),
											"aria-label": G._({ id: "79Yvzu" }),
											className: "h-8 min-w-0 flex-1 rounded-lg border border-stone-200 bg-white px-2 text-xs text-stone-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"
										}),
										/* @__PURE__ */ C("button", {
											type: "submit",
											"aria-disabled": E,
											className: "h-8 rounded-lg bg-brand-dark px-3 text-xs font-semibold text-white hover:bg-brand aria-disabled:opacity-50",
											children: /* @__PURE__ */ C(z, { id: "m16xKo" })
										}),
										/* @__PURE__ */ C("button", {
											type: "button",
											onClick: () => {
												u(!1), p(""), T(null);
											},
											className: "h-8 rounded-lg px-2 text-xs font-medium text-brand-gray hover:bg-white",
											children: /* @__PURE__ */ C(z, { id: "dEgA5A" })
										})
									]
								}), x?.key === "new" && /* @__PURE__ */ C("p", {
									className: "mt-1.5 pl-10 text-[11px] text-amber-700",
									role: "alert",
									children: x.message
								})]
							}) : /* @__PURE__ */ w("button", {
								type: "button",
								onClick: () => {
									u(!0), p(""), T(null);
								},
								className: "mt-2 flex min-h-11 w-full items-center gap-2 rounded-xl border border-dashed border-brand/20 bg-brand-soft/20 px-3 text-left text-xs font-semibold text-brand-dark hover:border-brand/40 hover:bg-brand-soft/40",
								children: [/* @__PURE__ */ C(sn, { className: "h-4 w-4" }), /* @__PURE__ */ C(z, { id: "KCszT6" })]
							}),
							(ie.length > 0 || re > 0) && /* @__PURE__ */ w("section", {
								className: "mt-4 border-t border-line pt-3",
								"aria-labelledby": "swimlane-issues-title",
								children: [/* @__PURE__ */ C("h3", {
									id: "swimlane-issues-title",
									className: "text-[10px] font-semibold uppercase tracking-wider text-brand-gray",
									children: /* @__PURE__ */ C(z, { id: "1718Q-" })
								}), /* @__PURE__ */ w("div", {
									className: "mt-2 space-y-2",
									children: [ie.map((e) => /* @__PURE__ */ w("div", {
										className: "flex min-h-11 items-center gap-2 rounded-xl bg-amber-50 px-3 text-xs text-amber-800",
										role: "alert",
										children: [/* @__PURE__ */ C(Pt, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ C("span", { children: e.kind === "duplicate_swimlane_key" ? G._({
											id: "bUNpV2",
											values: { 0: e.key }
										}) : G._({
											id: "uWPalN",
											values: { 0: e.name }
										}) })]
									}, `${e.kind}-${e.kind === "duplicate_swimlane_key" ? e.key : e.name}`)), re > 0 && /* @__PURE__ */ w("div", {
										className: "flex min-h-11 items-center gap-2 rounded-xl bg-amber-50 px-3 text-xs text-amber-800",
										children: [
											/* @__PURE__ */ C(Pt, { className: "h-4 w-4 shrink-0" }),
											/* @__PURE__ */ C("span", {
												className: "min-w-0 flex-1",
												children: G._({
													id: "SavliD",
													values: { danglingCount: re }
												})
											}),
											/* @__PURE__ */ C("button", {
												type: "button",
												onClick: () => {
													a(), c();
												},
												className: "shrink-0 rounded-lg px-2 py-1.5 text-[11px] font-semibold hover:bg-amber-100",
												children: /* @__PURE__ */ C(z, { id: "23yqV0" })
											})
										]
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ w("div", {
						className: "flex min-h-12 items-center border-t border-line bg-stone-50 px-5 py-3",
						children: [/* @__PURE__ */ C("span", {
							className: "text-[11px] text-brand-gray",
							"aria-live": "polite",
							children: E ? G._({ id: "K_F6pa" }) : G._({ id: "cUt8yN" })
						}), /* @__PURE__ */ C("button", {
							type: "button",
							onClick: () => {
								E || a();
							},
							"aria-disabled": E,
							className: "ml-auto rounded-lg bg-brand-dark px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
							children: /* @__PURE__ */ C(z, { id: "DPfwMq" })
						})]
					})
				]
			})
		})]
	}), /* @__PURE__ */ C(Ag, {
		lane: O,
		cardCount: O ? U.get(O.key) ?? 0 : 0,
		targets: he,
		busy: A,
		progress: P,
		error: M,
		portalClassName: i,
		onClose: () => {
			A || k(null);
		},
		onConfirm: me
	})] });
}
//#endregion
//#region ../../shared/components/board/SwimlaneConversionDialog.tsx
function Mg({ source: e, rows: t, open: n, busy: r, resume: i, progress: a, error: o, portalClassName: s, onClose: c, onConfirm: l }) {
	let u = s ? ` ${s}` : "", d = () => {
		r || c();
	};
	return /* @__PURE__ */ w(Nf, {
		open: n,
		onClose: d,
		className: `relative z-50${u}`,
		children: [/* @__PURE__ */ C(jf, { className: `fixed inset-0 bg-stone-950/30 backdrop-blur-sm${u}` }), /* @__PURE__ */ C("div", {
			className: `fixed inset-0 flex items-center justify-center overflow-y-auto p-4${u}`,
			children: /* @__PURE__ */ w(Af, {
				"aria-describedby": "swimlane-conversion-description",
				className: `w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl shadow-emerald-950/10 ring-1 ring-black/[0.06]${u}`,
				children: [/* @__PURE__ */ w("div", {
					className: "px-5 pb-4 pt-5",
					children: [
						/* @__PURE__ */ C(Mf, {
							className: "text-base font-semibold tracking-tight text-stone-900",
							children: i ? G._({ id: "CXTDT_" }) : e === "priority" ? G._({ id: "nfhh60" }) : G._({ id: "vMTOsC" })
						}),
						/* @__PURE__ */ C("p", {
							id: "swimlane-conversion-description",
							className: "mt-1 text-xs leading-5 text-brand-gray",
							children: i ? G._({ id: "MRsDXp" }) : e === "priority" ? G._({ id: "4vd-Kd" }) : G._({ id: "QRhoJb" })
						}),
						/* @__PURE__ */ w("ul", {
							className: "mt-4 divide-y divide-line",
							"aria-label": G._({ id: "4NY8B5" }),
							children: [t.map((e) => /* @__PURE__ */ w("li", {
								className: "flex min-h-10 items-center gap-2 py-2",
								children: [
									/* @__PURE__ */ C("span", {
										className: "h-2.5 w-2.5 shrink-0 rounded-full bg-stone-300",
										style: e.color ? { backgroundColor: e.color } : void 0,
										"aria-hidden": !0
									}),
									/* @__PURE__ */ C("span", {
										className: "min-w-0 flex-1 truncate text-xs font-medium text-stone-700",
										children: e.name
									}),
									/* @__PURE__ */ C("span", {
										className: "tabular-nums text-[11px] text-brand-gray",
										children: /* @__PURE__ */ C(z, {
											id: "fFAIng",
											values: { 0: e.cardCount }
										})
									})
								]
							}, e.value)), t.length === 0 && /* @__PURE__ */ C("li", {
								className: "py-4 text-center text-xs text-brand-gray",
								children: /* @__PURE__ */ C(z, { id: "gzZWjO" })
							})]
						}),
						a && /* @__PURE__ */ w("div", {
							className: "mt-4",
							"aria-live": "polite",
							children: [/* @__PURE__ */ w("div", {
								className: "flex items-center justify-between text-[11px] text-brand-gray",
								children: [/* @__PURE__ */ w("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ C(je, { className: "h-3.5 w-3.5 animate-spin" }), /* @__PURE__ */ C(z, { id: "ANe5kn" })]
								}), /* @__PURE__ */ w("span", {
									className: "tabular-nums",
									children: [
										a.completed,
										"/",
										a.total
									]
								})]
							}), /* @__PURE__ */ C("div", {
								className: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-stone-100",
								children: /* @__PURE__ */ C("div", {
									className: "h-full rounded-full bg-brand transition-[width] duration-200",
									style: { width: `${a.total ? a.completed / a.total * 100 : 0}%` }
								})
							})]
						}),
						o && /* @__PURE__ */ w("div", {
							className: "mt-4 flex gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800",
							role: "alert",
							children: [/* @__PURE__ */ C(Pt, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ C("span", { children: o })]
						})
					]
				}), /* @__PURE__ */ w("div", {
					className: "flex justify-end gap-2 border-t border-line bg-stone-50 px-5 py-3",
					children: [/* @__PURE__ */ C("button", {
						type: "button",
						onClick: d,
						"aria-disabled": r,
						className: "rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 hover:border-brand/30 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
						children: /* @__PURE__ */ C(z, { id: "dEgA5A" })
					}), /* @__PURE__ */ C("button", {
						type: "button",
						onClick: () => {
							!r && t.length > 0 && l();
						},
						disabled: r || t.length === 0,
						"aria-disabled": r || t.length === 0,
						className: "rounded-lg bg-brand-dark px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
						children: r ? G._({ id: "XklovM" }) : i ? G._({ id: "l_g7se" }) : G._({ id: "PUeYA1" })
					})]
				})]
			})
		})]
	});
}
//#endregion
//#region ../../shared/components/board/BoardSurface.tsx
function Ng({ config: e, cards: t, actions: r, viewState: i, onViewStateChange: a, error: o, initialCardId: s, templates: c, createFromTemplate: l, assigneeOptions: u, tagOptions: d, loadNotes: p, onUploadAttachment: m, loadComments: h, addComment: g, updateComment: v, deleteComment: x, toggleReaction: T, resolveComment: E, currentUser: D, loadActivity: O, renderMarkdownToContainer: k, renderMarkdownToHtml: A, fullscreen: j, onToggleFullscreen: M, onOpenSettings: N, readOnly: P, onCardOpen: F, renderCardSupplement: I, peekComponent: L, portalClassName: ee }) {
	let [B, V] = b(null), [te, H] = b([]), [U, ne] = b(/* @__PURE__ */ new Set()), [re, ie] = b(null), [ae, oe] = b(null), [W, se] = b(null), [ce, le] = b(!1), [ue, de] = b(""), [fe, pe] = b(""), [me, he] = b(() => Gh(e)), [ge, _e] = b(null), [ve, ye] = b(""), [Se, we] = b(null), [Te, Ee] = b(null), [De, Oe] = b(null), [ke, Ae] = b(!1), [Me, Ne] = b(!1), [Pe, Fe] = b(!1), [Ie, Le] = b(!1), [Re, ze] = b("priority"), [Be, Ve] = b(!1), [He, We] = b(null), [Ke, qe] = b(""), [Je, Xe] = b(0), Ze = y(null), Qe = y(null), et = y(!1), nt = y(null), it = y(/* @__PURE__ */ new Map()), ot = y(!1), st = y(null), ct = y(null), lt = y(null), ut = y(null), ft = y(!!P);
	ft.current = !!P;
	let pt = _(() => i ? Wh(i) : me, [me, i]), mt = (e) => {
		let t = Kh(pt, e);
		i || he(t), Promise.resolve().then(() => a?.(t)).catch(() => {});
	};
	f(() => {
		if (!(ot.current || !s) && t.some((e) => e.id === s)) {
			if (ot.current = !0, F) {
				F(t.find((e) => e.id === s));
				return;
			}
			V(s), H([s]);
		}
	}, [
		t,
		s,
		F
	]);
	let ht = _(() => ({
		...e,
		groupBy: pt.groupBy ?? e.groupBy,
		swimlaneBy: pt.swimlaneBy ?? (pt.groupBy ? void 0 : e.swimlaneBy),
		calendarMode: pt.calendarMode ?? e.calendarMode,
		viewType: pt.viewType ?? e.viewType
	}), [
		e,
		pt.calendarMode,
		pt.groupBy,
		pt.swimlaneBy,
		pt.viewType
	]), K = dr(ht), gt = K === "status", _t = K === "custom", yt = pt.viewType ?? "board", bt = pt.scope ?? "all", xt = pt.sortBy ?? "manual", Ct = pt.filters ?? { archived: "active" }, wt = _(() => new Set(pt.collapsedGroupKeys ?? []), [pt.collapsedGroupKeys]), Tt = `${yt}:${yt === "backlog" ? "status" : K}:`, Et = _(() => {
		let e = /* @__PURE__ */ new Set();
		for (let t of wt) t.startsWith(Tt) ? e.add(t.slice(Tt.length)) : yt === "board" && !t.includes(":") && e.add(t);
		return e;
	}, [
		Tt,
		wt,
		yt
	]), Dt = e.doneColumn ?? "done", kt = (e.colorColumns ?? !1) && gt && yt === "board", jt = xt === "manual" && gt && yt === "board" && !fe.trim() && !Tr(Ct), Nt = or(), Ft = (e, t) => {
		if (ft.current) return Promise.resolve();
		let n = (it.current.get(e) ?? Promise.resolve()).catch(() => void 0).then(() => {
			if (!ft.current) return r.updateCard(e, t);
		});
		it.current.set(e, n);
		let i = () => {
			it.current.get(e) === n && it.current.delete(e);
		};
		return n.then(i, i), n;
	};
	f(() => {
		if (!j || !M) return;
		let e = (e) => {
			e.key === "Escape" && !B && U.size === 0 && M();
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		j,
		B,
		U.size,
		M
	]), f(() => {
		if (U.size === 0) return;
		let e = (e) => {
			e.key === "Escape" && ne(/* @__PURE__ */ new Set());
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [U.size]);
	let { i18n: It } = R(), Lt = _(() => K === "custom" ? Sr(ht, t, K, G._({ id: "EbMPZJ" })) : br(ht, t, K, G._({ id: "EbMPZJ" })).map((e) => K === "priority" && e.key !== "none" ? {
		...e,
		name: be(e.key)
	} : e), [
		ht,
		t,
		K,
		It.locale
	]), Rt = _(() => nr(t, e.doneColumn), [t, e.doneColumn]), zt = _(() => rr(t, e.doneColumn), [t, e.doneColumn]), Bt = _(() => new Set(zt.keys()), [zt]), Vt = _(() => Ar(t, fe, Ct, ht, {
		currentUser: D,
		today: Nt,
		blockedCardIds: Bt
	}), [
		t,
		fe,
		Ct,
		ht,
		D,
		Nt,
		Bt
	]), Ut = _(() => ag({
		cards: t,
		currentUser: D,
		today: Nt,
		blockedCardIds: Bt,
		blockerCardIds: Rt,
		doneColumn: Dt
	}), [
		Bt,
		Rt,
		t,
		D,
		Dt,
		Nt
	]), Gt = _(() => new Set(pt.dismissedInboxItemKeys ?? []), [pt.dismissedInboxItemKeys]), Kt = _(() => Ut.filter((e) => !Gt.has(e.key)), [Ut, Gt]);
	f(() => {
		let e = pt.dismissedInboxItemKeys ?? [];
		if (e.length === 0) return;
		let t = og(e, Ut);
		if (t.length === e.length) return;
		let n = Kh(pt, { dismissedInboxItemKeys: t });
		i || he(n), Promise.resolve().then(() => a?.(n)).catch(() => void 0);
	}, [
		Ut,
		a,
		pt,
		i
	]);
	let qt = _(() => ir(t), [t]), Yt = _(() => [...new Set(t.map((e) => e.assignee).filter(Boolean))], [t]), Zt = _(() => [...new Set(t.flatMap((e) => e.tags.map((e) => e.label)))], [t]), $t = _(() => d?.length ? d : Zt.map((e) => ({
		label: e,
		color: null
	})), [Zt, d]), en = (t) => e.columns.find((e) => e.key === t)?.name || t || G._({ id: "EbMPZJ" }), tn = B ? t.find((e) => e.id === B) ?? null : null;
	f(() => {
		!B || tn || (V(null), H([]));
	}, [tn, B]), f(() => {
		let e = new Set(t.map((e) => e.id));
		ne((t) => {
			let n = new Set([...t].filter((t) => e.has(t)));
			return n.size === t.size ? t : n;
		});
	}, [t]), f(() => {
		P && (ne(/* @__PURE__ */ new Set()), se(null), le(!1), Ne(!1), Ae(!1), Fe(!1), Le(!1));
	}, [P]);
	let rn = _(() => br(e, t, Re, G._({ id: "EbMPZJ" })).filter((e) => Re === "priority" ? e.key !== "none" : e.key !== "").map((e, n) => ({
		value: e.key,
		name: e.name,
		color: e.color ?? Wn[n % Wn.length],
		cardCount: t.filter((t) => vr(t, Re) === e.key).length
	})), [
		t,
		e,
		Re
	]), on = async (e, t) => {
		if (ft.current) throw Error(G._({ id: "gpGcIe" }));
		if (r.updateCards) {
			await r.updateCards(e, t);
			return;
		}
		let n = 0;
		for (let i of e) await r.updateCard(i.cardId, i.patch), n += 1, t?.(n, e.length);
	}, cn = async () => {
		if (!(Be || ft.current)) {
			if (qe(""), nt.current = null, !(e.swimlaneMigration?.source === Re && e.swimlaneMigration)) {
				let n = /* @__PURE__ */ new Set([...(e.swimlanes ?? []).map((e) => e.key), ...t.map((e) => e.swimlaneKey).filter((e) => !!e)]), i = rn.map((e) => {
					let t = mr(e.name, n);
					return n.add(t), {
						value: e.value,
						swimlaneKey: t
					};
				}), a = [...e.swimlanes ?? [], ...i.map((e, t) => ({
					key: e.swimlaneKey,
					name: rn[t]?.name ?? e.value,
					color: rn[t]?.color
				}))], o = {
					version: 1,
					source: Re,
					mapping: i
				};
				try {
					await r.setConfig({
						swimlanes: a,
						swimlaneMigration: o
					});
				} catch (e) {
					qe(xe(e));
					return;
				}
			}
			We(null), Ve(!0);
		}
	};
	f(() => {
		if (!Be || et.current || ft.current) return;
		let n = e.swimlaneMigration;
		!n || n.source !== Re || (et.current = !0, (async () => {
			try {
				if (ft.current) throw Error(G._({ id: "gpGcIe" }));
				let i = [...n.mapping], a = [...e.swimlanes ?? []], o = new Set(i.map((e) => e.value)), s = new Set(a.map((e) => e.key)), c = /* @__PURE__ */ new Set([
					...s,
					...i.map((e) => e.swimlaneKey),
					...t.map((e) => e.swimlaneKey).filter((e) => !!e)
				]), l = [...new Set(t.map((e) => vr(e, n.source)).filter((e) => n.source === "priority" ? e !== "none" : e !== ""))], u = !1;
				for (let e of l) if (!o.has(e)) {
					let t = mr(e, c);
					c.add(t), i.push({
						value: e,
						swimlaneKey: t
					}), o.add(e), u = !0;
				}
				for (let e of i) if (!s.has(e.swimlaneKey)) {
					let t = rn.find((t) => t.value === e.value), n = Math.max(0, l.indexOf(e.value));
					a.push({
						key: e.swimlaneKey,
						name: t?.name ?? e.value,
						color: t?.color ?? Wn[n % Wn.length]
					}), s.add(e.swimlaneKey), u = !0;
				}
				if (u) {
					nt.current = null, await r.setConfig({
						swimlanes: a,
						swimlaneMigration: {
							...n,
							mapping: i
						}
					});
					return;
				}
				let d = new Map(i.map((e) => [e.value, e.swimlaneKey])), f = t.flatMap((e) => {
					let t = vr(e, n.source), r = d.get(t);
					return r && e.swimlaneKey !== r ? [{
						cardId: e.id,
						patch: { swimlaneKey: r }
					}] : [];
				});
				if (f.length > 0) {
					let e = f.map((e) => `${e.cardId}:${String(e.patch.swimlaneKey ?? "")}`).sort().join("\n"), t = nt.current;
					if (t?.signature === e && t.writes >= 2) throw Error(G._({ id: "KAlhe_" }));
					nt.current = {
						signature: e,
						writes: t?.signature === e ? t.writes + 1 : 1
					}, We({
						completed: 0,
						total: f.length
					}), await on(f, (e, t) => We({
						completed: e,
						total: t
					}));
					return;
				}
				await r.setConfig({
					swimlanes: a,
					swimlaneMigration: void 0
				}), mt({
					groupBy: "status",
					swimlaneBy: "custom"
				}), nt.current = null, Ve(!1), We(null), Fe(!1);
			} catch (e) {
				qe(xe(e)), We(null), Ve(!1);
			} finally {
				et.current = !1, Xe((e) => e + 1);
			}
		})());
	}, [
		r,
		t,
		e.swimlaneMigration,
		e.swimlanes,
		Je,
		Be,
		rn,
		Re
	]);
	let un = "h-7 rounded-md border border-stone-200 bg-white px-2 text-xs text-stone-600 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand", fn = ee ? ` ${ee}` : "", pn = (e) => {
		Be || ft.current || Promise.resolve(r.setConfig(e)).catch(() => {});
	}, mn = async (e) => {
		ft.current || await r.setConfig({ swimlanes: e });
	}, gn = () => {
		mt({ filters: {
			...Ct,
			missingRow: !0
		} }), window.setTimeout(() => {
			ut.current?.querySelector("[data-col-key=\"\"]")?.scrollIntoView({
				block: "nearest",
				inline: "nearest",
				behavior: "smooth"
			});
		}, 80);
	}, vn = (e) => {
		if (F) F(e);
		else {
			let t = [...ut.current?.querySelectorAll("[data-card-id]") ?? []].find((t) => t.dataset.cardId === e.id);
			t?.focus({ preventScroll: !0 }), st.current = t ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null), ct.current = e.id, H([e.id]), V(e.id);
		}
	}, bn = (e) => {
		t.some((t) => t.id === e) && (H((t) => [...t, e]), V(e));
	}, Sn = () => {
		let e = ct.current, t = () => {
			let t = st.current?.isConnected ? st.current : null, n = e ? [...ut.current?.querySelectorAll("[data-card-id]") ?? []].find((t) => t.dataset.cardId === e) : null;
			(t ?? n)?.focus({ preventScroll: !0 });
		};
		V(null), H([]), window.setTimeout(t, 0), window.setTimeout(t, 80);
	}, Cn = () => {
		H((e) => {
			let t = e.slice(0, -1);
			return V(t.length > 0 ? t[t.length - 1] : null), t;
		});
	}, wn = (e) => {
		P || ne((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, En = !!(r.renameColumn || r.toggleDoneColumn || r.setColumnLimit || r.setColumnColor || r.deleteColumn), On = (e, t) => {
		let n = document.elementFromPoint(e, t), r = n?.closest("[data-col-key]");
		if (!r) return null;
		let i = r.dataset.colKey, a = n?.closest("[data-card-id]");
		if (a && r.contains(a)) {
			let e = Number(a.dataset.cardIndex), n = a.getBoundingClientRect();
			return {
				col: i,
				index: e + +(t > n.top + n.height / 2)
			};
		}
		return {
			col: i,
			index: r.querySelectorAll("[data-card-id]").length
		};
	}, An = (e, t) => (document.elementFromPoint(e, t)?.closest("[data-col-key]"))?.dataset.colKey ?? null, jn = (e, t) => {
		if (e.button === 0) {
			Ze.current = {
				id: t.id,
				startX: e.clientX,
				startY: e.clientY,
				moved: !1
			};
			try {
				e.currentTarget.setPointerCapture(e.pointerId);
			} catch {}
		}
	}, Mn = (e, t) => {
		if (P) return;
		let n = Ze.current;
		if (!(!n || n.id !== t.id)) {
			if (!n.moved) {
				if (Math.abs(e.clientX - n.startX) < 4 && Math.abs(e.clientY - n.startY) < 4) return;
				n.moved = !0, we(t.id);
			}
			Oe({
				x: e.clientX,
				y: e.clientY
			}), ie(On(e.clientX, e.clientY));
		}
	}, Nn = (e, n) => {
		let i = Ze.current;
		Ze.current = null;
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		if (we(null), Oe(null), ie(null), i?.moved) {
			let i = On(e.clientX, e.clientY);
			if (i) {
				let e = gt && !jt ? t.filter((e) => e.id !== n.id && yr(e, ht) === i.col).length : i.index;
				P || r.moveCard(n.id, i.col, e);
			}
		} else if (i) {
			if ((e.metaKey || e.ctrlKey) && !P) {
				wn(n.id);
				return;
			}
			vn(n);
		}
	}, Pn = async (e) => {
		if (P || ge) return;
		let n = t.filter((e) => U.has(e.id));
		if (n.length === 0) return;
		let r = n.map((t) => ({
			cardId: t.id,
			patch: typeof e == "function" ? e(t) : e
		}));
		ye(""), _e({
			completed: 0,
			total: r.length
		});
		try {
			await on(r, (e, t) => _e({
				completed: e,
				total: t
			})), ne(/* @__PURE__ */ new Set());
		} catch (e) {
			ye(xe(e));
		} finally {
			_e(null);
		}
	}, Fn = async () => {
		if (P || ge || !r.deleteCards) return;
		let e = t.filter((e) => U.has(e.id));
		if (e.length !== 0) {
			ye(""), _e({
				completed: 0,
				total: e.length
			});
			try {
				await r.deleteCards(e) !== !1 && ne(/* @__PURE__ */ new Set());
			} catch (e) {
				ye(xe(e));
			} finally {
				_e(null);
			}
		}
	}, In = (e, t) => {
		if (!(P || !gt || !r.reorderColumns || e.button !== 0) && !e.target.closest("button")) {
			Qe.current = {
				key: t.key,
				startX: e.clientX,
				startY: e.clientY,
				moved: !1
			};
			try {
				e.currentTarget.setPointerCapture(e.pointerId);
			} catch {}
		}
	}, Ln = (e, t) => {
		if (P) return;
		let n = Qe.current;
		if (!(!n || n.key !== t.key)) {
			if (!n.moved) {
				if (Math.abs(e.clientX - n.startX) < 4 && Math.abs(e.clientY - n.startY) < 4) return;
				n.moved = !0, Ee(t.key);
			}
			oe(An(e.clientX, e.clientY));
		}
	}, Rn = (e, t) => {
		let n = Qe.current;
		Qe.current = null;
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		if (Ee(null), oe(null), n?.moved) {
			let n = An(e.clientX, e.clientY);
			!P && n && n !== t.key && r.reorderColumns?.(t.key, n);
		}
	}, zn = (e) => (() => {
		let t = new Set(wt), n = `${Tt}${e}`, r = Et.has(e);
		t.delete(e), r ? t.delete(n) : t.add(n), mt({ collapsedGroupKeys: [...t] });
	})(), Bn = async (e, t) => {
		if (P) return !1;
		let n = t.title.trim();
		if (!n) return !1;
		let { title: i, ...a } = t, o = await r.createCard(e, n, a);
		return typeof o == "string" && !F && (H([o]), V(o)), !0;
	}, Hn = [
		{
			value: "all",
			label: G._({ id: "N40H-G" }),
			icon: hn
		},
		{
			value: "my-work",
			label: G._({ id: "sBe1e-" }),
			icon: tt
		},
		{
			value: "inbox",
			label: G._({ id: "Gp4Yi6" }),
			icon: Wt,
			count: Kt.length
		}
	], Kn = [
		{
			value: "board",
			label: G._({ id: "QD8opX" }),
			icon: Dn
		},
		{
			value: "table",
			label: G._({ id: "4hJhzz" }),
			icon: _n
		},
		{
			value: "calendar",
			label: G._({ id: "AjVXBS" }),
			icon: rt
		},
		{
			value: "backlog",
			label: G._({ id: "KNKCTb" }),
			icon: ln
		},
		{
			value: "gantt",
			label: G._({ id: "MeLVaU" }),
			icon: at
		}
	];
	return o && e.columns.length === 0 ? /* @__PURE__ */ w("div", {
		className: "flex h-full flex-col items-center justify-center gap-3 bg-stone-50 p-8 text-center",
		children: [/* @__PURE__ */ C(Pt, { className: "h-9 w-9 text-amber-500" }), /* @__PURE__ */ C("p", {
			className: "max-w-md break-words text-sm text-stone-600",
			children: o
		})]
	}) : /* @__PURE__ */ w("div", {
		ref: ut,
		className: "relative flex h-full min-h-0 bg-stone-50",
		children: [
			/* @__PURE__ */ w("div", {
				className: "flex min-h-0 min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ w("div", {
						className: "flex flex-wrap items-center gap-2.5 border-b border-black/[0.05] bg-white/70 px-5 py-2.5",
						children: [
							/* @__PURE__ */ C("span", {
								className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-dark",
								children: /* @__PURE__ */ C(Dn, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ w("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ w("div", {
										className: "flex min-w-0 items-center gap-2",
										children: [e.project?.key && /* @__PURE__ */ C("span", {
											className: "shrink-0 rounded bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-brand-dark",
											children: e.project.key
										}), /* @__PURE__ */ C("p", {
											className: "truncate text-sm font-semibold text-stone-900",
											children: e.title
										})]
									}),
									e.project?.summary && /* @__PURE__ */ C("p", {
										className: "truncate text-xs text-stone-600",
										children: e.project.summary
									}),
									/* @__PURE__ */ w("p", {
										className: "truncate text-[11px] text-brand-gray",
										children: [
											e.project?.startDate || e.project?.targetDate ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ w("span", { children: [
												e.project.startDate || "—",
												" → ",
												e.project.targetDate || "—"
											] }), /* @__PURE__ */ C("span", {
												"aria-hidden": !0,
												children: " · "
											})] }) : /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C(z, { id: "QD8opX" }), /* @__PURE__ */ C("span", {
												"aria-hidden": !0,
												children: " · "
											})] }),
											Vt.length,
											Vt.length === t.length ? "" : `/${t.length}`,
											" ",
											/* @__PURE__ */ C(z, { id: "sCzmvQ" })
										]
									})
								]
							}),
							/* @__PURE__ */ w("div", {
								className: "flex min-w-0 items-center gap-2.5 max-md:w-full",
								children: [
									/* @__PURE__ */ C("div", {
										className: "flex shrink-0 items-center rounded-lg border border-stone-200 bg-white p-0.5",
										"aria-label": G._({ id: "gMAF3u" }),
										children: Hn.map((e) => {
											let t = e.icon;
											return /* @__PURE__ */ w("button", {
												type: "button",
												"aria-label": e.label,
												"aria-pressed": bt === e.value,
												onClick: () => mt({ scope: e.value }),
												className: `inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand ${bt === e.value ? "bg-brand-soft text-brand-dark" : "text-stone-500 hover:text-brand-dark"}`,
												children: [
													/* @__PURE__ */ C(t, { className: "h-3.5 w-3.5" }),
													/* @__PURE__ */ C("span", {
														className: "hidden sm:inline",
														children: e.label
													}),
													e.count ? /* @__PURE__ */ C("span", {
														className: "rounded-full bg-brand px-1.5 text-[9px] text-white",
														children: e.count
													}) : null
												]
											}, e.value);
										})
									}),
									bt === "all" && /* @__PURE__ */ C("div", {
										className: "flex min-w-0 items-center overflow-x-auto rounded-lg border border-stone-200 bg-white p-0.5",
										"aria-label": G._({ id: "5OrUX9" }),
										children: Kn.map((e) => {
											let t = e.icon;
											return /* @__PURE__ */ w("button", {
												type: "button",
												"aria-label": e.label,
												"aria-pressed": yt === e.value,
												onClick: () => mt({ viewType: e.value }),
												className: `inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand ${yt === e.value ? "bg-brand-soft text-brand-dark" : "text-stone-500 hover:text-brand-dark"}`,
												children: [/* @__PURE__ */ C(t, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C("span", {
													className: "hidden lg:inline",
													children: e.label
												})]
											}, e.value);
										})
									}),
									gt && yt === "board" && !P && /* @__PURE__ */ w("button", {
										type: "button",
										className: `inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${kt ? "border-brand/40 bg-brand-soft/50 text-brand-dark" : "border-stone-200 text-stone-600 hover:border-brand/40 hover:text-brand-dark"}`,
										onClick: () => pn({ colorColumns: !e.colorColumns }),
										title: G._({ id: "b4hVKD" }),
										children: [/* @__PURE__ */ C(hn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "jZlrte" })]
									}),
									!P && /* @__PURE__ */ C("button", {
										type: "button",
										className: `inline-flex items-center justify-center rounded-lg border p-1.5 outline-none focus-visible:ring-2 focus-visible:ring-brand ${e.project ? "border-brand/30 bg-brand-soft/40 text-brand-dark" : "border-stone-200 text-stone-600 hover:border-brand/40 hover:text-brand-dark"}`,
										onClick: () => Le(!0),
										title: G._({ id: "jXsah0" }),
										"aria-label": G._({ id: "jXsah0" }),
										children: /* @__PURE__ */ C(St, { className: "h-3.5 w-3.5" })
									}),
									r.refresh && /* @__PURE__ */ w("button", {
										type: "button",
										className: "inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:border-brand/40 hover:text-brand-dark",
										onClick: () => void r.refresh?.(),
										title: G._({ id: "lCF0wC" }),
										children: [/* @__PURE__ */ C(je, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "lCF0wC" })]
									}),
									N && !P && /* @__PURE__ */ C("button", {
										type: "button",
										className: "inline-flex items-center justify-center rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:border-brand/40 hover:text-brand-dark",
										onClick: N,
										title: G._({ id: "6buwPb" }),
										"aria-label": G._({ id: "6buwPb" }),
										children: /* @__PURE__ */ C(Ot, { className: "h-3.5 w-3.5" })
									}),
									M && /* @__PURE__ */ C("button", {
										type: "button",
										className: `inline-flex items-center justify-center rounded-lg border p-1.5 ${j ? "border-brand/40 bg-brand-soft/50 text-brand-dark" : "border-stone-200 text-stone-600 hover:border-brand/40 hover:text-brand-dark"}`,
										onClick: M,
										title: j ? G._({ id: "sQpDn6" }) : G._({ id: "3qkggm" }),
										"aria-label": j ? G._({ id: "sQpDn6" }) : G._({ id: "3qkggm" }),
										"aria-pressed": j,
										children: C(j ? Ue : Ge, { className: "h-3.5 w-3.5" })
									})
								]
							})
						]
					}),
					bt === "all" && /* @__PURE__ */ w("div", {
						className: "flex flex-wrap items-center gap-2 border-b border-black/[0.04] bg-white/40 px-5 py-1.5",
						children: [
							yt === "board" && /* @__PURE__ */ w("label", {
								className: "inline-flex items-center gap-1 text-xs text-brand-gray",
								children: [/* @__PURE__ */ C(dn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ w("select", {
									className: un,
									"aria-label": G._({ id: "hyVzII" }),
									value: K,
									disabled: Be,
									onChange: (t) => {
										let n = t.target.value;
										mt(n === "custom" ? {
											groupBy: "status",
											swimlaneBy: "custom"
										} : {
											groupBy: n,
											swimlaneBy: void 0
										}), n === "custom" && (e.swimlanes?.length ?? 0) === 0 && !P && Ae(!0);
									},
									children: [
										/* @__PURE__ */ C("option", {
											value: "status",
											children: G._({ id: "CQ_dDx" })
										}),
										/* @__PURE__ */ C("option", {
											value: "priority",
											children: G._({ id: "Ve-C10" })
										}),
										/* @__PURE__ */ C("option", {
											value: "assignee",
											children: G._({ id: "UouxNQ" })
										}),
										/* @__PURE__ */ C("option", {
											value: "custom",
											children: G._({ id: "5Cawxq" })
										})
									]
								})]
							}),
							yt === "board" && K === "status" && !P && /* @__PURE__ */ C("button", {
								type: "button",
								disabled: Be,
								onClick: () => Ne(!0),
								title: G._({ id: "rvpMpc" }),
								"aria-label": G._({ id: "rvpMpc" }),
								className: "inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-200 bg-white text-stone-500 transition hover:border-brand/40 hover:text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/20 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50",
								children: /* @__PURE__ */ C(nn, { className: "h-3.5 w-3.5" })
							}),
							yt === "board" && K !== "status" && !P && /* @__PURE__ */ C("button", {
								type: "button",
								disabled: Be,
								onClick: () => {
									K === "custom" ? Ae(!0) : (ze(e.swimlaneMigration?.source ?? K), qe(""), Fe(!0));
								},
								title: K === "custom" ? G._({ id: "pip_Rq" }) : G._({ id: "jzy1b8" }),
								"aria-label": K === "custom" ? G._({ id: "pip_Rq" }) : G._({ id: "jzy1b8" }),
								className: "inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-200 bg-white text-stone-500 transition hover:border-brand/40 hover:text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/20 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50",
								children: /* @__PURE__ */ C(Ce, { className: "h-3.5 w-3.5" })
							}),
							yt !== "calendar" && /* @__PURE__ */ w("label", {
								className: "inline-flex items-center gap-1 text-xs text-brand-gray",
								children: [/* @__PURE__ */ C(Ye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ w("select", {
									className: un,
									value: xt,
									onChange: (e) => mt({ sortBy: e.target.value }),
									children: [
										/* @__PURE__ */ C("option", {
											value: "manual",
											children: G._({ id: "8lE269" })
										}),
										/* @__PURE__ */ C("option", {
											value: "due",
											children: G._({ id: "fYcKtB" })
										}),
										/* @__PURE__ */ C("option", {
											value: "priority",
											children: G._({ id: "WSP6v1" })
										}),
										/* @__PURE__ */ C("option", {
											value: "title",
											children: G._({ id: "p9yTeb" })
										})
									]
								})]
							}),
							/* @__PURE__ */ C(dg, {
								filters: Ct,
								onChange: (e) => mt({ filters: e }),
								assignees: Yt,
								tags: Zt,
								currentUser: D,
								visibleCount: Vt.length,
								totalCount: t.length,
								portalClassName: ee
							}),
							/* @__PURE__ */ w("div", {
								className: "relative ml-auto",
								children: [/* @__PURE__ */ C(Qt, { className: "pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" }), /* @__PURE__ */ C("input", {
									className: `${un} w-44 pl-7`,
									placeholder: G._({ id: "JTYvAw" }),
									value: fe,
									onChange: (e) => pe(e.target.value)
								})]
							})
						]
					}),
					o && /* @__PURE__ */ C("div", {
						className: "bg-amber-50 px-5 py-1.5 text-xs text-amber-700",
						children: /* @__PURE__ */ C("span", {
							className: "truncate",
							children: o
						})
					}),
					bt === "all" ? yt === "table" ? /* @__PURE__ */ C(fg, {
						cards: jr(Vt, xt),
						statusName: en,
						today: Nt,
						doneKey: Dt,
						selectedId: tn?.id,
						onSelect: vn
					}) : yt === "calendar" ? /* @__PURE__ */ C(pg, {
						cards: jr(Vt, xt),
						today: Nt,
						doneKey: Dt,
						mode: pt.calendarMode ?? "month",
						onModeChange: (e) => mt({ calendarMode: e }),
						selectedId: tn?.id,
						onSelect: vn
					}) : yt === "backlog" ? /* @__PURE__ */ C(mg, {
						cards: jr(Vt, xt),
						columns: e.columns,
						selectedId: tn?.id,
						selectedIds: U,
						readOnly: P,
						blockedCardIds: Bt,
						collapsedGroupKeys: Et,
						onSelect: vn,
						onToggleSelect: wn,
						onToggleCollapsed: zn
					}) : yt === "gantt" ? /* @__PURE__ */ C(vg, {
						cards: jr(Vt, xt),
						project: e.project,
						today: Nt,
						selectedId: tn?.id,
						onSelect: vn
					}) : /* @__PURE__ */ w("div", {
						className: "flex min-h-0 flex-1 items-stretch gap-3 overflow-x-auto p-4",
						children: [
							Lt.map((t, i) => {
								let a = jr(Vt.filter((e) => yr(e, ht) === t.key), xt), o = (e) => !!Se && jt && re?.col === t.key && re.index === e, s = gt && Dt === t.key, u = ae === t.key, d = gt && t.limit != null && a.length > t.limit, f = t.color ?? Wn[i % Wn.length];
								return Et.has(t.key) ? /* @__PURE__ */ w("button", {
									type: "button",
									"data-col-key": t.key,
									onClick: () => zn(t.key),
									title: G._({ id: "AC9Gkf" }),
									className: `flex h-full w-10 shrink-0 flex-col items-center gap-2 rounded-xl border bg-stone-100/60 py-2 text-stone-500 hover:border-brand/40 ${u ? "border-brand/60" : "border-black/[0.05]"}`,
									children: [
										/* @__PURE__ */ C(vt, { className: "h-4 w-4" }),
										(kt || t.color) && /* @__PURE__ */ C("span", {
											className: "h-2 w-2 rounded-full",
											style: { backgroundColor: f },
											"aria-hidden": !0
										}),
										/* @__PURE__ */ C("span", {
											className: "rounded-full bg-white px-1.5 text-[11px] text-stone-400",
											children: a.length
										}),
										/* @__PURE__ */ C("span", {
											className: "mt-1 whitespace-nowrap text-xs font-medium text-stone-600 [writing-mode:vertical-rl]",
											children: t.name
										})
									]
								}, t.key) : /* @__PURE__ */ w("div", {
									"data-col-key": t.key,
									className: `flex max-h-full w-72 shrink-0 flex-col rounded-xl border bg-stone-100/60 transition-opacity ${Te === t.key ? "opacity-50" : ""} ${u ? "border-brand/60" : re?.col === t.key ? "border-brand/40" : "border-black/[0.05]"}`,
									children: [/* @__PURE__ */ w("div", {
										className: "flex items-center justify-between gap-1 rounded-t-xl px-3 py-2",
										style: kt ? { backgroundColor: `${f}1f` } : void 0,
										children: [/* @__PURE__ */ w("div", {
											onPointerDown: (e) => In(e, t),
											onPointerMove: (e) => Ln(e, t),
											onPointerUp: (e) => Rn(e, t),
											className: `flex min-w-0 flex-1 select-none items-center gap-1.5 text-sm font-medium text-stone-700 ${gt && r.reorderColumns ? "cursor-grab touch-none active:cursor-grabbing" : ""}`,
											children: [
												/* @__PURE__ */ C("button", {
													type: "button",
													onClick: () => zn(t.key),
													title: G._({ id: "pwN6Ae" }),
													className: "-ml-1 rotate-90 rounded p-0.5 text-stone-400 hover:bg-white hover:text-stone-600",
													children: /* @__PURE__ */ C(vt, { className: "h-3.5 w-3.5" })
												}),
												(kt || t.color) && /* @__PURE__ */ C("span", {
													className: "h-2 w-2 rounded-full",
													style: { backgroundColor: f },
													"aria-hidden": !0
												}),
												/* @__PURE__ */ C("span", {
													className: "truncate",
													children: t.name || G._({ id: "EbMPZJ" })
												}),
												s && /* @__PURE__ */ C(dt, {
													className: "h-3.5 w-3.5 shrink-0 text-emerald-500",
													title: G._({ id: "_5CsXX" })
												}),
												/* @__PURE__ */ w("span", {
													className: `rounded-full px-1.5 text-xs ${d ? "bg-red-100 font-medium text-red-600" : "bg-white text-stone-400"}`,
													title: t.limit == null ? void 0 : G._({
														id: "d5z6xQ",
														values: { 0: t.limit }
													}),
													children: [a.length, t.limit == null ? "" : `/${t.limit}`]
												})
											]
										}), gt && !P && En && /* @__PURE__ */ w(bm, {
											as: "div",
											className: "relative shrink-0",
											children: [/* @__PURE__ */ C(mm, {
												className: "rounded p-0.5 text-stone-400 hover:bg-white hover:text-stone-600",
												children: /* @__PURE__ */ C(Mt, { className: "h-4 w-4" })
											}), /* @__PURE__ */ w(hm, {
												anchor: "bottom end",
												className: `z-30 w-48 rounded-lg border border-black/[0.06] bg-white py-1 text-sm shadow-lg [--anchor-gap:4px] focus:outline-none${fn}`,
												children: [
													r.renameColumn && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
														type: "button",
														className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
														onClick: () => void r.renameColumn?.(t.key),
														children: [/* @__PURE__ */ C(an, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "2wxgft" })]
													}) }),
													r.toggleDoneColumn && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
														type: "button",
														className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
														onClick: () => void r.toggleDoneColumn?.(t.key),
														children: [/* @__PURE__ */ C(dt, { className: "h-3.5 w-3.5" }), s ? /* @__PURE__ */ C(z, { id: "G4qrLy" }) : /* @__PURE__ */ C(z, { id: "wtw-au" })]
													}) }),
													r.setColumnLimit && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
														type: "button",
														className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
														onClick: () => void r.setColumnLimit?.(t.key),
														children: [/* @__PURE__ */ C(Ht, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "Iw6WJa" })]
													}) }),
													r.setColumnColor && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", { className: "my-1 border-t border-black/[0.05]" }), /* @__PURE__ */ w("div", {
														className: "px-3 py-1",
														children: [/* @__PURE__ */ C("span", {
															className: "text-[11px] text-brand-gray",
															children: /* @__PURE__ */ C(z, { id: "jZlrte" })
														}), /* @__PURE__ */ w("div", {
															className: "mt-1 flex flex-wrap items-center gap-1.5",
															children: [Wn.map((e) => /* @__PURE__ */ C("button", {
																type: "button",
																title: e,
																onClick: () => void r.setColumnColor?.(t.key, e),
																className: `h-4 w-4 rounded-full ring-1 ring-black/10 ${t.color === e ? "ring-2 ring-offset-1 ring-stone-500" : ""}`,
																style: { backgroundColor: e }
															}, e)), /* @__PURE__ */ C("button", {
																type: "button",
																title: G._({ id: "H_SQFv" }),
																onClick: () => void r.setColumnColor?.(t.key, null),
																className: `flex h-4 w-4 items-center justify-center rounded-full bg-white ring-1 ring-black/10 ${t.color ? "" : "ring-2 ring-offset-1 ring-stone-500"}`,
																children: /* @__PURE__ */ C("span", { className: "h-2 w-2 rounded-full bg-stone-300" })
															})]
														})]
													})] }),
													r.deleteColumn && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", { className: "my-1 border-t border-black/[0.05]" }), /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
														type: "button",
														disabled: Lt.length <= 1,
														className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-red-600 disabled:opacity-40 data-[focus]:bg-red-50",
														onClick: () => void r.deleteColumn?.(t.key),
														children: [/* @__PURE__ */ C(xn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "cnGeoo" })]
													}) })] })
												]
											})]
										})]
									}), /* @__PURE__ */ w("div", {
										className: "min-h-0 flex-1 space-y-2 overflow-y-auto p-2",
										children: [
											a.map((t, i) => {
												let a = Nr(t.due) && t.due < Nt && t.columnKey !== Dt, s = zt.get(t.id) ?? 0, c = qt.get(t.id), l = t.priority && t.priority !== "none" || t.assignee || t.due || (t.taskTotal ?? 0) > 0 || t.tags.length > 0 || s > 0 || (c?.length ?? 0) > 0;
												return /* @__PURE__ */ w(n, { children: [o(i) && /* @__PURE__ */ C("div", { className: "mx-1 h-0.5 rounded bg-brand" }), /* @__PURE__ */ w("div", {
													onPointerDown: (e) => jn(e, t),
													onPointerMove: (e) => Mn(e, t),
													onPointerUp: (e) => Nn(e, t),
													className: `group relative block w-full rounded-lg bg-white text-left shadow-sm transition hover:ring-brand/30 ${P ? "touch-pan-y" : "touch-none select-none"} ${Se === t.id ? "opacity-40" : ""} ${U.has(t.id) ? "ring-2 ring-brand/70" : tn?.id === t.id ? "ring-1 ring-brand/60" : "ring-1 ring-black/[0.04]"}`,
													children: [!P && /* @__PURE__ */ C("div", {
														className: "absolute right-1 top-1 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100",
														onClick: (e) => e.stopPropagation(),
														onMouseDown: (e) => e.stopPropagation(),
														onPointerDown: (e) => e.stopPropagation(),
														children: /* @__PURE__ */ w(bm, {
															as: "div",
															children: [/* @__PURE__ */ C(mm, {
																title: G._({
																	id: "KOXB6D",
																	values: { 0: t.title }
																}),
																"aria-label": G._({
																	id: "KOXB6D",
																	values: { 0: t.title }
																}),
																className: "rounded p-0.5 text-stone-400 outline-none hover:bg-stone-100 hover:text-stone-600 focus-visible:ring-2 focus-visible:ring-brand",
																children: /* @__PURE__ */ C(Mt, { className: "h-4 w-4" })
															}), /* @__PURE__ */ w(hm, {
																anchor: "bottom end",
																className: `z-30 w-44 rounded-lg border border-black/[0.06] bg-white py-1 text-sm shadow-lg [--anchor-gap:4px] focus:outline-none${fn}`,
																children: [
																	r.openCardFull && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																		type: "button",
																		className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
																		onClick: () => r.openCardFull?.(t),
																		children: [/* @__PURE__ */ C(Ge, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "Ik60OC" })]
																	}) }),
																	r.copyCardLink && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																		type: "button",
																		className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
																		onClick: () => void r.copyCardLink?.(t),
																		children: [/* @__PURE__ */ C(Jt, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "y1eoq1" })]
																	}) }),
																	r.duplicateCard && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																		type: "button",
																		className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
																		onClick: () => void r.duplicateCard?.(t),
																		children: [/* @__PURE__ */ C(At, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "euc6Ns" })]
																	}) }),
																	r.saveAsTemplate && /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																		type: "button",
																		className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
																		onClick: () => void r.saveAsTemplate?.(t),
																		children: [/* @__PURE__ */ C($e, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "BnmEvM" })]
																	}) }),
																	/* @__PURE__ */ C("div", { className: "my-1 border-t border-black/[0.05]" }),
																	/* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
																		type: "button",
																		className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-red-600 data-[focus]:bg-red-50",
																		onClick: () => void r.deleteCard(t),
																		children: [/* @__PURE__ */ C(xn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "cnGeoo" })]
																	}) })
																]
															})]
														})
													}), /* @__PURE__ */ w("button", {
														type: "button",
														"data-card-id": t.id,
														"data-card-index": i,
														onClick: (e) => {
															e.detail === 0 && vn(t);
														},
														className: "block w-full cursor-pointer rounded-lg p-2.5 pr-7 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand",
														children: [
															t.ticket && /* @__PURE__ */ C("span", {
																className: "mb-0.5 inline-block rounded bg-stone-100 px-1 py-0.5 font-mono text-[10px] font-medium tracking-tight text-stone-500",
																children: t.ticket
															}),
															/* @__PURE__ */ w("span", {
																className: "block pr-5 text-sm text-stone-800",
																children: [t.icon && /* @__PURE__ */ C("span", {
																	className: "mr-1",
																	children: t.icon
																}), t.title]
															}),
															t.excerpt && t.excerpt !== t.title && /* @__PURE__ */ C("span", {
																className: "mt-0.5 block truncate text-[11px] text-stone-400",
																children: t.excerpt
															}),
															l && /* @__PURE__ */ w("span", {
																className: "mt-1.5 flex flex-wrap items-center gap-1.5",
																children: [
																	s > 0 && /* @__PURE__ */ w("span", {
																		className: "inline-flex items-center gap-0.5 rounded bg-red-50 px-1.5 py-0.5 text-[11px] font-medium text-red-600",
																		title: G._({
																			id: "x52RAh",
																			values: { blockedCount: s }
																		}),
																		children: [/* @__PURE__ */ C(Xt, { className: "h-3 w-3" }), s]
																	}),
																	t.priority && t.priority !== "none" && /* @__PURE__ */ C("span", {
																		className: `rounded px-1.5 py-0.5 text-[11px] font-medium ${Un[t.priority] ?? "bg-stone-100 text-stone-500"}`,
																		children: be(t.priority)
																	}),
																	(t.taskTotal ?? 0) > 0 && /* @__PURE__ */ w("span", {
																		className: `inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[11px] font-medium ${t.taskDone === t.taskTotal ? "bg-emerald-50 text-emerald-600" : "bg-stone-100 text-stone-500"}`,
																		children: [
																			/* @__PURE__ */ C(dt, { className: "h-3 w-3" }),
																			t.taskDone,
																			"/",
																			t.taskTotal
																		]
																	}),
																	c && c.length > 0 && (() => {
																		let t = ar(c, e.doneColumn), n = 2 * Math.PI * 6;
																		return /* @__PURE__ */ w("span", {
																			className: `inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium ${t.done === t.total ? "bg-emerald-50 text-emerald-600" : "bg-stone-100 text-stone-500"}`,
																			title: G._({
																				id: "bwOqWD",
																				values: {
																					0: t.done,
																					1: t.total
																				}
																			}),
																			children: [
																				/* @__PURE__ */ w("svg", {
																					viewBox: "0 0 16 16",
																					className: "h-3 w-3 -rotate-90",
																					children: [/* @__PURE__ */ C("circle", {
																						cx: "8",
																						cy: "8",
																						r: "6",
																						fill: "none",
																						stroke: "currentColor",
																						strokeOpacity: "0.25",
																						strokeWidth: "3"
																					}), /* @__PURE__ */ C("circle", {
																						cx: "8",
																						cy: "8",
																						r: "6",
																						fill: "none",
																						stroke: "currentColor",
																						strokeWidth: "3",
																						strokeLinecap: "round",
																						strokeDasharray: `${t.done / t.total * n} ${n}`
																					})]
																				}),
																				t.done,
																				"/",
																				t.total
																			]
																		});
																	})(),
																	t.tags.map((e) => /* @__PURE__ */ w("span", {
																		className: "inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[11px] text-brand-dark",
																		style: { backgroundColor: e.color ? `${e.color}22` : "rgba(0,136,132,0.10)" },
																		children: [/* @__PURE__ */ C(yn, { className: "h-3 w-3" }), e.label]
																	}, e.label)),
																	t.assignee && /* @__PURE__ */ w("span", {
																		className: "inline-flex items-center gap-0.5 text-[11px] text-brand-gray",
																		children: [/* @__PURE__ */ C(Tn, { className: "h-3 w-3" }), t.assignee]
																	}),
																	t.due && /* @__PURE__ */ w("span", {
																		className: `inline-flex items-center gap-0.5 text-[11px] ${a ? "font-medium text-red-600" : "text-brand-gray"}`,
																		children: [/* @__PURE__ */ C(rt, { className: "h-3 w-3" }), t.due]
																	})
																]
															})
														]
													})]
												})] }, t.id);
											}),
											a.length === 0 ? Se && re?.col === t.key && /* @__PURE__ */ C("div", { className: "mx-1 h-14 rounded-lg border-2 border-dashed border-brand/50 bg-brand-soft/30" }) : o(a.length) && /* @__PURE__ */ C("div", { className: "mx-1 h-0.5 rounded bg-brand" }),
											P ? null : c && c.length > 0 && l ? /* @__PURE__ */ w(bm, {
												as: "div",
												className: "relative",
												children: [/* @__PURE__ */ w(mm, {
													className: "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-sm text-stone-400 hover:bg-white hover:text-brand-dark",
													children: [/* @__PURE__ */ C(sn, { className: "h-4 w-4" }), /* @__PURE__ */ C(z, { id: "pnrmSP" })]
												}), /* @__PURE__ */ w(hm, {
													anchor: "bottom start",
													className: `z-30 w-52 rounded-lg border border-black/[0.06] bg-white py-1 text-sm shadow-lg [--anchor-gap:4px] focus:outline-none${fn}`,
													children: [
														/* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
															type: "button",
															className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
															onClick: () => se(t.key),
															children: [/* @__PURE__ */ C(an, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "UQOvxZ" })]
														}) }),
														/* @__PURE__ */ C("div", { className: "my-1 border-t border-black/[0.05]" }),
														/* @__PURE__ */ C("div", {
															className: "px-3 py-0.5 text-[11px] uppercase tracking-wide text-stone-400",
															children: /* @__PURE__ */ C(z, { id: "iTylMl" })
														}),
														c.map((e) => /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
															type: "button",
															className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
															onClick: () => void l(t.key, e.id),
															children: [/* @__PURE__ */ C($e, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C("span", {
																className: "truncate",
																children: e.name
															})]
														}) }, e.id))
													]
												})]
											}) : /* @__PURE__ */ w("button", {
												type: "button",
												className: "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-sm text-stone-400 hover:bg-white hover:text-brand-dark",
												onClick: () => se(t.key),
												children: [/* @__PURE__ */ C(sn, { className: "h-4 w-4" }), /* @__PURE__ */ C(z, { id: "pnrmSP" })]
											})
										]
									})]
								}, t.key);
							}),
							gt && !P && r.addColumn && (ce ? /* @__PURE__ */ C("input", {
								autoFocus: !0,
								className: "w-44 shrink-0 self-start rounded-xl border border-brand/40 px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand/40",
								placeholder: G._({ id: "P5cvAA" }),
								value: ue,
								onChange: (e) => de(e.target.value),
								onKeyDown: (e) => {
									if (e.key === "Enter") {
										let e = ue.trim();
										de(""), le(!1), e && r.addColumn?.(e);
									}
									e.key === "Escape" && (de(""), le(!1));
								},
								onBlur: () => {
									let e = ue.trim();
									e && r.addColumn?.(e), de(""), le(!1);
								}
							}) : /* @__PURE__ */ w("button", {
								type: "button",
								className: "flex w-44 shrink-0 self-start items-center gap-1.5 rounded-xl border border-dashed border-stone-300 px-3 py-2 text-sm text-stone-400 hover:border-brand/40 hover:text-brand-dark",
								onClick: () => {
									de(""), le(!0);
								},
								children: [/* @__PURE__ */ C(sn, { className: "h-4 w-4" }), /* @__PURE__ */ C(z, { id: "1nUGn5" })]
							})),
							_t && !P && /* @__PURE__ */ w("button", {
								type: "button",
								className: "flex w-72 shrink-0 self-start items-center gap-1.5 rounded-xl border border-dashed border-stone-300 px-3 py-2 text-sm text-stone-400 transition hover:border-brand/40 hover:bg-brand-soft/20 hover:text-brand-dark active:translate-y-px",
								onClick: () => Ae(!0),
								children: [/* @__PURE__ */ C(sn, { className: "h-4 w-4" }), /* @__PURE__ */ C(z, { id: "KCszT6" })]
							})
						]
					}) : /* @__PURE__ */ C(Sg, {
						scope: bt,
						cards: t,
						inboxItems: Kt,
						currentUser: D,
						selectedId: tn?.id,
						selectedIds: U,
						readOnly: P,
						statusName: en,
						doneKey: Dt,
						today: Nt,
						blockedCardIds: Bt,
						onSelect: vn,
						onToggleSelect: wn,
						onDismissInbox: (e) => mt({ dismissedInboxItemKeys: [.../* @__PURE__ */ new Set([...pt.dismissedInboxItemKeys ?? [], e])] })
					})
				]
			}),
			U.size > 0 && !P && /* @__PURE__ */ w("div", {
				className: "absolute inset-x-2 bottom-3 z-40 mx-auto flex w-fit max-w-[calc(100%-1rem)] flex-wrap items-center justify-center gap-2 rounded-xl border border-black/[0.08] bg-white/95 px-3 py-2 shadow-xl backdrop-blur",
				children: [
					/* @__PURE__ */ C("span", {
						className: "whitespace-nowrap text-xs font-medium text-stone-600",
						children: ge ? /* @__PURE__ */ C(z, {
							id: "YOWshY",
							values: {
								0: ge.completed,
								1: ge.total
							}
						}) : /* @__PURE__ */ C(z, {
							id: "fvImQM",
							values: { 0: U.size }
						})
					}),
					/* @__PURE__ */ w("select", {
						disabled: !!ge,
						className: un,
						value: "",
						"aria-label": G._({ id: "8enUYo" }),
						onChange: (e) => {
							e.target.value && Pn({ columnKey: e.target.value }), e.target.value = "";
						},
						children: [/* @__PURE__ */ C("option", {
							value: "",
							disabled: !0,
							children: G._({ id: "BiWlsk" })
						}), e.columns.map((e) => /* @__PURE__ */ C("option", {
							value: e.key,
							children: e.name
						}, e.key))]
					}),
					/* @__PURE__ */ w("select", {
						disabled: !!ge,
						className: un,
						value: "",
						"aria-label": G._({ id: "hNmOZ7" }),
						onChange: (e) => {
							e.target.value && Pn({ priority: e.target.value }), e.target.value = "";
						},
						children: [/* @__PURE__ */ C("option", {
							value: "",
							disabled: !0,
							children: G._({ id: "B5TUF-" })
						}), Vn.map((e) => /* @__PURE__ */ C("option", {
							value: e,
							children: be(e)
						}, e))]
					}),
					/* @__PURE__ */ w("select", {
						disabled: !!ge,
						className: un,
						value: "",
						"aria-label": G._({ id: "Bkuvz9" }),
						onChange: (e) => {
							e.target.value !== "" && Pn({ assignee: e.target.value === "__none__" ? null : e.target.value }), e.target.value = "";
						},
						children: [
							/* @__PURE__ */ C("option", {
								value: "",
								disabled: !0,
								children: G._({ id: "TA4xJz" })
							}),
							/* @__PURE__ */ C("option", {
								value: "__none__",
								children: G._({ id: "EbMPZJ" })
							}),
							(u?.length ? u : Yt.map((e) => ({
								value: e,
								label: e
							}))).filter((e) => e.value !== "").map((e) => /* @__PURE__ */ C("option", {
								value: e.value,
								children: e.label
							}, e.value))
						]
					}),
					/* @__PURE__ */ w(bm, {
						as: "div",
						className: "relative",
						children: [/* @__PURE__ */ w(mm, {
							disabled: !!ge,
							className: `${un} inline-flex items-center gap-1 disabled:opacity-50`,
							children: [/* @__PURE__ */ C(yn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "cfaWH-" })]
						}), /* @__PURE__ */ C(hm, {
							anchor: "top start",
							className: `z-50 max-h-56 w-52 overflow-y-auto rounded-lg border border-line bg-white py-1 text-xs shadow-xl [--anchor-gap:6px] focus:outline-none${fn}`,
							children: $t.length === 0 ? /* @__PURE__ */ C("div", {
								className: "px-3 py-2 text-stone-400",
								children: /* @__PURE__ */ C(z, { id: "GKu3m4" })
							}) : $t.map((e) => /* @__PURE__ */ C(gm, { children: /* @__PURE__ */ w("button", {
								type: "button",
								onClick: () => void Pn((t) => ({ tags: t.tags.some((t) => t.label === e.label) ? t.tags : [...t.tags, e] })),
								className: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-stone-700 data-[focus]:bg-stone-100",
								children: [/* @__PURE__ */ C("span", {
									className: `h-2.5 w-2.5 rounded-full ${e.color ? "" : "bg-stone-300"}`,
									style: e.color ? { backgroundColor: e.color } : void 0
								}), /* @__PURE__ */ C("span", {
									className: "truncate",
									children: e.label
								})]
							}) }, e.label))
						})]
					}),
					/* @__PURE__ */ w("label", {
						className: "inline-flex items-center gap-1 text-[10px] text-brand-gray",
						children: [/* @__PURE__ */ C(rt, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C("input", {
							disabled: !!ge,
							type: "date",
							"aria-label": G._({ id: "8AbRER" }),
							className: `${un} w-[8.4rem]`,
							onChange: (e) => {
								Pn({ due: e.target.value || null }), e.currentTarget.value = "";
							}
						})]
					}),
					/* @__PURE__ */ C("button", {
						type: "button",
						disabled: !!ge,
						onClick: () => void Pn({ due: null }),
						title: G._({ id: "Cx7myC" }),
						"aria-label": G._({ id: "Cx7myC" }),
						className: "inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-200 text-stone-500 outline-none hover:border-brand/40 hover:text-brand-dark focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50",
						children: /* @__PURE__ */ C(kn, { className: "h-3.5 w-3.5" })
					}),
					/* @__PURE__ */ C("button", {
						type: "button",
						disabled: !!ge,
						onClick: () => void Pn({ archived: !t.filter((e) => U.has(e.id)).every((e) => e.archived) }),
						className: "inline-flex h-7 items-center gap-1 rounded-md border border-stone-200 px-2 text-xs font-medium text-stone-600 outline-none hover:border-brand/40 hover:text-brand-dark focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50",
						children: t.filter((e) => U.has(e.id)).every((e) => e.archived) ? /* @__PURE__ */ C(z, { id: "yKu_3Y" }) : /* @__PURE__ */ C(z, { id: "B495Gs" })
					}),
					r.deleteCards && /* @__PURE__ */ w("button", {
						type: "button",
						disabled: !!ge,
						className: "inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50",
						onClick: () => void Fn(),
						children: [/* @__PURE__ */ C(xn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C(z, { id: "cnGeoo" })]
					}),
					ve && /* @__PURE__ */ C("span", {
						role: "alert",
						className: "max-w-48 truncate text-[10px] text-red-600",
						title: ve,
						children: ve
					}),
					/* @__PURE__ */ C("button", {
						type: "button",
						disabled: !!ge,
						className: "rounded p-1 text-stone-400 outline-none hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50",
						title: G._({ id: "FBIuPX" }),
						"aria-label": G._({ id: "FBIuPX" }),
						onClick: () => ne(/* @__PURE__ */ new Set()),
						children: /* @__PURE__ */ C(kn, { className: "h-4 w-4" })
					})
				]
			}),
			/* @__PURE__ */ C(Tg, {
				open: W != null && !P,
				boardTitle: e.title,
				laneName: Lt.find((e) => e.key === W)?.name ?? G._({ id: "EbMPZJ" }),
				initialStatus: K === "status" ? W ?? e.columns[0]?.key ?? "" : e.columns[0]?.key ?? "",
				initialPriority: K === "priority" ? W ?? "none" : "none",
				initialAssignee: K === "assignee" ? W ?? "" : "",
				statusOptions: e.columns.map((e) => ({
					value: e.key,
					label: e.name,
					color: e.color
				})),
				assigneeOptions: u,
				tagOptions: d,
				portalClassName: ee,
				onClose: () => se(null),
				onCreate: (e) => W == null ? void 0 : Bn(W, e)
			}),
			tn && L && /* @__PURE__ */ w(Nf, {
				open: !0,
				onClose: () => lt.current ? lt.current() : Sn(),
				className: `fixed inset-0 z-50${fn}`,
				children: [/* @__PURE__ */ C(jf, { className: `fixed inset-0 bg-stone-950/12 transition-opacity${fn}` }), /* @__PURE__ */ C("div", {
					className: `fixed inset-0 flex justify-end overflow-hidden${fn}`,
					children: /* @__PURE__ */ w(Af, {
						"data-testid": "card-detail-sheet",
						className: `h-full w-full overflow-hidden bg-white shadow-[-24px_0_80px_rgba(28,25,23,0.18)] ring-1 ring-black/[0.06] sm:max-w-[52rem] sm:rounded-l-2xl${fn}`,
						children: [/* @__PURE__ */ C(Mf, {
							className: "sr-only",
							children: /* @__PURE__ */ C(z, { id: "iROlQr" })
						}), /* @__PURE__ */ C(L, {
							card: tn,
							boardTitle: e.title,
							statusOptions: e.columns.map((e) => ({
								value: e.key,
								label: e.name
							})),
							swimlaneOptions: K === "custom" || (e.swimlanes?.length ?? 0) > 0 ? [
								{
									value: "",
									label: G._({ id: "EbMPZJ" })
								},
								...(e.swimlanes ?? []).map((e) => ({
									value: e.key,
									label: e.name,
									color: e.color
								})),
								...tn.swimlaneKey && !(e.swimlanes ?? []).some((e) => e.key === tn.swimlaneKey) ? [{
									value: tn.swimlaneKey,
									label: G._({ id: "7dZyQU" }),
									warning: !0
								}] : []
							] : void 0,
							swimlaneDisabled: Be || P,
							assigneeOptions: u,
							tagOptions: d,
							fields: e.fields,
							onAddField: P ? void 0 : (t) => {
								let n = /* @__PURE__ */ new Set([...Gn, ...(e.fields ?? []).map((e) => e.key)]), r = sr(t);
								if (n.has(r)) {
									let e = 2;
									for (; n.has(`${r}-${e}`);) e += 1;
									r = `${r}-${e}`;
								}
								pn({ fields: [...e.fields ?? [], {
									key: r,
									label: t
								}] });
							},
							dependencyCards: t.filter((e) => e.id !== tn.id).map((e) => ({
								slug: er(e),
								title: e.title
							})),
							childCards: (qt.get(tn.id) ?? []).map((e) => ({
								id: e.id,
								title: e.title,
								icon: e.icon,
								statusName: en(e.columnKey),
								done: e.columnKey === Dt
							})),
							onOpenCard: bn,
							onAddChild: P ? void 0 : async (t) => {
								await it.current.get(tn.id);
								let n = K === "status" ? e.columns[0]?.key ?? tn.columnKey : yr(tn, ht);
								await r.createCard(n, t, { parent: er(tn) });
							},
							loadNotes: p,
							onUploadAttachment: P ? void 0 : m,
							loadComments: h,
							addComment: P ? void 0 : g,
							updateComment: P ? void 0 : v,
							deleteComment: P ? void 0 : x,
							toggleReaction: P ? void 0 : T,
							resolveComment: P ? void 0 : E,
							currentUser: D,
							loadActivity: O,
							renderMarkdownToContainer: k,
							renderMarkdownToHtml: A,
							portalClassName: ee,
							supplement: I?.(tn),
							readOnly: P,
							onBack: te.length > 1 ? Cn : void 0,
							onChange: (e) => Ft(tn.id, e),
							onCloseRequestReady: (e) => {
								lt.current = e;
							},
							onClose: Sn,
							onDelete: P ? void 0 : () => Promise.resolve(r.deleteCard(tn)),
							onOpenFull: !P && r.openCardFull ? () => r.openCardFull?.(tn) : void 0
						})]
					})
				})]
			}),
			/* @__PURE__ */ C(jg, {
				open: ke && !P,
				lanes: e.swimlanes ?? [],
				cards: t,
				portalClassName: ee,
				onClose: () => Ae(!1),
				onSaveLanes: mn,
				onUpdateCards: on,
				onShowAffected: gn
			}),
			/* @__PURE__ */ C(wg, {
				open: Ie && !P,
				project: e.project,
				portalClassName: ee,
				onClose: () => Le(!1),
				onSave: async (e) => {
					if (P) throw Error(G._({ id: "gpGcIe" }));
					await r.setConfig({ project: e });
				}
			}),
			/* @__PURE__ */ C(Og, {
				open: Me && !P,
				config: e,
				actions: r,
				portalClassName: ee,
				onClose: () => Ne(!1)
			}),
			/* @__PURE__ */ C(Mg, {
				source: Re,
				rows: rn,
				open: Pe && !P,
				busy: Be,
				resume: e.swimlaneMigration?.source === Re,
				progress: He,
				error: Ke,
				portalClassName: ee,
				onClose: () => {
					Be || Fe(!1);
				},
				onConfirm: cn
			}),
			Se && De && (() => {
				let e = t.find((e) => e.id === Se);
				return /* @__PURE__ */ w("div", {
					className: "pointer-events-none fixed z-[60] max-w-[260px] -translate-x-1/2 -translate-y-1/2 truncate rounded-lg bg-white px-3 py-2 text-sm text-stone-800 shadow-xl ring-1 ring-brand/40",
					style: {
						left: De.x,
						top: De.y
					},
					children: [e?.icon && /* @__PURE__ */ C("span", {
						className: "mr-1",
						children: e.icon
					}), e?.title]
				});
			})()
		]
	});
}
//#endregion
//#region ../../shared/components/board/types.ts
function Pg(e, t) {
	let n = (e) => e ? ((...n) => t() ? void 0 : e(...n)) : void 0;
	return {
		...e,
		moveCard: n(e.moveCard),
		createCard: n(e.createCard),
		updateCard: n(e.updateCard),
		updateCards: n(e.updateCards),
		deleteCard: n(e.deleteCard),
		deleteCards: n(e.deleteCards),
		duplicateCard: n(e.duplicateCard),
		copyCardLink: n(e.copyCardLink),
		saveAsTemplate: n(e.saveAsTemplate),
		openCardFull: n(e.openCardFull),
		reorderColumns: n(e.reorderColumns),
		addColumn: n(e.addColumn),
		renameColumn: n(e.renameColumn),
		deleteColumn: n(e.deleteColumn),
		setColumnColor: n(e.setColumnColor),
		setColumnLimit: n(e.setColumnLimit),
		toggleDoneColumn: n(e.toggleDoneColumn),
		setConfig: n(e.setConfig)
	};
}
//#endregion
//#region src/client.ts
var Fg = class extends Error {
	status;
	code;
	constructor(e, t) {
		super(`jtype API error${e ? ` ${e}` : ""}: ${t}`), this.name = "JTypeApiError", this.status = e, this.code = t;
	}
};
function Ig(e) {
	let t = (e.baseUrl ?? "").replace(/\/+$/, ""), n = e.token, r = e.fetchImpl ?? ((...e) => fetch(...e));
	if (!t) throw new Fg(0, "base_url_required");
	if (!n) throw new Fg(0, "token_required");
	async function i(e, i = {}) {
		let a;
		try {
			a = await r(`${t}${e}`, {
				...i,
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${n}`,
					...i.headers ?? {}
				}
			});
		} catch {
			throw new Fg(0, "network_error");
		}
		if (!a.ok) {
			let e = await a.json().catch(() => null);
			throw new Fg(a.status, e?.error || `http_${a.status}`);
		}
		if (a.status !== 204) return await a.json();
	}
	return {
		listDocuments: (e) => i(`/api/v1/workspaces/${encodeURIComponent(e)}/documents`),
		getDocument: (e, t) => i(`/api/v1/workspaces/${encodeURIComponent(e)}/documents/${encodeURIComponent(t)}`),
		saveDocument: (e, t) => i(`/api/v1/workspaces/${encodeURIComponent(e)}/documents/save`, {
			method: "POST",
			body: JSON.stringify(t)
		}),
		deleteDocument: (e, t) => i(`/api/v1/workspaces/${encodeURIComponent(e)}/documents/${encodeURIComponent(t)}`, { method: "DELETE" }),
		subscribeBoardEvents: (e, i, a) => {
			let o = new AbortController(), s = !1;
			return (async () => {
				let c;
				try {
					c = await r(`${t}/api/v1/workspaces/${encodeURIComponent(e)}/boards/${encodeURIComponent(i)}/events?token=${encodeURIComponent(n)}`, {
						signal: o.signal,
						headers: { Accept: "text/event-stream" }
					});
				} catch {
					s || a.onDown({
						permanent: !1,
						reason: "network_error"
					});
					return;
				}
				if (c.status === 401 || c.status === 403) {
					s || a.onDown({
						permanent: !0,
						reason: "live_forbidden_for_token"
					});
					return;
				}
				if (!c.ok || !c.body) {
					s || a.onDown({
						permanent: !1,
						reason: `http_${c.status}`
					});
					return;
				}
				if (!s) {
					a.onUp();
					try {
						let e = c.body.getReader(), t = new TextDecoder(), n = "";
						for (;;) {
							let { done: r, value: i } = await e.read();
							if (r || s) break;
							n += t.decode(i, { stream: !0 });
							let o;
							for (; (o = n.indexOf("\n\n")) >= 0;) {
								let e = n.slice(0, o);
								n = n.slice(o + 2), !s && e.split("\n").some((e) => e.startsWith("data:")) && a.onEvent();
							}
						}
					} catch {}
					s || a.onDown({
						permanent: !1,
						reason: "stream_closed"
					});
				}
			})(), () => {
				s = !0, o.abort();
			};
		}
	};
}
//#endregion
//#region src/resolveBoard.ts
var Lg = class extends Error {
	code;
	candidates;
	constructor(e, t, n = []) {
		super(t ? `${e}: ${t}` : e), this.name = "JTypeBoardError", this.code = e, this.candidates = n;
	}
};
function Rg(e, t) {
	let n = t.trim().replace(/^\.?\//, "");
	if (!n) throw new Lg("board_not_found", "empty boardRef");
	let r = n.toLowerCase(), i = r.endsWith(".board") ? r : `${r}.board`, a = e.filter((e) => e.relativePath.toLowerCase().endsWith(".board")), o = a.find((e) => {
		let t = e.relativePath.toLowerCase();
		return t === r || t === i;
	});
	if (o) return zg(o);
	let s = a.filter((e) => e.relativePath.toLowerCase().endsWith(`/${i}`));
	if (s.length === 1) return zg(s[0]);
	throw s.length > 1 ? new Lg("board_ref_ambiguous", `"${t}" matches ${s.length} boards`, s.map((e) => e.relativePath)) : new Lg("board_not_found", `no .board document matches "${t}"`);
}
function zg(e) {
	return {
		boardDocId: e.id,
		boardRelativePath: e.relativePath,
		boardDir: e.relativePath.replace(/\.board$/i, "")
	};
}
//#endregion
//#region src/boardData.ts
function Bg(e, t) {
	return {
		title: e.title || t,
		columns: e.columns,
		project: e.project,
		doneColumn: e.doneColumn,
		colorColumns: e.colorColumns,
		viewType: e.viewType,
		calendarMode: e.calendarMode,
		fields: e.fields,
		labels: e.labels,
		ticketKey: e.ticketKey,
		swimlaneBy: ur(e.swimlaneBy),
		swimlanes: e.swimlanes,
		swimlaneMigration: e.swimlaneMigration,
		groupBy: lr(e.groupBy)
	};
}
function Vg(e, t) {
	let n = An(e.content);
	if (n.data.board !== t.id) return null;
	let r = Kn(n.body);
	return {
		id: e.relativePath,
		relationKey: e.relativePath,
		columnKey: n.data.status || "",
		position: Number(n.data.position ?? 0),
		title: n.data.title || e.title || e.relativePath,
		icon: n.data.icon || null,
		priority: n.data.priority || null,
		assignee: n.data.assignee || null,
		swimlaneKey: n.data.swimlane || null,
		start: n.data.start || null,
		due: n.data.due || null,
		reminder: n.data.reminder || null,
		archived: [
			"true",
			"1",
			"yes"
		].includes((n.data.archived || "").toLowerCase()),
		tags: Zn(n.data.tags ? Jn(n.data.tags) : [], t.labels),
		notes: n.body,
		taskDone: r.done,
		taskTotal: r.total,
		excerpt: qn(n.body),
		attachments: n.data.attachments ? Nn(n.data.attachments) : [],
		custom: zn(n.data, t.fields),
		blockedBy: n.data.blocked_by ? Qn(n.data.blocked_by) : [],
		blocks: n.data.blocks ? Qn(n.data.blocks) : [],
		relates: n.data.relates ? Qn(n.data.relates) : [],
		parent: n.data.parent ? Qn(n.data.parent)[0] ?? null : null
	};
}
function Hg(e, t) {
	return In(e, t);
}
var Ug = 8;
async function Wg(e, t, n) {
	let r = Array(e.length), i = 0, a = async () => {
		for (; i < e.length;) {
			let t = i;
			i += 1, r[t] = await n(e[t], t);
		}
	};
	return await Promise.all(Array.from({ length: Math.min(t, e.length) }, () => a())), r;
}
async function Gg(e, t, n, r, i) {
	let a = await e.listDocuments(t), o = Rg(a, n), s = async (n, i) => {
		let a = r.get(n);
		if (a && a.contentHash === i) return a.doc;
		let o = await e.getDocument(t, n);
		return r.set(n, {
			contentHash: o.contentHash,
			doc: o
		}), o;
	}, c = a.find((e) => e.id === o.boardDocId), l = await s(c.id, c.contentHash), u;
	try {
		u = Mn(l.content, o.boardDir);
	} catch (e) {
		throw new Lg("board_config_invalid", `${o.boardRelativePath}: ${String(e)}`);
	}
	let d = await Wg(a.filter((e) => e.relativePath.toLowerCase().endsWith(".md") && (i === void 0 || e.relativePath.startsWith(`${o.boardDir}/`) || i.some((t) => e.relativePath.startsWith(`${t}/`)))), Ug, async (e) => ({
		item: e,
		doc: await s(e.id, e.contentHash)
	})), f = /* @__PURE__ */ new Map(), p = [];
	for (let { item: e, doc: t } of d) {
		let n = Vg(t, u);
		n && (f.set(t.relativePath, {
			id: e.id,
			relativePath: t.relativePath,
			content: t.content,
			contentHash: t.contentHash
		}), p.push(n));
	}
	let m = new Set(a.map((e) => e.id));
	for (let e of [...r.keys()]) m.has(e) || r.delete(e);
	return {
		config: u,
		boardDocId: o.boardDocId,
		boardRelativePath: o.boardRelativePath,
		boardDir: o.boardDir,
		boardDoc: {
			content: l.content,
			contentHash: l.contentHash
		},
		cards: p,
		metaByPath: f
	};
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/env.js
var Kg = Object.defineProperty, qg = (e, t, n) => t in e ? Kg(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Jg = (e, t, n) => (qg(e, typeof t == "symbol" ? t : t + "", n), n), Yg = new class {
	constructor() {
		Jg(this, "current", this.detect()), Jg(this, "handoffState", "pending"), Jg(this, "currentId", 0);
	}
	set(e) {
		this.current !== e && (this.handoffState = "pending", this.currentId = 0, this.current = e);
	}
	reset() {
		this.set(this.detect());
	}
	nextId() {
		return ++this.currentId;
	}
	get isServer() {
		return this.current === "server";
	}
	get isClient() {
		return this.current === "client";
	}
	detect() {
		return typeof window > "u" || typeof document > "u" ? "server" : "client";
	}
	handoff() {
		this.handoffState === "pending" && (this.handoffState = "complete");
	}
	get isHandoffComplete() {
		return this.handoffState === "complete";
	}
}();
//#endregion
//#region node_modules/@headlessui/react/dist/utils/owner.js
function Xg(e) {
	return Yg.isServer ? null : e == null ? document : e?.ownerDocument ?? document;
}
function Zg(e) {
	return Yg.isServer ? null : e == null ? document : (e?.getRootNode)?.call(e) ?? document;
}
function Qg(e) {
	return Zg(e)?.activeElement ?? null;
}
function $g(e) {
	return Qg(e) === e;
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/micro-task.js
function e_(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((e) => setTimeout(() => {
		throw e;
	}));
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/disposables.js
function t_() {
	let e = [], t = {
		addEventListener(e, n, r, i) {
			return e.addEventListener(n, r, i), t.add(() => e.removeEventListener(n, r, i));
		},
		requestAnimationFrame(...e) {
			let n = requestAnimationFrame(...e);
			return t.add(() => cancelAnimationFrame(n));
		},
		nextFrame(...e) {
			return t.requestAnimationFrame(() => t.requestAnimationFrame(...e));
		},
		setTimeout(...e) {
			let n = setTimeout(...e);
			return t.add(() => clearTimeout(n));
		},
		microTask(...e) {
			let n = { current: !0 };
			return e_(() => {
				n.current && e[0]();
			}), t.add(() => {
				n.current = !1;
			});
		},
		style(e, t, n) {
			let r = e.style.getPropertyValue(t);
			return Object.assign(e.style, { [t]: n }), this.add(() => {
				Object.assign(e.style, { [t]: r });
			});
		},
		group(e) {
			let t = t_();
			return e(t), this.add(() => t.dispose());
		},
		add(t) {
			return e.includes(t) || e.push(t), () => {
				let n = e.indexOf(t);
				if (n >= 0) for (let t of e.splice(n, 1)) t();
			};
		},
		dispose() {
			for (let t of e.splice(0)) t();
		}
	};
	return t;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-disposables.js
function n_() {
	let [e] = b(t_);
	return f(() => () => e.dispose(), [e]), e;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js
var r_ = (e, t) => {
	Yg.isServer ? f(e, t) : g(e, t);
};
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-latest-value.js
function i_(e) {
	let t = y(e);
	return r_(() => {
		t.current = e;
	}, [e]), t;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-event.js
var a_ = function(e) {
	let n = i_(e);
	return t.useCallback((...e) => n.current(...e), [n]);
};
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-slot.js
function o_(e) {
	return _(() => e, Object.values(e));
}
//#endregion
//#region node_modules/@headlessui/react/dist/internal/disabled.js
var s_ = i(void 0);
function c_() {
	return u(s_);
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/class-names.js
function l_(...e) {
	return Array.from(new Set(e.flatMap((e) => typeof e == "string" ? e.split(" ") : []))).filter(Boolean).join(" ");
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/match.js
function u_(e, t, ...n) {
	if (e in t) {
		let r = t[e];
		return typeof r == "function" ? r(...n) : r;
	}
	let r = /* @__PURE__ */ Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((e) => `"${e}"`).join(", ")}.`);
	throw Error.captureStackTrace && Error.captureStackTrace(r, u_), r;
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/render.js
var d_ = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(d_ || {}), f_ = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(f_ || {});
function p_() {
	let e = g_();
	return l((t) => m_({
		mergeRefs: e,
		...t
	}), [e]);
}
function m_({ ourProps: e, theirProps: t, slot: n, defaultTag: r, features: i, visible: a = !0, name: o, mergeRefs: s }) {
	s ??= __;
	let c = v_(t, e);
	if (a) return h_(c, n, r, o, s);
	let l = i ?? 0;
	if (l & 2) {
		let { static: e = !1, ...t } = c;
		if (e) return h_(t, n, r, o, s);
	}
	if (l & 1) {
		let { unmount: e = !0, ...t } = c;
		return u_(+!e, {
			0() {
				return null;
			},
			1() {
				return h_({
					...t,
					hidden: !0,
					style: { display: "none" }
				}, n, r, o, s);
			}
		});
	}
	return h_(c, n, r, o, s);
}
function h_(e, t = {}, n, i, o) {
	let { as: s = n, children: l, refName: u = "ref", ...d } = x_(e, ["unmount", "static"]), f = e.ref === void 0 ? {} : { [u]: e.ref }, p = typeof l == "function" ? l(t) : l;
	p = C_(p), "className" in d && d.className && typeof d.className == "function" && (d.className = d.className(t)), d["aria-labelledby"] && d["aria-labelledby"] === d.id && (d["aria-labelledby"] = void 0);
	let m = {};
	if (t) {
		let e = !1, n = [];
		for (let [r, i] of Object.entries(t)) typeof i == "boolean" && (e = !0), i === !0 && n.push(r.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`));
		if (e) {
			m["data-headlessui-state"] = n.join(" ");
			for (let e of n) m[`data-${e}`] = "";
		}
	}
	if (w_(s) && (Object.keys(b_(d)).length > 0 || Object.keys(b_(m)).length > 0)) if (!c(p) || Array.isArray(p) && p.length > 1 || T_(p)) {
		if (Object.keys(b_(d)).length > 0) throw Error([
			"Passing props on \"Fragment\"!",
			"",
			`The current component <${i} /> is rendering a "Fragment".`,
			"However we need to passthrough the following props:",
			Object.keys(b_(d)).concat(Object.keys(b_(m))).map((e) => `  - ${e}`).join("\n"),
			"",
			"You can apply a few solutions:",
			["Add an `as=\"...\"` prop, to ensure that we render an actual element instead of a \"Fragment\".", "Render a single element as the child so that we can forward the props onto that element."].map((e) => `  - ${e}`).join("\n")
		].join("\n"));
	} else {
		let e = p.props?.className, t = typeof e == "function" ? (...t) => l_(e(...t), d.className) : l_(e, d.className), n = t ? { className: t } : {}, i = v_(p.props, b_(x_(d, ["ref"])));
		for (let e in m) e in i && delete m[e];
		return r(p, Object.assign({}, i, m, f, { ref: o(S_(p), f.ref) }, n));
	}
	return a(s, Object.assign({}, x_(d, ["ref"]), !w_(s) && f, !w_(s) && m), p);
}
function g_() {
	let e = y([]), t = l((t) => {
		for (let n of e.current) n != null && (typeof n == "function" ? n(t) : n.current = t);
	}, []);
	return (...n) => {
		if (!n.every((e) => e == null)) return e.current = n, t;
	};
}
function __(...e) {
	return e.every((e) => e == null) ? void 0 : (t) => {
		for (let n of e) n != null && (typeof n == "function" ? n(t) : n.current = t);
	};
}
function v_(...e) {
	if (e.length === 0) return {};
	if (e.length === 1) return e[0];
	let t = {}, n = {};
	for (let r of e) for (let e in r) e.startsWith("on") && typeof r[e] == "function" ? (n[e] ?? (n[e] = []), n[e].push(r[e])) : t[e] = r[e];
	if (t.disabled || t["aria-disabled"]) for (let e in n) /^(on(?:Click|Pointer|Mouse|Key)(?:Down|Up|Press)?)$/.test(e) && (n[e] = [(e) => (e?.preventDefault)?.call(e)]);
	for (let e in n) Object.assign(t, { [e](t, ...r) {
		let i = n[e];
		for (let e of i) {
			if ((t instanceof Event || t?.nativeEvent instanceof Event) && t.defaultPrevented) return;
			e(t, ...r);
		}
	} });
	return t;
}
function y_(e) {
	return Object.assign(s(e), { displayName: e.displayName ?? e.name });
}
function b_(e) {
	let t = Object.assign({}, e);
	for (let e in t) t[e] === void 0 && delete t[e];
	return t;
}
function x_(e, t = []) {
	let n = Object.assign({}, e);
	for (let e of t) e in n && delete n[e];
	return n;
}
function S_(e) {
	return t.version.split(".")[0] >= "19" ? e.props.ref : e.ref;
}
function C_(e) {
	if (e != null && e.$$typeof === Symbol.for("react.lazy")) {
		let t = e._payload;
		if (t != null && t.status === "fulfilled") return C_(t.value);
	}
	return e;
}
function w_(e) {
	return e === n || e === Symbol.for("react.fragment");
}
function T_(e) {
	return w_(e.type);
}
//#endregion
//#region node_modules/@headlessui/react/dist/internal/hidden.js
var E_ = "span", D_ = ((e) => (e[e.None = 1] = "None", e[e.Focusable = 2] = "Focusable", e[e.Hidden = 4] = "Hidden", e))(D_ || {});
function O_(e, t) {
	let { features: n = 1, ...r } = e, i = {
		ref: t,
		"aria-hidden": (n & 2) == 2 ? !0 : r["aria-hidden"] ?? void 0,
		hidden: (n & 4) == 4 || void 0,
		style: {
			position: "fixed",
			top: 1,
			left: 1,
			width: 1,
			height: 0,
			padding: 0,
			margin: -1,
			overflow: "hidden",
			clip: "rect(0, 0, 0, 0)",
			whiteSpace: "nowrap",
			borderWidth: "0",
			...(n & 4) == 4 && (n & 2) != 2 && { display: "none" }
		}
	};
	return p_()({
		ourProps: i,
		theirProps: r,
		slot: {},
		defaultTag: E_,
		name: "Hidden"
	});
}
var k_ = y_(O_);
//#endregion
//#region node_modules/@headlessui/react/dist/utils/dom.js
function A_(e) {
	return typeof e != "object" || !e ? !1 : "nodeType" in e;
}
function j_(e) {
	return A_(e) && "tagName" in e;
}
function M_(e) {
	return j_(e) && "accessKey" in e;
}
function N_(e) {
	return j_(e) && "tabIndex" in e;
}
function P_(e) {
	return j_(e) && "style" in e;
}
function F_(e) {
	return M_(e) && e.nodeName === "IFRAME";
}
function I_(e) {
	return M_(e) && e.nodeName === "INPUT";
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-sync-refs.js
var L_ = Symbol();
function R_(e, t = !0) {
	return Object.assign(e, { [L_]: t });
}
function z_(...e) {
	let t = y(e);
	f(() => {
		t.current = e;
	}, [e]);
	let n = a_((e) => {
		for (let n of t.current) n != null && (typeof n == "function" ? n(e) : n.current = e);
	});
	return e.every((e) => e == null || e?.[L_]) ? void 0 : n;
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/description/description.js
var B_ = i(null);
B_.displayName = "DescriptionContext";
function V_() {
	let e = u(B_);
	if (e === null) {
		let e = /* @__PURE__ */ Error("You used a <Description /> component, but it is not inside a relevant parent.");
		throw Error.captureStackTrace && Error.captureStackTrace(e, V_), e;
	}
	return e;
}
function H_() {
	let [e, n] = b([]);
	return [e.length > 0 ? e.join(" ") : void 0, _(() => function(e) {
		let r = a_((e) => (n((t) => [...t, e]), () => n((t) => {
			let n = t.slice(), r = n.indexOf(e);
			return r !== -1 && n.splice(r, 1), n;
		}))), i = _(() => ({
			register: r,
			slot: e.slot,
			name: e.name,
			props: e.props,
			value: e.value
		}), [
			r,
			e.slot,
			e.name,
			e.props,
			e.value
		]);
		return t.createElement(B_.Provider, { value: i }, e.children);
	}, [n])];
}
var U_ = "p";
function W_(e, t) {
	let n = h(), r = c_(), { id: i = `headlessui-description-${n}`, ...a } = e, o = V_(), s = z_(t);
	r_(() => o.register(i), [i, o.register]);
	let c = o_({
		...o.slot,
		disabled: r || !1
	}), l = {
		ref: s,
		...o.props,
		id: i
	};
	return p_()({
		ourProps: l,
		theirProps: a,
		slot: c,
		defaultTag: U_,
		name: o.name || "Description"
	});
}
var G_ = y_(W_), K_ = Object.assign(G_, {}), q_ = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(q_ || {}), J_ = i(() => {});
function Y_({ value: e, children: n }) {
	return t.createElement(J_.Provider, { value: e }, n);
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/default-map.js
var X_ = class extends Map {
	constructor(e) {
		super(), this.factory = e;
	}
	get(e) {
		let t = super.get(e);
		return t === void 0 && (t = this.factory(e), this.set(e, t)), t;
	}
}, Z_ = Object.defineProperty, Q_ = (e, t, n) => t in e ? Z_(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, $_ = (e, t, n) => (Q_(e, typeof t == "symbol" ? t : t + "", n), n), ev = (e, t, n) => {
	if (!t.has(e)) throw TypeError("Cannot " + n);
}, tv = (e, t, n) => (ev(e, t, "read from private field"), n ? n.call(e) : t.get(e)), nv = (e, t, n) => {
	if (t.has(e)) throw TypeError("Cannot add the same private member more than once");
	t instanceof WeakSet ? t.add(e) : t.set(e, n);
}, rv = (e, t, n, r) => (ev(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), iv, av, ov, sv = class {
	constructor(e) {
		nv(this, iv, {}), nv(this, av, new X_(() => /* @__PURE__ */ new Set())), nv(this, ov, /* @__PURE__ */ new Set()), $_(this, "disposables", t_()), rv(this, iv, e), Yg.isServer && this.disposables.microTask(() => {
			this.dispose();
		});
	}
	dispose() {
		this.disposables.dispose();
	}
	get state() {
		return tv(this, iv);
	}
	subscribe(e, t) {
		if (Yg.isServer) return () => {};
		let n = {
			selector: e,
			callback: t,
			current: e(tv(this, iv))
		};
		return tv(this, ov).add(n), this.disposables.add(() => {
			tv(this, ov).delete(n);
		});
	}
	on(e, t) {
		return Yg.isServer ? () => {} : (tv(this, av).get(e).add(t), this.disposables.add(() => {
			tv(this, av).get(e).delete(t);
		}));
	}
	send(e) {
		let t = this.reduce(tv(this, iv), e);
		if (t !== tv(this, iv)) {
			rv(this, iv, t);
			for (let e of tv(this, ov)) {
				let t = e.selector(tv(this, iv));
				cv(e.current, t) || (e.current = t, e.callback(t));
			}
			for (let t of tv(this, av).get(e.type)) t(tv(this, iv), e);
		}
	}
};
iv = /* @__PURE__ */ new WeakMap(), av = /* @__PURE__ */ new WeakMap(), ov = /* @__PURE__ */ new WeakMap();
function cv(e, t) {
	return Object.is(e, t) ? !0 : typeof e != "object" || !e || typeof t != "object" || !t ? !1 : Array.isArray(e) && Array.isArray(t) ? e.length === t.length && lv(e[Symbol.iterator](), t[Symbol.iterator]()) : e instanceof Map && t instanceof Map || e instanceof Set && t instanceof Set ? e.size === t.size && lv(e.entries(), t.entries()) : uv(e) && uv(t) ? lv(Object.entries(e)[Symbol.iterator](), Object.entries(t)[Symbol.iterator]()) : !1;
}
function lv(e, t) {
	do {
		let n = e.next(), r = t.next();
		if (n.done && r.done) return !0;
		if (n.done || r.done || !Object.is(n.value, r.value)) return !1;
	} while (!0);
}
function uv(e) {
	if (Object.prototype.toString.call(e) !== "[object Object]") return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || Object.getPrototypeOf(t) === null;
}
//#endregion
//#region node_modules/@headlessui/react/dist/machines/stack-machine.js
var dv = Object.defineProperty, fv = (e, t, n) => t in e ? dv(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, pv = (e, t, n) => (fv(e, typeof t == "symbol" ? t : t + "", n), n), mv = ((e) => (e[e.Push = 0] = "Push", e[e.Pop = 1] = "Pop", e))(mv || {}), hv = {
	0(e, t) {
		let n = t.id, r = e.stack, i = e.stack.indexOf(n);
		if (i !== -1) {
			let t = e.stack.slice();
			return t.splice(i, 1), t.push(n), r = t, {
				...e,
				stack: r
			};
		}
		return {
			...e,
			stack: [...e.stack, n]
		};
	},
	1(e, t) {
		let n = t.id, r = e.stack.indexOf(n);
		if (r === -1) return e;
		let i = e.stack.slice();
		return i.splice(r, 1), {
			...e,
			stack: i
		};
	}
}, gv = class e extends sv {
	constructor() {
		super(...arguments), pv(this, "actions", {
			push: (e) => this.send({
				type: 0,
				id: e
			}),
			pop: (e) => this.send({
				type: 1,
				id: e
			})
		}), pv(this, "selectors", {
			isTop: (e, t) => e.stack[e.stack.length - 1] === t,
			inStack: (e, t) => e.stack.includes(t)
		});
	}
	static new() {
		return new e({ stack: [] });
	}
	reduce(e, t) {
		return u_(t.type, hv, e, t);
	}
}, _v = new X_(() => gv.new());
//#endregion
//#region node_modules/@headlessui/react/dist/react-glue.js
function vv(e, t, n = cv) {
	return Xo(a_((t) => e.subscribe(yv, t)), a_(() => e.state), a_(() => e.state), a_(t), n);
}
function yv(e) {
	return e;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-is-top-layer.js
function bv(e, t) {
	let n = p(), r = _v.get(t), [i, a] = vv(r, l((e) => [r.selectors.isTop(e, n), r.selectors.inStack(e, n)], [r, n]));
	return r_(() => {
		if (e) return r.actions.push(n), () => r.actions.pop(n);
	}, [
		r,
		e,
		n
	]), e ? !a || i : !1;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-inert-others.js
var xv = /* @__PURE__ */ new Map(), Sv = /* @__PURE__ */ new Map();
function Cv(e) {
	let t = Sv.get(e) ?? 0;
	return Sv.set(e, t + 1), t === 0 ? (xv.set(e, {
		"aria-hidden": e.getAttribute("aria-hidden"),
		inert: e.inert
	}), e.setAttribute("aria-hidden", "true"), e.inert = !0, () => wv(e)) : () => wv(e);
}
function wv(e) {
	let t = Sv.get(e) ?? 1;
	if (t === 1 ? Sv.delete(e) : Sv.set(e, t - 1), t !== 1) return;
	let n = xv.get(e);
	n && (n["aria-hidden"] === null ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", n["aria-hidden"]), e.inert = n.inert, xv.delete(e));
}
function Tv(e, { allowed: t, disallowed: n } = {}) {
	let r = bv(e, "inert-others");
	r_(() => {
		if (!r) return;
		let e = t_();
		for (let t of n?.() ?? []) t && e.add(Cv(t));
		let i = t?.() ?? [];
		for (let t of i) {
			if (!t) continue;
			let n = Xg(t);
			if (!n) continue;
			let r = t.parentElement;
			for (; r && r !== n.body;) {
				for (let t of r.children) i.some((e) => t.contains(e)) || e.add(Cv(t));
				r = r.parentElement;
			}
		}
		return e.dispose;
	}, [
		r,
		t,
		n
	]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-on-disappear.js
function Ev(e, t, n) {
	let r = i_((e) => {
		let t = e.getBoundingClientRect();
		t.x === 0 && t.y === 0 && t.width === 0 && t.height === 0 && n();
	});
	f(() => {
		if (!e) return;
		let n = t === null ? null : M_(t) ? t : t.current;
		if (!n) return;
		let i = t_();
		if (typeof ResizeObserver < "u") {
			let e = new ResizeObserver(() => r.current(n));
			e.observe(n), i.add(() => e.disconnect());
		}
		if (typeof IntersectionObserver < "u") {
			let e = new IntersectionObserver(() => r.current(n));
			e.observe(n), i.add(() => e.disconnect());
		}
		return () => i.dispose();
	}, [
		t,
		r,
		e
	]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/focus-management.js
var Dv = [
	"[contentEditable=true]",
	"[tabindex]",
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"iframe",
	"input:not([disabled])",
	"select:not([disabled])",
	"details>summary",
	"textarea:not([disabled])"
].map((e) => `${e}:not([tabindex='-1'])`).join(","), Ov = ["[data-autofocus]"].map((e) => `${e}:not([tabindex='-1'])`).join(","), kv = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e[e.AutoFocus = 64] = "AutoFocus", e))(kv || {}), Av = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(Av || {}), jv = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(jv || {});
function Mv(e = document.body) {
	return e == null ? [] : Array.from(e.querySelectorAll(Dv)).sort((e, t) => Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)));
}
function Nv(e = document.body) {
	return e == null ? [] : Array.from(e.querySelectorAll(Ov)).sort((e, t) => Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)));
}
var Pv = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(Pv || {});
function Fv(e, t = 0) {
	return e !== Xg(e)?.body && u_(t, {
		0() {
			return e.matches(Dv);
		},
		1() {
			let t = e;
			for (; t !== null;) {
				if (t.matches(Dv)) return !0;
				t = t.parentElement;
			}
			return !1;
		}
	});
}
var Iv = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(Iv || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
	e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
	e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0));
function Lv(e) {
	e?.focus({ preventScroll: !0 });
}
var Rv = ["textarea", "input"].join(",");
function zv(e) {
	return (e?.matches)?.call(e, Rv) ?? !1;
}
function Bv(e, t = (e) => e) {
	return e.slice().sort((e, n) => {
		let r = t(e), i = t(n);
		if (r === null || i === null) return 0;
		let a = r.compareDocumentPosition(i);
		return a & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
	});
}
function Vv(e, t, { sorted: n = !0, relativeTo: r = null, skipElements: i = [] } = {}) {
	let a = Array.isArray(e) ? e.length > 0 ? Zg(e[0]) : document : Zg(e), o = Array.isArray(e) ? n ? Bv(e) : e : t & 64 ? Nv(e) : Mv(e);
	i.length > 0 && o.length > 1 && (o = o.filter((e) => !i.some((t) => t != null && "current" in t ? t?.current === e : t === e))), r ??= a?.activeElement;
	let s = (() => {
		if (t & 5) return 1;
		if (t & 10) return -1;
		throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
	})(), c = (() => {
		if (t & 1) return 0;
		if (t & 2) return Math.max(0, o.indexOf(r)) - 1;
		if (t & 4) return Math.max(0, o.indexOf(r)) + 1;
		if (t & 8) return o.length - 1;
		throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
	})(), l = t & 32 ? { preventScroll: !0 } : {}, u = 0, d = o.length, f;
	do {
		if (u >= d || u + d <= 0) return 0;
		let e = c + u;
		if (t & 16) e = (e + d) % d;
		else {
			if (e < 0) return 3;
			if (e >= d) return 1;
		}
		f = o[e], f?.focus(l), u += s;
	} while (f !== Qg(f));
	return t & 6 && zv(f) && f.select(), 2;
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/platform.js
function Hv() {
	return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function Uv() {
	return /Android/gi.test(window.navigator.userAgent);
}
function Wv() {
	return Hv() || Uv();
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-document-event.js
function Gv(e, t, n, r) {
	let i = i_(n);
	f(() => {
		if (!e) return;
		function n(e) {
			i.current(e);
		}
		return document.addEventListener(t, n, r), () => document.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-window-event.js
function Kv(e, t, n, r) {
	let i = i_(n);
	f(() => {
		if (!e) return;
		function n(e) {
			i.current(e);
		}
		return window.addEventListener(t, n, r), () => window.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-outside-click.js
var qv = 30;
function Jv(e, t, n) {
	let r = i_(n), i = l(function(e, n) {
		if (e.defaultPrevented) return;
		let i = n(e);
		if (i === null || !i.getRootNode().contains(i) || !i.isConnected) return;
		let a = function e(t) {
			return typeof t == "function" ? e(t()) : Array.isArray(t) || t instanceof Set ? t : [t];
		}(t);
		for (let t of a) if (t !== null && (t.contains(i) || e.composed && e.composedPath().includes(t))) return;
		return !Fv(i, Pv.Loose) && i.tabIndex !== -1 && e.preventDefault(), r.current(e, i);
	}, [r, t]), a = y(null);
	Gv(e, "pointerdown", (e) => {
		Wv() || (a.current = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), Gv(e, "pointerup", (e) => {
		if (Wv() || !a.current) return;
		let t = a.current;
		return a.current = null, i(e, () => t);
	}, !0);
	let o = y({
		x: 0,
		y: 0
	});
	Gv(e, "touchstart", (e) => {
		o.current.x = e.touches[0].clientX, o.current.y = e.touches[0].clientY;
	}, !0), Gv(e, "touchend", (e) => {
		let t = {
			x: e.changedTouches[0].clientX,
			y: e.changedTouches[0].clientY
		};
		if (!(Math.abs(t.x - o.current.x) >= qv || Math.abs(t.y - o.current.y) >= qv)) return i(e, () => N_(e.target) ? e.target : null);
	}, !0), Kv(e, "blur", (e) => i(e, () => F_(window.document.activeElement) ? window.document.activeElement : null), !0);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-owner.js
function Yv(...e) {
	return _(() => Xg(...e), [...e]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-event-listener.js
function Xv(e, t, n, r) {
	let i = i_(n);
	f(() => {
		e ??= window;
		function n(e) {
			i.current(e);
		}
		return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-store.js
function Zv(e) {
	return x(e.subscribe, e.getSnapshot, e.getSnapshot);
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/store.js
function Qv(e, t) {
	let n = e(), r = /* @__PURE__ */ new Set();
	return {
		getSnapshot() {
			return n;
		},
		subscribe(e) {
			return r.add(e), () => r.delete(e);
		},
		dispatch(e, ...i) {
			let a = t[e].call(n, ...i);
			a && (n = a, r.forEach((e) => e()));
		}
	};
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/document-overflow/adjust-scrollbar-padding.js
function $v() {
	let e;
	return {
		before({ doc: t }) {
			let n = t.documentElement, r = t.defaultView ?? window;
			e = Math.max(0, r.innerWidth - n.clientWidth);
		},
		after({ doc: t, d: n }) {
			let r = t.documentElement, i = Math.max(0, r.clientWidth - r.offsetWidth), a = Math.max(0, e - i);
			n.style(r, "paddingRight", `${a}px`);
		}
	};
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/document-overflow/handle-ios-locking.js
function ey() {
	return Hv() ? { before({ doc: e, d: t, meta: n }) {
		function r(e) {
			for (let t of n().containers) for (let n of t()) if (n.contains(e)) return !0;
			return !1;
		}
		t.microTask(() => {
			if (window.getComputedStyle(e.documentElement).scrollBehavior !== "auto") {
				let n = t_();
				n.style(e.documentElement, "scrollBehavior", "auto"), t.add(() => t.microTask(() => n.dispose()));
			}
			let n = window.scrollY ?? window.pageYOffset, i = null;
			t.addEventListener(e, "click", (t) => {
				if (N_(t.target)) try {
					let n = t.target.closest("a");
					if (!n) return;
					let { hash: a } = new URL(n.href), o = e.querySelector(a);
					N_(o) && !r(o) && (i = o);
				} catch {}
			}, !0), t.group((n) => {
				t.addEventListener(e, "touchstart", (e) => {
					if (n.dispose(), N_(e.target) && P_(e.target)) if (r(e.target)) {
						let t = e.target;
						for (; t.parentElement && r(t.parentElement);) t = t.parentElement;
						n.style(t, "overscrollBehavior", "contain");
					} else n.style(e.target, "touchAction", "none");
				});
			}), t.addEventListener(e, "touchmove", (e) => {
				if (N_(e.target)) {
					if (I_(e.target)) return;
					if (r(e.target)) {
						let t = e.target;
						for (; t.parentElement && t.dataset.headlessuiPortal !== "" && !(t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth);) t = t.parentElement;
						t.dataset.headlessuiPortal === "" && e.preventDefault();
					} else e.preventDefault();
				}
			}, { passive: !1 }), t.add(() => {
				let e = window.scrollY ?? window.pageYOffset;
				n !== e && window.scrollTo(0, n), i && i.isConnected && (i.scrollIntoView({ block: "nearest" }), i = null);
			});
		});
	} } : {};
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/document-overflow/prevent-scroll.js
function ty() {
	return { before({ doc: e, d: t }) {
		t.style(e.documentElement, "overflow", "hidden");
	} };
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/document-overflow/overflow-store.js
function ny(e) {
	let t = {};
	for (let n of e) Object.assign(t, n(t));
	return t;
}
var ry = Qv(() => /* @__PURE__ */ new Map(), {
	PUSH(e, t) {
		let n = this.get(e) ?? {
			doc: e,
			count: 0,
			d: t_(),
			meta: /* @__PURE__ */ new Set(),
			computedMeta: {}
		};
		return n.count++, n.meta.add(t), n.computedMeta = ny(n.meta), this.set(e, n), this;
	},
	POP(e, t) {
		let n = this.get(e);
		return n && (n.count--, n.meta.delete(t), n.computedMeta = ny(n.meta)), this;
	},
	SCROLL_PREVENT(e) {
		let t = {
			doc: e.doc,
			d: e.d,
			meta() {
				return e.computedMeta;
			}
		}, n = [
			ey(),
			$v(),
			ty()
		];
		n.forEach(({ before: e }) => e?.(t)), n.forEach(({ after: e }) => e?.(t));
	},
	SCROLL_ALLOW({ d: e }) {
		e.dispose();
	},
	TEARDOWN({ doc: e }) {
		this.delete(e);
	}
});
ry.subscribe(() => {
	let e = ry.getSnapshot(), t = /* @__PURE__ */ new Map();
	for (let [n] of e) t.set(n, n.documentElement.style.overflow);
	for (let n of e.values()) {
		let e = t.get(n.doc) === "hidden", r = n.count !== 0;
		(r && !e || !r && e) && ry.dispatch(n.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", n), n.count === 0 && ry.dispatch("TEARDOWN", n);
	}
});
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/document-overflow/use-document-overflow.js
function iy(e, t, n = () => ({ containers: [] })) {
	let r = Zv(ry), i = t ? r.get(t) : void 0, a = i ? i.count > 0 : !1;
	return r_(() => {
		if (!(!t || !e)) return ry.dispatch("PUSH", t, n), () => ry.dispatch("POP", t, n);
	}, [e, t]), a;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-scroll-lock.js
function ay(e, t, n = () => [document.body]) {
	iy(bv(e, "scroll-lock"), t, (e) => ({ containers: [...e.containers ?? [], n] }));
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-flags.js
function oy(e = 0) {
	let [t, n] = b(e);
	return {
		flags: t,
		setFlag: l((e) => n(e), []),
		addFlag: l((e) => n((t) => t | e), []),
		hasFlag: l((e) => (t & e) === e, [t]),
		removeFlag: l((e) => n((t) => t & ~e), []),
		toggleFlag: l((e) => n((t) => t ^ e), [])
	};
}
typeof process < "u" && typeof globalThis < "u" && typeof Element < "u" && (process == null ? void 0 : process.env)?.NODE_ENV === "test" && (Element == null ? void 0 : Element.prototype)?.getAnimations === void 0 && (Element.prototype.getAnimations = function() {
	return console.warn([
		"Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.",
		"Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.",
		"",
		"Example usage:",
		"```js",
		"import { mockAnimationsApi } from 'jsdom-testing-mocks'",
		"mockAnimationsApi()",
		"```"
	].join("\n")), [];
});
var sy = ((e) => (e[e.None = 0] = "None", e[e.Closed = 1] = "Closed", e[e.Enter = 2] = "Enter", e[e.Leave = 4] = "Leave", e))(sy || {});
function cy(e) {
	let t = {};
	for (let n in e) e[n] === !0 && (t[`data-${n}`] = "");
	return t;
}
function ly(e, t, n, r) {
	let [i, a] = b(n), { hasFlag: o, addFlag: s, removeFlag: c } = oy(e && i ? 3 : 0), l = y(!1), u = y(!1);
	return r_(() => {
		var i;
		if (e) {
			if (n && a(!0), !t) {
				n && s(3);
				return;
			}
			return (i = r?.start) == null || i.call(r, n), uy(t, {
				inFlight: l,
				prepare() {
					u.current ? u.current = !1 : u.current = l.current, l.current = !0, !u.current && (n ? (s(3), c(4)) : (s(4), c(2)));
				},
				run() {
					u.current ? n ? (c(3), s(4)) : (c(4), s(3)) : n ? c(1) : s(1);
				},
				done() {
					var e;
					u.current && py(t) || (l.current = !1, c(7), n || a(!1), (e = r?.end) == null || e.call(r, n));
				}
			});
		}
	}, [
		e,
		n,
		t,
		n_()
	]), e ? [i, {
		closed: o(1),
		enter: o(2),
		leave: o(4),
		transition: o(2) || o(4)
	}] : [n, {
		closed: void 0,
		enter: void 0,
		leave: void 0,
		transition: void 0
	}];
}
function uy(e, { prepare: t, run: n, done: r, inFlight: i }) {
	let a = t_();
	return fy(e, {
		prepare: t,
		inFlight: i
	}), a.nextFrame(() => {
		n(), a.requestAnimationFrame(() => {
			a.add(dy(e, r));
		});
	}), a.dispose;
}
function dy(e, t) {
	let n = t_();
	if (!e) return n.dispose;
	let r = !1;
	n.add(() => {
		r = !0;
	});
	let i = e.getAnimations?.call(e).filter((e) => e instanceof CSSTransition) ?? [];
	return i.length === 0 ? (t(), n.dispose) : (Promise.allSettled(i.map((e) => e.finished)).then(() => {
		r || t();
	}), n.dispose);
}
function fy(e, { inFlight: t, prepare: n }) {
	if (t != null && t.current) {
		n();
		return;
	}
	let r = e.style.transition;
	e.style.transition = "none", n(), e.offsetHeight, e.style.transition = r;
}
function py(e) {
	return (e.getAnimations?.call(e) ?? []).some((e) => e instanceof CSSTransition && e.playState !== "finished");
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-watch.js
function my(e, t) {
	let n = y([]), r = a_(e);
	f(() => {
		let e = [...n.current];
		for (let [i, a] of t.entries()) if (n.current[i] !== a) {
			let i = r(t, e);
			return n.current = t, i;
		}
	}, [r, ...t]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/internal/open-closed.js
var hy = i(null);
hy.displayName = "OpenClosedContext";
var gy = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(gy || {});
function _y() {
	return u(hy);
}
function vy({ value: e, children: n }) {
	return t.createElement(hy.Provider, { value: e }, n);
}
function yy({ children: e }) {
	return t.createElement(hy.Provider, { value: null }, e);
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/document-ready.js
function by(e) {
	function t() {
		document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
	}
	typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/active-element-history.js
var xy = [];
by(() => {
	function e(e) {
		if (!N_(e.target) || e.target === document.body || xy[0] === e.target) return;
		let t = e.target;
		t = t.closest(Dv), xy.unshift(t ?? e.target), xy = xy.filter((e) => e != null && e.isConnected), xy.splice(10);
	}
	window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-on-unmount.js
function Sy(e) {
	let t = a_(e), n = y(!1);
	f(() => (n.current = !1, () => {
		n.current = !0, e_(() => {
			n.current && t();
		});
	}), [t]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js
function Cy() {
	let t = typeof document > "u";
	return "useSyncExternalStore" in e && ((e) => e.useSyncExternalStore)(e)(() => () => {}, () => !1, () => !t);
}
function wy() {
	let t = Cy(), [n, r] = e.useState(Yg.isHandoffComplete);
	return n && Yg.isHandoffComplete === !1 && r(!1), e.useEffect(() => {
		n !== !0 && r(!0);
	}, [n]), e.useEffect(() => Yg.handoff(), []), !t && n;
}
//#endregion
//#region node_modules/@headlessui/react/dist/internal/portal-force-root.js
var Ty = i(!1);
function Ey() {
	return u(Ty);
}
function Dy(e) {
	return t.createElement(Ty.Provider, { value: e.force }, e.children);
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/portal/portal.js
function Oy(e) {
	let t = Ey(), n = u(Ny), [r, i] = b(() => {
		if (!t && n !== null) return n.current ?? null;
		if (Yg.isServer) return null;
		let r = e?.getElementById("headlessui-portal-root");
		if (r) return r;
		if (e === null) return null;
		let i = e.createElement("div");
		return i.setAttribute("id", "headlessui-portal-root"), e.body.appendChild(i);
	});
	return f(() => {
		r !== null && (e != null && e.body.contains(r) || e == null || e.body.appendChild(r));
	}, [r, e]), f(() => {
		t || n !== null && i(n.current);
	}, [
		n,
		i,
		t
	]), r;
}
var ky = n, Ay = y_(function(e, n) {
	let { ownerDocument: r = null, ...i } = e, a = y(null), o = z_(R_((e) => {
		a.current = e;
	}), n), s = Yv(a.current), c = Oy(r ?? s), l = u(Fy), d = n_(), f = wy(), p = p_();
	return Sy(() => {
		var e;
		c && c.childNodes.length <= 0 && ((e = c.parentElement) == null || e.removeChild(c));
	}), !c || !f ? null : E(t.createElement("div", {
		"data-headlessui-portal": "",
		ref: (e) => {
			d.dispose(), l && e && d.add(l.register(e));
		}
	}, p({
		ourProps: { ref: o },
		theirProps: i,
		slot: {},
		defaultTag: ky,
		name: "Portal"
	})), c);
});
function jy(e, n) {
	let r = z_(n), { enabled: i = !0, ownerDocument: a, ...o } = e, s = p_();
	return i ? t.createElement(Ay, {
		...o,
		ownerDocument: a,
		ref: r
	}) : s({
		ourProps: { ref: r },
		theirProps: o,
		slot: {},
		defaultTag: ky,
		name: "Portal"
	});
}
var My = n, Ny = i(null);
function Py(e, n) {
	let { target: r, ...i } = e, a = { ref: z_(n) }, o = p_();
	return t.createElement(Ny.Provider, { value: r }, o({
		ourProps: a,
		theirProps: i,
		defaultTag: My,
		name: "Popover.Group"
	}));
}
var Fy = i(null);
function Iy() {
	let e = u(Fy), n = y([]), r = a_((t) => (n.current.push(t), e && e.register(t), () => i(t))), i = a_((t) => {
		let r = n.current.indexOf(t);
		r !== -1 && n.current.splice(r, 1), e && e.unregister(t);
	}), a = _(() => ({
		register: r,
		unregister: i,
		portals: n
	}), [
		r,
		i,
		n
	]);
	return [n, _(() => function({ children: e }) {
		return t.createElement(Fy.Provider, { value: a }, e);
	}, [a])];
}
var Ly = y_(jy), Ry = y_(Py), zy = Object.assign(Ly, { Group: Ry });
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-escape.js
function By(e, t = typeof document < "u" ? document.defaultView : null, n) {
	let r = bv(e, "escape");
	Xv(t, "keydown", (e) => {
		r && (e.defaultPrevented || e.key === q_.Escape && n(e));
	});
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-is-touch-device.js
function Vy() {
	let [e] = b(() => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(pointer: coarse)") : null), [t, n] = b(e?.matches ?? !1);
	return r_(() => {
		if (!e) return;
		function t(e) {
			n(e.matches);
		}
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [e]), t;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-root-containers.js
function Hy({ defaultContainers: e = [], portals: t, mainTreeNode: n } = {}) {
	let r = a_(() => {
		let r = Xg(n), i = [];
		for (let t of e) t !== null && (j_(t) ? i.push(t) : "current" in t && j_(t.current) && i.push(t.current));
		if (t != null && t.current) for (let e of t.current) i.push(e);
		for (let e of r?.querySelectorAll("html > *, body > *") ?? []) e !== document.body && e !== document.head && j_(e) && e.id !== "headlessui-portal-root" && (n && (e.contains(n) || e.contains(n?.getRootNode()?.host)) || i.some((t) => e.contains(t)) || i.push(e));
		return i;
	});
	return {
		resolveContainers: r,
		contains: a_((e) => r().some((t) => t.contains(e)))
	};
}
var Uy = i(null);
function Wy({ children: e, node: n }) {
	let [r, i] = b(null), a = Gy(n ?? r);
	return t.createElement(Uy.Provider, { value: a }, e, a === null && t.createElement(k_, {
		features: D_.Hidden,
		ref: (e) => {
			if (e) {
				for (let t of Xg(e)?.querySelectorAll("html > *, body > *") ?? []) if (t !== document.body && t !== document.head && j_(t) && t != null && t.contains(e)) {
					i(t);
					break;
				}
			}
		}
	}));
}
function Gy(e = null) {
	return u(Uy) ?? e;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-is-mounted.js
function Ky() {
	let e = y(!1);
	return r_(() => (e.current = !0, () => {
		e.current = !1;
	}), []), e;
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-tab-direction.js
var qy = ((e) => (e[e.Forwards = 0] = "Forwards", e[e.Backwards = 1] = "Backwards", e))(qy || {});
function Jy() {
	let e = y(0);
	return Kv(!0, "keydown", (t) => {
		t.key === "Tab" && (e.current = +!!t.shiftKey);
	}, !0), e;
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js
function Yy(e) {
	if (!e) return /* @__PURE__ */ new Set();
	if (typeof e == "function") return new Set(e());
	let t = /* @__PURE__ */ new Set();
	for (let n of e.current) j_(n.current) && t.add(n.current);
	return t;
}
var Xy = "div", Zy = ((e) => (e[e.None = 0] = "None", e[e.InitialFocus = 1] = "InitialFocus", e[e.TabLock = 2] = "TabLock", e[e.FocusLock = 4] = "FocusLock", e[e.RestoreFocus = 8] = "RestoreFocus", e[e.AutoFocus = 16] = "AutoFocus", e))(Zy || {});
function Qy(e, n) {
	let r = y(null), i = z_(r, n), { initialFocus: a, initialFocusFallback: o, containers: s, features: c = 15, ...l } = e;
	wy() || (c = 0);
	let u = Yv(r.current);
	nb(c, { ownerDocument: u });
	let d = rb(c, {
		ownerDocument: u,
		container: r,
		initialFocus: a,
		initialFocusFallback: o
	});
	ib(c, {
		ownerDocument: u,
		container: r,
		containers: s,
		previousActiveElement: d
	});
	let f = Jy(), p = a_((e) => {
		if (!M_(r.current)) return;
		let t = r.current;
		((e) => e())(() => {
			u_(f.current, {
				[qy.Forwards]: () => {
					Vv(t, kv.First, { skipElements: [e.relatedTarget, o] });
				},
				[qy.Backwards]: () => {
					Vv(t, kv.Last, { skipElements: [e.relatedTarget, o] });
				}
			});
		});
	}), m = bv(!!(c & 2), "focus-trap#tab-lock"), h = n_(), g = y(!1), _ = {
		ref: i,
		onKeyDown(e) {
			e.key == "Tab" && (g.current = !0, h.requestAnimationFrame(() => {
				g.current = !1;
			}));
		},
		onBlur(e) {
			if (!(c & 4)) return;
			let t = Yy(s);
			M_(r.current) && t.add(r.current);
			let n = e.relatedTarget;
			N_(n) && n.dataset.headlessuiFocusGuard !== "true" && (ab(t, n) || (g.current ? Vv(r.current, u_(f.current, {
				[qy.Forwards]: () => kv.Next,
				[qy.Backwards]: () => kv.Previous
			}) | kv.WrapAround, { relativeTo: e.target }) : N_(e.target) && Lv(e.target)));
		}
	}, v = p_();
	return t.createElement(t.Fragment, null, m && t.createElement(k_, {
		as: "button",
		type: "button",
		"data-headlessui-focus-guard": !0,
		onFocus: p,
		features: D_.Focusable
	}), v({
		ourProps: _,
		theirProps: l,
		defaultTag: Xy,
		name: "FocusTrap"
	}), m && t.createElement(k_, {
		as: "button",
		type: "button",
		"data-headlessui-focus-guard": !0,
		onFocus: p,
		features: D_.Focusable
	}));
}
var $y = y_(Qy), eb = Object.assign($y, { features: Zy });
function tb(e = !0) {
	let t = y(xy.slice());
	return my(([e], [n]) => {
		n === !0 && e === !1 && e_(() => {
			t.current.splice(0);
		}), n === !1 && e === !0 && (t.current = xy.slice());
	}, [
		e,
		xy,
		t
	]), a_(() => t.current.find((e) => e != null && e.isConnected) ?? null);
}
function nb(e, { ownerDocument: t }) {
	let n = !!(e & 8), r = tb(n);
	my(() => {
		n || $g(t?.body) && Lv(r());
	}, [n]), Sy(() => {
		n && Lv(r());
	});
}
function rb(e, { ownerDocument: t, container: n, initialFocus: r, initialFocusFallback: i }) {
	let a = y(null), o = bv(!!(e & 1), "focus-trap#initial-focus"), s = Ky();
	return my(() => {
		if (e === 0) return;
		if (!o) {
			i != null && i.current && Lv(i.current);
			return;
		}
		let c = n.current;
		c && e_(() => {
			if (!s.current) return;
			let n = t?.activeElement;
			if (r != null && r.current) {
				if (r?.current === n) {
					a.current = n;
					return;
				}
			} else if (c.contains(n)) {
				a.current = n;
				return;
			}
			if (r != null && r.current) Lv(r.current);
			else {
				if (e & 16) {
					if (Vv(c, kv.First | kv.AutoFocus) !== Av.Error) return;
				} else if (Vv(c, kv.First) !== Av.Error) return;
				if (i != null && i.current && (Lv(i.current), t?.activeElement === i.current)) return;
				console.warn("There are no focusable elements inside the <FocusTrap />");
			}
			a.current = t?.activeElement;
		});
	}, [
		i,
		o,
		e
	]), a;
}
function ib(e, { ownerDocument: t, container: n, containers: r, previousActiveElement: i }) {
	let a = Ky(), o = !!(e & 4);
	Xv(t?.defaultView, "focus", (e) => {
		if (!o || !a.current) return;
		let t = Yy(r);
		M_(n.current) && t.add(n.current);
		let s = i.current;
		if (!s) return;
		let c = e.target;
		M_(c) ? ab(t, c) ? (i.current = c, Lv(c)) : (e.preventDefault(), e.stopPropagation(), Lv(s)) : Lv(i.current);
	}, !0);
}
function ab(e, t) {
	for (let n of e) if (n.contains(t)) return !0;
	return !1;
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/transition/transition.js
function ob(e) {
	return !!(e.enter || e.enterFrom || e.enterTo || e.leave || e.leaveFrom || e.leaveTo) || !w_(e.as ?? mb) || t.Children.count(e.children) === 1;
}
var sb = i(null);
sb.displayName = "TransitionContext";
var cb = ((e) => (e.Visible = "visible", e.Hidden = "hidden", e))(cb || {});
function lb() {
	let e = u(sb);
	if (e === null) throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
	return e;
}
function ub() {
	let e = u(db);
	if (e === null) throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
	return e;
}
var db = i(null);
db.displayName = "NestingContext";
function fb(e) {
	return "children" in e ? fb(e.children) : e.current.filter(({ el: e }) => e.current !== null).filter(({ state: e }) => e === "visible").length > 0;
}
function pb(e, t) {
	let n = i_(e), r = y([]), i = Ky(), a = n_(), o = a_((e, t = f_.Hidden) => {
		let o = r.current.findIndex(({ el: t }) => t === e);
		o !== -1 && (u_(t, {
			[f_.Unmount]() {
				r.current.splice(o, 1);
			},
			[f_.Hidden]() {
				r.current[o].state = "hidden";
			}
		}), a.microTask(() => {
			var e;
			!fb(r) && i.current && ((e = n.current) == null || e.call(n));
		}));
	}), s = a_((e) => {
		let t = r.current.find(({ el: t }) => t === e);
		return t ? t.state !== "visible" && (t.state = "visible") : r.current.push({
			el: e,
			state: "visible"
		}), () => o(e, f_.Unmount);
	}), c = y([]), l = y(Promise.resolve()), u = y({
		enter: [],
		leave: []
	}), d = a_((e, n, r) => {
		c.current.splice(0), t && (t.chains.current[n] = t.chains.current[n].filter(([t]) => t !== e)), t?.chains.current[n].push([e, new Promise((e) => {
			c.current.push(e);
		})]), t?.chains.current[n].push([e, new Promise((e) => {
			Promise.all(u.current[n].map(([e, t]) => t)).then(() => e());
		})]), n === "enter" ? l.current = l.current.then(() => t?.wait.current).then(() => r(n)) : r(n);
	}), f = a_((e, t, n) => {
		Promise.all(u.current[t].splice(0).map(([e, t]) => t)).then(() => {
			var e;
			(e = c.current.shift()) == null || e();
		}).then(() => n(t));
	});
	return _(() => ({
		children: r,
		register: s,
		unregister: o,
		onStart: d,
		onStop: f,
		wait: l,
		chains: u
	}), [
		s,
		o,
		r,
		d,
		f,
		u,
		l
	]);
}
var mb = n, hb = d_.RenderStrategy;
function gb(e, n) {
	var r;
	let { transition: i = !0, beforeEnter: a, afterEnter: o, beforeLeave: s, afterLeave: c, enter: l, enterFrom: u, enterTo: d, entered: p, leave: m, leaveFrom: h, leaveTo: g, ..._ } = e, [v, x] = b(null), S = y(null), C = ob(e), w = z_(...C ? [
		S,
		n,
		x
	] : n === null ? [] : [n]), T = (r = _.unmount) == null || r ? f_.Unmount : f_.Hidden, { show: E, appear: D, initial: O } = lb(), [k, A] = b(E ? "visible" : "hidden"), j = ub(), { register: M, unregister: N } = j;
	r_(() => M(S), [M, S]), r_(() => {
		if (T === f_.Hidden && S.current) {
			if (E && k !== "visible") {
				A("visible");
				return;
			}
			return u_(k, {
				hidden: () => N(S),
				visible: () => M(S)
			});
		}
	}, [
		k,
		S,
		M,
		N,
		E,
		T
	]);
	let P = wy();
	r_(() => {
		if (C && P && k === "visible" && S.current === null) throw Error("Did you forget to passthrough the `ref` to the actual DOM node?");
	}, [
		S,
		k,
		P,
		C
	]);
	let F = O && !D, I = D && E && O, L = y(!1), R = pb(() => {
		L.current || (A("hidden"), N(S));
	}, j), ee = a_((e) => {
		L.current = !0;
		let t = e ? "enter" : "leave";
		R.onStart(S, t, (e) => {
			e === "enter" ? a?.() : e === "leave" && s?.();
		});
	}), z = a_((e) => {
		let t = e ? "enter" : "leave";
		L.current = !1, R.onStop(S, t, (e) => {
			e === "enter" ? o?.() : e === "leave" && c?.();
		}), t === "leave" && !fb(R) && (A("hidden"), N(S));
	});
	f(() => {
		C && i || (ee(E), z(E));
	}, [
		E,
		C,
		i
	]);
	let [, B] = ly(!(!i || !C || !P || F), v, E, {
		start: ee,
		end: z
	}), V = b_({
		ref: w,
		className: l_(_.className, I && l, I && u, B.enter && l, B.enter && B.closed && u, B.enter && !B.closed && d, B.leave && m, B.leave && !B.closed && h, B.leave && B.closed && g, !B.transition && E && p)?.trim() || void 0,
		...cy(B)
	}), te = 0;
	k === "visible" && (te |= gy.Open), k === "hidden" && (te |= gy.Closed), E && k === "hidden" && (te |= gy.Opening), !E && k === "visible" && (te |= gy.Closing);
	let H = p_();
	return t.createElement(db.Provider, { value: R }, t.createElement(vy, { value: te }, H({
		ourProps: V,
		theirProps: _,
		defaultTag: mb,
		features: hb,
		visible: k === "visible",
		name: "Transition.Child"
	})));
}
function _b(e, r) {
	let { show: i, appear: a = !1, unmount: o = !0, ...s } = e, c = y(null), l = z_(...ob(e) ? [c, r] : r === null ? [] : [r]);
	wy();
	let u = _y();
	if (i === void 0 && u !== null && (i = (u & gy.Open) === gy.Open), i === void 0) throw Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");
	let [d, f] = b(i ? "visible" : "hidden"), p = pb(() => {
		i || f("hidden");
	}), [m, h] = b(!0), g = y([i]);
	r_(() => {
		m !== !1 && g.current[g.current.length - 1] !== i && (g.current.push(i), h(!1));
	}, [g, i]);
	let v = _(() => ({
		show: i,
		appear: a,
		initial: m
	}), [
		i,
		a,
		m
	]);
	r_(() => {
		i ? f("visible") : !fb(p) && c.current !== null && f("hidden");
	}, [i, p]);
	let x = { unmount: o }, S = a_(() => {
		var t;
		m && h(!1), (t = e.beforeEnter) == null || t.call(e);
	}), C = a_(() => {
		var t;
		m && h(!1), (t = e.beforeLeave) == null || t.call(e);
	}), w = p_();
	return t.createElement(db.Provider, { value: p }, t.createElement(sb.Provider, { value: v }, w({
		ourProps: {
			...x,
			as: n,
			children: t.createElement(bb, {
				ref: l,
				...x,
				...s,
				beforeEnter: S,
				beforeLeave: C
			})
		},
		theirProps: {},
		defaultTag: n,
		features: hb,
		visible: d === "visible",
		name: "Transition"
	})));
}
function vb(e, n) {
	let r = u(sb) !== null, i = _y() !== null;
	return t.createElement(t.Fragment, null, !r && i ? t.createElement(yb, {
		ref: n,
		...e
	}) : t.createElement(bb, {
		ref: n,
		...e
	}));
}
var yb = y_(_b), bb = y_(gb), xb = y_(vb), Sb = Object.assign(yb, {
	Child: xb,
	Root: yb
}), Cb = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Cb || {}), wb = ((e) => (e[e.SetTitleId = 0] = "SetTitleId", e))(wb || {}), Tb = { 0(e, t) {
	return e.titleId === t.id ? e : {
		...e,
		titleId: t.id
	};
} }, Eb = i(null);
Eb.displayName = "DialogContext";
function Db(e) {
	let t = u(Eb);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Dialog /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, Db), t;
	}
	return t;
}
function Ob(e, t) {
	return u_(t.type, Tb, e, t);
}
var kb = y_(function(e, n) {
	let r = h(), { id: i = `headlessui-dialog-${r}`, open: a, onClose: s, initialFocus: c, role: u = "dialog", autoFocus: d = !0, __demoMode: f = !1, unmount: p = !1, ...m } = e, g = y(!1);
	u = function() {
		return u === "dialog" || u === "alertdialog" ? u : (g.current || (g.current = !0, console.warn(`Invalid role [${u}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`)), "dialog");
	}();
	let b = _y();
	a === void 0 && b !== null && (a = (b & gy.Open) === gy.Open);
	let x = y(null), S = z_(x, n), C = Yv(x.current), w = +!a, [T, E] = v(Ob, {
		titleId: null,
		descriptionId: null,
		panelRef: o()
	}), D = a_(() => s(!1)), O = a_((e) => E({
		type: 0,
		id: e
	})), k = wy() ? w === 0 : !1, [A, j] = Iy(), M = { get current() {
		return T.panelRef.current ?? x.current;
	} }, N = Gy(), { resolveContainers: P } = Hy({
		mainTreeNode: N,
		portals: A,
		defaultContainers: [M]
	}), F = b !== null && (b & gy.Closing) === gy.Closing;
	Tv(f || F ? !1 : k, {
		allowed: a_(() => [x.current?.closest("[data-headlessui-portal]") ?? null]),
		disallowed: a_(() => [N?.closest("body > *:not(#headlessui-portal-root)") ?? null])
	});
	let I = _v.get(null);
	r_(() => {
		if (k) return I.actions.push(i), () => I.actions.pop(i);
	}, [
		I,
		i,
		k
	]);
	let L = vv(I, l((e) => I.selectors.isTop(e, i), [I, i]));
	Jv(L, P, (e) => {
		e.preventDefault(), D();
	}), By(L, C?.defaultView, (e) => {
		e.preventDefault(), e.stopPropagation(), document.activeElement && "blur" in document.activeElement && typeof document.activeElement.blur == "function" && document.activeElement.blur(), D();
	}), ay(f || F ? !1 : k, C, P), Ev(k, x, D);
	let [R, ee] = H_(), z = _(() => [{
		dialogState: w,
		close: D,
		setTitleId: O,
		unmount: p
	}, T], [
		w,
		D,
		O,
		p,
		T
	]), B = o_({ open: w === 0 }), V = {
		ref: S,
		id: i,
		role: u,
		tabIndex: -1,
		"aria-modal": f ? void 0 : w === 0 || void 0,
		"aria-labelledby": T.titleId,
		"aria-describedby": R,
		unmount: p
	}, te = !Vy(), H = Zy.None;
	k && !f && (H |= Zy.RestoreFocus, H |= Zy.TabLock, d && (H |= Zy.AutoFocus), te && (H |= Zy.InitialFocus));
	let U = p_();
	return t.createElement(yy, null, t.createElement(Dy, { force: !0 }, t.createElement(zy, null, t.createElement(Eb.Provider, { value: z }, t.createElement(Ry, { target: x }, t.createElement(Dy, { force: !1 }, t.createElement(ee, { slot: B }, t.createElement(j, null, t.createElement(eb, {
		initialFocus: c,
		initialFocusFallback: x,
		containers: P,
		features: H
	}, t.createElement(Y_, { value: D }, U({
		ourProps: V,
		theirProps: m,
		slot: B,
		defaultTag: Ab,
		features: jb,
		visible: w === 0,
		name: "Dialog"
	})))))))))));
}), Ab = "div", jb = d_.RenderStrategy | d_.Static;
function Mb(e, n) {
	let { transition: r = !1, open: i, ...a } = e, o = _y(), s = e.hasOwnProperty("open") || o !== null, c = e.hasOwnProperty("onClose");
	if (!s && !c) throw Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");
	if (!s) throw Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");
	if (!c) throw Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");
	if (!o && typeof e.open != "boolean") throw Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${e.open}`);
	if (typeof e.onClose != "function") throw Error(`You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${e.onClose}`);
	return (i !== void 0 || r) && !a.static ? t.createElement(Wy, null, t.createElement(Sb, {
		show: i,
		transition: r,
		unmount: a.unmount
	}, t.createElement(kb, {
		ref: n,
		...a
	}))) : t.createElement(Wy, null, t.createElement(kb, {
		ref: n,
		open: i,
		...a
	}));
}
var Nb = "div";
function Pb(e, r) {
	let i = h(), { id: a = `headlessui-dialog-panel-${i}`, transition: o = !1, ...s } = e, [{ dialogState: c, unmount: l }, u] = Db("Dialog.Panel"), d = z_(r, u.panelRef), f = o_({ open: c === 0 }), p = {
		ref: d,
		id: a,
		onClick: a_((e) => {
			e.stopPropagation();
		})
	}, m = o ? xb : n, g = o ? { unmount: l } : {}, _ = p_();
	return t.createElement(m, { ...g }, _({
		ourProps: p,
		theirProps: s,
		slot: f,
		defaultTag: Nb,
		name: "Dialog.Panel"
	}));
}
var Fb = "div";
function Ib(e, r) {
	let { transition: i = !1, ...a } = e, [{ dialogState: o, unmount: s }] = Db("Dialog.Backdrop"), c = o_({ open: o === 0 }), l = {
		ref: r,
		"aria-hidden": !0
	}, u = i ? xb : n, d = i ? { unmount: s } : {}, f = p_();
	return t.createElement(u, { ...d }, f({
		ourProps: l,
		theirProps: a,
		slot: c,
		defaultTag: Fb,
		name: "Dialog.Backdrop"
	}));
}
var Lb = "h2";
function Rb(e, t) {
	let n = h(), { id: r = `headlessui-dialog-title-${n}`, ...i } = e, [{ dialogState: a, setTitleId: o }] = Db("Dialog.Title"), s = z_(t);
	f(() => (o(r), () => o(null)), [r, o]);
	let c = o_({ open: a === 0 }), l = {
		ref: s,
		id: r
	};
	return p_()({
		ourProps: l,
		theirProps: i,
		slot: c,
		defaultTag: Lb,
		name: "Dialog.Title"
	});
}
var zb = y_(Mb), Bb = y_(Pb), Vb = y_(Ib), Hb = y_(Rb), Ub = Object.assign(zb, {
	Panel: Bb,
	Title: Hb,
	Description: K_
});
//#endregion
//#region src/CardDetail.tsx
function Wb({ card: e, config: t, strings: n, supplement: r, onClose: i }) {
	let a = t.columns.find((t) => t.key === e.columnKey)?.name || e.columnKey, o = e.swimlaneKey ? t.swimlanes?.find((t) => t.key === e.swimlaneKey)?.name ?? n.unassigned : n.unassigned, s = [
		[n.status, a],
		...t.swimlaneBy === "custom" || (t.swimlanes?.length ?? 0) > 0 ? [[n.swimlane, o]] : [],
		...e.priority && e.priority !== "none" ? [[n.priority, e.priority]] : [],
		...e.assignee ? [[n.assignee, e.assignee]] : [],
		...e.start ? [[n.start, e.start]] : [],
		...e.due ? [[n.due, e.due]] : [],
		...e.reminder ? [[n.reminder, e.reminder]] : [],
		...e.archived ? [[n.archived, "✓"]] : [],
		...(t.fields ?? []).map((t) => [t.label, e.custom?.[t.key] ?? ""]).filter(([, e]) => e !== "")
	];
	return /* @__PURE__ */ w(Ub, {
		open: !0,
		onClose: i,
		className: "jtb-scope fixed inset-0 z-[70]",
		children: [/* @__PURE__ */ C(Vb, { className: "fixed inset-0 bg-stone-950/12 transition-opacity" }), /* @__PURE__ */ C("div", {
			className: "fixed inset-0 flex justify-end overflow-hidden",
			children: /* @__PURE__ */ w(Bb, {
				"data-testid": "read-only-card-detail",
				className: "flex h-full w-full flex-col border-l border-black/[0.06] bg-white shadow-[-18px_0_56px_rgba(28,25,23,0.14)] sm:max-w-[26rem] sm:rounded-l-2xl",
				children: [/* @__PURE__ */ w("div", {
					className: "flex h-12 shrink-0 items-center justify-between border-b border-black/[0.05] px-4",
					children: [/* @__PURE__ */ C(Hb, {
						className: "text-xs font-semibold text-brand-gray",
						children: n.cardReadOnlyHint
					}), /* @__PURE__ */ C("button", {
						type: "button",
						autoFocus: !0,
						onClick: i,
						title: n.close,
						"aria-label": n.close,
						className: "rounded-lg p-1.5 text-stone-400 outline-none transition hover:bg-stone-100 hover:text-stone-700 focus-visible:ring-2 focus-visible:ring-brand",
						children: /* @__PURE__ */ C(H, {
							className: "h-4 w-4",
							"aria-hidden": !0
						})
					})]
				}), /* @__PURE__ */ w("div", {
					className: "min-h-0 flex-1 overflow-y-auto p-4",
					children: [
						e.ticket && /* @__PURE__ */ C("span", {
							className: "mb-1 inline-block rounded bg-stone-100 px-1 py-0.5 font-mono text-[10px] font-medium tracking-tight text-stone-500",
							children: e.ticket
						}),
						/* @__PURE__ */ w("h2", {
							className: "text-base font-semibold text-stone-900",
							children: [e.icon && /* @__PURE__ */ C("span", {
								className: "mr-1",
								children: e.icon
							}), e.title]
						}),
						/* @__PURE__ */ w("dl", {
							className: "mt-3 grid grid-cols-[88px_minmax(0,1fr)] items-baseline gap-x-2 gap-y-1.5",
							children: [s.map(([e, t]) => /* @__PURE__ */ w("div", {
								className: "contents",
								children: [/* @__PURE__ */ C("dt", {
									className: "truncate text-xs text-brand-gray",
									title: e,
									children: e
								}), /* @__PURE__ */ C("dd", {
									className: "text-sm text-stone-800",
									children: e === n.priority ? /* @__PURE__ */ C("span", {
										className: `rounded px-1.5 py-0.5 text-[11px] font-medium ${Un[t] ?? "bg-stone-100 text-stone-500"}`,
										children: be(t)
									}) : t
								})]
							}, e)), e.tags.length > 0 && /* @__PURE__ */ w("div", {
								className: "contents",
								children: [/* @__PURE__ */ C("dt", {
									className: "text-xs text-brand-gray",
									children: n.tags
								}), /* @__PURE__ */ C("dd", {
									className: "flex flex-wrap gap-1",
									children: e.tags.map((e) => /* @__PURE__ */ C("span", {
										className: "rounded px-1.5 py-0.5 text-[11px] text-brand-dark",
										style: { backgroundColor: e.color ? `${e.color}22` : "rgba(0,136,132,0.10)" },
										children: e.label
									}, e.label))
								})]
							})]
						}),
						(e.attachments?.length ?? 0) > 0 && /* @__PURE__ */ w("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ C("span", {
								className: "text-xs font-medium text-brand-gray",
								children: n.attachments
							}), /* @__PURE__ */ C("ul", {
								className: "mt-1 space-y-1",
								children: e.attachments.map((e) => /* @__PURE__ */ C("li", {
									className: "rounded border border-stone-200 px-2 py-1 text-xs",
									children: Rn(e) ? /* @__PURE__ */ C("a", {
										href: e,
										target: "_blank",
										rel: "noreferrer",
										className: "block truncate text-brand-dark hover:underline",
										title: e,
										children: Ln(e)
									}) : /* @__PURE__ */ w("span", {
										className: "block truncate text-stone-500",
										title: e,
										children: [
											Ln(e),
											" ",
											/* @__PURE__ */ w("span", {
												className: "text-red-500",
												children: [
													"(",
													n.unsafeLink,
													")"
												]
											})
										]
									})
								}, e))
							})]
						}),
						e.notes && e.notes.trim() !== "" && /* @__PURE__ */ w("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ C("span", {
								className: "text-xs font-medium text-brand-gray",
								children: n.notes
							}), /* @__PURE__ */ C("pre", {
								className: "mt-1.5 whitespace-pre-wrap rounded-lg border border-stone-100 bg-stone-50/60 p-2 font-mono text-[12px] leading-5 text-stone-800",
								children: e.notes
							})]
						}),
						r != null && r !== !1 && r !== "" && /* @__PURE__ */ C("section", {
							"aria-label": n.additionalInformation,
							className: "mt-4 border-t border-stone-100 pt-4",
							children: r
						})
					]
				})]
			})
		})]
	});
}
//#endregion
//#region src/i18n.ts
var Gb = {
	en: JSON.parse("{\"--lIxB\":[\"Blocked by\"],\"-0gKc0\":[\"Loading activity\"],\"-3Qbcm\":[\"Priority: \",[\"0\"]],\"-AW71f\":[\"Resolved comment thread\"],\"-K-BJw\":[\"Font order\"],\"-MNaMX\":[\"Mentioned someone\"],\"-MSCj5\":[\"Reference text\"],\"-X4ual\":[\"No priority\"],\"-b7T3G\":[\"Updated\"],\"-eTfgY\":[\"Swimlane details\"],\"-yFTkm\":[\"milestone\"],\"-yOx8u\":[\"Saving changes…\"],\"02N8r0\":[\"Filter cards\"],\"0gvHNl\":[\"Statuses define the card workflow. Rename or reorder them freely; cards stay mapped by status ID.\"],\"0hqjgT\":[\"Save current file\"],\"0mKtaD\":[\"A short note in Markdown.\"],\"0zpgxV\":[\"Options\"],\"151wvk\":[\"Show sidebar\"],\"1718Q-\":[\"Issues\"],\"1DahsC\":[\"Search settings\"],\"1QfxQT\":[\"Dismiss\"],\"1YABGm\":[\"Link (Ctrl+K)\"],\"1hKEom\":[\"Priority\"],\"1iShX0\":[\"Due today\"],\"1lWHP7\":[\"unsafe\"],\"1nHvcj\":[\"View existing notes\"],\"1nUGn5\":[\"Add status\"],\"1xwZj_\":[\"Previous month\"],\"23yqV0\":[\"Show affected cards\"],\"28IjHv\":[\"Archive state\"],\"2BPVq8\":[\"Reorder \",[\"0\"]],\"2lSI2p\":[\"Italic selection\"],\"2wxgft\":[\"Rename\"],\"32TndD\":[\"Blocked\"],\"38WIzb\":[\"Close search\"],\"3CIp19\":[\"Next 7 days\"],\"3CtQL6\":[\"Choose another swimlane, then update the cards first.\"],\"3ESfuy\":[\"Add a description…\"],\"3Ib6FN\":[\"Move down\"],\"3SETeK\":[\"You're caught up. New mentions, reminders, due work and blockers appear here.\"],\"3aeN7X\":[\"All files\"],\"3cUooX\":[\"Board configuration is missing a non-empty id.\"],\"3dmm5B\":[\"Press ⌘/Ctrl + Enter to create\"],\"3qkggm\":[\"Fullscreen\"],\"3stxan\":[\"Use monospace in the editor\"],\"3vX3ov\":[\"Open command palette\"],\"4NY8B5\":[\"Swimlanes to create\"],\"4TVVsS\":[\"No matches\"],\"4VUKt1\":[\"Daily note\"],\"4WPwlg\":[\"Archived card\"],\"4XkFnD\":[\"Open quick switcher\"],\"4gdyen\":[\"Local (yours)\"],\"4hJhzz\":[\"Table\"],\"4qxltF\":[\"Saved version\"],\"4vd-Kd\":[\"JType will create independent custom swimlanes from the current priority columns. Card priority values will stay unchanged.\"],\"54sFiP\":[\"flowchart TD\\n  A[Start] --> B[End]\"],\"5Cawxq\":[\"Swimlanes: Custom\"],\"5OrUX9\":[\"Board view\"],\"5Oy0YM\":[\"Labels: \",[\"0\"]],\"5Q_DQ6\":[\"Inline Code\"],\"5Qd1eo\":[\"Toggle preview mode\"],\"5WYZKZ\":[\"Search results\"],\"5nNdrW\":[\"Could not save changes.\"],\"5ptOXn\":[\"Could not save project settings.\"],\"5tQWiI\":[\"Next day\"],\"66g_UW\":[\"Collapse resolved thread\"],\"6NTaEA\":[\"Choose a different Markdown path\"],\"6SsZux\":[\"Only affects the PDF reader.\"],\"6V3Ea3\":[\"Copied\"],\"6YtxFj\":[\"Name\"],\"6_Ns5U\":[\"Deleted card\"],\"6buwPb\":[\"Board settings\"],\"6gRgw8\":[\"Retry\"],\"77Emn0\":[\"Keyboard shortcuts\"],\"79Yvzu\":[\"Swimlane name\"],\"7Bj3x9\":[\"Failed\"],\"7JA4uP\":[\"Project key can be at most 32 characters.\"],\"7PzzBU\":[\"User\"],\"7SUoE7\":[\"Board configuration must contain columns with string key and name values.\"],\"7VpPHA\":[\"Confirm\"],\"7dA6V6\":[\"No assigned work\"],\"7dZyQU\":[\"Previous swimlane missing\"],\"7pBic4\":[[\"visibleCount\"],\" of \",[\"totalCount\"],\" cards shown\"],\"7r6sCa\":[\"Text size\"],\"7s3WlU\":[\"Blocks\"],\"7x7iF2\":[\"Try a filter\"],\"7z2Od5\":[\"Changed labels\"],\"81vj6P\":[\"Restore the passage and keep the new file.\"],\"83UpSd\":[\"Sidebars, menus and settings.\"],\"8AbRER\":[\"Set due date\"],\"8Ou0p0\":[\"matches\"],\"8PifYj\":[\"Mermaid diagram\"],\"8XRIY6\":[\"Start typing Markdown to preview it here.\"],\"8cwUrg\":[\"Restored card\"],\"8enUYo\":[\"Set status\"],\"8hSn0h\":[\"Result (editable)\"],\"8lE269\":[\"Sort: Manual\"],\"8vwDbf\":[\"Project timeline\"],\"9H1zVJ\":[\"Issued\"],\"9NJWgv\":[\"Backlinks\"],\"9OEgyT\":[\"Add reaction\"],\"9OH3W0\":[\"Resolve thread\"],\"9YTdO7\":[\"Blocked cards\"],\"9gxam6\":[\"Could not render this Draw.io diagram.\"],\"9m06lw\":[\"Search notes\"],\"9sj0G8\":[\"Copy failed\"],\"9vwn8X\":[\"Cannot open this reference\"],\"AC9Gkf\":[\"Expand column\"],\"ACjxWW\":[\"Zoom\"],\"AL_kTn\":[\"e.g. JT\"],\"ANe5kn\":[\"Updating cards…\"],\"AS5WO9\":[\"Could not render this PDF.\"],\"ASPlZ6\":[\"Target date\"],\"AWOSPo\":[\"Zoom in\"],\"AX5VGd\":[\"Insert task list\"],\"A_X9M1\":[\"Changed status\"],\"AbNeva\":[\"Search commands\"],\"AcnTuz\":[\"Email already in use\"],\"AjVXBS\":[\"Calendar\"],\"AmiJYR\":[\"Add relation\"],\"B2LnGC\":[\"The reset link is invalid or expired.\"],\"B495Gs\":[\"Archive\"],\"B5TUF-\":[\"Priority…\"],\"BBUDfW\":[\"Urgent\"],\"BBqGS9\":[\"Desktop\"],\"BC3Pra\":[\"What outcome is this project driving?\"],\"BOW1wg\":[\"Open beside\"],\"BUb5z8\":[\"Interface font\"],\"BfMZ7w\":[\"Accept cloud\"],\"BfZAc7\":[\"Password must be at least 6 characters\"],\"BiWlsk\":[\"Status…\"],\"Bkuvz9\":[\"Set assignee\"],\"Bm7mjL\":[\"Same as current note\"],\"BnmEvM\":[\"Save as template\"],\"BryYJR\":[\"Discard draft\"],\"C-4qXy\":[\"Daily folder\"],\"C6-ZRl\":[\"Someone\"],\"C9QU8S\":[\"Toggle document info\"],\"CQ_dDx\":[\"Swimlanes: Status\"],\"CXTDT_\":[\"Resume swimlane conversion?\"],\"CdL7Vl\":[\"Changed dependencies\"],\"CdZ3-n\":[\"Parent card\"],\"Cism28\":[\"Show the file tree next to your document.\"],\"Cx7myC\":[\"Clear due date\"],\"CxcMyt\":[[\"0\"],\" moved to position \",[\"1\"],\" of \",[\"2\"],\".\"],\"D-NlUC\":[\"System\"],\"DB8zMK\":[\"Apply\"],\"DD5Nk7\":[\"Project summary can be at most 280 characters.\"],\"DGEEOQ\":[\"Swimlane actions\"],\"DPfwMq\":[\"Done\"],\"DXbQMt\":[\"Related cards\"],\"Db4W3_\":[\"Statuses\"],\"Dl-U0k\":[\"Same as interface\"],\"DzV-rD\":[\"Choose a different name.\"],\"EWPtMO\":[\"Code\"],\"E_QGRL\":[\"Disabled\"],\"EbMPZJ\":[\"Unassigned\"],\"EqJ3cU\":[\"Template for new days\"],\"Evdel1\":[\"Changed schedule\"],\"F6pfE9\":[\"Active\"],\"FBIuPX\":[\"Clear selection\"],\"FO-dPt\":[\"Aliases unavailable. Search by filename.\"],\"Fc_6xp\":[\"Search note contents\"],\"FjkaiT\":[\"Zoom out\"],\"G1HIB0\":[\"Cannot open this day. Check the path and access.\"],\"G4qrLy\":[\"Unset done column\"],\"G7cMuO\":[\"HTML preview\"],\"GKu3m4\":[\"No labels\"],\"GNoXOd\":[\"Copy swimlane ID\"],\"GQRI8f\":[\"The saved note has changed. Copy any text you need before dismissing this draft.\"],\"GfnKOF\":[\"Interface\"],\"GnVbZQ\":[\"Could not open the note. Check pending changes.\"],\"Gp4Yi6\":[\"Inbox\"],\"Gpfctt\":[\"Due\"],\"GpiKXi\":[\"Filter paths\"],\"Gpw0dJ\":[\"Inbox zero\"],\"GzWbhm\":[\"Open zoom settings\"],\"H-4oh7\":[\"notes\"],\"HL2KKl\":[\"No matching settings.\"],\"HTKRVa\":[\"Do not close this dialog.\"],\"HX7utX\":[\"Lightweight planning metadata shared by every board view.\"],\"H_SQFv\":[\"No color\"],\"HajiZl\":[\"Month\"],\"HlcmTv\":[\"Destination name\"],\"HrmW6B\":[\"Add a comment… (Markdown supported)\"],\"I0oBSl\":[\"Fonts\"],\"I6SWEy\":[\"Split\"],\"ICip_B\":[\"Cloud (remote)\"],\"IY8CIR\":[\"Show reference\"],\"Ik60OC\":[\"Open in editor\"],\"ImOQa9\":[\"Reply\"],\"IuQG_E\":[\"Use 3–80 letters, digits, hyphens or underscores for your username.\"],\"Iw6WJa\":[\"Set WIP limit\"],\"IziKKc\":[\"Find in document\"],\"J2eKUI\":[\"File\"],\"JKsLFA\":[\"Markdown is supported\"],\"JM5a7U\":[\"Search shortcuts\"],\"JPB7_s\":[\"Cards with a missing swimlane\"],\"JTYvAw\":[\"Search cards\"],\"JVd6B9\":[\"Interface zoom\"],\"JZAAUD\":[\"Board configuration has an invalid swimlane migration.\"],\"K-pfve\":[\"Open vault folder\"],\"K1JdNl\":[\"Username already exists\"],\"KAlhe_\":[\"Conversion stopped because card updates did not persist. Refresh and try again.\"],\"KCszT6\":[\"Add swimlane\"],\"KFiYGY\":[\"Change color\"],\"KGi3u9\":[\"Drag to reorder\"],\"KN5MM6\":[\"Sync vault to cloud workspace\"],\"KNKCTb\":[\"Backlog\"],\"KOXB6D\":[\"Card actions for \",[\"0\"]],\"KPx1UV\":[\"Not found\"],\"KWR8Rz\":[\"Up to 10 fonts\"],\"KX491_\":[\"Markdown editing and reading.\"],\"K_F6pa\":[\"Saving…\"],\"Kd6eg7\":[\"Moving cards…\"],\"KeYrQ5\":[\"Remove your reaction\"],\"Kfl94N\":[\"Active and archived\"],\"KmydK6\":[\"Bold\"],\"KpnwJK\":[\"Delete \\\"\",[\"0\"],\"\\\"?\"],\"KqBY_x\":[\"No cards in this status\"],\"KvW1VO\":[\"Draw.io diagram\"],\"LHvIwl\":[\"Dismiss \",[\"0\"]],\"LQn6-8\":[\"Accept local\"],\"LtI9AS\":[\"Owner\"],\"M0aIbs\":[\"Target date must be on or after the start date.\"],\"M1RnFv\":[\"Expired\"],\"MHrjPM\":[\"Title\"],\"MRsDXp\":[\"JType will reuse the existing swimlane IDs and continue unfinished card updates.\"],\"MS48bT\":[\"Too many attempts. Request a new code.\"],\"MYx830\":[\"This empty swimlane will be removed from the board.\"],\"M_TIv1\":[\"Viewer\"],\"MeLVaU\":[\"Gantt\"],\"Mm72la\":[\"No comments yet\"],\"MmYpxT\":[\"Reply…\"],\"Mqqt55\":[\"Include tags\"],\"MsF_aB\":[\"Board configuration has invalid project metadata.\"],\"N2C89m\":[\"Reference\"],\"N2tLf0\":[\"Could not load activity.\"],\"N40H-G\":[\"All\"],\"NBdIgR\":[\"Comment\"],\"NHSMiO\":[\"Switch note\"],\"NYTPDY\":[\"Move cards and delete\"],\"NmPNJJ\":[\"Copy code\"],\"NoNwIX\":[\"Inactive\"],\"Nu4oKW\":[\"Description\"],\"NzE6nu\":[\"Check the destination and select complete text with resolvable links.\"],\"O6H89R\":[\"Resolved\"],\"ONWvwQ\":[\"Upload\"],\"OR4WQZ\":[\"+ Add sub-card\"],\"OWdNce\":[\"Next reference\"],\"OX2Neh\":[\"Inline code\"],\"OYHzN1\":[\"Tags\"],\"OfhWJH\":[\"Reset\"],\"OvoEq7\":[\"Member\"],\"P5cvAA\":[\"Status name\"],\"PUeYA1\":[\"Create editable swimlanes\"],\"PVNHB1\":[\"Unknown actor\"],\"PeXa8M\":[\"Mentioned @\",[\"0\"]],\"Pvpx7b\":[\"Paste a URL or path\"],\"Pwqkdw\":[\"Loading…\"],\"Q-Pe7U\":[\"Swimlane details for \",[\"0\"]],\"QBUIDQ\":[\"Open Markdown file\"],\"QD8opX\":[\"Board\"],\"QDEWii\":[\"Verified\"],\"QRhoJb\":[\"JType will create independent custom swimlanes from the current assignee columns. Card assignee values will stay unchanged.\"],\"QZjaOn\":[\"Saved views\"],\"Q_JvCn\":[\"This note changed. Refresh and select a result again.\"],\"QlsPZy\":[\"Write Mermaid syntax to see the diagram.\"],\"QmZYQP\":[\"Unresolve thread\"],\"QyioBP\":[\"Move up\"],\"RFQ1Yx\":[\"Restore this version\"],\"RKK_N_\":[\"Save and sync current edits first\"],\"RS0o7b\":[\"State\"],\"RbsNko\":[[\"cardCount\"],\" card(s) currently use this swimlane.\"],\"RlLl3G\":[\"Actions for \",[\"0\"]],\"RxzN1M\":[\"Enabled\"],\"S5Qbb1\":[\"comma, separated\"],\"SBTElJ\":[\"Searching…\"],\"SKWSnC\":[\"Set an email address in your profile first.\"],\"SKu4RP\":[\"Undo extraction\"],\"SYqbCV\":[\"Account and tools\"],\"SavliD\":[[\"danglingCount\"],\" card(s) refer to deleted swimlanes.\"],\"SlfejT\":[\"Error\"],\"T2CmsD\":[\"Insert formula block\"],\"TA4xJz\":[\"Assignee…\"],\"TXnokZ\":[\"Reminder due\"],\"TawCEZ\":[\"Shared by the editor and preview.\"],\"TdfEV7\":[\"Archived\"],\"Tm_FIx\":[\"Account changed. Saving paused. Copy your edits before reloading.\"],\"Tmhk4w\":[\"Rename current entry\"],\"TuGnkt\":[\"Monospace font\"],\"Tz0i8g\":[\"Settings\"],\"U0hizX\":[\"Swimlane color\"],\"U3pytU\":[\"Admin\"],\"UDb2YD\":[\"React\"],\"UOHrYa\":[\"Linked notes\"],\"UQOvxZ\":[\"Blank card\"],\"USzHtL\":[\"Toggle focus mode\"],\"UbRKMZ\":[\"Pending\"],\"Ubl2by\":[\"Move right\"],\"UhD68A\":[\"This link no longer matches your current email.\"],\"UouxNQ\":[\"Swimlanes: Assignee\"],\"V6ueY0\":[\"PDF zoom\"],\"VBTGXl\":[\"Unverified\"],\"VC7wT2\":[\"Note graph\"],\"VGIuFk\":[\"Run publish checks\"],\"VNa_N2\":[\"This file type can not be previewed yet.\"],\"VXh9CK\":[\"No due date\"],\"VbyRUy\":[\"Comments\"],\"Ve-C10\":[\"Swimlanes: Priority\"],\"Voo7YI\":[\"Board configuration must be a JSON object.\"],\"W8SArg\":[\"PlantUML diagram\"],\"WAjFYI\":[\"Start date\"],\"WEYdDv\":[\"Recommended\"],\"WGD1Al\":[\"Decrease\"],\"WOiMOd\":[\"Digit \",[\"0\"],\" of \",[\"length\"]],\"WSP6v1\":[\"Sort: Priority\"],\"WSbuWy\":[\"Missing swimlane\"],\"WepNJF\":[\"The original passage will become a link. Undo keeps the new file.\"],\"Wqh8xb\":[\"Line height\"],\"X03-eC\":[\"Please enter a value.\"],\"XJOV1Y\":[\"Activity\"],\"Xe1ILa\":[\"Text font\"],\"XicmhT\":[\"Due date\"],\"XklovM\":[\"Working…\"],\"Y8bR2a\":[\"Delete only the swimlane. Card references remain recoverable.\"],\"Y95oiW\":[\"Search unavailable. Refresh to retry.\"],\"YDa2KG\":[\"My cards\"],\"YFdnVT\":[\"Card state\"],\"YHjvGb\":[\"Status actions\"],\"YNYued\":[\"Status ID\"],\"YOWshY\":[[\"0\"],\"/\",[\"1\"]],\"Ya7bZl\":[\"Diagram error\"],\"Ybhgrk\":[\"Changed range from line \",[\"line\"]],\"YkOaeg\":[\"Cannot load history\"],\"Yp-Hi_\":[\"Open settings\"],\"YrlfLi\":[\"Searching aliases…\"],\"Yv_Ynx\":[\"Copy draft\"],\"Z2kuOm\":[\"Exit focus mode\"],\"Z3B4Bu\":[\"Close graph\"],\"Z801fH\":[\"Created card\"],\"ZH7TVS\":[\"Card title\"],\"ZjtgI-\":[\"Command palette\"],\"Zot9XS\":[\"No cards\"],\"ZqJduB\":[\"Use 1–160 characters for the workspace name.\"],\"ZzN-bB\":[\"No linked notes yet\"],\"_0G8xR\":[\"Reopened comment thread\"],\"_3O5R_\":[\"Request failed\"],\"_5CsXX\":[\"Done column\"],\"_BsotH\":[\"Save project\"],\"_DwR-n\":[\"Creating…\"],\"_EsjyQ\":[\"Use this\"],\"_TJomP\":[\"Move cards before deleting\"],\"_dqduX\":[\"Next page\"],\"_kpR4w\":[\"Reminder\"],\"_mR0q_\":[\"Local graph\"],\"_zI8pq\":[\"Sign in to see personal work\"],\"a6uhHr\":[\"Bold (Ctrl+B)\"],\"aAIQg2\":[\"Appearance\"],\"aGAOGP\":[\"New untitled document\"],\"aHKcKc\":[\"Previous page\"],\"aMEBsU\":[\"The verification link is invalid or expired.\"],\"aXFOuf\":[\"No activity yet\"],\"abUZlY\":[\"Add details...\"],\"aff9zA\":[\"Keep the text font in reading view.\"],\"agOeRN\":[\"Could not render this API specification.\"],\"agPptk\":[\"Medium\"],\"arhExE\":[\"Swimlane ID\"],\"awe7Et\":[\"No diagram content found in this file.\"],\"b1MkzY\":[\"Updated card\"],\"b4hVKD\":[\"Color columns\"],\"bFMfbd\":[\"Verify and repair cloud sync\"],\"bUNpV2\":[\"Duplicate swimlane ID \\\"\",[\"0\"],\"\\\". The first definition is used.\"],\"blS2t4\":[\"Sidebars, toolbars and settings only.\"],\"bsk2Jj\":[\"Build AI index\"],\"bwOqWD\":[[\"0\"],\" of \",[\"1\"],\" sub-cards done\"],\"by_svU\":[\"Keep cards in Unassigned\"],\"bzjBcL\":[\"Sub-cards\"],\"c-cNDn\":[\"Edits are written back to YAML frontmatter.\"],\"cI58PB\":[\"Extract to board card\"],\"cJ44lA\":[\"Unscheduled\"],\"cSev-j\":[\"Filters\"],\"cUt8yN\":[\"Changes save automatically.\"],\"c_uB_T\":[\"Note changed or unavailable. Reopen and retry.\"],\"cfaWH-\":[\"Add labels\"],\"clDl83\":[\"Invalid credentials\"],\"cnGeoo\":[\"Delete\"],\"cyGNva\":[\"Empty specification.\"],\"d-F6q9\":[\"Created\"],\"d5z6xQ\":[\"WIP limit \",[\"0\"]],\"dEgA5A\":[\"Cancel\"],\"dMtLDE\":[\"to\"],\"dNSJLT\":[\"Undo rename\"],\"dXoieq\":[\"Summary\"],\"ddrz1m\":[\"Overdue\"],\"dgAb2R\":[\"Add to selection\"],\"djfhG_\":[\"Code invalid or expired. Request a new code.\"],\"dsLT3m\":[\"Create card\"],\"e5bnvv\":[\"Serif\"],\"eVbsfp\":[\"Find a note or PDF\"],\"ecUA8p\":[\"Today\"],\"euc6Ns\":[\"Duplicate\"],\"f9jgd2\":[\"Table view\"],\"fEqHZq\":[\"Open sub-card\"],\"fFAIng\":[[\"0\",\"plural\",{\"one\":[\"#\",\" card\"],\"other\":[\"#\",\" cards\"]}]],\"fMPkxb\":[\"Show more\"],\"fOP7Wy\":[\"Additional information\"],\"fVlS4-\":[\"Swimlane\"],\"fYcKtB\":[\"Sort: Due\"],\"feWN2D\":[\"Extract to note\"],\"fvImQM\":[[\"0\"],\" selected\"],\"fw-TMi\":[\"Web\"],\"fwJCtS\":[\"Select a passage in the saved note body first\"],\"g64tSd\":[\"Delete current entry\"],\"g87L9j\":[\"Relations\"],\"g8JmSC\":[\"Next month\"],\"gANddk\":[\"Uploading…\"],\"gCdA0J\":[\"Bold selection\"],\"gLDJuJ\":[\"Untitled card\"],\"gMAF3u\":[\"Work scope\"],\"gWlA7i\":[\"Archived cards\"],\"gpGcIe\":[\"This board is read-only.\"],\"gzZWjO\":[\"No assigned values to convert.\"],\"h76AhK\":[\"Toggle edit and preview\"],\"h8DugX\":[\"Labels\"],\"hNmOZ7\":[\"Set priority\"],\"hYgDIe\":[\"Create\"],\"he3ygx\":[\"Copy\"],\"hh4sEG\":[\"Relates\"],\"hnK1gR\":[\"PDF document\"],\"hyVzII\":[\"Swimlanes\"],\"i4_LY_\":[\"Write\"],\"iROlQr\":[\"Card details\"],\"iSLA_r\":[\"Move left\"],\"iTylMl\":[\"Templates\"],\"ifwNVS\":[\"Save view\"],\"ij-Elv\":[\"Image preview\"],\"j3KdWn\":[\"System monospace\"],\"j6rqDi\":[\"Reset all to 100%\"],\"jKibyt\":[\"Reset zoom\"],\"jXsah0\":[\"Project settings\"],\"jZlrte\":[\"Color\"],\"jzy1b8\":[\"Make swimlanes editable\"],\"k4b5_X\":[\"edited\"],\"kKHEKf\":[\"Click the percentage in the status bar to open zoom settings.\"],\"kZlRKE\":[\"Mermaid source\"],\"klk7Go\":[\"Could not create card. Try again.\"],\"kmDANV\":[\"Bookmark heading\"],\"kryGs-\":[\"Card\"],\"lCF0wC\":[\"Refresh\"],\"lCu9N3\":[\"My Work and Inbox use your identity to find assigned cards, mentions and reminders.\"],\"lVfMQu\":[\"Previous day\"],\"l_UFPv\":[\"Properties\"],\"l_g7se\":[\"Resume conversion\"],\"lmfeLQ\":[\"Could not save this view on this device.\"],\"ltF1xa\":[\"Save merged result\"],\"lujQxb\":[\"Changed assignee\"],\"m16xKo\":[\"Add\"],\"mY6cF_\":[\"Toggle favorite\"],\"mYGY3B\":[\"Date\"],\"mZyVYU\":[\"Editor and preview. Keyboard changes last until you switch documents.\"],\"n25Lml\":[\"Depth\"],\"nGY21J\":[\"All notes\"],\"nH2D2X\":[\"Refresh results\"],\"nNGN_D\":[\"Custom swimlanes\"],\"nTWWCZ\":[\"Low\"],\"nabda1\":[\"Delete card\"],\"ndd33D\":[\"Could not decompress the diagram data.\"],\"nfhh60\":[\"Make priority swimlanes editable?\"],\"njJFtc\":[\"Delete comment\"],\"ntiMEf\":[\"Could not load comments.\"],\"nvycQE\":[\"No saved versions yet\"],\"o8va6N\":[\"Restored\"],\"oPwQt4\":[\"Custom fields\"],\"oSrEf7\":[\"Previous note\"],\"oVypmZ\":[\"Connection failed. Check your network and try again.\"],\"obId50\":[\"Filters, \",[\"activeCount\"],\" active\"],\"oesHMm\":[\"Work is blocked\"],\"ojKCLU\":[\"Assignee\"],\"p0Iq25\":[\"Insert link\"],\"p9yTeb\":[\"Sort: Title\"],\"pCHXz0\":[\"Remove saved view\"],\"pCvwj3\":[\"No new font to add\"],\"pKKcSl\":[\"Show resolved thread\"],\"pKxJpM\":[\"Outside timeline\"],\"pKztsX\":[\"Open in full editor\"],\"pQ0qFh\":[\"Check the YAML header in the Markdown source before editing properties.\"],\"pdVZUg\":[\"WIP \",[\"0\"]],\"pip_Rq\":[\"Manage custom swimlanes\"],\"pnrmSP\":[\"New card\"],\"pwN6Ae\":[\"Collapse column\"],\"pxFAp_\":[\"Increase\"],\"pzutoc\":[\"Italic\"],\"q4BgpM\":[\"Markdown zoom\"],\"q4qbcx\":[\"Note preview\"],\"qjtdW-\":[\"No scheduled cards yet\"],\"r6ncaO\":[\"Close tab\"],\"r9BHFa\":[\"Currently \",[\"0\"],\"% for this document. The control sets the default.\"],\"rF8SEQ\":[\"Edit comment\"],\"rFUo8o\":[\"Card view\"],\"rT-mCe\":[\"Remove filter: \",[\"0\"]],\"rdUucN\":[\"Preview\"],\"rfI3Fa\":[\"Could not create sub-card. Try again.\"],\"rn2_2V\":[\"Remove filter\"],\"rrxmE5\":[\"Code blocks, inline code and source text.\"],\"rvpMpc\":[\"Manage statuses\"],\"s8QaQC\":[\"Vertical columns for this board. Names can change; cards stay mapped by swimlane ID.\"],\"sBe1e-\":[\"My work\"],\"sCzmvQ\":[\"cards\"],\"sI9Nyw\":[\"Text, tag or property\"],\"sJK6pq\":[\"Permission denied\"],\"sMrYYQ\":[\"Show editor\"],\"sPHzr3\":[\"Deleted comment\"],\"sQpDn6\":[\"Exit fullscreen\"],\"sXh42F\":[\"Empty document\"],\"sk7WH8\":[\"Next note\"],\"sujToP\":[\"Parent\"],\"swsPIh\":[\"Create new document\"],\"sxkWRg\":[\"Advanced\"],\"szyaU9\":[\"Request a login code first.\"],\"t-_Dpx\":[\"Find or enter a font\"],\"t5Pdeu\":[\"Cards assigned to you across this project appear here.\"],\"tEQUBk\":[\"Version history\"],\"tF-_sn\":[[\"cardCount\",\"plural\",{\"one\":[\"#\",\" card\"],\"other\":[\"#\",\" cards\"]}]],\"tK2x9T\":[\"⚠ \",[\"0\"],\" Conflict\",[\"1\"],\" to Resolve\"],\"tMuUgT\":[\"Copy version\"],\"tOlvhk\":[\"Unsaved draft from another revision\"],\"tR1uEq\":[\"Loading comments\"],\"tXkhj_\":[\"Start\"],\"t_YqKh\":[\"Remove\"],\"tfDRzk\":[\"Save\"],\"tvNblr\":[\"Open or create Document\"],\"uAP6ov\":[\"Delete swimlane\"],\"uAQUqI\":[\"Status\"],\"uBAxNB\":[\"Editor\"],\"uWPalN\":[\"Duplicate swimlane name \\\"\",[\"0\"],\"\\\". Names should be unique.\"],\"uyJsf6\":[\"About\"],\"vAIJhD\":[\"Open daily note\"],\"vDFCs9\":[\"Remove from selection\"],\"vJvZPY\":[\"Assignee: \",[\"0\"]],\"vMTOsC\":[\"Make assignee swimlanes editable?\"],\"vXIe7J\":[\"Language\"],\"vXg9Ww\":[\"Name this view\"],\"vfYjJ_\":[\"Copy failed.\"],\"vmswil\":[\"Insert or format table\"],\"vqKqLc\":[\"Fonts are tried in order, then the preset. Missing fonts are skipped.\"],\"vvTn7f\":[\"Insert Mermaid diagram\"],\"vv_eCO\":[\"Preferences could not be saved on this device.\"],\"w7E-FA\":[\"Unsafe link blocked: \",[\"url\"]],\"wA6_17\":[\"Empty diagram.\"],\"w_Sphq\":[\"Attachments\"],\"wf6Djn\":[\"Italic (Ctrl+I)\"],\"woaefe\":[\"System default\"],\"wsMhJM\":[\"Show current zoom\"],\"wtw-au\":[\"Set as done column\"],\"wveszt\":[\"Export static site\"],\"wwu18a\":[\"Icon\"],\"x52RAh\":[\"Blocked by \",[\"blockedCount\"],\" unfinished card(s)\"],\"xDsmP9\":[\"Agenda\"],\"xHe_7h\":[\"Dependencies\"],\"xUOPoQ\":[\"Used by\"],\"xiwpRm\":[\"Quick switcher\"],\"xlx8P0\":[\"Link suggestions\"],\"xt1ty_\":[\"Project key\"],\"y1eoq1\":[\"Copy link\"],\"y6eMap\":[\"Choose a link destination\"],\"yEbJGs\":[\"+ Add field\"],\"yH8QUh\":[\"Open notes\"],\"yKu_3Y\":[\"Restore\"],\"yKxlGT\":[\"Create a board first\"],\"yVY1QC\":[\"Recovery storage is full or unavailable. Save before leaving this note.\"],\"yWup0j\":[\"Sign in again to continue.\"],\"yXjcFl\":[\"Edited comment\"],\"yYALcc\":[\"Previous reference\"],\"yYxB17\":[\"Clear all\"],\"yZ1FyC\":[\"Close reference\"],\"ybGQtY\":[\"← Back to list\"],\"ynYwHn\":[\"Focus mode\"],\"yp6eeC\":[\"Added comment\"],\"ytfMNZ\":[\"Invalid verification code\"],\"yx_fMc\":[\"High\"],\"yyGEQZ\":[\"Undo task change\"],\"yz7wBu\":[\"Close\"],\"yzF66j\":[\"Link\"],\"z68Wjp\":[\"Back to previous card\"],\"zGKDI3\":[\"Edit this value in the Markdown source.\"],\"zOc0vf\":[\"No icon\"],\"zYCHDe\":[\"Could not parse the diagram XML.\"],\"zga9sT\":[\"OK\"]}"),
	zh: JSON.parse("{\"--lIxB\":[\"被阻塞于\"],\"-0gKc0\":[\"正在加载动态\"],\"-3Qbcm\":[\"优先级：\",[\"0\"]],\"-AW71f\":[\"解决了评论讨论\"],\"-K-BJw\":[\"字体顺序\"],\"-MNaMX\":[\"提及了成员\"],\"-MSCj5\":[\"参考文档正文\"],\"-X4ual\":[\"无优先级\"],\"-b7T3G\":[\"更新\"],\"-eTfgY\":[\"泳道详情\"],\"-yFTkm\":[\"里程碑\"],\"-yOx8u\":[\"正在保存更改…\"],\"02N8r0\":[\"筛选卡片\"],\"0gvHNl\":[\"状态定义卡片工作流。可自由重命名或排序；卡片始终通过状态 ID 保持映射。\"],\"0hqjgT\":[\"保存当前文件\"],\"0mKtaD\":[\"这是一段 Markdown 笔记。\"],\"0zpgxV\":[\"选项\"],\"151wvk\":[\"显示侧栏\"],\"1718Q-\":[\"问题\"],\"1DahsC\":[\"搜索设置\"],\"1QfxQT\":[\"忽略\"],\"1YABGm\":[\"链接 (Ctrl+K)\"],\"1hKEom\":[\"优先级\"],\"1iShX0\":[\"今天到期\"],\"1lWHP7\":[\"不安全\"],\"1nHvcj\":[\"从已有笔记创建视图\"],\"1nUGn5\":[\"添加状态\"],\"1xwZj_\":[\"上个月\"],\"23yqV0\":[\"显示受影响的卡片\"],\"28IjHv\":[\"归档状态\"],\"2BPVq8\":[\"重新排序 \",[\"0\"]],\"2lSI2p\":[\"将所选文字设为斜体\"],\"2wxgft\":[\"重命名\"],\"32TndD\":[\"被阻塞\"],\"38WIzb\":[\"关闭搜索\"],\"3CIp19\":[\"未来 7 天\"],\"3CtQL6\":[\"选择另一个泳道，然后先更新卡片。\"],\"3ESfuy\":[\"添加描述…\"],\"3Ib6FN\":[\"下移\"],\"3SETeK\":[\"你已处理完毕。新的提及、提醒、到期工作和阻塞项会显示在这里。\"],\"3aeN7X\":[\"全库\"],\"3cUooX\":[\"看板配置缺少有效的 ID。\"],\"3dmm5B\":[\"按 ⌘/Ctrl + Enter 创建\"],\"3qkggm\":[\"全屏\"],\"3stxan\":[\"编辑时使用等宽字体\"],\"3vX3ov\":[\"打开命令面板\"],\"4NY8B5\":[\"将创建的泳道\"],\"4TVVsS\":[\"没有匹配项\"],\"4VUKt1\":[\"每日笔记\"],\"4WPwlg\":[\"归档了卡片\"],\"4XkFnD\":[\"快速打开\"],\"4gdyen\":[\"本地（我的）\"],\"4hJhzz\":[\"表格\"],\"4qxltF\":[\"历史版本\"],\"4vd-Kd\":[\"JType 将根据当前优先级列创建独立的自定义泳道。卡片的优先级值保持不变。\"],\"54sFiP\":[\"flowchart TD\\n  A[开始] --> B[结束]\"],\"5Cawxq\":[\"泳道：自定义\"],\"5OrUX9\":[\"看板视图\"],\"5Oy0YM\":[\"标签：\",[\"0\"]],\"5Q_DQ6\":[\"行内代码\"],\"5Qd1eo\":[\"切换预览模式\"],\"5WYZKZ\":[\"搜索结果\"],\"5nNdrW\":[\"无法保存更改。\"],\"5ptOXn\":[\"无法保存项目设置。\"],\"5tQWiI\":[\"后一天\"],\"66g_UW\":[\"折叠已解决话题\"],\"6NTaEA\":[\"请更换 Markdown 文件路径\"],\"6SsZux\":[\"只影响 PDF 阅读器。\"],\"6V3Ea3\":[\"已复制\"],\"6YtxFj\":[\"名称\"],\"6_Ns5U\":[\"删除了卡片\"],\"6buwPb\":[\"看板设置\"],\"6gRgw8\":[\"重试\"],\"77Emn0\":[\"快捷键\"],\"79Yvzu\":[\"泳道名称\"],\"7Bj3x9\":[\"失败\"],\"7JA4uP\":[\"项目标识最多 32 个字符。\"],\"7PzzBU\":[\"用户\"],\"7SUoE7\":[\"看板配置必须包含列，列的 key 和 name 必须为字符串。\"],\"7VpPHA\":[\"确认\"],\"7dA6V6\":[\"暂无分配给你的工作\"],\"7dZyQU\":[\"原泳道已不存在\"],\"7pBic4\":[\"显示 \",[\"visibleCount\"],\"/\",[\"totalCount\"],\" 张卡片\"],\"7r6sCa\":[\"正文字号\"],\"7s3WlU\":[\"阻塞\"],\"7x7iF2\":[\"试试筛选条件\"],\"7z2Od5\":[\"更改了标签\"],\"81vj6P\":[\"恢复原文段落，并保留新文件。\"],\"83UpSd\":[\"用于侧栏、菜单和设置窗口。\"],\"8AbRER\":[\"设置截止日期\"],\"8Ou0p0\":[\"处匹配\"],\"8PifYj\":[\"Mermaid 图表\"],\"8XRIY6\":[\"输入 Markdown 内容后即可在这里预览。\"],\"8cwUrg\":[\"恢复了卡片\"],\"8enUYo\":[\"设置状态\"],\"8hSn0h\":[\"结果（可编辑）\"],\"8lE269\":[\"排序:手动\"],\"8vwDbf\":[\"项目时间线\"],\"9H1zVJ\":[\"已签发\"],\"9NJWgv\":[\"反向链接\"],\"9OEgyT\":[\"添加回应\"],\"9OH3W0\":[\"解决话题\"],\"9YTdO7\":[\"被阻塞的卡片\"],\"9gxam6\":[\"无法渲染此 Draw.io 图表。\"],\"9m06lw\":[\"全文搜索\"],\"9sj0G8\":[\"复制失败\"],\"9vwn8X\":[\"无法打开参考文档\"],\"AC9Gkf\":[\"展开列\"],\"ACjxWW\":[\"缩放\"],\"AL_kTn\":[\"例如 JT\"],\"ANe5kn\":[\"正在更新卡片…\"],\"AS5WO9\":[\"无法渲染此 PDF。\"],\"ASPlZ6\":[\"目标日期\"],\"AWOSPo\":[\"放大\"],\"AX5VGd\":[\"插入任务列表\"],\"A_X9M1\":[\"更改了状态\"],\"AbNeva\":[\"搜索命令\"],\"AcnTuz\":[\"此邮箱已被使用\"],\"AjVXBS\":[\"日历\"],\"AmiJYR\":[\"添加关联\"],\"B2LnGC\":[\"重置链接无效或已过期。\"],\"B495Gs\":[\"归档\"],\"B5TUF-\":[\"优先级…\"],\"BBUDfW\":[\"紧急\"],\"BBqGS9\":[\"桌面端\"],\"BC3Pra\":[\"这个项目希望推动什么结果？\"],\"BOW1wg\":[\"在旁边打开\"],\"BUb5z8\":[\"界面字体\"],\"BfMZ7w\":[\"接受云端\"],\"BfZAc7\":[\"密码至少需要 6 个字符\"],\"BiWlsk\":[\"状态…\"],\"Bkuvz9\":[\"设置负责人\"],\"Bm7mjL\":[\"与当前内容一致\"],\"BnmEvM\":[\"存为模板\"],\"BryYJR\":[\"丢弃草稿\"],\"C-4qXy\":[\"日记目录\"],\"C6-ZRl\":[\"某人\"],\"C9QU8S\":[\"显示或隐藏文档信息\"],\"CQ_dDx\":[\"泳道：状态\"],\"CXTDT_\":[\"继续泳道转换？\"],\"CdL7Vl\":[\"更改了依赖关系\"],\"CdZ3-n\":[\"父卡片\"],\"Cism28\":[\"在文档旁显示文件树。\"],\"Cx7myC\":[\"清除截止日期\"],\"CxcMyt\":[\"已将 \",[\"0\"],\" 移到第 \",[\"1\"],\" 位，共 \",[\"2\"],\" 项。\"],\"D-NlUC\":[\"系统\"],\"DB8zMK\":[\"应用\"],\"DD5Nk7\":[\"项目简介最多 280 个字符。\"],\"DGEEOQ\":[\"泳道操作\"],\"DPfwMq\":[\"完成\"],\"DXbQMt\":[\"相关卡片\"],\"Db4W3_\":[\"状态\"],\"Dl-U0k\":[\"跟随界面\"],\"DzV-rD\":[\"名称已存在，请换一个。\"],\"EWPtMO\":[\"代码\"],\"E_QGRL\":[\"已禁用\"],\"EbMPZJ\":[\"未分配\"],\"EqJ3cU\":[\"新建日记模板\"],\"Evdel1\":[\"更改了计划日期\"],\"F6pfE9\":[\"活跃\"],\"FBIuPX\":[\"清除选择\"],\"FO-dPt\":[\"暂时无法检索别名，请按文件名查找。\"],\"Fc_6xp\":[\"搜索笔记内容\"],\"FjkaiT\":[\"缩小\"],\"G1HIB0\":[\"无法打开这一天，请检查目录和权限。\"],\"G4qrLy\":[\"取消完成列\"],\"G7cMuO\":[\"HTML 预览\"],\"GKu3m4\":[\"暂无标签\"],\"GNoXOd\":[\"复制泳道 ID\"],\"GQRI8f\":[\"已保存的笔记有变动。放弃此草稿前请复制需要保留的内容。\"],\"GfnKOF\":[\"界面\"],\"GnVbZQ\":[\"无法打开笔记，请检查未保存的更改。\"],\"Gp4Yi6\":[\"收件箱\"],\"Gpfctt\":[\"截止日期\"],\"GpiKXi\":[\"筛选路径\"],\"Gpw0dJ\":[\"收件箱已清空\"],\"GzWbhm\":[\"打开缩放设置\"],\"H-4oh7\":[\"篇笔记\"],\"HL2KKl\":[\"找不到匹配的设置。\"],\"HTKRVa\":[\"请勿关闭此对话框。\"],\"HX7utX\":[\"由所有看板视图共享的轻量项目计划信息。\"],\"H_SQFv\":[\"无颜色\"],\"HajiZl\":[\"月\"],\"HlcmTv\":[\"目标名称\"],\"HrmW6B\":[\"添加评论…（支持 Markdown）\"],\"I0oBSl\":[\"字体\"],\"I6SWEy\":[\"分栏\"],\"ICip_B\":[\"云端（远程）\"],\"IY8CIR\":[\"显示参考文档\"],\"Ik60OC\":[\"在编辑器中打开\"],\"ImOQa9\":[\"回复\"],\"IuQG_E\":[\"用户名应为 3 至 80 个字符，只能使用英文字母、数字、连字符和下划线。\"],\"Iw6WJa\":[\"设置 WIP 限制\"],\"IziKKc\":[\"在文档中查找\"],\"J2eKUI\":[\"文件\"],\"JKsLFA\":[\"支持 Markdown\"],\"JM5a7U\":[\"搜索快捷键\"],\"JPB7_s\":[\"泳道映射缺失的卡片\"],\"JTYvAw\":[\"搜索卡片\"],\"JVd6B9\":[\"界面缩放\"],\"JZAAUD\":[\"看板配置中的泳道迁移无效。\"],\"K-pfve\":[\"打开库文件夹\"],\"K1JdNl\":[\"用户名已存在\"],\"KAlhe_\":[\"卡片更新未能持久化，转换已停止。请刷新后重试。\"],\"KCszT6\":[\"添加泳道\"],\"KFiYGY\":[\"更改颜色\"],\"KGi3u9\":[\"拖动以重新排序\"],\"KN5MM6\":[\"同步库到云工作区\"],\"KNKCTb\":[\"待办列表\"],\"KOXB6D\":[[\"0\"],\" 的卡片操作\"],\"KPx1UV\":[\"未找到\"],\"KWR8Rz\":[\"最多添加 10 种字体\"],\"KX491_\":[\"用于 Markdown 编辑和预览。\"],\"K_F6pa\":[\"保存中…\"],\"Kd6eg7\":[\"正在移动卡片…\"],\"KeYrQ5\":[\"撤回你的回应\"],\"Kfl94N\":[\"活跃与已归档\"],\"KmydK6\":[\"粗体\"],\"KpnwJK\":[\"删除“\",[\"0\"],\"”？\"],\"KqBY_x\":[\"此状态下没有卡片\"],\"KvW1VO\":[\"Draw.io 图表\"],\"LHvIwl\":[\"忽略“\",[\"0\"],\"”\"],\"LQn6-8\":[\"接受本地\"],\"LtI9AS\":[\"所有者\"],\"M0aIbs\":[\"目标日期必须不早于开始日期。\"],\"M1RnFv\":[\"已过期\"],\"MHrjPM\":[\"标题\"],\"MRsDXp\":[\"JType 将复用现有泳道 ID，并继续尚未完成的卡片更新。\"],\"MS48bT\":[\"尝试次数过多，请重新获取验证码。\"],\"MYx830\":[\"此空泳道将从看板中移除。\"],\"M_TIv1\":[\"查看者\"],\"MeLVaU\":[\"甘特图\"],\"Mm72la\":[\"暂无评论\"],\"MmYpxT\":[\"回复…\"],\"Mqqt55\":[\"显示标签\"],\"MsF_aB\":[\"看板配置中的项目元数据无效。\"],\"N2C89m\":[\"参考文档\"],\"N2tLf0\":[\"无法加载动态。\"],\"N40H-G\":[\"全部\"],\"NBdIgR\":[\"评论\"],\"NHSMiO\":[\"切换笔记\"],\"NYTPDY\":[\"移动卡片并删除\"],\"NmPNJJ\":[\"复制代码\"],\"NoNwIX\":[\"未激活\"],\"Nu4oKW\":[\"描述\"],\"NzE6nu\":[\"请检查目标路径，选择包含完整、有效链接的正文。\"],\"O6H89R\":[\"已解决\"],\"ONWvwQ\":[\"上传\"],\"OR4WQZ\":[\"+ 添加子卡片\"],\"OWdNce\":[\"下一份参考文档\"],\"OX2Neh\":[\"行内代码\"],\"OYHzN1\":[\"标签\"],\"OfhWJH\":[\"恢复默认值\"],\"OvoEq7\":[\"成员\"],\"P5cvAA\":[\"状态名称\"],\"PUeYA1\":[\"创建可编辑泳道\"],\"PVNHB1\":[\"未知操作者\"],\"PeXa8M\":[\"提及了 @\",[\"0\"]],\"Pvpx7b\":[\"粘贴 URL 或路径\"],\"Pwqkdw\":[\"正在加载…\"],\"Q-Pe7U\":[[\"0\"],\" 的泳道详情\"],\"QBUIDQ\":[\"打开 Markdown 文件\"],\"QD8opX\":[\"看板\"],\"QDEWii\":[\"已验证\"],\"QRhoJb\":[\"JType 将根据当前负责人列创建独立的自定义泳道。卡片的负责人值保持不变。\"],\"QZjaOn\":[\"已保存的视图\"],\"Q_JvCn\":[\"笔记内容有变化，请刷新后重新选择。\"],\"QlsPZy\":[\"输入 Mermaid 语法以查看图表。\"],\"QmZYQP\":[\"取消解决\"],\"QyioBP\":[\"上移\"],\"RFQ1Yx\":[\"恢复此版本\"],\"RKK_N_\":[\"请先保存并同步当前更改\"],\"RS0o7b\":[\"状态\"],\"RbsNko\":[\"当前有 \",[\"cardCount\"],\" 张卡片使用此泳道。\"],\"RlLl3G\":[[\"0\"],\" 的操作\"],\"RxzN1M\":[\"已启用\"],\"S5Qbb1\":[\"用逗号分隔\"],\"SBTElJ\":[\"正在搜索…\"],\"SKWSnC\":[\"请先在个人资料中设置邮箱。\"],\"SKu4RP\":[\"撤销提取\"],\"SYqbCV\":[\"账户与工具\"],\"SavliD\":[\"有 \",[\"danglingCount\"],\" 张卡片引用了已删除的泳道。\"],\"SlfejT\":[\"错误\"],\"T2CmsD\":[\"插入公式块\"],\"TA4xJz\":[\"负责人…\"],\"TXnokZ\":[\"提醒到期\"],\"TawCEZ\":[\"编辑和预览使用相同的设置。\"],\"TdfEV7\":[\"归档\"],\"Tm_FIx\":[\"账号已切换，保存已暂停。请先复制编辑内容，再刷新页面。\"],\"Tmhk4w\":[\"重命名当前文件\"],\"TuGnkt\":[\"等宽字体\"],\"Tz0i8g\":[\"设置\"],\"U0hizX\":[\"泳道颜色\"],\"U3pytU\":[\"管理\"],\"UDb2YD\":[\"回应\"],\"UOHrYa\":[\"关联笔记\"],\"UQOvxZ\":[\"空白卡片\"],\"USzHtL\":[\"切换专注模式\"],\"UbRKMZ\":[\"待处理\"],\"Ubl2by\":[\"右移\"],\"UhD68A\":[\"此链接与你当前的邮箱不匹配。\"],\"UouxNQ\":[\"泳道：负责人\"],\"V6ueY0\":[\"PDF 缩放\"],\"VBTGXl\":[\"未验证\"],\"VC7wT2\":[\"关系图\"],\"VGIuFk\":[\"检查发布条件\"],\"VNa_N2\":[\"暂不支持预览此文件类型。\"],\"VXh9CK\":[\"无截止日期\"],\"VbyRUy\":[\"评论\"],\"Ve-C10\":[\"泳道：优先级\"],\"Voo7YI\":[\"看板配置必须为 JSON 对象。\"],\"W8SArg\":[\"PlantUML 图表\"],\"WAjFYI\":[\"开始日期\"],\"WEYdDv\":[\"推荐\"],\"WGD1Al\":[\"减小\"],\"WOiMOd\":[\"第 \",[\"0\"],\" 位，共 \",[\"length\"],\" 位\"],\"WSP6v1\":[\"排序:优先级\"],\"WSbuWy\":[\"泳道缺失\"],\"WepNJF\":[\"原段落将替换为链接，撤销时保留新文件。\"],\"Wqh8xb\":[\"正文行高\"],\"X03-eC\":[\"请输入内容。\"],\"XJOV1Y\":[\"活动\"],\"Xe1ILa\":[\"正文字体\"],\"XicmhT\":[\"截止日期\"],\"XklovM\":[\"正在处理…\"],\"Y8bR2a\":[\"仅删除泳道。卡片引用仍可恢复。\"],\"Y95oiW\":[\"搜索暂不可用，请刷新重试。\"],\"YDa2KG\":[\"我的卡片\"],\"YFdnVT\":[\"卡片状态\"],\"YHjvGb\":[\"状态操作\"],\"YNYued\":[\"状态 ID\"],\"YOWshY\":[[\"0\"],\"/\",[\"1\"]],\"Ya7bZl\":[\"图表错误\"],\"Ybhgrk\":[\"从第 \",[\"line\"],\" 行起的变化\"],\"YkOaeg\":[\"无法读取版本历史\"],\"Yp-Hi_\":[\"打开设置\"],\"YrlfLi\":[\"正在查找别名…\"],\"Yv_Ynx\":[\"复制草稿\"],\"Z2kuOm\":[\"退出专注模式\"],\"Z3B4Bu\":[\"关闭关系图\"],\"Z801fH\":[\"创建了卡片\"],\"ZH7TVS\":[\"卡片标题\"],\"ZjtgI-\":[\"命令面板\"],\"Zot9XS\":[\"暂无卡片\"],\"ZqJduB\":[\"工作区名称应为 1 至 160 个字符。\"],\"ZzN-bB\":[\"还没有关联笔记\"],\"_0G8xR\":[\"重新打开了评论讨论\"],\"_3O5R_\":[\"请求失败\"],\"_5CsXX\":[\"完成列\"],\"_BsotH\":[\"保存项目\"],\"_DwR-n\":[\"创建中…\"],\"_EsjyQ\":[\"使用此版本\"],\"_TJomP\":[\"删除前移动卡片\"],\"_dqduX\":[\"下一页\"],\"_kpR4w\":[\"提醒\"],\"_mR0q_\":[\"局部关系图\"],\"_zI8pq\":[\"登录后查看个人工作\"],\"a6uhHr\":[\"粗体 (Ctrl+B)\"],\"aAIQg2\":[\"外观\"],\"aGAOGP\":[\"新建无标题文档\"],\"aHKcKc\":[\"上一页\"],\"aMEBsU\":[\"验证链接无效或已过期。\"],\"aXFOuf\":[\"暂无动态\"],\"abUZlY\":[\"添加详情...\"],\"aff9zA\":[\"预览仍使用正文字体。\"],\"agOeRN\":[\"无法渲染此 API 规范。\"],\"agPptk\":[\"中\"],\"arhExE\":[\"泳道 ID\"],\"awe7Et\":[\"此文件中没有图表内容。\"],\"b1MkzY\":[\"更新了卡片\"],\"b4hVKD\":[\"彩色列\"],\"bFMfbd\":[\"检查并修复云同步\"],\"bUNpV2\":[\"泳道 ID“\",[\"0\"],\"”重复。将使用第一个定义。\"],\"blS2t4\":[\"单独调整侧栏、工具栏和设置窗口。\"],\"bsk2Jj\":[\"建立 AI 索引\"],\"bwOqWD\":[[\"1\"],\" 张子卡中已完成 \",[\"0\"],\" 张\"],\"by_svU\":[\"将卡片保留在未分配\"],\"bzjBcL\":[\"子卡片\"],\"c-cNDn\":[\"编辑内容将写回 YAML 头部。\"],\"cI58PB\":[\"转为看板卡片\"],\"cJ44lA\":[\"未排期\"],\"cSev-j\":[\"筛选\"],\"cUt8yN\":[\"更改会自动保存。\"],\"c_uB_T\":[\"笔记已更改或不可用，请重新打开后再试。\"],\"cfaWH-\":[\"添加标签\"],\"clDl83\":[\"用户名或密码错误\"],\"cnGeoo\":[\"删除\"],\"cyGNva\":[\"接口定义为空。\"],\"d-F6q9\":[\"创建\"],\"d5z6xQ\":[\"WIP 限制 \",[\"0\"]],\"dEgA5A\":[\"取消\"],\"dMtLDE\":[\"至\"],\"dNSJLT\":[\"撤回重命名\"],\"dXoieq\":[\"简介\"],\"ddrz1m\":[\"已逾期\"],\"dgAb2R\":[\"加入选择\"],\"djfhG_\":[\"验证码无效或已过期，请重新获取。\"],\"dsLT3m\":[\"创建卡片\"],\"e5bnvv\":[\"宋体\"],\"eVbsfp\":[\"查找笔记或 PDF\"],\"ecUA8p\":[\"今天\"],\"euc6Ns\":[\"复制卡片\"],\"f9jgd2\":[\"表格视图\"],\"fEqHZq\":[\"打开子卡片\"],\"fFAIng\":[[\"0\",\"plural\",{\"one\":[\"#\",\" 张卡片\"],\"other\":[\"#\",\" 张卡片\"]}]],\"fMPkxb\":[\"显示更多\"],\"fOP7Wy\":[\"附加信息\"],\"fVlS4-\":[\"泳道\"],\"fYcKtB\":[\"排序:截止\"],\"feWN2D\":[\"转为笔记\"],\"fvImQM\":[\"已选择 \",[\"0\"],\" 项\"],\"fw-TMi\":[\"网页端\"],\"fwJCtS\":[\"请先在已保存的笔记正文中选择一段文字\"],\"g64tSd\":[\"删除当前文件\"],\"g87L9j\":[\"关联\"],\"g8JmSC\":[\"下个月\"],\"gANddk\":[\"上传中…\"],\"gCdA0J\":[\"加粗所选文字\"],\"gLDJuJ\":[\"未命名卡片\"],\"gMAF3u\":[\"工作范围\"],\"gWlA7i\":[\"已归档卡片\"],\"gpGcIe\":[\"此看板为只读。\"],\"gzZWjO\":[\"没有可转换的已分配值。\"],\"h76AhK\":[\"切换分栏编辑和预览\"],\"h8DugX\":[\"标签\"],\"hNmOZ7\":[\"设置优先级\"],\"hYgDIe\":[\"新建\"],\"he3ygx\":[\"复制\"],\"hh4sEG\":[\"相关\"],\"hnK1gR\":[\"PDF 文档\"],\"hyVzII\":[\"泳道\"],\"i4_LY_\":[\"写作\"],\"iROlQr\":[\"卡片详情\"],\"iSLA_r\":[\"左移\"],\"iTylMl\":[\"模板\"],\"ifwNVS\":[\"保存视图\"],\"ij-Elv\":[\"图片预览\"],\"j3KdWn\":[\"系统等宽\"],\"j6rqDi\":[\"全部恢复 100%\"],\"jKibyt\":[\"重置缩放\"],\"jXsah0\":[\"项目设置\"],\"jZlrte\":[\"颜色\"],\"jzy1b8\":[\"将泳道转为可编辑\"],\"k4b5_X\":[\"已编辑\"],\"kKHEKf\":[\"点击状态栏中的百分比，打开缩放设置。\"],\"kZlRKE\":[\"Mermaid 源码\"],\"klk7Go\":[\"无法创建卡片，请重试。\"],\"kmDANV\":[\"收藏章节\"],\"kryGs-\":[\"卡片\"],\"lCF0wC\":[\"刷新\"],\"lCu9N3\":[\"我的工作和收件箱会根据你的身份查找分配给你的卡片、提及和提醒。\"],\"lVfMQu\":[\"前一天\"],\"l_UFPv\":[\"属性\"],\"l_g7se\":[\"继续转换\"],\"lmfeLQ\":[\"无法在本设备保存此视图。\"],\"ltF1xa\":[\"保存合并结果\"],\"lujQxb\":[\"更改了负责人\"],\"m16xKo\":[\"添加\"],\"mY6cF_\":[\"切换收藏\"],\"mYGY3B\":[\"日期\"],\"mZyVYU\":[\"编辑与预览同步缩放。快捷键调整仅对当前文档生效。\"],\"n25Lml\":[\"深度\"],\"nGY21J\":[\"所有笔记\"],\"nH2D2X\":[\"刷新结果\"],\"nNGN_D\":[\"自定义泳道\"],\"nTWWCZ\":[\"低\"],\"nabda1\":[\"删除卡片\"],\"ndd33D\":[\"无法解压图表数据。\"],\"nfhh60\":[\"将优先级泳道转为可编辑？\"],\"njJFtc\":[\"删除评论\"],\"ntiMEf\":[\"无法加载评论。\"],\"nvycQE\":[\"暂无历史版本\"],\"o8va6N\":[\"恢复\"],\"oPwQt4\":[\"自定义字段\"],\"oSrEf7\":[\"上一篇笔记\"],\"oVypmZ\":[\"连接失败，请检查网络后重试。\"],\"obId50\":[\"筛选，已启用 \",[\"activeCount\"],\" 项\"],\"oesHMm\":[\"工作受阻\"],\"ojKCLU\":[\"负责人\"],\"p0Iq25\":[\"插入链接\"],\"p9yTeb\":[\"排序:标题\"],\"pCHXz0\":[\"移除已保存的视图\"],\"pCvwj3\":[\"名称已添加或不可用\"],\"pKKcSl\":[\"显示已解决话题\"],\"pKxJpM\":[\"时间范围外\"],\"pKztsX\":[\"在完整编辑器中打开\"],\"pQ0qFh\":[\"请先在 Markdown 源码中检查 YAML 头部，再编辑属性。\"],\"pdVZUg\":[\"在制品 \",[\"0\"]],\"pip_Rq\":[\"管理自定义泳道\"],\"pnrmSP\":[\"新建卡片\"],\"pwN6Ae\":[\"折叠列\"],\"pxFAp_\":[\"增大\"],\"pzutoc\":[\"斜体\"],\"q4BgpM\":[\"Markdown 缩放\"],\"q4qbcx\":[\"笔记预览\"],\"qjtdW-\":[\"暂无已排期卡片\"],\"r6ncaO\":[\"关闭标签页\"],\"r9BHFa\":[\"当前文档临时缩放为 \",[\"0\"],\"%，此处调整默认值。\"],\"rF8SEQ\":[\"编辑评论\"],\"rFUo8o\":[\"卡片视图\"],\"rT-mCe\":[\"移除筛选：\",[\"0\"]],\"rdUucN\":[\"预览\"],\"rfI3Fa\":[\"无法创建子卡片，请重试。\"],\"rn2_2V\":[\"移除筛选\"],\"rrxmE5\":[\"用于代码块、行内代码和源码。\"],\"rvpMpc\":[\"管理状态\"],\"s8QaQC\":[\"此看板的纵向列。名称可以修改；卡片始终通过泳道 ID 保持映射。\"],\"sBe1e-\":[\"我的工作\"],\"sCzmvQ\":[\"张卡片\"],\"sI9Nyw\":[\"正文、标签或属性\"],\"sJK6pq\":[\"没有权限\"],\"sMrYYQ\":[\"显示编辑器\"],\"sPHzr3\":[\"删除了评论\"],\"sQpDn6\":[\"退出全屏\"],\"sXh42F\":[\"空文档\"],\"sk7WH8\":[\"下一篇笔记\"],\"sujToP\":[\"父卡片\"],\"swsPIh\":[\"新建文档\"],\"sxkWRg\":[\"高级\"],\"szyaU9\":[\"请先获取登录验证码。\"],\"t-_Dpx\":[\"搜索或输入字体名\"],\"t5Pdeu\":[\"这个项目中分配给你的卡片会显示在这里。\"],\"tEQUBk\":[\"版本历史\"],\"tF-_sn\":[[\"cardCount\",\"plural\",{\"one\":[\"#\",\" 张卡片\"],\"other\":[\"#\",\" 张卡片\"]}]],\"tK2x9T\":[\"⚠ \",[\"0\"],\" 个冲突\",[\"1\"],\"待解决\"],\"tMuUgT\":[\"复制此版本\"],\"tOlvhk\":[\"发现其他版本的未保存草稿\"],\"tR1uEq\":[\"正在加载评论\"],\"tXkhj_\":[\"开始\"],\"t_YqKh\":[\"移除\"],\"tfDRzk\":[\"保存\"],\"tvNblr\":[\"打开或新建文档\"],\"uAP6ov\":[\"删除泳道\"],\"uAQUqI\":[\"状态\"],\"uBAxNB\":[\"编辑器\"],\"uWPalN\":[\"泳道名称“\",[\"0\"],\"”重复。名称应保持唯一。\"],\"uyJsf6\":[\"关于\"],\"vAIJhD\":[\"打开每日笔记\"],\"vDFCs9\":[\"从选择中移除\"],\"vJvZPY\":[\"负责人：\",[\"0\"]],\"vMTOsC\":[\"将负责人泳道转为可编辑？\"],\"vXIe7J\":[\"语言\"],\"vXg9Ww\":[\"为视图命名\"],\"vfYjJ_\":[\"复制失败。\"],\"vmswil\":[\"插入或格式化表格\"],\"vqKqLc\":[\"按顺序使用本机字体，缺失的会跳过，最后使用预设。\"],\"vvTn7f\":[\"插入 Mermaid 图表\"],\"vv_eCO\":[\"无法在此设备上保存偏好设置。\"],\"w7E-FA\":[\"已拦截不安全链接：\",[\"url\"]],\"wA6_17\":[\"图表为空。\"],\"w_Sphq\":[\"附件\"],\"wf6Djn\":[\"斜体 (Ctrl+I)\"],\"woaefe\":[\"系统默认\"],\"wsMhJM\":[\"显示当前缩放比例\"],\"wtw-au\":[\"设为完成列\"],\"wveszt\":[\"导出静态站点\"],\"wwu18a\":[\"图标\"],\"x52RAh\":[\"被 \",[\"blockedCount\"],\" 张未完成卡片阻塞\"],\"xDsmP9\":[\"日程\"],\"xHe_7h\":[\"依赖关系\"],\"xUOPoQ\":[\"使用情况\"],\"xiwpRm\":[\"快速打开\"],\"xlx8P0\":[\"链接候选\"],\"xt1ty_\":[\"项目标识\"],\"y1eoq1\":[\"复制链接\"],\"y6eMap\":[\"选择链接目标\"],\"yEbJGs\":[\"+ 添加字段\"],\"yH8QUh\":[\"已打开的笔记\"],\"yKu_3Y\":[\"恢复\"],\"yKxlGT\":[\"请先创建看板\"],\"yVY1QC\":[\"恢复空间不足或不可用。离开前请先保存。\"],\"yWup0j\":[\"请重新登录以继续。\"],\"yXjcFl\":[\"编辑了评论\"],\"yYALcc\":[\"上一份参考文档\"],\"yYxB17\":[\"清除全部\"],\"yZ1FyC\":[\"关闭参考文档\"],\"ybGQtY\":[\"← 返回列表\"],\"ynYwHn\":[\"专注模式\"],\"yp6eeC\":[\"添加了评论\"],\"ytfMNZ\":[\"验证码无效\"],\"yx_fMc\":[\"高\"],\"yyGEQZ\":[\"撤销任务修改\"],\"yz7wBu\":[\"关闭\"],\"yzF66j\":[\"链接\"],\"z68Wjp\":[\"返回上一张卡片\"],\"zGKDI3\":[\"请在 Markdown 源码中编辑此值。\"],\"zOc0vf\":[\"无图标\"],\"zYCHDe\":[\"无法解析图表 XML。\"],\"zga9sT\":[\"确定\"]}"),
	ja: JSON.parse("{\"--lIxB\":[\"ブロック元\"],\"-0gKc0\":[\"アクティビティを読み込み中\"],\"-3Qbcm\":[\"優先度 \",[\"0\"]],\"-AW71f\":[\"コメントスレッドを解決しました\"],\"-K-BJw\":[\"フォントの順序\"],\"-MNaMX\":[\"メンションしました\"],\"-MSCj5\":[\"参照テキスト\"],\"-X4ual\":[\"優先度なし\"],\"-b7T3G\":[\"更新済み\"],\"-eTfgY\":[\"スイムレーンの詳細\"],\"-yFTkm\":[\"マイルストーン\"],\"-yOx8u\":[\"変更を保存中…\"],\"02N8r0\":[\"カードを絞り込む\"],\"0gvHNl\":[\"ステータスはカードの作業の流れを表します。名前や順序を変えても、カードはステータス ID で紐付けられたままです。\"],\"0hqjgT\":[\"現在のファイルを保存\"],\"0mKtaD\":[\"Markdown の短いノートです。\"],\"0zpgxV\":[\"オプション\"],\"151wvk\":[\"サイドバーを表示\"],\"1718Q-\":[\"問題\"],\"1DahsC\":[\"設定を検索\"],\"1QfxQT\":[\"閉じる\"],\"1YABGm\":[\"リンク (Ctrl+K)\"],\"1hKEom\":[\"優先度\"],\"1iShX0\":[\"今日期限\"],\"1lWHP7\":[\"安全ではありません\"],\"1nHvcj\":[\"既存のノートからビューを作成\"],\"1nUGn5\":[\"ステータスを追加\"],\"1xwZj_\":[\"前月\"],\"23yqV0\":[\"影響を受けるカードを表示\"],\"28IjHv\":[\"アーカイブ状態\"],\"2BPVq8\":[[\"0\"],\"を並べ替え\"],\"2lSI2p\":[\"選択範囲を斜体にする\"],\"2wxgft\":[\"名前を変更\"],\"32TndD\":[\"ブロック中\"],\"38WIzb\":[\"検索を閉じる\"],\"3CIp19\":[\"今後 7 日間\"],\"3CtQL6\":[\"別のスイムレーンを選び、先にカードを更新します。\"],\"3ESfuy\":[\"説明を追加…\"],\"3Ib6FN\":[\"下へ移動\"],\"3SETeK\":[\"すべて確認済みです。新しいメンション、リマインダー、期限のある作業やブロックがここに表示されます。\"],\"3aeN7X\":[\"すべてのファイル\"],\"3cUooX\":[\"ボード設定に空でない ID が必要です。\"],\"3dmm5B\":[\"⌘/Ctrl + Enter で作成\"],\"3qkggm\":[\"全画面表示\"],\"3stxan\":[\"編集に等幅フォントを使用\"],\"3vX3ov\":[\"コマンドパレットを開く\"],\"4NY8B5\":[\"作成するスイムレーン\"],\"4TVVsS\":[\"一致する項目がありません\"],\"4VUKt1\":[\"デイリーノート\"],\"4WPwlg\":[\"アーカイブ済みカード\"],\"4XkFnD\":[\"クイックスイッチャーを開く\"],\"4gdyen\":[\"ローカル（自分の）\"],\"4hJhzz\":[\"表\"],\"4qxltF\":[\"保存済みの版\"],\"4vd-Kd\":[\"現在の優先度列から独立したカスタムスイムレーンを作成します。カードの優先度は変わりません。\"],\"54sFiP\":[\"flowchart TD\\n  A[開始] --> B[終了]\"],\"5Cawxq\":[\"スイムレーン・カスタム\"],\"5OrUX9\":[\"ボード表示\"],\"5Oy0YM\":[\"ラベル \",[\"0\"]],\"5Q_DQ6\":[\"インラインコード\"],\"5Qd1eo\":[\"プレビューモードを切り替え\"],\"5WYZKZ\":[\"検索結果\"],\"5nNdrW\":[\"変更を保存できませんでした。\"],\"5ptOXn\":[\"プロジェクト設定を保存できませんでした。\"],\"5tQWiI\":[\"翌日\"],\"66g_UW\":[\"解決済みのスレッドを折りたたむ\"],\"6NTaEA\":[\"別の Markdown パスを指定してください\"],\"6SsZux\":[\"PDF ビューアーにのみ適用します。\"],\"6V3Ea3\":[\"コピーしました\"],\"6YtxFj\":[\"名前\"],\"6_Ns5U\":[\"カードを削除しました\"],\"6buwPb\":[\"ボード設定\"],\"6gRgw8\":[\"再試行\"],\"77Emn0\":[\"キーボードショートカット\"],\"79Yvzu\":[\"スイムレーン名\"],\"7Bj3x9\":[\"失敗\"],\"7JA4uP\":[\"プロジェクトキーは 32 文字以内で入力してください。\"],\"7PzzBU\":[\"ユーザー\"],\"7SUoE7\":[\"ボード設定には key と name が文字列の列が必要です。\"],\"7VpPHA\":[\"確認\"],\"7dA6V6\":[\"担当している作業はありません\"],\"7dZyQU\":[\"以前のスイムレーンが見つかりません\"],\"7pBic4\":[\"カード \",[\"totalCount\"],\" 枚中 \",[\"visibleCount\"],\" 枚を表示\"],\"7r6sCa\":[\"本文サイズ\"],\"7s3WlU\":[\"ブロック先\"],\"7x7iF2\":[\"絞り込みを試す\"],\"7z2Od5\":[\"ラベルを変更しました\"],\"81vj6P\":[\"元の段落を復元し新しいファイルを残します。\"],\"83UpSd\":[\"サイドバー、メニュー、設定に使用します。\"],\"8AbRER\":[\"期限を設定\"],\"8Ou0p0\":[\"件の一致\"],\"8PifYj\":[\"Mermaid 図\"],\"8XRIY6\":[\"Markdown を入力するとここにプレビューが表示されます。\"],\"8cwUrg\":[\"カードを復元しました\"],\"8enUYo\":[\"ステータスを設定\"],\"8hSn0h\":[\"結果（編集可能）\"],\"8lE269\":[\"並べ替え：手動\"],\"8vwDbf\":[\"プロジェクトのタイムライン\"],\"9H1zVJ\":[\"発行済み\"],\"9NJWgv\":[\"バックリンク\"],\"9OEgyT\":[\"リアクションを追加\"],\"9OH3W0\":[\"スレッドを解決\"],\"9YTdO7\":[\"ブロック中のカード\"],\"9gxam6\":[\"この Draw.io 図をレンダリングできませんでした。\"],\"9m06lw\":[\"ノートを検索\"],\"9sj0G8\":[\"コピーに失敗しました\"],\"9vwn8X\":[\"参照ファイルを開けません\"],\"AC9Gkf\":[\"列を展開\"],\"ACjxWW\":[\"ズーム\"],\"AL_kTn\":[\"例：JT\"],\"ANe5kn\":[\"カードを更新中…\"],\"AS5WO9\":[\"この PDF をレンダリングできませんでした。\"],\"ASPlZ6\":[\"目標日\"],\"AWOSPo\":[\"拡大\"],\"AX5VGd\":[\"タスクリストを挿入\"],\"A_X9M1\":[\"ステータスを変更しました\"],\"AbNeva\":[\"コマンドを検索\"],\"AcnTuz\":[\"このメールアドレスは使用されています\"],\"AjVXBS\":[\"カレンダー\"],\"AmiJYR\":[\"関連を追加\"],\"B2LnGC\":[\"再設定リンクが無効か期限切れです。\"],\"B495Gs\":[\"アーカイブ\"],\"B5TUF-\":[\"優先度…\"],\"BBUDfW\":[\"緊急\"],\"BBqGS9\":[\"デスクトップ\"],\"BC3Pra\":[\"このプロジェクトの目標は何ですか？\"],\"BOW1wg\":[\"横に開く\"],\"BUb5z8\":[\"インターフェースのフォント\"],\"BfMZ7w\":[\"クラウドを採用\"],\"BfZAc7\":[\"パスワードは 6 文字以上必要です\"],\"BiWlsk\":[\"ステータス…\"],\"Bkuvz9\":[\"担当者を設定\"],\"Bm7mjL\":[\"現在のノートと同じ\"],\"BnmEvM\":[\"テンプレートとして保存\"],\"BryYJR\":[\"下書きを破棄\"],\"C-4qXy\":[\"デイリーフォルダ\"],\"C6-ZRl\":[\"誰か\"],\"C9QU8S\":[\"文書情報の表示を切り替え\"],\"CQ_dDx\":[\"スイムレーン・ステータス\"],\"CXTDT_\":[\"スイムレーンの変換を再開しますか？\"],\"CdL7Vl\":[\"依存関係を変更しました\"],\"CdZ3-n\":[\"親カード\"],\"Cism28\":[\"文書の横にファイルツリーを表示します。\"],\"Cx7myC\":[\"期限を解除\"],\"CxcMyt\":[[\"0\"],\"を\",[\"2\"],\"件中\",[\"1\"],\"番目に移動しました。\"],\"D-NlUC\":[\"システム\"],\"DB8zMK\":[\"適用\"],\"DD5Nk7\":[\"プロジェクトの概要は 280 文字以内で入力してください。\"],\"DGEEOQ\":[\"スイムレーンの操作\"],\"DPfwMq\":[\"完了\"],\"DXbQMt\":[\"関連カード\"],\"Db4W3_\":[\"ステータス\"],\"Dl-U0k\":[\"インターフェースと同じ\"],\"DzV-rD\":[\"別の名前を選んでください。\"],\"EWPtMO\":[\"コード\"],\"E_QGRL\":[\"無効\"],\"EbMPZJ\":[\"未割り当て\"],\"EqJ3cU\":[\"新規作成時のテンプレート\"],\"Evdel1\":[\"予定を変更しました\"],\"F6pfE9\":[\"アクティブ\"],\"FBIuPX\":[\"選択を解除\"],\"FO-dPt\":[\"別名を取得できません。ファイル名で検索してください。\"],\"Fc_6xp\":[\"ノートの内容を検索\"],\"FjkaiT\":[\"縮小\"],\"G1HIB0\":[\"この日を開けません。パスと権限を確認してください。\"],\"G4qrLy\":[\"完了列を解除\"],\"G7cMuO\":[\"HTML プレビュー\"],\"GKu3m4\":[\"ラベルなし\"],\"GNoXOd\":[\"スイムレーン ID をコピー\"],\"GQRI8f\":[\"保存済みのノートが変更されました。下書きを破棄する前に必要なテキストをコピーしてください。\"],\"GfnKOF\":[\"インターフェース\"],\"GnVbZQ\":[\"ノートを開けません。未保存の変更を確認してください。\"],\"Gp4Yi6\":[\"受信トレイ\"],\"Gpfctt\":[\"期限\"],\"GpiKXi\":[\"パスを絞り込む\"],\"Gpw0dJ\":[\"受信トレイは空です\"],\"GzWbhm\":[\"ズーム設定を開く\"],\"H-4oh7\":[\"件のノート\"],\"HL2KKl\":[\"一致する設定はありません。\"],\"HTKRVa\":[\"このダイアログを閉じないでください。\"],\"HX7utX\":[\"すべてのボード表示で共有する基本の計画情報です。\"],\"H_SQFv\":[\"色なし\"],\"HajiZl\":[\"月\"],\"HlcmTv\":[\"作成先の名前\"],\"HrmW6B\":[\"コメントを追加…（Markdown 対応）\"],\"I0oBSl\":[\"フォント\"],\"I6SWEy\":[\"分割\"],\"ICip_B\":[\"クラウド（リモート）\"],\"IY8CIR\":[\"参照を表示\"],\"Ik60OC\":[\"エディターで開く\"],\"ImOQa9\":[\"返信\"],\"IuQG_E\":[\"ユーザー名は半角英数字、ハイフン、下線で 3～80 文字にしてください。\"],\"Iw6WJa\":[\"WIP 制限を設定\"],\"IziKKc\":[\"文書内を検索\"],\"J2eKUI\":[\"ファイル\"],\"JKsLFA\":[\"Markdown に対応\"],\"JM5a7U\":[\"ショートカットを検索\"],\"JPB7_s\":[\"スイムレーンが見つからないカード\"],\"JTYvAw\":[\"カードを検索\"],\"JVd6B9\":[\"インターフェースの倍率\"],\"JZAAUD\":[\"ボード設定のスイムレーン移行が無効です。\"],\"K-pfve\":[\"保管庫フォルダーを開く\"],\"K1JdNl\":[\"このユーザー名は既に使われています\"],\"KAlhe_\":[\"カードの更新が保存されなかったため、変換を停止しました。更新して再試行してください。\"],\"KCszT6\":[\"スイムレーンを追加\"],\"KFiYGY\":[\"色を変更\"],\"KGi3u9\":[\"ドラッグして並べ替え\"],\"KN5MM6\":[\"保管庫をクラウドワークスペースと同期\"],\"KNKCTb\":[\"バックログ\"],\"KOXB6D\":[[\"0\"],\" のカード操作\"],\"KPx1UV\":[\"見つかりません\"],\"KWR8Rz\":[\"最大10個のフォント\"],\"KX491_\":[\"Markdown の編集とプレビューに使用します。\"],\"K_F6pa\":[\"保存中…\"],\"Kd6eg7\":[\"カードを移動中…\"],\"KeYrQ5\":[\"自分のリアクションを削除\"],\"Kfl94N\":[\"使用中とアーカイブ済み\"],\"KmydK6\":[\"太字\"],\"KpnwJK\":[\"「\",[\"0\"],\"」を削除しますか？\"],\"KqBY_x\":[\"このステータスのカードはありません\"],\"KvW1VO\":[\"Draw.io 図\"],\"LHvIwl\":[[\"0\"],\" を閉じる\"],\"LQn6-8\":[\"ローカルを採用\"],\"LtI9AS\":[\"オーナー\"],\"M0aIbs\":[\"目標日は開始日以降に設定してください。\"],\"M1RnFv\":[\"期限切れ\"],\"MHrjPM\":[\"タイトル\"],\"MRsDXp\":[\"既存のスイムレーン ID を再利用して、未完了のカード更新を再開します。\"],\"MS48bT\":[\"試行回数が上限に達しました。コードを再取得してください。\"],\"MYx830\":[\"この空のスイムレーンをボードから削除します。\"],\"M_TIv1\":[\"閲覧者\"],\"MeLVaU\":[\"ガントチャート\"],\"Mm72la\":[\"コメントはまだありません\"],\"MmYpxT\":[\"返信…\"],\"Mqqt55\":[\"タグを表示\"],\"MsF_aB\":[\"ボード設定のプロジェクト情報が無効です。\"],\"N2C89m\":[\"参照\"],\"N2tLf0\":[\"アクティビティを読み込めませんでした。\"],\"N40H-G\":[\"すべて\"],\"NBdIgR\":[\"コメント\"],\"NHSMiO\":[\"ノートを切り替え\"],\"NYTPDY\":[\"カードを移動して削除\"],\"NmPNJJ\":[\"コードをコピー\"],\"NoNwIX\":[\"非アクティブ\"],\"Nu4oKW\":[\"説明\"],\"NzE6nu\":[\"作成先と選択したリンクを確認してください。\"],\"O6H89R\":[\"解決済み\"],\"ONWvwQ\":[\"アップロード\"],\"OR4WQZ\":[\"+ 子カードを追加\"],\"OWdNce\":[\"次の参照\"],\"OX2Neh\":[\"インラインコード\"],\"OYHzN1\":[\"タグ\"],\"OfhWJH\":[\"既定値に戻す\"],\"OvoEq7\":[\"メンバー\"],\"P5cvAA\":[\"ステータス名\"],\"PUeYA1\":[\"編集可能なスイムレーンを作成\"],\"PVNHB1\":[\"不明なユーザー\"],\"PeXa8M\":[\"@\",[\"0\"],\" にメンション\"],\"Pvpx7b\":[\"URL またはパスを貼り付け\"],\"Pwqkdw\":[\"読み込み中…\"],\"Q-Pe7U\":[[\"0\"],\" のスイムレーン詳細\"],\"QBUIDQ\":[\"Markdown ファイルを開く\"],\"QD8opX\":[\"ボード\"],\"QDEWii\":[\"確認済み\"],\"QRhoJb\":[\"現在の担当者列から独立したカスタムスイムレーンを作成します。カードの担当者は変わりません。\"],\"QZjaOn\":[\"保存したビュー\"],\"Q_JvCn\":[\"ノートが変わりました。更新して選び直してください。\"],\"QlsPZy\":[\"Mermaid 構文を書くと図が表示されます。\"],\"QmZYQP\":[\"スレッドを未解決に戻す\"],\"QyioBP\":[\"上へ移動\"],\"RFQ1Yx\":[\"この版に復元\"],\"RKK_N_\":[\"先に変更を保存し同期してください\"],\"RS0o7b\":[\"状態\"],\"RbsNko\":[\"現在\",[\"cardCount\"],\"枚のカードがこのスイムレーンを使用しています。\"],\"RlLl3G\":[[\"0\"],\"の操作\"],\"RxzN1M\":[\"有効\"],\"S5Qbb1\":[\"カンマ区切り\"],\"SBTElJ\":[\"検索中…\"],\"SKWSnC\":[\"先にプロフィールでメールアドレスを設定してください。\"],\"SKu4RP\":[\"抽出を元に戻す\"],\"SYqbCV\":[\"アカウントとツール\"],\"SavliD\":[[\"danglingCount\"],\"枚のカードが削除済みのスイムレーンを参照しています。\"],\"SlfejT\":[\"エラー\"],\"T2CmsD\":[\"数式ブロックを挿入\"],\"TA4xJz\":[\"担当者…\"],\"TXnokZ\":[\"リマインダーの時刻です\"],\"TawCEZ\":[\"編集とプレビューで共通です。\"],\"TdfEV7\":[\"アーカイブ済み\"],\"Tm_FIx\":[\"アカウントが変更されました。再読み込みの前に編集内容をコピーしてください。\"],\"Tmhk4w\":[\"現在の項目の名前を変更\"],\"TuGnkt\":[\"等幅フォント\"],\"Tz0i8g\":[\"設定\"],\"U0hizX\":[\"スイムレーンの色\"],\"U3pytU\":[\"管理\"],\"UDb2YD\":[\"リアクション\"],\"UOHrYa\":[\"関連ノート\"],\"UQOvxZ\":[\"空のカード\"],\"USzHtL\":[\"集中モードを切り替え\"],\"UbRKMZ\":[\"保留中\"],\"Ubl2by\":[\"右へ移動\"],\"UhD68A\":[\"現在のメールアドレスとリンクが一致しません。\"],\"UouxNQ\":[\"スイムレーン・担当者\"],\"V6ueY0\":[\"PDF の倍率\"],\"VBTGXl\":[\"未確認\"],\"VC7wT2\":[\"ノートグラフ\"],\"VGIuFk\":[\"公開前チェックを実行\"],\"VNa_N2\":[\"このファイル形式はまだプレビューできません。\"],\"VXh9CK\":[\"期限なし\"],\"VbyRUy\":[\"コメント\"],\"Ve-C10\":[\"スイムレーン・優先度\"],\"Voo7YI\":[\"ボード設定は JSON オブジェクトで指定してください。\"],\"W8SArg\":[\"PlantUML 図\"],\"WAjFYI\":[\"開始日\"],\"WEYdDv\":[\"推奨\"],\"WGD1Al\":[\"小さくする\"],\"WOiMOd\":[[\"length\"],\" 桁中 \",[\"0\"],\" 桁目\"],\"WSP6v1\":[\"並べ替え：優先度\"],\"WSbuWy\":[\"スイムレーンが見つかりません\"],\"WepNJF\":[\"元の段落をリンクに置き換えます。元に戻しても新しいファイルは残ります。\"],\"Wqh8xb\":[\"行の高さ\"],\"X03-eC\":[\"値を入力してください。\"],\"XJOV1Y\":[\"アクティビティ\"],\"Xe1ILa\":[\"本文フォント\"],\"XicmhT\":[\"期限\"],\"XklovM\":[\"処理中…\"],\"Y8bR2a\":[\"スイムレーンだけを削除します。カードの参照は復元できます。\"],\"Y95oiW\":[\"検索できません。更新して再試行してください。\"],\"YDa2KG\":[\"自分のカード\"],\"YFdnVT\":[\"カードの状態\"],\"YHjvGb\":[\"ステータスの操作\"],\"YNYued\":[\"ステータス ID\"],\"YOWshY\":[[\"0\"],\"/\",[\"1\"]],\"Ya7bZl\":[\"図のエラー\"],\"Ybhgrk\":[[\"line\"],\" 行目からの変更\"],\"YkOaeg\":[\"履歴を取得できません\"],\"Yp-Hi_\":[\"設定を開く\"],\"YrlfLi\":[\"別名を検索中…\"],\"Yv_Ynx\":[\"下書きをコピー\"],\"Z2kuOm\":[\"集中モードを終了\"],\"Z3B4Bu\":[\"グラフを閉じる\"],\"Z801fH\":[\"カードを作成しました\"],\"ZH7TVS\":[\"カードのタイトル\"],\"ZjtgI-\":[\"コマンドパレット\"],\"Zot9XS\":[\"カードなし\"],\"ZqJduB\":[\"ワークスペース名は 1～160 文字で入力してください。\"],\"ZzN-bB\":[\"関連ノートはまだありません\"],\"_0G8xR\":[\"コメントスレッドを再開しました\"],\"_3O5R_\":[\"リクエストに失敗しました\"],\"_5CsXX\":[\"完了列\"],\"_BsotH\":[\"プロジェクトを保存\"],\"_DwR-n\":[\"作成中…\"],\"_EsjyQ\":[\"これを使用\"],\"_TJomP\":[\"削除前にカードを移動\"],\"_dqduX\":[\"次のページ\"],\"_kpR4w\":[\"リマインダー\"],\"_mR0q_\":[\"ローカルグラフ\"],\"_zI8pq\":[\"ログインして自分の作業を表示\"],\"a6uhHr\":[\"太字 (Ctrl+B)\"],\"aAIQg2\":[\"外観\"],\"aGAOGP\":[\"無題の文書を新規作成\"],\"aHKcKc\":[\"前のページ\"],\"aMEBsU\":[\"確認リンクが無効か期限切れです。\"],\"aXFOuf\":[\"アクティビティはまだありません\"],\"abUZlY\":[\"詳細を追加...\"],\"aff9zA\":[\"プレビューは本文フォントのままです。\"],\"agOeRN\":[\"この API 仕様をレンダリングできませんでした。\"],\"agPptk\":[\"中\"],\"arhExE\":[\"スイムレーン ID\"],\"awe7Et\":[\"このファイルに図はありません。\"],\"b1MkzY\":[\"カードを更新しました\"],\"b4hVKD\":[\"色付き列\"],\"bFMfbd\":[\"クラウド同期を検証して修復\"],\"bUNpV2\":[\"スイムレーン ID「\",[\"0\"],\"」が重複しています。最初の定義を使用します。\"],\"blS2t4\":[\"サイドバー、ツールバー、設定に適用します。\"],\"bsk2Jj\":[\"AI インデックスを作成\"],\"bwOqWD\":[\"子カード \",[\"1\"],\" 枚中 \",[\"0\"],\" 枚完了\"],\"by_svU\":[\"カードを未割り当てに残す\"],\"bzjBcL\":[\"子カード\"],\"c-cNDn\":[\"変更は YAML フロントマターに書き込まれます。\"],\"cI58PB\":[\"ボードカードに抽出\"],\"cJ44lA\":[\"予定なし\"],\"cSev-j\":[\"フィルター\"],\"cUt8yN\":[\"変更は自動的に保存されます。\"],\"c_uB_T\":[\"ノートが変更されたか利用できません。開き直してください。\"],\"cfaWH-\":[\"ラベルを追加\"],\"clDl83\":[\"ユーザー名またはパスワードが正しくありません\"],\"cnGeoo\":[\"削除\"],\"cyGNva\":[\"仕様が空です。\"],\"d-F6q9\":[\"作成済み\"],\"d5z6xQ\":[\"WIP 制限 \",[\"0\"]],\"dEgA5A\":[\"キャンセル\"],\"dMtLDE\":[\"〜\"],\"dNSJLT\":[\"名前の変更を元に戻す\"],\"dXoieq\":[\"概要\"],\"ddrz1m\":[\"期限超過\"],\"dgAb2R\":[\"選択に追加\"],\"djfhG_\":[\"確認コードが無効か期限切れです。新しいコードを取得してください。\"],\"dsLT3m\":[\"カードを作成\"],\"e5bnvv\":[\"明朝体\"],\"eVbsfp\":[\"ノートまたは PDF を検索\"],\"ecUA8p\":[\"今日\"],\"euc6Ns\":[\"複製\"],\"f9jgd2\":[\"表形式\"],\"fEqHZq\":[\"子カードを開く\"],\"fFAIng\":[[\"0\",\"plural\",{\"one\":[\"#\",\" 件のカード\"],\"other\":[\"#\",\" 件のカード\"]}]],\"fMPkxb\":[\"さらに表示\"],\"fOP7Wy\":[\"追加情報\"],\"fVlS4-\":[\"スイムレーン\"],\"fYcKtB\":[\"並べ替え：期限\"],\"feWN2D\":[\"ノートに抽出\"],\"fvImQM\":[[\"0\"],\" 件選択中\"],\"fw-TMi\":[\"ウェブ\"],\"fwJCtS\":[\"保存済みのノート本文を選択してください\"],\"g64tSd\":[\"現在の項目を削除\"],\"g87L9j\":[\"関連\"],\"g8JmSC\":[\"翌月\"],\"gANddk\":[\"アップロード中…\"],\"gCdA0J\":[\"選択範囲を太字にする\"],\"gLDJuJ\":[\"無題のカード\"],\"gMAF3u\":[\"作業範囲\"],\"gWlA7i\":[\"アーカイブ済みカード\"],\"gpGcIe\":[\"このボードは読み取り専用です。\"],\"gzZWjO\":[\"変換できる割り当て済みの値がありません。\"],\"h76AhK\":[\"編集とプレビューの分割表示を切り替え\"],\"h8DugX\":[\"ラベル\"],\"hNmOZ7\":[\"優先度を設定\"],\"hYgDIe\":[\"作成\"],\"he3ygx\":[\"コピー\"],\"hh4sEG\":[\"関連\"],\"hnK1gR\":[\"PDF ドキュメント\"],\"hyVzII\":[\"スイムレーン\"],\"i4_LY_\":[\"記述\"],\"iROlQr\":[\"カードの詳細\"],\"iSLA_r\":[\"左へ移動\"],\"iTylMl\":[\"テンプレート\"],\"ifwNVS\":[\"ビューを保存\"],\"ij-Elv\":[\"画像プレビュー\"],\"j3KdWn\":[\"システム等幅\"],\"j6rqDi\":[\"すべて 100% に戻す\"],\"jKibyt\":[\"ズームをリセット\"],\"jXsah0\":[\"プロジェクト設定\"],\"jZlrte\":[\"カラー\"],\"jzy1b8\":[\"スイムレーンを編集可能にする\"],\"k4b5_X\":[\"編集済み\"],\"kKHEKf\":[\"ステータスバーの倍率をクリックして設定を開きます。\"],\"kZlRKE\":[\"Mermaid ソース\"],\"klk7Go\":[\"カードを作成できませんでした。もう一度お試しください。\"],\"kmDANV\":[\"見出しをブックマーク\"],\"kryGs-\":[\"カード\"],\"lCF0wC\":[\"更新\"],\"lCu9N3\":[\"「自分の作業」と「受信トレイ」ではアカウント情報を使い、担当カード、メンション、リマインダーを表示します。\"],\"lVfMQu\":[\"前日\"],\"l_UFPv\":[\"プロパティ\"],\"l_g7se\":[\"変換を再開\"],\"lmfeLQ\":[\"この端末にビューを保存できません。\"],\"ltF1xa\":[\"マージ結果を保存\"],\"lujQxb\":[\"担当者を変更しました\"],\"m16xKo\":[\"追加\"],\"mY6cF_\":[\"お気に入りを切り替え\"],\"mYGY3B\":[\"日付\"],\"mZyVYU\":[\"編集とプレビューに適用します。ショートカットの変更は文書を切り替えるまで有効です。\"],\"n25Lml\":[\"深さ\"],\"nGY21J\":[\"すべてのノート\"],\"nH2D2X\":[\"結果を更新\"],\"nNGN_D\":[\"カスタムスイムレーン\"],\"nTWWCZ\":[\"低\"],\"nabda1\":[\"カードを削除\"],\"ndd33D\":[\"図のデータを展開できません。\"],\"nfhh60\":[\"優先度スイムレーンを編集可能にしますか？\"],\"njJFtc\":[\"コメントを削除\"],\"ntiMEf\":[\"コメントを読み込めませんでした。\"],\"nvycQE\":[\"保存済みの版はありません\"],\"o8va6N\":[\"復元済み\"],\"oPwQt4\":[\"カスタムフィールド\"],\"oSrEf7\":[\"前のノート\"],\"oVypmZ\":[\"接続できません。ネットワークを確認して再試行してください。\"],\"obId50\":[\"フィルター（\",[\"activeCount\"],\" 件を適用中）\"],\"oesHMm\":[\"作業がブロックされています\"],\"ojKCLU\":[\"担当者\"],\"p0Iq25\":[\"リンクを挿入\"],\"p9yTeb\":[\"並べ替え：タイトル\"],\"pCHXz0\":[\"保存したビューを削除\"],\"pCvwj3\":[\"追加できるフォントがありません\"],\"pKKcSl\":[\"解決済みのスレッドを表示\"],\"pKxJpM\":[\"タイムライン外\"],\"pKztsX\":[\"フルエディターで開く\"],\"pQ0qFh\":[\"Markdown ソースの YAML ヘッダーを確認してからプロパティを編集してください。\"],\"pdVZUg\":[\"WIP \",[\"0\"]],\"pip_Rq\":[\"カスタムスイムレーンを管理\"],\"pnrmSP\":[\"新規カード\"],\"pwN6Ae\":[\"列を折りたたむ\"],\"pxFAp_\":[\"大きくする\"],\"pzutoc\":[\"イタリック\"],\"q4BgpM\":[\"Markdown の倍率\"],\"q4qbcx\":[\"ノートのプレビュー\"],\"qjtdW-\":[\"予定のあるカードはまだありません\"],\"r6ncaO\":[\"タブを閉じる\"],\"r9BHFa\":[\"現在の文書は一時的に \",[\"0\"],\"% です。ここでは既定値を変更します。\"],\"rF8SEQ\":[\"コメントを編集\"],\"rFUo8o\":[\"カード表示\"],\"rT-mCe\":[\"フィルターを解除（\",[\"0\"],\"）\"],\"rdUucN\":[\"プレビュー\"],\"rfI3Fa\":[\"サブカードを作成できませんでした。もう一度お試しください。\"],\"rn2_2V\":[\"フィルターを解除\"],\"rrxmE5\":[\"コードブロック、インラインコード、ソースに使用します。\"],\"rvpMpc\":[\"ステータスを管理\"],\"s8QaQC\":[\"このボードの縦列です。名前を変えてもカードはスイムレーン ID に紐付けられたままです。\"],\"sBe1e-\":[\"自分の作業\"],\"sCzmvQ\":[\"枚のカード\"],\"sI9Nyw\":[\"テキスト、タグ、プロパティ\"],\"sJK6pq\":[\"アクセスが拒否されました\"],\"sMrYYQ\":[\"エディターを表示\"],\"sPHzr3\":[\"コメントを削除しました\"],\"sQpDn6\":[\"全画面表示を終了\"],\"sXh42F\":[\"空の文書\"],\"sk7WH8\":[\"次のノート\"],\"sujToP\":[\"親\"],\"swsPIh\":[\"文書を新規作成\"],\"sxkWRg\":[\"詳細\"],\"szyaU9\":[\"先にログインコードを取得してください。\"],\"t-_Dpx\":[\"フォント名を検索または入力\"],\"t5Pdeu\":[\"このプロジェクトで自分が担当するカードがここに表示されます。\"],\"tEQUBk\":[\"バージョン履歴\"],\"tF-_sn\":[[\"cardCount\",\"plural\",{\"one\":[\"#\",\" 件のカード\"],\"other\":[\"#\",\" 件のカード\"]}]],\"tK2x9T\":[\"⚠ \",[\"0\"],\" 件の競合\",[\"1\"],\"を解決中\"],\"tMuUgT\":[\"この版をコピー\"],\"tOlvhk\":[\"別のバージョンの未保存の下書き\"],\"tR1uEq\":[\"コメントを読み込み中\"],\"tXkhj_\":[\"開始\"],\"t_YqKh\":[\"削除\"],\"tfDRzk\":[\"保存\"],\"tvNblr\":[\"文書を開くか新規作成\"],\"uAP6ov\":[\"スイムレーンを削除\"],\"uAQUqI\":[\"ステータス\"],\"uBAxNB\":[\"エディター\"],\"uWPalN\":[\"スイムレーン名「\",[\"0\"],\"」が重複しています。名前は一意にしてください。\"],\"uyJsf6\":[\"概要\"],\"vAIJhD\":[\"デイリーノートを開く\"],\"vDFCs9\":[\"選択から除外\"],\"vJvZPY\":[\"担当者 \",[\"0\"]],\"vMTOsC\":[\"担当者スイムレーンを編集可能にしますか？\"],\"vXIe7J\":[\"言語\"],\"vXg9Ww\":[\"ビューの名前\"],\"vfYjJ_\":[\"コピーに失敗しました。\"],\"vmswil\":[\"表の挿入または整形\"],\"vqKqLc\":[\"上から順に適用し、使えない場合はプリセットに戻ります。\"],\"vvTn7f\":[\"Mermaid 図を挿入\"],\"vv_eCO\":[\"このデバイスに設定を保存できませんでした。\"],\"w7E-FA\":[\"安全でないリンクをブロックしました（\",[\"url\"],\"）\"],\"wA6_17\":[\"図が空です。\"],\"w_Sphq\":[\"添付ファイル\"],\"wf6Djn\":[\"イタリック (Ctrl+I)\"],\"woaefe\":[\"システム既定\"],\"wsMhJM\":[\"現在の倍率を表示\"],\"wtw-au\":[\"完了列に設定\"],\"wveszt\":[\"静的サイトを出力\"],\"wwu18a\":[\"アイコン\"],\"x52RAh\":[\"未完了のカード \",[\"blockedCount\"],\" 件によりブロック中\"],\"xDsmP9\":[\"予定一覧\"],\"xHe_7h\":[\"依存関係\"],\"xUOPoQ\":[\"使用状況\"],\"xiwpRm\":[\"クイックスイッチャー\"],\"xlx8P0\":[\"リンク候補\"],\"xt1ty_\":[\"プロジェクトキー\"],\"y1eoq1\":[\"リンクをコピー\"],\"y6eMap\":[\"リンク先を選択\"],\"yEbJGs\":[\"+ フィールドを追加\"],\"yH8QUh\":[\"開いているノート\"],\"yKu_3Y\":[\"復元\"],\"yKxlGT\":[\"先にボードを作成してください\"],\"yVY1QC\":[\"復元データを保存できません。移動前に保存してください。\"],\"yWup0j\":[\"続けるには再度ログインしてください。\"],\"yXjcFl\":[\"コメントを編集しました\"],\"yYALcc\":[\"前の参照\"],\"yYxB17\":[\"すべてクリア\"],\"yZ1FyC\":[\"参照を閉じる\"],\"ybGQtY\":[\"← リストに戻る\"],\"ynYwHn\":[\"集中モード\"],\"yp6eeC\":[\"コメントを追加しました\"],\"ytfMNZ\":[\"確認コードが無効です\"],\"yx_fMc\":[\"高\"],\"yyGEQZ\":[\"タスクの変更を取り消す\"],\"yz7wBu\":[\"閉じる\"],\"yzF66j\":[\"リンク\"],\"z68Wjp\":[\"前のカードに戻る\"],\"zGKDI3\":[\"この値は Markdown ソースで編集してください。\"],\"zOc0vf\":[\"アイコンなし\"],\"zYCHDe\":[\"図の XML を解析できません。\"],\"zga9sT\":[\"OK\"]}"),
	ko: JSON.parse("{\"--lIxB\":[\"선행 작업\"],\"-0gKc0\":[\"활동 불러오는 중\"],\"-3Qbcm\":[\"우선순위 \",[\"0\"]],\"-AW71f\":[\"댓글 대화를 해결했습니다\"],\"-K-BJw\":[\"글꼴 순서\"],\"-MNaMX\":[\"사용자를 멘션했습니다\"],\"-MSCj5\":[\"참고 문서 본문\"],\"-X4ual\":[\"우선순위 없음\"],\"-b7T3G\":[\"업데이트됨\"],\"-eTfgY\":[\"스윔레인 세부 정보\"],\"-yFTkm\":[\"마일스톤\"],\"-yOx8u\":[\"변경 내용 저장 중…\"],\"02N8r0\":[\"카드 필터링\"],\"0gvHNl\":[\"상태는 카드 작업 흐름을 정의합니다. 이름이나 순서를 바꿔도 카드는 상태 ID로 연결됩니다.\"],\"0hqjgT\":[\"현재 파일 저장\"],\"0mKtaD\":[\"짧은 Markdown 노트입니다.\"],\"0zpgxV\":[\"옵션\"],\"151wvk\":[\"사이드바 표시\"],\"1718Q-\":[\"문제\"],\"1DahsC\":[\"설정 검색\"],\"1QfxQT\":[\"닫기\"],\"1YABGm\":[\"링크 (Ctrl+K)\"],\"1hKEom\":[\"우선순위\"],\"1iShX0\":[\"오늘 마감\"],\"1lWHP7\":[\"안전하지 않음\"],\"1nHvcj\":[\"기존 노트로 보기 만들기\"],\"1nUGn5\":[\"상태 추가\"],\"1xwZj_\":[\"이전 달\"],\"23yqV0\":[\"영향받는 카드 표시\"],\"28IjHv\":[\"보관 상태\"],\"2BPVq8\":[[\"0\"],\" 순서 변경\"],\"2lSI2p\":[\"선택 영역 기울임꼴\"],\"2wxgft\":[\"이름 변경\"],\"32TndD\":[\"차단됨\"],\"38WIzb\":[\"검색 닫기\"],\"3CIp19\":[\"향후 7일\"],\"3CtQL6\":[\"다른 스윔레인을 선택한 다음 먼저 카드를 업데이트하세요.\"],\"3ESfuy\":[\"설명 추가…\"],\"3Ib6FN\":[\"아래로 이동\"],\"3SETeK\":[\"모두 확인했습니다. 새 멘션, 알림, 마감 작업 및 차단 항목이 여기에 표시됩니다.\"],\"3aeN7X\":[\"모든 파일\"],\"3cUooX\":[\"보드 설정에 비어 있지 않은 ID가 필요합니다.\"],\"3dmm5B\":[\"⌘/Ctrl + Enter를 눌러 만들기\"],\"3qkggm\":[\"전체 화면\"],\"3stxan\":[\"편집 시 고정폭 글꼴 사용\"],\"3vX3ov\":[\"명령 팔레트 열기\"],\"4NY8B5\":[\"만들 스윔레인\"],\"4TVVsS\":[\"검색 결과 없음\"],\"4VUKt1\":[\"일일 노트\"],\"4WPwlg\":[\"보관된 카드\"],\"4XkFnD\":[\"빠른 열기\"],\"4gdyen\":[\"로컈 (내 것)\"],\"4hJhzz\":[\"테이블\"],\"4qxltF\":[\"저장한 버전\"],\"4vd-Kd\":[\"현재 우선순위 열을 기반으로 독립적인 사용자 지정 스윔레인을 만듭니다. 카드 우선순위는 유지됩니다.\"],\"54sFiP\":[\"flowchart TD\\n  A[시작] --> B[끝]\"],\"5Cawxq\":[\"스윔레인 · 사용자 지정\"],\"5OrUX9\":[\"보드 보기\"],\"5Oy0YM\":[\"라벨 \",[\"0\"]],\"5Q_DQ6\":[\"인라인 코드\"],\"5Qd1eo\":[\"미리보기 모드 전환\"],\"5WYZKZ\":[\"검색 결과\"],\"5nNdrW\":[\"변경 내용을 저장할 수 없습니다.\"],\"5ptOXn\":[\"프로젝트 설정을 저장할 수 없습니다.\"],\"5tQWiI\":[\"다음 날\"],\"66g_UW\":[\"해결된 대화 접기\"],\"6NTaEA\":[\"다른 Markdown 경로를 선택하세요\"],\"6SsZux\":[\"PDF 뷰어에만 적용합니다.\"],\"6V3Ea3\":[\"복사됨\"],\"6YtxFj\":[\"이름\"],\"6_Ns5U\":[\"카드를 삭제했습니다\"],\"6buwPb\":[\"보드 설정\"],\"6gRgw8\":[\"다시 시도\"],\"77Emn0\":[\"키보드 단축키\"],\"79Yvzu\":[\"스윔레인 이름\"],\"7Bj3x9\":[\"실패\"],\"7JA4uP\":[\"프로젝트 키는 32자 이하여야 합니다.\"],\"7PzzBU\":[\"사용자\"],\"7SUoE7\":[\"보드 설정에는 key와 name이 문자열인 열이 필요합니다.\"],\"7VpPHA\":[\"확인\"],\"7dA6V6\":[\"할당된 작업 없음\"],\"7dZyQU\":[\"이전 스윔레인 누락\"],\"7pBic4\":[\"전체 카드 \",[\"totalCount\"],\"개 중 \",[\"visibleCount\"],\"개 표시\"],\"7r6sCa\":[\"본문 크기\"],\"7s3WlU\":[\"후속 작업\"],\"7x7iF2\":[\"필터 사용해 보기\"],\"7z2Od5\":[\"라벨을 변경했습니다\"],\"81vj6P\":[\"원문을 복원하고 새 파일을 유지합니다.\"],\"83UpSd\":[\"사이드바, 메뉴 및 설정에 사용합니다.\"],\"8AbRER\":[\"기한 설정\"],\"8Ou0p0\":[\"개 일치\"],\"8PifYj\":[\"Mermaid 다이어그램\"],\"8XRIY6\":[\"Markdown을 입력하면 여기에 미리보기가 표시됩니다.\"],\"8cwUrg\":[\"카드를 복원했습니다\"],\"8enUYo\":[\"상태 설정\"],\"8hSn0h\":[\"결과 (편집 가능)\"],\"8lE269\":[\"정렬: 수동\"],\"8vwDbf\":[\"프로젝트 타임라인\"],\"9H1zVJ\":[\"발급됨\"],\"9NJWgv\":[\"백링크\"],\"9OEgyT\":[\"반응 추가\"],\"9OH3W0\":[\"대화 해결\"],\"9YTdO7\":[\"차단된 카드\"],\"9gxam6\":[\"이 Draw.io 다이어그램을 렌더링할 수 없습니다.\"],\"9m06lw\":[\"노트 검색\"],\"9sj0G8\":[\"복사 실패\"],\"9vwn8X\":[\"참고 문서를 열 수 없습니다\"],\"AC9Gkf\":[\"열 펼치기\"],\"ACjxWW\":[\"확대/축소\"],\"AL_kTn\":[\"예: JT\"],\"ANe5kn\":[\"카드 업데이트 중…\"],\"AS5WO9\":[\"이 PDF를 렌더링할 수 없습니다.\"],\"ASPlZ6\":[\"목표일\"],\"AWOSPo\":[\"확대\"],\"AX5VGd\":[\"할 일 목록 삽입\"],\"A_X9M1\":[\"상태를 변경했습니다\"],\"AbNeva\":[\"명령 검색\"],\"AcnTuz\":[\"이미 사용 중인 이메일입니다\"],\"AjVXBS\":[\"달력\"],\"AmiJYR\":[\"관계 추가\"],\"B2LnGC\":[\"재설정 링크가 잘못되었거나 만료되었습니다.\"],\"B495Gs\":[\"보관\"],\"B5TUF-\":[\"우선순위…\"],\"BBUDfW\":[\"긴급\"],\"BBqGS9\":[\"데스크톱\"],\"BC3Pra\":[\"이 프로젝트에서 달성하려는 목표는 무엇인가요?\"],\"BOW1wg\":[\"옆에서 열기\"],\"BUb5z8\":[\"인터페이스 글꼴\"],\"BfMZ7w\":[\"클라우드 수낙\"],\"BfZAc7\":[\"비밀번호는 6자 이상이어야 합니다\"],\"BiWlsk\":[\"상태…\"],\"Bkuvz9\":[\"담당자 설정\"],\"Bm7mjL\":[\"현재 노트와 동일\"],\"BnmEvM\":[\"템플릿으로 저장\"],\"BryYJR\":[\"초안 버리기\"],\"C-4qXy\":[\"일지 폴더\"],\"C6-ZRl\":[\"누군가\"],\"C9QU8S\":[\"문서 정보 표시 전환\"],\"CQ_dDx\":[\"스윔레인 · 상태\"],\"CXTDT_\":[\"스윔레인 변환을 다시 시작할까요?\"],\"CdL7Vl\":[\"종속 관계를 변경했습니다\"],\"CdZ3-n\":[\"상위 카드\"],\"Cism28\":[\"문서 옆에 파일 트리를 표시합니다.\"],\"Cx7myC\":[\"기한 지우기\"],\"CxcMyt\":[[\"0\"],\"을 총 \",[\"2\"],\"개 중 \",[\"1\"],\"번째로 이동했습니다.\"],\"D-NlUC\":[\"시스템\"],\"DB8zMK\":[\"적용\"],\"DD5Nk7\":[\"프로젝트 요약은 280자 이하여야 합니다.\"],\"DGEEOQ\":[\"스윔레인 작업\"],\"DPfwMq\":[\"완료\"],\"DXbQMt\":[\"관련 카드\"],\"Db4W3_\":[\"상태\"],\"Dl-U0k\":[\"인터페이스와 동일\"],\"DzV-rD\":[\"다른 이름을 선택하세요.\"],\"EWPtMO\":[\"코드\"],\"E_QGRL\":[\"비활성화됨\"],\"EbMPZJ\":[\"미할당\"],\"EqJ3cU\":[\"새 일지 템플릿\"],\"Evdel1\":[\"일정을 변경했습니다\"],\"F6pfE9\":[\"활성\"],\"FBIuPX\":[\"선택 해제\"],\"FO-dPt\":[\"별칭을 불러올 수 없습니다. 파일 이름으로 검색하세요.\"],\"Fc_6xp\":[\"노트 내용 검색\"],\"FjkaiT\":[\"축소\"],\"G1HIB0\":[\"경로와 권한을 확인하세요.\"],\"G4qrLy\":[\"완료 열 해제\"],\"G7cMuO\":[\"HTML 미리보기\"],\"GKu3m4\":[\"라벨 없음\"],\"GNoXOd\":[\"스윔레인 ID 복사\"],\"GQRI8f\":[\"저장된 노트가 변경되었습니다. 초안을 닫기 전에 필요한 내용을 복사하세요.\"],\"GfnKOF\":[\"인터페이스\"],\"GnVbZQ\":[\"노트를 열 수 없습니다. 저장하지 않은 변경 사항을 확인하세요.\"],\"Gp4Yi6\":[\"받은 편지함\"],\"Gpfctt\":[\"마감\"],\"GpiKXi\":[\"경로 필터링\"],\"Gpw0dJ\":[\"받은 편지함이 비었습니다\"],\"GzWbhm\":[\"확대/축소 설정 열기\"],\"H-4oh7\":[\"개 노트\"],\"HL2KKl\":[\"일치하는 설정이 없습니다.\"],\"HTKRVa\":[\"이 대화 상자를 닫지 마세요.\"],\"HX7utX\":[\"모든 보드 보기에서 공유하는 기본 계획 정보입니다.\"],\"H_SQFv\":[\"색상 없음\"],\"HajiZl\":[\"월\"],\"HlcmTv\":[\"대상 이름\"],\"HrmW6B\":[\"댓글 추가… (Markdown 지원)\"],\"I0oBSl\":[\"글꼴\"],\"I6SWEy\":[\"스플릿\"],\"ICip_B\":[\"클라우드 (원격)\"],\"IY8CIR\":[\"참고 문서 표시\"],\"Ik60OC\":[\"에디터에서 열기\"],\"ImOQa9\":[\"답글\"],\"IuQG_E\":[\"사용자 이름은 영문자, 숫자, 하이픈, 밑줄을 조합하여 3~80자로 입력하세요.\"],\"Iw6WJa\":[\"WIP 한도 설정\"],\"IziKKc\":[\"문서에서 찾기\"],\"J2eKUI\":[\"파일\"],\"JKsLFA\":[\"Markdown 지원\"],\"JM5a7U\":[\"단축키 검색\"],\"JPB7_s\":[\"스윔레인이 누락된 카드\"],\"JTYvAw\":[\"카드 검색\"],\"JVd6B9\":[\"인터페이스 배율\"],\"JZAAUD\":[\"보드 설정의 스윔레인 이전 정보가 잘못되었습니다.\"],\"K-pfve\":[\"보관함 폴더 열기\"],\"K1JdNl\":[\"이미 사용 중인 사용자 이름입니다\"],\"KAlhe_\":[\"카드 업데이트가 저장되지 않아 변환을 중지했습니다. 새로 고친 후 다시 시도하세요.\"],\"KCszT6\":[\"스윔레인 추가\"],\"KFiYGY\":[\"색상 변경\"],\"KGi3u9\":[\"드래그하여 순서 변경\"],\"KN5MM6\":[\"보관함을 클라우드 작업 공간에 동기화\"],\"KNKCTb\":[\"백로그\"],\"KOXB6D\":[[\"0\"],\" 카드 작업\"],\"KPx1UV\":[\"찾을 수 없음\"],\"KWR8Rz\":[\"글꼴은 최대 10개까지 추가할 수 있습니다\"],\"KX491_\":[\"Markdown 편집과 미리보기에 사용합니다.\"],\"K_F6pa\":[\"저장 중…\"],\"Kd6eg7\":[\"카드 이동 중…\"],\"KeYrQ5\":[\"내 반응 삭제\"],\"Kfl94N\":[\"활성 및 보관됨\"],\"KmydK6\":[\"굵게\"],\"KpnwJK\":[\"“\",[\"0\"],\"”을 삭제하시겠습니까?\"],\"KqBY_x\":[\"이 상태의 카드 없음\"],\"KvW1VO\":[\"Draw.io 다이어그램\"],\"LHvIwl\":[[\"0\"],\" 닫기\"],\"LQn6-8\":[\"로컈 수낙\"],\"LtI9AS\":[\"소유자\"],\"M0aIbs\":[\"목표일은 시작일과 같거나 이후여야 합니다.\"],\"M1RnFv\":[\"만료됨\"],\"MHrjPM\":[\"제목\"],\"MRsDXp\":[\"기존 스윔레인 ID를 재사용해 미완료 카드 업데이트를 계속합니다.\"],\"MS48bT\":[\"시도 횟수를 초과했습니다. 새 코드를 요청하세요.\"],\"MYx830\":[\"이 빈 스윔레인은 보드에서 삭제됩니다.\"],\"M_TIv1\":[\"뷰어\"],\"MeLVaU\":[\"간트 차트\"],\"Mm72la\":[\"아직 댓글이 없습니다\"],\"MmYpxT\":[\"답글 작성…\"],\"Mqqt55\":[\"태그 표시\"],\"MsF_aB\":[\"보드 설정의 프로젝트 메타데이터가 잘못되었습니다.\"],\"N2C89m\":[\"참고 문서\"],\"N2tLf0\":[\"활동을 불러올 수 없습니다.\"],\"N40H-G\":[\"전체\"],\"NBdIgR\":[\"댓글\"],\"NHSMiO\":[\"노트 전환\"],\"NYTPDY\":[\"카드 이동 후 삭제\"],\"NmPNJJ\":[\"코드 복사\"],\"NoNwIX\":[\"비활성\"],\"Nu4oKW\":[\"설명\"],\"NzE6nu\":[\"대상 경로와 선택한 링크를 확인하세요.\"],\"O6H89R\":[\"해결됨\"],\"ONWvwQ\":[\"업로드\"],\"OR4WQZ\":[\"+ 하위 카드 추가\"],\"OWdNce\":[\"다음 참고 문서\"],\"OX2Neh\":[\"인라인 코드\"],\"OYHzN1\":[\"태그\"],\"OfhWJH\":[\"기본값 복원\"],\"OvoEq7\":[\"구성원\"],\"P5cvAA\":[\"상태 이름\"],\"PUeYA1\":[\"편집 가능한 스윔레인 만들기\"],\"PVNHB1\":[\"알 수 없는 사용자\"],\"PeXa8M\":[\"@\",[\"0\"],\" 멘션\"],\"Pvpx7b\":[\"URL 또는 경로 붙여넣기\"],\"Pwqkdw\":[\"불러오는 중…\"],\"Q-Pe7U\":[[\"0\"],\" 스윔레인 세부 정보\"],\"QBUIDQ\":[\"Markdown 파일 열기\"],\"QD8opX\":[\"보드\"],\"QDEWii\":[\"인증됨\"],\"QRhoJb\":[\"현재 담당자 열을 기반으로 독립적인 사용자 지정 스윔레인을 만듭니다. 카드 담당자는 유지됩니다.\"],\"QZjaOn\":[\"저장한 보기\"],\"Q_JvCn\":[\"노트가 변경되었습니다. 새로 고침 후 다시 선택하세요.\"],\"QlsPZy\":[\"Mermaid 구문을 작성하면 다이어그램이 표시됩니다.\"],\"QmZYQP\":[\"대화를 미해결로 전환\"],\"QyioBP\":[\"위로 이동\"],\"RFQ1Yx\":[\"이 버전 복원\"],\"RKK_N_\":[\"먼저 변경사항을 저장하고 동기화하세요\"],\"RS0o7b\":[\"상태\"],\"RbsNko\":[\"현재 카드 \",[\"cardCount\"],\"개가 이 스윔레인을 사용 중입니다.\"],\"RlLl3G\":[[\"0\"],\" 작업\"],\"RxzN1M\":[\"활성화됨\"],\"S5Qbb1\":[\"쉼표로 구분\"],\"SBTElJ\":[\"검색 중…\"],\"SKWSnC\":[\"먼저 프로필에 이메일을 설정하세요.\"],\"SKu4RP\":[\"추출 취소\"],\"SYqbCV\":[\"계정 및 도구\"],\"SavliD\":[\"카드 \",[\"danglingCount\"],\"개가 삭제된 스윔레인을 참조합니다.\"],\"SlfejT\":[\"오류\"],\"T2CmsD\":[\"수식 블록 삽입\"],\"TA4xJz\":[\"담당자…\"],\"TXnokZ\":[\"알림 시간\"],\"TawCEZ\":[\"편집기와 미리보기에 공통으로 적용합니다.\"],\"TdfEV7\":[\"보관됨\"],\"Tm_FIx\":[\"계정이 바뀌어 저장이 중지되었습니다. 새로고침하기 전에 편집 내용을 복사하세요.\"],\"Tmhk4w\":[\"현재 항목 이름 바꾸기\"],\"TuGnkt\":[\"고정폭 글꼴\"],\"Tz0i8g\":[\"설정\"],\"U0hizX\":[\"스윔레인 색상\"],\"U3pytU\":[\"관리\"],\"UDb2YD\":[\"반응\"],\"UOHrYa\":[\"관련 노트\"],\"UQOvxZ\":[\"빈 카드\"],\"USzHtL\":[\"집중 모드 전환\"],\"UbRKMZ\":[\"대기 중\"],\"Ubl2by\":[\"오른쪽으로 이동\"],\"UhD68A\":[\"현재 이메일과 일치하지 않는 링크입니다.\"],\"UouxNQ\":[\"스윔레인 · 담당자\"],\"V6ueY0\":[\"PDF 배율\"],\"VBTGXl\":[\"미인증\"],\"VC7wT2\":[\"노트 그래프\"],\"VGIuFk\":[\"게시 전 검사\"],\"VNa_N2\":[\"이 파일 형식은 아직 미리볼 수 없습니다.\"],\"VXh9CK\":[\"기한 없음\"],\"VbyRUy\":[\"댓글\"],\"Ve-C10\":[\"스윔레인 · 우선순위\"],\"Voo7YI\":[\"보드 설정은 JSON 객체여야 합니다.\"],\"W8SArg\":[\"PlantUML 다이어그램\"],\"WAjFYI\":[\"시작일\"],\"WEYdDv\":[\"권장\"],\"WGD1Al\":[\"줄이기\"],\"WOiMOd\":[\"전체 \",[\"length\"],\"자리 중 \",[\"0\"],\"번째\"],\"WSP6v1\":[\"정렬: 우선순위\"],\"WSbuWy\":[\"누락된 스윔레인\"],\"WepNJF\":[\"원문을 링크로 바꿉니다. 실행 취소 시 새 파일은 유지됩니다.\"],\"Wqh8xb\":[\"줄 높이\"],\"X03-eC\":[\"값을 입력해 주세요.\"],\"XJOV1Y\":[\"활동\"],\"Xe1ILa\":[\"본문 글꼴\"],\"XicmhT\":[\"기한\"],\"XklovM\":[\"처리 중…\"],\"Y8bR2a\":[\"스윔레인만 삭제합니다. 카드 참조는 복구할 수 있습니다.\"],\"Y95oiW\":[\"검색할 수 없습니다. 새로 고침 후 다시 시도하세요.\"],\"YDa2KG\":[\"내 카드\"],\"YFdnVT\":[\"카드 상태\"],\"YHjvGb\":[\"상태 작업\"],\"YNYued\":[\"상태 ID\"],\"YOWshY\":[[\"0\"],\"/\",[\"1\"]],\"Ya7bZl\":[\"다이어그램 오류\"],\"Ybhgrk\":[[\"line\"],\"행부터 변경됨\"],\"YkOaeg\":[\"기록을 불러올 수 없습니다\"],\"Yp-Hi_\":[\"설정 열기\"],\"YrlfLi\":[\"별칭 찾는 중…\"],\"Yv_Ynx\":[\"초안 복사\"],\"Z2kuOm\":[\"집중 모드 종료\"],\"Z3B4Bu\":[\"그래프 닫기\"],\"Z801fH\":[\"카드를 만들었습니다\"],\"ZH7TVS\":[\"카드 제목\"],\"ZjtgI-\":[\"명령 팔레트\"],\"Zot9XS\":[\"카드 없음\"],\"ZqJduB\":[\"작업 공간 이름은 1~160자로 입력하세요.\"],\"ZzN-bB\":[\"아직 연결된 노트가 없습니다\"],\"_0G8xR\":[\"댓글 대화를 다시 열었습니다\"],\"_3O5R_\":[\"요청 실패\"],\"_5CsXX\":[\"완료 열\"],\"_BsotH\":[\"프로젝트 저장\"],\"_DwR-n\":[\"만드는 중…\"],\"_EsjyQ\":[\"이것 사용\"],\"_TJomP\":[\"삭제 전 카드 이동\"],\"_dqduX\":[\"다음 페이지\"],\"_kpR4w\":[\"알림\"],\"_mR0q_\":[\"로컬 그래프\"],\"_zI8pq\":[\"로그인하여 내 작업 보기\"],\"a6uhHr\":[\"굵게 (Ctrl+B)\"],\"aAIQg2\":[\"모양\"],\"aGAOGP\":[\"제목 없는 새 문서\"],\"aHKcKc\":[\"이전 페이지\"],\"aMEBsU\":[\"인증 링크가 잘못되었거나 만료되었습니다.\"],\"aXFOuf\":[\"아직 활동이 없습니다\"],\"abUZlY\":[\"세부정보 추가...\"],\"aff9zA\":[\"미리보기에는 본문 글꼴을 유지합니다.\"],\"agOeRN\":[\"이 API 명세를 렌더링할 수 없습니다.\"],\"agPptk\":[\"보통\"],\"arhExE\":[\"스윔레인 ID\"],\"awe7Et\":[\"이 파일에 다이어그램 내용이 없습니다.\"],\"b1MkzY\":[\"카드를 업데이트했습니다\"],\"b4hVKD\":[\"색상 열\"],\"bFMfbd\":[\"클라우드 동기화 확인 및 복구\"],\"bUNpV2\":[\"스윔레인 ID “\",[\"0\"],\"”이 중복되었습니다. 첫 번째 정의를 사용합니다.\"],\"blS2t4\":[\"사이드바, 도구 모음 및 설정에만 적용합니다.\"],\"bsk2Jj\":[\"AI 색인 만들기\"],\"bwOqWD\":[\"하위 카드 \",[\"1\"],\"개 중 \",[\"0\"],\"개 완료\"],\"by_svU\":[\"카드를 미할당 상태로 유지\"],\"bzjBcL\":[\"하위 카드\"],\"c-cNDn\":[\"변경 사항은 YAML 머리말에 기록됩니다.\"],\"cI58PB\":[\"보드 카드로 추출\"],\"cJ44lA\":[\"미정\"],\"cSev-j\":[\"필터\"],\"cUt8yN\":[\"변경 내용이 자동으로 저장됩니다.\"],\"c_uB_T\":[\"노트가 변경되었거나 사용할 수 없습니다. 다시 열어 보세요.\"],\"cfaWH-\":[\"라벨 추가\"],\"clDl83\":[\"사용자 이름 또는 비밀번호가 올바르지 않습니다\"],\"cnGeoo\":[\"삭제\"],\"cyGNva\":[\"명세가 비어 있습니다.\"],\"d-F6q9\":[\"생성됨\"],\"d5z6xQ\":[\"WIP 한도 \",[\"0\"]],\"dEgA5A\":[\"취소\"],\"dMtLDE\":[\"~ \"],\"dNSJLT\":[\"이름 변경 실행 취소\"],\"dXoieq\":[\"요약\"],\"ddrz1m\":[\"기한 초과\"],\"dgAb2R\":[\"선택에 추가\"],\"djfhG_\":[\"인증 코드가 잘못되었거나 만료되었습니다. 새 코드를 요청하세요.\"],\"dsLT3m\":[\"카드 만들기\"],\"e5bnvv\":[\"명조체\"],\"eVbsfp\":[\"노트 또는 PDF 찾기\"],\"ecUA8p\":[\"오늘\"],\"euc6Ns\":[\"복제\"],\"f9jgd2\":[\"표 보기\"],\"fEqHZq\":[\"하위 카드 열기\"],\"fFAIng\":[[\"0\",\"plural\",{\"one\":[\"카드 \",\"#\",\"개\"],\"other\":[\"카드 \",\"#\",\"개\"]}]],\"fMPkxb\":[\"더 보기\"],\"fOP7Wy\":[\"추가 정보\"],\"fVlS4-\":[\"스윔레인\"],\"fYcKtB\":[\"정렬: 마감\"],\"feWN2D\":[\"노트로 추출\"],\"fvImQM\":[[\"0\"],\"개 선택됨\"],\"fw-TMi\":[\"웹\"],\"fwJCtS\":[\"저장된 노트 본문에서 내용을 선택하세요\"],\"g64tSd\":[\"현재 항목 삭제\"],\"g87L9j\":[\"관계\"],\"g8JmSC\":[\"다음 달\"],\"gANddk\":[\"업로드 중…\"],\"gCdA0J\":[\"선택 영역 굵게\"],\"gLDJuJ\":[\"제목 없는 카드\"],\"gMAF3u\":[\"작업 범위\"],\"gWlA7i\":[\"보관된 카드\"],\"gpGcIe\":[\"이 보드는 읽기 전용입니다.\"],\"gzZWjO\":[\"변환할 할당 값이 없습니다.\"],\"h76AhK\":[\"편집 및 미리보기 분할 전환\"],\"h8DugX\":[\"라벨\"],\"hNmOZ7\":[\"우선순위 설정\"],\"hYgDIe\":[\"만들기\"],\"he3ygx\":[\"복사\"],\"hh4sEG\":[\"관련 있음\"],\"hnK1gR\":[\"PDF 문서\"],\"hyVzII\":[\"스윔레인\"],\"i4_LY_\":[\"작성\"],\"iROlQr\":[\"카드 세부 정보\"],\"iSLA_r\":[\"왼쪽으로 이동\"],\"iTylMl\":[\"템플릿\"],\"ifwNVS\":[\"보기 저장\"],\"ij-Elv\":[\"이미지 미리보기\"],\"j3KdWn\":[\"시스템 고정폭\"],\"j6rqDi\":[\"모두 100%로 재설정\"],\"jKibyt\":[\"배율 재설정\"],\"jXsah0\":[\"프로젝트 설정\"],\"jZlrte\":[\"색상\"],\"jzy1b8\":[\"스윔레인 편집 허용\"],\"k4b5_X\":[\"수정됨\"],\"kKHEKf\":[\"상태 표시줄의 배율을 클릭하여 확대/축소 설정을 엽니다.\"],\"kZlRKE\":[\"Mermaid 소스\"],\"klk7Go\":[\"카드를 만들 수 없습니다. 다시 시도해 주세요.\"],\"kmDANV\":[\"제목 북마크\"],\"kryGs-\":[\"카드\"],\"lCF0wC\":[\"새로고침\"],\"lCu9N3\":[\"내 작업과 받은 편지함에는 내 계정으로 찾은 담당 카드, 멘션 및 알림이 표시됩니다.\"],\"lVfMQu\":[\"전날\"],\"l_UFPv\":[\"속성\"],\"l_g7se\":[\"변환 재개\"],\"lmfeLQ\":[\"이 기기에 보기를 저장할 수 없습니다.\"],\"ltF1xa\":[\"병합 결과 저장\"],\"lujQxb\":[\"담당자를 변경했습니다\"],\"m16xKo\":[\"추가\"],\"mY6cF_\":[\"즐겨찾기 전환\"],\"mYGY3B\":[\"날짜\"],\"mZyVYU\":[\"편집기와 미리보기에 적용합니다. 단축키 변경은 문서를 바꿀 때까지 유지됩니다.\"],\"n25Lml\":[\"깊이\"],\"nGY21J\":[\"모든 노트\"],\"nH2D2X\":[\"결과 새로 고침\"],\"nNGN_D\":[\"사용자 지정 스윔레인\"],\"nTWWCZ\":[\"낮음\"],\"nabda1\":[\"카드 삭제\"],\"ndd33D\":[\"다이어그램 데이터의 압축을 풀 수 없습니다.\"],\"nfhh60\":[\"우선순위 스윔레인을 편집 가능하게 만들까요?\"],\"njJFtc\":[\"댓글 삭제\"],\"ntiMEf\":[\"댓글을 불러올 수 없습니다.\"],\"nvycQE\":[\"저장한 버전이 없습니다\"],\"o8va6N\":[\"복원됨\"],\"oPwQt4\":[\"사용자 지정 필드\"],\"oSrEf7\":[\"이전 노트\"],\"oVypmZ\":[\"연결에 실패했습니다. 네트워크를 확인하고 다시 시도하세요.\"],\"obId50\":[\"필터 \",[\"activeCount\"],\"개 적용 중\"],\"oesHMm\":[\"작업이 차단되었습니다\"],\"ojKCLU\":[\"담당자\"],\"p0Iq25\":[\"링크 삽입\"],\"p9yTeb\":[\"정렬: 제목\"],\"pCHXz0\":[\"저장한 보기 삭제\"],\"pCvwj3\":[\"추가할 새 글꼴이 없습니다\"],\"pKKcSl\":[\"해결된 대화 표시\"],\"pKxJpM\":[\"타임라인 범위 밖\"],\"pKztsX\":[\"전체 에디터에서 열기\"],\"pQ0qFh\":[\"속성을 편집하기 전에 Markdown 소스에서 YAML 헤더를 확인하세요.\"],\"pdVZUg\":[\"진행 한도 \",[\"0\"]],\"pip_Rq\":[\"사용자 지정 스윔레인 관리\"],\"pnrmSP\":[\"새 카드\"],\"pwN6Ae\":[\"열 접기\"],\"pxFAp_\":[\"늘리기\"],\"pzutoc\":[\"기울임꼴\"],\"q4BgpM\":[\"Markdown 배율\"],\"q4qbcx\":[\"노트 미리보기\"],\"qjtdW-\":[\"아직 일정이 있는 카드가 없습니다\"],\"r6ncaO\":[\"탭 닫기\"],\"r9BHFa\":[\"현재 문서의 임시 배율은 \",[\"0\"],\"%입니다. 여기에서는 기본값을 조정합니다.\"],\"rF8SEQ\":[\"댓글 편집\"],\"rFUo8o\":[\"카드 보기\"],\"rT-mCe\":[[\"0\"],\" 필터 제거\"],\"rdUucN\":[\"미리보기\"],\"rfI3Fa\":[\"하위 카드를 만들 수 없습니다. 다시 시도하세요.\"],\"rn2_2V\":[\"필터 제거\"],\"rrxmE5\":[\"코드 블록, 인라인 코드 및 소스에 사용합니다.\"],\"rvpMpc\":[\"상태 관리\"],\"s8QaQC\":[\"이 보드의 세로 열입니다. 이름을 변경해도 카드는 스윔레인 ID로 연결됩니다.\"],\"sBe1e-\":[\"내 작업\"],\"sCzmvQ\":[\"개 카드\"],\"sI9Nyw\":[\"텍스트, 태그 또는 속성\"],\"sJK6pq\":[\"권한이 없습니다\"],\"sMrYYQ\":[\"편집기 표시\"],\"sPHzr3\":[\"댓글을 삭제했습니다\"],\"sQpDn6\":[\"전체 화면 종료\"],\"sXh42F\":[\"빈 문서\"],\"sk7WH8\":[\"다음 노트\"],\"sujToP\":[\"상위\"],\"swsPIh\":[\"새 문서 만들기\"],\"sxkWRg\":[\"고급\"],\"szyaU9\":[\"먼저 로그인 코드를 요청하세요.\"],\"t-_Dpx\":[\"글꼴 검색 또는 입력\"],\"t5Pdeu\":[\"이 프로젝트에서 나에게 할당된 카드가 여기에 표시됩니다.\"],\"tEQUBk\":[\"버전 기록\"],\"tF-_sn\":[[\"cardCount\",\"plural\",{\"one\":[\"카드 \",\"#\",\"개\"],\"other\":[\"카드 \",\"#\",\"개\"]}]],\"tK2x9T\":[\"⚠ 해결할 충돌 \",[\"0\"],\"건\",[\"1\"]],\"tMuUgT\":[\"버전 복사\"],\"tOlvhk\":[\"다른 버전의 저장하지 않은 초안\"],\"tR1uEq\":[\"댓글 불러오는 중\"],\"tXkhj_\":[\"시작\"],\"t_YqKh\":[\"삭제\"],\"tfDRzk\":[\"저장\"],\"tvNblr\":[\"문서 열기 또는 만들기\"],\"uAP6ov\":[\"스윔레인 삭제\"],\"uAQUqI\":[\"상태\"],\"uBAxNB\":[\"편집기\"],\"uWPalN\":[\"중복된 스윔레인 이름 “\",[\"0\"],\"”입니다. 고유한 이름을 사용하세요.\"],\"uyJsf6\":[\"정보\"],\"vAIJhD\":[\"일일 노트 열기\"],\"vDFCs9\":[\"선택에서 제외\"],\"vJvZPY\":[\"담당자 \",[\"0\"]],\"vMTOsC\":[\"담당자 스윔레인을 편집 가능하게 만들까요?\"],\"vXIe7J\":[\"언어\"],\"vXg9Ww\":[\"보기 이름\"],\"vfYjJ_\":[\"복사하지 못했습니다.\"],\"vmswil\":[\"표 삽입 또는 서식 지정\"],\"vqKqLc\":[\"위에서부터 적용하고 없는 글꼴은 건너뛴 후 기본 설정을 사용합니다.\"],\"vvTn7f\":[\"Mermaid 다이어그램 삽입\"],\"vv_eCO\":[\"이 기기에 설정을 저장하지 못했습니다.\"],\"w7E-FA\":[\"안전하지 않은 링크를 차단했습니다. \",[\"url\"]],\"wA6_17\":[\"다이어그램이 비어 있습니다.\"],\"w_Sphq\":[\"첨부 파일\"],\"wf6Djn\":[\"기울임꼴 (Ctrl+I)\"],\"woaefe\":[\"시스템 기본값\"],\"wsMhJM\":[\"현재 배율 표시\"],\"wtw-au\":[\"완료 열로 설정\"],\"wveszt\":[\"정적 사이트 내보내기\"],\"wwu18a\":[\"아이콘\"],\"x52RAh\":[\"미완료 카드 \",[\"blockedCount\"],\"개로 차단됨\"],\"xDsmP9\":[\"일정 목록\"],\"xHe_7h\":[\"종속 관계\"],\"xUOPoQ\":[\"사용 중\"],\"xiwpRm\":[\"빠른 열기\"],\"xlx8P0\":[\"링크 제안\"],\"xt1ty_\":[\"프로젝트 키\"],\"y1eoq1\":[\"링크 복사\"],\"y6eMap\":[\"링크 대상 선택\"],\"yEbJGs\":[\"+ 필드 추가\"],\"yH8QUh\":[\"열린 노트\"],\"yKu_3Y\":[\"복원\"],\"yKxlGT\":[\"먼저 보드를 만드세요\"],\"yVY1QC\":[\"복구 저장소를 사용할 수 없습니다. 이동하기 전에 저장하세요.\"],\"yWup0j\":[\"계속하려면 다시 로그인하세요.\"],\"yXjcFl\":[\"댓글을 수정했습니다\"],\"yYALcc\":[\"이전 참고 문서\"],\"yYxB17\":[\"모두 지우기\"],\"yZ1FyC\":[\"참고 문서 닫기\"],\"ybGQtY\":[\"← 목록으로\"],\"ynYwHn\":[\"집중 모드\"],\"yp6eeC\":[\"댓글을 추가했습니다\"],\"ytfMNZ\":[\"인증 코드가 유효하지 않습니다\"],\"yx_fMc\":[\"높음\"],\"yyGEQZ\":[\"할 일 변경 실행 취소\"],\"yz7wBu\":[\"닫기\"],\"yzF66j\":[\"링크\"],\"z68Wjp\":[\"이전 카드로 돌아가기\"],\"zGKDI3\":[\"Markdown 소스에서 이 값을 편집하세요.\"],\"zOc0vf\":[\"아이콘 없음\"],\"zYCHDe\":[\"다이어그램 XML을 분석할 수 없습니다.\"],\"zga9sT\":[\"확인\"]}")
};
function Kb(e) {
	G.load(e, Gb[e] ?? Gb.en), G.activate(e);
}
//#endregion
//#region src/strings.ts
var qb = {
	en: {
		loading: "Loading board…",
		live: "Live",
		polling: (e) => `Auto-refresh · ${e}s`,
		connectionError: "Connection error",
		liveUnavailableHint: "Live updates are not available for this token — refreshing by polling.",
		retry: "Retry",
		close: "Close",
		cardReadOnlyHint: "Read-only card view",
		additionalInformation: "Additional information",
		status: "Status",
		swimlane: "Swimlane",
		unassigned: "Unassigned",
		priority: "Priority",
		assignee: "Assignee",
		start: "Start",
		due: "Due",
		reminder: "Reminder",
		archived: "Archived",
		tags: "Tags",
		attachments: "Attachments",
		notes: "Notes",
		unsafeLink: "unsafe link blocked",
		confirmDeleteCard: (e) => `Delete card "${e}"? It moves to the trash.`,
		deleteUnsupported: "This client does not support deleting cards.",
		errPropsBoth: "Pass either `client` OR `baseUrl`+`token` to <JTypeBoard>, not both.",
		errPropsNone: "<JTypeBoard> needs `baseUrl`+`token`, or an injected `client`.",
		errBoardNotFound: (e) => `Board "${e}" was not found in this workspace.`,
		errBoardAmbiguous: (e, t) => `Board name "${e}" is ambiguous: ${t.join(", ")}. Use the full path.`,
		errBoardConfigInvalid: "The board configuration document could not be parsed.",
		errCardNotFound: (e) => `Card "${e}" was not found on this board.`,
		errUnauthorized: "The token was rejected (invalid, expired, or no access to this workspace).",
		errNetwork: "Could not reach the jtype server.",
		errGeneric: (e) => `Board failed to load: ${e}`
	},
	zh: {
		loading: "正在加载看板…",
		live: "实时",
		polling: (e) => `自动刷新 · ${e}秒`,
		connectionError: "连接错误",
		liveUnavailableHint: "当前令牌不支持实时更新，已改为轮询刷新。",
		retry: "重试",
		close: "关闭",
		cardReadOnlyHint: "只读卡片视图",
		additionalInformation: "附加信息",
		status: "状态",
		swimlane: "泳道",
		unassigned: "未分配",
		priority: "优先级",
		assignee: "负责人",
		start: "开始",
		due: "截止",
		reminder: "提醒",
		archived: "已归档",
		tags: "标签",
		attachments: "附件",
		notes: "备注",
		unsafeLink: "已拦截不安全链接",
		confirmDeleteCard: (e) => `删除卡片“${e}”？它将移入回收站。`,
		deleteUnsupported: "当前客户端不支持删除卡片。",
		errPropsBoth: "<JTypeBoard> 的 `client` 与 `baseUrl`+`token` 只能二选一。",
		errPropsNone: "<JTypeBoard> 需要 `baseUrl`+`token`，或注入 `client`。",
		errBoardNotFound: (e) => `在该工作区中找不到看板“${e}”。`,
		errBoardAmbiguous: (e, t) => `看板名“${e}”有歧义：${t.join("、")}。请使用完整路径。`,
		errBoardConfigInvalid: "看板配置文档无法解析。",
		errCardNotFound: (e) => `在该看板中找不到卡片“${e}”。`,
		errUnauthorized: "令牌被拒绝（无效、过期或无该工作区权限）。",
		errNetwork: "无法连接 jtype 服务器。",
		errGeneric: (e) => `看板加载失败：${e}`
	},
	ja: {
		loading: "ボードを読み込み中…",
		live: "ライブ",
		polling: (e) => `自動更新 · ${e}秒`,
		connectionError: "接続エラー",
		liveUnavailableHint: "このトークンではライブ更新を利用できないため、ポーリングで更新します。",
		retry: "再試行",
		close: "閉じる",
		cardReadOnlyHint: "読み取り専用のカード表示",
		additionalInformation: "追加情報",
		status: "ステータス",
		swimlane: "スイムレーン",
		unassigned: "未割り当て",
		priority: "優先度",
		assignee: "担当者",
		start: "開始",
		due: "期限",
		reminder: "リマインダー",
		archived: "アーカイブ済み",
		tags: "タグ",
		attachments: "添付ファイル",
		notes: "メモ",
		unsafeLink: "安全でないリンクをブロックしました",
		confirmDeleteCard: (e) => `カード「${e}」を削除しますか？ごみ箱に移動します。`,
		deleteUnsupported: "このクライアントはカードの削除に対応していません。",
		errPropsBoth: "<JTypeBoard> には `client` か `baseUrl`+`token` のどちらか一方のみを渡してください。",
		errPropsNone: "<JTypeBoard> には `baseUrl`+`token` または `client` が必要です。",
		errBoardNotFound: (e) => `ワークスペースにボード「${e}」が見つかりません。`,
		errBoardAmbiguous: (e, t) => `ボード名「${e}」が曖昧です：${t.join("、")}。フルパスを使用してください。`,
		errBoardConfigInvalid: "ボード設定ドキュメントを解析できませんでした。",
		errCardNotFound: (e) => `このボードにカード「${e}」が見つかりません。`,
		errUnauthorized: "トークンが拒否されました（無効・期限切れ・権限なし）。",
		errNetwork: "jtype サーバーに接続できません。",
		errGeneric: (e) => `ボードの読み込みに失敗しました：${e}`
	},
	ko: {
		loading: "보드를 불러오는 중…",
		live: "실시간",
		polling: (e) => `자동 새로고침 · ${e}초`,
		connectionError: "연결 오류",
		liveUnavailableHint: "이 토큰은 실시간 업데이트를 지원하지 않아 폴링으로 새로고침합니다.",
		retry: "다시 시도",
		close: "닫기",
		cardReadOnlyHint: "읽기 전용 카드 보기",
		additionalInformation: "추가 정보",
		status: "상태",
		swimlane: "스윔레인",
		unassigned: "미할당",
		priority: "우선순위",
		assignee: "담당자",
		start: "시작",
		due: "마감",
		reminder: "알림",
		archived: "보관됨",
		tags: "태그",
		attachments: "첨부파일",
		notes: "메모",
		unsafeLink: "안전하지 않은 링크 차단됨",
		confirmDeleteCard: (e) => `카드 "${e}"을(를) 삭제할까요? 휴지통으로 이동합니다.`,
		deleteUnsupported: "이 클라이언트는 카드 삭제를 지원하지 않습니다.",
		errPropsBoth: "<JTypeBoard>에는 `client` 또는 `baseUrl`+`token` 중 하나만 전달하세요.",
		errPropsNone: "<JTypeBoard>에는 `baseUrl`+`token` 또는 `client`가 필요합니다.",
		errBoardNotFound: (e) => `워크스페이스에서 보드 "${e}"을(를) 찾을 수 없습니다.`,
		errBoardAmbiguous: (e, t) => `보드 이름 "${e}"이(가) 모호합니다: ${t.join(", ")}. 전체 경로를 사용하세요.`,
		errBoardConfigInvalid: "보드 설정 문서를 해석할 수 없습니다.",
		errCardNotFound: (e) => `이 보드에서 카드 "${e}"을(를) 찾을 수 없습니다.`,
		errUnauthorized: "토큰이 거부되었습니다(무효, 만료 또는 권한 없음).",
		errNetwork: "jtype 서버에 연결할 수 없습니다.",
		errGeneric: (e) => `보드를 불러오지 못했습니다: ${e}`
	}
};
function Jb(e) {
	return qb[e] ?? qb.en;
}
//#endregion
//#region src/JTypeBoard.tsx
var Yb = 8;
function Xb(e, t, n) {
	return `${e}/${t}${n === 0 ? "" : `-${n + 1}`}.md`;
}
function Zb(e) {
	if (e instanceof Fg) return e.status === 409 || e.code.toLowerCase().includes("conflict");
	if (!e || typeof e != "object") return !1;
	let t = e;
	return t.status === 409 || typeof t.code == "string" && t.code.toLowerCase().includes("conflict");
}
function Qb(e) {
	return JSON.stringify(Wh({
		...e,
		version: 1
	}));
}
function $b({ workspaceId: e, boardRef: t, baseUrl: n, token: r, client: i, readOnly: a = !1, currentUser: o, viewState: s, onViewStateChange: c, live: u = !0, pollIntervalMs: d = 3e4, initialCardPath: p, additionalCardRoots: m, onCardOpen: h, renderCardSupplement: g, onConnectionChange: v, locale: x, className: T, style: E }) {
	let D = x ?? "en", O = Jb(D), k = y(null);
	k.current !== D && (k.current = D, Kb(D));
	let A = i && (n || r) ? O.errPropsBoth : !i && (!n || !r) ? O.errPropsNone : null, j = _(() => A ? null : i || Ig({
		baseUrl: n,
		token: r
	}), [
		i,
		n,
		r,
		A
	]), M = Math.max(5e3, d), N = (m ?? []).map((e) => e.trim().replace(/\\/g, "/").replace(/^\.\/+/, "").replace(/\/+$/, "")).filter((e) => e !== "" && !e.startsWith("/") && e.split("/").every((e) => e !== "" && e !== "." && e !== "..")).filter((e, t, n) => n.indexOf(e) === t).join("\0"), P = m !== void 0, F = _(() => P ? N ? N.split("\0") : [] : void 0, [N, P]), [I, L] = b(null), [R, z] = b(""), [B, V] = b(""), [te, H] = b("polling"), [U, ne] = b(null), [re, ie] = b(p), [ae, oe] = b({ version: 1 }), W = _(() => I ? Gh(Bg(I.config, I.boardDir)) : { version: 1 }, [I]), se = _(() => Wh({
		...W,
		...ae,
		...s ?? {},
		version: 1
	}), [
		s,
		ae,
		W
	]), ce = s !== void 0, le = _(() => s ? Qb(s) : "", [s]), ue = y(""), de = y(se);
	de.current = se;
	let fe = y(a);
	fe.current = a;
	let pe = y(""), me = y(null), he = y(null), ge = y(/* @__PURE__ */ new Map()), _e = y(null), ve = y(null), ye = y(v);
	ye.current = v;
	let be = y(O);
	be.current = O, f(() => {
		ie(p);
	}, [
		j,
		e,
		t,
		p
	]), f(() => {
		ue.current = "";
	}, [
		t,
		le,
		e
	]), f(() => {
		if (!re || !I?.cards.some((e) => e.id === re)) return;
		let e = window.setTimeout(() => ie(void 0), 0);
		return () => window.clearTimeout(e);
	}, [re, I]);
	let xe = (e) => {
		let n = be.current;
		return e instanceof Lg ? e.code === "board_not_found" ? n.errBoardNotFound(t) : e.code === "board_ref_ambiguous" ? n.errBoardAmbiguous(t, e.candidates) : e.code === "board_config_invalid" ? n.errBoardConfigInvalid : n.errGeneric(e.message) : e instanceof Fg ? e.status === 401 || e.status === 403 ? n.errUnauthorized : e.status === 0 && e.code === "network_error" ? n.errNetwork : n.errGeneric(e.code) : n.errGeneric(e instanceof Error ? e.message : String(e));
	}, Se = y(xe);
	Se.current = xe, f(() => {
		if (!j) return;
		let n = !1, r = null, i = null, a = null, o = null, s = !1, c = !1;
		he.current = null, L(null), z(""), V(""), ne(null), oe({ version: 1 }), pe.current = "";
		let l = (e) => {
			n || (H(e), ve.current !== e && (ve.current = e, ye.current?.(e)));
		}, d = async () => {
			try {
				let r = await Gg(j, e, t, ge.current, F);
				return n ? null : (he.current = r, L(r), z(""), V(""), l(s ? "live" : "polling"), r);
			} catch (e) {
				if (n) return null;
				let t = Se.current(e);
				return he.current ? V(t) : z(t), l("error"), null;
			}
		};
		_e.current = d;
		let f = () => {
			r = setTimeout(async () => {
				n || (s || await d(), n || f());
			}, M);
		}, p = (t) => {
			n || !u || c || !j.subscribeBoardEvents || (o = j.subscribeBoardEvents(e, t, {
				onEvent: () => {
					a && clearTimeout(a), a = setTimeout(() => void d(), 300);
				},
				onUp: () => {
					s = !0, l("live");
				},
				onDown: ({ permanent: e }) => {
					s = !1, !n && (he.current && l("polling"), e ? c = !0 : i = setTimeout(() => p(t), 3e4));
				}
			}));
		};
		return d().then((e) => {
			n || (e && p(e.config.id), f());
		}), () => {
			n = !0, r && clearTimeout(r), i && clearTimeout(i), a && clearTimeout(a), o?.(), _e.current = null;
		};
	}, [
		j,
		e,
		t,
		u,
		M,
		F
	]);
	let Ce = _(() => {
		let t = () => _e.current?.() ?? Promise.resolve(null), n = () => {
			if (fe.current) throw Error("This board is read-only.");
		}, r = (e) => {
			let t = de.current;
			return {
				...e.config,
				groupBy: t.groupBy ?? e.config.groupBy,
				swimlaneBy: t.swimlaneBy ?? (t.groupBy ? void 0 : e.config.swimlaneBy)
			};
		}, i = async (e) => {
			try {
				await e();
			} catch (e) {
				V(Se.current(e));
			}
		}, a = async (t, r) => {
			let i = he.current;
			if (!i || !j) return;
			n();
			let a = i.metaByPath.get(t), o = await j.saveDocument(e, {
				relativePath: t,
				content: r,
				baseContentHash: a?.contentHash,
				baseContent: a?.content
			});
			if (a) {
				let e = he.current;
				if (!e) return;
				let n = new Map(e.metaByPath);
				n.set(t, {
					...n.get(t) ?? a,
					content: r,
					contentHash: o.contentHash
				});
				let i = {
					...e,
					metaByPath: n
				};
				he.current = i, L((t) => t === e ? i : t);
			}
		};
		return {
			refresh: () => void t(),
			setConfig: async (r) => {
				try {
					let i = he.current;
					if (!i || !j) return;
					n();
					let a = {
						...i.config,
						...r
					};
					await j.saveDocument(e, {
						relativePath: i.boardRelativePath,
						content: JSON.stringify(a, null, 2),
						baseContentHash: i.boardDoc.contentHash,
						baseContent: i.boardDoc.content
					}), await t();
				} catch (e) {
					throw V(Se.current(e)), e;
				}
			},
			createCard: async (i, a, o) => {
				let s = he.current;
				if (!(!s || !j)) try {
					n();
					let c = r(s), l = dr(c), u = pr(l, i, o), d = s.cards.filter((e) => yr(e, c) === u).reduce((e, t) => Math.max(e, t.position), -1) + 1, f = Hg(Hg(jn("", {
						title: a,
						board: s.config.id,
						status: l === "status" ? u : s.config.columns[0]?.key ?? "todo",
						position: String(d)
					}), fr(l, u)), o ?? {}), p = sr(a), m = null;
					for (let r = 0; r < Yb; r += 1) {
						n();
						let i = Xb(s.boardDir, p, r);
						if (!s.metaByPath.has(i)) try {
							return await j.saveDocument(e, {
								relativePath: i,
								content: f,
								createOnly: !0
							}), await t(), i;
						} catch (e) {
							if (!Zb(e)) throw e;
							m = e;
						}
					}
					throw m ?? /* @__PURE__ */ Error("Could not allocate a unique Card path.");
				} catch (e) {
					throw V(Se.current(e)), e;
				}
			},
			updateCard: async (e, n) => {
				try {
					let r = he.current, i = r?.metaByPath.get(e);
					if (!r || !i) return;
					await a(e, Hg(i.content, n)), await t();
				} catch (e) {
					throw V(Se.current(e)), e;
				}
			},
			updateCards: async (e, r) => {
				try {
					n();
					let i = he.current;
					if (!i) return;
					let o = e.find((e) => !i.metaByPath.has(e.cardId));
					if (o) throw Error(`Card metadata is missing for ${o.cardId}.`);
					let s = 0;
					for (let t of e) {
						let n = i.metaByPath.get(t.cardId);
						await a(t.cardId, Hg(n.content, t.patch)), s += 1, r?.(s, e.length);
					}
					await t();
				} catch (e) {
					throw await t(), V(Se.current(e)), e;
				}
			},
			moveCard: (e, n, o) => i(async () => {
				let i = he.current;
				if (!i || !j) return;
				let s = r(i), c = dr(s), l = i.metaByPath.get(e);
				if (!l) return;
				if (c !== "status") {
					let r = i.cards.find((t) => t.id === e);
					if (!r || yr(r, s) === n) return;
					await a(e, Hg(l.content, fr(c, n))), await t();
					return;
				}
				let u = i.cards.filter((t) => t.columnKey === n && t.id !== e).sort((e, t) => e.position - t.position), d = i.cards.find((t) => t.id === e);
				d && u.splice(Math.max(0, Math.min(o, u.length)), 0, d);
				for (let t = 0; t < u.length; t++) {
					let r = u[t];
					if (!r) continue;
					let o = i.metaByPath.get(r.id);
					if (!o || r.id !== e && r.position === t && r.columnKey === n) continue;
					let { data: s, body: c } = An(o.content);
					await a(r.id, jn(c, {
						...s,
						status: n,
						position: String(t)
					}));
				}
				await t();
			}),
			deleteCard: async (r) => {
				let a = he.current, o = a?.metaByPath.get(r.id);
				if (!(!a || !o || !j)) {
					if (!j.deleteDocument) {
						V(be.current.deleteUnsupported);
						return;
					}
					window.confirm(be.current.confirmDeleteCard(r.title)) && await i(async () => {
						n(), await j.deleteDocument(e, o.id), await t();
					});
				}
			}
		};
	}, [
		j,
		e,
		a
	]), we = _(() => Pg(Ce, () => fe.current), [Ce]), Te = _(() => I ? Bg(I.config, I.boardDir) : null, [I]);
	f(() => {
		!I || !Te || pe.current === I.config.id || (pe.current = I.config.id, oe(Gh(Te)));
	}, [I, Te]);
	let Ee = l((e) => {
		let t = Wh(e), n = Qb(t);
		ce || oe((e) => Qb(e) === n ? e : t), ue.current !== n && (ue.current = n, c?.(t));
	}, [ce, c]), De = U ? I?.cards.find((e) => e.id === U) ?? null : null, Oe = p && I && !I.cards.some((e) => e.id === p) ? O.errCardNotFound(p) : "", ke = () => {
		ne(null);
		let e = me.current;
		me.current = null, e && requestAnimationFrame(() => e.focus());
	}, Ae = h ?? (a ? (e) => {
		me.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, ne(e.id);
	} : void 0), je;
	return je = A ? /* @__PURE__ */ C(ex, { message: A }) : !I && R ? /* @__PURE__ */ C(ex, {
		message: R,
		retryLabel: O.retry,
		onRetry: () => void _e.current?.()
	}) : !I || !Te ? /* @__PURE__ */ C("div", {
		className: "flex h-full items-center justify-center bg-[#fbfdfb] p-8 text-sm text-stone-500",
		children: O.loading
	}) : /* @__PURE__ */ w(S, { children: [
		/* @__PURE__ */ C(ee, {
			i18n: G,
			children: /* @__PURE__ */ C(Ng, {
				config: Te,
				cards: I.cards,
				actions: we,
				viewState: se,
				onViewStateChange: Ee,
				error: B || Oe || void 0,
				initialCardId: re,
				readOnly: a,
				currentUser: o,
				onCardOpen: Ae,
				peekComponent: !a && !h ? Sh : void 0,
				renderCardSupplement: g,
				portalClassName: "jtb-scope"
			})
		}),
		De && a && !h && I && /* @__PURE__ */ C(Wb, {
			card: De,
			config: I.config,
			strings: O,
			supplement: g?.(De),
			onClose: ke
		}),
		/* @__PURE__ */ C(tx, {
			state: te,
			strings: O,
			pollSecs: Math.round(M / 1e3),
			liveWanted: u
		})
	] }), /* @__PURE__ */ C("div", {
		className: `jtb-scope jtb-root ${T ?? ""}`,
		style: E,
		"data-jtype-board": t,
		children: je
	});
}
function ex({ message: e, retryLabel: t, onRetry: n }) {
	return /* @__PURE__ */ w("div", {
		className: "flex h-full flex-col items-center justify-center gap-3 bg-[#fbfdfb] p-8 text-center",
		children: [
			/* @__PURE__ */ C(V, {
				className: "h-9 w-9 text-amber-500",
				"aria-hidden": !0
			}),
			/* @__PURE__ */ C("p", {
				className: "max-w-md break-words text-sm text-stone-600",
				children: e
			}),
			n && t && /* @__PURE__ */ C("button", {
				type: "button",
				onClick: n,
				className: "rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600 hover:border-brand/40 hover:text-brand-dark",
				children: t
			})
		]
	});
}
function tx({ state: e, strings: t, pollSecs: n, liveWanted: r }) {
	let i = e === "live" ? t.live : e === "polling" ? t.polling(n) : t.connectionError, a = e === "live" ? "bg-emerald-500" : e === "polling" ? "bg-stone-400" : "bg-red-500";
	return /* @__PURE__ */ w("div", {
		className: "pointer-events-none absolute bottom-2 right-2 z-40 inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/90 px-2 py-0.5 text-[11px] text-stone-500 shadow-sm",
		title: e === "polling" && r ? t.liveUnavailableHint : void 0,
		children: [/* @__PURE__ */ C("span", {
			className: `h-1.5 w-1.5 rounded-full ${a}`,
			"aria-hidden": !0
		}), i]
	});
}
//#endregion
export { Fg as JTypeApiError, $b as JTypeBoard, Lg as JTypeBoardError, Ig as createJTypeClient, Rg as resolveBoardDoc };
