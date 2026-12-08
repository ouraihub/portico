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
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, x = 8192, S = 16384, ee = 32768, C = 1 << 25, w = 65536, te = 1 << 19, ne = 1 << 20, re = 1 << 25, ie = 1 << 21, ae = 1 << 22, oe = 1 << 23, T = 1 << 26, E = Symbol("$state"), se = Symbol("component"), ce = Symbol("legacy props"), D = Symbol("attributes"), le = Symbol("class"), ue = Symbol("style"), de = Symbol("text"), fe = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var O = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), k = {}, pe = Symbol("uninitialized"), me = "http://www.w3.org/2000/svg";
function A() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function he(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ge() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function _e() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/hydration.js
var j = !1;
function ve(e) {
	j = e;
}
var M;
function ye(e) {
	if (e === null) throw he(), k;
	return M = e;
}
function be() {
	return ye(/* @__PURE__ */ yn(M));
}
function N(e) {
	if (j) {
		if (/* @__PURE__ */ yn(M) !== null) throw he(), k;
		M = e;
	}
}
function P(e = 1) {
	if (j) {
		for (var t = e, n = M; t--;) n = /* @__PURE__ */ yn(n);
		M = n;
	}
}
function xe(e = !0) {
	for (var t = 0, n = M;;) {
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
function Se(e) {
	if (!e || kn(e) !== 8) throw he(), k;
	return zn(e) ?? "";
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
	if (Re.length === 0 && !Et) {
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
		r: H,
		l: null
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
	return i(e, se, { value: !0 }), e;
}
function $e() {
	return !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var et = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function tt(e, t, n, r) {
	r(t.map($e() ? rt : ot));
}
function nt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function rt(e) {
	var t = 2 | y;
	return H !== null && (H.f |= te), {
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
		v: pe,
		wv: 0,
		parent: H,
		ac: null
	};
}
var it = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function at(e) {
	let t = /* @__PURE__ */ rt(e);
	return Ur(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ot(e) {
	let t = /* @__PURE__ */ rt(e);
	return t.equals = Te, t;
}
function st(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) br(t[n]);
	}
}
function ct(e) {
	var t = H, n = e.parent;
	if (!Fr && n !== null && e.v !== pe && n.f & 24576) return A(), We(e), e.v;
	Vr(n);
	try {
		return st(e), _i(e);
	} finally {
		Vr(t);
	}
}
function lt(e) {
	var t = e;
	if (di(t)) {
		var n = Ct?.records, r = n?.get(t);
		r !== void 0 && ci(r.deps, r.dv) ? (n.delete(t), wi(t, r)) : ct(t);
	}
}
function ut(e) {
	var t = St, n = t.get(e);
	if (n !== void 0 || ei !== null && !(e.f & 512) && (n = ii(e), n !== void 0)) return n;
	var r = ti, i = Ct, a = xt.get(e), o = a ?? e, s = a === void 0 ? (e.f & T) !== 0 : a.assigned, c = i.get_record(e);
	return s && !li((c ?? e).deps, o.wv) ? n = o : c !== void 0 && ci(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && ci(e.deps, e.dv) ? n = e : (ct(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : ei !== null && ai(e, n, r), n;
}
function dt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), ki(t), vr(t));
}
function ft(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Ai(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var pt = null, mt = null, ht = null, gt = null, _t = null;
function vt(e) {
	_t = e;
}
function yt(e) {
	var t = _t = {
		reverted_values: new Map(_t?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: _t
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function bt(e) {
	for (var t = _t; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var xt = null, St = null, Ct = null, wt = null, Tt = /* @__PURE__ */ new Set(), Et = !1, Dt = null, Ot = null, kt = 0, At = null, jt = 0, Mt = 1, Nt = null, Pt = class e {
	id = Mt++;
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
		mt === null ? pt = mt = this : (mt.next = this, this.prev = mt), mt = this;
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
		if (ht = gt = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (_t?.derived_cache.clear(), this.started = !0, Nt = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#S(e, t);
			this.#a.clear();
		}
		this.activate();
		for (var n = Dt = [], r = [], i = Ot = []; this.#o.length > 0;) {
			kt++ > 1e3 && (this.#w(), It());
			for (let e of this.#f()) try {
				this.#h(e, n, r);
			} catch (t) {
				throw Kt(e, !0), this.#u() || this.discard(), t;
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (ht = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, b);
		}
		if (Dt = null, Ot = null, this.merge_requests.size > 0) {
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
			for (let e of this.#s) Kt(e);
			return i.length > 0 ? ht : null;
		}
		let l = this.#g();
		if (l) return this.#b(r), this.#b(n), l.#v(this), l;
		this.#C(!0), this.#x(this.#e);
		var u = Lt, d = Rt;
		try {
			Lt = !0, Ht(n, Ht(r));
		} finally {
			Lt = u, Rt = d;
		}
		this.#i?.resolve();
		var f = ht;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && _t !== null) for (let [e, t] of _t.reverted_values) f.previous.get(e)?.wv !== t.wv && _t.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= v;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= v : i & 4 ? t.push(r) : di(r) && Ai(r);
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
		var a = this.previous.get(e), o = Ut(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === pe && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & oe) !== 0,
			assigned: (e.f & T) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Fr ? bt(e) : a !== void 0 && (_t?.reverted_values.set(e, a), _t?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : oi(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ae) !== 0
		};
		this.current.set(e, s), Lt && (Rt ??= /* @__PURE__ */ new Set()).add(e), xt?.set(e, s), n && ni(), St?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Wt(e, s), n || (At = null, jt = 0, this.mark(e, y, i), At = null, ur && qt.size > 0 && Jt === 0 && tn());
	}
	deactivate() {
		ht = gt = xt = St = Ct = null;
	}
	flush() {
		var e = yt(this.previous);
		try {
			if (this.#p(), Tt.size > 0) for (let e of Tt) Tt.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			kt = 0, wt = null, Dt = null, Ot = null, _t = e.parent, this.deactivate();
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
		this.#e.set(e, Bt?.size ? Bt : null);
	}
	ondiscard(e) {
		this.#t.set(e, Bt?.size ? Bt : null);
	}
	#x(e) {
		Ii(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = yt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					_t = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (ht === null) {
			let t = ht = new e();
			gt === null && !Et && Be(() => {
				t.started || t.flush();
			});
		}
		return ht;
	}
	activate() {
		ht = this, Ct = this, Nt !== this.id && (Nt = null), xt = St = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = $e(), a = r.length;
			if (jt += a, jt > 1e5 && At === null && (At = /* @__PURE__ */ new Set()), At !== null) {
				if (At.has(e)) return;
				At.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== H) {
					var l = (c & y) === 0;
					if (ur && c & 131072) this.is_fork || (l && Ue(s, t), qt.add(s));
					else if (c & 2) {
						l && Ue(s, t);
						var u = s;
						St?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && zt !== null && (Ue(d, t), zt.add(d)), n === null ? this.schedule(d, t) : (Ue(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (wt = e, Ct !== null && Ct !== this && e !== V) this.#y(e, e.f & 2097152 ? t : b);
		else {
			if (gt !== this && V === null) {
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
				var n = !!(r.f & 4194304) && mi(i) && !mi(r);
				if (e && !n && (wi(r, i), r.f & 4194304)) for (let e = pt; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(it);
				Ei(r);
			}
		}
	}
	#w() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? pt = t : e.next = t, t === null ? mt = e : t.prev = e, this.linked = !1, this.#C();
		}
	}
};
function Ft(e) {
	var t = Et, n = Ct === ht ? null : Ct;
	Et = !0;
	try {
		var r;
		for (e && (Ft(), r = e());;) {
			if (Ve(), ht === null) return r;
			ht.flush();
		}
	} finally {
		Et = t, Ct = n;
	}
}
function It() {
	try {
		je();
	} catch (e) {
		nr(e, wt);
	}
}
var Lt = !1, Rt = null, zt = null, Bt = null;
function Vt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Ht(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !ht?.is_skipped(i) && !Vt(i) && di(i)) {
			zt = /* @__PURE__ */ new Set();
			var a = Yr;
			if (Ai(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Sr(i), zt?.size > 0) {
				var o = _t;
				t !== null && yt(t);
				var s = Bt;
				Bt = new Map(t);
				try {
					for (let e of zt) {
						if (e.f & 24576 || ht?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) zt.has(n) && (zt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || ht?.is_skipped(n) || Ai(n);
						}
					}
				} finally {
					Bt = s, zt?.clear(), _t = o;
				}
			}
			if (Yr !== a && ht !== null && Rt !== null) for (let e of Rt) {
				var c = ht.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Rt?.clear();
	}
	return zt = null, t;
}
function Ut(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function Wt(e, t) {
	ni(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | oe : e.f & ~oe, e.f & 2 && (e.f |= T, We(e));
}
function Gt(e) {
	var t = xt, n = St, r = Ct;
	xt = St = Ct = null;
	try {
		e();
	} finally {
		xt = t, St = n, Ct = r;
	}
}
function Kt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		Ue(e, v);
		for (var n = e.first; n !== null;) Kt(n, t), n = n.next;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dev/tracing.js
var qt = /* @__PURE__ */ new Set(), Jt = 0;
function Yt(e, t) {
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
function F(e, t) {
	let n = Yt(e, t);
	return Ur(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Xt(e, t = !1, n = !0) {
	let r = Yt(e);
	return t || (r.equals = Te), r;
}
function Zt(e) {
	V !== null && (!zr || V.f & 131072) && $e() && V.f & 4325394 && (Hr === null || !Hr.has(e)) && Ie();
}
function I(e, t, n = !1) {
	return Zt(e), Qt(e, t, n);
}
function Qt(e, t, n = !1) {
	return en(e, n ? cn(t) : t, Ot);
}
function $t(e, t) {
	return Zt(e), en(e, t, Ot);
}
function en(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = xt?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Pt.ensure();
		(e.f & 67110914) == 2050 && ct(e), a.capture(e, t, r, !1, n), $e() && H !== null && H.f & 1024 && !(H.f & 96) && (qr === null ? Jr([e]) : qr.push(e));
	} else Fr && bt(e);
	return t;
}
function tn() {
	Gt(nn);
}
function nn() {
	for (let e of qt) {
		e.f & 1024 && Ue(e, b);
		let t;
		try {
			t = di(e);
		} catch {
			t = !0;
		}
		t && Ai(e);
	}
	qt.clear();
}
function rn(e, t = 1) {
	var n = U(e), r = t === 1 ? n++ : n--;
	return $t(e, n), r;
}
function an(e) {
	Qt(e, e.v + 1);
}
function on(e) {
	return (xt?.get(e) ?? e).v;
}
function sn(e) {
	return ((Fr && e.wv <= Ir ? _t?.reverted_values.get(e) : void 0) ?? xt?.get(e) ?? e).v;
}
function cn(t) {
	if (typeof t != "object" || !t || E in t || se in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ F(0), u = null, d = Zr, f = (e) => {
		if (Zr === d) return e();
		var t = V, n = Zr;
		Br(null), Qr(d);
		var r = e();
		return Br(t), Qr(n), r;
	};
	i && r.set("length", /* @__PURE__ */ F(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : pe, n = /* @__PURE__ */ F(e, u);
		try {
			n.v = cn(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Pe(), Zt(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ F(n.value, u);
				return r.set(t, e), e;
			}) : Qt(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			Zt(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (Qt(n, pe), an(o)), !0;
		},
		get(e, n, i) {
			if (n === E) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ F(cn(s ? e[n] : pe), u)), r.set(n, o)), o !== void 0) {
				var c = U(o);
				return c === pe ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = U(i);
				if (a === pe) return;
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
			if (t === E) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (H !== null || V !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ F(i ? cn(e[t]) : pe, u)), r.set(t, n)), U(n) !== pe) : i;
		},
		set(e, t, n, s) {
			Zt(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < on(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && Qt(d, pe);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), Qt(c, cn(n)), r.set(t, c));
			else {
				l = on(c) !== pe;
				var h = f(() => cn(n));
				Qt(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= on(g) && Qt(g, _ + 1);
				}
				an(o);
			}
			return !0;
		},
		ownKeys(e) {
			U(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || sn(t) !== pe;
			});
			for (var [n, i] of r) sn(i) !== pe && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Fe();
		}
	});
}
function ln(e) {
	try {
		if (typeof e == "object" && e && E in e) return e[E];
	} catch {}
	return e;
}
function un(e, t) {
	return Object.is(ln(e), ln(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var dn, fn = Me, pn = Me;
function mn() {
	if (dn === void 0) {
		dn = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		fn = a(t, "firstChild").get, pn = a(t, "nextSibling").get, u(e) && (e[le] = void 0, e[D] = null, e[ue] = void 0, e.__e = void 0), u(n) && (n[de] = void 0);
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
function L(e, t) {
	if (!j) return /* @__PURE__ */ vn(e);
	var n = /* @__PURE__ */ vn(M);
	if (n === null) n = Nn(M, gn());
	else if (t && kn(n) !== 3) {
		var r = gn();
		return Pn(n, r), ye(r), r;
	}
	return t && Dn(n), ye(n), n;
}
function bn(e, t = !1) {
	if (!j) {
		var n = /* @__PURE__ */ vn(e);
		return On(n) && zn(n) === "" ? /* @__PURE__ */ yn(n) : n;
	}
	if (t) {
		if (kn(M) !== 3) {
			var r = gn();
			return M && Pn(M, r), ye(r), r;
		}
		Dn(M);
	}
	return M;
}
function R(e, t = !1) {
	if (!j) return /* @__PURE__ */ vn(e);
	var n = L(e, t);
	return N(e), n;
}
function z(e, t = 1, n = !1) {
	let r = j ? M : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ yn(r);
	if (!j) return r;
	if (n) {
		if (kn(r) !== 3) {
			var a = gn();
			return r === null ? i && Fn(i, a) : Pn(r, a), ye(a), a;
		}
		Dn(r);
	}
	return ye(r), r;
}
function xn(e) {
	e.textContent = "";
}
function Sn() {
	return Bt !== null && (H.f & ee) !== 0;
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
	var t = H;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	nr(e, t);
}
function nr(e, t) {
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
function rr(e) {
	H === null && (V === null && Ae(e), ke()), Fr && Oe(e);
}
function ir(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function ar(e, t) {
	var n = H;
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
	if (e & 4) Dt === null ? Pt.ensure().schedule(r, y) : Dt.push(r);
	else if (t !== null) {
		try {
			Ai(r);
		} catch (e) {
			throw br(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= w));
	}
	if (i !== null && (i.parent = n, n !== null && ir(i, n), V !== null && V.f & 2 && !(e & 64))) {
		var a = V;
		(a.effects ??= []).push(i);
	}
	return r;
}
function or() {
	return V !== null && !zr;
}
function sr(e) {
	let t = ar(8, null);
	return Ue(t, v), t.teardown = e, t;
}
function cr(e) {
	rr("$effect");
	var t = H.f;
	if (!V && t & 32 && qe !== null && !qe.i) {
		var n = qe;
		(n.e ??= []).push(e);
	} else return lr(e);
}
function lr(e) {
	return ar(4 | ne, e);
}
var ur = !1;
function dr(e) {
	Pt.ensure();
	let t = ar(64 | te, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Cr(t, () => {
			br(t), n(void 0);
		}) : (br(t), n(void 0));
	});
}
function fr(e) {
	return ar(4, e);
}
function pr(e, t = 0) {
	return ar(8 | t, e);
}
function B(e, t = [], n = [], r = []) {
	tt(r, t, n, (t) => {
		ar(8, () => {
			e(...t.map(U));
		});
	});
}
function mr(e, t = 0) {
	return ar(16 | t, e);
}
function hr(e, t = 0) {
	return ar(_ | t, e);
}
function gr(e) {
	return ar(32 | te, e);
}
function _r(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Fr, r = Ir, i = _t, a = V;
		Lr(!0), Br(null);
		try {
			t.call(null);
		} catch (t) {
			nr(t, e.parent);
		} finally {
			Lr(n, r), vt(i), Br(a);
		}
	}
}
function vr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : br(n, t), n = r;
	}
}
function yr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || br(t), t = n;
	}
}
function br(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (xr(e.nodes.start, e.nodes.end), n = !0), e.f |= C, vr(e, t && !n), ki(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		_r(e);
	} finally {}
	e.f ^= C, e.f |= S;
	var i = e.parent;
	i !== null && i.first !== null && Sr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function xr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ yn(e);
		In(e), e = n;
	}
}
function Sr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Cr(e, t, n = !0) {
	var r = [];
	e.f |= 256, wr(e, r, !0);
	var i = () => {
		n && br(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = _t, s = () => {
			if (!--a) {
				var e = _t;
				try {
					o && (o.derived_cache.clear(), vt(o)), i();
				} finally {
					o && vt(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function wr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= x;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				wr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Tr(e) {
	e.f &= -257, Er(e, !0);
}
function Er(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= x, e.f & 1024 || Pt.ensure().schedule(e, b);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			Er(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Dr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ yn(n);
			Nn(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var Or = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function kr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, Be(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Ar(e) {
	j && /* @__PURE__ */ vn(e) !== null && xn(e);
}
var jr = !1;
function Mr() {
	jr || (jr = !0, Yn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[fe]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Nr(e) {
	var t = V, n = H;
	Br(null), Vr(null);
	try {
		return e();
	} finally {
		Br(t), Vr(n);
	}
}
function Pr(e, t, n, r = n) {
	e.addEventListener(t, () => Nr(n));
	let i = e[fe];
	e[fe] = i ? () => {
		i(), r(!0);
	} : () => r(!0), Mr();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var Fr = !1, Ir = 0;
function Lr(e, t = Yr) {
	Fr = e, Ir = t;
}
var Rr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, V = null, zr = !1;
function Br(e) {
	V = e;
}
var H = null;
function Vr(e) {
	H = e;
}
var Hr = null;
function Ur(e) {
	V !== null && (V.f & 2097152 || V.f & 2) && (Hr ??= /* @__PURE__ */ new Set()).add(e);
}
var Wr = null, Gr = 0, Kr = null, qr = null;
function Jr(e) {
	qr = e;
}
var Yr = 1, Xr = 0, Zr = Xr;
function Qr(e) {
	Zr = e;
}
var $r = 0, ei = null, ti = 0;
function ni() {
	$r !== 0 && (ei?.clear(), ti++);
}
function ri() {
	$r = 0, ei = null;
}
function ii(e) {
	if (ei !== null) {
		var t = ei.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function ai(e, t, n) {
	ei !== null && n === ti && ei.set(e, {
		entry: t,
		wv: t.wv
	});
}
function oi(e = !1) {
	return e || ni(), ++Yr;
}
function si(e) {
	return xt === null ? (lt(e), e.wv) : e.f & 2 ? ut(e).wv : (xt.get(e) ?? e).wv;
}
function ci(e, t) {
	if (e !== null) {
		$r !== 0 && xt !== null && ($r += t.length, $r > 1e5 && (ei ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (si(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function li(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (xt === null ? lt(i) : a = ut(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (li(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (si(i) > t) return !0;
	}
	return !1;
}
function ui(e) {
	return !!(e.f & 4194320) && Ct?.get_record(e) || e;
}
function di(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (li(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = ui(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (xt === null) {
			var a = $r !== 0, o = ti;
			if (a && ($r += i.length, $r > 1e5 && (ei ??= /* @__PURE__ */ new Map(), !(t & 512) && ei.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (lt(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === ti && ei?.set(e, null);
		} else if (!ci(r, i)) return !0;
	}
	return t & 512 && Ue(e, v), !1;
}
function fi(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Hr !== null && Hr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), fi(o, t, n);
		} else t === a && ht.schedule(t, n === void 0 ? y : b);
	}
}
var pi = null;
function mi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function hi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (xt === null || t.previous.size === 0 || e.folded.includes(t));
}
function gi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : Ct !== null && Ct === ht;
}
function _i(e) {
	var t = Wr, n = Gr, r = Kr, i = qr, a = V, o = Hr, s = qe, c = zr, l = Zr, u = e.f;
	Wr = null, Gr = 0, Kr = null, qr = null, V = u & 96 ? null : e, Hr = null, Je(e.ctx), zr = !1, Zr = ++Xr;
	var d = pi;
	pi = null;
	try {
		e.f |= ie;
		var f = (0, e.fn)();
		if (e.f |= ee, vi(e, u, f, !1), $e() && qr !== null && !zr && (Wr !== null || Gr > 0) && !(e.f & 6146)) for (var p = 0; p < qr.length; p++) fi(qr[p], e);
		if (a !== null && a !== e) {
			if (Xr++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = Xr;
			if (t !== null) for (let e of t) e.rv = Xr;
			qr !== null && (i === null ? i = qr : i.push(...qr));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = tr(t);
		} finally {
			vi(e, u, m, m === t);
		}
		return m;
	} finally {
		pi?.signal, e.f ^= ie, Wr = t, Gr = n, Kr = r, qr = i, V = a, Hr = o, Je(s), zr = c, Zr = l, pi = d;
	}
}
function vi(e, t, n, r) {
	var i = e.deps, a = Gr + (Wr === null ? 0 : Wr.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Fr) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Gr ? i[c] : Wr[c - Gr];
				s = Math.max(s, Fi(l));
			}
			Rr = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & T) !== 0
			};
		} else if (t & 2 && xt === null && pt !== null && pt.next !== null && xi(e, t), Wr === null && xt === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && yi(e, n, r);
		} else bi(e, t, a, n, r);
	}
}
function yi(e, t, n) {
	var r = e.f & ~T;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = oi(!0), r = n ? r | oe : r & ~oe), e.f = r, We(e);
}
function bi(e, t, r, i, a) {
	var o = gi(t);
	if (xt !== null && t & 2) {
		var s = xt.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Wr !== null || Gr !== c?.length) && (l = Gr === 0 ? Wr : c.slice(0, Gr).concat(Wr ?? []));
	for (var u = !o && xt === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Si(f), xt !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && xt !== null && t & 2 && xi(e, t);
	var p = o || Ti(e), m = or() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (Wr !== null) {
			e.edges = h = h.slice();
			for (f of Wr) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Gr; d < h.length; d++) Oi(e, h[d]);
		if (m && Wr !== null) for (f of Wr) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = pt; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Oi(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (o) {
		var y = Ct;
		(y.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: i,
			e: a,
			wv: Ci(e, y, i, a),
			ac: pi
		} : {
			deps: l,
			dv: u,
			ac: pi
		});
	} else e.deps = l, e.dv = u, t & 2 && (yi(e, i, a), Ct?.records?.delete(e));
}
function xi(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && ht !== null && ht.is_fork && !i.signal.aborted, o = pt; o !== null; o = o.next) o !== Ct && !o.records?.has(e) && (i === null || a || hi(ht, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & oe) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Si(e) {
	if (xt === null) return e.wv;
	if (e.f & 2) {
		var t = St.get(e);
		return t === void 0 ? Kr?.get(e) ?? -1 : t.wv;
	}
	return (xt.get(e) ?? e).wv;
}
function Ci(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return oi(!0);
}
function wi(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | oe : n.f & ~oe) & ~T, We(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function Ti(e) {
	for (var t = pt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Ei(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || Ti(e))) {
		for (var i of t) r !== null && n.call(r, i) || Oi(e, i);
		e.edges = r;
	}
}
function Di(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Oi(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Wr === null || !n.call(Wr, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, St?.delete(s)), s.v !== pe && We(s), dt(s), ki(s);
	}
}
function ki(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Oi(e, t[n]);
}
function Ai(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Ue(e, v);
		var n = H;
		H = e;
		try {
			t & 16777232 ? yr(e) : vr(e), _r(e);
			var r = _i(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = Yr;
		} finally {
			H = n;
		}
	}
}
async function ji() {
	await Promise.resolve(), Ft();
}
function U(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	Or?.add(e);
	var a = null;
	if (V !== null && !zr && !(H !== null && H.f & 16384) && (Hr === null || !Hr.has(e))) {
		i = r && !(e.f & 512) && !!(V.f & 512);
		var o = V.deps;
		if (V.f & 2097152) e.rv < Xr && (e.rv = Xr, Wr === null && o !== null && o[Gr] === e ? Gr++ : Wr === null ? Wr = [e] : Wr.push(e));
		else {
			a = V;
			var s = V.edges;
			s !== null && n.call(s, e) || (V.edges = s === null ? [e] : [...s, e]), Di(e, V);
		}
	}
	if (Fr) {
		var c = Pi(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & ee) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && $r === 0) {
			$r = 1;
			try {
				xt === null ? lt(u) : l = ut(u);
			} finally {
				ri();
			}
		} else xt === null ? lt(u) : l = ut(u);
		if (l !== void 0 && !(u.f & 512) && V !== null && !zr && V.f & 2097152) {
			var f = (Kr ??= /* @__PURE__ */ new Map()).get(u);
			Kr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (ft(u), Ni(u));
	} else xt !== null && (l = xt.get(e));
	if (a !== null && Mi(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Mi(e, t, r) {
	var i = ui(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Ni(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Di(t, e), t.f & 2 && !(t.f & 512) && (ft(t), Ni(t));
}
function Pi(e) {
	var t = e.wv > Ir ? void 0 : _t?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (_t ?? yt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? xt?.get(n), o = a === void 0 ? (n.f & T) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & oe) !== 0,
		assigned: (n.f & T) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Fi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (ct(n), i = Rr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Fi(e) {
	return (Pi(e) ?? xt?.get(e) ?? e).wv;
}
function Ii(e) {
	var t = zr;
	try {
		return zr = !0, e();
	} finally {
		zr = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Li(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Ri = [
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
function zi(e) {
	return Ri.includes(e);
}
var Bi = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Vi = {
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
function Hi(e) {
	return e = e.toLowerCase(), Vi[e] ?? e;
}
[...Bi];
var Ui = ["touchstart", "touchmove"];
function Wi(e) {
	return Ui.includes(e);
}
var Gi = [
	"textarea",
	"script",
	"style",
	"title"
];
function Ki(e) {
	return Gi.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var qi = Symbol("events"), Ji = Symbol("propagation stopped at"), Yi = /* @__PURE__ */ new Set(), Xi = /* @__PURE__ */ new Set();
function Zi(e, t, n, r = {}) {
	var i = et != null;
	function a(...e) {
		if (i) return Nr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || aa.call(t, a), r.capture || a[Ji] !== t) return Nr(() => n?.call(this, a));
	}
	return Yn(t, e, a, r), a;
}
function Qi(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = Zi(e, t, n, a);
	et == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && sr(() => {
		Xn(t, e, o, a);
	});
}
function $i(e, t, n) {
	(t[qi] ??= {})[e] = n;
}
function ea(e) {
	for (var t = 0; t < e.length; t++) Yi.add(e[t]);
	for (var n of Xi) n(e);
}
var ta = /* @__PURE__ */ new Map();
function na(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Wi(i);
				for (let t of [e, document]) {
					var o = ta.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), ta.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, aa, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(Yi)), Xi.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = ta.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, aa), i.delete(r), i.size === 0 && ta.delete(t)) : i.set(r, a);
		}
		Xi.delete(n);
	};
}
var ra = null, ia = !1;
function aa(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[Ji] === t)) {
		n || delete e[Ji];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		ra = e, ia || (ia = !0, setTimeout(() => {
			ia = !1, ra = null;
		}));
		var c = 0, l = ra === e && e[qi];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[qi] = t;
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
			var f = V, p = H;
			Br(null), Vr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[qi]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[Ji] = t);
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
				s = null, e[qi] = t, delete e.currentTarget, Br(f), Vr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var oa = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function sa(e) {
	return oa?.createHTML(e) ?? e;
}
function ca(e) {
	var t = Cn("template");
	return qn(t, sa(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function la(e, t) {
	var n = H;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function W(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (j) return la(M, null), M;
		r === void 0 && (r = ca(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ vn(r)));
		var t = Jn(r, !0);
		return n ? la(/* @__PURE__ */ vn(t), jn(t)) : la(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ua(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (j) return la(M, null), M;
		if (!o) {
			var e = /* @__PURE__ */ vn(ca(a));
			if (i) for (o = wn(); /* @__PURE__ */ vn(e);) Nn(o, /* @__PURE__ */ vn(e));
			else o = /* @__PURE__ */ vn(e);
		}
		var t = Jn(o, !0);
		return i ? la(/* @__PURE__ */ vn(t), jn(t)) : la(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function da(e, t) {
	return /* @__PURE__ */ ua(e, t, "svg");
}
function fa(e = "") {
	if (!j) {
		var t = hn(e + "");
		return la(t, t), t;
	}
	var n = M;
	return kn(n) === 3 ? Dn(n) : (Pn(n, n = gn()), ye(n)), la(n, n), n;
}
function pa() {
	if (j) return la(M, null), M;
	var e = wn(), t = Tn(""), n = _n();
	return Nn(e, t), Nn(e, n), la(t, n), e;
}
function G(e, t) {
	if (j) {
		var n = H;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = M), be();
	} else e !== null && Pn(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var ma = w | te, ha = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = j ? M : null;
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
			var t = H;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = H.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = mr(() => {
			if (j) {
				let e = Se(this.#t);
				if (be(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, ma), j && (this.#e = M);
	}
	#u() {
		var e = j;
		try {
			this.#a = gr(() => this.#r(this.#e));
		} catch (t) {
			e && ve(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Be(r), t && (this.#s = gr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? _e() : (t = !0, n && Le(), this.#s !== null && Cr(this.#s, () => {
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
		return (this.#i.f & (S | C)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = gr(() => {
				this.#r(this.#e);
			}), Pt.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = H, n = V, r = qe;
		Vr(this.#i), Br(this.#i), Je(this.#i.ctx);
		try {
			return Pt.ensure(), e();
		} finally {
			Vr(t), Br(n), Je(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && Cr(this.#o, () => {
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
function K(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[de] ??= zn(e)) && (e[de] = n, Rn(e, `${n}`));
}
function ga(e, t) {
	return _a(e, t);
}
function _a(e, t) {
	return va(e, t);
}
function va(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = dr(() => {
		var o = n ?? Nn(t, _n());
		new ha(o, { pending: () => {} }, (t) => {
			Xe({});
			var n = qe;
			if (a && (n.c = a), i && (r.$$events = i), j && la(t, null), l = e(t, r) || Qe(), j && (H.nodes.end = M, M === null || kn(M) !== 8 || zn(M) !== "]")) throw he(), k;
			Ze();
		}, s);
		var u = c ? null : na(t);
		return () => {
			if (u?.(), o !== n) {
				var e = Mn(o);
				e && Ln(e, o);
			}
		};
	});
	return ya.set(l, u), l;
}
var ya = /* @__PURE__ */ new WeakMap(), ba = class {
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
			if (n) Tr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Tr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), In(jn(r.fragment)), Pn(this.anchor, r.fragment), n = r.effect, n.f &= ~re);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = wn();
						Dr(r, t), Nn(t, _n()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else br(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), Cr(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (br(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = ht, r = Sn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = wn(), a = _n();
				Nn(i, a);
				var o = gr(() => t(a));
				o.f |= re, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, gr(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else j && (this.anchor = M), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function xa(e, t, n = !1) {
	var r;
	j && (r = M, be());
	var i = new ba(e), a = n ? w : 0;
	function o(e, t) {
		if (j) {
			var n = Se(r);
			if (e !== parseInt(n.substring(1))) {
				var a = xe();
				ye(a), i.anchor = a, ve(!1), i.ensure(e, t), ve(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	mr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/key.js
var Sa = Symbol("NaN");
function Ca(e, t, n) {
	j && be();
	var r = new ba(e), i = !$e();
	mr(() => {
		var e = t();
		e !== e && (e = Sa), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function wa(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = wa(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Ta() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = wa(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function Ea(e) {
	return typeof e == "object" ? Ta(e) : e ?? "";
}
var Da = [..." 	\n\r\f\xA0\v﻿"];
function Oa(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Da.includes(r[o - 1])) && (s === r.length || Da.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function ka(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Aa(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function ja(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Aa)), i && c.push(...Object.keys(i).map(Aa));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Aa(e.substring(l, u).trim());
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
		return r && (n += ka(r)), i && (n += ka(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Ma(e, t) {
	return t;
}
function Na(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Cr(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Fa(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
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
		Fa(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function Pa(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Fa(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Pa(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= re, Dr(a, wn()), a !== e.effect.last && (Ga(e, a.prev, a.next), Ga(e, e.effect.last, a), Ga(e, a, null))) : br(t[i], n);
	}
}
function Ia(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var La = /* @__PURE__ */ new WeakMap(), Ra = {};
function za() {
	var e = La.get(et ?? Ra);
	if (e) return e;
	var t = _n();
	return La.set(et ?? Ra, t), t;
}
function Ba(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = j ? ye(/* @__PURE__ */ vn(u)) : Nn(u, _n());
	}
	j && be();
	var d = null, f = /* @__PURE__ */ ot(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = U(f);
				v.fallback = d, Ha(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= re, Wa(d, null, c)) : Tr(d) : Cr(d, () => {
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
				e ??= Pa(v), !e.has(t) && !Ia(v, t) && br(t);
			}
			t = n;
		}
	}
	var v = {
		effect: mr(() => {
			var e = U(f), t = e.length;
			let r = !1;
			j && Se(c) === "[!" != (t === 0) && (c = xe(), ye(c), ve(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = ht, v = Sn(), y = 0; y < t; y += 1) {
				j && kn(M) === 8 && zn(M) === "]" && (c = M, r = !0, ve(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && en(S.v, b), S.i && en(S.i, y), v && _.unskip_effect(S.e)) : (S = Ua(l, m ? c : za(), b, x, y, o, n, i), m || (S.e.f |= re, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = gr(() => s(c)) : (d = gr(() => s(za())), d.f |= re, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && De("", "", ""), j && t > 0 && ye(xe()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && ve(!0), U(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, j && (c = M);
}
function Va(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ha(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Va(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Tr(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= re, _ === l) Wa(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Ga(e, d, _), Ga(e, _, y), Wa(_, y, n), d = _, p = [], m = [], l = Va(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], ee = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) Wa(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Ga(e, S.prev, ee.next), Ga(e, d, S), Ga(e, ee, b), l = b, d = ee, --v, p = [], m = [];
				} else u.delete(_), Wa(_, l, n), Ga(e, _.prev, _.next), Ga(e, _, d === null ? e.effect.first : d.next), Ga(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Va(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Va(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Fa(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var C = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || C.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && C.push(l), l = Va(l.next);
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
			Na(e, C, te);
		}
	}
	o && Be(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Ua(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Yt(n) : /* @__PURE__ */ Xt(n, !1, !1) : null, l = o & 2 ? Yt(i) : null;
	return {
		v: c,
		i: l,
		e: gr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Wa(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ yn(r);
		if (Pn(a, r), r === i) return;
		r = o;
	}
}
function Ga(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Ka(e, t, ...n) {
	var r = new ba(e);
	mr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function qa(e, t, n) {
	var r;
	j && (r = M, be());
	var i = new ba(e);
	mr(() => {
		var e = t() ?? null;
		if (j && Se(r) === "[" != (e !== null)) {
			var a = xe();
			ye(a), i.anchor = a, ve(!1), i.ensure(e, e && ((t) => n(t, e))), ve(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Ja(e, t, n, r, i, a) {
	let o = j;
	j && be();
	var s = null;
	j && kn(M) === 1 && (s = M, be());
	var c = j ? M : e, l = new ba(c, !1);
	mr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? me : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = j;
				if (s = j ? s : Cn(e, a), la(s, s), r) {
					var i = null;
					j && Ki(e) && Nn(s, i = Tn(""));
					var o = j ? /* @__PURE__ */ vn(s) : Nn(s, _n());
					j && (o === null ? ve(!1) : ye(o)), r(s, o), i && Ln(s, i);
				}
				H.nodes.end = s, n || Pn(t, s);
			}
			j && ye(t);
		}), () => {};
	}, w), sr(() => {}), o && (ve(!0), ye(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Ya(e, t) {
	var n = void 0, r;
	hr(() => {
		n !== (n = t()) && (r &&= (br(r), null), n && (r = gr(() => {
			fr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function Xa(e, t, n, r, i, a) {
	var o = e[le];
	if (j || o !== n || o === void 0) {
		var s = Oa(n, r, a);
		j && s === Wn(e, "class") || (s == null ? Gn(e, "class") : t ? e.className = s : En(e, "class", s)), e[le] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && er(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function Za(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? Qn(e, i) : Zn(e, i, a, r));
	}
}
function Qa(e, t, n, r) {
	var i = e[ue];
	if (j || i !== t) {
		var a = ja(t, r);
		j && a === Wn(e, "style") || (a == null ? Gn(e, "style") : $n(e, a)), e[ue] = t;
	} else r && (Array.isArray(r) ? (Za(e, n?.[0], r[0]), Za(e, n?.[1], r[1], "important")) : Za(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function $a(e, t) {
	t ? Kn(e, "selected") || En(e, "selected", "") : Gn(e, "selected");
}
function eo(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, to(e, !n || "__value" in e));
}
function to(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = ao(c);
			$a(c, i ? a.includes(l) : un(l, r));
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
function no(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return ge();
		for (var i of t.options) i.selected = n.includes(ao(i));
	} else {
		for (i of t.options) if (un(ao(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function ro(e) {
	var t = new MutationObserver((t) => {
		t.every(oo) || ("__defaultValue" in e && to(e, !1), "__value" in e && no(e, e.__value));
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
function io(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Pr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), ao);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && ao(o);
		}
		n(a), e.__value = a, ht !== null && r.add(ht);
	}), fr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(Ct))) {
			if (no(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = ao(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function ao(e) {
	return "__value" in e ? e.__value : e.value;
}
function oo(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var so = Symbol("class"), co = Symbol("style"), lo = Symbol("is custom element"), uo = Symbol("is html"), fo = O ? "link" : "LINK", po = O ? "input" : "INPUT", mo = O ? "option" : "OPTION", ho = O ? "select" : "SELECT";
function go(e) {
	if (j) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Kn(e, "value")) {
					var n = e.value;
					q(e, "value", null), e.value = n;
				}
				if (Kn(e, "checked")) {
					var r = e.checked;
					q(e, "checked", null), e.checked = r;
				}
			}
		};
		e[fe] = n, Be(n), Mr();
	}
}
function _o(e, t) {
	var n = xo(e);
	n.value === (n.value = t ?? void 0) || et == null && typeof t == "string" && e.value === t || Bn(e, t);
}
function vo(e, t) {
	var n = xo(e);
	n.checked !== (n.checked = t ?? void 0) && Vn(e, t);
}
function q(e, t, n, r) {
	var i = xo(e);
	if (!(j && (i[t] = Wn(e, t), t === "src" || t === "srcset" || t === "href" && An(e) === fo))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Gn(e, t) : typeof n != "string" && Co(e).has(t) ? e[t] = n : (!j || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && En(e, t, n));
	}
}
function yo(e, t, n, r, i = !1, a = !1) {
	j && i && An(e) === po && ("defaultValue" in n || "defaultChecked" in n || go(e));
	var o = xo(e), s = o[lo], c = !o[uo];
	let l = j && s;
	l && ve(!1);
	var u = t || {}, d = An(e) === mo, f = An(e) === ho;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Ea(n.class) : (r || n[so]) && (n.class = null), n[co] && (n.style ??= null);
		var m = Co(e);
		if (et == null && An(e) === po && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, q(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") Xa(e, et == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[so], n[so]), u[i] = l, u[so] = n[so];
			else if (i === "style") Qa(e, l, t?.[co], n[co]), u[i] = l, u[co] = n[co];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Kn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = et == null && zi(r);
							if (Li(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								Xn(e, r, u[n], t), u[n] = null;
							}
							if (v) $i(r, e, l), ea([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = Zi(r, e, a, t);
							}
						} else if (i === "style") q(e, i, l);
						else if (i === "autofocus") et == null ? kr(e, !!l) : l ? En(e, i, l) : Gn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || et != null || typeof l != "string" || e.value !== l) && Bn(e, l);
						else if (i === "selected" && d) $a(e, l);
						else {
							var y = i;
							c || (y = Hi(y));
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
							} else b && et != null ? (y === "defaultValue" ? Hn(e, l) : Un(e, l), y in o && (o[y] = pe)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = pe)) : (et != null || typeof l != "function") && q(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && ve(!0);
	}
	return u;
}
function bo(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	tt(i, n, r, (n) => {
		var r = void 0, i = {}, c = An(e) === ho, l = !1;
		if (hr(() => {
			var u = t(...n.map(U)), d = yo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && eo(f, u.defaultValue), "value" in u && no(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || br(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && br(i[t]), i[t] = gr(() => Ya(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			fr(() => {
				var e = r;
				"defaultValue" in e && eo(u, e.defaultValue), no(u, e.value, !0), ro(u);
			});
		}
		l = !0;
	});
}
function xo(e) {
	return e[D] ??= {
		[lo]: An(e).includes("-"),
		[uo]: et == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var So = /* @__PURE__ */ new Map();
function Co(e) {
	var t = Wn(e, "is"), n = t || An(e), r = So.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || So.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function wo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Pr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = To(e) ? Eo(a) : a, n(a), ht !== null && r.add(ht), await ji(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (j && e.defaultValue !== e.value || Ii(t) == null && e.value) && (n(To(e) ? Eo(e.value) : e.value), ht !== null && r.add(ht)), pr(() => {
		var n = t();
		e === document.activeElement && r.has(Ct) || To(e) && n === Eo(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function To(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function Eo(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Do(e, t) {
	return e === t || e?.[E] === t;
}
function Oo(e = Qe(), t, n, r) {
	var i = qe.r, a = H;
	return fr(() => {
		var o, s;
		return pr(() => {
			o = s, s = r?.() || [], Ii(() => {
				Do(n(...s), e) || (t(e, ...s), o && Do(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Do(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var ko = !1;
function Ao(e) {
	var t = ko;
	try {
		return ko = !1, [e(), ko];
	} finally {
		ko = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var jo = {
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
function Mo(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, jo);
}
var No = {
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
		if (t === E || t === ce) return !1;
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
function Po(...e) {
	return new Proxy({ props: e }, No);
}
function Fo(e, t, n, r) {
	var i = !0, o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ rt(r), U(u)) : (l && (l = !1, c = s ? Ii(r) : r), c);
	let f;
	if (o) {
		var p = E in e || ce in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = Ao(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Ne(t), f(m)));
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
	var v = !1, y = (n & 1 ? rt : ot)(() => (v = !1, g()));
	o && U(y);
	var b = H;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? U(y) : i && o ? cn(e) : e;
			return I(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Fr && v || b.f & 16384 ? y.v : U(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
mn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var Io = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, Lo = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function Ro(e) {
	return e != null;
}
function zo(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? Io.width, a = e.size ?? e.height ?? Io.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? Lo(...c) : Lo("lucide", ...s, ...c), u = t.strokeWidth ?? Io["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? Io.width) / Number(t.size ?? t.width ?? Io.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(Io).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && Ro(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && Ro(t.width) && { [r("width")]: t.width },
			..."height" in t && Ro(t.height) && { [r("height")]: t.height },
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
var Bo = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, Vo = Symbol("lucide-context"), Ho = () => Ye(Vo), Uo = /* @__PURE__ */ new Set([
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
]), Wo = /* @__PURE__ */ da("<svg><!><!></svg>");
function Go(e, t) {
	Xe(t, !0);
	let n = Ho() ?? {}, r = Fo(t, "color", 19, () => n.color ?? "currentColor"), i = Fo(t, "size", 19, () => n.size ?? 24), a = Fo(t, "width", 19, i), o = Fo(t, "height", 19, i), s = Fo(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = Fo(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = Fo(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = Fo(t, "iconNode", 19, () => []), d = Fo(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Mo(t, Uo), m = /* @__PURE__ */ at(() => !!t.children || Bo(p)), _ = /* @__PURE__ */ at(() => zo(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: Lo("lucide-icon", n.class),
		hasA11yProp: U(m),
		attributes: p
	})), v = /* @__PURE__ */ at(() => g(U(_), 3)), y = /* @__PURE__ */ at(() => U(v)[1]), b = /* @__PURE__ */ at(() => h(U(v)[2], () => [], !0)), x = /* @__PURE__ */ at(() => ({
		...U(y),
		class: [...U(y).class.split(" "), t.class]
	}));
	var S = Wo();
	bo(S, () => ({ ...U(x) }));
	var ee = L(S);
	Ba(ee, 17, () => U(b), Ma, (e, t) => {
		var n = /* @__PURE__ */ at(() => g(U(t), 2));
		let r = () => U(n)[0], i = () => U(n)[1];
		var a = pa();
		Ja(bn(a), r, !0, (e, t) => {
			bo(e, () => ({ ...i() }));
		}), G(e, a);
	}), Ka(z(ee), () => t.children ?? f), N(S), G(e, S), Ze();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var Ko = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
Ko.node;
var qo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jo(e, t) {
	let n = /* @__PURE__ */ Mo(t, qo);
	Go(e, Po(() => n, { get icon() {
		return Ko;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var Yo = {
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
Yo.node;
var Xo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zo(e, t) {
	let n = /* @__PURE__ */ Mo(t, Xo);
	Go(e, Po(() => n, { get icon() {
		return Yo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var Qo = {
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
Qo.node;
var $o = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function es(e, t) {
	let n = /* @__PURE__ */ Mo(t, $o);
	Go(e, Po(() => n, { get icon() {
		return Qo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var ts = {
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
ts.node;
var ns = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function rs(e, t) {
	let n = /* @__PURE__ */ Mo(t, ns);
	Go(e, Po(() => n, { get icon() {
		return ts;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var is = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
is.node;
var as = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function os(e, t) {
	let n = /* @__PURE__ */ Mo(t, as);
	Go(e, Po(() => n, { get icon() {
		return is;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var ss = {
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
ss.node;
var cs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ls(e, t) {
	let n = /* @__PURE__ */ Mo(t, cs);
	Go(e, Po(() => n, { get icon() {
		return ss;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var us = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
us.node;
var ds = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fs(e, t) {
	let n = /* @__PURE__ */ Mo(t, ds);
	Go(e, Po(() => n, { get icon() {
		return us;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var ps = {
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
ps.node;
var ms = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hs(e, t) {
	let n = /* @__PURE__ */ Mo(t, ms);
	Go(e, Po(() => n, { get icon() {
		return ps;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var gs = {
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
gs.node;
var _s = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function vs(e, t) {
	let n = /* @__PURE__ */ Mo(t, _s);
	Go(e, Po(() => n, { get icon() {
		return gs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var ys = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
ys.node;
var bs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function xs(e, t) {
	let n = /* @__PURE__ */ Mo(t, bs);
	Go(e, Po(() => n, { get icon() {
		return ys;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var Ss = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
Ss.node;
var Cs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ws(e, t) {
	let n = /* @__PURE__ */ Mo(t, Cs);
	Go(e, Po(() => n, { get icon() {
		return Ss;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var Ts = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
Ts.node;
var Es = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ds(e, t) {
	let n = /* @__PURE__ */ Mo(t, Es);
	Go(e, Po(() => n, { get icon() {
		return Ts;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var Os = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
Os.node;
var ks = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function As(e, t) {
	let n = /* @__PURE__ */ Mo(t, ks);
	Go(e, Po(() => n, { get icon() {
		return Os;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var js = Array.isArray, Ms = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (js(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Ms(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, Ns = /\s+/g, Ps = Array.isArray, Fs = (e) => typeof e != "string" || !e ? e : e.replace(Ns, " ").trim(), Is = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, Ls = (...e) => {
	let t = Ms(e);
	if (t) return Is(t) ? Fs(t) : t;
}, Rs = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, zs = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Bs = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, Vs = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? Ls(n[e], r) : r;
	}
	return e;
}, Hs = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Ps(r) ? Hs(r, t) : r && t.push(r);
	}
}, Us = (...e) => {
	let t = [];
	Hs(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, Ws = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = Ps(t) || Ps(n) ? Us(n, t) : typeof t == "object" && typeof n == "object" && t && n ? Ws(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, Gs = {
	twMerge: !0,
	twMergeConfig: {}
}, Ks = 256, qs = 128, Js = /* @__PURE__ */ Symbol("tv-cache-miss"), Ys = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", Xs = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = Rs(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, Zs = (e, t) => {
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
}, Qs = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = Xs(c);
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
		let c = Xs(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, $s = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Zs(n, i[t]), n += ",";
		}
		n += "c=", n = Zs(n, i.class), n += "|cn=", n = Zs(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Zs(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = Zs(n, i.class), n += "|cn=", n = Zs(n, i.className), n += ";";
	}
	return n;
}, ec = (e = Ks) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : Js;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, tc = (e = qs) => {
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
			return Js;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, nc = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!Ys(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= tc();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== Js) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function rc() {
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
var ic = rc(), ac = (e) => {
	!zs(e.twMergeConfig) && !Bs(e.twMergeConfig, ic.cachedTwMergeConfig) && (ic.didTwMergeConfigChange = !0, ic.cachedTwMergeConfig = e.twMergeConfig);
}, oc = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: zs(a)
		});
	}
	return n;
}, sc = (e) => {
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
}, cc = (e) => {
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
}, lc = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, uc = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...Gs,
		...t
	}, l = e.slots !== void 0, u = n?.base ? Ls(n.base, e?.base) : e?.base, d = n?.variants && !zs(n.variants) ? Ws(i, n.variants) : i, f = n?.defaultVariants && !zs(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	ac(c);
	let p = !n?.slots || zs(n.slots), m = l ? p && n?.base ? Ls(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : Ls(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : Vs({ ...n?.slots }, zs(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || zs(n.compoundVariants) ? a : Us(n?.compoundVariants, a), v = !n?.compoundSlots || zs(n.compoundSlots) ? o : Us(n?.compoundSlots, o), y = Object.keys(d);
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
}, dc = (e) => (e.compiledVariants === null && (e.compiledVariants = oc(e.variants, e.variantKeys), e.compiledCompoundVariants = sc(e.compoundVariants), e.compiledCompoundSlots = cc(e.compoundSlots), e.compiledCompoundSlotsBySlot = lc(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), fc = [], pc = [], mc = [], hc = [], gc = [], _c = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, vc = (e) => e == null || e === !1, yc = (e, t) => {
	if (!Array.isArray(e)) return e === t || vc(e) && vc(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || vc(r) && vc(t)) return !0;
	}
	return !1;
}, bc = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = Rs(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? Rs(o);
	return e.values[s || "false"];
}, xc = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!yc(r[i], t[i])) return !1;
	}
	return !0;
}, Sc = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, Cc = (e, t, n) => {
	let r = pc;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = bc(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, wc = (e, t, n, r, i) => {
	let a = pc;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = bc(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, Tc = (e, t) => {
	let n = mc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		xc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Ec = (e, t, n) => {
	let r = hc;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		xc(a, n) && (Sc(r, e, a.source.class), Sc(r, e, a.source.className));
	}
	return r;
}, Dc = (e, t) => {
	let n = gc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		xc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Oc = (e, t) => {
	let { base: n, config: r } = e, i = Js, a = nc(t, r);
	return ((e) => (i === Js && (i = t(r, n)), a(i, e)));
}, kc = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = fc, u = null, d = nc(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? Tc(s, _c(i, e)) : void 0;
		return t(r, n, Cc(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (dc(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? fc);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= ec();
			let e = Qs(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? $s(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === Js ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, Ac = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && dc(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = nc(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? fc, y = (e, o) => {
					let s = h ? _c(r, e, o) : void 0, c = s ? Ec(d, u, s) : void 0, l = s ? Dc(f, s) : void 0;
					return t(n, a[d], wc(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= ec();
						let i = Qs(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === Js ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? $s(t, n) : "";
		}
		return d;
	});
}, jc = (e, t) => {
	if (e.mode === "plain") return Oc(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? Ac(e, t) : kc(e, t), n(r)));
}, Mc = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Nc = (e) => {
	let t = (t, n) => {
		let r = uc(t, n), i = jc(r, e);
		return Mc(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? Ws(e, r) : e)
	};
}, Pc = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, Fc = (e, t) => ({
	classGroupId: e,
	validator: t
}), Ic = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Lc = "-", Rc = [], zc = "arbitrary..", Bc = (e) => {
	let t = Uc(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return Hc(e);
			let n = e.split(Lc);
			return Vc(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Pc(i, t) : t : i || Rc;
			}
			return n[e] || Rc;
		}
	};
}, Vc = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Vc(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Lc) : e.slice(t).join(Lc), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Hc = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? zc + r : void 0;
}, Uc = (e) => {
	let { theme: t, classGroups: n } = e;
	return Wc(n, t);
}, Wc = (e, t) => {
	let n = Ic();
	for (let r in e) Gc(e[r], n, r, t);
	return n;
}, Gc = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Kc(e[a], t, n, r);
}, Kc = (e, t, n, r) => {
	typeof e == "string" ? qc(e, t, n) : typeof e == "function" ? Jc(e, t, n, r) : Yc(e, t, n, r);
}, qc = (e, t, n) => {
	let r = e === "" ? t : Xc(t, e);
	r.classGroupId = n;
}, Jc = (e, t, n, r) => {
	Zc(e) ? Gc(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Fc(n, e)));
}, Yc = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Gc(o, Xc(t, a), n, r);
	}
}, Xc = (e, t) => {
	let n = e, r = t.split(Lc), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Ic(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Zc = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Qc = "!", $c = 58, el = 47, tl = 91, nl = 93, rl = 40, il = 41, al = 33, ol = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), sl = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === $c) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === el) {
				a = s;
				continue;
			}
		}
		o === tl ? n++ : o === nl ? n-- : o === rl ? r++ : o === il && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === al ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === al && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return ol(t, l, c, d);
}, cl = (e) => {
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
}, ll = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, ul = 4096, dl = 16384, fl = (e) => {
	let t = cl(e), n = pl(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = Bc(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = sl(e);
		if (a) return ll;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return ll;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + Qc : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > ul && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: sl,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > dl && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, pl = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, ml = 500, hl = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = fl(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > ml && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(Ms(e));
	return c.mergeString = o, c;
}, gl = [], _l = (e) => {
	let t = (t) => t[e] || gl;
	return t.isThemeGetter = !0, t;
}, vl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, yl = /^\((?:(\w[\w-]*):)?(.+)\)$/i, bl = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, xl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Sl = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Cl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, wl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Tl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, El = Number, Dl = Number.isNaN, Ol = Number.isInteger, kl = (e) => bl.test(e), J = (e) => !!e && !Dl(El(e)), Al = (e) => !!e && Ol(El(e)), jl = (e) => e.endsWith("%") && J(e.slice(0, -1)), Ml = (e) => xl.test(e), Nl = () => !0, Pl = (e) => Sl.test(e) && !Cl.test(e), Fl = () => !1, Il = (e) => wl.test(e), Ll = (e) => Tl.test(e), Rl = (e) => !Y(e) && !X(e), zl = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Bl = (e) => tu(e, au, Fl), Y = (e) => vl.test(e), Vl = (e) => tu(e, ou, Pl), Hl = (e) => tu(e, su, J), Ul = (e) => tu(e, lu, Nl), Wl = (e) => tu(e, cu, Fl), Gl = (e) => tu(e, ru, Fl), Kl = (e) => tu(e, iu, Ll), ql = (e) => tu(e, uu, Il), X = (e) => yl.test(e), Jl = (e) => nu(e, ou), Yl = (e) => nu(e, cu), Xl = (e) => nu(e, ru), Zl = (e) => nu(e, au), Ql = (e) => nu(e, iu), $l = (e) => nu(e, uu, !0), eu = (e) => nu(e, lu, !0), tu = (e, t, n) => {
	let r = vl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, nu = (e, t, n = !1) => {
	let r = yl.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, ru = (e) => e === "position" || e === "percentage", iu = (e) => e === "image" || e === "url", au = (e) => e === "length" || e === "size" || e === "bg-size", ou = (e) => e === "length", su = (e) => e === "number", cu = (e) => e === "family-name", lu = (e) => e === "number" || e === "weight", uu = (e) => e === "shadow", du = () => {
	let e = _l("color"), t = _l("font"), n = _l("text"), r = _l("font-weight"), i = _l("tracking"), a = _l("leading"), o = _l("breakpoint"), s = _l("container"), c = _l("spacing"), l = _l("radius"), u = _l("shadow"), d = _l("inset-shadow"), f = _l("text-shadow"), p = _l("drop-shadow"), m = _l("blur"), h = _l("perspective"), g = _l("aspect"), _ = _l("ease"), v = _l("animate"), y = () => [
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
		kl,
		"full",
		"auto",
		...C()
	], te = () => [
		Al,
		"none",
		"subgrid",
		X,
		Y
	], ne = () => [
		"auto",
		{ span: [
			"full",
			Al,
			X,
			Y
		] },
		Al,
		X,
		Y
	], re = () => [
		Al,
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
	], oe = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], T = () => ["auto", ...C()], E = () => [
		kl,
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
		kl,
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
		kl,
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
		Xl,
		Gl,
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
		Zl,
		Bl,
		{ size: [X, Y] }
	], fe = () => [
		jl,
		Jl,
		Vl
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
		Jl,
		Vl
	], pe = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], me = () => [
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
	], A = () => [
		J,
		jl,
		Xl,
		Gl
	], he = () => [
		"",
		"none",
		m,
		X,
		Y
	], ge = () => [
		"none",
		J,
		X,
		Y
	], _e = () => [
		"none",
		J,
		X,
		Y
	], j = () => [
		J,
		X,
		Y
	], ve = () => [
		kl,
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
			blur: [Ml],
			breakpoint: [Ml],
			color: [Nl],
			container: [Ml],
			"drop-shadow": [Ml],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Rl],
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
			"inset-shadow": [Ml],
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
			radius: [Ml],
			shadow: [Ml],
			spacing: ["px", J],
			text: [Ml],
			"text-shadow": [Ml],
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
				kl,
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
			"container-named": [zl],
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
				Al,
				"auto",
				X,
				Y
			] }],
			basis: [{ basis: [
				kl,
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
				kl,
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
				Al,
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
			"justify-items": [{ "justify-items": [...oe(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...oe()] }],
			"align-content": [{ content: ["normal", ...ae()] }],
			"align-items": [{ items: [...oe(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...oe(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ae() }],
			"place-items": [{ "place-items": [...oe(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...oe()] }],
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
			m: [{ m: T() }],
			mx: [{ mx: T() }],
			my: [{ my: T() }],
			ms: [{ ms: T() }],
			me: [{ me: T() }],
			mbs: [{ mbs: T() }],
			mbe: [{ mbe: T() }],
			mt: [{ mt: T() }],
			mr: [{ mr: T() }],
			mb: [{ mb: T() }],
			ml: [{ ml: T() }],
			"space-x": [{ "space-x": C() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": C() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: E() }],
			"inline-size": [{ inline: ["auto", ...se()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...se()] }],
			"max-inline-size": [{ "max-inline": ["none", ...se()] }],
			"block-size": [{ block: ["auto", ...ce()] }],
			"min-block-size": [{ "min-block": ["auto", ...ce()] }],
			"max-block-size": [{ "max-block": ["none", ...ce()] }],
			w: [{ w: [
				s,
				"screen",
				...E()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...E()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...E()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...E()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...E()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...E()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Jl,
				Vl
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				eu,
				Ul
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
				jl,
				Y
			] }],
			"font-family": [{ font: [
				Yl,
				Wl,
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
				Hl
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
			"text-decoration-style": [{ decoration: [...pe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				J,
				"from-font",
				"auto",
				X,
				Vl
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
				Al,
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
						Al,
						X,
						Y
					],
					radial: [
						"",
						X,
						Y
					],
					conic: [
						Al,
						X,
						Y
					]
				},
				Ql,
				Kl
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
				...pe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...pe(),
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
				...pe(),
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
				Jl,
				Vl
			] }],
			"outline-color": [{ outline: D() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				$l,
				ql
			] }],
			"shadow-color": [{ shadow: D() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				$l,
				ql
			] }],
			"inset-shadow-color": [{ "inset-shadow": D() }],
			"ring-w": [{ ring: k() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: D() }],
			"ring-offset-w": [{ "ring-offset": [J, Vl] }],
			"ring-offset-color": [{ "ring-offset": D() }],
			"inset-ring-w": [{ "inset-ring": k() }],
			"inset-ring-color": [{ "inset-ring": D() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				$l,
				ql
			] }],
			"text-shadow-color": [{ "text-shadow": D() }],
			opacity: [{ opacity: [
				J,
				X,
				Y
			] }],
			"mix-blend": [{ "mix-blend": [
				...me(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": me() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": A() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": A() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": D() }],
			"mask-image-t-from-pos": [{ "mask-t-from": A() }],
			"mask-image-t-to-pos": [{ "mask-t-to": A() }],
			"mask-image-t-from-color": [{ "mask-t-from": D() }],
			"mask-image-t-to-color": [{ "mask-t-to": D() }],
			"mask-image-r-from-pos": [{ "mask-r-from": A() }],
			"mask-image-r-to-pos": [{ "mask-r-to": A() }],
			"mask-image-r-from-color": [{ "mask-r-from": D() }],
			"mask-image-r-to-color": [{ "mask-r-to": D() }],
			"mask-image-b-from-pos": [{ "mask-b-from": A() }],
			"mask-image-b-to-pos": [{ "mask-b-to": A() }],
			"mask-image-b-from-color": [{ "mask-b-from": D() }],
			"mask-image-b-to-color": [{ "mask-b-to": D() }],
			"mask-image-l-from-pos": [{ "mask-l-from": A() }],
			"mask-image-l-to-pos": [{ "mask-l-to": A() }],
			"mask-image-l-from-color": [{ "mask-l-from": D() }],
			"mask-image-l-to-color": [{ "mask-l-to": D() }],
			"mask-image-x-from-pos": [{ "mask-x-from": A() }],
			"mask-image-x-to-pos": [{ "mask-x-to": A() }],
			"mask-image-x-from-color": [{ "mask-x-from": D() }],
			"mask-image-x-to-color": [{ "mask-x-to": D() }],
			"mask-image-y-from-pos": [{ "mask-y-from": A() }],
			"mask-image-y-to-pos": [{ "mask-y-to": A() }],
			"mask-image-y-from-color": [{ "mask-y-from": D() }],
			"mask-image-y-to-color": [{ "mask-y-to": D() }],
			"mask-image-radial": [{ "mask-radial": [X, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": A() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": A() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": D() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [J] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": A() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": A() }],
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
			blur: [{ blur: he() }],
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
				$l,
				ql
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
			"backdrop-blur": [{ "backdrop-blur": he() }],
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
			rotate: [{ rotate: ge() }],
			"rotate-x": [{ "rotate-x": ge() }],
			"rotate-y": [{ "rotate-y": ge() }],
			"rotate-z": [{ "rotate-z": ge() }],
			scale: [{ scale: _e() }],
			"scale-x": [{ "scale-x": _e() }],
			"scale-y": [{ "scale-y": _e() }],
			"scale-z": [{ "scale-z": _e() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: j() }],
			"skew-x": [{ "skew-x": j() }],
			"skew-y": [{ "skew-y": j() }],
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
			translate: [{ translate: ve() }],
			"translate-x": [{ "translate-x": ve() }],
			"translate-y": [{ "translate-y": ve() }],
			"translate-z": [{ "translate-z": ve() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Al,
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
				Jl,
				Vl,
				Hl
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
}, fu = (e, { extend: t = {}, override: n = {} }) => (mu(e.theme, n.theme), mu(e.classGroups, n.classGroups), mu(e.conflictingClassGroups, n.conflictingClassGroups), mu(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), pu(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), pu(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), hu(e.theme, t.theme), hu(e.classGroups, t.classGroups), hu(e.conflictingClassGroups, t.conflictingClassGroups), hu(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), gu(e, t, "postfixLookupClassGroups"), gu(e, t, "orderSensitiveModifiers"), e), pu = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, mu = (e, t) => {
	if (t) for (let n in t) pu(e, n, t[n]);
}, hu = (e, t) => {
	if (t) for (let n in t) gu(e, t, n);
}, gu = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, _u = (e) => hl(e ? typeof e == "function" ? () => e(du()) : () => fu(du(), e) : du), vu = (e) => {
	if (zs(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !zs(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, yu = (e) => {
	let t = _u(vu(e));
	return (e) => t.mergeString(e);
}, bu, xu = () => (bu ||= _u(), bu), Su = () => ((!ic.cachedTwMerge || ic.didTwMergeConfigChange) && (ic.didTwMergeConfigChange = !1, ic.cachedTwMerge = yu(ic.cachedTwMergeConfig)), ic.cachedTwMerge), Cu = (e) => {
	let t = e?.twMergeConfig;
	t && !zs(t) && (Bs(t, ic.cachedTwMergeConfig) || (ic.cachedTwMergeConfig = t, ic.didTwMergeConfigChange = !0));
}, wu = (e) => Ms(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var Tu = ic.reset.bind(ic);
ic.reset = () => {
	bu = void 0, Tu();
};
var Eu = (e, t) => {
	let n = wu(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (Cu(t), (t?.twMergeConfig && !zs(t.twMergeConfig) ? Su() : xu().mergeString)(n) || void 0);
}, Du = Nc((e, ...t) => Eu(t, e)), Ou = Du.tv;
Du.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var ku = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Au = (e, t) => ({
	classGroupId: e,
	validator: t
}), ju = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Mu = "-", Nu = [], Pu = "arbitrary..", Fu = (e) => {
	let t = Ru(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Lu(e);
			let n = e.split(Mu);
			return Iu(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? ku(i, t) : t : i || Nu;
			}
			return n[e] || Nu;
		}
	};
}, Iu = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Iu(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Mu) : e.slice(t).join(Mu), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Lu = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Pu + r : void 0;
})(), Ru = (e) => {
	let { theme: t, classGroups: n } = e;
	return zu(n, t);
}, zu = (e, t) => {
	let n = ju();
	for (let r in e) Bu(e[r], n, r, t);
	return n;
}, Bu = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Vu(e[a], t, n, r);
}, Vu = (e, t, n, r) => {
	typeof e == "string" ? Hu(e, t, n) : typeof e == "function" ? Uu(e, t, n, r) : Wu(e, t, n, r);
}, Hu = (e, t, n) => {
	let r = e === "" ? t : Gu(t, e);
	r.classGroupId = n;
}, Uu = (e, t, n, r) => {
	Ku(e) ? Bu(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Au(n, e)));
}, Wu = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Bu(o, Gu(t, a), n, r);
	}
}, Gu = (e, t) => {
	let n = e, r = t.split(Mu), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = ju(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Ku = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, qu = (e) => {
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
}, Ju = "!", Yu = ":", Xu = [], Zu = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Qu = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === Yu) {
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
		s.endsWith(Ju) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Ju) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(Ju) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return Zu(t, l, c, d);
	};
	if (t) {
		let e = t + Yu, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Zu(Xu, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, $u = (e) => {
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
}, ed = (e) => ({
	cache: qu(e.cacheSize),
	parseClassName: Qu(e),
	sortModifiers: $u(e),
	postfixLookupClassGroupIds: td(e),
	...Fu(e)
}), td = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, nd = /\s+/, rd = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(nd), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Ju : _, y = v + g;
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
}, id = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = ad(n)) && (i && (i += " "), i += r);
	return i;
}, ad = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = ad(e[r])) && (n && (n += " "), n += t);
	return n;
}, od = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = ed(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = rd(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(id(...e));
}, sd = [], cd = (e) => {
	let t = (t) => t[e] || sd;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, ld = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ud = /^\((?:(\w[\w-]*):)?(.+)\)$/i, dd = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, fd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, pd = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, md = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, hd = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, gd = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, _d = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, vd = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, yd = (e) => dd.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), bd = (e) => !!e && Number.isInteger(Number(e)), xd = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Sd = (e) => fd.test(e), Cd = () => !0, wd = (e) => (pd.test(e) || md.test(e)) && !hd.test(e), Td = (e) => gd.test(e) && !hd.test(e), Ed = () => !1, Dd = (e) => _d.test(e), Od = (e) => vd.test(e), kd = (e) => !Q(e) && !$(e), Ad = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), jd = (e) => Jd(e, Qd, Ed), Q = (e) => ld.test(e), Md = (e) => Jd(e, $d, wd), Nd = (e) => Jd(e, ef, Td), Pd = (e) => Jd(e, tf, Z), Fd = (e) => Jd(e, rf, Cd), Id = (e) => Jd(e, nf, Ed), Ld = (e) => Jd(e, Xd, Ed), Rd = (e) => Jd(e, Zd, Od), zd = (e) => Jd(e, af, Dd), $ = (e) => ud.test(e), Bd = (e) => Yd(e, $d), Vd = (e) => Yd(e, ef, !0), Hd = (e) => Yd(e, nf), Ud = (e) => Yd(e, Xd), Wd = (e) => Yd(e, Qd), Gd = (e) => Yd(e, Zd), Kd = (e) => Yd(e, af, !0), qd = (e) => Yd(e, rf, !0), Jd = (e, t, n) => {
	let r = ld.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Yd = (e, t, n = !1) => {
	let r = ud.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Xd = (e) => e === "position" || e === "percentage", Zd = (e) => e === "image" || e === "url", Qd = (e) => e === "length" || e === "size" || e === "bg-size", $d = (e) => e === "length", ef = (e) => e !== "color", tf = (e) => e === "number", nf = (e) => e === "family-name", rf = (e) => e === "number" || e === "weight", af = (e) => e === "shadow", of = /*#__PURE__*/ od(() => {
	let e = cd("color"), t = cd("font"), n = cd("text"), r = cd("font-weight"), i = cd("tracking"), a = cd("leading"), o = cd("breakpoint"), s = cd("container"), c = cd("spacing"), l = cd("radius"), u = cd("shadow"), d = cd("inset-shadow"), f = cd("text-shadow"), p = cd("drop-shadow"), m = cd("blur"), h = cd("perspective"), g = cd("aspect"), _ = cd("ease"), v = cd("animate"), y = () => [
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
		yd,
		"full",
		"auto",
		...C()
	], te = () => [
		bd,
		"none",
		"subgrid",
		$,
		Q
	], ne = () => [
		"auto",
		{ span: [
			"full",
			bd,
			$,
			Q
		] },
		bd,
		$,
		Q
	], re = () => [
		bd,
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
	], oe = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], T = () => ["auto", ...C()], E = () => [
		yd,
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
		yd,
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
		yd,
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
		Ud,
		Ld,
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
		Wd,
		jd,
		{ size: [$, Q] }
	], fe = () => [
		xd,
		Bd,
		Md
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
		Bd,
		Md
	], pe = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], me = () => [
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
	], A = () => [
		Z,
		xd,
		Vd,
		Nd
	], he = () => [
		"",
		"none",
		m,
		$,
		Q
	], ge = () => [
		"none",
		Z,
		$,
		Q
	], _e = () => [
		"none",
		Z,
		$,
		Q
	], j = () => [
		Z,
		$,
		Q
	], ve = () => [
		yd,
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
			blur: [Sd],
			breakpoint: [Sd],
			color: [Cd],
			container: [Sd],
			"drop-shadow": [Sd],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [kd],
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
			"inset-shadow": [Sd],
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
			radius: [Sd],
			shadow: [Sd],
			spacing: ["px", Z],
			text: [Sd],
			"text-shadow": [Sd],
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
				yd,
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
			"container-named": [Ad],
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
				bd,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				yd,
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
				yd,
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
				bd,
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
			"justify-items": [{ "justify-items": [...oe(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...oe()] }],
			"align-content": [{ content: ["normal", ...ae()] }],
			"align-items": [{ items: [...oe(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...oe(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ae() }],
			"place-items": [{ "place-items": [...oe(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...oe()] }],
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
			m: [{ m: T() }],
			mx: [{ mx: T() }],
			my: [{ my: T() }],
			ms: [{ ms: T() }],
			me: [{ me: T() }],
			mbs: [{ mbs: T() }],
			mbe: [{ mbe: T() }],
			mt: [{ mt: T() }],
			mr: [{ mr: T() }],
			mb: [{ mb: T() }],
			ml: [{ ml: T() }],
			"space-x": [{ "space-x": C() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": C() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: E() }],
			"inline-size": [{ inline: ["auto", ...se()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...se()] }],
			"max-inline-size": [{ "max-inline": ["none", ...se()] }],
			"block-size": [{ block: ["auto", ...ce()] }],
			"min-block-size": [{ "min-block": ["auto", ...ce()] }],
			"max-block-size": [{ "max-block": ["none", ...ce()] }],
			w: [{ w: [
				s,
				"screen",
				...E()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...E()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...E()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...E()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...E()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...E()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Bd,
				Md
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				qd,
				Fd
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
				xd,
				$,
				Q
			] }],
			"font-family": [{ font: [
				Hd,
				Id,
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
			"text-decoration-style": [{ decoration: [...pe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				Bd,
				Ud,
				Md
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
				bd,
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
						bd,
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
						bd,
						$,
						Q
					]
				},
				Gd,
				Rd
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
				...pe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...pe(),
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
				...pe(),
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
				Bd,
				Md
			] }],
			"outline-color": [{ outline: D() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Kd,
				zd
			] }],
			"shadow-color": [{ shadow: D() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Kd,
				zd
			] }],
			"inset-shadow-color": [{ "inset-shadow": D() }],
			"ring-w": [{ ring: k() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: D() }],
			"ring-offset-w": [{ "ring-offset": [Z, Md] }],
			"ring-offset-color": [{ "ring-offset": D() }],
			"inset-ring-w": [{ "inset-ring": k() }],
			"inset-ring-color": [{ "inset-ring": D() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Kd,
				zd
			] }],
			"text-shadow-color": [{ "text-shadow": D() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...me(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": me() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": A() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": A() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": D() }],
			"mask-image-t-from-pos": [{ "mask-t-from": A() }],
			"mask-image-t-to-pos": [{ "mask-t-to": A() }],
			"mask-image-t-from-color": [{ "mask-t-from": D() }],
			"mask-image-t-to-color": [{ "mask-t-to": D() }],
			"mask-image-r-from-pos": [{ "mask-r-from": A() }],
			"mask-image-r-to-pos": [{ "mask-r-to": A() }],
			"mask-image-r-from-color": [{ "mask-r-from": D() }],
			"mask-image-r-to-color": [{ "mask-r-to": D() }],
			"mask-image-b-from-pos": [{ "mask-b-from": A() }],
			"mask-image-b-to-pos": [{ "mask-b-to": A() }],
			"mask-image-b-from-color": [{ "mask-b-from": D() }],
			"mask-image-b-to-color": [{ "mask-b-to": D() }],
			"mask-image-l-from-pos": [{ "mask-l-from": A() }],
			"mask-image-l-to-pos": [{ "mask-l-to": A() }],
			"mask-image-l-from-color": [{ "mask-l-from": D() }],
			"mask-image-l-to-color": [{ "mask-l-to": D() }],
			"mask-image-x-from-pos": [{ "mask-x-from": A() }],
			"mask-image-x-to-pos": [{ "mask-x-to": A() }],
			"mask-image-x-from-color": [{ "mask-x-from": D() }],
			"mask-image-x-to-color": [{ "mask-x-to": D() }],
			"mask-image-y-from-pos": [{ "mask-y-from": A() }],
			"mask-image-y-to-pos": [{ "mask-y-to": A() }],
			"mask-image-y-from-color": [{ "mask-y-from": D() }],
			"mask-image-y-to-color": [{ "mask-y-to": D() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": A() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": A() }],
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
			"mask-image-conic-from-pos": [{ "mask-conic-from": A() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": A() }],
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
			blur: [{ blur: he() }],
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
				Kd,
				zd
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
			"backdrop-blur": [{ "backdrop-blur": he() }],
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
			rotate: [{ rotate: ge() }],
			"rotate-x": [{ "rotate-x": ge() }],
			"rotate-y": [{ "rotate-y": ge() }],
			"rotate-z": [{ "rotate-z": ge() }],
			scale: [{ scale: _e() }],
			"scale-x": [{ "scale-x": _e() }],
			"scale-y": [{ "scale-y": _e() }],
			"scale-z": [{ "scale-z": _e() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: j() }],
			"skew-x": [{ "skew-x": j() }],
			"skew-y": [{ "skew-y": j() }],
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
			translate: [{ translate: ve() }],
			"translate-x": [{ "translate-x": ve() }],
			"translate-y": [{ "translate-y": ve() }],
			"translate-z": [{ "translate-z": ve() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				bd,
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
				Bd,
				Md,
				Pd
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
}), sf = (...e) => of(Ta(e)), cf = Ou({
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
}), lf = /* @__PURE__ */ new Set([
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
]), uf = /* @__PURE__ */ W("<a><!></a>"), df = /* @__PURE__ */ W("<button><!></button>");
function ff(e, t) {
	Xe(t, !0);
	let n = Fo(t, "variant", 3, "default"), r = Fo(t, "size", 3, "default"), i = Fo(t, "ref", 15, null), a = Fo(t, "href", 3, void 0), o = Fo(t, "type", 3, "button"), s = /* @__PURE__ */ Mo(t, lf);
	var c = pa(), l = bn(c), u = (e) => {
		var o = uf();
		bo(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => sf(cf({
			variant: n(),
			size: r()
		}), t.class)]), Ka(L(o), () => t.children ?? f), N(o), Oo(o, (e) => i(e), () => i()), G(e, o);
	}, d = (e) => {
		var a = df();
		bo(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => sf(cf({
			variant: n(),
			size: r()
		}), t.class)]), Ka(L(a), () => t.children ?? f), N(a), Oo(a, (e) => i(e), () => i()), G(e, a);
	};
	xa(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), G(e, c), Ze();
}
// src/AppearanceControls.svelte
var pf = /* @__PURE__ */ W("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), mf = /* @__PURE__ */ W("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), hf = /* @__PURE__ */ W("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function gf(e, t) {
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
	], o = /* @__PURE__ */ F("forest"), s = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ at(() => U(s) ? "dark" : "light"), l = /* @__PURE__ */ at(() => a.find((e) => e.value === U(o)) ?? a[0]), u, d = /* @__PURE__ */ F(null);
	function f() {
		n.dataset.palette = U(o), n.dataset.theme = U(s) ? "dark" : "light";
	}
	function p() {
		try {
			let [e, t] = (localStorage.getItem(i) ?? "").split(":");
			I(o, a.find((t) => t.value === e)?.value ?? "forest", !0), I(s, t === "dark"), f();
		} catch {}
	}
	function m() {
		f();
		try {
			localStorage.setItem(i, `${U(o)}:${U(s) ? "dark" : "light"}`);
		} catch {}
	}
	p();
	var h = hf();
	Qi("pageshow", dn, (e) => {
		e.persisted && p();
	});
	var g = L(h);
	ff(g, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return U(d);
		},
		set ref(e) {
			I(d, e, !0);
		},
		children: (e, t) => {
			var n = pf(), i = bn(n), a = z(i);
			B(() => {
				q(i, "data-palette", U(o)), q(i, "data-theme", U(c)), K(a, ` ${r ? "配色" : "Palette"} · ${U(l).label ?? ""}`);
			}), G(e, n);
		},
		$$slots: { default: !0 }
	});
	var _ = z(g, 2), v = L(_);
	Ba(v, 21, () => a, (e) => e.value, (e, t) => {
		var n = mf(), r = L(n), i = R(z(r, 2), !0);
		N(n), B(() => {
			q(n, "aria-pressed", U(t).value === U(o)), q(r, "data-palette", U(t).value), q(r, "data-theme", U(c)), K(i, U(t).label);
		}), $i("click", n, () => {
			I(o, U(t).value, !0), m(), u.hidePopover(), U(d)?.focus();
		}), G(e, n);
	}), N(v), N(_), Oo(_, (e) => u = e, () => u);
	var y = z(_, 2);
	{
		let e = /* @__PURE__ */ at(() => U(s) ? "default" : "outline");
		ff(y, {
			id: "theme-mode",
			get variant() {
				return U(e);
			},
			get "aria-pressed"() {
				return U(s);
			},
			onclick: () => {
				I(s, !U(s)), m();
			},
			children: (e, t) => {
				P();
				var n = fa();
				B(() => K(n, r ? "深色模式" : "Dark mode")), G(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	N(h), B(() => {
		q(h, "aria-label", r ? "外观设置" : "Appearance"), q(_, "aria-label", r ? "选择配色" : "Choose palette");
	}), G(e, h), Ze();
}
ea(["click"]);
// src/model.ts
var _f = [
	"待办",
	"进行中",
	"待验收",
	"已完成"
], vf = "portico.personal-workbench.v1";
function yf(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function bf() {
	let e = yf(), t = e.slice(0, 7);
	return {
		tasks: [
			{
				id: "t1",
				title: "整理品牌访谈要点",
				project: "p1",
				status: "进行中",
				priority: "高",
				dueDate: `${t}-12`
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
				priority: "高",
				urgent: !0,
				dueDate: `${t}-15`
			},
			{
				id: "t5",
				title: "汇总试用反馈",
				project: "p2",
				status: "进行中",
				priority: "普通",
				urgent: !0,
				dueDate: `${t}-20`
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
				priority: "普通",
				dueDate: `${t}-28`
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
function xf() {
	try {
		let e = localStorage.getItem(vf);
		if (e) {
			let t = JSON.parse(e), n = yf();
			for (let e of t.schedule) e.date ??= n;
			return t;
		}
	} catch {}
	return bf();
}
function Sf(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "已完成").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/Overview.svelte
var Cf = /* @__PURE__ */ W("<button type=\"button\"><i><!></i><span> </span><strong> </strong></button>"), wf = /* @__PURE__ */ W("<li><time> </time><span> </span></li>"), Tf = /* @__PURE__ */ W("<li>今天暂无安排。</li>"), Ef = /* @__PURE__ */ W("<li><div><span> </span><strong> </strong></div><progress max=\"100\"></progress></li>"), Df = /* @__PURE__ */ W("<li><div aria-hidden=\"true\"><i></i></div><span> </span><strong> </strong></li>"), Of = /* @__PURE__ */ W("<li><i aria-hidden=\"true\"></i><span> </span><strong> </strong></li>"), kf = /* @__PURE__ */ W("<div class=\"pw-stats\" aria-label=\"工作概况\"></div> <div class=\"pw-overview\"><section class=\"pw-card\" aria-labelledby=\"today-title\"><div class=\"pw-card-head\"><h2 id=\"today-title\">今日行动</h2><!></div> <ol class=\"pw-timeline\"></ol></section> <section class=\"pw-card\" aria-labelledby=\"projects-title\"><div class=\"pw-card-head\"><h2 id=\"projects-title\">项目进度</h2><!></div> <ul class=\"pw-progress-list\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"task-chart-title\"><div class=\"pw-card-head\"><h2 id=\"task-chart-title\">任务状态分布</h2><!></div> <ul class=\"pw-bars\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"time-chart-title\"><div class=\"pw-card-head\"><h2 id=\"time-chart-title\">时间投入</h2><span class=\"pw-muted\">示例计划</span></div> <div class=\"pw-time\"><div class=\"pw-donut\" aria-hidden=\"true\"><span><strong> </strong>小时</span></div> <ul class=\"pw-legend\"></ul></div></section></div> <section class=\"pw-card pw-quick\" aria-labelledby=\"quick-title\"><h2 id=\"quick-title\">快捷入口</h2> <div class=\"pw-actions\"><!> <!> <!></div></section>", 1);
function Af(e, t) {
	Xe(t, !0);
	let n = /* @__PURE__ */ at(() => _f.map((e) => t.data.tasks.filter((t) => t.status === e).length)), r = /* @__PURE__ */ at(() => Math.max(...U(n), 1)), i = /* @__PURE__ */ at(() => t.today.slice(0, 5)), a = /* @__PURE__ */ at(() => [
		{
			number: t.data.tasks.length - U(n)[3],
			label: "待处理任务",
			panel: "tasks",
			icon: Zo
		},
		{
			number: t.data.projects.length,
			label: "跟进项目",
			panel: "projects",
			icon: rs
		},
		{
			number: t.today.length,
			label: "今日安排",
			panel: "schedule",
			icon: ls
		},
		{
			number: t.data.files.length,
			label: "资料归档",
			panel: "files",
			icon: os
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
	var u = kf(), d = bn(u);
	Ba(d, 21, () => U(a), (e) => e.panel, (e, n) => {
		var r = Cf(), i = L(r);
		qa(L(i), () => U(n).icon, (e, t) => {
			t(e, {
				size: 18,
				"aria-hidden": "true"
			});
		}), N(i);
		var a = z(i), o = R(a, !0), s = R(z(a), !0);
		N(r), B(() => {
			K(o, U(n).label), K(s, U(n).number);
		}), $i("click", r, () => t.open(U(n).panel, { pending: U(n).panel === "tasks" })), G(e, r);
	}), N(d);
	var f = z(d, 2), p = L(f), m = L(p);
	ff(z(L(m)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("schedule"),
		children: (e, t) => {
			P(), G(e, fa("查看日程"));
		},
		$$slots: { default: !0 }
	}), N(m);
	var h = z(m, 2);
	Ba(h, 21, () => U(i), (e) => e.id, (e, t) => {
		var n = wf(), r = L(n), i = R(r, !0), a = R(z(r), !0);
		N(n), B(() => {
			q(r, "datetime", U(t).time), K(i, U(t).time), K(a, U(t).title);
		}), G(e, n);
	}, (e) => {
		G(e, Tf());
	}), N(h), N(p);
	var g = z(p, 2), _ = L(g);
	ff(z(L(_)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("projects"),
		children: (e, t) => {
			P(), G(e, fa("查看项目"));
		},
		$$slots: { default: !0 }
	}), N(_);
	var v = z(_, 2);
	Ba(v, 21, () => t.data.projects.slice(0, 5), (e) => e.id, (e, n) => {
		let r = /* @__PURE__ */ at(() => Sf(t.data.tasks, U(n).id));
		var i = Ef(), a = L(i), o = L(a), s = R(o, !0), c = R(z(o));
		N(a);
		var l = z(a);
		N(i), B(() => {
			K(s, U(n).name), K(c, `${U(r).percent ?? ""}%`), _o(l, U(r).percent), q(l, "aria-label", U(n).name);
		}), G(e, i);
	}), N(v), N(g);
	var y = z(g, 2), b = L(y);
	ff(z(L(b)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("tasks"),
		children: (e, t) => {
			P(), G(e, fa("查看清单"));
		},
		$$slots: { default: !0 }
	}), N(b);
	var x = z(b, 2);
	Ba(x, 22, () => _f, (e) => e, (e, t, i) => {
		var a = Df(), o = L(a), s = L(o);
		let c;
		N(o);
		var l = z(o), u = R(l, !0), d = R(z(l));
		N(a), B(() => {
			c = Qa(s, "", c, {
				"--bar-height": U(n)[U(i)] / U(r) * 100 + "%",
				"--bar-color": "var(--chart-" + (U(i) + 1) + ")"
			}), K(u, t), K(d, `${U(n)[U(i)] ?? ""} 项`);
		}), G(e, a);
	}), N(x), N(y);
	var S = z(y, 2), ee = z(L(S), 2), C = L(ee);
	let w;
	var te = L(C), ne = R(L(te), !0);
	P(), N(te), N(C);
	var re = z(C, 2);
	Ba(re, 21, () => o, (e) => e.title, (e, t) => {
		var n = Of(), r = L(n);
		let i;
		var a = z(r), o = R(a, !0), s = R(z(a));
		N(n), B(() => {
			i = Qa(r, "", i, { background: U(t).color }), K(o, U(t).title), K(s, `${U(t).hours ?? ""} 小时`);
		}), G(e, n);
	}), N(re), N(ee), N(S), N(f);
	var ie = z(f, 2), ae = z(L(ie), 2), oe = L(ae);
	ff(oe, {
		variant: "outline",
		onclick: () => t.open("projects", { create: !0 }),
		children: (e, t) => {
			P(), G(e, fa("新建项目"));
		},
		$$slots: { default: !0 }
	});
	var T = z(oe, 2);
	ff(T, {
		variant: "outline",
		onclick: () => t.open("files", { create: !0 }),
		children: (e, t) => {
			P(), G(e, fa("登记资料"));
		},
		$$slots: { default: !0 }
	}), ff(z(T, 2), {
		variant: "outline",
		onclick: () => t.open("reviews", { create: !0 }),
		children: (e, t) => {
			P(), G(e, fa("发起复盘"));
		},
		$$slots: { default: !0 }
	}), N(ae), N(ie), B(() => {
		w = Qa(C, "", w, { background: "conic-gradient(" + l + ")" }), K(ne, s);
	}), G(e, u), Ze();
}
ea(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var jf = {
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
jf.node;
var Mf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Nf(e, t) {
	let n = /* @__PURE__ */ Mo(t, Mf);
	Go(e, Po(() => n, { get icon() {
		return jf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/layout-grid.svelte
var Pf = {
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
Pf.node;
var Ff = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function If(e, t) {
	let n = /* @__PURE__ */ Mo(t, Ff);
	Go(e, Po(() => n, { get icon() {
		return Pf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var Lf = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
Lf.node;
var Rf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zf(e, t) {
	let n = /* @__PURE__ */ Mo(t, Rf);
	Go(e, Po(() => n, { get icon() {
		return Lf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var Bf = {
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
Bf.node;
var Vf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hf(e, t) {
	let n = /* @__PURE__ */ Mo(t, Vf);
	Go(e, Po(() => n, { get icon() {
		return Bf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var Uf = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
Uf.node;
var Wf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Gf(e, t) {
	let n = /* @__PURE__ */ Mo(t, Wf);
	Go(e, Po(() => n, { get icon() {
		return Uf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var Kf = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { d: "M9 18h6" }],
		["path", { d: "M10 22h4" }]
	]
};
Kf.node;
var qf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jf(e, t) {
	let n = /* @__PURE__ */ Mo(t, qf);
	Go(e, Po(() => n, { get icon() {
		return Kf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Yf = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Yf.node;
var Xf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zf(e, t) {
	let n = /* @__PURE__ */ Mo(t, Xf);
	Go(e, Po(() => n, { get icon() {
		return Yf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var Qf = {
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
Qf.node;
var $f = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ep(e, t) {
	let n = /* @__PURE__ */ Mo(t, $f);
	Go(e, Po(() => n, { get icon() {
		return Qf;
	} }));
}
// src/QuadrantArt.svelte
var tp = /* @__PURE__ */ da("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), np = /* @__PURE__ */ da("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), rp = /* @__PURE__ */ da("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), ip = /* @__PURE__ */ da("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), ap = /* @__PURE__ */ da("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function op(e, t) {
	var n = ap(), r = z(L(n)), i = (e) => {
		var t = tp();
		P(3), G(e, t);
	}, a = (e) => {
		var t = np();
		P(4), G(e, t);
	}, o = (e) => {
		var t = rp();
		P(5), G(e, t);
	}, s = (e) => {
		G(e, ip());
	};
	xa(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), N(n), G(e, n);
}
// src/Tasks.svelte
var sp = /* @__PURE__ */ W("<option> </option>"), cp = /* @__PURE__ */ W("<li class=\"pw-task\" tabindex=\"-1\"><span><strong> </strong><small> </small></span> <select></select></li>"), lp = /* @__PURE__ */ W("<button type=\"button\" role=\"tab\"><!> </button>"), up = /* @__PURE__ */ W("<li class=\"pw-muted\">暂无任务</li>"), dp = /* @__PURE__ */ W("<section class=\"pw-card\"><div class=\"pw-card-head\"><h2> </h2><span class=\"pw-muted\"> </span></div> <ul></ul></section>"), fp = /* @__PURE__ */ W("<div class=\"pw-board\"></div>"), pp = /* @__PURE__ */ W("<span class=\"pw-quadrant-count\"> </span>"), mp = /* @__PURE__ */ W("<small> </small>"), hp = /* @__PURE__ */ W("<time><!> </time>"), gp = /* @__PURE__ */ W("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <!> <!></button></li>"), _p = /* @__PURE__ */ W("<span>当前没有紧急的重要任务</span>"), vp = /* @__PURE__ */ W("<span>可考虑分配给团队成员</span>"), yp = /* @__PURE__ */ W("<li class=\"pw-quadrant-empty\"><!> <strong>暂无任务</strong> <!> <!></li>"), bp = /* @__PURE__ */ W("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!>添加任务</button></footer>", 1), xp = /* @__PURE__ */ W("<li><button type=\"button\" aria-haspopup=\"dialog\"> </button></li>"), Sp = /* @__PURE__ */ W("<ul class=\"pw-quadrant-preview\"></ul> <footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\">查看全部 <!></button></footer>", 1), Cp = /* @__PURE__ */ W("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h2 tabindex=\"-1\"> </h2> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), wp = /* @__PURE__ */ W("<div class=\"pw-matrix-tools\"><p><!>重要且紧急的任务优先处理，重要但不紧急的任务制定计划。</p> <button type=\"button\"><!>重置视图</button></div>"), Tp = /* @__PURE__ */ W("<p class=\"pw-task-detail-description\"> </p>"), Ep = /* @__PURE__ */ W("<li> </li>"), Dp = /* @__PURE__ */ W("<ul class=\"pw-task-tags\" aria-label=\"任务标签\"></ul>"), Op = /* @__PURE__ */ W("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), kp = /* @__PURE__ */ W("<fieldset class=\"pw-task-checklist\"><legend>任务清单（子任务）</legend> <!></fieldset>"), Ap = /* @__PURE__ */ W("<button type=\"button\"> </button>"), jp = /* @__PURE__ */ W("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label>截止日期（可选） <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend>移至象限</legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\">关闭</button></div>"), Mp = /* @__PURE__ */ W("<div class=\"pw-matrix\"><div class=\"pw-matrix-axis pw-matrix-x\" aria-hidden=\"true\"><strong>紧急程度</strong><span class=\"pw-axis-tag\">不紧急</span><i></i><span class=\"pw-axis-tag pw-axis-urgent\">紧急</span></div> <div class=\"pw-matrix-axis pw-matrix-y\" aria-hidden=\"true\"><span class=\"pw-axis-tag\">高</span><i></i><strong>重要程度</strong><i></i><span class=\"pw-axis-tag\">低</span></div> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Np = /* @__PURE__ */ W("<div class=\"pw-board-panel\"><div class=\"pw-board-toolbar\"><div class=\"pw-board-tabs\" role=\"tablist\" aria-label=\"任务看板视图\"></div> <a href=\"#tasks\"><!>我的任务</a> <a href=\"#schedule\"><!>日历视图</a> <div class=\"pw-board-actions\"><!></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></div>"), Pp = /* @__PURE__ */ W("<li class=\"pw-empty\">没有匹配的任务。</li>"), Fp = /* @__PURE__ */ W("<section class=\"pw-card\"><div class=\"pw-card-head\"><h2> </h2> <label class=\"pw-filter\">按状态筛选 <select><option>全部</option><option>待处理</option><!></select></label></div> <ul></ul></section>"), Ip = /* @__PURE__ */ W("<p class=\"sr-only\" role=\"status\"> </p> <!>", 1);
function Lp(e, t) {
	Xe(t, !0);
	let n = (e, n = f) => {
		var r = cp(), i = L(r), a = L(i), o = R(a, !0), s = R(z(a));
		N(i);
		var c = z(i, 2);
		Ba(c, 20, () => _f, (e) => e, (e, t) => {
			var n = sp(), r = R(n, !0), i = {};
			B(() => {
				K(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), G(e, n);
		}), N(c);
		var l;
		ro(c), N(r), B((e) => {
			q(r, "id", "pw-item-" + n().id), K(o, n().title), K(s, `${e ?? ""}${n().priority === "高" ? " · 重要" : ""}${n().urgent ? " · 紧急" : ""}`), q(c, "aria-label", n().title + "的状态"), l !== (l = n().status) && (c.value = (c.__value = l) ?? "", no(c, l));
		}, [() => t.projects.find((e) => e.id === n().project)?.name ?? "无关联项目"]), $i("change", c, ({ currentTarget: e }) => {
			let t = e.value;
			_(e, n(), {
				status: t,
				statusBeforeCompletion: void 0
			}, t);
		}), G(e, r);
	}, r = [{
		id: "status",
		label: "任务看板",
		icon: Nf
	}, {
		id: "matrix",
		label: "重要·紧急矩阵",
		icon: If
	}], i = [
		{
			id: "plan",
			title: "② 计划做",
			label: "重要 · 不紧急",
			detail: "提前规划，持续推进",
			icon: ls,
			priority: "高",
			urgent: !1
		},
		{
			id: "first",
			title: "① 立即做",
			label: "重要 · 紧急",
			detail: "优先处理，尽快完成",
			icon: zf,
			priority: "高",
			urgent: !0
		},
		{
			id: "later",
			title: "④ 减少做",
			label: "不重要 · 不紧急",
			detail: "适当精简，减少投入",
			icon: Hf,
			priority: "普通",
			urgent: !1
		},
		{
			id: "urgent",
			title: "③ 授权做",
			label: "不重要 · 紧急",
			detail: "考虑委派，减少亲自处理",
			icon: vs,
			priority: "普通",
			urgent: !0
		}
	], a = Fo(t, "filter", 15), o = /* @__PURE__ */ F(void 0), s = /* @__PURE__ */ F("matrix"), c = new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}), l = /* @__PURE__ */ F(void 0), u = /* @__PURE__ */ F(void 0), d = /* @__PURE__ */ F(void 0), p = /* @__PURE__ */ F(void 0), m = /* @__PURE__ */ F(""), h = /* @__PURE__ */ at(() => t.board || !a() ? t.tasks : t.tasks.filter((e) => a() === "pending" ? e.status !== "已完成" : e.status === a()));
	function g(e) {
		let t = r.find((e) => e.id !== U(s));
		switch (e.key) {
			case "Home":
				I(s, r[0].id, !0);
				break;
			case "End":
				I(s, r[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				I(s, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + U(s))?.focus();
	}
	async function _(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), I(m, `${n.title}已移至「${i}」`), await ji(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button") ?? U(o))?.focus();
	}
	function v(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function y(e) {
		I(l, e, !0), await ji(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function b() {
		let e = U(l);
		I(l, void 0), await ji(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function x(e, t, n) {
		n.focus({ preventScroll: !0 }), I(d, e, !0), I(p, t, !0), await ji(), U(u)?.showModal();
	}
	function S(e) {
		if (!U(d) || !U(u)) return;
		let n = document.getElementById("pw-item-" + U(d).id)?.querySelector("button");
		n && (!U(l) && t.tasks.filter((t) => v(t, e)).length >= 3 && I(l, e.id, !0), U(u).close(), _(n, U(d), {
			priority: e.priority,
			urgent: e.urgent
		}, e.label));
	}
	function ee(e) {
		let n = e.status;
		if (n === "已完成") {
			let n = e.statusBeforeCompletion ?? "待办";
			t.update(e.id, {
				status: n,
				statusBeforeCompletion: void 0
			}), I(m, `${e.title}已恢复为「${n}」`);
		} else t.update(e.id, {
			status: "已完成",
			statusBeforeCompletion: n
		}), I(m, `${e.title}已完成`);
	}
	var C = Ip(), w = bn(C), te = R(w, !0), ne = z(w, 2), re = (e) => {
		var a = Np(), o = L(a), _ = L(o);
		Ba(_, 21, () => r, (e) => e.id, (e, t) => {
			var n = lp(), r = L(n);
			qa(r, () => U(t).icon, (e, t) => {
				t(e, {
					size: 19,
					"aria-hidden": "true"
				});
			});
			var i = z(r, 1, !0);
			N(n), B(() => {
				q(n, "id", "pw-view-" + U(t).id), q(n, "aria-controls", "pw-panel-" + U(t).id), q(n, "aria-selected", U(s) === U(t).id), q(n, "tabindex", U(s) === U(t).id ? 0 : -1), K(i, U(t).label);
			}), $i("click", n, () => I(s, U(t).id, !0)), $i("keydown", n, g), G(e, n);
		}), N(_);
		var C = z(_, 2);
		Nf(L(C), {
			size: 18,
			"aria-hidden": "true"
		}), P(), N(C);
		var w = z(C, 2);
		ls(L(w), {
			size: 18,
			"aria-hidden": "true"
		}), P(), N(w);
		var te = z(w, 2);
		Ka(L(te), () => t.toolbar ?? f), N(te), N(o);
		var ne = z(o, 2), re = (e) => {
			var n = pa();
			Ka(bn(n), () => t.searchResults), G(e, n);
		};
		xa(ne, (e) => {
			t.searchResults && e(re);
		});
		var ie = z(ne, 2), ae = L(ie), oe = (e) => {
			var t = fp();
			Ba(t, 20, () => _f, (e) => e, (e, t) => {
				let r = /* @__PURE__ */ at(() => U(h).filter((e) => e.status === t));
				var i = dp(), a = L(i), o = L(a), s = R(o, !0), c = R(z(o));
				N(a);
				var l = z(a, 2);
				Ba(l, 21, () => U(r), (e) => e.id, (e, t) => {
					n(e, () => U(t));
				}, (e) => {
					G(e, up());
				}), N(l), N(i), B(() => {
					K(s, t), K(c, `${U(r).length ?? ""} 项`);
				}), G(e, i);
			}), N(t), G(e, t);
		};
		xa(ae, (e) => {
			U(s) === "status" && !t.searchResults && e(oe);
		}), N(ie);
		var T = z(ie, 2);
		let E;
		var se = L(T), ce = (e) => {
			var n = Mp(), r = bn(n), a = z(L(r), 4);
			Ba(a, 21, () => i, (e) => e.id, (e, n) => {
				let r = /* @__PURE__ */ at(() => t.tasks.filter((e) => v(e, U(n))));
				var i = Cp(), a = L(i), o = L(a), s = L(o);
				qa(s, () => U(n).icon, (e, t) => {
					t(e, {
						class: "pw-quadrant-icon",
						"aria-hidden": "true"
					});
				});
				var u = z(s, 2), d = R(u, !0), f = R(z(u, 2), !0);
				N(o);
				var p = z(o, 2), m = R(p, !0), h = z(p, 2);
				op(L(h), { get quadrant() {
					return U(n).id;
				} }), N(h);
				var g = z(h, 2), _ = (e) => {
					var t = pp(), n = R(t);
					B(() => K(n, `${U(r).length ?? ""} 项`)), G(e, t);
				};
				xa(g, (e) => {
					U(l) && e(_);
				}), N(a);
				var b = z(a, 2), S = (e) => {
					var i = bp(), a = bn(i);
					Ba(a, 21, () => U(r), (e) => e.id, (e, r) => {
						let i = /* @__PURE__ */ at(() => t.projects.find((e) => e.id === U(r).project));
						var a = gp();
						let o;
						var s = L(a), l = L(s);
						go(l), N(s);
						var u = z(s, 2), d = L(u), f = R(d, !0), p = z(d, 2), m = (e) => {
							var t = mp(), n = R(t, !0);
							B(() => K(n, U(r).tags?.[0] ?? U(i)?.name)), G(e, t);
						};
						xa(p, (e) => {
							(U(r).tags?.length || U(i)) && e(m);
						});
						var h = z(p, 2), g = (e) => {
							var t = hp(), n = L(t);
							ls(n, {
								size: 14,
								"aria-hidden": "true"
							});
							var i = z(n, 1, !0);
							N(t), B((e) => {
								q(t, "datetime", U(r).dueDate), q(t, "title", U(r).dueDate), K(i, e);
							}, [() => c.format(/* @__PURE__ */ new Date(U(r).dueDate + "T12:00"))]), G(e, t);
						};
						xa(h, (e) => {
							U(r).dueDate && e(g);
						}), ep(z(h, 2), {
							size: 16,
							"aria-hidden": "true"
						}), N(u), N(a), B(() => {
							q(a, "id", "pw-item-" + U(r).id), o = Xa(a, 1, "", null, o, { completed: U(r).status === "已完成" }), vo(l, U(r).status === "已完成"), q(l, "aria-label", (U(r).status === "已完成" ? "取消完成 " : "完成 ") + U(r).title), q(u, "aria-label", "查看任务 " + U(r).title), K(f, U(r).title);
						}), $i("change", l, () => ee(U(r))), $i("click", u, ({ currentTarget: e }) => x(U(r), U(n), e)), G(e, a);
					}, (e) => {
						var t = yp(), r = L(t), i = (e) => {
							op(e, { get quadrant() {
								return U(n).id;
							} });
						}, a = (e) => {
							Zf(e, {
								size: 34,
								"aria-hidden": "true"
							});
						};
						xa(r, (e) => {
							U(n).id === "urgent" ? e(i) : e(a, -1);
						});
						var o = z(r, 4), s = (e) => {
							G(e, _p());
						};
						xa(o, (e) => {
							U(n).id === "first" && e(s);
						});
						var c = z(o, 2), l = (e) => {
							G(e, vp());
						};
						xa(c, (e) => {
							U(n).id === "urgent" && e(l);
						}), N(t), G(e, t);
					}), N(a);
					var o = z(a, 2), s = L(o);
					As(L(s), {
						size: 16,
						"aria-hidden": "true"
					}), P(), N(s), N(o), B(() => {
						q(a, "id", "pw-quadrant-tasks-" + U(n).id), q(s, "aria-label", "添加任务到" + U(n).title);
					}), $i("click", s, ({ currentTarget: e }) => t.createTask(U(n), e)), G(e, i);
				}, C = (e) => {
					var t = Sp(), i = bn(t);
					Ba(i, 21, () => U(r).slice(-3), (e) => e.id, (e, t) => {
						var r = xp(), i = L(r), a = R(i, !0);
						N(r), B(() => {
							q(r, "id", "pw-item-" + U(t).id), K(a, U(t).title);
						}), $i("click", i, ({ currentTarget: e }) => x(U(t), U(n), e)), G(e, r);
					}), N(i);
					var a = z(i, 2), o = L(a), s = R(o), c = z(o, 2);
					Gf(z(L(c)), {
						size: 14,
						"aria-hidden": "true"
					}), N(c), N(a), B(() => {
						q(i, "aria-label", U(n).title + "近期任务"), K(s, `${U(r).length ?? ""} 项任务`), q(c, "id", "pw-view-all-" + U(n).id), q(c, "aria-label", "查看全部" + U(n).title + "的任务");
					}), $i("click", c, () => y(U(n).id)), G(e, t);
				};
				xa(b, (e) => {
					U(l) ? e(S) : e(C, -1);
				}), N(i), B(() => {
					q(i, "data-quadrant", U(n).id), q(i, "aria-labelledby", "pw-quadrant-" + U(n).id), q(u, "id", "pw-quadrant-" + U(n).id), K(d, U(n).title), K(f, U(n).label), K(m, U(n).detail);
				}), G(e, i);
			}), N(a), N(r);
			var o = z(r, 2), s = (e) => {
				var t = wp(), n = L(t);
				Jf(L(n), {
					size: 17,
					"aria-hidden": "true"
				}), P(), N(n);
				var r = z(n, 2);
				fs(L(r), {
					size: 15,
					"aria-hidden": "true"
				}), P(), N(r), N(t), $i("click", r, b), G(e, t);
			};
			xa(o, (e) => {
				U(l) && e(s);
			});
			var f = z(o, 2), h = L(f), g = (e) => {
				var n = jp(), r = L(n), a = R(r, !0), o = z(r, 2), s = R(o), c = z(o, 2), l = (e) => {
					var t = Tp(), n = R(t, !0);
					B(() => K(n, U(d).description)), G(e, t);
				};
				xa(c, (e) => {
					U(d).description && e(l);
				});
				var f = z(c, 2), h = (e) => {
					var t = Dp();
					Ba(t, 20, () => U(d).tags, (e) => e, (e, t) => {
						var n = Ep(), r = R(n, !0);
						B(() => K(r, t)), G(e, n);
					}), N(t), G(e, t);
				};
				xa(f, (e) => {
					U(d).tags?.length && e(h);
				});
				var g = z(f, 2), _ = (e) => {
					var n = kp();
					Ba(z(L(n), 2), 17, () => U(d).subtasks, Ma, (e, n, r) => {
						var i = Op(), a = L(i);
						go(a);
						var o = z(a, 1, !0);
						N(i), B(() => {
							vo(a, U(n).completed), K(o, U(n).title);
						}), $i("change", a, ({ currentTarget: e }) => {
							if (!U(d)?.subtasks) return;
							let n = e.checked;
							t.update(U(d).id, { subtasks: U(d).subtasks.map((e, t) => t === r ? {
								...e,
								completed: n
							} : e) });
						}), G(e, i);
					}), N(n), G(e, n);
				};
				xa(g, (e) => {
					U(d).subtasks?.length && e(_);
				});
				var v = z(g, 2), y = z(L(v));
				go(y), N(v);
				var b = z(v, 2);
				Ba(z(L(b), 2), 17, () => i, (e) => e.id, (e, t) => {
					var n = pa(), r = bn(n), i = (e) => {
						var n = Ap(), r = R(n, !0);
						B(() => K(r, U(t).label)), $i("click", n, () => S(U(t))), G(e, n);
					};
					xa(r, (e) => {
						U(t).id !== U(p).id && e(i);
					}), G(e, n);
				}), N(b);
				var x = z(b, 2);
				N(n), B((e) => {
					K(a, U(d).title), K(s, `${e ?? ""} · ${U(d).status ?? ""}`), _o(y, U(d).dueDate ?? "");
				}, [() => t.projects.find((e) => e.id === U(d)?.project)?.name ?? "无关联项目"]), $i("change", y, ({ currentTarget: e }) => {
					U(d) && (t.update(U(d).id, { dueDate: e.value || void 0 }), I(m, `${U(d).title}的截止日期已更新`));
				}), $i("click", x, () => U(u)?.close()), G(e, n);
			};
			xa(h, (e) => {
				U(d) && U(p) && e(g);
			}), N(f), Oo(f, (e) => I(u, e), () => U(u)), G(e, n);
		};
		xa(se, (e) => {
			U(s) === "matrix" && !t.searchResults && e(ce);
		}), N(T), N(a), B(() => {
			q(ie, "hidden", U(s) !== "status" || !!t.searchResults), q(T, "hidden", U(s) !== "matrix" || !!t.searchResults), E = Xa(T, 1, "", null, E, { expanded: U(l) !== void 0 });
		}), G(e, a);
	}, ie = (e) => {
		var t = Fp(), r = L(t), i = L(r), s = R(i, !0), c = z(i, 2), l = z(L(c)), u = L(l);
		u.value = u.__value = "";
		var d = z(u);
		d.value = d.__value = "pending", Ba(z(d), 16, () => _f, (e) => e, (e, t) => {
			var n = sp(), r = R(n, !0), i = {};
			B(() => {
				K(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), G(e, n);
		}), N(l), Oo(l, (e) => I(o, e), () => U(o)), ro(l), N(c), N(r);
		var f = z(r, 2);
		Ba(f, 21, () => U(h), (e) => e.id, (e, t) => {
			n(e, () => U(t));
		}, (e) => {
			G(e, Pp());
		}), N(f), N(t), B(() => K(s, a() === "pending" ? "待处理任务" : "全部任务")), io(l, a), G(e, t);
	};
	xa(ne, (e) => {
		t.board ? e(re) : e(ie, -1);
	}), B(() => K(te, U(m))), G(e, C), Ze();
}
ea([
	"change",
	"click",
	"keydown"
]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var Rp = {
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
Rp.node;
var zp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bp(e, t) {
	let n = /* @__PURE__ */ Mo(t, zp);
	Go(e, Po(() => n, { get icon() {
		return Rp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var Vp = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
Vp.node;
var Hp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Up(e, t) {
	let n = /* @__PURE__ */ Mo(t, Hp);
	Go(e, Po(() => n, { get icon() {
		return Vp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var Wp = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
Wp.node;
var Gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kp(e, t) {
	let n = /* @__PURE__ */ Mo(t, Gp);
	Go(e, Po(() => n, { get icon() {
		return Wp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/check.svelte
var qp = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
qp.node;
var Jp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yp(e, t) {
	let n = /* @__PURE__ */ Mo(t, Jp);
	Go(e, Po(() => n, { get icon() {
		return qp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var Xp = {
	name: "chevron-down",
	size: 24,
	node: [["path", { d: "m6 9 6 6 6-6" }]]
};
Xp.node;
var Zp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qp(e, t) {
	let n = /* @__PURE__ */ Mo(t, Zp);
	Go(e, Po(() => n, { get icon() {
		return Xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var $p = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
$p.node;
var em = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function tm(e, t) {
	let n = /* @__PURE__ */ Mo(t, em);
	Go(e, Po(() => n, { get icon() {
		return $p;
	} }));
}
// src/TaskCreateForm.svelte
var nm = /* @__PURE__ */ W("<button type=\"button\"> </button>"), rm = /* @__PURE__ */ W("<li><span> </span><button type=\"button\"><!></button></li>"), im = /* @__PURE__ */ W("<ul class=\"pw-task-subtasks\"></ul>"), am = /* @__PURE__ */ W("<option> </option>"), om = /* @__PURE__ */ W("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!>添加任务</h2> <button type=\"button\" class=\"pw-task-drawer-close\" aria-label=\"关闭\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span>任务标题 <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" placeholder=\"请输入任务标题…\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span>任务描述</span> <textarea name=\"description\" placeholder=\"请输入任务描述（可选）…\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend>重要性 &amp; 紧急性</legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!>重要性</span> <div><label><input type=\"radio\" name=\"priority\" value=\"高\"/><span>高</span></label> <label><input type=\"radio\" name=\"priority\" value=\"普通\"/><span>低</span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!>紧急程度</span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span>紧急</span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span>不紧急</span></label></div></div></fieldset> <label class=\"pw-task-field\"><span>截止日期</span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <div class=\"pw-task-field\"><label for=\"pw-task-tag\">任务标签</label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" placeholder=\"添加标签…\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\">任务清单（子任务）</label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" placeholder=\"添加子任务…\" maxlength=\"80\"/><button type=\"button\" aria-label=\"添加子任务\"><!></button></div></div> <details class=\"pw-task-options\"><summary>更多选项 <!></summary> <label class=\"pw-task-field\"><span>关联项目</span><select name=\"project\"><option>无关联项目</option><!></select></label></details></div> <footer><button type=\"button\">取消</button> <button type=\"submit\"><!>保存任务</button></footer></form>");
function sm(e, t) {
	Xe(t, !0);
	let n = [
		"技术",
		"项目",
		"学习",
		"工作",
		"其他"
	], r = /* @__PURE__ */ F(""), i = /* @__PURE__ */ F(""), a = /* @__PURE__ */ F(cn([])), o = /* @__PURE__ */ F(""), s = cn([]), c = /* @__PURE__ */ F("");
	function l(e) {
		let t = e.trim();
		t && !U(a).includes(t) && U(a).push(t), I(o, "");
	}
	function u() {
		let e = U(c).trim();
		e && s.push(e), I(c, "");
	}
	function d(e) {
		if (e.preventDefault(), !U(r).trim()) return;
		l(U(o)), u();
		let n = new FormData(e.currentTarget);
		t.save({
			title: U(r).trim(),
			project: String(n.get("project") ?? ""),
			priority: n.get("priority") === "高" ? "高" : "普通",
			urgent: n.get("urgent") === "yes",
			dueDate: String(n.get("dueDate") ?? "") || void 0,
			description: U(i).trim() || void 0,
			tags: U(a).length ? [...U(a)] : void 0,
			subtasks: s.length ? s.map((e) => ({
				title: e,
				completed: !1
			})) : void 0
		});
	}
	var f = om(), p = L(f), m = L(p);
	Bp(L(m), {
		size: 32,
		"aria-hidden": "true"
	}), P(), N(m);
	var h = z(m, 2);
	Up(L(h), {
		size: 22,
		"aria-hidden": "true"
	}), N(h), N(p);
	var g = z(p, 2), _ = L(g), v = z(L(_), 2);
	go(v), q(v, "maxlength", 200);
	var y = R(z(v, 2));
	N(_);
	var b = z(_, 2), x = z(L(b), 2);
	Ar(x), q(x, "maxlength", 500);
	var S = R(z(x, 2));
	N(b);
	var ee = z(b, 2), C = z(L(ee), 2), w = L(C);
	Kp(L(w), {
		size: 18,
		"aria-hidden": "true"
	}), P(), N(w);
	var te = z(w, 2), ne = L(te), re = L(ne);
	go(re), P(), N(ne);
	var ie = z(ne, 2), ae = L(ie);
	go(ae), P(), N(ie), N(te), N(C);
	var oe = z(C, 2), T = L(oe);
	zf(L(T), {
		size: 18,
		"aria-hidden": "true"
	}), P(), N(T);
	var E = z(T, 2), se = L(E), ce = L(se);
	go(ce), P(), N(se);
	var D = z(se, 2), le = L(D);
	go(le), P(), N(D), N(E), N(oe), N(ee);
	var ue = z(ee, 2), de = z(L(ue));
	ls(L(de), {
		size: 18,
		"aria-hidden": "true"
	}), P(), N(de), N(ue);
	var fe = z(ue, 2), O = z(L(fe), 2), k = L(O);
	tm(k, {
		size: 18,
		"aria-hidden": "true"
	});
	var pe = z(k, 2);
	go(pe), N(O);
	var me = z(O, 2), A = L(me);
	Ba(A, 16, () => n, (e) => e, (e, t) => {
		var n = nm(), r = R(n, !0);
		B((e) => {
			q(n, "aria-pressed", e), K(r, t);
		}, [() => U(a).includes(t)]), $i("click", n, () => {
			U(a).includes(t) ? I(a, U(a).filter((e) => e !== t), !0) : l(t);
		}), G(e, n);
	}), Ba(z(A, 2), 16, () => U(a).filter((e) => !n.includes(e)), (e) => e, (e, t) => {
		var n = nm(), r = R(n);
		B(() => {
			q(n, "aria-label", "移除标签 " + t), K(r, `${t ?? ""} ×`);
		}), $i("click", n, () => I(a, U(a).filter((e) => e !== t), !0)), G(e, n);
	}), N(me), N(fe);
	var he = z(fe, 2), ge = z(L(he), 2), _e = (e) => {
		var t = im();
		Ba(t, 21, () => s, Ma, (e, t, n) => {
			var r = rm(), i = L(r), a = R(i, !0), o = z(i);
			Up(L(o), {
				size: 16,
				"aria-hidden": "true"
			}), N(o), N(r), B(() => {
				K(a, U(t)), q(o, "aria-label", "移除子任务 " + U(t));
			}), $i("click", o, () => s.splice(n, 1)), G(e, r);
		}), N(t), G(e, t);
	};
	xa(ge, (e) => {
		s.length && e(_e);
	});
	var j = z(ge, 2), ve = L(j);
	go(ve);
	var M = z(ve);
	Bp(L(M), {
		size: 18,
		"aria-hidden": "true"
	}), N(M), N(j), N(he);
	var ye = z(he, 2), be = L(ye);
	Qp(z(L(be)), {
		size: 16,
		"aria-hidden": "true"
	}), N(be);
	var xe = z(be, 2), Se = z(L(xe)), Ce = L(Se);
	Ce.value = Ce.__value = "", Ba(z(Ce), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = am(), r = R(n, !0), i = {};
		B(() => {
			K(r, U(t).name), i !== (i = U(t).id) && (n.value = (n.__value = i) ?? "");
		}), G(e, n);
	}), N(Se), N(xe), N(ye), N(g);
	var we = z(g, 2), Te = L(we), Ee = z(Te, 2);
	Yp(L(Ee), {
		size: 18,
		"aria-hidden": "true"
	}), P(), N(Ee), N(we), N(f), B((e) => {
		K(y, `${U(r).length ?? ""}/200`), K(S, `${U(i).length ?? ""}/500`), vo(re, t.defaults?.priority === "高"), vo(ae, t.defaults?.priority !== "高"), vo(ce, t.defaults?.urgent === !0), vo(le, t.defaults?.urgent !== !0), M.disabled = e;
	}, [() => !U(c).trim()]), Qi("submit", f, d), $i("click", h, function(...e) {
		t.close?.apply(this, e);
	}), wo(v, () => U(r), (e) => I(r, e)), wo(x, () => U(i), (e) => I(i, e)), $i("keydown", pe, (e) => {
		e.key === "Enter" && (e.preventDefault(), l(U(o)));
	}), wo(pe, () => U(o), (e) => I(o, e)), $i("keydown", ve, (e) => {
		e.key === "Enter" && (e.preventDefault(), u());
	}), wo(ve, () => U(c), (e) => I(c, e)), $i("click", M, u), $i("click", Te, function(...e) {
		t.close?.apply(this, e);
	}), G(e, f), Ze();
}
ea(["click", "keydown"]);
// src/PersonalWorkbench.svelte
var cm = /* @__PURE__ */ W("<a><!><span> </span></a>"), lm = /* @__PURE__ */ W("<!>新建任务", 1), um = /* @__PURE__ */ W("<div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索任务…\"/></div> <!> <!>", 1), dm = /* @__PURE__ */ W("<li><button><strong> </strong><small> </small></button></li>"), fm = /* @__PURE__ */ W("<li class=\"pw-empty\">没有找到匹配项目。</li>"), pm = /* @__PURE__ */ W("<section class=\"pw-card pw-search-results\" aria-label=\"搜索结果\"><ul class=\"pw-records\"></ul></section>"), mm = /* @__PURE__ */ W("<p> <span>· 示例数据</span></p>"), hm = /* @__PURE__ */ W("<!> ", 1), gm = /* @__PURE__ */ W("<header class=\"pw-top\"><div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索任务、项目和资料\"/></div> <!></header> <div class=\"pw-heading\"><div><h1 tabindex=\"-1\"> </h1><!></div> <!></div>", 1), _m = /* @__PURE__ */ W("<h1 class=\"sr-only\" tabindex=\"-1\">任务看板</h1>"), vm = /* @__PURE__ */ W("<p class=\"pw-feedback\" role=\"status\"> </p>"), ym = /* @__PURE__ */ W("<p role=\"status\" class=\"pw-muted\">浏览器存储不可用，刷新后会恢复演示数据。</p>"), bm = /* @__PURE__ */ W("<section tabindex=\"-1\" class=\"pw-card\"><h2> </h2><p class=\"pw-muted\"> </p><div class=\"pw-card-head\"><span> </span><strong> </strong></div><progress max=\"100\"></progress></section>"), xm = /* @__PURE__ */ W("<div class=\"pw-projects\"></div>"), Sm = /* @__PURE__ */ W("<li tabindex=\"-1\"><time> </time><span> </span></li>"), Cm = /* @__PURE__ */ W("<li>暂无日程。</li>"), wm = /* @__PURE__ */ W("<section class=\"pw-card\"><h2>日程时间线</h2><ol class=\"pw-timeline pw-schedule\"></ol></section>"), Tm = /* @__PURE__ */ W("<p> </p>"), Em = /* @__PURE__ */ W("<li tabindex=\"-1\"><strong> </strong><!></li>"), Dm = /* @__PURE__ */ W("<li class=\"pw-empty\"> </li>"), Om = /* @__PURE__ */ W("<section class=\"pw-card\"><h2> </h2><ul class=\"pw-records\"></ul></section>"), km = /* @__PURE__ */ W("<form class=\"pw-card pw-form\"><h2>显示偏好</h2> <label>显示名称<input name=\"displayName\" required=\"\" maxlength=\"24\" pattern=\".*\\S.*\"/></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"compact\"/> 紧凑布局</label> <!></form>"), Am = /* @__PURE__ */ W("<label>日期<input name=\"date\" type=\"date\" required=\"\"/></label> <label>时间<input name=\"time\" type=\"time\" required=\"\"/></label>", 1), jm = /* @__PURE__ */ W("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label>"), Mm = /* @__PURE__ */ W("<div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><span><!></span>个人工作台</a> <button class=\"pw-menu\" type=\"button\" aria-label=\"工作台菜单\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> 菜单</button> <nav class=\"pw-nav pw-nav-desktop\" aria-label=\"工作台菜单\"><!></nav></aside> <main class=\"pw-main\"><!> <!> <!> <!></main></div> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\">工作台菜单</h2><button type=\"button\">关闭</button></div> <nav class=\"pw-nav\" aria-label=\"工作台菜单\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" required=\"\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <div class=\"pw-actions\"><!><!></div></form></dialog>", 1);
function Nm(e, t) {
	Xe(t, !0);
	let n = (e) => {
		var t = pa();
		Ba(bn(t), 17, () => a, (e) => e.id, (e, t) => {
			var n = cm(), r = L(n);
			qa(r, () => U(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = R(z(r), !0);
			N(n), B(() => {
				q(n, "href", "#" + U(t).id), q(n, "aria-current", U(m) === U(t).id ? "location" : void 0), K(i, U(t).name);
			}), $i("click", n, (e) => de(e, U(t).id)), G(e, n);
		}), G(e, t);
	}, r = (e) => {
		var t = um(), n = bn(t), r = L(n);
		ws(r, {
			size: 17,
			"aria-hidden": "true"
		});
		var i = z(r);
		go(i), N(n);
		var a = z(n, 2);
		gf(a, {}), ff(z(a, 2), {
			onclick: () => fe("tasks"),
			children: (e, t) => {
				var n = lm();
				As(bn(n), {
					size: 16,
					"aria-hidden": "true"
				}), P(), G(e, n);
			},
			$$slots: { default: !0 }
		}), wo(i, () => U(C), (e) => I(C, e)), G(e, t);
	}, i = (e) => {
		var t = pm(), n = L(t);
		Ba(n, 21, () => U(te), (e) => e.panel + e.id, (e, t) => {
			var n = dm(), r = L(n), i = L(r), o = R(i, !0), s = R(z(i));
			N(r), N(n), B((e) => {
				K(o, U(t).label), K(s, `${e ?? ""} · ${U(t).detail ?? ""}`);
			}, [() => a.find((e) => e.id === U(t).panel)?.name]), $i("click", r, () => ue(U(t).panel, { itemId: U(t).id })), G(e, n);
		}, (e) => {
			G(e, fm());
		}), N(n), N(t), G(e, t);
	}, a = [
		{
			id: "today",
			name: "今日工作台",
			icon: Jo
		},
		{
			id: "tasks",
			name: "任务清单",
			icon: Zo
		},
		{
			id: "board",
			name: "任务看板",
			icon: es
		},
		{
			id: "projects",
			name: "项目看板",
			icon: rs
		},
		{
			id: "files",
			name: "资料档案",
			icon: os
		},
		{
			id: "schedule",
			name: "日程安排",
			icon: ls
		},
		{
			id: "reviews",
			name: "复盘中心",
			icon: fs
		},
		{
			id: "notes",
			name: "工作纪要",
			icon: hs
		},
		{
			id: "people",
			name: "团队协同",
			icon: vs
		},
		{
			id: "settings",
			name: "系统设置",
			icon: xs
		}
	], o = {
		tasks: "新建任务",
		projects: "新建项目",
		files: "登记资料",
		schedule: "添加日程",
		reviews: "发起复盘",
		notes: "新增纪要",
		people: "添加成员"
	}, s = {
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
	function c() {
		return a.find((e) => "#" + e.id === location.hash.split("?")[0])?.id ?? "today";
	}
	let l = "#tasks?status=pending", u = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full" }), d = /* @__PURE__ */ F(cn(yf())), f = /* @__PURE__ */ at(() => u.format(/* @__PURE__ */ new Date(U(d) + "T12:00"))), p = cn(xf()), m = /* @__PURE__ */ F(cn(c())), h = /* @__PURE__ */ F(cn(location.hash === l ? "pending" : "")), g = /* @__PURE__ */ at(() => p.schedule.filter((e) => e.date === U(d))), _ = /* @__PURE__ */ at(() => a.find((e) => e.id === U(m))), v = /* @__PURE__ */ at(() => U(m) === "today" || U(m) === "board" ? "tasks" : U(m) in o ? U(m) : null), y = /* @__PURE__ */ at(() => U(m) in s ? U(m) : null), b = /* @__PURE__ */ F(void 0), x, S, ee = /* @__PURE__ */ F(!1), C = /* @__PURE__ */ F(""), w = /* @__PURE__ */ at(() => U(C).trim().toLowerCase()), te = /* @__PURE__ */ at(() => U(w) ? [
		...p.tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: e.status
		})),
		...p.projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...p.schedule.map((e) => ({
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
		].flatMap((e) => p[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(U(w))) : []), ne, re, ie, ae = /* @__PURE__ */ F(void 0), oe = /* @__PURE__ */ F(0), T = /* @__PURE__ */ F("projects"), E = /* @__PURE__ */ F(""), se = /* @__PURE__ */ F(!0);
	cr(() => {
		try {
			localStorage.setItem(vf, JSON.stringify(p));
		} catch {
			I(se, !1);
		}
	}), cr(() => {
		let e = window.setInterval(ce, 6e4);
		return () => window.clearInterval(e);
	});
	function ce() {
		I(d, yf(), !0);
	}
	function D() {
		x.open && !S.getClientRects().length && (x.close(), U(b)?.focus());
	}
	function le() {
		I(m, c(), !0), I(h, location.hash === l ? "pending" : "", !0), x.open && x.close(), I(C, ""), I(E, "");
	}
	async function ue(e, { create: t = !1, itemId: n, pending: r = !1 } = {}) {
		let i = r ? l : "#" + e;
		i !== location.hash && (e !== "today" || location.hash) && history.pushState(null, "", i), le(), await ji(), ((n ? document.getElementById(`pw-item-${n}`) : null) ?? U(b))?.focus(), t && U(v) && await fe(U(v));
	}
	function de(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), ue(t));
	}
	async function fe(e, t) {
		if (e === "tasks") {
			ie = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, I(ae, t, !0), rn(oe), await ji(), re.showModal(), re.querySelector("input[name=title]")?.focus();
			return;
		}
		I(T, e, !0), await ji();
		let n = ne.querySelector("form");
		n?.reset();
		let r = n?.querySelector("input[name=date]");
		r && (r.value = yf()), ne.showModal();
	}
	function O(e) {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = String(t.get("title") ?? "").trim(), r = String(t.get("detail") ?? "").trim();
		if (!n) return;
		let i = crypto.randomUUID();
		U(T) === "projects" ? p.projects.push({
			id: i,
			name: n,
			detail: r
		}) : U(T) === "schedule" ? (p.schedule.push({
			id: i,
			date: String(t.get("date")),
			time: String(t.get("time")),
			title: n
		}), p.schedule.sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time))) : p[U(T)].push({
			id: i,
			title: n,
			detail: r
		}), ne.close(), I(E, "已保存：" + n);
	}
	function k(e) {
		p.tasks.push({
			...e,
			id: crypto.randomUUID(),
			status: "待办"
		}), re.close(), I(E, "已保存：" + e.title);
	}
	function pe(e, t) {
		let n = p.tasks.find((t) => t.id === e);
		n && Object.assign(n, t);
	}
	var me = Mm();
	Qi("popstate", dn, le), Qi("hashchange", dn, le), Qi("focus", dn, ce), Qi("resize", dn, D);
	var A = bn(me);
	let he;
	var ge = L(A), _e = L(ge), j = L(_e);
	Jo(L(j), {
		size: 19,
		"aria-hidden": "true"
	}), N(j), P(), N(_e);
	var ve = z(_e, 2);
	Ds(L(ve), {
		size: 20,
		"aria-hidden": "true"
	}), P(), N(ve), Oo(ve, (e) => S = e, () => S);
	var M = z(ve, 2), ye = L(M), be = (e) => {
		var t = pa();
		Ba(bn(t), 17, () => [
			a[2],
			a[1],
			a[5],
			a[9]
		], (e) => e.id, (e, t) => {
			var n = cm(), r = L(n);
			qa(r, () => U(t).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			});
			var i = R(z(r), !0);
			N(n), B(() => {
				q(n, "href", "#" + U(t).id), q(n, "aria-current", U(m) === U(t).id ? "location" : void 0), K(i, U(t).id === "tasks" ? "我的任务" : U(t).id === "schedule" ? "日历视图" : U(t).id === "settings" ? "设置" : U(t).name);
			}), $i("click", n, (e) => de(e, U(t).id)), G(e, n);
		}), G(e, t);
	}, xe = (e) => {
		n(e);
	};
	xa(ye, (e) => {
		U(m) === "board" ? e(be) : e(xe, -1);
	}), N(M), N(ge);
	var Se = z(ge, 2), Ce = L(Se), we = (e) => {
		var t = gm(), n = bn(t), r = L(n), i = L(r);
		ws(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = z(i);
		go(a), N(r), gf(z(r, 2), {}), N(n);
		var s = z(n, 2), c = L(s), l = L(c), u = R(l, !0);
		Oo(l, (e) => I(b, e), () => U(b));
		var d = z(l), h = (e) => {
			var t = mm(), n = L(t);
			P(), N(t), B(() => K(n, `${p.name ?? ""} · ${U(f) ?? ""} `)), G(e, t);
		};
		xa(d, (e) => {
			U(m) === "today" && !U(w) && e(h);
		}), N(c);
		var g = z(c, 2), y = (e) => {
			ff(e, {
				variant: "outline",
				onclick: () => I(C, ""),
				children: (e, t) => {
					P(), G(e, fa("返回当前面板"));
				},
				$$slots: { default: !0 }
			});
		}, x = (e) => {
			ff(e, {
				onclick: () => {
					U(v) && fe(U(v));
				},
				children: (e, t) => {
					var n = hm(), r = bn(n);
					As(r, {
						size: 16,
						"aria-hidden": "true"
					});
					var i = z(r, 1, !0);
					B(() => K(i, o[U(v)])), G(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		xa(g, (e) => {
			U(w) ? e(y) : U(v) && e(x, 1);
		}), N(s), B(() => K(u, U(w) ? "搜索结果" : U(_).name)), wo(a, () => U(C), (e) => I(C, e)), G(e, t);
	}, Te = (e) => {
		var t = _m();
		Oo(t, (e) => I(b, e), () => U(b)), G(e, t);
	};
	xa(Ce, (e) => {
		U(m) === "board" ? e(Te, -1) : e(we);
	});
	var Ee = z(Ce, 2), De = (e) => {
		var t = vm(), n = R(t, !0);
		B(() => K(n, U(E))), G(e, t);
	};
	xa(Ee, (e) => {
		U(E) && e(De);
	});
	var Oe = z(Ee, 2), ke = (e) => {
		G(e, ym());
	};
	xa(Oe, (e) => {
		U(se) || e(ke);
	});
	var Ae = z(Oe, 2), je = (e) => {
		{
			let t = /* @__PURE__ */ at(() => U(m) === "board"), n = /* @__PURE__ */ at(() => U(w) ? i : void 0);
			Lp(e, {
				get tasks() {
					return p.tasks;
				},
				get projects() {
					return p.projects;
				},
				get board() {
					return U(t);
				},
				update: pe,
				get toolbar() {
					return r;
				},
				get searchResults() {
					return U(n);
				},
				createTask: (e, t) => {
					t.focus({ preventScroll: !0 }), fe("tasks", e);
				},
				get filter() {
					return U(h);
				},
				set filter(e) {
					I(h, e, !0);
				}
			});
		}
	}, Me = (e) => {
		i(e);
	}, Ne = (e) => {
		Af(e, {
			get data() {
				return p;
			},
			get today() {
				return U(g);
			},
			open: ue
		});
	}, Pe = (e) => {
		var t = xm();
		Ba(t, 21, () => p.projects, (e) => e.id, (e, t) => {
			let n = /* @__PURE__ */ at(() => Sf(p.tasks, U(t).id));
			var r = bm(), i = L(r), a = R(i, !0), o = z(i), s = R(o, !0), c = z(o), l = L(c), u = R(l), d = R(z(l));
			N(c);
			var f = z(c);
			N(r), B(() => {
				q(r, "id", "pw-item-" + U(t).id), K(a, U(t).name), K(s, U(t).detail), K(u, `${U(n).complete ?? ""} / ${U(n).total ?? ""} 项任务`), K(d, `${U(n).percent ?? ""}%`), _o(f, U(n).percent), q(f, "aria-label", U(t).name);
			}), G(e, r);
		}), N(t), G(e, t);
	}, Fe = (e) => {
		var t = wm(), n = z(L(t));
		Ba(n, 21, () => p.schedule, (e) => e.id, (e, t) => {
			var n = Sm(), r = L(n), i = R(r), a = R(z(r), !0);
			N(n), B(() => {
				q(n, "id", "pw-item-" + U(t).id), q(r, "datetime", U(t).date + "T" + U(t).time), K(i, `${U(t).date ?? ""} ${U(t).time ?? ""}`), K(a, U(t).title);
			}), G(e, n);
		}, (e) => {
			G(e, Cm());
		}), N(n), N(t), G(e, t);
	}, Ie = (e) => {
		var t = Om(), n = L(t), r = R(n, !0), i = z(n);
		Ba(i, 21, () => p[U(y)], (e) => e.id, (e, t) => {
			var n = Em(), r = L(n), i = R(r, !0), a = z(r), o = (e) => {
				var n = Tm(), r = R(n, !0);
				B(() => K(r, U(t).detail)), G(e, n);
			};
			xa(a, (e) => {
				U(t).detail && e(o);
			}), N(n), B(() => {
				q(n, "id", "pw-item-" + U(t).id), K(i, U(t).title);
			}), G(e, n);
		}, (e) => {
			var t = Dm(), n = R(t, !0);
			B(() => K(n, s[U(y)].empty)), G(e, t);
		}), N(i), N(t), B(() => K(r, s[U(y)].heading)), G(e, t);
	}, Le = (e) => {
		var t = km(), n = z(L(t), 2), r = z(L(n));
		go(r), N(n);
		var i = z(n, 2), a = L(i);
		go(a), P(), N(i), ff(z(i, 2), {
			type: "submit",
			children: (e, t) => {
				P(), G(e, fa("保存设置"));
			},
			$$slots: { default: !0 }
		}), N(t), B(() => {
			_o(r, p.name), vo(a, p.compact);
		}), Qi("submit", t, (e) => {
			e.preventDefault();
			let t = new FormData(e.currentTarget);
			p.name = String(t.get("displayName")).trim(), p.compact = t.has("compact"), I(E, "设置已保存");
		}), G(e, t);
	};
	xa(Ae, (e) => {
		U(m) === "board" || U(m) === "tasks" && !U(w) ? e(je) : U(w) ? e(Me, 1) : U(m) === "today" ? e(Ne, 2) : U(m) === "projects" ? e(Pe, 3) : U(m) === "schedule" ? e(Fe, 4) : U(y) ? e(Ie, 5) : e(Le, -1);
	}), N(Se), N(A);
	var Re = z(A, 2), ze = L(Re), Be = z(L(ze));
	N(ze);
	var Ve = z(ze, 2);
	n(L(Ve)), N(Ve), N(Re), Oo(Re, (e) => x = e, () => x);
	var He = z(Re, 2);
	Ca(L(He), () => U(oe), (e) => {
		sm(e, {
			get projects() {
				return p.projects;
			},
			get defaults() {
				return U(ae);
			},
			close: () => re.close(),
			save: k
		});
	}), N(He), Oo(He, (e) => re = e, () => re);
	var Ue = z(He, 2), We = L(Ue), Ge = L(We), Ke = R(Ge, !0), qe = z(Ge, 2), Je = L(qe, !0);
	P(), N(qe);
	var Ye = z(qe, 2), Qe = (e) => {
		var t = Am();
		P(2), G(e, t);
	}, $e = (e) => {
		var t = jm(), n = L(t, !0);
		P(), N(t), B(() => K(n, U(T) === "projects" ? "项目说明" : s[U(T)].detail)), G(e, t);
	};
	xa(Ye, (e) => {
		U(T) === "schedule" ? e(Qe) : e($e, -1);
	});
	var et = z(Ye, 2), tt = L(et);
	ff(tt, {
		variant: "outline",
		onclick: () => ne.close(),
		children: (e, t) => {
			P(), G(e, fa("取消"));
		},
		$$slots: { default: !0 }
	}), ff(z(tt), {
		type: "submit",
		children: (e, t) => {
			P(), G(e, fa("保存"));
		},
		$$slots: { default: !0 }
	}), N(et), N(We), N(Ue), Oo(Ue, (e) => ne = e, () => ne), B(() => {
		he = Xa(A, 1, "pw-shell", null, he, {
			compact: p.compact,
			"board-shell": U(m) === "board"
		}), q(ve, "aria-expanded", U(ee)), K(Ke, o[U(T)]), K(Je, U(T) === "people" ? "姓名" : "名称");
	}), $i("click", _e, (e) => de(e, "today")), $i("click", ve, () => {
		x.showModal(), I(ee, !0);
	}), Qi("close", Re, () => I(ee, !1)), $i("click", Be, () => x.close()), Qi("close", He, () => ie?.focus({ preventScroll: !0 })), Qi("submit", We, O), G(e, me), Ze();
}
ea(["click"]);
// src/main.ts
var Pm = document.querySelector("#personal-workbench");
Pm && (Pm.replaceChildren(), ga(Nm, { target: Pm }));
