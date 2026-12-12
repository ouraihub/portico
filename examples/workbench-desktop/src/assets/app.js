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
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, x = 8192, S = 16384, C = 32768, w = 1 << 25, T = 65536, ee = 1 << 19, te = 1 << 20, ne = 1 << 25, E = 1 << 21, D = 1 << 22, re = 1 << 23, O = 1 << 26, ie = Symbol("$state"), ae = Symbol("component"), oe = Symbol("legacy props"), k = Symbol("attributes"), se = Symbol("class"), ce = Symbol("style"), le = Symbol("text"), ue = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var A = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), j = {}, de = Symbol("uninitialized"), fe = "http://www.w3.org/2000/svg";
function M() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function pe(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function me() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function he() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/hydration.js
var N = !1;
function ge(e) {
	N = e;
}
var P;
function _e(e) {
	if (e === null) throw pe(), j;
	return P = e;
}
function ve() {
	return _e(/* @__PURE__ */ bn(P));
}
function F(e) {
	if (N) {
		if (/* @__PURE__ */ bn(P) !== null) throw pe(), j;
		P = e;
	}
}
function ye(e = 1) {
	if (N) {
		for (var t = e, n = P; t--;) n = /* @__PURE__ */ bn(n);
		P = n;
	}
}
function be(e = !0) {
	for (var t = 0, n = P;;) {
		if (An(n) === 8) {
			var r = Bn(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ bn(n);
		e && Ln(n), n = i;
	}
}
function xe(e) {
	if (!e || An(e) !== 8) throw pe(), j;
	return Bn(e) ?? "";
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/equality.js
function Se(e) {
	return e === this.v;
}
function Ce(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function we(e) {
	return !Ce(e, this.v);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/errors.js
function Te(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ee(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function De(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function Oe() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ke(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Ae() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function je() {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
function Me(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Ne() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Pe() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Fe() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ie() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/index.js
var Le = !1;
function Re() {
	Le = !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var ze = [];
function Be() {
	var e = ze;
	ze = [], p(e);
}
function Ve(e) {
	if (ze.length === 0 && !Et) {
		var t = ze;
		queueMicrotask(() => {
			t === ze && Be();
		});
	}
	ze.push(e);
}
function He() {
	for (; ze.length > 0;) Be();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/status.js
var Ue = ~(y | b | v);
function We(e, t) {
	e.f = e.f & Ue | t;
}
function Ge(e) {
	e.f & 512 || e.edges === null ? We(e, v) : We(e, b);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/context.js
function Ke(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function qe(e, t) {
	return e === null && Te(t), e.c ??= new Map(Ke(e) || void 0);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/context.js
var Je = null;
function Ye(e) {
	Je = e;
}
function Xe(e) {
	return qe(Je, "getContext").get(e);
}
function Ze(e, t = !1, n) {
	Je = {
		p: Je,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: Wr,
		l: Le && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function Qe(e) {
	var t = Je, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) ur(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Je = t.p, $e(e);
}
function $e(e = {}) {
	return i(e, ae, { value: !0 }), e;
}
function et() {
	return !Le || Je !== null && Je.l === null;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var tt = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function nt(e, t, n, r) {
	r(t.map(et() ? it : ot));
}
function rt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function it(e) {
	var t = 2 | y;
	return Wr !== null && (Wr.f |= ee), {
		ctx: Je,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Se,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: de,
		wv: 0,
		parent: Wr,
		ac: null
	};
}
var at = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function I(e) {
	let t = /* @__PURE__ */ it(e);
	return qr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ot(e) {
	let t = /* @__PURE__ */ it(e);
	return t.equals = we, t;
}
function st(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Sr(t[n]);
	}
}
function ct(e) {
	var t = Wr, n = e.parent;
	if (!Lr && n !== null && e.v !== de && n.f & 24576) return M(), Ge(e), e.v;
	Gr(n);
	try {
		return st(e), xi(e);
	} finally {
		Gr(t);
	}
}
function lt(e) {
	var t = e;
	if (hi(t)) {
		var n = Ct?.records, r = n?.get(t);
		r !== void 0 && fi(r.deps, r.dv) ? (n.delete(t), Oi(t, r)) : ct(t);
	}
}
function ut(e) {
	var t = St, n = t.get(e);
	if (n !== void 0 || ii !== null && !(e.f & 512) && (n = ci(e), n !== void 0)) return n;
	var r = ai, i = Ct, a = xt.get(e), o = a ?? e, s = a === void 0 ? (e.f & O) !== 0 : a.assigned, c = i.get_record(e);
	return s && !pi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && fi(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && fi(e.deps, e.dv) ? n = e : (ct(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : ii !== null && li(e, n, r), n;
}
function dt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Ni(t), br(t));
}
function ft(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Pi(t);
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
			let e = Array.from(this.merge_requests, rt).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
				a ? r.f ^= v : i & 4 ? t.push(r) : hi(r) && Pi(r);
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
			r !== 0 && (this.#y(n, n.dv === null ? b : r), We(n, v));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Ut(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === de && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & re) !== 0,
			assigned: (e.f & O) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Lr ? bt(e) : a !== void 0 && (_t?.reverted_values.set(e, a), _t?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ui(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & D) !== 0
		};
		this.current.set(e, s), Lt && (Rt ??= /* @__PURE__ */ new Set()).add(e), xt?.set(e, s), n && oi(), St?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Wt(e, s), n || (At = null, jt = 0, this.mark(e, y, i), At = null, fr && qt.size > 0 && Jt === 0 && tn());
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
		for (let e of this.async_deriveds.values()) e.reject(at);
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
		Bi(() => {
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
			gt === null && !Et && Ve(() => {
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
			var i = et(), a = r.length;
			if (jt += a, jt > 1e5 && At === null && (At = /* @__PURE__ */ new Set()), At !== null) {
				if (At.has(e)) return;
				At.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== Wr) {
					var l = (c & y) === 0;
					if (fr && c & 131072) this.is_fork || (l && We(s, t), qt.add(s));
					else if (c & 2) {
						l && We(s, t);
						var u = s;
						St?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && zt !== null && (We(d, t), zt.add(d)), n === null ? this.schedule(d, t) : (We(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (wt = e, Ct !== null && Ct !== this && e !== Vr) this.#y(e, e.f & 2097152 ? t : b);
		else {
			if (gt !== this && Vr === null) {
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
		e.f & 2048 || We(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && vi(i) && !vi(r);
				if (e && !n && (Oi(r, i), r.f & 4194304)) for (let e = pt; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(at);
				Ai(r);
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
			if (He(), ht === null) return r;
			ht.flush();
		}
	} finally {
		Et = t, Ct = n;
	}
}
function It() {
	try {
		Ae();
	} catch (e) {
		rr(e, wt);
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
		if (!(i.f & 24576) && !ht?.is_skipped(i) && !Vt(i) && hi(i)) {
			zt = /* @__PURE__ */ new Set();
			var a = $r;
			if (Pi(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && wr(i), zt?.size > 0) {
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
							n.f & 24576 || ht?.is_skipped(n) || Pi(n);
						}
					}
				} finally {
					Bt = s, zt?.clear(), _t = o;
				}
			}
			if ($r !== a && ht !== null && Rt !== null) for (let e of Rt) {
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
	oi(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | re : e.f & ~re, e.f & 2 && (e.f |= O, Ge(e));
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
		We(e, v);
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
		equals: Se,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function L(e, t) {
	let n = Yt(e, t);
	return qr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Xt(e, t = !1, n = !0) {
	let r = Yt(e);
	return t || (r.equals = we), Le && n && Je !== null && Je.l !== null && (Je.l.s ??= []).push(r), r;
}
function Zt(e) {
	Vr !== null && (!Hr || Vr.f & 131072) && et() && Vr.f & 4325394 && (Kr === null || !Kr.has(e)) && Fe();
}
function R(e, t, n = !1) {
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
		(e.f & 67110914) == 2050 && ct(e), a.capture(e, t, r, !1, n), et() && Wr !== null && Wr.f & 1024 && !(Wr.f & 96) && (Zr === null ? Qr([e]) : Zr.push(e));
	} else Lr && bt(e);
	return t;
}
function tn() {
	Gt(nn);
}
function nn() {
	for (let e of qt) {
		e.f & 1024 && We(e, b);
		let t;
		try {
			t = hi(e);
		} catch {
			t = !0;
		}
		t && Pi(e);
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
	return ((Lr && e.wv <= Rr ? _t?.reverted_values.get(e) : void 0) ?? xt?.get(e) ?? e).v;
}
function cn(t) {
	if (typeof t != "object" || !t || ie in t || ae in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ L(0), u = null, d = ti, f = (e) => {
		if (ti === d) return e();
		var t = Vr, n = ti;
		Ur(null), ni(d);
		var r = e();
		return Ur(t), ni(n), r;
	};
	i && r.set("length", /* @__PURE__ */ L(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : de, n = /* @__PURE__ */ L(e, u);
		try {
			n.v = cn(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Ne(), Zt(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ L(n.value, u);
				return r.set(t, e), e;
			}) : Qt(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			Zt(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (Qt(n, de), an(o)), !0;
		},
		get(e, n, i) {
			if (n === ie) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ L(cn(s ? e[n] : de), u)), r.set(n, o)), o !== void 0) {
				var c = U(o);
				return c === de ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = U(i);
				if (a === de) return;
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
			if (t === ie) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (Wr !== null || Vr !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ L(i ? cn(e[t]) : de, u)), r.set(t, n)), U(n) !== de) : i;
		},
		set(e, t, n, s) {
			Zt(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < on(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && Qt(d, de);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), Qt(c, cn(n)), r.set(t, c));
			else {
				l = on(c) !== de;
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
				return t === void 0 || sn(t) !== de;
			});
			for (var [n, i] of r) sn(i) !== de && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Pe();
		}
	});
}
function ln(e) {
	try {
		if (typeof e == "object" && e && ie in e) return e[ie];
	} catch {}
	return e;
}
function un(e, t) {
	return Object.is(ln(e), ln(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var dn, fn, pn = je, mn = je;
function hn() {
	if (dn === void 0) {
		dn = window, fn = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		pn = a(t, "firstChild").get, mn = a(t, "nextSibling").get, u(e) && (e[se] = void 0, e[k] = null, e[ce] = void 0, e.__e = void 0), u(n) && (n[le] = void 0);
	}
}
function gn(e) {
	return document.createTextNode(e);
}
function _n() {
	return document.createTextNode("");
}
function vn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function yn(e) {
	return pn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function bn(e) {
	return mn.call(e);
}
function z(e, t) {
	if (!N) return /* @__PURE__ */ yn(e);
	var n = /* @__PURE__ */ yn(P);
	if (n === null) n = Pn(P, _n());
	else if (t && An(n) !== 3) {
		var r = _n();
		return Fn(n, r), _e(r), r;
	}
	return t && On(n), _e(n), n;
}
function xn(e, t = !1) {
	if (!N) {
		var n = /* @__PURE__ */ yn(e);
		return kn(n) && Bn(n) === "" ? /* @__PURE__ */ bn(n) : n;
	}
	if (t) {
		if (An(P) !== 3) {
			var r = _n();
			return P && Fn(P, r), _e(r), r;
		}
		On(P);
	}
	return P;
}
function B(e, t = !1) {
	if (!N) return /* @__PURE__ */ yn(e);
	var n = z(e, t);
	return F(e), n;
}
function V(e, t = 1, n = !1) {
	let r = N ? P : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ bn(r);
	if (!N) return r;
	if (n) {
		if (An(r) !== 3) {
			var a = _n();
			return r === null ? i && In(i, a) : Fn(r, a), _e(a), a;
		}
		On(r);
	}
	return _e(r), r;
}
function Sn(e) {
	e.textContent = "";
}
function Cn() {
	return Bt !== null && (Wr.f & C) !== 0;
}
function wn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Tn() {
	return document.createDocumentFragment();
}
function En(e = "") {
	return document.createComment(e);
}
function Dn(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function On(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && An(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function kn(e) {
	return e instanceof Comment;
}
function An(e) {
	if (e != null) return e.nodeType;
}
function jn(e) {
	return e.nodeName;
}
function Mn(e) {
	return e.lastChild;
}
function Nn(e) {
	return e.parentNode;
}
function Pn(e, t) {
	return e.appendChild(t);
}
function Fn(e, t) {
	e.before(t);
}
function In(e, t) {
	e.after(t);
}
function Ln(e) {
	e.remove();
}
function Rn(e, t) {
	return e.removeChild(t);
}
function zn(e, t) {
	e.nodeValue = t;
}
function Bn(e) {
	return e.nodeValue;
}
function Vn(e, t) {
	e.value = t ?? "";
}
function Hn(e, t) {
	e.checked = t;
}
function Un(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function Wn(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function Gn(e, t) {
	return e.getAttribute(t);
}
function Kn(e, t) {
	e.removeAttribute(t);
}
function qn(e, t) {
	return e.hasAttribute(t);
}
function Jn(e, t) {
	e.innerHTML = t;
}
function Yn(e, t) {
	return document.importNode(e, t);
}
function Xn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Zn(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function Qn(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function $n(e, t) {
	e.style.removeProperty(t);
}
function er(e, t) {
	e.style.cssText = t;
}
function tr(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/error-handling.js
function nr(e) {
	var t = Wr;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	rr(e, t);
}
function rr(e, t) {
	if (e === j) throw e;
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
function ir(e) {
	Wr === null && (Vr === null && ke(e), Oe()), Lr && De(e);
}
function ar(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function or(e, t) {
	var n = Wr;
	n !== null && n.f & 8192 && (e |= x);
	var r = {
		ctx: Je,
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
		r: tt
	}, i = r;
	if (e & 4) Dt === null ? Pt.ensure().schedule(r, y) : Dt.push(r);
	else if (t !== null) {
		try {
			Pi(r);
		} catch (e) {
			throw Sr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= T));
	}
	if (i !== null && (i.parent = n, n !== null && ar(i, n), Vr !== null && Vr.f & 2 && !(e & 64))) {
		var a = Vr;
		(a.effects ??= []).push(i);
	}
	return r;
}
function sr() {
	return Vr !== null && !Hr;
}
function cr(e) {
	let t = or(8, null);
	return We(t, v), t.teardown = e, t;
}
function lr(e) {
	ir("$effect");
	var t = Wr.f;
	if (!Vr && t & 32 && Je !== null && !Je.i) {
		var n = Je;
		(n.e ??= []).push(e);
	} else return ur(e);
}
function ur(e) {
	return or(4 | te, e);
}
function dr(e) {
	return ir("$effect.pre"), or(8 | te, e);
}
var fr = !1;
function pr(e) {
	Pt.ensure();
	let t = or(64 | ee, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Tr(t, () => {
			Sr(t), n(void 0);
		}) : (Sr(t), n(void 0));
	});
}
function mr(e) {
	return or(4, e);
}
function hr(e, t = 0) {
	return or(8 | t, e);
}
function H(e, t = [], n = [], r = []) {
	nt(r, t, n, (t) => {
		or(8, () => {
			e(...t.map(U));
		});
	});
}
function gr(e, t = 0) {
	return or(16 | t, e);
}
function _r(e, t = 0) {
	return or(_ | t, e);
}
function vr(e) {
	return or(32 | ee, e);
}
function yr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Lr, r = Rr, i = _t, a = Vr;
		zr(!0), Ur(null);
		try {
			t.call(null);
		} catch (t) {
			rr(t, e.parent);
		} finally {
			zr(n, r), vt(i), Ur(a);
		}
	}
}
function br(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : Sr(n, t), n = r;
	}
}
function xr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || Sr(t), t = n;
	}
}
function Sr(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Cr(e.nodes.start, e.nodes.end), n = !0), e.f |= w, br(e, t && !n), Ni(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		yr(e);
	} finally {}
	e.f ^= w, e.f |= S;
	var i = e.parent;
	i !== null && i.first !== null && wr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Cr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ bn(e);
		Ln(e), e = n;
	}
}
function wr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Tr(e, t, n = !0) {
	var r = [];
	e.f |= 256, Er(e, r, !0);
	var i = () => {
		n && Sr(e), t && t();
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
function Er(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= x;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				Er(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Dr(e) {
	e.f &= -257, Or(e, !0);
}
function Or(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= x, e.f & 1024 || Pt.ensure().schedule(e, b);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			Or(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function kr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ bn(n);
			Pn(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var Ar = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function jr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, Ve(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Mr(e) {
	N && /* @__PURE__ */ yn(e) !== null && Sn(e);
}
var Nr = !1;
function Pr() {
	Nr || (Nr = !0, Xn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[ue]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Fr(e) {
	var t = Vr, n = Wr;
	Ur(null), Gr(null);
	try {
		return e();
	} finally {
		Ur(t), Gr(n);
	}
}
function Ir(e, t, n, r = n) {
	e.addEventListener(t, () => Fr(n));
	let i = e[ue];
	e[ue] = i ? () => {
		i(), r(!0);
	} : () => r(!0), Pr();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var Lr = !1, Rr = 0;
function zr(e, t = $r) {
	Lr = e, Rr = t;
}
var Br = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, Vr = null, Hr = !1;
function Ur(e) {
	Vr = e;
}
var Wr = null;
function Gr(e) {
	Wr = e;
}
var Kr = null;
function qr(e) {
	Vr !== null && (Vr.f & 2097152 || Vr.f & 2) && (Kr ??= /* @__PURE__ */ new Set()).add(e);
}
var Jr = null, Yr = 0, Xr = null, Zr = null;
function Qr(e) {
	Zr = e;
}
var $r = 1, ei = 0, ti = ei;
function ni(e) {
	ti = e;
}
var ri = 0, ii = null, ai = 0;
function oi() {
	ri !== 0 && (ii?.clear(), ai++);
}
function si() {
	ri = 0, ii = null;
}
function ci(e) {
	if (ii !== null) {
		var t = ii.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function li(e, t, n) {
	ii !== null && n === ai && ii.set(e, {
		entry: t,
		wv: t.wv
	});
}
function ui(e = !1) {
	return e || oi(), ++$r;
}
function di(e) {
	return xt === null ? (lt(e), e.wv) : e.f & 2 ? ut(e).wv : (xt.get(e) ?? e).wv;
}
function fi(e, t) {
	if (e !== null) {
		ri !== 0 && xt !== null && (ri += t.length, ri > 1e5 && (ii ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (di(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function pi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (xt === null ? lt(i) : a = ut(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (pi(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (di(i) > t) return !0;
	}
	return !1;
}
function mi(e) {
	return !!(e.f & 4194320) && Ct?.get_record(e) || e;
}
function hi(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (pi(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = mi(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (xt === null) {
			var a = ri !== 0, o = ai;
			if (a && (ri += i.length, ri > 1e5 && (ii ??= /* @__PURE__ */ new Map(), !(t & 512) && ii.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (lt(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === ai && ii?.set(e, null);
		} else if (!fi(r, i)) return !0;
	}
	return t & 512 && We(e, v), !1;
}
function gi(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Kr !== null && Kr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), gi(o, t, n);
		} else t === a && ht.schedule(t, n === void 0 ? y : b);
	}
}
var _i = null;
function vi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function yi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (xt === null || t.previous.size === 0 || e.folded.includes(t));
}
function bi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : Ct !== null && Ct === ht;
}
function xi(e) {
	var t = Jr, n = Yr, r = Xr, i = Zr, a = Vr, o = Kr, s = Je, c = Hr, l = ti, u = e.f;
	Jr = null, Yr = 0, Xr = null, Zr = null, Vr = u & 96 ? null : e, Kr = null, Ye(e.ctx), Hr = !1, ti = ++ei;
	var d = _i;
	_i = null;
	try {
		e.f |= E;
		var f = (0, e.fn)();
		if (e.f |= C, Si(e, u, f, !1), et() && Zr !== null && !Hr && (Jr !== null || Yr > 0) && !(e.f & 6146)) for (var p = 0; p < Zr.length; p++) gi(Zr[p], e);
		if (a !== null && a !== e) {
			if (ei++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = ei;
			if (t !== null) for (let e of t) e.rv = ei;
			Zr !== null && (i === null ? i = Zr : i.push(...Zr));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = nr(t);
		} finally {
			Si(e, u, m, m === t);
		}
		return m;
	} finally {
		_i?.signal, e.f ^= E, Jr = t, Yr = n, Xr = r, Zr = i, Vr = a, Kr = o, Ye(s), Hr = c, ti = l, _i = d;
	}
}
function Si(e, t, n, r) {
	var i = e.deps, a = Yr + (Jr === null ? 0 : Jr.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Lr) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Yr ? i[c] : Jr[c - Yr];
				s = Math.max(s, zi(l));
			}
			Br = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & O) !== 0
			};
		} else if (t & 2 && xt === null && pt !== null && pt.next !== null && Ti(e, t), Jr === null && xt === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && Ci(e, n, r);
		} else wi(e, t, a, n, r);
	}
}
function Ci(e, t, n) {
	var r = e.f & ~O;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ui(!0), r = n ? r | re : r & ~re), e.f = r, Ge(e);
}
function wi(e, t, r, i, a) {
	var o = bi(t);
	if (xt !== null && t & 2) {
		var s = xt.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Jr !== null || Yr !== c?.length) && (l = Yr === 0 ? Jr : c.slice(0, Yr).concat(Jr ?? []));
	for (var u = !o && xt === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Ei(f), xt !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && xt !== null && t & 2 && Ti(e, t);
	var p = o || ki(e), m = sr() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (Jr !== null) {
			e.edges = h = h.slice();
			for (f of Jr) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Yr; d < h.length; d++) Mi(e, h[d]);
		if (m && Jr !== null) for (f of Jr) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = pt; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Mi(e, f);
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
			wv: Di(e, y, i, a),
			ac: _i
		} : {
			deps: l,
			dv: u,
			ac: _i
		});
	} else e.deps = l, e.dv = u, t & 2 && (Ci(e, i, a), Ct?.records?.delete(e));
}
function Ti(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && ht !== null && ht.is_fork && !i.signal.aborted, o = pt; o !== null; o = o.next) o !== Ct && !o.records?.has(e) && (i === null || a || yi(ht, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & re) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Ei(e) {
	if (xt === null) return e.wv;
	if (e.f & 2) {
		var t = St.get(e);
		return t === void 0 ? Xr?.get(e) ?? -1 : t.wv;
	}
	return (xt.get(e) ?? e).wv;
}
function Di(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return ui(!0);
}
function Oi(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | re : n.f & ~re) & ~O, Ge(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function ki(e) {
	for (var t = pt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Ai(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || ki(e))) {
		for (var i of t) r !== null && n.call(r, i) || Mi(e, i);
		e.edges = r;
	}
}
function ji(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Mi(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Jr === null || !n.call(Jr, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, St?.delete(s)), s.v !== de && Ge(s), dt(s), Ni(s);
	}
}
function Ni(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Mi(e, t[n]);
}
function Pi(e) {
	var t = e.f;
	if (!(t & 16384)) {
		We(e, v);
		var n = Wr;
		Wr = e;
		try {
			t & 16777232 ? xr(e) : br(e), yr(e);
			var r = xi(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = $r;
		} finally {
			Wr = n;
		}
	}
}
async function Fi() {
	await Promise.resolve(), Ft();
}
function U(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	Ar?.add(e);
	var a = null;
	if (Vr !== null && !Hr && !(Wr !== null && Wr.f & 16384) && (Kr === null || !Kr.has(e))) {
		i = r && !(e.f & 512) && !!(Vr.f & 512);
		var o = Vr.deps;
		if (Vr.f & 2097152) e.rv < ei && (e.rv = ei, Jr === null && o !== null && o[Yr] === e ? Yr++ : Jr === null ? Jr = [e] : Jr.push(e));
		else {
			a = Vr;
			var s = Vr.edges;
			s !== null && n.call(s, e) || (Vr.edges = s === null ? [e] : [...s, e]), ji(e, Vr);
		}
	}
	if (Lr) {
		var c = Ri(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & C) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && ri === 0) {
			ri = 1;
			try {
				xt === null ? lt(u) : l = ut(u);
			} finally {
				si();
			}
		} else xt === null ? lt(u) : l = ut(u);
		if (l !== void 0 && !(u.f & 512) && Vr !== null && !Hr && Vr.f & 2097152) {
			var f = (Xr ??= /* @__PURE__ */ new Map()).get(u);
			Xr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (ft(u), Li(u));
	} else xt !== null && (l = xt.get(e));
	if (a !== null && Ii(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Ii(e, t, r) {
	var i = mi(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Li(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) ji(t, e), t.f & 2 && !(t.f & 512) && (ft(t), Li(t));
}
function Ri(e) {
	var t = e.wv > Rr ? void 0 : _t?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (_t ?? yt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? xt?.get(n), o = a === void 0 ? (n.f & O) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & re) !== 0,
		assigned: (n.f & O) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = zi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (ct(n), i = Br, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function zi(e) {
	return (Ri(e) ?? xt?.get(e) ?? e).wv;
}
function Bi(e) {
	var t = Hr;
	try {
		return Hr = !0, e();
	} finally {
		Hr = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Vi(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Hi = [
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
function Ui(e) {
	return Hi.includes(e);
}
var Wi = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Gi = {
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
function Ki(e) {
	return e = e.toLowerCase(), Gi[e] ?? e;
}
[...Wi];
var qi = ["touchstart", "touchmove"];
function Ji(e) {
	return qi.includes(e);
}
var Yi = [
	"textarea",
	"script",
	"style",
	"title"
];
function Xi(e) {
	return Yi.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var Zi = Symbol("events"), Qi = Symbol("propagation stopped at"), $i = /* @__PURE__ */ new Set(), ea = /* @__PURE__ */ new Set();
function ta(e, t, n, r = {}) {
	var i = tt != null;
	function a(...e) {
		if (i) return Fr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || ca.call(t, a), r.capture || a[Qi] !== t) return Fr(() => n?.call(this, a));
	}
	return Xn(t, e, a, r), a;
}
function na(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = ta(e, t, n, a);
	tt == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && cr(() => {
		Zn(t, e, o, a);
	});
}
function W(e, t, n) {
	(t[Zi] ??= {})[e] = n;
}
function ra(e) {
	for (var t = 0; t < e.length; t++) $i.add(e[t]);
	for (var n of ea) n(e);
}
var ia = /* @__PURE__ */ new Map();
function aa(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Ji(i);
				for (let t of [e, document]) {
					var o = ia.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), ia.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, ca, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r($i)), ea.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = ia.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, ca), i.delete(r), i.size === 0 && ia.delete(t)) : i.set(r, a);
		}
		ea.delete(n);
	};
}
var oa = null, sa = !1;
function ca(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[Qi] === t)) {
		n || delete e[Qi];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		oa = e, sa || (sa = !0, setTimeout(() => {
			sa = !1, oa = null;
		}));
		var c = 0, l = oa === e && e[Zi];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[Zi] = t;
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
			var f = Vr, p = Wr;
			Ur(null), Gr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[Zi]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[Qi] = t);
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
				s = null, e[Zi] = t, delete e.currentTarget, Ur(f), Gr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var la = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ua(e) {
	return la?.createHTML(e) ?? e;
}
function da(e) {
	var t = wn("template");
	return Jn(t, ua(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function fa(e, t) {
	var n = Wr;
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
		if (N) return fa(P, null), P;
		r === void 0 && (r = da(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ yn(r)));
		var t = Yn(r, !0);
		return n ? fa(/* @__PURE__ */ yn(t), Mn(t)) : fa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function pa(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (N) return fa(P, null), P;
		if (!o) {
			var e = /* @__PURE__ */ yn(da(a));
			if (i) for (o = Tn(); /* @__PURE__ */ yn(e);) Pn(o, /* @__PURE__ */ yn(e));
			else o = /* @__PURE__ */ yn(e);
		}
		var t = Yn(o, !0);
		return i ? fa(/* @__PURE__ */ yn(t), Mn(t)) : fa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ma(e, t) {
	return /* @__PURE__ */ pa(e, t, "svg");
}
function ha(e = "") {
	if (!N) {
		var t = gn(e + "");
		return fa(t, t), t;
	}
	var n = P;
	return An(n) === 3 ? On(n) : (Fn(n, n = _n()), _e(n)), fa(n, n), n;
}
function ga() {
	if (N) return fa(P, null), P;
	var e = Tn(), t = En(""), n = vn();
	return Pn(e, t), Pn(e, n), fa(t, n), e;
}
function K(e, t) {
	if (N) {
		var n = Wr;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = P), ve();
	} else e !== null && Fn(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var _a = T | ee, va = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = N ? P : null;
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
			var t = Wr;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = Wr.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = gr(() => {
			if (N) {
				let e = xe(this.#t);
				if (ve(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, _a), N && (this.#e = P);
	}
	#u() {
		var e = N;
		try {
			this.#a = vr(() => this.#r(this.#e));
		} catch (t) {
			e && ge(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Ve(r), t && (this.#s = vr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? he() : (t = !0, n && Ie(), this.#s !== null && Tr(this.#s, () => {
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
					rr(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (S | w)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = vr(() => {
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
		var t = Wr, n = Vr, r = Je;
		Gr(this.#i), Ur(this.#i), Ye(this.#i.ctx);
		try {
			return Pt.ensure(), e();
		} finally {
			Gr(t), Ur(n), Ye(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && Tr(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Fn(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	queue_effects(e) {
		for (let t of this.#l) We(t, y), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[le] ??= Bn(e)) && (e[le] = n, zn(e, `${n}`));
}
function ya(e, t) {
	return ba(e, t);
}
function ba(e, t) {
	return xa(e, t);
}
function xa(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = pr(() => {
		var o = n ?? Pn(t, vn());
		new va(o, { pending: () => {} }, (t) => {
			Ze({});
			var n = Je;
			if (a && (n.c = a), i && (r.$$events = i), N && fa(t, null), l = e(t, r) || $e(), N && (Wr.nodes.end = P, P === null || An(P) !== 8 || Bn(P) !== "]")) throw pe(), j;
			Qe();
		}, s);
		var u = c ? null : aa(t);
		return () => {
			if (u?.(), o !== n) {
				var e = Nn(o);
				e && Rn(e, o);
			}
		};
	});
	return Sa.set(l, u), l;
}
var Sa = /* @__PURE__ */ new WeakMap();
function Ca(e, t) {
	let n = Sa.get(e);
	return n ? (Sa.delete(e), n(t)) : Promise.resolve();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var wa = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = tt;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) Dr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Dr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Ln(Mn(r.fragment)), Fn(this.anchor, r.fragment), n = r.effect, n.f &= ~ne);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = Tn();
						kr(r, t), Pn(t, vn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else Sr(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), Tr(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (Sr(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = ht, r = Cn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = Tn(), a = vn();
				Pn(i, a);
				var o = vr(() => t(a));
				o.f |= ne, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, vr(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else N && (this.anchor = P), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function J(e, t, n = !1) {
	var r;
	N && (r = P, ve());
	var i = new wa(e), a = n ? T : 0;
	function o(e, t) {
		if (N) {
			var n = xe(r);
			if (e !== parseInt(n.substring(1))) {
				var a = be();
				_e(a), i.anchor = a, ge(!1), i.ensure(e, t), ge(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	gr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/key.js
var Ta = Symbol("NaN");
function Ea(e, t, n) {
	N && ve();
	var r = new wa(e), i = !et();
	gr(() => {
		var e = t();
		e !== e && (e = Ta), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Da(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Da(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Oa() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Da(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function ka(e) {
	return typeof e == "object" ? Oa(e) : e ?? "";
}
var Aa = [..." 	\n\r\f\xA0\v﻿"];
function ja(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Aa.includes(r[o - 1])) && (s === r.length || Aa.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Ma(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Na(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Pa(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Na)), i && c.push(...Object.keys(i).map(Na));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Na(e.substring(l, u).trim());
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
		return r && (n += Ma(r)), i && (n += Ma(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Fa(e, t) {
	return t;
}
function Ia(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Tr(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Ra(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = Nn(l);
			Sn(u), Pn(u, l), e.items.clear();
		}
		Ra(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function La(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Ra(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? La(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ne, kr(a, Tn()), a !== e.effect.last && (Ja(e, a.prev, a.next), Ja(e, e.effect.last, a), Ja(e, a, null))) : Sr(t[i], n);
	}
}
function za(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Ba = /* @__PURE__ */ new WeakMap(), Va = {};
function Ha() {
	var e = Ba.get(tt ?? Va);
	if (e) return e;
	var t = vn();
	return Ba.set(tt ?? Va, t), t;
}
function Ua(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = N ? _e(/* @__PURE__ */ yn(u)) : Pn(u, vn());
	}
	N && ve();
	var d = null, f = /* @__PURE__ */ ot(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = U(f);
				v.fallback = d, Ga(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= ne, qa(d, null, c)) : Dr(d) : Tr(d, () => {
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
				e ??= La(v), !e.has(t) && !za(v, t) && Sr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: gr(() => {
			var e = U(f), t = e.length;
			let r = !1;
			N && xe(c) === "[!" != (t === 0) && (c = be(), _e(c), ge(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = ht, v = Cn(), y = 0; y < t; y += 1) {
				N && An(P) === 8 && Bn(P) === "]" && (c = P, r = !0, ge(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && en(S.v, b), S.i && en(S.i, y), v && _.unskip_effect(S.e)) : (S = Ka(l, m ? c : Ha(), b, x, y, o, n, i), m || (S.e.f |= ne, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = vr(() => s(c)) : (d = vr(() => s(Ha())), d.f |= ne, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && Ee("", "", ""), N && t > 0 && _e(be()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && ge(!0), U(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, N && (c = P);
}
function Wa(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ga(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Wa(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Dr(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= ne, _ === l) qa(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Ja(e, d, _), Ja(e, _, y), qa(_, y, n), d = _, p = [], m = [], l = Wa(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) qa(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Ja(e, S.prev, C.next), Ja(e, d, S), Ja(e, C, b), l = b, d = C, --v, p = [], m = [];
				} else u.delete(_), qa(_, l, n), Ja(e, _.prev, _.next), Ja(e, _, d === null ? e.effect.first : d.next), Ja(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Wa(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Wa(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Ra(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var w = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && w.push(l), l = Wa(l.next);
		var T = w.length;
		if (T > 0) {
			var ee = i & 4 && s === 0 ? n : null;
			if (o) {
				for (v = 0; v < T; v += 1) {
					var te = w[v].nodes?.a;
					te?.measure(), te?.capture_size();
				}
				for (v = 0; v < T; v += 1) w[v].nodes?.a?.set_position();
				for (v = 0; v < T; v += 1) w[v].nodes?.a?.set_transform();
			}
			Ia(e, w, ee);
		}
	}
	o && Ve(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Ka(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Yt(n) : /* @__PURE__ */ Xt(n, !1, !1) : null, l = o & 2 ? Yt(i) : null;
	return {
		v: c,
		i: l,
		e: vr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function qa(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ bn(r);
		if (Fn(a, r), r === i) return;
		r = o;
	}
}
function Ja(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Ya(e, t, ...n) {
	var r = new wa(e);
	gr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Xa(e, t, n) {
	var r;
	N && (r = P, ve());
	var i = new wa(e);
	gr(() => {
		var e = t() ?? null;
		if (N && xe(r) === "[" != (e !== null)) {
			var a = be();
			_e(a), i.anchor = a, ge(!1), i.ensure(e, e && ((t) => n(t, e))), ge(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Za(e, t, n, r, i, a) {
	let o = N;
	N && ve();
	var s = null;
	N && An(P) === 1 && (s = P, ve());
	var c = N ? P : e, l = new wa(c, !1);
	gr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? fe : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = N;
				if (s = N ? s : wn(e, a), fa(s, s), r) {
					var i = null;
					N && Xi(e) && Pn(s, i = En(""));
					var o = N ? /* @__PURE__ */ yn(s) : Pn(s, vn());
					N && (o === null ? ge(!1) : _e(o)), r(s, o), i && Rn(s, i);
				}
				Wr.nodes.end = s, n || Fn(t, s);
			}
			N && _e(t);
		}), () => {};
	}, T), cr(() => {}), o && (ge(!0), _e(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Qa(e, t) {
	var n = void 0, r;
	_r(() => {
		n !== (n = t()) && (r &&= (Sr(r), null), n && (r = vr(() => {
			mr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function $a(e, t, n, r, i, a) {
	var o = e[se];
	if (N || o !== n || o === void 0) {
		var s = ja(n, r, a);
		N && s === Gn(e, "class") || (s == null ? Kn(e, "class") : t ? e.className = s : Dn(e, "class", s)), e[se] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && tr(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function eo(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? $n(e, i) : Qn(e, i, a, r));
	}
}
function to(e, t, n, r) {
	var i = e[ce];
	if (N || i !== t) {
		var a = Pa(t, r);
		N && a === Gn(e, "style") || (a == null ? Kn(e, "style") : er(e, a)), e[ce] = t;
	} else r && (Array.isArray(r) ? (eo(e, n?.[0], r[0]), eo(e, n?.[1], r[1], "important")) : eo(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function no(e, t) {
	t ? qn(e, "selected") || Dn(e, "selected", "") : Kn(e, "selected");
}
function ro(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, io(e, !n || "__value" in e));
}
function io(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = co(c);
			no(c, i ? a.includes(l) : un(l, r));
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
function ao(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return me();
		for (var i of t.options) i.selected = n.includes(co(i));
	} else {
		for (i of t.options) if (un(co(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function oo(e) {
	var t = new MutationObserver((t) => {
		t.every(lo) || ("__defaultValue" in e && io(e, !1), "__value" in e && ao(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), cr(() => {
		t.disconnect();
	});
}
function so(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Ir(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), co);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && co(o);
		}
		n(a), e.__value = a, ht !== null && r.add(ht);
	}), mr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(Ct))) {
			if (ao(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = co(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function co(e) {
	return "__value" in e ? e.__value : e.value;
}
function lo(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var uo = Symbol("class"), fo = Symbol("style"), po = Symbol("is custom element"), mo = Symbol("is html"), ho = A ? "link" : "LINK", go = A ? "input" : "INPUT", _o = A ? "option" : "OPTION", vo = A ? "select" : "SELECT";
function yo(e) {
	if (N) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, qn(e, "value")) {
					var n = e.value;
					Y(e, "value", null), e.value = n;
				}
				if (qn(e, "checked")) {
					var r = e.checked;
					Y(e, "checked", null), e.checked = r;
				}
			}
		};
		e[ue] = n, Ve(n), Pr();
	}
}
function bo(e, t) {
	var n = wo(e);
	n.value === (n.value = t ?? void 0) || tt == null && typeof t == "string" && e.value === t || Vn(e, t);
}
function xo(e, t) {
	var n = wo(e);
	n.checked !== (n.checked = t ?? void 0) && Hn(e, t);
}
function Y(e, t, n, r) {
	var i = wo(e);
	if (!(N && (i[t] = Gn(e, t), t === "src" || t === "srcset" || t === "href" && jn(e) === ho))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Kn(e, t) : typeof n != "string" && Eo(e).has(t) ? e[t] = n : (!N || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && Dn(e, t, n));
	}
}
function So(e, t, n, r, i = !1, a = !1) {
	N && i && jn(e) === go && ("defaultValue" in n || "defaultChecked" in n || yo(e));
	var o = wo(e), s = o[po], c = !o[mo];
	let l = N && s;
	l && ge(!1);
	var u = t || {}, d = jn(e) === _o, f = jn(e) === vo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = ka(n.class) : (r || n[uo]) && (n.class = null), n[fo] && (n.style ??= null);
		var m = Eo(e);
		if (tt == null && jn(e) === go && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, Y(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") $a(e, tt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[uo], n[uo]), u[i] = l, u[uo] = n[uo];
			else if (i === "style") to(e, l, t?.[fo], n[fo]), u[i] = l, u[fo] = n[fo];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && qn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = tt == null && Ui(r);
							if (Vi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								Zn(e, r, u[n], t), u[n] = null;
							}
							if (v) W(r, e, l), ra([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = ta(r, e, a, t);
							}
						} else if (i === "style") Y(e, i, l);
						else if (i === "autofocus") tt == null ? jr(e, !!l) : l ? Dn(e, i, l) : Kn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || tt != null || typeof l != "string" || e.value !== l) && Vn(e, l);
						else if (i === "selected" && d) no(e, l);
						else {
							var y = i;
							c || (y = Ki(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && tt == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Kn(n, y), Un(n, e), Vn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Kn(n, y), Wn(n, e), Hn(n, r ? e : !1);
									}
								} else Kn(e, i), y === "value" && (e.__value = null);
							} else b && tt != null ? (y === "defaultValue" ? Un(e, l) : Wn(e, l), y in o && (o[y] = de)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = de)) : (tt != null || typeof l != "function") && Y(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && ge(!0);
	}
	return u;
}
function Co(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	nt(i, n, r, (n) => {
		var r = void 0, i = {}, c = jn(e) === vo, l = !1;
		if (_r(() => {
			var u = t(...n.map(U)), d = So(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && ro(f, u.defaultValue), "value" in u && ao(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Sr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Sr(i[t]), i[t] = vr(() => Qa(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			mr(() => {
				var e = r;
				"defaultValue" in e && ro(u, e.defaultValue), ao(u, e.value, !0), oo(u);
			});
		}
		l = !0;
	});
}
function wo(e) {
	return e[k] ??= {
		[po]: jn(e).includes("-"),
		[mo]: tt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var To = /* @__PURE__ */ new Map();
function Eo(e) {
	var t = Gn(e, "is"), n = t || jn(e), r = To.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || To.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/customizable-select.js
var Do = null;
function Oo() {
	if (Do === null) {
		var e = wn("select");
		e.innerHTML = ua("<option><span>t</span></option>"), Do = e.firstChild?.firstChild?.nodeType === 1;
	}
	return Do;
}
function ko(e, t) {
	var n = N;
	Oo() || (ge(!1), e.textContent = "", e.append(En("")));
	try {
		t();
	} finally {
		n && (N ? F(e) : (ge(!0), _e(e)));
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Ao(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Ir(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = Mo(e) ? No(a) : a, n(a), ht !== null && r.add(ht), await Fi(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (N && e.defaultValue !== e.value || Bi(t) == null && e.value) && (n(Mo(e) ? No(e.value) : e.value), ht !== null && r.add(ht)), hr(() => {
		var n = t();
		e === document.activeElement && r.has(Ct) || Mo(e) && n === No(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function jo(e, t, n = t) {
	Ir(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (N && e.defaultChecked !== e.checked || Bi(t) == null) && n(e.checked), hr(() => {
		e.checked = !!t();
	});
}
function Mo(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function No(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Po(e, t) {
	return e === t || e?.[ie] === t;
}
function Fo(e = $e(), t, n, r) {
	var i = Je.r, a = Wr;
	return mr(() => {
		var o, s;
		return hr(() => {
			o = s, s = r?.() || [], Bi(() => {
				Po(n(...s), e) || (t(e, ...s), o && Po(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Po(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/utils.js
function Io(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = Bi(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/shared/index.js
var Lo = [];
function Ro(e, t) {
	return { subscribe: zo(e, t).subscribe };
}
function zo(e, t = f) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (Ce(e, t) && (e = t, n)) {
			let t = !Lo.length;
			for (let t of r) t[1](), Lo.push(t, e);
			if (t) {
				for (let e = 0; e < Lo.length; e += 2) Lo[e][0](Lo[e + 1]);
				Lo.length = 0;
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
function Bo(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return Ro(n, (e, n) => {
		let o = !1, s = [], c = 0, l = f, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : f;
		}, d = i.map((e, t) => Io(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			p(d), l(), o = !1;
		};
	});
}
function Vo(e) {
	let t;
	return Io(e, (e) => t = e)(), t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var Ho = !1, Uo = Symbol("unmounted");
function Wo(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ Xt(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(Uo in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = Io(e, (e) => {
				i ? r.source.v = e : R(r.source, e);
			}), i = !1;
		}
	}
	return e && Uo in n ? Vo(e) : U(r.source);
}
function Go() {
	let e = {};
	function t() {
		cr(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, Uo, {
				enumerable: !1,
				value: !0
			});
		});
	}
	return [e, t];
}
function Ko(e) {
	var t = Ho;
	try {
		return Ho = !1, [e(), Ho];
	} finally {
		Ho = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var qo = {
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
function Jo(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, qo);
}
var Yo = {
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
		if (t === ie || t === oe) return !1;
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
function Xo(...e) {
	return new Proxy({ props: e }, Yo);
}
function Zo(e, t, n, r) {
	var i = !Le || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ it(r), U(u)) : (l && (l = !1, c = s ? Bi(r) : r), c);
	let f;
	if (o) {
		var p = ie in e || oe in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = Ko(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Me(t), f(m)));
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
	var v = !1, y = (n & 1 ? it : ot)(() => (v = !1, g()));
	o && U(y);
	var b = Wr;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? U(y) : i && o ? cn(e) : e;
			return R(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Lr && v || b.f & 16384 ? y.v : U(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
hn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var Qo = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, $o = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function es(e) {
	return e != null;
}
function ts(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? Qo.width, a = e.size ?? e.height ?? Qo.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? $o(...c) : $o("lucide", ...s, ...c), u = t.strokeWidth ?? Qo["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? Qo.width) / Number(t.size ?? t.width ?? Qo.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(Qo).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && es(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && es(t.width) && { [r("width")]: t.width },
			..."height" in t && es(t.height) && { [r("height")]: t.height },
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
var ns = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, rs = Symbol("lucide-context"), is = () => Xe(rs), as = /* @__PURE__ */ new Set([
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
]), os = /* @__PURE__ */ ma("<svg><!><!></svg>");
function ss(e, t) {
	Ze(t, !0);
	let n = is() ?? {}, r = Zo(t, "color", 19, () => n.color ?? "currentColor"), i = Zo(t, "size", 19, () => n.size ?? 24), a = Zo(t, "width", 19, i), o = Zo(t, "height", 19, i), s = Zo(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = Zo(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = Zo(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = Zo(t, "iconNode", 19, () => []), d = Zo(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Jo(t, as), m = /* @__PURE__ */ I(() => !!t.children || ns(p)), _ = /* @__PURE__ */ I(() => ts(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: $o("lucide-icon", n.class),
		hasA11yProp: U(m),
		attributes: p
	})), v = /* @__PURE__ */ I(() => g(U(_), 3)), y = /* @__PURE__ */ I(() => U(v)[1]), b = /* @__PURE__ */ I(() => h(U(v)[2], () => [], !0)), x = /* @__PURE__ */ I(() => ({
		...U(y),
		class: [...U(y).class.split(" "), t.class]
	}));
	var S = os();
	Co(S, () => ({ ...U(x) }));
	var C = z(S);
	Ua(C, 17, () => U(b), Fa, (e, t) => {
		var n = /* @__PURE__ */ I(() => g(U(t), 2));
		let r = () => U(n)[0], i = () => U(n)[1];
		var a = ga();
		Za(xn(a), r, !0, (e, t) => {
			Co(e, () => ({ ...i() }));
		}), K(e, a);
	}), Ya(V(C), () => t.children ?? f), F(S), K(e, S), Qe();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye.svelte
var cs = {
	name: "eye",
	size: 24,
	node: [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
cs.node;
var ls = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function us(e, t) {
	let n = /* @__PURE__ */ Jo(t, ls);
	ss(e, Xo(() => n, { get icon() {
		return cs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye-off.svelte
var ds = {
	name: "eye-off",
	size: 24,
	node: [
		["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
		["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
		["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
		["path", { d: "m2 2 20 20" }]
	]
};
ds.node;
var fs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ps(e, t) {
	let n = /* @__PURE__ */ Jo(t, fs);
	ss(e, Xo(() => n, { get icon() {
		return ds;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lock.svelte
var ms = {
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
ms.node;
var hs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gs(e, t) {
	let n = /* @__PURE__ */ Jo(t, hs);
	ss(e, Xo(() => n, { get icon() {
		return ms;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/user-round.svelte
var _s = {
	name: "user-round",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "8",
		r: "5"
	}], ["path", { d: "M20 21a8 8 0 0 0-16 0" }]],
	aliases: ["user-2"]
};
_s.node;
var vs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ys(e, t) {
	let n = /* @__PURE__ */ Jo(t, vs);
	ss(e, Xo(() => n, { get icon() {
		return _s;
	} }));
}
// src/locale.ts
var bs = "portico.personal-workbench.language";
function xs() {
	try {
		return localStorage.getItem(bs) === "en" ? "en" : "zh-CN";
	} catch {
		return "zh-CN";
	}
}
var Ss = zo(xs()), Cs = { subscribe: Ss.subscribe }, ws = Bo(Cs, (e) => (t, n) => e === "en" ? n : t);
function Ts(e) {
	Ss.set(e);
	try {
		localStorage.setItem(bs, e);
	} catch {}
}
var Es = {
	todo: ["待办", "To do"],
	in_progress: ["进行中", "In progress"],
	in_review: ["待验收", "In review"],
	completed: ["已完成", "Completed"],
	high: ["高", "High"],
	normal: ["普通", "Normal"]
};
function Ds(e, t) {
	let n = Es[t];
	return n ? e(...n) : t;
}
var Os = {
	技术: "Technology",
	项目: "Project",
	学习: "Learning",
	工作: "Work",
	其他: "Other"
}, ks = Object.keys(Os);
function As(e, t) {
	return e(t, Object.hasOwn(Os, t) ? Os[t] : t);
}
// src/auth/AuthBrand.svelte
var js = (e, t = f, n = f, r = f) => {
	var i = Ms();
	H(() => Y(i, "transform", `translate(${t() ?? ""} ${n() ?? ""}) scale(${r() ?? ""})`)), K(e, i);
}, Ms = /* @__PURE__ */ ma("<g><ellipse cy=\"4\" rx=\"15\" ry=\"4\" fill=\"var(--auth-art-shadow)\" opacity=\".35\"></ellipse><path d=\"M-2 4v-22h4V4z\" fill=\"var(--auth-art-mid)\"></path><path d=\"M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z\" fill=\"url(#auth-tree)\"></path></g>"), Ns = /* @__PURE__ */ ma("<path d=\"M29 307 109 281 184 310 105 347Z\" fill=\"var(--auth-art-shadow)\" opacity=\".27\"></path><path d=\"m25 307 86-32 74 27-79 38Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m25 307 81 33v11l-81-32Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m106 340 79-38v12l-79 37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m40 293 69-27 64 23-68 32Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m40 293 65 28v11l-65-27Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m105 321 68-32v12l-68 31Z\" fill=\"var(--auth-art-floor)\"></path><ellipse cx=\"105\" cy=\"298\" rx=\"35\" ry=\"7\" fill=\"var(--auth-art-shadow)\" opacity=\".34\"></ellipse><path d=\"M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z\" fill=\"url(#auth-body)\"></path><path d=\"M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z\" fill=\"url(#auth-body)\"></path><path d=\"M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z\" fill=\"url(#auth-belly)\"></path><path d=\"M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z\" fill=\"url(#auth-body)\"></path><path d=\"M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z\" fill=\"url(#auth-body)\"></path><ellipse cx=\"92\" cy=\"234\" rx=\"17\" ry=\"18\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 92 234)\"></ellipse><ellipse cx=\"117\" cy=\"225\" rx=\"15\" ry=\"17\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 117 225)\"></ellipse><circle cx=\"96\" cy=\"235\" r=\"8\" fill=\"var(--auth-ink)\"></circle><circle cx=\"120\" cy=\"226\" r=\"7\" fill=\"var(--auth-ink)\"></circle><circle cx=\"98\" cy=\"232\" r=\"2.5\" fill=\"var(--auth-art-white)\"></circle><circle cx=\"122\" cy=\"224\" r=\"2.4\" fill=\"var(--auth-art-white)\"></circle><path d=\"M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z\" fill=\"var(--avatar-beak)\"></path><path d=\"M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z\" fill=\"var(--avatar-beak)\"></path><path d=\"m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z\" fill=\"var(--auth-art-mid)\" opacity=\".57\"></path>", 1), Ps = /* @__PURE__ */ ma("<path d=\"m15 294 91-31 86 27-89 42Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m15 294 88 38v9l-88-37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m103 332 89-42v9l-89 42Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m86 288 24-10 24 9-23 11Z\" fill=\"var(--auth-art-mid)\"></path><path d=\"m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m104 273 9-4v20l-9 4Z\" fill=\"var(--auth-art-mid)\"></path><g transform=\"matrix(1 -.34 0 1 49 203)\"><rect x=\"-9\" y=\"4\" width=\"106\" height=\"85\" rx=\"8\" fill=\"var(--auth-art-mid)\"></rect><rect width=\"106\" height=\"85\" rx=\"8\" fill=\"url(#auth-plinth)\"></rect><path d=\"M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z\" fill=\"var(--auth-art-white)\"></path><path d=\"M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17\" stroke=\"var(--auth-art-highlight)\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><g fill=\"var(--auth-art-highlight)\"><circle cx=\"21\" cy=\"28\" r=\"4\"></circle><circle cx=\"21\" cy=\"45\" r=\"4\"></circle><circle cx=\"21\" cy=\"62\" r=\"4\"></circle><circle cx=\"91\" cy=\"8\" r=\"2\"></circle><circle cx=\"97\" cy=\"8\" r=\"2\"></circle></g><path d=\"M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z\" fill=\"var(--auth-art-mid)\"></path></g><ellipse cx=\"65\" cy=\"196\" rx=\"12\" ry=\"13\" fill=\"url(#auth-body)\" transform=\"rotate(20 65 196)\"></ellipse><path d=\"m60 196 4 4 6-8\" stroke=\"var(--auth-art-white)\" fill=\"none\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), Fs = /* @__PURE__ */ G("<div class=\"auth-brand\"><div class=\"auth-brand-top\"><svg class=\"auth-owl-logo\" viewBox=\"0 0 40 38\" aria-hidden=\"true\"><path d=\"m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z\" fill=\"var(--auth-logo-fill)\"></path><path d=\"M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z\" fill=\"var(--auth-art-white)\"></path><circle cx=\"13\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><circle cx=\"27\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><path d=\"m16 25 4-3 4 3-4 6Z\" fill=\"var(--avatar-beak)\"></path></svg> <p class=\"auth-wordmark\">AutoOwl</p> <p> </p></div> <svg class=\"auth-scene\" viewBox=\"0 0 196 458\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"auth-tree\" x2=\".9\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-mid)\"></stop></linearGradient><linearGradient id=\"auth-plinth\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient><linearGradient id=\"auth-body\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-deep)\"></stop></linearGradient><linearGradient id=\"auth-belly\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient></defs><path d=\"M0 250q59-14 100 5t96-19v222H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".23\"></path><path d=\"M0 344q47 4 104 25t92 16v73H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".43\"></path><path d=\"M0 417q37-8 88-28t108-14v83H0Z\" fill=\"var(--auth-art-white)\" opacity=\".55\"></path><path d=\"M55 458q54-51 141-63v63Z\" fill=\"var(--auth-art-highlight)\" opacity=\".28\"></path><!><!><!><!><!><path d=\"m157 343 8-4 8 3-8 5Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z\" fill=\"var(--auth-art-mid)\" opacity=\".65\"></path></svg></div>");
function Is(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = Zo(t, "register", 3, !1);
	var o = Fs(), s = z(o), c = B(V(z(s), 4), !0);
	F(s);
	var l = V(s, 2), u = V(z(l), 5), d = (e) => {
		var t = Ns();
		ye(21), K(e, t);
	}, f = (e) => {
		var t = Ps();
		ye(8), K(e, t);
	};
	J(u, (e) => {
		a() ? e(d) : e(f, -1);
	});
	var p = V(u);
	js(p, () => 30, () => 397, () => .9);
	var m = V(p);
	js(m, () => 64, () => 394, () => .49);
	var h = V(m);
	js(h, () => a() ? 39 : 24, () => a() ? 300 : 284, () => .48), js(V(h), () => a() ? 170 : 179, () => a() ? 294 : 270, () => .58), ye(2), F(l), F(o), H((e) => q(c, e), [() => n()(a() ? "开启高效的工作之旅" : "让工作更高效 · 让管理更智能", a() ? "Start your productive journey" : "Work smarter · Manage better")]), K(e, o), Qe(), i();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/globe.svelte
var Ls = {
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
Ls.node;
var Rs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zs(e, t) {
	let n = /* @__PURE__ */ Jo(t, Rs);
	ss(e, Xo(() => n, { get icon() {
		return Ls;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var Bs = Array.isArray, Vs = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (Bs(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Vs(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, Hs = /\s+/g, Us = Array.isArray, Ws = (e) => typeof e != "string" || !e ? e : e.replace(Hs, " ").trim(), Gs = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, Ks = (...e) => {
	let t = Vs(e);
	if (t) return Gs(t) ? Ws(t) : t;
}, qs = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, Js = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Ys = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, Xs = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? Ks(n[e], r) : r;
	}
	return e;
}, Zs = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Us(r) ? Zs(r, t) : r && t.push(r);
	}
}, Qs = (...e) => {
	let t = [];
	Zs(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, $s = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = Us(t) || Us(n) ? Qs(n, t) : typeof t == "object" && typeof n == "object" && t && n ? $s(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, ec = {
	twMerge: !0,
	twMergeConfig: {}
}, tc = 256, nc = 128, rc = /* @__PURE__ */ Symbol("tv-cache-miss"), ic = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", ac = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = qs(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, oc = (e, t) => {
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
}, sc = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = ac(c);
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
		let c = ac(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, cc = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = oc(n, i[t]), n += ",";
		}
		n += "c=", n = oc(n, i.class), n += "|cn=", n = oc(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = oc(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = oc(n, i.class), n += "|cn=", n = oc(n, i.className), n += ";";
	}
	return n;
}, lc = (e = tc) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : rc;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, uc = (e = nc) => {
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
			return rc;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, dc = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!ic(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= uc();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== rc) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function fc() {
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
var pc = fc(), mc = (e) => {
	!Js(e.twMergeConfig) && !Ys(e.twMergeConfig, pc.cachedTwMergeConfig) && (pc.didTwMergeConfigChange = !0, pc.cachedTwMergeConfig = e.twMergeConfig);
}, hc = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: Js(a)
		});
	}
	return n;
}, gc = (e) => {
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
}, _c = (e) => {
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
}, vc = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, yc = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...ec,
		...t
	}, l = e.slots !== void 0, u = n?.base ? Ks(n.base, e?.base) : e?.base, d = n?.variants && !Js(n.variants) ? $s(i, n.variants) : i, f = n?.defaultVariants && !Js(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	mc(c);
	let p = !n?.slots || Js(n.slots), m = l ? p && n?.base ? Ks(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : Ks(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : Xs({ ...n?.slots }, Js(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || Js(n.compoundVariants) ? a : Qs(n?.compoundVariants, a), v = !n?.compoundSlots || Js(n.compoundSlots) ? o : Qs(n?.compoundSlots, o), y = Object.keys(d);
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
}, bc = (e) => (e.compiledVariants === null && (e.compiledVariants = hc(e.variants, e.variantKeys), e.compiledCompoundVariants = gc(e.compoundVariants), e.compiledCompoundSlots = _c(e.compoundSlots), e.compiledCompoundSlotsBySlot = vc(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), xc = [], Sc = [], Cc = [], wc = [], Tc = [], Ec = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, Dc = (e) => e == null || e === !1, Oc = (e, t) => {
	if (!Array.isArray(e)) return e === t || Dc(e) && Dc(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || Dc(r) && Dc(t)) return !0;
	}
	return !1;
}, kc = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = qs(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? qs(o);
	return e.values[s || "false"];
}, Ac = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!Oc(r[i], t[i])) return !1;
	}
	return !0;
}, jc = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, Mc = (e, t, n) => {
	let r = Sc;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = kc(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, Nc = (e, t, n, r, i) => {
	let a = Sc;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = kc(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, Pc = (e, t) => {
	let n = Cc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Ac(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Fc = (e, t, n) => {
	let r = wc;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		Ac(a, n) && (jc(r, e, a.source.class), jc(r, e, a.source.className));
	}
	return r;
}, Ic = (e, t) => {
	let n = Tc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Ac(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Lc = (e, t) => {
	let { base: n, config: r } = e, i = rc, a = dc(t, r);
	return ((e) => (i === rc && (i = t(r, n)), a(i, e)));
}, Rc = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = xc, u = null, d = dc(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? Pc(s, Ec(i, e)) : void 0;
		return t(r, n, Mc(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (bc(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? xc);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= lc();
			let e = sc(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? cc(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === rc ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, zc = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && bc(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = dc(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? xc, y = (e, o) => {
					let s = h ? Ec(r, e, o) : void 0, c = s ? Fc(d, u, s) : void 0, l = s ? Ic(f, s) : void 0;
					return t(n, a[d], Nc(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= lc();
						let i = sc(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === rc ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? cc(t, n) : "";
		}
		return d;
	});
}, Bc = (e, t) => {
	if (e.mode === "plain") return Lc(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? zc(e, t) : Rc(e, t), n(r)));
}, Vc = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Hc = (e) => {
	let t = (t, n) => {
		let r = yc(t, n), i = Bc(r, e);
		return Vc(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? $s(e, r) : e)
	};
}, Uc = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, Wc = (e, t) => ({
	classGroupId: e,
	validator: t
}), Gc = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Kc = "-", qc = [], Jc = "arbitrary..", Yc = (e) => {
	let t = Qc(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return Zc(e);
			let n = e.split(Kc);
			return Xc(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Uc(i, t) : t : i || qc;
			}
			return n[e] || qc;
		}
	};
}, Xc = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Xc(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Kc) : e.slice(t).join(Kc), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Zc = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? Jc + r : void 0;
}, Qc = (e) => {
	let { theme: t, classGroups: n } = e;
	return $c(n, t);
}, $c = (e, t) => {
	let n = Gc();
	for (let r in e) el(e[r], n, r, t);
	return n;
}, el = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) tl(e[a], t, n, r);
}, tl = (e, t, n, r) => {
	typeof e == "string" ? nl(e, t, n) : typeof e == "function" ? rl(e, t, n, r) : il(e, t, n, r);
}, nl = (e, t, n) => {
	let r = e === "" ? t : al(t, e);
	r.classGroupId = n;
}, rl = (e, t, n, r) => {
	ol(e) ? el(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Wc(n, e)));
}, il = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		el(o, al(t, a), n, r);
	}
}, al = (e, t) => {
	let n = e, r = t.split(Kc), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Gc(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, ol = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, sl = "!", cl = 58, ll = 47, ul = 91, dl = 93, fl = 40, pl = 41, ml = 33, hl = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), gl = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === cl) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === ll) {
				a = s;
				continue;
			}
		}
		o === ul ? n++ : o === dl ? n-- : o === fl ? r++ : o === pl && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === ml ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === ml && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return hl(t, l, c, d);
}, _l = (e) => {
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
}, vl = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, yl = 4096, bl = 16384, xl = (e) => {
	let t = _l(e), n = Sl(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = Yc(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = gl(e);
		if (a) return vl;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return vl;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + sl : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > yl && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: gl,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > bl && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, Sl = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Cl = 500, wl = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = xl(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > Cl && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(Vs(e));
	return c.mergeString = o, c;
}, Tl = [], El = (e) => {
	let t = (t) => t[e] || Tl;
	return t.isThemeGetter = !0, t;
}, Dl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Ol = /^\((?:(\w[\w-]*):)?(.+)\)$/i, kl = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Al = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, jl = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Ml = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Nl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Pl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Fl = Number, Il = Number.isNaN, Ll = Number.isInteger, Rl = (e) => kl.test(e), zl = (e) => !!e && !Il(Fl(e)), Bl = (e) => !!e && Ll(Fl(e)), Vl = (e) => e.endsWith("%") && zl(e.slice(0, -1)), Hl = (e) => Al.test(e), Ul = () => !0, Wl = (e) => jl.test(e) && !Ml.test(e), Gl = () => !1, Kl = (e) => Nl.test(e), ql = (e) => Pl.test(e), Jl = (e) => !X(e) && !Z(e), Yl = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Xl = (e) => du(e, hu, Gl), X = (e) => Dl.test(e), Zl = (e) => du(e, gu, Wl), Ql = (e) => du(e, _u, zl), $l = (e) => du(e, yu, Ul), eu = (e) => du(e, vu, Gl), tu = (e) => du(e, pu, Gl), nu = (e) => du(e, mu, ql), ru = (e) => du(e, bu, Kl), Z = (e) => Ol.test(e), iu = (e) => fu(e, gu), au = (e) => fu(e, vu), ou = (e) => fu(e, pu), su = (e) => fu(e, hu), cu = (e) => fu(e, mu), lu = (e) => fu(e, bu, !0), uu = (e) => fu(e, yu, !0), du = (e, t, n) => {
	let r = Dl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, fu = (e, t, n = !1) => {
	let r = Ol.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, pu = (e) => e === "position" || e === "percentage", mu = (e) => e === "image" || e === "url", hu = (e) => e === "length" || e === "size" || e === "bg-size", gu = (e) => e === "length", _u = (e) => e === "number", vu = (e) => e === "family-name", yu = (e) => e === "number" || e === "weight", bu = (e) => e === "shadow", xu = () => {
	let e = El("color"), t = El("font"), n = El("text"), r = El("font-weight"), i = El("tracking"), a = El("leading"), o = El("breakpoint"), s = El("container"), c = El("spacing"), l = El("radius"), u = El("shadow"), d = El("inset-shadow"), f = El("text-shadow"), p = El("drop-shadow"), m = El("blur"), h = El("perspective"), g = El("aspect"), _ = El("ease"), v = El("animate"), y = () => [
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
		Z,
		X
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
		Z,
		X,
		c
	], T = () => [
		Rl,
		"full",
		"auto",
		...w()
	], ee = () => [
		Bl,
		"none",
		"subgrid",
		Z,
		X
	], te = () => [
		"auto",
		{ span: [
			"full",
			Bl,
			Z,
			X
		] },
		Bl,
		Z,
		X
	], ne = () => [
		Bl,
		"auto",
		Z,
		X
	], E = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		X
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
	], re = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], O = () => ["auto", ...w()], ie = () => [
		Rl,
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
	], ae = () => [
		Rl,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], oe = () => [
		Rl,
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
	], k = () => [
		e,
		Z,
		X
	], se = () => [
		...b(),
		ou,
		tu,
		{ position: [Z, X] }
	], ce = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], le = () => [
		"auto",
		"cover",
		"contain",
		su,
		Xl,
		{ size: [Z, X] }
	], ue = () => [
		Vl,
		iu,
		Zl
	], A = () => [
		"",
		"none",
		"full",
		l,
		Z,
		X
	], j = () => [
		"",
		zl,
		iu,
		Zl
	], de = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], fe = () => [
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
	], M = () => [
		zl,
		Vl,
		ou,
		tu
	], pe = () => [
		"",
		"none",
		m,
		Z,
		X
	], me = () => [
		"none",
		zl,
		Z,
		X
	], he = () => [
		"none",
		zl,
		Z,
		X
	], N = () => [
		zl,
		Z,
		X
	], ge = () => [
		Rl,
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
			blur: [Hl],
			breakpoint: [Hl],
			color: [Ul],
			container: [Hl],
			"drop-shadow": [Hl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Jl],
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
			"inset-shadow": [Hl],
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
			radius: [Hl],
			shadow: [Hl],
			spacing: ["px", zl],
			text: [Hl],
			"text-shadow": [Hl],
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
				Rl,
				X,
				Z,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				Z,
				X
			] }],
			"container-named": [Yl],
			columns: [{ columns: [
				zl,
				X,
				Z,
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
				Bl,
				"auto",
				Z,
				X
			] }],
			basis: [{ basis: [
				Rl,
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
				zl,
				Rl,
				"auto",
				"initial",
				"none",
				X
			] }],
			grow: [{ grow: [
				"",
				zl,
				Z,
				X
			] }],
			shrink: [{ shrink: [
				"",
				zl,
				Z,
				X
			] }],
			order: [{ order: [
				Bl,
				"first",
				"last",
				"none",
				Z,
				X
			] }],
			"grid-cols": [{ "grid-cols": ee() }],
			"col-start-end": [{ col: te() }],
			"col-start": [{ "col-start": ne() }],
			"col-end": [{ "col-end": ne() }],
			"grid-rows": [{ "grid-rows": ee() }],
			"row-start-end": [{ row: te() }],
			"row-start": [{ "row-start": ne() }],
			"row-end": [{ "row-end": ne() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": E() }],
			"auto-rows": [{ "auto-rows": E() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...D(), "normal"] }],
			"justify-items": [{ "justify-items": [...re(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...re()] }],
			"align-content": [{ content: ["normal", ...D()] }],
			"align-items": [{ items: [...re(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...re(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": D() }],
			"place-items": [{ "place-items": [...re(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...re()] }],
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
			m: [{ m: O() }],
			mx: [{ mx: O() }],
			my: [{ my: O() }],
			ms: [{ ms: O() }],
			me: [{ me: O() }],
			mbs: [{ mbs: O() }],
			mbe: [{ mbe: O() }],
			mt: [{ mt: O() }],
			mr: [{ mr: O() }],
			mb: [{ mb: O() }],
			ml: [{ ml: O() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: ie() }],
			"inline-size": [{ inline: ["auto", ...ae()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ae()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ae()] }],
			"block-size": [{ block: ["auto", ...oe()] }],
			"min-block-size": [{ "min-block": ["auto", ...oe()] }],
			"max-block-size": [{ "max-block": ["none", ...oe()] }],
			w: [{ w: [
				s,
				"screen",
				...ie()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ie()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ie()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ie()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ie()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...ie()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				iu,
				Zl
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				uu,
				$l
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
				Vl,
				X
			] }],
			"font-family": [{ font: [
				au,
				eu,
				t
			] }],
			"font-features": [{ "font-features": [X] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				Z,
				X
			] }],
			"line-clamp": [{ "line-clamp": [
				zl,
				"none",
				Z,
				Ql
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				Z,
				X
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				Z,
				X
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: k() }],
			"text-color": [{ text: k() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...de(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				zl,
				"from-font",
				"auto",
				Z,
				Zl
			] }],
			"text-decoration-color": [{ decoration: k() }],
			"underline-offset": [{ "underline-offset": [
				zl,
				"auto",
				Z,
				X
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
				Bl,
				Z,
				X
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
				Z,
				X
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
				Z,
				X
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
			"bg-position": [{ bg: se() }],
			"bg-repeat": [{ bg: ce() }],
			"bg-size": [{ bg: le() }],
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
						Bl,
						Z,
						X
					],
					radial: [
						"",
						Z,
						X
					],
					conic: [
						Bl,
						Z,
						X
					]
				},
				cu,
				nu
			] }],
			"bg-color": [{ bg: k() }],
			"gradient-from-pos": [{ from: ue() }],
			"gradient-via-pos": [{ via: ue() }],
			"gradient-to-pos": [{ to: ue() }],
			"gradient-from": [{ from: k() }],
			"gradient-via": [{ via: k() }],
			"gradient-to": [{ to: k() }],
			rounded: [{ rounded: A() }],
			"rounded-s": [{ "rounded-s": A() }],
			"rounded-e": [{ "rounded-e": A() }],
			"rounded-t": [{ "rounded-t": A() }],
			"rounded-r": [{ "rounded-r": A() }],
			"rounded-b": [{ "rounded-b": A() }],
			"rounded-l": [{ "rounded-l": A() }],
			"rounded-ss": [{ "rounded-ss": A() }],
			"rounded-se": [{ "rounded-se": A() }],
			"rounded-ee": [{ "rounded-ee": A() }],
			"rounded-es": [{ "rounded-es": A() }],
			"rounded-tl": [{ "rounded-tl": A() }],
			"rounded-tr": [{ "rounded-tr": A() }],
			"rounded-br": [{ "rounded-br": A() }],
			"rounded-bl": [{ "rounded-bl": A() }],
			"border-w": [{ border: j() }],
			"border-w-x": [{ "border-x": j() }],
			"border-w-y": [{ "border-y": j() }],
			"border-w-s": [{ "border-s": j() }],
			"border-w-e": [{ "border-e": j() }],
			"border-w-bs": [{ "border-bs": j() }],
			"border-w-be": [{ "border-be": j() }],
			"border-w-t": [{ "border-t": j() }],
			"border-w-r": [{ "border-r": j() }],
			"border-w-b": [{ "border-b": j() }],
			"border-w-l": [{ "border-l": j() }],
			"divide-x": [{ "divide-x": j() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": j() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...de(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...de(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: k() }],
			"border-color-x": [{ "border-x": k() }],
			"border-color-y": [{ "border-y": k() }],
			"border-color-s": [{ "border-s": k() }],
			"border-color-e": [{ "border-e": k() }],
			"border-color-bs": [{ "border-bs": k() }],
			"border-color-be": [{ "border-be": k() }],
			"border-color-t": [{ "border-t": k() }],
			"border-color-r": [{ "border-r": k() }],
			"border-color-b": [{ "border-b": k() }],
			"border-color-l": [{ "border-l": k() }],
			"divide-color": [{ divide: k() }],
			"outline-style": [{ outline: [
				...de(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				zl,
				Z,
				X
			] }],
			"outline-w": [{ outline: [
				"",
				zl,
				iu,
				Zl
			] }],
			"outline-color": [{ outline: k() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				lu,
				ru
			] }],
			"shadow-color": [{ shadow: k() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				lu,
				ru
			] }],
			"inset-shadow-color": [{ "inset-shadow": k() }],
			"ring-w": [{ ring: j() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: k() }],
			"ring-offset-w": [{ "ring-offset": [zl, Zl] }],
			"ring-offset-color": [{ "ring-offset": k() }],
			"inset-ring-w": [{ "inset-ring": j() }],
			"inset-ring-color": [{ "inset-ring": k() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				lu,
				ru
			] }],
			"text-shadow-color": [{ "text-shadow": k() }],
			opacity: [{ opacity: [
				zl,
				Z,
				X
			] }],
			"mix-blend": [{ "mix-blend": [
				...fe(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": fe() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [zl] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": M() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": M() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": k() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": k() }],
			"mask-image-t-from-pos": [{ "mask-t-from": M() }],
			"mask-image-t-to-pos": [{ "mask-t-to": M() }],
			"mask-image-t-from-color": [{ "mask-t-from": k() }],
			"mask-image-t-to-color": [{ "mask-t-to": k() }],
			"mask-image-r-from-pos": [{ "mask-r-from": M() }],
			"mask-image-r-to-pos": [{ "mask-r-to": M() }],
			"mask-image-r-from-color": [{ "mask-r-from": k() }],
			"mask-image-r-to-color": [{ "mask-r-to": k() }],
			"mask-image-b-from-pos": [{ "mask-b-from": M() }],
			"mask-image-b-to-pos": [{ "mask-b-to": M() }],
			"mask-image-b-from-color": [{ "mask-b-from": k() }],
			"mask-image-b-to-color": [{ "mask-b-to": k() }],
			"mask-image-l-from-pos": [{ "mask-l-from": M() }],
			"mask-image-l-to-pos": [{ "mask-l-to": M() }],
			"mask-image-l-from-color": [{ "mask-l-from": k() }],
			"mask-image-l-to-color": [{ "mask-l-to": k() }],
			"mask-image-x-from-pos": [{ "mask-x-from": M() }],
			"mask-image-x-to-pos": [{ "mask-x-to": M() }],
			"mask-image-x-from-color": [{ "mask-x-from": k() }],
			"mask-image-x-to-color": [{ "mask-x-to": k() }],
			"mask-image-y-from-pos": [{ "mask-y-from": M() }],
			"mask-image-y-to-pos": [{ "mask-y-to": M() }],
			"mask-image-y-from-color": [{ "mask-y-from": k() }],
			"mask-image-y-to-color": [{ "mask-y-to": k() }],
			"mask-image-radial": [{ "mask-radial": [Z, X] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": M() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": M() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": k() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": k() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [zl] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": M() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": M() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": k() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": k() }],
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
			"mask-position": [{ mask: se() }],
			"mask-repeat": [{ mask: ce() }],
			"mask-size": [{ mask: le() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				Z,
				X
			] }],
			filter: [{ filter: [
				"",
				"none",
				Z,
				X
			] }],
			blur: [{ blur: pe() }],
			brightness: [{ brightness: [
				zl,
				Z,
				X
			] }],
			contrast: [{ contrast: [
				zl,
				Z,
				X
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				lu,
				ru
			] }],
			"drop-shadow-color": [{ "drop-shadow": k() }],
			grayscale: [{ grayscale: [
				"",
				zl,
				Z,
				X
			] }],
			"hue-rotate": [{ "hue-rotate": [
				zl,
				Z,
				X
			] }],
			invert: [{ invert: [
				"",
				zl,
				Z,
				X
			] }],
			saturate: [{ saturate: [
				zl,
				Z,
				X
			] }],
			sepia: [{ sepia: [
				"",
				zl,
				Z,
				X
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Z,
				X
			] }],
			"backdrop-blur": [{ "backdrop-blur": pe() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				zl,
				Z,
				X
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				zl,
				Z,
				X
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				zl,
				Z,
				X
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				zl,
				Z,
				X
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				zl,
				Z,
				X
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				zl,
				Z,
				X
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				zl,
				Z,
				X
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				zl,
				Z,
				X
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
				Z,
				X
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				zl,
				"initial",
				Z,
				X
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				Z,
				X
			] }],
			delay: [{ delay: [
				zl,
				Z,
				X
			] }],
			animate: [{ animate: [
				"none",
				v,
				Z,
				X
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				Z,
				X
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: me() }],
			"rotate-x": [{ "rotate-x": me() }],
			"rotate-y": [{ "rotate-y": me() }],
			"rotate-z": [{ "rotate-z": me() }],
			scale: [{ scale: he() }],
			"scale-x": [{ "scale-x": he() }],
			"scale-y": [{ "scale-y": he() }],
			"scale-z": [{ "scale-z": he() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: N() }],
			"skew-x": [{ "skew-x": N() }],
			"skew-y": [{ "skew-y": N() }],
			transform: [{ transform: [
				Z,
				X,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ge() }],
			"translate-x": [{ "translate-x": ge() }],
			"translate-y": [{ "translate-y": ge() }],
			"translate-z": [{ "translate-z": ge() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Bl,
				Z,
				X
			] }],
			accent: [{ accent: k() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: k() }],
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
				Z,
				X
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": k() }],
			"scrollbar-track-color": [{ "scrollbar-track": k() }],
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
				Z,
				X
			] }],
			fill: [{ fill: ["none", ...k()] }],
			"stroke-w": [{ stroke: [
				zl,
				iu,
				Zl,
				Ql
			] }],
			stroke: [{ stroke: ["none", ...k()] }],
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
}, Su = (e, { extend: t = {}, override: n = {} }) => (wu(e.theme, n.theme), wu(e.classGroups, n.classGroups), wu(e.conflictingClassGroups, n.conflictingClassGroups), wu(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), Cu(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), Cu(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), Tu(e.theme, t.theme), Tu(e.classGroups, t.classGroups), Tu(e.conflictingClassGroups, t.conflictingClassGroups), Tu(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), Eu(e, t, "postfixLookupClassGroups"), Eu(e, t, "orderSensitiveModifiers"), e), Cu = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, wu = (e, t) => {
	if (t) for (let n in t) Cu(e, n, t[n]);
}, Tu = (e, t) => {
	if (t) for (let n in t) Eu(e, t, n);
}, Eu = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, Du = (e) => wl(e ? typeof e == "function" ? () => e(xu()) : () => Su(xu(), e) : xu), Ou = (e) => {
	if (Js(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !Js(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, ku = (e) => {
	let t = Du(Ou(e));
	return (e) => t.mergeString(e);
}, Au, ju = () => (Au ||= Du(), Au), Mu = () => ((!pc.cachedTwMerge || pc.didTwMergeConfigChange) && (pc.didTwMergeConfigChange = !1, pc.cachedTwMerge = ku(pc.cachedTwMergeConfig)), pc.cachedTwMerge), Nu = (e) => {
	let t = e?.twMergeConfig;
	t && !Js(t) && (Ys(t, pc.cachedTwMergeConfig) || (pc.cachedTwMergeConfig = t, pc.didTwMergeConfigChange = !0));
}, Pu = (e) => Vs(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var Fu = pc.reset.bind(pc);
pc.reset = () => {
	Au = void 0, Fu();
};
var Iu = (e, t) => {
	let n = Pu(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (Nu(t), (t?.twMergeConfig && !Js(t.twMergeConfig) ? Mu() : ju().mergeString)(n) || void 0);
}, Lu = Hc((e, ...t) => Iu(t, e)), Ru = Lu.tv;
Lu.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var zu = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Bu = (e, t) => ({
	classGroupId: e,
	validator: t
}), Vu = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Hu = "-", Uu = [], Wu = "arbitrary..", Gu = (e) => {
	let t = Ju(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return qu(e);
			let n = e.split(Hu);
			return Ku(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? zu(i, t) : t : i || Uu;
			}
			return n[e] || Uu;
		}
	};
}, Ku = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Ku(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Hu) : e.slice(t).join(Hu), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, qu = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Wu + r : void 0;
})(), Ju = (e) => {
	let { theme: t, classGroups: n } = e;
	return Yu(n, t);
}, Yu = (e, t) => {
	let n = Vu();
	for (let r in e) Xu(e[r], n, r, t);
	return n;
}, Xu = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Zu(e[a], t, n, r);
}, Zu = (e, t, n, r) => {
	typeof e == "string" ? Qu(e, t, n) : typeof e == "function" ? $u(e, t, n, r) : ed(e, t, n, r);
}, Qu = (e, t, n) => {
	let r = e === "" ? t : td(t, e);
	r.classGroupId = n;
}, $u = (e, t, n, r) => {
	nd(e) ? Xu(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Bu(n, e)));
}, ed = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Xu(o, td(t, a), n, r);
	}
}, td = (e, t) => {
	let n = e, r = t.split(Hu), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Vu(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, nd = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, rd = (e) => {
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
}, id = "!", ad = ":", od = [], sd = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), cd = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === ad) {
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
		s.endsWith(id) ? (c = s.slice(0, -1), l = !0) : s.startsWith(id) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(id) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return sd(t, l, c, d);
	};
	if (t) {
		let e = t + ad, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : sd(od, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, ld = (e) => {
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
}, ud = (e) => ({
	cache: rd(e.cacheSize),
	parseClassName: cd(e),
	sortModifiers: ld(e),
	postfixLookupClassGroupIds: dd(e),
	...Gu(e)
}), dd = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, fd = /\s+/, pd = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(fd), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + id : _, y = v + g;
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
}, md = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = hd(n)) && (i && (i += " "), i += r);
	return i;
}, hd = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = hd(e[r])) && (n && (n += " "), n += t);
	return n;
}, gd = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = ud(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = pd(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(md(...e));
}, _d = [], vd = (e) => {
	let t = (t) => t[e] || _d;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, yd = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, bd = /^\((?:(\w[\w-]*):)?(.+)\)$/i, xd = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Sd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Cd = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, wd = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, Td = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Ed = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Dd = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Od = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, kd = (e) => xd.test(e), Ad = (e) => !!e && !Number.isNaN(Number(e)), jd = (e) => !!e && Number.isInteger(Number(e)), Md = (e) => e.endsWith("%") && Ad(e.slice(0, -1)), Nd = (e) => Sd.test(e), Pd = () => !0, Fd = (e) => (Cd.test(e) || wd.test(e)) && !Td.test(e), Id = (e) => Ed.test(e) && !Td.test(e), Ld = () => !1, Rd = (e) => Dd.test(e), zd = (e) => Od.test(e), Bd = (e) => !Q(e) && !$(e), Vd = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Hd = (e) => of(e, uf, Ld), Q = (e) => yd.test(e), Ud = (e) => of(e, df, Fd), Wd = (e) => of(e, ff, Id), Gd = (e) => of(e, pf, Ad), Kd = (e) => of(e, hf, Pd), qd = (e) => of(e, mf, Ld), Jd = (e) => of(e, cf, Ld), Yd = (e) => of(e, lf, zd), Xd = (e) => of(e, gf, Rd), $ = (e) => bd.test(e), Zd = (e) => sf(e, df), Qd = (e) => sf(e, ff, !0), $d = (e) => sf(e, mf), ef = (e) => sf(e, cf), tf = (e) => sf(e, uf), nf = (e) => sf(e, lf), rf = (e) => sf(e, gf, !0), af = (e) => sf(e, hf, !0), of = (e, t, n) => {
	let r = yd.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, sf = (e, t, n = !1) => {
	let r = bd.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, cf = (e) => e === "position" || e === "percentage", lf = (e) => e === "image" || e === "url", uf = (e) => e === "length" || e === "size" || e === "bg-size", df = (e) => e === "length", ff = (e) => e !== "color", pf = (e) => e === "number", mf = (e) => e === "family-name", hf = (e) => e === "number" || e === "weight", gf = (e) => e === "shadow", _f = /*#__PURE__*/ gd(() => {
	let e = vd("color"), t = vd("font"), n = vd("text"), r = vd("font-weight"), i = vd("tracking"), a = vd("leading"), o = vd("breakpoint"), s = vd("container"), c = vd("spacing"), l = vd("radius"), u = vd("shadow"), d = vd("inset-shadow"), f = vd("text-shadow"), p = vd("drop-shadow"), m = vd("blur"), h = vd("perspective"), g = vd("aspect"), _ = vd("ease"), v = vd("animate"), y = () => [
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
		kd,
		"full",
		"auto",
		...w()
	], ee = () => [
		jd,
		"none",
		"subgrid",
		$,
		Q
	], te = () => [
		"auto",
		{ span: [
			"full",
			jd,
			$,
			Q
		] },
		jd,
		$,
		Q
	], ne = () => [
		jd,
		"auto",
		$,
		Q
	], E = () => [
		"auto",
		"min",
		"max",
		"fr",
		Ad,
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
	], re = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], O = () => ["auto", ...w()], ie = () => [
		kd,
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
	], ae = () => [
		s,
		kd,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], oe = () => [
		kd,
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
	], k = () => [
		e,
		$,
		Q
	], se = () => [
		...b(),
		ef,
		Jd,
		{ position: [$, Q] }
	], ce = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], le = () => [
		"auto",
		"cover",
		"contain",
		tf,
		Hd,
		{ size: [$, Q] }
	], ue = () => [
		Md,
		Zd,
		Ud
	], A = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], j = () => [
		"",
		Ad,
		Zd,
		Ud
	], de = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], fe = () => [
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
	], M = () => [
		Ad,
		Md,
		Qd,
		Wd
	], pe = () => [
		"",
		"none",
		m,
		$,
		Q
	], me = () => [
		"none",
		Ad,
		$,
		Q
	], he = () => [
		"none",
		Ad,
		$,
		Q
	], N = () => [
		Ad,
		$,
		Q
	], ge = () => [
		kd,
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
			blur: [Nd],
			breakpoint: [Nd],
			color: [Pd],
			container: [Nd],
			"drop-shadow": [Nd],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Bd],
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
			"inset-shadow": [Nd],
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
			radius: [Nd],
			shadow: [Nd],
			spacing: ["px", Ad],
			text: [Nd],
			"text-shadow": [Nd],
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
				kd,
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
			"container-named": [Vd],
			columns: [{ columns: [
				Ad,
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
				jd,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				kd,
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
				Ad,
				kd,
				"auto",
				"initial",
				"none",
				$,
				Q
			] }],
			grow: [{ grow: [
				"",
				Ad,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Ad,
				$,
				Q
			] }],
			order: [{ order: [
				jd,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": ee() }],
			"col-start-end": [{ col: te() }],
			"col-start": [{ "col-start": ne() }],
			"col-end": [{ "col-end": ne() }],
			"grid-rows": [{ "grid-rows": ee() }],
			"row-start-end": [{ row: te() }],
			"row-start": [{ "row-start": ne() }],
			"row-end": [{ "row-end": ne() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": E() }],
			"auto-rows": [{ "auto-rows": E() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...D(), "normal"] }],
			"justify-items": [{ "justify-items": [...re(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...re()] }],
			"align-content": [{ content: ["normal", ...D()] }],
			"align-items": [{ items: [...re(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...re(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": D() }],
			"place-items": [{ "place-items": [...re(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...re()] }],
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
			m: [{ m: O() }],
			mx: [{ mx: O() }],
			my: [{ my: O() }],
			ms: [{ ms: O() }],
			me: [{ me: O() }],
			mbs: [{ mbs: O() }],
			mbe: [{ mbe: O() }],
			mt: [{ mt: O() }],
			mr: [{ mr: O() }],
			mb: [{ mb: O() }],
			ml: [{ ml: O() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: ie() }],
			"inline-size": [{ inline: ["auto", ...ae()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ae()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ae()] }],
			"block-size": [{ block: ["auto", ...oe()] }],
			"min-block-size": [{ "min-block": ["auto", ...oe()] }],
			"max-block-size": [{ "max-block": ["none", ...oe()] }],
			w: [{ w: [
				s,
				"screen",
				...ie()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ie()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ie()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ie()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ie()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...ie()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Zd,
				Ud
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				af,
				Kd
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
				Md,
				$,
				Q
			] }],
			"font-family": [{ font: [
				$d,
				qd,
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
				Ad,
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
			"placeholder-color": [{ placeholder: k() }],
			"text-color": [{ text: k() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...de(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Ad,
				"from-font",
				"auto",
				Zd,
				ef,
				Ud
			] }],
			"text-decoration-color": [{ decoration: k() }],
			"underline-offset": [{ "underline-offset": [
				Ad,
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
				jd,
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
			"bg-position": [{ bg: se() }],
			"bg-repeat": [{ bg: ce() }],
			"bg-size": [{ bg: le() }],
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
						jd,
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
						jd,
						$,
						Q
					]
				},
				nf,
				Yd
			] }],
			"bg-color": [{ bg: k() }],
			"gradient-from-pos": [{ from: ue() }],
			"gradient-via-pos": [{ via: ue() }],
			"gradient-to-pos": [{ to: ue() }],
			"gradient-from": [{ from: k() }],
			"gradient-via": [{ via: k() }],
			"gradient-to": [{ to: k() }],
			rounded: [{ rounded: A() }],
			"rounded-s": [{ "rounded-s": A() }],
			"rounded-e": [{ "rounded-e": A() }],
			"rounded-t": [{ "rounded-t": A() }],
			"rounded-r": [{ "rounded-r": A() }],
			"rounded-b": [{ "rounded-b": A() }],
			"rounded-l": [{ "rounded-l": A() }],
			"rounded-ss": [{ "rounded-ss": A() }],
			"rounded-se": [{ "rounded-se": A() }],
			"rounded-ee": [{ "rounded-ee": A() }],
			"rounded-es": [{ "rounded-es": A() }],
			"rounded-tl": [{ "rounded-tl": A() }],
			"rounded-tr": [{ "rounded-tr": A() }],
			"rounded-br": [{ "rounded-br": A() }],
			"rounded-bl": [{ "rounded-bl": A() }],
			"border-w": [{ border: j() }],
			"border-w-x": [{ "border-x": j() }],
			"border-w-y": [{ "border-y": j() }],
			"border-w-s": [{ "border-s": j() }],
			"border-w-e": [{ "border-e": j() }],
			"border-w-bs": [{ "border-bs": j() }],
			"border-w-be": [{ "border-be": j() }],
			"border-w-t": [{ "border-t": j() }],
			"border-w-r": [{ "border-r": j() }],
			"border-w-b": [{ "border-b": j() }],
			"border-w-l": [{ "border-l": j() }],
			"divide-x": [{ "divide-x": j() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": j() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...de(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...de(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: k() }],
			"border-color-x": [{ "border-x": k() }],
			"border-color-y": [{ "border-y": k() }],
			"border-color-s": [{ "border-s": k() }],
			"border-color-e": [{ "border-e": k() }],
			"border-color-bs": [{ "border-bs": k() }],
			"border-color-be": [{ "border-be": k() }],
			"border-color-t": [{ "border-t": k() }],
			"border-color-r": [{ "border-r": k() }],
			"border-color-b": [{ "border-b": k() }],
			"border-color-l": [{ "border-l": k() }],
			"divide-color": [{ divide: k() }],
			"outline-style": [{ outline: [
				...de(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Ad,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Ad,
				Zd,
				Ud
			] }],
			"outline-color": [{ outline: k() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				rf,
				Xd
			] }],
			"shadow-color": [{ shadow: k() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				rf,
				Xd
			] }],
			"inset-shadow-color": [{ "inset-shadow": k() }],
			"ring-w": [{ ring: j() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: k() }],
			"ring-offset-w": [{ "ring-offset": [Ad, Ud] }],
			"ring-offset-color": [{ "ring-offset": k() }],
			"inset-ring-w": [{ "inset-ring": j() }],
			"inset-ring-color": [{ "inset-ring": k() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				rf,
				Xd
			] }],
			"text-shadow-color": [{ "text-shadow": k() }],
			opacity: [{ opacity: [
				Ad,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...fe(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": fe() }],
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
				Ad,
				$,
				Q
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": M() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": M() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": k() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": k() }],
			"mask-image-t-from-pos": [{ "mask-t-from": M() }],
			"mask-image-t-to-pos": [{ "mask-t-to": M() }],
			"mask-image-t-from-color": [{ "mask-t-from": k() }],
			"mask-image-t-to-color": [{ "mask-t-to": k() }],
			"mask-image-r-from-pos": [{ "mask-r-from": M() }],
			"mask-image-r-to-pos": [{ "mask-r-to": M() }],
			"mask-image-r-from-color": [{ "mask-r-from": k() }],
			"mask-image-r-to-color": [{ "mask-r-to": k() }],
			"mask-image-b-from-pos": [{ "mask-b-from": M() }],
			"mask-image-b-to-pos": [{ "mask-b-to": M() }],
			"mask-image-b-from-color": [{ "mask-b-from": k() }],
			"mask-image-b-to-color": [{ "mask-b-to": k() }],
			"mask-image-l-from-pos": [{ "mask-l-from": M() }],
			"mask-image-l-to-pos": [{ "mask-l-to": M() }],
			"mask-image-l-from-color": [{ "mask-l-from": k() }],
			"mask-image-l-to-color": [{ "mask-l-to": k() }],
			"mask-image-x-from-pos": [{ "mask-x-from": M() }],
			"mask-image-x-to-pos": [{ "mask-x-to": M() }],
			"mask-image-x-from-color": [{ "mask-x-from": k() }],
			"mask-image-x-to-color": [{ "mask-x-to": k() }],
			"mask-image-y-from-pos": [{ "mask-y-from": M() }],
			"mask-image-y-to-pos": [{ "mask-y-to": M() }],
			"mask-image-y-from-color": [{ "mask-y-from": k() }],
			"mask-image-y-to-color": [{ "mask-y-to": k() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": M() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": M() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": k() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": k() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": x() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				Ad,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": M() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": M() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": k() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": k() }],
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
			"mask-position": [{ mask: se() }],
			"mask-repeat": [{ mask: ce() }],
			"mask-size": [{ mask: le() }],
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
			blur: [{ blur: pe() }],
			brightness: [{ brightness: [
				Ad,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Ad,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				rf,
				Xd
			] }],
			"drop-shadow-color": [{ "drop-shadow": k() }],
			grayscale: [{ grayscale: [
				"",
				Ad,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Ad,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Ad,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Ad,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Ad,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": pe() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Ad,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Ad,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Ad,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Ad,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Ad,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Ad,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Ad,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Ad,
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
				Ad,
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
				Ad,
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
			rotate: [{ rotate: me() }],
			"rotate-x": [{ "rotate-x": me() }],
			"rotate-y": [{ "rotate-y": me() }],
			"rotate-z": [{ "rotate-z": me() }],
			scale: [{ scale: he() }],
			"scale-x": [{ "scale-x": he() }],
			"scale-y": [{ "scale-y": he() }],
			"scale-z": [{ "scale-z": he() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: N() }],
			"skew-x": [{ "skew-x": N() }],
			"skew-y": [{ "skew-y": N() }],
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
			translate: [{ translate: ge() }],
			"translate-x": [{ "translate-x": ge() }],
			"translate-y": [{ "translate-y": ge() }],
			"translate-z": [{ "translate-z": ge() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				jd,
				$,
				Q
			] }],
			accent: [{ accent: k() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: k() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": k() }],
			"scrollbar-track-color": [{ "scrollbar-track": k() }],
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
			fill: [{ fill: ["none", ...k()] }],
			"stroke-w": [{ stroke: [
				Ad,
				Zd,
				Ud,
				Gd
			] }],
			stroke: [{ stroke: ["none", ...k()] }],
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
}), vf = (...e) => _f(Oa(e)), yf = Ru({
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
}), bf = /* @__PURE__ */ new Set([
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
]), xf = /* @__PURE__ */ G("<a><!></a>"), Sf = /* @__PURE__ */ G("<button><!></button>");
function Cf(e, t) {
	Ze(t, !0);
	let n = Zo(t, "variant", 3, "default"), r = Zo(t, "size", 3, "default"), i = Zo(t, "ref", 15, null), a = Zo(t, "href", 3, void 0), o = Zo(t, "type", 3, "button"), s = /* @__PURE__ */ Jo(t, bf);
	var c = ga(), l = xn(c), u = (e) => {
		var o = xf();
		Co(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => vf(yf({
			variant: n(),
			size: r()
		}), t.class)]), Ya(z(o), () => t.children ?? f), F(o), Fo(o, (e) => i(e), () => i()), K(e, o);
	}, d = (e) => {
		var a = Sf();
		Co(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => vf(yf({
			variant: n(),
			size: r()
		}), t.class)]), Ya(z(a), () => t.children ?? f), F(a), Fo(a, (e) => i(e), () => i()), K(e, a);
	};
	J(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), K(e, c), Qe();
}
// src/lib/components/LanguageSwitch.svelte
var wf = /* @__PURE__ */ G("<!> <span> </span>", 1);
function Tf(e, t) {
	Ze(t, !0);
	let n = () => Wo(Cs, "$language", i), r = () => Wo(ws, "$t", i), [i, a] = Go(), o = /* @__PURE__ */ I(() => n() === "en"), s = /* @__PURE__ */ I(() => r()("ZH · 切换到英文", "EN · Switch to Simplified Chinese"));
	Cf(e, {
		variant: "ghost",
		class: "language-switch min-h-(--control-height-compact) focus-visible:ring-0",
		get "aria-label"() {
			return U(s);
		},
		get title() {
			return U(s);
		},
		onclick: () => Ts(U(o) ? "zh-CN" : "en"),
		children: (e, t) => {
			var n = wf(), r = xn(n);
			zs(r, { "aria-hidden": "true" });
			var i = B(V(r, 2), !0);
			H(() => q(i, U(o) ? "EN" : "ZH")), K(e, n);
		},
		$$slots: { default: !0 }
	}), Qe(), a();
}
// src/lib/download.ts
function Ef(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, r.click(), window.setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
// src/api.ts
async function Df(e, t = {}) {
	let n = await fetch(e, {
		credentials: "same-origin",
		...t,
		headers: {
			...t.body ? { "Content-Type": "application/json" } : {},
			...t.headers ?? {}
		}
	});
	if (!n.ok) throw new jf(n, e);
	if (n.status === 204) return;
	let r = await n.json();
	return r && Object.hasOwn(r, "data") ? r.data : r;
}
var Of = (e) => ({
	method: "POST",
	body: JSON.stringify(e)
}), kf = (e) => ({
	method: "PATCH",
	body: JSON.stringify(e)
}), Af = {
	access: () => Df("/api/access", { cache: "no-store" }),
	me: () => Df("/api/auth/me"),
	login: (e) => Df("/api/auth/login", Of(e)),
	register: (e) => Df("/api/auth/register", Of(e)),
	logout: () => Df("/api/auth/logout", Of({})),
	workspace: () => Df("/api/workspace"),
	settings: () => Df("/api/settings"),
	saveSettings: (e) => Df("/api/settings", {
		method: "PUT",
		body: JSON.stringify(e)
	}),
	createTask: (e) => Df("/api/tasks", Of(e)),
	updateTask: (e, t) => Df(`/api/tasks/${encodeURIComponent(e)}`, kf(t)),
	deleteTask: (e, t) => Df(`/api/tasks/${encodeURIComponent(e)}`, {
		method: "DELETE",
		body: JSON.stringify({ revision: t })
	}),
	acknowledgeReminder: (e, t, n) => Df(`/api/tasks/${encodeURIComponent(e)}/reminder-ack`, {
		method: "PUT",
		body: JSON.stringify({
			version: t,
			at: n
		})
	}),
	batchStatus: (e, t) => Df("/api/tasks/batch-status", kf({
		items: e,
		status: t
	})),
	createProject: (e) => Df("/api/projects", Of(e)),
	createAppointment: (e) => Df("/api/appointments", Of(e)),
	createEntry: (e) => Df("/api/entries", Of(e)),
	updateEntry: (e, t) => Df(`/api/entries/${encodeURIComponent(e)}`, kf(t)),
	deleteEntry: (e) => Df(`/api/entries/${encodeURIComponent(e)}`, { method: "DELETE" }),
	async downloadAttachment(e, t) {
		let n = `/api/entries/${encodeURIComponent(e)}/attachment`, r = await fetch(n, {
			credentials: "same-origin",
			redirect: "error"
		});
		if (!r.ok) throw new jf(r, n);
		Ef(await r.blob(), t);
	},
	message: (e) => Df("/api/messages", Of({ text: e })),
	like: (e, t) => Df(`/api/messages/${encodeURIComponent(e)}/like`, {
		method: "PUT",
		body: JSON.stringify({ liked: t })
	})
}, jf = class extends Error {
	path;
	status;
	trace;
	constructor(e, t) {
		super(`HTTP ${e.status}`), this.path = t, this.status = e.status;
		let n = e.headers.get("x-trace-id");
		this.trace = n && /^[a-f0-9]{32}$/.test(n) ? n : null;
	}
}, Mf = {
	400: ["请求内容无效，请检查后重试。", "Check the details and try again."],
	401: ["请重新登录。", "Please sign in again."],
	403: ["当前操作不被允许。", "This action is not allowed."],
	404: ["未找到该记录。", "The requested item was not found."],
	409: ["数据已变化或存在冲突，请刷新后重试。", "The data changed or conflicts with an existing record. Refresh and try again."],
	413: ["请求内容超过允许大小。", "The request exceeds the allowed size."],
	429: ["操作过于频繁，请稍后重试。", "Too many requests. Please try again later."],
	503: ["服务暂时不可用，请稍后重试。", "The service is temporarily unavailable. Please try again later."]
};
function Nf(e, t) {
	if (e instanceof jf) {
		if (e.status === 401 && e.path === "/api/auth/login") return t("账号或密码错误，或账号已停用。", "Incorrect account or password, or the account is disabled.");
		if (e.status === 409 && e.path === "/api/auth/register") return t("用户名或邮箱已被使用。", "This username or email is already in use.");
		let n = t(...Mf[e.status] ?? ["请求失败，请稍后重试。", "The request failed. Please try again."]);
		return e.status >= 500 && e.trace ? `${n} ${t("追踪号", "Trace ID")}: ${e.trace}` : n;
	}
	return t("操作失败，请稍后重试。", "The operation failed. Please try again.");
}
// src/auth/Login.svelte
var Pf = /* @__PURE__ */ G("<p class=\"auth-error\" role=\"alert\"> </p>"), Ff = /* @__PURE__ */ G("<p class=\"auth-feedback\" role=\"status\"> </p>"), If = /* @__PURE__ */ G("<p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p>"), Lf = /* @__PURE__ */ G("<div class=\"auth-page\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"identifier\" autocomplete=\"username\" autocapitalize=\"none\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"current-password\" required=\"\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <div class=\"auth-options\"><label class=\"auth-check\"><input type=\"checkbox\" name=\"remember\"/> </label> <button type=\"button\" class=\"auth-link\"> </button></div> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <!></form></div></div></div>");
function Rf(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", i), r = () => Wo(t.canRegister, "$canRegister", i), [i, a] = Go(), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(void 0), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(void 0);
	async function u(e) {
		if (e.preventDefault(), U(c)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("identifier") ?? "").trim(), i = String(n.get("password") ?? ""), a = n.has("remember");
		R(c, !0), R(s, void 0), R(l, void 0);
		try {
			await Af.login({
				identifier: r,
				password: i,
				remember: a
			}), t.switchTo("workbench");
		} catch (e) {
			R(s, (t) => Nf(e, t));
		} finally {
			R(c, !1);
		}
	}
	var d = Lf(), f = z(d), p = z(f);
	Is(p, {});
	var m = V(p, 2), h = z(m);
	Tf(z(h), {}), F(h);
	var g = V(h, 2), _ = z(g), v = B(_, !0), y = V(_, 2), b = B(y, !0), x = V(y, 2), S = (e) => {
		var t = Pf(), r = B(t, !0);
		H((e) => q(r, e), [() => U(s)(n())]), K(e, t);
	};
	J(x, (e) => {
		U(s) && e(S);
	});
	var C = V(x, 2), w = (e) => {
		var t = Ff(), r = B(t, !0);
		H((e) => q(r, e), [() => U(l)(n())]), K(e, t);
	};
	J(C, (e) => {
		U(l) && e(w);
	});
	var T = V(C, 2), ee = z(T);
	ys(z(ee), {
		size: 18,
		"aria-hidden": "true"
	}), F(ee);
	var te = V(ee);
	Y(te, "spellcheck", !1), F(T);
	var ne = V(T, 2), E = z(ne);
	gs(z(E), {
		size: 18,
		"aria-hidden": "true"
	}), F(E);
	var D = V(E, 2), re = V(D, 2), O = z(re), ie = (e) => {
		ps(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, ae = (e) => {
		us(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	J(O, (e) => {
		U(o) ? e(ie) : e(ae, -1);
	}), F(re), F(ne);
	var oe = V(ne, 2), k = z(oe), se = V(z(k));
	F(k);
	var ce = V(k, 2), le = B(ce, !0);
	F(oe);
	var ue = V(oe, 2), A = B(ue, !0), j = V(ue, 2), de = B(z(j), !0);
	F(j);
	var fe = V(j, 2), M = z(fe), pe = V(M, 2), me = V(pe, 2);
	F(fe);
	var he = V(fe, 2), N = (e) => {
		var r = If(), i = z(r), a = V(i), o = B(a, !0);
		F(r), H((e, t) => {
			q(i, `${e ?? ""} `), q(o, t);
		}, [() => n()("还没有账号？", "Don't have an account?"), () => n()("立即注册", "Sign up now")]), W("click", a, () => t.switchTo("register")), K(e, r);
	};
	J(he, (e) => {
		r() && e(N);
	}), F(g), F(m), F(f), F(d), H((e, t, n, r, i, a, s, l, u, d, f, p, m, h) => {
		q(v, e), q(b, t), Y(te, "aria-label", n), Y(te, "placeholder", r), Y(D, "type", U(o) ? "text" : "password"), Y(D, "aria-label", i), Y(D, "placeholder", a), Y(re, "aria-label", s), q(se, ` ${l ?? ""}`), q(le, u), ue.disabled = U(c), q(A, d), q(de, f), Y(M, "aria-label", p), Y(pe, "aria-label", m), Y(me, "aria-label", h);
	}, [
		() => n()("欢迎回来", "Welcome back"),
		() => n()("登录您的 AutoOwl 账号", "Sign in to your AutoOwl account"),
		() => n()("用户名或邮箱", "Username or email"),
		() => n()("请输入用户名或邮箱", "Enter your username or email"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => U(o) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("记住登录", "Remember me"),
		() => n()("忘记密码？", "Forgot password?"),
		() => U(c) ? n()("登录中…", "Signing in…") : n()("登录", "Sign in"),
		() => n()("或使用以下方式登录", "Or sign in with"),
		() => n()("Apple 登录（不可用）", "Apple sign-in (unavailable)"),
		() => n()("Google 登录（不可用）", "Google sign-in (unavailable)"),
		() => n()("更多登录方式（不可用）", "More sign-in options (unavailable)")
	]), na("submit", g, u), W("click", re, () => R(o, !U(o))), W("click", ce, () => R(l, (e) => e("找回密码暂未接入", "Password recovery is not available yet"))), W("click", M, () => R(l, (e) => e("Apple 登录暂不可用", "Apple sign-in is not available yet"))), W("click", pe, () => R(l, (e) => e("Google 登录暂不可用", "Google sign-in is not available yet"))), W("click", me, () => R(l, (e) => e("其他登录方式暂不可用", "Other sign-in options are not available yet"))), K(e, d), Qe(), a();
}
ra(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/mail.svelte
var zf = {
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
zf.node;
var Bf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vf(e, t) {
	let n = /* @__PURE__ */ Jo(t, Bf);
	ss(e, Xo(() => n, { get icon() {
		return zf;
	} }));
}
// src/desktop.ts
var Hf = window.porticoDesktop, Uf = Ro(null, (e) => {
	let t = !0;
	return Hf?.ready.then((n) => {
		n && t && e(Hf);
	}), () => {
		t = !1;
	};
}), Wf = /* @__PURE__ */ G("<p class=\"auth-error\" role=\"alert\"> </p>"), Gf = /* @__PURE__ */ G("<p class=\"auth-feedback\" role=\"status\"> </p>"), Kf = /* @__PURE__ */ G("<div class=\"auth-page auth-register\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"name\" autocomplete=\"nickname\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"email\" name=\"email\" autocomplete=\"username\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"confirm\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-check auth-terms\"><input type=\"checkbox\" name=\"agreed\"/><span> <button type=\"button\" class=\"auth-link\"> </button> <button type=\"button\" class=\"auth-link\"> </button></span></label> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function qf(e, t) {
	Ze(t, !0);
	let n = () => Wo(Uf, "$desktop", i), r = () => Wo(ws, "$t", i), [i, a] = Go(), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(void 0), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(void 0);
	async function f(e) {
		if (e.preventDefault(), U(l) || U(u)) return;
		let r = new FormData(e.currentTarget), i = String(r.get("name") ?? "").trim(), a = String(r.get("email") ?? "").trim(), o = String(r.get("password") ?? ""), s = String(r.get("confirm") ?? "");
		if (!i) R(c, (e) => e("请输入用户名", "Enter a username"));
		else if (i.includes("@")) R(c, (e) => e("用户名不能包含 @。", "Usernames cannot contain @."));
		else if (o.length < 8) R(c, (e) => e("密码至少 8 个字符", "Password must be at least 8 characters"));
		else if (o !== s) R(c, (e) => e("两次输入的密码不一致", "Passwords do not match"));
		else if (!r.has("agreed")) R(c, (e) => e("请先同意用户协议和隐私政策", "Please agree to the Terms of Service and Privacy Policy"));
		else {
			R(l, !0), R(c, void 0), R(d, void 0);
			try {
				n() ? (await n().call("register_account", {
					email: a,
					name: i,
					password: o
				}), R(u, !0), await Af.login({
					identifier: a,
					password: o,
					remember: !1
				})) : await Af.register({
					email: a,
					name: i,
					password: o
				}), t.switchTo("workbench");
			} catch (e) {
				R(c, U(u) ? (e) => e("账号已创建，但自动登录失败。请手动登录。", "Your account was created, but automatic sign-in failed. Please sign in manually.") : (t) => Nf(e, t), !0);
			} finally {
				R(l, !1);
			}
		}
	}
	var p = Kf(), m = z(p), h = z(m);
	Is(h, { register: !0 });
	var g = V(h, 2), _ = z(g);
	Tf(z(_), {}), F(_);
	var v = V(_, 2), y = z(v), b = B(y, !0), x = V(y, 2), S = B(x, !0), C = V(x, 2), w = (e) => {
		var t = Wf(), n = B(t, !0);
		H((e) => q(n, e), [() => U(c)(r())]), K(e, t);
	};
	J(C, (e) => {
		U(c) && e(w);
	});
	var T = V(C, 2), ee = (e) => {
		var t = Gf(), n = B(t, !0);
		H((e) => q(n, e), [() => U(d)(r())]), K(e, t);
	};
	J(T, (e) => {
		U(d) && e(ee);
	});
	var te = V(T, 2), ne = z(te);
	ys(z(ne), {
		size: 18,
		"aria-hidden": "true"
	}), F(ne);
	var E = V(ne);
	F(te);
	var D = V(te, 2), re = z(D);
	Vf(z(re), {
		size: 18,
		"aria-hidden": "true"
	}), F(re);
	var O = V(re);
	F(D);
	var ie = V(D, 2), ae = z(ie);
	gs(z(ae), {
		size: 18,
		"aria-hidden": "true"
	}), F(ae);
	var oe = V(ae, 2), k = V(oe, 2), se = z(k), ce = (e) => {
		ps(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, le = (e) => {
		us(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	J(se, (e) => {
		U(o) ? e(ce) : e(le, -1);
	}), F(k), F(ie);
	var ue = V(ie, 2), A = z(ue);
	gs(z(A), {
		size: 18,
		"aria-hidden": "true"
	}), F(A);
	var j = V(A, 2), de = V(j, 2), fe = z(de), M = (e) => {
		ps(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, pe = (e) => {
		us(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	J(fe, (e) => {
		U(s) ? e(M) : e(pe, -1);
	}), F(de), F(ue);
	var me = V(ue, 2), he = V(z(me)), N = z(he), ge = V(N), P = B(ge, !0), _e = V(ge), ve = V(_e), ye = B(ve, !0);
	F(he), F(me);
	var be = V(me, 2), xe = B(be, !0), Se = V(be, 2), Ce = B(z(Se), !0);
	F(Se);
	var we = V(Se, 2), Te = z(we), Ee = V(Te, 2), De = V(Ee, 2);
	F(we);
	var Oe = V(we, 2), ke = z(Oe), Ae = V(ke), je = B(Ae, !0);
	F(Oe), F(v), F(g), F(m), F(p), H((e, t, n, r, i, a, c, d, f, p, m, h, g, _, v, y, x, C, w, T, ee, te, ne) => {
		q(b, e), q(S, t), Y(E, "aria-label", n), Y(E, "placeholder", r), Y(O, "aria-label", i), Y(O, "placeholder", a), Y(oe, "type", U(o) ? "text" : "password"), Y(oe, "aria-label", c), Y(oe, "placeholder", d), Y(k, "aria-label", f), Y(j, "type", U(s) ? "text" : "password"), Y(j, "aria-label", p), Y(j, "placeholder", m), Y(de, "aria-label", h), q(N, `${g ?? ""} `), q(P, _), q(_e, ` ${v ?? ""} `), q(ye, y), be.disabled = U(l) || U(u), q(xe, x), q(Ce, C), Y(Te, "aria-label", w), Y(Ee, "aria-label", T), Y(De, "aria-label", ee), q(ke, `${te ?? ""} `), q(je, ne);
	}, [
		() => r()("注册账号", "Create an account"),
		() => r()("创建您的 AutoOwl 账号", "Create your AutoOwl account"),
		() => r()("用户名", "Username"),
		() => r()("请输入用户名", "Enter your username"),
		() => r()("邮箱地址", "Email address"),
		() => r()("请输入邮箱地址", "Enter your email address"),
		() => r()("密码", "Password"),
		() => r()("请输入密码", "Enter your password"),
		() => U(o) ? r()("隐藏密码", "Hide password") : r()("显示密码", "Show password"),
		() => r()("确认密码", "Confirm password"),
		() => r()("请再次输入密码", "Enter your password again"),
		() => U(s) ? r()("隐藏密码", "Hide password") : r()("显示密码", "Show password"),
		() => r()("我已阅读并同意", "I have read and agree to the"),
		() => r()("《用户协议》", "Terms of Service"),
		() => r()("和", "and"),
		() => r()("《隐私政策》", "Privacy Policy"),
		() => U(l) ? r()("注册中…", "Signing up…") : r()("注册", "Sign up"),
		() => r()("或使用以下方式注册", "Or sign up with"),
		() => r()("Apple 注册（不可用）", "Apple sign-up (unavailable)"),
		() => r()("Google 注册（不可用）", "Google sign-up (unavailable)"),
		() => r()("更多注册方式（不可用）", "More sign-up options (unavailable)"),
		() => r()("已有账号？", "Already have an account?"),
		() => r()("立即登录", "Sign in now")
	]), na("submit", v, f), W("click", k, () => R(o, !U(o))), W("click", de, () => R(s, !U(s))), W("click", ge, () => R(d, (e) => e("用户协议暂未提供", "Terms of Service are not available yet"))), W("click", ve, () => R(d, (e) => e("隐私政策暂未提供", "Privacy Policy is not available yet"))), W("click", Te, () => R(d, (e) => e("Apple 注册暂不可用", "Apple sign-up is not available yet"))), W("click", Ee, () => R(d, (e) => e("Google 注册暂不可用", "Google sign-up is not available yet"))), W("click", De, () => R(d, (e) => e("其他注册方式暂不可用", "Other sign-up options are not available yet"))), W("click", Ae, () => t.switchTo("login")), K(e, p), Qe(), a();
}
ra(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/bell.svelte
var Jf = {
	name: "bell",
	size: 24,
	node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]
};
Jf.node;
var Yf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Xf(e, t) {
	let n = /* @__PURE__ */ Jo(t, Yf);
	ss(e, Xo(() => n, { get icon() {
		return Jf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var Zf = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
Zf.node;
var Qf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function $f(e, t) {
	let n = /* @__PURE__ */ Jo(t, Qf);
	ss(e, Xo(() => n, { get icon() {
		return Zf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var ep = {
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
ep.node;
var tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function np(e, t) {
	let n = /* @__PURE__ */ Jo(t, tp);
	ss(e, Xo(() => n, { get icon() {
		return ep;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var rp = {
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
rp.node;
var ip = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ap(e, t) {
	let n = /* @__PURE__ */ Jo(t, ip);
	ss(e, Xo(() => n, { get icon() {
		return rp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var op = {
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
op.node;
var sp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function cp(e, t) {
	let n = /* @__PURE__ */ Jo(t, sp);
	ss(e, Xo(() => n, { get icon() {
		return op;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var lp = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
lp.node;
var up = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dp(e, t) {
	let n = /* @__PURE__ */ Jo(t, up);
	ss(e, Xo(() => n, { get icon() {
		return lp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var fp = {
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
fp.node;
var pp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function mp(e, t) {
	let n = /* @__PURE__ */ Jo(t, pp);
	ss(e, Xo(() => n, { get icon() {
		return fp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var hp = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
hp.node;
var gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function _p(e, t) {
	let n = /* @__PURE__ */ Jo(t, gp);
	ss(e, Xo(() => n, { get icon() {
		return hp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var vp = {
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
vp.node;
var yp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function bp(e, t) {
	let n = /* @__PURE__ */ Jo(t, yp);
	ss(e, Xo(() => n, { get icon() {
		return vp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var xp = {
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
xp.node;
var Sp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Cp(e, t) {
	let n = /* @__PURE__ */ Jo(t, Sp);
	ss(e, Xo(() => n, { get icon() {
		return xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var wp = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
wp.node;
var Tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ep(e, t) {
	let n = /* @__PURE__ */ Jo(t, Tp);
	ss(e, Xo(() => n, { get icon() {
		return wp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var Dp = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
Dp.node;
var Op = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function kp(e, t) {
	let n = /* @__PURE__ */ Jo(t, Op);
	ss(e, Xo(() => n, { get icon() {
		return Dp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var Ap = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
Ap.node;
var jp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Mp(e, t) {
	let n = /* @__PURE__ */ Jo(t, jp);
	ss(e, Xo(() => n, { get icon() {
		return Ap;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var Np = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
Np.node;
var Pp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Fp(e, t) {
	let n = /* @__PURE__ */ Jo(t, Pp);
	ss(e, Xo(() => n, { get icon() {
		return Np;
	} }));
}
// src/lib/components/AppearanceControls.svelte
var Ip = /* @__PURE__ */ G("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), Lp = /* @__PURE__ */ G("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), Rp = /* @__PURE__ */ G("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function zp(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = document.documentElement, o = "portico.ssr-svelte.appearance", s = [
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
	], c = /* @__PURE__ */ L("forest"), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ I(() => U(l) ? "dark" : "light"), d = /* @__PURE__ */ I(() => s.find((e) => e.value === U(c)) ?? s[0]), f, p = /* @__PURE__ */ L(null);
	function m() {
		a.dataset.palette = U(c), a.dataset.theme = U(l) ? "dark" : "light";
	}
	function h() {
		try {
			let [e, t] = (localStorage.getItem(o) ?? "").split(":");
			R(c, s.find((t) => t.value === e)?.value ?? "forest", !0), R(l, t === "dark"), m();
		} catch {}
	}
	function g() {
		m();
		try {
			localStorage.setItem(o, `${U(c)}:${U(l) ? "dark" : "light"}`);
		} catch {}
	}
	h();
	var _ = Rp();
	na("pageshow", dn, (e) => {
		e.persisted && h();
	}), na("storage", dn, (e) => {
		e.key === o && h();
	});
	var v = z(_);
	Cf(v, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return U(p);
		},
		set ref(e) {
			R(p, e, !0);
		},
		children: (e, t) => {
			var r = Ip(), i = xn(r), a = V(i);
			H((e, t) => {
				Y(i, "data-palette", U(c)), Y(i, "data-theme", U(u)), q(a, ` ${e ?? ""} · ${t ?? ""}`);
			}, [() => n()("配色", "Palette"), () => n()(U(d).zh, U(d).en)]), K(e, r);
		},
		$$slots: { default: !0 }
	});
	var y = V(v, 2), b = z(y);
	Ua(b, 21, () => s, (e) => e.value, (e, t) => {
		var r = Lp(), i = z(r), a = B(V(i, 2), !0);
		F(r), H((e) => {
			Y(r, "aria-pressed", U(t).value === U(c)), Y(i, "data-palette", U(t).value), Y(i, "data-theme", U(u)), q(a, e);
		}, [() => n()(U(t).zh, U(t).en)]), W("click", r, () => {
			R(c, U(t).value, !0), g(), f.hidePopover(), U(p)?.focus();
		}), K(e, r);
	}), F(b), F(y), Fo(y, (e) => f = e, () => f);
	var x = V(y, 2);
	{
		let e = /* @__PURE__ */ I(() => U(l) ? "default" : "outline");
		Cf(x, {
			id: "theme-mode",
			get variant() {
				return U(e);
			},
			get "aria-pressed"() {
				return U(l);
			},
			onclick: () => {
				R(l, !U(l)), g();
			},
			children: (e, t) => {
				ye();
				var r = ha();
				H((e) => q(r, e), [() => n()("深色模式", "Dark mode")]), K(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	F(_), H((e, t) => {
		Y(_, "aria-label", e), Y(y, "aria-label", t);
	}, [() => n()("外观设置", "Appearance"), () => n()("选择配色", "Choose palette")]), K(e, _), Qe(), i();
}
ra(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-right.svelte
var Bp = {
	name: "arrow-right",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]]
};
Bp.node;
var Vp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hp(e, t) {
	let n = /* @__PURE__ */ Jo(t, Vp);
	ss(e, Xo(() => n, { get icon() {
		return Bp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-column-increasing.svelte
var Up = {
	name: "chart-no-axes-column-increasing",
	size: 24,
	node: [
		["path", { d: "M5 21v-6" }],
		["path", { d: "M12 21V9" }],
		["path", { d: "M19 21V3" }]
	],
	aliases: ["bar-chart"]
};
Up.node;
var Wp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Gp(e, t) {
	let n = /* @__PURE__ */ Jo(t, Wp);
	ss(e, Xo(() => n, { get icon() {
		return Up;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/box.svelte
var Kp = {
	name: "box",
	size: 24,
	node: [
		["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
		["path", { d: "m3.3 7 8.7 5 8.7-5" }],
		["path", { d: "M12 22V12" }]
	]
};
Kp.node;
var qp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jp(e, t) {
	let n = /* @__PURE__ */ Jo(t, qp);
	ss(e, Xo(() => n, { get icon() {
		return Kp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/check.svelte
var Yp = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
Yp.node;
var Xp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zp(e, t) {
	let n = /* @__PURE__ */ Jo(t, Xp);
	ss(e, Xo(() => n, { get icon() {
		return Yp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var Qp = {
	name: "chevron-down",
	size: 24,
	node: [["path", { d: "m6 9 6 6 6-6" }]]
};
Qp.node;
var $p = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function em(e, t) {
	let n = /* @__PURE__ */ Jo(t, $p);
	ss(e, Xo(() => n, { get icon() {
		return Qp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-list.svelte
var tm = {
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
tm.node;
var nm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function rm(e, t) {
	let n = /* @__PURE__ */ Jo(t, nm);
	ss(e, Xo(() => n, { get icon() {
		return tm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock.svelte
var im = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6l4 2" }]]
};
im.node;
var am = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function om(e, t) {
	let n = /* @__PURE__ */ Jo(t, am);
	ss(e, Xo(() => n, { get icon() {
		return im;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var sm = {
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
sm.node;
var cm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function lm(e, t) {
	let n = /* @__PURE__ */ Jo(t, cm);
	ss(e, Xo(() => n, { get icon() {
		return sm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder.svelte
var um = {
	name: "folder",
	size: 24,
	node: [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]
};
um.node;
var dm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fm(e, t) {
	let n = /* @__PURE__ */ Jo(t, dm);
	ss(e, Xo(() => n, { get icon() {
		return um;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/layout-grid.svelte
var pm = {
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
pm.node;
var mm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hm(e, t) {
	let n = /* @__PURE__ */ Jo(t, mm);
	ss(e, Xo(() => n, { get icon() {
		return pm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var gm = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { d: "M9 18h6" }],
		["path", { d: "M10 22h4" }]
	]
};
gm.node;
var _m = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function vm(e, t) {
	let n = /* @__PURE__ */ Jo(t, _m);
	ss(e, Xo(() => n, { get icon() {
		return gm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list.svelte
var ym = {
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
ym.node;
var bm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function xm(e, t) {
	let n = /* @__PURE__ */ Jo(t, bm);
	ss(e, Xo(() => n, { get icon() {
		return ym;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/refresh-cw.svelte
var Sm = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
		["path", { d: "M21 3v5h-5" }],
		["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
		["path", { d: "M8 16H3v5" }]
	]
};
Sm.node;
var Cm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function wm(e, t) {
	let n = /* @__PURE__ */ Jo(t, Cm);
	ss(e, Xo(() => n, { get icon() {
		return Sm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var Tm = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
Tm.node;
var Em = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Dm(e, t) {
	let n = /* @__PURE__ */ Jo(t, Em);
	ss(e, Xo(() => n, { get icon() {
		return Tm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-combined.svelte
var Om = {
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
Om.node;
var km = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Am(e, t) {
	let n = /* @__PURE__ */ Jo(t, km);
	ss(e, Xo(() => n, { get icon() {
		return Om;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-pie.svelte
var jm = {
	name: "chart-pie",
	size: 24,
	node: [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]],
	aliases: ["pie-chart"]
};
jm.node;
var Mm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Nm(e, t) {
	let n = /* @__PURE__ */ Jo(t, Mm);
	ss(e, Xo(() => n, { get icon() {
		return jm;
	} }));
}
// src/model.ts
var Pm = [
	"todo",
	"in_progress",
	"in_review",
	"completed"
];
function Fm(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function Im(e, t) {
	let n = /* @__PURE__ */ new Date(`${e}T12:00`);
	return n.setDate(n.getDate() + t), Fm(n);
}
function Lm(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "completed").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/dashboard/DashboardCharts.svelte
var Rm = /* @__PURE__ */ G("<li><i aria-hidden=\"true\"></i><span> </span><span> </span></li>"), zm = /* @__PURE__ */ ma("<circle r=\"4.3\"><title> </title></circle>"), Bm = /* @__PURE__ */ G("<span> <span class=\"sr-only\"> </span></span>"), Vm = /* @__PURE__ */ G("<p class=\"dash-trend-empty\"> </p>"), Hm = /* @__PURE__ */ G("<section class=\"dash-card dash-distribution\" aria-labelledby=\"dash-distribution-title\"><header><h2 id=\"dash-distribution-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-distribution-body\"><div class=\"dash-donut\"><div><strong> </strong><span> </span></div></div> <ul></ul></div></section> <section class=\"dash-card dash-trend\" aria-labelledby=\"dash-trend-title\"><header><h2 id=\"dash-trend-title\"><!> </h2><span> </span></header> <figure><svg viewBox=\"0 0 428 122\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"dash-trend-fill\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".23\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".025\"></stop></linearGradient></defs><path class=\"dash-trend-grid\" d=\"M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116\"></path><path fill=\"url(#dash-trend-fill)\"></path><path class=\"dash-trend-line\"></path><!><g class=\"dash-trend-value\"><rect x=\"-19\" y=\"-27\" width=\"34\" height=\"19\" rx=\"4\"></rect><path d=\"m-7-8 5 5 5-5Z\"></path><text x=\"-2\" y=\"-14\" text-anchor=\"middle\"> </text></g></svg> <figcaption></figcaption></figure> <!></section>", 1);
function Um(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = /* @__PURE__ */ I(() => [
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
	]), o = (e) => t.tasks.length ? e / t.tasks.length * 100 : 0, s = /* @__PURE__ */ I(() => o(U(a)[0].count)), c = /* @__PURE__ */ I(() => U(s) + o(U(a)[1].count)), l = /* @__PURE__ */ I(() => Array.from({ length: 7 }, (e, n) => Im(t.today, n - 6))), u = /* @__PURE__ */ I(() => U(l).map((e) => t.tasks.filter((t) => t.createdOn && t.createdOn <= e).length)), d = /* @__PURE__ */ I(() => Math.max(1, ...U(u))), f = /* @__PURE__ */ I(() => U(u).map((e, t) => ({
		x: 10 + t * 68,
		y: 116 - e * 86 / U(d)
	}))), p = /* @__PURE__ */ I(() => U(f).map(({ x: e, y: t }, n) => {
		if (!n) return `M${e},${t}`;
		let r = U(f)[n - 1], i = (r.x + e) / 2;
		return `C${i},${r.y} ${i},${t} ${e},${t}`;
	}).join(" "));
	var m = Hm(), h = xn(m), g = z(h), _ = z(g), v = z(_);
	Nm(v, {
		size: 23,
		"aria-hidden": "true"
	});
	var y = V(v, 1, !0);
	F(_);
	var b = V(_), x = z(b);
	Hp(V(x), {
		size: 15,
		"aria-hidden": "true"
	}), F(b), F(g);
	var S = V(g, 2), C = z(S);
	let w;
	var T = z(C), ee = z(T), te = B(ee, !0), ne = B(V(ee), !0);
	F(T), F(C);
	var E = V(C, 2);
	Ua(E, 21, () => U(a), (e) => e.label, (e, t) => {
		var n = Rm(), r = z(n);
		let i;
		var a = V(r), s = B(a, !0), c = B(V(a));
		F(n), H((e) => {
			i = to(r, "", i, { "--dash-dot": U(t).color }), q(s, U(t).label), q(c, `${U(t).count ?? ""} (${e ?? ""}%)`);
		}, [() => Math.round(o(U(t).count))]), K(e, n);
	}), F(E), F(S), F(h);
	var D = V(h, 2), re = z(D), O = z(re), ie = z(O);
	Am(ie, {
		size: 23,
		"aria-hidden": "true"
	});
	var ae = V(ie, 1, !0);
	F(O);
	var oe = B(V(O), !0);
	F(re);
	var k = V(re, 2), se = z(k), ce = V(z(se), 2), le = V(ce), ue = V(le);
	Ua(ue, 17, () => U(f), Fa, (e, t, r) => {
		var i = zm(), a = B(z(i));
		F(i), H((e) => {
			Y(i, "cx", U(t).x), Y(i, "cy", U(t).y), q(a, `${U(l)[r] ?? ""}：${U(u)[r] ?? ""}${e ?? ""}`);
		}, [() => n()("项", "tasks")]), K(e, i);
	});
	var A = V(ue), j = B(V(z(A), 2), !0);
	F(A), F(se);
	var de = V(se, 2);
	Ua(de, 22, () => U(l), (e) => e, (e, t, r) => {
		var i = Bm(), a = z(i, !0), o = B(V(a));
		F(i), H((e, t) => {
			q(a, e), q(o, `：${U(u)[U(r)] ?? ""} ${t ?? ""}`);
		}, [() => t.slice(5).replace("-", "/"), () => n()("项", "tasks")]), K(e, i);
	}), F(de), F(k);
	var fe = V(k, 2), M = (e) => {
		var t = Vm(), r = B(t, !0);
		H((e) => q(r, e), [() => n()("暂无带创建日期的任务", "No tasks with creation dates")]), K(e, t);
	};
	J(fe, (e) => {
		t.tasks.length && !U(u)[6] && e(M);
	}), F(D), H((e, n, r, i, a) => {
		q(y, e), q(x, `${n ?? ""} `), w = to(C, "", w, { "--dash-ring": t.tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${U(s)}%, var(--dash-green-fill) ${U(s)}% ${U(c)}%, var(--dash-orange-fill) ${U(c)}% 100%)` : "var(--dash-track)" }), q(te, t.tasks.length), q(ne, r), q(ae, i), q(oe, a), Y(ce, "d", `${U(p)} L418,116 L10,116 Z`), Y(le, "d", U(p)), Y(A, "transform", `translate(418 ${U(f)[6].y})`), q(j, U(u)[6]);
	}, [
		() => n()("任务分布", "Task distribution"),
		() => n()("查看详情", "View details"),
		() => n()("总任务", "Total tasks"),
		() => n()("近7天工作趋势", "7-day work trend"),
		() => n()("累计新建", "Created total")
	]), W("click", b, function(...e) {
		t.details?.apply(this, e);
	}), K(e, m), Qe(), i();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
ra(["click"]), Re();
// src/lib/components/TaskAvatar.svelte
var Wm = /* @__PURE__ */ ma("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function Gm(e) {
	var t = Wm();
	Y(t, "viewBox", "0 0 64 64"), K(e, t);
}
// src/tasks/TaskToolbar.svelte
var Km = /* @__PURE__ */ G("<label class=\"tl-search\"><!><input type=\"search\"/></label> <!> <button type=\"button\" class=\"tl-profile\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1);
function qm(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = Zo(t, "workspace", 3, !1), o = Zo(t, "query", 15, "");
	var s = Km(), c = xn(s), l = z(c);
	kp(l, {
		size: 20,
		"aria-hidden": "true"
	});
	var u = V(l);
	yo(u), F(c);
	var d = V(c, 2);
	Ya(d, () => t.reminderBell);
	var f = V(d, 2);
	Gm(z(f), {}), F(f);
	var p = V(f, 2);
	zp(z(p), {}), F(p), H((e, t, n) => {
		Y(u, "aria-label", e), Y(u, "placeholder", t), Y(f, "aria-label", n);
	}, [
		() => a() ? n()("搜索工作台", "Search workbench") : n()("搜索任务", "Search tasks"),
		() => a() ? n()("搜索工作台…", "Search workbench…") : n()("搜索任务…", "Search tasks…"),
		() => n()("外观设置", "Appearance")
	]), W("input", u, function(...e) {
		t.searchChanged?.apply(this, e);
	}), Ao(u, o), K(e, s), Qe(), i();
}
ra(["input"]);
// src/tasks/task-list.ts
function Jm(e, t, n) {
	switch (t) {
		case "due": return e.status !== "completed" && e.dueDate === n;
		case "urgent": return e.status !== "completed" && !!e.urgent;
		case "done": return e.status === "completed" && e.completedOn === n;
		default: return !0;
	}
}
function Ym(e) {
	let t = /* @__PURE__ */ new Date(`${e}T12:00`);
	t.setDate(t.getDate() - (t.getDay() + 6) % 7);
	let n = new Date(t);
	return n.setDate(n.getDate() + 6), {
		monday: Fm(t),
		sunday: Fm(n),
		month: e.slice(0, 7)
	};
}
function Xm(e) {
	return e.priority === "high" ? e.urgent ? "first" : "plan" : e.urgent ? "urgent" : "later";
}
var Zm = {
	"zh-CN": new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}),
	en: new Intl.DateTimeFormat("en", {
		month: "long",
		day: "numeric"
	})
};
function Qm(e, t, n, r) {
	let i = e === n ? r === "en" ? "Today" : "今天" : Zm[r].format(/* @__PURE__ */ new Date(`${e}T12:00`));
	return t ? `${i} ${t}` : i;
}
// src/tasks/task-reminders.ts
function $m(e, t) {
	return e.status !== "completed" && e.dueAt != null && e.dueAt <= t;
}
function eh(e, t) {
	return e.filter((e) => e.status !== "completed" && !e.reminderAcknowledged && e.reminderAt != null && e.reminderAt <= t).sort((e, t) => t.reminderAt - e.reminderAt);
}
function th(e) {
	return `${e.id}:${e.reminderVersion}:${e.reminderAt}`;
}
function nh(e, t, n) {
	let r = Math.ceil(((e.dueAt ?? t) - t) / 60);
	return r <= 0 ? n(`${e.dueTime}，已到时间`, `${e.dueTime}, due now`) : n(`${e.dueTime}，还有 ${r} 分钟`, `${e.dueTime}, ${r} ${r === 1 ? "minute" : "minutes"} left`);
}
function rh(e, t, n) {
	let r = new Notification(e, {
		body: t,
		tag: n
	});
	return r.onclick = () => {
		r.close(), window.focus();
	}, r;
}
var ih = new TextEncoder();
function ah(e) {
	let t = 0, n = "";
	for (let r of e) {
		let e = ih.encode(r).length;
		t + e > 75 && (n += "\r\n ", t = 1), n += r, t += e;
	}
	return n;
}
function oh(e) {
	return e.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}
function sh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}
function ch(e, t) {
	if (e.dueAt == null) return null;
	let n = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Portico//Personal Workbench//ZH",
		"BEGIN:VEVENT",
		`UID:${oh(e.id)}@personal-workbench.portico`,
		`DTSTAMP:${sh(t)}`,
		`DTSTART:${sh(e.dueAt)}`,
		`SUMMARY:${oh(e.title)}`
	];
	if (e.description && n.push(`DESCRIPTION:${oh(e.description)}`), e.reminderMinutes != null) {
		let t = e.reminderMinutes;
		n.push("BEGIN:VALARM", `TRIGGER:${t === 0 ? "PT0M" : `-PT${t}M`}`, "ACTION:DISPLAY", `DESCRIPTION:${oh(e.title)}`, "END:VALARM");
	}
	return [
		...n,
		"END:VEVENT",
		"END:VCALENDAR",
		""
	].map(ah).join("\r\n");
}
function lh(e) {
	let t = Math.abs(e);
	return `UTC${e < 0 ? "−" : "+"}${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function uh(e) {
	let t = ch(e, Math.floor(Date.now() / 1e3));
	t != null && Ef(new Blob([t], { type: "text/calendar;charset=utf-8" }), `workbench-${e.id}.ics`);
}
// src/dashboard/Overview.svelte
var dh = /* @__PURE__ */ G("<li><button type=\"button\"><strong> </strong><small> </small></button></li>"), fh = /* @__PURE__ */ G("<li class=\"dash-empty\"> </li>"), ph = /* @__PURE__ */ G("<section class=\"dash-card dash-search-results\" aria-labelledby=\"dash-results\"><header><h2 id=\"dash-results\"> </h2></header><ul class=\"pw-records\"></ul></section>"), mh = /* @__PURE__ */ G("<button type=\"button\"><span class=\"dash-metric-icon\"><!></span><span class=\"dash-metric-copy\"><strong> </strong><span> </span></span></button>"), hh = /* @__PURE__ */ G("<button type=\"button\"> </button>"), gh = /* @__PURE__ */ G("<small class=\"pw-due-label\"> </small>"), _h = /* @__PURE__ */ G("<time> </time><!>", 1), vh = /* @__PURE__ */ G("<span> </span>"), yh = /* @__PURE__ */ G("<li><label class=\"dash-check\"><input type=\"checkbox\"/></label> <span class=\"dash-rank\"> </span> <button class=\"dash-task-title\" type=\"button\"> </button> <span><!><!></span> <span> </span> <button class=\"dash-task-more\" type=\"button\"><!></button></li>"), bh = /* @__PURE__ */ G("<li class=\"ws-empty\"><!> </li>"), xh = /* @__PURE__ */ G("<li><span class=\"dash-project-icon\"><!></span><div><strong> </strong><progress max=\"100\"></progress></div><strong class=\"dash-project-percent\"> </strong></li>"), Sh = /* @__PURE__ */ G("<div class=\"dash-metrics\"></div> <div class=\"dash-main-grid\"><section class=\"dash-card dash-tasks\" aria-labelledby=\"dash-tasks-title\"><header><h2 id=\"dash-tasks-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-filters ws-segmented\" role=\"group\"></div> <ul class=\"dash-rows\"></ul></section> <section class=\"dash-card dash-projects\" aria-labelledby=\"dash-projects-title\"><header><h2 id=\"dash-projects-title\"><!> </h2><button type=\"button\"> <!></button></header> <ul></ul></section></div> <div class=\"dash-bottom-grid\"><!> <section class=\"dash-card dash-quick\" aria-labelledby=\"dash-quick-title\"><header><h2 id=\"dash-quick-title\"><!> </h2></header> <div><button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></section></div>", 1), Ch = /* @__PURE__ */ G("<section class=\"ws-panel dash-panel\" aria-labelledby=\"dash-heading\"><header class=\"ws-heading\"><div><h1 id=\"dash-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"dash-content\"><div class=\"dash-header-tools\"><time><!> </time> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div></div> <!></div> <footer class=\"dash-footer\"><p><!> </p><button type=\"button\"><!> </button></footer></section>");
function wh(e, t) {
	Ze(t, !0);
	let n = () => Wo(Cs, "$language", i), r = () => Wo(ws, "$t", i), [i, a] = Go(), o = Zo(t, "heading", 15), s = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(n(), { dateStyle: "full" })), c = /* @__PURE__ */ I(() => [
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
			icon: Jp,
			tone: "purple"
		},
		{
			icon: mp,
			tone: "green"
		},
		{
			icon: fm,
			tone: "orange"
		}
	], u = /* @__PURE__ */ L("all"), d = /* @__PURE__ */ L(""), f, p, m = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => e.status !== "completed")), h = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => Jm(e, "urgent", t.today))), g = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => Jm(e, "due", t.today))), _ = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => Jm(e, "done", t.today))), v = /* @__PURE__ */ I(() => [
		{
			tone: "blue",
			label: r()("待处理任务", "Pending tasks"),
			count: U(m).length,
			icon: Zp,
			target: { pending: !0 }
		},
		{
			tone: "purple",
			label: r()("今日到期", "Due today"),
			count: U(g).length,
			icon: om,
			target: { scope: "due" }
		},
		{
			tone: "red",
			label: r()("紧急任务", "Urgent tasks"),
			count: U(h).length,
			icon: Dm,
			target: { scope: "urgent" }
		},
		{
			tone: "green",
			label: r()("今日完成", "Completed today"),
			count: U(_).length,
			icon: Zp,
			target: { scope: "done" }
		}
	]), y = /* @__PURE__ */ I(() => U(d).trim().toLowerCase()), b = /* @__PURE__ */ I(() => U(y) ? t.data.tasks.filter((e) => [
		e.title,
		e.description,
		...(e.tags ?? []).flatMap((e) => [e, As(r(), e)])
	].some((e) => e?.toLowerCase().includes(U(y)))) : []), x = /* @__PURE__ */ I(() => U(m).filter((e) => U(u) === "all" || U(u) === "urgent" == !!e.urgent).sort((e, t) => Number(!!(t.urgent && t.priority === "high")) - Number(!!(e.urgent && e.priority === "high"))).slice(0, 5));
	async function S(e) {
		t.setStatus(e.id, "completed"), await Fi(), document.activeElement === document.body && (document.querySelector(".dash-tasks li input") ?? document.getElementById("dash-filter-" + U(u)))?.focus({ preventScroll: !0 });
	}
	var C = Ch(), w = z(C), T = z(w), ee = z(T), te = B(ee, !0);
	Fo(ee, (e) => o(e), () => o());
	var ne = B(V(ee), !0);
	F(T);
	var E = V(T, 2);
	qm(z(E), {
		get reminderBell() {
			return t.reminderBell;
		},
		get query() {
			return U(d);
		},
		set query(e) {
			R(d, e, !0);
		}
	}), F(E), F(w);
	var D = V(w, 2), re = z(D), O = z(re), ie = z(O);
	mp(ie, {
		size: 18,
		"aria-hidden": "true"
	});
	var ae = V(ie, 1, !0);
	F(O);
	var oe = V(O, 2), k = z(oe), se = z(k);
	Fp(se, {
		size: 18,
		"aria-hidden": "true"
	});
	var ce = V(se, 1, !0);
	F(k);
	var le = V(k, 2);
	em(z(le), {
		size: 16,
		"aria-hidden": "true"
	}), F(le), Fo(le, (e) => p = e, () => p);
	var ue = V(le, 2), A = z(ue), j = B(A, !0), de = V(A, 2), fe = B(de, !0), M = V(de, 2), pe = B(M, !0), me = V(M, 2), he = B(me, !0);
	F(ue), Fo(ue, (e) => f = e, () => f), F(oe), F(re);
	var N = V(re, 2), ge = (e) => {
		var n = ph(), i = z(n), a = B(z(i), !0);
		F(i);
		var o = V(i);
		Ua(o, 21, () => U(b), (e) => e.id, (e, n) => {
			var i = dh(), a = z(i), o = z(a), s = B(o, !0), c = B(V(o), !0);
			F(a), F(i), H((e) => {
				q(s, U(n).title), q(c, e);
			}, [() => Ds(r(), U(n).status)]), W("click", a, () => t.open("tasks", { itemId: U(n).id })), K(e, i);
		}, (e) => {
			var t = fh(), n = B(t, !0);
			H((e) => q(n, e), [() => r()("没有匹配的任务", "No matching tasks")]), K(e, t);
		}), F(o), F(n), H((e) => q(a, e), [() => r()("任务搜索", "Task search")]), K(e, n);
	}, P = /* @__PURE__ */ I(() => U(d).trim()), _e = (e) => {
		var i = Sh(), a = xn(i);
		Ua(a, 21, () => U(v), (e) => e.tone, (e, n) => {
			var r = mh(), i = z(r);
			Xa(z(i), () => U(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}), F(i);
			var a = V(i), o = z(a), s = B(o, !0), c = B(V(o), !0);
			F(a), F(r), H(() => {
				Y(r, "data-dash-tone", U(n).tone), q(s, U(n).count), q(c, U(n).label);
			}), W("click", r, () => t.open("tasks", U(n).target)), K(e, r);
		}), F(a);
		var o = V(a, 2), s = z(o), d = z(s), f = z(d), p = z(f);
		xm(p, {
			size: 25,
			"aria-hidden": "true"
		});
		var g = V(p, 1, !0);
		F(f);
		var _ = V(f), y = z(_);
		Hp(V(y), {
			size: 15,
			"aria-hidden": "true"
		}), F(_), F(d);
		var b = V(d, 2);
		Ua(b, 21, () => U(c), (e) => e.id, (e, t) => {
			var n = hh(), r = B(n);
			H(() => {
				Y(n, "id", "dash-filter-" + U(t).id), Y(n, "aria-pressed", U(u) === U(t).id), q(r, `${U(t).label ?? ""} (${(U(t).id === "all" ? U(m).length : U(t).id === "urgent" ? U(h).length : U(m).length - U(h).length) ?? ""})`);
			}), W("click", n, () => R(u, U(t).id, !0)), K(e, n);
		}), F(b);
		var C = V(b, 2);
		Ua(C, 21, () => U(x), (e) => e.id, (e, i) => {
			let a = /* @__PURE__ */ I(() => Xm(U(i)));
			var o = yh(), s = z(o), c = B(s), l = V(s, 2), u = B(l, !0), d = V(l, 2), f = B(d, !0), p = V(d, 2);
			let m;
			var h = z(p);
			mp(h, {
				size: 17,
				"aria-hidden": "true"
			});
			var g = V(h), _ = (e) => {
				var a = _h(), o = xn(a), s = B(o, !0), c = V(o), l = (e) => {
					var t = gh(), n = B(t, !0);
					H((e) => q(n, e), [() => r()("已到时间", "Due now")]), K(e, t);
				}, u = /* @__PURE__ */ I(() => $m(U(i), t.now));
				J(c, (e) => {
					U(u) && e(l);
				}), H((e) => {
					Y(o, "datetime", U(i).dueTime ? `${U(i).dueDate}T${U(i).dueTime}` : U(i).dueDate), q(s, e);
				}, [() => Qm(U(i).dueDate, U(i).dueTime, t.today, n())]), K(e, a);
			}, v = (e) => {
				var t = vh(), n = B(t, !0);
				H((e) => q(n, e), [() => r()("未设日期", "No date")]), K(e, t);
			};
			J(g, (e) => {
				U(i).dueDate ? e(_) : e(v, -1);
			}), F(p);
			var y = V(p, 2);
			let b;
			var x = B(y, !0), C = V(y, 2);
			lm(z(C), {
				size: 19,
				"aria-hidden": "true"
			}), F(C), F(o), H((e, n, r, s) => {
				Y(o, "data-dash-tone", U(a) === "first" ? "red" : U(a) === "urgent" ? "orange" : "blue"), Y(c, "aria-label", e), q(u, n), q(f, U(i).title), m = $a(p, 1, "dash-deadline", null, m, { "due-today": U(i).dueDate === t.today }), b = $a(y, 1, "dash-task-status", null, b, { "in-progress": U(i).status === "in_progress" }), q(x, r), Y(C, "aria-label", s);
			}, [
				() => r()("完成 ", "Complete ") + U(i).title,
				() => U(a) === "first" ? r()("紧急", "Urgent") : U(a) === "urgent" ? r()("中", "Medium") : r()("普通", "Normal"),
				() => Ds(r(), U(i).status),
				() => r()("编辑 ", "Edit ") + U(i).title
			]), W("change", c, () => S(U(i))), W("click", d, ({ currentTarget: e }) => t.editTask(U(i), e)), W("click", C, ({ currentTarget: e }) => t.editTask(U(i), e)), K(e, o);
		}, (e) => {
			var t = bh(), n = z(t);
			rm(n, { "aria-hidden": "true" });
			var i = V(n, 1, !0);
			F(t), H((e) => q(i, e), [() => r()("暂无符合条件的待办", "No matching pending tasks")]), K(e, t);
		}), F(C), F(s);
		var w = V(s, 2), T = z(w), ee = z(T), te = z(ee);
		Gp(te, {
			size: 25,
			"aria-hidden": "true"
		});
		var ne = V(te, 1, !0);
		F(ee);
		var E = V(ee), D = z(E);
		Hp(V(D), {
			size: 15,
			"aria-hidden": "true"
		}), F(E), F(T);
		var re = V(T, 2);
		Ua(re, 23, () => t.data.projects.slice(0, 3), (e) => e.id, (e, n, r) => {
			let i = /* @__PURE__ */ I(() => Lm(t.data.tasks, U(n).id)), a = /* @__PURE__ */ I(() => l[U(r)]);
			var o = xh(), s = z(o);
			Xa(z(s), () => U(a).icon, (e, t) => {
				t(e, {
					size: 29,
					"aria-hidden": "true"
				});
			}), F(s);
			var c = V(s), u = z(c), d = B(u, !0), f = V(u);
			F(c);
			var p = B(V(c));
			F(o), H(() => {
				Y(o, "data-dash-tone", U(a).tone), q(d, U(n).name), bo(f, U(i).percent), Y(f, "aria-label", U(n).name), q(p, `${U(i).percent ?? ""}%`);
			}), K(e, o);
		}, (e) => {
			var t = fh(), n = B(t, !0);
			H((e) => q(n, e), [() => r()("暂无项目", "No projects")]), K(e, t);
		}), F(re), F(w), F(o);
		var O = V(o, 2), ie = z(O);
		Um(ie, {
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			details: () => t.open("tasks")
		});
		var ae = V(ie, 2), oe = z(ae), k = z(oe), se = z(k);
		hm(se, {
			size: 23,
			"aria-hidden": "true"
		});
		var ce = V(se, 1, !0);
		F(k), F(oe);
		var le = V(oe, 2), ue = z(le), A = z(ue);
		Fp(A, {
			size: 26,
			"aria-hidden": "true"
		});
		var j = V(A, 1, !0);
		F(ue);
		var de = V(ue, 2), fe = z(de);
		mp(fe, {
			size: 25,
			"aria-hidden": "true"
		});
		var M = V(fe, 1, !0);
		F(de);
		var pe = V(de, 2), me = z(pe);
		Gp(me, {
			size: 25,
			"aria-hidden": "true"
		});
		var he = V(me, 1, !0);
		F(pe);
		var N = V(pe, 2), ge = z(N);
		Ep(ge, {
			size: 25,
			"aria-hidden": "true"
		});
		var P = V(ge, 1, !0);
		F(N), F(le), F(ae), F(O), H((e, t, n, r, i, o, s, c, l, u, d) => {
			Y(a, "aria-label", e), q(g, t), q(y, `${n ?? ""} `), Y(b, "aria-label", r), q(ne, i), q(D, `${o ?? ""} `), q(ce, s), q(j, c), q(M, l), q(he, u), q(P, d);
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
		]), W("click", _, () => t.open("tasks", { pending: !0 })), W("click", E, () => t.open("projects")), W("click", ue, ({ currentTarget: e }) => t.createTask(e)), W("click", de, () => t.open("schedule")), W("click", pe, () => t.open("projects")), W("click", N, () => t.open("settings")), K(e, i);
	};
	J(N, (e) => {
		U(P) ? e(ge) : e(_e, -1);
	}), F(D);
	var ve = V(D, 2), ye = z(ve), be = z(ye);
	vm(be, {
		size: 23,
		"aria-hidden": "true"
	});
	var xe = V(be, 1, !0);
	F(ye);
	var Se = V(ye), Ce = z(Se);
	wm(Ce, {
		size: 17,
		"aria-hidden": "true"
	});
	var we = V(Ce, 1, !0);
	F(Se), F(ve), F(C), H((e, n, r, i, a, o, s, c, l, u, d) => {
		q(te, e), q(ne, n), Y(O, "datetime", t.today), q(ae, r), q(ce, i), Y(le, "aria-label", a), q(j, o), q(fe, s), q(pe, c), q(he, l), q(xe, u), q(we, d);
	}, [
		() => r()("今日工作台", "Today's workspace"),
		() => r()("高效管理任务，聚焦关键工作", "Manage tasks efficiently and focus on what matters"),
		() => U(s).format(/* @__PURE__ */ new Date(t.today + "T12:00")),
		() => r()("新建任务", "New task"),
		() => r()("按优先级新建任务", "New task by priority"),
		() => r()("重要 · 紧急", "Important · Urgent"),
		() => r()("重要 · 不紧急", "Important · Not urgent"),
		() => r()("不重要 · 紧急", "Not important · Urgent"),
		() => r()("不重要 · 不紧急", "Not important · Not urgent"),
		() => r()("小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。", "Tip: prioritize tasks thoughtfully and follow up on important work."),
		() => r()("刷新数据", "Refresh")
	]), W("click", k, ({ currentTarget: e }) => t.createTask(e)), W("click", A, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "high",
			urgent: !0
		});
	}), W("click", de, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "high",
			urgent: !1
		});
	}), W("click", M, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "normal",
			urgent: !0
		});
	}), W("click", me, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "normal",
			urgent: !1
		});
	}), W("click", Se, function(...e) {
		t.refresh?.apply(this, e);
	}), K(e, C), Qe(), a();
}
ra(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var Th = {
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
Th.node;
var Eh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Dh(e, t) {
	let n = /* @__PURE__ */ Jo(t, Eh);
	ss(e, Xo(() => n, { get icon() {
		return Th;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Oh = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Oh.node;
var kh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ah(e, t) {
	let n = /* @__PURE__ */ Jo(t, kh);
	ss(e, Xo(() => n, { get icon() {
		return Oh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var jh = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
jh.node;
var Mh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Nh(e, t) {
	let n = /* @__PURE__ */ Jo(t, Mh);
	ss(e, Xo(() => n, { get icon() {
		return jh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var Ph = {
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
Ph.node;
var Fh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ih(e, t) {
	let n = /* @__PURE__ */ Jo(t, Fh);
	ss(e, Xo(() => n, { get icon() {
		return Ph;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/hourglass.svelte
var Lh = {
	name: "hourglass",
	size: 24,
	node: [
		["path", { d: "M5 22h14" }],
		["path", { d: "M5 2h14" }],
		["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }],
		["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]
	]
};
Lh.node;
var Rh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zh(e, t) {
	let n = /* @__PURE__ */ Jo(t, Rh);
	ss(e, Xo(() => n, { get icon() {
		return Lh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/play.svelte
var Bh = {
	name: "play",
	size: 24,
	node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]]
};
Bh.node;
var Vh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hh(e, t) {
	let n = /* @__PURE__ */ Jo(t, Vh);
	ss(e, Xo(() => n, { get icon() {
		return Bh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var Uh = {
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
Uh.node;
var Wh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Gh(e, t) {
	let n = /* @__PURE__ */ Jo(t, Wh);
	ss(e, Xo(() => n, { get icon() {
		return Uh;
	} }));
}
// src/lib/components/ui/NativeSelect.svelte
var Kh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value",
	"children"
]), qh = /* @__PURE__ */ G("<span class=\"pw-select\"><select><!></select> <!></span>");
function Jh(e, t) {
	Ze(t, !0);
	let n = Zo(t, "value", 15), r = /* @__PURE__ */ Jo(t, Kh);
	var i = qh(), a = z(i);
	Co(a, () => ({ ...r })), ko(a, () => {
		var e = z(a), n = ga();
		Ya(xn(n), () => t.children ?? f), K(e, n);
	}), em(V(a, 2), { "aria-hidden": "true" }), F(i), so(a, n), K(e, i), Qe();
}
// src/tasks/QuadrantArt.svelte
var Yh = /* @__PURE__ */ ma("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), Xh = /* @__PURE__ */ ma("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), Zh = /* @__PURE__ */ ma("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), Qh = /* @__PURE__ */ ma("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), $h = /* @__PURE__ */ ma("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function eg(e, t) {
	var n = $h(), r = V(z(n)), i = (e) => {
		var t = Yh();
		ye(3), K(e, t);
	}, a = (e) => {
		var t = Xh();
		ye(4), K(e, t);
	}, o = (e) => {
		var t = Zh();
		ye(5), K(e, t);
	}, s = (e) => {
		K(e, Qh());
	};
	J(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), F(n), K(e, n);
}
// src/tasks/Tasks.svelte
var tg = /* @__PURE__ */ G("<button type=\"button\" role=\"tab\"><!> </button>"), ng = /* @__PURE__ */ G("<span class=\"kb-metric-note\"> </span>"), rg = /* @__PURE__ */ G("<div class=\"kb-metric\"><span class=\"kb-metric-icon\"><!></span> <div class=\"kb-metric-body\"><span class=\"kb-metric-label\"> </span> <strong class=\"kb-metric-count\"> </strong> <!></div></div>"), ig = /* @__PURE__ */ G("<option> </option>"), ag = /* @__PURE__ */ G("<option> </option><!>", 1), og = /* @__PURE__ */ G("<option> </option><option> </option><option> </option>", 1), sg = /* @__PURE__ */ G("<span class=\"kb-card-check\"><!></span>"), cg = /* @__PURE__ */ G("<span class=\"kb-priority-pill\"> </span>"), lg = /* @__PURE__ */ G("<li class=\"kb-card\"><!> <div class=\"kb-card-body\"><strong> </strong> <div class=\"kb-card-meta\"><span><!> </span><span class=\"kb-card-avatar\"><!></span></div></div> <!></li>"), ug = /* @__PURE__ */ G("<li class=\"kb-empty\"> </li>"), dg = /* @__PURE__ */ G("<button type=\"button\" class=\"kb-view-all\"> <!></button>"), fg = /* @__PURE__ */ G("<button type=\"button\" class=\"kb-add\"><!> </button>"), pg = /* @__PURE__ */ G("<section class=\"kb-column\"><header class=\"kb-column-head\"><span class=\"kb-column-icon\"><!></span><h2> </h2><span class=\"kb-column-count\"> </span></header> <ul class=\"kb-cards\"></ul> <!> <!></section>"), mg = /* @__PURE__ */ G("<div class=\"kb-wrap\"><div class=\"kb-metrics\"></div> <div class=\"kb-filters\"><div class=\"kb-filter-group\"><!> <!> <label class=\"kb-date-range\"><!> <input type=\"date\"/><span>—</span><input type=\"date\"/></label></div> <div class=\"kb-filter-actions\"><!> <!></div></div> <div class=\"kb-columns\"></div></div>"), hg = /* @__PURE__ */ G("<span class=\"pw-quadrant-count\"> </span>"), gg = /* @__PURE__ */ G("<small> </small>"), _g = /* @__PURE__ */ G("<span class=\"sr-only\"> </span> <time> </time>", 1), vg = /* @__PURE__ */ G("<span> </span>"), yg = /* @__PURE__ */ G("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), bg = /* @__PURE__ */ G("<li class=\"pw-quadrant-empty\"><!> <strong> </strong> <!> <!></li>"), xg = /* @__PURE__ */ G("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!> </button></footer>", 1), Sg = /* @__PURE__ */ G("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\"> <!></button></footer>"), Cg = /* @__PURE__ */ G("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h3 tabindex=\"-1\"> </h3> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), wg = /* @__PURE__ */ G("<div class=\"pw-matrix-tools\"><p><!> </p> <button type=\"button\"><!> </button></div>"), Tg = /* @__PURE__ */ G("<p class=\"pw-task-detail-description\"> </p>"), Eg = /* @__PURE__ */ G("<li> </li>"), Dg = /* @__PURE__ */ G("<ul class=\"pw-task-tags\"></ul>"), Og = /* @__PURE__ */ G("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), kg = /* @__PURE__ */ G("<fieldset class=\"pw-task-checklist\"><legend> </legend> <!></fieldset>"), Ag = /* @__PURE__ */ G("<button type=\"button\"> </button>"), jg = /* @__PURE__ */ G("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label> <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend> </legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\"> </button></div>"), Mg = /* @__PURE__ */ G("<div class=\"pw-matrix\"><h2 class=\"pw-matrix-title\"> </h2> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Ng = /* @__PURE__ */ G("<p class=\"sr-only\" role=\"status\"> </p> <section class=\"ws-panel\" aria-labelledby=\"pw-task-board-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-task-board-title\" tabindex=\"-1\"> </h1> <p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"pw-board-toolbar\"><div class=\"ws-segmented\" role=\"tablist\"></div> <div class=\"pw-board-links\"><a href=\"#tasks\"><!> </a> <button type=\"button\" class=\"ws-add\"><!> </button></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></section>", 1);
function Pg(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", i), r = () => Wo(Cs, "$language", i), [i, a] = Go(), o = Ah, s = /* @__PURE__ */ I(() => [{
		id: "matrix",
		label: n()("重要·紧急矩阵", "Urgent/important matrix"),
		icon: hm
	}, {
		id: "status",
		label: n()("状态看板", "Status board"),
		icon: Ih
	}]), c = /* @__PURE__ */ I(() => [
		{
			id: "first",
			title: n()("① 立即做", "① Do now"),
			label: n()("重要 · 紧急", "Important · Urgent"),
			detail: n()("优先处理，尽快完成", "Prioritize and finish quickly"),
			icon: Dm,
			priority: "high",
			urgent: !0
		},
		{
			id: "plan",
			title: n()("② 计划做", "② Plan"),
			label: n()("重要 · 不紧急", "Important · Not urgent"),
			detail: n()("提前规划，持续推进", "Plan ahead and keep moving"),
			icon: mp,
			priority: "high",
			urgent: !1
		},
		{
			id: "urgent",
			title: n()("③ 授权做", "③ Delegate"),
			label: n()("不重要 · 紧急", "Not important · Urgent"),
			detail: n()("考虑委派，减少亲自处理", "Consider delegating"),
			icon: Cp,
			priority: "normal",
			urgent: !0
		},
		{
			id: "later",
			title: n()("④ 减少做", "④ Do less"),
			label: n()("不重要 · 不紧急", "Not important · Not urgent"),
			detail: n()("适当精简，减少投入", "Simplify and reduce effort"),
			icon: Gh,
			priority: "normal",
			urgent: !1
		}
	]), l = Zo(t, "heading", 15), u = /* @__PURE__ */ L("matrix");
	dr(() => {
		R(u, t.initialView, !0);
	});
	let d = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric"
	})), f = /* @__PURE__ */ L(void 0), p = /* @__PURE__ */ L(void 0), m = /* @__PURE__ */ L(void 0), h = /* @__PURE__ */ L(void 0), g = /* @__PURE__ */ L(void 0), _ = /* @__PURE__ */ I(() => Im(t.today, -6)), v = /* @__PURE__ */ I(() => [
		{
			id: "todo",
			label: n()("待办", "To do"),
			icon: Hh,
			tone: "var(--matrix-accent)",
			filter: (e) => e.status === "todo" && !(e.dueDate && e.dueDate < t.today),
			createStatus: "todo"
		},
		{
			id: "doing",
			label: n()("进行中", "In progress"),
			icon: zh,
			tone: "var(--quadrant-urgent)",
			filter: (e) => (e.status === "in_progress" || e.status === "in_review") && !(e.dueDate && e.dueDate < t.today),
			createStatus: "in_progress"
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			icon: Ah,
			tone: "var(--dash-green)",
			filter: (e) => e.status === "completed",
			createStatus: null
		},
		{
			id: "overdue",
			label: n()("已延期", "Overdue"),
			icon: Dh,
			tone: "var(--danger)",
			filter: (e) => e.status !== "completed" && !!e.dueDate && e.dueDate < t.today,
			createStatus: null
		}
	]), y = /* @__PURE__ */ I(() => U(v).map((e) => ({
		...e,
		items: t.tasks.filter(e.filter)
	}))), b = /* @__PURE__ */ I(() => t.tasks.filter((e) => e.status === "completed" && e.completedOn && e.completedOn >= U(_) && e.completedOn <= t.today).length), x = cn({}), S = /* @__PURE__ */ L(""), C = /* @__PURE__ */ L(""), w = /* @__PURE__ */ L(""), T = /* @__PURE__ */ L(""), ee = /* @__PURE__ */ L("due");
	function te(e) {
		return !(U(S) && e.status !== U(S) || U(C) === "high" && e.priority !== "high" || U(C) === "normal" && e.priority !== "normal" || U(w) && (!e.dueDate || e.dueDate < U(w)) || U(T) && (!e.dueDate || e.dueDate > U(T)));
	}
	function ne(e) {
		return [...e].sort((e, t) => U(ee) === "due" ? (e.dueDate ?? "9999").localeCompare(t.dueDate ?? "9999") : U(ee) === "priority" ? (e.priority === "high" ? 0 : 1) - (t.priority === "high" ? 0 : 1) : (t.createdOn ?? "").localeCompare(e.createdOn ?? ""));
	}
	let E = /* @__PURE__ */ I(() => U(y).map((e) => ({
		...e,
		filtered: ne(e.items.filter(te))
	})));
	function D(e) {
		return e.priority === "high" ? e.urgent ? n()("紧急", "Urgent") : n()("高", "High") : n()("中", "Medium");
	}
	function re(e) {
		return e.priority === "high" ? e.urgent ? "var(--quadrant-first)" : "var(--quadrant-plan)" : "var(--quadrant-urgent)";
	}
	function O(e) {
		let t = U(s).find((e) => e.id !== U(u));
		switch (e.key) {
			case "Home":
				R(u, U(s)[0].id, !0);
				break;
			case "End":
				R(u, U(s)[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				R(u, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + U(u))?.focus();
	}
	async function ie(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), R(g, (e) => {
			let t = U(c).find((e) => e.id === i)?.label;
			return e(`${n.title}已移至「${t}」`, `Moved ${n.title} to ${t}`);
		}), await Fi(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function ae(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function oe(e) {
		R(f, e, !0), await Fi(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function k() {
		let e = U(f);
		R(f, void 0), await Fi(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function se(e, t, n) {
		n.focus({ preventScroll: !0 }), R(m, e, !0), R(h, t, !0), await Fi(), U(p)?.showModal();
	}
	function ce(e) {
		if (!U(m) || !U(p)) return;
		let t = document.getElementById("pw-item-" + U(m).id)?.querySelector("button");
		t && (U(p).close(), ie(t, U(m), {
			priority: e.priority,
			urgent: e.urgent
		}, e.id));
	}
	function le(e) {
		let n = e.status;
		if (n === "completed") {
			let n = e.statusBeforeCompletion ?? "todo";
			t.update(e.id, {
				status: n,
				statusBeforeCompletion: void 0
			}), R(g, (t) => t(`${e.title}已恢复为「${Ds(t, n)}」`, `Restored ${e.title} to ${Ds(t, n)}`));
		} else t.update(e.id, {
			status: "completed",
			statusBeforeCompletion: n
		}), R(g, (t) => t(`${e.title}已完成`, `Completed ${e.title}`));
	}
	var ue = Ng(), A = xn(ue), j = B(A, !0), de = V(A, 2), fe = z(de), M = z(fe), pe = z(M), me = B(pe, !0);
	Fo(pe, (e) => l(e), () => l());
	var he = B(V(pe, 2), !0);
	F(M);
	var N = V(M, 2);
	Ya(z(N), () => t.toolbar), F(N), F(fe);
	var ge = V(fe, 2), P = z(ge);
	Ua(P, 21, () => U(s), (e) => e.id, (e, t) => {
		var n = tg(), r = z(n);
		Xa(r, () => U(t).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var i = V(r, 1, !0);
		F(n), H(() => {
			Y(n, "id", "pw-view-" + U(t).id), Y(n, "aria-controls", "pw-panel-" + U(t).id), Y(n, "aria-selected", U(u) === U(t).id), Y(n, "tabindex", U(u) === U(t).id ? 0 : -1), q(i, U(t).label);
		}), W("click", n, () => R(u, U(t).id, !0)), W("keydown", n, O), K(e, n);
	}), F(P);
	var _e = V(P, 2), ve = z(_e), ye = z(ve);
	xm(ye, {
		size: 17,
		"aria-hidden": "true"
	});
	var be = V(ye, 1, !0);
	F(ve);
	var xe = V(ve, 2), Se = z(xe);
	Fp(Se, {
		size: 18,
		"aria-hidden": "true"
	});
	var Ce = V(Se, 1, !0);
	F(xe), F(_e), F(ge);
	var we = V(ge, 2), Te = (e) => {
		var n = ga();
		Ya(xn(n), () => t.searchResults), K(e, n);
	};
	J(we, (e) => {
		t.searchResults && e(Te);
	});
	var Ee = V(we, 2), De = z(Ee), Oe = (e) => {
		var r = mg(), i = z(r);
		Ua(i, 21, () => U(y), (e) => e.id, (e, t) => {
			var r = rg();
			let i;
			var a = z(r);
			Xa(z(a), () => U(t).icon, (e, t) => {
				t(e, {
					size: 24,
					"aria-hidden": "true"
				});
			}), F(a);
			var o = V(a, 2), s = z(o), c = B(s, !0), l = V(s, 2), u = B(l, !0), d = V(l, 2), f = (e) => {
				var t = ng(), r = B(t, !0);
				H((e) => q(r, e), [() => n()(`近 7 天完成 ${U(b)} 项`, `${U(b)} completed in the past 7 days`)]), K(e, t);
			};
			J(d, (e) => {
				U(t).id === "done" && e(f);
			}), F(o), F(r), H(() => {
				i = to(r, "", i, { "--kb-tone": U(t).tone }), q(c, U(t).label), q(u, U(t).items.length);
			}), K(e, r);
		}), F(i);
		var a = V(i, 2), o = z(a), s = z(o);
		{
			let e = /* @__PURE__ */ I(() => n()("任务状态", "Task status"));
			Jh(s, {
				get "aria-label"() {
					return U(e);
				},
				get value() {
					return U(S);
				},
				set value(e) {
					R(S, e, !0);
				},
				children: (e, t) => {
					var r = ag(), i = xn(r), a = B(i, !0);
					i.value = i.__value = "", Ua(V(i), 16, () => Pm, (e) => e, (e, t) => {
						var r = ig(), i = B(r, !0), a = {};
						H((e) => {
							q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
						}, [() => Ds(n(), t)]), K(e, r);
					}), H((e) => q(a, e), [() => n()("全部状态", "All statuses")]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var c = V(s, 2);
		{
			let e = /* @__PURE__ */ I(() => n()("优先级", "Priority"));
			Jh(c, {
				get "aria-label"() {
					return U(e);
				},
				get value() {
					return U(C);
				},
				set value(e) {
					R(C, e, !0);
				},
				children: (e, t) => {
					var r = og(), i = xn(r), a = B(i, !0);
					i.value = i.__value = "";
					var o = V(i), s = B(o, !0);
					o.value = o.__value = "high";
					var c = V(o), l = B(c, !0);
					c.value = c.__value = "normal", H((e, t, n) => {
						q(a, e), q(s, t), q(l, n);
					}, [
						() => n()("全部优先级", "All priorities"),
						() => n()("高优先级", "High priority"),
						() => n()("普通优先级", "Normal priority")
					]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var l = V(c, 2), u = z(l);
		mp(u, {
			size: 15,
			"aria-hidden": "true"
		});
		var f = V(u, 1, !0), p = V(f);
		yo(p);
		var m = V(p, 2);
		yo(m), F(l), F(o);
		var h = V(o, 2), g = z(h);
		{
			let e = /* @__PURE__ */ I(() => n()("排序", "Sort"));
			Jh(g, {
				get "aria-label"() {
					return U(e);
				},
				get value() {
					return U(ee);
				},
				set value(e) {
					R(ee, e, !0);
				},
				children: (e, t) => {
					var r = og(), i = xn(r), a = B(i, !0);
					i.value = i.__value = "due";
					var o = V(i), s = B(o, !0);
					o.value = o.__value = "priority";
					var c = V(o), l = B(c, !0);
					c.value = c.__value = "created", H((e, t, n) => {
						q(a, e), q(s, t), q(l, n);
					}, [
						() => n()("按截止日期", "By due date"),
						() => n()("按优先级", "By priority"),
						() => n()("按创建时间", "By creation date")
					]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var _ = V(g, 2);
		{
			let e = /* @__PURE__ */ I(() => n()("重置筛选", "Reset filters"));
			Cf(_, {
				variant: "outline",
				size: "icon",
				get "aria-label"() {
					return U(e);
				},
				onclick: () => {
					R(S, ""), R(C, ""), R(w, ""), R(T, ""), R(ee, "due");
				},
				children: (e, t) => {
					wm(e, { "aria-hidden": "true" });
				},
				$$slots: { default: !0 }
			});
		}
		F(h), F(a);
		var v = V(a, 2);
		Ua(v, 21, () => U(E), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ I(() => U(r).id === "done" ? 3 : 5), a = /* @__PURE__ */ I(() => x[U(r).id] ? U(r).filtered : U(r).filtered.slice(0, U(i)));
			var o = pg();
			let s;
			var c = z(o), l = z(c);
			Xa(z(l), () => U(r).icon, (e, t) => {
				t(e, {
					size: 20,
					"aria-hidden": "true"
				});
			}), F(l);
			var u = V(l), f = B(u, !0), p = B(V(u), !0);
			F(c);
			var m = V(c, 2);
			Ua(m, 21, () => U(a), (e) => e.id, (e, t) => {
				var i = lg(), a = z(i), o = (e) => {
					var t = sg();
					Ah(z(t), {
						size: 18,
						"aria-hidden": "true"
					}), F(t), K(e, t);
				};
				J(a, (e) => {
					U(r).id === "done" && e(o);
				});
				var s = V(a, 2), c = z(s);
				let l;
				var u = B(c, !0), f = V(c, 2), p = z(f);
				let m;
				var h = z(p);
				mp(h, {
					size: 13,
					"aria-hidden": "true"
				});
				var g = V(h, 1, !0);
				F(p);
				var _ = V(p);
				Gm(z(_), {}), F(_), F(f), F(s);
				var v = V(s, 2), y = (e) => {
					var n = cg();
					let r;
					var i = B(n, !0);
					H((e, t) => {
						r = to(n, "", r, { "--pill-tone": e }), q(i, t);
					}, [() => re(U(t)), () => D(U(t))]), K(e, n);
				};
				J(v, (e) => {
					U(r).id !== "done" && e(y);
				}), F(i), H((e) => {
					Y(i, "id", "pw-item-" + U(t).id), l = $a(c, 1, "", null, l, { "kb-done": U(r).id === "done" }), q(u, U(t).title), m = $a(p, 1, "kb-card-date", null, m, { "kb-overdue": U(r).id === "overdue" }), q(g, e);
				}, [() => U(t).dueDate ? U(d).format(/* @__PURE__ */ new Date(U(t).dueDate + "T12:00")) : n()("无截止", "No due date")]), K(e, i);
			}, (e) => {
				var t = ug(), r = B(t, !0);
				H((e) => q(r, e), [() => n()("暂无任务", "No tasks")]), K(e, t);
			}), F(m);
			var h = V(m, 2), g = (e) => {
				var t = dg(), i = z(t);
				Nh(V(i), {
					size: 14,
					"aria-hidden": "true"
				}), F(t), H((e) => {
					Y(t, "aria-controls", "kb-cards-" + U(r).id), Y(t, "aria-expanded", !!x[U(r).id]), q(i, `${e ?? ""} `);
				}, [() => x[U(r).id] ? n()("收起", "Show less") : n()(`查看全部 ${U(r).filtered.length} 项`, `View all ${U(r).filtered.length}`)]), W("click", t, () => x[U(r).id] = !x[U(r).id]), K(e, t);
			};
			J(h, (e) => {
				U(r).filtered.length > U(i) && e(g);
			});
			var _ = V(h, 2), v = (e) => {
				let i = /* @__PURE__ */ I(() => U(r).createStatus);
				var a = fg(), o = z(a);
				Fp(o, {
					size: 14,
					"aria-hidden": "true"
				});
				var s = V(o, 1, !0);
				F(a), H((e, t) => {
					Y(a, "aria-label", e), q(s, t);
				}, [() => n()(`添加${U(r).label}任务`, `Add task to ${U(r).label}`), () => n()("添加任务", "Add task")]), W("click", a, ({ currentTarget: e }) => t.createTask({
					priority: "normal",
					urgent: !1
				}, e, U(i))), K(e, a);
			};
			J(_, (e) => {
				U(r).createStatus && e(v);
			}), F(o), H(() => {
				Y(o, "aria-labelledby", "kb-title-" + U(r).id), s = to(o, "", s, { "--kb-tone": U(r).tone }), Y(u, "id", "kb-title-" + U(r).id), q(f, U(r).label), q(p, U(r).filtered.length), Y(m, "id", "kb-cards-" + U(r).id);
			}), K(e, o);
		}), F(v), F(r), H((e, t, n, r) => {
			Y(i, "aria-label", e), q(f, t), Y(p, "aria-label", n), Y(m, "aria-label", r);
		}, [
			() => n()("任务统计", "Task statistics"),
			() => n()("截止日期：", "Due date:"),
			() => n()("起始日期", "Start date"),
			() => n()("结束日期", "End date")
		]), Ao(p, () => U(w), (e) => R(w, e)), Ao(m, () => U(T), (e) => R(T, e)), K(e, r);
	};
	J(De, (e) => {
		U(u) === "status" && !t.searchResults && e(Oe);
	}), F(Ee);
	var ke = V(Ee, 2);
	let Ae;
	var je = z(ke), Me = (e) => {
		var r = Mg(), i = xn(r), a = z(i), s = B(a, !0), l = V(a, 2);
		Ua(l, 21, () => U(c), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ I(() => t.tasks.filter((e) => ae(e, U(r))));
			var a = Cg(), s = z(a), c = z(s), l = z(c);
			Xa(l, () => U(r).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var u = V(l, 2), p = B(u, !0), m = B(V(u, 2), !0);
			F(c);
			var h = V(c, 2), g = B(h, !0), _ = V(h, 2);
			eg(z(_), { get quadrant() {
				return U(r).id;
			} }), F(_);
			var v = V(_, 2), y = (e) => {
				var t = hg(), r = B(t, !0);
				H((e) => q(r, e), [() => n()(`${U(i).length} 项`, `${U(i).length}`)]), K(e, t);
			};
			J(v, (e) => {
				U(f) && e(y);
			}), F(s);
			var b = V(s, 2), x = (e) => {
				var a = xg(), s = xn(a);
				Ua(s, 21, () => U(i), (e) => e.id, (e, i) => {
					let a = /* @__PURE__ */ I(() => t.projects.find((e) => e.id === U(i).project));
					var o = yg();
					let s;
					var c = z(o), l = z(c);
					yo(l), F(c);
					var u = V(c, 2), f = z(u), p = B(f, !0), m = V(f, 2), h = (e) => {
						var t = gg(), r = B(t, !0);
						H((e) => q(r, e), [() => U(i).tags?.[0] ? As(n(), U(i).tags[0]) : U(a)?.name]), K(e, t);
					};
					J(m, (e) => {
						(U(i).tags?.length || U(a)) && e(h);
					});
					var g = V(m, 2), _ = z(g);
					mp(_, {
						size: 16,
						"aria-hidden": "true"
					});
					var v = V(_, 2), y = (e) => {
						var t = _g(), r = xn(t), a = B(r, !0), o = V(r, 2), s = B(o);
						H((e, t) => {
							q(a, e), Y(o, "datetime", U(i).dueTime ? `${U(i).dueDate}T${U(i).dueTime}` : U(i).dueDate), Y(o, "title", U(i).dueDate), q(s, `${t ?? ""}${U(i).dueTime ? ` ${U(i).dueTime}` : ""}`);
						}, [() => n()("截止日期：", "Due date:"), () => U(d).format(/* @__PURE__ */ new Date(U(i).dueDate + "T12:00"))]), K(e, t);
					}, b = (e) => {
						var t = vg(), r = B(t, !0);
						H((e) => q(r, e), [() => n()("未设日期", "No date")]), K(e, t);
					};
					J(v, (e) => {
						U(i).dueDate ? e(y) : e(b, -1);
					}), F(g), lm(V(g, 2), {
						size: 16,
						"aria-hidden": "true"
					}), F(u), F(o), H((e, t) => {
						Y(o, "id", "pw-item-" + U(i).id), s = $a(o, 1, "", null, s, { completed: U(i).status === "completed" }), xo(l, U(i).status === "completed"), Y(l, "aria-label", e), Y(u, "aria-label", t), Y(u, "aria-describedby", "pw-due-" + U(i).id), q(p, U(i).title), Y(g, "id", "pw-due-" + U(i).id);
					}, [() => (U(i).status === "completed" ? n()("取消完成 ", "Reopen ") : n()("完成 ", "Complete ")) + U(i).title, () => n()("查看任务 ", "View task ") + U(i).title]), W("change", l, () => le(U(i))), W("click", u, ({ currentTarget: e }) => se(U(i), U(r), e)), K(e, o);
				}, (e) => {
					var t = bg(), i = z(t), a = (e) => {
						eg(e, { get quadrant() {
							return U(r).id;
						} });
					}, s = (e) => {
						o(e, {
							size: 34,
							"aria-hidden": "true"
						});
					};
					J(i, (e) => {
						U(r).id === "urgent" ? e(a) : e(s, -1);
					});
					var c = V(i, 2), l = B(c, !0), u = V(c, 2), d = (e) => {
						var t = vg(), r = B(t, !0);
						H((e) => q(r, e), [() => n()("当前没有紧急的重要任务", "No urgent and important tasks")]), K(e, t);
					};
					J(u, (e) => {
						U(r).id === "first" && e(d);
					});
					var f = V(u, 2), p = (e) => {
						var t = vg(), r = B(t, !0);
						H((e) => q(r, e), [() => n()("可考虑分配给团队成员", "Consider delegating to a teammate")]), K(e, t);
					};
					J(f, (e) => {
						U(r).id === "urgent" && e(p);
					}), F(t), H((e) => q(l, e), [() => n()("暂无任务", "No tasks")]), K(e, t);
				}), F(s);
				var c = V(s, 2), l = z(c), u = z(l);
				Fp(u, {
					size: 16,
					"aria-hidden": "true"
				});
				var f = V(u, 1, !0);
				F(l), F(c), H((e, t) => {
					Y(s, "id", "pw-quadrant-tasks-" + U(r).id), Y(l, "aria-label", e), q(f, t);
				}, [() => n()(`添加任务到${U(r).title}`, `Add task to ${U(r).title}`), () => n()("添加任务", "Add task")]), W("click", l, ({ currentTarget: e }) => t.createTask(U(r), e)), K(e, a);
			}, S = (e) => {
				var t = Sg(), a = z(t), o = B(a, !0), s = V(a, 2), c = z(s);
				Nh(V(c), {
					size: 14,
					"aria-hidden": "true"
				}), F(s), F(t), H((e, t, n) => {
					q(o, e), Y(s, "id", "pw-view-all-" + U(r).id), Y(s, "aria-label", t), q(c, `${n ?? ""} `);
				}, [
					() => n()(`${U(i).length} 项任务`, `${U(i).length} ${U(i).length === 1 ? "task" : "tasks"}`),
					() => n()(`查看全部${U(r).title}的任务`, `View all tasks in ${U(r).title}`),
					() => n()("查看全部", "View all")
				]), W("click", s, () => oe(U(r).id)), K(e, t);
			};
			J(b, (e) => {
				U(f) ? e(x) : e(S, -1);
			}), F(a), H(() => {
				Y(a, "data-quadrant", U(r).id), Y(a, "aria-labelledby", "pw-quadrant-" + U(r).id), Y(u, "id", "pw-quadrant-" + U(r).id), q(p, U(r).title), q(m, U(r).label), q(g, U(r).detail);
			}), K(e, a);
		}), F(l), F(i);
		var u = V(i, 2), _ = (e) => {
			var t = wg(), r = z(t), i = z(r);
			vm(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = V(i, 1, !0);
			F(r);
			var o = V(r, 2), s = z(o);
			_p(s, {
				size: 15,
				"aria-hidden": "true"
			});
			var c = V(s, 1, !0);
			F(o), F(t), H((e, t) => {
				q(a, e), q(c, t);
			}, [() => n()("重要且紧急的任务优先处理，重要但不紧急的任务制定计划。", "Do urgent and important work first. Schedule important work that can wait."), () => n()("重置视图", "Reset view")]), W("click", o, k), K(e, t);
		};
		J(u, (e) => {
			U(f) && e(_);
		});
		var v = V(u, 2), y = z(v), b = (e) => {
			var r = jg(), i = z(r), a = B(i, !0), o = V(i, 2), s = B(o), l = V(o, 2), u = (e) => {
				var t = Tg(), n = B(t, !0);
				H(() => q(n, U(m).description)), K(e, t);
			};
			J(l, (e) => {
				U(m).description && e(u);
			});
			var d = V(l, 2), f = (e) => {
				var t = Dg();
				Ua(t, 20, () => U(m).tags, (e) => e, (e, t) => {
					var r = Eg(), i = B(r, !0);
					H((e) => q(i, e), [() => As(n(), t)]), K(e, r);
				}), F(t), H((e) => Y(t, "aria-label", e), [() => n()("任务标签", "Task tags")]), K(e, t);
			};
			J(d, (e) => {
				U(m).tags?.length && e(f);
			});
			var _ = V(d, 2), v = (e) => {
				var r = kg(), i = z(r), a = B(i, !0);
				Ua(V(i, 2), 17, () => U(m).subtasks, Fa, (e, n, r) => {
					var i = Og(), a = z(i);
					yo(a);
					var o = V(a, 1, !0);
					F(i), H(() => {
						xo(a, U(n).completed), q(o, U(n).title);
					}), W("change", a, ({ currentTarget: e }) => {
						if (!U(m)?.subtasks) return;
						let n = e.checked;
						t.update(U(m).id, { subtasks: U(m).subtasks.map((e, t) => t === r ? {
							...e,
							completed: n
						} : e) });
					}), K(e, i);
				}), F(r), H((e) => q(a, e), [() => n()("任务清单（子任务）", "Subtasks")]), K(e, r);
			};
			J(_, (e) => {
				U(m).subtasks?.length && e(v);
			});
			var y = V(_, 2), b = z(y), x = V(b);
			yo(x), F(y);
			var S = V(y, 2), C = z(S), w = B(C, !0);
			Ua(V(C, 2), 17, () => U(c), (e) => e.id, (e, t) => {
				var n = ga(), r = xn(n), i = (e) => {
					var n = Ag(), r = B(n, !0);
					H(() => q(r, U(t).label)), W("click", n, () => ce(U(t))), K(e, n);
				};
				J(r, (e) => {
					U(t).id !== U(h).id && e(i);
				}), K(e, n);
			}), F(S);
			var T = V(S, 2), ee = B(T, !0);
			F(r), H((e, t, n, r, i) => {
				q(a, U(m).title), q(s, `${e ?? ""} · ${t ?? ""}`), q(b, `${n ?? ""} `), bo(x, U(m).dueDate ?? ""), q(w, r), q(ee, i);
			}, [
				() => t.projects.find((e) => e.id === U(m)?.project)?.name ?? n()("无关联项目", "No project"),
				() => Ds(n(), U(m).status),
				() => n()("截止日期（可选）", "Due date (optional)"),
				() => n()("移至象限", "Move to quadrant"),
				() => n()("关闭", "Close")
			]), W("change", x, ({ currentTarget: e }) => {
				if (!U(m)) return;
				t.update(U(m).id, {
					dueDate: e.value || null,
					...!e.value && { dueTime: void 0 }
				});
				let n = U(m).title;
				R(g, (e) => e(`${n}的截止日期已更新`, `Updated the due date for ${n}`));
			}), W("click", T, () => U(p)?.close()), K(e, r);
		};
		J(y, (e) => {
			U(m) && U(h) && e(b);
		}), F(v), Fo(v, (e) => R(p, e), () => U(p)), H((e) => q(s, e), [() => n()("重要·紧急矩阵", "Urgent/important matrix")]), K(e, r);
	};
	J(je, (e) => {
		U(u) === "matrix" && !t.searchResults && e(Me);
	}), F(ke), F(de), H((e, n, r, i, a, o) => {
		q(j, e), q(me, n), q(he, r), Y(P, "aria-label", i), q(be, a), q(Ce, o), Y(Ee, "hidden", U(u) !== "status" || !!t.searchResults), Y(ke, "hidden", U(u) !== "matrix" || !!t.searchResults), Ae = $a(ke, 1, "", null, Ae, { expanded: U(f) !== void 0 });
	}, [
		() => U(g)?.(n()) ?? "",
		() => n()("任务看板", "Task board"),
		() => n()("安排任务优先级，跟踪工作进度", "Prioritize tasks and track progress"),
		() => n()("任务看板视图", "Task board views"),
		() => n()("任务清单", "Task list"),
		() => n()("新建任务", "New task")
	]), W("click", xe, ({ currentTarget: e }) => t.createTask({
		priority: "normal",
		urgent: !1
	}, e)), K(e, ue), Qe(), a();
}
ra([
	"click",
	"keydown",
	"change"
]);
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/reactivity/set.js
var Fg = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], Ig = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], Lg = !1, Rg = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ L(0);
	#n = /* @__PURE__ */ L(0);
	#r = ti || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		Lg || this.#a();
	}
	#i(e) {
		return ti === this.#r ? /* @__PURE__ */ L(e) : Yt(e);
	}
	#a() {
		Lg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of Fg) t[e] = function(...t) {
			return U(this.#t), n[e].apply(this, t);
		};
		for (let r of Ig) t[r] = function(...t) {
			U(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return U(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return U(r), t;
	}
	add(e) {
		return Zt(this.#t), super.has(e) || (super.add(e), Qt(this.#n, super.size), an(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		Zt(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), Qt(n, !1)), r && (Qt(this.#n, super.size), an(this.#t)), r;
	}
	clear() {
		if (Zt(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) Qt(t, !1);
			e.clear(), Qt(this.#n, 0), an(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return U(this.#t), super.values();
	}
	entries() {
		return U(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return U(this.#n);
	}
}, zg = {
	name: "circle-play",
	size: 24,
	node: [["path", { d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]],
	aliases: ["play-circle"]
};
zg.node;
var Bg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vg(e, t) {
	let n = /* @__PURE__ */ Jo(t, Bg);
	ss(e, Xo(() => n, { get icon() {
		return zg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var Hg = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
Hg.node;
var Ug = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Wg(e, t) {
	let n = /* @__PURE__ */ Jo(t, Ug);
	ss(e, Xo(() => n, { get icon() {
		return Hg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/pencil.svelte
var Gg = {
	name: "pencil",
	size: 24,
	node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]
};
Gg.node;
var Kg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function qg(e, t) {
	let n = /* @__PURE__ */ Jo(t, Kg);
	ss(e, Xo(() => n, { get icon() {
		return Gg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var Jg = {
	name: "chevron-left",
	size: 24,
	node: [["path", { d: "m15 18-6-6 6-6" }]]
};
Jg.node;
var Yg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Xg(e, t) {
	let n = /* @__PURE__ */ Jo(t, Yg);
	ss(e, Xo(() => n, { get icon() {
		return Jg;
	} }));
}
// src/tasks/TaskList.svelte
var Zg = /* @__PURE__ */ G("<small class=\"pw-due-label\"> </small>"), Qg = /* @__PURE__ */ G("<time> </time><!>", 1), $g = /* @__PURE__ */ G("<span> </span>"), e_ = /* @__PURE__ */ G("<button class=\"tl-row-quick\" type=\"button\"><!></button>"), t_ = /* @__PURE__ */ G("<!> <button class=\"tl-row-quick\" type=\"button\"><!></button>", 1), n_ = /* @__PURE__ */ G("<button type=\"button\"> </button>"), r_ = /* @__PURE__ */ G("<li class=\"tl-row\" tabindex=\"-1\"><label class=\"tl-row-select\"><input type=\"checkbox\"/></label> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\"> </button> <!></div></div></li>"), i_ = /* @__PURE__ */ G("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), a_ = /* @__PURE__ */ G("<button type=\"button\"><!><span> </span><span> </span></button>"), o_ = /* @__PURE__ */ G("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), s_ = /* @__PURE__ */ G("<option> </option>"), c_ = /* @__PURE__ */ G("<option> </option><option> </option><!>", 1), l_ = /* @__PURE__ */ G("<option> </option><!>", 1), u_ = /* @__PURE__ */ G("<button class=\"tl-scope\" type=\"button\"> </button>"), d_ = /* @__PURE__ */ G("<option> </option><option> </option><option> </option><option> </option>", 1), f_ = /* @__PURE__ */ G("<option> </option><option> </option><option> </option>", 1), p_ = /* @__PURE__ */ G("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), m_ = /* @__PURE__ */ G("<div class=\"ws-empty\"><!><p> </p><!></div>"), h_ = /* @__PURE__ */ G("<section class=\"ws-panel tl-panel\" aria-labelledby=\"tl-heading\"><header class=\"ws-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"tl-page-actions\"><div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary> <!></summary> <div class=\"tl-filter-content\"><fieldset><legend> </legend> <!></fieldset> <fieldset><legend> </legend> <!> <!></fieldset> <fieldset><legend> </legend> <!></fieldset> <details class=\"tl-more\"><summary> <!></summary> <label> <!></label> <label> <!></label> <label> <!></label> <button type=\"button\"> </button></details></div></details> <section class=\"tl-workspace\"><div class=\"tl-tools\"><!> <!> <label><input id=\"pw-task-select-page\" type=\"checkbox\"/> </label> <!> <!> <!> <div class=\"tl-layout ws-segmented\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\"><!></button> <!></div></footer></section></div></section>");
function g_(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", i), r = () => Wo(Cs, "$language", i), [i, a] = Go(), o = (e, i = f) => {
		let a = /* @__PURE__ */ I(() => U(s)[ue(i())]);
		var o = r_(), c = z(o), l = z(c);
		yo(l), F(c);
		var u = V(c, 2), d = B(u, !0), p = V(u, 2), m = B(p, !0), h = V(p, 2);
		let g;
		var _ = z(h);
		mp(_, {
			size: 19,
			"aria-hidden": "true"
		});
		var v = V(_, 2), y = (e) => {
			var a = Qg(), o = xn(a), s = B(o, !0), c = V(o), l = (e) => {
				var t = Zg(), r = B(t, !0);
				H((e) => q(r, e), [() => n()("已到时间", "Due now")]), K(e, t);
			}, u = /* @__PURE__ */ I(() => $m(i(), t.now));
			J(c, (e) => {
				U(u) && e(l);
			}), H((e) => {
				Y(o, "datetime", i().dueTime ? `${i().dueDate}T${i().dueTime}` : i().dueDate), q(s, e);
			}, [() => Qm(i().dueDate, i().dueTime, t.today, r())]), K(e, a);
		}, b = (e) => {
			var t = $g(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("未设日期", "No date")]), K(e, t);
		};
		J(v, (e) => {
			i().dueDate ? e(y) : e(b, -1);
		}), F(h);
		var x = V(h, 2);
		Gm(z(x), {}), F(x);
		var S = V(x, 2);
		let C;
		var w = B(S, !0), T = V(S, 2), ee = z(T), te = (e) => {
			var r = t_(), a = xn(r), o = (e) => {
				var t = e_();
				Vg(z(t), {
					size: 19,
					"aria-hidden": "true"
				}), F(t), H((e) => Y(t, "aria-label", e), [() => n()("开始 ", "Start ") + i().title]), W("click", t, () => N(i())), K(e, t);
			};
			J(a, (e) => {
				i().status === "todo" && e(o);
			});
			var s = V(a, 2);
			qg(z(s), {
				size: 19,
				"aria-hidden": "true"
			}), F(s), H((e) => Y(s, "aria-label", e), [() => n()("编辑 ", "Edit ") + i().title]), W("click", s, ({ currentTarget: e }) => t.editTask(i(), e)), K(e, r);
		};
		J(ee, (e) => {
			U(a).id === "first" && e(te);
		});
		var ne = V(ee, 2);
		lm(z(ne), {
			size: 20,
			"aria-hidden": "true"
		}), F(ne);
		var E = V(ne, 2), O = z(E), ie = B(O);
		Ua(V(O, 2), 16, () => Pm.filter((e) => e !== i().status), (e) => e, (e, t) => {
			var r = n_(), a = B(r, !0);
			H((e) => q(a, e), [() => n()(`设为${Ds(n(), t)}`, `Set to ${Ds(n(), t)}`)]), W("click", r, ({ currentTarget: e }) => {
				e.parentElement && ge(i(), t, e.parentElement);
			}), K(e, r);
		}), F(E), F(T), F(o), H((e, n, r, s, c) => {
			Y(o, "id", "pw-item-" + i().id), Y(o, "data-tone", U(a).id), xo(l, e), Y(l, "aria-label", n), Y(u, "title", U(a).title), q(d, U(a).rank), q(m, i().title), g = $a(h, 1, "tl-date", null, g, { today: i().dueDate === t.today }), Y(x, "title", t.owner), Y(x, "aria-label", t.owner), C = $a(S, 1, "tl-tag", null, C, { empty: !i().tags?.length && !U(re)[i().project] }), q(w, r), Y(ne, "aria-label", s), Y(ne, "popovertarget", "tl-actions-" + i().id), Y(E, "id", "tl-actions-" + i().id), q(ie, `${c ?? ""}`);
		}, [
			() => D.has(i().id),
			() => n()("选择 ", "Select ") + i().title,
			() => i().tags?.[0] ? As(n(), i().tags[0]) : U(re)[i().project],
			() => n()(`更多操作 ${i().title}`, `More actions for ${i().title}`),
			() => n()("编辑任务", "Edit task")
		]), W("change", l, ({ currentTarget: e }) => {
			e.checked ? D.add(i().id) : D.delete(i().id);
		}), W("click", p, ({ currentTarget: e }) => t.editTask(i(), e)), W("click", O, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let n = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(i().id)}"]`);
			n && t.editTask(i(), n);
		}), K(e, o);
	}, s = /* @__PURE__ */ I(() => [
		{
			id: "first",
			title: n()("重要 · 紧急", "Important · Urgent"),
			rank: n()("高", "High"),
			icon: Dm
		},
		{
			id: "plan",
			title: n()("重要 · 不紧急", "Important · Not urgent"),
			rank: n()("高", "High"),
			icon: mp
		},
		{
			id: "urgent",
			title: n()("不重要 · 紧急", "Not important · Urgent"),
			rank: n()("中", "Medium"),
			icon: Cp
		},
		{
			id: "later",
			title: n()("不重要 · 不紧急", "Not important · Not urgent"),
			rank: n()("低", "Low"),
			icon: Wg
		}
	]), c = /* @__PURE__ */ I(() => [
		{
			value: "",
			title: n()("全部", "All"),
			icon: Ah
		},
		{
			value: "todo",
			title: n()("未开始", "To do"),
			icon: Ah
		},
		{
			value: "in_progress",
			title: n()("进行中", "In progress"),
			icon: Vg
		},
		{
			value: "completed",
			title: n()("已完成", "Completed"),
			icon: Ah
		}
	]), l = /* @__PURE__ */ I(() => [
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
	]), u = Zo(t, "filter", 15), d = Zo(t, "scope", 15, ""), p = Zo(t, "project", 15, ""), m = Zo(t, "heading", 15), h = /* @__PURE__ */ L(""), g = /* @__PURE__ */ L(""), _ = /* @__PURE__ */ L(""), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L("default"), b = /* @__PURE__ */ L(""), x = /* @__PURE__ */ L("priority"), S = /* @__PURE__ */ L("rows"), C = /* @__PURE__ */ L(20), w = /* @__PURE__ */ L(1), T = /* @__PURE__ */ L(void 0), ee, te, ne, E = matchMedia("(min-width: 40rem)").matches, D = new Rg(), re = /* @__PURE__ */ I(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), O = /* @__PURE__ */ I(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), ie = /* @__PURE__ */ I(() => Ym(t.today)), ae = /* @__PURE__ */ I(() => {
		let e = U(h).trim().toLowerCase(), n = t.tasks.filter((n) => Jm(n, d(), t.today) && (!U(g) || Xm(n) === U(g)) && A(n, u()) && j(n, U(_)) && (!p() || n.project === p()) && (!U(v) || n.tags?.includes(U(v))) && (!e || [
			n.title,
			n.description,
			U(re)[n.project],
			...n.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return U(y) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), U(y) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, r())), U(y) === "newest" && n.reverse(), U(x) === "priority" && n.sort((e, t) => ue(e) - ue(t)), U(x) === "status" && n.sort((e, t) => Pm.indexOf(e.status) - Pm.indexOf(t.status)), n;
	}), oe = /* @__PURE__ */ I(() => Math.max(1, Math.ceil(U(ae).length / U(C)))), k = /* @__PURE__ */ I(() => Math.min(U(w), U(oe))), se = /* @__PURE__ */ I(() => U(ae).slice((U(k) - 1) * U(C), U(k) * U(C))), ce = /* @__PURE__ */ I(() => U(x) === "none" ? [{
		id: "all",
		title: n()("全部任务", "All tasks"),
		icon: xm,
		tasks: U(se)
	}] : U(x) === "status" ? Pm.map((e) => ({
		id: e,
		title: Ds(n(), e),
		icon: Ah,
		tasks: U(se).filter((t) => t.status === e)
	})) : U(s).map((e) => ({
		...e,
		tasks: U(se).filter((t) => Xm(t) === e.id)
	}))), le = /* @__PURE__ */ I(() => U(se).filter((e) => D.has(e.id)).length);
	function ue(e) {
		return U(s).findIndex((t) => t.id === Xm(e));
	}
	function A(e, t) {
		return t === "pending" ? e.status !== "completed" : !t || e.status === t;
	}
	function j(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= U(ie).monday && e.dueDate <= U(ie).sunday : e.dueDate.startsWith(U(ie).month + "-") : !1 : !0;
	}
	function de() {
		R(w, 1), D.clear(), R(T, void 0);
	}
	function fe() {
		u(R(g, R(_, p(R(v, R(h, d(""), !0), !0)), !0), !0)), de();
	}
	function M(e) {
		R(w, e, !0), ne.scrollTop = 0;
	}
	async function pe(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		U(ae).includes(n) || fe(), await Fi();
		let r = U(ae).indexOf(n);
		r < 0 || (R(w, Math.floor(r / U(C)) + 1), await Fi(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function me(e) {
		for (let t of U(se)) e ? D.add(t.id) : D.delete(t.id);
	}
	async function he({ currentTarget: e }) {
		let n = Pm.find((t) => t === e.value);
		if (!n) return;
		let r = [...D];
		D.clear();
		try {
			if (t.batchStatus) await t.batchStatus(r, n);
			else for (let e of r) t.setStatus(e, n);
			R(T, (e) => e(`已将 ${r.length} 项任务设为${Ds(e, n)}`, `Set ${r.length} ${r.length === 1 ? "task" : "tasks"} to ${Ds(e, n)}`));
		} catch {
			R(T, (e) => e("批量更新失败，任务保持不变。", "Batch update failed. Tasks were not changed."));
		}
		R(b, ""), document.getElementById("pw-task-select-page")?.focus();
	}
	async function N(e) {
		t.setStatus(e.id, "in_progress"), await Fi(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	async function ge(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Fi(), (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	var P = { reveal: pe }, _e = h_(), ve = z(_e), be = z(ve), xe = z(be), Se = B(xe, !0);
	Fo(xe, (e) => m(e), () => m());
	var Ce = B(V(xe), !0);
	F(be);
	var we = V(be, 2);
	qm(z(we), {
		get reminderBell() {
			return t.reminderBell;
		},
		searchChanged: de,
		get query() {
			return U(h);
		},
		set query(e) {
			R(h, e, !0);
		}
	}), F(we), F(ve);
	var Te = V(ve, 2), Ee = z(Te), De = z(Ee), Oe = z(De);
	Fp(Oe, {
		size: 20,
		"aria-hidden": "true"
	});
	var ke = V(Oe, 1, !0);
	F(De);
	var Ae = V(De, 2);
	em(z(Ae), {
		size: 18,
		"aria-hidden": "true"
	}), F(Ae), Fo(Ae, (e) => te = e, () => te);
	var je = V(Ae, 2);
	Ua(je, 21, () => U(s), (e) => e.id, (e, n) => {
		var r = n_(), i = B(r, !0);
		H(() => q(i, U(n).title)), W("click", r, () => {
			ee.hidePopover(), t.createTask(te, {
				priority: U(n).id === "first" || U(n).id === "plan" ? "high" : "normal",
				urgent: U(n).id === "first" || U(n).id === "urgent"
			});
		}), K(e, r);
	}), F(je), Fo(je, (e) => ee = e, () => ee), F(Ee), F(Te);
	var Me = V(Te, 2), Ne = z(Me), Pe = z(Ne), Fe = z(Pe);
	em(V(Fe), {
		size: 16,
		"aria-hidden": "true"
	}), F(Pe);
	var Ie = V(Pe, 2), Le = z(Ie), Re = z(Le), ze = B(Re, !0);
	Ua(V(Re, 2), 17, () => U(s), (e) => e.id, (e, n) => {
		var r = i_(), i = V(z(r)), a = B(i, !0), o = B(V(i), !0);
		F(r), H((e) => {
			Y(r, "data-tone", U(n).id), Y(r, "aria-pressed", U(g) === U(n).id), q(a, U(n).title), q(o, e);
		}, [() => t.tasks.filter((e) => Xm(e) === U(n).id).length]), W("click", r, () => {
			R(g, U(g) === U(n).id ? "" : U(n).id, !0), de();
		}), K(e, r);
	}), F(Le);
	var Be = V(Le, 2), Ve = z(Be), He = B(Ve, !0), Ue = V(Ve, 2);
	Ua(Ue, 17, () => U(c), (e) => e.value, (e, n) => {
		var r = a_(), i = z(r);
		Xa(i, () => U(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = V(i), o = B(a, !0), s = B(V(a), !0);
		F(r), H((e) => {
			Y(r, "aria-pressed", u() === U(n).value), q(o, U(n).title), q(s, e);
		}, [() => t.tasks.filter((e) => A(e, U(n).value)).length]), W("click", r, () => {
			u(U(n).value), de();
		}), K(e, r);
	});
	var We = V(Ue, 2), Ge = (e) => {
		var r = o_(), i = z(r);
		Ah(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = V(i), o = B(a, !0), s = B(V(a), !0);
		F(r), H((e, t) => {
			q(o, e), q(s, t);
		}, [() => u() === "pending" ? n()("待处理", "Pending") : Ds(n(), u()), () => t.tasks.filter((e) => A(e, u())).length]), W("click", r, () => {
			u(""), de();
		}), K(e, r);
	};
	J(We, (e) => {
		(u() === "pending" || u() === "in_review") && e(Ge);
	}), F(Be);
	var Ke = V(Be, 2), qe = z(Ke), Je = B(qe, !0);
	Ua(V(qe, 2), 17, () => U(l), (e) => e.value, (e, n) => {
		var r = a_(), i = z(r);
		mp(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = V(i), o = B(a, !0), s = B(V(a), !0);
		F(r), H((e) => {
			Y(r, "aria-pressed", U(_) === U(n).value), q(o, U(n).title), q(s, e);
		}, [() => U(n).value ? t.tasks.filter((e) => j(e, U(n).value)).length : ""]), W("click", r, () => {
			R(_, U(n).value, !0), de();
		}), K(e, r);
	}), F(Ke);
	var Ye = V(Ke, 2), Xe = z(Ye), $e = z(Xe);
	em(V($e), {
		size: 15,
		"aria-hidden": "true"
	}), F(Xe);
	var et = V(Xe, 2), tt = z(et, !0);
	Jh(V(tt), {
		onchange: de,
		get value() {
			return u();
		},
		set value(e) {
			u(e);
		},
		children: (e, t) => {
			var r = c_(), i = xn(r), a = B(i, !0);
			i.value = i.__value = "";
			var o = V(i), s = B(o, !0);
			o.value = o.__value = "pending", Ua(V(o), 16, () => Pm, (e) => e, (e, t) => {
				var r = s_(), i = B(r, !0), a = {};
				H((e) => {
					q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
				}, [() => Ds(n(), t)]), K(e, r);
			}), H((e, t) => {
				q(a, e), q(s, t);
			}, [() => n()("全部状态", "All statuses"), () => n()("待处理", "Pending")]), K(e, r);
		},
		$$slots: { default: !0 }
	}), F(et);
	var nt = V(et, 2), rt = z(nt, !0);
	Jh(V(rt), {
		onchange: de,
		get value() {
			return p();
		},
		set value(e) {
			p(e);
		},
		children: (e, r) => {
			var i = l_(), a = xn(i), o = B(a, !0);
			a.value = a.__value = "", Ua(V(a), 17, () => t.projects, (e) => e.id, (e, t) => {
				var n = s_(), r = B(n, !0), i = {};
				H(() => {
					q(r, U(t).name), i !== (i = U(t).id) && (n.value = (n.__value = i) ?? "");
				}), K(e, n);
			}), H((e) => q(o, e), [() => n()("全部项目", "All projects")]), K(e, i);
		},
		$$slots: { default: !0 }
	}), F(nt);
	var it = V(nt, 2), at = z(it, !0);
	Jh(V(at), {
		onchange: de,
		get value() {
			return U(v);
		},
		set value(e) {
			R(v, e, !0);
		},
		children: (e, t) => {
			var r = l_(), i = xn(r), a = B(i, !0);
			i.value = i.__value = "", Ua(V(i), 16, () => U(O), (e) => e, (e, t) => {
				var r = s_(), i = B(r, !0), a = {};
				H((e) => {
					q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
				}, [() => As(n(), t)]), K(e, r);
			}), H((e) => q(a, e), [() => n()("全部标签", "All tags")]), K(e, r);
		},
		$$slots: { default: !0 }
	}), F(it);
	var ot = V(it, 2), st = B(ot, !0);
	F(Ye), F(Ie), F(Ne);
	var ct = V(Ne, 2), lt = z(ct), ut = z(lt), dt = (e) => {
		var t = u_(), r = B(t);
		H((e, n) => {
			Y(t, "aria-label", e), q(r, `${n ?? ""} ×`);
		}, [() => n()("清除工作台筛选", "Clear workbench filter"), () => d() === "due" ? n()("今日到期", "Due today") : d() === "urgent" ? n()("紧急待办", "Urgent tasks") : n()("今日完成", "Completed today")]), W("click", t, () => {
			d(""), de();
		}), K(e, t);
	};
	J(ut, (e) => {
		d() && e(dt);
	});
	var ft = V(ut, 2), pt = (e) => {
		var t = u_(), r = B(t);
		H((e, n) => {
			Y(t, "aria-label", e), q(r, `${n ?? ""} ×`);
		}, [() => n()("清除项目筛选", "Clear project filter"), () => U(re)[p()] ?? n()("未知项目", "Unknown project")]), W("click", t, () => {
			p(""), de();
		}), K(e, t);
	};
	J(ft, (e) => {
		p() && e(pt);
	});
	var mt = V(ft, 2), ht = z(mt);
	yo(ht);
	var gt = V(ht, 1, !0);
	F(mt);
	var _t = V(mt, 2);
	{
		let e = /* @__PURE__ */ I(() => n()("批量操作", "Bulk actions")), t = /* @__PURE__ */ I(() => !D.size);
		Jh(_t, {
			get "aria-label"() {
				return U(e);
			},
			get disabled() {
				return U(t);
			},
			onchange: he,
			get value() {
				return U(b);
			},
			set value(e) {
				R(b, e, !0);
			},
			children: (e, t) => {
				var r = l_(), i = xn(r), a = B(i, !0);
				i.value = i.__value = "", Ua(V(i), 16, () => Pm, (e) => e, (e, t) => {
					var r = s_(), i = B(r, !0), a = {};
					H((e) => {
						q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
					}, [() => n()(`设为${Ds(n(), t)}`, `Set to ${Ds(n(), t)}`)]), K(e, r);
				}), H((e) => q(a, e), [() => n()("批量操作", "Bulk actions")]), K(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var vt = V(_t, 2);
	{
		let e = /* @__PURE__ */ I(() => n()("排序", "Sort"));
		Jh(vt, {
			get "aria-label"() {
				return U(e);
			},
			onchange: () => R(w, 1),
			get value() {
				return U(y);
			},
			set value(e) {
				R(y, e, !0);
			},
			children: (e, t) => {
				var r = d_(), i = xn(r), a = B(i, !0);
				i.value = i.__value = "default";
				var o = V(i), s = B(o, !0);
				o.value = o.__value = "deadline";
				var c = V(o), l = B(c, !0);
				c.value = c.__value = "name";
				var u = V(c), d = B(u, !0);
				u.value = u.__value = "newest", H((e, t, n, r) => {
					q(a, e), q(s, t), q(l, n), q(d, r);
				}, [
					() => n()("排序", "Sort"),
					() => n()("截止时间", "Deadline"),
					() => n()("任务名称", "Task name"),
					() => n()("最近添加", "Newest first")
				]), K(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var yt = V(vt, 2);
	{
		let e = /* @__PURE__ */ I(() => n()("分组", "Group"));
		Jh(yt, {
			get "aria-label"() {
				return U(e);
			},
			onchange: () => R(w, 1),
			get value() {
				return U(x);
			},
			set value(e) {
				R(x, e, !0);
			},
			children: (e, t) => {
				var r = f_(), i = xn(r), a = B(i, !0);
				i.value = i.__value = "priority";
				var o = V(i), s = B(o, !0);
				o.value = o.__value = "status";
				var c = V(o), l = B(c, !0);
				c.value = c.__value = "none", H((e, t, n) => {
					q(a, e), q(s, t), q(l, n);
				}, [
					() => n()("按优先级", "By priority"),
					() => n()("按状态", "By status"),
					() => n()("不分组", "No grouping")
				]), K(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var bt = V(yt, 2), xt = z(bt), St = z(xt);
	xm(St, {
		size: 19,
		"aria-hidden": "true"
	});
	var Ct = V(St, 1, !0);
	F(xt);
	var wt = V(xt, 2), Tt = z(wt);
	hm(Tt, {
		size: 17,
		"aria-hidden": "true"
	});
	var Et = V(Tt, 1, !0);
	F(wt), F(bt), F(lt);
	var Dt = V(lt, 2);
	let Ot;
	Ua(Dt, 21, () => U(ce).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = p_(), i = z(r), a = z(i);
		Xa(a, () => U(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var s = V(a), c = B(s, !0), l = B(V(s), !0);
		F(i);
		var u = V(i, 2);
		Ua(u, 21, () => U(t).tasks, (e) => e.id, (e, t) => {
			o(e, () => U(t));
		}), F(u), F(r), H((e) => {
			Y(r, "data-tone", U(t).id), Y(r, "aria-labelledby", "tl-group-" + U(t).id), Y(s, "id", "tl-group-" + U(t).id), q(c, U(t).title), q(l, e);
		}, [() => n()(`（${U(t).tasks.length} 项）`, `(${U(t).tasks.length})`)]), K(e, r);
	}, (e) => {
		var t = m_(), r = z(t);
		xm(r, { "aria-hidden": "true" });
		var i = V(r), a = B(i, !0);
		Cf(V(i), {
			variant: "link",
			onclick: fe,
			children: (e, t) => {
				ye();
				var r = ha();
				H((e) => q(r, e), [() => n()("清除筛选", "Clear filters")]), K(e, r);
			},
			$$slots: { default: !0 }
		}), F(t), H((e) => q(a, e), [() => n()("没有符合条件的任务", "No matching tasks")]), K(e, t);
	}), F(Dt), Fo(Dt, (e) => ne = e, () => ne);
	var kt = V(Dt, 2), At = z(kt), jt = B(At, !0), Mt = V(At, 2), Nt = z(Mt), Pt = B(Nt, !0), Ft = V(Nt, 2);
	Xg(z(Ft), {
		size: 17,
		"aria-hidden": "true"
	}), F(Ft);
	var It = V(Ft, 2), Lt = B(It, !0), Rt = V(It, 2);
	Nh(z(Rt), {
		size: 17,
		"aria-hidden": "true"
	}), F(Rt);
	var zt = V(Rt, 2);
	{
		let e = /* @__PURE__ */ I(() => n()("每页任务数", "Tasks per page"));
		Jh(zt, {
			get "aria-label"() {
				return U(e);
			},
			onchange: () => M(1),
			get value() {
				return U(C);
			},
			set value(e) {
				R(C, e, !0);
			},
			children: (e, t) => {
				var r = ga();
				Ua(xn(r), 16, () => [
					20,
					50,
					100
				], (e) => e, (e, t) => {
					var r = s_(), i = B(r), a = {};
					H((e) => {
						q(i, `${t ?? ""} / ${e ?? ""}`), a !== (a = t) && (r.value = (r.__value = a) ?? "");
					}, [() => n()("页", "page")]), K(e, r);
				}), K(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	F(Mt), F(kt), F(ct), F(Me), F(_e), H((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x) => {
		q(Se, e), q(Ce, t), q(ke, n), Y(Ae, "aria-label", r), Ne.open = E, q(Fe, `${i ?? ""} `), q(ze, a), q(He, o), q(Je, s), q($e, `${c ?? ""} `), q(tt, l), q(rt, u), q(at, d), q(st, f), Y(ct, "aria-label", p), xo(ht, U(se).length > 0 && U(le) === U(se).length), ht.indeterminate = U(le) > 0 && U(le) < U(se).length, ht.disabled = !U(se).length, q(gt, m), Y(bt, "aria-label", h), Y(xt, "aria-pressed", U(S) === "rows"), q(Ct, g), Y(wt, "aria-pressed", U(S) === "cards"), q(Et, _), Ot = $a(Dt, 1, "tl-groups", null, Ot, { cards: U(S) === "cards" }), q(jt, v), q(Pt, y), Y(Ft, "aria-label", b), Ft.disabled = U(k) <= 1, q(Lt, U(k)), Y(Rt, "aria-label", x), Rt.disabled = U(k) >= U(oe);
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
		() => U(T)?.(n()) ?? n()(`已选择 ${D.size} 项任务`, `${D.size} tasks selected`),
		() => n()(`共 ${U(ae).length} 项`, `${U(ae).length} total`),
		() => n()("上一页", "Previous page"),
		() => n()("下一页", "Next page")
	]), W("click", De, ({ currentTarget: e }) => t.createTask(e)), W("click", ot, fe), W("change", ht, ({ currentTarget: e }) => me(e.checked)), W("click", xt, () => R(S, "rows")), W("click", wt, () => R(S, "cards")), W("click", Ft, () => M(U(k) - 1)), W("click", Rt, () => M(U(k) + 1)), K(e, _e);
	var Bt = Qe(P);
	return a(), Bt;
}
ra(["change", "click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var __ = {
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
__.node;
var v_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function y_(e, t) {
	let n = /* @__PURE__ */ Jo(t, v_);
	ss(e, Xo(() => n, { get icon() {
		return __;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var b_ = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
b_.node;
var x_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function S_(e, t) {
	let n = /* @__PURE__ */ Jo(t, x_);
	ss(e, Xo(() => n, { get icon() {
		return b_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var C_ = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
C_.node;
var w_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function T_(e, t) {
	let n = /* @__PURE__ */ Jo(t, w_);
	ss(e, Xo(() => n, { get icon() {
		return C_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var E_ = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
E_.node;
var D_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function O_(e, t) {
	let n = /* @__PURE__ */ Jo(t, D_);
	ss(e, Xo(() => n, { get icon() {
		return E_;
	} }));
}
// src/tasks/TaskCreateForm.svelte
var k_ = /* @__PURE__ */ G("<div class=\"pw-task-calendar\"><button type=\"button\" class=\"wp-secondary-action\"> </button> <small> </small></div>"), A_ = /* @__PURE__ */ G("<button type=\"button\"> </button>"), j_ = /* @__PURE__ */ G("<li><span> </span><button type=\"button\"><!></button></li>"), M_ = /* @__PURE__ */ G("<ul class=\"pw-task-subtasks\"></ul>"), N_ = /* @__PURE__ */ G("<option> </option>"), P_ = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), F_ = /* @__PURE__ */ G("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span> <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span> </span> <textarea name=\"description\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend> </legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!> </span> <div><label><input type=\"radio\" name=\"priority\" value=\"high\"/><span> </span></label> <label><input type=\"radio\" name=\"priority\" value=\"normal\"/><span> </span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!> </span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span> </span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span> </span></label></div></div></fieldset> <div class=\"pw-task-schedule\"><label class=\"pw-task-field\"><span> </span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <label class=\"pw-task-field\"><span> </span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span> </span><select name=\"reminderMinutes\"><option> </option><option> </option><option> </option><option> </option><option> </option></select></label> <small> </small></div> <!> <div class=\"pw-task-field\"><label for=\"pw-task-tag\"> </label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\"> </label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" maxlength=\"80\"/><button type=\"button\"><!></button></div></div> <details class=\"pw-task-options\"><summary> <!></summary> <label class=\"pw-task-field\"><span> </span><select name=\"project\"><option> </option><!></select></label></details> <!></div> <footer><button type=\"button\"> </button> <button type=\"submit\"><!> </button></footer></form>");
function I_(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = /* @__PURE__ */ L(cn(Bi(() => t.existing?.title ?? ""))), o = /* @__PURE__ */ L(cn(Bi(() => t.existing?.description ?? ""))), s = /* @__PURE__ */ L(cn(Bi(() => t.existing?.tags?.slice() ?? []))), c = /* @__PURE__ */ L(""), l = cn(Bi(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(cn(Bi(() => t.existing?.dueDate ?? ""))), f = /* @__PURE__ */ L(cn(Bi(() => t.existing?.dueTime ?? ""))), p = /* @__PURE__ */ L(cn(Bi(() => String(t.existing?.reminderMinutes ?? "")))), m = /* @__PURE__ */ I(() => t.existing?.dueDate === U(d) && t.existing?.dueTime === U(f) && String(t.existing?.reminderMinutes ?? "") === U(p)), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(void 0);
	function _(e) {
		let t = e.trim();
		t && !U(s).includes(t) && U(s).push(t), R(c, "");
	}
	function v() {
		let e = U(u).trim();
		e && l.push({
			title: e,
			completed: !1
		}), R(u, "");
	}
	async function y(e) {
		if (e.preventDefault(), !U(a).trim() || U(h)) return;
		_(U(c)), v();
		let n = new FormData(e.currentTarget);
		R(h, !0), R(g, void 0);
		try {
			await t.save({
				title: U(a).trim(),
				project: String(n.get("project") ?? ""),
				priority: n.get("priority") === "high" ? "high" : "normal",
				urgent: n.get("urgent") === "yes",
				dueDate: U(d) || null,
				dueTime: U(d) && U(f) ? U(f) : void 0,
				reminderMinutes: U(d) && U(f) && U(p) !== "" ? Number(U(p)) : null,
				description: U(o).trim(),
				tags: [...U(s)],
				subtasks: l.map((e) => ({ ...e }))
			});
		} catch (e) {
			R(g, e, !0);
		} finally {
			R(h, !1);
		}
	}
	var b = F_(), x = z(b), S = z(x), C = z(S);
	y_(C, {
		size: 32,
		"aria-hidden": "true"
	});
	var w = V(C, 1, !0);
	F(S);
	var T = V(S, 2);
	S_(z(T), {
		size: 22,
		"aria-hidden": "true"
	}), F(T), F(x);
	var ee = V(x, 2), te = z(ee), ne = z(te), E = z(ne);
	ye(), F(ne);
	var D = V(ne, 2);
	yo(D), Y(D, "maxlength", 200);
	var re = B(V(D, 2));
	F(te);
	var O = V(te, 2), ie = z(O), ae = B(ie, !0), oe = V(ie, 2);
	Mr(oe), Y(oe, "maxlength", 500);
	var k = B(V(oe, 2));
	F(O);
	var se = V(O, 2), ce = z(se), le = B(ce, !0), ue = V(ce, 2), A = z(ue), j = z(A);
	T_(j, {
		size: 18,
		"aria-hidden": "true"
	});
	var de = V(j, 1, !0);
	F(A);
	var fe = V(A, 2), M = z(fe), pe = z(M);
	yo(pe);
	var me = B(V(pe), !0);
	F(M);
	var he = V(M, 2), N = z(he);
	yo(N);
	var ge = B(V(N), !0);
	F(he), F(fe), F(ue);
	var P = V(ue, 2), _e = z(P), ve = z(_e);
	Dm(ve, {
		size: 18,
		"aria-hidden": "true"
	});
	var be = V(ve, 1, !0);
	F(_e);
	var xe = V(_e, 2), Se = z(xe), Ce = z(Se);
	yo(Ce);
	var we = B(V(Ce), !0);
	F(Se);
	var Te = V(Se, 2), Ee = z(Te);
	yo(Ee);
	var De = B(V(Ee), !0);
	F(Te), F(xe), F(P), F(se);
	var Oe = V(se, 2), ke = z(Oe), Ae = z(ke), je = B(Ae, !0), Me = V(Ae), Ne = z(Me);
	mp(Ne, {
		size: 18,
		"aria-hidden": "true"
	});
	var Pe = V(Ne);
	yo(Pe), F(Me), F(ke);
	var Fe = V(ke, 2), Ie = z(Fe), Le = B(Ie, !0), Re = V(Ie);
	yo(Re), F(Fe);
	var ze = V(Fe, 2), Be = z(ze), Ve = B(Be, !0), He = V(Be), Ue = z(He), We = B(Ue, !0);
	Ue.value = Ue.__value = "";
	var Ge = V(Ue), Ke = B(Ge, !0);
	Ge.value = Ge.__value = "0";
	var qe = V(Ge), Je = B(qe, !0);
	qe.value = qe.__value = "5";
	var Ye = V(qe), Xe = B(Ye, !0);
	Ye.value = Ye.__value = "15";
	var $e = V(Ye), et = B($e, !0);
	$e.value = $e.__value = "60", F(He), oo(He), F(ze);
	var tt = B(V(ze, 2), !0);
	F(Oe);
	var nt = V(Oe, 2), rt = (e) => {
		var r = k_(), i = z(r), a = B(i, !0), o = B(V(i, 2), !0);
		F(r), H((e, t) => {
			i.disabled = !U(m) || U(h), q(a, e), q(o, t);
		}, [() => n()("加入系统日历 (.ics)", "Add to system calendar (.ics)"), () => U(m) ? n()("导入日历后请确认通知已开启；改期不会自动同步。", "Confirm notifications are enabled after importing; rescheduling does not sync automatically.") : n()("请先保存时间和提醒设置，再从任务详情导出。", "Save time and reminder settings before exporting from task details.")]), W("click", i, () => uh(t.existing)), K(e, r);
	};
	J(nt, (e) => {
		t.existing?.dueAt != null && e(rt);
	});
	var it = V(nt, 2), at = z(it), ot = B(at, !0), st = V(at, 2), ct = z(st);
	O_(ct, {
		size: 18,
		"aria-hidden": "true"
	});
	var lt = V(ct, 2);
	yo(lt), F(st);
	var ut = V(st, 2), dt = z(ut);
	Ua(dt, 16, () => ks, (e) => e, (e, t) => {
		var r = A_(), i = B(r, !0);
		H((e, t) => {
			Y(r, "aria-pressed", e), q(i, t);
		}, [() => U(s).includes(t), () => As(n(), t)]), W("click", r, () => {
			U(s).includes(t) ? R(s, U(s).filter((e) => e !== t), !0) : _(t);
		}), K(e, r);
	}), Ua(V(dt, 2), 16, () => U(s).filter((e) => !ks.includes(e)), (e) => e, (e, t) => {
		var r = A_(), i = B(r);
		H((e) => {
			Y(r, "aria-label", e), q(i, `${t ?? ""} ×`);
		}, [() => n()("移除标签 ", "Remove tag ") + t]), W("click", r, () => R(s, U(s).filter((e) => e !== t), !0)), K(e, r);
	}), F(ut), F(it);
	var ft = V(it, 2), pt = z(ft), mt = B(pt, !0), ht = V(pt, 2), gt = (e) => {
		var t = M_();
		Ua(t, 21, () => l, Fa, (e, t, r) => {
			var i = j_(), a = z(i), o = B(a, !0), s = V(a);
			S_(z(s), {
				size: 16,
				"aria-hidden": "true"
			}), F(s), F(i), H((e) => {
				q(o, U(t).title), Y(s, "aria-label", e);
			}, [() => n()("移除子任务 ", "Remove subtask ") + U(t).title]), W("click", s, () => l.splice(r, 1)), K(e, i);
		}), F(t), K(e, t);
	};
	J(ht, (e) => {
		l.length && e(gt);
	});
	var _t = V(ht, 2), vt = z(_t);
	yo(vt);
	var yt = V(vt);
	y_(z(yt), {
		size: 18,
		"aria-hidden": "true"
	}), F(yt), F(_t), F(ft);
	var bt = V(ft, 2), xt = z(bt), St = z(xt);
	em(V(St), {
		size: 16,
		"aria-hidden": "true"
	}), F(xt);
	var Ct = V(xt, 2), wt = z(Ct), Tt = B(wt, !0), Et = V(wt), Dt = z(Et), Ot = B(Dt, !0);
	Dt.value = Dt.__value = "", Ua(V(Dt), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = N_(), r = B(n, !0), i = {};
		H(() => {
			q(r, U(t).name), i !== (i = U(t).id) && (n.value = (n.__value = i) ?? "");
		}), K(e, n);
	}), F(Et);
	var kt;
	oo(Et), F(Ct), F(bt);
	var At = V(bt, 2), jt = (e) => {
		var t = P_(), r = B(t, !0);
		H((e) => q(r, e), [() => Nf(U(g), n())]), K(e, t);
	};
	J(At, (e) => {
		U(g) && e(jt);
	}), F(ee);
	var Mt = V(ee, 2), Nt = z(Mt), Pt = B(Nt, !0), Ft = V(Nt, 2), It = z(Ft);
	Zp(It, {
		size: 18,
		"aria-hidden": "true"
	});
	var Lt = V(It, 1, !0);
	F(Ft), F(Mt), F(b), H((e, n, r, i, s, c, l, u, p, m, g, _, v, y, b, x, S, C, ee, te, ne, O, ie, se, ce, ue, A, j, fe, M, he, P, _e) => {
		q(w, e), Y(T, "aria-label", n), q(E, `${r ?? ""} `), Y(D, "placeholder", i), q(re, `${U(a).length ?? ""}/200`), q(ae, s), Y(oe, "placeholder", c), q(k, `${U(o).length ?? ""}/500`), q(le, l), q(de, u), xo(pe, (t.existing ?? t.defaults)?.priority === "high"), q(me, p), xo(N, (t.existing ?? t.defaults)?.priority !== "high"), q(ge, m), q(be, g), xo(Ce, (t.existing ?? t.defaults)?.urgent === !0), q(we, _), xo(Ee, (t.existing ?? t.defaults)?.urgent !== !0), q(De, v), q(je, y), q(Le, b), Re.disabled = !U(d), q(Ve, x), He.disabled = !U(d) || !U(f), q(We, S), q(Ke, C), q(Je, ee), q(Xe, te), q(et, ne), q(tt, O), q(ot, ie), Y(lt, "placeholder", se), q(mt, ce), Y(vt, "placeholder", ue), Y(yt, "aria-label", A), yt.disabled = j, q(St, `${fe ?? ""} `), q(Tt, M), q(Ot, he), kt !== (kt = t.existing?.project ?? "") && (Et.value = (Et.__value = kt) ?? "", ao(Et, kt)), Nt.disabled = U(h), q(Pt, P), Ft.disabled = U(h), q(Lt, _e);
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
		() => U(d) && U(f) ? n()(`按工作台时区 ${lh(t.utcOffsetMinutes)} 提醒`, `Reminder in workspace timezone ${lh(t.utcOffsetMinutes)}`) : n()("填写日期和时间后可设置定时提醒", "Set a reminder after entering a date and time"),
		() => n()("任务标签", "Task tags"),
		() => n()("添加标签…", "Add tag…"),
		() => n()("任务清单（子任务）", "Subtasks"),
		() => n()("添加子任务…", "Add subtask…"),
		() => n()("添加子任务", "Add subtask"),
		() => !U(u).trim(),
		() => n()("更多选项", "More options"),
		() => n()("关联项目", "Project"),
		() => n()("无关联项目", "No project"),
		() => n()("取消", "Cancel"),
		() => n()("保存任务", "Save task")
	]), na("submit", b, y), W("click", T, function(...e) {
		t.close?.apply(this, e);
	}), Ao(D, () => U(a), (e) => R(a, e)), Ao(oe, () => U(o), (e) => R(o, e)), Ao(Pe, () => U(d), (e) => R(d, e)), Ao(Re, () => U(f), (e) => R(f, e)), so(He, () => U(p), (e) => R(p, e)), W("keydown", lt, (e) => {
		e.key === "Enter" && (e.preventDefault(), _(U(c)));
	}), Ao(lt, () => U(c), (e) => R(c, e)), W("keydown", vt, (e) => {
		e.key === "Enter" && (e.preventDefault(), v());
	}), Ao(vt, () => U(u), (e) => R(u, e)), W("click", yt, v), W("click", Nt, function(...e) {
		t.close?.apply(this, e);
	}), K(e, b), Qe(), i();
}
ra(["click", "keydown"]);
// src/tasks/DueReminderDialog.svelte
var L_ = /* @__PURE__ */ G("<li><p><strong> </strong><time> </time></p> <div class=\"pw-reminder-actions\"><!> <!></div></li>"), R_ = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), z_ = /* @__PURE__ */ G("<dialog class=\"pw-dialog pw-due-dialog\" aria-labelledby=\"pw-due-dialog-title\"><header class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <h2 id=\"pw-due-dialog-title\"> </h2></header> <ul class=\"pw-due-dialog-list\"></ul> <!> <footer><!></footer></dialog>");
function B_(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = /* @__PURE__ */ L(void 0), o = /* @__PURE__ */ new Set(), s = new Rg(), c = /* @__PURE__ */ I(() => t.dueTasks.filter((e) => s.has(th(e))));
	lr(() => {
		let e = U(a), n = t.openedAt, r = t.dueTasks;
		if (!e || n === void 0 || (e.open && !U(c).length && e.close(), document.hidden || !document.hasFocus()) || !e.open && document.querySelector("dialog[open], :popover-open, :is(input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])):focus")) return;
		let i = r.filter((e) => e.dueAt > n && !o.has(th(e)));
		if (i.length) {
			e.open || s.clear();
			for (let e of i) {
				let t = th(e);
				o.add(t), s.add(t);
			}
			e.open || e.showModal();
		}
	});
	var l = z_(), u = z(l), d = z(u);
	Xf(z(d), {
		size: 22,
		"aria-hidden": "true"
	}), F(d);
	var f = B(V(d, 2), !0);
	F(u);
	var p = V(u, 2);
	Ua(p, 21, () => U(c), (e) => th(e), (e, r) => {
		var i = L_(), o = z(i), s = z(o), c = B(s, !0), l = V(s), u = B(l, !0);
		F(o);
		var d = V(o, 2), f = z(d);
		{
			let e = /* @__PURE__ */ I(() => n()(`查看任务：${U(r).title}`, `View task: ${U(r).title}`));
			Cf(f, {
				variant: "outline",
				get "aria-label"() {
					return U(e);
				},
				onclick: () => {
					U(a)?.close(), t.view(U(r));
				},
				children: (e, t) => {
					ye();
					var r = ha();
					H((e) => q(r, e), [() => n()("查看任务", "View task")]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var p = V(f, 2);
		{
			let e = /* @__PURE__ */ I(() => n()(`确认提醒：${U(r).title}`, `Acknowledge: ${U(r).title}`));
			Cf(p, {
				get disabled() {
					return t.acknowledging;
				},
				get "aria-label"() {
					return U(e);
				},
				onclick: () => t.acknowledge(U(r)),
				children: (e, t) => {
					ye();
					var r = ha();
					H((e) => q(r, e), [() => n()("知道了", "Got it")]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		F(d), F(i), H(() => {
			q(c, U(r).title), Y(l, "datetime", `${U(r).dueDate}T${U(r).dueTime}`), q(u, U(r).dueTime);
		}), K(e, i);
	}), F(p);
	var m = V(p, 2), h = (e) => {
		var r = R_(), i = B(r, !0);
		H((e) => q(i, e), [() => t.error(n())]), K(e, r);
	};
	J(m, (e) => {
		t.error && e(h);
	});
	var g = V(m, 2);
	Cf(z(g), {
		variant: "ghost",
		onclick: () => U(a)?.close(),
		children: (e, t) => {
			ye();
			var r = ha();
			H((e) => q(r, e), [() => n()("稍后处理", "Later")]), K(e, r);
		},
		$$slots: { default: !0 }
	}), F(g), F(l), Fo(l, (e) => R(a, e), () => U(a)), H((e) => q(f, e), [() => n()("任务时间到了", "Tasks due now")]), K(e, l), Qe(), i();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock-3.svelte
var V_ = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6h4" }]]
};
V_.node;
var H_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function U_(e, t) {
	let n = /* @__PURE__ */ Jo(t, H_);
	ss(e, Xo(() => n, { get icon() {
		return V_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/map-pin.svelte
var W_ = {
	name: "map-pin",
	size: 24,
	node: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", {
		cx: "12",
		cy: "10",
		r: "3"
	}]]
};
W_.node;
var G_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function K_(e, t) {
	let n = /* @__PURE__ */ Jo(t, G_);
	ss(e, Xo(() => n, { get icon() {
		return W_;
	} }));
}
// src/calendar/CalendarSchedule.svelte
var q_ = /* @__PURE__ */ G("<button type=\"button\"> </button>"), J_ = /* @__PURE__ */ G("<button class=\"cs-create\" type=\"button\"><!> </button>"), Y_ = /* @__PURE__ */ G("<span> </span>"), X_ = /* @__PURE__ */ G("<span class=\"cs-event-chip\"> </span>"), Z_ = /* @__PURE__ */ G("<button type=\"button\"><span class=\"cs-day-number\"> </span> <span class=\"cs-cell-events\"></span></button>"), Q_ = /* @__PURE__ */ G("<div class=\"cs-calendar\"><div class=\"cs-weekdays\"></div> <div class=\"cs-grid\"></div></div>"), $_ = /* @__PURE__ */ G("<button type=\"button\"><small> </small><strong> </strong> <span> </span></button>"), e1 = /* @__PURE__ */ G("<div></div>"), t1 = /* @__PURE__ */ G("<!> ", 1), n1 = /* @__PURE__ */ G("<li><time> <!></time><div><strong> </strong><span><!><em> </em></span></div></li>"), r1 = /* @__PURE__ */ G("<li class=\"cs-empty\"> </li>"), i1 = /* @__PURE__ */ G("<div class=\"cs-tools\"><div class=\"cs-period\"><button type=\"button\"><!></button> <strong> </strong> <button type=\"button\"><!></button> <button class=\"cs-today\" type=\"button\"> </button></div> <div class=\"cs-controls\"><div class=\"cs-view-switch\" role=\"group\"></div> <!></div></div> <!> <section class=\"cs-selected\" aria-labelledby=\"cs-selected-title\"><div class=\"cs-section-head\"><h2 id=\"cs-selected-title\"> </h2><a href=\"#schedule\"> <!></a></div> <ul class=\"cs-day-list\"></ul></section>", 1), a1 = /* @__PURE__ */ G("<small> </small>"), o1 = /* @__PURE__ */ G("<li tabindex=\"-1\"><time> <br/><strong> </strong><!></time><i aria-hidden=\"true\"></i><div><strong> </strong><span> <!></span></div><em> </em></li>"), s1 = /* @__PURE__ */ G("<section class=\"cs-timeline-group\"><h3> </h3> <ul class=\"cs-timeline\"></ul></section>"), c1 = /* @__PURE__ */ G("<div class=\"cs-timeline-groups\"></div>"), l1 = /* @__PURE__ */ G("<p class=\"cs-empty\"> </p>"), u1 = /* @__PURE__ */ G("<div class=\"cs-schedule\" id=\"schedule\"><div class=\"cs-scope-tabs\" role=\"group\"></div> <!></div>"), d1 = /* @__PURE__ */ G("<section class=\"cs-panel\"><!></section>");
function f1(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", i), r = () => Wo(Cs, "$language", i), [i, a] = Go(), o = {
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
	}, s = /* @__PURE__ */ I(() => [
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
	]), c = /* @__PURE__ */ I(() => ({
		all: n()("全部", "All"),
		mine: n()("我的日程", "My schedule"),
		team: n()("团队日程", "Team schedule"),
		shared: n()("共享日程", "Shared schedule")
	})), l = /* @__PURE__ */ I(() => ({
		today: n()("今天", "Today"),
		upcoming: n()("即将开始", "Upcoming"),
		ended: n()("已结束", "Ended")
	})), u = [
		"all",
		"mine",
		"team",
		"shared"
	], d = /* @__PURE__ */ I(() => o[r() === "zh-CN" ? "zh-CN" : "en"]), f = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "long"
	})), p = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric",
		weekday: "long"
	})), m = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "short",
		day: "numeric"
	})), h = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		timeStyle: "short",
		timeZone: "UTC"
	})), g = /* @__PURE__ */ I(() => new Intl.NumberFormat(r())), _ = /* @__PURE__ */ L("month"), v = /* @__PURE__ */ L("all"), y = /* @__PURE__ */ L(cn(Bi(() => t.today))), b = /* @__PURE__ */ L(cn(/* @__PURE__ */ new Date()));
	lr(() => {
		let e = setInterval(() => R(b, /* @__PURE__ */ new Date(), !0), 3e4);
		return () => clearInterval(e);
	});
	let x = /* @__PURE__ */ I(() => S(U(y)));
	function S(e) {
		return /* @__PURE__ */ new Date(`${e}T12:00:00`);
	}
	let C = Im;
	function w(e) {
		return U(k).filter((t) => t.date === e).sort((e, t) => e.time.localeCompare(t.time));
	}
	function T(e, t) {
		return Array.from({ length: t }, (t, n) => C(e, n));
	}
	function ee(e) {
		return e.scope ?? "mine";
	}
	function te(e) {
		let n = U(b).toTimeString().slice(0, 5);
		return e.date > t.today || e.date === t.today && e.time > n ? "upcoming" : e.date === t.today && e.endTime && e.endTime > n ? "active" : "ended";
	}
	function ne(e) {
		let t = te(e);
		return t === "upcoming" ? n()("待开始", "Upcoming") : t === "active" ? n()("进行中", "In progress") : n()("已结束", "Ended");
	}
	function E(e) {
		return e === t.today ? n()("今天", "Today") : U(m).format(S(e));
	}
	function D(e) {
		let t = /* @__PURE__ */ new Date(`2000-01-01T${e}Z`);
		return Number.isNaN(t.getTime()) ? e : U(h).format(t);
	}
	function re(e, t) {
		let r = U(p).format(S(e)), i = U(g).format(t);
		return n()(`${r}，${i} 项日程`, `${r}, ${i} ${t === 1 ? "event" : "events"}`);
	}
	function O(e) {
		R(y, e, !0);
	}
	function ie(e) {
		if (U(_) !== "month") {
			O(C(U(y), e * (U(_) === "week" ? 7 : 1)));
			return;
		}
		let t = new Date(U(x).getFullYear(), U(x).getMonth() + e, 1, 12), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
		t.setDate(Math.min(n, U(x).getDate())), O(Fm(t));
	}
	function ae() {
		O(t.today);
	}
	function oe(e) {
		let t = S(e);
		return t.setDate(t.getDate() - (t.getDay() + 6) % 7), Fm(t);
	}
	let k = /* @__PURE__ */ I(() => t.appointments.filter((e) => U(v) === "all" || ee(e) === U(v)).filter((e) => {
		let n = t.query.trim().toLowerCase();
		return !n || [
			e.title,
			e.location,
			e.date,
			e.time
		].some((e) => e?.toLowerCase().includes(n));
	})), se = /* @__PURE__ */ I(() => {
		let e = (new Date(U(x).getFullYear(), U(x).getMonth(), 1, 12).getDay() + 6) % 7, t = e + new Date(U(x).getFullYear(), U(x).getMonth() + 1, 0).getDate() > 35 ? 42 : 35;
		return Array.from({ length: t }, (t, n) => {
			let r = new Date(U(x).getFullYear(), U(x).getMonth(), n - e + 1, 12);
			return {
				date: Fm(r),
				day: r.getDate(),
				current: r.getMonth() === U(x).getMonth()
			};
		});
	}), ce = /* @__PURE__ */ I(() => T(oe(U(y)), 7)), le = /* @__PURE__ */ I(() => t.calendar && U(_) === "month" ? U(f).format(U(x)) : U(p).format(S(U(y)))), ue = /* @__PURE__ */ I(() => w(U(y))), A = /* @__PURE__ */ I(() => {
		let e = [...U(k).filter((e) => e.date === t.today)].sort((e, t) => {
			let n = te(e) !== "ended";
			return n === (te(t) !== "ended") ? n ? e.time.localeCompare(t.time) : t.time.localeCompare(e.time) : n ? -1 : 1;
		}), n = [...U(k)].filter((e) => e.date > t.today).sort((e, t) => `${e.date}${e.time}`.localeCompare(`${t.date}${t.time}`)), r = [...U(k)].filter((e) => e.date < t.today).sort((e, t) => `${t.date}${t.time}`.localeCompare(`${e.date}${e.time}`));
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
	var j = d1(), de = z(j), fe = (e) => {
		var r = i1(), i = xn(r), a = z(i), o = z(a);
		Xg(z(o), {
			size: 18,
			"aria-hidden": "true"
		}), F(o);
		var c = V(o, 2), l = B(c, !0), u = V(c, 2);
		Nh(z(u), {
			size: 18,
			"aria-hidden": "true"
		}), F(u);
		var f = V(u, 2), m = B(f, !0);
		F(a);
		var h = V(a, 2), v = z(h);
		Ua(v, 21, () => U(s), (e) => e.id, (e, t) => {
			var n = q_(), r = B(n, !0);
			H(() => {
				Y(n, "aria-pressed", U(_) === U(t).id), q(r, U(t).label);
			}), W("click", n, () => R(_, U(t).id, !0)), K(e, n);
		}), F(v);
		var b = V(v, 2), x = (e) => {
			var r = J_(), i = z(r);
			Fp(i, {
				size: 16,
				"aria-hidden": "true"
			});
			var a = V(i, 1, !0);
			F(r), H((e) => q(a, e), [() => n()("新建日程", "New event")]), W("click", r, () => t.create?.(U(y))), K(e, r);
		};
		J(b, (e) => {
			t.create && e(x);
		}), F(h), F(i);
		var C = V(i, 2), T = (e) => {
			var n = Q_(), r = z(n);
			Ua(r, 21, () => U(d), Fa, (e, t) => {
				var n = Y_(), r = B(n, !0);
				H(() => q(r, U(t))), K(e, n);
			}), F(r);
			var i = V(r, 2);
			Ua(i, 21, () => U(se), (e) => e.date, (e, n) => {
				let r = /* @__PURE__ */ I(() => w(U(n).date));
				var i = Z_();
				let a;
				var o = z(i), s = B(o, !0), c = V(o, 2);
				Ua(c, 21, () => U(r), (e) => e.id, (e, t) => {
					var n = X_(), r = B(n);
					H((e, i) => {
						Y(n, "data-tone", e), Y(n, "title", U(t).title), q(r, `${i ?? ""} ${U(t).title ?? ""}`);
					}, [() => ee(U(t)), () => D(U(t).time)]), K(e, n);
				}), F(c), F(i), H((e, r) => {
					Y(i, "aria-label", e), Y(i, "aria-pressed", U(y) === U(n).date), a = $a(i, 1, "cs-cell", null, a, {
						adjacent: !U(n).current,
						selected: U(y) === U(n).date,
						current: t.today === U(n).date
					}), q(s, r);
				}, [() => re(U(n).date, U(r).length), () => U(g).format(U(n).day)]), W("click", i, () => O(U(n).date)), K(e, i);
			}), F(i), F(n), H(() => Y(n, "aria-label", U(le))), K(e, n);
		}, te = (e) => {
			let r = /* @__PURE__ */ I(() => U(_) === "week" ? U(ce) : [U(y)]);
			var i = e1();
			let a;
			Ua(i, 20, () => U(r), (e) => e, (e, r) => {
				let i = /* @__PURE__ */ I(() => w(r).length), a = /* @__PURE__ */ I(() => U(g).format(U(i)));
				var o = $_();
				let s;
				var c = z(o), l = B(c, !0), u = V(c), f = B(u, !0), p = B(V(u, 2), !0);
				F(o), H((e, n, i, a) => {
					Y(o, "aria-label", e), Y(o, "aria-pressed", r === U(y)), s = $a(o, 1, "", null, s, {
						selected: r === U(y),
						current: r === t.today
					}), q(l, n), q(f, i), q(p, a);
				}, [
					() => re(r, U(i)),
					() => U(d)[(S(r).getDay() + 6) % 7],
					() => r.slice(8),
					() => n()(`${U(a)} 项`, `${U(a)} ${U(i) === 1 ? "event" : "events"}`)
				]), W("click", o, () => O(r)), K(e, o);
			}), F(i), H(() => a = $a(i, 1, "cs-range-grid", null, a, { single: U(_) === "day" })), K(e, i);
		};
		J(C, (e) => {
			U(_) === "month" ? e(T) : e(te, -1);
		});
		var E = V(C, 2), oe = z(E), k = z(oe), A = B(k), j = V(k), de = z(j);
		Hp(V(de), {
			size: 14,
			"aria-hidden": "true"
		}), F(j), F(oe);
		var fe = V(oe, 2);
		Ua(fe, 21, () => U(ue), (e) => e.id, (e, t) => {
			var n = n1(), r = z(n), i = z(r, !0), a = V(i), o = (e) => {
				var n = ha();
				H((e) => q(n, `–${e ?? ""}`), [() => D(U(t).endTime)]), K(e, n);
			};
			J(a, (e) => {
				U(t).endTime && e(o);
			}), F(r);
			var s = V(r), c = z(s), l = B(c, !0), u = V(c), d = z(u), f = (e) => {
				var n = t1(), r = xn(n);
				K_(r, {
					size: 14,
					"aria-hidden": "true"
				});
				var i = V(r, 1, !0);
				H(() => q(i, U(t).location)), K(e, n);
			};
			J(d, (e) => {
				U(t).location && e(f);
			});
			var p = B(V(d), !0);
			F(u), F(s), F(n), H((e, a, o) => {
				Y(n, "data-tone", e), Y(r, "datetime", `${U(t).date}T${U(t).time}`), q(i, a), q(l, U(t).title), q(p, o);
			}, [
				() => ee(U(t)),
				() => D(U(t).time),
				() => ne(U(t))
			]), K(e, n);
		}, (e) => {
			var t = r1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("这一天暂无日程", "No events on this day")]), K(e, t);
		}), F(fe), F(E), H((e, t, n, r, i, a, s) => {
			Y(o, "aria-label", e), q(l, U(le)), Y(u, "aria-label", t), q(m, n), Y(v, "aria-label", r), q(A, `${i ?? ""} · ${a ?? ""}`), q(de, `${s ?? ""} `);
		}, [
			() => n()("上一个时段", "Previous period"),
			() => n()("下一个时段", "Next period"),
			() => n()("今天", "Today"),
			() => n()("日历视图", "Calendar view"),
			() => U(y) === t.today ? n()("今日日程", "Today's schedule") : n()("当天日程", "Daily schedule"),
			() => U(p).format(S(U(y))),
			() => n()("全部", "All events")
		]), W("click", o, () => ie(-1)), W("click", u, () => ie(1)), W("click", f, ae), K(e, r);
	}, M = (e) => {
		var t = u1(), r = z(t);
		Ua(r, 20, () => u, (e) => e, (e, t) => {
			var n = q_(), r = B(n, !0);
			H(() => {
				Y(n, "aria-pressed", U(v) === t), q(r, U(c)[t]);
			}), W("click", n, () => R(v, t, !0)), K(e, n);
		}), F(r);
		var i = V(r, 2), a = (e) => {
			var t = c1();
			Ua(t, 23, () => U(A), (e) => e.id, (e, t, n) => {
				var r = s1(), i = z(r), a = B(i, !0), o = V(i, 2);
				Ua(o, 21, () => U(t).items, (e) => e.id, (e, t) => {
					var n = o1(), r = z(n), i = z(r, !0), a = V(i, 2), o = B(a, !0), s = V(a), l = (e) => {
						var n = a1(), r = B(n);
						H((e) => q(r, `–${e ?? ""}`), [() => D(U(t).endTime)]), K(e, n);
					};
					J(s, (e) => {
						U(t).endTime && e(l);
					}), F(r);
					var u = V(r, 2), d = z(u), f = B(d, !0), p = V(d), m = z(p, !0), h = V(m), g = (e) => {
						var n = ha();
						H(() => q(n, `· ${U(t).location ?? ""}`)), K(e, n);
					};
					J(h, (e) => {
						U(t).location && e(g);
					}), F(p), F(u);
					var _ = B(V(u), !0);
					F(n), H((e, a, s, c, l) => {
						Y(n, "id", "pw-item-" + U(t).id), Y(n, "data-tone", e), Y(r, "datetime", `${U(t).date}T${U(t).time}`), q(i, a), q(o, s), q(f, U(t).title), q(m, c), q(_, l);
					}, [
						() => ee(U(t)),
						() => E(U(t).date),
						() => D(U(t).time),
						() => U(c)[ee(U(t))] ?? U(c).mine,
						() => ne(U(t))
					]), K(e, n);
				}), F(o), F(r), H(() => {
					Y(r, "aria-labelledby", "cs-group-" + U(n)), Y(i, "id", "cs-group-" + U(n)), q(a, U(l)[U(t).id]);
				}), K(e, r);
			}), F(t), K(e, t);
		}, o = (e) => {
			var t = l1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无匹配的日程", "No matching events")]), K(e, t);
		};
		J(i, (e) => {
			U(A).length ? e(a) : e(o, -1);
		}), F(t), H((e) => Y(r, "aria-label", e), [() => n()("日程范围", "Schedule scope")]), K(e, t);
	};
	J(de, (e) => {
		t.calendar ? e(fe) : e(M, -1);
	}), F(j), H((e) => Y(j, "aria-label", e), [() => t.calendar ? n()("日历", "Calendar") : n()("日程安排", "Schedule")]), K(e, j), Qe(), a();
}
ra(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-kanban.svelte
var p1 = {
	name: "folder-kanban",
	size: 24,
	node: [
		["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }],
		["path", { d: "M8 10v4" }],
		["path", { d: "M12 10v2" }],
		["path", { d: "M16 10v6" }]
	]
};
p1.node;
var m1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function h1(e, t) {
	let n = /* @__PURE__ */ Jo(t, m1);
	ss(e, Xo(() => n, { get icon() {
		return p1;
	} }));
}
// src/projects/ProjectBoard.svelte
var g1 = /* @__PURE__ */ G("<time> </time>"), _1 = /* @__PURE__ */ G("<span> </span>"), v1 = /* @__PURE__ */ G("<article class=\"project-card\" tabindex=\"-1\"><div class=\"project-card-title\"><h3> </h3><span> </span></div> <progress max=\"100\"></progress> <p> </p> <footer><span> </span><!></footer> <a class=\"project-task-link\"> </a></article>"), y1 = /* @__PURE__ */ G("<p class=\"project-empty\"> </p>"), b1 = /* @__PURE__ */ G("<section><header><h2><!> </h2><span> </span></header> <div class=\"project-cards\"></div></section>"), x1 = /* @__PURE__ */ G("<div class=\"project-columns\"></div>"), S1 = /* @__PURE__ */ G("<span class=\"project-no-date\"> </span>"), C1 = /* @__PURE__ */ G("<article class=\"project-list-row\" role=\"listitem\" tabindex=\"-1\"><span class=\"project-list-icon\"><!></span> <div><h2> </h2><p> </p></div> <progress max=\"100\"></progress> <strong> </strong> <!> <a class=\"project-task-link\"> </a></article>"), w1 = /* @__PURE__ */ G("<div class=\"project-list\" role=\"list\"></div>"), T1 = /* @__PURE__ */ G("<section class=\"project-board\"><div class=\"project-toolbar\"><div class=\"ws-segmented\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div> <button type=\"button\" class=\"project-create\"><!> </button></div> <!></section>");
function E1(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", i), r = () => Wo(Cs, "$language", i), [i, a] = Go(), o = /* @__PURE__ */ L("board"), s = /* @__PURE__ */ I(() => t.query.trim().toLowerCase()), c = /* @__PURE__ */ I(() => U(s) ? t.projects.filter((e) => `${e.name} ${e.detail}`.toLowerCase().includes(U(s))) : t.projects), l = /* @__PURE__ */ I(() => {
		let e = {
			active: [],
			done: [],
			overdue: []
		};
		for (let n of U(c)) {
			let r = Lm(t.tasks, n.id);
			e[r.total > 0 && r.complete === r.total ? "done" : n.dueDate && n.dueDate < t.today ? "overdue" : "active"].push(n);
		}
		return e;
	}), u = /* @__PURE__ */ I(() => [
		{
			id: "active",
			label: n()("进行中", "In progress"),
			tone: "active",
			icon: U_
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			tone: "done",
			icon: Ah
		},
		{
			id: "overdue",
			label: n()("延期", "Overdue"),
			tone: "overdue",
			icon: mp
		}
	]), d = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), f = /* @__PURE__ */ I(() => new Intl.NumberFormat(r())), p = /* @__PURE__ */ I(() => new Intl.NumberFormat(r(), { style: "percent" }));
	function m(e) {
		return e ? U(d).format(/* @__PURE__ */ new Date(e + "T12:00")) : n()("未设置截止日期", "No due date");
	}
	function h(e) {
		return Lm(t.tasks, e.id);
	}
	var g = T1(), _ = z(g), v = z(_), y = z(v), b = z(y);
	hm(b, {
		size: 17,
		"aria-hidden": "true"
	});
	var x = V(b, 1, !0);
	F(y);
	var S = V(y, 2), C = z(S);
	xm(C, {
		size: 17,
		"aria-hidden": "true"
	});
	var w = V(C, 1, !0);
	F(S), F(v);
	var T = V(v, 2), ee = z(T);
	h1(ee, {
		size: 17,
		"aria-hidden": "true"
	});
	var te = V(ee, 1, !0);
	F(T), F(_);
	var ne = V(_, 2), E = (e) => {
		var t = x1();
		Ua(t, 21, () => U(u), (e) => e.id, (e, t) => {
			var r = b1(), i = z(r), a = z(i), o = z(a);
			Xa(o, () => U(t).icon, (e, t) => {
				t(e, {
					size: 19,
					"aria-hidden": "true"
				});
			});
			var s = V(o, 1, !0);
			F(a);
			var c = B(V(a), !0);
			F(i);
			var u = V(i, 2);
			Ua(u, 21, () => U(l)[U(t).id], (e) => e.id, (e, t) => {
				let r = /* @__PURE__ */ I(() => h(U(t)));
				var i = v1(), a = z(i), o = z(a), s = B(o, !0), c = B(V(o), !0);
				F(a);
				var l = V(a, 2), u = V(l, 2), d = B(u, !0), g = V(u, 2), _ = z(g), v = B(_), y = V(_), b = (e) => {
					var n = g1(), r = B(n, !0);
					H((e) => {
						Y(n, "datetime", U(t).dueDate), q(r, e);
					}, [() => m(U(t).dueDate)]), K(e, n);
				}, x = (e) => {
					var t = _1(), n = B(t, !0);
					H((e) => q(n, e), [() => m()]), K(e, t);
				};
				J(y, (e) => {
					U(t).dueDate ? e(b) : e(x, -1);
				}), F(g);
				var S = V(g, 2), C = B(S, !0);
				F(i), H((e, n, a, o, u, f, p, m, h) => {
					Y(i, "id", "pw-item-" + U(t).id), q(s, U(t).name), q(c, e), bo(l, U(r).percent), Y(l, "aria-label", n), q(d, a), q(v, `${o ?? ""}/${u ?? ""} ${f ?? ""}`), Y(S, "href", p), Y(S, "aria-label", m), q(C, h);
				}, [
					() => U(p).format(U(r).percent / 100),
					() => n()(`${U(t).name}完成度`, `Progress for ${U(t).name}`),
					() => U(t).detail || n()("暂无项目描述", "No project description"),
					() => U(f).format(U(r).complete),
					() => U(f).format(U(r).total),
					() => n()("项任务完成", U(r).total === 1 ? "task complete" : "tasks complete"),
					() => "#tasks?project=" + encodeURIComponent(U(t).id),
					() => n()(`查看${U(t).name}的任务`, `View tasks for ${U(t).name}`),
					() => n()("查看任务", "View tasks")
				]), K(e, i);
			}, (e) => {
				var t = y1(), r = B(t, !0);
				H((e) => q(r, e), [() => n()("暂无项目", "No projects")]), K(e, t);
			}), F(u), F(r), H((e) => {
				$a(r, 1, "project-column project-column-" + U(t).tone), Y(r, "aria-labelledby", "project-" + U(t).id), Y(a, "id", "project-" + U(t).id), q(s, U(t).label), q(c, e);
			}, [() => U(f).format(U(l)[U(t).id].length)]), K(e, r);
		}), F(t), K(e, t);
	}, D = (e) => {
		var t = w1();
		Ua(t, 21, () => U(c), (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ I(() => h(U(t)));
			var i = C1(), a = z(i);
			h1(z(a), {
				size: 19,
				"aria-hidden": "true"
			}), F(a);
			var o = V(a, 2), s = z(o), c = B(s, !0), l = B(V(s), !0);
			F(o);
			var u = V(o, 2), d = V(u, 2), f = B(d, !0), g = V(d, 2), _ = (e) => {
				var n = g1(), r = B(n, !0);
				H((e) => {
					Y(n, "datetime", U(t).dueDate), q(r, e);
				}, [() => m(U(t).dueDate)]), K(e, n);
			}, v = (e) => {
				var t = S1(), n = B(t, !0);
				H((e) => q(n, e), [() => m()]), K(e, t);
			};
			J(g, (e) => {
				U(t).dueDate ? e(_) : e(v, -1);
			});
			var y = V(g, 2), b = B(y, !0);
			F(i), H((e, n, a, o, s, d) => {
				Y(i, "id", "pw-item-" + U(t).id), q(c, U(t).name), q(l, e), bo(u, U(r).percent), Y(u, "aria-label", n), q(f, a), Y(y, "href", o), Y(y, "aria-label", s), q(b, d);
			}, [
				() => U(t).detail || n()("暂无项目描述", "No project description"),
				() => n()(`${U(t).name}完成度`, `Progress for ${U(t).name}`),
				() => U(p).format(U(r).percent / 100),
				() => "#tasks?project=" + encodeURIComponent(U(t).id),
				() => n()(`查看${U(t).name}的任务`, `View tasks for ${U(t).name}`),
				() => n()("查看任务", "View tasks")
			]), K(e, i);
		}, (e) => {
			var t = y1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无匹配项目", "No matching projects")]), K(e, t);
		}), F(t), K(e, t);
	};
	J(ne, (e) => {
		U(o) === "board" ? e(E) : e(D, -1);
	}), F(g), H((e, t, n, r, i) => {
		Y(g, "aria-label", e), Y(v, "aria-label", t), Y(y, "aria-pressed", U(o) === "board"), q(x, n), Y(S, "aria-pressed", U(o) === "list"), q(w, r), q(te, i);
	}, [
		() => n()("项目看板", "Project board"),
		() => n()("项目视图", "Project view"),
		() => n()("看板", "Board"),
		() => n()("列表", "List"),
		() => n()("新建项目", "New project")
	]), W("click", y, () => R(o, "board")), W("click", S, () => R(o, "list")), W("click", T, function(...e) {
		t.create?.apply(this, e);
	}), K(e, g), Qe(), a();
}
ra(["click"]);
// src/records/RecordEditor.svelte
var D1 = /* @__PURE__ */ G("<label> <input name=\"date\" type=\"date\" required=\"\"/></label> <label> <input name=\"time\" type=\"time\" required=\"\"/></label> <label> <input name=\"endTime\" type=\"time\"/></label> <label> <input name=\"location\" maxlength=\"80\"/></label> <label> <select name=\"scope\"><option> </option><option> </option><option> </option></select></label>", 1), O1 = /* @__PURE__ */ G("<label> <input name=\"date\" type=\"date\"/></label>"), k1 = /* @__PURE__ */ G("<option> </option>"), A1 = /* @__PURE__ */ G("<label> <select name=\"category\"></select></label> <label> <input name=\"file\" type=\"file\"/></label>", 1), j1 = /* @__PURE__ */ G("<label> <select name=\"category\"></select></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"completed\"/> </label>", 1), M1 = /* @__PURE__ */ G("<label class=\"pw-check\"><input type=\"checkbox\" name=\"shared\"/> </label>"), N1 = /* @__PURE__ */ G("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label> <!> <!>", 1), P1 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), F1 = /* @__PURE__ */ G("<form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <!> <div class=\"pw-actions\"><!><!></div></form>"), I1 = /* @__PURE__ */ G("<dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><!></dialog>");
function L1(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = Zo(t, "data", 7), o, s = /* @__PURE__ */ I(() => ({
		files: n()("分类或来源", "Category or source"),
		reviews: n()("结论与后续行动", "Findings and next steps"),
		notes: n()("要点与待跟进事项", "Key points and follow-ups"),
		people: n()("角色和职责", "Role and responsibilities")
	})), c = /* @__PURE__ */ L("projects"), l = /* @__PURE__ */ L(0), u = /* @__PURE__ */ L(void 0), d = /* @__PURE__ */ L(void 0), f = /* @__PURE__ */ L(!1);
	function p() {
		return o?.open || U(f);
	}
	async function m(e, n, r) {
		R(c, e, !0), R(u, n, !0), R(d, void 0), rn(l), await Fi();
		let i = o.querySelector("input[name=date]");
		i && (i.value = r ?? (e === "schedule" ? t.today : "")), o.showModal();
	}
	async function h(e) {
		if (e.preventDefault(), U(f)) return;
		let n = e.currentTarget, r = new FormData(n), i = (e) => String(r.get(e) ?? "").trim(), s = U(c), l = U(u), p = r.get("file"), m = i("title") || (s === "files" && p instanceof File ? p.name : ""), h = i("detail");
		if (!m) R(d, (e) => e("请输入名称或选择文件。", "Enter a name or choose a file."));
		else {
			R(f, !0), R(d, void 0);
			try {
				if (s === "projects") {
					let e = await Af.createProject({
						name: m,
						detail: h,
						dueDate: i("date") || void 0
					});
					a().projects = [...a().projects, e];
				} else if (s === "schedule") {
					let e = i("time"), t = i("endTime");
					if (t && t <= e) {
						R(d, (e) => e("结束时间必须晚于开始时间。", "End time must be after start time."));
						return;
					}
					let n = i("scope"), r = await Af.createAppointment({
						date: i("date"),
						time: e,
						endTime: t || void 0,
						title: m,
						location: i("location") || void 0,
						scope: n === "team" || n === "shared" ? n : "mine"
					});
					a().schedule = [...a().schedule, r].sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time));
				} else {
					let e;
					if (p instanceof File && p.name) {
						if (p.size > 524288) {
							R(d, (e) => e("附件不能超过 512 KB。", "Attachments cannot exceed 512 KiB."));
							return;
						}
						e = await new Promise((e, t) => {
							let n = new FileReader();
							n.onload = () => e(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(p);
						});
					}
					let n = {
						kind: s,
						title: m,
						detail: h,
						date: l?.date ?? t.today
					};
					s === "notes" && (n.shared = r.has("shared")), s === "reviews" && (n.completed = r.has("completed"), n.category = i("category")), s === "files" && (n.category = i("category"), e !== void 0 && (n.attachmentBase64 = e, n.fileName = p instanceof File ? p.name : void 0));
					let o = l ? await Af.updateEntry(l.id, n) : await Af.createEntry(n);
					a()[s] = l ? a()[s].map((e) => e.id === l.id ? o : e) : [...a()[s], o];
				}
				o.close(), t.onSaved((e) => e(`已保存：${m}`, `Saved: ${m}`));
			} catch (e) {
				R(d, (t) => Nf(e, t));
			} finally {
				R(f, !1);
			}
		}
	}
	var _ = {
		hasDraft: p,
		open: m
	}, v = I1();
	Ea(z(v), () => U(l), (e) => {
		var r = F1(), i = z(r), a = B(i, !0), l = V(i, 2), p = z(l, !0), m = V(p);
		yo(m), F(l);
		var _ = V(l, 2), v = (e) => {
			var t = D1(), r = xn(t), i = z(r, !0);
			ye(), F(r);
			var a = V(r, 2), o = z(a, !0);
			ye(), F(a);
			var s = V(a, 2), c = z(s, !0);
			ye(), F(s);
			var l = V(s, 2), u = z(l, !0);
			ye(), F(l);
			var d = V(l, 2), f = z(d, !0), p = V(f), m = z(p), h = B(m, !0);
			m.value = m.__value = "mine";
			var g = V(m), _ = B(g, !0);
			g.value = g.__value = "team";
			var v = V(g), y = B(v, !0);
			v.value = v.__value = "shared", F(p), F(d), H((e, t, n, r, a, s, l, d) => {
				q(i, e), q(o, t), q(c, n), q(u, r), q(f, a), q(h, s), q(_, l), q(y, d);
			}, [
				() => n()("日期", "Date"),
				() => n()("开始时间", "Start time"),
				() => n()("结束时间", "End time"),
				() => n()("地点", "Location"),
				() => n()("日程范围", "Calendar category"),
				() => n()("我的日程", "Personal"),
				() => n()("团队日程", "Team"),
				() => n()("共享日程", "Shared")
			]), K(e, t);
		}, y = (e) => {
			var t = N1(), r = xn(t), i = z(r, !0), a = V(i);
			Mr(a), F(r);
			var o = V(r, 2), l = (e) => {
				var t = O1(), r = z(t, !0);
				ye(), F(t), H((e) => q(r, e), [() => n()("截止日期", "Due date")]), K(e, t);
			};
			J(o, (e) => {
				U(c) === "projects" && e(l);
			});
			var d = V(o, 2), f = (e) => {
				var t = A1(), r = xn(t), i = z(r, !0), a = V(i);
				Ua(a, 20, () => [
					["文档", "Documents"],
					["图片", "Images"],
					["代码", "Code"],
					["其他", "Other"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ I(() => g(t, 2));
					let i = () => U(r)[0], a = () => U(r)[1];
					var o = k1(), s = B(o, !0), c = {};
					H((e) => {
						q(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), K(e, o);
				}), F(a);
				var o;
				oo(a), F(r);
				var s = V(r, 2), c = z(s, !0);
				ye(), F(s), H((e, t) => {
					q(i, e), o !== (o = U(u)?.category ?? "文档") && (a.value = (a.__value = o) ?? "", ao(a, o)), q(c, t);
				}, [() => n()("类型", "Type"), () => n()("本地附件（最多 512 KB）", "Attachment (up to 512 KiB)")]), K(e, t);
			}, p = (e) => {
				var t = j1(), r = xn(t), i = z(r, !0), a = V(i);
				Ua(a, 20, () => [
					["项目复盘", "Project review"],
					["团队复盘", "Team review"],
					["个人复盘", "Personal review"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ I(() => g(t, 2));
					let i = () => U(r)[0], a = () => U(r)[1];
					var o = k1(), s = B(o, !0), c = {};
					H((e) => {
						q(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), K(e, o);
				}), F(a);
				var o;
				oo(a), F(r);
				var s = V(r, 2), c = z(s);
				yo(c);
				var l = V(c, 1, !0);
				F(s), H((e, t) => {
					q(i, e), o !== (o = U(u)?.category ?? "项目复盘") && (a.value = (a.__value = o) ?? "", ao(a, o)), xo(c, U(u)?.completed), q(l, t);
				}, [() => n()("复盘类型", "Review type"), () => n()("已完成", "Completed")]), K(e, t);
			}, m = (e) => {
				var t = M1(), r = z(t);
				yo(r);
				var i = V(r, 1, !0);
				F(t), H((e) => {
					xo(r, U(u)?.shared), q(i, e);
				}, [() => n()("团队共享", "Team category")]), K(e, t);
			};
			J(d, (e) => {
				U(c) === "files" ? e(f) : U(c) === "reviews" ? e(p, 1) : U(c) === "notes" && e(m, 2);
			}), H((e) => {
				q(i, e), bo(a, U(u)?.detail ?? "");
			}, [() => U(c) === "projects" ? n()("项目说明", "Project description") : U(s)[U(c)]]), K(e, t);
		};
		J(_, (e) => {
			U(c) === "schedule" ? e(v) : e(y, -1);
		});
		var b = V(_, 2), x = (e) => {
			var t = P1(), r = B(t, !0);
			H((e) => q(r, e), [() => U(d)(n())]), K(e, t);
		};
		J(b, (e) => {
			U(d) && e(x);
		});
		var S = V(b, 2), C = z(S);
		Cf(C, {
			variant: "outline",
			get disabled() {
				return U(f);
			},
			onclick: () => o.close(),
			children: (e, t) => {
				ye();
				var r = ha();
				H((e) => q(r, e), [() => n()("取消", "Cancel")]), K(e, r);
			},
			$$slots: { default: !0 }
		}), Cf(V(C), {
			type: "submit",
			get disabled() {
				return U(f);
			},
			children: (e, t) => {
				ye();
				var r = ha();
				H((e) => q(r, e), [() => n()("保存", "Save")]), K(e, r);
			},
			$$slots: { default: !0 }
		}), F(S), F(r), H((e, t) => {
			q(a, e), q(p, t), bo(m, U(u)?.title ?? ""), m.required = U(c) !== "files";
		}, [() => U(u) ? n()("编辑记录", "Edit record") : t.labels[U(c)], () => U(c) === "people" ? n()("姓名", "Name") : n()("名称", "Title")]), na("submit", r, h), K(e, r);
	}), F(v), Fo(v, (e) => o = e, () => o), na("cancel", v, (e) => {
		U(f) && e.preventDefault();
	}), K(e, v);
	var y = Qe(_);
	return i(), y;
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/download.svelte
var R1 = {
	name: "download",
	size: 24,
	node: [
		["path", { d: "M12 15V3" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "m7 10 5 5 5-5" }]
	]
};
R1.node;
var z1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function B1(e, t) {
	let n = /* @__PURE__ */ Jo(t, z1);
	ss(e, Xo(() => n, { get icon() {
		return R1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle.svelte
var V1 = {
	name: "circle",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]]
};
V1.node;
var H1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function U1(e, t) {
	let n = /* @__PURE__ */ Jo(t, H1);
	ss(e, Xo(() => n, { get icon() {
		return V1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/sticky-note.svelte
var W1 = {
	name: "sticky-note",
	size: 24,
	node: [["path", { d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" }], ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5" }]]
};
W1.node;
var G1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function K1(e, t) {
	let n = /* @__PURE__ */ Jo(t, G1);
	ss(e, Xo(() => n, { get icon() {
		return W1;
	} }));
}
// src/records/WorkspaceRecords.svelte
var q1 = /* @__PURE__ */ G("<button type=\"button\"> </button>"), J1 = /* @__PURE__ */ G("<div><!> <strong> </strong><span> </span></div>"), Y1 = /* @__PURE__ */ G("<div class=\"review-metrics\"></div>"), X1 = /* @__PURE__ */ G("<h2 class=\"records-subtitle\"> </h2>"), Z1 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), Q1 = /* @__PURE__ */ G("<p> </p>"), $1 = /* @__PURE__ */ G("<span> </span>"), e0 = /* @__PURE__ */ G("<time> </time>"), t0 = /* @__PURE__ */ G("<button type=\"button\"><!></button>"), n0 = /* @__PURE__ */ G("<article class=\"record-row\" tabindex=\"-1\"><span class=\"record-icon\"><!></span> <div class=\"record-main\"><h2> </h2><!></div> <div class=\"record-meta\"><span> </span> <!> <!></div> <div class=\"record-actions\"><!> <!> <button type=\"button\"><!></button> <button type=\"button\"><!></button></div></article>"), r0 = /* @__PURE__ */ G("<button type=\"button\" class=\"ws-add\"><!> </button>"), i0 = /* @__PURE__ */ G("<div class=\"records-empty\"><p> </p> <!></div>"), a0 = /* @__PURE__ */ G("<nav class=\"records-pagination\"><span> </span><button type=\"button\"> </button><span role=\"status\"> </span><button type=\"button\"> </button></nav>"), o0 = /* @__PURE__ */ G("<section><header class=\"records-toolbar\"><div class=\"ws-segmented\" role=\"group\"></div></header> <!> <!> <!> <div class=\"records-list\"></div> <!></section>");
function s0(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", i), r = () => Wo(Cs, "$language", i), [i, a] = Go(), o = [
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
	], l = /* @__PURE__ */ L("全部"), u = /* @__PURE__ */ L(1), d = /* @__PURE__ */ I(() => t.query.trim().toLowerCase()), f = /* @__PURE__ */ I(() => t.kind === "files" ? o : t.kind === "reviews" ? s : c), p = /* @__PURE__ */ I(() => ({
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
	let h = /* @__PURE__ */ I(() => t.entries.filter((e) => U(d) && ![
		e.title,
		e.detail,
		e.category,
		e.fileName,
		e.date
	].some((e) => e?.toLowerCase().includes(U(d))) ? !1 : U(l) === "全部" ? !0 : t.kind === "files" ? m(e) === U(l) : t.kind === "reviews" ? U(l) === "已完成" == !!e.completed : U(l) === "团队共享" == !!e.shared)), g = /* @__PURE__ */ I(() => Math.max(1, Math.ceil(U(h).length / 6))), _ = /* @__PURE__ */ I(() => Math.min(U(u), U(g))), v = /* @__PURE__ */ I(() => t.kind === "files" ? U(h).slice((U(_) - 1) * 6, U(_) * 6) : U(h));
	lr(() => {
		U(d) !== void 0 && R(u, 1);
	});
	let y = /* @__PURE__ */ I(() => {
		let e = t.today.slice(0, 7), r = (t) => t.date?.slice(0, 7) === e;
		return [
			{
				label: n()("本月复盘", "Reviews this month"),
				value: t.entries.filter(r).length,
				tone: "blue"
			},
			{
				label: U(p).已完成,
				value: t.entries.filter((e) => r(e) && e.completed).length,
				tone: "green"
			},
			{
				label: U(p).进行中,
				value: t.entries.filter((e) => r(e) && !e.completed).length,
				tone: "orange"
			}
		];
	}), b = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), x = /* @__PURE__ */ I(() => new Intl.NumberFormat(r()));
	function S(e) {
		return e === t.today ? n()("今天", "Today") : U(b).format(/* @__PURE__ */ new Date(`${e}T12:00`));
	}
	function C(e) {
		return t.kind === "notes" ? K1 : t.kind === "files" ? fm : e.completed ? Zp : U1;
	}
	function w(e) {
		R(l, e, !0), R(u, 1);
	}
	function T(e) {
		t.update({
			...e,
			completed: !e.completed
		});
	}
	let ee = /* @__PURE__ */ L(!1), te = /* @__PURE__ */ L(void 0);
	async function ne(e) {
		if (!U(ee)) {
			R(ee, !0), R(te, void 0);
			try {
				await Af.downloadAttachment(e.id, e.fileName || e.title);
			} catch (e) {
				R(te, { cause: e }, !0);
			} finally {
				R(ee, !1);
			}
		}
	}
	var E = o0(), D = z(E), re = z(D);
	Ua(re, 20, () => U(f), (e) => e, (e, t) => {
		var n = q1(), r = B(n, !0);
		H(() => {
			Y(n, "aria-pressed", U(l) === t), q(r, U(p)[t]);
		}), W("click", n, () => w(t)), K(e, n);
	}), F(re), F(D);
	var O = V(D, 2), ie = (e) => {
		var t = Y1();
		Ua(t, 21, () => U(y), (e) => e.tone, (e, t) => {
			var n = J1(), r = z(n), i = (e) => {
				Gp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				Zp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				mp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			};
			J(r, (e) => {
				U(t).tone === "blue" ? e(i) : U(t).tone === "green" ? e(a, 1) : e(o, -1);
			});
			var s = V(r, 2), c = B(s, !0), l = B(V(s), !0);
			F(n), H((e) => {
				$a(n, 1, "review-metric metric-" + U(t).tone), q(c, e), q(l, U(t).label);
			}, [() => U(x).format(U(t).value)]), K(e, n);
		}), F(t), H((e) => Y(t, "aria-label", e), [() => n()("复盘统计", "Review statistics")]), K(e, t);
	};
	J(O, (e) => {
		t.kind === "reviews" && e(ie);
	});
	var ae = V(O, 2), oe = (e) => {
		var t = X1(), r = B(t, !0);
		H((e) => q(r, e), [() => n()("复盘列表", "Reviews")]), K(e, t);
	};
	J(ae, (e) => {
		t.kind === "reviews" && e(oe);
	});
	var k = V(ae, 2), se = (e) => {
		var t = Z1(), r = B(t, !0);
		H((e) => q(r, e), [() => Nf(U(te).cause, n())]), K(e, t);
	};
	J(k, (e) => {
		U(te) && e(se);
	});
	var ce = V(k, 2);
	Ua(ce, 21, () => U(v), (e) => e.id, (e, r) => {
		let i = /* @__PURE__ */ I(() => C(U(r)));
		var a = n0(), o = z(a);
		Xa(z(o), () => U(i), (e, t) => {
			t(e, {
				size: 21,
				"aria-hidden": "true"
			});
		}), F(o);
		var s = V(o, 2), c = z(s), l = B(c, !0), u = V(c), d = (e) => {
			var t = Q1(), n = B(t, !0);
			H((e) => q(n, e), [() => [U(r).detail, U(r).fileName === U(r).title ? void 0 : U(r).fileName].filter(Boolean).join(" · ")]), K(e, t);
		};
		J(u, (e) => {
			(U(r).detail || U(r).fileName && U(r).fileName !== U(r).title) && e(d);
		}), F(s);
		var f = V(s, 2), h = z(f), g = B(h, !0), _ = V(h, 2), v = (e) => {
			var t = $1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("无附件", "No attachment")]), K(e, t);
		};
		J(_, (e) => {
			t.kind === "files" && !U(r).hasAttachment && e(v);
		});
		var y = V(_, 2), b = (e) => {
			var t = e0(), n = B(t, !0);
			H((e) => {
				Y(t, "datetime", U(r).date), q(n, e);
			}, [() => S(U(r).date)]), K(e, t);
		};
		J(y, (e) => {
			U(r).date && e(b);
		}), F(f);
		var x = V(f, 2), w = z(x), te = (e) => {
			var t = t0(), i = z(t), a = (e) => {
				Zp(e, {
					size: 17,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				U1(e, {
					size: 17,
					"aria-hidden": "true"
				});
			};
			J(i, (e) => {
				U(r).completed ? e(a) : e(o, -1);
			}), F(t), H((e, n) => {
				Y(t, "aria-label", e), Y(t, "title", n);
			}, [() => U(r).completed ? n()(`标记进行中 ${U(r).title}`, `Mark ${U(r).title} as in progress`) : n()(`完成 ${U(r).title}`, `Complete ${U(r).title}`), () => U(r).completed ? n()("标记进行中", "Mark as in progress") : n()("标记已完成", "Mark as completed")]), W("click", t, () => T(U(r))), K(e, t);
		};
		J(w, (e) => {
			t.kind === "reviews" && e(te);
		});
		var E = V(w, 2), D = (e) => {
			var t = t0();
			B1(z(t), {
				size: 17,
				"aria-hidden": "true"
			}), F(t), H((e, n) => {
				t.disabled = U(ee), Y(t, "aria-label", e), Y(t, "title", n);
			}, [() => n()(`下载 ${U(r).title}`, `Download ${U(r).title}`), () => n()("下载", "Download")]), W("click", t, () => ne(U(r))), K(e, t);
		};
		J(E, (e) => {
			t.kind === "files" && U(r).hasAttachment && e(D);
		});
		var re = V(E, 2);
		qg(z(re), {
			size: 17,
			"aria-hidden": "true"
		}), F(re);
		var O = V(re, 2);
		Gh(z(O), {
			size: 17,
			"aria-hidden": "true"
		}), F(O), F(x), F(a), H((e, t, n, i, o) => {
			Y(a, "id", "pw-item-" + U(r).id), q(l, U(r).title), q(g, e), Y(re, "aria-label", t), Y(re, "title", n), Y(O, "aria-label", i), Y(O, "title", o);
		}, [
			() => U(p)[t.kind === "files" ? m(U(r)) : t.kind === "reviews" ? U(r).completed ? "已完成" : "进行中" : U(r).shared ? "团队共享" : "仅自己"],
			() => n()(`编辑 ${U(r).title}`, `Edit ${U(r).title}`),
			() => n()("编辑", "Edit"),
			() => n()(`删除 ${U(r).title}`, `Delete ${U(r).title}`),
			() => n()("删除", "Delete")
		]), W("click", re, () => t.edit(U(r))), W("click", O, () => t.remove(U(r))), K(e, a);
	}, (e) => {
		var r = i0(), i = z(r), a = B(i, !0), o = V(i, 2), s = (e) => {
			var r = r0(), i = z(r);
			Fp(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = V(i, 1, !0);
			F(r), H((e) => q(a, e), [() => t.kind === "files" ? n()("上传", "Upload") : t.kind === "reviews" ? n()("发起复盘", "Start a review") : n()("新建纪要", "New note")]), W("click", r, function(...e) {
				t.create?.apply(this, e);
			}), K(e, r);
		};
		J(o, (e) => {
			!t.entries.length && !U(d) && e(s);
		}), F(r), H((e) => q(a, e), [() => t.entries.length ? n()("没有匹配的记录", "No matching records") : n()("暂无记录", "No records yet")]), K(e, r);
	}), F(ce);
	var le = V(ce, 2), ue = (e) => {
		var t = a0(), r = z(t), i = B(r, !0), a = V(r), o = B(a, !0), s = V(a), c = B(s), l = V(s), d = B(l, !0);
		F(t), H((e, n, r, s, u, f) => {
			Y(t, "aria-label", e), q(i, n), a.disabled = U(_) === 1, q(o, r), q(c, `${s ?? ""} / ${u ?? ""}`), l.disabled = U(_) === U(g), q(d, f);
		}, [
			() => n()("记录分页", "Records pagination"),
			() => n()(`共 ${U(x).format(U(h).length)} 项`, `${U(x).format(U(h).length)} ${U(h).length === 1 ? "record" : "records"}`),
			() => n()("上一页", "Previous"),
			() => U(x).format(U(_)),
			() => U(x).format(U(g)),
			() => n()("下一页", "Next")
		]), W("click", a, () => R(u, U(_) - 1)), W("click", l, () => R(u, U(_) + 1)), K(e, t);
	};
	J(le, (e) => {
		t.kind === "files" && e(ue);
	}), F(E), H((e, n) => {
		$a(E, 1, "workspace-records workspace-records-" + t.kind), Y(E, "aria-label", e), Y(re, "aria-label", n);
	}, [() => t.kind === "files" ? n()("资料归档列表", "Archived files") : t.kind === "reviews" ? n()("复盘列表", "Reviews") : n()("工作纪要列表", "Work notes"), () => n()("筛选记录", "Filter records")]), K(e, E), Qe(), a();
}
ra(["click"]);
// src/records/WorkspacePeople.svelte
var c0 = /* @__PURE__ */ G("<button type=\"button\"> </button>"), l0 = /* @__PURE__ */ G("<li><span class=\"wp-avatar\" aria-hidden=\"true\"> </span><div class=\"wp-message-body\"><header><strong> </strong><time> </time></header><p> </p><button type=\"button\"> </button></div></li>"), u0 = /* @__PURE__ */ G("<ul class=\"wp-messages\"></ul>"), d0 = /* @__PURE__ */ G("<p class=\"wp-empty\"> </p>"), f0 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), p0 = /* @__PURE__ */ G("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!> <form class=\"wp-composer\"><label for=\"wp-message\"> </label><textarea id=\"wp-message\" rows=\"3\" maxlength=\"2000\"></textarea><!><div><span> </span><button type=\"submit\"> </button></div></form></section>"), m0 = /* @__PURE__ */ G("<time> </time>"), h0 = /* @__PURE__ */ G("<li><span class=\"wp-notice-mark\" aria-hidden=\"true\">•</span><div><strong> </strong><p> </p></div><!></li>"), g0 = /* @__PURE__ */ G("<ul class=\"wp-notifications\"></ul>"), _0 = /* @__PURE__ */ G("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!></section>"), v0 = /* @__PURE__ */ G("<li><span aria-hidden=\"true\">▤</span><div><strong> </strong><p> <!></p><p> </p></div><!></li>"), y0 = /* @__PURE__ */ G("<ul class=\"wp-files\"></ul>"), b0 = /* @__PURE__ */ G("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!> <!></section>"), x0 = /* @__PURE__ */ G("<div class=\"wp-people\"><nav class=\"wp-tabs\"></nav> <!></div>");
function S0(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", i), r = () => Wo(Cs, "$language", i), [i, a] = Go(), o = Zo(t, "messagesEnabled", 3, !0), s = /* @__PURE__ */ I(() => [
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
	]), c = /* @__PURE__ */ L("discussion"), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(void 0);
	async function p(e) {
		if (!U(d)) {
			R(d, !0), R(f, void 0);
			try {
				await Af.downloadAttachment(e.id, e.fileName || e.title);
			} catch (e) {
				R(f, { cause: e }, !0);
			} finally {
				R(d, !1);
			}
		}
	}
	let m = /* @__PURE__ */ L(void 0), h = /* @__PURE__ */ I(() => U(m) ? Nf(U(m).cause, n()) : ""), g = /* @__PURE__ */ I(() => t.query.trim().toLocaleLowerCase()), _ = /* @__PURE__ */ I(() => t.messages.filter((e) => !U(g) || `${e.author} ${e.text}`.toLocaleLowerCase().includes(U(g)))), v = /* @__PURE__ */ I(() => t.people.filter((e) => !U(g) || `${e.title} ${e.detail}`.toLocaleLowerCase().includes(U(g)))), y = /* @__PURE__ */ I(() => t.files.filter((e) => !U(g) || `${e.title} ${e.detail} ${e.fileName ?? ""}`.toLocaleLowerCase().includes(U(g)))), b = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		dateStyle: "medium",
		timeStyle: "short"
	})), x = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), { dateStyle: "medium" })), S = /* @__PURE__ */ I(() => new Intl.NumberFormat(r())), C = /^\d{4}-\d{2}-\d{2}$/;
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
		return t ? (C.test(e) ? U(x) : U(b)).format(t) : e;
	}
	function ee(e) {
		let t = w(e.at);
		return {
			...e,
			labelTime: T(e.at),
			datetime: e.at,
			timestamp: t?.getTime() ?? 0
		};
	}
	let te = /* @__PURE__ */ I(() => [
		...t.people.map((e) => ee({
			id: `person-${e.id}`,
			label: n()("成员记录", "Member record"),
			detail: `${e.title} · ${e.detail}`,
			at: e.date ?? ""
		})),
		...o() ? t.messages.map((e) => ee({
			id: `message-${e.id}`,
			label: n()("讨论消息", "Discussion message"),
			detail: n()(`${e.author}：${e.text}`, `${e.author}: ${e.text}`),
			at: e.at
		})) : [],
		...t.files.map((e) => ee({
			id: `file-${e.id}`,
			label: n()("文件归档", "Archived file"),
			detail: e.title,
			at: e.date ?? ""
		}))
	].filter((e) => !U(g) || `${e.label} ${e.detail}`.toLocaleLowerCase().includes(U(g))).sort((e, t) => t.timestamp - e.timestamp));
	function ne(e) {
		switch (e) {
			case "文档": return n()("文档", "Documents");
			case "图片": return n()("图片", "Images");
			case "代码": return n()("代码", "Code");
			case "其他": return n()("其他", "Other");
			default: return e ?? n()("工作区记录", "Workspace record");
		}
	}
	let E = /* @__PURE__ */ I(() => U(S).format(U(v).length)), D = /* @__PURE__ */ I(() => U(S).format(U(_).length)), re = /* @__PURE__ */ I(() => U(S).format(U(y).length));
	async function O(e) {
		e.preventDefault();
		let n = U(l).trim();
		if (n && !U(u)) {
			R(u, !0), R(m, void 0);
			try {
				await t.send(n), U(l).trim() === n && R(l, "");
			} catch (e) {
				R(m, { cause: e }, !0);
			} finally {
				R(u, !1);
			}
		}
	}
	function ie(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
		return Math.abs(t) % 360;
	}
	var ae = x0(), oe = z(ae);
	Ua(oe, 21, () => U(s), (e) => e.id, (e, t) => {
		var n = c0();
		let r;
		var i = B(n, !0);
		H(() => {
			Y(n, "aria-pressed", U(c) === U(t).id), r = $a(n, 1, "", null, r, { active: U(c) === U(t).id }), q(i, U(t).label);
		}), W("click", n, () => R(c, U(t).id, !0)), K(e, n);
	}), F(oe);
	var k = V(oe, 2), se = (e) => {
		var r = p0(), i = z(r), a = z(i), o = B(a, !0), s = B(V(a), !0);
		F(i);
		var c = V(i, 2), d = (e) => {
			var r = u0();
			Ua(r, 21, () => U(_), (e) => e.id, (e, r) => {
				var i = l0(), a = z(i);
				let o;
				var s = B(a, !0), c = V(a), l = z(c), u = z(l), d = B(u, !0), f = V(u), p = B(f, !0);
				F(l);
				var m = V(l), h = B(m, !0), g = V(m);
				let _;
				var v = B(g);
				F(c), F(i), H((e, t, n, i, c) => {
					o = to(a, "", o, { "--wp-avatar-hue": e }), q(s, t), q(d, U(r).author), Y(f, "datetime", U(r).at), q(p, n), q(h, U(r).text), Y(g, "aria-pressed", !!U(r).liked), Y(g, "aria-label", i), _ = $a(g, 1, "", null, _, { liked: U(r).liked }), q(v, `♥ ${c ?? ""}`);
				}, [
					() => ie(U(r).author),
					() => U(r).author.slice(0, 1),
					() => T(U(r).at),
					() => U(r).liked ? n()("取消点赞", "Unlike") : n()("点赞", "Like"),
					() => U(r).liked ? n()("已赞", "Liked") : n()("点赞", "Like")
				]), W("click", g, () => t.toggleLike(U(r).id)), K(e, i);
			}), F(r), K(e, r);
		}, f = (e) => {
			var t = d0(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("还没有讨论消息，发出第一条消息吧。", "No messages yet. Start the conversation.")]), K(e, t);
		};
		J(c, (e) => {
			U(_).length ? e(d) : e(f, -1);
		});
		var p = V(c, 2), m = z(p), g = B(m, !0), y = V(m);
		Mr(y);
		var b = V(y), x = (e) => {
			var t = f0(), n = B(t, !0);
			H(() => q(n, U(h))), K(e, t);
		};
		J(b, (e) => {
			U(h) && e(x);
		});
		var C = V(b), w = z(C), ee = B(w), te = V(w), ne = B(te, !0);
		F(C), F(p), F(r), H((e, t, n, i, a, c, l, u, d) => {
			Y(r, "aria-label", e), q(o, t), q(s, n), q(g, i), Y(y, "placeholder", a), q(ee, `${c ?? ""}/${l ?? ""}`), te.disabled = u, q(ne, d);
		}, [
			() => n()("团队讨论", "Team discussion"),
			() => n()("团队讨论", "Team discussion"),
			() => n()(`${U(E)} 位成员 · ${U(D)} 条消息`, `${U(E)} ${U(v).length === 1 ? "member" : "members"} · ${U(D)} ${U(_).length === 1 ? "message" : "messages"}`),
			() => n()("发送讨论消息", "Send a discussion message"),
			() => n()("写下消息…", "Write a message…"),
			() => U(S).format(U(l).length),
			() => U(S).format(2e3),
			() => U(u) || !U(l).trim(),
			() => n()("发送消息", "Send message")
		]), na("submit", p, O), Ao(y, () => U(l), (e) => R(l, e)), K(e, r);
	}, ce = (e) => {
		var t = _0(), r = z(t), i = z(r), a = B(i, !0), o = B(V(i), !0);
		F(r);
		var s = V(r, 2), c = (e) => {
			var t = g0();
			Ua(t, 21, () => U(te), (e) => e.id, (e, t) => {
				var n = h0(), r = V(z(n)), i = z(r), a = B(i, !0), o = B(V(i), !0);
				F(r);
				var s = V(r), c = (e) => {
					var n = m0(), r = B(n, !0);
					H(() => {
						Y(n, "datetime", U(t).datetime), q(r, U(t).labelTime);
					}), K(e, n);
				};
				J(s, (e) => {
					U(t).at && e(c);
				}), F(n), H(() => {
					q(a, U(t).label), q(o, U(t).detail);
				}), K(e, n);
			}), F(t), K(e, t);
		}, l = (e) => {
			var t = d0(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无团队动态", "No team activity yet")]), K(e, t);
		};
		J(s, (e) => {
			U(te).length ? e(c) : e(l, -1);
		}), F(t), H((e, n, r) => {
			Y(t, "aria-label", e), q(a, n), q(o, r);
		}, [
			() => n()("团队通知", "Team notifications"),
			() => n()("团队动态", "Team activity"),
			() => n()("来自本地成员、消息与文件记录", "From local member, message, and file records")
		]), K(e, t);
	}, le = (e) => {
		var t = b0(), r = z(t), i = z(r), a = B(i, !0), o = B(V(i), !0);
		F(r);
		var s = V(r, 2), c = (e) => {
			var t = f0(), r = B(t, !0);
			H((e) => q(r, e), [() => Nf(U(f).cause, n())]), K(e, t);
		};
		J(s, (e) => {
			U(f) && e(c);
		});
		var l = V(s, 2), u = (e) => {
			var t = y0();
			Ua(t, 21, () => U(y), (e) => e.id, (e, t) => {
				var r = v0(), i = V(z(r)), a = z(i), o = B(a, !0), s = V(a), c = z(s), l = V(c), u = (e) => {
					var n = m0(), r = B(n, !0);
					H((e) => {
						Y(n, "datetime", U(t).date), q(r, e);
					}, [() => T(U(t).date)]), K(e, n);
				}, f = (e) => {
					var t = ha();
					H((e) => q(t, e), [() => n()("未记录日期", "No date recorded")]), K(e, t);
				};
				J(l, (e) => {
					U(t).date ? e(u) : e(f, -1);
				}), F(s);
				var m = B(V(s), !0);
				F(i);
				var h = V(i), g = (e) => {
					var r = c0(), i = B(r, !0);
					H((e) => {
						r.disabled = U(d), q(i, e);
					}, [() => n()("下载", "Download")]), W("click", r, () => p(U(t))), K(e, r);
				};
				J(h, (e) => {
					U(t).hasAttachment && e(g);
				}), F(r), H((e) => {
					q(o, U(t).title), q(c, `${e ?? ""} · `), q(m, U(t).detail);
				}, [() => U(t).fileName ?? ne(U(t).category)]), K(e, r);
			}), F(t), K(e, t);
		}, m = (e) => {
			var t = d0(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无匹配文件", "No matching files")]), K(e, t);
		};
		J(l, (e) => {
			U(y).length ? e(u) : e(m, -1);
		}), F(t), H((e, n, r) => {
			Y(t, "aria-label", e), q(a, n), q(o, r);
		}, [
			() => n()("团队文件", "Team files"),
			() => n()("共享文件", "Shared files"),
			() => n()(`${U(re)} 份`, `${U(re)} ${U(y).length === 1 ? "file" : "files"}`)
		]), K(e, t);
	};
	J(k, (e) => {
		U(c) === "discussion" ? e(se) : U(c) === "notifications" ? e(ce, 1) : e(le, -1);
	}), F(ae), H((e) => Y(oe, "aria-label", e), [() => n()("团队协同分区", "Team collaboration sections")]), K(e, ae), Qe(), a();
}
ra(["click"]);
// src/lib/components/ui/Switch.svelte
var C0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"checked"
]), w0 = /* @__PURE__ */ G("<span class=\"pw-switch\"><input/> <span aria-hidden=\"true\"></span></span>");
function T0(e, t) {
	Ze(t, !0);
	let n = Zo(t, "checked", 15, !1), r = /* @__PURE__ */ Jo(t, C0);
	var i = w0(), a = z(i);
	Co(a, () => ({
		...r,
		type: "checkbox",
		role: "switch"
	}), void 0, void 0, void 0, void 0, !0), ye(2), F(i), jo(a, n), K(e, i), Qe();
}
// src/workbench/UserManagement.svelte
var E0 = /* @__PURE__ */ G("<li class=\"wp-setting-row user-row\"><span class=\"account-details\"><strong> </strong><small> </small> <small> </small></span> <div class=\"user-actions\"><!> <!></div></li>"), D0 = /* @__PURE__ */ G("<li class=\"wp-setting-row\"> </li>"), O0 = /* @__PURE__ */ G("<ul class=\"user-list\"></ul> <div class=\"wp-setting-row\"><small role=\"status\"> </small> <div class=\"user-actions\"><!> <!></div></div>", 1), k0 = /* @__PURE__ */ G("<p class=\"account-details\"> </p>"), A0 = /* @__PURE__ */ G("<label> <input name=\"name\" required=\"\" maxlength=\"160\" pattern=\"(?=.*\\S)[^@]+\"/></label> <label> <input type=\"email\" name=\"email\" required=\"\"/></label>", 1), j0 = /* @__PURE__ */ G("<label> <input type=\"password\" name=\"password\" autocomplete=\"new-password\" required=\"\" minlength=\"8\" maxlength=\"256\"/></label>"), M0 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), N0 = /* @__PURE__ */ G("<section class=\"wp-settings-group\" aria-labelledby=\"wp-users-title\"><header><h2 id=\"wp-users-title\"> </h2> <p> </p></header> <div class=\"wp-setting-row\"><div class=\"user-actions\"><!> <!></div> <small role=\"status\"> </small></div> <!></section> <dialog class=\"pw-dialog\" aria-labelledby=\"wp-users-dialog-title\"><form class=\"pw-form\" autocomplete=\"off\"><h2 id=\"wp-users-dialog-title\"> </h2> <!> <!> <!> <label> <input type=\"password\" name=\"admin_password\" required=\"\"/></label> <!> <footer class=\"user-actions\"><!> <!></footer></form></dialog>", 1);
function P0(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = {
		list: (e) => e("加载账号", "Load accounts"),
		create: (e) => e("创建账号", "Create account"),
		disable: (e) => e("停用账号", "Disable account"),
		enable: (e) => e("启用账号", "Enable account"),
		reset: (e) => e("重置密码", "Reset password")
	}, o = /* @__PURE__ */ L(void 0), s = /* @__PURE__ */ L(0), c = /* @__PURE__ */ L(cn({
		action: "list",
		offset: 0
	})), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(void 0), d = /* @__PURE__ */ L(!1), f, p, m, h = /* @__PURE__ */ L(null);
	function g(e) {
		t.disabled || U(l) || (Ft(() => {
			R(c, e, !0), R(u, void 0);
		}), p.reset(), f.showModal());
	}
	function _() {
		p.reset(), f.close();
	}
	function v(e) {
		let n = m.value;
		if (m.value = "", e.action === "list") return t.bridge.call("manage_users", {
			action: "list",
			admin_password: n,
			offset: e.offset
		});
		if (e.action === "enable" || e.action === "disable") return t.bridge.call("manage_users", {
			action: e.action,
			admin_password: n,
			id: e.account.id
		});
		let r = p.elements.namedItem("password"), i = r.value;
		if (r.value = "", e.action === "create") {
			let e = p.elements.namedItem("email").value.trim(), r = p.elements.namedItem("name").value.trim();
			return t.bridge.call("manage_users", {
				action: "create",
				admin_password: n,
				email: e,
				name: r,
				password: i
			});
		}
		return t.bridge.call("manage_users", {
			action: "reset",
			admin_password: n,
			id: e.account.id,
			password: i
		});
	}
	async function y(e) {
		if (e.preventDefault(), U(l) || t.disabled) return;
		let n = U(c);
		R(l, !0), R(u, void 0);
		try {
			let { data: e } = await v(n);
			if (n.action === "list" && "accounts" in e && Array.isArray(e.accounts)) R(o, e, !0), R(s, n.offset, !0), R(d, !1);
			else if (n.action !== "list" && "saved" in e && e.saved === !0) R(o, void 0), R(d, !0);
			else throw Error("Unexpected manage_users response");
			_(), n.action !== "list" && U(h)?.focus();
		} catch {
			R(u, n.action === "list" ? (e) => e("无法加载账号。请确认管理员密码正确，并在本机桌面应用中重试。", "Could not load accounts. Check your administrator password and try again in the local desktop app.") : n.action === "create" ? (e) => e("无法确认账号已创建。请检查管理员密码及用户名或邮箱是否已被使用，重试前请先刷新列表。", "Could not confirm account creation. Check the administrator password and whether the username or email is already in use. Refresh the list before retrying.") : (e) => e("无法确认账号已更新。请检查管理员密码，重试前请先刷新列表。", "Could not confirm the account update. Check the administrator password and refresh the list before retrying."), !0);
		} finally {
			R(l, !1);
		}
	}
	var b = N0(), x = xn(b), S = z(x), C = z(S), w = B(C, !0), T = B(V(C, 2), !0);
	F(S);
	var ee = V(S, 2), te = z(ee), ne = z(te);
	Cf(ne, {
		variant: "outline",
		get disabled() {
			return t.disabled;
		},
		"aria-haspopup": "dialog",
		onclick: () => g({
			action: "list",
			offset: U(s)
		}),
		get ref() {
			return U(h);
		},
		set ref(e) {
			R(h, e, !0);
		},
		children: (e, t) => {
			ye();
			var r = ha();
			H((e) => q(r, e), [() => U(o) || U(d) ? n()("刷新列表", "Refresh list") : a.list(n())]), K(e, r);
		},
		$$slots: { default: !0 }
	}), Cf(V(ne, 2), {
		get disabled() {
			return t.disabled;
		},
		"aria-haspopup": "dialog",
		onclick: () => g({ action: "create" }),
		children: (e, t) => {
			ye();
			var r = ha();
			H((e) => q(r, e), [() => a.create(n())]), K(e, r);
		},
		$$slots: { default: !0 }
	}), F(te);
	var E = B(V(te, 2), !0);
	F(ee);
	var D = V(ee, 2), re = (e) => {
		var r = O0(), i = xn(r);
		Ua(i, 21, () => U(o).accounts, (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ I(() => U(r).disabled ? "enable" : "disable");
			var o = E0(), s = z(o), c = z(s), l = B(c, !0), u = V(c), d = B(u, !0), f = B(V(u, 2));
			F(s);
			var p = V(s, 2), m = z(p), h = (e) => {
				{
					let o = /* @__PURE__ */ I(() => `${a[U(i)](n())}: ${U(r).email}`);
					Cf(e, {
						variant: "outline",
						get disabled() {
							return t.disabled;
						},
						"aria-haspopup": "dialog",
						get "aria-label"() {
							return U(o);
						},
						onclick: () => g({
							action: U(i),
							account: U(r)
						}),
						children: (e, t) => {
							ye();
							var r = ha();
							H((e) => q(r, e), [() => a[U(i)](n())]), K(e, r);
						},
						$$slots: { default: !0 }
					});
				}
			};
			J(m, (e) => {
				U(r).administrator || e(h);
			});
			var _ = V(m, 2), v = (e) => {
				{
					let i = /* @__PURE__ */ I(() => `${a.reset(n())}: ${U(r).email}`);
					Cf(e, {
						variant: "outline",
						get disabled() {
							return t.disabled;
						},
						"aria-haspopup": "dialog",
						get "aria-label"() {
							return U(i);
						},
						onclick: () => g({
							action: "reset",
							account: U(r)
						}),
						children: (e, t) => {
							ye();
							var r = ha();
							H((e) => q(r, e), [() => a.reset(n())]), K(e, r);
						},
						$$slots: { default: !0 }
					});
				}
			};
			J(_, (e) => {
				U(r).administrator || e(v);
			}), F(p), F(o), H((e, t) => {
				q(l, U(r).name), q(d, U(r).email), q(f, `${e ?? ""}${t ?? ""}`);
			}, [() => U(r).disabled ? n()("已停用", "Disabled") : n()("已启用", "Enabled"), () => U(r).administrator ? n()(" · 管理员", " · Administrator") : ""]), K(e, o);
		}, (e) => {
			var t = D0(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("此页没有账号。", "No accounts on this page.")]), K(e, t);
		}), F(i);
		var c = V(i, 2), l = z(c), u = B(l, !0), d = V(l, 2), f = z(d);
		{
			let e = /* @__PURE__ */ I(() => t.disabled || U(s) === 0);
			Cf(f, {
				variant: "outline",
				get disabled() {
					return U(e);
				},
				"aria-haspopup": "dialog",
				onclick: () => g({
					action: "list",
					offset: U(s) - 10
				}),
				children: (e, t) => {
					ye();
					var r = ha();
					H((e) => q(r, e), [() => n()("上一页", "Previous")]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var p = V(f, 2);
		{
			let e = /* @__PURE__ */ I(() => t.disabled || !U(o).hasMore);
			Cf(p, {
				variant: "outline",
				get disabled() {
					return U(e);
				},
				"aria-haspopup": "dialog",
				onclick: () => g({
					action: "list",
					offset: U(s) + 10
				}),
				children: (e, t) => {
					ye();
					var r = ha();
					H((e) => q(r, e), [() => n()("下一页", "Next")]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		F(d), F(c), H((e) => q(u, e), [() => n()(`第 ${U(s) / 10 + 1} 页`, `Page ${U(s) / 10 + 1}`)]), K(e, r);
	};
	J(D, (e) => {
		U(o) && e(re);
	}), F(x);
	var O = V(x, 2), ie = z(O), ae = z(ie), oe = B(ae, !0), k = V(ae, 2), se = (e) => {
		var t = k0(), n = B(t, !0);
		H(() => q(n, U(c).account.email)), K(e, t);
	};
	J(k, (e) => {
		"account" in U(c) && e(se);
	});
	var ce = V(k, 2), le = (e) => {
		var t = A0(), r = xn(t), i = z(r, !0), a = V(i);
		F(r);
		var o = V(r, 2), s = z(o, !0), c = V(s);
		F(o), H((e, t, n) => {
			q(i, e), a.readOnly = U(l), Y(a, "title", t), q(s, n), c.readOnly = U(l);
		}, [
			() => n()("用户名", "Username"),
			() => n()("输入不含 @ 的用户名。", "Enter a username without @."),
			() => n()("邮箱地址", "Email address")
		]), K(e, t);
	};
	J(ce, (e) => {
		U(c).action === "create" && e(le);
	});
	var ue = V(ce, 2), A = (e) => {
		var t = j0(), r = z(t, !0), i = V(r);
		F(t), H((e) => {
			q(r, e), i.readOnly = U(l);
		}, [() => n()("新密码（至少 8 个字符）", "New password (at least 8 characters)")]), K(e, t);
	};
	J(ue, (e) => {
		(U(c).action === "create" || U(c).action === "reset") && e(A);
	});
	var j = V(ue, 2), de = z(j, !0), fe = V(de);
	Fo(fe, (e) => m = e, () => m), F(j);
	var M = V(j, 2), pe = (e) => {
		var t = M0(), r = B(t, !0);
		H((e) => q(r, e), [() => U(u)(n())]), K(e, t);
	};
	J(M, (e) => {
		U(u) && e(pe);
	});
	var me = V(M, 2), he = z(me);
	Cf(he, {
		variant: "outline",
		get disabled() {
			return U(l);
		},
		onclick: _,
		children: (e, t) => {
			ye();
			var r = ha();
			H((e) => q(r, e), [() => n()("取消", "Cancel")]), K(e, r);
		},
		$$slots: { default: !0 }
	});
	var N = V(he, 2);
	{
		let e = /* @__PURE__ */ I(() => U(c).action === "disable" ? "destructive" : "default");
		Cf(N, {
			type: "submit",
			get variant() {
				return U(e);
			},
			get disabled() {
				return U(l);
			},
			children: (e, t) => {
				ye();
				var r = ha();
				H((e) => q(r, e), [() => U(l) ? n()("正在处理…", "Working…") : a[U(c).action](n())]), K(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	F(me), F(ie), Fo(ie, (e) => p = e, () => p), F(O), Fo(O, (e) => f = e, () => f), H((e, t, n, r, i) => {
		q(w, e), q(T, t), q(E, n), q(oe, r), q(de, i), fe.readOnly = U(l);
	}, [
		() => n()("用户管理", "User management"),
		() => n()("每次操作都需要重新输入管理员密码。管理员账号需要由运维人员恢复。", "Each operation requires your administrator password. Contact the operator to recover the administrator account."),
		() => U(d) ? n()("更改已保存。请刷新列表以查看最新账号。", "Changes saved. Refresh the list to see the updated accounts.") : "",
		() => a[U(c).action](n()),
		() => n()("管理员密码", "Administrator password")
	]), na("cancel", O, (e) => {
		e.preventDefault(), U(l) || _();
	}), na("submit", ie, y), K(e, b), Qe(), i();
}
// src/workbench/WorkspaceSettings.svelte
var F0 = /* @__PURE__ */ G("<div class=\"wp-setting-row wp-panel-address\"><span><small role=\"alert\"> </small></span><!></div>"), I0 = /* @__PURE__ */ G("<div class=\"wp-setting-row wp-panel-address\"><span><strong> </strong><small> </small></span><!></div>"), L0 = /* @__PURE__ */ G("<div class=\"wp-setting-row wp-panel-address\"><span><small role=\"status\"> </small></span></div>"), R0 = /* @__PURE__ */ G("<button type=\"button\" class=\"wp-setting-row wp-setting-action\"><span><strong> </strong><small> </small></span> <span aria-hidden=\"true\">›</span></button> <!> <!> <!>", 1), z0 = /* @__PURE__ */ G("<small> </small>"), B0 = /* @__PURE__ */ G("<small role=\"alert\"> </small>"), V0 = /* @__PURE__ */ G("<div class=\"wp-setting-row\"><span><strong> </strong> <small> </small> <!></span> <!></div>"), H0 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), U0 = /* @__PURE__ */ G("<div class=\"wp-settings\"><section class=\"wp-settings-group\" aria-labelledby=\"wp-general-title\"><header><h2 id=\"wp-general-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input maxlength=\"40\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <div class=\"wp-setting-row\"><span><strong> </strong></span><!></div> <!></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-notification-title\"><header><h2 id=\"wp-notification-title\"> </h2><p> </p></header> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span> <!></div> <!> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label></section> <!> <section class=\"wp-settings-group\" aria-labelledby=\"wp-advanced-title\"><header><h2 id=\"wp-advanced-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div></section> <section class=\"wp-settings-group wp-about\" aria-labelledby=\"wp-about-title\"><header><h2 id=\"wp-about-title\"> </h2><p> </p></header> <p> </p></section> <!> <footer class=\"wp-settings-footer\"><span aria-live=\"polite\"> </span><!></footer></div>");
function W0(e, t) {
	Ze(t, !0);
	let n = () => Wo(Uf, "$desktop", i), r = () => Wo(ws, "$t", i), [i, a] = Go(), o = /* @__PURE__ */ L(cn(Bi(() => t.data.name))), s = /* @__PURE__ */ L(cn(Bi(() => t.data.compact))), c = cn(Bi(() => ({
		tasks: t.data.notifications?.tasks ?? !0,
		messages: t.data.notifications?.messages ?? !0,
		email: t.data.notifications?.email ?? !1
	}))), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(cn(Bi(() => t.data.startInCalendar ?? !1))), f = /* @__PURE__ */ L(!1), p = /* @__PURE__ */ L(!1), m = /* @__PURE__ */ L(void 0), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(!1), _ = /* @__PURE__ */ L(void 0), v = /* @__PURE__ */ L(!1), y = /* @__PURE__ */ L(void 0), b = `${location.origin}/personal-workbench`;
	lr(() => {
		if (R(_, void 0), R(v, !1), !n()) return;
		let e = !0;
		return Af.access().then((t) => {
			e && (typeof t?.lanUrl == "string" && t.lanUrl && R(_, t.lanUrl, !0), R(v, t?.userManagement === !0));
		}, () => {}), () => {
			e = !1;
		};
	});
	async function x() {
		if (n() && !U(h)) {
			R(h, !0), R(g, !1), R(y, void 0);
			try {
				await n().call("open_online_panel", {});
			} catch {
				R(g, !0);
			} finally {
				R(h, !1);
			}
		}
	}
	async function S(e) {
		try {
			await navigator.clipboard.writeText(e), R(y, (e) => e("已复制地址。", "Address copied."));
		} catch {
			R(y, (t) => t(`无法复制，请手动复制：${e}`, `Could not copy. Copy this address manually: ${e}`));
		}
	}
	function C(e) {
		return JSON.stringify(e);
	}
	let w = /* @__PURE__ */ I(() => U(o).trim()), T = /* @__PURE__ */ I(() => ({
		name: U(w),
		compact: U(s),
		notifications: { ...c },
		startInCalendar: U(d)
	})), ee = /* @__PURE__ */ L(cn(C(Bi(() => U(T))))), te = /* @__PURE__ */ I(() => C(U(T)) === U(ee) ? U(f) ? "saved" : "unchanged" : "dirty");
	function ne() {
		return U(p) || U(te) === "dirty";
	}
	async function E() {
		if (U(p) || U(te) !== "dirty") return;
		let e = {
			...U(T),
			notifications: { ...U(T).notifications }
		};
		R(p, !0), R(m, void 0);
		try {
			await t.save(e), R(ee, C(e), !0), R(f, !0);
		} catch (e) {
			R(m, (t) => Nf(e, t));
		} finally {
			R(p, !1);
		}
	}
	async function D() {
		if (!U(l)) {
			R(l, !0);
			try {
				await t.enableDesktopNotifications() === "granted" && t.setDesktopNotifications(!0);
			} catch (e) {
				R(m, (t) => Nf(e, t));
			} finally {
				R(l, !1);
			}
		}
	}
	function re() {
		R(u, !1);
		try {
			let e = rh(r()("个人工作台 · 测试通知", "Workbench · Test notification"), r()("这是一条测试通知，不会影响任务提醒。", "This test notification does not affect task reminders."), "workbench-test");
			e.onerror = () => {
				R(u, !0);
			};
		} catch (e) {
			if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			R(u, !0);
		}
	}
	function O() {
		try {
			localStorage.removeItem("portico.ssr-svelte.appearance"), window.dispatchEvent(new StorageEvent("storage", { key: "portico.ssr-svelte.appearance" }));
		} catch (e) {
			R(m, (t) => Nf(e, t));
		}
	}
	var ie = { hasDraft: ne }, ae = U0(), oe = z(ae), k = z(oe), se = z(k), ce = B(se, !0), le = B(V(se), !0);
	F(k);
	var ue = V(k, 2), A = z(ue), j = z(A), de = B(j, !0), fe = B(V(j), !0);
	F(A), zp(V(A), {}), F(ue);
	var M = V(ue, 2), pe = z(M), me = z(pe), he = B(me, !0), N = B(V(me), !0);
	F(pe);
	var ge = V(pe);
	yo(ge), F(M);
	var P = V(M, 2), _e = z(P), ve = z(_e), be = B(ve, !0), xe = B(V(ve), !0);
	F(_e), T0(V(_e), {
		get checked() {
			return U(s);
		},
		set checked(e) {
			R(s, e, !0);
		}
	}), F(P);
	var Se = V(P, 2), Ce = z(Se), we = z(Ce), Te = B(we, !0), Ee = B(V(we), !0);
	F(Ce), T0(V(Ce), {
		get checked() {
			return U(d);
		},
		set checked(e) {
			R(d, e, !0);
		}
	}), F(Se);
	var De = V(Se, 2), Oe = z(De), ke = B(z(Oe), !0);
	F(Oe), Tf(V(Oe), {}), F(De);
	var Ae = V(De, 2), je = (e) => {
		var t = R0(), n = xn(t), i = z(n), a = z(i), o = B(a, !0), s = B(V(a), !0);
		F(i), ye(2), F(n);
		var c = V(n, 2), l = (e) => {
			var t = F0(), n = z(t), i = B(z(n));
			F(n), Cf(V(n), {
				variant: "outline",
				onclick: () => S(b),
				children: (e, t) => {
					ye();
					var n = ha();
					H((e) => q(n, e), [() => r()("复制本机地址", "Copy local address")]), K(e, n);
				},
				$$slots: { default: !0 }
			}), F(t), H((e) => q(i, `${e ?? ""} ${b}`), [() => r()("无法打开在线面板。", "Could not open the online panel.")]), K(e, t);
		};
		J(c, (e) => {
			U(g) && e(l);
		});
		var u = V(c, 2), d = (e) => {
			var t = I0(), n = z(t), i = z(n), a = B(i, !0), o = B(V(i), !0);
			F(n), Cf(V(n), {
				variant: "outline",
				onclick: () => U(_) && S(U(_)),
				children: (e, t) => {
					ye();
					var n = ha();
					H((e) => q(n, e), [() => r()("复制局域网地址", "Copy LAN address")]), K(e, n);
				},
				$$slots: { default: !0 }
			}), F(t), H((e) => {
				q(a, e), q(o, U(_));
			}, [() => r()("局域网地址", "LAN address")]), K(e, t);
		};
		J(u, (e) => {
			U(_) && e(d);
		});
		var f = V(u, 2), p = (e) => {
			var t = L0(), n = z(t), i = B(z(n), !0);
			F(n), F(t), H((e) => q(i, e), [() => U(y)(r())]), K(e, t);
		};
		J(f, (e) => {
			U(y) && e(p);
		}), H((e, t) => {
			n.disabled = U(h), q(o, e), q(s, t);
		}, [() => r()("在线面板", "Online panel"), () => U(h) ? r()("正在打开…", "Opening…") : r()("在默认浏览器中打开本机工作台", "Open this workbench in your default browser")]), W("click", n, x), K(e, t);
	};
	J(Ae, (e) => {
		n() && e(je);
	}), F(oe);
	var Me = V(oe, 2), Ne = z(Me), Pe = z(Ne), Fe = B(Pe, !0), Ie = B(V(Pe), !0);
	F(Ne);
	var Le = V(Ne, 2), Re = z(Le), ze = z(Re), Be = B(ze, !0), Ve = B(V(ze), !0);
	F(Re), T0(V(Re), {
		get checked() {
			return c.tasks;
		},
		set checked(e) {
			c.tasks = e;
		}
	}), F(Le);
	var He = V(Le, 2), Ue = z(He), We = z(Ue), Ge = B(We, !0), Ke = B(V(We), !0);
	F(Ue);
	var qe = V(Ue, 2), Je = (e) => {
		var t = z0(), n = B(t, !0);
		H((e) => q(n, e), [() => r()("需要受支持的桌面浏览器和 HTTPS 或本地地址。", "Requires a supported desktop browser and HTTPS or a local address.")]), K(e, t);
	}, Ye = (e) => {
		var t = z0(), n = B(t, !0);
		H((e) => q(n, e), [() => r()("浏览器已阻止。请在此站点的权限设置中允许通知。", "Blocked by your browser. Allow notifications in this site’s permissions.")]), K(e, t);
	}, Xe = (e) => {
		Cf(e, {
			variant: "outline",
			get disabled() {
				return U(l);
			},
			onclick: D,
			children: (e, t) => {
				ye();
				var n = ha();
				H((e) => q(n, e), [() => U(l) ? r()("正在请求…", "Requesting…") : r()("开启桌面通知", "Enable desktop notifications")]), K(e, n);
			},
			$$slots: { default: !0 }
		});
	}, $e = (e) => {
		{
			let n = /* @__PURE__ */ I(() => r()("浏览器桌面通知", "Browser desktop notifications"));
			T0(e, {
				get "aria-label"() {
					return U(n);
				},
				get checked() {
					return t.desktopNotifications;
				},
				onchange: ({ currentTarget: e }) => t.setDesktopNotifications(e.checked)
			});
		}
	};
	J(qe, (e) => {
		t.desktopNotificationPermission === "unsupported" ? e(Je) : t.desktopNotificationPermission === "denied" ? e(Ye, 1) : t.desktopNotificationPermission === "default" ? e(Xe, 2) : e($e, -1);
	}), F(He);
	var et = V(He, 2), tt = (e) => {
		var t = V0(), n = z(t), i = z(n), a = B(i, !0), o = V(i, 2), s = B(o, !0), c = V(o, 2), l = (e) => {
			var t = B0(), n = B(t, !0);
			H((e) => q(n, e), [() => r()("发送失败，请检查浏览器和系统的通知设置。", "Could not send a notification. Check your browser and system notification settings.")]), K(e, t);
		};
		J(c, (e) => {
			U(u) && e(l);
		}), F(n), Cf(V(n, 2), {
			variant: "outline",
			onclick: re,
			children: (e, t) => {
				ye();
				var n = ha();
				H((e) => q(n, e), [() => r()("发送测试通知", "Send test notification")]), K(e, n);
			},
			$$slots: { default: !0 }
		}), F(t), H((e, t) => {
			q(a, e), q(s, t);
		}, [() => r()("测试桌面通知", "Test desktop notification"), () => r()("立即发送一条测试通知，不必等待任务到期。", "Send a test notification now, without waiting for a task to be due.")]), K(e, t);
	};
	J(et, (e) => {
		t.desktopNotificationPermission === "granted" && e(tt);
	});
	var nt = V(et, 2), rt = z(nt), it = z(rt), at = B(it, !0), ot = B(V(it), !0);
	F(rt), T0(V(rt), {
		get checked() {
			return c.messages;
		},
		set checked(e) {
			c.messages = e;
		}
	}), F(nt);
	var st = V(nt, 2), ct = z(st), lt = z(ct), ut = B(lt, !0), dt = B(V(lt), !0);
	F(ct), T0(V(ct), {
		get checked() {
			return c.email;
		},
		set checked(e) {
			c.email = e;
		}
	}), F(st), F(Me);
	var ft = V(Me, 2), pt = (e) => {
		P0(e, {
			get bridge() {
				return n();
			},
			get disabled() {
				return U(p);
			}
		});
	};
	J(ft, (e) => {
		n() && U(v) && e(pt);
	});
	var mt = V(ft, 2), ht = z(mt), gt = z(ht), _t = B(gt, !0), vt = B(V(gt), !0);
	F(ht);
	var yt = V(ht, 2), bt = z(yt), xt = z(bt), St = B(xt, !0), Ct = B(V(xt), !0);
	F(bt), Cf(V(bt), {
		variant: "outline",
		onclick: O,
		children: (e, t) => {
			ye();
			var n = ha();
			H((e) => q(n, e), [() => r()("重置外观", "Reset appearance")]), K(e, n);
		},
		$$slots: { default: !0 }
	}), F(yt), F(mt);
	var wt = V(mt, 2), Tt = z(wt), Et = z(Tt), Dt = B(Et, !0), Ot = B(V(Et), !0);
	F(Tt);
	var kt = B(V(Tt, 2), !0);
	F(wt);
	var At = V(wt, 2), jt = (e) => {
		var t = H0(), n = B(t, !0);
		H((e) => q(n, e), [() => U(m)(r())]), K(e, t);
	};
	J(At, (e) => {
		U(m) && e(jt);
	});
	var Mt = V(At, 2), Nt = z(Mt), Pt = B(Nt, !0), Ft = V(Nt);
	{
		let e = /* @__PURE__ */ I(() => U(p) || U(te) !== "dirty");
		Cf(Ft, {
			get disabled() {
				return U(e);
			},
			onclick: E,
			children: (e, t) => {
				ye();
				var n = ha();
				H((e) => q(n, e), [() => r()("保存设置", "Save settings")]), K(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	F(Mt), F(ae), H((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, ee, te, ne, E, D) => {
		q(ce, e), q(le, t), q(de, n), q(fe, r), q(he, i), q(N, a), Y(ge, "aria-label", o), Y(ge, "placeholder", s), q(be, c), q(xe, l), q(Te, u), q(Ee, d), q(ke, f), q(Fe, p), q(Ie, m), q(Be, h), q(Ve, g), q(Ge, _), q(Ke, v), q(at, y), q(ot, b), q(ut, x), q(dt, S), q(_t, C), q(vt, w), q(St, T), q(Ct, ee), q(Dt, te), q(Ot, ne), q(kt, E), q(Pt, D);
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
		() => U(te) === "saved" ? r()("设置已保存", "Settings saved") : U(te) === "dirty" ? r()("有未保存的更改", "Unsaved changes") : r()("设置未更改", "No changes")
	]), Ao(ge, () => U(o), (e) => R(o, e)), K(e, ae);
	var It = Qe(ie);
	return a(), It;
}
ra(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/log-out.svelte
var G0 = {
	name: "log-out",
	size: 24,
	node: [
		["path", { d: "m16 17 5-5-5-5" }],
		["path", { d: "M21 12H9" }],
		["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }]
	]
};
G0.node;
var K0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function q0(e, t) {
	let n = /* @__PURE__ */ Jo(t, K0);
	ss(e, Xo(() => n, { get icon() {
		return G0;
	} }));
}
// src/workbench/PersonalWorkbench.svelte
var J0 = /* @__PURE__ */ G("<a><!><span> </span></a>"), Y0 = /* @__PURE__ */ G("<sup> </sup>"), X0 = /* @__PURE__ */ G("<li><button type=\"button\"><strong> </strong><small> </small></button> <button type=\"button\"> </button></li>"), Z0 = /* @__PURE__ */ G("<h3> </h3> <ul></ul>", 1), Q0 = /* @__PURE__ */ G("<button type=\"button\"> </button>"), $0 = /* @__PURE__ */ G("<h3> </h3> <!>", 1), ev = /* @__PURE__ */ G("<p> </p>"), tv = /* @__PURE__ */ G("<button type=\"button\" class=\"tl-bell\" popovertarget=\"pw-reminders\"><!><!></button> <div id=\"pw-reminders\" popover=\"\" class=\"tl-popover pw-reminder-list\"><h2> </h2> <!> <!> <!></div>", 1), nv = /* @__PURE__ */ G("<li><button><strong> </strong><small> </small></button></li>"), rv = /* @__PURE__ */ G("<li class=\"pw-empty\"> </li>"), iv = /* @__PURE__ */ G("<section class=\"pw-card pw-search-results\"><ul class=\"pw-records\"></ul></section>"), av = /* @__PURE__ */ G("<p class=\"pw-muted\" role=\"status\"> </p>"), ov = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), sv = /* @__PURE__ */ G("<p class=\"ws-form-error pw-reminder-error\" role=\"alert\"> </p>"), cv = /* @__PURE__ */ G("<aside aria-labelledby=\"pw-reminder-title\"><div class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <div><h2 id=\"pw-reminder-title\"> </h2> <p><strong> </strong><span> </span></p></div></div> <div class=\"pw-reminder-actions\"><!> <!> <!></div> <!></aside>"), lv = /* @__PURE__ */ G("<label class=\"tl-search\"><!><input type=\"search\"/></label> <button type=\"button\" class=\"tl-profile\" popovertarget=\"ws-appearance\"><!></button> <div id=\"ws-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1), uv = /* @__PURE__ */ G("<button class=\"ws-add\" type=\"button\"><!> </button>"), dv = /* @__PURE__ */ G("<section class=\"ws-panel\" aria-labelledby=\"pw-workspace-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-workspace-title\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!> <!> <!></div></header> <!></section>"), fv = /* @__PURE__ */ G("<!> <div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!> </a> <div class=\"pw-mobile-actions\"><button class=\"pw-menu\" type=\"button\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> </button></div> <nav class=\"pw-nav pw-nav-desktop\"><!></nav> <div class=\"pw-account-actions\"><button class=\"pw-signout\" type=\"button\"><!> </button></div> <svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg></aside> <main class=\"pw-main\"><!> <!> <p class=\"sr-only\" role=\"status\"> </p> <!> <!></main></div> <!> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\"> </h2><button type=\"button\"> </button></div> <nav class=\"pw-nav\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <!>", 1);
function pv(e, t) {
	Ze(t, !0);
	let n = () => Wo(ws, "$t", r), [r, i] = Go(), a = (e) => {
		var t = ga();
		Ua(xn(t), 17, () => U(l), (e) => e.id, (e, t) => {
			var n = J0(), r = z(n);
			Xa(r, () => U(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = B(V(r), !0);
			F(n), H(() => {
				Y(n, "href", "#" + U(t).id), Y(n, "aria-current", U(D) === U(t).id ? "location" : void 0), q(i, U(t).name);
			}), W("click", n, (e) => Je(e, U(t).id)), K(e, n);
		}), K(e, t);
	}, o = (e) => {
		let t = /* @__PURE__ */ I(() => U(we).length + U(Ee).length);
		var r = tv(), i = xn(r), a = z(i);
		Xf(a, {
			size: 23,
			"aria-hidden": "true"
		});
		var o = V(a), s = (e) => {
			var n = Y0(), r = B(n, !0);
			H(() => q(r, U(t))), K(e, n);
		};
		J(o, (e) => {
			U(t) && e(s);
		}), F(i);
		var c = V(i, 2), l = z(c), u = B(l, !0), d = V(l, 2), f = (e) => {
			var t = Z0(), r = xn(t), i = B(r, !0), a = V(r, 2);
			Ua(a, 21, () => U(we), (e) => e.id, (e, t) => {
				var r = X0(), i = z(r), a = z(i), o = B(a, !0), s = B(V(a), !0);
				F(i);
				var c = V(i, 2), l = B(c, !0);
				F(r), H((e, n, r) => {
					q(o, U(t).title), q(s, e), c.disabled = !!U(ke), Y(c, "aria-label", n), q(l, r);
				}, [
					() => nh(U(t), U(_), n()),
					() => n()("确认提醒：", "Acknowledge: ") + U(t).title,
					() => n()("知道了", "Got it")
				]), W("click", i, () => We(U(t))), W("click", c, () => Ue(U(t))), K(e, r);
			}), F(a), H((e) => q(i, e), [() => n()("待确认提醒", "Unacknowledged reminders")]), K(e, t);
		};
		J(d, (e) => {
			U(we).length && e(f);
		});
		var p = V(d, 2), m = (e) => {
			var t = $0(), r = xn(t), i = B(r, !0);
			Ua(V(r, 2), 17, () => U(Ee), (e) => e.id, (e, t) => {
				var n = Q0(), r = B(n, !0);
				H(() => q(r, U(t).title)), W("click", n, () => We(U(t))), K(e, n);
			}), H((e) => q(i, e), [() => n()("按日期到期", "Due by date")]), K(e, t);
		};
		J(p, (e) => {
			U(Ee).length && e(m);
		});
		var h = V(p, 2), g = (e) => {
			var t = ev(), r = B(t, !0);
			H((e) => q(r, e), [() => U(Ce) ? n()("没有待处理的提醒", "No pending reminders") : n()("任务提醒已关闭", "Task reminders are off")]), K(e, t);
		};
		J(h, (e) => {
			U(t) || e(g);
		}), F(c), Fo(c, (e) => De = e, () => De), H((e, t) => {
			Y(i, "aria-label", e), q(u, t);
		}, [() => n()(`任务提醒 ${U(t)} 项`, `Task reminders: ${U(t)}`), () => n()("任务提醒", "Task reminders")]), K(e, r);
	}, s = (e) => {
		qm(e, {
			workspace: !0,
			get reminderBell() {
				return o;
			},
			get query() {
				return U(j);
			},
			set query(e) {
				R(j, e, !0);
			}
		});
	}, c = (e) => {
		var t = iv(), r = z(t);
		Ua(r, 21, () => U(fe), (e) => e.panel + e.id, (e, t) => {
			var n = nv(), r = z(n), i = z(r), a = B(i, !0), o = B(V(i));
			F(r), F(n), H((e) => {
				q(a, U(t).label), q(o, `${e ?? ""} · ${U(t).detail ?? ""}`);
			}, [() => U(l).find((e) => e.id === U(t).panel)?.name]), W("click", r, () => qe(U(t).panel, { itemId: U(t).id })), K(e, n);
		}, (e) => {
			var t = rv(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("没有找到匹配项目。", "No matching items.")]), K(e, t);
		}), F(r), F(t), H((e) => Y(t, "aria-label", e), [() => n()("搜索结果", "Search results")]), K(e, t);
	}, l = /* @__PURE__ */ I(() => [
		{
			id: "today",
			name: n()("今日工作台", "Today"),
			icon: $f
		},
		{
			id: "tasks",
			name: n()("任务清单", "Task list"),
			icon: np
		},
		{
			id: "board",
			name: n()("任务看板", "Task board"),
			icon: ap
		},
		{
			id: "calendar",
			name: n()("日历视图", "Calendar"),
			icon: mp
		},
		{
			id: "projects",
			name: n()("项目看板", "Projects"),
			icon: cp
		},
		{
			id: "files",
			name: n()("资料归档", "Files"),
			icon: dp
		},
		{
			id: "schedule",
			name: n()("日程安排", "Schedule"),
			icon: mp
		},
		{
			id: "reviews",
			name: n()("复盘中心", "Reviews"),
			icon: _p
		},
		{
			id: "notes",
			name: n()("工作纪要", "Notes"),
			icon: bp
		},
		{
			id: "people",
			name: n()("团队协同", "Team"),
			icon: Cp
		},
		{
			id: "settings",
			name: n()("系统设置", "Settings"),
			icon: Ep
		}
	]), u = /* @__PURE__ */ I(() => ({
		tasks: n()("新建任务", "New task"),
		projects: n()("新建项目", "New project"),
		files: n()("上传", "Upload"),
		schedule: n()("新建日程", "New event"),
		reviews: n()("发起复盘", "New review"),
		notes: n()("新建纪要", "New note"),
		people: n()("添加成员", "Add member")
	})), d = /* @__PURE__ */ I(() => ({
		calendar: n()("查看日程安排，规划工作时间", "See upcoming events and plan your time"),
		projects: n()("可视化管理项目进度", "Track project progress"),
		files: n()("统一管理项目资料与文档", "Organize project files and documents"),
		schedule: n()("管理工作日程，合理安排时间", "Manage your work schedule"),
		reviews: n()("总结经验，持续改进", "Capture lessons and next steps"),
		notes: n()("记录会议要点，沉淀知识", "Keep meeting notes and decisions"),
		people: n()("高效协作，共同前进", "Organize team records and discussions"),
		settings: n()("个性化配置，提升效率", "Set up your workbench")
	}));
	function f() {
		let e = location.hash.split("?")[0];
		return U(l).find((t) => "#" + t.id === e)?.id ?? (e === "#mine" ? "tasks" : !e && U(E).startInCalendar ? "calendar" : "today");
	}
	let p = "#tasks?status=pending";
	function m() {
		let e = new URLSearchParams(location.hash.split("?")[1]).get("scope");
		return e === "due" || e === "urgent" || e === "done" ? e : "";
	}
	let h = /* @__PURE__ */ L(cn(Fm())), g = /* @__PURE__ */ L(480), _ = /* @__PURE__ */ L(0), v = 0, y = 0, b = /* @__PURE__ */ L(void 0), x = "portico.personal-workbench.desktop-notifications";
	function S() {
		return window.isSecureContext && typeof Notification < "u" ? Notification.permission : "unsupported";
	}
	function C() {
		try {
			return localStorage.getItem(x) === "true";
		} catch {
			return !1;
		}
	}
	let w = /* @__PURE__ */ L(cn(S())), T = /* @__PURE__ */ L(cn(C())), ee = /* @__PURE__ */ L(cn(document.hidden || !document.hasFocus())), te = /* @__PURE__ */ new Set(), ne = /* @__PURE__ */ L(cn(m())), E = /* @__PURE__ */ L(cn({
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
	})), D = /* @__PURE__ */ L(cn(f())), re = /* @__PURE__ */ L(cn(new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "")), O = /* @__PURE__ */ L(void 0), ie = /* @__PURE__ */ L(cn(location.hash === p ? "pending" : "")), ae = /* @__PURE__ */ L(cn(location.hash === "#board?view=status" ? "status" : "matrix")), oe = /* @__PURE__ */ I(() => U(l).find((e) => e.id === U(D))), k = /* @__PURE__ */ I(() => U(D) in U(d) ? U(D) : null), se = /* @__PURE__ */ I(() => U(D) === "today" || U(D) === "board" || U(D) === "tasks" ? "tasks" : U(D) === "calendar" ? "schedule" : U(D) in U(u) ? U(D) : null), ce = /* @__PURE__ */ L(void 0), le, ue, A = /* @__PURE__ */ L(!1), j = /* @__PURE__ */ L(""), de = /* @__PURE__ */ I(() => U(j).trim().toLowerCase()), fe = /* @__PURE__ */ I(() => U(de) ? [
		...U(E).tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: Ds(n(), e.status)
		})),
		...U(E).projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...U(E).schedule.map((e) => ({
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
		].flatMap((e) => U(E)[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(U(de))) : []), M, pe = /* @__PURE__ */ L(void 0), me = !1, he = 0, N = 0;
	function ge() {
		return _e?.open || M?.hasDraft() || U(pe)?.hasDraft() || !!document.querySelector("dialog[open]");
	}
	async function P(e) {
		he++, N++;
		try {
			return await e();
		} finally {
			he--;
		}
	}
	let _e, ve, be = /* @__PURE__ */ L(void 0), xe = /* @__PURE__ */ L(void 0), Se = /* @__PURE__ */ L(0), Ce = /* @__PURE__ */ I(() => U(E).notifications?.tasks !== !1), we = /* @__PURE__ */ I(() => U(Ce) ? eh(U(E).tasks, U(_)) : []), Te = /* @__PURE__ */ I(() => U(we).filter((e) => $m(e, U(_)))), Ee = /* @__PURE__ */ I(() => U(Ce) ? U(E).tasks.filter((e) => e.status !== "completed" && !e.dueTime && e.dueDate && e.dueDate <= U(h)) : []), De, Oe = /* @__PURE__ */ I(() => U(Te)[0] ?? U(we)[0]), ke = /* @__PURE__ */ L(void 0), Ae = /* @__PURE__ */ L(void 0), je = /* @__PURE__ */ L(void 0), Me = /* @__PURE__ */ L(!0), Ne = /* @__PURE__ */ L(!1), Pe = /* @__PURE__ */ L(void 0);
	async function Fe() {
		if (!U(Ne)) {
			R(Ne, !0), R(Pe, void 0);
			try {
				await Af.logout(), location.replace("/login");
			} catch (e) {
				R(Pe, e, !0), R(Ne, !1);
			}
		}
	}
	let Ie = /* @__PURE__ */ L(0);
	function Le(e) {
		R(E, e.workspace, !0), R(h, e.today, !0), R(g, e.utcOffsetMinutes, !0), v = e.serverTime, R(b, U(b) ?? v, !0), y = Date.now(), R(_, v, !0), rn(Ie);
	}
	async function Re() {
		if (me || he || ge()) return !1;
		me = !0;
		let e = N;
		try {
			let t = await Af.workspace();
			return e !== N || ge() ? !1 : (Le(t), !0);
		} catch (e) {
			return R(je, (t) => Nf(e, t)), e?.status === 401 && location.replace("/login"), !1;
		} finally {
			R(Me, !1), me = !1;
		}
	}
	Re().then((e) => {
		e && !location.hash && R(D, f(), !0);
	});
	function ze() {
		let e = U(ee);
		Be(), e && !U(ee) && !U(Me) && Re();
	}
	function Be() {
		R(w, S(), !0), R(ee, document.hidden || !document.hasFocus(), !0), v && (R(_, v + Math.floor((Date.now() - y) / 1e3)), R(h, (/* @__PURE__ */ new Date((U(_) + U(g) * 60) * 1e3)).toISOString().slice(0, 10), !0));
	}
	async function Ve() {
		return typeof Notification > "u" || !window.isSecureContext ? "unsupported" : (R(w, await Notification.requestPermission(), !0), U(w));
	}
	function He(e) {
		R(T, e, !0);
		try {
			localStorage.setItem(x, String(e));
		} catch {}
	}
	async function Ue(e) {
		if (U(ke) || e.reminderAt == null || e.reminderVersion == null) return;
		let t = th(e);
		R(ke, t, !0), R(Ae, void 0);
		try {
			let { id: n, reminderVersion: r, reminderAt: i } = e;
			await P(() => Af.acknowledgeReminder(n, r, i));
			let a = U(E).tasks.find((e) => th(e) === t);
			a && (a.reminderAcknowledged = !0);
		} catch (e) {
			R(Ae, (t) => Nf(e, t));
		} finally {
			R(ke, void 0);
		}
	}
	async function We(e) {
		De?.matches(":popover-open") && De.hidePopover(), await qe("tasks", { itemId: e.id }), await Ye("tasks", void 0, e);
	}
	lr(() => {
		let e = U(b);
		if (e != null) for (let t of U(Te)) {
			let r = th(t);
			if (!(t.dueAt <= e || te.has(r)) && (te.add(r), U(T) && U(ee) && U(w) === "granted")) try {
				rh(n()("任务时间到了", "Task due now"), `${t.title}\n${nh(t, U(_), n())}`, r);
			} catch (e) {
				if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			}
		}
	}), lr(() => {
		let e = window.setInterval(Be, 2e3);
		return () => window.clearInterval(e);
	});
	function Ge() {
		le.open && !ue.getClientRects().length && (le.close(), U(ce)?.focus());
	}
	function Ke() {
		R(D, f(), !0), R(ie, location.hash === p ? "pending" : "", !0), R(ne, m(), !0), R(re, U(D) === "tasks" ? new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "" : "", !0), R(ae, location.hash === "#board?view=status" ? "status" : "matrix", !0), le.open && le.close(), R(j, ""), R(je, void 0);
	}
	async function qe(e, { create: t = !1, itemId: n, pending: r = !1, scope: i = "" } = {}) {
		let a = r ? p : i ? `#${e}?scope=${i}` : "#" + e;
		a !== location.hash && (e !== "today" || location.hash || U(E).startInCalendar) && history.pushState(null, "", a), Ke(), await Fi(), n && U(O) && e === "tasks" ? await U(O).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? U(ce))?.focus(), t && U(se) && await Ye(U(se)));
	}
	function Je(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), qe(t));
	}
	async function Ye(e, t, n, r, i) {
		N++, e === "tasks" ? (ve = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, R(be, t, !0), R(xe, n, !0), rn(Se), await Fi(), _e.showModal(), _e.querySelector("input[name=title]")?.focus()) : await M.open(e, r, i);
	}
	async function Xe(e, t) {
		if (window.confirm(n()(`删除「${t.title}」？此操作无法撤销。`, `Delete “${t.title}”? This cannot be undone.`))) try {
			await P(() => Af.deleteEntry(t.id)), U(E)[e] = U(E)[e].filter((e) => e.id !== t.id), R(je, (e) => e(`已移除：${t.title}`, `Removed: ${t.title}`));
		} catch (e) {
			R(je, (t) => Nf(e, t));
		}
	}
	async function $e(e) {
		let t = await P(() => Af.message(e));
		U(E).messages = [...U(E).messages ?? [], t];
	}
	async function et(e) {
		let t = U(E).messages?.find((t) => t.id === e);
		if (t) try {
			let n = await P(() => Af.like(e, !t.liked));
			U(E).messages = U(E).messages?.map((t) => t.id === e ? n : t);
		} catch (e) {
			R(je, (t) => Nf(e, t));
		}
	}
	async function tt(e) {
		Object.assign(U(E), await P(() => Af.saveSettings(e)));
	}
	async function nt(e, t) {
		try {
			let n = await P(() => Af.updateEntry(t.id, { completed: t.completed }));
			U(E)[e] = U(E)[e].map((e) => e.id === n.id ? n : e);
		} catch (e) {
			R(je, (t) => Nf(e, t));
		}
	}
	async function rt(e) {
		let t = U(xe), n = await P(() => t ? Af.updateTask(t.id, {
			...e,
			revision: t.revision,
			dueDate: e.dueDate ?? null,
			dueTime: e.dueTime ?? null,
			description: e.description ?? "",
			tags: e.tags ?? [],
			subtasks: e.subtasks ?? []
		}) : Af.createTask({
			...e,
			status: U(be)?.status
		}));
		U(E).tasks = t ? U(E).tasks.map((e) => e.id === t.id ? n : e) : [...U(E).tasks, n], _e.close(), R(je, (t) => t(`已保存：${e.title}`, `Saved: ${e.title}`));
	}
	async function it(e, t) {
		let n = U(E).tasks.find((t) => t.id === e);
		if (!n) return;
		let r = {
			...t,
			revision: n.revision
		};
		Object.hasOwn(t, "dueDate") && (r.dueDate = t.dueDate ?? null), Object.hasOwn(t, "dueTime") && (r.dueTime = t.dueTime ?? null);
		try {
			let t = await P(() => Af.updateTask(e, r));
			U(E).tasks = U(E).tasks.map((n) => n.id === e ? t : n);
		} catch (e) {
			R(je, (t) => Nf(e, t));
		}
	}
	async function at(e, t) {
		let n = U(E).tasks.find((t) => t.id === e);
		if (n && n.status !== t) try {
			let r = await P(() => Af.updateTask(e, {
				status: t,
				revision: n.revision
			}));
			U(E).tasks = U(E).tasks.map((t) => t.id === e ? r : t);
		} catch (e) {
			R(je, (t) => Nf(e, t));
		}
	}
	async function ot(e, t) {
		try {
			let n = new Set(e), r = U(E).tasks.filter((e) => n.has(e.id)).map(({ id: e, revision: t }) => ({
				id: e,
				revision: t
			}));
			if (r.length !== n.size) throw Error("Task selection is stale");
			let i = await P(() => Af.batchStatus(r, t));
			U(E).tasks = U(E).tasks.map((e) => i.find((t) => t.id === e.id) ?? e);
		} catch (e) {
			throw R(je, (t) => Nf(e, t)), e;
		}
	}
	async function st() {
		await Re() && R(je, (e) => e("工作台数据已刷新", "Workbench refreshed"));
	}
	var ct = fv();
	na("popstate", dn, Ke), na("hashchange", dn, Ke), na("focus", dn, ze), na("blur", dn, Be), na("resize", dn, Ge), na("storage", dn, (e) => {
		(e.key === x || e.key === null) && R(T, C(), !0);
	}), na("visibilitychange", fn, ze);
	var lt = xn(ct), ut = (e) => {
		var t = av(), r = B(t, !0);
		H((e) => q(r, e), [() => n()("工作台加载中…", "Loading workbench…")]), K(e, t);
	};
	J(lt, (e) => {
		U(Me) && e(ut);
	});
	var dt = V(lt, 2);
	let ft;
	var pt = z(dt), mt = z(pt), ht = z(mt);
	Gm(ht, {});
	var gt = V(ht, 1, !0);
	F(mt);
	var _t = V(mt, 2), vt = z(_t), yt = z(vt);
	Mp(yt, {
		size: 20,
		"aria-hidden": "true"
	});
	var bt = V(yt, 1, !0);
	F(vt), Fo(vt, (e) => ue = e, () => ue), F(_t);
	var xt = V(_t, 2);
	a(z(xt)), F(xt);
	var St = V(xt, 2), Ct = z(St), wt = z(Ct);
	q0(wt, {
		size: 18,
		"aria-hidden": "true"
	});
	var Tt = V(wt, 1, !0);
	F(Ct), F(St), ye(2), F(pt);
	var Et = V(pt, 2), Dt = z(Et), Ot = (e) => {
		var t = ov(), r = B(t, !0);
		H((e) => q(r, e), [() => Nf(U(Pe), n())]), K(e, t);
	};
	J(Dt, (e) => {
		U(Pe) && e(Ot);
	});
	var kt = V(Dt, 2), At = (e) => {
		var t = av(), r = B(t, !0);
		H((e) => q(r, e), [() => U(je)(n())]), K(e, t);
	};
	J(kt, (e) => {
		U(je) && e(At);
	});
	var jt = V(kt, 2), Mt = B(jt, !0), Nt = V(jt, 2), Pt = (e) => {
		let t = /* @__PURE__ */ I(() => U(Oe)), r = /* @__PURE__ */ I(() => $m(U(t), U(_)));
		var i = cv();
		let a;
		var o = z(i), s = z(o);
		Xf(z(s), {
			size: 22,
			"aria-hidden": "true"
		}), F(s);
		var c = V(s, 2), l = z(c), u = B(l, !0), d = V(l, 2), f = z(d), p = B(f, !0), m = B(V(f), !0);
		F(d), F(c), F(o);
		var h = V(o, 2), g = z(h), v = (e) => {
			Cf(e, {
				variant: "ghost",
				popovertarget: "pw-reminders",
				children: (e, t) => {
					ye();
					var r = ha();
					H((e) => q(r, e), [() => n()(`全部提醒（${U(we).length}）`, `All reminders (${U(we).length})`)]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		J(g, (e) => {
			U(we).length > 1 && e(v);
		});
		var y = V(g, 2);
		Cf(y, {
			variant: "outline",
			onclick: () => We(U(t)),
			children: (e, t) => {
				ye();
				var r = ha();
				H((e) => q(r, e), [() => n()("查看任务", "View task")]), K(e, r);
			},
			$$slots: { default: !0 }
		});
		var b = V(y, 2);
		{
			let e = /* @__PURE__ */ I(() => !!U(ke));
			Cf(b, {
				get disabled() {
					return U(e);
				},
				onclick: () => Ue(U(t)),
				children: (e, t) => {
					ye();
					var r = ha();
					H((e) => q(r, e), [() => n()("知道了", "Got it")]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		F(h);
		var x = V(h, 2), S = (e) => {
			var t = sv(), r = B(t, !0);
			H((e) => q(r, e), [() => U(Ae)(n())]), K(e, t);
		};
		J(x, (e) => {
			U(Ae) && e(S);
		}), F(i), H((e, n) => {
			a = $a(i, 1, "pw-reminder-banner", null, a, { due: U(r) }), q(u, e), q(p, U(t).title), q(m, n);
		}, [() => U(r) ? n()("任务已到时间", "Task due now") : n()("任务即将到期", "Task due soon"), () => nh(U(t), U(_), n())]), K(e, i);
	};
	J(Nt, (e) => {
		U(Oe) && e(Pt);
	});
	var Ft = V(Nt, 2), It = (e) => {
		{
			let t = /* @__PURE__ */ I(() => U(E).name || n()("工作伙伴", "Work partner"));
			Fo(g_(e, {
				get tasks() {
					return U(E).tasks;
				},
				get projects() {
					return U(E).projects;
				},
				get today() {
					return U(h);
				},
				get now() {
					return U(_);
				},
				get reminderBell() {
					return o;
				},
				get owner() {
					return U(t);
				},
				setStatus: at,
				batchStatus: ot,
				createTask: (e, t) => {
					e.focus({ preventScroll: !0 }), Ye("tasks", t);
				},
				editTask: (e, t) => {
					t.focus({ preventScroll: !0 }), Ye("tasks", void 0, e);
				},
				get heading() {
					return U(ce);
				},
				set heading(e) {
					R(ce, e, !0);
				},
				get project() {
					return U(re);
				},
				set project(e) {
					R(re, e, !0);
				},
				get filter() {
					return U(ie);
				},
				set filter(e) {
					R(ie, e, !0);
				},
				get scope() {
					return U(ne);
				},
				set scope(e) {
					R(ne, e, !0);
				}
			}), (e) => R(O, e, !0), () => U(O));
		}
	}, Lt = (e) => {
		{
			let t = /* @__PURE__ */ I(() => U(de) ? c : void 0);
			Pg(e, {
				get tasks() {
					return U(E).tasks;
				},
				get projects() {
					return U(E).projects;
				},
				get today() {
					return U(h);
				},
				get initialView() {
					return U(ae);
				},
				update: it,
				get toolbar() {
					return s;
				},
				get searchResults() {
					return U(t);
				},
				createTask: (e, t, n) => {
					t.focus({ preventScroll: !0 }), Ye("tasks", {
						...e,
						status: n
					});
				},
				get heading() {
					return U(ce);
				},
				set heading(e) {
					R(ce, e, !0);
				}
			});
		}
	}, Rt = (e) => {
		wh(e, {
			get data() {
				return U(E);
			},
			get today() {
				return U(h);
			},
			get now() {
				return U(_);
			},
			get reminderBell() {
				return o;
			},
			open: qe,
			refresh: st,
			createTask: (e, t) => {
				e.focus({ preventScroll: !0 }), Ye("tasks", t);
			},
			editTask: (e, t) => {
				t.focus({ preventScroll: !0 }), Ye("tasks", void 0, e);
			},
			setStatus: at,
			get heading() {
				return U(ce);
			},
			set heading(e) {
				R(ce, e, !0);
			}
		});
	}, zt = (e) => {
		var t = dv(), r = z(t), i = z(r), a = z(i), s = B(a, !0);
		Fo(a, (e) => R(ce, e), () => U(ce));
		var c = B(V(a), !0);
		F(i);
		var l = V(i, 2), f = z(l);
		o(f);
		var p = V(f, 2), m = (e) => {
			var t = lv(), r = xn(t), i = z(r);
			kp(i, {
				size: 20,
				"aria-hidden": "true"
			});
			var a = V(i);
			yo(a), F(r);
			var o = V(r, 2);
			Gm(z(o), {}), F(o);
			var s = V(o, 2);
			zp(z(s), {}), F(s), H((e, t, n) => {
				Y(a, "aria-label", e), Y(a, "placeholder", t), Y(o, "aria-label", n);
			}, [
				() => n()(`搜索${U(oe).name}`, `Search ${U(oe).name.toLowerCase()}`),
				() => n()(`搜索${U(oe).name}…`, `Search ${U(oe).name.toLowerCase()}…`),
				() => n()("外观设置", "Appearance")
			]), Ao(a, () => U(j), (e) => R(j, e)), K(e, t);
		};
		J(p, (e) => {
			U(k) !== "settings" && e(m);
		});
		var g = V(p, 2), _ = (e) => {
			var t = uv(), n = z(t);
			Fp(n, {
				size: 18,
				"aria-hidden": "true"
			});
			var r = V(n, 1, !0);
			F(t), H(() => q(r, U(u)[U(se)])), W("click", t, () => U(se) && Ye(U(se))), K(e, t);
		};
		J(g, (e) => {
			U(se) && U(k) !== "projects" && U(k) !== "calendar" && e(_);
		}), F(l), F(r);
		var v = V(r, 2), y = (e) => {
			{
				let t = /* @__PURE__ */ I(() => U(D) === "calendar");
				f1(e, {
					get appointments() {
						return U(E).schedule;
					},
					get today() {
						return U(h);
					},
					get calendar() {
						return U(t);
					},
					get query() {
						return U(j);
					},
					create: (e) => Ye("schedule", void 0, void 0, void 0, e)
				});
			}
		}, b = (e) => {
			E1(e, {
				get projects() {
					return U(E).projects;
				},
				get tasks() {
					return U(E).tasks;
				},
				get today() {
					return U(h);
				},
				get query() {
					return U(j);
				},
				create: () => Ye("projects")
			});
		}, x = (e) => {
			let t = /* @__PURE__ */ I(() => U(D));
			var n = ga();
			Ea(xn(n), () => U(t), (e) => {
				s0(e, {
					get kind() {
						return U(t);
					},
					get entries() {
						return U(E)[U(t)];
					},
					get query() {
						return U(j);
					},
					get today() {
						return U(h);
					},
					create: () => Ye(U(t)),
					edit: (e) => Ye(U(t), void 0, void 0, e),
					remove: (e) => Xe(U(t), e),
					update: (e) => nt(U(t), e)
				});
			}), K(e, n);
		}, S = (e) => {
			{
				let t = /* @__PURE__ */ I(() => U(E).messages ?? []), n = /* @__PURE__ */ I(() => U(E).notifications?.messages);
				S0(e, {
					get people() {
						return U(E).people;
					},
					get files() {
						return U(E).files;
					},
					get messages() {
						return U(t);
					},
					get query() {
						return U(j);
					},
					send: $e,
					toggleLike: et,
					get messagesEnabled() {
						return U(n);
					}
				});
			}
		}, C = (e) => {
			var t = ga(), n = xn(t), r = (e) => {
				var t = ga();
				Ea(xn(t), () => U(Ie), (e) => {
					Fo(W0(e, {
						get data() {
							return U(E);
						},
						save: tt,
						get desktopNotificationPermission() {
							return U(w);
						},
						get desktopNotifications() {
							return U(T);
						},
						enableDesktopNotifications: Ve,
						setDesktopNotifications: He
					}), (e) => R(pe, e, !0), () => U(pe));
				}), K(e, t);
			};
			J(n, (e) => {
				U(Me) || e(r);
			}), K(e, t);
		};
		J(v, (e) => {
			U(D) === "calendar" || U(D) === "schedule" ? e(y) : U(D) === "projects" ? e(b, 1) : U(D) === "files" || U(D) === "reviews" || U(D) === "notes" ? e(x, 2) : U(D) === "people" ? e(S, 3) : U(D) === "settings" && e(C, 4);
		}), F(t), H(() => {
			q(s, U(oe).name), q(c, U(d)[U(k)]);
		}), K(e, t);
	};
	J(Ft, (e) => {
		U(D) === "tasks" ? e(It) : U(D) === "board" ? e(Lt, 1) : U(D) === "today" ? e(Rt, 2) : U(k) && e(zt, 3);
	}), F(Et), F(dt);
	var Bt = V(dt, 2);
	{
		let e = /* @__PURE__ */ I(() => !!U(ke));
		B_(Bt, {
			get dueTasks() {
				return U(Te);
			},
			get openedAt() {
				return U(b);
			},
			get acknowledging() {
				return U(e);
			},
			get error() {
				return U(Ae);
			},
			acknowledge: Ue,
			view: We
		});
	}
	var Vt = V(Bt, 2), Ht = z(Vt), Ut = z(Ht), Wt = B(Ut, !0), Gt = V(Ut), Kt = B(Gt, !0);
	F(Ht);
	var qt = V(Ht, 2);
	a(z(qt)), F(qt), F(Vt), Fo(Vt, (e) => le = e, () => le);
	var Jt = V(Vt, 2);
	Ea(z(Jt), () => U(Se), (e) => {
		I_(e, {
			get projects() {
				return U(E).projects;
			},
			get defaults() {
				return U(be);
			},
			get existing() {
				return U(xe);
			},
			get utcOffsetMinutes() {
				return U(g);
			},
			close: () => _e.close(),
			save: rt
		});
	}), F(Jt), Fo(Jt, (e) => _e = e, () => _e), Fo(L1(V(Jt, 2), {
		get labels() {
			return U(u);
		},
		get today() {
			return U(h);
		},
		get data() {
			return U(E);
		},
		onSaved: (e) => R(je, e, !0)
	}), (e) => M = e, () => M), H((e, t, n, r, i, a, o, s, c) => {
		ft = $a(dt, 1, "pw-shell list-shell", null, ft, {
			compact: U(E).compact,
			"board-shell": U(D) === "board"
		}), q(gt, e), Y(vt, "aria-label", t), Y(vt, "aria-expanded", U(A)), q(bt, n), Y(xt, "aria-label", r), Ct.disabled = U(Ne), q(Tt, i), q(Mt, a), q(Wt, o), q(Kt, s), Y(qt, "aria-label", c);
	}, [
		() => n()("个人工作台", "Workbench"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("菜单", "Menu"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("退出登录", "Sign out"),
		() => U(Oe) ? n()(`${U(we).length} 项待确认提醒：${U(Oe).title}`, `${U(we).length} pending ${U(we).length === 1 ? "reminder" : "reminders"}: ${U(Oe).title}`) : "",
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("关闭", "Close"),
		() => n()("工作台菜单", "Workbench menu")
	]), W("click", mt, (e) => Je(e, "today")), W("click", vt, () => {
		le.showModal(), R(A, !0);
	}), W("click", Ct, Fe), na("close", Vt, () => R(A, !1)), W("click", Gt, () => le.close()), na("close", Jt, () => ve?.focus({ preventScroll: !0 })), K(e, ct), Qe(), i();
}
ra(["click"]);
// src/main.ts
var mv = document.querySelector("#personal-workbench"), hv, gv, _v, vv = !1, yv = !1, bv = {
	login: ["登录 · AutoOwl", "Sign in · AutoOwl"],
	register: ["注册 · AutoOwl", "Sign up · AutoOwl"],
	workbench: ["个人工作台 · Portico", "Workbench · Portico"]
};
function xv(e) {
	let [t, n] = bv[e];
	document.title = _v(t, n);
}
Cs.subscribe((e) => {
	document.documentElement.lang = e;
}), ws.subscribe((e) => {
	_v = e, gv && xv(gv);
});
function Sv(e) {
	if (e === "register" && !vv && !yv && (e = "login"), e === gv) return;
	gv = e, xv(e), hv &&= (Ca(hv), void 0), mv.replaceChildren();
	let t = (e) => {
		e === "workbench" ? location.assign("/personal-workbench") : (history.pushState(null, "", e === "login" ? "/login" : "/register"), Sv(e));
	};
	hv = e === "login" ? ya(Rf, {
		target: mv,
		props: {
			switchTo: t,
			canRegister: wv
		}
	}) : e === "register" ? ya(qf, {
		target: mv,
		props: { switchTo: t }
	}) : ya(pv, { target: mv });
}
function Cv() {
	return location.pathname === "/register" || location.hash === "#register" ? "register" : location.pathname === "/personal-workbench" || location.hash === "#today" || location.hash.startsWith("#tasks") ? "workbench" : "login";
}
var wv = zo(!1);
function Tv() {
	wv.set(vv || yv), gv === "login" && Cv() === "register" && Sv("register");
}
Uf.subscribe((e) => {
	vv = e !== null, Tv();
}), Af.access().then((e) => {
	yv = e?.browserRegistration === !0, Tv();
}, () => {}), window.addEventListener("popstate", () => Sv(Cv())), window.addEventListener("hashchange", () => {
	gv !== "workbench" && Sv(Cv());
}), Sv(Cv());
