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
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, x = 8192, S = 16384, ee = 32768, C = 1 << 25, w = 65536, te = 1 << 19, ne = 1 << 20, re = 1 << 25, ie = 1 << 21, ae = 1 << 22, T = 1 << 23, E = 1 << 26, oe = Symbol("$state"), se = Symbol("component"), ce = Symbol("legacy props"), D = Symbol("attributes"), le = Symbol("class"), ue = Symbol("style"), de = Symbol("text"), fe = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var O = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), k = {}, A = Symbol("uninitialized"), pe = "http://www.w3.org/2000/svg";
function j() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function me(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function he() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ge() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/hydration.js
var M = !1;
function _e(e) {
	M = e;
}
var N;
function ve(e) {
	if (e === null) throw me(), k;
	return N = e;
}
function ye() {
	return ve(/* @__PURE__ */ gn(N));
}
function P(e) {
	if (M) {
		if (/* @__PURE__ */ gn(N) !== null) throw me(), k;
		N = e;
	}
}
function be(e = 1) {
	if (M) {
		for (var t = e, n = N; t--;) n = /* @__PURE__ */ gn(n);
		N = n;
	}
}
function xe(e = !0) {
	for (var t = 0, n = N;;) {
		if (En(n) === 8) {
			var r = In(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ gn(n);
		e && Nn(n), n = i;
	}
}
function Se(e) {
	if (!e || En(e) !== 8) throw me(), k;
	return In(e) ?? "";
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/equality.js
function Ce(e) {
	return e === this.v;
}
function we(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Te(e) {
	return !we(e, this.v);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/errors.js
function Ee(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function De(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function Oe(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function ke() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ae(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function je() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Me() {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
function Ne(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Pe() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Fe() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ie() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Le() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var Re = [];
function ze() {
	var e = Re;
	Re = [], p(e);
}
function Be(e) {
	if (Re.length === 0 && !Ct) {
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
	return e === null && Ee(t), e.c ??= new Map(Ge(e) || void 0);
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
		r: U,
		l: null
	};
}
function Ze(e) {
	var t = qe, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) or(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, qe = t.p, Qe(e);
}
function Qe(e = {}) {
	return i(e, se, { value: !0 }), e;
}
function $e() {
	return !0;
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
	return U !== null && (U.f |= te), {
		ctx: qe,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Ce,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: A,
		wv: 0,
		parent: U,
		ac: null
	};
}
var it = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function F(e) {
	let t = /* @__PURE__ */ rt(e);
	return zr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function at(e) {
	let t = /* @__PURE__ */ rt(e);
	return t.equals = Te, t;
}
function ot(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) _r(t[n]);
	}
}
function st(e) {
	var t = U, n = e.parent;
	if (!jr && n !== null && e.v !== A && n.f & 24576) return j(), We(e), e.v;
	Lr(n);
	try {
		return ot(e), pi(e);
	} finally {
		Lr(t);
	}
}
function ct(e) {
	var t = e;
	if (si(t)) {
		var n = bt?.records, r = n?.get(t);
		r !== void 0 && ii(r.deps, r.dv) ? (n.delete(t), bi(t, r)) : st(t);
	}
}
function lt(e) {
	var t = yt, n = t.get(e);
	if (n !== void 0 || Xr !== null && !(e.f & 512) && (n = ei(e), n !== void 0)) return n;
	var r = Zr, i = bt, a = L.get(e), o = a ?? e, s = a === void 0 ? (e.f & E) !== 0 : a.assigned, c = i.get_record(e);
	return s && !ai((c ?? e).deps, o.wv) ? n = o : c !== void 0 && ii(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && ii(e.deps, e.dv) ? n = e : (st(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : Xr !== null && ti(e, n, r), n;
}
function ut(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Ti(t), hr(t));
}
function dt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Ei(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var ft = null, pt = null, I = null, mt = null, ht = null;
function gt(e) {
	ht = e;
}
function _t(e) {
	var t = ht = {
		reverted_values: new Map(ht?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: ht
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function vt(e) {
	for (var t = ht; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var L = null, yt = null, bt = null, xt = null, St = /* @__PURE__ */ new Set(), Ct = !1, wt = null, Tt = null, Et = 0, Dt = null, Ot = 0, kt = 1, At = null, jt = class e {
	id = kt++;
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
		if (I = mt = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (ht?.derived_cache.clear(), this.started = !0, At = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#S(e, t);
			this.#a.clear();
		}
		this.activate();
		for (var n = wt = [], r = [], i = Tt = []; this.#o.length > 0;) {
			Et++ > 1e3 && (this.#w(), Nt());
			for (let e of this.#f()) try {
				this.#h(e, n, r);
			} catch (t) {
				throw Ut(e, !0), this.#u() || this.discard(), t;
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (I = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, b);
		}
		if (wt = null, Tt = null, this.merge_requests.size > 0) {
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
			for (let e of this.#s) Ut(e);
			return i.length > 0 ? I : null;
		}
		let l = this.#g();
		if (l) return this.#b(r), this.#b(n), l.#v(this), l;
		this.#C(!0), this.#x(this.#e);
		var u = Pt, d = Ft;
		try {
			Pt = !0, zt(n, zt(r));
		} finally {
			Pt = u, Ft = d;
		}
		this.#i?.resolve();
		var f = I;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && ht !== null) for (let [e, t] of ht.reverted_values) f.previous.get(e)?.wv !== t.wv && ht.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= v;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= v : i & 4 ? t.push(r) : si(r) && Ei(r);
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
		var a = this.previous.get(e), o = Bt(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === A && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & T) !== 0,
			assigned: (e.f & E) !== 0
		}), a !== void 0 && this.previous.set(e, a)), jr ? vt(e) : a !== void 0 && (ht?.reverted_values.set(e, a), ht?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ni(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ae) !== 0
		};
		this.current.set(e, s), Pt && (Ft ??= /* @__PURE__ */ new Set()).add(e), L?.set(e, s), n && Qr(), yt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Vt(e, s), n || (Dt = null, Ot = 0, this.mark(e, y, i), Dt = null, sr && Wt.size > 0 && Gt === 0 && $t());
	}
	deactivate() {
		I = mt = L = yt = bt = null;
	}
	flush() {
		var e = _t(this.previous);
		try {
			if (this.#p(), St.size > 0) for (let e of St) St.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			Et = 0, xt = null, wt = null, Tt = null, ht = e.parent, this.deactivate();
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
		this.#e.set(e, Lt?.size ? Lt : null);
	}
	ondiscard(e) {
		this.#t.set(e, Lt?.size ? Lt : null);
	}
	#x(e) {
		Mi(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = _t();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					ht = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (I === null) {
			let t = I = new e();
			mt === null && !Ct && Be(() => {
				t.started || t.flush();
			});
		}
		return I;
	}
	activate() {
		I = this, bt = this, At !== this.id && (At = null), L = yt = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = $e(), a = r.length;
			if (Ot += a, Ot > 1e5 && Dt === null && (Dt = /* @__PURE__ */ new Set()), Dt !== null) {
				if (Dt.has(e)) return;
				Dt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== U) {
					var l = (c & y) === 0;
					if (sr && c & 131072) this.is_fork || (l && Ue(s, t), Wt.add(s));
					else if (c & 2) {
						l && Ue(s, t);
						var u = s;
						yt?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && It !== null && (Ue(d, t), It.add(d)), n === null ? this.schedule(d, t) : (Ue(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (xt = e, bt !== null && bt !== this && e !== H) this.#y(e, e.f & 2097152 ? t : b);
		else {
			if (mt !== this && H === null) {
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
				var n = !!(r.f & 4194304) && ui(i) && !ui(r);
				if (e && !n && (bi(r, i), r.f & 4194304)) for (let e = ft; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(it);
				Si(r);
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
function Mt(e) {
	var t = Ct, n = bt === I ? null : bt;
	Ct = !0;
	try {
		var r;
		for (e && (Mt(), r = e());;) {
			if (Ve(), I === null) return r;
			I.flush();
		}
	} finally {
		Ct = t, bt = n;
	}
}
function Nt() {
	try {
		je();
	} catch (e) {
		$n(e, xt);
	}
}
var Pt = !1, Ft = null, It = null, Lt = null;
function Rt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function zt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !I?.is_skipped(i) && !Rt(i) && si(i)) {
			It = /* @__PURE__ */ new Set();
			var a = Gr;
			if (Ei(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && yr(i), It?.size > 0) {
				var o = ht;
				t !== null && _t(t);
				var s = Lt;
				Lt = new Map(t);
				try {
					for (let e of It) {
						if (e.f & 24576 || I?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) It.has(n) && (It.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || I?.is_skipped(n) || Ei(n);
						}
					}
				} finally {
					Lt = s, It?.clear(), ht = o;
				}
			}
			if (Gr !== a && I !== null && Ft !== null) for (let e of Ft) {
				var c = I.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Ft?.clear();
	}
	return It = null, t;
}
function Bt(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function Vt(e, t) {
	Qr(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | T : e.f & ~T, e.f & 2 && (e.f |= E, We(e));
}
function Ht(e) {
	var t = L, n = yt, r = bt;
	L = yt = bt = null;
	try {
		e();
	} finally {
		L = t, yt = n, bt = r;
	}
}
function Ut(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		Ue(e, v);
		for (var n = e.first; n !== null;) Ut(n, t), n = n.next;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dev/tracing.js
var Wt = /* @__PURE__ */ new Set(), Gt = 0;
function Kt(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Ce,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function qt(e, t) {
	let n = Kt(e, t);
	return zr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Jt(e, t = !1, n = !0) {
	let r = Kt(e);
	return t || (r.equals = Te), r;
}
function Yt(e) {
	H !== null && (!Fr || H.f & 131072) && $e() && H.f & 4325394 && (Rr === null || !Rr.has(e)) && Ie();
}
function Xt(e, t, n = !1) {
	return Yt(e), Zt(e, t, n);
}
function Zt(e, t, n = !1) {
	return Qt(e, n ? an(t) : t, Tt);
}
function Qt(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = L?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = jt.ensure();
		(e.f & 67110914) == 2050 && st(e), a.capture(e, t, r, !1, n), $e() && U !== null && U.f & 1024 && !(U.f & 96) && (Ur === null ? Wr([e]) : Ur.push(e));
	} else jr && vt(e);
	return t;
}
function $t() {
	Ht(en);
}
function en() {
	for (let e of Wt) {
		e.f & 1024 && Ue(e, b);
		let t;
		try {
			t = si(e);
		} catch {
			t = !0;
		}
		t && Ei(e);
	}
	Wt.clear();
}
function tn(e) {
	Zt(e, e.v + 1);
}
function nn(e) {
	return (L?.get(e) ?? e).v;
}
function rn(e) {
	return ((jr && e.wv <= Mr ? ht?.reverted_values.get(e) : void 0) ?? L?.get(e) ?? e).v;
}
function an(t) {
	if (typeof t != "object" || !t || oe in t || se in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ qt(0), u = null, d = qr, f = (e) => {
		if (qr === d) return e();
		var t = H, n = qr;
		Ir(null), Jr(d);
		var r = e();
		return Ir(t), Jr(n), r;
	};
	i && r.set("length", /* @__PURE__ */ qt(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : A, n = /* @__PURE__ */ qt(e, u);
		try {
			n.v = an(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Pe(), Yt(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ qt(n.value, u);
				return r.set(t, e), e;
			}) : Zt(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			Yt(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (Zt(n, A), tn(o)), !0;
		},
		get(e, n, i) {
			if (n === oe) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ qt(an(s ? e[n] : A), u)), r.set(n, o)), o !== void 0) {
				var c = W(o);
				return c === A ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = W(i);
				if (a === A) return;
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
			if (t === oe) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (U !== null || H !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ qt(i ? an(e[t]) : A, u)), r.set(t, n)), W(n) !== A) : i;
		},
		set(e, t, n, s) {
			Yt(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < nn(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && Zt(d, A);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), Zt(c, an(n)), r.set(t, c));
			else {
				l = nn(c) !== A;
				var h = f(() => an(n));
				Zt(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= nn(g) && Zt(g, _ + 1);
				}
				tn(o);
			}
			return !0;
		},
		ownKeys(e) {
			W(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || rn(t) !== A;
			});
			for (var [n, i] of r) rn(i) !== A && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Fe();
		}
	});
}
function on(e) {
	try {
		if (typeof e == "object" && e && oe in e) return e[oe];
	} catch {}
	return e;
}
function sn(e, t) {
	return Object.is(on(e), on(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var cn, ln = Me, un = Me;
function dn() {
	if (cn === void 0) {
		cn = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ln = a(t, "firstChild").get, un = a(t, "nextSibling").get, u(e) && (e[le] = void 0, e[D] = null, e[ue] = void 0, e.__e = void 0), u(n) && (n[de] = void 0);
	}
}
function fn(e) {
	return document.createTextNode(e);
}
function pn() {
	return document.createTextNode("");
}
function mn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function hn(e) {
	return ln.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function gn(e) {
	return un.call(e);
}
function R(e, t) {
	if (!M) return /* @__PURE__ */ hn(e);
	var n = /* @__PURE__ */ hn(N);
	if (n === null) n = An(N, pn());
	else if (t && En(n) !== 3) {
		var r = pn();
		return jn(n, r), ve(r), r;
	}
	return t && wn(n), ve(n), n;
}
function _n(e, t = !1) {
	if (!M) {
		var n = /* @__PURE__ */ hn(e);
		return Tn(n) && In(n) === "" ? /* @__PURE__ */ gn(n) : n;
	}
	if (t) {
		if (En(N) !== 3) {
			var r = pn();
			return N && jn(N, r), ve(r), r;
		}
		wn(N);
	}
	return N;
}
function z(e, t = !1) {
	if (!M) return /* @__PURE__ */ hn(e);
	var n = R(e, t);
	return P(e), n;
}
function B(e, t = 1, n = !1) {
	let r = M ? N : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ gn(r);
	if (!M) return r;
	if (n) {
		if (En(r) !== 3) {
			var a = pn();
			return r === null ? i && Mn(i, a) : jn(r, a), ve(a), a;
		}
		wn(r);
	}
	return ve(r), r;
}
function vn(e) {
	e.textContent = "";
}
function yn() {
	return Lt !== null && (U.f & ee) !== 0;
}
function bn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function xn() {
	return document.createDocumentFragment();
}
function Sn(e = "") {
	return document.createComment(e);
}
function Cn(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function wn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && En(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Tn(e) {
	return e instanceof Comment;
}
function En(e) {
	if (e != null) return e.nodeType;
}
function Dn(e) {
	return e.nodeName;
}
function On(e) {
	return e.lastChild;
}
function kn(e) {
	return e.parentNode;
}
function An(e, t) {
	return e.appendChild(t);
}
function jn(e, t) {
	e.before(t);
}
function Mn(e, t) {
	e.after(t);
}
function Nn(e) {
	e.remove();
}
function Pn(e, t) {
	return e.removeChild(t);
}
function Fn(e, t) {
	e.nodeValue = t;
}
function In(e) {
	return e.nodeValue;
}
function Ln(e, t) {
	e.value = t ?? "";
}
function Rn(e, t) {
	e.checked = t;
}
function zn(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function Bn(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function Vn(e, t) {
	return e.getAttribute(t);
}
function Hn(e, t) {
	e.removeAttribute(t);
}
function Un(e, t) {
	return e.hasAttribute(t);
}
function Wn(e, t) {
	e.innerHTML = t;
}
function Gn(e, t) {
	return document.importNode(e, t);
}
function Kn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function qn(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function Jn(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function Yn(e, t) {
	e.style.removeProperty(t);
}
function Xn(e, t) {
	e.style.cssText = t;
}
function Zn(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/error-handling.js
function Qn(e) {
	var t = U;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	$n(e, t);
}
function $n(e, t) {
	if (e === k) throw e;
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
function er(e) {
	U === null && (H === null && Ae(e), ke()), jr && Oe(e);
}
function tr(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function nr(e, t) {
	var n = U;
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
	if (e & 4) wt === null ? jt.ensure().schedule(r, y) : wt.push(r);
	else if (t !== null) {
		try {
			Ei(r);
		} catch (e) {
			throw _r(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= w));
	}
	if (i !== null && (i.parent = n, n !== null && tr(i, n), H !== null && H.f & 2 && !(e & 64))) {
		var a = H;
		(a.effects ??= []).push(i);
	}
	return r;
}
function rr() {
	return H !== null && !Fr;
}
function ir(e) {
	let t = nr(8, null);
	return Ue(t, v), t.teardown = e, t;
}
function ar(e) {
	er("$effect");
	var t = U.f;
	if (!H && t & 32 && qe !== null && !qe.i) {
		var n = qe;
		(n.e ??= []).push(e);
	} else return or(e);
}
function or(e) {
	return nr(4 | ne, e);
}
var sr = !1;
function cr(e) {
	jt.ensure();
	let t = nr(64 | te, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? br(t, () => {
			_r(t), n(void 0);
		}) : (_r(t), n(void 0));
	});
}
function lr(e) {
	return nr(4, e);
}
function ur(e, t = 0) {
	return nr(8 | t, e);
}
function V(e, t = [], n = [], r = []) {
	tt(r, t, n, (t) => {
		nr(8, () => {
			e(...t.map(W));
		});
	});
}
function dr(e, t = 0) {
	return nr(16 | t, e);
}
function fr(e, t = 0) {
	return nr(_ | t, e);
}
function pr(e) {
	return nr(32 | te, e);
}
function mr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = jr, r = Mr, i = ht, a = H;
		Nr(!0), Ir(null);
		try {
			t.call(null);
		} catch (t) {
			$n(t, e.parent);
		} finally {
			Nr(n, r), gt(i), Ir(a);
		}
	}
}
function hr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : _r(n, t), n = r;
	}
}
function gr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || _r(t), t = n;
	}
}
function _r(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (vr(e.nodes.start, e.nodes.end), n = !0), e.f |= C, hr(e, t && !n), Ti(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		mr(e);
	} finally {}
	e.f ^= C, e.f |= S;
	var i = e.parent;
	i !== null && i.first !== null && yr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function vr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ gn(e);
		Nn(e), e = n;
	}
}
function yr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function br(e, t, n = !0) {
	var r = [];
	e.f |= 256, xr(e, r, !0);
	var i = () => {
		n && _r(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = ht, s = () => {
			if (!--a) {
				var e = ht;
				try {
					o && (o.derived_cache.clear(), gt(o)), i();
				} finally {
					o && gt(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function xr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= x;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				xr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Sr(e) {
	e.f &= -257, Cr(e, !0);
}
function Cr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= x, e.f & 1024 || jt.ensure().schedule(e, b);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			Cr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function wr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ gn(n);
			An(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var Tr = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function Er(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, Be(() => {
			document.activeElement === t && e.focus();
		});
	}
}
var Dr = !1;
function Or() {
	Dr || (Dr = !0, Kn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[fe]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function kr(e) {
	var t = H, n = U;
	Ir(null), Lr(null);
	try {
		return e();
	} finally {
		Ir(t), Lr(n);
	}
}
function Ar(e, t, n, r = n) {
	e.addEventListener(t, () => kr(n));
	let i = e[fe];
	e[fe] = i ? () => {
		i(), r(!0);
	} : () => r(!0), Or();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var jr = !1, Mr = 0;
function Nr(e, t = Gr) {
	jr = e, Mr = t;
}
var Pr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, H = null, Fr = !1;
function Ir(e) {
	H = e;
}
var U = null;
function Lr(e) {
	U = e;
}
var Rr = null;
function zr(e) {
	H !== null && (H.f & 2097152 || H.f & 2) && (Rr ??= /* @__PURE__ */ new Set()).add(e);
}
var Br = null, Vr = 0, Hr = null, Ur = null;
function Wr(e) {
	Ur = e;
}
var Gr = 1, Kr = 0, qr = Kr;
function Jr(e) {
	qr = e;
}
var Yr = 0, Xr = null, Zr = 0;
function Qr() {
	Yr !== 0 && (Xr?.clear(), Zr++);
}
function $r() {
	Yr = 0, Xr = null;
}
function ei(e) {
	if (Xr !== null) {
		var t = Xr.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function ti(e, t, n) {
	Xr !== null && n === Zr && Xr.set(e, {
		entry: t,
		wv: t.wv
	});
}
function ni(e = !1) {
	return e || Qr(), ++Gr;
}
function ri(e) {
	return L === null ? (ct(e), e.wv) : e.f & 2 ? lt(e).wv : (L.get(e) ?? e).wv;
}
function ii(e, t) {
	if (e !== null) {
		Yr !== 0 && L !== null && (Yr += t.length, Yr > 1e5 && (Xr ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (ri(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function ai(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (L === null ? ct(i) : a = lt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (ai(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (ri(i) > t) return !0;
	}
	return !1;
}
function oi(e) {
	return !!(e.f & 4194320) && bt?.get_record(e) || e;
}
function si(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (ai(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = oi(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (L === null) {
			var a = Yr !== 0, o = Zr;
			if (a && (Yr += i.length, Yr > 1e5 && (Xr ??= /* @__PURE__ */ new Map(), !(t & 512) && Xr.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (ct(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === Zr && Xr?.set(e, null);
		} else if (!ii(r, i)) return !0;
	}
	return t & 512 && Ue(e, v), !1;
}
function ci(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Rr !== null && Rr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), ci(o, t, n);
		} else t === a && I.schedule(t, n === void 0 ? y : b);
	}
}
var li = null;
function ui({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function di(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (L === null || t.previous.size === 0 || e.folded.includes(t));
}
function fi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : bt !== null && bt === I;
}
function pi(e) {
	var t = Br, n = Vr, r = Hr, i = Ur, a = H, o = Rr, s = qe, c = Fr, l = qr, u = e.f;
	Br = null, Vr = 0, Hr = null, Ur = null, H = u & 96 ? null : e, Rr = null, Je(e.ctx), Fr = !1, qr = ++Kr;
	var d = li;
	li = null;
	try {
		e.f |= ie;
		var f = (0, e.fn)();
		if (e.f |= ee, mi(e, u, f, !1), $e() && Ur !== null && !Fr && (Br !== null || Vr > 0) && !(e.f & 6146)) for (var p = 0; p < Ur.length; p++) ci(Ur[p], e);
		if (a !== null && a !== e) {
			if (Kr++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = Kr;
			if (t !== null) for (let e of t) e.rv = Kr;
			Ur !== null && (i === null ? i = Ur : i.push(...Ur));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = Qn(t);
		} finally {
			mi(e, u, m, m === t);
		}
		return m;
	} finally {
		li?.signal, e.f ^= ie, Br = t, Vr = n, Hr = r, Ur = i, H = a, Rr = o, Je(s), Fr = c, qr = l, li = d;
	}
}
function mi(e, t, n, r) {
	var i = e.deps, a = Vr + (Br === null ? 0 : Br.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && jr) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Vr ? i[c] : Br[c - Vr];
				s = Math.max(s, ji(l));
			}
			Pr = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & E) !== 0
			};
		} else if (t & 2 && L === null && ft !== null && ft.next !== null && _i(e, t), Br === null && L === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && hi(e, n, r);
		} else gi(e, t, a, n, r);
	}
}
function hi(e, t, n) {
	var r = e.f & ~E;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ni(!0), r = n ? r | T : r & ~T), e.f = r, We(e);
}
function gi(e, t, r, i, a) {
	var o = fi(t);
	if (L !== null && t & 2) {
		var s = L.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Br !== null || Vr !== c?.length) && (l = Vr === 0 ? Br : c.slice(0, Vr).concat(Br ?? []));
	for (var u = !o && L === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = vi(f), L !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && L !== null && t & 2 && _i(e, t);
	var p = o || xi(e), m = rr() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (Br !== null) {
			e.edges = h = h.slice();
			for (f of Br) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Vr; d < h.length; d++) wi(e, h[d]);
		if (m && Br !== null) for (f of Br) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = ft; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || wi(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (o) {
		var y = bt;
		(y.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: i,
			e: a,
			wv: yi(e, y, i, a),
			ac: li
		} : {
			deps: l,
			dv: u,
			ac: li
		});
	} else e.deps = l, e.dv = u, t & 2 && (hi(e, i, a), bt?.records?.delete(e));
}
function _i(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && I !== null && I.is_fork && !i.signal.aborted, o = ft; o !== null; o = o.next) o !== bt && !o.records?.has(e) && (i === null || a || di(I, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & T) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function vi(e) {
	if (L === null) return e.wv;
	if (e.f & 2) {
		var t = yt.get(e);
		return t === void 0 ? Hr?.get(e) ?? -1 : t.wv;
	}
	return (L.get(e) ?? e).wv;
}
function yi(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return ni(!0);
}
function bi(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | T : n.f & ~T) & ~E, We(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function xi(e) {
	for (var t = ft; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Si(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || xi(e))) {
		for (var i of t) r !== null && n.call(r, i) || wi(e, i);
		e.edges = r;
	}
}
function Ci(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function wi(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Br === null || !n.call(Br, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, yt?.delete(s)), s.v !== A && We(s), ut(s), Ti(s);
	}
}
function Ti(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) wi(e, t[n]);
}
function Ei(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Ue(e, v);
		var n = U;
		U = e;
		try {
			t & 16777232 ? gr(e) : hr(e), mr(e);
			var r = pi(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = Gr;
		} finally {
			U = n;
		}
	}
}
async function Di() {
	await Promise.resolve(), Mt();
}
function W(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	Tr?.add(e);
	var a = null;
	if (H !== null && !Fr && !(U !== null && U.f & 16384) && (Rr === null || !Rr.has(e))) {
		i = r && !(e.f & 512) && !!(H.f & 512);
		var o = H.deps;
		if (H.f & 2097152) e.rv < Kr && (e.rv = Kr, Br === null && o !== null && o[Vr] === e ? Vr++ : Br === null ? Br = [e] : Br.push(e));
		else {
			a = H;
			var s = H.edges;
			s !== null && n.call(s, e) || (H.edges = s === null ? [e] : [...s, e]), Ci(e, H);
		}
	}
	if (jr) {
		var c = Ai(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & ee) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && Yr === 0) {
			Yr = 1;
			try {
				L === null ? ct(u) : l = lt(u);
			} finally {
				$r();
			}
		} else L === null ? ct(u) : l = lt(u);
		if (l !== void 0 && !(u.f & 512) && H !== null && !Fr && H.f & 2097152) {
			var f = (Hr ??= /* @__PURE__ */ new Map()).get(u);
			Hr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (dt(u), ki(u));
	} else L !== null && (l = L.get(e));
	if (a !== null && Oi(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Oi(e, t, r) {
	var i = oi(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function ki(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Ci(t, e), t.f & 2 && !(t.f & 512) && (dt(t), ki(t));
}
function Ai(e) {
	var t = e.wv > Mr ? void 0 : ht?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (ht ?? _t()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? L?.get(n), o = a === void 0 ? (n.f & E) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & T) !== 0,
		assigned: (n.f & E) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = ji(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (st(n), i = Pr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function ji(e) {
	return (Ai(e) ?? L?.get(e) ?? e).wv;
}
function Mi(e) {
	var t = Fr;
	try {
		return Fr = !0, e();
	} finally {
		Fr = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Ni(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Pi = [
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
function Fi(e) {
	return Pi.includes(e);
}
var Ii = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Li = {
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
function Ri(e) {
	return e = e.toLowerCase(), Li[e] ?? e;
}
[...Ii];
var zi = ["touchstart", "touchmove"];
function Bi(e) {
	return zi.includes(e);
}
var Vi = [
	"textarea",
	"script",
	"style",
	"title"
];
function Hi(e) {
	return Vi.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var Ui = Symbol("events"), Wi = Symbol("propagation stopped at"), Gi = /* @__PURE__ */ new Set(), Ki = /* @__PURE__ */ new Set();
function qi(e, t, n, r = {}) {
	var i = et != null;
	function a(...e) {
		if (i) return kr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || ta.call(t, a), r.capture || a[Wi] !== t) return kr(() => n?.call(this, a));
	}
	return Kn(t, e, a, r), a;
}
function Ji(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = qi(e, t, n, a);
	et == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ir(() => {
		qn(t, e, o, a);
	});
}
function Yi(e, t, n) {
	(t[Ui] ??= {})[e] = n;
}
function Xi(e) {
	for (var t = 0; t < e.length; t++) Gi.add(e[t]);
	for (var n of Ki) n(e);
}
var Zi = /* @__PURE__ */ new Map();
function Qi(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Bi(i);
				for (let t of [e, document]) {
					var o = Zi.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), Zi.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, ta, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(Gi)), Ki.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = Zi.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, ta), i.delete(r), i.size === 0 && Zi.delete(t)) : i.set(r, a);
		}
		Ki.delete(n);
	};
}
var $i = null, ea = !1;
function ta(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[Wi] === t)) {
		n || delete e[Wi];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		$i = e, ea || (ea = !0, setTimeout(() => {
			ea = !1, $i = null;
		}));
		var c = 0, l = $i === e && e[Ui];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[Ui] = t;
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
			var f = H, p = U;
			Ir(null), Lr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[Ui]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[Wi] = t);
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
				s = null, e[Ui] = t, delete e.currentTarget, Ir(f), Lr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var na = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ra(e) {
	return na?.createHTML(e) ?? e;
}
function ia(e) {
	var t = bn("template");
	return Wn(t, ra(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function aa(e, t) {
	var n = U;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function G(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (M) return aa(N, null), N;
		r === void 0 && (r = ia(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ hn(r)));
		var t = Gn(r, !0);
		return n ? aa(/* @__PURE__ */ hn(t), On(t)) : aa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function oa(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (M) return aa(N, null), N;
		if (!o) {
			var e = /* @__PURE__ */ hn(ia(a));
			if (i) for (o = xn(); /* @__PURE__ */ hn(e);) An(o, /* @__PURE__ */ hn(e));
			else o = /* @__PURE__ */ hn(e);
		}
		var t = Gn(o, !0);
		return i ? aa(/* @__PURE__ */ hn(t), On(t)) : aa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function sa(e, t) {
	return /* @__PURE__ */ oa(e, t, "svg");
}
function ca(e = "") {
	if (!M) {
		var t = fn(e + "");
		return aa(t, t), t;
	}
	var n = N;
	return En(n) === 3 ? wn(n) : (jn(n, n = pn()), ve(n)), aa(n, n), n;
}
function la() {
	if (M) return aa(N, null), N;
	var e = xn(), t = Sn(""), n = mn();
	return An(e, t), An(e, n), aa(t, n), e;
}
function K(e, t) {
	if (M) {
		var n = U;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = N), ye();
	} else e !== null && jn(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var ua = w | te, da = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = M ? N : null;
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
			var t = U;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = U.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = dr(() => {
			if (M) {
				let e = Se(this.#t);
				if (ye(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, ua), M && (this.#e = N);
	}
	#u() {
		var e = M;
		try {
			this.#a = pr(() => this.#r(this.#e));
		} catch (t) {
			e && _e(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Be(r), t && (this.#s = pr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? ge() : (t = !0, n && Le(), this.#s !== null && br(this.#s, () => {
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
					$n(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (S | C)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = pr(() => {
				this.#r(this.#e);
			}), jt.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = U, n = H, r = qe;
		Lr(this.#i), Ir(this.#i), Je(this.#i.ctx);
		try {
			return jt.ensure(), e();
		} finally {
			Lr(t), Ir(n), Je(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && br(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			jn(this.#e, this.#c), this.#c = null;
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
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[de] ??= In(e)) && (e[de] = n, Fn(e, `${n}`));
}
function fa(e, t) {
	return pa(e, t);
}
function pa(e, t) {
	return ma(e, t);
}
function ma(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = cr(() => {
		var o = n ?? An(t, mn());
		new da(o, { pending: () => {} }, (t) => {
			Xe({});
			var n = qe;
			if (a && (n.c = a), i && (r.$$events = i), M && aa(t, null), l = e(t, r) || Qe(), M && (U.nodes.end = N, N === null || En(N) !== 8 || In(N) !== "]")) throw me(), k;
			Ze();
		}, s);
		var u = c ? null : Qi(t);
		return () => {
			if (u?.(), o !== n) {
				var e = kn(o);
				e && Pn(e, o);
			}
		};
	});
	return ha.set(l, u), l;
}
var ha = /* @__PURE__ */ new WeakMap(), ga = class {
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
			if (n) Sr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Sr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Nn(On(r.fragment)), jn(this.anchor, r.fragment), n = r.effect, n.f &= ~re);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = xn();
						wr(r, t), An(t, mn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else _r(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), br(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (_r(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = I, r = yn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = xn(), a = mn();
				An(i, a);
				var o = pr(() => t(a));
				o.f |= re, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, pr(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else M && (this.anchor = N), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function _a(e, t, n = !1) {
	var r;
	M && (r = N, ye());
	var i = new ga(e), a = n ? w : 0;
	function o(e, t) {
		if (M) {
			var n = Se(r);
			if (e !== parseInt(n.substring(1))) {
				var a = xe();
				ve(a), i.anchor = a, _e(!1), i.ensure(e, t), _e(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	dr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function va(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = va(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function ya() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = va(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function ba(e) {
	return typeof e == "object" ? ya(e) : e ?? "";
}
var xa = [..." 	\n\r\f\xA0\v﻿"];
function Sa(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || xa.includes(r[o - 1])) && (s === r.length || xa.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Ca(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function wa(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Ta(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(wa)), i && c.push(...Object.keys(i).map(wa));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = wa(e.substring(l, u).trim());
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
		return r && (n += Ca(r)), i && (n += Ca(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Ea(e, t) {
	return t;
}
function Da(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		br(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					ka(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = kn(l);
			vn(u), An(u, l), e.items.clear();
		}
		ka(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function Oa(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function ka(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Oa(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= re, wr(a, xn()), a !== e.effect.last && (za(e, a.prev, a.next), za(e, e.effect.last, a), za(e, a, null))) : _r(t[i], n);
	}
}
function Aa(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var ja = /* @__PURE__ */ new WeakMap(), Ma = {};
function Na() {
	var e = ja.get(et ?? Ma);
	if (e) return e;
	var t = mn();
	return ja.set(et ?? Ma, t), t;
}
function Pa(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = M ? ve(/* @__PURE__ */ hn(u)) : An(u, mn());
	}
	M && ye();
	var d = null, f = /* @__PURE__ */ at(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = W(f);
				v.fallback = d, Ia(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= re, Ra(d, null, c)) : Sr(d) : br(d, () => {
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
				e ??= Oa(v), !e.has(t) && !Aa(v, t) && _r(t);
			}
			t = n;
		}
	}
	var v = {
		effect: dr(() => {
			var e = W(f), t = e.length;
			let r = !1;
			M && Se(c) === "[!" != (t === 0) && (c = xe(), ve(c), _e(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = I, v = yn(), y = 0; y < t; y += 1) {
				M && En(N) === 8 && In(N) === "]" && (c = N, r = !0, _e(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && Qt(S.v, b), S.i && Qt(S.i, y), v && _.unskip_effect(S.e)) : (S = La(l, m ? c : Na(), b, x, y, o, n, i), m || (S.e.f |= re, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = pr(() => s(c)) : (d = pr(() => s(Na())), d.f |= re, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && De("", "", ""), M && t > 0 && ve(xe()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && _e(!0), W(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, M && (c = N);
}
function Fa(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ia(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Fa(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Sr(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= re, _ === l) Ra(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), za(e, d, _), za(e, _, y), Ra(_, y, n), d = _, p = [], m = [], l = Fa(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], ee = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) Ra(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					za(e, S.prev, ee.next), za(e, d, S), za(e, ee, b), l = b, d = ee, --v, p = [], m = [];
				} else u.delete(_), Ra(_, l, n), za(e, _.prev, _.next), za(e, _, d === null ? e.effect.first : d.next), za(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Fa(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Fa(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (ka(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var C = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || C.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && C.push(l), l = Fa(l.next);
		var w = C.length;
		if (w > 0) {
			var te = i & 4 && s === 0 ? n : null;
			if (o) {
				for (v = 0; v < w; v += 1) {
					var ne = C[v].nodes?.a;
					ne?.measure(), ne?.capture_size();
				}
				for (v = 0; v < w; v += 1) C[v].nodes?.a?.set_position();
				for (v = 0; v < w; v += 1) C[v].nodes?.a?.set_transform();
			}
			Da(e, C, te);
		}
	}
	o && Be(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function La(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Kt(n) : /* @__PURE__ */ Jt(n, !1, !1) : null, l = o & 2 ? Kt(i) : null;
	return {
		v: c,
		i: l,
		e: pr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Ra(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ gn(r);
		if (jn(a, r), r === i) return;
		r = o;
	}
}
function za(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Ba(e, t, ...n) {
	var r = new ga(e);
	dr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Va(e, t, n) {
	var r;
	M && (r = N, ye());
	var i = new ga(e);
	dr(() => {
		var e = t() ?? null;
		if (M && Se(r) === "[" != (e !== null)) {
			var a = xe();
			ve(a), i.anchor = a, _e(!1), i.ensure(e, e && ((t) => n(t, e))), _e(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Ha(e, t, n, r, i, a) {
	let o = M;
	M && ye();
	var s = null;
	M && En(N) === 1 && (s = N, ye());
	var c = M ? N : e, l = new ga(c, !1);
	dr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? pe : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = M;
				if (s = M ? s : bn(e, a), aa(s, s), r) {
					var i = null;
					M && Hi(e) && An(s, i = Sn(""));
					var o = M ? /* @__PURE__ */ hn(s) : An(s, mn());
					M && (o === null ? _e(!1) : ve(o)), r(s, o), i && Pn(s, i);
				}
				U.nodes.end = s, n || jn(t, s);
			}
			M && ve(t);
		}), () => {};
	}, w), ir(() => {}), o && (_e(!0), ve(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Ua(e, t) {
	var n = void 0, r;
	fr(() => {
		n !== (n = t()) && (r &&= (_r(r), null), n && (r = pr(() => {
			lr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function Wa(e, t, n, r, i, a) {
	var o = e[le];
	if (M || o !== n || o === void 0) {
		var s = Sa(n, r, a);
		M && s === Vn(e, "class") || (s == null ? Hn(e, "class") : t ? e.className = s : Cn(e, "class", s)), e[le] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && Zn(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function Ga(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? Yn(e, i) : Jn(e, i, a, r));
	}
}
function Ka(e, t, n, r) {
	var i = e[ue];
	if (M || i !== t) {
		var a = Ta(t, r);
		M && a === Vn(e, "style") || (a == null ? Hn(e, "style") : Xn(e, a)), e[ue] = t;
	} else r && (Array.isArray(r) ? (Ga(e, n?.[0], r[0]), Ga(e, n?.[1], r[1], "important")) : Ga(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function qa(e, t) {
	t ? Un(e, "selected") || Cn(e, "selected", "") : Hn(e, "selected");
}
function Ja(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, Ya(e, !n || "__value" in e));
}
function Ya(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = $a(c);
			qa(c, i ? a.includes(l) : sn(l, r));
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
function Xa(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return he();
		for (var i of t.options) i.selected = n.includes($a(i));
	} else {
		for (i of t.options) if (sn($a(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function Za(e) {
	var t = new MutationObserver((t) => {
		t.every(eo) || ("__defaultValue" in e && Ya(e, !1), "__value" in e && Xa(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), ir(() => {
		t.disconnect();
	});
}
function Qa(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Ar(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), $a);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && $a(o);
		}
		n(a), e.__value = a, I !== null && r.add(I);
	}), lr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(bt))) {
			if (Xa(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = $a(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function $a(e) {
	return "__value" in e ? e.__value : e.value;
}
function eo(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var to = Symbol("class"), no = Symbol("style"), ro = Symbol("is custom element"), io = Symbol("is html"), ao = O ? "link" : "LINK", oo = O ? "input" : "INPUT", so = O ? "option" : "OPTION", co = O ? "select" : "SELECT";
function lo(e) {
	if (M) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Un(e, "value")) {
					var n = e.value;
					po(e, "value", null), e.value = n;
				}
				if (Un(e, "checked")) {
					var r = e.checked;
					po(e, "checked", null), e.checked = r;
				}
			}
		};
		e[fe] = n, Be(n), Or();
	}
}
function uo(e, t) {
	var n = go(e);
	n.value === (n.value = t ?? void 0) || et == null && typeof t == "string" && e.value === t || Ln(e, t);
}
function fo(e, t) {
	var n = go(e);
	n.checked !== (n.checked = t ?? void 0) && Rn(e, t);
}
function po(e, t, n, r) {
	var i = go(e);
	if (!(M && (i[t] = Vn(e, t), t === "src" || t === "srcset" || t === "href" && Dn(e) === ao))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Hn(e, t) : typeof n != "string" && vo(e).has(t) ? e[t] = n : (!M || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && Cn(e, t, n));
	}
}
function mo(e, t, n, r, i = !1, a = !1) {
	M && i && Dn(e) === oo && ("defaultValue" in n || "defaultChecked" in n || lo(e));
	var o = go(e), s = o[ro], c = !o[io];
	let l = M && s;
	l && _e(!1);
	var u = t || {}, d = Dn(e) === so, f = Dn(e) === co;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = ba(n.class) : (r || n[to]) && (n.class = null), n[no] && (n.style ??= null);
		var m = vo(e);
		if (et == null && Dn(e) === oo && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, po(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") Wa(e, et == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[to], n[to]), u[i] = l, u[to] = n[to];
			else if (i === "style") Ka(e, l, t?.[no], n[no]), u[i] = l, u[no] = n[no];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Un(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = et == null && Fi(r);
							if (Ni(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								qn(e, r, u[n], t), u[n] = null;
							}
							if (v) Yi(r, e, l), Xi([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = qi(r, e, a, t);
							}
						} else if (i === "style") po(e, i, l);
						else if (i === "autofocus") et == null ? Er(e, !!l) : l ? Cn(e, i, l) : Hn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || et != null || typeof l != "string" || e.value !== l) && Ln(e, l);
						else if (i === "selected" && d) qa(e, l);
						else {
							var y = i;
							c || (y = Ri(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && et == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Hn(n, y), zn(n, e), Ln(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Hn(n, y), Bn(n, e), Rn(n, r ? e : !1);
									}
								} else Hn(e, i), y === "value" && (e.__value = null);
							} else b && et != null ? (y === "defaultValue" ? zn(e, l) : Bn(e, l), y in o && (o[y] = A)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = A)) : (et != null || typeof l != "function") && po(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && _e(!0);
	}
	return u;
}
function ho(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	tt(i, n, r, (n) => {
		var r = void 0, i = {}, c = Dn(e) === co, l = !1;
		if (fr(() => {
			var u = t(...n.map(W)), d = mo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && Ja(f, u.defaultValue), "value" in u && Xa(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || _r(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && _r(i[t]), i[t] = pr(() => Ua(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			lr(() => {
				var e = r;
				"defaultValue" in e && Ja(u, e.defaultValue), Xa(u, e.value, !0), Za(u);
			});
		}
		l = !0;
	});
}
function go(e) {
	return e[D] ??= {
		[ro]: Dn(e).includes("-"),
		[io]: et == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var _o = /* @__PURE__ */ new Map();
function vo(e) {
	var t = Vn(e, "is"), n = t || Dn(e), r = _o.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || _o.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function yo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Ar(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = bo(e) ? xo(a) : a, n(a), I !== null && r.add(I), await Di(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (M && e.defaultValue !== e.value || Mi(t) == null && e.value) && (n(bo(e) ? xo(e.value) : e.value), I !== null && r.add(I)), ur(() => {
		var n = t();
		e === document.activeElement && r.has(bt) || bo(e) && n === xo(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function bo(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function xo(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function So(e, t) {
	return e === t || e?.[oe] === t;
}
function Co(e = Qe(), t, n, r) {
	var i = qe.r, a = U;
	return lr(() => {
		var o, s;
		return ur(() => {
			o = s, s = r?.() || [], Mi(() => {
				So(n(...s), e) || (t(e, ...s), o && So(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && So(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var wo = !1;
function To(e) {
	var t = wo;
	try {
		return wo = !1, [e(), wo];
	} finally {
		wo = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var Eo = {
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
function Do(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, Eo);
}
var Oo = {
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
		if (t === oe || t === ce) return !1;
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
function ko(...e) {
	return new Proxy({ props: e }, Oo);
}
function Ao(e, t, n, r) {
	var i = !0, o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ rt(r), W(u)) : (l && (l = !1, c = s ? Mi(r) : r), c);
	let f;
	if (o) {
		var p = oe in e || ce in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = To(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Ne(t), f(m)));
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
	var b = U;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? W(y) : i && o ? an(e) : e;
			return Xt(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return jr && v || b.f & 16384 ? y.v : W(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
dn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var jo = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, Mo = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function No(e) {
	return e != null;
}
function Po(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? jo.width, a = e.size ?? e.height ?? jo.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? Mo(...c) : Mo("lucide", ...s, ...c), u = t.strokeWidth ?? jo["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? jo.width) / Number(t.size ?? t.width ?? jo.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(jo).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && No(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && No(t.width) && { [r("width")]: t.width },
			..."height" in t && No(t.height) && { [r("height")]: t.height },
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
var Fo = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, Io = Symbol("lucide-context"), Lo = () => Ye(Io), Ro = /* @__PURE__ */ new Set([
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
]), zo = /* @__PURE__ */ sa("<svg><!><!></svg>");
function Bo(e, t) {
	Xe(t, !0);
	let n = Lo() ?? {}, r = Ao(t, "color", 19, () => n.color ?? "currentColor"), i = Ao(t, "size", 19, () => n.size ?? 24), a = Ao(t, "width", 19, i), o = Ao(t, "height", 19, i), s = Ao(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = Ao(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = Ao(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = Ao(t, "iconNode", 19, () => []), d = Ao(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Do(t, Ro), m = /* @__PURE__ */ F(() => !!t.children || Fo(p)), _ = /* @__PURE__ */ F(() => Po(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: Mo("lucide-icon", n.class),
		hasA11yProp: W(m),
		attributes: p
	})), v = /* @__PURE__ */ F(() => g(W(_), 3)), y = /* @__PURE__ */ F(() => W(v)[1]), b = /* @__PURE__ */ F(() => h(W(v)[2], () => [], !0)), x = /* @__PURE__ */ F(() => ({
		...W(y),
		class: [...W(y).class.split(" "), t.class]
	}));
	var S = zo();
	ho(S, () => ({ ...W(x) }));
	var ee = R(S);
	Pa(ee, 17, () => W(b), Ea, (e, t) => {
		var n = /* @__PURE__ */ F(() => g(W(t), 2));
		let r = () => W(n)[0], i = () => W(n)[1];
		var a = la();
		Ha(_n(a), r, !0, (e, t) => {
			ho(e, () => ({ ...i() }));
		}), K(e, a);
	}), Ba(B(ee), () => t.children ?? f), P(S), K(e, S), Ze();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var Vo = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
Vo.node;
var Ho = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Uo(e, t) {
	let n = /* @__PURE__ */ Do(t, Ho);
	Bo(e, ko(() => n, { get icon() {
		return Vo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var Wo = {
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
Wo.node;
var Go = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ko(e, t) {
	let n = /* @__PURE__ */ Do(t, Go);
	Bo(e, ko(() => n, { get icon() {
		return Wo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var qo = {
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
qo.node;
var Jo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yo(e, t) {
	let n = /* @__PURE__ */ Do(t, Jo);
	Bo(e, ko(() => n, { get icon() {
		return qo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var Xo = {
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
Xo.node;
var Zo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qo(e, t) {
	let n = /* @__PURE__ */ Do(t, Zo);
	Bo(e, ko(() => n, { get icon() {
		return Xo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var $o = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
$o.node;
var es = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ts(e, t) {
	let n = /* @__PURE__ */ Do(t, es);
	Bo(e, ko(() => n, { get icon() {
		return $o;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var ns = {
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
ns.node;
var rs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function is(e, t) {
	let n = /* @__PURE__ */ Do(t, rs);
	Bo(e, ko(() => n, { get icon() {
		return ns;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var as = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
as.node;
var os = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ss(e, t) {
	let n = /* @__PURE__ */ Do(t, os);
	Bo(e, ko(() => n, { get icon() {
		return as;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var cs = {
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
cs.node;
var ls = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function us(e, t) {
	let n = /* @__PURE__ */ Do(t, ls);
	Bo(e, ko(() => n, { get icon() {
		return cs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var ds = {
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
ds.node;
var fs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ps(e, t) {
	let n = /* @__PURE__ */ Do(t, fs);
	Bo(e, ko(() => n, { get icon() {
		return ds;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var ms = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
ms.node;
var hs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gs(e, t) {
	let n = /* @__PURE__ */ Do(t, hs);
	Bo(e, ko(() => n, { get icon() {
		return ms;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var _s = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
_s.node;
var vs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ys(e, t) {
	let n = /* @__PURE__ */ Do(t, vs);
	Bo(e, ko(() => n, { get icon() {
		return _s;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var bs = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
bs.node;
var xs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ss(e, t) {
	let n = /* @__PURE__ */ Do(t, xs);
	Bo(e, ko(() => n, { get icon() {
		return bs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var Cs = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
Cs.node;
var ws = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ts(e, t) {
	let n = /* @__PURE__ */ Do(t, ws);
	Bo(e, ko(() => n, { get icon() {
		return Cs;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var Es = Array.isArray, Ds = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (Es(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Ds(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, Os = /\s+/g, ks = Array.isArray, As = (e) => typeof e != "string" || !e ? e : e.replace(Os, " ").trim(), js = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, Ms = (...e) => {
	let t = Ds(e);
	if (t) return js(t) ? As(t) : t;
}, Ns = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, Ps = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Fs = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, Is = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? Ms(n[e], r) : r;
	}
	return e;
}, Ls = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		ks(r) ? Ls(r, t) : r && t.push(r);
	}
}, Rs = (...e) => {
	let t = [];
	Ls(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, zs = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = ks(t) || ks(n) ? Rs(n, t) : typeof t == "object" && typeof n == "object" && t && n ? zs(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, Bs = {
	twMerge: !0,
	twMergeConfig: {}
}, Vs = 256, Hs = 128, Us = /* @__PURE__ */ Symbol("tv-cache-miss"), Ws = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", Gs = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = Ns(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, Ks = (e, t) => {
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
}, qs = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = Gs(c);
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
		let c = Gs(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, Js = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Ks(n, i[t]), n += ",";
		}
		n += "c=", n = Ks(n, i.class), n += "|cn=", n = Ks(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Ks(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = Ks(n, i.class), n += "|cn=", n = Ks(n, i.className), n += ";";
	}
	return n;
}, Ys = (e = Vs) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : Us;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, Xs = (e = Hs) => {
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
			return Us;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, Zs = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!Ws(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= Xs();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== Us) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function Qs() {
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
var $s = Qs(), ec = (e) => {
	!Ps(e.twMergeConfig) && !Fs(e.twMergeConfig, $s.cachedTwMergeConfig) && ($s.didTwMergeConfigChange = !0, $s.cachedTwMergeConfig = e.twMergeConfig);
}, tc = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: Ps(a)
		});
	}
	return n;
}, nc = (e) => {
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
}, rc = (e) => {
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
}, ic = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, ac = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...Bs,
		...t
	}, l = e.slots !== void 0, u = n?.base ? Ms(n.base, e?.base) : e?.base, d = n?.variants && !Ps(n.variants) ? zs(i, n.variants) : i, f = n?.defaultVariants && !Ps(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	ec(c);
	let p = !n?.slots || Ps(n.slots), m = l ? p && n?.base ? Ms(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : Ms(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : Is({ ...n?.slots }, Ps(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || Ps(n.compoundVariants) ? a : Rs(n?.compoundVariants, a), v = !n?.compoundSlots || Ps(n.compoundSlots) ? o : Rs(n?.compoundSlots, o), y = Object.keys(d);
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
}, oc = (e) => (e.compiledVariants === null && (e.compiledVariants = tc(e.variants, e.variantKeys), e.compiledCompoundVariants = nc(e.compoundVariants), e.compiledCompoundSlots = rc(e.compoundSlots), e.compiledCompoundSlotsBySlot = ic(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), sc = [], cc = [], lc = [], uc = [], dc = [], fc = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, pc = (e) => e == null || e === !1, mc = (e, t) => {
	if (!Array.isArray(e)) return e === t || pc(e) && pc(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || pc(r) && pc(t)) return !0;
	}
	return !1;
}, hc = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = Ns(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? Ns(o);
	return e.values[s || "false"];
}, gc = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!mc(r[i], t[i])) return !1;
	}
	return !0;
}, _c = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, vc = (e, t, n) => {
	let r = cc;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = hc(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, yc = (e, t, n, r, i) => {
	let a = cc;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = hc(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, bc = (e, t) => {
	let n = lc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		gc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, xc = (e, t, n) => {
	let r = uc;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		gc(a, n) && (_c(r, e, a.source.class), _c(r, e, a.source.className));
	}
	return r;
}, Sc = (e, t) => {
	let n = dc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		gc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Cc = (e, t) => {
	let { base: n, config: r } = e, i = Us, a = Zs(t, r);
	return ((e) => (i === Us && (i = t(r, n)), a(i, e)));
}, wc = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = sc, u = null, d = Zs(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? bc(s, fc(i, e)) : void 0;
		return t(r, n, vc(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (oc(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? sc);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= Ys();
			let e = qs(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? Js(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === Us ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, Tc = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && oc(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = Zs(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? sc, y = (e, o) => {
					let s = h ? fc(r, e, o) : void 0, c = s ? xc(d, u, s) : void 0, l = s ? Sc(f, s) : void 0;
					return t(n, a[d], yc(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= Ys();
						let i = qs(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === Us ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? Js(t, n) : "";
		}
		return d;
	});
}, Ec = (e, t) => {
	if (e.mode === "plain") return Cc(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? Tc(e, t) : wc(e, t), n(r)));
}, Dc = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Oc = (e) => {
	let t = (t, n) => {
		let r = ac(t, n), i = Ec(r, e);
		return Dc(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? zs(e, r) : e)
	};
}, kc = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, Ac = (e, t) => ({
	classGroupId: e,
	validator: t
}), jc = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Mc = "-", Nc = [], Pc = "arbitrary..", Fc = (e) => {
	let t = Rc(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return Lc(e);
			let n = e.split(Mc);
			return Ic(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? kc(i, t) : t : i || Nc;
			}
			return n[e] || Nc;
		}
	};
}, Ic = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Ic(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Mc) : e.slice(t).join(Mc), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Lc = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? Pc + r : void 0;
}, Rc = (e) => {
	let { theme: t, classGroups: n } = e;
	return zc(n, t);
}, zc = (e, t) => {
	let n = jc();
	for (let r in e) Bc(e[r], n, r, t);
	return n;
}, Bc = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Vc(e[a], t, n, r);
}, Vc = (e, t, n, r) => {
	typeof e == "string" ? Hc(e, t, n) : typeof e == "function" ? Uc(e, t, n, r) : Wc(e, t, n, r);
}, Hc = (e, t, n) => {
	let r = e === "" ? t : Gc(t, e);
	r.classGroupId = n;
}, Uc = (e, t, n, r) => {
	Kc(e) ? Bc(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Ac(n, e)));
}, Wc = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Bc(o, Gc(t, a), n, r);
	}
}, Gc = (e, t) => {
	let n = e, r = t.split(Mc), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = jc(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Kc = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, qc = "!", Jc = 58, Yc = 47, Xc = 91, Zc = 93, Qc = 40, $c = 41, el = 33, tl = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), nl = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === Jc) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === Yc) {
				a = s;
				continue;
			}
		}
		o === Xc ? n++ : o === Zc ? n-- : o === Qc ? r++ : o === $c && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === el ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === el && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return tl(t, l, c, d);
}, rl = (e) => {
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
}, il = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, al = 4096, ol = 16384, sl = (e) => {
	let t = rl(e), n = cl(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = Fc(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = nl(e);
		if (a) return il;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return il;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + qc : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > al && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: nl,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > ol && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, cl = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, ll = 500, ul = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = sl(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > ll && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(Ds(e));
	return c.mergeString = o, c;
}, dl = [], fl = (e) => {
	let t = (t) => t[e] || dl;
	return t.isThemeGetter = !0, t;
}, pl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ml = /^\((?:(\w[\w-]*):)?(.+)\)$/i, hl = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, gl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, _l = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, vl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, yl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, bl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, xl = Number, Sl = Number.isNaN, Cl = Number.isInteger, wl = (e) => hl.test(e), J = (e) => !!e && !Sl(xl(e)), Tl = (e) => !!e && Cl(xl(e)), El = (e) => e.endsWith("%") && J(e.slice(0, -1)), Dl = (e) => gl.test(e), Ol = () => !0, kl = (e) => _l.test(e) && !vl.test(e), Al = () => !1, jl = (e) => yl.test(e), Ml = (e) => bl.test(e), Nl = (e) => !Y(e) && !X(e), Pl = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Fl = (e) => Xl(e, eu, Al), Y = (e) => pl.test(e), Il = (e) => Xl(e, tu, kl), Ll = (e) => Xl(e, nu, J), Rl = (e) => Xl(e, iu, Ol), zl = (e) => Xl(e, ru, Al), Bl = (e) => Xl(e, Ql, Al), Vl = (e) => Xl(e, $l, Ml), Hl = (e) => Xl(e, au, jl), X = (e) => ml.test(e), Ul = (e) => Zl(e, tu), Wl = (e) => Zl(e, ru), Gl = (e) => Zl(e, Ql), Kl = (e) => Zl(e, eu), ql = (e) => Zl(e, $l), Jl = (e) => Zl(e, au, !0), Yl = (e) => Zl(e, iu, !0), Xl = (e, t, n) => {
	let r = pl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Zl = (e, t, n = !1) => {
	let r = ml.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Ql = (e) => e === "position" || e === "percentage", $l = (e) => e === "image" || e === "url", eu = (e) => e === "length" || e === "size" || e === "bg-size", tu = (e) => e === "length", nu = (e) => e === "number", ru = (e) => e === "family-name", iu = (e) => e === "number" || e === "weight", au = (e) => e === "shadow", ou = () => {
	let e = fl("color"), t = fl("font"), n = fl("text"), r = fl("font-weight"), i = fl("tracking"), a = fl("leading"), o = fl("breakpoint"), s = fl("container"), c = fl("spacing"), l = fl("radius"), u = fl("shadow"), d = fl("inset-shadow"), f = fl("text-shadow"), p = fl("drop-shadow"), m = fl("blur"), h = fl("perspective"), g = fl("aspect"), _ = fl("ease"), v = fl("animate"), y = () => [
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
		X,
		Y
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], ee = () => [
		"auto",
		"contain",
		"none"
	], C = () => [
		X,
		Y,
		c
	], w = () => [
		wl,
		"full",
		"auto",
		...C()
	], te = () => [
		Tl,
		"none",
		"subgrid",
		X,
		Y
	], ne = () => [
		"auto",
		{ span: [
			"full",
			Tl,
			X,
			Y
		] },
		Tl,
		X,
		Y
	], re = () => [
		Tl,
		"auto",
		X,
		Y
	], ie = () => [
		"auto",
		"min",
		"max",
		"fr",
		X,
		Y
	], ae = () => [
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
	], T = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], E = () => ["auto", ...C()], oe = () => [
		wl,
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
		...C()
	], se = () => [
		wl,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...C()
	], ce = () => [
		wl,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...C()
	], D = () => [
		e,
		X,
		Y
	], le = () => [
		...b(),
		Gl,
		Bl,
		{ position: [X, Y] }
	], ue = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], de = () => [
		"auto",
		"cover",
		"contain",
		Kl,
		Fl,
		{ size: [X, Y] }
	], fe = () => [
		El,
		Ul,
		Il
	], O = () => [
		"",
		"none",
		"full",
		l,
		X,
		Y
	], k = () => [
		"",
		J,
		Ul,
		Il
	], A = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], pe = () => [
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
	], j = () => [
		J,
		El,
		Gl,
		Bl
	], me = () => [
		"",
		"none",
		m,
		X,
		Y
	], he = () => [
		"none",
		J,
		X,
		Y
	], ge = () => [
		"none",
		J,
		X,
		Y
	], M = () => [
		J,
		X,
		Y
	], _e = () => [
		wl,
		"full",
		...C()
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
			blur: [Dl],
			breakpoint: [Dl],
			color: [Ol],
			container: [Dl],
			"drop-shadow": [Dl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Nl],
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
			"inset-shadow": [Dl],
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
			radius: [Dl],
			shadow: [Dl],
			spacing: ["px", J],
			text: [Dl],
			"text-shadow": [Dl],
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
				wl,
				Y,
				X,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				X,
				Y
			] }],
			"container-named": [Pl],
			columns: [{ columns: [
				J,
				Y,
				X,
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
			overscroll: [{ overscroll: ee() }],
			"overscroll-x": [{ "overscroll-x": ee() }],
			"overscroll-y": [{ "overscroll-y": ee() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: w() }],
			"inset-x": [{ "inset-x": w() }],
			"inset-y": [{ "inset-y": w() }],
			start: [{
				"inset-s": w(),
				start: w()
			}],
			end: [{
				"inset-e": w(),
				end: w()
			}],
			"inset-bs": [{ "inset-bs": w() }],
			"inset-be": [{ "inset-be": w() }],
			top: [{ top: w() }],
			right: [{ right: w() }],
			bottom: [{ bottom: w() }],
			left: [{ left: w() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Tl,
				"auto",
				X,
				Y
			] }],
			basis: [{ basis: [
				wl,
				"full",
				"auto",
				s,
				...C()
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
				J,
				wl,
				"auto",
				"initial",
				"none",
				Y
			] }],
			grow: [{ grow: [
				"",
				J,
				X,
				Y
			] }],
			shrink: [{ shrink: [
				"",
				J,
				X,
				Y
			] }],
			order: [{ order: [
				Tl,
				"first",
				"last",
				"none",
				X,
				Y
			] }],
			"grid-cols": [{ "grid-cols": te() }],
			"col-start-end": [{ col: ne() }],
			"col-start": [{ "col-start": re() }],
			"col-end": [{ "col-end": re() }],
			"grid-rows": [{ "grid-rows": te() }],
			"row-start-end": [{ row: ne() }],
			"row-start": [{ "row-start": re() }],
			"row-end": [{ "row-end": re() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": ie() }],
			"auto-rows": [{ "auto-rows": ie() }],
			gap: [{ gap: C() }],
			"gap-x": [{ "gap-x": C() }],
			"gap-y": [{ "gap-y": C() }],
			"justify-content": [{ justify: [...ae(), "normal"] }],
			"justify-items": [{ "justify-items": [...T(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...T()] }],
			"align-content": [{ content: ["normal", ...ae()] }],
			"align-items": [{ items: [...T(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...T(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ae() }],
			"place-items": [{ "place-items": [...T(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...T()] }],
			p: [{ p: C() }],
			px: [{ px: C() }],
			py: [{ py: C() }],
			ps: [{ ps: C() }],
			pe: [{ pe: C() }],
			pbs: [{ pbs: C() }],
			pbe: [{ pbe: C() }],
			pt: [{ pt: C() }],
			pr: [{ pr: C() }],
			pb: [{ pb: C() }],
			pl: [{ pl: C() }],
			m: [{ m: E() }],
			mx: [{ mx: E() }],
			my: [{ my: E() }],
			ms: [{ ms: E() }],
			me: [{ me: E() }],
			mbs: [{ mbs: E() }],
			mbe: [{ mbe: E() }],
			mt: [{ mt: E() }],
			mr: [{ mr: E() }],
			mb: [{ mb: E() }],
			ml: [{ ml: E() }],
			"space-x": [{ "space-x": C() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": C() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: oe() }],
			"inline-size": [{ inline: ["auto", ...se()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...se()] }],
			"max-inline-size": [{ "max-inline": ["none", ...se()] }],
			"block-size": [{ block: ["auto", ...ce()] }],
			"min-block-size": [{ "min-block": ["auto", ...ce()] }],
			"max-block-size": [{ "max-block": ["none", ...ce()] }],
			w: [{ w: [
				s,
				"screen",
				...oe()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...oe()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...oe()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...oe()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...oe()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...oe()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Ul,
				Il
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Yl,
				Rl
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
				El,
				Y
			] }],
			"font-family": [{ font: [
				Wl,
				zl,
				t
			] }],
			"font-features": [{ "font-features": [Y] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				X,
				Y
			] }],
			"line-clamp": [{ "line-clamp": [
				J,
				"none",
				X,
				Ll
			] }],
			leading: [{ leading: [a, ...C()] }],
			"list-image": [{ "list-image": [
				"none",
				X,
				Y
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				X,
				Y
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: D() }],
			"text-color": [{ text: D() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...A(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				J,
				"from-font",
				"auto",
				X,
				Il
			] }],
			"text-decoration-color": [{ decoration: D() }],
			"underline-offset": [{ "underline-offset": [
				J,
				"auto",
				X,
				Y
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
			indent: [{ indent: C() }],
			"tab-size": [{ tab: [
				Tl,
				X,
				Y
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
				X,
				Y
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
				X,
				Y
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
			"bg-position": [{ bg: le() }],
			"bg-repeat": [{ bg: ue() }],
			"bg-size": [{ bg: de() }],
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
						Tl,
						X,
						Y
					],
					radial: [
						"",
						X,
						Y
					],
					conic: [
						Tl,
						X,
						Y
					]
				},
				ql,
				Vl
			] }],
			"bg-color": [{ bg: D() }],
			"gradient-from-pos": [{ from: fe() }],
			"gradient-via-pos": [{ via: fe() }],
			"gradient-to-pos": [{ to: fe() }],
			"gradient-from": [{ from: D() }],
			"gradient-via": [{ via: D() }],
			"gradient-to": [{ to: D() }],
			rounded: [{ rounded: O() }],
			"rounded-s": [{ "rounded-s": O() }],
			"rounded-e": [{ "rounded-e": O() }],
			"rounded-t": [{ "rounded-t": O() }],
			"rounded-r": [{ "rounded-r": O() }],
			"rounded-b": [{ "rounded-b": O() }],
			"rounded-l": [{ "rounded-l": O() }],
			"rounded-ss": [{ "rounded-ss": O() }],
			"rounded-se": [{ "rounded-se": O() }],
			"rounded-ee": [{ "rounded-ee": O() }],
			"rounded-es": [{ "rounded-es": O() }],
			"rounded-tl": [{ "rounded-tl": O() }],
			"rounded-tr": [{ "rounded-tr": O() }],
			"rounded-br": [{ "rounded-br": O() }],
			"rounded-bl": [{ "rounded-bl": O() }],
			"border-w": [{ border: k() }],
			"border-w-x": [{ "border-x": k() }],
			"border-w-y": [{ "border-y": k() }],
			"border-w-s": [{ "border-s": k() }],
			"border-w-e": [{ "border-e": k() }],
			"border-w-bs": [{ "border-bs": k() }],
			"border-w-be": [{ "border-be": k() }],
			"border-w-t": [{ "border-t": k() }],
			"border-w-r": [{ "border-r": k() }],
			"border-w-b": [{ "border-b": k() }],
			"border-w-l": [{ "border-l": k() }],
			"divide-x": [{ "divide-x": k() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": k() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...A(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...A(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: D() }],
			"border-color-x": [{ "border-x": D() }],
			"border-color-y": [{ "border-y": D() }],
			"border-color-s": [{ "border-s": D() }],
			"border-color-e": [{ "border-e": D() }],
			"border-color-bs": [{ "border-bs": D() }],
			"border-color-be": [{ "border-be": D() }],
			"border-color-t": [{ "border-t": D() }],
			"border-color-r": [{ "border-r": D() }],
			"border-color-b": [{ "border-b": D() }],
			"border-color-l": [{ "border-l": D() }],
			"divide-color": [{ divide: D() }],
			"outline-style": [{ outline: [
				...A(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				J,
				X,
				Y
			] }],
			"outline-w": [{ outline: [
				"",
				J,
				Ul,
				Il
			] }],
			"outline-color": [{ outline: D() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Jl,
				Hl
			] }],
			"shadow-color": [{ shadow: D() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Jl,
				Hl
			] }],
			"inset-shadow-color": [{ "inset-shadow": D() }],
			"ring-w": [{ ring: k() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: D() }],
			"ring-offset-w": [{ "ring-offset": [J, Il] }],
			"ring-offset-color": [{ "ring-offset": D() }],
			"inset-ring-w": [{ "inset-ring": k() }],
			"inset-ring-color": [{ "inset-ring": D() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Jl,
				Hl
			] }],
			"text-shadow-color": [{ "text-shadow": D() }],
			opacity: [{ opacity: [
				J,
				X,
				Y
			] }],
			"mix-blend": [{ "mix-blend": [
				...pe(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": pe() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [J] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": j() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": j() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": D() }],
			"mask-image-t-from-pos": [{ "mask-t-from": j() }],
			"mask-image-t-to-pos": [{ "mask-t-to": j() }],
			"mask-image-t-from-color": [{ "mask-t-from": D() }],
			"mask-image-t-to-color": [{ "mask-t-to": D() }],
			"mask-image-r-from-pos": [{ "mask-r-from": j() }],
			"mask-image-r-to-pos": [{ "mask-r-to": j() }],
			"mask-image-r-from-color": [{ "mask-r-from": D() }],
			"mask-image-r-to-color": [{ "mask-r-to": D() }],
			"mask-image-b-from-pos": [{ "mask-b-from": j() }],
			"mask-image-b-to-pos": [{ "mask-b-to": j() }],
			"mask-image-b-from-color": [{ "mask-b-from": D() }],
			"mask-image-b-to-color": [{ "mask-b-to": D() }],
			"mask-image-l-from-pos": [{ "mask-l-from": j() }],
			"mask-image-l-to-pos": [{ "mask-l-to": j() }],
			"mask-image-l-from-color": [{ "mask-l-from": D() }],
			"mask-image-l-to-color": [{ "mask-l-to": D() }],
			"mask-image-x-from-pos": [{ "mask-x-from": j() }],
			"mask-image-x-to-pos": [{ "mask-x-to": j() }],
			"mask-image-x-from-color": [{ "mask-x-from": D() }],
			"mask-image-x-to-color": [{ "mask-x-to": D() }],
			"mask-image-y-from-pos": [{ "mask-y-from": j() }],
			"mask-image-y-to-pos": [{ "mask-y-to": j() }],
			"mask-image-y-from-color": [{ "mask-y-from": D() }],
			"mask-image-y-to-color": [{ "mask-y-to": D() }],
			"mask-image-radial": [{ "mask-radial": [X, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": j() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": j() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": D() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [J] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": j() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": j() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": D() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": D() }],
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
			"mask-position": [{ mask: le() }],
			"mask-repeat": [{ mask: ue() }],
			"mask-size": [{ mask: de() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				X,
				Y
			] }],
			filter: [{ filter: [
				"",
				"none",
				X,
				Y
			] }],
			blur: [{ blur: me() }],
			brightness: [{ brightness: [
				J,
				X,
				Y
			] }],
			contrast: [{ contrast: [
				J,
				X,
				Y
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Jl,
				Hl
			] }],
			"drop-shadow-color": [{ "drop-shadow": D() }],
			grayscale: [{ grayscale: [
				"",
				J,
				X,
				Y
			] }],
			"hue-rotate": [{ "hue-rotate": [
				J,
				X,
				Y
			] }],
			invert: [{ invert: [
				"",
				J,
				X,
				Y
			] }],
			saturate: [{ saturate: [
				J,
				X,
				Y
			] }],
			sepia: [{ sepia: [
				"",
				J,
				X,
				Y
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				X,
				Y
			] }],
			"backdrop-blur": [{ "backdrop-blur": me() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				J,
				X,
				Y
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				J,
				X,
				Y
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				J,
				X,
				Y
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				J,
				X,
				Y
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				J,
				X,
				Y
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				J,
				X,
				Y
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				J,
				X,
				Y
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				J,
				X,
				Y
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": C() }],
			"border-spacing-x": [{ "border-spacing-x": C() }],
			"border-spacing-y": [{ "border-spacing-y": C() }],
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
				X,
				Y
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				J,
				"initial",
				X,
				Y
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				X,
				Y
			] }],
			delay: [{ delay: [
				J,
				X,
				Y
			] }],
			animate: [{ animate: [
				"none",
				v,
				X,
				Y
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				X,
				Y
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: he() }],
			"rotate-x": [{ "rotate-x": he() }],
			"rotate-y": [{ "rotate-y": he() }],
			"rotate-z": [{ "rotate-z": he() }],
			scale: [{ scale: ge() }],
			"scale-x": [{ "scale-x": ge() }],
			"scale-y": [{ "scale-y": ge() }],
			"scale-z": [{ "scale-z": ge() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: M() }],
			"skew-x": [{ "skew-x": M() }],
			"skew-y": [{ "skew-y": M() }],
			transform: [{ transform: [
				X,
				Y,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: _e() }],
			"translate-x": [{ "translate-x": _e() }],
			"translate-y": [{ "translate-y": _e() }],
			"translate-z": [{ "translate-z": _e() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Tl,
				X,
				Y
			] }],
			accent: [{ accent: D() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: D() }],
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
				X,
				Y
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": D() }],
			"scrollbar-track-color": [{ "scrollbar-track": D() }],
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
			"scroll-m": [{ "scroll-m": C() }],
			"scroll-mx": [{ "scroll-mx": C() }],
			"scroll-my": [{ "scroll-my": C() }],
			"scroll-ms": [{ "scroll-ms": C() }],
			"scroll-me": [{ "scroll-me": C() }],
			"scroll-mbs": [{ "scroll-mbs": C() }],
			"scroll-mbe": [{ "scroll-mbe": C() }],
			"scroll-mt": [{ "scroll-mt": C() }],
			"scroll-mr": [{ "scroll-mr": C() }],
			"scroll-mb": [{ "scroll-mb": C() }],
			"scroll-ml": [{ "scroll-ml": C() }],
			"scroll-p": [{ "scroll-p": C() }],
			"scroll-px": [{ "scroll-px": C() }],
			"scroll-py": [{ "scroll-py": C() }],
			"scroll-ps": [{ "scroll-ps": C() }],
			"scroll-pe": [{ "scroll-pe": C() }],
			"scroll-pbs": [{ "scroll-pbs": C() }],
			"scroll-pbe": [{ "scroll-pbe": C() }],
			"scroll-pt": [{ "scroll-pt": C() }],
			"scroll-pr": [{ "scroll-pr": C() }],
			"scroll-pb": [{ "scroll-pb": C() }],
			"scroll-pl": [{ "scroll-pl": C() }],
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
				X,
				Y
			] }],
			fill: [{ fill: ["none", ...D()] }],
			"stroke-w": [{ stroke: [
				J,
				Ul,
				Il,
				Ll
			] }],
			stroke: [{ stroke: ["none", ...D()] }],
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
}, su = (e, { extend: t = {}, override: n = {} }) => (lu(e.theme, n.theme), lu(e.classGroups, n.classGroups), lu(e.conflictingClassGroups, n.conflictingClassGroups), lu(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), cu(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), cu(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), uu(e.theme, t.theme), uu(e.classGroups, t.classGroups), uu(e.conflictingClassGroups, t.conflictingClassGroups), uu(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), du(e, t, "postfixLookupClassGroups"), du(e, t, "orderSensitiveModifiers"), e), cu = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, lu = (e, t) => {
	if (t) for (let n in t) cu(e, n, t[n]);
}, uu = (e, t) => {
	if (t) for (let n in t) du(e, t, n);
}, du = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, fu = (e) => ul(e ? typeof e == "function" ? () => e(ou()) : () => su(ou(), e) : ou), pu = (e) => {
	if (Ps(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !Ps(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, mu = (e) => {
	let t = fu(pu(e));
	return (e) => t.mergeString(e);
}, hu, gu = () => (hu ||= fu(), hu), _u = () => ((!$s.cachedTwMerge || $s.didTwMergeConfigChange) && ($s.didTwMergeConfigChange = !1, $s.cachedTwMerge = mu($s.cachedTwMergeConfig)), $s.cachedTwMerge), vu = (e) => {
	let t = e?.twMergeConfig;
	t && !Ps(t) && (Fs(t, $s.cachedTwMergeConfig) || ($s.cachedTwMergeConfig = t, $s.didTwMergeConfigChange = !0));
}, yu = (e) => Ds(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var bu = $s.reset.bind($s);
$s.reset = () => {
	hu = void 0, bu();
};
var xu = (e, t) => {
	let n = yu(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (vu(t), (t?.twMergeConfig && !Ps(t.twMergeConfig) ? _u() : gu().mergeString)(n) || void 0);
}, Su = Oc((e, ...t) => xu(t, e)), Cu = Su.tv;
Su.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var wu = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Tu = (e, t) => ({
	classGroupId: e,
	validator: t
}), Eu = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Du = "-", Ou = [], ku = "arbitrary..", Au = (e) => {
	let t = Nu(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Mu(e);
			let n = e.split(Du);
			return ju(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? wu(i, t) : t : i || Ou;
			}
			return n[e] || Ou;
		}
	};
}, ju = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ju(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Du) : e.slice(t).join(Du), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Mu = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? ku + r : void 0;
})(), Nu = (e) => {
	let { theme: t, classGroups: n } = e;
	return Pu(n, t);
}, Pu = (e, t) => {
	let n = Eu();
	for (let r in e) Fu(e[r], n, r, t);
	return n;
}, Fu = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Iu(e[a], t, n, r);
}, Iu = (e, t, n, r) => {
	typeof e == "string" ? Lu(e, t, n) : typeof e == "function" ? Ru(e, t, n, r) : zu(e, t, n, r);
}, Lu = (e, t, n) => {
	let r = e === "" ? t : Bu(t, e);
	r.classGroupId = n;
}, Ru = (e, t, n, r) => {
	Vu(e) ? Fu(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Tu(n, e)));
}, zu = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Fu(o, Bu(t, a), n, r);
	}
}, Bu = (e, t) => {
	let n = e, r = t.split(Du), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Eu(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Vu = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Hu = (e) => {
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
}, Uu = "!", Wu = ":", Gu = [], Ku = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), qu = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === Wu) {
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
		s.endsWith(Uu) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Uu) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(Uu) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return Ku(t, l, c, d);
	};
	if (t) {
		let e = t + Wu, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Ku(Gu, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Ju = (e) => {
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
}, Yu = (e) => ({
	cache: Hu(e.cacheSize),
	parseClassName: qu(e),
	sortModifiers: Ju(e),
	postfixLookupClassGroupIds: Xu(e),
	...Au(e)
}), Xu = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Zu = /\s+/, Qu = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Zu), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Uu : _, y = v + g;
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
}, $u = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = ed(n)) && (i && (i += " "), i += r);
	return i;
}, ed = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = ed(e[r])) && (n && (n += " "), n += t);
	return n;
}, td = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Yu(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Qu(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a($u(...e));
}, nd = [], rd = (e) => {
	let t = (t) => t[e] || nd;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, id = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ad = /^\((?:(\w[\w-]*):)?(.+)\)$/i, od = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, sd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, cd = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, ld = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, ud = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, dd = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, fd = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, pd = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, md = (e) => od.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), hd = (e) => !!e && Number.isInteger(Number(e)), gd = (e) => e.endsWith("%") && Z(e.slice(0, -1)), _d = (e) => sd.test(e), vd = () => !0, yd = (e) => (cd.test(e) || ld.test(e)) && !ud.test(e), bd = (e) => dd.test(e) && !ud.test(e), xd = () => !1, Sd = (e) => fd.test(e), Cd = (e) => pd.test(e), wd = (e) => !Q(e) && !$(e), Td = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Ed = (e) => Ud(e, qd, xd), Q = (e) => id.test(e), Dd = (e) => Ud(e, Jd, yd), Od = (e) => Ud(e, Yd, bd), kd = (e) => Ud(e, Xd, Z), Ad = (e) => Ud(e, Qd, vd), jd = (e) => Ud(e, Zd, xd), Md = (e) => Ud(e, Gd, xd), Nd = (e) => Ud(e, Kd, Cd), Pd = (e) => Ud(e, $d, Sd), $ = (e) => ad.test(e), Fd = (e) => Wd(e, Jd), Id = (e) => Wd(e, Yd, !0), Ld = (e) => Wd(e, Zd), Rd = (e) => Wd(e, Gd), zd = (e) => Wd(e, qd), Bd = (e) => Wd(e, Kd), Vd = (e) => Wd(e, $d, !0), Hd = (e) => Wd(e, Qd, !0), Ud = (e, t, n) => {
	let r = id.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Wd = (e, t, n = !1) => {
	let r = ad.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Gd = (e) => e === "position" || e === "percentage", Kd = (e) => e === "image" || e === "url", qd = (e) => e === "length" || e === "size" || e === "bg-size", Jd = (e) => e === "length", Yd = (e) => e !== "color", Xd = (e) => e === "number", Zd = (e) => e === "family-name", Qd = (e) => e === "number" || e === "weight", $d = (e) => e === "shadow", ef = /*#__PURE__*/ td(() => {
	let e = rd("color"), t = rd("font"), n = rd("text"), r = rd("font-weight"), i = rd("tracking"), a = rd("leading"), o = rd("breakpoint"), s = rd("container"), c = rd("spacing"), l = rd("radius"), u = rd("shadow"), d = rd("inset-shadow"), f = rd("text-shadow"), p = rd("drop-shadow"), m = rd("blur"), h = rd("perspective"), g = rd("aspect"), _ = rd("ease"), v = rd("animate"), y = () => [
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
	], ee = () => [
		"auto",
		"contain",
		"none"
	], C = () => [
		$,
		Q,
		c
	], w = () => [
		md,
		"full",
		"auto",
		...C()
	], te = () => [
		hd,
		"none",
		"subgrid",
		$,
		Q
	], ne = () => [
		"auto",
		{ span: [
			"full",
			hd,
			$,
			Q
		] },
		hd,
		$,
		Q
	], re = () => [
		hd,
		"auto",
		$,
		Q
	], ie = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		$,
		Q
	], ae = () => [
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
	], T = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], E = () => ["auto", ...C()], oe = () => [
		md,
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
		...C()
	], se = () => [
		s,
		md,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...C()
	], ce = () => [
		md,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...C()
	], D = () => [
		e,
		$,
		Q
	], le = () => [
		...b(),
		Rd,
		Md,
		{ position: [$, Q] }
	], ue = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], de = () => [
		"auto",
		"cover",
		"contain",
		zd,
		Ed,
		{ size: [$, Q] }
	], fe = () => [
		gd,
		Fd,
		Dd
	], O = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], k = () => [
		"",
		Z,
		Fd,
		Dd
	], A = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], pe = () => [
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
	], j = () => [
		Z,
		gd,
		Id,
		Od
	], me = () => [
		"",
		"none",
		m,
		$,
		Q
	], he = () => [
		"none",
		Z,
		$,
		Q
	], ge = () => [
		"none",
		Z,
		$,
		Q
	], M = () => [
		Z,
		$,
		Q
	], _e = () => [
		md,
		"full",
		...C()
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
			blur: [_d],
			breakpoint: [_d],
			color: [vd],
			container: [_d],
			"drop-shadow": [_d],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [wd],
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
			"inset-shadow": [_d],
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
			radius: [_d],
			shadow: [_d],
			spacing: ["px", Z],
			text: [_d],
			"text-shadow": [_d],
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
				md,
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
			"container-named": [Td],
			columns: [{ columns: [
				Z,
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
			overscroll: [{ overscroll: ee() }],
			"overscroll-x": [{ "overscroll-x": ee() }],
			"overscroll-y": [{ "overscroll-y": ee() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: w() }],
			"inset-x": [{ "inset-x": w() }],
			"inset-y": [{ "inset-y": w() }],
			start: [{
				"inset-s": w(),
				start: w()
			}],
			end: [{
				"inset-e": w(),
				end: w()
			}],
			"inset-bs": [{ "inset-bs": w() }],
			"inset-be": [{ "inset-be": w() }],
			top: [{ top: w() }],
			right: [{ right: w() }],
			bottom: [{ bottom: w() }],
			left: [{ left: w() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				hd,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				md,
				"full",
				"auto",
				s,
				...C()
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
				Z,
				md,
				"auto",
				"initial",
				"none",
				$,
				Q
			] }],
			grow: [{ grow: [
				"",
				Z,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Z,
				$,
				Q
			] }],
			order: [{ order: [
				hd,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": te() }],
			"col-start-end": [{ col: ne() }],
			"col-start": [{ "col-start": re() }],
			"col-end": [{ "col-end": re() }],
			"grid-rows": [{ "grid-rows": te() }],
			"row-start-end": [{ row: ne() }],
			"row-start": [{ "row-start": re() }],
			"row-end": [{ "row-end": re() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": ie() }],
			"auto-rows": [{ "auto-rows": ie() }],
			gap: [{ gap: C() }],
			"gap-x": [{ "gap-x": C() }],
			"gap-y": [{ "gap-y": C() }],
			"justify-content": [{ justify: [...ae(), "normal"] }],
			"justify-items": [{ "justify-items": [...T(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...T()] }],
			"align-content": [{ content: ["normal", ...ae()] }],
			"align-items": [{ items: [...T(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...T(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ae() }],
			"place-items": [{ "place-items": [...T(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...T()] }],
			p: [{ p: C() }],
			px: [{ px: C() }],
			py: [{ py: C() }],
			ps: [{ ps: C() }],
			pe: [{ pe: C() }],
			pbs: [{ pbs: C() }],
			pbe: [{ pbe: C() }],
			pt: [{ pt: C() }],
			pr: [{ pr: C() }],
			pb: [{ pb: C() }],
			pl: [{ pl: C() }],
			m: [{ m: E() }],
			mx: [{ mx: E() }],
			my: [{ my: E() }],
			ms: [{ ms: E() }],
			me: [{ me: E() }],
			mbs: [{ mbs: E() }],
			mbe: [{ mbe: E() }],
			mt: [{ mt: E() }],
			mr: [{ mr: E() }],
			mb: [{ mb: E() }],
			ml: [{ ml: E() }],
			"space-x": [{ "space-x": C() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": C() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: oe() }],
			"inline-size": [{ inline: ["auto", ...se()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...se()] }],
			"max-inline-size": [{ "max-inline": ["none", ...se()] }],
			"block-size": [{ block: ["auto", ...ce()] }],
			"min-block-size": [{ "min-block": ["auto", ...ce()] }],
			"max-block-size": [{ "max-block": ["none", ...ce()] }],
			w: [{ w: [
				s,
				"screen",
				...oe()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...oe()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...oe()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...oe()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...oe()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...oe()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Fd,
				Dd
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Hd,
				Ad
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
				gd,
				$,
				Q
			] }],
			"font-family": [{ font: [
				Ld,
				jd,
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
				Z,
				"none",
				$,
				Q
			] }],
			leading: [{ leading: [
				"none",
				a,
				...C()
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
			"placeholder-color": [{ placeholder: D() }],
			"text-color": [{ text: D() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...A(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				Fd,
				Rd,
				Dd
			] }],
			"text-decoration-color": [{ decoration: D() }],
			"underline-offset": [{ "underline-offset": [
				Z,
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
			indent: [{ indent: C() }],
			"tab-size": [{ tab: [
				hd,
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
			"bg-position": [{ bg: le() }],
			"bg-repeat": [{ bg: ue() }],
			"bg-size": [{ bg: de() }],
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
						hd,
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
						hd,
						$,
						Q
					]
				},
				Bd,
				Nd
			] }],
			"bg-color": [{ bg: D() }],
			"gradient-from-pos": [{ from: fe() }],
			"gradient-via-pos": [{ via: fe() }],
			"gradient-to-pos": [{ to: fe() }],
			"gradient-from": [{ from: D() }],
			"gradient-via": [{ via: D() }],
			"gradient-to": [{ to: D() }],
			rounded: [{ rounded: O() }],
			"rounded-s": [{ "rounded-s": O() }],
			"rounded-e": [{ "rounded-e": O() }],
			"rounded-t": [{ "rounded-t": O() }],
			"rounded-r": [{ "rounded-r": O() }],
			"rounded-b": [{ "rounded-b": O() }],
			"rounded-l": [{ "rounded-l": O() }],
			"rounded-ss": [{ "rounded-ss": O() }],
			"rounded-se": [{ "rounded-se": O() }],
			"rounded-ee": [{ "rounded-ee": O() }],
			"rounded-es": [{ "rounded-es": O() }],
			"rounded-tl": [{ "rounded-tl": O() }],
			"rounded-tr": [{ "rounded-tr": O() }],
			"rounded-br": [{ "rounded-br": O() }],
			"rounded-bl": [{ "rounded-bl": O() }],
			"border-w": [{ border: k() }],
			"border-w-x": [{ "border-x": k() }],
			"border-w-y": [{ "border-y": k() }],
			"border-w-s": [{ "border-s": k() }],
			"border-w-e": [{ "border-e": k() }],
			"border-w-bs": [{ "border-bs": k() }],
			"border-w-be": [{ "border-be": k() }],
			"border-w-t": [{ "border-t": k() }],
			"border-w-r": [{ "border-r": k() }],
			"border-w-b": [{ "border-b": k() }],
			"border-w-l": [{ "border-l": k() }],
			"divide-x": [{ "divide-x": k() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": k() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...A(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...A(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: D() }],
			"border-color-x": [{ "border-x": D() }],
			"border-color-y": [{ "border-y": D() }],
			"border-color-s": [{ "border-s": D() }],
			"border-color-e": [{ "border-e": D() }],
			"border-color-bs": [{ "border-bs": D() }],
			"border-color-be": [{ "border-be": D() }],
			"border-color-t": [{ "border-t": D() }],
			"border-color-r": [{ "border-r": D() }],
			"border-color-b": [{ "border-b": D() }],
			"border-color-l": [{ "border-l": D() }],
			"divide-color": [{ divide: D() }],
			"outline-style": [{ outline: [
				...A(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Z,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Z,
				Fd,
				Dd
			] }],
			"outline-color": [{ outline: D() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Vd,
				Pd
			] }],
			"shadow-color": [{ shadow: D() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Vd,
				Pd
			] }],
			"inset-shadow-color": [{ "inset-shadow": D() }],
			"ring-w": [{ ring: k() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: D() }],
			"ring-offset-w": [{ "ring-offset": [Z, Dd] }],
			"ring-offset-color": [{ "ring-offset": D() }],
			"inset-ring-w": [{ "inset-ring": k() }],
			"inset-ring-color": [{ "inset-ring": D() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Vd,
				Pd
			] }],
			"text-shadow-color": [{ "text-shadow": D() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...pe(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": pe() }],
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
				Z,
				$,
				Q
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": j() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": j() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": D() }],
			"mask-image-t-from-pos": [{ "mask-t-from": j() }],
			"mask-image-t-to-pos": [{ "mask-t-to": j() }],
			"mask-image-t-from-color": [{ "mask-t-from": D() }],
			"mask-image-t-to-color": [{ "mask-t-to": D() }],
			"mask-image-r-from-pos": [{ "mask-r-from": j() }],
			"mask-image-r-to-pos": [{ "mask-r-to": j() }],
			"mask-image-r-from-color": [{ "mask-r-from": D() }],
			"mask-image-r-to-color": [{ "mask-r-to": D() }],
			"mask-image-b-from-pos": [{ "mask-b-from": j() }],
			"mask-image-b-to-pos": [{ "mask-b-to": j() }],
			"mask-image-b-from-color": [{ "mask-b-from": D() }],
			"mask-image-b-to-color": [{ "mask-b-to": D() }],
			"mask-image-l-from-pos": [{ "mask-l-from": j() }],
			"mask-image-l-to-pos": [{ "mask-l-to": j() }],
			"mask-image-l-from-color": [{ "mask-l-from": D() }],
			"mask-image-l-to-color": [{ "mask-l-to": D() }],
			"mask-image-x-from-pos": [{ "mask-x-from": j() }],
			"mask-image-x-to-pos": [{ "mask-x-to": j() }],
			"mask-image-x-from-color": [{ "mask-x-from": D() }],
			"mask-image-x-to-color": [{ "mask-x-to": D() }],
			"mask-image-y-from-pos": [{ "mask-y-from": j() }],
			"mask-image-y-to-pos": [{ "mask-y-to": j() }],
			"mask-image-y-from-color": [{ "mask-y-from": D() }],
			"mask-image-y-to-color": [{ "mask-y-to": D() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": j() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": j() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": D() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": x() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				Z,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": j() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": j() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": D() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": D() }],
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
			"mask-position": [{ mask: le() }],
			"mask-repeat": [{ mask: ue() }],
			"mask-size": [{ mask: de() }],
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
			blur: [{ blur: me() }],
			brightness: [{ brightness: [
				Z,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Z,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Vd,
				Pd
			] }],
			"drop-shadow-color": [{ "drop-shadow": D() }],
			grayscale: [{ grayscale: [
				"",
				Z,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Z,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Z,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Z,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": me() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Z,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Z,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Z,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Z,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Z,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Z,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": C() }],
			"border-spacing-x": [{ "border-spacing-x": C() }],
			"border-spacing-y": [{ "border-spacing-y": C() }],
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
				Z,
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
				Z,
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
			rotate: [{ rotate: he() }],
			"rotate-x": [{ "rotate-x": he() }],
			"rotate-y": [{ "rotate-y": he() }],
			"rotate-z": [{ "rotate-z": he() }],
			scale: [{ scale: ge() }],
			"scale-x": [{ "scale-x": ge() }],
			"scale-y": [{ "scale-y": ge() }],
			"scale-z": [{ "scale-z": ge() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: M() }],
			"skew-x": [{ "skew-x": M() }],
			"skew-y": [{ "skew-y": M() }],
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
			translate: [{ translate: _e() }],
			"translate-x": [{ "translate-x": _e() }],
			"translate-y": [{ "translate-y": _e() }],
			"translate-z": [{ "translate-z": _e() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				hd,
				$,
				Q
			] }],
			accent: [{ accent: D() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: D() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": D() }],
			"scrollbar-track-color": [{ "scrollbar-track": D() }],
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
			"scroll-m": [{ "scroll-m": C() }],
			"scroll-mx": [{ "scroll-mx": C() }],
			"scroll-my": [{ "scroll-my": C() }],
			"scroll-ms": [{ "scroll-ms": C() }],
			"scroll-me": [{ "scroll-me": C() }],
			"scroll-mbs": [{ "scroll-mbs": C() }],
			"scroll-mbe": [{ "scroll-mbe": C() }],
			"scroll-mt": [{ "scroll-mt": C() }],
			"scroll-mr": [{ "scroll-mr": C() }],
			"scroll-mb": [{ "scroll-mb": C() }],
			"scroll-ml": [{ "scroll-ml": C() }],
			"scroll-p": [{ "scroll-p": C() }],
			"scroll-px": [{ "scroll-px": C() }],
			"scroll-py": [{ "scroll-py": C() }],
			"scroll-ps": [{ "scroll-ps": C() }],
			"scroll-pe": [{ "scroll-pe": C() }],
			"scroll-pbs": [{ "scroll-pbs": C() }],
			"scroll-pbe": [{ "scroll-pbe": C() }],
			"scroll-pt": [{ "scroll-pt": C() }],
			"scroll-pr": [{ "scroll-pr": C() }],
			"scroll-pb": [{ "scroll-pb": C() }],
			"scroll-pl": [{ "scroll-pl": C() }],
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
			fill: [{ fill: ["none", ...D()] }],
			"stroke-w": [{ stroke: [
				Z,
				Fd,
				Dd,
				kd
			] }],
			stroke: [{ stroke: ["none", ...D()] }],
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
}), tf = (...e) => ef(ya(e)), nf = Cu({
	base: "focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 rounded-md border border-transparent bg-clip-padding text-sm font-medium focus-visible:ring-3 aria-invalid:ring-3 active:not-aria-[haspopup]:translate-y-px [&_svg:not([class*='size-'])]:size-4 group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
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
			default: "h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
			lg: "h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			icon: "size-9",
			"icon-xs": "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
			"icon-lg": "size-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), rf = /* @__PURE__ */ new Set([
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
]), af = /* @__PURE__ */ G("<a><!></a>"), of = /* @__PURE__ */ G("<button><!></button>");
function sf(e, t) {
	Xe(t, !0);
	let n = Ao(t, "variant", 3, "default"), r = Ao(t, "size", 3, "default"), i = Ao(t, "ref", 15, null), a = Ao(t, "href", 3, void 0), o = Ao(t, "type", 3, "button"), s = /* @__PURE__ */ Do(t, rf);
	var c = la(), l = _n(c), u = (e) => {
		var o = af();
		ho(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => tf(nf({
			variant: n(),
			size: r()
		}), t.class)]), Ba(R(o), () => t.children ?? f), P(o), Co(o, (e) => i(e), () => i()), K(e, o);
	}, d = (e) => {
		var a = of();
		ho(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => tf(nf({
			variant: n(),
			size: r()
		}), t.class)]), Ba(R(a), () => t.children ?? f), P(a), Co(a, (e) => i(e), () => i()), K(e, a);
	};
	_a(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), K(e, c), Ze();
}
// src/AppearanceControls.svelte
var cf = /* @__PURE__ */ G("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), lf = /* @__PURE__ */ G("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), uf = /* @__PURE__ */ G("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function df(e, t) {
	Xe(t, !0);
	let n = document.documentElement, r = n.lang.startsWith("zh"), i = "portico.ssr-svelte.appearance", a = [
		{
			value: "forest",
			label: r ? "森林绿" : "Forest"
		},
		{
			value: "neutral",
			label: r ? "中性灰" : "Neutral"
		},
		{
			value: "slate",
			label: r ? "蓝灰" : "Slate"
		},
		{
			value: "stone",
			label: r ? "琥珀棕" : "Stone"
		},
		{
			value: "wisteria",
			label: r ? "紫藤" : "Wisteria"
		},
		{
			value: "rose",
			label: r ? "玫瑰" : "Rose"
		},
		{
			value: "lagoon",
			label: r ? "深海青" : "Lagoon"
		}
	], o = /* @__PURE__ */ qt("forest"), s = /* @__PURE__ */ qt(!1), c = /* @__PURE__ */ F(() => W(s) ? "dark" : "light"), l = /* @__PURE__ */ F(() => a.find((e) => e.value === W(o)) ?? a[0]), u, d = /* @__PURE__ */ qt(null);
	function f() {
		n.dataset.palette = W(o), n.dataset.theme = W(s) ? "dark" : "light";
	}
	function p() {
		try {
			let [e, t] = (localStorage.getItem(i) ?? "").split(":");
			Xt(o, a.find((t) => t.value === e)?.value ?? "forest", !0), Xt(s, t === "dark"), f();
		} catch {}
	}
	function m() {
		f();
		try {
			localStorage.setItem(i, `${W(o)}:${W(s) ? "dark" : "light"}`);
		} catch {}
	}
	p();
	var h = uf();
	Ji("pageshow", cn, (e) => {
		e.persisted && p();
	});
	var g = R(h);
	sf(g, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return W(d);
		},
		set ref(e) {
			Xt(d, e, !0);
		},
		children: (e, t) => {
			var n = cf(), i = _n(n), a = B(i);
			V(() => {
				po(i, "data-palette", W(o)), po(i, "data-theme", W(c)), q(a, ` ${r ? "配色" : "Palette"} · ${W(l).label ?? ""}`);
			}), K(e, n);
		},
		$$slots: { default: !0 }
	});
	var _ = B(g, 2), v = R(_);
	Pa(v, 21, () => a, (e) => e.value, (e, t) => {
		var n = lf(), r = R(n), i = z(B(r, 2), !0);
		P(n), V(() => {
			po(n, "aria-pressed", W(t).value === W(o)), po(r, "data-palette", W(t).value), po(r, "data-theme", W(c)), q(i, W(t).label);
		}), Yi("click", n, () => {
			Xt(o, W(t).value, !0), m(), u.hidePopover(), W(d)?.focus();
		}), K(e, n);
	}), P(v), P(_), Co(_, (e) => u = e, () => u);
	var y = B(_, 2);
	{
		let e = /* @__PURE__ */ F(() => W(s) ? "default" : "outline");
		sf(y, {
			id: "theme-mode",
			get variant() {
				return W(e);
			},
			get "aria-pressed"() {
				return W(s);
			},
			onclick: () => {
				Xt(s, !W(s)), m();
			},
			children: (e, t) => {
				be();
				var n = ca();
				V(() => q(n, r ? "深色模式" : "Dark mode")), K(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	P(h), V(() => {
		po(h, "aria-label", r ? "外观设置" : "Appearance"), po(_, "aria-label", r ? "选择配色" : "Choose palette");
	}), K(e, h), Ze();
}
Xi(["click"]);
// src/model.ts
var ff = [
	"待办",
	"进行中",
	"待验收",
	"已完成"
], pf = "portico.personal-workbench.v1";
function mf(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function hf() {
	let e = mf();
	return {
		tasks: [
			{
				id: "t1",
				title: "整理品牌访谈要点",
				project: "p1",
				status: "进行中",
				priority: "高"
			},
			{
				id: "t2",
				title: "复核首页信息层级",
				project: "p1",
				status: "待验收",
				priority: "普通"
			},
			{
				id: "t3",
				title: "完成品牌素材盘点",
				project: "p1",
				status: "已完成",
				priority: "普通"
			},
			{
				id: "t4",
				title: "准备周五评审材料",
				project: "p2",
				status: "待办",
				priority: "高"
			},
			{
				id: "t5",
				title: "汇总试用反馈",
				project: "p2",
				status: "进行中",
				priority: "普通"
			},
			{
				id: "t6",
				title: "确认发布窗口",
				project: "p2",
				status: "已完成",
				priority: "普通"
			},
			{
				id: "t7",
				title: "归档上周会议纪要",
				project: "p3",
				status: "已完成",
				priority: "普通"
			},
			{
				id: "t8",
				title: "补齐资料标签",
				project: "p3",
				status: "待办",
				priority: "普通"
			}
		],
		projects: [
			{
				id: "p1",
				name: "品牌升级",
				detail: "整理访谈与方案，准备视觉评审。"
			},
			{
				id: "p2",
				name: "产品发布",
				detail: "收集试用反馈，跟进上线事项。"
			},
			{
				id: "p3",
				name: "内部知识库",
				detail: "集中整理常用文档与流程。"
			}
		],
		schedule: [
			{
				id: "a1",
				date: e,
				time: "09:30",
				title: "需求对齐会"
			},
			{
				id: "a2",
				date: e,
				time: "11:00",
				title: "品牌方案初稿检查"
			},
			{
				id: "a3",
				date: e,
				time: "13:30",
				title: "客户反馈整理"
			},
			{
				id: "a4",
				date: e,
				time: "15:30",
				title: "发布风险复盘"
			},
			{
				id: "a5",
				date: e,
				time: "17:10",
				title: "梳理明日行动"
			}
		],
		files: [
			{
				id: "f1",
				title: "品牌访谈纪要",
				detail: "研究资料 · 品牌升级"
			},
			{
				id: "f2",
				title: "发布检查清单",
				detail: "流程文档 · 产品发布"
			},
			{
				id: "f3",
				title: "工作台使用指引",
				detail: "内部文档 · 知识库"
			}
		],
		reviews: [{
			id: "r1",
			title: "试用反馈复盘",
			detail: "将反馈按影响面分组，优先确认会阻碍用户完成任务的问题。"
		}],
		notes: [{
			id: "n1",
			title: "周会纪要",
			detail: "周五评审聚焦首页信息层级和发布检查项，会后更新责任人。"
		}],
		people: [
			{
				id: "m1",
				title: "林澄",
				detail: "产品 · 推进评审和排期"
			},
			{
				id: "m2",
				title: "杨帆",
				detail: "设计 · 跟进品牌方案"
			},
			{
				id: "m3",
				title: "李文",
				detail: "开发 · 负责发布检查"
			}
		],
		name: "工作伙伴",
		compact: !1
	};
}
function gf() {
	try {
		let e = localStorage.getItem(pf);
		if (e) {
			let t = JSON.parse(e), n = mf();
			for (let e of t.schedule) e.date ??= n;
			return t;
		}
	} catch {}
	return hf();
}
function _f(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "已完成").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/Overview.svelte
var vf = /* @__PURE__ */ G("<button type=\"button\"><i><!></i><span> </span><strong> </strong></button>"), yf = /* @__PURE__ */ G("<li><time> </time><span> </span></li>"), bf = /* @__PURE__ */ G("<li>今天暂无安排。</li>"), xf = /* @__PURE__ */ G("<li><div><span> </span><strong> </strong></div><progress max=\"100\"></progress></li>"), Sf = /* @__PURE__ */ G("<li><div aria-hidden=\"true\"><i></i></div><span> </span><strong> </strong></li>"), Cf = /* @__PURE__ */ G("<li><i aria-hidden=\"true\"></i><span> </span><strong> </strong></li>"), wf = /* @__PURE__ */ G("<div class=\"pw-stats\" aria-label=\"工作概况\"></div> <div class=\"pw-overview\"><section class=\"pw-card\" aria-labelledby=\"today-title\"><div class=\"pw-card-head\"><h2 id=\"today-title\">今日行动</h2><!></div> <ol class=\"pw-timeline\"></ol></section> <section class=\"pw-card\" aria-labelledby=\"projects-title\"><div class=\"pw-card-head\"><h2 id=\"projects-title\">项目进度</h2><!></div> <ul class=\"pw-progress-list\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"task-chart-title\"><div class=\"pw-card-head\"><h2 id=\"task-chart-title\">任务状态分布</h2><!></div> <ul class=\"pw-bars\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"time-chart-title\"><div class=\"pw-card-head\"><h2 id=\"time-chart-title\">时间投入</h2><span class=\"pw-muted\">示例计划</span></div> <div class=\"pw-time\"><div class=\"pw-donut\" aria-hidden=\"true\"><span><strong> </strong>小时</span></div> <ul class=\"pw-legend\"></ul></div></section></div> <section class=\"pw-card pw-quick\" aria-labelledby=\"quick-title\"><h2 id=\"quick-title\">快捷入口</h2> <div class=\"pw-actions\"><!> <!> <!></div></section>", 1);
function Tf(e, t) {
	Xe(t, !0);
	let n = /* @__PURE__ */ F(() => ff.map((e) => t.data.tasks.filter((t) => t.status === e).length)), r = /* @__PURE__ */ F(() => Math.max(...W(n), 1)), i = /* @__PURE__ */ F(() => t.today.slice(0, 5)), a = /* @__PURE__ */ F(() => [
		{
			number: t.data.tasks.length - W(n)[3],
			label: "待处理任务",
			panel: "tasks",
			icon: Ko
		},
		{
			number: t.data.projects.length,
			label: "跟进项目",
			panel: "projects",
			icon: Qo
		},
		{
			number: t.today.length,
			label: "今日安排",
			panel: "schedule",
			icon: is
		},
		{
			number: t.data.files.length,
			label: "资料归档",
			panel: "files",
			icon: ts
		}
	]), o = [
		{
			title: "专注执行",
			hours: 3,
			color: "var(--chart-1)"
		},
		{
			title: "沟通协作",
			hours: 2,
			color: "var(--chart-2)"
		},
		{
			title: "资料整理",
			hours: 1.5,
			color: "var(--chart-3)"
		},
		{
			title: "复盘与计划",
			hours: 1.5,
			color: "var(--chart-4)"
		}
	], s = o.reduce((e, t) => e + t.hours, 0), c = 0, l = o.map((e) => {
		let t = c;
		return c += e.hours / s * 100, e.color + " " + t + "% " + c + "%";
	}).join(", ");
	var u = wf(), d = _n(u);
	Pa(d, 21, () => W(a), (e) => e.panel, (e, n) => {
		var r = vf(), i = R(r);
		Va(R(i), () => W(n).icon, (e, t) => {
			t(e, {
				size: 18,
				"aria-hidden": "true"
			});
		}), P(i);
		var a = B(i), o = z(a, !0), s = z(B(a), !0);
		P(r), V(() => {
			q(o, W(n).label), q(s, W(n).number);
		}), Yi("click", r, () => t.open(W(n).panel, { pending: W(n).panel === "tasks" })), K(e, r);
	}), P(d);
	var f = B(d, 2), p = R(f), m = R(p);
	sf(B(R(m)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("schedule"),
		children: (e, t) => {
			be(), K(e, ca("查看日程"));
		},
		$$slots: { default: !0 }
	}), P(m);
	var h = B(m, 2);
	Pa(h, 21, () => W(i), (e) => e.id, (e, t) => {
		var n = yf(), r = R(n), i = z(r, !0), a = z(B(r), !0);
		P(n), V(() => {
			po(r, "datetime", W(t).time), q(i, W(t).time), q(a, W(t).title);
		}), K(e, n);
	}, (e) => {
		K(e, bf());
	}), P(h), P(p);
	var g = B(p, 2), _ = R(g);
	sf(B(R(_)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("projects"),
		children: (e, t) => {
			be(), K(e, ca("查看项目"));
		},
		$$slots: { default: !0 }
	}), P(_);
	var v = B(_, 2);
	Pa(v, 21, () => t.data.projects.slice(0, 5), (e) => e.id, (e, n) => {
		let r = /* @__PURE__ */ F(() => _f(t.data.tasks, W(n).id));
		var i = xf(), a = R(i), o = R(a), s = z(o, !0), c = z(B(o));
		P(a);
		var l = B(a);
		P(i), V(() => {
			q(s, W(n).name), q(c, `${W(r).percent ?? ""}%`), uo(l, W(r).percent), po(l, "aria-label", W(n).name);
		}), K(e, i);
	}), P(v), P(g);
	var y = B(g, 2), b = R(y);
	sf(B(R(b)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("tasks"),
		children: (e, t) => {
			be(), K(e, ca("查看清单"));
		},
		$$slots: { default: !0 }
	}), P(b);
	var x = B(b, 2);
	Pa(x, 22, () => ff, (e) => e, (e, t, i) => {
		var a = Sf(), o = R(a), s = R(o);
		let c;
		P(o);
		var l = B(o), u = z(l, !0), d = z(B(l));
		P(a), V(() => {
			c = Ka(s, "", c, {
				"--bar-height": W(n)[W(i)] / W(r) * 100 + "%",
				"--bar-color": "var(--chart-" + (W(i) + 1) + ")"
			}), q(u, t), q(d, `${W(n)[W(i)] ?? ""} 项`);
		}), K(e, a);
	}), P(x), P(y);
	var S = B(y, 2), ee = B(R(S), 2), C = R(ee);
	let w;
	var te = R(C), ne = z(R(te), !0);
	be(), P(te), P(C);
	var re = B(C, 2);
	Pa(re, 21, () => o, (e) => e.title, (e, t) => {
		var n = Cf(), r = R(n);
		let i;
		var a = B(r), o = z(a, !0), s = z(B(a));
		P(n), V(() => {
			i = Ka(r, "", i, { background: W(t).color }), q(o, W(t).title), q(s, `${W(t).hours ?? ""} 小时`);
		}), K(e, n);
	}), P(re), P(ee), P(S), P(f);
	var ie = B(f, 2), ae = B(R(ie), 2), T = R(ae);
	sf(T, {
		variant: "outline",
		onclick: () => t.open("projects", { create: !0 }),
		children: (e, t) => {
			be(), K(e, ca("新建项目"));
		},
		$$slots: { default: !0 }
	});
	var E = B(T, 2);
	sf(E, {
		variant: "outline",
		onclick: () => t.open("files", { create: !0 }),
		children: (e, t) => {
			be(), K(e, ca("登记资料"));
		},
		$$slots: { default: !0 }
	}), sf(B(E, 2), {
		variant: "outline",
		onclick: () => t.open("reviews", { create: !0 }),
		children: (e, t) => {
			be(), K(e, ca("发起复盘"));
		},
		$$slots: { default: !0 }
	}), P(ae), P(ie), V(() => {
		w = Ka(C, "", w, { background: "conic-gradient(" + l + ")" }), q(ne, s);
	}), K(e, u), Ze();
}
Xi(["click"]);
// src/Tasks.svelte
var Ef = /* @__PURE__ */ G("<option> </option>"), Df = /* @__PURE__ */ G("<li class=\"pw-task\" tabindex=\"-1\"><span><strong> </strong><small> </small></span> <select></select></li>"), Of = /* @__PURE__ */ G("<li class=\"pw-muted\">暂无任务</li>"), kf = /* @__PURE__ */ G("<section class=\"pw-card\"><div class=\"pw-card-head\"><h2> </h2><span class=\"pw-muted\"> </span></div> <ul></ul></section>"), Af = /* @__PURE__ */ G("<div class=\"pw-board\"></div>"), jf = /* @__PURE__ */ G("<li class=\"pw-empty\">没有匹配的任务。</li>"), Mf = /* @__PURE__ */ G("<section class=\"pw-card\"><div class=\"pw-card-head\"><h2> </h2> <label class=\"pw-filter\">按状态筛选 <select><option>全部</option><option>待处理</option><!></select></label></div> <ul></ul></section>"), Nf = /* @__PURE__ */ G("<p class=\"sr-only\" role=\"status\"> </p> <!>", 1);
function Pf(e, t) {
	Xe(t, !0);
	let n = (e, n = f) => {
		var r = Df(), i = R(r), a = R(i), o = z(a, !0), c = z(B(a));
		P(i);
		var l = B(i, 2);
		Pa(l, 20, () => ff, (e) => e, (e, t) => {
			var n = Ef(), r = z(n, !0), i = {};
			V(() => {
				q(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), K(e, n);
		}), P(l);
		var u;
		Za(l), P(r), V((e) => {
			po(r, "id", "pw-item-" + n().id), q(o, n().title), q(c, `${e ?? ""}${n().priority === "高" ? " · 高优先级" : ""}`), po(l, "aria-label", n().title + "的状态"), u !== (u = n().status) && (l.value = (l.__value = u) ?? "", Xa(l, u));
		}, [() => t.projects.find((e) => e.id === n().project)?.name ?? "无关联项目"]), Yi("change", l, (e) => s(e, n())), K(e, r);
	}, r = Ao(t, "filter", 15), i = /* @__PURE__ */ qt(void 0), a = /* @__PURE__ */ qt(""), o = /* @__PURE__ */ F(() => t.board || !r() ? t.tasks : t.tasks.filter((e) => r() === "pending" ? e.status !== "已完成" : e.status === r()));
	async function s(e, n) {
		let r = e.currentTarget, o = r.value, s = document.activeElement === r;
		t.update(n.id, o), Xt(a, `${n.title}已移至「${o}」`), await Di(), s && !r.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select") ?? W(i))?.focus();
	}
	var c = Nf(), l = _n(c), u = z(l, !0), d = B(l, 2), p = (e) => {
		var t = Af();
		Pa(t, 20, () => ff, (e) => e, (e, t) => {
			let r = /* @__PURE__ */ F(() => W(o).filter((e) => e.status === t));
			var i = kf(), a = R(i), s = R(a), c = z(s, !0), l = z(B(s));
			P(a);
			var u = B(a, 2);
			Pa(u, 21, () => W(r), (e) => e.id, (e, t) => {
				n(e, () => W(t));
			}, (e) => {
				K(e, Of());
			}), P(u), P(i), V(() => {
				q(c, t), q(l, `${W(r).length ?? ""} 项`);
			}), K(e, i);
		}), P(t), K(e, t);
	}, m = (e) => {
		var t = Mf(), a = R(t), s = R(a), c = z(s, !0), l = B(s, 2), u = B(R(l)), d = R(u);
		d.value = d.__value = "";
		var f = B(d);
		f.value = f.__value = "pending", Pa(B(f), 16, () => ff, (e) => e, (e, t) => {
			var n = Ef(), r = z(n, !0), i = {};
			V(() => {
				q(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), K(e, n);
		}), P(u), Co(u, (e) => Xt(i, e), () => W(i)), Za(u), P(l), P(a);
		var p = B(a, 2);
		Pa(p, 21, () => W(o), (e) => e.id, (e, t) => {
			n(e, () => W(t));
		}, (e) => {
			K(e, jf());
		}), P(p), P(t), V(() => q(c, r() === "pending" ? "待处理任务" : "全部任务")), Qa(u, r), K(e, t);
	};
	_a(d, (e) => {
		t.board ? e(p) : e(m, -1);
	}), V(() => q(u, W(a))), K(e, c), Ze();
}
Xi(["change"]);
// src/PersonalWorkbench.svelte
var Ff = /* @__PURE__ */ G("<a><!><span> </span></a>"), If = /* @__PURE__ */ G("<p> <span>· 示例数据</span></p>"), Lf = /* @__PURE__ */ G("<!> ", 1), Rf = /* @__PURE__ */ G("<p class=\"pw-feedback\" role=\"status\"> </p>"), zf = /* @__PURE__ */ G("<p role=\"status\" class=\"pw-muted\">浏览器存储不可用，刷新后会恢复演示数据。</p>"), Bf = /* @__PURE__ */ G("<li><button><strong> </strong><small> </small></button></li>"), Vf = /* @__PURE__ */ G("<li class=\"pw-empty\">没有找到匹配项目。</li>"), Hf = /* @__PURE__ */ G("<section class=\"pw-card\"><ul class=\"pw-records\"></ul></section>"), Uf = /* @__PURE__ */ G("<section tabindex=\"-1\" class=\"pw-card\"><h2> </h2><p class=\"pw-muted\"> </p><div class=\"pw-card-head\"><span> </span><strong> </strong></div><progress max=\"100\"></progress></section>"), Wf = /* @__PURE__ */ G("<div class=\"pw-projects\"></div>"), Gf = /* @__PURE__ */ G("<li tabindex=\"-1\"><time> </time><span> </span></li>"), Kf = /* @__PURE__ */ G("<li>暂无日程。</li>"), qf = /* @__PURE__ */ G("<section class=\"pw-card\"><h2>日程时间线</h2><ol class=\"pw-timeline pw-schedule\"></ol></section>"), Jf = /* @__PURE__ */ G("<p> </p>"), Yf = /* @__PURE__ */ G("<li tabindex=\"-1\"><strong> </strong><!></li>"), Xf = /* @__PURE__ */ G("<li class=\"pw-empty\"> </li>"), Zf = /* @__PURE__ */ G("<section class=\"pw-card\"><h2> </h2><ul class=\"pw-records\"></ul></section>"), Qf = /* @__PURE__ */ G("<form class=\"pw-card pw-form\"><h2>显示偏好</h2> <label>显示名称<input name=\"displayName\" required=\"\" maxlength=\"24\" pattern=\".*\\S.*\"/></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"compact\"/> 紧凑布局</label> <!></form>"), $f = /* @__PURE__ */ G("<option> </option>"), ep = /* @__PURE__ */ G("<label>关联项目<select name=\"project\"><option>无关联项目</option><!></select></label> <label>优先级<select name=\"priority\"><option>普通</option><option>高</option></select></label>", 1), tp = /* @__PURE__ */ G("<label>日期<input name=\"date\" type=\"date\" required=\"\"/></label> <label>时间<input name=\"time\" type=\"time\" required=\"\"/></label>", 1), np = /* @__PURE__ */ G("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label>"), rp = /* @__PURE__ */ G("<div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><span><!></span>个人工作台</a> <button class=\"pw-menu\" type=\"button\" aria-label=\"工作台菜单\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> 菜单</button> <nav class=\"pw-nav pw-nav-desktop\" aria-label=\"工作台菜单\"><!></nav></aside> <main class=\"pw-main\"><header class=\"pw-top\"><div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索任务、项目和资料\"/></div> <!></header> <div class=\"pw-heading\"><div><h1 tabindex=\"-1\"> </h1><!></div> <!></div> <!> <!> <!></main></div> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\">工作台菜单</h2><button type=\"button\">关闭</button></div> <nav class=\"pw-nav\" aria-label=\"工作台菜单\"><!></nav></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" required=\"\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <div class=\"pw-actions\"><!><!></div></form></dialog>", 1);
function ip(e, t) {
	Xe(t, !0);
	let n = (e) => {
		var t = la();
		Pa(_n(t), 17, () => r, (e) => e.id, (e, t) => {
			var n = Ff(), r = R(n);
			Va(r, () => W(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = z(B(r), !0);
			P(n), V(() => {
				po(n, "href", "#" + W(t).id), po(n, "aria-current", W(f) === W(t).id ? "location" : void 0), q(i, W(t).name);
			}), Yi("click", n, (e) => oe(e, W(t).id)), K(e, n);
		}), K(e, t);
	}, r = [
		{
			id: "today",
			name: "今日工作台",
			icon: Uo
		},
		{
			id: "tasks",
			name: "任务清单",
			icon: Ko
		},
		{
			id: "board",
			name: "任务看板",
			icon: Yo
		},
		{
			id: "projects",
			name: "项目看板",
			icon: Qo
		},
		{
			id: "files",
			name: "资料档案",
			icon: ts
		},
		{
			id: "schedule",
			name: "日程安排",
			icon: is
		},
		{
			id: "reviews",
			name: "复盘中心",
			icon: ss
		},
		{
			id: "notes",
			name: "工作纪要",
			icon: us
		},
		{
			id: "people",
			name: "团队协同",
			icon: ps
		},
		{
			id: "settings",
			name: "系统设置",
			icon: gs
		}
	], i = {
		tasks: "新建任务",
		projects: "新建项目",
		files: "登记资料",
		schedule: "添加日程",
		reviews: "发起复盘",
		notes: "新增纪要",
		people: "添加成员"
	}, a = {
		files: {
			heading: "已登记资料",
			detail: "分类或来源",
			empty: "暂无资料。"
		},
		reviews: {
			heading: "复盘记录",
			detail: "结论与后续行动",
			empty: "暂无复盘记录。"
		},
		notes: {
			heading: "纪要记录",
			detail: "要点与待跟进事项",
			empty: "暂无纪要。"
		},
		people: {
			heading: "成员与分工",
			detail: "角色和职责",
			empty: "暂无成员。"
		}
	};
	function o() {
		return r.find((e) => "#" + e.id === location.hash.split("?")[0])?.id ?? "today";
	}
	let s = "#tasks?status=pending", c = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full" }), l = /* @__PURE__ */ qt(an(mf())), u = /* @__PURE__ */ F(() => c.format(/* @__PURE__ */ new Date(W(l) + "T12:00"))), d = an(gf()), f = /* @__PURE__ */ qt(an(o())), p = /* @__PURE__ */ qt(an(location.hash === s ? "pending" : "")), m = /* @__PURE__ */ F(() => d.schedule.filter((e) => e.date === W(l))), h = /* @__PURE__ */ F(() => r.find((e) => e.id === W(f))), g = /* @__PURE__ */ F(() => W(f) === "today" || W(f) === "board" ? "tasks" : W(f) in i ? W(f) : null), _ = /* @__PURE__ */ F(() => W(f) in a ? W(f) : null), v, y, b, x = /* @__PURE__ */ qt(!1), S = /* @__PURE__ */ qt(""), ee = /* @__PURE__ */ F(() => W(S).trim().toLowerCase()), C = /* @__PURE__ */ F(() => W(ee) ? [
		...d.tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: e.status
		})),
		...d.projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...d.schedule.map((e) => ({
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
		].flatMap((e) => d[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(W(ee))) : []), w, te = /* @__PURE__ */ qt("tasks"), ne = /* @__PURE__ */ qt(""), re = /* @__PURE__ */ qt(!0);
	ar(() => {
		try {
			localStorage.setItem(pf, JSON.stringify(d));
		} catch {
			Xt(re, !1);
		}
	}), ar(() => {
		let e = window.setInterval(ie, 6e4);
		return () => window.clearInterval(e);
	});
	function ie() {
		Xt(l, mf(), !0);
	}
	function ae() {
		y.open && !b.getClientRects().length && (y.close(), v.focus());
	}
	function T() {
		Xt(f, o(), !0), Xt(p, location.hash === s ? "pending" : "", !0), y.open && y.close(), Xt(S, ""), Xt(ne, "");
	}
	async function E(e, { create: t = !1, itemId: n, pending: r = !1 } = {}) {
		let i = r ? s : "#" + e;
		i !== location.hash && (e !== "today" || location.hash) && history.pushState(null, "", i), T(), await Di(), ((n ? document.getElementById(`pw-item-${n}`) : null) ?? v).focus(), t && W(g) && await se(W(g));
	}
	function oe(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), E(t));
	}
	async function se(e) {
		Xt(te, e, !0), await Di();
		let t = w.querySelector("form");
		t?.reset();
		let n = t?.querySelector("input[name=date]");
		n && (n.value = mf()), w.showModal();
	}
	function ce(e) {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = String(t.get("title") ?? "").trim(), r = String(t.get("detail") ?? "").trim();
		if (!n) return;
		let i = crypto.randomUUID();
		W(te) === "tasks" ? d.tasks.push({
			id: i,
			title: n,
			project: String(t.get("project") ?? ""),
			status: "待办",
			priority: t.get("priority") === "高" ? "高" : "普通"
		}) : W(te) === "projects" ? d.projects.push({
			id: i,
			name: n,
			detail: r
		}) : W(te) === "schedule" ? (d.schedule.push({
			id: i,
			date: String(t.get("date")),
			time: String(t.get("time")),
			title: n
		}), d.schedule.sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time))) : d[W(te)].push({
			id: i,
			title: n,
			detail: r
		}), w.close(), Xt(ne, "已保存：" + n);
	}
	function D(e, t) {
		let n = d.tasks.find((t) => t.id === e);
		n && (n.status = t);
	}
	var le = rp();
	Ji("popstate", cn, T), Ji("hashchange", cn, T), Ji("focus", cn, ie), Ji("resize", cn, ae);
	var ue = _n(le);
	let de;
	var fe = R(ue), O = R(fe), k = R(O);
	Uo(R(k), {
		size: 19,
		"aria-hidden": "true"
	}), P(k), be(), P(O);
	var A = B(O, 2);
	Ss(R(A), {
		size: 20,
		"aria-hidden": "true"
	}), be(), P(A), Co(A, (e) => b = e, () => b);
	var pe = B(A, 2);
	n(R(pe)), P(pe), P(fe);
	var j = B(fe, 2), me = R(j), he = R(me), ge = R(he);
	ys(ge, {
		size: 17,
		"aria-hidden": "true"
	});
	var M = B(ge);
	lo(M), P(he), df(B(he, 2), {}), P(me);
	var _e = B(me, 2), N = R(_e), ve = R(N), ye = z(ve, !0);
	Co(ve, (e) => v = e, () => v);
	var xe = B(ve), Se = (e) => {
		var t = If(), n = R(t);
		be(), P(t), V(() => q(n, `${d.name ?? ""} · ${W(u) ?? ""} `)), K(e, t);
	};
	_a(xe, (e) => {
		W(f) === "today" && !W(ee) && e(Se);
	}), P(N);
	var Ce = B(N, 2), we = (e) => {
		sf(e, {
			variant: "outline",
			onclick: () => Xt(S, ""),
			children: (e, t) => {
				be(), K(e, ca("返回当前面板"));
			},
			$$slots: { default: !0 }
		});
	}, Te = (e) => {
		sf(e, {
			onclick: () => {
				W(g) && se(W(g));
			},
			children: (e, t) => {
				var n = Lf(), r = _n(n);
				Ts(r, {
					size: 16,
					"aria-hidden": "true"
				});
				var a = B(r, 1, !0);
				V(() => q(a, i[W(g)])), K(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	_a(Ce, (e) => {
		W(ee) ? e(we) : W(g) && e(Te, 1);
	}), P(_e);
	var Ee = B(_e, 2), De = (e) => {
		var t = Rf(), n = z(t, !0);
		V(() => q(n, W(ne))), K(e, t);
	};
	_a(Ee, (e) => {
		W(ne) && e(De);
	});
	var Oe = B(Ee, 2), ke = (e) => {
		K(e, zf());
	};
	_a(Oe, (e) => {
		W(re) || e(ke);
	});
	var Ae = B(Oe, 2), je = (e) => {
		var t = Hf(), n = R(t);
		Pa(n, 21, () => W(C), (e) => e.panel + e.id, (e, t) => {
			var n = Bf(), i = R(n), a = R(i), o = z(a, !0), s = z(B(a));
			P(i), P(n), V((e) => {
				q(o, W(t).label), q(s, `${e ?? ""} · ${W(t).detail ?? ""}`);
			}, [() => r.find((e) => e.id === W(t).panel)?.name]), Yi("click", i, () => E(W(t).panel, { itemId: W(t).id })), K(e, n);
		}, (e) => {
			K(e, Vf());
		}), P(n), P(t), K(e, t);
	}, Me = (e) => {
		Tf(e, {
			get data() {
				return d;
			},
			get today() {
				return W(m);
			},
			open: E
		});
	}, Ne = (e) => {
		{
			let t = /* @__PURE__ */ F(() => W(f) === "board");
			Pf(e, {
				get tasks() {
					return d.tasks;
				},
				get projects() {
					return d.projects;
				},
				get board() {
					return W(t);
				},
				update: D,
				get filter() {
					return W(p);
				},
				set filter(e) {
					Xt(p, e, !0);
				}
			});
		}
	}, Pe = (e) => {
		var t = Wf();
		Pa(t, 21, () => d.projects, (e) => e.id, (e, t) => {
			let n = /* @__PURE__ */ F(() => _f(d.tasks, W(t).id));
			var r = Uf(), i = R(r), a = z(i, !0), o = B(i), s = z(o, !0), c = B(o), l = R(c), u = z(l), f = z(B(l));
			P(c);
			var p = B(c);
			P(r), V(() => {
				po(r, "id", "pw-item-" + W(t).id), q(a, W(t).name), q(s, W(t).detail), q(u, `${W(n).complete ?? ""} / ${W(n).total ?? ""} 项任务`), q(f, `${W(n).percent ?? ""}%`), uo(p, W(n).percent), po(p, "aria-label", W(t).name);
			}), K(e, r);
		}), P(t), K(e, t);
	}, Fe = (e) => {
		var t = qf(), n = B(R(t));
		Pa(n, 21, () => d.schedule, (e) => e.id, (e, t) => {
			var n = Gf(), r = R(n), i = z(r), a = z(B(r), !0);
			P(n), V(() => {
				po(n, "id", "pw-item-" + W(t).id), po(r, "datetime", W(t).date + "T" + W(t).time), q(i, `${W(t).date ?? ""} ${W(t).time ?? ""}`), q(a, W(t).title);
			}), K(e, n);
		}, (e) => {
			K(e, Kf());
		}), P(n), P(t), K(e, t);
	}, Ie = (e) => {
		var t = Zf(), n = R(t), r = z(n, !0), i = B(n);
		Pa(i, 21, () => d[W(_)], (e) => e.id, (e, t) => {
			var n = Yf(), r = R(n), i = z(r, !0), a = B(r), o = (e) => {
				var n = Jf(), r = z(n, !0);
				V(() => q(r, W(t).detail)), K(e, n);
			};
			_a(a, (e) => {
				W(t).detail && e(o);
			}), P(n), V(() => {
				po(n, "id", "pw-item-" + W(t).id), q(i, W(t).title);
			}), K(e, n);
		}, (e) => {
			var t = Xf(), n = z(t, !0);
			V(() => q(n, a[W(_)].empty)), K(e, t);
		}), P(i), P(t), V(() => q(r, a[W(_)].heading)), K(e, t);
	}, Le = (e) => {
		var t = Qf(), n = B(R(t), 2), r = B(R(n));
		lo(r), P(n);
		var i = B(n, 2), a = R(i);
		lo(a), be(), P(i), sf(B(i, 2), {
			type: "submit",
			children: (e, t) => {
				be(), K(e, ca("保存设置"));
			},
			$$slots: { default: !0 }
		}), P(t), V(() => {
			uo(r, d.name), fo(a, d.compact);
		}), Ji("submit", t, (e) => {
			e.preventDefault();
			let t = new FormData(e.currentTarget);
			d.name = String(t.get("displayName")).trim(), d.compact = t.has("compact"), Xt(ne, "设置已保存");
		}), K(e, t);
	};
	_a(Ae, (e) => {
		W(ee) ? e(je) : W(f) === "today" ? e(Me, 1) : W(f) === "tasks" || W(f) === "board" ? e(Ne, 2) : W(f) === "projects" ? e(Pe, 3) : W(f) === "schedule" ? e(Fe, 4) : W(_) ? e(Ie, 5) : e(Le, -1);
	}), P(j), P(ue);
	var Re = B(ue, 2), ze = R(Re), Be = B(R(ze));
	P(ze);
	var Ve = B(ze, 2);
	n(R(Ve)), P(Ve), P(Re), Co(Re, (e) => y = e, () => y);
	var He = B(Re, 2), Ue = R(He), We = R(Ue), Ge = z(We, !0), Ke = B(We, 2), qe = R(Ke, !0);
	be(), P(Ke);
	var Je = B(Ke, 2), Ye = (e) => {
		var t = ep(), n = _n(t), r = B(R(n)), i = R(r);
		i.value = i.__value = "", Pa(B(i), 17, () => d.projects, (e) => e.id, (e, t) => {
			var n = $f(), r = z(n, !0), i = {};
			V(() => {
				q(r, W(t).name), i !== (i = W(t).id) && (n.value = (n.__value = i) ?? "");
			}), K(e, n);
		}), P(r), P(n), be(2), K(e, t);
	}, Qe = (e) => {
		var t = tp();
		be(2), K(e, t);
	}, $e = (e) => {
		var t = np(), n = R(t, !0);
		be(), P(t), V(() => q(n, W(te) === "projects" ? "项目说明" : a[W(te)].detail)), K(e, t);
	};
	_a(Je, (e) => {
		W(te) === "tasks" ? e(Ye) : W(te) === "schedule" ? e(Qe, 1) : e($e, -1);
	});
	var et = B(Je, 2), tt = R(et);
	sf(tt, {
		variant: "outline",
		onclick: () => w.close(),
		children: (e, t) => {
			be(), K(e, ca("取消"));
		},
		$$slots: { default: !0 }
	}), sf(B(tt), {
		type: "submit",
		children: (e, t) => {
			be(), K(e, ca("保存"));
		},
		$$slots: { default: !0 }
	}), P(et), P(Ue), P(He), Co(He, (e) => w = e, () => w), V(() => {
		de = Wa(ue, 1, "pw-shell", null, de, { compact: d.compact }), po(A, "aria-expanded", W(x)), q(ye, W(ee) ? "搜索结果" : W(h).name), q(Ge, i[W(te)]), q(qe, W(te) === "people" ? "姓名" : "名称");
	}), Yi("click", O, (e) => oe(e, "today")), Yi("click", A, () => {
		y.showModal(), Xt(x, !0);
	}), yo(M, () => W(S), (e) => Xt(S, e)), Ji("close", Re, () => Xt(x, !1)), Yi("click", Be, () => y.close()), Ji("submit", Ue, ce), K(e, le), Ze();
}
Xi(["click"]);
// src/main.ts
var ap = document.querySelector("#personal-workbench");
ap && (ap.replaceChildren(), fa(ip, { target: ap }));
