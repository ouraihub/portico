// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/utils.js
var e = Array.isArray, t = Array.prototype.indexOf, n = Array.prototype.includes, r = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible;
function d(e) {
	return typeof e == "function";
}
var f = () => {};
function p(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function m() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function h(e, t, n = !1) {
	return e === void 0 ? n ? t() : t : e;
}
function g(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0) return Array.from(e);
	if (!(Symbol.iterator in Object(e))) {
		let n = Math.min(t, e.length);
		return Array.from({ length: n }, (t, n) => e[n]);
	}
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/constants.js
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, x = 8192, S = 16384, C = 32768, w = 1 << 25, T = 65536, E = 1 << 19, ee = 1 << 20, te = 1 << 25, ne = 1 << 21, D = 1 << 22, O = 1 << 23, k = 1 << 26, re = Symbol("$state"), ie = Symbol("component"), ae = Symbol("legacy props"), A = Symbol("attributes"), oe = Symbol("class"), se = Symbol("style"), ce = Symbol("text"), le = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var j = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), M = {}, N = Symbol("uninitialized"), ue = "http://www.w3.org/2000/svg";
function P() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function de(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function fe() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function pe() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/hydration.js
var F = !1;
function me(e) {
	F = e;
}
var he;
function ge(e) {
	if (e === null) throw de(), M;
	return he = e;
}
function _e() {
	return ge(/* @__PURE__ */ yn(he));
}
function I(e) {
	if (F) {
		if (/* @__PURE__ */ yn(he) !== null) throw de(), M;
		he = e;
	}
}
function ve(e = 1) {
	if (F) {
		for (var t = e, n = he; t--;) n = /* @__PURE__ */ yn(n);
		he = n;
	}
}
function ye(e = !0) {
	for (var t = 0, n = he;;) {
		if (kn(n) === 8) {
			var r = zn(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ yn(n);
		e && In(n), n = i;
	}
}
function be(e) {
	if (!e || kn(e) !== 8) throw de(), M;
	return zn(e) ?? "";
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/equality.js
function xe(e) {
	return e === this.v;
}
function Se(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Ce(e) {
	return !Se(e, this.v);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/errors.js
function we(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Te(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function Ee(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function De() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Oe(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function ke() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ae() {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
function je(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Me() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ne() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Pe() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Fe() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/index.js
var Ie = !1;
function Le() {
	Ie = !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var Re = [];
function ze() {
	var e = Re;
	Re = [], p(e);
}
function Be(e) {
	if (Re.length === 0 && !Tt) {
		var t = Re;
		queueMicrotask(() => {
			t === Re && ze();
		});
	}
	Re.push(e);
}
function Ve() {
	for (; Re.length > 0;) ze();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/status.js
var He = ~(y | b | v);
function Ue(e, t) {
	e.f = e.f & He | t;
}
function We(e) {
	e.f & 512 || e.edges === null ? Ue(e, v) : Ue(e, b);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/context.js
function Ge(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function Ke(e, t) {
	return e === null && we(t), e.c ??= new Map(Ge(e) || void 0);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/context.js
var qe = null;
function Je(e) {
	qe = e;
}
function Ye(e) {
	return Ke(qe, "getContext").get(e);
}
function Xe(e, t = !1, n) {
	qe = {
		p: qe,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: Ur,
		l: Ie && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function Ze(e) {
	var t = qe, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) lr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, qe = t.p, Qe(e);
}
function Qe(e = {}) {
	return i(e, ie, { value: !0 }), e;
}
function $e() {
	return !Ie || qe !== null && qe.l === null;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var et = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function tt(e, t, n, r) {
	r(t.map($e() ? rt : at));
}
function nt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function rt(e) {
	var t = 2 | y;
	return Ur !== null && (Ur.f |= E), {
		ctx: qe,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: xe,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: N,
		wv: 0,
		parent: Ur,
		ac: null
	};
}
var it = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function L(e) {
	let t = /* @__PURE__ */ rt(e);
	return Kr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function at(e) {
	let t = /* @__PURE__ */ rt(e);
	return t.equals = Ce, t;
}
function ot(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) xr(t[n]);
	}
}
function st(e) {
	var t = Ur, n = e.parent;
	if (!Ir && n !== null && e.v !== N && n.f & 24576) return P(), We(e), e.v;
	Wr(n);
	try {
		return ot(e), bi(e);
	} finally {
		Wr(t);
	}
}
function ct(e) {
	var t = e;
	if (mi(t)) {
		var n = St?.records, r = n?.get(t);
		r !== void 0 && di(r.deps, r.dv) ? (n.delete(t), Di(t, r)) : st(t);
	}
}
function lt(e) {
	var t = xt, n = t.get(e);
	if (n !== void 0 || ri !== null && !(e.f & 512) && (n = si(e), n !== void 0)) return n;
	var r = ii, i = St, a = bt.get(e), o = a ?? e, s = a === void 0 ? (e.f & k) !== 0 : a.assigned, c = i.get_record(e);
	return s && !fi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && di(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && di(e.deps, e.dv) ? n = e : (st(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : ri !== null && ci(e, n, r), n;
}
function ut(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Mi(t), yr(t));
}
function dt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Ni(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var ft = null, pt = null, mt = null, ht = null, gt = null;
function _t(e) {
	gt = e;
}
function vt(e) {
	var t = gt = {
		reverted_values: new Map(gt?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: gt
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function yt(e) {
	for (var t = gt; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var bt = null, xt = null, St = null, Ct = null, wt = /* @__PURE__ */ new Set(), Tt = !1, Et = null, Dt = null, Ot = 0, kt = null, At = 0, jt = 1, Mt = null, Nt = class e {
	id = jt++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = /* @__PURE__ */ new Map();
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = [];
	#i = null;
	#a = /* @__PURE__ */ new Map();
	#o = [];
	#s = /* @__PURE__ */ new Set();
	#c = /* @__PURE__ */ new Set();
	is_fork = !1;
	merged = null;
	merge_requests = /* @__PURE__ */ new Set();
	#l = !1;
	constructor() {
		pt === null ? ft = pt = this : (pt.next = this, this.prev = pt), pt = this;
	}
	#u() {
		return !1;
	}
	#d(e) {
		return this.#s.has(e) || !!(e.f & 33554432) && !this.#c.has(e);
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#d(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		this.#s.add(e), this.#c.delete(e);
	}
	unskip_effect(e) {
		(this.#s.delete(e) || !this.#c.has(e) && (e.f & 33554432 || this.folded.some((t) => t.#s.has(e)))) && this.revalidate_branch(e), this.#c.add(e);
	}
	unskip_new_effect(e) {
		this.#c.add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#d(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, b), this.revalidate_branch(t));
		}
	}
	#f() {
		var e = [];
		for (let i of this.#o) if (!(i.f & 16384 || !(i.f & 6144))) {
			for (var t = i, n = !1; t.parent !== null;) {
				t = t.parent;
				var r = t.f;
				if (r & 96) {
					if (!(r & 1024)) {
						n = !0;
						break;
					}
					t.f ^= v;
				}
			}
			n || e.push(t);
		}
		return this.#o = [], e;
	}
	#p() {
		for (var e = this; e !== null;) e = e.#m();
	}
	#m() {
		if (mt = ht = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (gt?.derived_cache.clear(), this.started = !0, Mt = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#S(e, t);
			this.#a.clear();
		}
		this.activate();
		for (var n = Et = [], r = [], i = Dt = []; this.#o.length > 0;) {
			Ot++ > 1e3 && (this.#w(), Ft());
			for (let e of this.#f()) try {
				this.#h(e, n, r);
			} catch (t) {
				throw Gt(e, !0), this.#u() || this.discard(), t;
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (mt = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, b);
		}
		if (Et = null, Dt = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, nt).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#b(r), this.#b(n);
				for (var o = this, s = e.length; s--;) {
					var c = e[s];
					c !== o && (c.#v(o), o = c);
				}
				return o;
			}
		}
		if (this.#u()) {
			this.#b(r), this.#b(n);
			for (let e of this.#s) Gt(e);
			return i.length > 0 ? mt : null;
		}
		let l = this.#g();
		if (l) return this.#b(r), this.#b(n), l.#v(this), l;
		this.#C(!0), this.#x(this.#e);
		var u = It, d = Lt;
		try {
			It = !0, Vt(n, Vt(r));
		} finally {
			It = u, Lt = d;
		}
		this.#i?.resolve();
		var f = mt;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && gt !== null) for (let [e, t] of gt.reverted_values) f.previous.get(e)?.wv !== t.wv && gt.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= v;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= v : i & 4 ? t.push(r) : mi(r) && Ni(r);
				var o = r.first;
				if (o !== null) {
					r = o;
					continue;
				}
			}
			for (; r !== null;) {
				var s = r.next;
				if (s !== null) {
					r = s;
					break;
				}
				r = r.parent;
			}
		}
	}
	#g() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#_(e)) return e;
		return null;
	}
	#_(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#v(e) {
		for (let t of e.merge_requests) this.merge_requests.add(t);
		e.merge_requests.clear();
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.async_deriveds) {
			let e = this.async_deriveds.get(t);
			e && e !== n && n.promise.then(e.resolve, e.reject), this.async_deriveds.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.async_deriveds.clear(), e.#n.size > 0) {
			for (let [t, n] of e.#n) this.#n.set(t, (this.#n.get(t) ?? 0) + n);
			e.#n.clear();
		}
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a.size > 0) {
			for (let [t, n] of e.#a) this.#y(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#w();
	}
	#y(e, t) {
		(t === 2048 || this.#a.get(e) !== 2048) && this.#a.set(e, t);
	}
	#b(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (y | b);
			r !== 0 && (this.#y(n, n.dv === null ? b : r), Ue(n, v));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Ht(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === N && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & O) !== 0,
			assigned: (e.f & k) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Ir ? yt(e) : a !== void 0 && (gt?.reverted_values.set(e, a), gt?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : li(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & D) !== 0
		};
		this.current.set(e, s), It && (Lt ??= /* @__PURE__ */ new Set()).add(e), bt?.set(e, s), n && ai(), xt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Ut(e, s), n || (kt = null, At = 0, this.mark(e, y, i), kt = null, dr && Kt.size > 0 && qt === 0 && en());
	}
	deactivate() {
		mt = ht = bt = xt = St = null;
	}
	flush() {
		var e = vt(this.previous);
		try {
			if (this.#p(), wt.size > 0) for (let e of wt) wt.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			Ot = 0, Ct = null, Et = null, Dt = null, gt = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#x(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(it);
		this.#w(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		this.#e.set(e, zt?.size ? zt : null);
	}
	ondiscard(e) {
		this.#t.set(e, zt?.size ? zt : null);
	}
	#x(e) {
		zi(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = vt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					gt = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (mt === null) {
			let t = mt = new e();
			ht === null && !Tt && Be(() => {
				t.started || t.flush();
			});
		}
		return mt;
	}
	activate() {
		mt = this, St = this, Mt !== this.id && (Mt = null), bt = xt = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = $e(), a = r.length;
			if (At += a, At > 1e5 && kt === null && (kt = /* @__PURE__ */ new Set()), kt !== null) {
				if (kt.has(e)) return;
				kt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== Ur) {
					var l = (c & y) === 0;
					if (dr && c & 131072) this.is_fork || (l && Ue(s, t), Kt.add(s));
					else if (c & 2) {
						l && Ue(s, t);
						var u = s;
						xt?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && Rt !== null && (Ue(d, t), Rt.add(d)), n === null ? this.schedule(d, t) : (Ue(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Ct = e, St !== null && St !== this && e !== Br) this.#y(e, e.f & 2097152 ? t : b);
		else {
			if (ht !== this && Br === null) {
				if (this.prev !== null || this.next !== null || this.is_fork) {
					this.#y(e, b);
					return;
				}
				t = b;
			}
			this.#S(e, t);
		}
	}
	#S(e, t) {
		e.f & 2048 || Ue(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && _i(i) && !_i(r);
				if (e && !n && (Di(r, i), r.f & 4194304)) for (let e = ft; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(it);
				ki(r);
			}
		}
	}
	#w() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? ft = t : e.next = t, t === null ? pt = e : t.prev = e, this.linked = !1, this.#C();
		}
	}
};
function Pt(e) {
	var t = Tt, n = St === mt ? null : St;
	Tt = !0;
	try {
		var r;
		for (e && (Pt(), r = e());;) {
			if (Ve(), mt === null) return r;
			mt.flush();
		}
	} finally {
		Tt = t, St = n;
	}
}
function Ft() {
	try {
		ke();
	} catch (e) {
		nr(e, Ct);
	}
}
var It = !1, Lt = null, Rt = null, zt = null;
function Bt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Vt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !mt?.is_skipped(i) && !Bt(i) && mi(i)) {
			Rt = /* @__PURE__ */ new Set();
			var a = Qr;
			if (Ni(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Cr(i), Rt?.size > 0) {
				var o = gt;
				t !== null && vt(t);
				var s = zt;
				zt = new Map(t);
				try {
					for (let e of Rt) {
						if (e.f & 24576 || mt?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Rt.has(n) && (Rt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || mt?.is_skipped(n) || Ni(n);
						}
					}
				} finally {
					zt = s, Rt?.clear(), gt = o;
				}
			}
			if (Qr !== a && mt !== null && Lt !== null) for (let e of Lt) {
				var c = mt.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Lt?.clear();
	}
	return Rt = null, t;
}
function Ht(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function Ut(e, t) {
	ai(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | O : e.f & ~O, e.f & 2 && (e.f |= k, We(e));
}
function Wt(e) {
	var t = bt, n = xt, r = St;
	bt = xt = St = null;
	try {
		e();
	} finally {
		bt = t, xt = n, St = r;
	}
}
function Gt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		Ue(e, v);
		for (var n = e.first; n !== null;) Gt(n, t), n = n.next;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dev/tracing.js
var Kt = /* @__PURE__ */ new Set(), qt = 0;
function Jt(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: xe,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function R(e, t) {
	let n = Jt(e, t);
	return Kr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Yt(e, t = !1, n = !0) {
	let r = Jt(e);
	return t || (r.equals = Ce), Ie && n && qe !== null && qe.l !== null && (qe.l.s ??= []).push(r), r;
}
function Xt(e) {
	Br !== null && (!Vr || Br.f & 131072) && $e() && Br.f & 4325394 && (Gr === null || !Gr.has(e)) && Pe();
}
function z(e, t, n = !1) {
	return Xt(e), Zt(e, t, n);
}
function Zt(e, t, n = !1) {
	return $t(e, n ? sn(t) : t, Dt);
}
function Qt(e, t) {
	return Xt(e), $t(e, t, Dt);
}
function $t(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = bt?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Nt.ensure();
		(e.f & 67110914) == 2050 && st(e), a.capture(e, t, r, !1, n), $e() && Ur !== null && Ur.f & 1024 && !(Ur.f & 96) && (Xr === null ? Zr([e]) : Xr.push(e));
	} else Ir && yt(e);
	return t;
}
function en() {
	Wt(tn);
}
function tn() {
	for (let e of Kt) {
		e.f & 1024 && Ue(e, b);
		let t;
		try {
			t = mi(e);
		} catch {
			t = !0;
		}
		t && Ni(e);
	}
	Kt.clear();
}
function nn(e, t = 1) {
	var n = W(e), r = t === 1 ? n++ : n--;
	return Qt(e, n), r;
}
function rn(e) {
	Zt(e, e.v + 1);
}
function an(e) {
	return (bt?.get(e) ?? e).v;
}
function on(e) {
	return ((Ir && e.wv <= Lr ? gt?.reverted_values.get(e) : void 0) ?? bt?.get(e) ?? e).v;
}
function sn(t) {
	if (typeof t != "object" || !t || re in t || ie in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ R(0), u = null, d = ei, f = (e) => {
		if (ei === d) return e();
		var t = Br, n = ei;
		Hr(null), ti(d);
		var r = e();
		return Hr(t), ti(n), r;
	};
	i && r.set("length", /* @__PURE__ */ R(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : N, n = /* @__PURE__ */ R(e, u);
		try {
			n.v = sn(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Me(), Xt(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ R(n.value, u);
				return r.set(t, e), e;
			}) : Zt(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			Xt(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (Zt(n, N), rn(o)), !0;
		},
		get(e, n, i) {
			if (n === re) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ R(sn(s ? e[n] : N), u)), r.set(n, o)), o !== void 0) {
				var c = W(o);
				return c === N ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = W(i);
				if (a === N) return;
				if (n && "value" in n) n.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return n;
		},
		has(e, t) {
			if (t === re) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (Ur !== null || Br !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ R(i ? sn(e[t]) : N, u)), r.set(t, n)), W(n) !== N) : i;
		},
		set(e, t, n, s) {
			Xt(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < an(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && Zt(d, N);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), Zt(c, sn(n)), r.set(t, c));
			else {
				l = an(c) !== N;
				var h = f(() => sn(n));
				Zt(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= an(g) && Zt(g, _ + 1);
				}
				rn(o);
			}
			return !0;
		},
		ownKeys(e) {
			W(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || on(t) !== N;
			});
			for (var [n, i] of r) on(i) !== N && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Ne();
		}
	});
}
function cn(e) {
	try {
		if (typeof e == "object" && e && re in e) return e[re];
	} catch {}
	return e;
}
function ln(e, t) {
	return Object.is(cn(e), cn(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var un, dn, fn = Ae, pn = Ae;
function mn() {
	if (un === void 0) {
		un = window, dn = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		fn = a(t, "firstChild").get, pn = a(t, "nextSibling").get, u(e) && (e[oe] = void 0, e[A] = null, e[se] = void 0, e.__e = void 0), u(n) && (n[ce] = void 0);
	}
}
function hn(e) {
	return document.createTextNode(e);
}
function gn() {
	return document.createTextNode("");
}
function _n() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function vn(e) {
	return fn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function yn(e) {
	return pn.call(e);
}
function B(e, t) {
	if (!F) return /* @__PURE__ */ vn(e);
	var n = /* @__PURE__ */ vn(he);
	if (n === null) n = Nn(he, gn());
	else if (t && kn(n) !== 3) {
		var r = gn();
		return Pn(n, r), ge(r), r;
	}
	return t && Dn(n), ge(n), n;
}
function bn(e, t = !1) {
	if (!F) {
		var n = /* @__PURE__ */ vn(e);
		return On(n) && zn(n) === "" ? /* @__PURE__ */ yn(n) : n;
	}
	if (t) {
		if (kn(he) !== 3) {
			var r = gn();
			return he && Pn(he, r), ge(r), r;
		}
		Dn(he);
	}
	return he;
}
function V(e, t = !1) {
	if (!F) return /* @__PURE__ */ vn(e);
	var n = B(e, t);
	return I(e), n;
}
function H(e, t = 1, n = !1) {
	let r = F ? he : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ yn(r);
	if (!F) return r;
	if (n) {
		if (kn(r) !== 3) {
			var a = gn();
			return r === null ? i && Fn(i, a) : Pn(r, a), ge(a), a;
		}
		Dn(r);
	}
	return ge(r), r;
}
function xn(e) {
	e.textContent = "";
}
function Sn() {
	return zt !== null && (Ur.f & C) !== 0;
}
function Cn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function wn() {
	return document.createDocumentFragment();
}
function Tn(e = "") {
	return document.createComment(e);
}
function En(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function Dn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && kn(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function On(e) {
	return e instanceof Comment;
}
function kn(e) {
	if (e != null) return e.nodeType;
}
function An(e) {
	return e.nodeName;
}
function jn(e) {
	return e.lastChild;
}
function Mn(e) {
	return e.parentNode;
}
function Nn(e, t) {
	return e.appendChild(t);
}
function Pn(e, t) {
	e.before(t);
}
function Fn(e, t) {
	e.after(t);
}
function In(e) {
	e.remove();
}
function Ln(e, t) {
	return e.removeChild(t);
}
function Rn(e, t) {
	e.nodeValue = t;
}
function zn(e) {
	return e.nodeValue;
}
function Bn(e, t) {
	e.value = t ?? "";
}
function Vn(e, t) {
	e.checked = t;
}
function Hn(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function Un(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function Wn(e, t) {
	return e.getAttribute(t);
}
function Gn(e, t) {
	e.removeAttribute(t);
}
function Kn(e, t) {
	return e.hasAttribute(t);
}
function qn(e, t) {
	e.innerHTML = t;
}
function Jn(e, t) {
	return document.importNode(e, t);
}
function Yn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Xn(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function Zn(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function Qn(e, t) {
	e.style.removeProperty(t);
}
function $n(e, t) {
	e.style.cssText = t;
}
function er(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/error-handling.js
function tr(e) {
	var t = Ur;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	nr(e, t);
}
function nr(e, t) {
	if (e === M) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/effects.js
function rr(e) {
	Ur === null && (Br === null && Oe(e), De()), Ir && Ee(e);
}
function ir(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function ar(e, t) {
	var n = Ur;
	n !== null && n.f & 8192 && (e |= x);
	var r = {
		ctx: qe,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | y | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: et
	}, i = r;
	if (e & 4) Et === null ? Nt.ensure().schedule(r, y) : Et.push(r);
	else if (t !== null) {
		try {
			Ni(r);
		} catch (e) {
			throw xr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= T));
	}
	if (i !== null && (i.parent = n, n !== null && ir(i, n), Br !== null && Br.f & 2 && !(e & 64))) {
		var a = Br;
		(a.effects ??= []).push(i);
	}
	return r;
}
function or() {
	return Br !== null && !Vr;
}
function sr(e) {
	let t = ar(8, null);
	return Ue(t, v), t.teardown = e, t;
}
function cr(e) {
	rr("$effect");
	var t = Ur.f;
	if (!Br && t & 32 && qe !== null && !qe.i) {
		var n = qe;
		(n.e ??= []).push(e);
	} else return lr(e);
}
function lr(e) {
	return ar(4 | ee, e);
}
function ur(e) {
	return rr("$effect.pre"), ar(8 | ee, e);
}
var dr = !1;
function fr(e) {
	Nt.ensure();
	let t = ar(64 | E, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? wr(t, () => {
			xr(t), n(void 0);
		}) : (xr(t), n(void 0));
	});
}
function pr(e) {
	return ar(4, e);
}
function mr(e, t = 0) {
	return ar(8 | t, e);
}
function U(e, t = [], n = [], r = []) {
	tt(r, t, n, (t) => {
		ar(8, () => {
			e(...t.map(W));
		});
	});
}
function hr(e, t = 0) {
	return ar(16 | t, e);
}
function gr(e, t = 0) {
	return ar(_ | t, e);
}
function _r(e) {
	return ar(32 | E, e);
}
function vr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Ir, r = Lr, i = gt, a = Br;
		Rr(!0), Hr(null);
		try {
			t.call(null);
		} catch (t) {
			nr(t, e.parent);
		} finally {
			Rr(n, r), _t(i), Hr(a);
		}
	}
}
function yr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : xr(n, t), n = r;
	}
}
function br(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || xr(t), t = n;
	}
}
function xr(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Sr(e.nodes.start, e.nodes.end), n = !0), e.f |= w, yr(e, t && !n), Mi(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		vr(e);
	} finally {}
	e.f ^= w, e.f |= S;
	var i = e.parent;
	i !== null && i.first !== null && Cr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Sr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ yn(e);
		In(e), e = n;
	}
}
function Cr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function wr(e, t, n = !0) {
	var r = [];
	e.f |= 256, Tr(e, r, !0);
	var i = () => {
		n && xr(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = gt, s = () => {
			if (!--a) {
				var e = gt;
				try {
					o && (o.derived_cache.clear(), _t(o)), i();
				} finally {
					o && _t(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function Tr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= x;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				Tr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Er(e) {
	e.f &= -257, Dr(e, !0);
}
function Dr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= x, e.f & 1024 || Nt.ensure().schedule(e, b);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			Dr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Or(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ yn(n);
			Nn(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var kr = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function Ar(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, Be(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function jr(e) {
	F && /* @__PURE__ */ vn(e) !== null && xn(e);
}
var Mr = !1;
function Nr() {
	Mr || (Mr = !0, Yn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[le]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Pr(e) {
	var t = Br, n = Ur;
	Hr(null), Wr(null);
	try {
		return e();
	} finally {
		Hr(t), Wr(n);
	}
}
function Fr(e, t, n, r = n) {
	e.addEventListener(t, () => Pr(n));
	let i = e[le];
	e[le] = i ? () => {
		i(), r(!0);
	} : () => r(!0), Nr();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var Ir = !1, Lr = 0;
function Rr(e, t = Qr) {
	Ir = e, Lr = t;
}
var zr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, Br = null, Vr = !1;
function Hr(e) {
	Br = e;
}
var Ur = null;
function Wr(e) {
	Ur = e;
}
var Gr = null;
function Kr(e) {
	Br !== null && (Br.f & 2097152 || Br.f & 2) && (Gr ??= /* @__PURE__ */ new Set()).add(e);
}
var qr = null, Jr = 0, Yr = null, Xr = null;
function Zr(e) {
	Xr = e;
}
var Qr = 1, $r = 0, ei = $r;
function ti(e) {
	ei = e;
}
var ni = 0, ri = null, ii = 0;
function ai() {
	ni !== 0 && (ri?.clear(), ii++);
}
function oi() {
	ni = 0, ri = null;
}
function si(e) {
	if (ri !== null) {
		var t = ri.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function ci(e, t, n) {
	ri !== null && n === ii && ri.set(e, {
		entry: t,
		wv: t.wv
	});
}
function li(e = !1) {
	return e || ai(), ++Qr;
}
function ui(e) {
	return bt === null ? (ct(e), e.wv) : e.f & 2 ? lt(e).wv : (bt.get(e) ?? e).wv;
}
function di(e, t) {
	if (e !== null) {
		ni !== 0 && bt !== null && (ni += t.length, ni > 1e5 && (ri ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (ui(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function fi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (bt === null ? ct(i) : a = lt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (fi(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (ui(i) > t) return !0;
	}
	return !1;
}
function pi(e) {
	return !!(e.f & 4194320) && St?.get_record(e) || e;
}
function mi(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (fi(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = pi(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (bt === null) {
			var a = ni !== 0, o = ii;
			if (a && (ni += i.length, ni > 1e5 && (ri ??= /* @__PURE__ */ new Map(), !(t & 512) && ri.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (ct(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === ii && ri?.set(e, null);
		} else if (!di(r, i)) return !0;
	}
	return t & 512 && Ue(e, v), !1;
}
function hi(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Gr !== null && Gr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), hi(o, t, n);
		} else t === a && mt.schedule(t, n === void 0 ? y : b);
	}
}
var gi = null;
function _i({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function vi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (bt === null || t.previous.size === 0 || e.folded.includes(t));
}
function yi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : St !== null && St === mt;
}
function bi(e) {
	var t = qr, n = Jr, r = Yr, i = Xr, a = Br, o = Gr, s = qe, c = Vr, l = ei, u = e.f;
	qr = null, Jr = 0, Yr = null, Xr = null, Br = u & 96 ? null : e, Gr = null, Je(e.ctx), Vr = !1, ei = ++$r;
	var d = gi;
	gi = null;
	try {
		e.f |= ne;
		var f = (0, e.fn)();
		if (e.f |= C, xi(e, u, f, !1), $e() && Xr !== null && !Vr && (qr !== null || Jr > 0) && !(e.f & 6146)) for (var p = 0; p < Xr.length; p++) hi(Xr[p], e);
		if (a !== null && a !== e) {
			if ($r++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = $r;
			if (t !== null) for (let e of t) e.rv = $r;
			Xr !== null && (i === null ? i = Xr : i.push(...Xr));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = tr(t);
		} finally {
			xi(e, u, m, m === t);
		}
		return m;
	} finally {
		gi?.signal, e.f ^= ne, qr = t, Jr = n, Yr = r, Xr = i, Br = a, Gr = o, Je(s), Vr = c, ei = l, gi = d;
	}
}
function xi(e, t, n, r) {
	var i = e.deps, a = Jr + (qr === null ? 0 : qr.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Ir) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Jr ? i[c] : qr[c - Jr];
				s = Math.max(s, Ri(l));
			}
			zr = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & k) !== 0
			};
		} else if (t & 2 && bt === null && ft !== null && ft.next !== null && wi(e, t), qr === null && bt === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && Si(e, n, r);
		} else Ci(e, t, a, n, r);
	}
}
function Si(e, t, n) {
	var r = e.f & ~k;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = li(!0), r = n ? r | O : r & ~O), e.f = r, We(e);
}
function Ci(e, t, r, i, a) {
	var o = yi(t);
	if (bt !== null && t & 2) {
		var s = bt.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(qr !== null || Jr !== c?.length) && (l = Jr === 0 ? qr : c.slice(0, Jr).concat(qr ?? []));
	for (var u = !o && bt === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Ti(f), bt !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && bt !== null && t & 2 && wi(e, t);
	var p = o || Oi(e), m = or() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (qr !== null) {
			e.edges = h = h.slice();
			for (f of qr) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Jr; d < h.length; d++) ji(e, h[d]);
		if (m && qr !== null) for (f of qr) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = ft; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || ji(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (o) {
		var y = St;
		(y.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: i,
			e: a,
			wv: Ei(e, y, i, a),
			ac: gi
		} : {
			deps: l,
			dv: u,
			ac: gi
		});
	} else e.deps = l, e.dv = u, t & 2 && (Si(e, i, a), St?.records?.delete(e));
}
function wi(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && mt !== null && mt.is_fork && !i.signal.aborted, o = ft; o !== null; o = o.next) o !== St && !o.records?.has(e) && (i === null || a || vi(mt, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & O) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Ti(e) {
	if (bt === null) return e.wv;
	if (e.f & 2) {
		var t = xt.get(e);
		return t === void 0 ? Yr?.get(e) ?? -1 : t.wv;
	}
	return (bt.get(e) ?? e).wv;
}
function Ei(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return li(!0);
}
function Di(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | O : n.f & ~O) & ~k, We(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function Oi(e) {
	for (var t = ft; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function ki(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || Oi(e))) {
		for (var i of t) r !== null && n.call(r, i) || ji(e, i);
		e.edges = r;
	}
}
function Ai(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function ji(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (qr === null || !n.call(qr, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, xt?.delete(s)), s.v !== N && We(s), ut(s), Mi(s);
	}
}
function Mi(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) ji(e, t[n]);
}
function Ni(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Ue(e, v);
		var n = Ur;
		Ur = e;
		try {
			t & 16777232 ? br(e) : yr(e), vr(e);
			var r = bi(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = Qr;
		} finally {
			Ur = n;
		}
	}
}
async function Pi() {
	await Promise.resolve(), Pt();
}
function W(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	kr?.add(e);
	var a = null;
	if (Br !== null && !Vr && !(Ur !== null && Ur.f & 16384) && (Gr === null || !Gr.has(e))) {
		i = r && !(e.f & 512) && !!(Br.f & 512);
		var o = Br.deps;
		if (Br.f & 2097152) e.rv < $r && (e.rv = $r, qr === null && o !== null && o[Jr] === e ? Jr++ : qr === null ? qr = [e] : qr.push(e));
		else {
			a = Br;
			var s = Br.edges;
			s !== null && n.call(s, e) || (Br.edges = s === null ? [e] : [...s, e]), Ai(e, Br);
		}
	}
	if (Ir) {
		var c = Li(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & C) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && ni === 0) {
			ni = 1;
			try {
				bt === null ? ct(u) : l = lt(u);
			} finally {
				oi();
			}
		} else bt === null ? ct(u) : l = lt(u);
		if (l !== void 0 && !(u.f & 512) && Br !== null && !Vr && Br.f & 2097152) {
			var f = (Yr ??= /* @__PURE__ */ new Map()).get(u);
			Yr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (dt(u), Ii(u));
	} else bt !== null && (l = bt.get(e));
	if (a !== null && Fi(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Fi(e, t, r) {
	var i = pi(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Ii(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Ai(t, e), t.f & 2 && !(t.f & 512) && (dt(t), Ii(t));
}
function Li(e) {
	var t = e.wv > Lr ? void 0 : gt?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (gt ?? vt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? bt?.get(n), o = a === void 0 ? (n.f & k) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & O) !== 0,
		assigned: (n.f & k) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Ri(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (st(n), i = zr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Ri(e) {
	return (Li(e) ?? bt?.get(e) ?? e).wv;
}
function zi(e) {
	var t = Vr;
	try {
		return Vr = !0, e();
	} finally {
		Vr = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Bi(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Vi = [
	"beforeinput",
	"click",
	"change",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
];
function Hi(e) {
	return Vi.includes(e);
}
var Ui = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Wi = {
	formnovalidate: "formNoValidate",
	ismap: "isMap",
	nomodule: "noModule",
	playsinline: "playsInline",
	readonly: "readOnly",
	defaultvalue: "defaultValue",
	defaultchecked: "defaultChecked",
	srcobject: "srcObject",
	novalidate: "noValidate",
	allowfullscreen: "allowFullscreen",
	disablepictureinpicture: "disablePictureInPicture",
	disableremoteplayback: "disableRemotePlayback"
};
function Gi(e) {
	return e = e.toLowerCase(), Wi[e] ?? e;
}
[...Ui];
var Ki = ["touchstart", "touchmove"];
function qi(e) {
	return Ki.includes(e);
}
var Ji = [
	"textarea",
	"script",
	"style",
	"title"
];
function Yi(e) {
	return Ji.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var Xi = Symbol("events"), Zi = Symbol("propagation stopped at"), Qi = /* @__PURE__ */ new Set(), $i = /* @__PURE__ */ new Set();
function ea(e, t, n, r = {}) {
	var i = et != null;
	function a(...e) {
		if (i) return Pr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || sa.call(t, a), r.capture || a[Zi] !== t) return Pr(() => n?.call(this, a));
	}
	return Yn(t, e, a, r), a;
}
function ta(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = ea(e, t, n, a);
	et == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && sr(() => {
		Xn(t, e, o, a);
	});
}
function G(e, t, n) {
	(t[Xi] ??= {})[e] = n;
}
function na(e) {
	for (var t = 0; t < e.length; t++) Qi.add(e[t]);
	for (var n of $i) n(e);
}
var ra = /* @__PURE__ */ new Map();
function ia(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = qi(i);
				for (let t of [e, document]) {
					var o = ra.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), ra.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, sa, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(Qi)), $i.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = ra.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, sa), i.delete(r), i.size === 0 && ra.delete(t)) : i.set(r, a);
		}
		$i.delete(n);
	};
}
var aa = null, oa = !1;
function sa(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[Zi] === t)) {
		n || delete e[Zi];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		aa = e, oa || (oa = !0, setTimeout(() => {
			oa = !1, aa = null;
		}));
		var c = 0, l = aa === e && e[Xi];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[Xi] = t;
				return;
			}
			var d = o.indexOf(t);
			if (d === -1) return;
			u <= d && (c = u);
		}
		if (s = o[c] || e.target, s !== t) {
			i(e, "currentTarget", {
				configurable: !0,
				get() {
					return s || r;
				}
			});
			var f = Br, p = Ur;
			Hr(null), Wr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[Xi]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[Zi] = t);
						break;
					}
					c++, s = c < o.length ? o[c] : null;
				}
				if (m) {
					for (let e of h) queueMicrotask(() => {
						throw e;
					});
					throw m;
				}
			} finally {
				s = null, e[Xi] = t, delete e.currentTarget, Hr(f), Wr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var ca = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function la(e) {
	return ca?.createHTML(e) ?? e;
}
function ua(e) {
	var t = Cn("template");
	return qn(t, la(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function da(e, t) {
	var n = Ur;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function K(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (F) return da(he, null), he;
		r === void 0 && (r = ua(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ vn(r)));
		var t = Jn(r, !0);
		return n ? da(/* @__PURE__ */ vn(t), jn(t)) : da(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function fa(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (F) return da(he, null), he;
		if (!o) {
			var e = /* @__PURE__ */ vn(ua(a));
			if (i) for (o = wn(); /* @__PURE__ */ vn(e);) Nn(o, /* @__PURE__ */ vn(e));
			else o = /* @__PURE__ */ vn(e);
		}
		var t = Jn(o, !0);
		return i ? da(/* @__PURE__ */ vn(t), jn(t)) : da(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function pa(e, t) {
	return /* @__PURE__ */ fa(e, t, "svg");
}
function ma(e = "") {
	if (!F) {
		var t = hn(e + "");
		return da(t, t), t;
	}
	var n = he;
	return kn(n) === 3 ? Dn(n) : (Pn(n, n = gn()), ge(n)), da(n, n), n;
}
function ha() {
	if (F) return da(he, null), he;
	var e = wn(), t = Tn(""), n = _n();
	return Nn(e, t), Nn(e, n), da(t, n), e;
}
function q(e, t) {
	if (F) {
		var n = Ur;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = he), _e();
	} else e !== null && Pn(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var ga = T | E, _a = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = F ? he : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	local_pending_count = 0;
	#l = [];
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = Ur;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = Ur.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = hr(() => {
			if (F) {
				let e = be(this.#t);
				if (_e(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, ga), F && (this.#e = he);
	}
	#u() {
		var e = F;
		try {
			this.#a = _r(() => this.#r(this.#e));
		} catch (t) {
			e && me(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Be(r), t && (this.#s = _r(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? pe() : (t = !0, n && Fe(), this.#s !== null && wr(this.#s, () => {
				this.#s = null;
			}), this.#h(() => {
				this.#m();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#p()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					nr(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (S | w)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = _r(() => {
				this.#r(this.#e);
			}), Nt.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = Ur, n = Br, r = qe;
		Wr(this.#i), Hr(this.#i), Je(this.#i.ctx);
		try {
			return Nt.ensure(), e();
		} finally {
			Wr(t), Hr(n), Je(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && wr(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Pn(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	queue_effects(e) {
		for (let t of this.#l) Ue(t, y), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function J(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ce] ??= zn(e)) && (e[ce] = n, Rn(e, `${n}`));
}
function va(e, t) {
	return ya(e, t);
}
function ya(e, t) {
	return ba(e, t);
}
function ba(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = fr(() => {
		var o = n ?? Nn(t, _n());
		new _a(o, { pending: () => {} }, (t) => {
			Xe({});
			var n = qe;
			if (a && (n.c = a), i && (r.$$events = i), F && da(t, null), l = e(t, r) || Qe(), F && (Ur.nodes.end = he, he === null || kn(he) !== 8 || zn(he) !== "]")) throw de(), M;
			Ze();
		}, s);
		var u = c ? null : ia(t);
		return () => {
			if (u?.(), o !== n) {
				var e = Mn(o);
				e && Ln(e, o);
			}
		};
	});
	return xa.set(l, u), l;
}
var xa = /* @__PURE__ */ new WeakMap();
function Sa(e, t) {
	let n = xa.get(e);
	return n ? (xa.delete(e), n(t)) : Promise.resolve();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var Ca = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = et;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) Er(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Er(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), In(jn(r.fragment)), Pn(this.anchor, r.fragment), n = r.effect, n.f &= ~te);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = wn();
						Or(r, t), Nn(t, _n()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else xr(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), wr(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (xr(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = mt, r = Sn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = wn(), a = _n();
				Nn(i, a);
				var o = _r(() => t(a));
				o.f |= te, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, _r(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else F && (this.anchor = he), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function Y(e, t, n = !1) {
	var r;
	F && (r = he, _e());
	var i = new Ca(e), a = n ? T : 0;
	function o(e, t) {
		if (F) {
			var n = be(r);
			if (e !== parseInt(n.substring(1))) {
				var a = ye();
				ge(a), i.anchor = a, me(!1), i.ensure(e, t), me(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	hr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/key.js
var wa = Symbol("NaN");
function Ta(e, t, n) {
	F && _e();
	var r = new Ca(e), i = !$e();
	hr(() => {
		var e = t();
		e !== e && (e = wa), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Ea(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Ea(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Da() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Ea(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function Oa(e) {
	return typeof e == "object" ? Da(e) : e ?? "";
}
var ka = [..." 	\n\r\f\xA0\v﻿"];
function Aa(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || ka.includes(r[o - 1])) && (s === r.length || ka.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function ja(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Ma(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Na(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Ma)), i && c.push(...Object.keys(i).map(Ma));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Ma(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += ja(r)), i && (n += ja(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Pa(e, t) {
	return t;
}
function Fa(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		wr(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					La(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = Mn(l);
			xn(u), Nn(u, l), e.items.clear();
		}
		La(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function Ia(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function La(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Ia(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= te, Or(a, wn()), a !== e.effect.last && (Ka(e, a.prev, a.next), Ka(e, e.effect.last, a), Ka(e, a, null))) : xr(t[i], n);
	}
}
function Ra(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var za = /* @__PURE__ */ new WeakMap(), Ba = {};
function Va() {
	var e = za.get(et ?? Ba);
	if (e) return e;
	var t = _n();
	return za.set(et ?? Ba, t), t;
}
function X(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = F ? ge(/* @__PURE__ */ vn(u)) : Nn(u, _n());
	}
	F && _e();
	var d = null, f = /* @__PURE__ */ at(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = W(f);
				v.fallback = d, Ua(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= te, Ga(d, null, c)) : Er(d) : wr(d, () => {
					d = null;
				}));
			} finally {}
			_();
		}
	}
	function g(e) {
		v.pending.delete(e), v.effect.f & 16384 || _();
	}
	function _() {
		for (var e, t = v.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== d) {
				if (!(t.f & 33554432)) break;
				e ??= Ia(v), !e.has(t) && !Ra(v, t) && xr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: hr(() => {
			var e = W(f), t = e.length;
			let r = !1;
			F && be(c) === "[!" != (t === 0) && (c = ye(), ge(c), me(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = mt, v = Sn(), y = 0; y < t; y += 1) {
				F && kn(he) === 8 && zn(he) === "]" && (c = he, r = !0, me(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && $t(S.v, b), S.i && $t(S.i, y), v && _.unskip_effect(S.e)) : (S = Wa(l, m ? c : Va(), b, x, y, o, n, i), m || (S.e.f |= te, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = _r(() => s(c)) : (d = _r(() => s(Va())), d.f |= te, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && Te("", "", ""), F && t > 0 && ge(ye()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && me(!0), W(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, F && (c = he);
}
function Ha(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ua(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Ha(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Er(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= te, _ === l) Ga(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Ka(e, d, _), Ka(e, _, y), Ga(_, y, n), d = _, p = [], m = [], l = Ha(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) Ga(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Ka(e, S.prev, C.next), Ka(e, d, S), Ka(e, C, b), l = b, d = C, --v, p = [], m = [];
				} else u.delete(_), Ga(_, l, n), Ka(e, _.prev, _.next), Ka(e, _, d === null ? e.effect.first : d.next), Ka(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Ha(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Ha(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (La(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var w = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && w.push(l), l = Ha(l.next);
		var T = w.length;
		if (T > 0) {
			var E = i & 4 && s === 0 ? n : null;
			if (o) {
				for (v = 0; v < T; v += 1) {
					var ee = w[v].nodes?.a;
					ee?.measure(), ee?.capture_size();
				}
				for (v = 0; v < T; v += 1) w[v].nodes?.a?.set_position();
				for (v = 0; v < T; v += 1) w[v].nodes?.a?.set_transform();
			}
			Fa(e, w, E);
		}
	}
	o && Be(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Wa(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Jt(n) : /* @__PURE__ */ Yt(n, !1, !1) : null, l = o & 2 ? Jt(i) : null;
	return {
		v: c,
		i: l,
		e: _r(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Ga(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ yn(r);
		if (Pn(a, r), r === i) return;
		r = o;
	}
}
function Ka(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function qa(e, t, ...n) {
	var r = new Ca(e);
	hr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Ja(e, t, n) {
	var r;
	F && (r = he, _e());
	var i = new Ca(e);
	hr(() => {
		var e = t() ?? null;
		if (F && be(r) === "[" != (e !== null)) {
			var a = ye();
			ge(a), i.anchor = a, me(!1), i.ensure(e, e && ((t) => n(t, e))), me(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Ya(e, t, n, r, i, a) {
	let o = F;
	F && _e();
	var s = null;
	F && kn(he) === 1 && (s = he, _e());
	var c = F ? he : e, l = new Ca(c, !1);
	hr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? ue : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = F;
				if (s = F ? s : Cn(e, a), da(s, s), r) {
					var i = null;
					F && Yi(e) && Nn(s, i = Tn(""));
					var o = F ? /* @__PURE__ */ vn(s) : Nn(s, _n());
					F && (o === null ? me(!1) : ge(o)), r(s, o), i && Ln(s, i);
				}
				Ur.nodes.end = s, n || Pn(t, s);
			}
			F && ge(t);
		}), () => {};
	}, T), sr(() => {}), o && (me(!0), ge(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Xa(e, t) {
	var n = void 0, r;
	gr(() => {
		n !== (n = t()) && (r &&= (xr(r), null), n && (r = _r(() => {
			pr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function Za(e, t, n, r, i, a) {
	var o = e[oe];
	if (F || o !== n || o === void 0) {
		var s = Aa(n, r, a);
		F && s === Wn(e, "class") || (s == null ? Gn(e, "class") : t ? e.className = s : En(e, "class", s)), e[oe] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && er(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function Qa(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? Qn(e, i) : Zn(e, i, a, r));
	}
}
function $a(e, t, n, r) {
	var i = e[se];
	if (F || i !== t) {
		var a = Na(t, r);
		F && a === Wn(e, "style") || (a == null ? Gn(e, "style") : $n(e, a)), e[se] = t;
	} else r && (Array.isArray(r) ? (Qa(e, n?.[0], r[0]), Qa(e, n?.[1], r[1], "important")) : Qa(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function eo(e, t) {
	t ? Kn(e, "selected") || En(e, "selected", "") : Gn(e, "selected");
}
function to(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, no(e, !n || "__value" in e));
}
function no(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = oo(c);
			eo(c, i ? a.includes(l) : ln(l, r));
		}
		if (n) {
			if (s !== null) for (c of t.options) {
				var u = s.has(c);
				c.selected !== u && (c.selected = u);
			}
			else t.selectedIndex !== o && (t.selectedIndex = o);
		}
	}
}
function ro(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return fe();
		for (var i of t.options) i.selected = n.includes(oo(i));
	} else {
		for (i of t.options) if (ln(oo(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function io(e) {
	var t = new MutationObserver((t) => {
		t.every(so) || ("__defaultValue" in e && no(e, !1), "__value" in e && ro(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), sr(() => {
		t.disconnect();
	});
}
function ao(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Fr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), oo);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && oo(o);
		}
		n(a), e.__value = a, mt !== null && r.add(mt);
	}), pr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(St))) {
			if (ro(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = oo(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function oo(e) {
	return "__value" in e ? e.__value : e.value;
}
function so(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var co = Symbol("class"), lo = Symbol("style"), uo = Symbol("is custom element"), fo = Symbol("is html"), po = j ? "link" : "LINK", mo = j ? "input" : "INPUT", ho = j ? "option" : "OPTION", go = j ? "select" : "SELECT";
function _o(e) {
	if (F) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Kn(e, "value")) {
					var n = e.value;
					Z(e, "value", null), e.value = n;
				}
				if (Kn(e, "checked")) {
					var r = e.checked;
					Z(e, "checked", null), e.checked = r;
				}
			}
		};
		e[le] = n, Be(n), Nr();
	}
}
function vo(e, t) {
	var n = So(e);
	n.value === (n.value = t ?? void 0) || et == null && typeof t == "string" && e.value === t || Bn(e, t);
}
function yo(e, t) {
	var n = So(e);
	n.checked !== (n.checked = t ?? void 0) && Vn(e, t);
}
function Z(e, t, n, r) {
	var i = So(e);
	if (!(F && (i[t] = Wn(e, t), t === "src" || t === "srcset" || t === "href" && An(e) === po))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Gn(e, t) : typeof n != "string" && wo(e).has(t) ? e[t] = n : (!F || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && En(e, t, n));
	}
}
function bo(e, t, n, r, i = !1, a = !1) {
	F && i && An(e) === mo && ("defaultValue" in n || "defaultChecked" in n || _o(e));
	var o = So(e), s = o[uo], c = !o[fo];
	let l = F && s;
	l && me(!1);
	var u = t || {}, d = An(e) === ho, f = An(e) === go;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Oa(n.class) : (r || n[co]) && (n.class = null), n[lo] && (n.style ??= null);
		var m = wo(e);
		if (et == null && An(e) === mo && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, Z(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") Za(e, et == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[co], n[co]), u[i] = l, u[co] = n[co];
			else if (i === "style") $a(e, l, t?.[lo], n[lo]), u[i] = l, u[lo] = n[lo];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Kn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = et == null && Hi(r);
							if (Bi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								Xn(e, r, u[n], t), u[n] = null;
							}
							if (v) G(r, e, l), na([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = ea(r, e, a, t);
							}
						} else if (i === "style") Z(e, i, l);
						else if (i === "autofocus") et == null ? Ar(e, !!l) : l ? En(e, i, l) : Gn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || et != null || typeof l != "string" || e.value !== l) && Bn(e, l);
						else if (i === "selected" && d) eo(e, l);
						else {
							var y = i;
							c || (y = Gi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && et == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Gn(n, y), Hn(n, e), Bn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Gn(n, y), Un(n, e), Vn(n, r ? e : !1);
									}
								} else Gn(e, i), y === "value" && (e.__value = null);
							} else b && et != null ? (y === "defaultValue" ? Hn(e, l) : Un(e, l), y in o && (o[y] = N)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = N)) : (et != null || typeof l != "function") && Z(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && me(!0);
	}
	return u;
}
function xo(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	tt(i, n, r, (n) => {
		var r = void 0, i = {}, c = An(e) === go, l = !1;
		if (gr(() => {
			var u = t(...n.map(W)), d = bo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && to(f, u.defaultValue), "value" in u && ro(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || xr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && xr(i[t]), i[t] = _r(() => Xa(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			pr(() => {
				var e = r;
				"defaultValue" in e && to(u, e.defaultValue), ro(u, e.value, !0), io(u);
			});
		}
		l = !0;
	});
}
function So(e) {
	return e[A] ??= {
		[uo]: An(e).includes("-"),
		[fo]: et == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var Co = /* @__PURE__ */ new Map();
function wo(e) {
	var t = Wn(e, "is"), n = t || An(e), r = Co.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || Co.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/customizable-select.js
var To = null;
function Eo() {
	if (To === null) {
		var e = Cn("select");
		e.innerHTML = la("<option><span>t</span></option>"), To = e.firstChild?.firstChild?.nodeType === 1;
	}
	return To;
}
function Do(e, t) {
	var n = F;
	Eo() || (me(!1), e.textContent = "", e.append(Tn("")));
	try {
		t();
	} finally {
		n && (F ? I(e) : (me(!0), ge(e)));
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Oo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Fr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = No(e) ? Po(a) : a, n(a), mt !== null && r.add(mt), await Pi(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (F && e.defaultValue !== e.value || zi(t) == null && e.value) && (n(No(e) ? Po(e.value) : e.value), mt !== null && r.add(mt)), mr(() => {
		var n = t();
		e === document.activeElement && r.has(St) || No(e) && n === Po(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
var ko = /* @__PURE__ */ new Set();
function Ao(e, t, n, r, i = r) {
	var a = n.getAttribute("type") === "checkbox", o = e;
	let s = !1;
	if (t !== null) for (var c of t) o = o[c] ??= [];
	o.push(n), Fr(n, "change", () => {
		var e = n.__value;
		a && (e = Mo(o, e, n.checked)), i(e);
	}, () => i(a ? [] : null)), mr(() => {
		var e = r();
		F && n.defaultChecked !== n.checked ? s = !0 : a ? (e ||= [], n.checked = e.includes(n.__value)) : n.checked = ln(n.__value, e);
	}), sr(() => {
		var e = o.indexOf(n);
		e !== -1 && o.splice(e, 1);
	}), ko.has(o) || (ko.add(o), Be(() => {
		o.sort((e, t) => e.compareDocumentPosition(t) === 4 ? -1 : 1), ko.delete(o);
	})), Be(() => {
		if (s) {
			var e = a ? Mo(o, e, n.checked) : o.find((e) => e.checked)?.__value;
			i(e);
		}
	});
}
function jo(e, t, n = t) {
	Fr(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (F && e.defaultChecked !== e.checked || zi(t) == null) && n(e.checked), mr(() => {
		e.checked = !!t();
	});
}
function Mo(e, t, n) {
	for (var r = /* @__PURE__ */ new Set(), i = 0; i < e.length; i += 1) e[i].checked && r.add(e[i].__value);
	return n || r.delete(t), Array.from(r);
}
function No(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function Po(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Fo(e, t) {
	return e === t || e?.[re] === t;
}
function Io(e = Qe(), t, n, r) {
	var i = qe.r, a = Ur;
	return pr(() => {
		var o, s;
		return mr(() => {
			o = s, s = r?.() || [], zi(() => {
				Fo(n(...s), e) || (t(e, ...s), o && Fo(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Fo(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/utils.js
function Lo(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = zi(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/shared/index.js
var Ro = [];
function zo(e, t) {
	return { subscribe: Bo(e, t).subscribe };
}
function Bo(e, t = f) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (Se(e, t) && (e = t, n)) {
			let t = !Ro.length;
			for (let t of r) t[1](), Ro.push(t, e);
			if (t) {
				for (let e = 0; e < Ro.length; e += 2) Ro[e][0](Ro[e + 1]);
				Ro.length = 0;
			}
		}
	}
	function a(t) {
		i(t(e));
	}
	function o(o, s = f) {
		let c = [o, s];
		return r.add(c), r.size === 1 && (n = t(i, a) || f), o(e), () => {
			r.delete(c), r.size === 0 && n && (n(), n = null);
		};
	}
	return {
		set: i,
		update: a,
		subscribe: o
	};
}
function Vo(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return zo(n, (e, n) => {
		let o = !1, s = [], c = 0, l = f, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : f;
		}, d = i.map((e, t) => Lo(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			p(d), l(), o = !1;
		};
	});
}
function Ho(e) {
	let t;
	return Lo(e, (e) => t = e)(), t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var Uo = !1, Wo = Symbol("unmounted");
function Go(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ Yt(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(Wo in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = Lo(e, (e) => {
				i ? r.source.v = e : z(r.source, e);
			}), i = !1;
		}
	}
	return e && Wo in n ? Ho(e) : W(r.source);
}
function Ko() {
	let e = {};
	function t() {
		sr(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, Wo, {
				enumerable: !1,
				value: !0
			});
		});
	}
	return [e, t];
}
function qo(e) {
	var t = Uo;
	try {
		return Uo = !1, [e(), Uo];
	} finally {
		Uo = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var Jo = {
	get(e, t) {
		if (!e.exclude.has(t)) return e.props[t];
	},
	set(e, t) {
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		if (!e.exclude.has(t) && t in e.props) return {
			enumerable: !0,
			configurable: !0,
			value: e.props[t]
		};
	},
	has(e, t) {
		return !e.exclude.has(t) && t in e.props;
	},
	ownKeys(e) {
		return Reflect.ownKeys(e.props).filter((t) => !e.exclude.has(t));
	}
};
/*#__NO_SIDE_EFFECTS__*/
function Yo(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, Jo);
}
var Xo = {
	get(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (d(r) && (r = r()), typeof r == "object" && r && t in r) return r[t];
		}
	},
	set(e, t, n) {
		let r = e.props.length;
		for (; r--;) {
			let i = e.props[r];
			d(i) && (i = i());
			let o = a(i, t);
			if (o && o.set) return o.set(n), !0;
		}
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (d(r) && (r = r()), typeof r == "object" && r && t in r) {
				let e = a(r, t);
				return e && !e.configurable && (e.configurable = !0), e;
			}
		}
	},
	has(e, t) {
		if (t === re || t === ae) return !1;
		for (let n of e.props) if (d(n) && (n = n()), n != null && t in n) return !0;
		return !1;
	},
	ownKeys(e) {
		let t = [];
		for (let n of e.props) if (d(n) && (n = n()), n) {
			for (let e in n) t.includes(e) || t.push(e);
			for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
		}
		return t;
	}
};
function Zo(...e) {
	return new Proxy({ props: e }, Xo);
}
function Qo(e, t, n, r) {
	var i = !Ie || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ rt(r), W(u)) : (l && (l = !1, c = s ? zi(r) : r), c);
	let f;
	if (o) {
		var p = re in e || ae in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = qo(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && je(t), f(m)));
	var g = i ? () => {
		var n = e[t];
		return n === void 0 ? d() : (l = !0, n);
	} : () => {
		var n = e[t];
		return n !== void 0 && (c = void 0), n === void 0 ? c : n;
	};
	if (i && !(n & 4)) return g;
	if (f) {
		var _ = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!i || !t || _ || h) && f(t ? g() : e), e) : g();
		});
	}
	var v = !1, y = (n & 1 ? rt : at)(() => (v = !1, g()));
	o && W(y);
	var b = Ur;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? W(y) : i && o ? sn(e) : e;
			return z(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Ir && v || b.f & 16384 ? y.v : W(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/index-client.js
function $o(e) {
	qe === null && we("onMount"), Ie && qe.l !== null ? es(qe).m.push(e) : cr(() => {
		let t = zi(e);
		if (typeof t == "function") return t;
	});
}
function es(e) {
	var t = e.l;
	return t.u ??= {
		a: [],
		b: [],
		m: []
	};
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
mn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var ts = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, ns = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function rs(e) {
	return e != null;
}
function is(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? ts.width, a = e.size ?? e.height ?? ts.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? ns(...c) : ns("lucide", ...s, ...c), u = t.strokeWidth ?? ts["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? ts.width) / Number(t.size ?? t.width ?? ts.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(ts).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && rs(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && rs(t.width) && { [r("width")]: t.width },
			..."height" in t && rs(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/hasA11yProp.js
var as = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, os = Symbol("lucide-context"), ss = () => Ye(os), cs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"color",
	"size",
	"width",
	"height",
	"strokeWidth",
	"absoluteStrokeWidth",
	"nonScalingStroke",
	"iconNode",
	"icon",
	"class",
	"children"
]), ls = /* @__PURE__ */ pa("<svg><!><!></svg>");
function us(e, t) {
	Xe(t, !0);
	let n = ss() ?? {}, r = Qo(t, "color", 19, () => n.color ?? "currentColor"), i = Qo(t, "size", 19, () => n.size ?? 24), a = Qo(t, "width", 19, i), o = Qo(t, "height", 19, i), s = Qo(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = Qo(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = Qo(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = Qo(t, "iconNode", 19, () => []), d = Qo(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Yo(t, cs), m = /* @__PURE__ */ L(() => !!t.children || as(p)), _ = /* @__PURE__ */ L(() => is(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: ns("lucide-icon", n.class),
		hasA11yProp: W(m),
		attributes: p
	})), v = /* @__PURE__ */ L(() => g(W(_), 3)), y = /* @__PURE__ */ L(() => W(v)[1]), b = /* @__PURE__ */ L(() => h(W(v)[2], () => [], !0)), x = /* @__PURE__ */ L(() => ({
		...W(y),
		class: [...W(y).class.split(" "), t.class]
	}));
	var S = ls();
	xo(S, () => ({ ...W(x) }));
	var C = B(S);
	X(C, 17, () => W(b), Pa, (e, t) => {
		var n = /* @__PURE__ */ L(() => g(W(t), 2));
		let r = () => W(n)[0], i = () => W(n)[1];
		var a = ha();
		Ya(bn(a), r, !0, (e, t) => {
			xo(e, () => ({ ...i() }));
		}), q(e, a);
	}), qa(H(C), () => t.children ?? f), I(S), q(e, S), Ze();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye.svelte
var ds = {
	name: "eye",
	size: 24,
	node: [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
ds.node;
var fs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ps(e, t) {
	let n = /* @__PURE__ */ Yo(t, fs);
	us(e, Zo(() => n, { get icon() {
		return ds;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye-off.svelte
var ms = {
	name: "eye-off",
	size: 24,
	node: [
		["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
		["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
		["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
		["path", { d: "m2 2 20 20" }]
	]
};
ms.node;
var hs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gs(e, t) {
	let n = /* @__PURE__ */ Yo(t, hs);
	us(e, Zo(() => n, { get icon() {
		return ms;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lock.svelte
var _s = {
	name: "lock",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "11",
		x: "3",
		y: "11",
		rx: "2",
		ry: "2"
	}], ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }]]
};
_s.node;
var vs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ys(e, t) {
	let n = /* @__PURE__ */ Yo(t, vs);
	us(e, Zo(() => n, { get icon() {
		return _s;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/user-round.svelte
var bs = {
	name: "user-round",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "8",
		r: "5"
	}], ["path", { d: "M20 21a8 8 0 0 0-16 0" }]],
	aliases: ["user-2"]
};
bs.node;
var xs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ss(e, t) {
	let n = /* @__PURE__ */ Yo(t, xs);
	us(e, Zo(() => n, { get icon() {
		return bs;
	} }));
}
// src/locale.ts
var Cs = "portico.personal-workbench.language";
function ws() {
	try {
		return localStorage.getItem(Cs) === "en" ? "en" : "zh-CN";
	} catch {
		return "zh-CN";
	}
}
var Ts = Bo(ws()), Es = { subscribe: Ts.subscribe }, Ds = Vo(Es, (e) => (t, n) => e === "en" ? n : t);
function Os(e) {
	Ts.set(e);
	try {
		localStorage.setItem(Cs, e);
	} catch {}
}
var ks = {
	todo: ["待办", "To do"],
	in_progress: ["进行中", "In progress"],
	in_review: ["待验收", "In review"],
	completed: ["已完成", "Completed"],
	high: ["高", "High"],
	normal: ["普通", "Normal"]
};
function As(e, t) {
	let n = ks[t];
	return n ? e(...n) : t;
}
var js = {
	技术: "Technology",
	项目: "Project",
	学习: "Learning",
	工作: "Work",
	其他: "Other"
}, Ms = Object.keys(js);
function Ns(e, t) {
	return e(t, Object.hasOwn(js, t) ? js[t] : t);
}
// src/auth/AuthBrand.svelte
var Ps = (e, t = f, n = f, r = f) => {
	var i = Fs();
	U(() => Z(i, "transform", `translate(${t() ?? ""} ${n() ?? ""}) scale(${r() ?? ""})`)), q(e, i);
}, Fs = /* @__PURE__ */ pa("<g><ellipse cy=\"4\" rx=\"15\" ry=\"4\" fill=\"var(--auth-art-shadow)\" opacity=\".35\"></ellipse><path d=\"M-2 4v-22h4V4z\" fill=\"var(--auth-art-mid)\"></path><path d=\"M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z\" fill=\"url(#auth-tree)\"></path></g>"), Is = /* @__PURE__ */ pa("<path d=\"M29 307 109 281 184 310 105 347Z\" fill=\"var(--auth-art-shadow)\" opacity=\".27\"></path><path d=\"m25 307 86-32 74 27-79 38Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m25 307 81 33v11l-81-32Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m106 340 79-38v12l-79 37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m40 293 69-27 64 23-68 32Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m40 293 65 28v11l-65-27Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m105 321 68-32v12l-68 31Z\" fill=\"var(--auth-art-floor)\"></path><ellipse cx=\"105\" cy=\"298\" rx=\"35\" ry=\"7\" fill=\"var(--auth-art-shadow)\" opacity=\".34\"></ellipse><path d=\"M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z\" fill=\"url(#auth-body)\"></path><path d=\"M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z\" fill=\"url(#auth-body)\"></path><path d=\"M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z\" fill=\"url(#auth-belly)\"></path><path d=\"M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z\" fill=\"url(#auth-body)\"></path><path d=\"M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z\" fill=\"url(#auth-body)\"></path><ellipse cx=\"92\" cy=\"234\" rx=\"17\" ry=\"18\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 92 234)\"></ellipse><ellipse cx=\"117\" cy=\"225\" rx=\"15\" ry=\"17\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 117 225)\"></ellipse><circle cx=\"96\" cy=\"235\" r=\"8\" fill=\"var(--auth-ink)\"></circle><circle cx=\"120\" cy=\"226\" r=\"7\" fill=\"var(--auth-ink)\"></circle><circle cx=\"98\" cy=\"232\" r=\"2.5\" fill=\"var(--auth-art-white)\"></circle><circle cx=\"122\" cy=\"224\" r=\"2.4\" fill=\"var(--auth-art-white)\"></circle><path d=\"M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z\" fill=\"var(--avatar-beak)\"></path><path d=\"M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z\" fill=\"var(--avatar-beak)\"></path><path d=\"m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z\" fill=\"var(--auth-art-mid)\" opacity=\".57\"></path>", 1), Ls = /* @__PURE__ */ pa("<path d=\"m15 294 91-31 86 27-89 42Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m15 294 88 38v9l-88-37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m103 332 89-42v9l-89 42Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m86 288 24-10 24 9-23 11Z\" fill=\"var(--auth-art-mid)\"></path><path d=\"m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m104 273 9-4v20l-9 4Z\" fill=\"var(--auth-art-mid)\"></path><g transform=\"matrix(1 -.34 0 1 49 203)\"><rect x=\"-9\" y=\"4\" width=\"106\" height=\"85\" rx=\"8\" fill=\"var(--auth-art-mid)\"></rect><rect width=\"106\" height=\"85\" rx=\"8\" fill=\"url(#auth-plinth)\"></rect><path d=\"M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z\" fill=\"var(--auth-art-white)\"></path><path d=\"M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17\" stroke=\"var(--auth-art-highlight)\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><g fill=\"var(--auth-art-highlight)\"><circle cx=\"21\" cy=\"28\" r=\"4\"></circle><circle cx=\"21\" cy=\"45\" r=\"4\"></circle><circle cx=\"21\" cy=\"62\" r=\"4\"></circle><circle cx=\"91\" cy=\"8\" r=\"2\"></circle><circle cx=\"97\" cy=\"8\" r=\"2\"></circle></g><path d=\"M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z\" fill=\"var(--auth-art-mid)\"></path></g><ellipse cx=\"65\" cy=\"196\" rx=\"12\" ry=\"13\" fill=\"url(#auth-body)\" transform=\"rotate(20 65 196)\"></ellipse><path d=\"m60 196 4 4 6-8\" stroke=\"var(--auth-art-white)\" fill=\"none\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), Rs = /* @__PURE__ */ K("<div class=\"auth-brand\"><div class=\"auth-brand-top\"><svg class=\"auth-owl-logo\" viewBox=\"0 0 40 38\" aria-hidden=\"true\"><path d=\"m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z\" fill=\"var(--auth-logo-fill)\"></path><path d=\"M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z\" fill=\"var(--auth-art-white)\"></path><circle cx=\"13\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><circle cx=\"27\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><path d=\"m16 25 4-3 4 3-4 6Z\" fill=\"var(--avatar-beak)\"></path></svg> <p class=\"auth-wordmark\">AutoOwl</p> <p> </p></div> <svg class=\"auth-scene\" viewBox=\"0 0 196 458\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"auth-tree\" x2=\".9\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-mid)\"></stop></linearGradient><linearGradient id=\"auth-plinth\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient><linearGradient id=\"auth-body\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-deep)\"></stop></linearGradient><linearGradient id=\"auth-belly\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient></defs><path d=\"M0 250q59-14 100 5t96-19v222H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".23\"></path><path d=\"M0 344q47 4 104 25t92 16v73H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".43\"></path><path d=\"M0 417q37-8 88-28t108-14v83H0Z\" fill=\"var(--auth-art-white)\" opacity=\".55\"></path><path d=\"M55 458q54-51 141-63v63Z\" fill=\"var(--auth-art-highlight)\" opacity=\".28\"></path><!><!><!><!><!><path d=\"m157 343 8-4 8 3-8 5Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z\" fill=\"var(--auth-art-mid)\" opacity=\".65\"></path></svg></div>");
function zs(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = Qo(t, "register", 3, !1);
	var o = Rs(), s = B(o), c = V(H(B(s), 4), !0);
	I(s);
	var l = H(s, 2), u = H(B(l), 5), d = (e) => {
		var t = Is();
		ve(21), q(e, t);
	}, f = (e) => {
		var t = Ls();
		ve(8), q(e, t);
	};
	Y(u, (e) => {
		a() ? e(d) : e(f, -1);
	});
	var p = H(u);
	Ps(p, () => 30, () => 397, () => .9);
	var m = H(p);
	Ps(m, () => 64, () => 394, () => .49);
	var h = H(m);
	Ps(h, () => a() ? 39 : 24, () => a() ? 300 : 284, () => .48), Ps(H(h), () => a() ? 170 : 179, () => a() ? 294 : 270, () => .58), ve(2), I(l), I(o), U((e) => J(c, e), [() => n()(a() ? "开启高效的工作之旅" : "让工作更高效 · 让管理更智能", a() ? "Start your productive journey" : "Work smarter · Manage better")]), q(e, o), Ze(), i();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/globe.svelte
var Bs = {
	name: "globe",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }],
		["path", { d: "M2 12h20" }]
	]
};
Bs.node;
var Vs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hs(e, t) {
	let n = /* @__PURE__ */ Yo(t, Vs);
	us(e, Zo(() => n, { get icon() {
		return Bs;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var Us = Array.isArray, Ws = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (Us(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Ws(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, Gs = /\s+/g, Ks = Array.isArray, qs = (e) => typeof e != "string" || !e ? e : e.replace(Gs, " ").trim(), Js = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, Ys = (...e) => {
	let t = Ws(e);
	if (t) return Js(t) ? qs(t) : t;
}, Xs = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, Zs = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Qs = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, $s = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? Ys(n[e], r) : r;
	}
	return e;
}, ec = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Ks(r) ? ec(r, t) : r && t.push(r);
	}
}, tc = (...e) => {
	let t = [];
	ec(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, nc = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = Ks(t) || Ks(n) ? tc(n, t) : typeof t == "object" && typeof n == "object" && t && n ? nc(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, rc = {
	twMerge: !0,
	twMergeConfig: {}
}, ic = 256, ac = 128, oc = /* @__PURE__ */ Symbol("tv-cache-miss"), sc = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", cc = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = Xs(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, lc = (e, t) => {
	if (t === void 0) return e;
	if (t === null) return e + "null";
	let n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return e + String(t);
	if (Array.isArray(t)) return e + t.join("\0");
	try {
		return e + JSON.stringify(t);
	} catch {
		return e + "?";
	}
}, uc = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = cc(c);
		if (l === null) return null;
		i += s + ":" + l + ";";
	}
	let o = [];
	for (let e in t) e === "class" || e === "className" || a[e] || (a[e] = 1, o.push(e));
	if (n) for (let e in n) e === "class" || e === "className" || a[e] || n[e] === void 0 || (a[e] = 1, o.push(e));
	if (r) for (let e in r) e === "class" || e === "className" || a[e] || r[e] === void 0 || (a[e] = 1, o.push(e));
	o.length > 1 && o.sort();
	for (let e = 0; e < o.length; e++) {
		let a = o[e], s = t[a];
		n && n[a] !== void 0 && (s = n[a]), r && r[a] !== void 0 && (s = r[a]);
		let c = cc(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, dc = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = lc(n, i[t]), n += ",";
		}
		n += "c=", n = lc(n, i.class), n += "|cn=", n = lc(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = lc(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = lc(n, i.class), n += "|cn=", n = lc(n, i.className), n += ";";
	}
	return n;
}, fc = (e = ic) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : oc;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, pc = (e = ac) => {
	let t = /* @__PURE__ */ new Map(), n = null, r = 0;
	return {
		get(e, i) {
			let a = t.get(e);
			if (a) {
				let e = a.get(i);
				if (e !== void 0 || a.has(i)) return e;
			}
			if (n) {
				let a = n.get(e);
				if (a) {
					let n = a.get(i);
					if (n !== void 0 || a.has(i)) {
						let a = t.get(e);
						return a || (a = /* @__PURE__ */ new Map(), t.set(e, a)), a.has(i) || r++, a.set(i, n), n;
					}
				}
			}
			return oc;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, mc = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!sc(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= pc();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== oc) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function hc() {
	let e = null, t = {}, n = !1;
	return {
		get cachedTwMerge() {
			return e;
		},
		set cachedTwMerge(t) {
			e = t;
		},
		get cachedTwMergeConfig() {
			return t;
		},
		set cachedTwMergeConfig(e) {
			t = e;
		},
		get didTwMergeConfigChange() {
			return n;
		},
		set didTwMergeConfigChange(e) {
			n = e;
		},
		reset() {
			e = null, t = {}, n = !1;
		}
	};
}
var gc = hc(), _c = (e) => {
	!Zs(e.twMergeConfig) && !Qs(e.twMergeConfig, gc.cachedTwMergeConfig) && (gc.didTwMergeConfigChange = !0, gc.cachedTwMergeConfig = e.twMergeConfig);
}, vc = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: Zs(a)
		});
	}
	return n;
}, yc = (e) => {
	if (!Array.isArray(e) || e.length === 0) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = [];
		for (let e in r) e !== "class" && e !== "className" && i.push(e);
		t.push({
			conditionKeys: i,
			source: r
		});
	}
	return t;
}, bc = (e) => {
	if (!Array.isArray(e) || e.length === 0) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = [];
		for (let e in r) e !== "slots" && e !== "class" && e !== "className" && i.push(e);
		t.push({
			conditionKeys: i,
			source: r
		});
	}
	return t;
}, xc = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, Sc = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...rc,
		...t
	}, l = e.slots !== void 0, u = n?.base ? Ys(n.base, e?.base) : e?.base, d = n?.variants && !Zs(n.variants) ? nc(i, n.variants) : i, f = n?.defaultVariants && !Zs(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	_c(c);
	let p = !n?.slots || Zs(n.slots), m = l ? p && n?.base ? Ys(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : Ys(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : $s({ ...n?.slots }, Zs(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || Zs(n.compoundVariants) ? a : tc(n?.compoundVariants, a), v = !n?.compoundSlots || Zs(n.compoundSlots) ? o : tc(n?.compoundSlots, o), y = Object.keys(d);
	return {
		config: c,
		extend: n,
		base: u,
		variants: d,
		defaultVariants: f,
		slots: g,
		compoundVariants: _,
		compoundSlots: v,
		compiledVariants: null,
		compiledCompoundVariants: null,
		compiledCompoundSlots: null,
		compiledCompoundSlotsBySlot: null,
		deferredError: _ && !Array.isArray(_) ? /* @__PURE__ */ TypeError(`The "compoundVariants" prop must be an array. Received: ${typeof _}`) : v && !Array.isArray(v) ? /* @__PURE__ */ TypeError(`The "compoundSlots" prop must be an array. Received: ${typeof v}`) : null,
		mode: l || !p ? "slots" : y.length === 0 ? "plain" : "variants",
		slotKeys: null,
		variantKeys: y
	};
}, Cc = (e) => (e.compiledVariants === null && (e.compiledVariants = vc(e.variants, e.variantKeys), e.compiledCompoundVariants = yc(e.compoundVariants), e.compiledCompoundSlots = bc(e.compoundSlots), e.compiledCompoundSlotsBySlot = xc(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), wc = [], Tc = [], Ec = [], Dc = [], Oc = [], kc = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, Ac = (e) => e == null || e === !1, jc = (e, t) => {
	if (!Array.isArray(e)) return e === t || Ac(e) && Ac(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || Ac(r) && Ac(t)) return !0;
	}
	return !1;
}, Mc = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = Xs(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? Xs(o);
	return e.values[s || "false"];
}, Nc = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!jc(r[i], t[i])) return !1;
	}
	return !0;
}, Pc = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, Fc = (e, t, n) => {
	let r = Tc;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = Mc(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, Ic = (e, t, n, r, i) => {
	let a = Tc;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = Mc(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, Lc = (e, t) => {
	let n = Ec;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Nc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Rc = (e, t, n) => {
	let r = Dc;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		Nc(a, n) && (Pc(r, e, a.source.class), Pc(r, e, a.source.className));
	}
	return r;
}, zc = (e, t) => {
	let n = Oc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Nc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Bc = (e, t) => {
	let { base: n, config: r } = e, i = oc, a = mc(t, r);
	return ((e) => (i === oc && (i = t(r, n)), a(i, e)));
}, Vc = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = wc, u = null, d = mc(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? Lc(s, kc(i, e)) : void 0;
		return t(r, n, Fc(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (Cc(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? wc);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= fc();
			let e = uc(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? dc(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === oc ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, Hc = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Cc(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = mc(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? wc, y = (e, o) => {
					let s = h ? kc(r, e, o) : void 0, c = s ? Rc(d, u, s) : void 0, l = s ? zc(f, s) : void 0;
					return t(n, a[d], Ic(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= fc();
						let i = uc(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === oc ? (n = y(t, e), g.set(r, n)) : n = a;
						} else n = y(t, e);
					}
					return _(n, e);
				};
			}
			d = v;
		}
		if (s = f, u > 0) u--, l = !1, c = "";
		else {
			l = !0;
			let t = e.compiledCompoundVariants, n = e.compiledCompoundSlots;
			c = t && n && (t.length > 0 || n.length > 0) ? dc(t, n) : "";
		}
		return d;
	});
}, Uc = (e, t) => {
	if (e.mode === "plain") return Bc(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? Hc(e, t) : Vc(e, t), n(r)));
}, Wc = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Gc = (e) => {
	let t = (t, n) => {
		let r = Sc(t, n), i = Uc(r, e);
		return Wc(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? nc(e, r) : e)
	};
}, Kc = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, qc = (e, t) => ({
	classGroupId: e,
	validator: t
}), Jc = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Yc = "-", Xc = [], Zc = "arbitrary..", Qc = (e) => {
	let t = tl(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return el(e);
			let n = e.split(Yc);
			return $c(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Kc(i, t) : t : i || Xc;
			}
			return n[e] || Xc;
		}
	};
}, $c = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = $c(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Yc) : e.slice(t).join(Yc), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, el = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? Zc + r : void 0;
}, tl = (e) => {
	let { theme: t, classGroups: n } = e;
	return nl(n, t);
}, nl = (e, t) => {
	let n = Jc();
	for (let r in e) rl(e[r], n, r, t);
	return n;
}, rl = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) il(e[a], t, n, r);
}, il = (e, t, n, r) => {
	typeof e == "string" ? al(e, t, n) : typeof e == "function" ? ol(e, t, n, r) : sl(e, t, n, r);
}, al = (e, t, n) => {
	let r = e === "" ? t : cl(t, e);
	r.classGroupId = n;
}, ol = (e, t, n, r) => {
	ll(e) ? rl(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(qc(n, e)));
}, sl = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		rl(o, cl(t, a), n, r);
	}
}, cl = (e, t) => {
	let n = e, r = t.split(Yc), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Jc(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, ll = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, ul = "!", dl = 58, fl = 47, pl = 91, ml = 93, hl = 40, gl = 41, _l = 33, vl = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), yl = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === dl) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === fl) {
				a = s;
				continue;
			}
		}
		o === pl ? n++ : o === ml ? n-- : o === hl ? r++ : o === gl && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === _l ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === _l && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return vl(t, l, c, d);
}, bl = (e) => {
	let t = new Set(e.orderSensitiveModifiers);
	return (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			if (o || s) {
				if (r.length > 0) {
					r.sort();
					for (let e = 0; e < r.length; e++) n.push(r[e]);
					r = [];
				}
				n.push(a);
			} else r.push(a);
		}
		if (r.length > 0) {
			r.sort();
			for (let e = 0; e < r.length; e++) n.push(r[e]);
		}
		return n;
	};
}, xl = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, Sl = 4096, Cl = 16384, wl = (e) => {
	let t = bl(e), n = Tl(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = Qc(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
		let t = [], n = e.length, r = -1;
		d = !1;
		for (let i = 0; i < n; i++) {
			let n = e.charCodeAt(i);
			n === 32 ? r !== -1 && (t.push(e.slice(r, i)), r = -1) : n >= 9 && n <= 13 ? (d = !0, r !== -1 && (t.push(e.slice(r, i)), r = -1)) : r === -1 && (r = i);
		}
		return r !== -1 && t.push(e.slice(r)), t;
	}, p = /* @__PURE__ */ new Map(), m = 0, h = (e) => {
		let t = p.get(e);
		if (t === void 0 && (t = m++, p.set(e, t), t >= c.length)) {
			let e = new Int32Array(c.length * 2);
			e.set(c), c = e;
		}
		return t;
	}, g = (e) => {
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = yl(e);
		if (a) return xl;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return xl;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + ul : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > Sl && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: yl,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > Cl && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
			let r = l;
			if (n > u.length) {
				let e = u.length;
				for (; e < n;) e *= 2;
				u = new Uint8Array(e);
			}
			let i = !1, h = 0;
			for (let e = n - 1; e >= 0; --e) {
				let n = t[e];
				h += n.length;
				let a = _(n);
				if (a.isExternal) {
					u[e] = 1;
					continue;
				}
				let o = a.classId;
				if (c[o] === r) {
					u[e] = 0, i = !0;
					continue;
				}
				c[o] = r;
				let s = a.conflictIds;
				for (let e = 0; e < s.length; e++) c[s[e]] = r;
				u[e] = 1;
			}
			if (!i && !d && e.length === h + n - 1) return e;
			let g = "";
			for (let e = 0; e < n; e++) u[e] === 1 && (g && (g += " "), g += t[e]);
			return g;
		}
	};
}, Tl = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, El = 500, Dl = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = wl(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > El && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(Ws(e));
	return c.mergeString = o, c;
}, Ol = [], kl = (e) => {
	let t = (t) => t[e] || Ol;
	return t.isThemeGetter = !0, t;
}, Al = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, jl = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Ml = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Nl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Pl = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Fl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Il = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Ll = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Rl = Number, zl = Number.isNaN, Bl = Number.isInteger, Vl = (e) => Ml.test(e), Hl = (e) => !!e && !zl(Rl(e)), Ul = (e) => !!e && Bl(Rl(e)), Wl = (e) => e.endsWith("%") && Hl(e.slice(0, -1)), Gl = (e) => Nl.test(e), Kl = () => !0, ql = (e) => Pl.test(e) && !Fl.test(e), Jl = () => !1, Yl = (e) => Il.test(e), Xl = (e) => Ll.test(e), Zl = (e) => !eu(e) && !cu(e), Ql = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), $l = (e) => gu(e, bu, Jl), eu = (e) => Al.test(e), tu = (e) => gu(e, xu, ql), nu = (e) => gu(e, Su, Hl), ru = (e) => gu(e, wu, Kl), iu = (e) => gu(e, Cu, Jl), au = (e) => gu(e, vu, Jl), ou = (e) => gu(e, yu, Xl), su = (e) => gu(e, Tu, Yl), cu = (e) => jl.test(e), lu = (e) => _u(e, xu), uu = (e) => _u(e, Cu), du = (e) => _u(e, vu), fu = (e) => _u(e, bu), pu = (e) => _u(e, yu), mu = (e) => _u(e, Tu, !0), hu = (e) => _u(e, wu, !0), gu = (e, t, n) => {
	let r = Al.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, _u = (e, t, n = !1) => {
	let r = jl.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, vu = (e) => e === "position" || e === "percentage", yu = (e) => e === "image" || e === "url", bu = (e) => e === "length" || e === "size" || e === "bg-size", xu = (e) => e === "length", Su = (e) => e === "number", Cu = (e) => e === "family-name", wu = (e) => e === "number" || e === "weight", Tu = (e) => e === "shadow", Eu = () => {
	let e = kl("color"), t = kl("font"), n = kl("text"), r = kl("font-weight"), i = kl("tracking"), a = kl("leading"), o = kl("breakpoint"), s = kl("container"), c = kl("spacing"), l = kl("radius"), u = kl("shadow"), d = kl("inset-shadow"), f = kl("text-shadow"), p = kl("drop-shadow"), m = kl("blur"), h = kl("perspective"), g = kl("aspect"), _ = kl("ease"), v = kl("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		cu,
		eu
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		cu,
		eu,
		c
	], T = () => [
		Vl,
		"full",
		"auto",
		...w()
	], E = () => [
		Ul,
		"none",
		"subgrid",
		cu,
		eu
	], ee = () => [
		"auto",
		{ span: [
			"full",
			Ul,
			cu,
			eu
		] },
		Ul,
		cu,
		eu
	], te = () => [
		Ul,
		"auto",
		cu,
		eu
	], ne = () => [
		"auto",
		"min",
		"max",
		"fr",
		cu,
		eu
	], D = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], O = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], k = () => ["auto", ...w()], re = () => [
		Vl,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], ie = () => [
		Vl,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ae = () => [
		Vl,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], A = () => [
		e,
		cu,
		eu
	], oe = () => [
		...b(),
		du,
		au,
		{ position: [cu, eu] }
	], se = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ce = () => [
		"auto",
		"cover",
		"contain",
		fu,
		$l,
		{ size: [cu, eu] }
	], le = () => [
		Wl,
		lu,
		tu
	], j = () => [
		"",
		"none",
		"full",
		l,
		cu,
		eu
	], M = () => [
		"",
		Hl,
		lu,
		tu
	], N = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ue = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], P = () => [
		Hl,
		Wl,
		du,
		au
	], de = () => [
		"",
		"none",
		m,
		cu,
		eu
	], fe = () => [
		"none",
		Hl,
		cu,
		eu
	], pe = () => [
		"none",
		Hl,
		cu,
		eu
	], F = () => [
		Hl,
		cu,
		eu
	], me = () => [
		Vl,
		"full",
		...w()
	];
	return {
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Gl],
			breakpoint: [Gl],
			color: [Kl],
			container: [Gl],
			"drop-shadow": [Gl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Zl],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Gl],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Gl],
			shadow: [Gl],
			spacing: ["px", Hl],
			text: [Gl],
			"text-shadow": [Gl],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Vl,
				eu,
				cu,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				cu,
				eu
			] }],
			"container-named": [Ql],
			columns: [{ columns: [
				Hl,
				eu,
				cu,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Ul,
				"auto",
				cu,
				eu
			] }],
			basis: [{ basis: [
				Vl,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Hl,
				Vl,
				"auto",
				"initial",
				"none",
				eu
			] }],
			grow: [{ grow: [
				"",
				Hl,
				cu,
				eu
			] }],
			shrink: [{ shrink: [
				"",
				Hl,
				cu,
				eu
			] }],
			order: [{ order: [
				Ul,
				"first",
				"last",
				"none",
				cu,
				eu
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: ee() }],
			"col-start": [{ "col-start": te() }],
			"col-end": [{ "col-end": te() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: ee() }],
			"row-start": [{ "row-start": te() }],
			"row-end": [{ "row-end": te() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": ne() }],
			"auto-rows": [{ "auto-rows": ne() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...D(), "normal"] }],
			"justify-items": [{ "justify-items": [...O(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...O()] }],
			"align-content": [{ content: ["normal", ...D()] }],
			"align-items": [{ items: [...O(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...O(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": D() }],
			"place-items": [{ "place-items": [...O(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...O()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: k() }],
			mx: [{ mx: k() }],
			my: [{ my: k() }],
			ms: [{ ms: k() }],
			me: [{ me: k() }],
			mbs: [{ mbs: k() }],
			mbe: [{ mbe: k() }],
			mt: [{ mt: k() }],
			mr: [{ mr: k() }],
			mb: [{ mb: k() }],
			ml: [{ ml: k() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: re() }],
			"inline-size": [{ inline: ["auto", ...ie()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ie()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ie()] }],
			"block-size": [{ block: ["auto", ...ae()] }],
			"min-block-size": [{ "min-block": ["auto", ...ae()] }],
			"max-block-size": [{ "max-block": ["none", ...ae()] }],
			w: [{ w: [
				s,
				"screen",
				...re()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...re()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...re()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...re()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...re()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...re()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				lu,
				tu
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				hu,
				ru
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Wl,
				eu
			] }],
			"font-family": [{ font: [
				uu,
				iu,
				t
			] }],
			"font-features": [{ "font-features": [eu] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				cu,
				eu
			] }],
			"line-clamp": [{ "line-clamp": [
				Hl,
				"none",
				cu,
				nu
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				cu,
				eu
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				cu,
				eu
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: A() }],
			"text-color": [{ text: A() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...N(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Hl,
				"from-font",
				"auto",
				cu,
				tu
			] }],
			"text-decoration-color": [{ decoration: A() }],
			"underline-offset": [{ "underline-offset": [
				Hl,
				"auto",
				cu,
				eu
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Ul,
				cu,
				eu
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				cu,
				eu
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				cu,
				eu
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: oe() }],
			"bg-repeat": [{ bg: se() }],
			"bg-size": [{ bg: ce() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Ul,
						cu,
						eu
					],
					radial: [
						"",
						cu,
						eu
					],
					conic: [
						Ul,
						cu,
						eu
					]
				},
				pu,
				ou
			] }],
			"bg-color": [{ bg: A() }],
			"gradient-from-pos": [{ from: le() }],
			"gradient-via-pos": [{ via: le() }],
			"gradient-to-pos": [{ to: le() }],
			"gradient-from": [{ from: A() }],
			"gradient-via": [{ via: A() }],
			"gradient-to": [{ to: A() }],
			rounded: [{ rounded: j() }],
			"rounded-s": [{ "rounded-s": j() }],
			"rounded-e": [{ "rounded-e": j() }],
			"rounded-t": [{ "rounded-t": j() }],
			"rounded-r": [{ "rounded-r": j() }],
			"rounded-b": [{ "rounded-b": j() }],
			"rounded-l": [{ "rounded-l": j() }],
			"rounded-ss": [{ "rounded-ss": j() }],
			"rounded-se": [{ "rounded-se": j() }],
			"rounded-ee": [{ "rounded-ee": j() }],
			"rounded-es": [{ "rounded-es": j() }],
			"rounded-tl": [{ "rounded-tl": j() }],
			"rounded-tr": [{ "rounded-tr": j() }],
			"rounded-br": [{ "rounded-br": j() }],
			"rounded-bl": [{ "rounded-bl": j() }],
			"border-w": [{ border: M() }],
			"border-w-x": [{ "border-x": M() }],
			"border-w-y": [{ "border-y": M() }],
			"border-w-s": [{ "border-s": M() }],
			"border-w-e": [{ "border-e": M() }],
			"border-w-bs": [{ "border-bs": M() }],
			"border-w-be": [{ "border-be": M() }],
			"border-w-t": [{ "border-t": M() }],
			"border-w-r": [{ "border-r": M() }],
			"border-w-b": [{ "border-b": M() }],
			"border-w-l": [{ "border-l": M() }],
			"divide-x": [{ "divide-x": M() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": M() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...N(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...N(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: A() }],
			"border-color-x": [{ "border-x": A() }],
			"border-color-y": [{ "border-y": A() }],
			"border-color-s": [{ "border-s": A() }],
			"border-color-e": [{ "border-e": A() }],
			"border-color-bs": [{ "border-bs": A() }],
			"border-color-be": [{ "border-be": A() }],
			"border-color-t": [{ "border-t": A() }],
			"border-color-r": [{ "border-r": A() }],
			"border-color-b": [{ "border-b": A() }],
			"border-color-l": [{ "border-l": A() }],
			"divide-color": [{ divide: A() }],
			"outline-style": [{ outline: [
				...N(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Hl,
				cu,
				eu
			] }],
			"outline-w": [{ outline: [
				"",
				Hl,
				lu,
				tu
			] }],
			"outline-color": [{ outline: A() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				mu,
				su
			] }],
			"shadow-color": [{ shadow: A() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				mu,
				su
			] }],
			"inset-shadow-color": [{ "inset-shadow": A() }],
			"ring-w": [{ ring: M() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: A() }],
			"ring-offset-w": [{ "ring-offset": [Hl, tu] }],
			"ring-offset-color": [{ "ring-offset": A() }],
			"inset-ring-w": [{ "inset-ring": M() }],
			"inset-ring-color": [{ "inset-ring": A() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				mu,
				su
			] }],
			"text-shadow-color": [{ "text-shadow": A() }],
			opacity: [{ opacity: [
				Hl,
				cu,
				eu
			] }],
			"mix-blend": [{ "mix-blend": [
				...ue(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ue() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [Hl] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": P() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": A() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": A() }],
			"mask-image-t-from-pos": [{ "mask-t-from": P() }],
			"mask-image-t-to-pos": [{ "mask-t-to": P() }],
			"mask-image-t-from-color": [{ "mask-t-from": A() }],
			"mask-image-t-to-color": [{ "mask-t-to": A() }],
			"mask-image-r-from-pos": [{ "mask-r-from": P() }],
			"mask-image-r-to-pos": [{ "mask-r-to": P() }],
			"mask-image-r-from-color": [{ "mask-r-from": A() }],
			"mask-image-r-to-color": [{ "mask-r-to": A() }],
			"mask-image-b-from-pos": [{ "mask-b-from": P() }],
			"mask-image-b-to-pos": [{ "mask-b-to": P() }],
			"mask-image-b-from-color": [{ "mask-b-from": A() }],
			"mask-image-b-to-color": [{ "mask-b-to": A() }],
			"mask-image-l-from-pos": [{ "mask-l-from": P() }],
			"mask-image-l-to-pos": [{ "mask-l-to": P() }],
			"mask-image-l-from-color": [{ "mask-l-from": A() }],
			"mask-image-l-to-color": [{ "mask-l-to": A() }],
			"mask-image-x-from-pos": [{ "mask-x-from": P() }],
			"mask-image-x-to-pos": [{ "mask-x-to": P() }],
			"mask-image-x-from-color": [{ "mask-x-from": A() }],
			"mask-image-x-to-color": [{ "mask-x-to": A() }],
			"mask-image-y-from-pos": [{ "mask-y-from": P() }],
			"mask-image-y-to-pos": [{ "mask-y-to": P() }],
			"mask-image-y-from-color": [{ "mask-y-from": A() }],
			"mask-image-y-to-color": [{ "mask-y-to": A() }],
			"mask-image-radial": [{ "mask-radial": [cu, eu] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": P() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": A() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": A() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Hl] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": P() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": P() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": A() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": A() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: oe() }],
			"mask-repeat": [{ mask: se() }],
			"mask-size": [{ mask: ce() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				cu,
				eu
			] }],
			filter: [{ filter: [
				"",
				"none",
				cu,
				eu
			] }],
			blur: [{ blur: de() }],
			brightness: [{ brightness: [
				Hl,
				cu,
				eu
			] }],
			contrast: [{ contrast: [
				Hl,
				cu,
				eu
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				mu,
				su
			] }],
			"drop-shadow-color": [{ "drop-shadow": A() }],
			grayscale: [{ grayscale: [
				"",
				Hl,
				cu,
				eu
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Hl,
				cu,
				eu
			] }],
			invert: [{ invert: [
				"",
				Hl,
				cu,
				eu
			] }],
			saturate: [{ saturate: [
				Hl,
				cu,
				eu
			] }],
			sepia: [{ sepia: [
				"",
				Hl,
				cu,
				eu
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				cu,
				eu
			] }],
			"backdrop-blur": [{ "backdrop-blur": de() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Hl,
				cu,
				eu
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Hl,
				cu,
				eu
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Hl,
				cu,
				eu
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Hl,
				cu,
				eu
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Hl,
				cu,
				eu
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Hl,
				cu,
				eu
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Hl,
				cu,
				eu
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Hl,
				cu,
				eu
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				cu,
				eu
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Hl,
				"initial",
				cu,
				eu
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				cu,
				eu
			] }],
			delay: [{ delay: [
				Hl,
				cu,
				eu
			] }],
			animate: [{ animate: [
				"none",
				v,
				cu,
				eu
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				cu,
				eu
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: fe() }],
			"rotate-x": [{ "rotate-x": fe() }],
			"rotate-y": [{ "rotate-y": fe() }],
			"rotate-z": [{ "rotate-z": fe() }],
			scale: [{ scale: pe() }],
			"scale-x": [{ "scale-x": pe() }],
			"scale-y": [{ "scale-y": pe() }],
			"scale-z": [{ "scale-z": pe() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: F() }],
			"skew-x": [{ "skew-x": F() }],
			"skew-y": [{ "skew-y": F() }],
			transform: [{ transform: [
				cu,
				eu,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: me() }],
			"translate-x": [{ "translate-x": me() }],
			"translate-y": [{ "translate-y": me() }],
			"translate-z": [{ "translate-z": me() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Ul,
				cu,
				eu
			] }],
			accent: [{ accent: A() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: A() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				cu,
				eu
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": A() }],
			"scrollbar-track-color": [{ "scrollbar-track": A() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				cu,
				eu
			] }],
			fill: [{ fill: ["none", ...A()] }],
			"stroke-w": [{ stroke: [
				Hl,
				lu,
				tu,
				nu
			] }],
			stroke: [{ stroke: ["none", ...A()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
}, Du = (e, { extend: t = {}, override: n = {} }) => (ku(e.theme, n.theme), ku(e.classGroups, n.classGroups), ku(e.conflictingClassGroups, n.conflictingClassGroups), ku(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), Ou(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), Ou(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), Au(e.theme, t.theme), Au(e.classGroups, t.classGroups), Au(e.conflictingClassGroups, t.conflictingClassGroups), Au(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), ju(e, t, "postfixLookupClassGroups"), ju(e, t, "orderSensitiveModifiers"), e), Ou = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, ku = (e, t) => {
	if (t) for (let n in t) Ou(e, n, t[n]);
}, Au = (e, t) => {
	if (t) for (let n in t) ju(e, t, n);
}, ju = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, Mu = (e) => Dl(e ? typeof e == "function" ? () => e(Eu()) : () => Du(Eu(), e) : Eu), Nu = (e) => {
	if (Zs(e)) return;
	let t = e, n = { ...t.extend ?? {} };
	for (let e of [
		"theme",
		"classGroups",
		"conflictingClassGroups",
		"conflictingClassGroupModifiers",
		"postfixLookupClassGroups",
		"orderSensitiveModifiers",
		"cacheSize",
		"prefix",
		"separator",
		"experimentalParseClassName"
	]) t[e] !== void 0 && n[e] === void 0 && (n[e] = t[e]);
	let r = {};
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !Zs(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, Pu = (e) => {
	let t = Mu(Nu(e));
	return (e) => t.mergeString(e);
}, Fu, Iu = () => (Fu ||= Mu(), Fu), Lu = () => ((!gc.cachedTwMerge || gc.didTwMergeConfigChange) && (gc.didTwMergeConfigChange = !1, gc.cachedTwMerge = Pu(gc.cachedTwMergeConfig)), gc.cachedTwMerge), Ru = (e) => {
	let t = e?.twMergeConfig;
	t && !Zs(t) && (Qs(t, gc.cachedTwMergeConfig) || (gc.cachedTwMergeConfig = t, gc.didTwMergeConfigChange = !0));
}, zu = (e) => Ws(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var Bu = gc.reset.bind(gc);
gc.reset = () => {
	Fu = void 0, Bu();
};
var Vu = (e, t) => {
	let n = zu(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (Ru(t), (t?.twMergeConfig && !Zs(t.twMergeConfig) ? Lu() : Iu().mergeString)(n) || void 0);
}, Hu = Gc((e, ...t) => Vu(t, e)), Uu = Hu.tv;
Hu.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Wu = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Gu = (e, t) => ({
	classGroupId: e,
	validator: t
}), Ku = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), qu = "-", Ju = [], Yu = "arbitrary..", Xu = (e) => {
	let t = $u(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Qu(e);
			let n = e.split(qu);
			return Zu(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Wu(i, t) : t : i || Ju;
			}
			return n[e] || Ju;
		}
	};
}, Zu = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Zu(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(qu) : e.slice(t).join(qu), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Qu = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Yu + r : void 0;
})(), $u = (e) => {
	let { theme: t, classGroups: n } = e;
	return ed(n, t);
}, ed = (e, t) => {
	let n = Ku();
	for (let r in e) td(e[r], n, r, t);
	return n;
}, td = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) nd(e[a], t, n, r);
}, nd = (e, t, n, r) => {
	typeof e == "string" ? rd(e, t, n) : typeof e == "function" ? id(e, t, n, r) : ad(e, t, n, r);
}, rd = (e, t, n) => {
	let r = e === "" ? t : od(t, e);
	r.classGroupId = n;
}, id = (e, t, n, r) => {
	sd(e) ? td(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Gu(n, e)));
}, ad = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		td(o, od(t, a), n, r);
	}
}, od = (e, t) => {
	let n = e, r = t.split(qu), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Ku(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, sd = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, cd = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, ld = "!", ud = ":", dd = [], fd = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), pd = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === ud) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (c === "/") {
					a = s;
					continue;
				}
			}
			if (c === "[") n++;
			else if (c === "]") n--;
			else if (c === "(") r++;
			else if (c === ")") r--;
			else if (c === "\\") s++;
			else if (c === "\"" || c === "'") for (; ++s < o;) {
				let t = e[s];
				if (t === "\\") s++;
				else if (t === c) break;
			}
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(ld) ? (c = s.slice(0, -1), l = !0) : s.startsWith(ld) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(ld) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return fd(t, l, c, d);
	};
	if (t) {
		let e = t + ud, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : fd(dd, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, md = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, hd = (e) => ({
	cache: cd(e.cacheSize),
	parseClassName: pd(e),
	sortModifiers: md(e),
	postfixLookupClassGroupIds: gd(e),
	...Xu(e)
}), gd = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, _d = /\s+/, vd = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(_d), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + ld : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, yd = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = bd(n)) && (i && (i += " "), i += r);
	return i;
}, bd = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = bd(e[r])) && (n && (n += " "), n += t);
	return n;
}, xd = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = hd(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = vd(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(yd(...e));
}, Sd = [], Cd = (e) => {
	let t = (t) => t[e] || Sd;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, wd = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Td = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Ed = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Dd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Od = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, kd = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, Ad = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, jd = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Md = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Nd = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Pd = (e) => Ed.test(e), Fd = (e) => !!e && !Number.isNaN(Number(e)), Id = (e) => !!e && Number.isInteger(Number(e)), Ld = (e) => e.endsWith("%") && Fd(e.slice(0, -1)), Rd = (e) => Dd.test(e), zd = () => !0, Bd = (e) => (Od.test(e) || kd.test(e)) && !Ad.test(e), Vd = (e) => jd.test(e) && !Ad.test(e), Hd = () => !1, Ud = (e) => Md.test(e), Wd = (e) => Nd.test(e), Gd = (e) => !Q(e) && !$(e), Kd = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), qd = (e) => df(e, hf, Hd), Q = (e) => wd.test(e), Jd = (e) => df(e, gf, Bd), Yd = (e) => df(e, _f, Vd), Xd = (e) => df(e, vf, Fd), Zd = (e) => df(e, bf, zd), Qd = (e) => df(e, yf, Hd), $d = (e) => df(e, pf, Hd), ef = (e) => df(e, mf, Wd), tf = (e) => df(e, xf, Ud), $ = (e) => Td.test(e), nf = (e) => ff(e, gf), rf = (e) => ff(e, _f, !0), af = (e) => ff(e, yf), of = (e) => ff(e, pf), sf = (e) => ff(e, hf), cf = (e) => ff(e, mf), lf = (e) => ff(e, xf, !0), uf = (e) => ff(e, bf, !0), df = (e, t, n) => {
	let r = wd.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, ff = (e, t, n = !1) => {
	let r = Td.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, pf = (e) => e === "position" || e === "percentage", mf = (e) => e === "image" || e === "url", hf = (e) => e === "length" || e === "size" || e === "bg-size", gf = (e) => e === "length", _f = (e) => e !== "color", vf = (e) => e === "number", yf = (e) => e === "family-name", bf = (e) => e === "number" || e === "weight", xf = (e) => e === "shadow", Sf = /*#__PURE__*/ xd(() => {
	let e = Cd("color"), t = Cd("font"), n = Cd("text"), r = Cd("font-weight"), i = Cd("tracking"), a = Cd("leading"), o = Cd("breakpoint"), s = Cd("container"), c = Cd("spacing"), l = Cd("radius"), u = Cd("shadow"), d = Cd("inset-shadow"), f = Cd("text-shadow"), p = Cd("drop-shadow"), m = Cd("blur"), h = Cd("perspective"), g = Cd("aspect"), _ = Cd("ease"), v = Cd("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		$,
		Q
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		$,
		Q,
		c
	], T = () => [
		Pd,
		"full",
		"auto",
		...w()
	], E = () => [
		Id,
		"none",
		"subgrid",
		$,
		Q
	], ee = () => [
		"auto",
		{ span: [
			"full",
			Id,
			$,
			Q
		] },
		Id,
		$,
		Q
	], te = () => [
		Id,
		"auto",
		$,
		Q
	], ne = () => [
		"auto",
		"min",
		"max",
		"fr",
		Fd,
		$,
		Q
	], D = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], O = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], k = () => ["auto", ...w()], re = () => [
		Pd,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], ie = () => [
		s,
		Pd,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ae = () => [
		Pd,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], A = () => [
		e,
		$,
		Q
	], oe = () => [
		...b(),
		of,
		$d,
		{ position: [$, Q] }
	], se = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ce = () => [
		"auto",
		"cover",
		"contain",
		sf,
		qd,
		{ size: [$, Q] }
	], le = () => [
		Ld,
		nf,
		Jd
	], j = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], M = () => [
		"",
		Fd,
		nf,
		Jd
	], N = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ue = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], P = () => [
		Fd,
		Ld,
		rf,
		Yd
	], de = () => [
		"",
		"none",
		m,
		$,
		Q
	], fe = () => [
		"none",
		Fd,
		$,
		Q
	], pe = () => [
		"none",
		Fd,
		$,
		Q
	], F = () => [
		Fd,
		$,
		Q
	], me = () => [
		Pd,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Rd],
			breakpoint: [Rd],
			color: [zd],
			container: [Rd],
			"drop-shadow": [Rd],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Gd],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Rd],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Rd],
			shadow: [Rd],
			spacing: ["px", Fd],
			text: [Rd],
			"text-shadow": [Rd],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Pd,
				Q,
				$,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				$,
				Q
			] }],
			"container-named": [Kd],
			columns: [{ columns: [
				Fd,
				"auto",
				Q,
				$,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only"],
			"not-sr": ["not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			contain: [{ contain: [
				"none",
				"content",
				"strict",
				$,
				Q
			] }],
			"contain-size": [{ contain: ["size", "inline-size"] }],
			"contain-layout": ["contain-layout"],
			"contain-paint": ["contain-paint"],
			"contain-style": ["contain-style"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Id,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Pd,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Fd,
				Pd,
				"auto",
				"initial",
				"none",
				$,
				Q
			] }],
			grow: [{ grow: [
				"",
				Fd,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Fd,
				$,
				Q
			] }],
			order: [{ order: [
				Id,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: ee() }],
			"col-start": [{ "col-start": te() }],
			"col-end": [{ "col-end": te() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: ee() }],
			"row-start": [{ "row-start": te() }],
			"row-end": [{ "row-end": te() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": ne() }],
			"auto-rows": [{ "auto-rows": ne() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...D(), "normal"] }],
			"justify-items": [{ "justify-items": [...O(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...O()] }],
			"align-content": [{ content: ["normal", ...D()] }],
			"align-items": [{ items: [...O(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...O(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": D() }],
			"place-items": [{ "place-items": [...O(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...O()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: k() }],
			mx: [{ mx: k() }],
			my: [{ my: k() }],
			ms: [{ ms: k() }],
			me: [{ me: k() }],
			mbs: [{ mbs: k() }],
			mbe: [{ mbe: k() }],
			mt: [{ mt: k() }],
			mr: [{ mr: k() }],
			mb: [{ mb: k() }],
			ml: [{ ml: k() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: re() }],
			"inline-size": [{ inline: ["auto", ...ie()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ie()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ie()] }],
			"block-size": [{ block: ["auto", ...ae()] }],
			"min-block-size": [{ "min-block": ["auto", ...ae()] }],
			"max-block-size": [{ "max-block": ["none", ...ae()] }],
			w: [{ w: [
				s,
				"screen",
				...re()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...re()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...re()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...re()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...re()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...re()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				nf,
				Jd
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				uf,
				Zd
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Ld,
				$,
				Q
			] }],
			"font-family": [{ font: [
				af,
				Qd,
				t
			] }],
			"font-features": [{ "font-features": [$, Q] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				$,
				Q
			] }],
			"line-clamp": [{ "line-clamp": [
				Fd,
				"none",
				$,
				Q
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				$,
				Q
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				$,
				Q
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: A() }],
			"text-color": [{ text: A() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...N(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Fd,
				"from-font",
				"auto",
				nf,
				of,
				Jd
			] }],
			"text-decoration-color": [{ decoration: A() }],
			"underline-offset": [{ "underline-offset": [
				Fd,
				"auto",
				$,
				Q
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": ["text-ellipsis", "text-clip"],
			truncate: ["truncate"],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Id,
				$,
				Q
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				$,
				Q
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				$,
				Q
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: oe() }],
			"bg-repeat": [{ bg: se() }],
			"bg-size": [{ bg: ce() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Id,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						"",
						Id,
						$,
						Q
					]
				},
				cf,
				ef
			] }],
			"bg-color": [{ bg: A() }],
			"gradient-from-pos": [{ from: le() }],
			"gradient-via-pos": [{ via: le() }],
			"gradient-to-pos": [{ to: le() }],
			"gradient-from": [{ from: A() }],
			"gradient-via": [{ via: A() }],
			"gradient-to": [{ to: A() }],
			rounded: [{ rounded: j() }],
			"rounded-s": [{ "rounded-s": j() }],
			"rounded-e": [{ "rounded-e": j() }],
			"rounded-t": [{ "rounded-t": j() }],
			"rounded-r": [{ "rounded-r": j() }],
			"rounded-b": [{ "rounded-b": j() }],
			"rounded-l": [{ "rounded-l": j() }],
			"rounded-ss": [{ "rounded-ss": j() }],
			"rounded-se": [{ "rounded-se": j() }],
			"rounded-ee": [{ "rounded-ee": j() }],
			"rounded-es": [{ "rounded-es": j() }],
			"rounded-tl": [{ "rounded-tl": j() }],
			"rounded-tr": [{ "rounded-tr": j() }],
			"rounded-br": [{ "rounded-br": j() }],
			"rounded-bl": [{ "rounded-bl": j() }],
			"border-w": [{ border: M() }],
			"border-w-x": [{ "border-x": M() }],
			"border-w-y": [{ "border-y": M() }],
			"border-w-s": [{ "border-s": M() }],
			"border-w-e": [{ "border-e": M() }],
			"border-w-bs": [{ "border-bs": M() }],
			"border-w-be": [{ "border-be": M() }],
			"border-w-t": [{ "border-t": M() }],
			"border-w-r": [{ "border-r": M() }],
			"border-w-b": [{ "border-b": M() }],
			"border-w-l": [{ "border-l": M() }],
			"divide-x": [{ "divide-x": M() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": M() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...N(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...N(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: A() }],
			"border-color-x": [{ "border-x": A() }],
			"border-color-y": [{ "border-y": A() }],
			"border-color-s": [{ "border-s": A() }],
			"border-color-e": [{ "border-e": A() }],
			"border-color-bs": [{ "border-bs": A() }],
			"border-color-be": [{ "border-be": A() }],
			"border-color-t": [{ "border-t": A() }],
			"border-color-r": [{ "border-r": A() }],
			"border-color-b": [{ "border-b": A() }],
			"border-color-l": [{ "border-l": A() }],
			"divide-color": [{ divide: A() }],
			"outline-style": [{ outline: [
				...N(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Fd,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Fd,
				nf,
				Jd
			] }],
			"outline-color": [{ outline: A() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				lf,
				tf
			] }],
			"shadow-color": [{ shadow: A() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				lf,
				tf
			] }],
			"inset-shadow-color": [{ "inset-shadow": A() }],
			"ring-w": [{ ring: M() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: A() }],
			"ring-offset-w": [{ "ring-offset": [Fd, Jd] }],
			"ring-offset-color": [{ "ring-offset": A() }],
			"inset-ring-w": [{ "inset-ring": M() }],
			"inset-ring-color": [{ "inset-ring": A() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				lf,
				tf
			] }],
			"text-shadow-color": [{ "text-shadow": A() }],
			opacity: [{ opacity: [
				Fd,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...ue(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ue() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [
				Fd,
				$,
				Q
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": P() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": A() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": A() }],
			"mask-image-t-from-pos": [{ "mask-t-from": P() }],
			"mask-image-t-to-pos": [{ "mask-t-to": P() }],
			"mask-image-t-from-color": [{ "mask-t-from": A() }],
			"mask-image-t-to-color": [{ "mask-t-to": A() }],
			"mask-image-r-from-pos": [{ "mask-r-from": P() }],
			"mask-image-r-to-pos": [{ "mask-r-to": P() }],
			"mask-image-r-from-color": [{ "mask-r-from": A() }],
			"mask-image-r-to-color": [{ "mask-r-to": A() }],
			"mask-image-b-from-pos": [{ "mask-b-from": P() }],
			"mask-image-b-to-pos": [{ "mask-b-to": P() }],
			"mask-image-b-from-color": [{ "mask-b-from": A() }],
			"mask-image-b-to-color": [{ "mask-b-to": A() }],
			"mask-image-l-from-pos": [{ "mask-l-from": P() }],
			"mask-image-l-to-pos": [{ "mask-l-to": P() }],
			"mask-image-l-from-color": [{ "mask-l-from": A() }],
			"mask-image-l-to-color": [{ "mask-l-to": A() }],
			"mask-image-x-from-pos": [{ "mask-x-from": P() }],
			"mask-image-x-to-pos": [{ "mask-x-to": P() }],
			"mask-image-x-from-color": [{ "mask-x-from": A() }],
			"mask-image-x-to-color": [{ "mask-x-to": A() }],
			"mask-image-y-from-pos": [{ "mask-y-from": P() }],
			"mask-image-y-to-pos": [{ "mask-y-to": P() }],
			"mask-image-y-from-color": [{ "mask-y-from": A() }],
			"mask-image-y-to-color": [{ "mask-y-to": A() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": P() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": A() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": A() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": x() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				Fd,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": P() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": P() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": A() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": A() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: oe() }],
			"mask-repeat": [{ mask: se() }],
			"mask-size": [{ mask: ce() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				$,
				Q
			] }],
			filter: [{ filter: [
				"",
				"none",
				$,
				Q
			] }],
			blur: [{ blur: de() }],
			brightness: [{ brightness: [
				Fd,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Fd,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				lf,
				tf
			] }],
			"drop-shadow-color": [{ "drop-shadow": A() }],
			grayscale: [{ grayscale: [
				"",
				Fd,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Fd,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Fd,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Fd,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Fd,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": de() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Fd,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Fd,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Fd,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Fd,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Fd,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Fd,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Fd,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Fd,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				$,
				Q
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Fd,
				"initial",
				$,
				Q
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				$,
				Q
			] }],
			delay: [{ delay: [
				Fd,
				$,
				Q
			] }],
			animate: [{ animate: [
				"none",
				v,
				$,
				Q
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				$,
				Q
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: fe() }],
			"rotate-x": [{ "rotate-x": fe() }],
			"rotate-y": [{ "rotate-y": fe() }],
			"rotate-z": [{ "rotate-z": fe() }],
			scale: [{ scale: pe() }],
			"scale-x": [{ "scale-x": pe() }],
			"scale-y": [{ "scale-y": pe() }],
			"scale-z": [{ "scale-z": pe() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: F() }],
			"skew-x": [{ "skew-x": F() }],
			"skew-y": [{ "skew-y": F() }],
			transform: [{ transform: [
				$,
				Q,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			"transform-box": [{ transform: [
				"content",
				"border",
				"fill",
				"stroke",
				"view"
			] }],
			translate: [{ translate: me() }],
			"translate-x": [{ "translate-x": me() }],
			"translate-y": [{ "translate-y": me() }],
			"translate-z": [{ "translate-z": me() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				Id,
				$,
				Q
			] }],
			accent: [{ accent: A() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: A() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				$,
				Q
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": A() }],
			"scrollbar-track-color": [{ "scrollbar-track": A() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				$,
				Q
			] }],
			fill: [{ fill: ["none", ...A()] }],
			"stroke-w": [{ stroke: [
				Fd,
				nf,
				Jd,
				Xd
			] }],
			stroke: [{ stroke: ["none", ...A()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			"place-content": ["align-content", "justify-content"],
			"place-items": ["align-items", "justify-items"],
			"place-self": ["align-self", "justify-self"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			truncate: [
				"text-overflow",
				"overflow",
				"overflow-x",
				"overflow-y",
				"whitespace"
			],
			sr: /* @__PURE__ */ "not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace".split("."),
			"not-sr": ["sr"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			"mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
			"mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
			"mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
			"mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
			"mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
			"mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
			"mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
			"mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z",
				"translate-3d"
			],
			"translate-x": ["translate-none"],
			"translate-y": ["translate-none"],
			"translate-z": ["translate-none"],
			"translate-3d": ["translate-none"],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			contain: [
				"contain-size",
				"contain-layout",
				"contain-paint",
				"contain-style"
			],
			"contain-size": ["contain"],
			"contain-layout": ["contain"],
			"contain-paint": ["contain"],
			"contain-style": ["contain"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
}), Cf = (...e) => Sf(Da(e)), wf = Uu({
	base: "focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 rounded-md border border-transparent bg-clip-padding text-(length:--text-label) leading-(--leading-control) font-medium focus-visible:ring-3 aria-invalid:ring-3 active:not-aria-[haspopup]:translate-y-px [&_svg:not([class*='size-'])]:size-4 group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/80",
			outline: "border-border bg-background hover:bg-muted hover:text-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 aria-expanded:bg-muted aria-expanded:text-foreground shadow-xs",
			secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
			ghost: "hover:bg-muted hover:text-foreground dark:hover:bg-muted/50 aria-expanded:bg-muted aria-expanded:text-foreground",
			destructive: "bg-destructive/10 hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/20 text-destructive focus-visible:border-destructive/40 dark:hover:bg-destructive/30",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "min-h-(--form-control-height) gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
			lg: "h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			icon: "size-(--form-control-height)",
			"icon-xs": "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
			"icon-lg": "size-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), Tf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"class",
	"variant",
	"size",
	"ref",
	"href",
	"type",
	"disabled",
	"children"
]), Ef = /* @__PURE__ */ K("<a><!></a>"), Df = /* @__PURE__ */ K("<button><!></button>");
function Of(e, t) {
	Xe(t, !0);
	let n = Qo(t, "variant", 3, "default"), r = Qo(t, "size", 3, "default"), i = Qo(t, "ref", 15, null), a = Qo(t, "href", 3, void 0), o = Qo(t, "type", 3, "button"), s = /* @__PURE__ */ Yo(t, Tf);
	var c = ha(), l = bn(c), u = (e) => {
		var o = Ef();
		xo(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => Cf(wf({
			variant: n(),
			size: r()
		}), t.class)]), qa(B(o), () => t.children ?? f), I(o), Io(o, (e) => i(e), () => i()), q(e, o);
	}, d = (e) => {
		var a = Df();
		xo(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => Cf(wf({
			variant: n(),
			size: r()
		}), t.class)]), qa(B(a), () => t.children ?? f), I(a), Io(a, (e) => i(e), () => i()), q(e, a);
	};
	Y(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), q(e, c), Ze();
}
// src/lib/components/LanguageSwitch.svelte
var kf = /* @__PURE__ */ K("<!> <span> </span>", 1);
function Af(e, t) {
	Xe(t, !0);
	let n = () => Go(Es, "$language", i), r = () => Go(Ds, "$t", i), [i, a] = Ko(), o = /* @__PURE__ */ L(() => n() === "en"), s = /* @__PURE__ */ L(() => r()("ZH · 切换到英文", "EN · Switch to Simplified Chinese"));
	Of(e, {
		variant: "ghost",
		class: "language-switch min-h-(--control-height-compact) focus-visible:ring-0",
		get "aria-label"() {
			return W(s);
		},
		get title() {
			return W(s);
		},
		onclick: () => Os(W(o) ? "zh-CN" : "en"),
		children: (e, t) => {
			var n = kf(), r = bn(n);
			Hs(r, { "aria-hidden": "true" });
			var i = V(H(r, 2), !0);
			U(() => J(i, W(o) ? "EN" : "ZH")), q(e, n);
		},
		$$slots: { default: !0 }
	}), Ze(), a();
}
// src/lib/download.ts
function jf(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, r.click(), window.setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
// src/api.ts
async function Mf(e, t = {}) {
	let n = await fetch(e, {
		credentials: "same-origin",
		...t,
		headers: {
			...t.body ? { "Content-Type": "application/json" } : {},
			...t.headers ?? {}
		}
	});
	if (!n.ok) throw new If(n, e);
	if (n.status === 204) return;
	let r = await n.json();
	return r && Object.hasOwn(r, "data") ? r.data : r;
}
var Nf = (e) => ({
	method: "POST",
	body: JSON.stringify(e)
}), Pf = (e) => ({
	method: "PATCH",
	body: JSON.stringify(e)
}), Ff = {
	access: () => Mf("/api/access", { cache: "no-store" }),
	me: () => Mf("/api/auth/me"),
	login: (e) => Mf("/api/auth/login", Nf(e)),
	register: (e) => Mf("/api/auth/register", Nf(e)),
	logout: () => Mf("/api/auth/logout", Nf({})),
	workspace: () => Mf("/api/workspace"),
	settings: () => Mf("/api/settings"),
	saveSettings: (e) => Mf("/api/settings", {
		method: "PUT",
		body: JSON.stringify(e)
	}),
	createTask: (e) => Mf("/api/tasks", Nf(e)),
	updateTask: (e, t) => Mf(`/api/tasks/${encodeURIComponent(e)}`, Pf(t)),
	deleteTask: (e, t) => Mf(`/api/tasks/${encodeURIComponent(e)}`, {
		method: "DELETE",
		body: JSON.stringify({ revision: t })
	}),
	acknowledgeReminder: (e, t, n) => Mf(`/api/tasks/${encodeURIComponent(e)}/reminder-ack`, {
		method: "PUT",
		body: JSON.stringify({
			version: t,
			at: n
		})
	}),
	batchStatus: (e, t) => Mf("/api/tasks/batch-status", Pf({
		items: e,
		status: t
	})),
	createProject: (e) => Mf("/api/projects", Nf(e)),
	createAppointment: (e) => Mf("/api/appointments", Nf(e)),
	createEntry: (e) => Mf("/api/entries", Nf(e)),
	updateEntry: (e, t) => Mf(`/api/entries/${encodeURIComponent(e)}`, Pf(t)),
	deleteEntry: (e) => Mf(`/api/entries/${encodeURIComponent(e)}`, { method: "DELETE" }),
	async downloadAttachment(e, t) {
		let n = `/api/entries/${encodeURIComponent(e)}/attachment`, r = await fetch(n, {
			credentials: "same-origin",
			redirect: "error"
		});
		if (!r.ok) throw new If(r, n);
		jf(await r.blob(), t);
	},
	message: (e) => Mf("/api/messages", Nf({ text: e })),
	like: (e, t) => Mf(`/api/messages/${encodeURIComponent(e)}/like`, {
		method: "PUT",
		body: JSON.stringify({ liked: t })
	})
}, If = class extends Error {
	path;
	status;
	trace;
	constructor(e, t) {
		super(`HTTP ${e.status}`), this.path = t, this.status = e.status;
		let n = e.headers.get("x-trace-id");
		this.trace = n && /^[a-f0-9]{32}$/.test(n) ? n : null;
	}
}, Lf = {
	400: ["请求内容无效，请检查后重试。", "Check the details and try again."],
	401: ["请重新登录。", "Please sign in again."],
	403: ["当前操作不被允许。", "This action is not allowed."],
	404: ["未找到该记录。", "The requested item was not found."],
	409: ["数据已变化或存在冲突，请刷新后重试。", "The data changed or conflicts with an existing record. Refresh and try again."],
	413: ["请求内容超过允许大小。", "The request exceeds the allowed size."],
	429: ["操作过于频繁，请稍后重试。", "Too many requests. Please try again later."],
	503: ["服务暂时不可用，请稍后重试。", "The service is temporarily unavailable. Please try again later."]
};
function Rf(e, t) {
	if (e instanceof If) {
		if (e.status === 401 && e.path === "/api/auth/login") return t("账号或密码错误，或账号已停用。", "Incorrect account or password, or the account is disabled.");
		if (e.status === 409 && e.path === "/api/auth/register") return t("用户名或邮箱已被使用。", "This username or email is already in use.");
		let n = t(...Lf[e.status] ?? ["请求失败，请稍后重试。", "The request failed. Please try again."]);
		return e.status >= 500 && e.trace ? `${n} ${t("追踪号", "Trace ID")}: ${e.trace}` : n;
	}
	return t("操作失败，请稍后重试。", "The operation failed. Please try again.");
}
// src/auth/Login.svelte
var zf = /* @__PURE__ */ K("<p class=\"auth-error\" role=\"alert\"> </p>"), Bf = /* @__PURE__ */ K("<p class=\"auth-feedback\" role=\"status\"> </p>"), Vf = /* @__PURE__ */ K("<p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p>"), Hf = /* @__PURE__ */ K("<div class=\"auth-page\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"identifier\" autocomplete=\"username\" autocapitalize=\"none\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"current-password\" required=\"\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <div class=\"auth-options\"><label class=\"auth-check\"><input type=\"checkbox\" name=\"remember\"/> </label> <button type=\"button\" class=\"auth-link\"> </button></div> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <!></form></div></div></div>");
function Uf(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(t.canRegister, "$canRegister", i), [i, a] = Ko(), o = /* @__PURE__ */ R(!1), s = /* @__PURE__ */ R(void 0), c = /* @__PURE__ */ R(!1), l = /* @__PURE__ */ R(void 0);
	async function u(e) {
		if (e.preventDefault(), W(c)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("identifier") ?? "").trim(), i = String(n.get("password") ?? ""), a = n.has("remember");
		z(c, !0), z(s, void 0), z(l, void 0);
		try {
			await Ff.login({
				identifier: r,
				password: i,
				remember: a
			}), t.switchTo("workbench");
		} catch (e) {
			z(s, (t) => Rf(e, t));
		} finally {
			z(c, !1);
		}
	}
	var d = Hf(), f = B(d), p = B(f);
	zs(p, {});
	var m = H(p, 2), h = B(m);
	Af(B(h), {}), I(h);
	var g = H(h, 2), _ = B(g), v = V(_, !0), y = H(_, 2), b = V(y, !0), x = H(y, 2), S = (e) => {
		var t = zf(), r = V(t, !0);
		U((e) => J(r, e), [() => W(s)(n())]), q(e, t);
	};
	Y(x, (e) => {
		W(s) && e(S);
	});
	var C = H(x, 2), w = (e) => {
		var t = Bf(), r = V(t, !0);
		U((e) => J(r, e), [() => W(l)(n())]), q(e, t);
	};
	Y(C, (e) => {
		W(l) && e(w);
	});
	var T = H(C, 2), E = B(T);
	Ss(B(E), {
		size: 18,
		"aria-hidden": "true"
	}), I(E);
	var ee = H(E);
	Z(ee, "spellcheck", !1), I(T);
	var te = H(T, 2), ne = B(te);
	ys(B(ne), {
		size: 18,
		"aria-hidden": "true"
	}), I(ne);
	var D = H(ne, 2), O = H(D, 2), k = B(O), re = (e) => {
		gs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, ie = (e) => {
		ps(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	Y(k, (e) => {
		W(o) ? e(re) : e(ie, -1);
	}), I(O), I(te);
	var ae = H(te, 2), A = B(ae), oe = H(B(A));
	I(A);
	var se = H(A, 2), ce = V(se, !0);
	I(ae);
	var le = H(ae, 2), j = V(le, !0), M = H(le, 2), N = V(B(M), !0);
	I(M);
	var ue = H(M, 2), P = B(ue), de = H(P, 2), fe = H(de, 2);
	I(ue);
	var pe = H(ue, 2), F = (e) => {
		var r = Vf(), i = B(r), a = H(i), o = V(a, !0);
		I(r), U((e, t) => {
			J(i, `${e ?? ""} `), J(o, t);
		}, [() => n()("还没有账号？", "Don't have an account?"), () => n()("立即注册", "Sign up now")]), G("click", a, () => t.switchTo("register")), q(e, r);
	};
	Y(pe, (e) => {
		r() && e(F);
	}), I(g), I(m), I(f), I(d), U((e, t, n, r, i, a, s, l, u, d, f, p, m, h) => {
		J(v, e), J(b, t), Z(ee, "aria-label", n), Z(ee, "placeholder", r), Z(D, "type", W(o) ? "text" : "password"), Z(D, "aria-label", i), Z(D, "placeholder", a), Z(O, "aria-label", s), J(oe, ` ${l ?? ""}`), J(ce, u), le.disabled = W(c), J(j, d), J(N, f), Z(P, "aria-label", p), Z(de, "aria-label", m), Z(fe, "aria-label", h);
	}, [
		() => n()("欢迎回来", "Welcome back"),
		() => n()("登录您的 AutoOwl 账号", "Sign in to your AutoOwl account"),
		() => n()("用户名或邮箱", "Username or email"),
		() => n()("请输入用户名或邮箱", "Enter your username or email"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => W(o) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("记住登录", "Remember me"),
		() => n()("忘记密码？", "Forgot password?"),
		() => W(c) ? n()("登录中…", "Signing in…") : n()("登录", "Sign in"),
		() => n()("或使用以下方式登录", "Or sign in with"),
		() => n()("Apple 登录（不可用）", "Apple sign-in (unavailable)"),
		() => n()("Google 登录（不可用）", "Google sign-in (unavailable)"),
		() => n()("更多登录方式（不可用）", "More sign-in options (unavailable)")
	]), ta("submit", g, u), G("click", O, () => z(o, !W(o))), G("click", se, () => z(l, (e) => e("找回密码暂未接入", "Password recovery is not available yet"))), G("click", P, () => z(l, (e) => e("Apple 登录暂不可用", "Apple sign-in is not available yet"))), G("click", de, () => z(l, (e) => e("Google 登录暂不可用", "Google sign-in is not available yet"))), G("click", fe, () => z(l, (e) => e("其他登录方式暂不可用", "Other sign-in options are not available yet"))), q(e, d), Ze(), a();
}
na(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/mail.svelte
var Wf = {
	name: "mail",
	size: 24,
	node: [["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }], ["rect", {
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2"
	}]]
};
Wf.node;
var Gf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kf(e, t) {
	let n = /* @__PURE__ */ Yo(t, Gf);
	us(e, Zo(() => n, { get icon() {
		return Wf;
	} }));
}
// src/desktop.ts
function qf(e) {
	let t;
	async function n(n, r) {
		return t ??= e.call("desktop_admin_context", {}).then(({ data: e }) => e.proof).catch((e) => {
			throw t = void 0, e;
		}), Mf(`/api/desktop/${n}`, {
			method: "POST",
			headers: { "x-workbench-desktop-proof": await t },
			body: JSON.stringify(r),
			redirect: "error"
		});
	}
	return {
		users: (e) => n("manage_users", e),
		tunnel: (e) => n("public_tunnel", { action: e }),
		logs: (e) => n("logs", e)
	};
}
var Jf = window.porticoDesktop, Yf = zo(null, (e) => {
	let t = !0;
	return Jf?.ready.then((n) => {
		n && t && e(Jf);
	}), () => {
		t = !1;
	};
}), Xf = /* @__PURE__ */ K("<p class=\"auth-error\" role=\"alert\"> </p>"), Zf = /* @__PURE__ */ K("<p class=\"auth-feedback\" role=\"status\"> </p>"), Qf = /* @__PURE__ */ K("<div class=\"auth-page auth-register\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"name\" autocomplete=\"nickname\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"email\" name=\"email\" autocomplete=\"username\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"confirm\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-check auth-terms\"><input type=\"checkbox\" name=\"agreed\"/><span> <button type=\"button\" class=\"auth-link\"> </button> <button type=\"button\" class=\"auth-link\"> </button></span></label> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function $f(e, t) {
	Xe(t, !0);
	let n = () => Go(Yf, "$desktop", i), r = () => Go(Ds, "$t", i), [i, a] = Ko(), o = /* @__PURE__ */ R(!1), s = /* @__PURE__ */ R(!1), c = /* @__PURE__ */ R(void 0), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ R(!1), d = /* @__PURE__ */ R(void 0);
	async function f(e) {
		if (e.preventDefault(), W(l) || W(u)) return;
		let r = new FormData(e.currentTarget), i = String(r.get("name") ?? "").trim(), a = String(r.get("email") ?? "").trim(), o = String(r.get("password") ?? ""), s = String(r.get("confirm") ?? "");
		if (!i) z(c, (e) => e("请输入用户名", "Enter a username"));
		else if (i.includes("@")) z(c, (e) => e("用户名不能包含 @。", "Usernames cannot contain @."));
		else if (o.length < 8) z(c, (e) => e("密码至少 8 个字符", "Password must be at least 8 characters"));
		else if (o !== s) z(c, (e) => e("两次输入的密码不一致", "Passwords do not match"));
		else if (!r.has("agreed")) z(c, (e) => e("请先同意用户协议和隐私政策", "Please agree to the Terms of Service and Privacy Policy"));
		else {
			z(l, !0), z(c, void 0), z(d, void 0);
			try {
				n() ? (await n().call("register_account", {
					email: a,
					name: i,
					password: o
				}), z(u, !0), await Ff.login({
					identifier: a,
					password: o,
					remember: !1
				})) : await Ff.register({
					email: a,
					name: i,
					password: o
				}), t.switchTo("workbench");
			} catch (e) {
				z(c, W(u) ? (e) => e("账号已创建，但自动登录失败。请手动登录。", "Your account was created, but automatic sign-in failed. Please sign in manually.") : (t) => Rf(e, t), !0);
			} finally {
				z(l, !1);
			}
		}
	}
	var p = Qf(), m = B(p), h = B(m);
	zs(h, { register: !0 });
	var g = H(h, 2), _ = B(g);
	Af(B(_), {}), I(_);
	var v = H(_, 2), y = B(v), b = V(y, !0), x = H(y, 2), S = V(x, !0), C = H(x, 2), w = (e) => {
		var t = Xf(), n = V(t, !0);
		U((e) => J(n, e), [() => W(c)(r())]), q(e, t);
	};
	Y(C, (e) => {
		W(c) && e(w);
	});
	var T = H(C, 2), E = (e) => {
		var t = Zf(), n = V(t, !0);
		U((e) => J(n, e), [() => W(d)(r())]), q(e, t);
	};
	Y(T, (e) => {
		W(d) && e(E);
	});
	var ee = H(T, 2), te = B(ee);
	Ss(B(te), {
		size: 18,
		"aria-hidden": "true"
	}), I(te);
	var ne = H(te);
	I(ee);
	var D = H(ee, 2), O = B(D);
	Kf(B(O), {
		size: 18,
		"aria-hidden": "true"
	}), I(O);
	var k = H(O);
	I(D);
	var re = H(D, 2), ie = B(re);
	ys(B(ie), {
		size: 18,
		"aria-hidden": "true"
	}), I(ie);
	var ae = H(ie, 2), A = H(ae, 2), oe = B(A), se = (e) => {
		gs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, ce = (e) => {
		ps(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	Y(oe, (e) => {
		W(o) ? e(se) : e(ce, -1);
	}), I(A), I(re);
	var le = H(re, 2), j = B(le);
	ys(B(j), {
		size: 18,
		"aria-hidden": "true"
	}), I(j);
	var M = H(j, 2), N = H(M, 2), ue = B(N), P = (e) => {
		gs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, de = (e) => {
		ps(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	Y(ue, (e) => {
		W(s) ? e(P) : e(de, -1);
	}), I(N), I(le);
	var fe = H(le, 2), pe = H(B(fe)), F = B(pe), me = H(F), he = V(me, !0), ge = H(me), _e = H(ge), ve = V(_e, !0);
	I(pe), I(fe);
	var ye = H(fe, 2), be = V(ye, !0), xe = H(ye, 2), Se = V(B(xe), !0);
	I(xe);
	var Ce = H(xe, 2), we = B(Ce), Te = H(we, 2), Ee = H(Te, 2);
	I(Ce);
	var De = H(Ce, 2), Oe = B(De), ke = H(Oe), Ae = V(ke, !0);
	I(De), I(v), I(g), I(m), I(p), U((e, t, n, r, i, a, c, d, f, p, m, h, g, _, v, y, x, C, w, T, E, ee, te) => {
		J(b, e), J(S, t), Z(ne, "aria-label", n), Z(ne, "placeholder", r), Z(k, "aria-label", i), Z(k, "placeholder", a), Z(ae, "type", W(o) ? "text" : "password"), Z(ae, "aria-label", c), Z(ae, "placeholder", d), Z(A, "aria-label", f), Z(M, "type", W(s) ? "text" : "password"), Z(M, "aria-label", p), Z(M, "placeholder", m), Z(N, "aria-label", h), J(F, `${g ?? ""} `), J(he, _), J(ge, ` ${v ?? ""} `), J(ve, y), ye.disabled = W(l) || W(u), J(be, x), J(Se, C), Z(we, "aria-label", w), Z(Te, "aria-label", T), Z(Ee, "aria-label", E), J(Oe, `${ee ?? ""} `), J(Ae, te);
	}, [
		() => r()("注册账号", "Create an account"),
		() => r()("创建您的 AutoOwl 账号", "Create your AutoOwl account"),
		() => r()("用户名", "Username"),
		() => r()("请输入用户名", "Enter your username"),
		() => r()("邮箱地址", "Email address"),
		() => r()("请输入邮箱地址", "Enter your email address"),
		() => r()("密码", "Password"),
		() => r()("请输入密码", "Enter your password"),
		() => W(o) ? r()("隐藏密码", "Hide password") : r()("显示密码", "Show password"),
		() => r()("确认密码", "Confirm password"),
		() => r()("请再次输入密码", "Enter your password again"),
		() => W(s) ? r()("隐藏密码", "Hide password") : r()("显示密码", "Show password"),
		() => r()("我已阅读并同意", "I have read and agree to the"),
		() => r()("《用户协议》", "Terms of Service"),
		() => r()("和", "and"),
		() => r()("《隐私政策》", "Privacy Policy"),
		() => W(l) ? r()("注册中…", "Signing up…") : r()("注册", "Sign up"),
		() => r()("或使用以下方式注册", "Or sign up with"),
		() => r()("Apple 注册（不可用）", "Apple sign-up (unavailable)"),
		() => r()("Google 注册（不可用）", "Google sign-up (unavailable)"),
		() => r()("更多注册方式（不可用）", "More sign-up options (unavailable)"),
		() => r()("已有账号？", "Already have an account?"),
		() => r()("立即登录", "Sign in now")
	]), ta("submit", v, f), G("click", A, () => z(o, !W(o))), G("click", N, () => z(s, !W(s))), G("click", me, () => z(d, (e) => e("用户协议暂未提供", "Terms of Service are not available yet"))), G("click", _e, () => z(d, (e) => e("隐私政策暂未提供", "Privacy Policy is not available yet"))), G("click", we, () => z(d, (e) => e("Apple 注册暂不可用", "Apple sign-up is not available yet"))), G("click", Te, () => z(d, (e) => e("Google 注册暂不可用", "Google sign-up is not available yet"))), G("click", Ee, () => z(d, (e) => e("其他注册方式暂不可用", "Other sign-up options are not available yet"))), G("click", ke, () => t.switchTo("login")), q(e, p), Ze(), a();
}
na(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/bell.svelte
var ep = {
	name: "bell",
	size: 24,
	node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]
};
ep.node;
var tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function np(e, t) {
	let n = /* @__PURE__ */ Yo(t, tp);
	us(e, Zo(() => n, { get icon() {
		return ep;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-left.svelte
var rp = {
	name: "arrow-left",
	size: 24,
	node: [["path", { d: "m12 19-7-7 7-7" }], ["path", { d: "M19 12H5" }]]
};
rp.node;
var ip = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ap(e, t) {
	let n = /* @__PURE__ */ Yo(t, ip);
	us(e, Zo(() => n, { get icon() {
		return rp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/square-terminal.svelte
var op = {
	name: "square-terminal",
	size: 24,
	node: [
		["path", { d: "m7 11 2-2-2-2" }],
		["path", { d: "M11 13h4" }],
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2",
			ry: "2"
		}]
	],
	aliases: ["terminal-square"]
};
op.node;
var sp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function cp(e, t) {
	let n = /* @__PURE__ */ Yo(t, sp);
	us(e, Zo(() => n, { get icon() {
		return op;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var lp = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
lp.node;
var up = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dp(e, t) {
	let n = /* @__PURE__ */ Yo(t, up);
	us(e, Zo(() => n, { get icon() {
		return lp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var fp = {
	name: "list-checks",
	size: 24,
	node: [
		["path", { d: "M13 5h8" }],
		["path", { d: "M13 12h8" }],
		["path", { d: "M13 19h8" }],
		["path", { d: "m3 17 2 2 4-4" }],
		["path", { d: "m3 7 2 2 4-4" }]
	]
};
fp.node;
var pp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function mp(e, t) {
	let n = /* @__PURE__ */ Yo(t, pp);
	us(e, Zo(() => n, { get icon() {
		return fp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var hp = {
	name: "columns-3",
	size: 24,
	node: [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2"
		}],
		["path", { d: "M9 3v18" }],
		["path", { d: "M15 3v18" }]
	],
	aliases: ["panels-left-right"]
};
hp.node;
var gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function _p(e, t) {
	let n = /* @__PURE__ */ Yo(t, gp);
	us(e, Zo(() => n, { get icon() {
		return hp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var vp = {
	name: "panels-top-left",
	size: 24,
	node: [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2"
		}],
		["path", { d: "M3 9h18" }],
		["path", { d: "M9 21V9" }]
	],
	aliases: ["layout"]
};
vp.node;
var yp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function bp(e, t) {
	let n = /* @__PURE__ */ Yo(t, yp);
	us(e, Zo(() => n, { get icon() {
		return vp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var xp = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
xp.node;
var Sp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Cp(e, t) {
	let n = /* @__PURE__ */ Yo(t, Sp);
	us(e, Zo(() => n, { get icon() {
		return xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var wp = {
	name: "calendar-days",
	size: 24,
	node: [
		["path", { d: "M8 2v3" }],
		["path", { d: "M16 2v3" }],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2"
		}],
		["path", { d: "M3 9h18" }],
		["path", { d: "M8 13h.01" }],
		["path", { d: "M12 13h.01" }],
		["path", { d: "M16 13h.01" }],
		["path", { d: "M8 17h.01" }],
		["path", { d: "M12 17h.01" }],
		["path", { d: "M16 17h.01" }]
	]
};
wp.node;
var Tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ep(e, t) {
	let n = /* @__PURE__ */ Yo(t, Tp);
	us(e, Zo(() => n, { get icon() {
		return wp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var Dp = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
Dp.node;
var Op = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function kp(e, t) {
	let n = /* @__PURE__ */ Yo(t, Op);
	us(e, Zo(() => n, { get icon() {
		return Dp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var Ap = {
	name: "notebook-pen",
	size: 24,
	node: [
		["path", { d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" }],
		["path", { d: "M2 6h4" }],
		["path", { d: "M2 10h4" }],
		["path", { d: "M2 14h4" }],
		["path", { d: "M2 18h4" }],
		["path", { d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }]
	]
};
Ap.node;
var jp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Mp(e, t) {
	let n = /* @__PURE__ */ Yo(t, jp);
	us(e, Zo(() => n, { get icon() {
		return Ap;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var Np = {
	name: "users",
	size: 24,
	node: [
		["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
		["path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }],
		["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4"
		}]
	]
};
Np.node;
var Pp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Fp(e, t) {
	let n = /* @__PURE__ */ Yo(t, Pp);
	us(e, Zo(() => n, { get icon() {
		return Np;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var Ip = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
Ip.node;
var Lp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Rp(e, t) {
	let n = /* @__PURE__ */ Yo(t, Lp);
	us(e, Zo(() => n, { get icon() {
		return Ip;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var zp = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
zp.node;
var Bp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vp(e, t) {
	let n = /* @__PURE__ */ Yo(t, Bp);
	us(e, Zo(() => n, { get icon() {
		return zp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var Hp = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
Hp.node;
var Up = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Wp(e, t) {
	let n = /* @__PURE__ */ Yo(t, Up);
	us(e, Zo(() => n, { get icon() {
		return Hp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var Gp = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
Gp.node;
var Kp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function qp(e, t) {
	let n = /* @__PURE__ */ Yo(t, Kp);
	us(e, Zo(() => n, { get icon() {
		return Gp;
	} }));
}
// src/lib/components/AppearanceControls.svelte
var Jp = /* @__PURE__ */ K("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), Yp = /* @__PURE__ */ K("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), Xp = /* @__PURE__ */ K("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function Zp(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = document.documentElement, o = "portico.ssr-svelte.appearance", s = [
		{
			value: "forest",
			zh: "森林绿",
			en: "Forest"
		},
		{
			value: "neutral",
			zh: "中性灰",
			en: "Neutral"
		},
		{
			value: "slate",
			zh: "蓝灰",
			en: "Slate"
		},
		{
			value: "stone",
			zh: "琥珀棕",
			en: "Stone"
		},
		{
			value: "wisteria",
			zh: "紫藤",
			en: "Wisteria"
		},
		{
			value: "rose",
			zh: "玫瑰",
			en: "Rose"
		},
		{
			value: "lagoon",
			zh: "深海青",
			en: "Lagoon"
		}
	], c = /* @__PURE__ */ R("forest"), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ L(() => W(l) ? "dark" : "light"), d = /* @__PURE__ */ L(() => s.find((e) => e.value === W(c)) ?? s[0]), f, p = /* @__PURE__ */ R(null);
	function m() {
		a.dataset.palette = W(c), a.dataset.theme = W(l) ? "dark" : "light";
	}
	function h() {
		try {
			let [e, t] = (localStorage.getItem(o) ?? "").split(":");
			z(c, s.find((t) => t.value === e)?.value ?? "forest", !0), z(l, t === "dark"), m();
		} catch {}
	}
	function g() {
		m();
		try {
			localStorage.setItem(o, `${W(c)}:${W(l) ? "dark" : "light"}`);
		} catch {}
	}
	h();
	var _ = Xp();
	ta("pageshow", un, (e) => {
		e.persisted && h();
	}), ta("storage", un, (e) => {
		e.key === o && h();
	});
	var v = B(_);
	Of(v, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return W(p);
		},
		set ref(e) {
			z(p, e, !0);
		},
		children: (e, t) => {
			var r = Jp(), i = bn(r), a = H(i);
			U((e, t) => {
				Z(i, "data-palette", W(c)), Z(i, "data-theme", W(u)), J(a, ` ${e ?? ""} · ${t ?? ""}`);
			}, [() => n()("配色", "Palette"), () => n()(W(d).zh, W(d).en)]), q(e, r);
		},
		$$slots: { default: !0 }
	});
	var y = H(v, 2), b = B(y);
	X(b, 21, () => s, (e) => e.value, (e, t) => {
		var r = Yp(), i = B(r), a = V(H(i, 2), !0);
		I(r), U((e) => {
			Z(r, "aria-pressed", W(t).value === W(c)), Z(i, "data-palette", W(t).value), Z(i, "data-theme", W(u)), J(a, e);
		}, [() => n()(W(t).zh, W(t).en)]), G("click", r, () => {
			z(c, W(t).value, !0), g(), f.hidePopover(), W(p)?.focus();
		}), q(e, r);
	}), I(b), I(y), Io(y, (e) => f = e, () => f);
	var x = H(y, 2);
	{
		let e = /* @__PURE__ */ L(() => W(l) ? "default" : "outline");
		Of(x, {
			id: "theme-mode",
			get variant() {
				return W(e);
			},
			get "aria-pressed"() {
				return W(l);
			},
			onclick: () => {
				z(l, !W(l)), g();
			},
			children: (e, t) => {
				ve();
				var r = ma();
				U((e) => J(r, e), [() => n()("深色模式", "Dark mode")]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	I(_), U((e, t) => {
		Z(_, "aria-label", e), Z(y, "aria-label", t);
	}, [() => n()("外观设置", "Appearance"), () => n()("选择配色", "Choose palette")]), q(e, _), Ze(), i();
}
na(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-right.svelte
var Qp = {
	name: "arrow-right",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]]
};
Qp.node;
var $p = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function em(e, t) {
	let n = /* @__PURE__ */ Yo(t, $p);
	us(e, Zo(() => n, { get icon() {
		return Qp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-column-increasing.svelte
var tm = {
	name: "chart-no-axes-column-increasing",
	size: 24,
	node: [
		["path", { d: "M5 21v-6" }],
		["path", { d: "M12 21V9" }],
		["path", { d: "M19 21V3" }]
	],
	aliases: ["bar-chart"]
};
tm.node;
var nm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function rm(e, t) {
	let n = /* @__PURE__ */ Yo(t, nm);
	us(e, Zo(() => n, { get icon() {
		return tm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/box.svelte
var im = {
	name: "box",
	size: 24,
	node: [
		["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
		["path", { d: "m3.3 7 8.7 5 8.7-5" }],
		["path", { d: "M12 22V12" }]
	]
};
im.node;
var am = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function om(e, t) {
	let n = /* @__PURE__ */ Yo(t, am);
	us(e, Zo(() => n, { get icon() {
		return im;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/check.svelte
var sm = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
sm.node;
var cm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function lm(e, t) {
	let n = /* @__PURE__ */ Yo(t, cm);
	us(e, Zo(() => n, { get icon() {
		return sm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var um = {
	name: "chevron-down",
	size: 24,
	node: [["path", { d: "m6 9 6 6 6-6" }]]
};
um.node;
var dm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fm(e, t) {
	let n = /* @__PURE__ */ Yo(t, dm);
	us(e, Zo(() => n, { get icon() {
		return um;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-list.svelte
var pm = {
	name: "clipboard-list",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1"
		}],
		["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }],
		["path", { d: "M12 11h4" }],
		["path", { d: "M12 16h4" }],
		["path", { d: "M8 11h.01" }],
		["path", { d: "M8 16h.01" }]
	]
};
pm.node;
var mm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hm(e, t) {
	let n = /* @__PURE__ */ Yo(t, mm);
	us(e, Zo(() => n, { get icon() {
		return pm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock.svelte
var gm = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6l4 2" }]]
};
gm.node;
var _m = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function vm(e, t) {
	let n = /* @__PURE__ */ Yo(t, _m);
	us(e, Zo(() => n, { get icon() {
		return gm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var ym = {
	name: "ellipsis",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "1"
		}],
		["circle", {
			cx: "19",
			cy: "12",
			r: "1"
		}],
		["circle", {
			cx: "5",
			cy: "12",
			r: "1"
		}]
	],
	aliases: ["more-horizontal"]
};
ym.node;
var bm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function xm(e, t) {
	let n = /* @__PURE__ */ Yo(t, bm);
	us(e, Zo(() => n, { get icon() {
		return ym;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder.svelte
var Sm = {
	name: "folder",
	size: 24,
	node: [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]
};
Sm.node;
var Cm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function wm(e, t) {
	let n = /* @__PURE__ */ Yo(t, Cm);
	us(e, Zo(() => n, { get icon() {
		return Sm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/layout-grid.svelte
var Tm = {
	name: "layout-grid",
	size: 24,
	node: [
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "3",
			rx: "1"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "3",
			rx: "1"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "14",
			rx: "1"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "14",
			rx: "1"
		}]
	]
};
Tm.node;
var Em = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Dm(e, t) {
	let n = /* @__PURE__ */ Yo(t, Em);
	us(e, Zo(() => n, { get icon() {
		return Tm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var Om = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { d: "M9 18h6" }],
		["path", { d: "M10 22h4" }]
	]
};
Om.node;
var km = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Am(e, t) {
	let n = /* @__PURE__ */ Yo(t, km);
	us(e, Zo(() => n, { get icon() {
		return Om;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list.svelte
var jm = {
	name: "list",
	size: 24,
	node: [
		["path", { d: "M3 5h.01" }],
		["path", { d: "M3 12h.01" }],
		["path", { d: "M3 19h.01" }],
		["path", { d: "M8 5h13" }],
		["path", { d: "M8 12h13" }],
		["path", { d: "M8 19h13" }]
	]
};
jm.node;
var Mm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Nm(e, t) {
	let n = /* @__PURE__ */ Yo(t, Mm);
	us(e, Zo(() => n, { get icon() {
		return jm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/refresh-cw.svelte
var Pm = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
		["path", { d: "M21 3v5h-5" }],
		["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
		["path", { d: "M8 16H3v5" }]
	]
};
Pm.node;
var Fm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Im(e, t) {
	let n = /* @__PURE__ */ Yo(t, Fm);
	us(e, Zo(() => n, { get icon() {
		return Pm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var Lm = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
Lm.node;
var Rm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zm(e, t) {
	let n = /* @__PURE__ */ Yo(t, Rm);
	us(e, Zo(() => n, { get icon() {
		return Lm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-combined.svelte
var Bm = {
	name: "chart-no-axes-combined",
	size: 24,
	node: [
		["path", { d: "M12 16v5" }],
		["path", { d: "M16 14.639V21" }],
		["path", { d: "M20 10.656V21" }],
		["path", { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" }],
		["path", { d: "M4 18.463V21" }],
		["path", { d: "M8 14.656V21" }]
	]
};
Bm.node;
var Vm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hm(e, t) {
	let n = /* @__PURE__ */ Yo(t, Vm);
	us(e, Zo(() => n, { get icon() {
		return Bm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-pie.svelte
var Um = {
	name: "chart-pie",
	size: 24,
	node: [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]],
	aliases: ["pie-chart"]
};
Um.node;
var Wm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Gm(e, t) {
	let n = /* @__PURE__ */ Yo(t, Wm);
	us(e, Zo(() => n, { get icon() {
		return Um;
	} }));
}
// src/model.ts
var Km = [
	"todo",
	"in_progress",
	"in_review",
	"completed"
];
function qm(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function Jm(e, t) {
	let n = /* @__PURE__ */ new Date(`${e}T12:00`);
	return n.setDate(n.getDate() + t), qm(n);
}
function Ym(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "completed").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/dashboard/DashboardCharts.svelte
var Xm = /* @__PURE__ */ K("<li><i aria-hidden=\"true\"></i><span> </span><span> </span></li>"), Zm = /* @__PURE__ */ pa("<circle r=\"4.3\"><title> </title></circle>"), Qm = /* @__PURE__ */ K("<span> <span class=\"sr-only\"> </span></span>"), $m = /* @__PURE__ */ K("<p class=\"dash-trend-empty\"> </p>"), eh = /* @__PURE__ */ K("<section class=\"dash-card dash-distribution\" aria-labelledby=\"dash-distribution-title\"><header><h2 id=\"dash-distribution-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-distribution-body\"><div class=\"dash-donut\"><div><strong> </strong><span> </span></div></div> <ul></ul></div></section> <section class=\"dash-card dash-trend\" aria-labelledby=\"dash-trend-title\"><header><h2 id=\"dash-trend-title\"><!> </h2><span> </span></header> <figure><svg viewBox=\"0 0 428 122\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"dash-trend-fill\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".23\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".025\"></stop></linearGradient></defs><path class=\"dash-trend-grid\" d=\"M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116\"></path><path fill=\"url(#dash-trend-fill)\"></path><path class=\"dash-trend-line\"></path><!><g class=\"dash-trend-value\"><rect x=\"-19\" y=\"-27\" width=\"34\" height=\"19\" rx=\"4\"></rect><path d=\"m-7-8 5 5 5-5Z\"></path><text x=\"-2\" y=\"-14\" text-anchor=\"middle\"> </text></g></svg> <figcaption></figcaption></figure> <!></section>", 1);
function th(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = /* @__PURE__ */ L(() => [
		{
			label: n()("待办", "To do"),
			count: t.tasks.filter((e) => e.status === "todo").length,
			color: "var(--dash-blue-fill)"
		},
		{
			label: n()("进行中", "In progress"),
			count: t.tasks.filter((e) => e.status === "in_progress" || e.status === "in_review").length,
			color: "var(--dash-green-fill)"
		},
		{
			label: n()("已完成", "Completed"),
			count: t.tasks.filter((e) => e.status === "completed").length,
			color: "var(--dash-orange-fill)"
		}
	]), o = (e) => t.tasks.length ? e / t.tasks.length * 100 : 0, s = /* @__PURE__ */ L(() => o(W(a)[0].count)), c = /* @__PURE__ */ L(() => W(s) + o(W(a)[1].count)), l = /* @__PURE__ */ L(() => Array.from({ length: 7 }, (e, n) => Jm(t.today, n - 6))), u = /* @__PURE__ */ L(() => W(l).map((e) => t.tasks.filter((t) => t.createdOn && t.createdOn <= e).length)), d = /* @__PURE__ */ L(() => Math.max(1, ...W(u))), f = /* @__PURE__ */ L(() => W(u).map((e, t) => ({
		x: 10 + t * 68,
		y: 116 - e * 86 / W(d)
	}))), p = /* @__PURE__ */ L(() => W(f).map(({ x: e, y: t }, n) => {
		if (!n) return `M${e},${t}`;
		let r = W(f)[n - 1], i = (r.x + e) / 2;
		return `C${i},${r.y} ${i},${t} ${e},${t}`;
	}).join(" "));
	var m = eh(), h = bn(m), g = B(h), _ = B(g), v = B(_);
	Gm(v, {
		size: 23,
		"aria-hidden": "true"
	});
	var y = H(v, 1, !0);
	I(_);
	var b = H(_), x = B(b);
	em(H(x), {
		size: 15,
		"aria-hidden": "true"
	}), I(b), I(g);
	var S = H(g, 2), C = B(S);
	let w;
	var T = B(C), E = B(T), ee = V(E, !0), te = V(H(E), !0);
	I(T), I(C);
	var ne = H(C, 2);
	X(ne, 21, () => W(a), (e) => e.label, (e, t) => {
		var n = Xm(), r = B(n);
		let i;
		var a = H(r), s = V(a, !0), c = V(H(a));
		I(n), U((e) => {
			i = $a(r, "", i, { "--dash-dot": W(t).color }), J(s, W(t).label), J(c, `${W(t).count ?? ""} (${e ?? ""}%)`);
		}, [() => Math.round(o(W(t).count))]), q(e, n);
	}), I(ne), I(S), I(h);
	var D = H(h, 2), O = B(D), k = B(O), re = B(k);
	Hm(re, {
		size: 23,
		"aria-hidden": "true"
	});
	var ie = H(re, 1, !0);
	I(k);
	var ae = V(H(k), !0);
	I(O);
	var A = H(O, 2), oe = B(A), se = H(B(oe), 2), ce = H(se), le = H(ce);
	X(le, 17, () => W(f), Pa, (e, t, r) => {
		var i = Zm(), a = V(B(i));
		I(i), U((e) => {
			Z(i, "cx", W(t).x), Z(i, "cy", W(t).y), J(a, `${W(l)[r] ?? ""}：${W(u)[r] ?? ""}${e ?? ""}`);
		}, [() => n()("项", "tasks")]), q(e, i);
	});
	var j = H(le), M = V(H(B(j), 2), !0);
	I(j), I(oe);
	var N = H(oe, 2);
	X(N, 22, () => W(l), (e) => e, (e, t, r) => {
		var i = Qm(), a = B(i, !0), o = V(H(a));
		I(i), U((e, t) => {
			J(a, e), J(o, `：${W(u)[W(r)] ?? ""} ${t ?? ""}`);
		}, [() => t.slice(5).replace("-", "/"), () => n()("项", "tasks")]), q(e, i);
	}), I(N), I(A);
	var ue = H(A, 2), P = (e) => {
		var t = $m(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("暂无带创建日期的任务", "No tasks with creation dates")]), q(e, t);
	};
	Y(ue, (e) => {
		t.tasks.length && !W(u)[6] && e(P);
	}), I(D), U((e, n, r, i, a) => {
		J(y, e), J(x, `${n ?? ""} `), w = $a(C, "", w, { "--dash-ring": t.tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${W(s)}%, var(--dash-green-fill) ${W(s)}% ${W(c)}%, var(--dash-orange-fill) ${W(c)}% 100%)` : "var(--dash-track)" }), J(ee, t.tasks.length), J(te, r), J(ie, i), J(ae, a), Z(se, "d", `${W(p)} L418,116 L10,116 Z`), Z(ce, "d", W(p)), Z(j, "transform", `translate(418 ${W(f)[6].y})`), J(M, W(u)[6]);
	}, [
		() => n()("任务分布", "Task distribution"),
		() => n()("查看详情", "View details"),
		() => n()("总任务", "Total tasks"),
		() => n()("近7天工作趋势", "7-day work trend"),
		() => n()("累计新建", "Created total")
	]), G("click", b, function(...e) {
		t.details?.apply(this, e);
	}), q(e, m), Ze(), i();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
na(["click"]), Le();
// src/lib/components/TaskAvatar.svelte
var nh = /* @__PURE__ */ pa("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function rh(e) {
	var t = nh();
	Z(t, "viewBox", "0 0 64 64"), q(e, t);
}
// src/tasks/TaskToolbar.svelte
var ih = /* @__PURE__ */ K("<label class=\"tl-search\"><!><input type=\"search\"/></label> <!> <button type=\"button\" class=\"tl-profile\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1);
function ah(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = Qo(t, "workspace", 3, !1), o = Qo(t, "query", 15, "");
	var s = ih(), c = bn(s), l = B(c);
	Vp(l, {
		size: 20,
		"aria-hidden": "true"
	});
	var u = H(l);
	_o(u), I(c);
	var d = H(c, 2);
	qa(d, () => t.reminderBell);
	var f = H(d, 2);
	rh(B(f), {}), I(f);
	var p = H(f, 2);
	Zp(B(p), {}), I(p), U((e, t, n) => {
		Z(u, "aria-label", e), Z(u, "placeholder", t), Z(f, "aria-label", n);
	}, [
		() => a() ? n()("搜索工作台", "Search workbench") : n()("搜索任务", "Search tasks"),
		() => a() ? n()("搜索工作台…", "Search workbench…") : n()("搜索任务…", "Search tasks…"),
		() => n()("外观设置", "Appearance")
	]), G("input", u, function(...e) {
		t.searchChanged?.apply(this, e);
	}), Oo(u, o), q(e, s), Ze(), i();
}
na(["input"]);
// src/tasks/task-list.ts
function oh(e, t, n) {
	switch (t) {
		case "due": return e.status !== "completed" && e.dueDate === n;
		case "urgent": return e.status !== "completed" && !!e.urgent;
		case "done": return e.status === "completed" && e.completedOn === n;
		default: return !0;
	}
}
function sh(e) {
	let t = /* @__PURE__ */ new Date(`${e}T12:00`);
	t.setDate(t.getDate() - (t.getDay() + 6) % 7);
	let n = new Date(t);
	return n.setDate(n.getDate() + 6), {
		monday: qm(t),
		sunday: qm(n),
		month: e.slice(0, 7)
	};
}
function ch(e) {
	return e.priority === "high" ? e.urgent ? "first" : "plan" : e.urgent ? "urgent" : "later";
}
var lh = {
	"zh-CN": new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}),
	en: new Intl.DateTimeFormat("en", {
		month: "long",
		day: "numeric"
	})
};
function uh(e, t, n, r) {
	let i = e === n ? r === "en" ? "Today" : "今天" : lh[r].format(/* @__PURE__ */ new Date(`${e}T12:00`));
	return t ? `${i} ${t}` : i;
}
// src/tasks/task-reminders.ts
function dh(e, t) {
	return e.status !== "completed" && e.dueAt != null && e.dueAt <= t;
}
function fh(e, t) {
	return e.filter((e) => e.status !== "completed" && !e.reminderAcknowledged && e.reminderAt != null && e.reminderAt <= t).sort((e, t) => t.reminderAt - e.reminderAt);
}
function ph(e) {
	return `${e.id}:${e.reminderVersion}:${e.reminderAt}`;
}
function mh(e, t, n) {
	let r = Math.ceil(((e.dueAt ?? t) - t) / 60);
	return r <= 0 ? n(`${e.dueTime}，已到时间`, `${e.dueTime}, due now`) : n(`${e.dueTime}，还有 ${r} 分钟`, `${e.dueTime}, ${r} ${r === 1 ? "minute" : "minutes"} left`);
}
function hh(e, t, n) {
	let r = new Notification(e, {
		body: t,
		tag: n
	});
	return r.onclick = () => {
		r.close(), window.focus();
	}, r;
}
var gh = new TextEncoder();
function _h(e) {
	let t = 0, n = "";
	for (let r of e) {
		let e = gh.encode(r).length;
		t + e > 75 && (n += "\r\n ", t = 1), n += r, t += e;
	}
	return n;
}
function vh(e) {
	return e.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}
function yh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}
function bh(e, t) {
	if (e.dueAt == null) return null;
	let n = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Portico//Personal Workbench//ZH",
		"BEGIN:VEVENT",
		`UID:${vh(e.id)}@personal-workbench.portico`,
		`DTSTAMP:${yh(t)}`,
		`DTSTART:${yh(e.dueAt)}`,
		`SUMMARY:${vh(e.title)}`
	];
	if (e.description && n.push(`DESCRIPTION:${vh(e.description)}`), e.reminderMinutes != null) {
		let t = e.reminderMinutes;
		n.push("BEGIN:VALARM", `TRIGGER:${t === 0 ? "PT0M" : `-PT${t}M`}`, "ACTION:DISPLAY", `DESCRIPTION:${vh(e.title)}`, "END:VALARM");
	}
	return [
		...n,
		"END:VEVENT",
		"END:VCALENDAR",
		""
	].map(_h).join("\r\n");
}
function xh(e) {
	let t = Math.abs(e);
	return `UTC${e < 0 ? "−" : "+"}${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function Sh(e) {
	let t = bh(e, Math.floor(Date.now() / 1e3));
	t != null && jf(new Blob([t], { type: "text/calendar;charset=utf-8" }), `workbench-${e.id}.ics`);
}
// src/dashboard/Overview.svelte
var Ch = /* @__PURE__ */ K("<li><button type=\"button\"><strong> </strong><small> </small></button></li>"), wh = /* @__PURE__ */ K("<li class=\"dash-empty\"> </li>"), Th = /* @__PURE__ */ K("<section class=\"dash-card dash-search-results\" aria-labelledby=\"dash-results\"><header><h2 id=\"dash-results\"> </h2></header><ul class=\"pw-records\"></ul></section>"), Eh = /* @__PURE__ */ K("<button type=\"button\"><span class=\"dash-metric-icon\"><!></span><span class=\"dash-metric-copy\"><strong> </strong><span> </span></span></button>"), Dh = /* @__PURE__ */ K("<button type=\"button\"> </button>"), Oh = /* @__PURE__ */ K("<small class=\"pw-due-label\"> </small>"), kh = /* @__PURE__ */ K("<time> </time><!>", 1), Ah = /* @__PURE__ */ K("<span> </span>"), jh = /* @__PURE__ */ K("<li><label class=\"dash-check\"><input type=\"checkbox\"/></label> <span class=\"dash-rank\"> </span> <button class=\"dash-task-title\" type=\"button\"> </button> <span><!><!></span> <span> </span> <button class=\"dash-task-more\" type=\"button\"><!></button></li>"), Mh = /* @__PURE__ */ K("<li class=\"ws-empty\"><!> </li>"), Nh = /* @__PURE__ */ K("<li><span class=\"dash-project-icon\"><!></span><div><strong> </strong><progress max=\"100\"></progress></div><strong class=\"dash-project-percent\"> </strong></li>"), Ph = /* @__PURE__ */ K("<div class=\"dash-metrics\"></div> <div class=\"dash-main-grid\"><section class=\"dash-card dash-tasks\" aria-labelledby=\"dash-tasks-title\"><header><h2 id=\"dash-tasks-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-filters ws-segmented\" role=\"group\"></div> <ul class=\"dash-rows\"></ul></section> <section class=\"dash-card dash-projects\" aria-labelledby=\"dash-projects-title\"><header><h2 id=\"dash-projects-title\"><!> </h2><button type=\"button\"> <!></button></header> <ul></ul></section></div> <div class=\"dash-bottom-grid\"><!> <section class=\"dash-card dash-quick\" aria-labelledby=\"dash-quick-title\"><header><h2 id=\"dash-quick-title\"><!> </h2></header> <div><button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></section></div>", 1), Fh = /* @__PURE__ */ K("<section class=\"ws-panel dash-panel\" aria-labelledby=\"dash-heading\"><header class=\"ws-heading\"><div><h1 id=\"dash-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"dash-content\"><div class=\"dash-header-tools\"><time><!> </time> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div></div> <!></div> <footer class=\"dash-footer\"><p><!> </p><button type=\"button\"><!> </button></footer></section>");
function Ih(e, t) {
	Xe(t, !0);
	let n = () => Go(Es, "$language", i), r = () => Go(Ds, "$t", i), [i, a] = Ko(), o = Qo(t, "heading", 15), s = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(n(), { dateStyle: "full" })), c = /* @__PURE__ */ L(() => [
		{
			id: "all",
			label: r()("全部", "All")
		},
		{
			id: "urgent",
			label: r()("紧急", "Urgent")
		},
		{
			id: "normal",
			label: r()("普通", "Normal")
		}
	]), l = [
		{
			icon: om,
			tone: "purple"
		},
		{
			icon: Ep,
			tone: "green"
		},
		{
			icon: wm,
			tone: "orange"
		}
	], u = /* @__PURE__ */ R("all"), d = /* @__PURE__ */ R(""), f, p, m = /* @__PURE__ */ L(() => t.data.tasks.filter((e) => e.status !== "completed")), h = /* @__PURE__ */ L(() => t.data.tasks.filter((e) => oh(e, "urgent", t.today))), g = /* @__PURE__ */ L(() => t.data.tasks.filter((e) => oh(e, "due", t.today))), _ = /* @__PURE__ */ L(() => t.data.tasks.filter((e) => oh(e, "done", t.today))), v = /* @__PURE__ */ L(() => [
		{
			tone: "blue",
			label: r()("待处理任务", "Pending tasks"),
			count: W(m).length,
			icon: lm,
			target: { pending: !0 }
		},
		{
			tone: "purple",
			label: r()("今日到期", "Due today"),
			count: W(g).length,
			icon: vm,
			target: { scope: "due" }
		},
		{
			tone: "red",
			label: r()("紧急任务", "Urgent tasks"),
			count: W(h).length,
			icon: zm,
			target: { scope: "urgent" }
		},
		{
			tone: "green",
			label: r()("今日完成", "Completed today"),
			count: W(_).length,
			icon: lm,
			target: { scope: "done" }
		}
	]), y = /* @__PURE__ */ L(() => W(d).trim().toLowerCase()), b = /* @__PURE__ */ L(() => W(y) ? t.data.tasks.filter((e) => [
		e.title,
		e.description,
		...(e.tags ?? []).flatMap((e) => [e, Ns(r(), e)])
	].some((e) => e?.toLowerCase().includes(W(y)))) : []), x = /* @__PURE__ */ L(() => W(m).filter((e) => W(u) === "all" || W(u) === "urgent" == !!e.urgent).sort((e, t) => Number(!!(t.urgent && t.priority === "high")) - Number(!!(e.urgent && e.priority === "high"))).slice(0, 5));
	async function S(e) {
		t.setStatus(e.id, "completed"), await Pi(), document.activeElement === document.body && (document.querySelector(".dash-tasks li input") ?? document.getElementById("dash-filter-" + W(u)))?.focus({ preventScroll: !0 });
	}
	var C = Fh(), w = B(C), T = B(w), E = B(T), ee = V(E, !0);
	Io(E, (e) => o(e), () => o());
	var te = V(H(E), !0);
	I(T);
	var ne = H(T, 2);
	ah(B(ne), {
		get reminderBell() {
			return t.reminderBell;
		},
		get query() {
			return W(d);
		},
		set query(e) {
			z(d, e, !0);
		}
	}), I(ne), I(w);
	var D = H(w, 2), O = B(D), k = B(O), re = B(k);
	Ep(re, {
		size: 18,
		"aria-hidden": "true"
	});
	var ie = H(re, 1, !0);
	I(k);
	var ae = H(k, 2), A = B(ae), oe = B(A);
	qp(oe, {
		size: 18,
		"aria-hidden": "true"
	});
	var se = H(oe, 1, !0);
	I(A);
	var ce = H(A, 2);
	fm(B(ce), {
		size: 16,
		"aria-hidden": "true"
	}), I(ce), Io(ce, (e) => p = e, () => p);
	var le = H(ce, 2), j = B(le), M = V(j, !0), N = H(j, 2), ue = V(N, !0), P = H(N, 2), de = V(P, !0), fe = H(P, 2), pe = V(fe, !0);
	I(le), Io(le, (e) => f = e, () => f), I(ae), I(O);
	var F = H(O, 2), me = (e) => {
		var n = Th(), i = B(n), a = V(B(i), !0);
		I(i);
		var o = H(i);
		X(o, 21, () => W(b), (e) => e.id, (e, n) => {
			var i = Ch(), a = B(i), o = B(a), s = V(o, !0), c = V(H(o), !0);
			I(a), I(i), U((e) => {
				J(s, W(n).title), J(c, e);
			}, [() => As(r(), W(n).status)]), G("click", a, () => t.open("tasks", { itemId: W(n).id })), q(e, i);
		}, (e) => {
			var t = wh(), n = V(t, !0);
			U((e) => J(n, e), [() => r()("没有匹配的任务", "No matching tasks")]), q(e, t);
		}), I(o), I(n), U((e) => J(a, e), [() => r()("任务搜索", "Task search")]), q(e, n);
	}, he = /* @__PURE__ */ L(() => W(d).trim()), ge = (e) => {
		var i = Ph(), a = bn(i);
		X(a, 21, () => W(v), (e) => e.tone, (e, n) => {
			var r = Eh(), i = B(r);
			Ja(B(i), () => W(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}), I(i);
			var a = H(i), o = B(a), s = V(o, !0), c = V(H(o), !0);
			I(a), I(r), U(() => {
				Z(r, "data-dash-tone", W(n).tone), J(s, W(n).count), J(c, W(n).label);
			}), G("click", r, () => t.open("tasks", W(n).target)), q(e, r);
		}), I(a);
		var o = H(a, 2), s = B(o), d = B(s), f = B(d), p = B(f);
		Nm(p, {
			size: 25,
			"aria-hidden": "true"
		});
		var g = H(p, 1, !0);
		I(f);
		var _ = H(f), y = B(_);
		em(H(y), {
			size: 15,
			"aria-hidden": "true"
		}), I(_), I(d);
		var b = H(d, 2);
		X(b, 21, () => W(c), (e) => e.id, (e, t) => {
			var n = Dh(), r = V(n);
			U(() => {
				Z(n, "id", "dash-filter-" + W(t).id), Z(n, "aria-pressed", W(u) === W(t).id), J(r, `${W(t).label ?? ""} (${(W(t).id === "all" ? W(m).length : W(t).id === "urgent" ? W(h).length : W(m).length - W(h).length) ?? ""})`);
			}), G("click", n, () => z(u, W(t).id, !0)), q(e, n);
		}), I(b);
		var C = H(b, 2);
		X(C, 21, () => W(x), (e) => e.id, (e, i) => {
			let a = /* @__PURE__ */ L(() => ch(W(i)));
			var o = jh(), s = B(o), c = V(s), l = H(s, 2), u = V(l, !0), d = H(l, 2), f = V(d, !0), p = H(d, 2);
			let m;
			var h = B(p);
			Ep(h, {
				size: 17,
				"aria-hidden": "true"
			});
			var g = H(h), _ = (e) => {
				var a = kh(), o = bn(a), s = V(o, !0), c = H(o), l = (e) => {
					var t = Oh(), n = V(t, !0);
					U((e) => J(n, e), [() => r()("已到时间", "Due now")]), q(e, t);
				}, u = /* @__PURE__ */ L(() => dh(W(i), t.now));
				Y(c, (e) => {
					W(u) && e(l);
				}), U((e) => {
					Z(o, "datetime", W(i).dueTime ? `${W(i).dueDate}T${W(i).dueTime}` : W(i).dueDate), J(s, e);
				}, [() => uh(W(i).dueDate, W(i).dueTime, t.today, n())]), q(e, a);
			}, v = (e) => {
				var t = Ah(), n = V(t, !0);
				U((e) => J(n, e), [() => r()("未设日期", "No date")]), q(e, t);
			};
			Y(g, (e) => {
				W(i).dueDate ? e(_) : e(v, -1);
			}), I(p);
			var y = H(p, 2);
			let b;
			var x = V(y, !0), C = H(y, 2);
			xm(B(C), {
				size: 19,
				"aria-hidden": "true"
			}), I(C), I(o), U((e, n, r, s) => {
				Z(o, "data-dash-tone", W(a) === "first" ? "red" : W(a) === "urgent" ? "orange" : "blue"), Z(c, "aria-label", e), J(u, n), J(f, W(i).title), m = Za(p, 1, "dash-deadline", null, m, { "due-today": W(i).dueDate === t.today }), b = Za(y, 1, "dash-task-status", null, b, { "in-progress": W(i).status === "in_progress" }), J(x, r), Z(C, "aria-label", s);
			}, [
				() => r()("完成 ", "Complete ") + W(i).title,
				() => W(a) === "first" ? r()("紧急", "Urgent") : W(a) === "urgent" ? r()("中", "Medium") : r()("普通", "Normal"),
				() => As(r(), W(i).status),
				() => r()("编辑 ", "Edit ") + W(i).title
			]), G("change", c, () => S(W(i))), G("click", d, ({ currentTarget: e }) => t.editTask(W(i), e)), G("click", C, ({ currentTarget: e }) => t.editTask(W(i), e)), q(e, o);
		}, (e) => {
			var t = Mh(), n = B(t);
			hm(n, { "aria-hidden": "true" });
			var i = H(n, 1, !0);
			I(t), U((e) => J(i, e), [() => r()("暂无符合条件的待办", "No matching pending tasks")]), q(e, t);
		}), I(C), I(s);
		var w = H(s, 2), T = B(w), E = B(T), ee = B(E);
		rm(ee, {
			size: 25,
			"aria-hidden": "true"
		});
		var te = H(ee, 1, !0);
		I(E);
		var ne = H(E), D = B(ne);
		em(H(D), {
			size: 15,
			"aria-hidden": "true"
		}), I(ne), I(T);
		var O = H(T, 2);
		X(O, 23, () => t.data.projects.slice(0, 3), (e) => e.id, (e, n, r) => {
			let i = /* @__PURE__ */ L(() => Ym(t.data.tasks, W(n).id)), a = /* @__PURE__ */ L(() => l[W(r)]);
			var o = Nh(), s = B(o);
			Ja(B(s), () => W(a).icon, (e, t) => {
				t(e, {
					size: 29,
					"aria-hidden": "true"
				});
			}), I(s);
			var c = H(s), u = B(c), d = V(u, !0), f = H(u);
			I(c);
			var p = V(H(c));
			I(o), U(() => {
				Z(o, "data-dash-tone", W(a).tone), J(d, W(n).name), vo(f, W(i).percent), Z(f, "aria-label", W(n).name), J(p, `${W(i).percent ?? ""}%`);
			}), q(e, o);
		}, (e) => {
			var t = wh(), n = V(t, !0);
			U((e) => J(n, e), [() => r()("暂无项目", "No projects")]), q(e, t);
		}), I(O), I(w), I(o);
		var k = H(o, 2), re = B(k);
		th(re, {
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			details: () => t.open("tasks")
		});
		var ie = H(re, 2), ae = B(ie), A = B(ae), oe = B(A);
		Dm(oe, {
			size: 23,
			"aria-hidden": "true"
		});
		var se = H(oe, 1, !0);
		I(A), I(ae);
		var ce = H(ae, 2), le = B(ce), j = B(le);
		qp(j, {
			size: 26,
			"aria-hidden": "true"
		});
		var M = H(j, 1, !0);
		I(le);
		var N = H(le, 2), ue = B(N);
		Ep(ue, {
			size: 25,
			"aria-hidden": "true"
		});
		var P = H(ue, 1, !0);
		I(N);
		var de = H(N, 2), fe = B(de);
		rm(fe, {
			size: 25,
			"aria-hidden": "true"
		});
		var pe = H(fe, 1, !0);
		I(de);
		var F = H(de, 2), me = B(F);
		Rp(me, {
			size: 25,
			"aria-hidden": "true"
		});
		var he = H(me, 1, !0);
		I(F), I(ce), I(ie), I(k), U((e, t, n, r, i, o, s, c, l, u, d) => {
			Z(a, "aria-label", e), J(g, t), J(y, `${n ?? ""} `), Z(b, "aria-label", r), J(te, i), J(D, `${o ?? ""} `), J(se, s), J(M, c), J(P, l), J(pe, u), J(he, d);
		}, [
			() => r()("今日任务摘要", "Today's task summary"),
			() => r()("优先待办", "Priority tasks"),
			() => r()("查看全部", "View all"),
			() => r()("优先待办筛选", "Priority task filters"),
			() => r()("项目进度", "Project progress"),
			() => r()("查看详情", "View details"),
			() => r()("快捷入口", "Quick links"),
			() => r()("新建任务", "New task"),
			() => r()("日程安排", "Schedule"),
			() => r()("项目看板", "Projects"),
			() => r()("系统设置", "Settings")
		]), G("click", _, () => t.open("tasks", { pending: !0 })), G("click", ne, () => t.open("projects")), G("click", le, ({ currentTarget: e }) => t.createTask(e)), G("click", N, () => t.open("schedule")), G("click", de, () => t.open("projects")), G("click", F, () => t.open("settings")), q(e, i);
	};
	Y(F, (e) => {
		W(he) ? e(me) : e(ge, -1);
	}), I(D);
	var _e = H(D, 2), ve = B(_e), ye = B(ve);
	Am(ye, {
		size: 23,
		"aria-hidden": "true"
	});
	var be = H(ye, 1, !0);
	I(ve);
	var xe = H(ve), Se = B(xe);
	Im(Se, {
		size: 17,
		"aria-hidden": "true"
	});
	var Ce = H(Se, 1, !0);
	I(xe), I(_e), I(C), U((e, n, r, i, a, o, s, c, l, u, d) => {
		J(ee, e), J(te, n), Z(k, "datetime", t.today), J(ie, r), J(se, i), Z(ce, "aria-label", a), J(M, o), J(ue, s), J(de, c), J(pe, l), J(be, u), J(Ce, d);
	}, [
		() => r()("今日工作台", "Today's workspace"),
		() => r()("高效管理任务，聚焦关键工作", "Manage tasks efficiently and focus on what matters"),
		() => W(s).format(/* @__PURE__ */ new Date(t.today + "T12:00")),
		() => r()("新建任务", "New task"),
		() => r()("按优先级新建任务", "New task by priority"),
		() => r()("重要 · 紧急", "Important · Urgent"),
		() => r()("重要 · 不紧急", "Important · Not urgent"),
		() => r()("不重要 · 紧急", "Not important · Urgent"),
		() => r()("不重要 · 不紧急", "Not important · Not urgent"),
		() => r()("小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。", "Tip: prioritize tasks thoughtfully and follow up on important work."),
		() => r()("刷新数据", "Refresh")
	]), G("click", A, ({ currentTarget: e }) => t.createTask(e)), G("click", j, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "high",
			urgent: !0
		});
	}), G("click", N, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "high",
			urgent: !1
		});
	}), G("click", P, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "normal",
			urgent: !0
		});
	}), G("click", fe, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "normal",
			urgent: !1
		});
	}), G("click", xe, function(...e) {
		t.refresh?.apply(this, e);
	}), q(e, C), Ze(), a();
}
na(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var Lh = {
	name: "circle-exclamation-point",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "8",
			y2: "12"
		}],
		["line", {
			x1: "12",
			x2: "12.01",
			y1: "16",
			y2: "16"
		}]
	],
	aliases: ["alert-circle", "circle-alert"]
};
Lh.node;
var Rh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zh(e, t) {
	let n = /* @__PURE__ */ Yo(t, Rh);
	us(e, Zo(() => n, { get icon() {
		return Lh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Bh = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Bh.node;
var Vh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hh(e, t) {
	let n = /* @__PURE__ */ Yo(t, Vh);
	us(e, Zo(() => n, { get icon() {
		return Bh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var Uh = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
Uh.node;
var Wh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Gh(e, t) {
	let n = /* @__PURE__ */ Yo(t, Wh);
	us(e, Zo(() => n, { get icon() {
		return Uh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var Kh = {
	name: "clipboard-check",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1"
		}],
		["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }],
		["path", { d: "m9 14 2 2 4-4" }]
	]
};
Kh.node;
var qh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jh(e, t) {
	let n = /* @__PURE__ */ Yo(t, qh);
	us(e, Zo(() => n, { get icon() {
		return Kh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/hourglass.svelte
var Yh = {
	name: "hourglass",
	size: 24,
	node: [
		["path", { d: "M5 22h14" }],
		["path", { d: "M5 2h14" }],
		["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }],
		["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]
	]
};
Yh.node;
var Xh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zh(e, t) {
	let n = /* @__PURE__ */ Yo(t, Xh);
	us(e, Zo(() => n, { get icon() {
		return Yh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/play.svelte
var Qh = {
	name: "play",
	size: 24,
	node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]]
};
Qh.node;
var $h = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function eg(e, t) {
	let n = /* @__PURE__ */ Yo(t, $h);
	us(e, Zo(() => n, { get icon() {
		return Qh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var tg = {
	name: "trash",
	size: 24,
	node: [
		["path", { d: "M10 11v6" }],
		["path", { d: "M14 11v6" }],
		["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
		["path", { d: "M3 6h18" }],
		["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]
	],
	aliases: ["trash-2"]
};
tg.node;
var ng = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function rg(e, t) {
	let n = /* @__PURE__ */ Yo(t, ng);
	us(e, Zo(() => n, { get icon() {
		return tg;
	} }));
}
// src/lib/components/ui/NativeSelect.svelte
var ig = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value",
	"children"
]), ag = /* @__PURE__ */ K("<span class=\"pw-select\"><select><!></select> <!></span>");
function og(e, t) {
	Xe(t, !0);
	let n = Qo(t, "value", 15), r = /* @__PURE__ */ Yo(t, ig);
	var i = ag(), a = B(i);
	xo(a, () => ({ ...r })), Do(a, () => {
		var e = B(a), n = ha();
		qa(bn(n), () => t.children ?? f), q(e, n);
	}), fm(H(a, 2), { "aria-hidden": "true" }), I(i), ao(a, n), q(e, i), Ze();
}
// src/tasks/QuadrantArt.svelte
var sg = /* @__PURE__ */ pa("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), cg = /* @__PURE__ */ pa("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), lg = /* @__PURE__ */ pa("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), ug = /* @__PURE__ */ pa("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), dg = /* @__PURE__ */ pa("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function fg(e, t) {
	var n = dg(), r = H(B(n)), i = (e) => {
		var t = sg();
		ve(3), q(e, t);
	}, a = (e) => {
		var t = cg();
		ve(4), q(e, t);
	}, o = (e) => {
		var t = lg();
		ve(5), q(e, t);
	}, s = (e) => {
		q(e, ug());
	};
	Y(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), I(n), q(e, n);
}
// src/tasks/Tasks.svelte
var pg = /* @__PURE__ */ K("<button type=\"button\" role=\"tab\"><!> </button>"), mg = /* @__PURE__ */ K("<span class=\"kb-metric-note\"> </span>"), hg = /* @__PURE__ */ K("<div class=\"kb-metric\"><span class=\"kb-metric-icon\"><!></span> <div class=\"kb-metric-body\"><span class=\"kb-metric-label\"> </span> <strong class=\"kb-metric-count\"> </strong> <!></div></div>"), gg = /* @__PURE__ */ K("<option> </option>"), _g = /* @__PURE__ */ K("<option> </option><!>", 1), vg = /* @__PURE__ */ K("<option> </option><option> </option><option> </option>", 1), yg = /* @__PURE__ */ K("<span class=\"kb-card-check\"><!></span>"), bg = /* @__PURE__ */ K("<span class=\"kb-priority-pill\"> </span>"), xg = /* @__PURE__ */ K("<li class=\"kb-card\"><!> <div class=\"kb-card-body\"><strong> </strong> <div class=\"kb-card-meta\"><span><!> </span><span class=\"kb-card-avatar\"><!></span></div></div> <!></li>"), Sg = /* @__PURE__ */ K("<li class=\"kb-empty\"> </li>"), Cg = /* @__PURE__ */ K("<button type=\"button\" class=\"kb-view-all\"> <!></button>"), wg = /* @__PURE__ */ K("<button type=\"button\" class=\"kb-add\"><!> </button>"), Tg = /* @__PURE__ */ K("<section class=\"kb-column\"><header class=\"kb-column-head\"><span class=\"kb-column-icon\"><!></span><h2> </h2><span class=\"kb-column-count\"> </span></header> <ul class=\"kb-cards\"></ul> <!> <!></section>"), Eg = /* @__PURE__ */ K("<div class=\"kb-wrap\"><div class=\"kb-metrics\"></div> <div class=\"kb-filters\"><div class=\"kb-filter-group\"><!> <!> <label class=\"kb-date-range\"><!> <input type=\"date\"/><span>—</span><input type=\"date\"/></label></div> <div class=\"kb-filter-actions\"><!> <!></div></div> <div class=\"kb-columns\"></div></div>"), Dg = /* @__PURE__ */ K("<span class=\"pw-quadrant-count\"> </span>"), Og = /* @__PURE__ */ K("<small> </small>"), kg = /* @__PURE__ */ K("<span class=\"sr-only\"> </span> <time> </time>", 1), Ag = /* @__PURE__ */ K("<span> </span>"), jg = /* @__PURE__ */ K("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), Mg = /* @__PURE__ */ K("<li class=\"pw-quadrant-empty\"><!> <strong> </strong> <!> <!></li>"), Ng = /* @__PURE__ */ K("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!> </button></footer>", 1), Pg = /* @__PURE__ */ K("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\"> <!></button></footer>"), Fg = /* @__PURE__ */ K("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h3 tabindex=\"-1\"> </h3> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), Ig = /* @__PURE__ */ K("<div class=\"pw-matrix-tools\"><p><!> </p> <button type=\"button\"><!> </button></div>"), Lg = /* @__PURE__ */ K("<p class=\"pw-task-detail-description\"> </p>"), Rg = /* @__PURE__ */ K("<li> </li>"), zg = /* @__PURE__ */ K("<ul class=\"pw-task-tags\"></ul>"), Bg = /* @__PURE__ */ K("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), Vg = /* @__PURE__ */ K("<fieldset class=\"pw-task-checklist\"><legend> </legend> <!></fieldset>"), Hg = /* @__PURE__ */ K("<button type=\"button\"> </button>"), Ug = /* @__PURE__ */ K("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label> <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend> </legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\"> </button></div>"), Wg = /* @__PURE__ */ K("<div class=\"pw-matrix\"><h2 class=\"pw-matrix-title\"> </h2> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Gg = /* @__PURE__ */ K("<p class=\"sr-only\" role=\"status\"> </p> <section class=\"ws-panel\" aria-labelledby=\"pw-task-board-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-task-board-title\" tabindex=\"-1\"> </h1> <p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"pw-board-toolbar\"><div class=\"ws-segmented\" role=\"tablist\"></div> <div class=\"pw-board-links\"><a href=\"#tasks\"><!> </a> <button type=\"button\" class=\"ws-add\"><!> </button></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></section>", 1);
function Kg(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(Es, "$language", i), [i, a] = Ko(), o = Hh, s = /* @__PURE__ */ L(() => [{
		id: "matrix",
		label: n()("重要·紧急矩阵", "Urgent/important matrix"),
		icon: Dm
	}, {
		id: "status",
		label: n()("状态看板", "Status board"),
		icon: Jh
	}]), c = /* @__PURE__ */ L(() => [
		{
			id: "first",
			title: n()("① 立即做", "① Do now"),
			label: n()("重要 · 紧急", "Important · Urgent"),
			detail: n()("优先处理，尽快完成", "Prioritize and finish quickly"),
			icon: zm,
			priority: "high",
			urgent: !0
		},
		{
			id: "plan",
			title: n()("② 计划做", "② Plan"),
			label: n()("重要 · 不紧急", "Important · Not urgent"),
			detail: n()("提前规划，持续推进", "Plan ahead and keep moving"),
			icon: Ep,
			priority: "high",
			urgent: !1
		},
		{
			id: "urgent",
			title: n()("③ 授权做", "③ Delegate"),
			label: n()("不重要 · 紧急", "Not important · Urgent"),
			detail: n()("考虑委派，减少亲自处理", "Consider delegating"),
			icon: Fp,
			priority: "normal",
			urgent: !0
		},
		{
			id: "later",
			title: n()("④ 减少做", "④ Do less"),
			label: n()("不重要 · 不紧急", "Not important · Not urgent"),
			detail: n()("适当精简，减少投入", "Simplify and reduce effort"),
			icon: rg,
			priority: "normal",
			urgent: !1
		}
	]), l = Qo(t, "heading", 15), u = /* @__PURE__ */ R("matrix");
	ur(() => {
		z(u, t.initialView, !0);
	});
	let d = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric"
	})), f = /* @__PURE__ */ R(void 0), p = /* @__PURE__ */ R(void 0), m = /* @__PURE__ */ R(void 0), h = /* @__PURE__ */ R(void 0), g = /* @__PURE__ */ R(void 0), _ = /* @__PURE__ */ L(() => Jm(t.today, -6)), v = /* @__PURE__ */ L(() => [
		{
			id: "todo",
			label: n()("待办", "To do"),
			icon: eg,
			tone: "var(--matrix-accent)",
			filter: (e) => e.status === "todo" && !(e.dueDate && e.dueDate < t.today),
			createStatus: "todo"
		},
		{
			id: "doing",
			label: n()("进行中", "In progress"),
			icon: Zh,
			tone: "var(--quadrant-urgent)",
			filter: (e) => (e.status === "in_progress" || e.status === "in_review") && !(e.dueDate && e.dueDate < t.today),
			createStatus: "in_progress"
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			icon: Hh,
			tone: "var(--dash-green)",
			filter: (e) => e.status === "completed",
			createStatus: null
		},
		{
			id: "overdue",
			label: n()("已延期", "Overdue"),
			icon: zh,
			tone: "var(--danger)",
			filter: (e) => e.status !== "completed" && !!e.dueDate && e.dueDate < t.today,
			createStatus: null
		}
	]), y = /* @__PURE__ */ L(() => W(v).map((e) => ({
		...e,
		items: t.tasks.filter(e.filter)
	}))), b = /* @__PURE__ */ L(() => t.tasks.filter((e) => e.status === "completed" && e.completedOn && e.completedOn >= W(_) && e.completedOn <= t.today).length), x = sn({}), S = /* @__PURE__ */ R(""), C = /* @__PURE__ */ R(""), w = /* @__PURE__ */ R(""), T = /* @__PURE__ */ R(""), E = /* @__PURE__ */ R("due");
	function ee(e) {
		return !(W(S) && e.status !== W(S) || W(C) === "high" && e.priority !== "high" || W(C) === "normal" && e.priority !== "normal" || W(w) && (!e.dueDate || e.dueDate < W(w)) || W(T) && (!e.dueDate || e.dueDate > W(T)));
	}
	function te(e) {
		return [...e].sort((e, t) => W(E) === "due" ? (e.dueDate ?? "9999").localeCompare(t.dueDate ?? "9999") : W(E) === "priority" ? (e.priority === "high" ? 0 : 1) - (t.priority === "high" ? 0 : 1) : (t.createdOn ?? "").localeCompare(e.createdOn ?? ""));
	}
	let ne = /* @__PURE__ */ L(() => W(y).map((e) => ({
		...e,
		filtered: te(e.items.filter(ee))
	})));
	function D(e) {
		return e.priority === "high" ? e.urgent ? n()("紧急", "Urgent") : n()("高", "High") : n()("中", "Medium");
	}
	function O(e) {
		return e.priority === "high" ? e.urgent ? "var(--quadrant-first)" : "var(--quadrant-plan)" : "var(--quadrant-urgent)";
	}
	function k(e) {
		let t = W(s).find((e) => e.id !== W(u));
		switch (e.key) {
			case "Home":
				z(u, W(s)[0].id, !0);
				break;
			case "End":
				z(u, W(s)[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				z(u, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + W(u))?.focus();
	}
	async function re(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), z(g, (e) => {
			let t = W(c).find((e) => e.id === i)?.label;
			return e(`${n.title}已移至「${t}」`, `Moved ${n.title} to ${t}`);
		}), await Pi(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function ie(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function ae(e) {
		z(f, e, !0), await Pi(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function A() {
		let e = W(f);
		z(f, void 0), await Pi(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function oe(e, t, n) {
		n.focus({ preventScroll: !0 }), z(m, e, !0), z(h, t, !0), await Pi(), W(p)?.showModal();
	}
	function se(e) {
		if (!W(m) || !W(p)) return;
		let t = document.getElementById("pw-item-" + W(m).id)?.querySelector("button");
		t && (W(p).close(), re(t, W(m), {
			priority: e.priority,
			urgent: e.urgent
		}, e.id));
	}
	function ce(e) {
		let n = e.status;
		if (n === "completed") {
			let n = e.statusBeforeCompletion ?? "todo";
			t.update(e.id, {
				status: n,
				statusBeforeCompletion: void 0
			}), z(g, (t) => t(`${e.title}已恢复为「${As(t, n)}」`, `Restored ${e.title} to ${As(t, n)}`));
		} else t.update(e.id, {
			status: "completed",
			statusBeforeCompletion: n
		}), z(g, (t) => t(`${e.title}已完成`, `Completed ${e.title}`));
	}
	var le = Gg(), j = bn(le), M = V(j, !0), N = H(j, 2), ue = B(N), P = B(ue), de = B(P), fe = V(de, !0);
	Io(de, (e) => l(e), () => l());
	var pe = V(H(de, 2), !0);
	I(P);
	var F = H(P, 2);
	qa(B(F), () => t.toolbar), I(F), I(ue);
	var me = H(ue, 2), he = B(me);
	X(he, 21, () => W(s), (e) => e.id, (e, t) => {
		var n = pg(), r = B(n);
		Ja(r, () => W(t).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var i = H(r, 1, !0);
		I(n), U(() => {
			Z(n, "id", "pw-view-" + W(t).id), Z(n, "aria-controls", "pw-panel-" + W(t).id), Z(n, "aria-selected", W(u) === W(t).id), Z(n, "tabindex", W(u) === W(t).id ? 0 : -1), J(i, W(t).label);
		}), G("click", n, () => z(u, W(t).id, !0)), G("keydown", n, k), q(e, n);
	}), I(he);
	var ge = H(he, 2), _e = B(ge), ve = B(_e);
	Nm(ve, {
		size: 17,
		"aria-hidden": "true"
	});
	var ye = H(ve, 1, !0);
	I(_e);
	var be = H(_e, 2), xe = B(be);
	qp(xe, {
		size: 18,
		"aria-hidden": "true"
	});
	var Se = H(xe, 1, !0);
	I(be), I(ge), I(me);
	var Ce = H(me, 2), we = (e) => {
		var n = ha();
		qa(bn(n), () => t.searchResults), q(e, n);
	};
	Y(Ce, (e) => {
		t.searchResults && e(we);
	});
	var Te = H(Ce, 2), Ee = B(Te), De = (e) => {
		var r = Eg(), i = B(r);
		X(i, 21, () => W(y), (e) => e.id, (e, t) => {
			var r = hg();
			let i;
			var a = B(r);
			Ja(B(a), () => W(t).icon, (e, t) => {
				t(e, {
					size: 24,
					"aria-hidden": "true"
				});
			}), I(a);
			var o = H(a, 2), s = B(o), c = V(s, !0), l = H(s, 2), u = V(l, !0), d = H(l, 2), f = (e) => {
				var t = mg(), r = V(t, !0);
				U((e) => J(r, e), [() => n()(`近 7 天完成 ${W(b)} 项`, `${W(b)} completed in the past 7 days`)]), q(e, t);
			};
			Y(d, (e) => {
				W(t).id === "done" && e(f);
			}), I(o), I(r), U(() => {
				i = $a(r, "", i, { "--kb-tone": W(t).tone }), J(c, W(t).label), J(u, W(t).items.length);
			}), q(e, r);
		}), I(i);
		var a = H(i, 2), o = B(a), s = B(o);
		{
			let e = /* @__PURE__ */ L(() => n()("任务状态", "Task status"));
			og(s, {
				get "aria-label"() {
					return W(e);
				},
				get value() {
					return W(S);
				},
				set value(e) {
					z(S, e, !0);
				},
				children: (e, t) => {
					var r = _g(), i = bn(r), a = V(i, !0);
					i.value = i.__value = "", X(H(i), 16, () => Km, (e) => e, (e, t) => {
						var r = gg(), i = V(r, !0), a = {};
						U((e) => {
							J(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
						}, [() => As(n(), t)]), q(e, r);
					}), U((e) => J(a, e), [() => n()("全部状态", "All statuses")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var c = H(s, 2);
		{
			let e = /* @__PURE__ */ L(() => n()("优先级", "Priority"));
			og(c, {
				get "aria-label"() {
					return W(e);
				},
				get value() {
					return W(C);
				},
				set value(e) {
					z(C, e, !0);
				},
				children: (e, t) => {
					var r = vg(), i = bn(r), a = V(i, !0);
					i.value = i.__value = "";
					var o = H(i), s = V(o, !0);
					o.value = o.__value = "high";
					var c = H(o), l = V(c, !0);
					c.value = c.__value = "normal", U((e, t, n) => {
						J(a, e), J(s, t), J(l, n);
					}, [
						() => n()("全部优先级", "All priorities"),
						() => n()("高优先级", "High priority"),
						() => n()("普通优先级", "Normal priority")
					]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var l = H(c, 2), u = B(l);
		Ep(u, {
			size: 15,
			"aria-hidden": "true"
		});
		var f = H(u, 1, !0), p = H(f);
		_o(p);
		var m = H(p, 2);
		_o(m), I(l), I(o);
		var h = H(o, 2), g = B(h);
		{
			let e = /* @__PURE__ */ L(() => n()("排序", "Sort"));
			og(g, {
				get "aria-label"() {
					return W(e);
				},
				get value() {
					return W(E);
				},
				set value(e) {
					z(E, e, !0);
				},
				children: (e, t) => {
					var r = vg(), i = bn(r), a = V(i, !0);
					i.value = i.__value = "due";
					var o = H(i), s = V(o, !0);
					o.value = o.__value = "priority";
					var c = H(o), l = V(c, !0);
					c.value = c.__value = "created", U((e, t, n) => {
						J(a, e), J(s, t), J(l, n);
					}, [
						() => n()("按截止日期", "By due date"),
						() => n()("按优先级", "By priority"),
						() => n()("按创建时间", "By creation date")
					]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var _ = H(g, 2);
		{
			let e = /* @__PURE__ */ L(() => n()("重置筛选", "Reset filters"));
			Of(_, {
				variant: "outline",
				size: "icon",
				get "aria-label"() {
					return W(e);
				},
				onclick: () => {
					z(S, ""), z(C, ""), z(w, ""), z(T, ""), z(E, "due");
				},
				children: (e, t) => {
					Im(e, { "aria-hidden": "true" });
				},
				$$slots: { default: !0 }
			});
		}
		I(h), I(a);
		var v = H(a, 2);
		X(v, 21, () => W(ne), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ L(() => W(r).id === "done" ? 3 : 5), a = /* @__PURE__ */ L(() => x[W(r).id] ? W(r).filtered : W(r).filtered.slice(0, W(i)));
			var o = Tg();
			let s;
			var c = B(o), l = B(c);
			Ja(B(l), () => W(r).icon, (e, t) => {
				t(e, {
					size: 20,
					"aria-hidden": "true"
				});
			}), I(l);
			var u = H(l), f = V(u, !0), p = V(H(u), !0);
			I(c);
			var m = H(c, 2);
			X(m, 21, () => W(a), (e) => e.id, (e, t) => {
				var i = xg(), a = B(i), o = (e) => {
					var t = yg();
					Hh(B(t), {
						size: 18,
						"aria-hidden": "true"
					}), I(t), q(e, t);
				};
				Y(a, (e) => {
					W(r).id === "done" && e(o);
				});
				var s = H(a, 2), c = B(s);
				let l;
				var u = V(c, !0), f = H(c, 2), p = B(f);
				let m;
				var h = B(p);
				Ep(h, {
					size: 13,
					"aria-hidden": "true"
				});
				var g = H(h, 1, !0);
				I(p);
				var _ = H(p);
				rh(B(_), {}), I(_), I(f), I(s);
				var v = H(s, 2), y = (e) => {
					var n = bg();
					let r;
					var i = V(n, !0);
					U((e, t) => {
						r = $a(n, "", r, { "--pill-tone": e }), J(i, t);
					}, [() => O(W(t)), () => D(W(t))]), q(e, n);
				};
				Y(v, (e) => {
					W(r).id !== "done" && e(y);
				}), I(i), U((e) => {
					Z(i, "id", "pw-item-" + W(t).id), l = Za(c, 1, "", null, l, { "kb-done": W(r).id === "done" }), J(u, W(t).title), m = Za(p, 1, "kb-card-date", null, m, { "kb-overdue": W(r).id === "overdue" }), J(g, e);
				}, [() => W(t).dueDate ? W(d).format(/* @__PURE__ */ new Date(W(t).dueDate + "T12:00")) : n()("无截止", "No due date")]), q(e, i);
			}, (e) => {
				var t = Sg(), r = V(t, !0);
				U((e) => J(r, e), [() => n()("暂无任务", "No tasks")]), q(e, t);
			}), I(m);
			var h = H(m, 2), g = (e) => {
				var t = Cg(), i = B(t);
				Gh(H(i), {
					size: 14,
					"aria-hidden": "true"
				}), I(t), U((e) => {
					Z(t, "aria-controls", "kb-cards-" + W(r).id), Z(t, "aria-expanded", !!x[W(r).id]), J(i, `${e ?? ""} `);
				}, [() => x[W(r).id] ? n()("收起", "Show less") : n()(`查看全部 ${W(r).filtered.length} 项`, `View all ${W(r).filtered.length}`)]), G("click", t, () => x[W(r).id] = !x[W(r).id]), q(e, t);
			};
			Y(h, (e) => {
				W(r).filtered.length > W(i) && e(g);
			});
			var _ = H(h, 2), v = (e) => {
				let i = /* @__PURE__ */ L(() => W(r).createStatus);
				var a = wg(), o = B(a);
				qp(o, {
					size: 14,
					"aria-hidden": "true"
				});
				var s = H(o, 1, !0);
				I(a), U((e, t) => {
					Z(a, "aria-label", e), J(s, t);
				}, [() => n()(`添加${W(r).label}任务`, `Add task to ${W(r).label}`), () => n()("添加任务", "Add task")]), G("click", a, ({ currentTarget: e }) => t.createTask({
					priority: "normal",
					urgent: !1
				}, e, W(i))), q(e, a);
			};
			Y(_, (e) => {
				W(r).createStatus && e(v);
			}), I(o), U(() => {
				Z(o, "aria-labelledby", "kb-title-" + W(r).id), s = $a(o, "", s, { "--kb-tone": W(r).tone }), Z(u, "id", "kb-title-" + W(r).id), J(f, W(r).label), J(p, W(r).filtered.length), Z(m, "id", "kb-cards-" + W(r).id);
			}), q(e, o);
		}), I(v), I(r), U((e, t, n, r) => {
			Z(i, "aria-label", e), J(f, t), Z(p, "aria-label", n), Z(m, "aria-label", r);
		}, [
			() => n()("任务统计", "Task statistics"),
			() => n()("截止日期：", "Due date:"),
			() => n()("起始日期", "Start date"),
			() => n()("结束日期", "End date")
		]), Oo(p, () => W(w), (e) => z(w, e)), Oo(m, () => W(T), (e) => z(T, e)), q(e, r);
	};
	Y(Ee, (e) => {
		W(u) === "status" && !t.searchResults && e(De);
	}), I(Te);
	var Oe = H(Te, 2);
	let ke;
	var Ae = B(Oe), je = (e) => {
		var r = Wg(), i = bn(r), a = B(i), s = V(a, !0), l = H(a, 2);
		X(l, 21, () => W(c), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ L(() => t.tasks.filter((e) => ie(e, W(r))));
			var a = Fg(), s = B(a), c = B(s), l = B(c);
			Ja(l, () => W(r).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var u = H(l, 2), p = V(u, !0), m = V(H(u, 2), !0);
			I(c);
			var h = H(c, 2), g = V(h, !0), _ = H(h, 2);
			fg(B(_), { get quadrant() {
				return W(r).id;
			} }), I(_);
			var v = H(_, 2), y = (e) => {
				var t = Dg(), r = V(t, !0);
				U((e) => J(r, e), [() => n()(`${W(i).length} 项`, `${W(i).length}`)]), q(e, t);
			};
			Y(v, (e) => {
				W(f) && e(y);
			}), I(s);
			var b = H(s, 2), x = (e) => {
				var a = Ng(), s = bn(a);
				X(s, 21, () => W(i), (e) => e.id, (e, i) => {
					let a = /* @__PURE__ */ L(() => t.projects.find((e) => e.id === W(i).project));
					var o = jg();
					let s;
					var c = B(o), l = B(c);
					_o(l), I(c);
					var u = H(c, 2), f = B(u), p = V(f, !0), m = H(f, 2), h = (e) => {
						var t = Og(), r = V(t, !0);
						U((e) => J(r, e), [() => W(i).tags?.[0] ? Ns(n(), W(i).tags[0]) : W(a)?.name]), q(e, t);
					};
					Y(m, (e) => {
						(W(i).tags?.length || W(a)) && e(h);
					});
					var g = H(m, 2), _ = B(g);
					Ep(_, {
						size: 16,
						"aria-hidden": "true"
					});
					var v = H(_, 2), y = (e) => {
						var t = kg(), r = bn(t), a = V(r, !0), o = H(r, 2), s = V(o);
						U((e, t) => {
							J(a, e), Z(o, "datetime", W(i).dueTime ? `${W(i).dueDate}T${W(i).dueTime}` : W(i).dueDate), Z(o, "title", W(i).dueDate), J(s, `${t ?? ""}${W(i).dueTime ? ` ${W(i).dueTime}` : ""}`);
						}, [() => n()("截止日期：", "Due date:"), () => W(d).format(/* @__PURE__ */ new Date(W(i).dueDate + "T12:00"))]), q(e, t);
					}, b = (e) => {
						var t = Ag(), r = V(t, !0);
						U((e) => J(r, e), [() => n()("未设日期", "No date")]), q(e, t);
					};
					Y(v, (e) => {
						W(i).dueDate ? e(y) : e(b, -1);
					}), I(g), xm(H(g, 2), {
						size: 16,
						"aria-hidden": "true"
					}), I(u), I(o), U((e, t) => {
						Z(o, "id", "pw-item-" + W(i).id), s = Za(o, 1, "", null, s, { completed: W(i).status === "completed" }), yo(l, W(i).status === "completed"), Z(l, "aria-label", e), Z(u, "aria-label", t), Z(u, "aria-describedby", "pw-due-" + W(i).id), J(p, W(i).title), Z(g, "id", "pw-due-" + W(i).id);
					}, [() => (W(i).status === "completed" ? n()("取消完成 ", "Reopen ") : n()("完成 ", "Complete ")) + W(i).title, () => n()("查看任务 ", "View task ") + W(i).title]), G("change", l, () => ce(W(i))), G("click", u, ({ currentTarget: e }) => oe(W(i), W(r), e)), q(e, o);
				}, (e) => {
					var t = Mg(), i = B(t), a = (e) => {
						fg(e, { get quadrant() {
							return W(r).id;
						} });
					}, s = (e) => {
						o(e, {
							size: 34,
							"aria-hidden": "true"
						});
					};
					Y(i, (e) => {
						W(r).id === "urgent" ? e(a) : e(s, -1);
					});
					var c = H(i, 2), l = V(c, !0), u = H(c, 2), d = (e) => {
						var t = Ag(), r = V(t, !0);
						U((e) => J(r, e), [() => n()("当前没有紧急的重要任务", "No urgent and important tasks")]), q(e, t);
					};
					Y(u, (e) => {
						W(r).id === "first" && e(d);
					});
					var f = H(u, 2), p = (e) => {
						var t = Ag(), r = V(t, !0);
						U((e) => J(r, e), [() => n()("可考虑分配给团队成员", "Consider delegating to a teammate")]), q(e, t);
					};
					Y(f, (e) => {
						W(r).id === "urgent" && e(p);
					}), I(t), U((e) => J(l, e), [() => n()("暂无任务", "No tasks")]), q(e, t);
				}), I(s);
				var c = H(s, 2), l = B(c), u = B(l);
				qp(u, {
					size: 16,
					"aria-hidden": "true"
				});
				var f = H(u, 1, !0);
				I(l), I(c), U((e, t) => {
					Z(s, "id", "pw-quadrant-tasks-" + W(r).id), Z(l, "aria-label", e), J(f, t);
				}, [() => n()(`添加任务到${W(r).title}`, `Add task to ${W(r).title}`), () => n()("添加任务", "Add task")]), G("click", l, ({ currentTarget: e }) => t.createTask(W(r), e)), q(e, a);
			}, S = (e) => {
				var t = Pg(), a = B(t), o = V(a, !0), s = H(a, 2), c = B(s);
				Gh(H(c), {
					size: 14,
					"aria-hidden": "true"
				}), I(s), I(t), U((e, t, n) => {
					J(o, e), Z(s, "id", "pw-view-all-" + W(r).id), Z(s, "aria-label", t), J(c, `${n ?? ""} `);
				}, [
					() => n()(`${W(i).length} 项任务`, `${W(i).length} ${W(i).length === 1 ? "task" : "tasks"}`),
					() => n()(`查看全部${W(r).title}的任务`, `View all tasks in ${W(r).title}`),
					() => n()("查看全部", "View all")
				]), G("click", s, () => ae(W(r).id)), q(e, t);
			};
			Y(b, (e) => {
				W(f) ? e(x) : e(S, -1);
			}), I(a), U(() => {
				Z(a, "data-quadrant", W(r).id), Z(a, "aria-labelledby", "pw-quadrant-" + W(r).id), Z(u, "id", "pw-quadrant-" + W(r).id), J(p, W(r).title), J(m, W(r).label), J(g, W(r).detail);
			}), q(e, a);
		}), I(l), I(i);
		var u = H(i, 2), _ = (e) => {
			var t = Ig(), r = B(t), i = B(r);
			Am(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = H(i, 1, !0);
			I(r);
			var o = H(r, 2), s = B(o);
			kp(s, {
				size: 15,
				"aria-hidden": "true"
			});
			var c = H(s, 1, !0);
			I(o), I(t), U((e, t) => {
				J(a, e), J(c, t);
			}, [() => n()("重要且紧急的任务优先处理，重要但不紧急的任务制定计划。", "Do urgent and important work first. Schedule important work that can wait."), () => n()("重置视图", "Reset view")]), G("click", o, A), q(e, t);
		};
		Y(u, (e) => {
			W(f) && e(_);
		});
		var v = H(u, 2), y = B(v), b = (e) => {
			var r = Ug(), i = B(r), a = V(i, !0), o = H(i, 2), s = V(o), l = H(o, 2), u = (e) => {
				var t = Lg(), n = V(t, !0);
				U(() => J(n, W(m).description)), q(e, t);
			};
			Y(l, (e) => {
				W(m).description && e(u);
			});
			var d = H(l, 2), f = (e) => {
				var t = zg();
				X(t, 20, () => W(m).tags, (e) => e, (e, t) => {
					var r = Rg(), i = V(r, !0);
					U((e) => J(i, e), [() => Ns(n(), t)]), q(e, r);
				}), I(t), U((e) => Z(t, "aria-label", e), [() => n()("任务标签", "Task tags")]), q(e, t);
			};
			Y(d, (e) => {
				W(m).tags?.length && e(f);
			});
			var _ = H(d, 2), v = (e) => {
				var r = Vg(), i = B(r), a = V(i, !0);
				X(H(i, 2), 17, () => W(m).subtasks, Pa, (e, n, r) => {
					var i = Bg(), a = B(i);
					_o(a);
					var o = H(a, 1, !0);
					I(i), U(() => {
						yo(a, W(n).completed), J(o, W(n).title);
					}), G("change", a, ({ currentTarget: e }) => {
						if (!W(m)?.subtasks) return;
						let n = e.checked;
						t.update(W(m).id, { subtasks: W(m).subtasks.map((e, t) => t === r ? {
							...e,
							completed: n
						} : e) });
					}), q(e, i);
				}), I(r), U((e) => J(a, e), [() => n()("任务清单（子任务）", "Subtasks")]), q(e, r);
			};
			Y(_, (e) => {
				W(m).subtasks?.length && e(v);
			});
			var y = H(_, 2), b = B(y), x = H(b);
			_o(x), I(y);
			var S = H(y, 2), C = B(S), w = V(C, !0);
			X(H(C, 2), 17, () => W(c), (e) => e.id, (e, t) => {
				var n = ha(), r = bn(n), i = (e) => {
					var n = Hg(), r = V(n, !0);
					U(() => J(r, W(t).label)), G("click", n, () => se(W(t))), q(e, n);
				};
				Y(r, (e) => {
					W(t).id !== W(h).id && e(i);
				}), q(e, n);
			}), I(S);
			var T = H(S, 2), E = V(T, !0);
			I(r), U((e, t, n, r, i) => {
				J(a, W(m).title), J(s, `${e ?? ""} · ${t ?? ""}`), J(b, `${n ?? ""} `), vo(x, W(m).dueDate ?? ""), J(w, r), J(E, i);
			}, [
				() => t.projects.find((e) => e.id === W(m)?.project)?.name ?? n()("无关联项目", "No project"),
				() => As(n(), W(m).status),
				() => n()("截止日期（可选）", "Due date (optional)"),
				() => n()("移至象限", "Move to quadrant"),
				() => n()("关闭", "Close")
			]), G("change", x, ({ currentTarget: e }) => {
				if (!W(m)) return;
				t.update(W(m).id, {
					dueDate: e.value || null,
					...!e.value && { dueTime: void 0 }
				});
				let n = W(m).title;
				z(g, (e) => e(`${n}的截止日期已更新`, `Updated the due date for ${n}`));
			}), G("click", T, () => W(p)?.close()), q(e, r);
		};
		Y(y, (e) => {
			W(m) && W(h) && e(b);
		}), I(v), Io(v, (e) => z(p, e), () => W(p)), U((e) => J(s, e), [() => n()("重要·紧急矩阵", "Urgent/important matrix")]), q(e, r);
	};
	Y(Ae, (e) => {
		W(u) === "matrix" && !t.searchResults && e(je);
	}), I(Oe), I(N), U((e, n, r, i, a, o) => {
		J(M, e), J(fe, n), J(pe, r), Z(he, "aria-label", i), J(ye, a), J(Se, o), Z(Te, "hidden", W(u) !== "status" || !!t.searchResults), Z(Oe, "hidden", W(u) !== "matrix" || !!t.searchResults), ke = Za(Oe, 1, "", null, ke, { expanded: W(f) !== void 0 });
	}, [
		() => W(g)?.(n()) ?? "",
		() => n()("任务看板", "Task board"),
		() => n()("安排任务优先级，跟踪工作进度", "Prioritize tasks and track progress"),
		() => n()("任务看板视图", "Task board views"),
		() => n()("任务清单", "Task list"),
		() => n()("新建任务", "New task")
	]), G("click", be, ({ currentTarget: e }) => t.createTask({
		priority: "normal",
		urgent: !1
	}, e)), q(e, le), Ze(), a();
}
na([
	"click",
	"keydown",
	"change"
]);
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/reactivity/set.js
var qg = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], Jg = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], Yg = !1, Xg = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ R(0);
	#n = /* @__PURE__ */ R(0);
	#r = ei || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		Yg || this.#a();
	}
	#i(e) {
		return ei === this.#r ? /* @__PURE__ */ R(e) : Jt(e);
	}
	#a() {
		Yg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of qg) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of Jg) t[r] = function(...t) {
			W(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return W(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return W(r), t;
	}
	add(e) {
		return Xt(this.#t), super.has(e) || (super.add(e), Zt(this.#n, super.size), rn(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		Xt(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), Zt(n, !1)), r && (Zt(this.#n, super.size), rn(this.#t)), r;
	}
	clear() {
		if (Xt(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) Zt(t, !1);
			e.clear(), Zt(this.#n, 0), rn(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return W(this.#t), super.values();
	}
	entries() {
		return W(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return W(this.#n);
	}
}, Zg = {
	name: "circle-play",
	size: 24,
	node: [["path", { d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]],
	aliases: ["play-circle"]
};
Zg.node;
var Qg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function $g(e, t) {
	let n = /* @__PURE__ */ Yo(t, Qg);
	us(e, Zo(() => n, { get icon() {
		return Zg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var e_ = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
e_.node;
var t_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function n_(e, t) {
	let n = /* @__PURE__ */ Yo(t, t_);
	us(e, Zo(() => n, { get icon() {
		return e_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/pencil.svelte
var r_ = {
	name: "pencil",
	size: 24,
	node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]
};
r_.node;
var i_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function a_(e, t) {
	let n = /* @__PURE__ */ Yo(t, i_);
	us(e, Zo(() => n, { get icon() {
		return r_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var o_ = {
	name: "chevron-left",
	size: 24,
	node: [["path", { d: "m15 18-6-6 6-6" }]]
};
o_.node;
var s_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function c_(e, t) {
	let n = /* @__PURE__ */ Yo(t, s_);
	us(e, Zo(() => n, { get icon() {
		return o_;
	} }));
}
// src/tasks/TaskList.svelte
var l_ = /* @__PURE__ */ K("<small class=\"pw-due-label\"> </small>"), u_ = /* @__PURE__ */ K("<time> </time><!>", 1), d_ = /* @__PURE__ */ K("<span> </span>"), f_ = /* @__PURE__ */ K("<button class=\"tl-row-quick\" type=\"button\"><!></button>"), p_ = /* @__PURE__ */ K("<!> <button class=\"tl-row-quick\" type=\"button\"><!></button>", 1), m_ = /* @__PURE__ */ K("<button type=\"button\"> </button>"), h_ = /* @__PURE__ */ K("<li class=\"tl-row\" tabindex=\"-1\"><label class=\"tl-row-select\"><input type=\"checkbox\"/></label> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\"> </button> <!></div></div></li>"), g_ = /* @__PURE__ */ K("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), __ = /* @__PURE__ */ K("<button type=\"button\"><!><span> </span><span> </span></button>"), v_ = /* @__PURE__ */ K("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), y_ = /* @__PURE__ */ K("<option> </option>"), b_ = /* @__PURE__ */ K("<option> </option><option> </option><!>", 1), x_ = /* @__PURE__ */ K("<option> </option><!>", 1), S_ = /* @__PURE__ */ K("<button class=\"tl-scope\" type=\"button\"> </button>"), C_ = /* @__PURE__ */ K("<option> </option><option> </option><option> </option><option> </option>", 1), w_ = /* @__PURE__ */ K("<option> </option><option> </option><option> </option>", 1), T_ = /* @__PURE__ */ K("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), E_ = /* @__PURE__ */ K("<div class=\"ws-empty\"><!><p> </p><!></div>"), D_ = /* @__PURE__ */ K("<section class=\"ws-panel tl-panel\" aria-labelledby=\"tl-heading\"><header class=\"ws-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"tl-page-actions\"><div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary> <!></summary> <div class=\"tl-filter-content\"><fieldset><legend> </legend> <!></fieldset> <fieldset><legend> </legend> <!> <!></fieldset> <fieldset><legend> </legend> <!></fieldset> <details class=\"tl-more\"><summary> <!></summary> <label> <!></label> <label> <!></label> <label> <!></label> <button type=\"button\"> </button></details></div></details> <section class=\"tl-workspace\"><div class=\"tl-tools\"><!> <!> <label><input id=\"pw-task-select-page\" type=\"checkbox\"/> </label> <!> <!> <!> <div class=\"tl-layout ws-segmented\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\"><!></button> <!></div></footer></section></div></section>");
function O_(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(Es, "$language", i), [i, a] = Ko(), o = (e, i = f) => {
		let a = /* @__PURE__ */ L(() => W(s)[le(i())]);
		var o = h_(), c = B(o), l = B(c);
		_o(l), I(c);
		var u = H(c, 2), d = V(u, !0), p = H(u, 2), m = V(p, !0), h = H(p, 2);
		let g;
		var _ = B(h);
		Ep(_, {
			size: 19,
			"aria-hidden": "true"
		});
		var v = H(_, 2), y = (e) => {
			var a = u_(), o = bn(a), s = V(o, !0), c = H(o), l = (e) => {
				var t = l_(), r = V(t, !0);
				U((e) => J(r, e), [() => n()("已到时间", "Due now")]), q(e, t);
			}, u = /* @__PURE__ */ L(() => dh(i(), t.now));
			Y(c, (e) => {
				W(u) && e(l);
			}), U((e) => {
				Z(o, "datetime", i().dueTime ? `${i().dueDate}T${i().dueTime}` : i().dueDate), J(s, e);
			}, [() => uh(i().dueDate, i().dueTime, t.today, r())]), q(e, a);
		}, b = (e) => {
			var t = d_(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("未设日期", "No date")]), q(e, t);
		};
		Y(v, (e) => {
			i().dueDate ? e(y) : e(b, -1);
		}), I(h);
		var x = H(h, 2);
		rh(B(x), {}), I(x);
		var S = H(x, 2);
		let C;
		var w = V(S, !0), T = H(S, 2), E = B(T), ee = (e) => {
			var r = p_(), a = bn(r), o = (e) => {
				var t = f_();
				$g(B(t), {
					size: 19,
					"aria-hidden": "true"
				}), I(t), U((e) => Z(t, "aria-label", e), [() => n()("开始 ", "Start ") + i().title]), G("click", t, () => F(i())), q(e, t);
			};
			Y(a, (e) => {
				i().status === "todo" && e(o);
			});
			var s = H(a, 2);
			a_(B(s), {
				size: 19,
				"aria-hidden": "true"
			}), I(s), U((e) => Z(s, "aria-label", e), [() => n()("编辑 ", "Edit ") + i().title]), G("click", s, ({ currentTarget: e }) => t.editTask(i(), e)), q(e, r);
		};
		Y(E, (e) => {
			W(a).id === "first" && e(ee);
		});
		var te = H(E, 2);
		xm(B(te), {
			size: 20,
			"aria-hidden": "true"
		}), I(te);
		var ne = H(te, 2), k = B(ne), re = V(k);
		X(H(k, 2), 16, () => Km.filter((e) => e !== i().status), (e) => e, (e, t) => {
			var r = m_(), a = V(r, !0);
			U((e) => J(a, e), [() => n()(`设为${As(n(), t)}`, `Set to ${As(n(), t)}`)]), G("click", r, ({ currentTarget: e }) => {
				e.parentElement && me(i(), t, e.parentElement);
			}), q(e, r);
		}), I(ne), I(T), I(o), U((e, n, r, s, c) => {
			Z(o, "id", "pw-item-" + i().id), Z(o, "data-tone", W(a).id), yo(l, e), Z(l, "aria-label", n), Z(u, "title", W(a).title), J(d, W(a).rank), J(m, i().title), g = Za(h, 1, "tl-date", null, g, { today: i().dueDate === t.today }), Z(x, "title", t.owner), Z(x, "aria-label", t.owner), C = Za(S, 1, "tl-tag", null, C, { empty: !i().tags?.length && !W(O)[i().project] }), J(w, r), Z(te, "aria-label", s), Z(te, "popovertarget", "tl-actions-" + i().id), Z(ne, "id", "tl-actions-" + i().id), J(re, `${c ?? ""}`);
		}, [
			() => D.has(i().id),
			() => n()("选择 ", "Select ") + i().title,
			() => i().tags?.[0] ? Ns(n(), i().tags[0]) : W(O)[i().project],
			() => n()(`更多操作 ${i().title}`, `More actions for ${i().title}`),
			() => n()("编辑任务", "Edit task")
		]), G("change", l, ({ currentTarget: e }) => {
			e.checked ? D.add(i().id) : D.delete(i().id);
		}), G("click", p, ({ currentTarget: e }) => t.editTask(i(), e)), G("click", k, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let n = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(i().id)}"]`);
			n && t.editTask(i(), n);
		}), q(e, o);
	}, s = /* @__PURE__ */ L(() => [
		{
			id: "first",
			title: n()("重要 · 紧急", "Important · Urgent"),
			rank: n()("高", "High"),
			icon: zm
		},
		{
			id: "plan",
			title: n()("重要 · 不紧急", "Important · Not urgent"),
			rank: n()("高", "High"),
			icon: Ep
		},
		{
			id: "urgent",
			title: n()("不重要 · 紧急", "Not important · Urgent"),
			rank: n()("中", "Medium"),
			icon: Fp
		},
		{
			id: "later",
			title: n()("不重要 · 不紧急", "Not important · Not urgent"),
			rank: n()("低", "Low"),
			icon: n_
		}
	]), c = /* @__PURE__ */ L(() => [
		{
			value: "",
			title: n()("全部", "All"),
			icon: Hh
		},
		{
			value: "todo",
			title: n()("未开始", "To do"),
			icon: Hh
		},
		{
			value: "in_progress",
			title: n()("进行中", "In progress"),
			icon: $g
		},
		{
			value: "completed",
			title: n()("已完成", "Completed"),
			icon: Hh
		}
	]), l = /* @__PURE__ */ L(() => [
		{
			value: "",
			title: n()("全部", "All")
		},
		{
			value: "today",
			title: n()("今天", "Today")
		},
		{
			value: "week",
			title: n()("本周", "This week")
		},
		{
			value: "month",
			title: n()("本月", "This month")
		}
	]), u = Qo(t, "filter", 15), d = Qo(t, "scope", 15, ""), p = Qo(t, "project", 15, ""), m = Qo(t, "heading", 15), h = /* @__PURE__ */ R(""), g = /* @__PURE__ */ R(""), _ = /* @__PURE__ */ R(""), v = /* @__PURE__ */ R(""), y = /* @__PURE__ */ R("default"), b = /* @__PURE__ */ R(""), x = /* @__PURE__ */ R("priority"), S = /* @__PURE__ */ R("rows"), C = /* @__PURE__ */ R(20), w = /* @__PURE__ */ R(1), T = /* @__PURE__ */ R(void 0), E, ee, te, ne = matchMedia("(min-width: 40rem)").matches, D = new Xg(), O = /* @__PURE__ */ L(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), k = /* @__PURE__ */ L(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), re = /* @__PURE__ */ L(() => sh(t.today)), ie = /* @__PURE__ */ L(() => {
		let e = W(h).trim().toLowerCase(), n = t.tasks.filter((n) => oh(n, d(), t.today) && (!W(g) || ch(n) === W(g)) && j(n, u()) && M(n, W(_)) && (!p() || n.project === p()) && (!W(v) || n.tags?.includes(W(v))) && (!e || [
			n.title,
			n.description,
			W(O)[n.project],
			...n.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return W(y) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), W(y) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, r())), W(y) === "newest" && n.reverse(), W(x) === "priority" && n.sort((e, t) => le(e) - le(t)), W(x) === "status" && n.sort((e, t) => Km.indexOf(e.status) - Km.indexOf(t.status)), n;
	}), ae = /* @__PURE__ */ L(() => Math.max(1, Math.ceil(W(ie).length / W(C)))), A = /* @__PURE__ */ L(() => Math.min(W(w), W(ae))), oe = /* @__PURE__ */ L(() => W(ie).slice((W(A) - 1) * W(C), W(A) * W(C))), se = /* @__PURE__ */ L(() => W(x) === "none" ? [{
		id: "all",
		title: n()("全部任务", "All tasks"),
		icon: Nm,
		tasks: W(oe)
	}] : W(x) === "status" ? Km.map((e) => ({
		id: e,
		title: As(n(), e),
		icon: Hh,
		tasks: W(oe).filter((t) => t.status === e)
	})) : W(s).map((e) => ({
		...e,
		tasks: W(oe).filter((t) => ch(t) === e.id)
	}))), ce = /* @__PURE__ */ L(() => W(oe).filter((e) => D.has(e.id)).length);
	function le(e) {
		return W(s).findIndex((t) => t.id === ch(e));
	}
	function j(e, t) {
		return t === "pending" ? e.status !== "completed" : !t || e.status === t;
	}
	function M(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= W(re).monday && e.dueDate <= W(re).sunday : e.dueDate.startsWith(W(re).month + "-") : !1 : !0;
	}
	function N() {
		z(w, 1), D.clear(), z(T, void 0);
	}
	function ue() {
		u(z(g, z(_, p(z(v, z(h, d(""), !0), !0)), !0), !0)), N();
	}
	function P(e) {
		z(w, e, !0), te.scrollTop = 0;
	}
	async function de(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		W(ie).includes(n) || ue(), await Pi();
		let r = W(ie).indexOf(n);
		r < 0 || (z(w, Math.floor(r / W(C)) + 1), await Pi(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function fe(e) {
		for (let t of W(oe)) e ? D.add(t.id) : D.delete(t.id);
	}
	async function pe({ currentTarget: e }) {
		let n = Km.find((t) => t === e.value);
		if (!n) return;
		let r = [...D];
		D.clear();
		try {
			if (t.batchStatus) await t.batchStatus(r, n);
			else for (let e of r) t.setStatus(e, n);
			z(T, (e) => e(`已将 ${r.length} 项任务设为${As(e, n)}`, `Set ${r.length} ${r.length === 1 ? "task" : "tasks"} to ${As(e, n)}`));
		} catch {
			z(T, (e) => e("批量更新失败，任务保持不变。", "Batch update failed. Tasks were not changed."));
		}
		z(b, ""), document.getElementById("pw-task-select-page")?.focus();
	}
	async function F(e) {
		t.setStatus(e.id, "in_progress"), await Pi(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	async function me(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Pi(), (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	var he = { reveal: de }, ge = D_(), _e = B(ge), ye = B(_e), be = B(ye), xe = V(be, !0);
	Io(be, (e) => m(e), () => m());
	var Se = V(H(be), !0);
	I(ye);
	var Ce = H(ye, 2);
	ah(B(Ce), {
		get reminderBell() {
			return t.reminderBell;
		},
		searchChanged: N,
		get query() {
			return W(h);
		},
		set query(e) {
			z(h, e, !0);
		}
	}), I(Ce), I(_e);
	var we = H(_e, 2), Te = B(we), Ee = B(Te), De = B(Ee);
	qp(De, {
		size: 20,
		"aria-hidden": "true"
	});
	var Oe = H(De, 1, !0);
	I(Ee);
	var ke = H(Ee, 2);
	fm(B(ke), {
		size: 18,
		"aria-hidden": "true"
	}), I(ke), Io(ke, (e) => ee = e, () => ee);
	var Ae = H(ke, 2);
	X(Ae, 21, () => W(s), (e) => e.id, (e, n) => {
		var r = m_(), i = V(r, !0);
		U(() => J(i, W(n).title)), G("click", r, () => {
			E.hidePopover(), t.createTask(ee, {
				priority: W(n).id === "first" || W(n).id === "plan" ? "high" : "normal",
				urgent: W(n).id === "first" || W(n).id === "urgent"
			});
		}), q(e, r);
	}), I(Ae), Io(Ae, (e) => E = e, () => E), I(Te), I(we);
	var je = H(we, 2), Me = B(je), Ne = B(Me), Pe = B(Ne);
	fm(H(Pe), {
		size: 16,
		"aria-hidden": "true"
	}), I(Ne);
	var Fe = H(Ne, 2), Ie = B(Fe), Le = B(Ie), Re = V(Le, !0);
	X(H(Le, 2), 17, () => W(s), (e) => e.id, (e, n) => {
		var r = g_(), i = H(B(r)), a = V(i, !0), o = V(H(i), !0);
		I(r), U((e) => {
			Z(r, "data-tone", W(n).id), Z(r, "aria-pressed", W(g) === W(n).id), J(a, W(n).title), J(o, e);
		}, [() => t.tasks.filter((e) => ch(e) === W(n).id).length]), G("click", r, () => {
			z(g, W(g) === W(n).id ? "" : W(n).id, !0), N();
		}), q(e, r);
	}), I(Ie);
	var ze = H(Ie, 2), Be = B(ze), Ve = V(Be, !0), He = H(Be, 2);
	X(He, 17, () => W(c), (e) => e.value, (e, n) => {
		var r = __(), i = B(r);
		Ja(i, () => W(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = H(i), o = V(a, !0), s = V(H(a), !0);
		I(r), U((e) => {
			Z(r, "aria-pressed", u() === W(n).value), J(o, W(n).title), J(s, e);
		}, [() => t.tasks.filter((e) => j(e, W(n).value)).length]), G("click", r, () => {
			u(W(n).value), N();
		}), q(e, r);
	});
	var Ue = H(He, 2), We = (e) => {
		var r = v_(), i = B(r);
		Hh(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = H(i), o = V(a, !0), s = V(H(a), !0);
		I(r), U((e, t) => {
			J(o, e), J(s, t);
		}, [() => u() === "pending" ? n()("待处理", "Pending") : As(n(), u()), () => t.tasks.filter((e) => j(e, u())).length]), G("click", r, () => {
			u(""), N();
		}), q(e, r);
	};
	Y(Ue, (e) => {
		(u() === "pending" || u() === "in_review") && e(We);
	}), I(ze);
	var Ge = H(ze, 2), Ke = B(Ge), qe = V(Ke, !0);
	X(H(Ke, 2), 17, () => W(l), (e) => e.value, (e, n) => {
		var r = __(), i = B(r);
		Ep(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = H(i), o = V(a, !0), s = V(H(a), !0);
		I(r), U((e) => {
			Z(r, "aria-pressed", W(_) === W(n).value), J(o, W(n).title), J(s, e);
		}, [() => W(n).value ? t.tasks.filter((e) => M(e, W(n).value)).length : ""]), G("click", r, () => {
			z(_, W(n).value, !0), N();
		}), q(e, r);
	}), I(Ge);
	var Je = H(Ge, 2), Ye = B(Je), Qe = B(Ye);
	fm(H(Qe), {
		size: 15,
		"aria-hidden": "true"
	}), I(Ye);
	var $e = H(Ye, 2), et = B($e, !0);
	og(H(et), {
		onchange: N,
		get value() {
			return u();
		},
		set value(e) {
			u(e);
		},
		children: (e, t) => {
			var r = b_(), i = bn(r), a = V(i, !0);
			i.value = i.__value = "";
			var o = H(i), s = V(o, !0);
			o.value = o.__value = "pending", X(H(o), 16, () => Km, (e) => e, (e, t) => {
				var r = y_(), i = V(r, !0), a = {};
				U((e) => {
					J(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
				}, [() => As(n(), t)]), q(e, r);
			}), U((e, t) => {
				J(a, e), J(s, t);
			}, [() => n()("全部状态", "All statuses"), () => n()("待处理", "Pending")]), q(e, r);
		},
		$$slots: { default: !0 }
	}), I($e);
	var tt = H($e, 2), nt = B(tt, !0);
	og(H(nt), {
		onchange: N,
		get value() {
			return p();
		},
		set value(e) {
			p(e);
		},
		children: (e, r) => {
			var i = x_(), a = bn(i), o = V(a, !0);
			a.value = a.__value = "", X(H(a), 17, () => t.projects, (e) => e.id, (e, t) => {
				var n = y_(), r = V(n, !0), i = {};
				U(() => {
					J(r, W(t).name), i !== (i = W(t).id) && (n.value = (n.__value = i) ?? "");
				}), q(e, n);
			}), U((e) => J(o, e), [() => n()("全部项目", "All projects")]), q(e, i);
		},
		$$slots: { default: !0 }
	}), I(tt);
	var rt = H(tt, 2), it = B(rt, !0);
	og(H(it), {
		onchange: N,
		get value() {
			return W(v);
		},
		set value(e) {
			z(v, e, !0);
		},
		children: (e, t) => {
			var r = x_(), i = bn(r), a = V(i, !0);
			i.value = i.__value = "", X(H(i), 16, () => W(k), (e) => e, (e, t) => {
				var r = y_(), i = V(r, !0), a = {};
				U((e) => {
					J(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
				}, [() => Ns(n(), t)]), q(e, r);
			}), U((e) => J(a, e), [() => n()("全部标签", "All tags")]), q(e, r);
		},
		$$slots: { default: !0 }
	}), I(rt);
	var at = H(rt, 2), ot = V(at, !0);
	I(Je), I(Fe), I(Me);
	var st = H(Me, 2), ct = B(st), lt = B(ct), ut = (e) => {
		var t = S_(), r = V(t);
		U((e, n) => {
			Z(t, "aria-label", e), J(r, `${n ?? ""} ×`);
		}, [() => n()("清除工作台筛选", "Clear workbench filter"), () => d() === "due" ? n()("今日到期", "Due today") : d() === "urgent" ? n()("紧急待办", "Urgent tasks") : n()("今日完成", "Completed today")]), G("click", t, () => {
			d(""), N();
		}), q(e, t);
	};
	Y(lt, (e) => {
		d() && e(ut);
	});
	var dt = H(lt, 2), ft = (e) => {
		var t = S_(), r = V(t);
		U((e, n) => {
			Z(t, "aria-label", e), J(r, `${n ?? ""} ×`);
		}, [() => n()("清除项目筛选", "Clear project filter"), () => W(O)[p()] ?? n()("未知项目", "Unknown project")]), G("click", t, () => {
			p(""), N();
		}), q(e, t);
	};
	Y(dt, (e) => {
		p() && e(ft);
	});
	var pt = H(dt, 2), mt = B(pt);
	_o(mt);
	var ht = H(mt, 1, !0);
	I(pt);
	var gt = H(pt, 2);
	{
		let e = /* @__PURE__ */ L(() => n()("批量操作", "Bulk actions")), t = /* @__PURE__ */ L(() => !D.size);
		og(gt, {
			get "aria-label"() {
				return W(e);
			},
			get disabled() {
				return W(t);
			},
			onchange: pe,
			get value() {
				return W(b);
			},
			set value(e) {
				z(b, e, !0);
			},
			children: (e, t) => {
				var r = x_(), i = bn(r), a = V(i, !0);
				i.value = i.__value = "", X(H(i), 16, () => Km, (e) => e, (e, t) => {
					var r = y_(), i = V(r, !0), a = {};
					U((e) => {
						J(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
					}, [() => n()(`设为${As(n(), t)}`, `Set to ${As(n(), t)}`)]), q(e, r);
				}), U((e) => J(a, e), [() => n()("批量操作", "Bulk actions")]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var _t = H(gt, 2);
	{
		let e = /* @__PURE__ */ L(() => n()("排序", "Sort"));
		og(_t, {
			get "aria-label"() {
				return W(e);
			},
			onchange: () => z(w, 1),
			get value() {
				return W(y);
			},
			set value(e) {
				z(y, e, !0);
			},
			children: (e, t) => {
				var r = C_(), i = bn(r), a = V(i, !0);
				i.value = i.__value = "default";
				var o = H(i), s = V(o, !0);
				o.value = o.__value = "deadline";
				var c = H(o), l = V(c, !0);
				c.value = c.__value = "name";
				var u = H(c), d = V(u, !0);
				u.value = u.__value = "newest", U((e, t, n, r) => {
					J(a, e), J(s, t), J(l, n), J(d, r);
				}, [
					() => n()("排序", "Sort"),
					() => n()("截止时间", "Deadline"),
					() => n()("任务名称", "Task name"),
					() => n()("最近添加", "Newest first")
				]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var vt = H(_t, 2);
	{
		let e = /* @__PURE__ */ L(() => n()("分组", "Group"));
		og(vt, {
			get "aria-label"() {
				return W(e);
			},
			onchange: () => z(w, 1),
			get value() {
				return W(x);
			},
			set value(e) {
				z(x, e, !0);
			},
			children: (e, t) => {
				var r = w_(), i = bn(r), a = V(i, !0);
				i.value = i.__value = "priority";
				var o = H(i), s = V(o, !0);
				o.value = o.__value = "status";
				var c = H(o), l = V(c, !0);
				c.value = c.__value = "none", U((e, t, n) => {
					J(a, e), J(s, t), J(l, n);
				}, [
					() => n()("按优先级", "By priority"),
					() => n()("按状态", "By status"),
					() => n()("不分组", "No grouping")
				]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var yt = H(vt, 2), bt = B(yt), xt = B(bt);
	Nm(xt, {
		size: 19,
		"aria-hidden": "true"
	});
	var St = H(xt, 1, !0);
	I(bt);
	var Ct = H(bt, 2), wt = B(Ct);
	Dm(wt, {
		size: 17,
		"aria-hidden": "true"
	});
	var Tt = H(wt, 1, !0);
	I(Ct), I(yt), I(ct);
	var Et = H(ct, 2);
	let Dt;
	X(Et, 21, () => W(se).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = T_(), i = B(r), a = B(i);
		Ja(a, () => W(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var s = H(a), c = V(s, !0), l = V(H(s), !0);
		I(i);
		var u = H(i, 2);
		X(u, 21, () => W(t).tasks, (e) => e.id, (e, t) => {
			o(e, () => W(t));
		}), I(u), I(r), U((e) => {
			Z(r, "data-tone", W(t).id), Z(r, "aria-labelledby", "tl-group-" + W(t).id), Z(s, "id", "tl-group-" + W(t).id), J(c, W(t).title), J(l, e);
		}, [() => n()(`（${W(t).tasks.length} 项）`, `(${W(t).tasks.length})`)]), q(e, r);
	}, (e) => {
		var t = E_(), r = B(t);
		Nm(r, { "aria-hidden": "true" });
		var i = H(r), a = V(i, !0);
		Of(H(i), {
			variant: "link",
			onclick: ue,
			children: (e, t) => {
				ve();
				var r = ma();
				U((e) => J(r, e), [() => n()("清除筛选", "Clear filters")]), q(e, r);
			},
			$$slots: { default: !0 }
		}), I(t), U((e) => J(a, e), [() => n()("没有符合条件的任务", "No matching tasks")]), q(e, t);
	}), I(Et), Io(Et, (e) => te = e, () => te);
	var Ot = H(Et, 2), kt = B(Ot), At = V(kt, !0), jt = H(kt, 2), Mt = B(jt), Nt = V(Mt, !0), Pt = H(Mt, 2);
	c_(B(Pt), {
		size: 17,
		"aria-hidden": "true"
	}), I(Pt);
	var Ft = H(Pt, 2), It = V(Ft, !0), Lt = H(Ft, 2);
	Gh(B(Lt), {
		size: 17,
		"aria-hidden": "true"
	}), I(Lt);
	var Rt = H(Lt, 2);
	{
		let e = /* @__PURE__ */ L(() => n()("每页任务数", "Tasks per page"));
		og(Rt, {
			get "aria-label"() {
				return W(e);
			},
			onchange: () => P(1),
			get value() {
				return W(C);
			},
			set value(e) {
				z(C, e, !0);
			},
			children: (e, t) => {
				var r = ha();
				X(bn(r), 16, () => [
					20,
					50,
					100
				], (e) => e, (e, t) => {
					var r = y_(), i = V(r), a = {};
					U((e) => {
						J(i, `${t ?? ""} / ${e ?? ""}`), a !== (a = t) && (r.value = (r.__value = a) ?? "");
					}, [() => n()("页", "page")]), q(e, r);
				}), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	I(jt), I(Ot), I(st), I(je), I(ge), U((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x) => {
		J(xe, e), J(Se, t), J(Oe, n), Z(ke, "aria-label", r), Me.open = ne, J(Pe, `${i ?? ""} `), J(Re, a), J(Ve, o), J(qe, s), J(Qe, `${c ?? ""} `), J(et, l), J(nt, u), J(it, d), J(ot, f), Z(st, "aria-label", p), yo(mt, W(oe).length > 0 && W(ce) === W(oe).length), mt.indeterminate = W(ce) > 0 && W(ce) < W(oe).length, mt.disabled = !W(oe).length, J(ht, m), Z(yt, "aria-label", h), Z(bt, "aria-pressed", W(S) === "rows"), J(St, g), Z(Ct, "aria-pressed", W(S) === "cards"), J(Tt, _), Dt = Za(Et, 1, "tl-groups", null, Dt, { cards: W(S) === "cards" }), J(At, v), J(Nt, y), Z(Pt, "aria-label", b), Pt.disabled = W(A) <= 1, J(It, W(A)), Z(Lt, "aria-label", x), Lt.disabled = W(A) >= W(ae);
	}, [
		() => n()("任务清单", "Task list"),
		() => n()("管理所有任务，按优先级高效处理", "Manage and prioritize all your tasks"),
		() => n()("添加任务", "Add task"),
		() => n()("按优先级添加任务", "Add task by priority"),
		() => n()("筛选与分类", "Filter and group"),
		() => n()("优先级", "Priority"),
		() => n()("状态", "Status"),
		() => n()("截止时间", "Deadline"),
		() => n()("更多筛选", "More filters"),
		() => n()("任务状态", "Task status"),
		() => n()("关联项目", "Project"),
		() => n()("标签", "Tag"),
		() => n()("清除筛选", "Clear filters"),
		() => n()("任务列表", "Tasks"),
		() => n()("全选", "Select all"),
		() => n()("显示方式", "Display layout"),
		() => n()("列表", "List"),
		() => n()("卡片", "Cards"),
		() => W(T)?.(n()) ?? n()(`已选择 ${D.size} 项任务`, `${D.size} tasks selected`),
		() => n()(`共 ${W(ie).length} 项`, `${W(ie).length} total`),
		() => n()("上一页", "Previous page"),
		() => n()("下一页", "Next page")
	]), G("click", Ee, ({ currentTarget: e }) => t.createTask(e)), G("click", at, ue), G("change", mt, ({ currentTarget: e }) => fe(e.checked)), G("click", bt, () => z(S, "rows")), G("click", Ct, () => z(S, "cards")), G("click", Pt, () => P(W(A) - 1)), G("click", Lt, () => P(W(A) + 1)), q(e, ge);
	var zt = Ze(he);
	return a(), zt;
}
na(["change", "click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var k_ = {
	name: "circle-plus",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["path", { d: "M8 12h8" }],
		["path", { d: "M12 8v8" }]
	],
	aliases: ["plus-circle"]
};
k_.node;
var A_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function j_(e, t) {
	let n = /* @__PURE__ */ Yo(t, A_);
	us(e, Zo(() => n, { get icon() {
		return k_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var M_ = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
M_.node;
var N_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function P_(e, t) {
	let n = /* @__PURE__ */ Yo(t, N_);
	us(e, Zo(() => n, { get icon() {
		return M_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var F_ = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
F_.node;
var I_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function L_(e, t) {
	let n = /* @__PURE__ */ Yo(t, I_);
	us(e, Zo(() => n, { get icon() {
		return F_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var R_ = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
R_.node;
var z_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function B_(e, t) {
	let n = /* @__PURE__ */ Yo(t, z_);
	us(e, Zo(() => n, { get icon() {
		return R_;
	} }));
}
// src/tasks/TaskCreateForm.svelte
var V_ = /* @__PURE__ */ K("<div class=\"pw-task-calendar\"><button type=\"button\" class=\"wp-secondary-action\"> </button> <small> </small></div>"), H_ = /* @__PURE__ */ K("<button type=\"button\"> </button>"), U_ = /* @__PURE__ */ K("<li><span> </span><button type=\"button\"><!></button></li>"), W_ = /* @__PURE__ */ K("<ul class=\"pw-task-subtasks\"></ul>"), G_ = /* @__PURE__ */ K("<option> </option>"), K_ = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), q_ = /* @__PURE__ */ K("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span> <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span> </span> <textarea name=\"description\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend> </legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!> </span> <div><label><input type=\"radio\" name=\"priority\" value=\"high\"/><span> </span></label> <label><input type=\"radio\" name=\"priority\" value=\"normal\"/><span> </span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!> </span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span> </span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span> </span></label></div></div></fieldset> <div class=\"pw-task-schedule\"><label class=\"pw-task-field\"><span> </span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <label class=\"pw-task-field\"><span> </span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span> </span><select name=\"reminderMinutes\"><option> </option><option> </option><option> </option><option> </option><option> </option></select></label> <small> </small></div> <!> <div class=\"pw-task-field\"><label for=\"pw-task-tag\"> </label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\"> </label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" maxlength=\"80\"/><button type=\"button\"><!></button></div></div> <details class=\"pw-task-options\"><summary> <!></summary> <label class=\"pw-task-field\"><span> </span><select name=\"project\"><option> </option><!></select></label></details> <!></div> <footer><button type=\"button\"> </button> <button type=\"submit\"><!> </button></footer></form>");
function J_(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = /* @__PURE__ */ R(sn(zi(() => t.existing?.title ?? ""))), o = /* @__PURE__ */ R(sn(zi(() => t.existing?.description ?? ""))), s = /* @__PURE__ */ R(sn(zi(() => t.existing?.tags?.slice() ?? []))), c = /* @__PURE__ */ R(""), l = sn(zi(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), u = /* @__PURE__ */ R(""), d = /* @__PURE__ */ R(sn(zi(() => t.existing?.dueDate ?? ""))), f = /* @__PURE__ */ R(sn(zi(() => t.existing?.dueTime ?? ""))), p = /* @__PURE__ */ R(sn(zi(() => String(t.existing?.reminderMinutes ?? "")))), m = /* @__PURE__ */ L(() => t.existing?.dueDate === W(d) && t.existing?.dueTime === W(f) && String(t.existing?.reminderMinutes ?? "") === W(p)), h = /* @__PURE__ */ R(!1), g = /* @__PURE__ */ R(void 0);
	function _(e) {
		let t = e.trim();
		t && !W(s).includes(t) && W(s).push(t), z(c, "");
	}
	function v() {
		let e = W(u).trim();
		e && l.push({
			title: e,
			completed: !1
		}), z(u, "");
	}
	async function y(e) {
		if (e.preventDefault(), !W(a).trim() || W(h)) return;
		_(W(c)), v();
		let n = new FormData(e.currentTarget);
		z(h, !0), z(g, void 0);
		try {
			await t.save({
				title: W(a).trim(),
				project: String(n.get("project") ?? ""),
				priority: n.get("priority") === "high" ? "high" : "normal",
				urgent: n.get("urgent") === "yes",
				dueDate: W(d) || null,
				dueTime: W(d) && W(f) ? W(f) : void 0,
				reminderMinutes: W(d) && W(f) && W(p) !== "" ? Number(W(p)) : null,
				description: W(o).trim(),
				tags: [...W(s)],
				subtasks: l.map((e) => ({ ...e }))
			});
		} catch (e) {
			z(g, e, !0);
		} finally {
			z(h, !1);
		}
	}
	var b = q_(), x = B(b), S = B(x), C = B(S);
	j_(C, {
		size: 32,
		"aria-hidden": "true"
	});
	var w = H(C, 1, !0);
	I(S);
	var T = H(S, 2);
	P_(B(T), {
		size: 22,
		"aria-hidden": "true"
	}), I(T), I(x);
	var E = H(x, 2), ee = B(E), te = B(ee), ne = B(te);
	ve(), I(te);
	var D = H(te, 2);
	_o(D), Z(D, "maxlength", 200);
	var O = V(H(D, 2));
	I(ee);
	var k = H(ee, 2), re = B(k), ie = V(re, !0), ae = H(re, 2);
	jr(ae), Z(ae, "maxlength", 500);
	var A = V(H(ae, 2));
	I(k);
	var oe = H(k, 2), se = B(oe), ce = V(se, !0), le = H(se, 2), j = B(le), M = B(j);
	L_(M, {
		size: 18,
		"aria-hidden": "true"
	});
	var N = H(M, 1, !0);
	I(j);
	var ue = H(j, 2), P = B(ue), de = B(P);
	_o(de);
	var fe = V(H(de), !0);
	I(P);
	var pe = H(P, 2), F = B(pe);
	_o(F);
	var me = V(H(F), !0);
	I(pe), I(ue), I(le);
	var he = H(le, 2), ge = B(he), _e = B(ge);
	zm(_e, {
		size: 18,
		"aria-hidden": "true"
	});
	var ye = H(_e, 1, !0);
	I(ge);
	var be = H(ge, 2), xe = B(be), Se = B(xe);
	_o(Se);
	var Ce = V(H(Se), !0);
	I(xe);
	var we = H(xe, 2), Te = B(we);
	_o(Te);
	var Ee = V(H(Te), !0);
	I(we), I(be), I(he), I(oe);
	var De = H(oe, 2), Oe = B(De), ke = B(Oe), Ae = V(ke, !0), je = H(ke), Me = B(je);
	Ep(Me, {
		size: 18,
		"aria-hidden": "true"
	});
	var Ne = H(Me);
	_o(Ne), I(je), I(Oe);
	var Pe = H(Oe, 2), Fe = B(Pe), Ie = V(Fe, !0), Le = H(Fe);
	_o(Le), I(Pe);
	var Re = H(Pe, 2), ze = B(Re), Be = V(ze, !0), Ve = H(ze), He = B(Ve), Ue = V(He, !0);
	He.value = He.__value = "";
	var We = H(He), Ge = V(We, !0);
	We.value = We.__value = "0";
	var Ke = H(We), qe = V(Ke, !0);
	Ke.value = Ke.__value = "5";
	var Je = H(Ke), Ye = V(Je, !0);
	Je.value = Je.__value = "15";
	var Qe = H(Je), $e = V(Qe, !0);
	Qe.value = Qe.__value = "60", I(Ve), io(Ve), I(Re);
	var et = V(H(Re, 2), !0);
	I(De);
	var tt = H(De, 2), nt = (e) => {
		var r = V_(), i = B(r), a = V(i, !0), o = V(H(i, 2), !0);
		I(r), U((e, t) => {
			i.disabled = !W(m) || W(h), J(a, e), J(o, t);
		}, [() => n()("加入系统日历 (.ics)", "Add to system calendar (.ics)"), () => W(m) ? n()("导入日历后请确认通知已开启；改期不会自动同步。", "Confirm notifications are enabled after importing; rescheduling does not sync automatically.") : n()("请先保存时间和提醒设置，再从任务详情导出。", "Save time and reminder settings before exporting from task details.")]), G("click", i, () => Sh(t.existing)), q(e, r);
	};
	Y(tt, (e) => {
		t.existing?.dueAt != null && e(nt);
	});
	var rt = H(tt, 2), it = B(rt), at = V(it, !0), ot = H(it, 2), st = B(ot);
	B_(st, {
		size: 18,
		"aria-hidden": "true"
	});
	var ct = H(st, 2);
	_o(ct), I(ot);
	var lt = H(ot, 2), ut = B(lt);
	X(ut, 16, () => Ms, (e) => e, (e, t) => {
		var r = H_(), i = V(r, !0);
		U((e, t) => {
			Z(r, "aria-pressed", e), J(i, t);
		}, [() => W(s).includes(t), () => Ns(n(), t)]), G("click", r, () => {
			W(s).includes(t) ? z(s, W(s).filter((e) => e !== t), !0) : _(t);
		}), q(e, r);
	}), X(H(ut, 2), 16, () => W(s).filter((e) => !Ms.includes(e)), (e) => e, (e, t) => {
		var r = H_(), i = V(r);
		U((e) => {
			Z(r, "aria-label", e), J(i, `${t ?? ""} ×`);
		}, [() => n()("移除标签 ", "Remove tag ") + t]), G("click", r, () => z(s, W(s).filter((e) => e !== t), !0)), q(e, r);
	}), I(lt), I(rt);
	var dt = H(rt, 2), ft = B(dt), pt = V(ft, !0), mt = H(ft, 2), ht = (e) => {
		var t = W_();
		X(t, 21, () => l, Pa, (e, t, r) => {
			var i = U_(), a = B(i), o = V(a, !0), s = H(a);
			P_(B(s), {
				size: 16,
				"aria-hidden": "true"
			}), I(s), I(i), U((e) => {
				J(o, W(t).title), Z(s, "aria-label", e);
			}, [() => n()("移除子任务 ", "Remove subtask ") + W(t).title]), G("click", s, () => l.splice(r, 1)), q(e, i);
		}), I(t), q(e, t);
	};
	Y(mt, (e) => {
		l.length && e(ht);
	});
	var gt = H(mt, 2), _t = B(gt);
	_o(_t);
	var vt = H(_t);
	j_(B(vt), {
		size: 18,
		"aria-hidden": "true"
	}), I(vt), I(gt), I(dt);
	var yt = H(dt, 2), bt = B(yt), xt = B(bt);
	fm(H(xt), {
		size: 16,
		"aria-hidden": "true"
	}), I(bt);
	var St = H(bt, 2), Ct = B(St), wt = V(Ct, !0), Tt = H(Ct), Et = B(Tt), Dt = V(Et, !0);
	Et.value = Et.__value = "", X(H(Et), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = G_(), r = V(n, !0), i = {};
		U(() => {
			J(r, W(t).name), i !== (i = W(t).id) && (n.value = (n.__value = i) ?? "");
		}), q(e, n);
	}), I(Tt);
	var Ot;
	io(Tt), I(St), I(yt);
	var kt = H(yt, 2), At = (e) => {
		var t = K_(), r = V(t, !0);
		U((e) => J(r, e), [() => Rf(W(g), n())]), q(e, t);
	};
	Y(kt, (e) => {
		W(g) && e(At);
	}), I(E);
	var jt = H(E, 2), Mt = B(jt), Nt = V(Mt, !0), Pt = H(Mt, 2), Ft = B(Pt);
	lm(Ft, {
		size: 18,
		"aria-hidden": "true"
	});
	var It = H(Ft, 1, !0);
	I(Pt), I(jt), I(b), U((e, n, r, i, s, c, l, u, p, m, g, _, v, y, b, x, S, C, E, ee, te, k, re, oe, se, le, j, M, ue, P, pe, he, ge) => {
		J(w, e), Z(T, "aria-label", n), J(ne, `${r ?? ""} `), Z(D, "placeholder", i), J(O, `${W(a).length ?? ""}/200`), J(ie, s), Z(ae, "placeholder", c), J(A, `${W(o).length ?? ""}/500`), J(ce, l), J(N, u), yo(de, (t.existing ?? t.defaults)?.priority === "high"), J(fe, p), yo(F, (t.existing ?? t.defaults)?.priority !== "high"), J(me, m), J(ye, g), yo(Se, (t.existing ?? t.defaults)?.urgent === !0), J(Ce, _), yo(Te, (t.existing ?? t.defaults)?.urgent !== !0), J(Ee, v), J(Ae, y), J(Ie, b), Le.disabled = !W(d), J(Be, x), Ve.disabled = !W(d) || !W(f), J(Ue, S), J(Ge, C), J(qe, E), J(Ye, ee), J($e, te), J(et, k), J(at, re), Z(ct, "placeholder", oe), J(pt, se), Z(_t, "placeholder", le), Z(vt, "aria-label", j), vt.disabled = M, J(xt, `${ue ?? ""} `), J(wt, P), J(Dt, pe), Ot !== (Ot = t.existing?.project ?? "") && (Tt.value = (Tt.__value = Ot) ?? "", ro(Tt, Ot)), Mt.disabled = W(h), J(Nt, he), Pt.disabled = W(h), J(It, ge);
	}, [
		() => t.existing ? n()("编辑任务", "Edit task") : n()("添加任务", "Add task"),
		() => n()("关闭", "Close"),
		() => n()("任务标题", "Task title"),
		() => n()("请输入任务标题…", "Enter task title…"),
		() => n()("任务描述", "Description"),
		() => n()("请输入任务描述（可选）…", "Enter description (optional)…"),
		() => n()("重要性与紧急性", "Importance and urgency"),
		() => n()("重要性", "Importance"),
		() => n()("高", "High"),
		() => n()("普通", "Normal"),
		() => n()("紧急程度", "Urgency"),
		() => n()("紧急", "Urgent"),
		() => n()("不紧急", "Not urgent"),
		() => n()("截止日期", "Due date"),
		() => n()("截止时间（可选）", "Due time (optional)"),
		() => n()("任务提醒", "Reminder"),
		() => n()("不提醒", "No reminder"),
		() => n()("到点", "At due time"),
		() => n()("提前 5 分钟", "5 minutes before"),
		() => n()("提前 15 分钟", "15 minutes before"),
		() => n()("提前 1 小时", "1 hour before"),
		() => W(d) && W(f) ? n()(`按工作台时区 ${xh(t.utcOffsetMinutes)} 提醒`, `Reminder in workspace timezone ${xh(t.utcOffsetMinutes)}`) : n()("填写日期和时间后可设置定时提醒", "Set a reminder after entering a date and time"),
		() => n()("任务标签", "Task tags"),
		() => n()("添加标签…", "Add tag…"),
		() => n()("任务清单（子任务）", "Subtasks"),
		() => n()("添加子任务…", "Add subtask…"),
		() => n()("添加子任务", "Add subtask"),
		() => !W(u).trim(),
		() => n()("更多选项", "More options"),
		() => n()("关联项目", "Project"),
		() => n()("无关联项目", "No project"),
		() => n()("取消", "Cancel"),
		() => n()("保存任务", "Save task")
	]), ta("submit", b, y), G("click", T, function(...e) {
		t.close?.apply(this, e);
	}), Oo(D, () => W(a), (e) => z(a, e)), Oo(ae, () => W(o), (e) => z(o, e)), Oo(Ne, () => W(d), (e) => z(d, e)), Oo(Le, () => W(f), (e) => z(f, e)), ao(Ve, () => W(p), (e) => z(p, e)), G("keydown", ct, (e) => {
		e.key === "Enter" && (e.preventDefault(), _(W(c)));
	}), Oo(ct, () => W(c), (e) => z(c, e)), G("keydown", _t, (e) => {
		e.key === "Enter" && (e.preventDefault(), v());
	}), Oo(_t, () => W(u), (e) => z(u, e)), G("click", vt, v), G("click", Mt, function(...e) {
		t.close?.apply(this, e);
	}), q(e, b), Ze(), i();
}
na(["click", "keydown"]);
// src/tasks/DueReminderDialog.svelte
var Y_ = /* @__PURE__ */ K("<li><p><strong> </strong><time> </time></p> <div class=\"pw-reminder-actions\"><!> <!></div></li>"), X_ = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), Z_ = /* @__PURE__ */ K("<dialog class=\"pw-dialog pw-due-dialog\" aria-labelledby=\"pw-due-dialog-title\"><header class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <h2 id=\"pw-due-dialog-title\"> </h2></header> <ul class=\"pw-due-dialog-list\"></ul> <!> <footer><!></footer></dialog>");
function Q_(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = /* @__PURE__ */ R(void 0), o = /* @__PURE__ */ new Set(), s = new Xg(), c = /* @__PURE__ */ L(() => t.dueTasks.filter((e) => s.has(ph(e))));
	cr(() => {
		let e = W(a), n = t.openedAt, r = t.dueTasks;
		if (!e || n === void 0 || (e.open && !W(c).length && e.close(), document.hidden || !document.hasFocus()) || !e.open && document.querySelector("dialog[open], :popover-open, :is(input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])):focus")) return;
		let i = r.filter((e) => e.dueAt > n && !o.has(ph(e)));
		if (i.length) {
			e.open || s.clear();
			for (let e of i) {
				let t = ph(e);
				o.add(t), s.add(t);
			}
			e.open || e.showModal();
		}
	});
	var l = Z_(), u = B(l), d = B(u);
	np(B(d), {
		size: 22,
		"aria-hidden": "true"
	}), I(d);
	var f = V(H(d, 2), !0);
	I(u);
	var p = H(u, 2);
	X(p, 21, () => W(c), (e) => ph(e), (e, r) => {
		var i = Y_(), o = B(i), s = B(o), c = V(s, !0), l = H(s), u = V(l, !0);
		I(o);
		var d = H(o, 2), f = B(d);
		{
			let e = /* @__PURE__ */ L(() => n()(`查看任务：${W(r).title}`, `View task: ${W(r).title}`));
			Of(f, {
				variant: "outline",
				get "aria-label"() {
					return W(e);
				},
				onclick: () => {
					W(a)?.close(), t.view(W(r));
				},
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("查看任务", "View task")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var p = H(f, 2);
		{
			let e = /* @__PURE__ */ L(() => n()(`确认提醒：${W(r).title}`, `Acknowledge: ${W(r).title}`));
			Of(p, {
				get disabled() {
					return t.acknowledging;
				},
				get "aria-label"() {
					return W(e);
				},
				onclick: () => t.acknowledge(W(r)),
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("知道了", "Got it")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		I(d), I(i), U(() => {
			J(c, W(r).title), Z(l, "datetime", `${W(r).dueDate}T${W(r).dueTime}`), J(u, W(r).dueTime);
		}), q(e, i);
	}), I(p);
	var m = H(p, 2), h = (e) => {
		var r = X_(), i = V(r, !0);
		U((e) => J(i, e), [() => t.error(n())]), q(e, r);
	};
	Y(m, (e) => {
		t.error && e(h);
	});
	var g = H(m, 2);
	Of(B(g), {
		variant: "ghost",
		onclick: () => W(a)?.close(),
		children: (e, t) => {
			ve();
			var r = ma();
			U((e) => J(r, e), [() => n()("稍后处理", "Later")]), q(e, r);
		},
		$$slots: { default: !0 }
	}), I(g), I(l), Io(l, (e) => z(a, e), () => W(a)), U((e) => J(f, e), [() => n()("任务时间到了", "Tasks due now")]), q(e, l), Ze(), i();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock-3.svelte
var $_ = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6h4" }]]
};
$_.node;
var e1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function t1(e, t) {
	let n = /* @__PURE__ */ Yo(t, e1);
	us(e, Zo(() => n, { get icon() {
		return $_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/map-pin.svelte
var n1 = {
	name: "map-pin",
	size: 24,
	node: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", {
		cx: "12",
		cy: "10",
		r: "3"
	}]]
};
n1.node;
var r1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function i1(e, t) {
	let n = /* @__PURE__ */ Yo(t, r1);
	us(e, Zo(() => n, { get icon() {
		return n1;
	} }));
}
// src/calendar/CalendarSchedule.svelte
var a1 = /* @__PURE__ */ K("<button type=\"button\"> </button>"), o1 = /* @__PURE__ */ K("<button class=\"cs-create\" type=\"button\"><!> </button>"), s1 = /* @__PURE__ */ K("<span> </span>"), c1 = /* @__PURE__ */ K("<span class=\"cs-event-chip\"> </span>"), l1 = /* @__PURE__ */ K("<button type=\"button\"><span class=\"cs-day-number\"> </span> <span class=\"cs-cell-events\"></span></button>"), u1 = /* @__PURE__ */ K("<div class=\"cs-calendar\"><div class=\"cs-weekdays\"></div> <div class=\"cs-grid\"></div></div>"), d1 = /* @__PURE__ */ K("<button type=\"button\"><small> </small><strong> </strong> <span> </span></button>"), f1 = /* @__PURE__ */ K("<div></div>"), p1 = /* @__PURE__ */ K("<!> ", 1), m1 = /* @__PURE__ */ K("<small class=\"cs-participants\"> </small>"), h1 = /* @__PURE__ */ K("<li><time> <!></time><div><strong> </strong><span><!><em> </em></span><!></div></li>"), g1 = /* @__PURE__ */ K("<li class=\"cs-empty\"> </li>"), _1 = /* @__PURE__ */ K("<div class=\"cs-tools\"><div class=\"cs-period\"><button type=\"button\"><!></button> <strong> </strong> <button type=\"button\"><!></button> <button class=\"cs-today\" type=\"button\"> </button></div> <div class=\"cs-controls\"><div class=\"cs-view-switch\" role=\"group\"></div> <!></div></div> <!> <section class=\"cs-selected\" aria-labelledby=\"cs-selected-title\"><div class=\"cs-section-head\"><h2 id=\"cs-selected-title\"> </h2><a href=\"#schedule\"> <!></a></div> <ul class=\"cs-day-list\"></ul></section>", 1), v1 = /* @__PURE__ */ K("<small> </small>"), y1 = /* @__PURE__ */ K("<li tabindex=\"-1\"><time> <br/><strong> </strong><!></time><i aria-hidden=\"true\"></i><div><strong> </strong><span> <!></span><!></div><em> </em></li>"), b1 = /* @__PURE__ */ K("<section class=\"cs-timeline-group\"><h3> </h3> <ul class=\"cs-timeline\"></ul></section>"), x1 = /* @__PURE__ */ K("<div class=\"cs-timeline-groups\"></div>"), S1 = /* @__PURE__ */ K("<p class=\"cs-empty\"> </p>"), C1 = /* @__PURE__ */ K("<div class=\"cs-schedule\" id=\"schedule\"><div class=\"cs-scope-tabs\" role=\"group\"></div> <!></div>"), w1 = /* @__PURE__ */ K("<section class=\"cs-panel\"><!></section>");
function T1(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(Es, "$language", i), [i, a] = Ko(), o = {
		"zh-CN": [
			"一",
			"二",
			"三",
			"四",
			"五",
			"六",
			"日"
		],
		en: [
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat",
			"Sun"
		]
	}, s = /* @__PURE__ */ L(() => [
		{
			id: "month",
			label: n()("月", "Month")
		},
		{
			id: "week",
			label: n()("周", "Week")
		},
		{
			id: "day",
			label: n()("日", "Day")
		}
	]), c = /* @__PURE__ */ L(() => ({
		all: n()("全部", "All"),
		mine: n()("我的日程", "My schedule"),
		team: n()("团队日程", "Team schedule"),
		shared: n()("共享日程", "Shared schedule")
	})), l = /* @__PURE__ */ L(() => ({
		today: n()("今天", "Today"),
		upcoming: n()("即将开始", "Upcoming"),
		ended: n()("已结束", "Ended")
	})), u = [
		"all",
		"mine",
		"team",
		"shared"
	], d = /* @__PURE__ */ L(() => o[r() === "zh-CN" ? "zh-CN" : "en"]), f = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "long"
	})), p = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric",
		weekday: "long"
	})), m = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "short",
		day: "numeric"
	})), h = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		timeStyle: "short",
		timeZone: "UTC"
	})), g = /* @__PURE__ */ L(() => new Intl.NumberFormat(r())), _ = /* @__PURE__ */ R("month"), v = /* @__PURE__ */ R("all"), y = /* @__PURE__ */ R(sn(zi(() => t.today))), b = /* @__PURE__ */ R(sn(/* @__PURE__ */ new Date()));
	cr(() => {
		let e = setInterval(() => z(b, /* @__PURE__ */ new Date(), !0), 3e4);
		return () => clearInterval(e);
	});
	let x = /* @__PURE__ */ L(() => S(W(y)));
	function S(e) {
		return /* @__PURE__ */ new Date(`${e}T12:00:00`);
	}
	let C = Jm;
	function w(e) {
		return W(A).filter((t) => t.date === e).sort((e, t) => e.time.localeCompare(t.time));
	}
	function T(e, t) {
		return Array.from({ length: t }, (t, n) => C(e, n));
	}
	function E(e) {
		return e.scope ?? "mine";
	}
	function ee(e) {
		let n = W(b).toTimeString().slice(0, 5);
		return e.date > t.today || e.date === t.today && e.time > n ? "upcoming" : e.date === t.today && e.endTime && e.endTime > n ? "active" : "ended";
	}
	function te(e) {
		let t = ee(e);
		return t === "upcoming" ? n()("待开始", "Upcoming") : t === "active" ? n()("进行中", "In progress") : n()("已结束", "Ended");
	}
	function ne(e) {
		return e === t.today ? n()("今天", "Today") : W(m).format(S(e));
	}
	function D(e) {
		let t = /* @__PURE__ */ new Date(`2000-01-01T${e}Z`);
		return Number.isNaN(t.getTime()) ? e : W(h).format(t);
	}
	function O(e, t) {
		let r = W(p).format(S(e)), i = W(g).format(t);
		return n()(`${r}，${i} 项日程`, `${r}, ${i} ${t === 1 ? "event" : "events"}`);
	}
	function k(e) {
		z(y, e, !0);
	}
	function re(e) {
		if (W(_) !== "month") {
			k(C(W(y), e * (W(_) === "week" ? 7 : 1)));
			return;
		}
		let t = new Date(W(x).getFullYear(), W(x).getMonth() + e, 1, 12), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
		t.setDate(Math.min(n, W(x).getDate())), k(qm(t));
	}
	function ie() {
		k(t.today);
	}
	function ae(e) {
		let t = S(e);
		return t.setDate(t.getDate() - (t.getDay() + 6) % 7), qm(t);
	}
	let A = /* @__PURE__ */ L(() => t.appointments.filter((e) => W(v) === "all" || E(e) === W(v)).filter((e) => {
		let n = t.query.trim().toLowerCase();
		return !n || [
			e.title,
			e.location,
			e.date,
			e.time
		].some((e) => e?.toLowerCase().includes(n)) || e.participants?.some((e) => e.toLowerCase().includes(n));
	})), oe = /* @__PURE__ */ L(() => {
		let e = (new Date(W(x).getFullYear(), W(x).getMonth(), 1, 12).getDay() + 6) % 7, t = e + new Date(W(x).getFullYear(), W(x).getMonth() + 1, 0).getDate() > 35 ? 42 : 35;
		return Array.from({ length: t }, (t, n) => {
			let r = new Date(W(x).getFullYear(), W(x).getMonth(), n - e + 1, 12);
			return {
				date: qm(r),
				day: r.getDate(),
				current: r.getMonth() === W(x).getMonth()
			};
		});
	}), se = /* @__PURE__ */ L(() => T(ae(W(y)), 7)), ce = /* @__PURE__ */ L(() => t.calendar && W(_) === "month" ? W(f).format(W(x)) : W(p).format(S(W(y)))), le = /* @__PURE__ */ L(() => w(W(y))), j = /* @__PURE__ */ L(() => {
		let e = [...W(A).filter((e) => e.date === t.today)].sort((e, t) => {
			let n = ee(e) !== "ended";
			return n === (ee(t) !== "ended") ? n ? e.time.localeCompare(t.time) : t.time.localeCompare(e.time) : n ? -1 : 1;
		}), n = [...W(A)].filter((e) => e.date > t.today).sort((e, t) => `${e.date}${e.time}`.localeCompare(`${t.date}${t.time}`)), r = [...W(A)].filter((e) => e.date < t.today).sort((e, t) => `${t.date}${t.time}`.localeCompare(`${e.date}${e.time}`));
		return [
			{
				id: "today",
				items: e
			},
			{
				id: "upcoming",
				items: n
			},
			{
				id: "ended",
				items: r
			}
		].filter((e) => e.items.length);
	});
	var M = w1(), N = B(M), ue = (e) => {
		var r = _1(), i = bn(r), a = B(i), o = B(a);
		c_(B(o), {
			size: 18,
			"aria-hidden": "true"
		}), I(o);
		var c = H(o, 2), l = V(c, !0), u = H(c, 2);
		Gh(B(u), {
			size: 18,
			"aria-hidden": "true"
		}), I(u);
		var f = H(u, 2), m = V(f, !0);
		I(a);
		var h = H(a, 2), v = B(h);
		X(v, 21, () => W(s), (e) => e.id, (e, t) => {
			var n = a1(), r = V(n, !0);
			U(() => {
				Z(n, "aria-pressed", W(_) === W(t).id), J(r, W(t).label);
			}), G("click", n, () => z(_, W(t).id, !0)), q(e, n);
		}), I(v);
		var b = H(v, 2), x = (e) => {
			var r = o1(), i = B(r);
			qp(i, {
				size: 16,
				"aria-hidden": "true"
			});
			var a = H(i, 1, !0);
			I(r), U((e) => J(a, e), [() => n()("新建日程", "New event")]), G("click", r, () => t.create?.(W(y))), q(e, r);
		};
		Y(b, (e) => {
			t.create && e(x);
		}), I(h), I(i);
		var C = H(i, 2), T = (e) => {
			var n = u1(), r = B(n);
			X(r, 21, () => W(d), Pa, (e, t) => {
				var n = s1(), r = V(n, !0);
				U(() => J(r, W(t))), q(e, n);
			}), I(r);
			var i = H(r, 2);
			X(i, 21, () => W(oe), (e) => e.date, (e, n) => {
				let r = /* @__PURE__ */ L(() => w(W(n).date));
				var i = l1();
				let a;
				var o = B(i), s = V(o, !0), c = H(o, 2);
				X(c, 21, () => W(r), (e) => e.id, (e, t) => {
					var n = c1(), r = V(n);
					U((e, i) => {
						Z(n, "data-tone", e), Z(n, "title", W(t).title), J(r, `${i ?? ""} ${W(t).title ?? ""}`);
					}, [() => E(W(t)), () => D(W(t).time)]), q(e, n);
				}), I(c), I(i), U((e, r) => {
					Z(i, "aria-label", e), Z(i, "aria-pressed", W(y) === W(n).date), a = Za(i, 1, "cs-cell", null, a, {
						adjacent: !W(n).current,
						selected: W(y) === W(n).date,
						current: t.today === W(n).date
					}), J(s, r);
				}, [() => O(W(n).date, W(r).length), () => W(g).format(W(n).day)]), G("click", i, () => k(W(n).date)), q(e, i);
			}), I(i), I(n), U(() => Z(n, "aria-label", W(ce))), q(e, n);
		}, ee = (e) => {
			let r = /* @__PURE__ */ L(() => W(_) === "week" ? W(se) : [W(y)]);
			var i = f1();
			let a;
			X(i, 20, () => W(r), (e) => e, (e, r) => {
				let i = /* @__PURE__ */ L(() => w(r).length), a = /* @__PURE__ */ L(() => W(g).format(W(i)));
				var o = d1();
				let s;
				var c = B(o), l = V(c, !0), u = H(c), f = V(u, !0), p = V(H(u, 2), !0);
				I(o), U((e, n, i, a) => {
					Z(o, "aria-label", e), Z(o, "aria-pressed", r === W(y)), s = Za(o, 1, "", null, s, {
						selected: r === W(y),
						current: r === t.today
					}), J(l, n), J(f, i), J(p, a);
				}, [
					() => O(r, W(i)),
					() => W(d)[(S(r).getDay() + 6) % 7],
					() => r.slice(8),
					() => n()(`${W(a)} 项`, `${W(a)} ${W(i) === 1 ? "event" : "events"}`)
				]), G("click", o, () => k(r)), q(e, o);
			}), I(i), U(() => a = Za(i, 1, "cs-range-grid", null, a, { single: W(_) === "day" })), q(e, i);
		};
		Y(C, (e) => {
			W(_) === "month" ? e(T) : e(ee, -1);
		});
		var ne = H(C, 2), ae = B(ne), A = B(ae), j = V(A), M = H(A), N = B(M);
		em(H(N), {
			size: 14,
			"aria-hidden": "true"
		}), I(M), I(ae);
		var ue = H(ae, 2);
		X(ue, 21, () => W(le), (e) => e.id, (e, t) => {
			var r = h1(), i = B(r), a = B(i, !0), o = H(a), s = (e) => {
				var n = ma();
				U((e) => J(n, `–${e ?? ""}`), [() => D(W(t).endTime)]), q(e, n);
			};
			Y(o, (e) => {
				W(t).endTime && e(s);
			}), I(i);
			var c = H(i), l = B(c), u = V(l, !0), d = H(l), f = B(d), p = (e) => {
				var n = p1(), r = bn(n);
				i1(r, {
					size: 14,
					"aria-hidden": "true"
				});
				var i = H(r, 1, !0);
				U(() => J(i, W(t).location)), q(e, n);
			};
			Y(f, (e) => {
				W(t).location && e(p);
			});
			var m = V(H(f), !0);
			I(d);
			var h = H(d), g = (e) => {
				var r = m1(), i = V(r);
				U((e, t) => J(i, `${e ?? ""}${t ?? ""}`), [() => n()("参与人：", "Participants: "), () => W(t).participants.join("、")]), q(e, r);
			};
			Y(h, (e) => {
				W(t).participants?.length && e(g);
			}), I(c), I(r), U((e, n, o) => {
				Z(r, "data-tone", e), Z(i, "datetime", `${W(t).date}T${W(t).time}`), J(a, n), J(u, W(t).title), J(m, o);
			}, [
				() => E(W(t)),
				() => D(W(t).time),
				() => te(W(t))
			]), q(e, r);
		}, (e) => {
			var t = g1(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("这一天暂无日程", "No events on this day")]), q(e, t);
		}), I(ue), I(ne), U((e, t, n, r, i, a, s) => {
			Z(o, "aria-label", e), J(l, W(ce)), Z(u, "aria-label", t), J(m, n), Z(v, "aria-label", r), J(j, `${i ?? ""} · ${a ?? ""}`), J(N, `${s ?? ""} `);
		}, [
			() => n()("上一个时段", "Previous period"),
			() => n()("下一个时段", "Next period"),
			() => n()("今天", "Today"),
			() => n()("日历视图", "Calendar view"),
			() => W(y) === t.today ? n()("今日日程", "Today's schedule") : n()("当天日程", "Daily schedule"),
			() => W(p).format(S(W(y))),
			() => n()("全部", "All events")
		]), G("click", o, () => re(-1)), G("click", u, () => re(1)), G("click", f, ie), q(e, r);
	}, P = (e) => {
		var t = C1(), r = B(t);
		X(r, 20, () => u, (e) => e, (e, t) => {
			var n = a1(), r = V(n, !0);
			U(() => {
				Z(n, "aria-pressed", W(v) === t), J(r, W(c)[t]);
			}), G("click", n, () => z(v, t, !0)), q(e, n);
		}), I(r);
		var i = H(r, 2), a = (e) => {
			var t = x1();
			X(t, 23, () => W(j), (e) => e.id, (e, t, r) => {
				var i = b1(), a = B(i), o = V(a, !0), s = H(a, 2);
				X(s, 21, () => W(t).items, (e) => e.id, (e, t) => {
					var r = y1(), i = B(r), a = B(i, !0), o = H(a, 2), s = V(o, !0), l = H(o), u = (e) => {
						var n = v1(), r = V(n);
						U((e) => J(r, `–${e ?? ""}`), [() => D(W(t).endTime)]), q(e, n);
					};
					Y(l, (e) => {
						W(t).endTime && e(u);
					}), I(i);
					var d = H(i, 2), f = B(d), p = V(f, !0), m = H(f), h = B(m, !0), g = H(h), _ = (e) => {
						var n = ma();
						U(() => J(n, `· ${W(t).location ?? ""}`)), q(e, n);
					};
					Y(g, (e) => {
						W(t).location && e(_);
					}), I(m);
					var v = H(m), y = (e) => {
						var r = m1(), i = V(r);
						U((e, t) => J(i, `${e ?? ""}${t ?? ""}`), [() => n()("参与人：", "Participants: "), () => W(t).participants.join("、")]), q(e, r);
					};
					Y(v, (e) => {
						W(t).participants?.length && e(y);
					}), I(d);
					var b = V(H(d), !0);
					I(r), U((e, n, o, c, l) => {
						Z(r, "id", "pw-item-" + W(t).id), Z(r, "data-tone", e), Z(i, "datetime", `${W(t).date}T${W(t).time}`), J(a, n), J(s, o), J(p, W(t).title), J(h, c), J(b, l);
					}, [
						() => E(W(t)),
						() => ne(W(t).date),
						() => D(W(t).time),
						() => W(c)[E(W(t))] ?? W(c).mine,
						() => te(W(t))
					]), q(e, r);
				}), I(s), I(i), U(() => {
					Z(i, "aria-labelledby", "cs-group-" + W(r)), Z(a, "id", "cs-group-" + W(r)), J(o, W(l)[W(t).id]);
				}), q(e, i);
			}), I(t), q(e, t);
		}, o = (e) => {
			var t = S1(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("暂无匹配的日程", "No matching events")]), q(e, t);
		};
		Y(i, (e) => {
			W(j).length ? e(a) : e(o, -1);
		}), I(t), U((e) => Z(r, "aria-label", e), [() => n()("日程范围", "Schedule scope")]), q(e, t);
	};
	Y(N, (e) => {
		t.calendar ? e(ue) : e(P, -1);
	}), I(M), U((e) => Z(M, "aria-label", e), [() => t.calendar ? n()("日历", "Calendar") : n()("日程安排", "Schedule")]), q(e, M), Ze(), a();
}
na(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-kanban.svelte
var E1 = {
	name: "folder-kanban",
	size: 24,
	node: [
		["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }],
		["path", { d: "M8 10v4" }],
		["path", { d: "M12 10v2" }],
		["path", { d: "M16 10v6" }]
	]
};
E1.node;
var D1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function O1(e, t) {
	let n = /* @__PURE__ */ Yo(t, D1);
	us(e, Zo(() => n, { get icon() {
		return E1;
	} }));
}
// src/projects/ProjectBoard.svelte
var k1 = /* @__PURE__ */ K("<time> </time>"), A1 = /* @__PURE__ */ K("<span> </span>"), j1 = /* @__PURE__ */ K("<article class=\"project-card\" tabindex=\"-1\"><div class=\"project-card-title\"><h3> </h3><span> </span></div> <progress max=\"100\"></progress> <p> </p> <footer><span> </span><!></footer> <a class=\"project-task-link\"> </a></article>"), M1 = /* @__PURE__ */ K("<p class=\"project-empty\"> </p>"), N1 = /* @__PURE__ */ K("<section><header><h2><!> </h2><span> </span></header> <div class=\"project-cards\"></div></section>"), P1 = /* @__PURE__ */ K("<div class=\"project-columns\"></div>"), F1 = /* @__PURE__ */ K("<span class=\"project-no-date\"> </span>"), I1 = /* @__PURE__ */ K("<article class=\"project-list-row\" role=\"listitem\" tabindex=\"-1\"><span class=\"project-list-icon\"><!></span> <div><h2> </h2><p> </p></div> <progress max=\"100\"></progress> <strong> </strong> <!> <a class=\"project-task-link\"> </a></article>"), L1 = /* @__PURE__ */ K("<div class=\"project-list\" role=\"list\"></div>"), R1 = /* @__PURE__ */ K("<section class=\"project-board\"><div class=\"project-toolbar\"><div class=\"ws-segmented\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div> <button type=\"button\" class=\"project-create\"><!> </button></div> <!></section>");
function z1(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(Es, "$language", i), [i, a] = Ko(), o = /* @__PURE__ */ R("board"), s = /* @__PURE__ */ L(() => t.query.trim().toLowerCase()), c = /* @__PURE__ */ L(() => W(s) ? t.projects.filter((e) => `${e.name} ${e.detail}`.toLowerCase().includes(W(s))) : t.projects), l = /* @__PURE__ */ L(() => {
		let e = {
			active: [],
			done: [],
			overdue: []
		};
		for (let n of W(c)) {
			let r = Ym(t.tasks, n.id);
			e[r.total > 0 && r.complete === r.total ? "done" : n.dueDate && n.dueDate < t.today ? "overdue" : "active"].push(n);
		}
		return e;
	}), u = /* @__PURE__ */ L(() => [
		{
			id: "active",
			label: n()("进行中", "In progress"),
			tone: "active",
			icon: t1
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			tone: "done",
			icon: Hh
		},
		{
			id: "overdue",
			label: n()("延期", "Overdue"),
			tone: "overdue",
			icon: Ep
		}
	]), d = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), f = /* @__PURE__ */ L(() => new Intl.NumberFormat(r())), p = /* @__PURE__ */ L(() => new Intl.NumberFormat(r(), { style: "percent" }));
	function m(e) {
		return e ? W(d).format(/* @__PURE__ */ new Date(e + "T12:00")) : n()("未设置截止日期", "No due date");
	}
	function h(e) {
		return Ym(t.tasks, e.id);
	}
	var g = R1(), _ = B(g), v = B(_), y = B(v), b = B(y);
	Dm(b, {
		size: 17,
		"aria-hidden": "true"
	});
	var x = H(b, 1, !0);
	I(y);
	var S = H(y, 2), C = B(S);
	Nm(C, {
		size: 17,
		"aria-hidden": "true"
	});
	var w = H(C, 1, !0);
	I(S), I(v);
	var T = H(v, 2), E = B(T);
	O1(E, {
		size: 17,
		"aria-hidden": "true"
	});
	var ee = H(E, 1, !0);
	I(T), I(_);
	var te = H(_, 2), ne = (e) => {
		var t = P1();
		X(t, 21, () => W(u), (e) => e.id, (e, t) => {
			var r = N1(), i = B(r), a = B(i), o = B(a);
			Ja(o, () => W(t).icon, (e, t) => {
				t(e, {
					size: 19,
					"aria-hidden": "true"
				});
			});
			var s = H(o, 1, !0);
			I(a);
			var c = V(H(a), !0);
			I(i);
			var u = H(i, 2);
			X(u, 21, () => W(l)[W(t).id], (e) => e.id, (e, t) => {
				let r = /* @__PURE__ */ L(() => h(W(t)));
				var i = j1(), a = B(i), o = B(a), s = V(o, !0), c = V(H(o), !0);
				I(a);
				var l = H(a, 2), u = H(l, 2), d = V(u, !0), g = H(u, 2), _ = B(g), v = V(_), y = H(_), b = (e) => {
					var n = k1(), r = V(n, !0);
					U((e) => {
						Z(n, "datetime", W(t).dueDate), J(r, e);
					}, [() => m(W(t).dueDate)]), q(e, n);
				}, x = (e) => {
					var t = A1(), n = V(t, !0);
					U((e) => J(n, e), [() => m()]), q(e, t);
				};
				Y(y, (e) => {
					W(t).dueDate ? e(b) : e(x, -1);
				}), I(g);
				var S = H(g, 2), C = V(S, !0);
				I(i), U((e, n, a, o, u, f, p, m, h) => {
					Z(i, "id", "pw-item-" + W(t).id), J(s, W(t).name), J(c, e), vo(l, W(r).percent), Z(l, "aria-label", n), J(d, a), J(v, `${o ?? ""}/${u ?? ""} ${f ?? ""}`), Z(S, "href", p), Z(S, "aria-label", m), J(C, h);
				}, [
					() => W(p).format(W(r).percent / 100),
					() => n()(`${W(t).name}完成度`, `Progress for ${W(t).name}`),
					() => W(t).detail || n()("暂无项目描述", "No project description"),
					() => W(f).format(W(r).complete),
					() => W(f).format(W(r).total),
					() => n()("项任务完成", W(r).total === 1 ? "task complete" : "tasks complete"),
					() => "#tasks?project=" + encodeURIComponent(W(t).id),
					() => n()(`查看${W(t).name}的任务`, `View tasks for ${W(t).name}`),
					() => n()("查看任务", "View tasks")
				]), q(e, i);
			}, (e) => {
				var t = M1(), r = V(t, !0);
				U((e) => J(r, e), [() => n()("暂无项目", "No projects")]), q(e, t);
			}), I(u), I(r), U((e) => {
				Za(r, 1, "project-column project-column-" + W(t).tone), Z(r, "aria-labelledby", "project-" + W(t).id), Z(a, "id", "project-" + W(t).id), J(s, W(t).label), J(c, e);
			}, [() => W(f).format(W(l)[W(t).id].length)]), q(e, r);
		}), I(t), q(e, t);
	}, D = (e) => {
		var t = L1();
		X(t, 21, () => W(c), (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ L(() => h(W(t)));
			var i = I1(), a = B(i);
			O1(B(a), {
				size: 19,
				"aria-hidden": "true"
			}), I(a);
			var o = H(a, 2), s = B(o), c = V(s, !0), l = V(H(s), !0);
			I(o);
			var u = H(o, 2), d = H(u, 2), f = V(d, !0), g = H(d, 2), _ = (e) => {
				var n = k1(), r = V(n, !0);
				U((e) => {
					Z(n, "datetime", W(t).dueDate), J(r, e);
				}, [() => m(W(t).dueDate)]), q(e, n);
			}, v = (e) => {
				var t = F1(), n = V(t, !0);
				U((e) => J(n, e), [() => m()]), q(e, t);
			};
			Y(g, (e) => {
				W(t).dueDate ? e(_) : e(v, -1);
			});
			var y = H(g, 2), b = V(y, !0);
			I(i), U((e, n, a, o, s, d) => {
				Z(i, "id", "pw-item-" + W(t).id), J(c, W(t).name), J(l, e), vo(u, W(r).percent), Z(u, "aria-label", n), J(f, a), Z(y, "href", o), Z(y, "aria-label", s), J(b, d);
			}, [
				() => W(t).detail || n()("暂无项目描述", "No project description"),
				() => n()(`${W(t).name}完成度`, `Progress for ${W(t).name}`),
				() => W(p).format(W(r).percent / 100),
				() => "#tasks?project=" + encodeURIComponent(W(t).id),
				() => n()(`查看${W(t).name}的任务`, `View tasks for ${W(t).name}`),
				() => n()("查看任务", "View tasks")
			]), q(e, i);
		}, (e) => {
			var t = M1(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("暂无匹配项目", "No matching projects")]), q(e, t);
		}), I(t), q(e, t);
	};
	Y(te, (e) => {
		W(o) === "board" ? e(ne) : e(D, -1);
	}), I(g), U((e, t, n, r, i) => {
		Z(g, "aria-label", e), Z(v, "aria-label", t), Z(y, "aria-pressed", W(o) === "board"), J(x, n), Z(S, "aria-pressed", W(o) === "list"), J(w, r), J(ee, i);
	}, [
		() => n()("项目看板", "Project board"),
		() => n()("项目视图", "Project view"),
		() => n()("看板", "Board"),
		() => n()("列表", "List"),
		() => n()("新建项目", "New project")
	]), G("click", y, () => z(o, "board")), G("click", S, () => z(o, "list")), G("click", T, function(...e) {
		t.create?.apply(this, e);
	}), q(e, g), Ze(), a();
}
na(["click"]);
// src/records/RecordEditor.svelte
var B1 = /* @__PURE__ */ K("<option> </option><option> </option><option> </option>", 1), V1 = /* @__PURE__ */ K("<span> </span>"), H1 = /* @__PURE__ */ K("<span class=\"cs-create-initials\" aria-hidden=\"true\"></span>"), U1 = /* @__PURE__ */ K("<label><input type=\"checkbox\"/> </label>"), W1 = /* @__PURE__ */ K("<p> </p>"), G1 = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), K1 = /* @__PURE__ */ K("<!> ", 1), q1 = /* @__PURE__ */ K("<form class=\"cs-create-form\"><header class=\"cs-create-head\"><div><h2 id=\"pw-dialog-title\"> </h2><p> </p></div> <!></header> <div class=\"cs-create-fields\"><label class=\"cs-create-field\"><strong> <span aria-hidden=\"true\">*</span></strong><input name=\"title\" required=\"\" maxlength=\"200\" pattern=\".*\\S.*\"/></label> <label class=\"cs-create-field\"><strong> <span aria-hidden=\"true\">*</span></strong><input name=\"date\" type=\"date\" required=\"\"/></label> <fieldset class=\"cs-create-period\"><legend> </legend> <div><label class=\"cs-create-field\"> <input name=\"time\" type=\"time\" required=\"\"/></label><label class=\"cs-create-field\"> <input name=\"endTime\" type=\"time\"/></label></div></fieldset> <label class=\"cs-create-field\"><strong> </strong><span class=\"cs-create-icon-field\"><!><input name=\"location\" maxlength=\"200\"/></span></label> <div class=\"cs-create-field\"><label for=\"cs-create-scope\"><strong> <span aria-hidden=\"true\">*</span></strong></label> <div class=\"cs-create-icon-field\"><!><!></div></div> <div class=\"cs-create-field\"><strong id=\"cs-create-people\"> </strong> <details class=\"cs-create-people\"><summary aria-labelledby=\"cs-create-people cs-create-people-summary\"><!> <span id=\"cs-create-people-summary\"> </span><!></summary> <fieldset aria-labelledby=\"cs-create-people\"><!> <!></fieldset></details></div> <!></div> <footer class=\"cs-create-footer\"><!><!></footer></form>"), J1 = /* @__PURE__ */ K("<label> <input name=\"date\" type=\"date\"/></label>"), Y1 = /* @__PURE__ */ K("<option> </option>"), X1 = /* @__PURE__ */ K("<label> <select name=\"category\"></select></label> <label> <input name=\"file\" type=\"file\"/></label>", 1), Z1 = /* @__PURE__ */ K("<label> <select name=\"category\"></select></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"completed\"/> </label>", 1), Q1 = /* @__PURE__ */ K("<label class=\"pw-check\"><input type=\"checkbox\" name=\"shared\"/> </label>"), $1 = /* @__PURE__ */ K("<form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label> <!> <!> <!> <div class=\"pw-actions\"><!><!></div></form>"), e0 = /* @__PURE__ */ K("<dialog aria-labelledby=\"pw-dialog-title\"><!></dialog>");
function t0(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = [], o = Qo(t, "data", 7), s, c = /* @__PURE__ */ L(() => ({
		files: n()("分类或来源", "Category or source"),
		reviews: n()("结论与后续行动", "Findings and next steps"),
		notes: n()("要点与待跟进事项", "Key points and follow-ups"),
		people: n()("角色和职责", "Role and responsibilities")
	})), l = /* @__PURE__ */ R("projects"), u = /* @__PURE__ */ R(0), d = /* @__PURE__ */ R(void 0), f = /* @__PURE__ */ R(void 0), p = /* @__PURE__ */ R(!1), m = /* @__PURE__ */ R(sn([])), h = /* @__PURE__ */ R("mine"), _ = /* @__PURE__ */ L(() => [...new Set(o().people.map((e) => e.title.trim()).filter(Boolean))]);
	function v() {
		return s?.open || W(p);
	}
	async function y(e, n, r) {
		z(l, e, !0), z(d, n, !0), z(f, void 0), z(m, [], !0), z(h, "mine"), nn(u), await Pi();
		let i = s.querySelector("input[name=date]");
		i && (i.value = r ?? (e === "schedule" ? t.today : "")), s.showModal();
	}
	async function b(e) {
		if (e.preventDefault(), W(p)) return;
		let n = e.currentTarget, r = new FormData(n), i = (e) => String(r.get(e) ?? "").trim(), a = W(l), c = W(d), u = r.get("file"), g = i("title") || (a === "files" && u instanceof File ? u.name : ""), _ = i("detail");
		if (!g) z(f, (e) => e("请输入名称或选择文件。", "Enter a name or choose a file."));
		else {
			z(p, !0), z(f, void 0);
			try {
				if (a === "projects") {
					let e = await Ff.createProject({
						name: g,
						detail: _,
						dueDate: i("date") || void 0
					});
					o().projects = [...o().projects, e];
				} else if (a === "schedule") {
					let e = i("time"), t = i("endTime");
					if (t && t <= e) {
						z(f, (e) => e("结束时间必须晚于开始时间。", "End time must be after start time."));
						return;
					}
					let n = await Ff.createAppointment({
						date: i("date"),
						time: e,
						endTime: t || void 0,
						title: g,
						location: i("location") || void 0,
						scope: W(h),
						participants: W(m)
					});
					o().schedule = [...o().schedule, n].sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time));
				} else {
					let e;
					if (u instanceof File && u.name) {
						if (u.size > 524288) {
							z(f, (e) => e("附件不能超过 512 KB。", "Attachments cannot exceed 512 KiB."));
							return;
						}
						e = await new Promise((e, t) => {
							let n = new FileReader();
							n.onload = () => e(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(u);
						});
					}
					let n = {
						kind: a,
						title: g,
						detail: _,
						date: c?.date ?? t.today
					};
					a === "notes" && (n.shared = r.has("shared")), a === "reviews" && (n.completed = r.has("completed"), n.category = i("category")), a === "files" && (n.category = i("category"), e !== void 0 && (n.attachmentBase64 = e, n.fileName = u instanceof File ? u.name : void 0));
					let s = c ? await Ff.updateEntry(c.id, n) : await Ff.createEntry(n);
					o()[a] = c ? o()[a].map((e) => e.id === c.id ? s : e) : [...o()[a], s];
				}
				s.close(), t.onSaved((e) => e(`已保存：${g}`, `Saved: ${g}`));
			} catch (e) {
				z(f, (t) => Rf(e, t));
			} finally {
				z(p, !1);
			}
		}
	}
	var x = {
		hasDraft: v,
		open: y
	}, S = e0();
	let C;
	Ta(B(S), () => W(u), (e) => {
		var r = ha(), i = bn(r), o = (e) => {
			var t = q1(), r = B(t), i = B(r), o = B(i), c = V(o, !0), l = V(H(o), !0);
			I(i);
			var u = H(i, 2);
			{
				let e = /* @__PURE__ */ L(() => n()("关闭", "Close"));
				Of(u, {
					variant: "ghost",
					size: "icon-sm",
					get disabled() {
						return W(p);
					},
					get "aria-label"() {
						return W(e);
					},
					onclick: () => s.close(),
					children: (e, t) => {
						P_(e, { "aria-hidden": "true" });
					},
					$$slots: { default: !0 }
				});
			}
			I(r);
			var d = H(r, 2), g = B(d), v = B(g), y = B(v);
			ve(), I(v);
			var x = H(v);
			I(g);
			var S = H(g, 2), C = B(S), w = B(C);
			ve(), I(C), ve(), I(S);
			var T = H(S, 2), E = B(T), ee = V(E, !0), te = H(E, 2), ne = B(te), D = B(ne, !0);
			ve(), I(ne);
			var O = H(ne), k = B(O, !0);
			ve(), I(O), I(te), I(T);
			var re = H(T, 2), ie = B(re), ae = V(ie, !0), A = H(ie), oe = B(A);
			i1(oe, {
				size: 16,
				"aria-hidden": "true"
			});
			var se = H(oe);
			I(A), I(re);
			var ce = H(re, 2), le = B(ce), j = B(le), M = B(j);
			ve(), I(j), I(le);
			var N = H(le, 2), ue = B(N);
			B_(ue, {
				size: 16,
				"aria-hidden": "true"
			}), og(H(ue), {
				id: "cs-create-scope",
				required: !0,
				get value() {
					return W(h);
				},
				set value(e) {
					z(h, e, !0);
				},
				children: (e, t) => {
					var r = B1(), i = bn(r), a = V(i, !0);
					i.value = i.__value = "mine";
					var o = H(i), s = V(o, !0);
					o.value = o.__value = "team";
					var c = H(o), l = V(c, !0);
					c.value = c.__value = "shared", U((e, t, n) => {
						J(a, e), J(s, t), J(l, n);
					}, [
						() => n()("我的日程", "My schedule"),
						() => n()("团队日程", "Team schedule"),
						() => n()("共享日程", "Shared schedule")
					]), q(e, r);
				},
				$$slots: { default: !0 }
			}), I(N), I(ce);
			var P = H(ce, 2), de = B(P), fe = V(de, !0), pe = H(de, 2), F = B(pe), me = B(F), he = (e) => {
				var t = H1();
				X(t, 20, () => W(m).slice(0, 3), (e) => e, (e, t) => {
					var n = V1(), r = V(n, !0);
					U((e) => J(r, e), [() => [...t][0]]), q(e, n);
				}), I(t), q(e, t);
			}, ge = (e) => {
				Fp(e, {
					size: 16,
					"aria-hidden": "true"
				});
			};
			Y(me, (e) => {
				W(m).length ? e(he) : e(ge, -1);
			});
			var _e = H(me, 2), ye = V(_e, !0);
			qp(H(_e), {
				size: 16,
				"aria-hidden": "true"
			}), I(F);
			var be = H(F, 2), xe = B(be);
			X(xe, 16, () => W(_), (e) => e, (e, t) => {
				var n = U1(), r = B(n);
				_o(r);
				var i, o = H(r, 1, !0);
				I(n), U((e) => {
					r.disabled = e, i !== (i = t) && (r.value = (r.__value = i) ?? ""), J(o, t);
				}, [() => W(m).length >= 20 && !W(m).includes(t)]), Ao(a, [], r, () => W(m), (e) => z(m, e)), q(e, n);
			}, (e) => {
				var t = W1(), r = V(t, !0);
				U((e) => J(r, e), [() => n()("请先在「团队协同」添加成员。", "Add members in Team first.")]), q(e, t);
			});
			var Se = H(xe, 2), Ce = (e) => {
				var t = W1(), r = V(t, !0);
				U((e) => J(r, e), [() => n()("每项日程最多选择 20 位参与人。", "Select up to 20 participants per event.")]), q(e, t);
			};
			Y(Se, (e) => {
				W(m).length >= 20 && e(Ce);
			}), I(be), I(pe), I(P);
			var we = H(P, 2), Te = (e) => {
				var t = G1(), r = V(t, !0);
				U((e) => J(r, e), [() => W(f)(n())]), q(e, t);
			};
			Y(we, (e) => {
				W(f) && e(Te);
			}), I(d);
			var Ee = H(d, 2), De = B(Ee);
			Of(De, {
				variant: "outline",
				get disabled() {
					return W(p);
				},
				onclick: () => s.close(),
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("取消", "Cancel")]), q(e, r);
				},
				$$slots: { default: !0 }
			}), Of(H(De), {
				type: "submit",
				get disabled() {
					return W(p);
				},
				children: (e, t) => {
					var r = K1(), i = bn(r);
					lm(i, { "aria-hidden": "true" });
					var a = H(i, 1, !0);
					U((e) => J(a, e), [() => W(p) ? n()("保存中…", "Saving…") : n()("保存", "Save")]), q(e, r);
				},
				$$slots: { default: !0 }
			}), I(Ee), I(t), U((e, t, n, r, i, a, o, s, u, d, f, m, h) => {
				J(c, e), J(l, t), J(y, `${n ?? ""} `), Z(x, "placeholder", r), J(w, `${i ?? ""} `), J(ee, a), J(D, o), J(k, s), J(ae, u), Z(se, "placeholder", d), J(M, `${f ?? ""} `), J(fe, m), J(ye, h), be.disabled = W(p);
			}, [
				() => n()("新建日程", "New event"),
				() => n()("添加新的日程安排，合理规划工作时间", "Add a schedule entry and plan your work time."),
				() => n()("日程名称", "Event name"),
				() => n()("请输入日程名称，如：UI 风格评审会议", "Enter an event name, e.g. Design review"),
				() => n()("日期", "Date"),
				() => n()("时间段", "Time range"),
				() => n()("开始时间", "Start time"),
				() => n()("结束时间", "End time"),
				() => n()("地点 / 会议链接", "Location / meeting link"),
				() => n()("请输入会议室、地点或线上会议链接", "Enter a room, location, or meeting link"),
				() => n()("日程范围", "Schedule scope"),
				() => n()("参与人", "Participants"),
				() => W(m).length ? W(m).join("、") : n()("选择参会人员（可选）", "Select participants (optional)")
			]), ta("submit", t, b), q(e, t);
		}, u = (e) => {
			var r = $1(), i = B(r), a = V(i, !0), o = H(i, 2), u = B(o, !0), m = H(u);
			_o(m), I(o);
			var h = H(o, 2), _ = B(h, !0), v = H(_);
			jr(v), I(h);
			var y = H(h, 2), x = (e) => {
				var t = J1(), r = B(t, !0);
				ve(), I(t), U((e) => J(r, e), [() => n()("截止日期", "Due date")]), q(e, t);
			};
			Y(y, (e) => {
				W(l) === "projects" && e(x);
			});
			var S = H(y, 2), C = (e) => {
				var t = X1(), r = bn(t), i = B(r, !0), a = H(i);
				X(a, 20, () => [
					["文档", "Documents"],
					["图片", "Images"],
					["代码", "Code"],
					["其他", "Other"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ L(() => g(t, 2));
					let i = () => W(r)[0], a = () => W(r)[1];
					var o = Y1(), s = V(o, !0), c = {};
					U((e) => {
						J(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), q(e, o);
				}), I(a);
				var o;
				io(a), I(r);
				var s = H(r, 2), c = B(s, !0);
				ve(), I(s), U((e, t) => {
					J(i, e), o !== (o = W(d)?.category ?? "文档") && (a.value = (a.__value = o) ?? "", ro(a, o)), J(c, t);
				}, [() => n()("类型", "Type"), () => n()("本地附件（最多 512 KB）", "Attachment (up to 512 KiB)")]), q(e, t);
			}, w = (e) => {
				var t = Z1(), r = bn(t), i = B(r, !0), a = H(i);
				X(a, 20, () => [
					["项目复盘", "Project review"],
					["团队复盘", "Team review"],
					["个人复盘", "Personal review"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ L(() => g(t, 2));
					let i = () => W(r)[0], a = () => W(r)[1];
					var o = Y1(), s = V(o, !0), c = {};
					U((e) => {
						J(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), q(e, o);
				}), I(a);
				var o;
				io(a), I(r);
				var s = H(r, 2), c = B(s);
				_o(c);
				var l = H(c, 1, !0);
				I(s), U((e, t) => {
					J(i, e), o !== (o = W(d)?.category ?? "项目复盘") && (a.value = (a.__value = o) ?? "", ro(a, o)), yo(c, W(d)?.completed), J(l, t);
				}, [() => n()("复盘类型", "Review type"), () => n()("已完成", "Completed")]), q(e, t);
			}, T = (e) => {
				var t = Q1(), r = B(t);
				_o(r);
				var i = H(r, 1, !0);
				I(t), U((e) => {
					yo(r, W(d)?.shared), J(i, e);
				}, [() => n()("团队共享", "Team category")]), q(e, t);
			};
			Y(S, (e) => {
				W(l) === "files" ? e(C) : W(l) === "reviews" ? e(w, 1) : W(l) === "notes" && e(T, 2);
			});
			var E = H(S, 2), ee = (e) => {
				var t = G1(), r = V(t, !0);
				U((e) => J(r, e), [() => W(f)(n())]), q(e, t);
			};
			Y(E, (e) => {
				W(f) && e(ee);
			});
			var te = H(E, 2), ne = B(te);
			Of(ne, {
				variant: "outline",
				get disabled() {
					return W(p);
				},
				onclick: () => s.close(),
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("取消", "Cancel")]), q(e, r);
				},
				$$slots: { default: !0 }
			}), Of(H(ne), {
				type: "submit",
				get disabled() {
					return W(p);
				},
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("保存", "Save")]), q(e, r);
				},
				$$slots: { default: !0 }
			}), I(te), I(r), U((e, t, n) => {
				J(a, e), J(u, t), vo(m, W(d)?.title ?? ""), m.required = W(l) !== "files", J(_, n), vo(v, W(d)?.detail ?? "");
			}, [
				() => W(d) ? n()("编辑记录", "Edit record") : t.labels[W(l)],
				() => W(l) === "people" ? n()("姓名", "Name") : n()("名称", "Title"),
				() => W(l) === "projects" ? n()("项目说明", "Project description") : W(c)[W(l)]
			]), ta("submit", r, b), q(e, r);
		};
		Y(i, (e) => {
			W(l) === "schedule" ? e(o) : e(u, -1);
		}), q(e, r);
	}), I(S), Io(S, (e) => s = e, () => s), U(() => C = Za(S, 1, "pw-dialog", null, C, { "cs-create-dialog": W(l) === "schedule" })), ta("cancel", S, (e) => {
		W(p) && e.preventDefault();
	}), q(e, S);
	var w = Ze(x);
	return i(), w;
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/download.svelte
var n0 = {
	name: "download",
	size: 24,
	node: [
		["path", { d: "M12 15V3" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "m7 10 5 5 5-5" }]
	]
};
n0.node;
var r0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function i0(e, t) {
	let n = /* @__PURE__ */ Yo(t, r0);
	us(e, Zo(() => n, { get icon() {
		return n0;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle.svelte
var a0 = {
	name: "circle",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]]
};
a0.node;
var o0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function s0(e, t) {
	let n = /* @__PURE__ */ Yo(t, o0);
	us(e, Zo(() => n, { get icon() {
		return a0;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/sticky-note.svelte
var c0 = {
	name: "sticky-note",
	size: 24,
	node: [["path", { d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" }], ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5" }]]
};
c0.node;
var l0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function u0(e, t) {
	let n = /* @__PURE__ */ Yo(t, l0);
	us(e, Zo(() => n, { get icon() {
		return c0;
	} }));
}
// src/records/WorkspaceRecords.svelte
var d0 = /* @__PURE__ */ K("<button type=\"button\"> </button>"), f0 = /* @__PURE__ */ K("<div><!> <strong> </strong><span> </span></div>"), p0 = /* @__PURE__ */ K("<div class=\"review-metrics\"></div>"), m0 = /* @__PURE__ */ K("<h2 class=\"records-subtitle\"> </h2>"), h0 = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), g0 = /* @__PURE__ */ K("<p> </p>"), _0 = /* @__PURE__ */ K("<span> </span>"), v0 = /* @__PURE__ */ K("<time> </time>"), y0 = /* @__PURE__ */ K("<button type=\"button\"><!></button>"), b0 = /* @__PURE__ */ K("<article class=\"record-row\" tabindex=\"-1\"><span class=\"record-icon\"><!></span> <div class=\"record-main\"><h2> </h2><!></div> <div class=\"record-meta\"><span> </span> <!> <!></div> <div class=\"record-actions\"><!> <!> <button type=\"button\"><!></button> <button type=\"button\"><!></button></div></article>"), x0 = /* @__PURE__ */ K("<button type=\"button\" class=\"ws-add\"><!> </button>"), S0 = /* @__PURE__ */ K("<div class=\"records-empty\"><p> </p> <!></div>"), C0 = /* @__PURE__ */ K("<nav class=\"records-pagination\"><span> </span><button type=\"button\"> </button><span role=\"status\"> </span><button type=\"button\"> </button></nav>"), w0 = /* @__PURE__ */ K("<section><header class=\"records-toolbar\"><div class=\"ws-segmented\" role=\"group\"></div></header> <!> <!> <!> <div class=\"records-list\"></div> <!></section>");
function T0(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(Es, "$language", i), [i, a] = Ko(), o = [
		"全部",
		"文档",
		"图片",
		"代码",
		"其他"
	], s = [
		"全部",
		"进行中",
		"已完成"
	], c = [
		"全部",
		"仅自己",
		"团队共享"
	], l = /* @__PURE__ */ R("全部"), u = /* @__PURE__ */ R(1), d = /* @__PURE__ */ L(() => t.query.trim().toLowerCase()), f = /* @__PURE__ */ L(() => t.kind === "files" ? o : t.kind === "reviews" ? s : c), p = /* @__PURE__ */ L(() => ({
		全部: n()("全部", "All"),
		文档: n()("文档", "Documents"),
		图片: n()("图片", "Images"),
		代码: n()("代码", "Code"),
		其他: n()("其他", "Other"),
		进行中: n()("进行中", "In progress"),
		已完成: n()("已完成", "Completed"),
		仅自己: n()("仅自己", "Only me"),
		团队共享: n()("团队共享", "Shared with team")
	}));
	function m(e) {
		return o.slice(1).find((t) => t === e.category) ?? "其他";
	}
	let h = /* @__PURE__ */ L(() => t.entries.filter((e) => W(d) && ![
		e.title,
		e.detail,
		e.category,
		e.fileName,
		e.date
	].some((e) => e?.toLowerCase().includes(W(d))) ? !1 : W(l) === "全部" ? !0 : t.kind === "files" ? m(e) === W(l) : t.kind === "reviews" ? W(l) === "已完成" == !!e.completed : W(l) === "团队共享" == !!e.shared)), g = /* @__PURE__ */ L(() => Math.max(1, Math.ceil(W(h).length / 6))), _ = /* @__PURE__ */ L(() => Math.min(W(u), W(g))), v = /* @__PURE__ */ L(() => t.kind === "files" ? W(h).slice((W(_) - 1) * 6, W(_) * 6) : W(h));
	cr(() => {
		W(d) !== void 0 && z(u, 1);
	});
	let y = /* @__PURE__ */ L(() => {
		let e = t.today.slice(0, 7), r = (t) => t.date?.slice(0, 7) === e;
		return [
			{
				label: n()("本月复盘", "Reviews this month"),
				value: t.entries.filter(r).length,
				tone: "blue"
			},
			{
				label: W(p).已完成,
				value: t.entries.filter((e) => r(e) && e.completed).length,
				tone: "green"
			},
			{
				label: W(p).进行中,
				value: t.entries.filter((e) => r(e) && !e.completed).length,
				tone: "orange"
			}
		];
	}), b = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), x = /* @__PURE__ */ L(() => new Intl.NumberFormat(r()));
	function S(e) {
		return e === t.today ? n()("今天", "Today") : W(b).format(/* @__PURE__ */ new Date(`${e}T12:00`));
	}
	function C(e) {
		return t.kind === "notes" ? u0 : t.kind === "files" ? wm : e.completed ? lm : s0;
	}
	function w(e) {
		z(l, e, !0), z(u, 1);
	}
	function T(e) {
		t.update({
			...e,
			completed: !e.completed
		});
	}
	let E = /* @__PURE__ */ R(!1), ee = /* @__PURE__ */ R(void 0);
	async function te(e) {
		if (!W(E)) {
			z(E, !0), z(ee, void 0);
			try {
				await Ff.downloadAttachment(e.id, e.fileName || e.title);
			} catch (e) {
				z(ee, { cause: e }, !0);
			} finally {
				z(E, !1);
			}
		}
	}
	var ne = w0(), D = B(ne), O = B(D);
	X(O, 20, () => W(f), (e) => e, (e, t) => {
		var n = d0(), r = V(n, !0);
		U(() => {
			Z(n, "aria-pressed", W(l) === t), J(r, W(p)[t]);
		}), G("click", n, () => w(t)), q(e, n);
	}), I(O), I(D);
	var k = H(D, 2), re = (e) => {
		var t = p0();
		X(t, 21, () => W(y), (e) => e.tone, (e, t) => {
			var n = f0(), r = B(n), i = (e) => {
				rm(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				lm(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				Ep(e, {
					size: 22,
					"aria-hidden": "true"
				});
			};
			Y(r, (e) => {
				W(t).tone === "blue" ? e(i) : W(t).tone === "green" ? e(a, 1) : e(o, -1);
			});
			var s = H(r, 2), c = V(s, !0), l = V(H(s), !0);
			I(n), U((e) => {
				Za(n, 1, "review-metric metric-" + W(t).tone), J(c, e), J(l, W(t).label);
			}, [() => W(x).format(W(t).value)]), q(e, n);
		}), I(t), U((e) => Z(t, "aria-label", e), [() => n()("复盘统计", "Review statistics")]), q(e, t);
	};
	Y(k, (e) => {
		t.kind === "reviews" && e(re);
	});
	var ie = H(k, 2), ae = (e) => {
		var t = m0(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("复盘列表", "Reviews")]), q(e, t);
	};
	Y(ie, (e) => {
		t.kind === "reviews" && e(ae);
	});
	var A = H(ie, 2), oe = (e) => {
		var t = h0(), r = V(t, !0);
		U((e) => J(r, e), [() => Rf(W(ee).cause, n())]), q(e, t);
	};
	Y(A, (e) => {
		W(ee) && e(oe);
	});
	var se = H(A, 2);
	X(se, 21, () => W(v), (e) => e.id, (e, r) => {
		let i = /* @__PURE__ */ L(() => C(W(r)));
		var a = b0(), o = B(a);
		Ja(B(o), () => W(i), (e, t) => {
			t(e, {
				size: 21,
				"aria-hidden": "true"
			});
		}), I(o);
		var s = H(o, 2), c = B(s), l = V(c, !0), u = H(c), d = (e) => {
			var t = g0(), n = V(t, !0);
			U((e) => J(n, e), [() => [W(r).detail, W(r).fileName === W(r).title ? void 0 : W(r).fileName].filter(Boolean).join(" · ")]), q(e, t);
		};
		Y(u, (e) => {
			(W(r).detail || W(r).fileName && W(r).fileName !== W(r).title) && e(d);
		}), I(s);
		var f = H(s, 2), h = B(f), g = V(h, !0), _ = H(h, 2), v = (e) => {
			var t = _0(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("无附件", "No attachment")]), q(e, t);
		};
		Y(_, (e) => {
			t.kind === "files" && !W(r).hasAttachment && e(v);
		});
		var y = H(_, 2), b = (e) => {
			var t = v0(), n = V(t, !0);
			U((e) => {
				Z(t, "datetime", W(r).date), J(n, e);
			}, [() => S(W(r).date)]), q(e, t);
		};
		Y(y, (e) => {
			W(r).date && e(b);
		}), I(f);
		var x = H(f, 2), w = B(x), ee = (e) => {
			var t = y0(), i = B(t), a = (e) => {
				lm(e, {
					size: 17,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				s0(e, {
					size: 17,
					"aria-hidden": "true"
				});
			};
			Y(i, (e) => {
				W(r).completed ? e(a) : e(o, -1);
			}), I(t), U((e, n) => {
				Z(t, "aria-label", e), Z(t, "title", n);
			}, [() => W(r).completed ? n()(`标记进行中 ${W(r).title}`, `Mark ${W(r).title} as in progress`) : n()(`完成 ${W(r).title}`, `Complete ${W(r).title}`), () => W(r).completed ? n()("标记进行中", "Mark as in progress") : n()("标记已完成", "Mark as completed")]), G("click", t, () => T(W(r))), q(e, t);
		};
		Y(w, (e) => {
			t.kind === "reviews" && e(ee);
		});
		var ne = H(w, 2), D = (e) => {
			var t = y0();
			i0(B(t), {
				size: 17,
				"aria-hidden": "true"
			}), I(t), U((e, n) => {
				t.disabled = W(E), Z(t, "aria-label", e), Z(t, "title", n);
			}, [() => n()(`下载 ${W(r).title}`, `Download ${W(r).title}`), () => n()("下载", "Download")]), G("click", t, () => te(W(r))), q(e, t);
		};
		Y(ne, (e) => {
			t.kind === "files" && W(r).hasAttachment && e(D);
		});
		var O = H(ne, 2);
		a_(B(O), {
			size: 17,
			"aria-hidden": "true"
		}), I(O);
		var k = H(O, 2);
		rg(B(k), {
			size: 17,
			"aria-hidden": "true"
		}), I(k), I(x), I(a), U((e, t, n, i, o) => {
			Z(a, "id", "pw-item-" + W(r).id), J(l, W(r).title), J(g, e), Z(O, "aria-label", t), Z(O, "title", n), Z(k, "aria-label", i), Z(k, "title", o);
		}, [
			() => W(p)[t.kind === "files" ? m(W(r)) : t.kind === "reviews" ? W(r).completed ? "已完成" : "进行中" : W(r).shared ? "团队共享" : "仅自己"],
			() => n()(`编辑 ${W(r).title}`, `Edit ${W(r).title}`),
			() => n()("编辑", "Edit"),
			() => n()(`删除 ${W(r).title}`, `Delete ${W(r).title}`),
			() => n()("删除", "Delete")
		]), G("click", O, () => t.edit(W(r))), G("click", k, () => t.remove(W(r))), q(e, a);
	}, (e) => {
		var r = S0(), i = B(r), a = V(i, !0), o = H(i, 2), s = (e) => {
			var r = x0(), i = B(r);
			qp(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = H(i, 1, !0);
			I(r), U((e) => J(a, e), [() => t.kind === "files" ? n()("上传", "Upload") : t.kind === "reviews" ? n()("发起复盘", "Start a review") : n()("新建纪要", "New note")]), G("click", r, function(...e) {
				t.create?.apply(this, e);
			}), q(e, r);
		};
		Y(o, (e) => {
			!t.entries.length && !W(d) && e(s);
		}), I(r), U((e) => J(a, e), [() => t.entries.length ? n()("没有匹配的记录", "No matching records") : n()("暂无记录", "No records yet")]), q(e, r);
	}), I(se);
	var ce = H(se, 2), le = (e) => {
		var t = C0(), r = B(t), i = V(r, !0), a = H(r), o = V(a, !0), s = H(a), c = V(s), l = H(s), d = V(l, !0);
		I(t), U((e, n, r, s, u, f) => {
			Z(t, "aria-label", e), J(i, n), a.disabled = W(_) === 1, J(o, r), J(c, `${s ?? ""} / ${u ?? ""}`), l.disabled = W(_) === W(g), J(d, f);
		}, [
			() => n()("记录分页", "Records pagination"),
			() => n()(`共 ${W(x).format(W(h).length)} 项`, `${W(x).format(W(h).length)} ${W(h).length === 1 ? "record" : "records"}`),
			() => n()("上一页", "Previous"),
			() => W(x).format(W(_)),
			() => W(x).format(W(g)),
			() => n()("下一页", "Next")
		]), G("click", a, () => z(u, W(_) - 1)), G("click", l, () => z(u, W(_) + 1)), q(e, t);
	};
	Y(ce, (e) => {
		t.kind === "files" && e(le);
	}), I(ne), U((e, n) => {
		Za(ne, 1, "workspace-records workspace-records-" + t.kind), Z(ne, "aria-label", e), Z(O, "aria-label", n);
	}, [() => t.kind === "files" ? n()("资料归档列表", "Archived files") : t.kind === "reviews" ? n()("复盘列表", "Reviews") : n()("工作纪要列表", "Work notes"), () => n()("筛选记录", "Filter records")]), q(e, ne), Ze(), a();
}
na(["click"]);
// src/records/WorkspacePeople.svelte
var E0 = /* @__PURE__ */ K("<button type=\"button\"> </button>"), D0 = /* @__PURE__ */ K("<li><span class=\"wp-avatar\" aria-hidden=\"true\"> </span><div class=\"wp-message-body\"><header><strong> </strong><time> </time></header><p> </p><button type=\"button\"> </button></div></li>"), O0 = /* @__PURE__ */ K("<ul class=\"wp-messages\"></ul>"), k0 = /* @__PURE__ */ K("<p class=\"wp-empty\"> </p>"), A0 = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), j0 = /* @__PURE__ */ K("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!> <form class=\"wp-composer\"><label for=\"wp-message\"> </label><textarea id=\"wp-message\" rows=\"3\" maxlength=\"2000\"></textarea><!><div><span> </span><button type=\"submit\"> </button></div></form></section>"), M0 = /* @__PURE__ */ K("<time> </time>"), N0 = /* @__PURE__ */ K("<li><span class=\"wp-notice-mark\" aria-hidden=\"true\">•</span><div><strong> </strong><p> </p></div><!></li>"), P0 = /* @__PURE__ */ K("<ul class=\"wp-notifications\"></ul>"), F0 = /* @__PURE__ */ K("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!></section>"), I0 = /* @__PURE__ */ K("<li><span aria-hidden=\"true\">▤</span><div><strong> </strong><p> <!></p><p> </p></div><!></li>"), L0 = /* @__PURE__ */ K("<ul class=\"wp-files\"></ul>"), R0 = /* @__PURE__ */ K("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!> <!></section>"), z0 = /* @__PURE__ */ K("<div class=\"wp-people\"><nav class=\"wp-tabs\"></nav> <!></div>");
function B0(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(Es, "$language", i), [i, a] = Ko(), o = Qo(t, "messagesEnabled", 3, !0), s = /* @__PURE__ */ L(() => [
		{
			id: "discussion",
			label: n()("讨论", "Discussion")
		},
		{
			id: "notifications",
			label: n()("通知", "Notifications")
		},
		{
			id: "files",
			label: n()("文件", "Files")
		}
	]), c = /* @__PURE__ */ R("discussion"), l = /* @__PURE__ */ R(""), u = /* @__PURE__ */ R(!1), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(void 0);
	async function p(e) {
		if (!W(d)) {
			z(d, !0), z(f, void 0);
			try {
				await Ff.downloadAttachment(e.id, e.fileName || e.title);
			} catch (e) {
				z(f, { cause: e }, !0);
			} finally {
				z(d, !1);
			}
		}
	}
	let m = /* @__PURE__ */ R(void 0), h = /* @__PURE__ */ L(() => W(m) ? Rf(W(m).cause, n()) : ""), g = /* @__PURE__ */ L(() => t.query.trim().toLocaleLowerCase()), _ = /* @__PURE__ */ L(() => t.messages.filter((e) => !W(g) || `${e.author} ${e.text}`.toLocaleLowerCase().includes(W(g)))), v = /* @__PURE__ */ L(() => t.people.filter((e) => !W(g) || `${e.title} ${e.detail}`.toLocaleLowerCase().includes(W(g)))), y = /* @__PURE__ */ L(() => t.files.filter((e) => !W(g) || `${e.title} ${e.detail} ${e.fileName ?? ""}`.toLocaleLowerCase().includes(W(g)))), b = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), {
		dateStyle: "medium",
		timeStyle: "short"
	})), x = /* @__PURE__ */ L(() => new Intl.DateTimeFormat(r(), { dateStyle: "medium" })), S = /* @__PURE__ */ L(() => new Intl.NumberFormat(r())), C = /^\d{4}-\d{2}-\d{2}$/;
	function w(e) {
		if (C.test(e)) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r);
		}
		let t = new Date(e);
		return Number.isNaN(t.getTime()) ? null : t;
	}
	function T(e) {
		let t = w(e);
		return t ? (C.test(e) ? W(x) : W(b)).format(t) : e;
	}
	function E(e) {
		let t = w(e.at);
		return {
			...e,
			labelTime: T(e.at),
			datetime: e.at,
			timestamp: t?.getTime() ?? 0
		};
	}
	let ee = /* @__PURE__ */ L(() => [
		...t.people.map((e) => E({
			id: `person-${e.id}`,
			label: n()("成员记录", "Member record"),
			detail: `${e.title} · ${e.detail}`,
			at: e.date ?? ""
		})),
		...o() ? t.messages.map((e) => E({
			id: `message-${e.id}`,
			label: n()("讨论消息", "Discussion message"),
			detail: n()(`${e.author}：${e.text}`, `${e.author}: ${e.text}`),
			at: e.at
		})) : [],
		...t.files.map((e) => E({
			id: `file-${e.id}`,
			label: n()("文件归档", "Archived file"),
			detail: e.title,
			at: e.date ?? ""
		}))
	].filter((e) => !W(g) || `${e.label} ${e.detail}`.toLocaleLowerCase().includes(W(g))).sort((e, t) => t.timestamp - e.timestamp));
	function te(e) {
		switch (e) {
			case "文档": return n()("文档", "Documents");
			case "图片": return n()("图片", "Images");
			case "代码": return n()("代码", "Code");
			case "其他": return n()("其他", "Other");
			default: return e ?? n()("工作区记录", "Workspace record");
		}
	}
	let ne = /* @__PURE__ */ L(() => W(S).format(W(v).length)), D = /* @__PURE__ */ L(() => W(S).format(W(_).length)), O = /* @__PURE__ */ L(() => W(S).format(W(y).length));
	async function k(e) {
		e.preventDefault();
		let n = W(l).trim();
		if (n && !W(u)) {
			z(u, !0), z(m, void 0);
			try {
				await t.send(n), W(l).trim() === n && z(l, "");
			} catch (e) {
				z(m, { cause: e }, !0);
			} finally {
				z(u, !1);
			}
		}
	}
	function re(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
		return Math.abs(t) % 360;
	}
	var ie = z0(), ae = B(ie);
	X(ae, 21, () => W(s), (e) => e.id, (e, t) => {
		var n = E0();
		let r;
		var i = V(n, !0);
		U(() => {
			Z(n, "aria-pressed", W(c) === W(t).id), r = Za(n, 1, "", null, r, { active: W(c) === W(t).id }), J(i, W(t).label);
		}), G("click", n, () => z(c, W(t).id, !0)), q(e, n);
	}), I(ae);
	var A = H(ae, 2), oe = (e) => {
		var r = j0(), i = B(r), a = B(i), o = V(a, !0), s = V(H(a), !0);
		I(i);
		var c = H(i, 2), d = (e) => {
			var r = O0();
			X(r, 21, () => W(_), (e) => e.id, (e, r) => {
				var i = D0(), a = B(i);
				let o;
				var s = V(a, !0), c = H(a), l = B(c), u = B(l), d = V(u, !0), f = H(u), p = V(f, !0);
				I(l);
				var m = H(l), h = V(m, !0), g = H(m);
				let _;
				var v = V(g);
				I(c), I(i), U((e, t, n, i, c) => {
					o = $a(a, "", o, { "--wp-avatar-hue": e }), J(s, t), J(d, W(r).author), Z(f, "datetime", W(r).at), J(p, n), J(h, W(r).text), Z(g, "aria-pressed", !!W(r).liked), Z(g, "aria-label", i), _ = Za(g, 1, "", null, _, { liked: W(r).liked }), J(v, `♥ ${c ?? ""}`);
				}, [
					() => re(W(r).author),
					() => W(r).author.slice(0, 1),
					() => T(W(r).at),
					() => W(r).liked ? n()("取消点赞", "Unlike") : n()("点赞", "Like"),
					() => W(r).liked ? n()("已赞", "Liked") : n()("点赞", "Like")
				]), G("click", g, () => t.toggleLike(W(r).id)), q(e, i);
			}), I(r), q(e, r);
		}, f = (e) => {
			var t = k0(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("还没有讨论消息，发出第一条消息吧。", "No messages yet. Start the conversation.")]), q(e, t);
		};
		Y(c, (e) => {
			W(_).length ? e(d) : e(f, -1);
		});
		var p = H(c, 2), m = B(p), g = V(m, !0), y = H(m);
		jr(y);
		var b = H(y), x = (e) => {
			var t = A0(), n = V(t, !0);
			U(() => J(n, W(h))), q(e, t);
		};
		Y(b, (e) => {
			W(h) && e(x);
		});
		var C = H(b), w = B(C), E = V(w), ee = H(w), te = V(ee, !0);
		I(C), I(p), I(r), U((e, t, n, i, a, c, l, u, d) => {
			Z(r, "aria-label", e), J(o, t), J(s, n), J(g, i), Z(y, "placeholder", a), J(E, `${c ?? ""}/${l ?? ""}`), ee.disabled = u, J(te, d);
		}, [
			() => n()("团队讨论", "Team discussion"),
			() => n()("团队讨论", "Team discussion"),
			() => n()(`${W(ne)} 位成员 · ${W(D)} 条消息`, `${W(ne)} ${W(v).length === 1 ? "member" : "members"} · ${W(D)} ${W(_).length === 1 ? "message" : "messages"}`),
			() => n()("发送讨论消息", "Send a discussion message"),
			() => n()("写下消息…", "Write a message…"),
			() => W(S).format(W(l).length),
			() => W(S).format(2e3),
			() => W(u) || !W(l).trim(),
			() => n()("发送消息", "Send message")
		]), ta("submit", p, k), Oo(y, () => W(l), (e) => z(l, e)), q(e, r);
	}, se = (e) => {
		var t = F0(), r = B(t), i = B(r), a = V(i, !0), o = V(H(i), !0);
		I(r);
		var s = H(r, 2), c = (e) => {
			var t = P0();
			X(t, 21, () => W(ee), (e) => e.id, (e, t) => {
				var n = N0(), r = H(B(n)), i = B(r), a = V(i, !0), o = V(H(i), !0);
				I(r);
				var s = H(r), c = (e) => {
					var n = M0(), r = V(n, !0);
					U(() => {
						Z(n, "datetime", W(t).datetime), J(r, W(t).labelTime);
					}), q(e, n);
				};
				Y(s, (e) => {
					W(t).at && e(c);
				}), I(n), U(() => {
					J(a, W(t).label), J(o, W(t).detail);
				}), q(e, n);
			}), I(t), q(e, t);
		}, l = (e) => {
			var t = k0(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("暂无团队动态", "No team activity yet")]), q(e, t);
		};
		Y(s, (e) => {
			W(ee).length ? e(c) : e(l, -1);
		}), I(t), U((e, n, r) => {
			Z(t, "aria-label", e), J(a, n), J(o, r);
		}, [
			() => n()("团队通知", "Team notifications"),
			() => n()("团队动态", "Team activity"),
			() => n()("来自本地成员、消息与文件记录", "From local member, message, and file records")
		]), q(e, t);
	}, ce = (e) => {
		var t = R0(), r = B(t), i = B(r), a = V(i, !0), o = V(H(i), !0);
		I(r);
		var s = H(r, 2), c = (e) => {
			var t = A0(), r = V(t, !0);
			U((e) => J(r, e), [() => Rf(W(f).cause, n())]), q(e, t);
		};
		Y(s, (e) => {
			W(f) && e(c);
		});
		var l = H(s, 2), u = (e) => {
			var t = L0();
			X(t, 21, () => W(y), (e) => e.id, (e, t) => {
				var r = I0(), i = H(B(r)), a = B(i), o = V(a, !0), s = H(a), c = B(s), l = H(c), u = (e) => {
					var n = M0(), r = V(n, !0);
					U((e) => {
						Z(n, "datetime", W(t).date), J(r, e);
					}, [() => T(W(t).date)]), q(e, n);
				}, f = (e) => {
					var t = ma();
					U((e) => J(t, e), [() => n()("未记录日期", "No date recorded")]), q(e, t);
				};
				Y(l, (e) => {
					W(t).date ? e(u) : e(f, -1);
				}), I(s);
				var m = V(H(s), !0);
				I(i);
				var h = H(i), g = (e) => {
					var r = E0(), i = V(r, !0);
					U((e) => {
						r.disabled = W(d), J(i, e);
					}, [() => n()("下载", "Download")]), G("click", r, () => p(W(t))), q(e, r);
				};
				Y(h, (e) => {
					W(t).hasAttachment && e(g);
				}), I(r), U((e) => {
					J(o, W(t).title), J(c, `${e ?? ""} · `), J(m, W(t).detail);
				}, [() => W(t).fileName ?? te(W(t).category)]), q(e, r);
			}), I(t), q(e, t);
		}, m = (e) => {
			var t = k0(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("暂无匹配文件", "No matching files")]), q(e, t);
		};
		Y(l, (e) => {
			W(y).length ? e(u) : e(m, -1);
		}), I(t), U((e, n, r) => {
			Z(t, "aria-label", e), J(a, n), J(o, r);
		}, [
			() => n()("团队文件", "Team files"),
			() => n()("共享文件", "Shared files"),
			() => n()(`${W(O)} 份`, `${W(O)} ${W(y).length === 1 ? "file" : "files"}`)
		]), q(e, t);
	};
	Y(A, (e) => {
		W(c) === "discussion" ? e(oe) : W(c) === "notifications" ? e(se, 1) : e(ce, -1);
	}), I(ie), U((e) => Z(ae, "aria-label", e), [() => n()("团队协同分区", "Team collaboration sections")]), q(e, ie), Ze(), a();
}
na(["click"]);
// src/lib/components/ui/Switch.svelte
var V0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"checked"
]), H0 = /* @__PURE__ */ K("<span class=\"pw-switch\"><input/> <span aria-hidden=\"true\"></span></span>");
function U0(e, t) {
	Xe(t, !0);
	let n = Qo(t, "checked", 15, !1), r = /* @__PURE__ */ Yo(t, V0);
	var i = H0(), a = B(i);
	xo(a, () => ({
		...r,
		type: "checkbox",
		role: "switch"
	}), void 0, void 0, void 0, void 0, !0), ve(2), I(i), jo(a, n), q(e, i), Ze();
}
// src/workbench/PublicTunnel.svelte
var W0 = /* @__PURE__ */ K("<small role=\"alert\"> </small>"), G0 = /* @__PURE__ */ K("<strong> </strong><small> </small>", 1), K0 = /* @__PURE__ */ K("<small role=\"status\"> </small>"), q0 = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), J0 = /* @__PURE__ */ K("<section class=\"wp-settings-group\" aria-labelledby=\"wp-tunnel-title\"><header><h2 id=\"wp-tunnel-title\"> </h2> <p> </p></header> <div class=\"wp-setting-row wp-panel-address\"><span><!></span> <div class=\"user-actions\"><!> <!></div></div></section> <dialog class=\"pw-dialog\" aria-labelledby=\"wp-tunnel-dialog-title\"><form class=\"pw-form\"><h2 id=\"wp-tunnel-dialog-title\"> </h2> <p> </p> <!> <footer class=\"user-actions\"><!> <!></footer></form></dialog>", 1);
function Y0(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = /* @__PURE__ */ R(void 0), o = /* @__PURE__ */ R("start"), s = /* @__PURE__ */ R(!1), c = /* @__PURE__ */ R(!1), l = /* @__PURE__ */ R(!1), u, d = {
		plugin_missing: ["找不到 data/plugins/cloudflared.exe。放入官方 Windows x64 插件后重试。", "Place the official Windows x64 cloudflared.exe in data/plugins, then retry."],
		launch_failed: ["无法启动 Cloudflare 插件，请查看应用日志。", "Could not start the Cloudflare plugin. Check the application log."],
		exited: ["Cloudflare 插件已退出，请检查网络和应用日志。", "The Cloudflare plugin exited. Check your network and the application log."],
		timed_out: ["连接 Cloudflare 超时，请检查网络后重试。", "The connection to Cloudflare timed out. Check your network and retry."],
		rate_limited: ["Cloudflare 暂时限制了临时隧道创建（429），请稍后重试。", "Cloudflare is temporarily rate-limiting Quick Tunnel creation (429). Try again later."]
	};
	$o(() => {
		let e = !0, n;
		async function r() {
			try {
				if (!W(s)) {
					let n = await t.admin.tunnel("status");
					e && !W(s) && (z(a, n, !0), z(l, !1));
				}
			} catch {
				e && !W(s) && z(l, !0);
			} finally {
				e && (n = setTimeout(r, 1e3));
			}
		}
		return r(), () => {
			e = !1, clearTimeout(n);
		};
	});
	function f(e) {
		z(o, e, !0), z(c, !1), u.showModal();
	}
	function p() {
		u.close();
	}
	async function m(e) {
		if (e.preventDefault(), !W(s)) {
			z(s, !0), z(c, !1);
			try {
				z(a, await t.admin.tunnel(W(o)), !0), p();
			} catch {
				z(c, !0);
			} finally {
				z(s, !1);
			}
		}
	}
	var h = J0(), g = bn(h), _ = B(g), v = B(_), y = V(v, !0), b = V(H(v, 2), !0);
	I(_);
	var x = H(_, 2), S = B(x), C = B(S), w = (e) => {
		var t = W0(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("暂时无法读取发布状态。", "Publication status is unavailable.")]), q(e, t);
	}, T = (e) => {
		var t = G0(), r = bn(t), i = V(r, !0), o = V(H(r), !0);
		U((e) => {
			J(i, e), J(o, W(a).url);
		}, [() => n()("临时外网地址", "Temporary public link")]), q(e, t);
	}, E = (e) => {
		var t = K0(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("正在连接 Cloudflare…", "Connecting to Cloudflare…")]), q(e, t);
	}, ee = (e) => {
		var t = W0(), r = V(t, !0);
		U((e) => J(r, e), [() => n()(d[W(a).failure][0], d[W(a).failure][1])]), q(e, t);
	}, te = (e) => {
		var t = K0(), r = V(t, !0);
		U((e) => J(r, e), [() => W(a) ? n()("未发布", "Not published") : n()("正在读取发布状态…", "Checking publication status…")]), q(e, t);
	};
	Y(C, (e) => {
		W(l) ? e(w) : W(a)?.phase === "published" && W(a).url ? e(T, 1) : W(a)?.phase === "starting" ? e(E, 2) : W(a)?.failure ? e(ee, 3) : e(te, -1);
	}), I(S);
	var ne = H(S, 2), D = B(ne), O = (e) => {
		Of(e, {
			variant: "outline",
			onclick: () => W(a)?.url && t.copyAddress(W(a).url),
			children: (e, t) => {
				ve();
				var r = ma();
				U((e) => J(r, e), [() => n()("复制外网地址", "Copy public link")]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	};
	Y(D, (e) => {
		!W(l) && W(a)?.url && e(O);
	});
	var k = H(D, 2), re = (e) => {
		Of(e, {
			variant: "outline",
			get disabled() {
				return W(s);
			},
			onclick: () => f("stop"),
			children: (e, t) => {
				ve();
				var r = ma();
				U((e) => J(r, e), [() => n()("停止发布", "Stop publishing")]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}, ie = (e) => {
		{
			let t = /* @__PURE__ */ L(() => W(s) || !W(a) || W(l));
			Of(e, {
				get disabled() {
					return W(t);
				},
				onclick: () => f("start"),
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("发布到外网", "Publish to the Internet")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
	};
	Y(k, (e) => {
		W(a)?.phase === "starting" || W(a)?.phase === "published" ? e(re) : e(ie, -1);
	}), I(ne), I(x), I(g);
	var ae = H(g, 2), A = B(ae), oe = B(A), se = V(oe, !0), ce = H(oe, 2), le = V(ce, !0), j = H(ce, 2), M = (e) => {
		var t = q0(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("操作失败。请确认管理员仍已登录，或查看应用日志。", "Action failed. Make sure you are signed in as an administrator, or check the logs.")]), q(e, t);
	};
	Y(j, (e) => {
		W(c) && e(M);
	});
	var N = H(j, 2), ue = B(N);
	Of(ue, {
		variant: "outline",
		get disabled() {
			return W(s);
		},
		onclick: p,
		children: (e, t) => {
			ve();
			var r = ma();
			U((e) => J(r, e), [() => n()("取消", "Cancel")]), q(e, r);
		},
		$$slots: { default: !0 }
	}), Of(H(ue, 2), {
		type: "submit",
		get disabled() {
			return W(s);
		},
		children: (e, t) => {
			ve();
			var r = ma();
			U((e) => J(r, e), [() => n()("确认", "Confirm")]), q(e, r);
		},
		$$slots: { default: !0 }
	}), I(N), I(A), I(ae), Io(ae, (e) => u = e, () => u), U((e, t, n, r) => {
		J(y, e), J(b, t), J(se, n), J(le, r);
	}, [
		() => n()("临时外网访问", "Temporary public access"),
		() => n()("发布后，拿到链接的人可以打开登录页。访问工作台仍需有效账号和密码。", "Anyone with the link can open the sign-in page. A valid Workbench account is still required."),
		() => W(o) === "start" ? n()("发布到外网", "Publish to the Internet") : n()("停止发布", "Stop publishing"),
		() => W(o) === "start" ? n()("这会创建任何人都能打开的公网登录页。只用于短期试用。", "This creates a publicly reachable sign-in page. Use it only for short-term testing.") : n()("停止后，当前临时地址将失效。", "The current temporary link will stop working.")
	]), ta("cancel", ae, (e) => {
		e.preventDefault(), W(s) || p();
	}), ta("submit", A, m), q(e, h), Ze(), i();
}
// src/workbench/WorkspaceSettings.svelte
var X0 = /* @__PURE__ */ K("<div class=\"wp-setting-row wp-panel-address\"><span><small role=\"alert\"> </small></span><!></div>"), Z0 = /* @__PURE__ */ K("<div class=\"wp-setting-row wp-panel-address\"><span><strong> </strong><small> </small></span><!></div>"), Q0 = /* @__PURE__ */ K("<div class=\"wp-setting-row wp-panel-address\"><span><small role=\"status\"> </small></span></div>"), $0 = /* @__PURE__ */ K("<button type=\"button\" class=\"wp-setting-row wp-setting-action\"><span><strong> </strong><small> </small></span> <span aria-hidden=\"true\">›</span></button> <!> <!> <!>", 1), ev = /* @__PURE__ */ K("<small> </small>"), tv = /* @__PURE__ */ K("<small role=\"alert\"> </small>"), nv = /* @__PURE__ */ K("<div class=\"wp-setting-row\"><span><strong> </strong> <small> </small> <!></span> <!></div>"), rv = /* @__PURE__ */ K("<!> <section class=\"wp-settings-group\"><button type=\"button\" class=\"wp-setting-row wp-setting-action\"><span><strong> </strong><small> </small></span> <span aria-hidden=\"true\">›</span></button></section>", 1), iv = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), av = /* @__PURE__ */ K("<div class=\"wp-settings\"><section class=\"wp-settings-group\" aria-labelledby=\"wp-general-title\"><header><h2 id=\"wp-general-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input maxlength=\"40\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <div class=\"wp-setting-row\"><span><strong> </strong></span><!></div> <!></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-notification-title\"><header><h2 id=\"wp-notification-title\"> </h2><p> </p></header> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span> <!></div> <!> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label></section> <!> <section class=\"wp-settings-group\" aria-labelledby=\"wp-advanced-title\"><header><h2 id=\"wp-advanced-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div></section> <section class=\"wp-settings-group wp-about\" aria-labelledby=\"wp-about-title\"><header><h2 id=\"wp-about-title\"> </h2><p> </p></header> <p> </p></section> <!> <footer class=\"wp-settings-footer\"><span aria-live=\"polite\"> </span><!></footer></div>");
function ov(e, t) {
	Xe(t, !0);
	let n = () => Go(Yf, "$desktop", i), r = () => Go(Ds, "$t", i), [i, a] = Ko(), o = /* @__PURE__ */ R(sn(zi(() => t.data.name))), s = /* @__PURE__ */ R(sn(zi(() => t.data.compact))), c = sn(zi(() => ({
		tasks: t.data.notifications?.tasks ?? !0,
		messages: t.data.notifications?.messages ?? !0,
		email: t.data.notifications?.email ?? !1
	}))), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ R(!1), d = /* @__PURE__ */ R(sn(zi(() => t.data.startInCalendar ?? !1))), f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(!1), m = /* @__PURE__ */ R(void 0), h = /* @__PURE__ */ R(!1), g = /* @__PURE__ */ R(!1), _ = /* @__PURE__ */ R(void 0), v = `${location.origin}/personal-workbench`;
	async function y() {
		if (n() && !W(h)) {
			z(h, !0), z(g, !1), z(_, void 0);
			try {
				await n().call("open_online_panel", {});
			} catch {
				z(g, !0);
			} finally {
				z(h, !1);
			}
		}
	}
	async function b(e) {
		try {
			await navigator.clipboard.writeText(e), z(_, (e) => e("已复制地址。", "Address copied."));
		} catch {
			z(_, (t) => t(`无法复制，请手动复制：${e}`, `Could not copy. Copy this address manually: ${e}`));
		}
	}
	function x(e) {
		return JSON.stringify(e);
	}
	let S = /* @__PURE__ */ L(() => W(o).trim()), C = /* @__PURE__ */ L(() => ({
		name: W(S),
		compact: W(s),
		notifications: { ...c },
		startInCalendar: W(d)
	})), w = /* @__PURE__ */ R(sn(x(zi(() => W(C))))), T = /* @__PURE__ */ L(() => x(W(C)) === W(w) ? W(f) ? "saved" : "unchanged" : "dirty");
	function E() {
		return W(p) || W(T) === "dirty";
	}
	async function ee() {
		if (W(p) || W(T) !== "dirty") return;
		let e = {
			...W(C),
			notifications: { ...W(C).notifications }
		};
		z(p, !0), z(m, void 0);
		try {
			await t.save(e), z(w, x(e), !0), z(f, !0);
		} catch (e) {
			z(m, (t) => Rf(e, t));
		} finally {
			z(p, !1);
		}
	}
	async function te() {
		if (!W(l)) {
			z(l, !0);
			try {
				await t.enableDesktopNotifications() === "granted" && t.setDesktopNotifications(!0);
			} catch (e) {
				z(m, (t) => Rf(e, t));
			} finally {
				z(l, !1);
			}
		}
	}
	function ne() {
		z(u, !1);
		try {
			let e = hh(r()("个人工作台 · 测试通知", "Workbench · Test notification"), r()("这是一条测试通知，不会影响任务提醒。", "This test notification does not affect task reminders."), "workbench-test");
			e.onerror = () => {
				z(u, !0);
			};
		} catch (e) {
			if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			z(u, !0);
		}
	}
	function D() {
		try {
			localStorage.removeItem("portico.ssr-svelte.appearance"), window.dispatchEvent(new StorageEvent("storage", { key: "portico.ssr-svelte.appearance" }));
		} catch (e) {
			z(m, (t) => Rf(e, t));
		}
	}
	var O = { hasDraft: E }, k = av(), re = B(k), ie = B(re), ae = B(ie), A = V(ae, !0), oe = V(H(ae), !0);
	I(ie);
	var se = H(ie, 2), ce = B(se), le = B(ce), j = V(le, !0), M = V(H(le), !0);
	I(ce), Zp(H(ce), {}), I(se);
	var N = H(se, 2), ue = B(N), P = B(ue), de = V(P, !0), fe = V(H(P), !0);
	I(ue);
	var pe = H(ue);
	_o(pe), I(N);
	var F = H(N, 2), me = B(F), he = B(me), ge = V(he, !0), _e = V(H(he), !0);
	I(me), U0(H(me), {
		get checked() {
			return W(s);
		},
		set checked(e) {
			z(s, e, !0);
		}
	}), I(F);
	var ye = H(F, 2), be = B(ye), xe = B(be), Se = V(xe, !0), Ce = V(H(xe), !0);
	I(be), U0(H(be), {
		get checked() {
			return W(d);
		},
		set checked(e) {
			z(d, e, !0);
		}
	}), I(ye);
	var we = H(ye, 2), Te = B(we), Ee = V(B(Te), !0);
	I(Te), Af(H(Te), {}), I(we);
	var De = H(we, 2), Oe = (e) => {
		var n = $0(), i = bn(n), a = B(i), o = B(a), s = V(o, !0), c = V(H(o), !0);
		I(a), ve(2), I(i);
		var l = H(i, 2), u = (e) => {
			var t = X0(), n = B(t), i = V(B(n));
			I(n), Of(H(n), {
				variant: "outline",
				onclick: () => b(v),
				children: (e, t) => {
					ve();
					var n = ma();
					U((e) => J(n, e), [() => r()("复制本机地址", "Copy local address")]), q(e, n);
				},
				$$slots: { default: !0 }
			}), I(t), U((e) => J(i, `${e ?? ""} ${v}`), [() => r()("无法打开在线面板。", "Could not open the online panel.")]), q(e, t);
		};
		Y(l, (e) => {
			W(g) && e(u);
		});
		var d = H(l, 2), f = (e) => {
			var n = Z0(), i = B(n), a = B(i), o = V(a, !0), s = V(H(a), !0);
			I(i), Of(H(i), {
				variant: "outline",
				onclick: () => t.lanUrl && b(t.lanUrl),
				children: (e, t) => {
					ve();
					var n = ma();
					U((e) => J(n, e), [() => r()("复制局域网地址", "Copy LAN address")]), q(e, n);
				},
				$$slots: { default: !0 }
			}), I(n), U((e) => {
				J(o, e), J(s, t.lanUrl);
			}, [() => r()("局域网地址", "LAN address")]), q(e, n);
		};
		Y(d, (e) => {
			t.lanUrl && e(f);
		});
		var p = H(d, 2), m = (e) => {
			var t = Q0(), n = B(t), i = V(B(n), !0);
			I(n), I(t), U((e) => J(i, e), [() => W(_)(r())]), q(e, t);
		};
		Y(p, (e) => {
			W(_) && e(m);
		}), U((e, t) => {
			i.disabled = W(h), J(s, e), J(c, t);
		}, [() => r()("在线面板", "Online panel"), () => W(h) ? r()("正在打开…", "Opening…") : r()("在默认浏览器中打开本机工作台", "Open this workbench in your default browser")]), G("click", i, y), q(e, n);
	};
	Y(De, (e) => {
		n() && e(Oe);
	}), I(re);
	var ke = H(re, 2), Ae = B(ke), je = B(Ae), Me = V(je, !0), Ne = V(H(je), !0);
	I(Ae);
	var Pe = H(Ae, 2), Fe = B(Pe), Ie = B(Fe), Le = V(Ie, !0), Re = V(H(Ie), !0);
	I(Fe), U0(H(Fe), {
		get checked() {
			return c.tasks;
		},
		set checked(e) {
			c.tasks = e;
		}
	}), I(Pe);
	var ze = H(Pe, 2), Be = B(ze), Ve = B(Be), He = V(Ve, !0), Ue = V(H(Ve), !0);
	I(Be);
	var We = H(Be, 2), Ge = (e) => {
		var t = ev(), n = V(t, !0);
		U((e) => J(n, e), [() => r()("需要受支持的桌面浏览器和 HTTPS 或本地地址。", "Requires a supported desktop browser and HTTPS or a local address.")]), q(e, t);
	}, Ke = (e) => {
		var t = ev(), n = V(t, !0);
		U((e) => J(n, e), [() => r()("浏览器已阻止。请在此站点的权限设置中允许通知。", "Blocked by your browser. Allow notifications in this site’s permissions.")]), q(e, t);
	}, qe = (e) => {
		Of(e, {
			variant: "outline",
			get disabled() {
				return W(l);
			},
			onclick: te,
			children: (e, t) => {
				ve();
				var n = ma();
				U((e) => J(n, e), [() => W(l) ? r()("正在请求…", "Requesting…") : r()("开启桌面通知", "Enable desktop notifications")]), q(e, n);
			},
			$$slots: { default: !0 }
		});
	}, Je = (e) => {
		{
			let n = /* @__PURE__ */ L(() => r()("浏览器桌面通知", "Browser desktop notifications"));
			U0(e, {
				get "aria-label"() {
					return W(n);
				},
				get checked() {
					return t.desktopNotifications;
				},
				onchange: ({ currentTarget: e }) => t.setDesktopNotifications(e.checked)
			});
		}
	};
	Y(We, (e) => {
		t.desktopNotificationPermission === "unsupported" ? e(Ge) : t.desktopNotificationPermission === "denied" ? e(Ke, 1) : t.desktopNotificationPermission === "default" ? e(qe, 2) : e(Je, -1);
	}), I(ze);
	var Ye = H(ze, 2), Qe = (e) => {
		var t = nv(), n = B(t), i = B(n), a = V(i, !0), o = H(i, 2), s = V(o, !0), c = H(o, 2), l = (e) => {
			var t = tv(), n = V(t, !0);
			U((e) => J(n, e), [() => r()("发送失败，请检查浏览器和系统的通知设置。", "Could not send a notification. Check your browser and system notification settings.")]), q(e, t);
		};
		Y(c, (e) => {
			W(u) && e(l);
		}), I(n), Of(H(n, 2), {
			variant: "outline",
			onclick: ne,
			children: (e, t) => {
				ve();
				var n = ma();
				U((e) => J(n, e), [() => r()("发送测试通知", "Send test notification")]), q(e, n);
			},
			$$slots: { default: !0 }
		}), I(t), U((e, t) => {
			J(a, e), J(s, t);
		}, [() => r()("测试桌面通知", "Test desktop notification"), () => r()("立即发送一条测试通知，不必等待任务到期。", "Send a test notification now, without waiting for a task to be due.")]), q(e, t);
	};
	Y(Ye, (e) => {
		t.desktopNotificationPermission === "granted" && e(Qe);
	});
	var $e = H(Ye, 2), et = B($e), tt = B(et), nt = V(tt, !0), rt = V(H(tt), !0);
	I(et), U0(H(et), {
		get checked() {
			return c.messages;
		},
		set checked(e) {
			c.messages = e;
		}
	}), I($e);
	var it = H($e, 2), at = B(it), ot = B(at), st = V(ot, !0), ct = V(H(ot), !0);
	I(at), U0(H(at), {
		get checked() {
			return c.email;
		},
		set checked(e) {
			c.email = e;
		}
	}), I(it), I(ke);
	var lt = H(ke, 2), ut = (e) => {
		var n = rv(), i = bn(n);
		Y0(i, {
			get admin() {
				return t.admin;
			},
			copyAddress: b
		});
		var a = H(i, 2), o = B(a), s = B(o), c = B(s), l = V(c, !0), u = V(H(c), !0);
		I(s), ve(2), I(o), I(a), U((e, t, n) => {
			Z(a, "aria-label", e), o.disabled = W(T) === "dirty" || W(p), J(l, t), J(u, n);
		}, [
			() => r()("诊断", "Diagnostics"),
			() => r()("打开日志", "Open logs"),
			() => W(T) === "dirty" ? r()("请先保存设置", "Save settings first") : r()("查看后台日志与调用链", "View background logs and request traces")
		]), G("click", o, function(...e) {
			t.openLogs?.apply(this, e);
		}), q(e, n);
	};
	Y(lt, (e) => {
		t.admin && e(ut);
	});
	var dt = H(lt, 2), ft = B(dt), pt = B(ft), mt = V(pt, !0), ht = V(H(pt), !0);
	I(ft);
	var gt = H(ft, 2), _t = B(gt), vt = B(_t), yt = V(vt, !0), bt = V(H(vt), !0);
	I(_t), Of(H(_t), {
		variant: "outline",
		onclick: D,
		children: (e, t) => {
			ve();
			var n = ma();
			U((e) => J(n, e), [() => r()("重置外观", "Reset appearance")]), q(e, n);
		},
		$$slots: { default: !0 }
	}), I(gt), I(dt);
	var xt = H(dt, 2), St = B(xt), Ct = B(St), wt = V(Ct, !0), Tt = V(H(Ct), !0);
	I(St);
	var Et = V(H(St, 2), !0);
	I(xt);
	var Dt = H(xt, 2), Ot = (e) => {
		var t = iv(), n = V(t, !0);
		U((e) => J(n, e), [() => W(m)(r())]), q(e, t);
	};
	Y(Dt, (e) => {
		W(m) && e(Ot);
	});
	var kt = H(Dt, 2), At = B(kt), jt = V(At, !0), Mt = H(At);
	{
		let e = /* @__PURE__ */ L(() => W(p) || W(T) !== "dirty");
		Of(Mt, {
			get disabled() {
				return W(e);
			},
			onclick: ee,
			children: (e, t) => {
				ve();
				var n = ma();
				U((e) => J(n, e), [() => r()("保存设置", "Save settings")]), q(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	I(kt), I(k), U((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, ee, te, ne, D) => {
		J(A, e), J(oe, t), J(j, n), J(M, r), J(de, i), J(fe, a), Z(pe, "aria-label", o), Z(pe, "placeholder", s), J(ge, c), J(_e, l), J(Se, u), J(Ce, d), J(Ee, f), J(Me, p), J(Ne, m), J(Le, h), J(Re, g), J(He, _), J(Ue, v), J(nt, y), J(rt, b), J(st, x), J(ct, S), J(mt, C), J(ht, w), J(yt, T), J(bt, E), J(wt, ee), J(Tt, te), J(Et, ne), J(jt, D);
	}, [
		() => r()("通用设置", "General settings"),
		() => r()("管理工作台显示和启动方式", "Configure your workbench"),
		() => r()("界面主题", "Appearance"),
		() => r()("配色和明暗模式会保存在此浏览器", "Theme and display mode are saved in this browser"),
		() => r()("工作台名称", "Workbench name"),
		() => r()("显示在个人工作台中", "Shown in your workbench"),
		() => r()("工作台名称", "Workbench name"),
		() => r()("工作伙伴", "Work partner"),
		() => r()("紧凑布局", "Compact layout"),
		() => r()("减少列表间距，一屏显示更多内容", "Reduce spacing to show more items"),
		() => r()("启动时打开日历", "Open calendar on start"),
		() => r()("关闭时进入今日工作台", "Otherwise open Today"),
		() => r()("界面语言", "Interface language"),
		() => r()("通知设置", "Notifications"),
		() => r()("管理任务提醒和团队动态。", "Manage task reminders and team activity."),
		() => r()("任务截止提醒", "Task reminders"),
		() => r()("显示工作台到期列表和任务定时提示；不影响已导入的系统日历", "Show due tasks and timed reminders; imported calendar events are unaffected"),
		() => r()("浏览器桌面通知", "Browser desktop notifications"),
		() => r()("保持工作台打开，切到其他标签页或应用时也能收到到点提醒。此设置仅保存在当前浏览器。", "Get due reminders in other tabs or apps while the workbench stays open. This preference is saved in this browser."),
		() => r()("团队消息", "Team messages"),
		() => r()("在团队协同的通知页显示讨论动态", "Show discussions in Team activity"),
		() => r()("邮件通知", "Email notifications"),
		() => r()("当前版本只保存偏好，不发送邮件", "Preference only; email delivery is not available"),
		() => r()("高级设置", "Advanced"),
		() => r()("管理此浏览器保存的外观偏好", "Manage appearance preferences saved in this browser"),
		() => r()("外观缓存", "Appearance cache"),
		() => r()("重置配色和深色模式；不会删除工作记录", "Reset theme and dark mode; work records are kept"),
		() => r()("关于工作台", "About"),
		() => r()("个人工作台 · 本地工作管理工具", "Personal workbench · Work management"),
		() => r()("任务、项目、日程和业务记录按账号保存在服务端。语言与外观偏好保存在此浏览器。", "Tasks, projects, events, and records are stored per account on the server. Language and appearance preferences are stored in this browser."),
		() => W(T) === "saved" ? r()("设置已保存", "Settings saved") : W(T) === "dirty" ? r()("有未保存的更改", "Unsaved changes") : r()("设置未更改", "No changes")
	]), Oo(pe, () => W(o), (e) => z(o, e)), q(e, k);
	var Nt = Ze(O);
	return a(), Nt;
}
na(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-user-round.svelte
var sv = {
	name: "circle-user-round",
	size: 24,
	node: [
		["path", { d: "M17.925 20.056a6 6 0 0 0-11.851.001" }],
		["circle", {
			cx: "12",
			cy: "11",
			r: "4"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}]
	],
	aliases: ["user-circle-2"]
};
sv.node;
var cv = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function lv(e, t) {
	let n = /* @__PURE__ */ Yo(t, cv);
	us(e, Zo(() => n, { get icon() {
		return sv;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/copy.svelte
var uv = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2"
	}], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]
};
uv.node;
var dv = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fv(e, t) {
	let n = /* @__PURE__ */ Yo(t, dv);
	us(e, Zo(() => n, { get icon() {
		return uv;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lock-keyhole.svelte
var pv = {
	name: "lock-keyhole",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "16",
			r: "1"
		}],
		["rect", {
			x: "3",
			y: "10",
			width: "18",
			height: "12",
			rx: "2"
		}],
		["path", { d: "M7 10V7a5 5 0 0 1 10 0v3" }]
	]
};
pv.node;
var mv = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hv(e, t) {
	let n = /* @__PURE__ */ Yo(t, mv);
	us(e, Zo(() => n, { get icon() {
		return pv;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/log-out.svelte
var gv = {
	name: "log-out",
	size: 24,
	node: [
		["path", { d: "m16 17 5-5-5-5" }],
		["path", { d: "M21 12H9" }],
		["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }]
	]
};
gv.node;
var _v = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function vv(e, t) {
	let n = /* @__PURE__ */ Yo(t, _v);
	us(e, Zo(() => n, { get icon() {
		return gv;
	} }));
}
// src/workbench/LogSettings.svelte
var yv = /* @__PURE__ */ K("<option> </option>"), bv = /* @__PURE__ */ K("<option disabled=\"\">—</option><!>", 1), xv = /* @__PURE__ */ K("<!> ", 1), Sv = /* @__PURE__ */ K("<option> </option><!>", 1), Cv = /* @__PURE__ */ K("<button type=\"button\"> </button>"), wv = /* @__PURE__ */ K("<span aria-hidden=\"true\">—</span>"), Tv = /* @__PURE__ */ K("<span> </span>"), Ev = /* @__PURE__ */ K("<li><time> </time> <strong class=\"wp-log-level\"> </strong> <!> <span> </span><!> <!> <!> <!></li>"), Dv = /* @__PURE__ */ K("<li> </li>"), Ov = /* @__PURE__ */ K("<div class=\"wp-setting-row wp-log-toolbar\"><span><strong> </strong><small> </small></span> <div class=\"user-actions\"><label class=\"wp-log-toggle\"><!> </label> <!> <!> <!></div></div> <div class=\"wp-setting-row wp-log-controls\"><div class=\"user-actions wp-log-filters\"><!> <!> <label class=\"wp-log-search\"><!><input type=\"search\"/></label></div> <div class=\"user-actions wp-log-pager\"><small> </small><!><!></div></div> <ul class=\"wp-log-records\"></ul>", 1), kv = /* @__PURE__ */ K("<div class=\"wp-setting-row\"><small role=\"status\"> </small></div>"), Av = /* @__PURE__ */ K("<section class=\"wp-settings-group wp-log-console\" aria-labelledby=\"wp-logs-title\"><header><h2 id=\"wp-logs-title\"> </h2></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span> <!></div> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span> <!></div> <!> <!></section>");
function jv(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = {
		debug: ["调试", "Debug"],
		info: ["信息", "Info"],
		warn: ["警告", "Warning"],
		err: ["错误", "Error"]
	}, o = Object.keys(a), s = new Intl.DateTimeFormat(void 0, {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: !1
	}), c = /* @__PURE__ */ R(void 0), l = /* @__PURE__ */ R(sn([])), u = /* @__PURE__ */ R(!0), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(""), p = /* @__PURE__ */ R(""), m = /* @__PURE__ */ R(""), h = /* @__PURE__ */ R(1), g = /* @__PURE__ */ R(!1), _ = /* @__PURE__ */ R(!1), v = /* @__PURE__ */ R(void 0), y = /* @__PURE__ */ L(() => [...new Set(W(l).map((e) => e.event))].sort()), b = /* @__PURE__ */ L(() => W(f).trim().toLowerCase()), x = /* @__PURE__ */ L(() => W(l).filter((e) => (!W(d) || e.level === "warn" || e.level === "err") && (!W(p) || e.event === W(p)) && (!W(m) || e.level === W(m)) && (!W(b) || e.raw.toLowerCase().includes(W(b))))), S = /* @__PURE__ */ L(() => Math.max(1, Math.ceil(W(x).length / 10))), C = /* @__PURE__ */ L(() => Math.min(W(h), W(S))), w = /* @__PURE__ */ L(() => W(x).slice((W(C) - 1) * 10, W(C) * 10));
	cr(() => {
		if (!W(u)) return;
		let e = setInterval(() => void E(), 2e3);
		return () => clearInterval(e);
	});
	function T(e) {
		let t = [];
		for (let n of e.split("\n").reverse()) if (n) try {
			let e = JSON.parse(n);
			e && typeof e.event == "string" && Object.hasOwn(a, e.level) && t.push({
				...e,
				raw: n
			});
		} catch {}
		return t;
	}
	async function E() {
		if (!(!W(u) || W(g) || W(_))) {
			z(g, !0);
			try {
				let e = await t.admin.logs({ action: "read" });
				if (!W(u)) return;
				z(l, T(e.text ?? ""), !0), W(_) || z(c, e.level, !0), W(v) === "read_failed" && z(v, void 0);
			} catch {
				z(l, [], !0), z(v, "read_failed");
			} finally {
				z(g, !1);
			}
		}
	}
	E();
	async function ee(e) {
		if (W(c) && !W(_) && W(c) !== e) {
			z(_, !0), z(v, void 0);
			try {
				let n = await t.admin.logs({
					action: "set_level",
					level: e
				});
				z(c, n.level, !0);
			} catch {
				z(v, "failed");
			} finally {
				z(_, !1);
			}
		}
	}
	async function te() {
		try {
			await t.admin.logs({ action: "open_dir" });
		} catch {
			z(v, "failed");
		}
	}
	async function ne(e) {
		try {
			await navigator.clipboard.writeText(e), z(v, "copied");
		} catch {
			z(v, "failed");
		}
	}
	var D = Av(), O = B(D), k = V(B(O), !0);
	I(O);
	var re = H(O, 2), ie = B(re), ae = B(ie), A = V(ae, !0), oe = V(H(ae), !0);
	I(ie);
	var se = H(ie, 2);
	{
		let e = /* @__PURE__ */ L(() => n()("显示后台日志", "Show background logs"));
		U0(se, {
			get "aria-label"() {
				return W(e);
			},
			get checked() {
				return W(u);
			},
			onchange: ({ currentTarget: e }) => {
				z(u, e.checked, !0), W(u) && E();
			}
		});
	}
	I(re);
	var ce = H(re, 2), le = B(ce), j = B(le), M = V(j, !0), N = V(H(j), !0);
	I(le);
	var ue = H(le, 2);
	{
		let e = /* @__PURE__ */ L(() => W(c) ?? ""), t = /* @__PURE__ */ L(() => n()("日志级别", "Log level")), r = /* @__PURE__ */ L(() => W(_) || !W(c));
		og(ue, {
			get value() {
				return W(e);
			},
			get "aria-label"() {
				return W(t);
			},
			get disabled() {
				return W(r);
			},
			onchange: (e) => {
				let t = e.currentTarget.value;
				e.currentTarget.value = W(c) ?? "", ee(t);
			},
			children: (e, t) => {
				var r = bv(), i = bn(r);
				i.value = i.__value = "", X(H(i), 16, () => o, (e) => e, (e, t) => {
					var r = yv(), i = V(r, !0), o = {};
					U((e) => {
						J(i, e), o !== (o = t) && (r.value = (r.__value = o) ?? "");
					}, [() => n()(...a[t])]), q(e, r);
				}), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	I(ce);
	var P = H(ce, 2), de = (e) => {
		var t = Ov(), r = bn(t), i = B(r), c = B(i), u = V(c, !0), _ = V(H(c), !0);
		I(i);
		var v = H(i, 2), b = B(v), T = B(b);
		{
			let e = /* @__PURE__ */ L(() => n()("只看问题", "Problems only"));
			U0(T, {
				get "aria-label"() {
					return W(e);
				},
				get checked() {
					return W(d);
				},
				onchange: ({ currentTarget: e }) => {
					z(d, e.checked, !0), z(h, 1);
				}
			});
		}
		var ee = H(T, 1, !0);
		I(b);
		var D = H(b, 2);
		Of(D, {
			variant: "outline",
			get disabled() {
				return W(g);
			},
			onclick: E,
			children: (e, t) => {
				var r = xv(), i = bn(r);
				Im(i, { "aria-hidden": "true" });
				var a = H(i, 1, !0);
				U((e) => J(a, e), [() => n()("刷新", "Refresh")]), q(e, r);
			},
			$$slots: { default: !0 }
		});
		var O = H(D, 2);
		{
			let e = /* @__PURE__ */ L(() => !W(w).length);
			Of(O, {
				variant: "outline",
				get disabled() {
					return W(e);
				},
				onclick: () => ne(W(w).map((e) => e.raw).join("\n")),
				children: (e, t) => {
					var r = xv(), i = bn(r);
					fv(i, { "aria-hidden": "true" });
					var a = H(i, 1, !0);
					U((e) => J(a, e), [() => n()("复制当前页", "Copy current page")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		Of(H(O, 2), {
			variant: "outline",
			onclick: te,
			children: (e, t) => {
				var r = xv(), i = bn(r);
				Cp(i, { "aria-hidden": "true" });
				var a = H(i, 1, !0);
				U((e) => J(a, e), [() => n()("打开日志目录", "Open log folder")]), q(e, r);
			},
			$$slots: { default: !0 }
		}), I(v), I(r);
		var k = H(r, 2), re = B(k), ie = B(re);
		{
			let e = /* @__PURE__ */ L(() => n()("筛选日志事件", "Filter events"));
			og(ie, {
				get "aria-label"() {
					return W(e);
				},
				onchange: () => {
					z(h, 1);
				},
				get value() {
					return W(p);
				},
				set value(e) {
					z(p, e, !0);
				},
				children: (e, t) => {
					var r = Sv(), i = bn(r), a = V(i, !0);
					i.value = i.__value = "", X(H(i), 16, () => W(y), (e) => e, (e, t) => {
						var n = yv(), r = V(n, !0), i = {};
						U(() => {
							J(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
						}), q(e, n);
					}), U((e) => J(a, e), [() => n()("全部事件", "All events")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var ae = H(ie, 2);
		{
			let e = /* @__PURE__ */ L(() => n()("筛选日志级别", "Filter levels"));
			og(ae, {
				get "aria-label"() {
					return W(e);
				},
				onchange: () => {
					z(h, 1);
				},
				get value() {
					return W(m);
				},
				set value(e) {
					z(m, e, !0);
				},
				children: (e, t) => {
					var r = Sv(), i = bn(r), s = V(i, !0);
					i.value = i.__value = "", X(H(i), 16, () => o, (e) => e, (e, t) => {
						var r = yv(), i = V(r, !0), o = {};
						U((e) => {
							J(i, e), o !== (o = t) && (r.value = (r.__value = o) ?? "");
						}, [() => n()(...a[t])]), q(e, r);
					}), U((e) => J(s, e), [() => n()("全部级别", "All levels")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var A = H(ae, 2), oe = B(A);
		Vp(oe, {
			size: 16,
			"aria-hidden": "true"
		});
		var se = H(oe);
		_o(se), I(A), I(re);
		var ce = H(re, 2), le = B(ce), j = V(le, !0), M = H(le);
		{
			let e = /* @__PURE__ */ L(() => W(C) <= 1);
			Of(M, {
				variant: "outline",
				get disabled() {
					return W(e);
				},
				onclick: () => {
					z(h, W(C) - 1);
				},
				children: (e, t) => {
					var r = xv(), i = bn(r);
					c_(i, { "aria-hidden": "true" });
					var a = H(i, 1, !0);
					U((e) => J(a, e), [() => n()("上一页", "Previous")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var N = H(M);
		{
			let e = /* @__PURE__ */ L(() => W(C) >= W(S));
			Of(N, {
				variant: "outline",
				get disabled() {
					return W(e);
				},
				onclick: () => {
					z(h, W(C) + 1);
				},
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("下一页", "Next")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		I(ce), I(k);
		var ue = H(k, 2);
		X(ue, 21, () => W(w), Pa, (e, t) => {
			var r = Ev(), i = B(r), a = V(i, !0), o = H(i, 2), c = V(o, !0), l = H(o, 2), u = (e) => {
				var r = Cv(), i = V(r, !0);
				U((e, n) => {
					Z(r, "title", W(t).trace), Z(r, "aria-label", e), J(i, n);
				}, [() => n()(`复制 Trace ID ${W(t).trace}`, `Copy trace ID ${W(t).trace}`), () => W(t).trace.slice(0, 8)]), G("click", r, () => ne(W(t).trace)), q(e, r);
			}, d = (e) => {
				q(e, wv());
			};
			Y(l, (e) => {
				W(t).trace ? e(u) : e(d, -1);
			});
			var f = H(l, 2), p = V(f, !0), m = H(f), h = (e) => {
				var n = Tv(), r = V(n);
				U(() => J(r, `${W(t).method ?? ""} · ${W(t).route ?? ""}`)), q(e, n);
			};
			Y(m, (e) => {
				W(t).method && e(h);
			});
			var g = H(m, 2), _ = (e) => {
				var n = Tv();
				let r;
				var i = V(n, !0);
				U(() => {
					r = Za(n, 1, "wp-log-http", null, r, { "wp-log-http-error": W(t).status >= 400 }), J(i, W(t).status);
				}), q(e, n);
			};
			Y(g, (e) => {
				W(t).status != null && e(_);
			});
			var v = H(g, 2), y = (e) => {
				var n = Tv(), r = V(n);
				U(() => J(r, `· ${W(t).elapsed_ms ?? ""} ms`)), q(e, n);
			};
			Y(v, (e) => {
				W(t).elapsed_ms != null && e(y);
			});
			var b = H(v, 2), x = (e) => {
				var n = Tv(), r = V(n, !0);
				U(() => J(r, W(t).reason ?? W(t).error_name)), q(e, n);
			};
			Y(b, (e) => {
				(W(t).reason || W(t).error_name) && e(x);
			}), I(r), U((e, n) => {
				J(a, e), Z(o, "data-level", W(t).level), J(c, n), J(p, W(t).event);
			}, [() => W(t).unix_ms != null && Number.isFinite(W(t).unix_ms) && Math.abs(W(t).unix_ms) <= 864e13 ? s.format(W(t).unix_ms) : "—", () => W(t).level.toUpperCase()]), q(e, r);
		}, (e) => {
			var t = Dv(), r = V(t, !0);
			U((e) => J(r, e), [() => W(g) ? n()("正在读取日志…", "Loading logs…") : n()("没有匹配的日志。", "No matching logs.")]), q(e, t);
		}), I(ue), U((e, t, n, r, i, a, o) => {
			J(u, e), J(_, t), J(ee, n), Z(se, "aria-label", r), Z(se, "placeholder", i), J(j, a), Z(ue, "aria-label", o);
		}, [
			() => n()("后台日志", "Background logs"),
			() => n()(`匹配 ${W(x).length} / ${W(l).length} 条 · 本地时间`, `${W(x).length} / ${W(l).length} matching · Local time`),
			() => n()("只看问题", "Problems only"),
			() => n()("搜索日志", "Search logs"),
			() => n()("搜索 Trace ID、事件、路由", "Search trace ID, event, or route"),
			() => n()(`第 ${W(C)} / ${W(S)} 页`, `Page ${W(C)} of ${W(S)}`),
			() => n()("日志记录", "Log records")
		]), G("input", se, () => {
			z(h, 1);
		}), Oo(se, () => W(f), (e) => z(f, e)), q(e, t);
	};
	Y(P, (e) => {
		W(u) && e(de);
	});
	var fe = H(P, 2), pe = (e) => {
		var t = kv(), r = V(B(t), !0);
		I(t), U((e) => J(r, e), [() => W(v) === "copied" ? n()("已复制。", "Copied.") : W(v) === "read_failed" ? n()("无法读取日志，请确认管理员仍已登录。", "Could not read logs. Check that you are still signed in as an administrator.") : n()("操作未完成，请重试。", "Action failed. Try again.")]), q(e, t);
	};
	Y(fe, (e) => {
		W(v) && e(pe);
	}), I(D), U((e, t, n, r, i) => {
		J(k, e), J(A, t), J(oe, n), J(M, r), J(N, i);
	}, [
		() => n()("日志控制台", "Log console"),
		() => n()("显示后台日志", "Show background logs"),
		() => n()("只在本页显示时每 2 秒读取。", "Refreshes every 2 seconds while shown here."),
		() => n()("日志级别", "Log level"),
		() => n()("立即生效，下次启动继续使用。", "Applies immediately and persists across restarts.")
	]), q(e, D), Ze(), i();
}
na(["input", "click"]);
// src/workbench/UserManagement.svelte
var Mv = /* @__PURE__ */ K("<!> ", 1), Nv = /* @__PURE__ */ K("<p class=\"wp-account-notice\" role=\"status\"> </p>"), Pv = /* @__PURE__ */ K("<p class=\"wp-account-notice ws-form-error\" role=\"alert\"> </p>"), Fv = /* @__PURE__ */ K("<span class=\"wp-account-role\"> </span>"), Iv = /* @__PURE__ */ K("<div class=\"user-actions wp-account-actions\"><!> <!></div>"), Lv = /* @__PURE__ */ K("<li class=\"wp-account-row\"><span class=\"wp-account-avatar\" aria-hidden=\"true\"><!></span> <div class=\"wp-account-identity\"><strong> </strong><span> </span> <div class=\"wp-account-badges\"><span> </span> <!></div></div> <!></li>"), Rv = /* @__PURE__ */ K("<li class=\"wp-empty\"> </li>"), zv = /* @__PURE__ */ K("<ul class=\"user-list\"></ul> <footer class=\"wp-accounts-footer\"><div role=\"status\"><strong> </strong><small> </small></div> <div class=\"user-actions\"><!> <!></div></footer>", 1), Bv = /* @__PURE__ */ K("<p> </p>"), Vv = /* @__PURE__ */ K("<p class=\"account-details\"> </p>"), Hv = /* @__PURE__ */ K("<label for=\"wp-create-name\"> <span class=\"wp-required\" aria-hidden=\"true\">*</span></label> <div class=\"wp-account-field\"><!><input id=\"wp-create-name\" name=\"name\" required=\"\" maxlength=\"160\" pattern=\"(?=.*\\S)[^@]+\"/></div> <label for=\"wp-create-email\"> <span class=\"wp-required\" aria-hidden=\"true\">*</span></label> <div class=\"wp-account-field\"><!><input id=\"wp-create-email\" type=\"email\" name=\"email\" required=\"\" maxlength=\"254\"/></div>", 1), Uv = /* @__PURE__ */ K("<label for=\"wp-account-password\"> <span class=\"wp-required\" aria-hidden=\"true\">*</span></label> <div class=\"wp-account-field\"><!><input id=\"wp-account-password\" name=\"password\" autocomplete=\"new-password\" required=\"\" minlength=\"8\" maxlength=\"256\" aria-describedby=\"wp-password-hint\"/><!></div> <small id=\"wp-password-hint\"> </small>", 1), Wv = /* @__PURE__ */ K("<fieldset class=\"wp-role-group\"><legend> <span class=\"wp-required\" aria-hidden=\"true\">*</span></legend> <div class=\"wp-role-options\"><label class=\"wp-role-option\"><input type=\"radio\" name=\"role\" value=\"member\"/><span><strong> </strong><small> </small></span></label> <label class=\"wp-role-option\"><input type=\"radio\" name=\"role\" value=\"administrator\"/><span><strong> </strong><small> </small></span></label></div></fieldset> <fieldset class=\"wp-account-enable\"><legend> </legend> <!> <div><label for=\"wp-account-enabled\"> </label><small id=\"wp-account-enabled-hint\"> </small></div></fieldset>", 1), Gv = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), Kv = /* @__PURE__ */ K("<section class=\"wp-settings-group wp-accounts\" aria-labelledby=\"wp-users-title\"><header class=\"wp-accounts-head\"><div><h2 id=\"wp-users-title\"> </h2> <p> </p></div> <div class=\"user-actions\"><!> <!></div></header> <!> <!> <!> <!></section> <dialog aria-labelledby=\"wp-users-dialog-title\"><form autocomplete=\"off\"><header class=\"wp-account-dialog-head\"><div><h2 id=\"wp-users-dialog-title\"> </h2> <!></div> <!></header> <div class=\"wp-account-form-fields\"><!> <!> <!> <!> <!></div> <footer class=\"user-actions wp-account-dialog-footer\"><!> <!></footer></form></dialog>", 1);
function qv(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", r), [r, i] = Ko(), a = {
		list: (e) => e("加载账号", "Load accounts"),
		create: (e) => e("创建账号", "Create account"),
		disable: (e) => e("停用账号", "Disable account"),
		enable: (e) => e("启用账号", "Enable account"),
		reset: (e) => e("重置密码", "Reset password")
	}, o = /* @__PURE__ */ R(void 0), s = /* @__PURE__ */ R("member"), c = /* @__PURE__ */ R(!0), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ R(0), d = /* @__PURE__ */ R(sn({
		action: "list",
		offset: 0
	})), f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(void 0), m = /* @__PURE__ */ R(!1), h = /* @__PURE__ */ R(!1), g, _;
	$o(() => {
		S({
			action: "list",
			offset: 0
		});
	});
	function v(e) {
		W(f) || (e.action === "list" ? S(e) : (Pt(() => {
			_.reset(), z(d, e, !0), z(p, void 0), z(s, "member"), z(c, !0), z(l, !1);
		}), g.showModal()));
	}
	function y() {
		_.reset(), g.close();
	}
	function b(e) {
		if (e.action === "list") return t.admin.users({
			action: "list",
			offset: e.offset
		});
		if (e.action === "enable" || e.action === "disable") return t.admin.users({
			action: e.action,
			id: e.account.id
		});
		let n = _.elements.namedItem("password").value;
		if (e.action === "create") {
			let e = _.elements.namedItem("email").value.trim(), r = _.elements.namedItem("name").value.trim();
			return t.admin.users({
				action: "create",
				email: e,
				name: r,
				password: n,
				role: W(s),
				enabled: W(c)
			});
		}
		return t.admin.users({
			action: "reset",
			id: e.account.id,
			password: n
		});
	}
	function x(e) {
		e.preventDefault(), S(W(d));
	}
	async function S(e) {
		if (!W(f)) {
			z(f, !0), z(p, void 0), z(m, e.action === "list");
			try {
				let n = await b(e);
				if (e.action === "list" && "accounts" in n && Array.isArray(n.accounts)) z(o, n, !0), z(u, e.offset, !0), z(h, !1);
				else if (e.action !== "list" && "saved" in n && n.saved === !0) {
					y(), z(h, !0);
					try {
						let e = await t.admin.users({
							action: "list",
							offset: W(u)
						});
						"accounts" in e && z(o, e, !0);
					} catch {
						z(o, void 0);
					}
					return;
				} else throw Error("Unexpected manage_users response");
			} catch {
				z(p, e.action === "list" ? (e) => e("无法加载账号。请确认管理员仍已登录。", "Could not load accounts. Check that you are still signed in as an administrator.") : e.action === "create" ? (e) => e("无法创建账号。请检查用户名和邮箱是否已被使用。", "Could not create the account. Check whether the username or email is already in use.") : (e) => e("无法确认账号已更新，请刷新列表后重试。", "Could not confirm the account update. Refresh the list and try again."), !0);
			} finally {
				z(f, !1);
			}
		}
	}
	var C = Kv(), w = bn(C), T = B(w), E = B(T), ee = B(E), te = V(ee, !0), ne = V(H(ee, 2), !0);
	I(E);
	var D = H(E, 2), O = B(D);
	Of(O, {
		variant: "outline",
		get disabled() {
			return W(f);
		},
		onclick: () => v({
			action: "list",
			offset: W(u)
		}),
		children: (e, t) => {
			var r = Mv(), i = bn(r);
			Im(i, { "aria-hidden": "true" });
			var a = H(i, 1, !0);
			U((e) => J(a, e), [() => n()("刷新列表", "Refresh list")]), q(e, r);
		},
		$$slots: { default: !0 }
	}), Of(H(O, 2), {
		get disabled() {
			return W(f);
		},
		"aria-haspopup": "dialog",
		onclick: () => v({ action: "create" }),
		children: (e, t) => {
			var r = Mv(), i = bn(r);
			qp(i, { "aria-hidden": "true" });
			var o = H(i, 1, !0);
			U((e) => J(o, e), [() => a.create(n())]), q(e, r);
		},
		$$slots: { default: !0 }
	}), I(D), I(T);
	var k = H(T, 2), re = (e) => {
		var t = Nv(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("正在加载账号…", "Loading accounts…")]), q(e, t);
	};
	Y(k, (e) => {
		W(f) && !W(o) && e(re);
	});
	var ie = H(k, 2), ae = (e) => {
		var t = Nv(), r = V(t, !0);
		U((e) => J(r, e), [() => W(o) ? n()("更改已保存。", "Changes saved.") : n()("更改已保存，请刷新列表。", "Changes saved. Refresh the list.")]), q(e, t);
	};
	Y(ie, (e) => {
		W(h) && e(ae);
	});
	var A = H(ie, 2), oe = (e) => {
		var t = Pv(), r = V(t, !0);
		U((e) => J(r, e), [() => W(p)(n())]), q(e, t);
	};
	Y(A, (e) => {
		W(m) && W(p) && e(oe);
	});
	var se = H(A, 2), ce = (e) => {
		var t = zv(), r = bn(t);
		X(r, 21, () => W(o).accounts, (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ L(() => W(t).disabled ? "enable" : "disable");
			var i = Lv(), o = B(i);
			lv(B(o), { size: 22 }), I(o);
			var s = H(o, 2), c = B(s), l = V(c, !0), u = H(c), d = V(u, !0), p = H(u, 2), m = B(p);
			let h;
			var g = V(m, !0), _ = H(m, 2), y = (e) => {
				var t = Fv(), r = V(t, !0);
				U((e) => J(r, e), [() => n()("管理员", "Administrator")]), q(e, t);
			};
			Y(_, (e) => {
				W(t).administrator && e(y);
			}), I(p), I(s);
			var b = H(s, 2), x = (e) => {
				var i = Iv(), o = B(i);
				{
					let e = /* @__PURE__ */ L(() => `${a[W(r)](n())}: ${W(t).email}`);
					Of(o, {
						variant: "outline",
						get disabled() {
							return W(f);
						},
						"aria-haspopup": "dialog",
						get "aria-label"() {
							return W(e);
						},
						onclick: () => v({
							action: W(r),
							account: W(t)
						}),
						children: (e, t) => {
							ve();
							var i = ma();
							U((e) => J(i, e), [() => a[W(r)](n())]), q(e, i);
						},
						$$slots: { default: !0 }
					});
				}
				var s = H(o, 2);
				{
					let e = /* @__PURE__ */ L(() => `${a.reset(n())}: ${W(t).email}`);
					Of(s, {
						variant: "outline",
						get disabled() {
							return W(f);
						},
						"aria-haspopup": "dialog",
						get "aria-label"() {
							return W(e);
						},
						onclick: () => v({
							action: "reset",
							account: W(t)
						}),
						children: (e, t) => {
							ve();
							var r = ma();
							U((e) => J(r, e), [() => a.reset(n())]), q(e, r);
						},
						$$slots: { default: !0 }
					});
				}
				I(i), q(e, i);
			};
			Y(b, (e) => {
				W(t).protected || e(x);
			}), I(i), U((e) => {
				J(l, W(t).name), J(d, W(t).email), h = Za(m, 1, "wp-account-status", null, h, { "wp-account-disabled": W(t).disabled }), J(g, e);
			}, [() => W(t).disabled ? n()("已停用", "Disabled") : n()("已启用", "Enabled")]), q(e, i);
		}, (e) => {
			var t = Rv(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("此页没有账号。", "No accounts on this page.")]), q(e, t);
		}), I(r);
		var i = H(r, 2), s = B(i), c = B(s), l = V(c, !0), d = V(H(c), !0);
		I(s);
		var p = H(s, 2), m = B(p);
		{
			let e = /* @__PURE__ */ L(() => W(f) || W(u) === 0);
			Of(m, {
				variant: "outline",
				get disabled() {
					return W(e);
				},
				onclick: () => v({
					action: "list",
					offset: W(u) - 10
				}),
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("上一页", "Previous")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var h = H(m, 2);
		{
			let e = /* @__PURE__ */ L(() => W(f) || !W(o).hasMore);
			Of(h, {
				variant: "outline",
				get disabled() {
					return W(e);
				},
				onclick: () => v({
					action: "list",
					offset: W(u) + 10
				}),
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("下一页", "Next")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		I(p), I(i), U((e, t) => {
			J(l, e), J(d, t);
		}, [() => n()(`第 ${W(u) / 10 + 1} 页`, `Page ${W(u) / 10 + 1}`), () => n()(`共 ${W(o).total} 条记录`, `${W(o).total} total accounts`)]), q(e, t);
	};
	Y(se, (e) => {
		W(o) && e(ce);
	}), I(w);
	var le = H(w, 2);
	let j;
	var M = B(le), N = B(M), ue = B(N), P = B(ue), de = V(P, !0), fe = H(P, 2), pe = (e) => {
		var t = Bv(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("填写账号基本信息以添加新的工作台登录用户", "Enter the details for a new Workbench account.")]), q(e, t);
	};
	Y(fe, (e) => {
		W(d).action === "create" && e(pe);
	}), I(ue);
	var F = H(ue, 2);
	{
		let e = /* @__PURE__ */ L(() => n()("关闭", "Close"));
		Of(F, {
			variant: "outline",
			size: "icon-sm",
			class: "wp-account-close",
			get disabled() {
				return W(f);
			},
			get "aria-label"() {
				return W(e);
			},
			onclick: y,
			children: (e, t) => {
				P_(e, { "aria-hidden": "true" });
			},
			$$slots: { default: !0 }
		});
	}
	I(N);
	var me = H(N, 2), he = B(me), ge = (e) => {
		var t = Vv(), n = V(t, !0);
		U(() => J(n, W(d).account.email)), q(e, t);
	};
	Y(he, (e) => {
		"account" in W(d) && e(ge);
	});
	var _e = H(he, 2), ye = (e) => {
		var t = Hv(), r = bn(t), i = B(r);
		ve(), I(r);
		var a = H(r, 2), o = B(a);
		Ss(o, {
			size: 18,
			"aria-hidden": "true"
		});
		var s = H(o);
		I(a);
		var c = H(a, 2), l = B(c);
		ve(), I(c);
		var u = H(c, 2), d = B(u);
		Kf(d, {
			size: 18,
			"aria-hidden": "true"
		});
		var p = H(d);
		I(u), U((e, t, n, r, a) => {
			J(i, `${e ?? ""} `), s.readOnly = W(f), Z(s, "placeholder", t), Z(s, "title", n), J(l, `${r ?? ""} `), p.readOnly = W(f), Z(p, "placeholder", a);
		}, [
			() => n()("用户名", "Username"),
			() => n()("请输入用户名", "Enter a username"),
			() => n()("输入不含 @ 的用户名。", "Enter a username without @."),
			() => n()("邮箱地址", "Email address"),
			() => n()("请输入邮箱地址，例如 name@example.com", "Enter an email, e.g. name@example.com")
		]), q(e, t);
	};
	Y(_e, (e) => {
		W(d).action === "create" && e(ye);
	});
	var be = H(_e, 2), xe = (e) => {
		var t = Uv(), r = bn(t), i = B(r);
		ve(), I(r);
		var a = H(r, 2), o = B(a);
		hv(o, {
			size: 18,
			"aria-hidden": "true"
		});
		var s = H(o), c = H(s);
		{
			let e = /* @__PURE__ */ L(() => n()("显示密码", "Show password"));
			Of(c, {
				size: "icon-sm",
				variant: "ghost",
				get "aria-pressed"() {
					return W(l);
				},
				get "aria-label"() {
					return W(e);
				},
				onclick: () => {
					z(l, !W(l));
				},
				children: (e, t) => {
					var n = ha(), r = bn(n), i = (e) => {
						ps(e, {
							size: 18,
							"aria-hidden": "true"
						});
					}, a = (e) => {
						gs(e, {
							size: 18,
							"aria-hidden": "true"
						});
					};
					Y(r, (e) => {
						W(l) ? e(i) : e(a, -1);
					}), q(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		I(a);
		var u = V(H(a, 2), !0);
		U((e, t, n) => {
			J(i, `${e ?? ""} `), Z(s, "type", W(l) ? "text" : "password"), s.readOnly = W(f), Z(s, "placeholder", t), J(u, n);
		}, [
			() => W(d).action === "create" ? n()("初始密码", "Initial password") : n()("新密码", "New password"),
			() => W(d).action === "create" ? n()("请输入初始密码", "Enter an initial password") : n()("请输入新密码", "Enter a new password"),
			() => n()("密码长度至少 8 位。", "Use at least 8 characters.")
		]), q(e, t);
	};
	Y(be, (e) => {
		(W(d).action === "create" || W(d).action === "reset") && e(xe);
	});
	var Se = H(be, 2), Ce = (e) => {
		var t = Wv(), r = bn(t), i = B(r), a = B(i);
		ve(), I(i);
		var o = H(i, 2), l = B(o), u = B(l);
		_o(u);
		var d = H(u), p = B(d), m = V(p, !0), h = V(H(p), !0);
		I(d), I(l);
		var g = H(l, 2), _ = B(g);
		_o(_);
		var v = H(_), y = B(v), b = V(y, !0), x = V(H(y), !0);
		I(v), I(g), I(o), I(r);
		var S = H(r, 2), C = B(S), w = V(C, !0), T = H(C, 2);
		U0(T, {
			id: "wp-account-enabled",
			get checked() {
				return W(c);
			},
			onchange: ({ currentTarget: e }) => {
				z(c, e.checked, !0);
			},
			get disabled() {
				return W(f);
			},
			"aria-describedby": "wp-account-enabled-hint"
		});
		var E = H(T, 2), ee = B(E), te = V(ee, !0), ne = V(H(ee), !0);
		I(E), I(S), U((e, t, n, i, o, c, l, d) => {
			r.disabled = W(f), J(a, `${e ?? ""} `), yo(u, W(s) === "member"), J(m, t), J(h, n), yo(_, W(s) === "administrator"), J(b, i), J(x, o), J(w, c), J(te, l), J(ne, d);
		}, [
			() => n()("角色选择", "Role"),
			() => n()("普通用户", "Member"),
			() => n()("使用基础工作台，处理日常任务", "Use the workbench and manage personal tasks."),
			() => n()("管理员", "Administrator"),
			() => n()("可在桌面端管理账号、日志和外网发布", "Manage accounts, logs, and publishing in the desktop app."),
			() => n()("账号状态", "Account status"),
			() => n()("立即启用", "Enable immediately"),
			() => W(c) ? n()("创建后账号可立即登录工作台", "The account can sign in immediately.") : n()("创建后需启用才能登录工作台", "The account cannot sign in until enabled.")
		]), G("change", u, () => {
			z(s, "member");
		}), G("change", _, () => {
			z(s, "administrator");
		}), q(e, t);
	};
	Y(Se, (e) => {
		W(d).action === "create" && e(Ce);
	});
	var we = H(Se, 2), Te = (e) => {
		var t = Gv(), r = V(t, !0);
		U((e) => J(r, e), [() => W(p)(n())]), q(e, t);
	};
	Y(we, (e) => {
		W(p) && e(Te);
	}), I(me);
	var Ee = H(me, 2), De = B(Ee);
	Of(De, {
		variant: "outline",
		get disabled() {
			return W(f);
		},
		onclick: y,
		children: (e, t) => {
			ve();
			var r = ma();
			U((e) => J(r, e), [() => n()("取消", "Cancel")]), q(e, r);
		},
		$$slots: { default: !0 }
	});
	var Oe = H(De, 2);
	{
		let e = /* @__PURE__ */ L(() => W(d).action === "disable" ? "destructive" : "default");
		Of(Oe, {
			type: "submit",
			get variant() {
				return W(e);
			},
			get disabled() {
				return W(f);
			},
			children: (e, t) => {
				ve();
				var r = ma();
				U((e) => J(r, e), [() => W(f) ? n()("正在处理…", "Working…") : W(d).action === "create" ? n()("确认创建", "Create account") : a[W(d).action](n())]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	I(Ee), I(M), Io(M, (e) => _ = e, () => _), I(le), Io(le, (e) => g = e, () => g), U((e, t, n) => {
		J(te, e), J(ne, t), j = Za(le, 1, "pw-dialog wp-account-dialog", null, j, { "wp-account-create": W(d).action === "create" }), J(de, n);
	}, [
		() => n()("账号列表", "Accounts"),
		() => n()("管理员账号需要由运维人员恢复。", "Contact the operator to recover the administrator account."),
		() => a[W(d).action](n())
	]), ta("cancel", le, (e) => {
		e.preventDefault(), W(f) || y();
	}), ta("submit", M, x), q(e, C), Ze(), i();
}
na(["change"]);
// src/workbench/PersonalWorkbench.svelte
var Jv = /* @__PURE__ */ K("<a><!><span> </span></a>"), Yv = /* @__PURE__ */ K("<sup> </sup>"), Xv = /* @__PURE__ */ K("<li><button type=\"button\"><strong> </strong><small> </small></button> <button type=\"button\"> </button></li>"), Zv = /* @__PURE__ */ K("<h3> </h3> <ul></ul>", 1), Qv = /* @__PURE__ */ K("<button type=\"button\"> </button>"), $v = /* @__PURE__ */ K("<h3> </h3> <!>", 1), ey = /* @__PURE__ */ K("<p> </p>"), ty = /* @__PURE__ */ K("<button type=\"button\" class=\"tl-bell\" popovertarget=\"pw-reminders\"><!><!></button> <div id=\"pw-reminders\" popover=\"\" class=\"tl-popover pw-reminder-list\"><h2> </h2> <!> <!> <!></div>", 1), ny = /* @__PURE__ */ K("<li><button><strong> </strong><small> </small></button></li>"), ry = /* @__PURE__ */ K("<li class=\"pw-empty\"> </li>"), iy = /* @__PURE__ */ K("<section class=\"pw-card pw-search-results\"><ul class=\"pw-records\"></ul></section>"), ay = /* @__PURE__ */ K("<p class=\"pw-muted\" role=\"status\"> </p>"), oy = /* @__PURE__ */ K("<p class=\"ws-form-error\" role=\"alert\"> </p>"), sy = /* @__PURE__ */ K("<p class=\"ws-form-error pw-reminder-error\" role=\"alert\"> </p>"), cy = /* @__PURE__ */ K("<aside aria-labelledby=\"pw-reminder-title\"><div class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <div><h2 id=\"pw-reminder-title\"> </h2> <p><strong> </strong><span> </span></p></div></div> <div class=\"pw-reminder-actions\"><!> <!> <!></div> <!></aside>"), ly = /* @__PURE__ */ K("<!> ", 1), uy = /* @__PURE__ */ K("<label class=\"tl-search\"><!><input type=\"search\"/></label> <button type=\"button\" class=\"tl-profile\" popovertarget=\"ws-appearance\"><!></button> <div id=\"ws-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1), dy = /* @__PURE__ */ K("<button class=\"ws-add\" type=\"button\"><!> </button>"), fy = /* @__PURE__ */ K("<div class=\"wp-settings\"><!></div>"), py = /* @__PURE__ */ K("<section aria-labelledby=\"pw-workspace-title\"><!> <header class=\"ws-heading\"><div><h1 id=\"pw-workspace-title\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!> <!> <!></div></header> <!></section>"), my = /* @__PURE__ */ K("<!> <div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!> </a> <div class=\"pw-mobile-actions\"><button class=\"pw-menu\" type=\"button\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> </button></div> <nav class=\"pw-nav pw-nav-desktop\"><!></nav> <div class=\"pw-account-actions\"><button class=\"pw-signout\" type=\"button\"><!> </button></div> <svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg></aside> <main class=\"pw-main\"><!> <!> <p class=\"sr-only\" role=\"status\"> </p> <!> <!></main></div> <!> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\"> </h2><button type=\"button\"> </button></div> <nav class=\"pw-nav\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <!>", 1);
function hy(e, t) {
	Xe(t, !0);
	let n = () => Go(Ds, "$t", i), r = () => Go(Yf, "$desktop", i), [i, a] = Ko(), o = (e) => {
		var t = ha();
		X(bn(t), 17, () => W(u), (e) => e.id, (e, t) => {
			var n = ha(), r = bn(n), i = (e) => {
				var n = Jv(), r = B(n);
				Ja(r, () => W(t).icon, (e, t) => {
					t(e, {
						size: 18,
						"aria-hidden": "true"
					});
				});
				var i = V(H(r), !0);
				I(n), U(() => {
					Z(n, "href", "#" + W(t).id), Z(n, "aria-current", W(O) === W(t).id ? "location" : void 0), J(i, W(t).name);
				}), G("click", n, (e) => $e(e, W(t).id)), q(e, n);
			};
			Y(r, (e) => {
				(W(t).id !== "logs" && W(t).id !== "users" || W(ie)) && e(i);
			}), q(e, n);
		}), q(e, t);
	}, s = (e) => {
		let t = /* @__PURE__ */ L(() => W(De).length + W(ke).length);
		var r = ty(), i = bn(r), a = B(i);
		np(a, {
			size: 23,
			"aria-hidden": "true"
		});
		var o = H(a), s = (e) => {
			var n = Yv(), r = V(n, !0);
			U(() => J(r, W(t))), q(e, n);
		};
		Y(o, (e) => {
			W(t) && e(s);
		}), I(i);
		var c = H(i, 2), l = B(c), u = V(l, !0), d = H(l, 2), f = (e) => {
			var t = Zv(), r = bn(t), i = V(r, !0), a = H(r, 2);
			X(a, 21, () => W(De), (e) => e.id, (e, t) => {
				var r = Xv(), i = B(r), a = B(i), o = V(a, !0), s = V(H(a), !0);
				I(i);
				var c = H(i, 2), l = V(c, !0);
				I(r), U((e, n, r) => {
					J(o, W(t).title), J(s, e), c.disabled = !!W(Me), Z(c, "aria-label", n), J(l, r);
				}, [
					() => mh(W(t), W(v), n()),
					() => n()("确认提醒：", "Acknowledge: ") + W(t).title,
					() => n()("知道了", "Got it")
				]), G("click", i, () => qe(W(t))), G("click", c, () => Ke(W(t))), q(e, r);
			}), I(a), U((e) => J(i, e), [() => n()("待确认提醒", "Unacknowledged reminders")]), q(e, t);
		};
		Y(d, (e) => {
			W(De).length && e(f);
		});
		var p = H(d, 2), m = (e) => {
			var t = $v(), r = bn(t), i = V(r, !0);
			X(H(r, 2), 17, () => W(ke), (e) => e.id, (e, t) => {
				var n = Qv(), r = V(n, !0);
				U(() => J(r, W(t).title)), G("click", n, () => qe(W(t))), q(e, n);
			}), U((e) => J(i, e), [() => n()("按日期到期", "Due by date")]), q(e, t);
		};
		Y(p, (e) => {
			W(ke).length && e(m);
		});
		var h = H(p, 2), g = (e) => {
			var t = ey(), r = V(t, !0);
			U((e) => J(r, e), [() => W(Ee) ? n()("没有待处理的提醒", "No pending reminders") : n()("任务提醒已关闭", "Task reminders are off")]), q(e, t);
		};
		Y(h, (e) => {
			W(t) || e(g);
		}), I(c), Io(c, (e) => Ae = e, () => Ae), U((e, t) => {
			Z(i, "aria-label", e), J(u, t);
		}, [() => n()(`任务提醒 ${W(t)} 项`, `Task reminders: ${W(t)}`), () => n()("任务提醒", "Task reminders")]), q(e, r);
	}, c = (e) => {
		ah(e, {
			workspace: !0,
			get reminderBell() {
				return s;
			},
			get query() {
				return W(de);
			},
			set query(e) {
				z(de, e, !0);
			}
		});
	}, l = (e) => {
		var t = iy(), r = B(t);
		X(r, 21, () => W(pe), (e) => e.panel + e.id, (e, t) => {
			var n = ny(), r = B(n), i = B(r), a = V(i, !0), o = V(H(i));
			I(r), I(n), U((e) => {
				J(a, W(t).label), J(o, `${e ?? ""} · ${W(t).detail ?? ""}`);
			}, [() => W(u).find((e) => e.id === W(t).panel)?.name]), G("click", r, () => Qe(W(t).panel, { itemId: W(t).id })), q(e, n);
		}, (e) => {
			var t = ry(), r = V(t, !0);
			U((e) => J(r, e), [() => n()("没有找到匹配项目。", "No matching items.")]), q(e, t);
		}), I(r), I(t), U((e) => Z(t, "aria-label", e), [() => n()("搜索结果", "Search results")]), q(e, t);
	}, u = /* @__PURE__ */ L(() => [
		{
			id: "today",
			name: n()("今日工作台", "Today"),
			icon: dp
		},
		{
			id: "tasks",
			name: n()("任务清单", "Task list"),
			icon: mp
		},
		{
			id: "board",
			name: n()("任务看板", "Task board"),
			icon: _p
		},
		{
			id: "calendar",
			name: n()("日历视图", "Calendar"),
			icon: Ep
		},
		{
			id: "projects",
			name: n()("项目看板", "Projects"),
			icon: bp
		},
		{
			id: "files",
			name: n()("资料归档", "Files"),
			icon: Cp
		},
		{
			id: "schedule",
			name: n()("日程安排", "Schedule"),
			icon: Ep
		},
		{
			id: "reviews",
			name: n()("复盘中心", "Reviews"),
			icon: kp
		},
		{
			id: "notes",
			name: n()("工作纪要", "Notes"),
			icon: Mp
		},
		{
			id: "people",
			name: n()("团队协同", "Team"),
			icon: Fp
		},
		{
			id: "users",
			name: n()("用户管理", "User management"),
			icon: Fp
		},
		{
			id: "settings",
			name: n()("系统设置", "Settings"),
			icon: Rp
		},
		{
			id: "logs",
			name: n()("诊断日志", "Diagnostic logs"),
			icon: cp
		}
	]), d = /* @__PURE__ */ L(() => ({
		tasks: n()("新建任务", "New task"),
		projects: n()("新建项目", "New project"),
		files: n()("上传", "Upload"),
		schedule: n()("新建日程", "New event"),
		reviews: n()("发起复盘", "New review"),
		notes: n()("新建纪要", "New note"),
		people: n()("添加成员", "Add member")
	})), f = /* @__PURE__ */ L(() => ({
		calendar: n()("查看日程安排，规划工作时间", "See upcoming events and plan your time"),
		projects: n()("可视化管理项目进度", "Track project progress"),
		files: n()("统一管理项目资料与文档", "Organize project files and documents"),
		schedule: n()("管理工作日程，合理安排时间", "Manage your work schedule"),
		reviews: n()("总结经验，持续改进", "Capture lessons and next steps"),
		notes: n()("记录会议要点，沉淀知识", "Keep meeting notes and decisions"),
		people: n()("高效协作，共同前进", "Organize team records and discussions"),
		settings: n()("个性化配置，提升效率", "Set up your workbench"),
		logs: n()("查看请求、桌面运行和外网发布记录", "Inspect requests, desktop activity, and publication events"),
		users: n()("管理可以登录工作台的账号", "Manage who can sign in to the workbench")
	}));
	function p() {
		let e = location.hash.split("?")[0];
		return W(u).find((t) => "#" + t.id === e)?.id ?? (e === "#mine" ? "tasks" : !e && W(D).startInCalendar ? "calendar" : "today");
	}
	let m = "#tasks?status=pending";
	function h() {
		let e = new URLSearchParams(location.hash.split("?")[1]).get("scope");
		return e === "due" || e === "urgent" || e === "done" ? e : "";
	}
	let g = /* @__PURE__ */ R(sn(qm())), _ = /* @__PURE__ */ R(480), v = /* @__PURE__ */ R(0), y = 0, b = 0, x = /* @__PURE__ */ R(void 0), S = "portico.personal-workbench.desktop-notifications";
	function C() {
		return window.isSecureContext && typeof Notification < "u" ? Notification.permission : "unsupported";
	}
	function w() {
		try {
			return localStorage.getItem(S) === "true";
		} catch {
			return !1;
		}
	}
	let T = /* @__PURE__ */ R(sn(C())), E = /* @__PURE__ */ R(sn(w())), ee = /* @__PURE__ */ R(sn(document.hidden || !document.hasFocus())), te = /* @__PURE__ */ new Set(), ne = /* @__PURE__ */ R(sn(h())), D = /* @__PURE__ */ R(sn({
		tasks: [],
		projects: [],
		schedule: [],
		files: [],
		reviews: [],
		notes: [],
		people: [],
		name: "",
		compact: !1,
		messages: [],
		notifications: {
			tasks: !0,
			messages: !0,
			email: !1
		},
		startInCalendar: !1
	})), O = /* @__PURE__ */ R(sn(p())), k = /* @__PURE__ */ R(void 0), re = /* @__PURE__ */ R(!1), ie = /* @__PURE__ */ L(() => r() && W(k)?.userManagement === !0 ? qf(r()) : null);
	cr(() => {
		if (z(k, void 0), z(re, !1), !r()) return;
		let e = !0;
		return z(re, !0), Ff.access().then((t) => {
			e && z(k, t, !0);
		}, () => {}).finally(() => {
			e && z(re, !1);
		}), () => {
			e = !1;
		};
	});
	let ae = /* @__PURE__ */ R(sn(new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "")), A = /* @__PURE__ */ R(void 0), oe = /* @__PURE__ */ R(sn(location.hash === m ? "pending" : "")), se = /* @__PURE__ */ R(sn(location.hash === "#board?view=status" ? "status" : "matrix")), ce = /* @__PURE__ */ L(() => W(u).find((e) => e.id === W(O))), le = /* @__PURE__ */ L(() => W(O) in W(f) ? W(O) : null), j = /* @__PURE__ */ L(() => W(O) === "today" || W(O) === "board" || W(O) === "tasks" ? "tasks" : W(O) === "calendar" ? "schedule" : W(O) in W(d) ? W(O) : null), M = /* @__PURE__ */ R(void 0), N, ue, P = /* @__PURE__ */ R(!1), de = /* @__PURE__ */ R(""), fe = /* @__PURE__ */ L(() => W(de).trim().toLowerCase()), pe = /* @__PURE__ */ L(() => W(fe) ? [
		...W(D).tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: As(n(), e.status)
		})),
		...W(D).projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...W(D).schedule.map((e) => ({
			panel: "schedule",
			id: e.id,
			label: e.title,
			detail: `${e.date} ${e.time}`
		})),
		...[
			"files",
			"reviews",
			"notes",
			"people"
		].flatMap((e) => W(D)[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(W(fe))) : []), F, me = /* @__PURE__ */ R(void 0), he = !1, ge = 0, _e = 0;
	function ye() {
		return xe?.open || F?.hasDraft() || W(me)?.hasDraft() || !!document.querySelector("dialog[open]");
	}
	async function be(e) {
		ge++, _e++;
		try {
			return await e();
		} finally {
			ge--;
		}
	}
	let xe, Se, Ce = /* @__PURE__ */ R(void 0), we = /* @__PURE__ */ R(void 0), Te = /* @__PURE__ */ R(0), Ee = /* @__PURE__ */ L(() => W(D).notifications?.tasks !== !1), De = /* @__PURE__ */ L(() => W(Ee) ? fh(W(D).tasks, W(v)) : []), Oe = /* @__PURE__ */ L(() => W(De).filter((e) => dh(e, W(v)))), ke = /* @__PURE__ */ L(() => W(Ee) ? W(D).tasks.filter((e) => e.status !== "completed" && !e.dueTime && e.dueDate && e.dueDate <= W(g)) : []), Ae, je = /* @__PURE__ */ L(() => W(Oe)[0] ?? W(De)[0]), Me = /* @__PURE__ */ R(void 0), Ne = /* @__PURE__ */ R(void 0), Pe = /* @__PURE__ */ R(void 0), Fe = /* @__PURE__ */ R(!0), Ie = /* @__PURE__ */ R(!1), Le = /* @__PURE__ */ R(void 0);
	async function Re() {
		if (!W(Ie)) {
			z(Ie, !0), z(Le, void 0);
			try {
				await Ff.logout(), location.replace("/login");
			} catch (e) {
				z(Le, e, !0), z(Ie, !1);
			}
		}
	}
	let ze = /* @__PURE__ */ R(0);
	function Be(e) {
		z(D, e.workspace, !0), z(g, e.today, !0), z(_, e.utcOffsetMinutes, !0), y = e.serverTime, z(x, W(x) ?? y, !0), b = Date.now(), z(v, y, !0), nn(ze);
	}
	async function Ve() {
		if (he || ge || ye()) return !1;
		he = !0;
		let e = _e;
		try {
			let t = await Ff.workspace();
			return e !== _e || ye() ? !1 : (Be(t), !0);
		} catch (e) {
			return z(Pe, (t) => Rf(e, t)), e?.status === 401 && location.replace("/login"), !1;
		} finally {
			z(Fe, !1), he = !1;
		}
	}
	Ve().then((e) => {
		e && !location.hash && z(O, p(), !0);
	});
	function He() {
		let e = W(ee);
		Ue(), e && !W(ee) && !W(Fe) && Ve();
	}
	function Ue() {
		z(T, C(), !0), z(ee, document.hidden || !document.hasFocus(), !0), y && (z(v, y + Math.floor((Date.now() - b) / 1e3)), z(g, (/* @__PURE__ */ new Date((W(v) + W(_) * 60) * 1e3)).toISOString().slice(0, 10), !0));
	}
	async function We() {
		return typeof Notification > "u" || !window.isSecureContext ? "unsupported" : (z(T, await Notification.requestPermission(), !0), W(T));
	}
	function Ge(e) {
		z(E, e, !0);
		try {
			localStorage.setItem(S, String(e));
		} catch {}
	}
	async function Ke(e) {
		if (W(Me) || e.reminderAt == null || e.reminderVersion == null) return;
		let t = ph(e);
		z(Me, t, !0), z(Ne, void 0);
		try {
			let { id: n, reminderVersion: r, reminderAt: i } = e;
			await be(() => Ff.acknowledgeReminder(n, r, i));
			let a = W(D).tasks.find((e) => ph(e) === t);
			a && (a.reminderAcknowledged = !0);
		} catch (e) {
			z(Ne, (t) => Rf(e, t));
		} finally {
			z(Me, void 0);
		}
	}
	async function qe(e) {
		Ae?.matches(":popover-open") && Ae.hidePopover(), await Qe("tasks", { itemId: e.id }), await et("tasks", void 0, e);
	}
	cr(() => {
		let e = W(x);
		if (e != null) for (let t of W(Oe)) {
			let r = ph(t);
			if (!(t.dueAt <= e || te.has(r)) && (te.add(r), W(E) && W(ee) && W(T) === "granted")) try {
				hh(n()("任务时间到了", "Task due now"), `${t.title}\n${mh(t, W(v), n())}`, r);
			} catch (e) {
				if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			}
		}
	}), cr(() => {
		let e = window.setInterval(Ue, 2e3);
		return () => window.clearInterval(e);
	});
	function Je() {
		N.open && !ue.getClientRects().length && (N.close(), W(M)?.focus());
	}
	function Ye() {
		z(O, p(), !0), z(oe, location.hash === m ? "pending" : "", !0), z(ne, h(), !0), z(ae, W(O) === "tasks" ? new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "" : "", !0), z(se, location.hash === "#board?view=status" ? "status" : "matrix", !0), N.open && N.close(), z(de, ""), z(Pe, void 0);
	}
	async function Qe(e, { create: t = !1, itemId: n, pending: r = !1, scope: i = "" } = {}) {
		let a = r ? m : i ? `#${e}?scope=${i}` : "#" + e;
		a !== location.hash && (e !== "today" || location.hash || W(D).startInCalendar) && history.pushState(null, "", a), Ye(), await Pi(), n && W(A) && e === "tasks" ? await W(A).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? W(M))?.focus(), t && W(j) && await et(W(j)));
	}
	function $e(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), Qe(t));
	}
	async function et(e, t, n, r, i) {
		_e++, e === "tasks" ? (Se = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, z(Ce, t, !0), z(we, n, !0), nn(Te), await Pi(), xe.showModal(), xe.querySelector("input[name=title]")?.focus()) : await F.open(e, r, i);
	}
	async function tt(e, t) {
		if (window.confirm(n()(`删除「${t.title}」？此操作无法撤销。`, `Delete “${t.title}”? This cannot be undone.`))) try {
			await be(() => Ff.deleteEntry(t.id)), W(D)[e] = W(D)[e].filter((e) => e.id !== t.id), z(Pe, (e) => e(`已移除：${t.title}`, `Removed: ${t.title}`));
		} catch (e) {
			z(Pe, (t) => Rf(e, t));
		}
	}
	async function nt(e) {
		let t = await be(() => Ff.message(e));
		W(D).messages = [...W(D).messages ?? [], t];
	}
	async function rt(e) {
		let t = W(D).messages?.find((t) => t.id === e);
		if (t) try {
			let n = await be(() => Ff.like(e, !t.liked));
			W(D).messages = W(D).messages?.map((t) => t.id === e ? n : t);
		} catch (e) {
			z(Pe, (t) => Rf(e, t));
		}
	}
	async function it(e) {
		Object.assign(W(D), await be(() => Ff.saveSettings(e)));
	}
	async function at(e, t) {
		try {
			let n = await be(() => Ff.updateEntry(t.id, { completed: t.completed }));
			W(D)[e] = W(D)[e].map((e) => e.id === n.id ? n : e);
		} catch (e) {
			z(Pe, (t) => Rf(e, t));
		}
	}
	async function ot(e) {
		let t = W(we), n = await be(() => t ? Ff.updateTask(t.id, {
			...e,
			revision: t.revision,
			dueDate: e.dueDate ?? null,
			dueTime: e.dueTime ?? null,
			description: e.description ?? "",
			tags: e.tags ?? [],
			subtasks: e.subtasks ?? []
		}) : Ff.createTask({
			...e,
			status: W(Ce)?.status
		}));
		W(D).tasks = t ? W(D).tasks.map((e) => e.id === t.id ? n : e) : [...W(D).tasks, n], xe.close(), z(Pe, (t) => t(`已保存：${e.title}`, `Saved: ${e.title}`));
	}
	async function st(e, t) {
		let n = W(D).tasks.find((t) => t.id === e);
		if (!n) return;
		let r = {
			...t,
			revision: n.revision
		};
		Object.hasOwn(t, "dueDate") && (r.dueDate = t.dueDate ?? null), Object.hasOwn(t, "dueTime") && (r.dueTime = t.dueTime ?? null);
		try {
			let t = await be(() => Ff.updateTask(e, r));
			W(D).tasks = W(D).tasks.map((n) => n.id === e ? t : n);
		} catch (e) {
			z(Pe, (t) => Rf(e, t));
		}
	}
	async function ct(e, t) {
		let n = W(D).tasks.find((t) => t.id === e);
		if (n && n.status !== t) try {
			let r = await be(() => Ff.updateTask(e, {
				status: t,
				revision: n.revision
			}));
			W(D).tasks = W(D).tasks.map((t) => t.id === e ? r : t);
		} catch (e) {
			z(Pe, (t) => Rf(e, t));
		}
	}
	async function lt(e, t) {
		try {
			let n = new Set(e), r = W(D).tasks.filter((e) => n.has(e.id)).map(({ id: e, revision: t }) => ({
				id: e,
				revision: t
			}));
			if (r.length !== n.size) throw Error("Task selection is stale");
			let i = await be(() => Ff.batchStatus(r, t));
			W(D).tasks = W(D).tasks.map((e) => i.find((t) => t.id === e.id) ?? e);
		} catch (e) {
			throw z(Pe, (t) => Rf(e, t)), e;
		}
	}
	async function ut() {
		await Ve() && z(Pe, (e) => e("工作台数据已刷新", "Workbench refreshed"));
	}
	var dt = my();
	ta("popstate", un, Ye), ta("hashchange", un, Ye), ta("focus", un, He), ta("blur", un, Ue), ta("resize", un, Je), ta("storage", un, (e) => {
		(e.key === S || e.key === null) && z(E, w(), !0);
	}), ta("visibilitychange", dn, He);
	var ft = bn(dt), pt = (e) => {
		var t = ay(), r = V(t, !0);
		U((e) => J(r, e), [() => n()("工作台加载中…", "Loading workbench…")]), q(e, t);
	};
	Y(ft, (e) => {
		W(Fe) && e(pt);
	});
	var mt = H(ft, 2);
	let ht;
	var gt = B(mt), _t = B(gt), vt = B(_t);
	rh(vt, {});
	var yt = H(vt, 1, !0);
	I(_t);
	var bt = H(_t, 2), xt = B(bt), St = B(xt);
	Wp(St, {
		size: 20,
		"aria-hidden": "true"
	});
	var Ct = H(St, 1, !0);
	I(xt), Io(xt, (e) => ue = e, () => ue), I(bt);
	var wt = H(bt, 2);
	o(B(wt)), I(wt);
	var Tt = H(wt, 2), Et = B(Tt), Dt = B(Et);
	vv(Dt, {
		size: 18,
		"aria-hidden": "true"
	});
	var Ot = H(Dt, 1, !0);
	I(Et), I(Tt), ve(2), I(gt);
	var kt = H(gt, 2), At = B(kt), jt = (e) => {
		var t = oy(), r = V(t, !0);
		U((e) => J(r, e), [() => Rf(W(Le), n())]), q(e, t);
	};
	Y(At, (e) => {
		W(Le) && e(jt);
	});
	var Mt = H(At, 2), Nt = (e) => {
		var t = ay(), r = V(t, !0);
		U((e) => J(r, e), [() => W(Pe)(n())]), q(e, t);
	};
	Y(Mt, (e) => {
		W(Pe) && e(Nt);
	});
	var Pt = H(Mt, 2), Ft = V(Pt, !0), It = H(Pt, 2), Lt = (e) => {
		let t = /* @__PURE__ */ L(() => W(je)), r = /* @__PURE__ */ L(() => dh(W(t), W(v)));
		var i = cy();
		let a;
		var o = B(i), s = B(o);
		np(B(s), {
			size: 22,
			"aria-hidden": "true"
		}), I(s);
		var c = H(s, 2), l = B(c), u = V(l, !0), d = H(l, 2), f = B(d), p = V(f, !0), m = V(H(f), !0);
		I(d), I(c), I(o);
		var h = H(o, 2), g = B(h), _ = (e) => {
			Of(e, {
				variant: "ghost",
				popovertarget: "pw-reminders",
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()(`全部提醒（${W(De).length}）`, `All reminders (${W(De).length})`)]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		Y(g, (e) => {
			W(De).length > 1 && e(_);
		});
		var y = H(g, 2);
		Of(y, {
			variant: "outline",
			onclick: () => qe(W(t)),
			children: (e, t) => {
				ve();
				var r = ma();
				U((e) => J(r, e), [() => n()("查看任务", "View task")]), q(e, r);
			},
			$$slots: { default: !0 }
		});
		var b = H(y, 2);
		{
			let e = /* @__PURE__ */ L(() => !!W(Me));
			Of(b, {
				get disabled() {
					return W(e);
				},
				onclick: () => Ke(W(t)),
				children: (e, t) => {
					ve();
					var r = ma();
					U((e) => J(r, e), [() => n()("知道了", "Got it")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		I(h);
		var x = H(h, 2), S = (e) => {
			var t = sy(), r = V(t, !0);
			U((e) => J(r, e), [() => W(Ne)(n())]), q(e, t);
		};
		Y(x, (e) => {
			W(Ne) && e(S);
		}), I(i), U((e, n) => {
			a = Za(i, 1, "pw-reminder-banner", null, a, { due: W(r) }), J(u, e), J(p, W(t).title), J(m, n);
		}, [() => W(r) ? n()("任务已到时间", "Task due now") : n()("任务即将到期", "Task due soon"), () => mh(W(t), W(v), n())]), q(e, i);
	};
	Y(It, (e) => {
		W(je) && e(Lt);
	});
	var Rt = H(It, 2), zt = (e) => {
		{
			let t = /* @__PURE__ */ L(() => W(D).name || n()("工作伙伴", "Work partner"));
			Io(O_(e, {
				get tasks() {
					return W(D).tasks;
				},
				get projects() {
					return W(D).projects;
				},
				get today() {
					return W(g);
				},
				get now() {
					return W(v);
				},
				get reminderBell() {
					return s;
				},
				get owner() {
					return W(t);
				},
				setStatus: ct,
				batchStatus: lt,
				createTask: (e, t) => {
					e.focus({ preventScroll: !0 }), et("tasks", t);
				},
				editTask: (e, t) => {
					t.focus({ preventScroll: !0 }), et("tasks", void 0, e);
				},
				get heading() {
					return W(M);
				},
				set heading(e) {
					z(M, e, !0);
				},
				get project() {
					return W(ae);
				},
				set project(e) {
					z(ae, e, !0);
				},
				get filter() {
					return W(oe);
				},
				set filter(e) {
					z(oe, e, !0);
				},
				get scope() {
					return W(ne);
				},
				set scope(e) {
					z(ne, e, !0);
				}
			}), (e) => z(A, e, !0), () => W(A));
		}
	}, Bt = (e) => {
		{
			let t = /* @__PURE__ */ L(() => W(fe) ? l : void 0);
			Kg(e, {
				get tasks() {
					return W(D).tasks;
				},
				get projects() {
					return W(D).projects;
				},
				get today() {
					return W(g);
				},
				get initialView() {
					return W(se);
				},
				update: st,
				get toolbar() {
					return c;
				},
				get searchResults() {
					return W(t);
				},
				createTask: (e, t, n) => {
					t.focus({ preventScroll: !0 }), et("tasks", {
						...e,
						status: n
					});
				},
				get heading() {
					return W(M);
				},
				set heading(e) {
					z(M, e, !0);
				}
			});
		}
	}, Vt = (e) => {
		Ih(e, {
			get data() {
				return W(D);
			},
			get today() {
				return W(g);
			},
			get now() {
				return W(v);
			},
			get reminderBell() {
				return s;
			},
			open: Qe,
			refresh: ut,
			createTask: (e, t) => {
				e.focus({ preventScroll: !0 }), et("tasks", t);
			},
			editTask: (e, t) => {
				t.focus({ preventScroll: !0 }), et("tasks", void 0, e);
			},
			setStatus: ct,
			get heading() {
				return W(M);
			},
			set heading(e) {
				z(M, e, !0);
			}
		});
	}, Ht = (e) => {
		var t = py();
		let r;
		var i = B(t), a = (e) => {
			Of(e, {
				class: "wp-log-back",
				variant: "ghost",
				onclick: () => Qe("settings"),
				children: (e, t) => {
					var r = ly(), i = bn(r);
					ap(i, { "aria-hidden": "true" });
					var a = H(i, 1, !0);
					U((e) => J(a, e), [() => n()("返回系统设置", "Back to settings")]), q(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		Y(i, (e) => {
			W(O) === "logs" && e(a);
		});
		var o = H(i, 2), c = B(o), l = B(c), u = V(l, !0);
		Io(l, (e) => z(M, e), () => W(M));
		var p = V(H(l), !0);
		I(c);
		var m = H(c, 2), h = B(m);
		s(h);
		var _ = H(h, 2), v = (e) => {
			var t = uy(), r = bn(t), i = B(r);
			Vp(i, {
				size: 20,
				"aria-hidden": "true"
			});
			var a = H(i);
			_o(a), I(r);
			var o = H(r, 2);
			rh(B(o), {}), I(o);
			var s = H(o, 2);
			Zp(B(s), {}), I(s), U((e, t, n) => {
				Z(a, "aria-label", e), Z(a, "placeholder", t), Z(o, "aria-label", n);
			}, [
				() => n()(`搜索${W(ce).name}`, `Search ${W(ce).name.toLowerCase()}`),
				() => n()(`搜索${W(ce).name}…`, `Search ${W(ce).name.toLowerCase()}…`),
				() => n()("外观设置", "Appearance")
			]), Oo(a, () => W(de), (e) => z(de, e)), q(e, t);
		};
		Y(_, (e) => {
			W(le) !== "settings" && W(le) !== "logs" && W(le) !== "users" && e(v);
		});
		var y = H(_, 2), b = (e) => {
			var t = dy(), n = B(t);
			qp(n, {
				size: 18,
				"aria-hidden": "true"
			});
			var r = H(n, 1, !0);
			I(t), U(() => J(r, W(d)[W(j)])), G("click", t, () => W(j) && et(W(j))), q(e, t);
		};
		Y(y, (e) => {
			W(j) && W(le) !== "projects" && W(le) !== "calendar" && e(b);
		}), I(m), I(o);
		var x = H(o, 2), S = (e) => {
			{
				let t = /* @__PURE__ */ L(() => W(O) === "calendar");
				T1(e, {
					get appointments() {
						return W(D).schedule;
					},
					get today() {
						return W(g);
					},
					get calendar() {
						return W(t);
					},
					get query() {
						return W(de);
					},
					create: (e) => et("schedule", void 0, void 0, void 0, e)
				});
			}
		}, C = (e) => {
			z1(e, {
				get projects() {
					return W(D).projects;
				},
				get tasks() {
					return W(D).tasks;
				},
				get today() {
					return W(g);
				},
				get query() {
					return W(de);
				},
				create: () => et("projects")
			});
		}, w = (e) => {
			let t = /* @__PURE__ */ L(() => W(O));
			var n = ha();
			Ta(bn(n), () => W(t), (e) => {
				T0(e, {
					get kind() {
						return W(t);
					},
					get entries() {
						return W(D)[W(t)];
					},
					get query() {
						return W(de);
					},
					get today() {
						return W(g);
					},
					create: () => et(W(t)),
					edit: (e) => et(W(t), void 0, void 0, e),
					remove: (e) => tt(W(t), e),
					update: (e) => at(W(t), e)
				});
			}), q(e, n);
		}, ee = (e) => {
			{
				let t = /* @__PURE__ */ L(() => W(D).messages ?? []), n = /* @__PURE__ */ L(() => W(D).notifications?.messages);
				B0(e, {
					get people() {
						return W(D).people;
					},
					get files() {
						return W(D).files;
					},
					get messages() {
						return W(t);
					},
					get query() {
						return W(de);
					},
					send: nt,
					toggleLike: rt,
					get messagesEnabled() {
						return W(n);
					}
				});
			}
		}, te = (e) => {
			var t = ha(), n = bn(t), r = (e) => {
				var t = ha();
				Ta(bn(t), () => W(ze), (e) => {
					{
						let t = /* @__PURE__ */ L(() => W(k)?.lanUrl ?? void 0);
						Io(ov(e, {
							get data() {
								return W(D);
							},
							get admin() {
								return W(ie);
							},
							get lanUrl() {
								return W(t);
							},
							openLogs: () => void Qe("logs"),
							save: it,
							get desktopNotificationPermission() {
								return W(T);
							},
							get desktopNotifications() {
								return W(E);
							},
							enableDesktopNotifications: We,
							setDesktopNotifications: Ge
						}), (e) => z(me, e, !0), () => W(me));
					}
				}), q(e, t);
			};
			Y(n, (e) => {
				W(Fe) || e(r);
			}), q(e, t);
		}, ne = (e) => {
			var t = fy(), r = B(t), i = (e) => {
				qv(e, { get admin() {
					return W(ie);
				} });
			}, a = (e) => {
				var t = ay(), r = V(t, !0);
				U((e) => J(r, e), [() => W(re) ? n()("正在检查权限…", "Checking access…") : n()("用户管理仅在桌面管理员登录后可用。", "User management requires a signed-in desktop administrator.")]), q(e, t);
			};
			Y(r, (e) => {
				W(ie) ? e(i) : e(a, -1);
			}), I(t), q(e, t);
		}, ae = (e) => {
			var t = fy(), r = B(t), i = (e) => {
				jv(e, { get admin() {
					return W(ie);
				} });
			}, a = (e) => {
				var t = ay(), r = V(t, !0);
				U((e) => J(r, e), [() => W(re) ? n()("正在检查权限…", "Checking access…") : n()("诊断日志仅在桌面管理员登录后可用。", "Diagnostic logs require a signed-in desktop administrator.")]), q(e, t);
			};
			Y(r, (e) => {
				W(ie) ? e(i) : e(a, -1);
			}), I(t), q(e, t);
		};
		Y(x, (e) => {
			W(O) === "calendar" || W(O) === "schedule" ? e(S) : W(O) === "projects" ? e(C, 1) : W(O) === "files" || W(O) === "reviews" || W(O) === "notes" ? e(w, 2) : W(O) === "people" ? e(ee, 3) : W(O) === "settings" ? e(te, 4) : W(O) === "users" ? e(ne, 5) : W(O) === "logs" && e(ae, 6);
		}), I(t), U(() => {
			r = Za(t, 1, "ws-panel", null, r, {
				"ws-account-page": W(O) === "users",
				"ws-log-page": W(O) === "logs"
			}), J(u, W(ce).name), J(p, W(f)[W(le)]);
		}), q(e, t);
	};
	Y(Rt, (e) => {
		W(O) === "tasks" ? e(zt) : W(O) === "board" ? e(Bt, 1) : W(O) === "today" ? e(Vt, 2) : W(le) && e(Ht, 3);
	}), I(kt), I(mt);
	var Ut = H(mt, 2);
	{
		let e = /* @__PURE__ */ L(() => !!W(Me));
		Q_(Ut, {
			get dueTasks() {
				return W(Oe);
			},
			get openedAt() {
				return W(x);
			},
			get acknowledging() {
				return W(e);
			},
			get error() {
				return W(Ne);
			},
			acknowledge: Ke,
			view: qe
		});
	}
	var Wt = H(Ut, 2), Gt = B(Wt), Kt = B(Gt), qt = V(Kt, !0), Jt = H(Kt), Yt = V(Jt, !0);
	I(Gt);
	var Xt = H(Gt, 2);
	o(B(Xt)), I(Xt), I(Wt), Io(Wt, (e) => N = e, () => N);
	var Zt = H(Wt, 2);
	Ta(B(Zt), () => W(Te), (e) => {
		J_(e, {
			get projects() {
				return W(D).projects;
			},
			get defaults() {
				return W(Ce);
			},
			get existing() {
				return W(we);
			},
			get utcOffsetMinutes() {
				return W(_);
			},
			close: () => xe.close(),
			save: ot
		});
	}), I(Zt), Io(Zt, (e) => xe = e, () => xe), Io(t0(H(Zt, 2), {
		get labels() {
			return W(d);
		},
		get today() {
			return W(g);
		},
		get data() {
			return W(D);
		},
		onSaved: (e) => z(Pe, e, !0)
	}), (e) => F = e, () => F), U((e, t, n, r, i, a, o, s, c) => {
		ht = Za(mt, 1, "pw-shell list-shell", null, ht, {
			"ws-admin-shell": W(O) === "logs" || W(O) === "users",
			compact: W(D).compact,
			"board-shell": W(O) === "board"
		}), J(yt, e), Z(xt, "aria-label", t), Z(xt, "aria-expanded", W(P)), J(Ct, n), Z(wt, "aria-label", r), Et.disabled = W(Ie), J(Ot, i), J(Ft, a), J(qt, o), J(Yt, s), Z(Xt, "aria-label", c);
	}, [
		() => n()("个人工作台", "Workbench"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("菜单", "Menu"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("退出登录", "Sign out"),
		() => W(je) ? n()(`${W(De).length} 项待确认提醒：${W(je).title}`, `${W(De).length} pending ${W(De).length === 1 ? "reminder" : "reminders"}: ${W(je).title}`) : "",
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("关闭", "Close"),
		() => n()("工作台菜单", "Workbench menu")
	]), G("click", _t, (e) => $e(e, "today")), G("click", xt, () => {
		N.showModal(), z(P, !0);
	}), G("click", Et, Re), ta("close", Wt, () => z(P, !1)), G("click", Jt, () => N.close()), ta("close", Zt, () => Se?.focus({ preventScroll: !0 })), q(e, dt), Ze(), a();
}
na(["click"]);
// src/main.ts
var gy = document.querySelector("#personal-workbench"), _y, vy, yy, by = !1, xy = !1, Sy = {
	login: ["登录 · AutoOwl", "Sign in · AutoOwl"],
	register: ["注册 · AutoOwl", "Sign up · AutoOwl"],
	workbench: ["个人工作台 · Portico", "Workbench · Portico"]
};
function Cy(e) {
	let [t, n] = Sy[e];
	document.title = yy(t, n);
}
Es.subscribe((e) => {
	document.documentElement.lang = e;
}), Ds.subscribe((e) => {
	yy = e, vy && Cy(vy);
});
function wy(e) {
	if (e === "register" && !by && !xy && (e = "login"), e === vy) return;
	vy = e, Cy(e), _y &&= (Sa(_y), void 0), gy.replaceChildren();
	let t = (e) => {
		e === "workbench" ? location.assign("/personal-workbench") : (history.pushState(null, "", e === "login" ? "/login" : "/register"), ky());
	};
	_y = e === "login" ? va(Uf, {
		target: gy,
		props: {
			switchTo: t,
			canRegister: Ey
		}
	}) : e === "register" ? va($f, {
		target: gy,
		props: { switchTo: t }
	}) : va(hy, { target: gy });
}
function Ty() {
	return location.pathname === "/register" ? "register" : location.pathname === "/personal-workbench" ? "workbench" : "login";
}
var Ey = Bo(!1);
function Dy() {
	Ey.set(by || xy), vy === "login" && Ty() === "register" && wy("register");
}
Yf.subscribe((e) => {
	by = e !== null, Dy();
}), Ff.access().then((e) => {
	xy = e?.browserRegistration === !0, Dy();
}, () => {});
var Oy = 0;
async function ky() {
	let e = ++Oy, t = Ty();
	if (t !== "workbench") wy(t);
	else if (vy !== "workbench") {
		try {
			await Ff.me();
		} catch (t) {
			if (e !== Oy) return;
			if (t instanceof If && t.status === 401) {
				history.replaceState(null, "", "/login"), wy("login");
				return;
			}
			let n = document.createElement("p");
			n.className = "pw-fallback", n.setAttribute("role", "alert"), n.textContent = Rf(t, yy), _y &&= (Sa(_y), void 0), vy = void 0, gy.replaceChildren(n);
			return;
		}
		e === Oy && wy("workbench");
	}
}
window.addEventListener("popstate", () => void ky()), ky();
