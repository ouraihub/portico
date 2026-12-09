// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/utils.js
var e = Array.isArray, t = Array.prototype.indexOf, n = Array.prototype.includes, r = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible;
function d(e) {
	return typeof e == "function";
}
var f = () => {};
function p(e) {
	return e();
}
function m(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function h() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function g(e, t, n = !1) {
	return e === void 0 ? n ? t() : t : e;
}
function _(e, t) {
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
var v = 1 << 24, y = 1024, b = 2048, x = 4096, S = 8192, C = 16384, w = 32768, T = 1 << 25, E = 65536, ee = 1 << 19, te = 1 << 20, ne = 1 << 25, re = 1 << 21, ie = 1 << 22, D = 1 << 23, O = 1 << 26, ae = Symbol("$state"), oe = Symbol("component"), k = Symbol("legacy props"), se = Symbol("attributes"), ce = Symbol("class"), le = Symbol("style"), ue = Symbol("text"), A = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var j = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), de = {}, fe = Symbol("uninitialized"), M = "http://www.w3.org/2000/svg";
function pe() {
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
var N = !1;
function _e(e) {
	N = e;
}
var P;
function ve(e) {
	if (e === null) throw me(), de;
	return P = e;
}
function ye() {
	return ve(/* @__PURE__ */ xn(P));
}
function F(e) {
	if (N) {
		if (/* @__PURE__ */ xn(P) !== null) throw me(), de;
		P = e;
	}
}
function be(e = 1) {
	if (N) {
		for (var t = e, n = P; t--;) n = /* @__PURE__ */ xn(n);
		P = n;
	}
}
function xe(e = !0) {
	for (var t = 0, n = P;;) {
		if (jn(n) === 8) {
			var r = Vn(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ xn(n);
		e && Rn(n), n = i;
	}
}
function Se(e) {
	if (!e || jn(e) !== 8) throw me(), de;
	return Vn(e) ?? "";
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
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/index.js
var Re = !1;
function ze() {
	Re = !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var Be = [];
function Ve() {
	var e = Be;
	Be = [], m(e);
}
function He(e) {
	if (Be.length === 0 && !Dt) {
		var t = Be;
		queueMicrotask(() => {
			t === Be && Ve();
		});
	}
	Be.push(e);
}
function Ue() {
	for (; Be.length > 0;) Ve();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/status.js
var We = ~(b | x | y);
function Ge(e, t) {
	e.f = e.f & We | t;
}
function Ke(e) {
	e.f & 512 || e.edges === null ? Ge(e, y) : Ge(e, x);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/context.js
function qe(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function Je(e, t) {
	return e === null && Ee(t), e.c ??= new Map(qe(e) || void 0);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/context.js
var Ye = null;
function Xe(e) {
	Ye = e;
}
function Ze(e) {
	return Je(Ye, "getContext").get(e);
}
function Qe(e, t = !1, n) {
	Ye = {
		p: Ye,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: Gr,
		l: Re && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function $e(e) {
	var t = Ye, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) dr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Ye = t.p, et(e);
}
function et(e = {}) {
	return i(e, oe, { value: !0 }), e;
}
function tt() {
	return !Re || Ye !== null && Ye.l === null;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var nt = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function rt(e, t, n, r) {
	r(t.map(tt() ? at : st));
}
function it(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function at(e) {
	var t = 2 | b;
	return Gr !== null && (Gr.f |= ee), {
		ctx: Ye,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Ce,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: fe,
		wv: 0,
		parent: Gr,
		ac: null
	};
}
var ot = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function I(e) {
	let t = /* @__PURE__ */ at(e);
	return Jr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function st(e) {
	let t = /* @__PURE__ */ at(e);
	return t.equals = Te, t;
}
function ct(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Cr(t[n]);
	}
}
function lt(e) {
	var t = Gr, n = e.parent;
	if (!Rr && n !== null && e.v !== fe && n.f & 24576) return pe(), Ke(e), e.v;
	Kr(n);
	try {
		return ct(e), Si(e);
	} finally {
		Kr(t);
	}
}
function ut(e) {
	var t = e;
	if (gi(t)) {
		var n = wt?.records, r = n?.get(t);
		r !== void 0 && pi(r.deps, r.dv) ? (n.delete(t), ki(t, r)) : lt(t);
	}
}
function dt(e) {
	var t = Ct, n = t.get(e);
	if (n !== void 0 || ai !== null && !(e.f & 512) && (n = li(e), n !== void 0)) return n;
	var r = oi, i = wt, a = St.get(e), o = a ?? e, s = a === void 0 ? (e.f & O) !== 0 : a.assigned, c = i.get_record(e);
	return s && !mi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && pi(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && pi(e.deps, e.dv) ? n = e : (lt(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : ai !== null && ui(e, n, r), n;
}
function ft(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Pi(t), xr(t));
}
function pt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Fi(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var mt = null, ht = null, gt = null, _t = null, vt = null;
function yt(e) {
	vt = e;
}
function bt(e) {
	var t = vt = {
		reverted_values: new Map(vt?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: vt
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function xt(e) {
	for (var t = vt; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var St = null, Ct = null, wt = null, Tt = null, Et = /* @__PURE__ */ new Set(), Dt = !1, Ot = null, kt = null, At = 0, jt = null, Mt = 0, Nt = 1, Pt = null, Ft = class e {
	id = Nt++;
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
		ht === null ? mt = ht = this : (ht.next = this, this.prev = ht), ht = this;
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
			!(n & 24576) && !this.#d(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, x), this.revalidate_branch(t));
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
					t.f ^= y;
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
		if (gt = _t = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (vt?.derived_cache.clear(), this.started = !0, Pt = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#S(e, t);
			this.#a.clear();
		}
		this.activate();
		for (var n = Ot = [], r = [], i = kt = []; this.#o.length > 0;) {
			At++ > 1e3 && (this.#w(), Lt());
			for (let e of this.#f()) try {
				this.#h(e, n, r);
			} catch (t) {
				throw qt(e, !0), this.#u() || this.discard(), t;
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (gt = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, x);
		}
		if (Ot = null, kt = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, it).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
			for (let e of this.#s) qt(e);
			return i.length > 0 ? gt : null;
		}
		let l = this.#g();
		if (l) return this.#b(r), this.#b(n), l.#v(this), l;
		this.#C(!0), this.#x(this.#e);
		var u = Rt, d = zt;
		try {
			Rt = !0, Ut(n, Ut(r));
		} finally {
			Rt = u, zt = d;
		}
		this.#i?.resolve();
		var f = gt;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && vt !== null) for (let [e, t] of vt.reverted_values) f.previous.get(e)?.wv !== t.wv && vt.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= y;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= y : i & 4 ? t.push(r) : gi(r) && Fi(r);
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
			var n = e[t], r = n.f & (b | x);
			r !== 0 && (this.#y(n, n.dv === null ? x : r), Ge(n, y));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Wt(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === fe && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & D) !== 0,
			assigned: (e.f & O) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Rr ? xt(e) : a !== void 0 && (vt?.reverted_values.set(e, a), vt?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : di(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ie) !== 0
		};
		this.current.set(e, s), Rt && (zt ??= /* @__PURE__ */ new Set()).add(e), St?.set(e, s), n && si(), Ct?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Gt(e, s), n || (jt = null, Mt = 0, this.mark(e, b, i), jt = null, pr && Jt.size > 0 && Yt === 0 && nn());
	}
	deactivate() {
		gt = _t = St = Ct = wt = null;
	}
	flush() {
		var e = bt(this.previous);
		try {
			if (this.#p(), Et.size > 0) for (let e of Et) Et.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			At = 0, Tt = null, Ot = null, kt = null, vt = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#x(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(ot);
		this.#w(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		this.#e.set(e, Vt?.size ? Vt : null);
	}
	ondiscard(e) {
		this.#t.set(e, Vt?.size ? Vt : null);
	}
	#x(e) {
		Vi(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = bt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					vt = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= h()).promise;
	}
	static ensure() {
		if (gt === null) {
			let t = gt = new e();
			_t === null && !Dt && He(() => {
				t.started || t.flush();
			});
		}
		return gt;
	}
	activate() {
		gt = this, wt = this, Pt !== this.id && (Pt = null), St = Ct = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = tt(), a = r.length;
			if (Mt += a, Mt > 1e5 && jt === null && (jt = /* @__PURE__ */ new Set()), jt !== null) {
				if (jt.has(e)) return;
				jt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== Gr) {
					var l = (c & b) === 0;
					if (pr && c & 131072) this.is_fork || (l && Ge(s, t), Jt.add(s));
					else if (c & 2) {
						l && Ge(s, t);
						var u = s;
						Ct?.delete(u), this.mark(u, x, n);
					} else if (l) {
						var d = s;
						c & 16 && Bt !== null && (Ge(d, t), Bt.add(d)), n === null ? this.schedule(d, t) : (Ge(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Tt = e, wt !== null && wt !== this && e !== Hr) this.#y(e, e.f & 2097152 ? t : x);
		else {
			if (_t !== this && Hr === null) {
				if (this.prev !== null || this.next !== null || this.is_fork) {
					this.#y(e, x);
					return;
				}
				t = x;
			}
			this.#S(e, t);
		}
	}
	#S(e, t) {
		e.f & 2048 || Ge(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && yi(i) && !yi(r);
				if (e && !n && (ki(r, i), r.f & 4194304)) for (let e = mt; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(ot);
				ji(r);
			}
		}
	}
	#w() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? mt = t : e.next = t, t === null ? ht = e : t.prev = e, this.linked = !1, this.#C();
		}
	}
};
function It(e) {
	var t = Dt, n = wt === gt ? null : wt;
	Dt = !0;
	try {
		var r;
		for (e && (It(), r = e());;) {
			if (Ue(), gt === null) return r;
			gt.flush();
		}
	} finally {
		Dt = t, wt = n;
	}
}
function Lt() {
	try {
		je();
	} catch (e) {
		ir(e, Tt);
	}
}
var Rt = !1, zt = null, Bt = null, Vt = null;
function Ht(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Ut(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !gt?.is_skipped(i) && !Ht(i) && gi(i)) {
			Bt = /* @__PURE__ */ new Set();
			var a = ei;
			if (Fi(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Tr(i), Bt?.size > 0) {
				var o = vt;
				t !== null && bt(t);
				var s = Vt;
				Vt = new Map(t);
				try {
					for (let e of Bt) {
						if (e.f & 24576 || gt?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Bt.has(n) && (Bt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || gt?.is_skipped(n) || Fi(n);
						}
					}
				} finally {
					Vt = s, Bt?.clear(), vt = o;
				}
			}
			if (ei !== a && gt !== null && zt !== null) for (let e of zt) {
				var c = gt.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		zt?.clear();
	}
	return Bt = null, t;
}
function Wt(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function Gt(e, t) {
	si(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | D : e.f & ~D, e.f & 2 && (e.f |= O, Ke(e));
}
function Kt(e) {
	var t = St, n = Ct, r = wt;
	St = Ct = wt = null;
	try {
		e();
	} finally {
		St = t, Ct = n, wt = r;
	}
}
function qt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		Ge(e, y);
		for (var n = e.first; n !== null;) qt(n, t), n = n.next;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dev/tracing.js
var Jt = /* @__PURE__ */ new Set(), Yt = 0;
function Xt(e, t) {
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
function L(e, t) {
	let n = Xt(e, t);
	return Jr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Zt(e, t = !1, n = !0) {
	let r = Xt(e);
	return t || (r.equals = Te), Re && n && Ye !== null && Ye.l !== null && (Ye.l.s ??= []).push(r), r;
}
function Qt(e) {
	Hr !== null && (!Ur || Hr.f & 131072) && tt() && Hr.f & 4325394 && (qr === null || !qr.has(e)) && Ie();
}
function R(e, t, n = !1) {
	return Qt(e), $t(e, t, n);
}
function $t(e, t, n = !1) {
	return tn(e, n ? ln(t) : t, kt);
}
function en(e, t) {
	return Qt(e), tn(e, t, kt);
}
function tn(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = St?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Ft.ensure();
		(e.f & 67110914) == 2050 && lt(e), a.capture(e, t, r, !1, n), tt() && Gr !== null && Gr.f & 1024 && !(Gr.f & 96) && (Qr === null ? $r([e]) : Qr.push(e));
	} else Rr && xt(e);
	return t;
}
function nn() {
	Kt(rn);
}
function rn() {
	for (let e of Jt) {
		e.f & 1024 && Ge(e, x);
		let t;
		try {
			t = gi(e);
		} catch {
			t = !0;
		}
		t && Fi(e);
	}
	Jt.clear();
}
function an(e, t = 1) {
	var n = U(e), r = t === 1 ? n++ : n--;
	return en(e, n), r;
}
function on(e) {
	$t(e, e.v + 1);
}
function sn(e) {
	return (St?.get(e) ?? e).v;
}
function cn(e) {
	return ((Rr && e.wv <= zr ? vt?.reverted_values.get(e) : void 0) ?? St?.get(e) ?? e).v;
}
function ln(t) {
	if (typeof t != "object" || !t || ae in t || oe in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ L(0), u = null, d = ni, f = (e) => {
		if (ni === d) return e();
		var t = Hr, n = ni;
		Wr(null), ri(d);
		var r = e();
		return Wr(t), ri(n), r;
	};
	i && r.set("length", /* @__PURE__ */ L(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : fe, n = /* @__PURE__ */ L(e, u);
		try {
			n.v = ln(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Pe(), Qt(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ L(n.value, u);
				return r.set(t, e), e;
			}) : $t(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			Qt(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && ($t(n, fe), on(o)), !0;
		},
		get(e, n, i) {
			if (n === ae) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ L(ln(s ? e[n] : fe), u)), r.set(n, o)), o !== void 0) {
				var c = U(o);
				return c === fe ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = U(i);
				if (a === fe) return;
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
			if (t === ae) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (Gr !== null || Hr !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ L(i ? ln(e[t]) : fe, u)), r.set(t, n)), U(n) !== fe) : i;
		},
		set(e, t, n, s) {
			Qt(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < sn(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && $t(d, fe);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), $t(c, ln(n)), r.set(t, c));
			else {
				l = sn(c) !== fe;
				var h = f(() => ln(n));
				$t(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= sn(g) && $t(g, _ + 1);
				}
				on(o);
			}
			return !0;
		},
		ownKeys(e) {
			U(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || cn(t) !== fe;
			});
			for (var [n, i] of r) cn(i) !== fe && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Fe();
		}
	});
}
function un(e) {
	try {
		if (typeof e == "object" && e && ae in e) return e[ae];
	} catch {}
	return e;
}
function dn(e, t) {
	return Object.is(un(e), un(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var fn, pn, mn = Me, hn = Me;
function gn() {
	if (fn === void 0) {
		fn = window, pn = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		mn = a(t, "firstChild").get, hn = a(t, "nextSibling").get, u(e) && (e[ce] = void 0, e[se] = null, e[le] = void 0, e.__e = void 0), u(n) && (n[ue] = void 0);
	}
}
function _n(e) {
	return document.createTextNode(e);
}
function vn() {
	return document.createTextNode("");
}
function yn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function bn(e) {
	return mn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function xn(e) {
	return hn.call(e);
}
function z(e, t) {
	if (!N) return /* @__PURE__ */ bn(e);
	var n = /* @__PURE__ */ bn(P);
	if (n === null) n = Fn(P, vn());
	else if (t && jn(n) !== 3) {
		var r = vn();
		return In(n, r), ve(r), r;
	}
	return t && kn(n), ve(n), n;
}
function Sn(e, t = !1) {
	if (!N) {
		var n = /* @__PURE__ */ bn(e);
		return An(n) && Vn(n) === "" ? /* @__PURE__ */ xn(n) : n;
	}
	if (t) {
		if (jn(P) !== 3) {
			var r = vn();
			return P && In(P, r), ve(r), r;
		}
		kn(P);
	}
	return P;
}
function B(e, t = !1) {
	if (!N) return /* @__PURE__ */ bn(e);
	var n = z(e, t);
	return F(e), n;
}
function V(e, t = 1, n = !1) {
	let r = N ? P : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ xn(r);
	if (!N) return r;
	if (n) {
		if (jn(r) !== 3) {
			var a = vn();
			return r === null ? i && Ln(i, a) : In(r, a), ve(a), a;
		}
		kn(r);
	}
	return ve(r), r;
}
function Cn(e) {
	e.textContent = "";
}
function wn() {
	return Vt !== null && (Gr.f & w) !== 0;
}
function Tn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function En() {
	return document.createDocumentFragment();
}
function Dn(e = "") {
	return document.createComment(e);
}
function On(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function kn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && jn(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function An(e) {
	return e instanceof Comment;
}
function jn(e) {
	if (e != null) return e.nodeType;
}
function Mn(e) {
	return e.nodeName;
}
function Nn(e) {
	return e.lastChild;
}
function Pn(e) {
	return e.parentNode;
}
function Fn(e, t) {
	return e.appendChild(t);
}
function In(e, t) {
	e.before(t);
}
function Ln(e, t) {
	e.after(t);
}
function Rn(e) {
	e.remove();
}
function zn(e, t) {
	return e.removeChild(t);
}
function Bn(e, t) {
	e.nodeValue = t;
}
function Vn(e) {
	return e.nodeValue;
}
function Hn(e, t) {
	e.value = t ?? "";
}
function Un(e, t) {
	e.checked = t;
}
function Wn(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function Gn(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function Kn(e, t) {
	return e.getAttribute(t);
}
function qn(e, t) {
	e.removeAttribute(t);
}
function Jn(e, t) {
	return e.hasAttribute(t);
}
function Yn(e, t) {
	e.innerHTML = t;
}
function Xn(e, t) {
	return document.importNode(e, t);
}
function Zn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Qn(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function $n(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function er(e, t) {
	e.style.removeProperty(t);
}
function tr(e, t) {
	e.style.cssText = t;
}
function nr(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/error-handling.js
function rr(e) {
	var t = Gr;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ir(e, t);
}
function ir(e, t) {
	if (e === de) throw e;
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
function ar(e) {
	Gr === null && (Hr === null && Ae(e), ke()), Rr && Oe(e);
}
function or(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function sr(e, t) {
	var n = Gr;
	n !== null && n.f & 8192 && (e |= S);
	var r = {
		ctx: Ye,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | b | 512,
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
		r: nt
	}, i = r;
	if (e & 4) Ot === null ? Ft.ensure().schedule(r, b) : Ot.push(r);
	else if (t !== null) {
		try {
			Fi(r);
		} catch (e) {
			throw Cr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= E));
	}
	if (i !== null && (i.parent = n, n !== null && or(i, n), Hr !== null && Hr.f & 2 && !(e & 64))) {
		var a = Hr;
		(a.effects ??= []).push(i);
	}
	return r;
}
function cr() {
	return Hr !== null && !Ur;
}
function lr(e) {
	let t = sr(8, null);
	return Ge(t, y), t.teardown = e, t;
}
function ur(e) {
	ar("$effect");
	var t = Gr.f;
	if (!Hr && t & 32 && Ye !== null && !Ye.i) {
		var n = Ye;
		(n.e ??= []).push(e);
	} else return dr(e);
}
function dr(e) {
	return sr(4 | te, e);
}
function fr(e) {
	return ar("$effect.pre"), sr(8 | te, e);
}
var pr = !1;
function mr(e) {
	Ft.ensure();
	let t = sr(64 | ee, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Er(t, () => {
			Cr(t), n(void 0);
		}) : (Cr(t), n(void 0));
	});
}
function hr(e) {
	return sr(4, e);
}
function gr(e, t = 0) {
	return sr(8 | t, e);
}
function H(e, t = [], n = [], r = []) {
	rt(r, t, n, (t) => {
		sr(8, () => {
			e(...t.map(U));
		});
	});
}
function _r(e, t = 0) {
	return sr(16 | t, e);
}
function vr(e, t = 0) {
	return sr(v | t, e);
}
function yr(e) {
	return sr(32 | ee, e);
}
function br(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Rr, r = zr, i = vt, a = Hr;
		Br(!0), Wr(null);
		try {
			t.call(null);
		} catch (t) {
			ir(t, e.parent);
		} finally {
			Br(n, r), yt(i), Wr(a);
		}
	}
}
function xr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : Cr(n, t), n = r;
	}
}
function Sr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || Cr(t), t = n;
	}
}
function Cr(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (wr(e.nodes.start, e.nodes.end), n = !0), e.f |= T, xr(e, t && !n), Pi(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		br(e);
	} finally {}
	e.f ^= T, e.f |= C;
	var i = e.parent;
	i !== null && i.first !== null && Tr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function wr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ xn(e);
		Rn(e), e = n;
	}
}
function Tr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Er(e, t, n = !0) {
	var r = [];
	e.f |= 256, Dr(e, r, !0);
	var i = () => {
		n && Cr(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = vt, s = () => {
			if (!--a) {
				var e = vt;
				try {
					o && (o.derived_cache.clear(), yt(o)), i();
				} finally {
					o && yt(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function Dr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= S;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				Dr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Or(e) {
	e.f &= -257, kr(e, !0);
}
function kr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= S, e.f & 1024 || Ft.ensure().schedule(e, x);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			kr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Ar(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ xn(n);
			Fn(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var jr = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function Mr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, He(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Nr(e) {
	N && /* @__PURE__ */ bn(e) !== null && Cn(e);
}
var Pr = !1;
function Fr() {
	Pr || (Pr = !0, Zn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[A]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Ir(e) {
	var t = Hr, n = Gr;
	Wr(null), Kr(null);
	try {
		return e();
	} finally {
		Wr(t), Kr(n);
	}
}
function Lr(e, t, n, r = n) {
	e.addEventListener(t, () => Ir(n));
	let i = e[A];
	e[A] = i ? () => {
		i(), r(!0);
	} : () => r(!0), Fr();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var Rr = !1, zr = 0;
function Br(e, t = ei) {
	Rr = e, zr = t;
}
var Vr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, Hr = null, Ur = !1;
function Wr(e) {
	Hr = e;
}
var Gr = null;
function Kr(e) {
	Gr = e;
}
var qr = null;
function Jr(e) {
	Hr !== null && (Hr.f & 2097152 || Hr.f & 2) && (qr ??= /* @__PURE__ */ new Set()).add(e);
}
var Yr = null, Xr = 0, Zr = null, Qr = null;
function $r(e) {
	Qr = e;
}
var ei = 1, ti = 0, ni = ti;
function ri(e) {
	ni = e;
}
var ii = 0, ai = null, oi = 0;
function si() {
	ii !== 0 && (ai?.clear(), oi++);
}
function ci() {
	ii = 0, ai = null;
}
function li(e) {
	if (ai !== null) {
		var t = ai.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function ui(e, t, n) {
	ai !== null && n === oi && ai.set(e, {
		entry: t,
		wv: t.wv
	});
}
function di(e = !1) {
	return e || si(), ++ei;
}
function fi(e) {
	return St === null ? (ut(e), e.wv) : e.f & 2 ? dt(e).wv : (St.get(e) ?? e).wv;
}
function pi(e, t) {
	if (e !== null) {
		ii !== 0 && St !== null && (ii += t.length, ii > 1e5 && (ai ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (fi(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function mi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (St === null ? ut(i) : a = dt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (mi(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (fi(i) > t) return !0;
	}
	return !1;
}
function hi(e) {
	return !!(e.f & 4194320) && wt?.get_record(e) || e;
}
function gi(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (mi(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = hi(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (St === null) {
			var a = ii !== 0, o = oi;
			if (a && (ii += i.length, ii > 1e5 && (ai ??= /* @__PURE__ */ new Map(), !(t & 512) && ai.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (ut(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === oi && ai?.set(e, null);
		} else if (!pi(r, i)) return !0;
	}
	return t & 512 && Ge(e, y), !1;
}
function _i(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(qr !== null && qr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), _i(o, t, n);
		} else t === a && gt.schedule(t, n === void 0 ? b : x);
	}
}
var vi = null;
function yi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function bi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (St === null || t.previous.size === 0 || e.folded.includes(t));
}
function xi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : wt !== null && wt === gt;
}
function Si(e) {
	var t = Yr, n = Xr, r = Zr, i = Qr, a = Hr, o = qr, s = Ye, c = Ur, l = ni, u = e.f;
	Yr = null, Xr = 0, Zr = null, Qr = null, Hr = u & 96 ? null : e, qr = null, Xe(e.ctx), Ur = !1, ni = ++ti;
	var d = vi;
	vi = null;
	try {
		e.f |= re;
		var f = (0, e.fn)();
		if (e.f |= w, Ci(e, u, f, !1), tt() && Qr !== null && !Ur && (Yr !== null || Xr > 0) && !(e.f & 6146)) for (var p = 0; p < Qr.length; p++) _i(Qr[p], e);
		if (a !== null && a !== e) {
			if (ti++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = ti;
			if (t !== null) for (let e of t) e.rv = ti;
			Qr !== null && (i === null ? i = Qr : i.push(...Qr));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = rr(t);
		} finally {
			Ci(e, u, m, m === t);
		}
		return m;
	} finally {
		vi?.signal, e.f ^= re, Yr = t, Xr = n, Zr = r, Qr = i, Hr = a, qr = o, Xe(s), Ur = c, ni = l, vi = d;
	}
}
function Ci(e, t, n, r) {
	var i = e.deps, a = Xr + (Yr === null ? 0 : Yr.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Rr) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Xr ? i[c] : Yr[c - Xr];
				s = Math.max(s, Bi(l));
			}
			Vr = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & O) !== 0
			};
		} else if (t & 2 && St === null && mt !== null && mt.next !== null && Ei(e, t), Yr === null && St === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && wi(e, n, r);
		} else Ti(e, t, a, n, r);
	}
}
function wi(e, t, n) {
	var r = e.f & ~O;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = di(!0), r = n ? r | D : r & ~D), e.f = r, Ke(e);
}
function Ti(e, t, r, i, a) {
	var o = xi(t);
	if (St !== null && t & 2) {
		var s = St.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Yr !== null || Xr !== c?.length) && (l = Xr === 0 ? Yr : c.slice(0, Xr).concat(Yr ?? []));
	for (var u = !o && St === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Di(f), St !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && St !== null && t & 2 && Ei(e, t);
	var p = o || Ai(e), m = cr() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (Yr !== null) {
			e.edges = h = h.slice();
			for (f of Yr) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Xr; d < h.length; d++) Ni(e, h[d]);
		if (m && Yr !== null) for (f of Yr) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = mt; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Ni(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (o) {
		var y = wt;
		(y.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: i,
			e: a,
			wv: Oi(e, y, i, a),
			ac: vi
		} : {
			deps: l,
			dv: u,
			ac: vi
		});
	} else e.deps = l, e.dv = u, t & 2 && (wi(e, i, a), wt?.records?.delete(e));
}
function Ei(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && gt !== null && gt.is_fork && !i.signal.aborted, o = mt; o !== null; o = o.next) o !== wt && !o.records?.has(e) && (i === null || a || bi(gt, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & D) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Di(e) {
	if (St === null) return e.wv;
	if (e.f & 2) {
		var t = Ct.get(e);
		return t === void 0 ? Zr?.get(e) ?? -1 : t.wv;
	}
	return (St.get(e) ?? e).wv;
}
function Oi(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return di(!0);
}
function ki(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | D : n.f & ~D) & ~O, Ke(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function Ai(e) {
	for (var t = mt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function ji(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || Ai(e))) {
		for (var i of t) r !== null && n.call(r, i) || Ni(e, i);
		e.edges = r;
	}
}
function Mi(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Ni(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Yr === null || !n.call(Yr, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, Ct?.delete(s)), s.v !== fe && Ke(s), ft(s), Pi(s);
	}
}
function Pi(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Ni(e, t[n]);
}
function Fi(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Ge(e, y);
		var n = Gr;
		Gr = e;
		try {
			t & 16777232 ? Sr(e) : xr(e), br(e);
			var r = Si(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = ei;
		} finally {
			Gr = n;
		}
	}
}
async function Ii() {
	await Promise.resolve(), It();
}
function U(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	jr?.add(e);
	var a = null;
	if (Hr !== null && !Ur && !(Gr !== null && Gr.f & 16384) && (qr === null || !qr.has(e))) {
		i = r && !(e.f & 512) && !!(Hr.f & 512);
		var o = Hr.deps;
		if (Hr.f & 2097152) e.rv < ti && (e.rv = ti, Yr === null && o !== null && o[Xr] === e ? Xr++ : Yr === null ? Yr = [e] : Yr.push(e));
		else {
			a = Hr;
			var s = Hr.edges;
			s !== null && n.call(s, e) || (Hr.edges = s === null ? [e] : [...s, e]), Mi(e, Hr);
		}
	}
	if (Rr) {
		var c = zi(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & w) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && ii === 0) {
			ii = 1;
			try {
				St === null ? ut(u) : l = dt(u);
			} finally {
				ci();
			}
		} else St === null ? ut(u) : l = dt(u);
		if (l !== void 0 && !(u.f & 512) && Hr !== null && !Ur && Hr.f & 2097152) {
			var f = (Zr ??= /* @__PURE__ */ new Map()).get(u);
			Zr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (pt(u), Ri(u));
	} else St !== null && (l = St.get(e));
	if (a !== null && Li(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Li(e, t, r) {
	var i = hi(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Ri(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Mi(t, e), t.f & 2 && !(t.f & 512) && (pt(t), Ri(t));
}
function zi(e) {
	var t = e.wv > zr ? void 0 : vt?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (vt ?? bt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? St?.get(n), o = a === void 0 ? (n.f & O) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & D) !== 0,
		assigned: (n.f & O) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Bi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (lt(n), i = Vr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Bi(e) {
	return (zi(e) ?? St?.get(e) ?? e).wv;
}
function Vi(e) {
	var t = Ur;
	try {
		return Ur = !0, e();
	} finally {
		Ur = t;
	}
}
function Hi(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (ae in e) Ui(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && ae in n && Ui(n);
		}
	}
}
function Ui(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			Ui(e[n], t);
		} catch {}
		let n = l(e);
		if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
			let t = o(n);
			for (let n in t) {
				let r = t[n].get;
				if (r) try {
					r.call(e);
				} catch {}
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Wi(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Gi = [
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
function Ki(e) {
	return Gi.includes(e);
}
var qi = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Ji = {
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
function Yi(e) {
	return e = e.toLowerCase(), Ji[e] ?? e;
}
[...qi];
var Xi = ["touchstart", "touchmove"];
function Zi(e) {
	return Xi.includes(e);
}
var Qi = [
	"textarea",
	"script",
	"style",
	"title"
];
function $i(e) {
	return Qi.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var ea = Symbol("events"), ta = Symbol("propagation stopped at"), na = /* @__PURE__ */ new Set(), ra = /* @__PURE__ */ new Set();
function ia(e, t, n, r = {}) {
	var i = nt != null;
	function a(...e) {
		if (i) return Ir(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || da.call(t, a), r.capture || a[ta] !== t) return Ir(() => n?.call(this, a));
	}
	return Zn(t, e, a, r), a;
}
function aa(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = ia(e, t, n, a);
	nt == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && lr(() => {
		Qn(t, e, o, a);
	});
}
function W(e, t, n) {
	(t[ea] ??= {})[e] = n;
}
function oa(e) {
	for (var t = 0; t < e.length; t++) na.add(e[t]);
	for (var n of ra) n(e);
}
var sa = /* @__PURE__ */ new Map();
function ca(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Zi(i);
				for (let t of [e, document]) {
					var o = sa.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), sa.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, da, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(na)), ra.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = sa.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, da), i.delete(r), i.size === 0 && sa.delete(t)) : i.set(r, a);
		}
		ra.delete(n);
	};
}
var la = null, ua = !1;
function da(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[ta] === t)) {
		n || delete e[ta];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		la = e, ua || (ua = !0, setTimeout(() => {
			ua = !1, la = null;
		}));
		var c = 0, l = la === e && e[ea];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[ea] = t;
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
			var f = Hr, p = Gr;
			Wr(null), Kr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[ea]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[ta] = t);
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
				s = null, e[ea] = t, delete e.currentTarget, Wr(f), Kr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var fa = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function pa(e) {
	return fa?.createHTML(e) ?? e;
}
function ma(e) {
	var t = Tn("template");
	return Yn(t, pa(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function ha(e, t) {
	var n = Gr;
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
		if (N) return ha(P, null), P;
		r === void 0 && (r = ma(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ bn(r)));
		var t = Xn(r, !0);
		return n ? ha(/* @__PURE__ */ bn(t), Nn(t)) : ha(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ga(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (N) return ha(P, null), P;
		if (!o) {
			var e = /* @__PURE__ */ bn(ma(a));
			if (i) for (o = En(); /* @__PURE__ */ bn(e);) Fn(o, /* @__PURE__ */ bn(e));
			else o = /* @__PURE__ */ bn(e);
		}
		var t = Xn(o, !0);
		return i ? ha(/* @__PURE__ */ bn(t), Nn(t)) : ha(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function _a(e, t) {
	return /* @__PURE__ */ ga(e, t, "svg");
}
function va(e = "") {
	if (!N) {
		var t = _n(e + "");
		return ha(t, t), t;
	}
	var n = P;
	return jn(n) === 3 ? kn(n) : (In(n, n = vn()), ve(n)), ha(n, n), n;
}
function ya() {
	if (N) return ha(P, null), P;
	var e = En(), t = Dn(""), n = yn();
	return Fn(e, t), Fn(e, n), ha(t, n), e;
}
function K(e, t) {
	if (N) {
		var n = Gr;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = P), ye();
	} else e !== null && In(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var ba = E | ee, xa = class {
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
			var t = Gr;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = Gr.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = _r(() => {
			if (N) {
				let e = Se(this.#t);
				if (ye(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, ba), N && (this.#e = P);
	}
	#u() {
		var e = N;
		try {
			this.#a = yr(() => this.#r(this.#e));
		} catch (t) {
			e && _e(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		He(r), t && (this.#s = yr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? ge() : (t = !0, n && Le(), this.#s !== null && Er(this.#s, () => {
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
					ir(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (C | T)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = yr(() => {
				this.#r(this.#e);
			}), Ft.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = Gr, n = Hr, r = Ye;
		Kr(this.#i), Wr(this.#i), Xe(this.#i.ctx);
		try {
			return Ft.ensure(), e();
		} finally {
			Kr(t), Wr(n), Xe(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && Er(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			In(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	queue_effects(e) {
		for (let t of this.#l) Ge(t, b), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ue] ??= Vn(e)) && (e[ue] = n, Bn(e, `${n}`));
}
function Sa(e, t) {
	return Ca(e, t);
}
function Ca(e, t) {
	return wa(e, t);
}
function wa(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = mr(() => {
		var o = n ?? Fn(t, yn());
		new xa(o, { pending: () => {} }, (t) => {
			Qe({});
			var n = Ye;
			if (a && (n.c = a), i && (r.$$events = i), N && ha(t, null), l = e(t, r) || et(), N && (Gr.nodes.end = P, P === null || jn(P) !== 8 || Vn(P) !== "]")) throw me(), de;
			$e();
		}, s);
		var u = c ? null : ca(t);
		return () => {
			if (u?.(), o !== n) {
				var e = Pn(o);
				e && zn(e, o);
			}
		};
	});
	return Ta.set(l, u), l;
}
var Ta = /* @__PURE__ */ new WeakMap();
function Ea(e, t) {
	let n = Ta.get(e);
	return n ? (Ta.delete(e), n(t)) : Promise.resolve();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var Da = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = nt;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) Or(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Or(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Rn(Nn(r.fragment)), In(this.anchor, r.fragment), n = r.effect, n.f &= ~ne);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = En();
						Ar(r, t), Fn(t, yn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else Cr(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), Er(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (Cr(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = gt, r = wn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = En(), a = yn();
				Fn(i, a);
				var o = yr(() => t(a));
				o.f |= ne, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, yr(() => t(this.anchor)));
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
	N && (r = P, ye());
	var i = new Da(e), a = n ? E : 0;
	function o(e, t) {
		if (N) {
			var n = Se(r);
			if (e !== parseInt(n.substring(1))) {
				var a = xe();
				ve(a), i.anchor = a, _e(!1), i.ensure(e, t), _e(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	_r(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/key.js
var Oa = Symbol("NaN");
function ka(e, t, n) {
	N && ye();
	var r = new Da(e), i = !tt();
	_r(() => {
		var e = t();
		e !== e && (e = Oa), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Aa(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Aa(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function ja() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Aa(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function Ma(e) {
	return typeof e == "object" ? ja(e) : e ?? "";
}
var Na = [..." 	\n\r\f\xA0\v﻿"];
function Pa(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Na.includes(r[o - 1])) && (s === r.length || Na.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Fa(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Ia(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function La(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Ia)), i && c.push(...Object.keys(i).map(Ia));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Ia(e.substring(l, u).trim());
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
		return r && (n += Fa(r)), i && (n += Fa(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Ra(e, t) {
	return t;
}
function za(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Er(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Va(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = Pn(l);
			Cn(u), Fn(u, l), e.items.clear();
		}
		Va(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function Ba(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Va(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Ba(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ne, Ar(a, En()), a !== e.effect.last && (Za(e, a.prev, a.next), Za(e, e.effect.last, a), Za(e, a, null))) : Cr(t[i], n);
	}
}
function Ha(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Ua = /* @__PURE__ */ new WeakMap(), Wa = {};
function Ga() {
	var e = Ua.get(nt ?? Wa);
	if (e) return e;
	var t = yn();
	return Ua.set(nt ?? Wa, t), t;
}
function Ka(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = N ? ve(/* @__PURE__ */ bn(u)) : Fn(u, yn());
	}
	N && ye();
	var d = null, f = /* @__PURE__ */ st(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = U(f);
				v.fallback = d, Ja(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= ne, Xa(d, null, c)) : Or(d) : Er(d, () => {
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
				e ??= Ba(v), !e.has(t) && !Ha(v, t) && Cr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: _r(() => {
			var e = U(f), t = e.length;
			let r = !1;
			N && Se(c) === "[!" != (t === 0) && (c = xe(), ve(c), _e(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = gt, v = wn(), y = 0; y < t; y += 1) {
				N && jn(P) === 8 && Vn(P) === "]" && (c = P, r = !0, _e(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && tn(S.v, b), S.i && tn(S.i, y), v && _.unskip_effect(S.e)) : (S = Ya(l, m ? c : Ga(), b, x, y, o, n, i), m || (S.e.f |= ne, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = yr(() => s(c)) : (d = yr(() => s(Ga())), d.f |= ne, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && De("", "", ""), N && t > 0 && ve(xe()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && _e(!0), U(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, N && (c = P);
}
function qa(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ja(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = qa(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Or(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= ne, _ === l) Xa(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Za(e, d, _), Za(e, _, y), Xa(_, y, n), d = _, p = [], m = [], l = qa(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) Xa(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Za(e, S.prev, C.next), Za(e, d, S), Za(e, C, b), l = b, d = C, --v, p = [], m = [];
				} else u.delete(_), Xa(_, l, n), Za(e, _.prev, _.next), Za(e, _, d === null ? e.effect.first : d.next), Za(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = qa(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = qa(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Va(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var w = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && w.push(l), l = qa(l.next);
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
			za(e, w, E);
		}
	}
	o && He(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Ya(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Xt(n) : /* @__PURE__ */ Zt(n, !1, !1) : null, l = o & 2 ? Xt(i) : null;
	return {
		v: c,
		i: l,
		e: yr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Xa(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ xn(r);
		if (In(a, r), r === i) return;
		r = o;
	}
}
function Za(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Qa(e, t, ...n) {
	var r = new Da(e);
	_r(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, E);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function $a(e, t, n) {
	var r;
	N && (r = P, ye());
	var i = new Da(e);
	_r(() => {
		var e = t() ?? null;
		if (N && Se(r) === "[" != (e !== null)) {
			var a = xe();
			ve(a), i.anchor = a, _e(!1), i.ensure(e, e && ((t) => n(t, e))), _e(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, E);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function eo(e, t, n, r, i, a) {
	let o = N;
	N && ye();
	var s = null;
	N && jn(P) === 1 && (s = P, ye());
	var c = N ? P : e, l = new Da(c, !1);
	_r(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? M : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = N;
				if (s = N ? s : Tn(e, a), ha(s, s), r) {
					var i = null;
					N && $i(e) && Fn(s, i = Dn(""));
					var o = N ? /* @__PURE__ */ bn(s) : Fn(s, yn());
					N && (o === null ? _e(!1) : ve(o)), r(s, o), i && zn(s, i);
				}
				Gr.nodes.end = s, n || In(t, s);
			}
			N && ve(t);
		}), () => {};
	}, E), lr(() => {}), o && (_e(!0), ve(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function to(e, t) {
	var n = void 0, r;
	vr(() => {
		n !== (n = t()) && (r &&= (Cr(r), null), n && (r = yr(() => {
			hr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function no(e, t, n, r, i, a) {
	var o = e[ce];
	if (N || o !== n || o === void 0) {
		var s = Pa(n, r, a);
		N && s === Kn(e, "class") || (s == null ? qn(e, "class") : t ? e.className = s : On(e, "class", s)), e[ce] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && nr(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function ro(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? er(e, i) : $n(e, i, a, r));
	}
}
function io(e, t, n, r) {
	var i = e[le];
	if (N || i !== t) {
		var a = La(t, r);
		N && a === Kn(e, "style") || (a == null ? qn(e, "style") : tr(e, a)), e[le] = t;
	} else r && (Array.isArray(r) ? (ro(e, n?.[0], r[0]), ro(e, n?.[1], r[1], "important")) : ro(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function ao(e, t) {
	t ? Jn(e, "selected") || On(e, "selected", "") : qn(e, "selected");
}
function oo(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, so(e, !n || "__value" in e));
}
function so(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = fo(c);
			ao(c, i ? a.includes(l) : dn(l, r));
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
function co(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return he();
		for (var i of t.options) i.selected = n.includes(fo(i));
	} else {
		for (i of t.options) if (dn(fo(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function lo(e) {
	var t = new MutationObserver((t) => {
		t.every(po) || ("__defaultValue" in e && so(e, !1), "__value" in e && co(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), lr(() => {
		t.disconnect();
	});
}
function uo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Lr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), fo);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && fo(o);
		}
		n(a), e.__value = a, gt !== null && r.add(gt);
	}), hr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(wt))) {
			if (co(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = fo(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function fo(e) {
	return "__value" in e ? e.__value : e.value;
}
function po(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var mo = Symbol("class"), ho = Symbol("style"), go = Symbol("is custom element"), _o = Symbol("is html"), vo = j ? "link" : "LINK", yo = j ? "input" : "INPUT", bo = j ? "option" : "OPTION", xo = j ? "select" : "SELECT";
function So(e) {
	if (N) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Jn(e, "value")) {
					var n = e.value;
					Y(e, "value", null), e.value = n;
				}
				if (Jn(e, "checked")) {
					var r = e.checked;
					Y(e, "checked", null), e.checked = r;
				}
			}
		};
		e[A] = n, He(n), Fr();
	}
}
function Co(e, t) {
	var n = Do(e);
	n.value === (n.value = t ?? void 0) || nt == null && typeof t == "string" && e.value === t || Hn(e, t);
}
function wo(e, t) {
	var n = Do(e);
	n.checked !== (n.checked = t ?? void 0) && Un(e, t);
}
function Y(e, t, n, r) {
	var i = Do(e);
	if (!(N && (i[t] = Kn(e, t), t === "src" || t === "srcset" || t === "href" && Mn(e) === vo))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? qn(e, t) : typeof n != "string" && ko(e).has(t) ? e[t] = n : (!N || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && On(e, t, n));
	}
}
function To(e, t, n, r, i = !1, a = !1) {
	N && i && Mn(e) === yo && ("defaultValue" in n || "defaultChecked" in n || So(e));
	var o = Do(e), s = o[go], c = !o[_o];
	let l = N && s;
	l && _e(!1);
	var u = t || {}, d = Mn(e) === bo, f = Mn(e) === xo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Ma(n.class) : (r || n[mo]) && (n.class = null), n[ho] && (n.style ??= null);
		var m = ko(e);
		if (nt == null && Mn(e) === yo && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, Y(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") no(e, nt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[mo], n[mo]), u[i] = l, u[mo] = n[mo];
			else if (i === "style") io(e, l, t?.[ho], n[ho]), u[i] = l, u[ho] = n[ho];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Jn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = nt == null && Ki(r);
							if (Wi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								Qn(e, r, u[n], t), u[n] = null;
							}
							if (v) W(r, e, l), oa([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = ia(r, e, a, t);
							}
						} else if (i === "style") Y(e, i, l);
						else if (i === "autofocus") nt == null ? Mr(e, !!l) : l ? On(e, i, l) : qn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || nt != null || typeof l != "string" || e.value !== l) && Hn(e, l);
						else if (i === "selected" && d) ao(e, l);
						else {
							var y = i;
							c || (y = Yi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && nt == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										qn(n, y), Wn(n, e), Hn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										qn(n, y), Gn(n, e), Un(n, r ? e : !1);
									}
								} else qn(e, i), y === "value" && (e.__value = null);
							} else b && nt != null ? (y === "defaultValue" ? Wn(e, l) : Gn(e, l), y in o && (o[y] = fe)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = fe)) : (nt != null || typeof l != "function") && Y(e, y, l, a);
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
function Eo(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	rt(i, n, r, (n) => {
		var r = void 0, i = {}, c = Mn(e) === xo, l = !1;
		if (vr(() => {
			var u = t(...n.map(U)), d = To(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && oo(f, u.defaultValue), "value" in u && co(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Cr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Cr(i[t]), i[t] = yr(() => to(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			hr(() => {
				var e = r;
				"defaultValue" in e && oo(u, e.defaultValue), co(u, e.value, !0), lo(u);
			});
		}
		l = !0;
	});
}
function Do(e) {
	return e[se] ??= {
		[go]: Mn(e).includes("-"),
		[_o]: nt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var Oo = /* @__PURE__ */ new Map();
function ko(e) {
	var t = Kn(e, "is"), n = t || Mn(e), r = Oo.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || Oo.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Ao(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Lr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = Mo(e) ? No(a) : a, n(a), gt !== null && r.add(gt), await Ii(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (N && e.defaultValue !== e.value || Vi(t) == null && e.value) && (n(Mo(e) ? No(e.value) : e.value), gt !== null && r.add(gt)), gr(() => {
		var n = t();
		e === document.activeElement && r.has(wt) || Mo(e) && n === No(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function jo(e, t, n = t) {
	Lr(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (N && e.defaultChecked !== e.checked || Vi(t) == null) && n(e.checked), gr(() => {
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
	return e === t || e?.[ae] === t;
}
function Fo(e = et(), t, n, r) {
	var i = Ye.r, a = Gr;
	return hr(() => {
		var o, s;
		return gr(() => {
			o = s, s = r?.() || [], Vi(() => {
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
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/legacy/lifecycle.js
function Io(e = !1) {
	let t = Ye, n = t.l.u;
	if (!n) return;
	let r = () => Hi(t.s);
	if (e) {
		let e = 0, n = {}, i = /* @__PURE__ */ at(() => {
			let r = !1, i = t.s;
			for (let e in i) i[e] !== n[e] && (n[e] = i[e], r = !0);
			return r && e++, e;
		});
		r = () => U(i);
	}
	n.b.length && fr(() => {
		Lo(t, r), m(n.b);
	}), ur(() => {
		let e = Vi(() => n.m.map(p));
		return () => {
			for (let t of e) typeof t == "function" && t();
		};
	}), n.a.length && ur(() => {
		Lo(t, r), m(n.a);
	});
}
function Lo(e, t) {
	if (e.l.s) for (let t of e.l.s) U(t);
	t();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/utils.js
function Ro(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = Vi(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/shared/index.js
var zo = [];
function Bo(e, t) {
	return { subscribe: Vo(e, t).subscribe };
}
function Vo(e, t = f) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (we(e, t) && (e = t, n)) {
			let t = !zo.length;
			for (let t of r) t[1](), zo.push(t, e);
			if (t) {
				for (let e = 0; e < zo.length; e += 2) zo[e][0](zo[e + 1]);
				zo.length = 0;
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
function Ho(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return Bo(n, (e, n) => {
		let o = !1, s = [], c = 0, l = f, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : f;
		}, d = i.map((e, t) => Ro(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			m(d), l(), o = !1;
		};
	});
}
function Uo(e) {
	let t;
	return Ro(e, (e) => t = e)(), t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var Wo = !1, Go = Symbol("unmounted");
function Ko(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ Zt(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(Go in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = Ro(e, (e) => {
				i ? r.source.v = e : R(r.source, e);
			}), i = !1;
		}
	}
	return e && Go in n ? Uo(e) : U(r.source);
}
function qo() {
	let e = {};
	function t() {
		lr(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, Go, {
				enumerable: !1,
				value: !0
			});
		});
	}
	return [e, t];
}
function Jo(e) {
	var t = Wo;
	try {
		return Wo = !1, [e(), Wo];
	} finally {
		Wo = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var Yo = {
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
function Xo(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, Yo);
}
var Zo = {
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
		if (t === ae || t === k) return !1;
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
function Qo(...e) {
	return new Proxy({ props: e }, Zo);
}
function $o(e, t, n, r) {
	var i = !Re || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ at(r), U(u)) : (l && (l = !1, c = s ? Vi(r) : r), c);
	let f;
	if (o) {
		var p = ae in e || k in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = Jo(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Ne(t), f(m)));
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
	var v = !1, y = (n & 1 ? at : st)(() => (v = !1, g()));
	o && U(y);
	var b = Gr;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? U(y) : i && o ? ln(e) : e;
			return R(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Rr && v || b.f & 16384 ? y.v : U(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
gn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var es = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, ts = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function ns(e) {
	return e != null;
}
function rs(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? es.width, a = e.size ?? e.height ?? es.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? ts(...c) : ts("lucide", ...s, ...c), u = t.strokeWidth ?? es["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? es.width) / Number(t.size ?? t.width ?? es.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(es).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && ns(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && ns(t.width) && { [r("width")]: t.width },
			..."height" in t && ns(t.height) && { [r("height")]: t.height },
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
var is = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, as = Symbol("lucide-context"), os = () => Ze(as), ss = /* @__PURE__ */ new Set([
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
]), cs = /* @__PURE__ */ _a("<svg><!><!></svg>");
function ls(e, t) {
	Qe(t, !0);
	let n = os() ?? {}, r = $o(t, "color", 19, () => n.color ?? "currentColor"), i = $o(t, "size", 19, () => n.size ?? 24), a = $o(t, "width", 19, i), o = $o(t, "height", 19, i), s = $o(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = $o(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = $o(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = $o(t, "iconNode", 19, () => []), d = $o(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Xo(t, ss), m = /* @__PURE__ */ I(() => !!t.children || is(p)), h = /* @__PURE__ */ I(() => rs(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: ts("lucide-icon", n.class),
		hasA11yProp: U(m),
		attributes: p
	})), v = /* @__PURE__ */ I(() => _(U(h), 3)), y = /* @__PURE__ */ I(() => U(v)[1]), b = /* @__PURE__ */ I(() => g(U(v)[2], () => [], !0)), x = /* @__PURE__ */ I(() => ({
		...U(y),
		class: [...U(y).class.split(" "), t.class]
	}));
	var S = cs();
	Eo(S, () => ({ ...U(x) }));
	var C = z(S);
	Ka(C, 17, () => U(b), Ra, (e, t) => {
		var n = /* @__PURE__ */ I(() => _(U(t), 2));
		let r = () => U(n)[0], i = () => U(n)[1];
		var a = ya();
		eo(Sn(a), r, !0, (e, t) => {
			Eo(e, () => ({ ...i() }));
		}), K(e, a);
	}), Qa(V(C), () => t.children ?? f), F(S), K(e, S), $e();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye.svelte
var us = {
	name: "eye",
	size: 24,
	node: [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
us.node;
var ds = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fs(e, t) {
	let n = /* @__PURE__ */ Xo(t, ds);
	ls(e, Qo(() => n, { get icon() {
		return us;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye-off.svelte
var ps = {
	name: "eye-off",
	size: 24,
	node: [
		["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
		["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
		["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
		["path", { d: "m2 2 20 20" }]
	]
};
ps.node;
var ms = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hs(e, t) {
	let n = /* @__PURE__ */ Xo(t, ms);
	ls(e, Qo(() => n, { get icon() {
		return ps;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lock.svelte
var gs = {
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
gs.node;
var _s = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function vs(e, t) {
	let n = /* @__PURE__ */ Xo(t, _s);
	ls(e, Qo(() => n, { get icon() {
		return gs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/user-round.svelte
var ys = {
	name: "user-round",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "8",
		r: "5"
	}], ["path", { d: "M20 21a8 8 0 0 0-16 0" }]],
	aliases: ["user-2"]
};
ys.node;
var bs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function xs(e, t) {
	let n = /* @__PURE__ */ Xo(t, bs);
	ls(e, Qo(() => n, { get icon() {
		return ys;
	} }));
}
// src/locale.ts
var Ss = "portico.personal-workbench.language";
function Cs() {
	try {
		return localStorage.getItem(Ss) === "en" ? "en" : "zh-CN";
	} catch {
		return "zh-CN";
	}
}
var ws = Vo(Cs()), Ts = { subscribe: ws.subscribe }, Es = Ho(Ts, (e) => (t, n) => e === "en" ? n : t);
function Ds(e) {
	ws.set(e);
	try {
		localStorage.setItem(Ss, e);
	} catch {}
}
var Os = {
	待办: ["待办", "To do"],
	进行中: ["进行中", "In progress"],
	待验收: ["待验收", "In review"],
	已完成: ["已完成", "Completed"],
	高: ["高", "High"],
	普通: ["普通", "Normal"]
};
function ks(e, t) {
	let n = Os[t];
	return n ? e(...n) : t;
}
var As = {
	技术: "Technology",
	项目: "Project",
	学习: "Learning",
	工作: "Work",
	其他: "Other"
}, js = Object.keys(As);
function Ms(e, t) {
	return e(t, Object.hasOwn(As, t) ? As[t] : t);
}
// src/AuthBrand.svelte
var Ns = (e, t = f, n = f, r = f) => {
	var i = Ps();
	H(() => Y(i, "transform", `translate(${t() ?? ""} ${n() ?? ""}) scale(${r() ?? ""})`)), K(e, i);
}, Ps = /* @__PURE__ */ _a("<g><ellipse cy=\"4\" rx=\"15\" ry=\"4\" fill=\"var(--auth-art-shadow)\" opacity=\".35\"></ellipse><path d=\"M-2 4v-22h4V4z\" fill=\"var(--auth-art-mid)\"></path><path d=\"M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z\" fill=\"url(#auth-tree)\"></path></g>"), Fs = /* @__PURE__ */ _a("<path d=\"M29 307 109 281 184 310 105 347Z\" fill=\"var(--auth-art-shadow)\" opacity=\".27\"></path><path d=\"m25 307 86-32 74 27-79 38Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m25 307 81 33v11l-81-32Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m106 340 79-38v12l-79 37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m40 293 69-27 64 23-68 32Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m40 293 65 28v11l-65-27Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m105 321 68-32v12l-68 31Z\" fill=\"var(--auth-art-floor)\"></path><ellipse cx=\"105\" cy=\"298\" rx=\"35\" ry=\"7\" fill=\"var(--auth-art-shadow)\" opacity=\".34\"></ellipse><path d=\"M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z\" fill=\"url(#auth-body)\"></path><path d=\"M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z\" fill=\"url(#auth-body)\"></path><path d=\"M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z\" fill=\"url(#auth-belly)\"></path><path d=\"M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z\" fill=\"url(#auth-body)\"></path><path d=\"M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z\" fill=\"url(#auth-body)\"></path><ellipse cx=\"92\" cy=\"234\" rx=\"17\" ry=\"18\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 92 234)\"></ellipse><ellipse cx=\"117\" cy=\"225\" rx=\"15\" ry=\"17\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 117 225)\"></ellipse><circle cx=\"96\" cy=\"235\" r=\"8\" fill=\"var(--auth-ink)\"></circle><circle cx=\"120\" cy=\"226\" r=\"7\" fill=\"var(--auth-ink)\"></circle><circle cx=\"98\" cy=\"232\" r=\"2.5\" fill=\"var(--auth-art-white)\"></circle><circle cx=\"122\" cy=\"224\" r=\"2.4\" fill=\"var(--auth-art-white)\"></circle><path d=\"M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z\" fill=\"var(--avatar-beak)\"></path><path d=\"M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z\" fill=\"var(--avatar-beak)\"></path><path d=\"m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z\" fill=\"var(--auth-art-mid)\" opacity=\".57\"></path>", 1), Is = /* @__PURE__ */ _a("<path d=\"m15 294 91-31 86 27-89 42Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m15 294 88 38v9l-88-37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m103 332 89-42v9l-89 42Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m86 288 24-10 24 9-23 11Z\" fill=\"var(--auth-art-mid)\"></path><path d=\"m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m104 273 9-4v20l-9 4Z\" fill=\"var(--auth-art-mid)\"></path><g transform=\"matrix(1 -.34 0 1 49 203)\"><rect x=\"-9\" y=\"4\" width=\"106\" height=\"85\" rx=\"8\" fill=\"var(--auth-art-mid)\"></rect><rect width=\"106\" height=\"85\" rx=\"8\" fill=\"url(#auth-plinth)\"></rect><path d=\"M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z\" fill=\"var(--auth-art-white)\"></path><path d=\"M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17\" stroke=\"var(--auth-art-highlight)\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><g fill=\"var(--auth-art-highlight)\"><circle cx=\"21\" cy=\"28\" r=\"4\"></circle><circle cx=\"21\" cy=\"45\" r=\"4\"></circle><circle cx=\"21\" cy=\"62\" r=\"4\"></circle><circle cx=\"91\" cy=\"8\" r=\"2\"></circle><circle cx=\"97\" cy=\"8\" r=\"2\"></circle></g><path d=\"M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z\" fill=\"var(--auth-art-mid)\"></path></g><ellipse cx=\"65\" cy=\"196\" rx=\"12\" ry=\"13\" fill=\"url(#auth-body)\" transform=\"rotate(20 65 196)\"></ellipse><path d=\"m60 196 4 4 6-8\" stroke=\"var(--auth-art-white)\" fill=\"none\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), Ls = /* @__PURE__ */ G("<div class=\"auth-brand\"><div class=\"auth-brand-top\"><svg class=\"auth-owl-logo\" viewBox=\"0 0 40 38\" aria-hidden=\"true\"><path d=\"m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z\" fill=\"var(--auth-logo-fill)\"></path><path d=\"M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z\" fill=\"var(--auth-art-white)\"></path><circle cx=\"13\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><circle cx=\"27\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><path d=\"m16 25 4-3 4 3-4 6Z\" fill=\"var(--avatar-beak)\"></path></svg> <p class=\"auth-wordmark\">AutoOwl</p> <p> </p></div> <svg class=\"auth-scene\" viewBox=\"0 0 196 458\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"auth-tree\" x2=\".9\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-mid)\"></stop></linearGradient><linearGradient id=\"auth-plinth\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient><linearGradient id=\"auth-body\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-deep)\"></stop></linearGradient><linearGradient id=\"auth-belly\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient></defs><path d=\"M0 250q59-14 100 5t96-19v222H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".23\"></path><path d=\"M0 344q47 4 104 25t92 16v73H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".43\"></path><path d=\"M0 417q37-8 88-28t108-14v83H0Z\" fill=\"var(--auth-art-white)\" opacity=\".55\"></path><path d=\"M55 458q54-51 141-63v63Z\" fill=\"var(--auth-art-highlight)\" opacity=\".28\"></path><!><!><!><!><!><path d=\"m157 343 8-4 8 3-8 5Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z\" fill=\"var(--auth-art-mid)\" opacity=\".65\"></path></svg></div>");
function Rs(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = $o(t, "register", 3, !1);
	var o = Ls(), s = z(o), c = B(V(z(s), 4), !0);
	F(s);
	var l = V(s, 2), u = V(z(l), 5), d = (e) => {
		var t = Fs();
		be(21), K(e, t);
	}, f = (e) => {
		var t = Is();
		be(8), K(e, t);
	};
	J(u, (e) => {
		a() ? e(d) : e(f, -1);
	});
	var p = V(u);
	Ns(p, () => 30, () => 397, () => .9);
	var m = V(p);
	Ns(m, () => 64, () => 394, () => .49);
	var h = V(m);
	Ns(h, () => a() ? 39 : 24, () => a() ? 300 : 284, () => .48), Ns(V(h), () => a() ? 170 : 179, () => a() ? 294 : 270, () => .58), be(2), F(l), F(o), H((e) => q(c, e), [() => n()(a() ? "开启高效的工作之旅" : "让工作更高效 · 让管理更智能", a() ? "Start your productive journey" : "Work smarter · Manage better")]), K(e, o), $e(), i();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
ze();
// src/LanguageSwitch.svelte
var zs = /* @__PURE__ */ G("<select class=\"pw-language\"><option lang=\"zh-CN\">简体中文</option><option lang=\"en\">English</option></select>");
function Bs(e, t) {
	Qe(t, !1);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo();
	Io();
	var o = zs(), s = z(o);
	s.value = s.__value = "zh-CN";
	var c = V(s);
	c.value = c.__value = "en", F(o);
	var l;
	lo(o), H((e) => {
		Y(o, "aria-label", e), l !== (l = r()) && (o.value = (o.__value = l) ?? "", co(o, l));
	}, [() => n()("界面语言", "Interface language")]), W("change", o, ({ currentTarget: e }) => Ds(e.value === "en" ? "en" : "zh-CN")), K(e, o), $e(), a();
}
oa(["change"]);
// src/api.ts
async function Vs(e, t = {}) {
	let n = await fetch(e, {
		credentials: "same-origin",
		...t,
		headers: {
			...t.body ? { "Content-Type": "application/json" } : {},
			...t.headers ?? {}
		}
	});
	if (!n.ok) throw new Gs(n.status, e);
	if (n.status === 204) return;
	let r = await n.json();
	return r && Object.hasOwn(r, "data") ? r.data : r;
}
var Hs = (e) => ({
	method: "POST",
	body: JSON.stringify(e)
}), Us = (e) => ({
	method: "PATCH",
	body: JSON.stringify(e)
}), Ws = {
	me: () => Vs("/api/auth/me"),
	login: (e) => Vs("/api/auth/login", Hs(e)),
	register: (e) => Vs("/api/auth/register", Hs(e)),
	logout: () => Vs("/api/auth/logout", Hs({})),
	workspace: () => Vs("/api/workspace"),
	importWorkspace: (e) => Vs("/api/workspace/import", Hs(e)),
	settings: () => Vs("/api/settings"),
	saveSettings: (e) => Vs("/api/settings", {
		method: "PUT",
		body: JSON.stringify(e)
	}),
	createTask: (e) => Vs("/api/tasks", Hs(e)),
	updateTask: (e, t) => Vs(`/api/tasks/${encodeURIComponent(e)}`, Us(t)),
	acknowledgeReminder: (e, t, n) => Vs(`/api/tasks/${encodeURIComponent(e)}/reminder-ack`, {
		method: "PUT",
		body: JSON.stringify({
			version: t,
			at: n
		})
	}),
	batchStatus: (e, t) => Vs("/api/tasks/batch-status", Us({
		ids: e,
		status: t
	})),
	createProject: (e) => Vs("/api/projects", Hs(e)),
	createAppointment: (e) => Vs("/api/appointments", Hs(e)),
	createEntry: (e) => Vs("/api/entries", Hs(e)),
	updateEntry: (e, t) => Vs(`/api/entries/${encodeURIComponent(e)}`, Us(t)),
	deleteEntry: (e) => Vs(`/api/entries/${encodeURIComponent(e)}`, { method: "DELETE" }),
	attachment: (e) => `/api/entries/${encodeURIComponent(e)}/attachment`,
	message: (e) => Vs("/api/messages", Hs({ text: e })),
	like: (e, t) => Vs(`/api/messages/${encodeURIComponent(e)}/like`, {
		method: "PUT",
		body: JSON.stringify({ liked: t })
	})
}, Gs = class extends Error {
	status;
	path;
	constructor(e, t) {
		super(`HTTP ${e}`), this.status = e, this.path = t;
	}
}, Ks = {
	400: ["请求内容无效，请检查后重试。", "Check the details and try again."],
	401: ["请重新登录。", "Please sign in again."],
	403: ["当前操作不被允许。", "This action is not allowed."],
	404: ["未找到该记录。", "The requested item was not found."],
	409: ["数据已变化或存在冲突，请刷新后重试。", "The data changed or conflicts with an existing record. Refresh and try again."],
	413: ["请求内容超过允许大小。", "The request exceeds the allowed size."],
	429: ["操作过于频繁，请稍后重试。", "Too many requests. Please try again later."],
	503: ["服务暂时不可用，请稍后重试。", "The service is temporarily unavailable. Please try again later."]
};
function qs(e, t) {
	return e instanceof Gs ? e.status === 401 && e.path === "/api/auth/login" ? t("账号或密码错误。若用户名重名，请使用注册邮箱登录。", "Incorrect account or password. If your username is shared, sign in with your registered email.") : e.status === 409 && e.path === "/api/auth/register" ? t("用户名或邮箱已被使用。", "This username or email is already in use.") : t(...Ks[e.status] ?? ["请求失败，请稍后重试。", "The request failed. Please try again."]) : t("操作失败，请稍后重试。", "The operation failed. Please try again.");
}
// src/Login.svelte
var Js = /* @__PURE__ */ G("<p class=\"auth-error\" role=\"alert\"> </p>"), Ys = /* @__PURE__ */ G("<p class=\"auth-feedback\" role=\"status\"> </p>"), Xs = /* @__PURE__ */ G("<div class=\"auth-page\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"identifier\" autocomplete=\"username\" autocapitalize=\"none\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"current-password\" required=\"\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <div class=\"auth-options\"><label class=\"auth-check\"><input type=\"checkbox\" name=\"remember\"/> </label> <button type=\"button\" class=\"auth-link\"> </button></div> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function Zs(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(void 0), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(void 0);
	async function l(e) {
		if (e.preventDefault(), U(s)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("identifier") ?? "").trim(), i = String(n.get("password") ?? ""), a = n.has("remember");
		R(s, !0), R(o, void 0), R(c, void 0);
		try {
			await Ws.login({
				identifier: r,
				password: i,
				remember: a
			}), t.switchTo("workbench");
		} catch (e) {
			R(o, (t) => qs(e, t));
		} finally {
			R(s, !1);
		}
	}
	var u = Xs(), d = z(u), f = z(d);
	Rs(f, {});
	var p = V(f, 2), m = z(p);
	Bs(z(m), {}), F(m);
	var h = V(m, 2), g = z(h), _ = B(g, !0), v = V(g, 2), y = B(v, !0), b = V(v, 2), x = (e) => {
		var t = Js(), r = B(t, !0);
		H((e) => q(r, e), [() => U(o)(n())]), K(e, t);
	};
	J(b, (e) => {
		U(o) && e(x);
	});
	var S = V(b, 2), C = (e) => {
		var t = Ys(), r = B(t, !0);
		H((e) => q(r, e), [() => U(c)(n())]), K(e, t);
	};
	J(S, (e) => {
		U(c) && e(C);
	});
	var w = V(S, 2), T = z(w);
	xs(z(T), {
		size: 18,
		"aria-hidden": "true"
	}), F(T);
	var E = V(T);
	Y(E, "spellcheck", !1), F(w);
	var ee = V(w, 2), te = z(ee);
	vs(z(te), {
		size: 18,
		"aria-hidden": "true"
	}), F(te);
	var ne = V(te, 2), re = V(ne, 2), ie = z(re), D = (e) => {
		hs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, O = (e) => {
		fs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	J(ie, (e) => {
		U(a) ? e(D) : e(O, -1);
	}), F(re), F(ee);
	var ae = V(ee, 2), oe = z(ae), k = V(z(oe));
	F(oe);
	var se = V(oe, 2), ce = B(se, !0);
	F(ae);
	var le = V(ae, 2), ue = B(le, !0), A = V(le, 2), j = B(z(A), !0);
	F(A);
	var de = V(A, 2), fe = z(de), M = V(fe, 2), pe = V(M, 2);
	F(de);
	var me = V(de, 2), he = z(me), ge = V(he), N = B(ge, !0);
	F(me), F(h), F(p), F(d), F(u), H((e, t, n, r, i, o, c, l, u, d, f, p, m, h, g, v) => {
		q(_, e), q(y, t), Y(E, "aria-label", n), Y(E, "placeholder", r), Y(ne, "type", U(a) ? "text" : "password"), Y(ne, "aria-label", i), Y(ne, "placeholder", o), Y(re, "aria-label", c), q(k, ` ${l ?? ""}`), q(ce, u), le.disabled = U(s), q(ue, d), q(j, f), Y(fe, "aria-label", p), Y(M, "aria-label", m), Y(pe, "aria-label", h), q(he, `${g ?? ""} `), q(N, v);
	}, [
		() => n()("欢迎回来", "Welcome back"),
		() => n()("登录您的 AutoOwl 账号", "Sign in to your AutoOwl account"),
		() => n()("用户名或邮箱", "Username or email"),
		() => n()("请输入用户名或邮箱", "Enter your username or email"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => U(a) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("记住登录", "Remember me"),
		() => n()("忘记密码？", "Forgot password?"),
		() => U(s) ? n()("登录中…", "Signing in…") : n()("登录", "Sign in"),
		() => n()("或使用以下方式登录", "Or sign in with"),
		() => n()("Apple 登录（不可用）", "Apple sign-in (unavailable)"),
		() => n()("Google 登录（不可用）", "Google sign-in (unavailable)"),
		() => n()("更多登录方式（不可用）", "More sign-in options (unavailable)"),
		() => n()("还没有账号？", "Don't have an account?"),
		() => n()("立即注册", "Sign up now")
	]), aa("submit", h, l), W("click", re, () => R(a, !U(a))), W("click", se, () => R(c, (e) => e("找回密码暂未接入", "Password recovery is not available yet"))), W("click", fe, () => R(c, (e) => e("Apple 登录暂不可用", "Apple sign-in is not available yet"))), W("click", M, () => R(c, (e) => e("Google 登录暂不可用", "Google sign-in is not available yet"))), W("click", pe, () => R(c, (e) => e("其他登录方式暂不可用", "Other sign-in options are not available yet"))), W("click", ge, () => t.switchTo("register")), K(e, u), $e(), i();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/mail.svelte
var Qs = {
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
Qs.node;
var $s = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ec(e, t) {
	let n = /* @__PURE__ */ Xo(t, $s);
	ls(e, Qo(() => n, { get icon() {
		return Qs;
	} }));
}
// src/Register.svelte
var tc = /* @__PURE__ */ G("<p class=\"auth-error\" role=\"alert\"> </p>"), nc = /* @__PURE__ */ G("<p class=\"auth-feedback\" role=\"status\"> </p>"), rc = /* @__PURE__ */ G("<div class=\"auth-page auth-register\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"name\" autocomplete=\"nickname\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"email\" name=\"email\" autocomplete=\"username\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"confirm\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-check auth-terms\"><input type=\"checkbox\" name=\"agreed\"/><span> <button type=\"button\" class=\"auth-link\"> </button> <button type=\"button\" class=\"auth-link\"> </button></span></label> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function ic(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(void 0), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(void 0);
	async function u(e) {
		if (e.preventDefault(), U(c)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("name") ?? "").trim(), i = String(n.get("email") ?? "").trim(), a = String(n.get("password") ?? ""), o = String(n.get("confirm") ?? "");
		if (!r) R(s, (e) => e("请输入用户名", "Enter a username"));
		else if (r.includes("@")) R(s, (e) => e("用户名不能包含 @。", "Usernames cannot contain @."));
		else if (a.length < 8) R(s, (e) => e("密码至少 8 个字符", "Password must be at least 8 characters"));
		else if (a !== o) R(s, (e) => e("两次输入的密码不一致", "Passwords do not match"));
		else if (!n.has("agreed")) R(s, (e) => e("请先同意用户协议和隐私政策", "Please agree to the Terms of Service and Privacy Policy"));
		else {
			R(c, !0), R(s, void 0), R(l, void 0);
			try {
				await Ws.register({
					email: i,
					name: r,
					password: a
				}), t.switchTo("workbench");
			} catch (e) {
				R(s, (t) => qs(e, t));
			} finally {
				R(c, !1);
			}
		}
	}
	var d = rc(), f = z(d), p = z(f);
	Rs(p, { register: !0 });
	var m = V(p, 2), h = z(m);
	Bs(z(h), {}), F(h);
	var g = V(h, 2), _ = z(g), v = B(_, !0), y = V(_, 2), b = B(y, !0), x = V(y, 2), S = (e) => {
		var t = tc(), r = B(t, !0);
		H((e) => q(r, e), [() => U(s)(n())]), K(e, t);
	};
	J(x, (e) => {
		U(s) && e(S);
	});
	var C = V(x, 2), w = (e) => {
		var t = nc(), r = B(t, !0);
		H((e) => q(r, e), [() => U(l)(n())]), K(e, t);
	};
	J(C, (e) => {
		U(l) && e(w);
	});
	var T = V(C, 2), E = z(T);
	xs(z(E), {
		size: 18,
		"aria-hidden": "true"
	}), F(E);
	var ee = V(E);
	F(T);
	var te = V(T, 2), ne = z(te);
	ec(z(ne), {
		size: 18,
		"aria-hidden": "true"
	}), F(ne);
	var re = V(ne);
	F(te);
	var ie = V(te, 2), D = z(ie);
	vs(z(D), {
		size: 18,
		"aria-hidden": "true"
	}), F(D);
	var O = V(D, 2), ae = V(O, 2), oe = z(ae), k = (e) => {
		hs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, se = (e) => {
		fs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	J(oe, (e) => {
		U(a) ? e(k) : e(se, -1);
	}), F(ae), F(ie);
	var ce = V(ie, 2), le = z(ce);
	vs(z(le), {
		size: 18,
		"aria-hidden": "true"
	}), F(le);
	var ue = V(le, 2), A = V(ue, 2), j = z(A), de = (e) => {
		hs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, fe = (e) => {
		fs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	J(j, (e) => {
		U(o) ? e(de) : e(fe, -1);
	}), F(A), F(ce);
	var M = V(ce, 2), pe = V(z(M)), me = z(pe), he = V(me), ge = B(he, !0), N = V(he), _e = V(N), P = B(_e, !0);
	F(pe), F(M);
	var ve = V(M, 2), ye = B(ve, !0), be = V(ve, 2), xe = B(z(be), !0);
	F(be);
	var Se = V(be, 2), Ce = z(Se), we = V(Ce, 2), Te = V(we, 2);
	F(Se);
	var Ee = V(Se, 2), De = z(Ee), Oe = V(De), ke = B(Oe, !0);
	F(Ee), F(g), F(m), F(f), F(d), H((e, t, n, r, i, s, l, u, d, f, p, m, h, g, _, y, x, S, C, w, T, E, te) => {
		q(v, e), q(b, t), Y(ee, "aria-label", n), Y(ee, "placeholder", r), Y(re, "aria-label", i), Y(re, "placeholder", s), Y(O, "type", U(a) ? "text" : "password"), Y(O, "aria-label", l), Y(O, "placeholder", u), Y(ae, "aria-label", d), Y(ue, "type", U(o) ? "text" : "password"), Y(ue, "aria-label", f), Y(ue, "placeholder", p), Y(A, "aria-label", m), q(me, `${h ?? ""} `), q(ge, g), q(N, ` ${_ ?? ""} `), q(P, y), ve.disabled = U(c), q(ye, x), q(xe, S), Y(Ce, "aria-label", C), Y(we, "aria-label", w), Y(Te, "aria-label", T), q(De, `${E ?? ""} `), q(ke, te);
	}, [
		() => n()("注册账号", "Create an account"),
		() => n()("创建您的 AutoOwl 账号", "Create your AutoOwl account"),
		() => n()("用户名", "Username"),
		() => n()("请输入用户名", "Enter your username"),
		() => n()("邮箱地址", "Email address"),
		() => n()("请输入邮箱地址", "Enter your email address"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => U(a) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("确认密码", "Confirm password"),
		() => n()("请再次输入密码", "Enter your password again"),
		() => U(o) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("我已阅读并同意", "I have read and agree to the"),
		() => n()("《用户协议》", "Terms of Service"),
		() => n()("和", "and"),
		() => n()("《隐私政策》", "Privacy Policy"),
		() => U(c) ? n()("注册中…", "Signing up…") : n()("注册", "Sign up"),
		() => n()("或使用以下方式注册", "Or sign up with"),
		() => n()("Apple 注册（不可用）", "Apple sign-up (unavailable)"),
		() => n()("Google 注册（不可用）", "Google sign-up (unavailable)"),
		() => n()("更多注册方式（不可用）", "More sign-up options (unavailable)"),
		() => n()("已有账号？", "Already have an account?"),
		() => n()("立即登录", "Sign in now")
	]), aa("submit", g, u), W("click", ae, () => R(a, !U(a))), W("click", A, () => R(o, !U(o))), W("click", he, () => R(l, (e) => e("用户协议暂未提供", "Terms of Service are not available yet"))), W("click", _e, () => R(l, (e) => e("隐私政策暂未提供", "Privacy Policy is not available yet"))), W("click", Ce, () => R(l, (e) => e("Apple 注册暂不可用", "Apple sign-up is not available yet"))), W("click", we, () => R(l, (e) => e("Google 注册暂不可用", "Google sign-up is not available yet"))), W("click", Te, () => R(l, (e) => e("其他注册方式暂不可用", "Other sign-up options are not available yet"))), W("click", Oe, () => t.switchTo("login")), K(e, d), $e(), i();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/bell.svelte
var ac = {
	name: "bell",
	size: 24,
	node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]
};
ac.node;
var oc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function sc(e, t) {
	let n = /* @__PURE__ */ Xo(t, oc);
	ls(e, Qo(() => n, { get icon() {
		return ac;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var cc = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
cc.node;
var lc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function uc(e, t) {
	let n = /* @__PURE__ */ Xo(t, lc);
	ls(e, Qo(() => n, { get icon() {
		return cc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var dc = {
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
dc.node;
var fc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function pc(e, t) {
	let n = /* @__PURE__ */ Xo(t, fc);
	ls(e, Qo(() => n, { get icon() {
		return dc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var mc = {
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
mc.node;
var hc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gc(e, t) {
	let n = /* @__PURE__ */ Xo(t, hc);
	ls(e, Qo(() => n, { get icon() {
		return mc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var _c = {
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
_c.node;
var vc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function yc(e, t) {
	let n = /* @__PURE__ */ Xo(t, vc);
	ls(e, Qo(() => n, { get icon() {
		return _c;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var bc = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
bc.node;
var xc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Sc(e, t) {
	let n = /* @__PURE__ */ Xo(t, xc);
	ls(e, Qo(() => n, { get icon() {
		return bc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var Cc = {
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
Cc.node;
var wc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Tc(e, t) {
	let n = /* @__PURE__ */ Xo(t, wc);
	ls(e, Qo(() => n, { get icon() {
		return Cc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var Ec = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
Ec.node;
var Dc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Oc(e, t) {
	let n = /* @__PURE__ */ Xo(t, Dc);
	ls(e, Qo(() => n, { get icon() {
		return Ec;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var kc = {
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
kc.node;
var Ac = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function jc(e, t) {
	let n = /* @__PURE__ */ Xo(t, Ac);
	ls(e, Qo(() => n, { get icon() {
		return kc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var Mc = {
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
Mc.node;
var Nc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Pc(e, t) {
	let n = /* @__PURE__ */ Xo(t, Nc);
	ls(e, Qo(() => n, { get icon() {
		return Mc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var Fc = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
Fc.node;
var Ic = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Lc(e, t) {
	let n = /* @__PURE__ */ Xo(t, Ic);
	ls(e, Qo(() => n, { get icon() {
		return Fc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var Rc = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
Rc.node;
var zc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bc(e, t) {
	let n = /* @__PURE__ */ Xo(t, zc);
	ls(e, Qo(() => n, { get icon() {
		return Rc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var Vc = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
Vc.node;
var Hc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Uc(e, t) {
	let n = /* @__PURE__ */ Xo(t, Hc);
	ls(e, Qo(() => n, { get icon() {
		return Vc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var Wc = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
Wc.node;
var Gc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kc(e, t) {
	let n = /* @__PURE__ */ Xo(t, Gc);
	ls(e, Qo(() => n, { get icon() {
		return Wc;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var qc = Array.isArray, Jc = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (qc(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Jc(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, Yc = /\s+/g, Xc = Array.isArray, Zc = (e) => typeof e != "string" || !e ? e : e.replace(Yc, " ").trim(), Qc = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, $c = (...e) => {
	let t = Jc(e);
	if (t) return Qc(t) ? Zc(t) : t;
}, el = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, tl = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, nl = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, rl = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? $c(n[e], r) : r;
	}
	return e;
}, il = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Xc(r) ? il(r, t) : r && t.push(r);
	}
}, al = (...e) => {
	let t = [];
	il(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, ol = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = Xc(t) || Xc(n) ? al(n, t) : typeof t == "object" && typeof n == "object" && t && n ? ol(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, sl = {
	twMerge: !0,
	twMergeConfig: {}
}, cl = 256, ll = 128, ul = /* @__PURE__ */ Symbol("tv-cache-miss"), dl = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", fl = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = el(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, pl = (e, t) => {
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
}, ml = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = fl(c);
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
		let c = fl(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, hl = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = pl(n, i[t]), n += ",";
		}
		n += "c=", n = pl(n, i.class), n += "|cn=", n = pl(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = pl(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = pl(n, i.class), n += "|cn=", n = pl(n, i.className), n += ";";
	}
	return n;
}, gl = (e = cl) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : ul;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, _l = (e = ll) => {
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
			return ul;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, vl = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!dl(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= _l();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== ul) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function yl() {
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
var bl = yl(), xl = (e) => {
	!tl(e.twMergeConfig) && !nl(e.twMergeConfig, bl.cachedTwMergeConfig) && (bl.didTwMergeConfigChange = !0, bl.cachedTwMergeConfig = e.twMergeConfig);
}, Sl = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: tl(a)
		});
	}
	return n;
}, Cl = (e) => {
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
}, wl = (e) => {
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
}, Tl = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, El = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...sl,
		...t
	}, l = e.slots !== void 0, u = n?.base ? $c(n.base, e?.base) : e?.base, d = n?.variants && !tl(n.variants) ? ol(i, n.variants) : i, f = n?.defaultVariants && !tl(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	xl(c);
	let p = !n?.slots || tl(n.slots), m = l ? p && n?.base ? $c(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : $c(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : rl({ ...n?.slots }, tl(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || tl(n.compoundVariants) ? a : al(n?.compoundVariants, a), v = !n?.compoundSlots || tl(n.compoundSlots) ? o : al(n?.compoundSlots, o), y = Object.keys(d);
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
}, Dl = (e) => (e.compiledVariants === null && (e.compiledVariants = Sl(e.variants, e.variantKeys), e.compiledCompoundVariants = Cl(e.compoundVariants), e.compiledCompoundSlots = wl(e.compoundSlots), e.compiledCompoundSlotsBySlot = Tl(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), Ol = [], kl = [], Al = [], jl = [], Ml = [], Nl = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, Pl = (e) => e == null || e === !1, Fl = (e, t) => {
	if (!Array.isArray(e)) return e === t || Pl(e) && Pl(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || Pl(r) && Pl(t)) return !0;
	}
	return !1;
}, Il = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = el(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? el(o);
	return e.values[s || "false"];
}, Ll = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!Fl(r[i], t[i])) return !1;
	}
	return !0;
}, Rl = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, zl = (e, t, n) => {
	let r = kl;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = Il(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, Bl = (e, t, n, r, i) => {
	let a = kl;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = Il(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, Vl = (e, t) => {
	let n = Al;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Ll(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Hl = (e, t, n) => {
	let r = jl;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		Ll(a, n) && (Rl(r, e, a.source.class), Rl(r, e, a.source.className));
	}
	return r;
}, Ul = (e, t) => {
	let n = Ml;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Ll(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Wl = (e, t) => {
	let { base: n, config: r } = e, i = ul, a = vl(t, r);
	return ((e) => (i === ul && (i = t(r, n)), a(i, e)));
}, Gl = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = Ol, u = null, d = vl(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? Vl(s, Nl(i, e)) : void 0;
		return t(r, n, zl(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (Dl(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? Ol);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= gl();
			let e = ml(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? hl(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === ul ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, Kl = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Dl(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = vl(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? Ol, y = (e, o) => {
					let s = h ? Nl(r, e, o) : void 0, c = s ? Hl(d, u, s) : void 0, l = s ? Ul(f, s) : void 0;
					return t(n, a[d], Bl(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= gl();
						let i = ml(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === ul ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? hl(t, n) : "";
		}
		return d;
	});
}, ql = (e, t) => {
	if (e.mode === "plain") return Wl(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? Kl(e, t) : Gl(e, t), n(r)));
}, Jl = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Yl = (e) => {
	let t = (t, n) => {
		let r = El(t, n), i = ql(r, e);
		return Jl(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? ol(e, r) : e)
	};
}, Xl = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, Zl = (e, t) => ({
	classGroupId: e,
	validator: t
}), Ql = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), $l = "-", eu = [], tu = "arbitrary..", nu = (e) => {
	let t = au(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return iu(e);
			let n = e.split($l);
			return ru(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Xl(i, t) : t : i || eu;
			}
			return n[e] || eu;
		}
	};
}, ru = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ru(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join($l) : e.slice(t).join($l), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, iu = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? tu + r : void 0;
}, au = (e) => {
	let { theme: t, classGroups: n } = e;
	return ou(n, t);
}, ou = (e, t) => {
	let n = Ql();
	for (let r in e) su(e[r], n, r, t);
	return n;
}, su = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) cu(e[a], t, n, r);
}, cu = (e, t, n, r) => {
	typeof e == "string" ? lu(e, t, n) : typeof e == "function" ? uu(e, t, n, r) : du(e, t, n, r);
}, lu = (e, t, n) => {
	let r = e === "" ? t : fu(t, e);
	r.classGroupId = n;
}, uu = (e, t, n, r) => {
	pu(e) ? su(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Zl(n, e)));
}, du = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		su(o, fu(t, a), n, r);
	}
}, fu = (e, t) => {
	let n = e, r = t.split($l), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Ql(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, pu = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, mu = "!", hu = 58, gu = 47, _u = 91, vu = 93, yu = 40, bu = 41, xu = 33, Su = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), Cu = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === hu) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === gu) {
				a = s;
				continue;
			}
		}
		o === _u ? n++ : o === vu ? n-- : o === yu ? r++ : o === bu && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === xu ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === xu && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return Su(t, l, c, d);
}, wu = (e) => {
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
}, Tu = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, Eu = 4096, Du = 16384, Ou = (e) => {
	let t = wu(e), n = ku(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = nu(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = Cu(e);
		if (a) return Tu;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return Tu;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + mu : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > Eu && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: Cu,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > Du && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, ku = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Au = 500, ju = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = Ou(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > Au && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(Jc(e));
	return c.mergeString = o, c;
}, Mu = [], Nu = (e) => {
	let t = (t) => t[e] || Mu;
	return t.isThemeGetter = !0, t;
}, Pu = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Fu = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Iu = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Lu = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ru = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, zu = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Bu = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Vu = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Hu = Number, Uu = Number.isNaN, Wu = Number.isInteger, Gu = (e) => Iu.test(e), Ku = (e) => !!e && !Uu(Hu(e)), qu = (e) => !!e && Wu(Hu(e)), Ju = (e) => e.endsWith("%") && Ku(e.slice(0, -1)), Yu = (e) => Lu.test(e), Xu = () => !0, Zu = (e) => Ru.test(e) && !zu.test(e), Qu = () => !1, $u = (e) => Bu.test(e), ed = (e) => Vu.test(e), td = (e) => !X(e) && !Z(e), nd = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), rd = (e) => vd(e, Sd, Qu), X = (e) => Pu.test(e), id = (e) => vd(e, Cd, Zu), ad = (e) => vd(e, wd, Ku), od = (e) => vd(e, Ed, Xu), sd = (e) => vd(e, Td, Qu), cd = (e) => vd(e, bd, Qu), ld = (e) => vd(e, xd, ed), ud = (e) => vd(e, Dd, $u), Z = (e) => Fu.test(e), dd = (e) => yd(e, Cd), fd = (e) => yd(e, Td), pd = (e) => yd(e, bd), md = (e) => yd(e, Sd), hd = (e) => yd(e, xd), gd = (e) => yd(e, Dd, !0), _d = (e) => yd(e, Ed, !0), vd = (e, t, n) => {
	let r = Pu.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, yd = (e, t, n = !1) => {
	let r = Fu.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, bd = (e) => e === "position" || e === "percentage", xd = (e) => e === "image" || e === "url", Sd = (e) => e === "length" || e === "size" || e === "bg-size", Cd = (e) => e === "length", wd = (e) => e === "number", Td = (e) => e === "family-name", Ed = (e) => e === "number" || e === "weight", Dd = (e) => e === "shadow", Od = () => {
	let e = Nu("color"), t = Nu("font"), n = Nu("text"), r = Nu("font-weight"), i = Nu("tracking"), a = Nu("leading"), o = Nu("breakpoint"), s = Nu("container"), c = Nu("spacing"), l = Nu("radius"), u = Nu("shadow"), d = Nu("inset-shadow"), f = Nu("text-shadow"), p = Nu("drop-shadow"), m = Nu("blur"), h = Nu("perspective"), g = Nu("aspect"), _ = Nu("ease"), v = Nu("animate"), y = () => [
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
		Gu,
		"full",
		"auto",
		...w()
	], E = () => [
		qu,
		"none",
		"subgrid",
		Z,
		X
	], ee = () => [
		"auto",
		{ span: [
			"full",
			qu,
			Z,
			X
		] },
		qu,
		Z,
		X
	], te = () => [
		qu,
		"auto",
		Z,
		X
	], ne = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		X
	], re = () => [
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
	], ie = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], D = () => ["auto", ...w()], O = () => [
		Gu,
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
		Gu,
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
		Gu,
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
		pd,
		cd,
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
		md,
		rd,
		{ size: [Z, X] }
	], ue = () => [
		Ju,
		dd,
		id
	], A = () => [
		"",
		"none",
		"full",
		l,
		Z,
		X
	], j = () => [
		"",
		Ku,
		dd,
		id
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
		Ku,
		Ju,
		pd,
		cd
	], pe = () => [
		"",
		"none",
		m,
		Z,
		X
	], me = () => [
		"none",
		Ku,
		Z,
		X
	], he = () => [
		"none",
		Ku,
		Z,
		X
	], ge = () => [
		Ku,
		Z,
		X
	], N = () => [
		Gu,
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
			blur: [Yu],
			breakpoint: [Yu],
			color: [Xu],
			container: [Yu],
			"drop-shadow": [Yu],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [td],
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
			"inset-shadow": [Yu],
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
			radius: [Yu],
			shadow: [Yu],
			spacing: ["px", Ku],
			text: [Yu],
			"text-shadow": [Yu],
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
				Gu,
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
			"container-named": [nd],
			columns: [{ columns: [
				Ku,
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
				qu,
				"auto",
				Z,
				X
			] }],
			basis: [{ basis: [
				Gu,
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
				Ku,
				Gu,
				"auto",
				"initial",
				"none",
				X
			] }],
			grow: [{ grow: [
				"",
				Ku,
				Z,
				X
			] }],
			shrink: [{ shrink: [
				"",
				Ku,
				Z,
				X
			] }],
			order: [{ order: [
				qu,
				"first",
				"last",
				"none",
				Z,
				X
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
			"justify-content": [{ justify: [...re(), "normal"] }],
			"justify-items": [{ "justify-items": [...ie(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...ie()] }],
			"align-content": [{ content: ["normal", ...re()] }],
			"align-items": [{ items: [...ie(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...ie(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": re() }],
			"place-items": [{ "place-items": [...ie(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...ie()] }],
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
			m: [{ m: D() }],
			mx: [{ mx: D() }],
			my: [{ my: D() }],
			ms: [{ ms: D() }],
			me: [{ me: D() }],
			mbs: [{ mbs: D() }],
			mbe: [{ mbe: D() }],
			mt: [{ mt: D() }],
			mr: [{ mr: D() }],
			mb: [{ mb: D() }],
			ml: [{ ml: D() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: O() }],
			"inline-size": [{ inline: ["auto", ...ae()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ae()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ae()] }],
			"block-size": [{ block: ["auto", ...oe()] }],
			"min-block-size": [{ "min-block": ["auto", ...oe()] }],
			"max-block-size": [{ "max-block": ["none", ...oe()] }],
			w: [{ w: [
				s,
				"screen",
				...O()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...O()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...O()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...O()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...O()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...O()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				dd,
				id
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				_d,
				od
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
				Ju,
				X
			] }],
			"font-family": [{ font: [
				fd,
				sd,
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
				Ku,
				"none",
				Z,
				ad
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
				Ku,
				"from-font",
				"auto",
				Z,
				id
			] }],
			"text-decoration-color": [{ decoration: k() }],
			"underline-offset": [{ "underline-offset": [
				Ku,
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
				qu,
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
						qu,
						Z,
						X
					],
					radial: [
						"",
						Z,
						X
					],
					conic: [
						qu,
						Z,
						X
					]
				},
				hd,
				ld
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
				Ku,
				Z,
				X
			] }],
			"outline-w": [{ outline: [
				"",
				Ku,
				dd,
				id
			] }],
			"outline-color": [{ outline: k() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				gd,
				ud
			] }],
			"shadow-color": [{ shadow: k() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				gd,
				ud
			] }],
			"inset-shadow-color": [{ "inset-shadow": k() }],
			"ring-w": [{ ring: j() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: k() }],
			"ring-offset-w": [{ "ring-offset": [Ku, id] }],
			"ring-offset-color": [{ "ring-offset": k() }],
			"inset-ring-w": [{ "inset-ring": j() }],
			"inset-ring-color": [{ "inset-ring": k() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				gd,
				ud
			] }],
			"text-shadow-color": [{ "text-shadow": k() }],
			opacity: [{ opacity: [
				Ku,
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
			"mask-image-linear-pos": [{ "mask-linear": [Ku] }],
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
			"mask-image-conic-pos": [{ "mask-conic": [Ku] }],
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
				Ku,
				Z,
				X
			] }],
			contrast: [{ contrast: [
				Ku,
				Z,
				X
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				gd,
				ud
			] }],
			"drop-shadow-color": [{ "drop-shadow": k() }],
			grayscale: [{ grayscale: [
				"",
				Ku,
				Z,
				X
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Ku,
				Z,
				X
			] }],
			invert: [{ invert: [
				"",
				Ku,
				Z,
				X
			] }],
			saturate: [{ saturate: [
				Ku,
				Z,
				X
			] }],
			sepia: [{ sepia: [
				"",
				Ku,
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
				Ku,
				Z,
				X
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Ku,
				Z,
				X
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Ku,
				Z,
				X
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Ku,
				Z,
				X
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Ku,
				Z,
				X
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Ku,
				Z,
				X
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Ku,
				Z,
				X
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Ku,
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
				Ku,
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
				Ku,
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
			skew: [{ skew: ge() }],
			"skew-x": [{ "skew-x": ge() }],
			"skew-y": [{ "skew-y": ge() }],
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
			translate: [{ translate: N() }],
			"translate-x": [{ "translate-x": N() }],
			"translate-y": [{ "translate-y": N() }],
			"translate-z": [{ "translate-z": N() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				qu,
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
				Ku,
				dd,
				id,
				ad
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
}, kd = (e, { extend: t = {}, override: n = {} }) => (jd(e.theme, n.theme), jd(e.classGroups, n.classGroups), jd(e.conflictingClassGroups, n.conflictingClassGroups), jd(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), Ad(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), Ad(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), Md(e.theme, t.theme), Md(e.classGroups, t.classGroups), Md(e.conflictingClassGroups, t.conflictingClassGroups), Md(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), Nd(e, t, "postfixLookupClassGroups"), Nd(e, t, "orderSensitiveModifiers"), e), Ad = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, jd = (e, t) => {
	if (t) for (let n in t) Ad(e, n, t[n]);
}, Md = (e, t) => {
	if (t) for (let n in t) Nd(e, t, n);
}, Nd = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, Pd = (e) => ju(e ? typeof e == "function" ? () => e(Od()) : () => kd(Od(), e) : Od), Fd = (e) => {
	if (tl(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !tl(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, Id = (e) => {
	let t = Pd(Fd(e));
	return (e) => t.mergeString(e);
}, Ld, Rd = () => (Ld ||= Pd(), Ld), zd = () => ((!bl.cachedTwMerge || bl.didTwMergeConfigChange) && (bl.didTwMergeConfigChange = !1, bl.cachedTwMerge = Id(bl.cachedTwMergeConfig)), bl.cachedTwMerge), Bd = (e) => {
	let t = e?.twMergeConfig;
	t && !tl(t) && (nl(t, bl.cachedTwMergeConfig) || (bl.cachedTwMergeConfig = t, bl.didTwMergeConfigChange = !0));
}, Vd = (e) => Jc(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var Hd = bl.reset.bind(bl);
bl.reset = () => {
	Ld = void 0, Hd();
};
var Ud = (e, t) => {
	let n = Vd(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (Bd(t), (t?.twMergeConfig && !tl(t.twMergeConfig) ? zd() : Rd().mergeString)(n) || void 0);
}, Wd = Yl((e, ...t) => Ud(t, e)), Gd = Wd.tv;
Wd.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Kd = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, qd = (e, t) => ({
	classGroupId: e,
	validator: t
}), Jd = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Yd = "-", Xd = [], Zd = "arbitrary..", Qd = (e) => {
	let t = tf(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return ef(e);
			let n = e.split(Yd);
			return $d(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Kd(i, t) : t : i || Xd;
			}
			return n[e] || Xd;
		}
	};
}, $d = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = $d(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Yd) : e.slice(t).join(Yd), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, ef = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Zd + r : void 0;
})(), tf = (e) => {
	let { theme: t, classGroups: n } = e;
	return nf(n, t);
}, nf = (e, t) => {
	let n = Jd();
	for (let r in e) rf(e[r], n, r, t);
	return n;
}, rf = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) af(e[a], t, n, r);
}, af = (e, t, n, r) => {
	typeof e == "string" ? of(e, t, n) : typeof e == "function" ? sf(e, t, n, r) : cf(e, t, n, r);
}, of = (e, t, n) => {
	let r = e === "" ? t : lf(t, e);
	r.classGroupId = n;
}, sf = (e, t, n, r) => {
	uf(e) ? rf(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(qd(n, e)));
}, cf = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		rf(o, lf(t, a), n, r);
	}
}, lf = (e, t) => {
	let n = e, r = t.split(Yd), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Jd(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, uf = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, df = (e) => {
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
}, ff = "!", pf = ":", mf = [], hf = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), gf = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === pf) {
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
		s.endsWith(ff) ? (c = s.slice(0, -1), l = !0) : s.startsWith(ff) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(ff) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return hf(t, l, c, d);
	};
	if (t) {
		let e = t + pf, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : hf(mf, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, _f = (e) => {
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
}, vf = (e) => ({
	cache: df(e.cacheSize),
	parseClassName: gf(e),
	sortModifiers: _f(e),
	postfixLookupClassGroupIds: yf(e),
	...Qd(e)
}), yf = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, bf = /\s+/, xf = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(bf), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + ff : _, y = v + g;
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
}, Sf = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Cf(n)) && (i && (i += " "), i += r);
	return i;
}, Cf = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Cf(e[r])) && (n && (n += " "), n += t);
	return n;
}, wf = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = vf(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = xf(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Sf(...e));
}, Tf = [], Ef = (e) => {
	let t = (t) => t[e] || Tf;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Df = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Of = /^\((?:(\w[\w-]*):)?(.+)\)$/i, kf = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Af = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, jf = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Mf = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, Nf = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Pf = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Ff = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, If = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Lf = (e) => kf.test(e), Rf = (e) => !!e && !Number.isNaN(Number(e)), zf = (e) => !!e && Number.isInteger(Number(e)), Bf = (e) => e.endsWith("%") && Rf(e.slice(0, -1)), Vf = (e) => Af.test(e), Hf = () => !0, Uf = (e) => (jf.test(e) || Mf.test(e)) && !Nf.test(e), Wf = (e) => Pf.test(e) && !Nf.test(e), Gf = () => !1, Kf = (e) => Ff.test(e), qf = (e) => If.test(e), Jf = (e) => !Q(e) && !$(e), Yf = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Xf = (e) => pp(e, _p, Gf), Q = (e) => Df.test(e), Zf = (e) => pp(e, vp, Uf), Qf = (e) => pp(e, yp, Wf), $f = (e) => pp(e, bp, Rf), ep = (e) => pp(e, Sp, Hf), tp = (e) => pp(e, xp, Gf), np = (e) => pp(e, hp, Gf), rp = (e) => pp(e, gp, qf), ip = (e) => pp(e, Cp, Kf), $ = (e) => Of.test(e), ap = (e) => mp(e, vp), op = (e) => mp(e, yp, !0), sp = (e) => mp(e, xp), cp = (e) => mp(e, hp), lp = (e) => mp(e, _p), up = (e) => mp(e, gp), dp = (e) => mp(e, Cp, !0), fp = (e) => mp(e, Sp, !0), pp = (e, t, n) => {
	let r = Df.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, mp = (e, t, n = !1) => {
	let r = Of.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, hp = (e) => e === "position" || e === "percentage", gp = (e) => e === "image" || e === "url", _p = (e) => e === "length" || e === "size" || e === "bg-size", vp = (e) => e === "length", yp = (e) => e !== "color", bp = (e) => e === "number", xp = (e) => e === "family-name", Sp = (e) => e === "number" || e === "weight", Cp = (e) => e === "shadow", wp = /*#__PURE__*/ wf(() => {
	let e = Ef("color"), t = Ef("font"), n = Ef("text"), r = Ef("font-weight"), i = Ef("tracking"), a = Ef("leading"), o = Ef("breakpoint"), s = Ef("container"), c = Ef("spacing"), l = Ef("radius"), u = Ef("shadow"), d = Ef("inset-shadow"), f = Ef("text-shadow"), p = Ef("drop-shadow"), m = Ef("blur"), h = Ef("perspective"), g = Ef("aspect"), _ = Ef("ease"), v = Ef("animate"), y = () => [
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
		Lf,
		"full",
		"auto",
		...w()
	], E = () => [
		zf,
		"none",
		"subgrid",
		$,
		Q
	], ee = () => [
		"auto",
		{ span: [
			"full",
			zf,
			$,
			Q
		] },
		zf,
		$,
		Q
	], te = () => [
		zf,
		"auto",
		$,
		Q
	], ne = () => [
		"auto",
		"min",
		"max",
		"fr",
		Rf,
		$,
		Q
	], re = () => [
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
	], ie = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], D = () => ["auto", ...w()], O = () => [
		Lf,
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
		Lf,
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
		Lf,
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
		cp,
		np,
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
		lp,
		Xf,
		{ size: [$, Q] }
	], ue = () => [
		Bf,
		ap,
		Zf
	], A = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], j = () => [
		"",
		Rf,
		ap,
		Zf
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
		Rf,
		Bf,
		op,
		Qf
	], pe = () => [
		"",
		"none",
		m,
		$,
		Q
	], me = () => [
		"none",
		Rf,
		$,
		Q
	], he = () => [
		"none",
		Rf,
		$,
		Q
	], ge = () => [
		Rf,
		$,
		Q
	], N = () => [
		Lf,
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
			blur: [Vf],
			breakpoint: [Vf],
			color: [Hf],
			container: [Vf],
			"drop-shadow": [Vf],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Jf],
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
			"inset-shadow": [Vf],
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
			radius: [Vf],
			shadow: [Vf],
			spacing: ["px", Rf],
			text: [Vf],
			"text-shadow": [Vf],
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
				Lf,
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
			"container-named": [Yf],
			columns: [{ columns: [
				Rf,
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
				zf,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Lf,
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
				Rf,
				Lf,
				"auto",
				"initial",
				"none",
				$,
				Q
			] }],
			grow: [{ grow: [
				"",
				Rf,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Rf,
				$,
				Q
			] }],
			order: [{ order: [
				zf,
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
			"justify-content": [{ justify: [...re(), "normal"] }],
			"justify-items": [{ "justify-items": [...ie(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...ie()] }],
			"align-content": [{ content: ["normal", ...re()] }],
			"align-items": [{ items: [...ie(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...ie(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": re() }],
			"place-items": [{ "place-items": [...ie(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...ie()] }],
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
			m: [{ m: D() }],
			mx: [{ mx: D() }],
			my: [{ my: D() }],
			ms: [{ ms: D() }],
			me: [{ me: D() }],
			mbs: [{ mbs: D() }],
			mbe: [{ mbe: D() }],
			mt: [{ mt: D() }],
			mr: [{ mr: D() }],
			mb: [{ mb: D() }],
			ml: [{ ml: D() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: O() }],
			"inline-size": [{ inline: ["auto", ...ae()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ae()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ae()] }],
			"block-size": [{ block: ["auto", ...oe()] }],
			"min-block-size": [{ "min-block": ["auto", ...oe()] }],
			"max-block-size": [{ "max-block": ["none", ...oe()] }],
			w: [{ w: [
				s,
				"screen",
				...O()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...O()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...O()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...O()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...O()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...O()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				ap,
				Zf
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				fp,
				ep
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
				Bf,
				$,
				Q
			] }],
			"font-family": [{ font: [
				sp,
				tp,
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
				Rf,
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
				Rf,
				"from-font",
				"auto",
				ap,
				cp,
				Zf
			] }],
			"text-decoration-color": [{ decoration: k() }],
			"underline-offset": [{ "underline-offset": [
				Rf,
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
				zf,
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
						zf,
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
						zf,
						$,
						Q
					]
				},
				up,
				rp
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
				Rf,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Rf,
				ap,
				Zf
			] }],
			"outline-color": [{ outline: k() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				dp,
				ip
			] }],
			"shadow-color": [{ shadow: k() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				dp,
				ip
			] }],
			"inset-shadow-color": [{ "inset-shadow": k() }],
			"ring-w": [{ ring: j() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: k() }],
			"ring-offset-w": [{ "ring-offset": [Rf, Zf] }],
			"ring-offset-color": [{ "ring-offset": k() }],
			"inset-ring-w": [{ "inset-ring": j() }],
			"inset-ring-color": [{ "inset-ring": k() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				dp,
				ip
			] }],
			"text-shadow-color": [{ "text-shadow": k() }],
			opacity: [{ opacity: [
				Rf,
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
				Rf,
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
				Rf,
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
				Rf,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Rf,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				dp,
				ip
			] }],
			"drop-shadow-color": [{ "drop-shadow": k() }],
			grayscale: [{ grayscale: [
				"",
				Rf,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Rf,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Rf,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Rf,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Rf,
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
				Rf,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Rf,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Rf,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Rf,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Rf,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Rf,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Rf,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Rf,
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
				Rf,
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
				Rf,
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
			skew: [{ skew: ge() }],
			"skew-x": [{ "skew-x": ge() }],
			"skew-y": [{ "skew-y": ge() }],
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
			translate: [{ translate: N() }],
			"translate-x": [{ "translate-x": N() }],
			"translate-y": [{ "translate-y": N() }],
			"translate-z": [{ "translate-z": N() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				zf,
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
				Rf,
				ap,
				Zf,
				$f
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
}), Tp = (...e) => wp(ja(e)), Ep = Gd({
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
}), Dp = /* @__PURE__ */ new Set([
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
]), Op = /* @__PURE__ */ G("<a><!></a>"), kp = /* @__PURE__ */ G("<button><!></button>");
function Ap(e, t) {
	Qe(t, !0);
	let n = $o(t, "variant", 3, "default"), r = $o(t, "size", 3, "default"), i = $o(t, "ref", 15, null), a = $o(t, "href", 3, void 0), o = $o(t, "type", 3, "button"), s = /* @__PURE__ */ Xo(t, Dp);
	var c = ya(), l = Sn(c), u = (e) => {
		var o = Op();
		Eo(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => Tp(Ep({
			variant: n(),
			size: r()
		}), t.class)]), Qa(z(o), () => t.children ?? f), F(o), Fo(o, (e) => i(e), () => i()), K(e, o);
	}, d = (e) => {
		var a = kp();
		Eo(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => Tp(Ep({
			variant: n(),
			size: r()
		}), t.class)]), Qa(z(a), () => t.children ?? f), F(a), Fo(a, (e) => i(e), () => i()), K(e, a);
	};
	J(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), K(e, c), $e();
}
// src/AppearanceControls.svelte
var jp = /* @__PURE__ */ G("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), Mp = /* @__PURE__ */ G("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), Np = /* @__PURE__ */ G("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function Pp(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = document.documentElement, o = "portico.ssr-svelte.appearance", s = [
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
	var _ = Np();
	aa("pageshow", fn, (e) => {
		e.persisted && h();
	}), aa("storage", fn, (e) => {
		e.key === o && h();
	});
	var v = z(_);
	Ap(v, {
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
			var r = jp(), i = Sn(r), a = V(i);
			H((e, t) => {
				Y(i, "data-palette", U(c)), Y(i, "data-theme", U(u)), q(a, ` ${e ?? ""} · ${t ?? ""}`);
			}, [() => n()("配色", "Palette"), () => n()(U(d).zh, U(d).en)]), K(e, r);
		},
		$$slots: { default: !0 }
	});
	var y = V(v, 2), b = z(y);
	Ka(b, 21, () => s, (e) => e.value, (e, t) => {
		var r = Mp(), i = z(r), a = B(V(i, 2), !0);
		F(r), H((e) => {
			Y(r, "aria-pressed", U(t).value === U(c)), Y(i, "data-palette", U(t).value), Y(i, "data-theme", U(u)), q(a, e);
		}, [() => n()(U(t).zh, U(t).en)]), W("click", r, () => {
			R(c, U(t).value, !0), g(), f.hidePopover(), U(p)?.focus();
		}), K(e, r);
	}), F(b), F(y), Fo(y, (e) => f = e, () => f);
	var x = V(y, 2);
	{
		let e = /* @__PURE__ */ I(() => U(l) ? "default" : "outline");
		Ap(x, {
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
				be();
				var r = va();
				H((e) => q(r, e), [() => n()("深色模式", "Dark mode")]), K(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	F(_), H((e, t) => {
		Y(_, "aria-label", e), Y(y, "aria-label", t);
	}, [() => n()("外观设置", "Appearance"), () => n()("选择配色", "Choose palette")]), K(e, _), $e(), i();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-right.svelte
var Fp = {
	name: "arrow-right",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]]
};
Fp.node;
var Ip = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Lp(e, t) {
	let n = /* @__PURE__ */ Xo(t, Ip);
	ls(e, Qo(() => n, { get icon() {
		return Fp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-column-increasing.svelte
var Rp = {
	name: "chart-no-axes-column-increasing",
	size: 24,
	node: [
		["path", { d: "M5 21v-6" }],
		["path", { d: "M12 21V9" }],
		["path", { d: "M19 21V3" }]
	],
	aliases: ["bar-chart"]
};
Rp.node;
var zp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bp(e, t) {
	let n = /* @__PURE__ */ Xo(t, zp);
	ls(e, Qo(() => n, { get icon() {
		return Rp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/box.svelte
var Vp = {
	name: "box",
	size: 24,
	node: [
		["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
		["path", { d: "m3.3 7 8.7 5 8.7-5" }],
		["path", { d: "M12 22V12" }]
	]
};
Vp.node;
var Hp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Up(e, t) {
	let n = /* @__PURE__ */ Xo(t, Hp);
	ls(e, Qo(() => n, { get icon() {
		return Vp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-clock.svelte
var Wp = {
	name: "calendar-clock",
	size: 24,
	node: [
		["path", { d: "M16 2v3" }],
		["path", { d: "M17 15.5v1.7l1 .625" }],
		["path", { d: "M21 8.936V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h3.935" }],
		["path", { d: "M3 9h9.873" }],
		["path", { d: "M8 2v3" }],
		["circle", {
			cx: "17",
			cy: "17",
			r: "5"
		}]
	]
};
Wp.node;
var Gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kp(e, t) {
	let n = /* @__PURE__ */ Xo(t, Gp);
	ls(e, Qo(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Xo(t, Jp);
	ls(e, Qo(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Xo(t, Zp);
	ls(e, Qo(() => n, { get icon() {
		return Xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-list.svelte
var $p = {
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
$p.node;
var em = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function tm(e, t) {
	let n = /* @__PURE__ */ Xo(t, em);
	ls(e, Qo(() => n, { get icon() {
		return $p;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock.svelte
var nm = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6l4 2" }]]
};
nm.node;
var rm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function im(e, t) {
	let n = /* @__PURE__ */ Xo(t, rm);
	ls(e, Qo(() => n, { get icon() {
		return nm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var am = {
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
am.node;
var om = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function sm(e, t) {
	let n = /* @__PURE__ */ Xo(t, om);
	ls(e, Qo(() => n, { get icon() {
		return am;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/flag.svelte
var cm = {
	name: "flag",
	size: 24,
	node: [["path", { d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" }]]
};
cm.node;
var lm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function um(e, t) {
	let n = /* @__PURE__ */ Xo(t, lm);
	ls(e, Qo(() => n, { get icon() {
		return cm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder.svelte
var dm = {
	name: "folder",
	size: 24,
	node: [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]
};
dm.node;
var fm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function pm(e, t) {
	let n = /* @__PURE__ */ Xo(t, fm);
	ls(e, Qo(() => n, { get icon() {
		return dm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/layout-grid.svelte
var mm = {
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
mm.node;
var hm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gm(e, t) {
	let n = /* @__PURE__ */ Xo(t, hm);
	ls(e, Qo(() => n, { get icon() {
		return mm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var _m = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { d: "M9 18h6" }],
		["path", { d: "M10 22h4" }]
	]
};
_m.node;
var vm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ym(e, t) {
	let n = /* @__PURE__ */ Xo(t, vm);
	ls(e, Qo(() => n, { get icon() {
		return _m;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list.svelte
var bm = {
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
bm.node;
var xm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Sm(e, t) {
	let n = /* @__PURE__ */ Xo(t, xm);
	ls(e, Qo(() => n, { get icon() {
		return bm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/refresh-cw.svelte
var Cm = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
		["path", { d: "M21 3v5h-5" }],
		["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
		["path", { d: "M8 16H3v5" }]
	]
};
Cm.node;
var wm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Tm(e, t) {
	let n = /* @__PURE__ */ Xo(t, wm);
	ls(e, Qo(() => n, { get icon() {
		return Cm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var Em = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
Em.node;
var Dm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Om(e, t) {
	let n = /* @__PURE__ */ Xo(t, Dm);
	ls(e, Qo(() => n, { get icon() {
		return Em;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-combined.svelte
var km = {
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
km.node;
var Am = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function jm(e, t) {
	let n = /* @__PURE__ */ Xo(t, Am);
	ls(e, Qo(() => n, { get icon() {
		return km;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-pie.svelte
var Mm = {
	name: "chart-pie",
	size: 24,
	node: [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]],
	aliases: ["pie-chart"]
};
Mm.node;
var Nm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Pm(e, t) {
	let n = /* @__PURE__ */ Xo(t, Nm);
	ls(e, Qo(() => n, { get icon() {
		return Mm;
	} }));
}
// src/model.ts
var Fm = [
	"待办",
	"进行中",
	"待验收",
	"已完成"
], Im = "portico.personal-workbench.v1";
function Lm(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function Rm(e, t) {
	let n = /* @__PURE__ */ new Date(`${e}T12:00`);
	return n.setDate(n.getDate() + t), Lm(n);
}
function zm() {
	let e = localStorage.getItem(Im);
	if (!e) return null;
	let t = JSON.parse(e);
	if (!t || ![
		"tasks",
		"projects",
		"schedule",
		"files",
		"reviews",
		"notes",
		"people"
	].every((e) => Array.isArray(t[e]))) throw SyntaxError("Invalid legacy workbench data");
	return t;
}
function Bm(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "已完成").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/DashboardCharts.svelte
var Vm = /* @__PURE__ */ G("<li><i aria-hidden=\"true\"></i><span> </span><span> </span></li>"), Hm = /* @__PURE__ */ _a("<circle r=\"4.3\"><title> </title></circle>"), Um = /* @__PURE__ */ G("<span> <span class=\"sr-only\"> </span></span>"), Wm = /* @__PURE__ */ G("<p class=\"dash-trend-empty\"> </p>"), Gm = /* @__PURE__ */ G("<section class=\"dash-card dash-distribution\" aria-labelledby=\"dash-distribution-title\"><header><h2 id=\"dash-distribution-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-distribution-body\"><div class=\"dash-donut\"><div><strong> </strong><span> </span></div></div> <ul></ul></div></section> <section class=\"dash-card dash-trend\" aria-labelledby=\"dash-trend-title\"><header><h2 id=\"dash-trend-title\"><!> </h2><span> </span></header> <figure><svg viewBox=\"0 0 428 122\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"dash-trend-fill\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".23\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".025\"></stop></linearGradient></defs><path class=\"dash-trend-grid\" d=\"M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116\"></path><path fill=\"url(#dash-trend-fill)\"></path><path class=\"dash-trend-line\"></path><!><g class=\"dash-trend-value\"><rect x=\"-19\" y=\"-27\" width=\"34\" height=\"19\" rx=\"4\"></rect><path d=\"m-7-8 5 5 5-5Z\"></path><text x=\"-2\" y=\"-14\" text-anchor=\"middle\"> </text></g></svg> <figcaption></figcaption></figure> <!></section>", 1);
function Km(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ I(() => [
		{
			label: n()("待办", "To do"),
			count: t.tasks.filter((e) => e.status === "待办").length,
			color: "var(--dash-blue-fill)"
		},
		{
			label: n()("进行中", "In progress"),
			count: t.tasks.filter((e) => e.status === "进行中" || e.status === "待验收").length,
			color: "var(--dash-green-fill)"
		},
		{
			label: n()("已完成", "Completed"),
			count: t.tasks.filter((e) => e.status === "已完成").length,
			color: "var(--dash-orange-fill)"
		}
	]), o = (e) => t.tasks.length ? e / t.tasks.length * 100 : 0, s = /* @__PURE__ */ I(() => o(U(a)[0].count)), c = /* @__PURE__ */ I(() => U(s) + o(U(a)[1].count)), l = /* @__PURE__ */ I(() => Array.from({ length: 7 }, (e, n) => Rm(t.today, n - 6))), u = /* @__PURE__ */ I(() => U(l).map((e) => t.tasks.filter((t) => t.createdOn && t.createdOn <= e).length)), d = /* @__PURE__ */ I(() => Math.max(1, ...U(u))), f = /* @__PURE__ */ I(() => U(u).map((e, t) => ({
		x: 10 + t * 68,
		y: 116 - e * 86 / U(d)
	}))), p = /* @__PURE__ */ I(() => U(f).map(({ x: e, y: t }, n) => {
		if (!n) return `M${e},${t}`;
		let r = U(f)[n - 1], i = (r.x + e) / 2;
		return `C${i},${r.y} ${i},${t} ${e},${t}`;
	}).join(" "));
	var m = Gm(), h = Sn(m), g = z(h), _ = z(g), v = z(_);
	Pm(v, {
		size: 23,
		"aria-hidden": "true"
	});
	var y = V(v, 1, !0);
	F(_);
	var b = V(_), x = z(b);
	Lp(V(x), {
		size: 15,
		"aria-hidden": "true"
	}), F(b), F(g);
	var S = V(g, 2), C = z(S);
	let w;
	var T = z(C), E = z(T), ee = B(E, !0), te = B(V(E), !0);
	F(T), F(C);
	var ne = V(C, 2);
	Ka(ne, 21, () => U(a), (e) => e.label, (e, t) => {
		var n = Vm(), r = z(n);
		let i;
		var a = V(r), s = B(a, !0), c = B(V(a));
		F(n), H((e) => {
			i = io(r, "", i, { "--dash-dot": U(t).color }), q(s, U(t).label), q(c, `${U(t).count ?? ""} (${e ?? ""}%)`);
		}, [() => Math.round(o(U(t).count))]), K(e, n);
	}), F(ne), F(S), F(h);
	var re = V(h, 2), ie = z(re), D = z(ie), O = z(D);
	jm(O, {
		size: 23,
		"aria-hidden": "true"
	});
	var ae = V(O, 1, !0);
	F(D);
	var oe = B(V(D), !0);
	F(ie);
	var k = V(ie, 2), se = z(k), ce = V(z(se), 2), le = V(ce), ue = V(le);
	Ka(ue, 17, () => U(f), Ra, (e, t, r) => {
		var i = Hm(), a = B(z(i));
		F(i), H((e) => {
			Y(i, "cx", U(t).x), Y(i, "cy", U(t).y), q(a, `${U(l)[r] ?? ""}：${U(u)[r] ?? ""}${e ?? ""}`);
		}, [() => n()("项", "tasks")]), K(e, i);
	});
	var A = V(ue), j = B(V(z(A), 2), !0);
	F(A), F(se);
	var de = V(se, 2);
	Ka(de, 22, () => U(l), (e) => e, (e, t, r) => {
		var i = Um(), a = z(i, !0), o = B(V(a));
		F(i), H((e, t) => {
			q(a, e), q(o, `：${U(u)[U(r)] ?? ""} ${t ?? ""}`);
		}, [() => t.slice(5).replace("-", "/"), () => n()("项", "tasks")]), K(e, i);
	}), F(de), F(k);
	var fe = V(k, 2), M = (e) => {
		var t = Wm(), r = B(t, !0);
		H((e) => q(r, e), [() => n()("暂无带创建日期的任务", "No tasks with creation dates")]), K(e, t);
	};
	J(fe, (e) => {
		t.tasks.length && !U(u)[6] && e(M);
	}), F(re), H((e, n, r, i, a) => {
		q(y, e), q(x, `${n ?? ""} `), w = io(C, "", w, { "--dash-ring": t.tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${U(s)}%, var(--dash-green-fill) ${U(s)}% ${U(c)}%, var(--dash-orange-fill) ${U(c)}% 100%)` : "var(--dash-track)" }), q(ee, t.tasks.length), q(te, r), q(ae, i), q(oe, a), Y(ce, "d", `${U(p)} L418,116 L10,116 Z`), Y(le, "d", U(p)), Y(A, "transform", `translate(418 ${U(f)[6].y})`), q(j, U(u)[6]);
	}, [
		() => n()("任务分布", "Task distribution"),
		() => n()("查看详情", "View details"),
		() => n()("总任务", "Total tasks"),
		() => n()("近7天工作趋势", "7-day work trend"),
		() => n()("累计新建", "Created total")
	]), W("click", b, function(...e) {
		t.details?.apply(this, e);
	}), K(e, m), $e(), i();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var qm = {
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
qm.node;
var Jm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ym(e, t) {
	let n = /* @__PURE__ */ Xo(t, Jm);
	ls(e, Qo(() => n, { get icon() {
		return qm;
	} }));
}
// src/TaskAvatar.svelte
var Xm = /* @__PURE__ */ _a("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function Zm(e) {
	var t = Xm();
	Y(t, "viewBox", "0 0 64 64"), K(e, t);
}
// src/TaskToolbar.svelte
var Qm = /* @__PURE__ */ G("<a href=\"#today\" aria-current=\"page\"><!> </a>"), $m = /* @__PURE__ */ G("<a href=\"#tasks\" aria-current=\"page\"><!> </a>"), eh = /* @__PURE__ */ G("<header class=\"tl-top\"><nav><a href=\"#board?view=status\"><!> </a> <a href=\"#board\"><!> </a> <!> <a href=\"#calendar\"><!> </a></nav> <div class=\"tl-top-actions\"><label class=\"tl-search\"><!><input type=\"search\"/></label> <!> <button type=\"button\" class=\"tl-profile\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div></div></header>");
function th(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = $o(t, "dashboard", 3, !1), o = $o(t, "query", 15, "");
	var s = eh(), c = z(s), l = z(c), u = z(l);
	Ym(u, {
		size: 23,
		"aria-hidden": "true"
	});
	var d = V(u, 1, !0);
	F(l);
	var f = V(l, 2), p = z(f);
	gm(p, {
		size: 23,
		"aria-hidden": "true"
	});
	var m = V(p, 1, !0);
	F(f);
	var h = V(f, 2), g = (e) => {
		var t = Qm(), r = z(t);
		Tc(r, {
			size: 23,
			"aria-hidden": "true"
		});
		var i = V(r, 1, !0);
		F(t), H((e) => q(i, e), [() => n()("今日工作台", "Today's workspace")]), K(e, t);
	}, _ = (e) => {
		var t = $m(), r = z(t);
		Sm(r, {
			size: 23,
			"aria-hidden": "true"
		});
		var i = V(r, 1, !0);
		F(t), H((e) => q(i, e), [() => n()("任务清单", "Task list")]), K(e, t);
	};
	J(h, (e) => {
		a() ? e(g) : e(_, -1);
	});
	var v = V(h, 2), y = z(v);
	Tc(y, {
		size: 23,
		"aria-hidden": "true"
	});
	var b = V(y, 1, !0);
	F(v), F(c);
	var x = V(c, 2), S = z(x), C = z(S);
	Bc(C, {
		size: 21,
		"aria-hidden": "true"
	});
	var w = V(C);
	So(w), F(S);
	var T = V(S, 2);
	Qa(T, () => t.reminderBell);
	var E = V(T, 2);
	Zm(z(E), {}), F(E);
	var ee = V(E, 2);
	Pp(z(ee), {}), F(ee), F(x), F(s), H((e, t, n, r, i, a, o) => {
		Y(c, "aria-label", e), q(d, t), q(m, n), q(b, r), Y(w, "aria-label", i), Y(w, "placeholder", a), Y(E, "aria-label", o);
	}, [
		() => n()("任务视图", "Task views"),
		() => n()("任务看板", "Task board"),
		() => n()("重要·紧急矩阵", "Urgent/important matrix"),
		() => n()("日历视图", "Calendar"),
		() => n()("搜索任务", "Search tasks"),
		() => n()("搜索任务…", "Search tasks…"),
		() => n()("外观设置", "Appearance settings")
	]), W("input", w, function(...e) {
		t.searchChanged?.apply(this, e);
	}), Ao(w, o), K(e, s), $e(), i();
}
oa(["input"]);
// src/task-list.ts
function nh(e, t, n) {
	switch (t) {
		case "due": return e.status !== "已完成" && e.dueDate === n;
		case "urgent": return e.status !== "已完成" && !!e.urgent;
		case "done": return e.status === "已完成" && e.completedOn === n;
		default: return !0;
	}
}
function rh(e) {
	let t = /* @__PURE__ */ new Date(`${e}T12:00`);
	t.setDate(t.getDate() - (t.getDay() + 6) % 7);
	let n = new Date(t);
	return n.setDate(n.getDate() + 6), {
		monday: Lm(t),
		sunday: Lm(n),
		month: e.slice(0, 7)
	};
}
function ih(e) {
	return e.priority === "高" ? e.urgent ? "first" : "plan" : e.urgent ? "urgent" : "later";
}
var ah = {
	"zh-CN": new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}),
	en: new Intl.DateTimeFormat("en", {
		month: "long",
		day: "numeric"
	})
};
function oh(e, t, n, r) {
	let i = e === n ? r === "en" ? "Today" : "今天" : ah[r].format(/* @__PURE__ */ new Date(`${e}T12:00`));
	return t ? `${i} ${t}` : i;
}
// src/task-reminders.ts
function sh(e, t) {
	return e.status !== "已完成" && e.dueAt != null && e.dueAt <= t;
}
function ch(e, t) {
	return e.filter((e) => e.status !== "已完成" && !e.reminderAcknowledged && e.reminderAt != null && e.reminderAt <= t).sort((e, t) => t.reminderAt - e.reminderAt);
}
function lh(e) {
	return `${e.id}:${e.reminderVersion}:${e.reminderAt}`;
}
function uh(e, t, n) {
	let r = Math.ceil(((e.dueAt ?? t) - t) / 60);
	return r <= 0 ? n(`${e.dueTime}，已到时间`, `${e.dueTime}, due now`) : n(`${e.dueTime}，还有 ${r} 分钟`, `${e.dueTime}, ${r} ${r === 1 ? "minute" : "minutes"} left`);
}
var dh = new TextEncoder();
function fh(e) {
	let t = 0, n = "";
	for (let r of e) {
		let e = dh.encode(r).length;
		t + e > 75 && (n += "\r\n ", t = 1), n += r, t += e;
	}
	return n;
}
function ph(e) {
	return e.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}
function mh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}
function hh(e, t) {
	if (e.dueAt == null) return null;
	let n = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Portico//Personal Workbench//ZH",
		"BEGIN:VEVENT",
		`UID:${ph(e.id)}@personal-workbench.portico`,
		`DTSTAMP:${mh(t)}`,
		`DTSTART:${mh(e.dueAt)}`,
		`SUMMARY:${ph(e.title)}`
	];
	if (e.description && n.push(`DESCRIPTION:${ph(e.description)}`), e.reminderMinutes != null) {
		let t = e.reminderMinutes;
		n.push("BEGIN:VALARM", `TRIGGER:${t === 0 ? "PT0M" : `-PT${t}M`}`, "ACTION:DISPLAY", `DESCRIPTION:${ph(e.title)}`, "END:VALARM");
	}
	return [
		...n,
		"END:VEVENT",
		"END:VCALENDAR",
		""
	].map(fh).join("\r\n");
}
function gh(e) {
	let t = Math.abs(e);
	return `UTC${e < 0 ? "−" : "+"}${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function _h(e) {
	let t = hh(e, Math.floor(Date.now() / 1e3));
	if (t == null) return;
	let n = URL.createObjectURL(new Blob([t], { type: "text/calendar;charset=utf-8" })), r = document.createElement("a");
	r.href = n, r.download = `workbench-${e.id}.ics`, r.click(), window.setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
// src/Overview.svelte
var vh = /* @__PURE__ */ G("<li><button type=\"button\"><strong> </strong><small> </small></button></li>"), yh = /* @__PURE__ */ G("<li class=\"dash-empty\"> </li>"), bh = /* @__PURE__ */ G("<section class=\"dash-card dash-search-results\" aria-labelledby=\"dash-results\"><header><h2 id=\"dash-results\"> </h2></header><ul class=\"pw-records\"></ul></section>"), xh = /* @__PURE__ */ G("<button type=\"button\"><span class=\"dash-metric-icon\"><!></span><span class=\"dash-metric-copy\"><strong> </strong><span> </span></span><span class=\"dash-metric-art\"><!></span></button>"), Sh = /* @__PURE__ */ G("<button type=\"button\"> </button>"), Ch = /* @__PURE__ */ G("<small class=\"pw-due-label\"> </small>"), wh = /* @__PURE__ */ G("<time> </time><!>", 1), Th = /* @__PURE__ */ G("<span> </span>"), Eh = /* @__PURE__ */ G("<li><label class=\"dash-check\"><input type=\"checkbox\"/></label> <span class=\"dash-rank\"> </span> <button class=\"dash-task-title\" type=\"button\"> </button> <span><!><!></span> <span> </span> <button class=\"dash-task-more\" type=\"button\"><!></button></li>"), Dh = /* @__PURE__ */ G("<li><span class=\"dash-project-icon\"><!></span><div><strong> </strong><progress max=\"100\"></progress></div><strong class=\"dash-project-percent\"> </strong></li>"), Oh = /* @__PURE__ */ G("<div class=\"dash-metrics\"></div> <div class=\"dash-main-grid\"><section class=\"dash-card dash-tasks\" aria-labelledby=\"dash-tasks-title\"><header><h2 id=\"dash-tasks-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-filters\" role=\"group\"></div> <ul class=\"dash-rows\"></ul></section> <section class=\"dash-card dash-projects\" aria-labelledby=\"dash-projects-title\"><header><h2 id=\"dash-projects-title\"><!> </h2><button type=\"button\"> <!></button></header> <ul></ul></section></div> <div class=\"dash-bottom-grid\"><!> <section class=\"dash-card dash-quick\" aria-labelledby=\"dash-quick-title\"><header><h2 id=\"dash-quick-title\"><!> </h2></header> <div><button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></section></div>", 1), kh = /* @__PURE__ */ G("<section class=\"dash-panel\" aria-labelledby=\"dash-heading\"><!> <div class=\"dash-content\"><header class=\"dash-heading\"><div><h1 id=\"dash-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"dash-heading-actions\"><time><!> </time> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div></div></header> <!></div> <footer class=\"dash-footer\"><p><!> </p><button type=\"button\"><!> </button></footer></section>");
function Ah(e, t) {
	Qe(t, !0);
	let n = () => Ko(Ts, "$language", i), r = () => Ko(Es, "$t", i), [i, a] = qo(), o = $o(t, "heading", 15), s = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(n(), { dateStyle: "full" })), c = /* @__PURE__ */ I(() => [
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
			icon: Up,
			tone: "purple"
		},
		{
			icon: Tc,
			tone: "green"
		},
		{
			icon: pm,
			tone: "orange"
		}
	], u = /* @__PURE__ */ L("all"), d = /* @__PURE__ */ L(""), f, p, m = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => e.status !== "已完成")), h = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => nh(e, "urgent", t.today))), g = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => nh(e, "due", t.today))), _ = /* @__PURE__ */ I(() => t.data.tasks.filter((e) => nh(e, "done", t.today))), v = /* @__PURE__ */ I(() => [
		{
			tone: "blue",
			label: r()("待处理任务", "Pending tasks"),
			count: U(m).length,
			icon: Yp,
			art: tm,
			target: { pending: !0 }
		},
		{
			tone: "purple",
			label: r()("今日到期", "Due today"),
			count: U(g).length,
			icon: im,
			art: Kp,
			target: { scope: "due" }
		},
		{
			tone: "red",
			label: r()("紧急任务", "Urgent tasks"),
			count: U(h).length,
			icon: Om,
			art: Om,
			target: { scope: "urgent" }
		},
		{
			tone: "green",
			label: r()("今日完成", "Completed today"),
			count: U(_).length,
			icon: Yp,
			art: um,
			target: { scope: "done" }
		}
	]), y = /* @__PURE__ */ I(() => U(d).trim().toLowerCase()), b = /* @__PURE__ */ I(() => U(y) ? t.data.tasks.filter((e) => [
		e.title,
		e.description,
		...(e.tags ?? []).flatMap((e) => [e, Ms(r(), e)])
	].some((e) => e?.toLowerCase().includes(U(y)))) : []), x = /* @__PURE__ */ I(() => U(m).filter((e) => U(u) === "all" || U(u) === "urgent" == !!e.urgent).sort((e, t) => Number(!!(t.urgent && t.priority === "高")) - Number(!!(e.urgent && e.priority === "高"))).slice(0, 5));
	async function S(e) {
		t.setStatus(e.id, "已完成"), await Ii(), document.activeElement === document.body && (document.querySelector(".dash-tasks li input") ?? document.getElementById("dash-filter-" + U(u)))?.focus({ preventScroll: !0 });
	}
	var C = kh(), w = z(C);
	th(w, {
		dashboard: !0,
		get reminderBell() {
			return t.reminderBell;
		},
		get query() {
			return U(d);
		},
		set query(e) {
			R(d, e, !0);
		}
	});
	var T = V(w, 2), E = z(T), ee = z(E), te = z(ee), ne = B(te, !0);
	Fo(te, (e) => o(e), () => o());
	var re = B(V(te), !0);
	F(ee);
	var ie = V(ee, 2), D = z(ie), O = z(D);
	Tc(O, {
		size: 18,
		"aria-hidden": "true"
	});
	var ae = V(O, 1, !0);
	F(D);
	var oe = V(D, 2), k = z(oe), se = z(k);
	Kc(se, {
		size: 18,
		"aria-hidden": "true"
	});
	var ce = V(se, 1, !0);
	F(k);
	var le = V(k, 2);
	Qp(z(le), {
		size: 16,
		"aria-hidden": "true"
	}), F(le), Fo(le, (e) => p = e, () => p);
	var ue = V(le, 2), A = z(ue), j = B(A, !0), de = V(A, 2), fe = B(de, !0), M = V(de, 2), pe = B(M, !0), me = V(M, 2), he = B(me, !0);
	F(ue), Fo(ue, (e) => f = e, () => f), F(oe), F(ie), F(E);
	var ge = V(E, 2), N = (e) => {
		var n = bh(), i = z(n), a = B(z(i), !0);
		F(i);
		var o = V(i);
		Ka(o, 21, () => U(b), (e) => e.id, (e, n) => {
			var i = vh(), a = z(i), o = z(a), s = B(o, !0), c = B(V(o), !0);
			F(a), F(i), H((e) => {
				q(s, U(n).title), q(c, e);
			}, [() => ks(r(), U(n).status)]), W("click", a, () => t.open("tasks", { itemId: U(n).id })), K(e, i);
		}, (e) => {
			var t = yh(), n = B(t, !0);
			H((e) => q(n, e), [() => r()("没有匹配的任务", "No matching tasks")]), K(e, t);
		}), F(o), F(n), H((e) => q(a, e), [() => r()("任务搜索", "Task search")]), K(e, n);
	}, _e = /* @__PURE__ */ I(() => U(d).trim()), P = (e) => {
		var i = Oh(), a = Sn(i);
		Ka(a, 21, () => U(v), (e) => e.tone, (e, n) => {
			var r = xh(), i = z(r);
			$a(z(i), () => U(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}), F(i);
			var a = V(i), o = z(a), s = B(o, !0), c = B(V(o), !0);
			F(a);
			var l = V(a);
			$a(z(l), () => U(n).art, (e, t) => {
				t(e, {
					size: 68,
					strokeWidth: 1.5,
					"aria-hidden": "true"
				});
			}), F(l), F(r), H(() => {
				Y(r, "data-dash-tone", U(n).tone), q(s, U(n).count), q(c, U(n).label);
			}), W("click", r, () => t.open("tasks", U(n).target)), K(e, r);
		}), F(a);
		var o = V(a, 2), s = z(o), d = z(s), f = z(d), p = z(f);
		Sm(p, {
			size: 25,
			"aria-hidden": "true"
		});
		var g = V(p, 1, !0);
		F(f);
		var _ = V(f), y = z(_);
		Lp(V(y), {
			size: 15,
			"aria-hidden": "true"
		}), F(_), F(d);
		var b = V(d, 2);
		Ka(b, 21, () => U(c), (e) => e.id, (e, t) => {
			var n = Sh(), r = B(n);
			H(() => {
				Y(n, "id", "dash-filter-" + U(t).id), Y(n, "aria-pressed", U(u) === U(t).id), q(r, `${U(t).label ?? ""} (${(U(t).id === "all" ? U(m).length : U(t).id === "urgent" ? U(h).length : U(m).length - U(h).length) ?? ""})`);
			}), W("click", n, () => R(u, U(t).id, !0)), K(e, n);
		}), F(b);
		var C = V(b, 2);
		Ka(C, 21, () => U(x), (e) => e.id, (e, i) => {
			let a = /* @__PURE__ */ I(() => ih(U(i)));
			var o = Eh(), s = z(o), c = B(s), l = V(s, 2), u = B(l, !0), d = V(l, 2), f = B(d, !0), p = V(d, 2);
			let m;
			var h = z(p);
			Tc(h, {
				size: 17,
				"aria-hidden": "true"
			});
			var g = V(h), _ = (e) => {
				var a = wh(), o = Sn(a), s = B(o, !0), c = V(o), l = (e) => {
					var t = Ch(), n = B(t, !0);
					H((e) => q(n, e), [() => r()("已到时间", "Due now")]), K(e, t);
				}, u = /* @__PURE__ */ I(() => sh(U(i), t.now));
				J(c, (e) => {
					U(u) && e(l);
				}), H((e) => {
					Y(o, "datetime", U(i).dueTime ? `${U(i).dueDate}T${U(i).dueTime}` : U(i).dueDate), q(s, e);
				}, [() => oh(U(i).dueDate, U(i).dueTime, t.today, n())]), K(e, a);
			}, v = (e) => {
				var t = Th(), n = B(t, !0);
				H((e) => q(n, e), [() => r()("未设日期", "No date")]), K(e, t);
			};
			J(g, (e) => {
				U(i).dueDate ? e(_) : e(v, -1);
			}), F(p);
			var y = V(p, 2);
			let b;
			var x = B(y, !0), C = V(y, 2);
			sm(z(C), {
				size: 19,
				"aria-hidden": "true"
			}), F(C), F(o), H((e, n, r, s) => {
				Y(o, "data-dash-tone", U(a) === "first" ? "red" : U(a) === "urgent" ? "orange" : "blue"), Y(c, "aria-label", e), q(u, n), q(f, U(i).title), m = no(p, 1, "dash-deadline", null, m, { "due-today": U(i).dueDate === t.today }), b = no(y, 1, "dash-task-status", null, b, { "in-progress": U(i).status === "进行中" }), q(x, r), Y(C, "aria-label", s);
			}, [
				() => r()("完成 ", "Complete ") + U(i).title,
				() => U(a) === "first" ? r()("紧急", "Urgent") : U(a) === "urgent" ? r()("中", "Medium") : r()("普通", "Normal"),
				() => ks(r(), U(i).status),
				() => r()("编辑 ", "Edit ") + U(i).title
			]), W("change", c, () => S(U(i))), W("click", d, ({ currentTarget: e }) => t.editTask(U(i), e)), W("click", C, ({ currentTarget: e }) => t.editTask(U(i), e)), K(e, o);
		}, (e) => {
			var t = yh(), n = B(t, !0);
			H((e) => q(n, e), [() => r()("暂无符合条件的待办", "No matching pending tasks")]), K(e, t);
		}), F(C), F(s);
		var w = V(s, 2), T = z(w), E = z(T), ee = z(E);
		Bp(ee, {
			size: 25,
			"aria-hidden": "true"
		});
		var te = V(ee, 1, !0);
		F(E);
		var ne = V(E), re = z(ne);
		Lp(V(re), {
			size: 15,
			"aria-hidden": "true"
		}), F(ne), F(T);
		var ie = V(T, 2);
		Ka(ie, 23, () => t.data.projects.slice(0, 3), (e) => e.id, (e, n, r) => {
			let i = /* @__PURE__ */ I(() => Bm(t.data.tasks, U(n).id)), a = /* @__PURE__ */ I(() => l[U(r)]);
			var o = Dh(), s = z(o);
			$a(z(s), () => U(a).icon, (e, t) => {
				t(e, {
					size: 29,
					"aria-hidden": "true"
				});
			}), F(s);
			var c = V(s), u = z(c), d = B(u, !0), f = V(u);
			F(c);
			var p = B(V(c));
			F(o), H(() => {
				Y(o, "data-dash-tone", U(a).tone), q(d, U(n).name), Co(f, U(i).percent), Y(f, "aria-label", U(n).name), q(p, `${U(i).percent ?? ""}%`);
			}), K(e, o);
		}, (e) => {
			var t = yh(), n = B(t, !0);
			H((e) => q(n, e), [() => r()("暂无项目", "No projects")]), K(e, t);
		}), F(ie), F(w), F(o);
		var D = V(o, 2), O = z(D);
		Km(O, {
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			details: () => t.open("tasks")
		});
		var ae = V(O, 2), oe = z(ae), k = z(oe), se = z(k);
		gm(se, {
			size: 23,
			"aria-hidden": "true"
		});
		var ce = V(se, 1, !0);
		F(k), F(oe);
		var le = V(oe, 2), ue = z(le), A = z(ue);
		Kc(A, {
			size: 26,
			"aria-hidden": "true"
		});
		var j = V(A, 1, !0);
		F(ue);
		var de = V(ue, 2), fe = z(de);
		Tc(fe, {
			size: 25,
			"aria-hidden": "true"
		});
		var M = V(fe, 1, !0);
		F(de);
		var pe = V(de, 2), me = z(pe);
		Bp(me, {
			size: 25,
			"aria-hidden": "true"
		});
		var he = V(me, 1, !0);
		F(pe);
		var ge = V(pe, 2), N = z(ge);
		Lc(N, {
			size: 25,
			"aria-hidden": "true"
		});
		var _e = V(N, 1, !0);
		F(ge), F(le), F(ae), F(D), H((e, t, n, r, i, o, s, c, l, u, d) => {
			Y(a, "aria-label", e), q(g, t), q(y, `${n ?? ""} `), Y(b, "aria-label", r), q(te, i), q(re, `${o ?? ""} `), q(ce, s), q(j, c), q(M, l), q(he, u), q(_e, d);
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
		]), W("click", _, () => t.open("tasks", { pending: !0 })), W("click", ne, () => t.open("projects")), W("click", ue, ({ currentTarget: e }) => t.createTask(e)), W("click", de, () => t.open("schedule")), W("click", pe, () => t.open("projects")), W("click", ge, () => t.open("settings")), K(e, i);
	};
	J(ge, (e) => {
		U(_e) ? e(N) : e(P, -1);
	}), F(T);
	var ve = V(T, 2), ye = z(ve), be = z(ye);
	ym(be, {
		size: 23,
		"aria-hidden": "true"
	});
	var xe = V(be, 1, !0);
	F(ye);
	var Se = V(ye), Ce = z(Se);
	Tm(Ce, {
		size: 17,
		"aria-hidden": "true"
	});
	var we = V(Ce, 1, !0);
	F(Se), F(ve), F(C), H((e, n, r, i, a, o, s, c, l, u, d) => {
		q(ne, e), q(re, n), Y(D, "datetime", t.today), q(ae, r), q(ce, i), Y(le, "aria-label", a), q(j, o), q(fe, s), q(pe, c), q(he, l), q(xe, u), q(we, d);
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
			priority: "高",
			urgent: !0
		});
	}), W("click", de, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "高",
			urgent: !1
		});
	}), W("click", M, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "普通",
			urgent: !0
		});
	}), W("click", me, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "普通",
			urgent: !1
		});
	}), W("click", Se, function(...e) {
		t.refresh?.apply(this, e);
	}), K(e, C), $e(), a();
}
oa(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var jh = {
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
jh.node;
var Mh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Nh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Mh);
	ls(e, Qo(() => n, { get icon() {
		return jh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Ph = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Ph.node;
var Fh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ih(e, t) {
	let n = /* @__PURE__ */ Xo(t, Fh);
	ls(e, Qo(() => n, { get icon() {
		return Ph;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var Lh = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
Lh.node;
var Rh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Rh);
	ls(e, Qo(() => n, { get icon() {
		return Lh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/hourglass.svelte
var Bh = {
	name: "hourglass",
	size: 24,
	node: [
		["path", { d: "M5 22h14" }],
		["path", { d: "M5 2h14" }],
		["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }],
		["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]
	]
};
Bh.node;
var Vh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Vh);
	ls(e, Qo(() => n, { get icon() {
		return Bh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/play.svelte
var Uh = {
	name: "play",
	size: 24,
	node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]]
};
Uh.node;
var Wh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Gh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Wh);
	ls(e, Qo(() => n, { get icon() {
		return Uh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-up-down.svelte
var Kh = {
	name: "arrow-up-down",
	size: 24,
	node: [
		["path", { d: "m21 16-4 4-4-4" }],
		["path", { d: "M17 20V4" }],
		["path", { d: "m3 8 4-4 4 4" }],
		["path", { d: "M7 4v16" }]
	]
};
Kh.node;
var qh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jh(e, t) {
	let n = /* @__PURE__ */ Xo(t, qh);
	ls(e, Qo(() => n, { get icon() {
		return Kh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var Yh = {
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
Yh.node;
var Xh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Xh);
	ls(e, Qo(() => n, { get icon() {
		return Yh;
	} }));
}
// src/QuadrantArt.svelte
var Qh = /* @__PURE__ */ _a("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), $h = /* @__PURE__ */ _a("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), eg = /* @__PURE__ */ _a("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), tg = /* @__PURE__ */ _a("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), ng = /* @__PURE__ */ _a("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function rg(e, t) {
	var n = ng(), r = V(z(n)), i = (e) => {
		var t = Qh();
		be(3), K(e, t);
	}, a = (e) => {
		var t = $h();
		be(4), K(e, t);
	}, o = (e) => {
		var t = eg();
		be(5), K(e, t);
	}, s = (e) => {
		K(e, tg());
	};
	J(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), F(n), K(e, n);
}
// src/Tasks.svelte
var ig = /* @__PURE__ */ G("<button type=\"button\" role=\"tab\"><!> </button>"), ag = /* @__PURE__ */ G("<span class=\"kb-metric-note\"> </span>"), og = /* @__PURE__ */ G("<div class=\"kb-metric\"><span class=\"kb-metric-icon\"><!></span> <div class=\"kb-metric-body\"><span class=\"kb-metric-label\"> </span> <strong class=\"kb-metric-count\"> </strong> <!></div></div>"), sg = /* @__PURE__ */ G("<option> </option>"), cg = /* @__PURE__ */ G("<span class=\"kb-card-check\"><!></span>"), lg = /* @__PURE__ */ G("<span class=\"kb-priority-pill\"> </span>"), ug = /* @__PURE__ */ G("<li class=\"kb-card\"><!> <div class=\"kb-card-body\"><strong> </strong> <div class=\"kb-card-meta\"><span><!> </span><span class=\"kb-card-avatar\"><!></span></div></div> <!></li>"), dg = /* @__PURE__ */ G("<li class=\"kb-empty\"> </li>"), fg = /* @__PURE__ */ G("<button type=\"button\" class=\"kb-view-all\"> <!></button>"), pg = /* @__PURE__ */ G("<button type=\"button\" class=\"kb-add\"><!> </button>"), mg = /* @__PURE__ */ G("<section class=\"kb-column\"><header class=\"kb-column-head\"><span class=\"kb-column-icon\"><!></span><h3> </h3><span class=\"kb-column-count\"> </span></header> <ul class=\"kb-cards\"></ul> <!> <!></section>"), hg = /* @__PURE__ */ G("<div class=\"kb-wrap\"><header class=\"kb-heading\"><div><h2> </h2><p> </p></div> <div class=\"kb-heading-actions\"><div class=\"kb-view-toggle\" role=\"group\"><button type=\"button\" aria-pressed=\"true\"><!> </button> <a href=\"#tasks\"><!> </a></div> <button type=\"button\" class=\"kb-create\"><!> </button></div></header> <div class=\"kb-metrics\"></div> <div class=\"kb-filters\"><div class=\"kb-filter-group\"><label class=\"kb-select\"><select><option> </option><!></select></label> <label class=\"kb-select\"><select><option> </option><option> </option><option> </option></select></label> <label class=\"kb-date-range\"><!> <input type=\"date\"/><span>—</span><input type=\"date\"/></label></div> <div class=\"kb-filter-actions\"><label class=\"kb-select kb-sort\"><!><select><option> </option><option> </option><option> </option></select></label> <button type=\"button\" class=\"kb-refresh\"><!></button></div></div> <div class=\"kb-columns\"></div></div>"), gg = /* @__PURE__ */ G("<span class=\"pw-quadrant-count\"> </span>"), _g = /* @__PURE__ */ G("<small> </small>"), vg = /* @__PURE__ */ G("<span class=\"sr-only\"> </span> <time> </time>", 1), yg = /* @__PURE__ */ G("<span> </span>"), bg = /* @__PURE__ */ G("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), xg = /* @__PURE__ */ G("<li class=\"pw-quadrant-empty\"><!> <strong> </strong> <!> <!></li>"), Sg = /* @__PURE__ */ G("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!> </button></footer>", 1), Cg = /* @__PURE__ */ G("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\"> <!></button></footer>"), wg = /* @__PURE__ */ G("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h2 tabindex=\"-1\"> </h2> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), Tg = /* @__PURE__ */ G("<div class=\"pw-matrix-tools\"><p><!> </p> <button type=\"button\"><!> </button></div>"), Eg = /* @__PURE__ */ G("<p class=\"pw-task-detail-description\"> </p>"), Dg = /* @__PURE__ */ G("<li> </li>"), Og = /* @__PURE__ */ G("<ul class=\"pw-task-tags\"></ul>"), kg = /* @__PURE__ */ G("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), Ag = /* @__PURE__ */ G("<fieldset class=\"pw-task-checklist\"><legend> </legend> <!></fieldset>"), jg = /* @__PURE__ */ G("<button type=\"button\"> </button>"), Mg = /* @__PURE__ */ G("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label> <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend> </legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\"> </button></div>"), Ng = /* @__PURE__ */ G("<div class=\"pw-matrix\"><div class=\"pw-matrix-axis pw-matrix-x\" aria-hidden=\"true\"><strong> </strong><span class=\"pw-axis-tag\"> </span><i></i><span class=\"pw-axis-tag pw-axis-urgent\"> </span></div> <div class=\"pw-matrix-axis pw-matrix-y\" aria-hidden=\"true\"><span class=\"pw-axis-tag\"> </span><i></i><strong> </strong><i></i><span class=\"pw-axis-tag\"> </span></div> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Pg = /* @__PURE__ */ G("<p class=\"sr-only\" role=\"status\"> </p> <div class=\"pw-board-panel\"><div class=\"pw-board-toolbar\"><div class=\"pw-board-tabs\" role=\"tablist\"></div> <a href=\"#tasks\"><!> </a> <a href=\"#calendar\"><!> </a> <div class=\"pw-board-actions\"><!></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></div>", 1);
function Fg(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = Ih, s = /* @__PURE__ */ I(() => [{
		id: "status",
		label: n()("任务看板", "Task board"),
		icon: Ym
	}, {
		id: "matrix",
		label: n()("重要·紧急矩阵", "Urgent/important matrix"),
		icon: gm
	}]), c = /* @__PURE__ */ I(() => [
		{
			id: "plan",
			title: n()("② 计划做", "② Plan"),
			label: n()("重要 · 不紧急", "Important · Not urgent"),
			detail: n()("提前规划，持续推进", "Plan ahead and keep moving"),
			icon: Tc,
			priority: "高",
			urgent: !1
		},
		{
			id: "first",
			title: n()("① 立即做", "① Do now"),
			label: n()("重要 · 紧急", "Important · Urgent"),
			detail: n()("优先处理，尽快完成", "Prioritize and finish quickly"),
			icon: Om,
			priority: "高",
			urgent: !0
		},
		{
			id: "later",
			title: n()("④ 减少做", "④ Do less"),
			label: n()("不重要 · 不紧急", "Not important · Not urgent"),
			detail: n()("适当精简，减少投入", "Simplify and reduce effort"),
			icon: Zh,
			priority: "普通",
			urgent: !1
		},
		{
			id: "urgent",
			title: n()("③ 授权做", "③ Delegate"),
			label: n()("不重要 · 紧急", "Not important · Urgent"),
			detail: n()("考虑委派，减少亲自处理", "Consider delegating"),
			icon: Pc,
			priority: "普通",
			urgent: !0
		}
	]), l = /* @__PURE__ */ L("matrix");
	fr(() => {
		R(l, t.initialView, !0);
	});
	let u = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric"
	})), d = /* @__PURE__ */ L(void 0), p = /* @__PURE__ */ L(void 0), m = /* @__PURE__ */ L(void 0), h = /* @__PURE__ */ L(void 0), g = /* @__PURE__ */ L(void 0), _ = /* @__PURE__ */ I(() => Rm(t.today, -6)), v = /* @__PURE__ */ I(() => [
		{
			id: "todo",
			label: n()("待办", "To do"),
			icon: Gh,
			tone: "var(--matrix-accent)",
			filter: (e) => e.status === "待办" && !(e.dueDate && e.dueDate < t.today),
			createStatus: "待办"
		},
		{
			id: "doing",
			label: n()("进行中", "In progress"),
			icon: Hh,
			tone: "var(--quadrant-urgent)",
			filter: (e) => (e.status === "进行中" || e.status === "待验收") && !(e.dueDate && e.dueDate < t.today),
			createStatus: "进行中"
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			icon: Ih,
			tone: "var(--dash-green)",
			filter: (e) => e.status === "已完成",
			createStatus: null
		},
		{
			id: "overdue",
			label: n()("已延期", "Overdue"),
			icon: Nh,
			tone: "var(--danger)",
			filter: (e) => e.status !== "已完成" && !!e.dueDate && e.dueDate < t.today,
			createStatus: null
		}
	]), y = /* @__PURE__ */ I(() => U(v).map((e) => ({
		...e,
		items: t.tasks.filter(e.filter)
	}))), b = /* @__PURE__ */ I(() => t.tasks.filter((e) => e.status === "已完成" && e.completedOn && e.completedOn >= U(_) && e.completedOn <= t.today).length), x = ln({}), S = /* @__PURE__ */ L(""), C = /* @__PURE__ */ L(""), w = /* @__PURE__ */ L(""), T = /* @__PURE__ */ L(""), E = /* @__PURE__ */ L("due");
	function ee(e) {
		return !(U(S) && e.status !== U(S) || U(C) === "高" && e.priority !== "高" || U(C) === "普通" && e.priority !== "普通" || U(w) && (!e.dueDate || e.dueDate < U(w)) || U(T) && (!e.dueDate || e.dueDate > U(T)));
	}
	function te(e) {
		return [...e].sort((e, t) => U(E) === "due" ? (e.dueDate ?? "9999").localeCompare(t.dueDate ?? "9999") : U(E) === "priority" ? (e.priority === "高" ? 0 : 1) - (t.priority === "高" ? 0 : 1) : (t.createdOn ?? "").localeCompare(e.createdOn ?? ""));
	}
	let ne = /* @__PURE__ */ I(() => U(y).map((e) => ({
		...e,
		filtered: te(e.items.filter(ee))
	})));
	function re(e) {
		return e.priority === "高" ? e.urgent ? n()("紧急", "Urgent") : n()("高", "High") : n()("中", "Medium");
	}
	function ie(e) {
		return e.priority === "高" ? e.urgent ? "var(--quadrant-first)" : "var(--quadrant-plan)" : "var(--quadrant-urgent)";
	}
	function D(e) {
		let t = U(s).find((e) => e.id !== U(l));
		switch (e.key) {
			case "Home":
				R(l, U(s)[0].id, !0);
				break;
			case "End":
				R(l, U(s)[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				R(l, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + U(l))?.focus();
	}
	async function O(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), R(g, (e) => {
			let t = U(c).find((e) => e.id === i)?.label;
			return e(`${n.title}已移至「${t}」`, `Moved ${n.title} to ${t}`);
		}), await Ii(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function ae(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function oe(e) {
		R(d, e, !0), await Ii(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function k() {
		let e = U(d);
		R(d, void 0), await Ii(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function se(e, t, n) {
		n.focus({ preventScroll: !0 }), R(m, e, !0), R(h, t, !0), await Ii(), U(p)?.showModal();
	}
	function ce(e) {
		if (!U(m) || !U(p)) return;
		let t = document.getElementById("pw-item-" + U(m).id)?.querySelector("button");
		t && (U(p).close(), O(t, U(m), {
			priority: e.priority,
			urgent: e.urgent
		}, e.id));
	}
	function le(e) {
		let n = e.status;
		if (n === "已完成") {
			let n = e.statusBeforeCompletion ?? "待办";
			t.update(e.id, {
				status: n,
				statusBeforeCompletion: void 0
			}), R(g, (t) => t(`${e.title}已恢复为「${n}」`, `Restored ${e.title} to ${ks(t, n)}`));
		} else t.update(e.id, {
			status: "已完成",
			statusBeforeCompletion: n
		}), R(g, (t) => t(`${e.title}已完成`, `Completed ${e.title}`));
	}
	var ue = Pg(), A = Sn(ue), j = B(A, !0), de = V(A, 2), fe = z(de), M = z(fe);
	Ka(M, 21, () => U(s), (e) => e.id, (e, t) => {
		var n = ig(), r = z(n);
		$a(r, () => U(t).icon, (e, t) => {
			t(e, {
				size: 19,
				"aria-hidden": "true"
			});
		});
		var i = V(r, 1, !0);
		F(n), H(() => {
			Y(n, "id", "pw-view-" + U(t).id), Y(n, "aria-controls", "pw-panel-" + U(t).id), Y(n, "aria-selected", U(l) === U(t).id), Y(n, "tabindex", U(l) === U(t).id ? 0 : -1), q(i, U(t).label);
		}), W("click", n, () => R(l, U(t).id, !0)), W("keydown", n, D), K(e, n);
	}), F(M);
	var pe = V(M, 2), me = z(pe);
	Ym(me, {
		size: 18,
		"aria-hidden": "true"
	});
	var he = V(me, 1, !0);
	F(pe);
	var ge = V(pe, 2), N = z(ge);
	Tc(N, {
		size: 18,
		"aria-hidden": "true"
	});
	var _e = V(N, 1, !0);
	F(ge);
	var P = V(ge, 2);
	Qa(z(P), () => t.toolbar ?? f, () => U(l) === "matrix"), F(P), F(fe);
	var ve = V(fe, 2), ye = (e) => {
		var n = ya();
		Qa(Sn(n), () => t.searchResults), K(e, n);
	};
	J(ve, (e) => {
		t.searchResults && e(ye);
	});
	var be = V(ve, 2), xe = z(be), Se = (e) => {
		var r = hg(), i = z(r), a = z(i), o = z(a), s = B(o, !0), c = B(V(o), !0);
		F(a);
		var l = V(a, 2), d = z(l), f = z(d), p = z(f);
		gm(p, {
			size: 16,
			"aria-hidden": "true"
		});
		var m = V(p, 1, !0);
		F(f);
		var h = V(f, 2), g = z(h);
		Sm(g, {
			size: 16,
			"aria-hidden": "true"
		});
		var _ = V(g, 1, !0);
		F(h), F(d);
		var v = V(d, 2), ee = z(v);
		Kc(ee, {
			size: 16,
			"aria-hidden": "true"
		});
		var te = V(ee, 1, !0);
		F(v), F(l), F(i);
		var D = V(i, 2);
		Ka(D, 21, () => U(y), (e) => e.id, (e, t) => {
			var r = og();
			let i;
			var a = z(r);
			$a(z(a), () => U(t).icon, (e, t) => {
				t(e, {
					size: 24,
					"aria-hidden": "true"
				});
			}), F(a);
			var o = V(a, 2), s = z(o), c = B(s, !0), l = V(s, 2), u = B(l, !0), d = V(l, 2), f = (e) => {
				var t = ag(), r = B(t, !0);
				H((e) => q(r, e), [() => n()(`近 7 天完成 ${U(b)} 项`, `${U(b)} completed in the past 7 days`)]), K(e, t);
			};
			J(d, (e) => {
				U(t).id === "done" && e(f);
			}), F(o), F(r), H(() => {
				i = io(r, "", i, { "--kb-tone": U(t).tone }), q(c, U(t).label), q(u, U(t).items.length);
			}), K(e, r);
		}), F(D);
		var O = V(D, 2), ae = z(O), oe = z(ae), k = z(oe), se = z(k), ce = B(se, !0);
		se.value = se.__value = "", Ka(V(se), 16, () => Fm, (e) => e, (e, t) => {
			var r = sg(), i = B(r, !0), a = {};
			H((e) => {
				q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
			}, [() => ks(n(), t)]), K(e, r);
		}), F(k), lo(k), F(oe);
		var le = V(oe, 2), ue = z(le), A = z(ue), j = B(A, !0);
		A.value = A.__value = "";
		var de = V(A), fe = B(de, !0);
		de.value = de.__value = "高";
		var M = V(de), pe = B(M, !0);
		M.value = M.__value = "普通", F(ue), lo(ue), F(le);
		var me = V(le, 2), he = z(me);
		Tc(he, {
			size: 15,
			"aria-hidden": "true"
		});
		var ge = V(he, 1, !0), N = V(ge);
		So(N);
		var _e = V(N, 2);
		So(_e), F(me), F(ae);
		var P = V(ae, 2), ve = z(P), ye = z(ve);
		Jh(ye, {
			size: 15,
			"aria-hidden": "true"
		});
		var be = V(ye), xe = z(be), Se = B(xe, !0);
		xe.value = xe.__value = "due";
		var Ce = V(xe), we = B(Ce, !0);
		Ce.value = Ce.__value = "priority";
		var Te = V(Ce), Ee = B(Te, !0);
		Te.value = Te.__value = "created", F(be), lo(be), F(ve);
		var De = V(ve, 2);
		Tm(z(De), {
			size: 16,
			"aria-hidden": "true"
		}), F(De), F(P), F(O);
		var Oe = V(O, 2);
		Ka(Oe, 21, () => U(ne), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ I(() => U(r).id === "done" ? 3 : 5), a = /* @__PURE__ */ I(() => x[U(r).id] ? U(r).filtered : U(r).filtered.slice(0, U(i)));
			var o = mg();
			let s;
			var c = z(o), l = z(c);
			$a(z(l), () => U(r).icon, (e, t) => {
				t(e, {
					size: 20,
					"aria-hidden": "true"
				});
			}), F(l);
			var d = V(l), f = B(d, !0), p = B(V(d), !0);
			F(c);
			var m = V(c, 2);
			Ka(m, 21, () => U(a), (e) => e.id, (e, t) => {
				var i = ug(), a = z(i), o = (e) => {
					var t = cg();
					Ih(z(t), {
						size: 18,
						"aria-hidden": "true"
					}), F(t), K(e, t);
				};
				J(a, (e) => {
					U(r).id === "done" && e(o);
				});
				var s = V(a, 2), c = z(s);
				let l;
				var d = B(c, !0), f = V(c, 2), p = z(f);
				let m;
				var h = z(p);
				Tc(h, {
					size: 13,
					"aria-hidden": "true"
				});
				var g = V(h, 1, !0);
				F(p);
				var _ = V(p);
				Zm(z(_), {}), F(_), F(f), F(s);
				var v = V(s, 2), y = (e) => {
					var n = lg();
					let r;
					var i = B(n, !0);
					H((e, t) => {
						r = io(n, "", r, { "--pill-tone": e }), q(i, t);
					}, [() => ie(U(t)), () => re(U(t))]), K(e, n);
				};
				J(v, (e) => {
					U(r).id !== "done" && e(y);
				}), F(i), H((e) => {
					Y(i, "id", "pw-item-" + U(t).id), l = no(c, 1, "", null, l, { "kb-done": U(r).id === "done" }), q(d, U(t).title), m = no(p, 1, "kb-card-date", null, m, { "kb-overdue": U(r).id === "overdue" }), q(g, e);
				}, [() => U(t).dueDate ? U(u).format(/* @__PURE__ */ new Date(U(t).dueDate + "T12:00")) : n()("无截止", "No due date")]), K(e, i);
			}, (e) => {
				var t = dg(), r = B(t, !0);
				H((e) => q(r, e), [() => n()("暂无任务", "No tasks")]), K(e, t);
			}), F(m);
			var h = V(m, 2), g = (e) => {
				var t = fg(), i = z(t);
				zh(V(i), {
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
				var a = pg(), o = z(a);
				Kc(o, {
					size: 14,
					"aria-hidden": "true"
				});
				var s = V(o, 1, !0);
				F(a), H((e, t) => {
					Y(a, "aria-label", e), q(s, t);
				}, [() => n()(`添加${U(i)}任务`, `Add task to ${U(r).label}`), () => n()("添加任务", "Add task")]), W("click", a, ({ currentTarget: e }) => t.createTask({
					priority: "普通",
					urgent: !1
				}, e, U(i))), K(e, a);
			};
			J(_, (e) => {
				U(r).createStatus && e(v);
			}), F(o), H(() => {
				Y(o, "aria-labelledby", "kb-title-" + U(r).id), s = io(o, "", s, { "--kb-tone": U(r).tone }), Y(d, "id", "kb-title-" + U(r).id), q(f, U(r).label), q(p, U(r).filtered.length), Y(m, "id", "kb-cards-" + U(r).id);
			}), K(e, o);
		}), F(Oe), F(r), H((e, t, n, r, i, a, o, l, u, f, p, h, g, v, y, b, x, S, C, w, T) => {
			q(s, e), q(c, t), Y(d, "aria-label", n), q(m, r), q(_, i), q(te, a), Y(D, "aria-label", o), Y(k, "aria-label", l), q(ce, u), Y(ue, "aria-label", f), q(j, p), q(fe, h), q(pe, g), q(ge, v), Y(N, "aria-label", y), Y(_e, "aria-label", b), Y(be, "aria-label", x), q(Se, S), q(we, C), q(Ee, w), Y(De, "aria-label", T);
		}, [
			() => n()("任务看板", "Task board"),
			() => n()("可视化管理任务，快速跟踪任务进度", "Track task progress at a glance"),
			() => n()("视图切换", "View options"),
			() => n()("看板视图", "Board view"),
			() => n()("列表视图", "List view"),
			() => n()("新建任务", "New task"),
			() => n()("任务统计", "Task statistics"),
			() => n()("任务状态", "Task status"),
			() => n()("全部状态", "All statuses"),
			() => n()("优先级", "Priority"),
			() => n()("全部优先级", "All priorities"),
			() => n()("高优先级", "High priority"),
			() => n()("普通优先级", "Normal priority"),
			() => n()("截止日期：", "Due date:"),
			() => n()("起始日期", "Start date"),
			() => n()("结束日期", "End date"),
			() => n()("排序", "Sort"),
			() => n()("按截止日期", "By due date"),
			() => n()("按优先级", "By priority"),
			() => n()("按创建时间", "By creation date"),
			() => n()("重置筛选", "Reset filters")
		]), W("click", v, (e) => t.createTask({
			priority: "普通",
			urgent: !1
		}, e.currentTarget)), uo(k, () => U(S), (e) => R(S, e)), uo(ue, () => U(C), (e) => R(C, e)), Ao(N, () => U(w), (e) => R(w, e)), Ao(_e, () => U(T), (e) => R(T, e)), uo(be, () => U(E), (e) => R(E, e)), W("click", De, () => {
			R(S, ""), R(C, ""), R(w, ""), R(T, ""), R(E, "due");
		}), K(e, r);
	};
	J(xe, (e) => {
		U(l) === "status" && !t.searchResults && e(Se);
	}), F(be);
	var Ce = V(be, 2);
	let we;
	var Te = z(Ce), Ee = (e) => {
		var r = Ng(), i = Sn(r), a = z(i), s = z(a), l = B(s, !0), f = V(s), _ = B(f, !0), v = B(V(f, 2), !0);
		F(a);
		var y = V(a, 2), b = z(y), x = B(b, !0), S = V(b, 2), C = B(S, !0), w = B(V(S, 2), !0);
		F(y);
		var T = V(y, 2);
		Ka(T, 21, () => U(c), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ I(() => t.tasks.filter((e) => ae(e, U(r))));
			var a = wg(), s = z(a), c = z(s), l = z(c);
			$a(l, () => U(r).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var f = V(l, 2), p = B(f, !0), m = B(V(f, 2), !0);
			F(c);
			var h = V(c, 2), g = B(h, !0), _ = V(h, 2);
			rg(z(_), { get quadrant() {
				return U(r).id;
			} }), F(_);
			var v = V(_, 2), y = (e) => {
				var t = gg(), r = B(t, !0);
				H((e) => q(r, e), [() => n()(`${U(i).length} 项`, `${U(i).length}`)]), K(e, t);
			};
			J(v, (e) => {
				U(d) && e(y);
			}), F(s);
			var b = V(s, 2), x = (e) => {
				var a = Sg(), s = Sn(a);
				Ka(s, 21, () => U(i), (e) => e.id, (e, i) => {
					let a = /* @__PURE__ */ I(() => t.projects.find((e) => e.id === U(i).project));
					var o = bg();
					let s;
					var c = z(o), l = z(c);
					So(l), F(c);
					var d = V(c, 2), f = z(d), p = B(f, !0), m = V(f, 2), h = (e) => {
						var t = _g(), r = B(t, !0);
						H((e) => q(r, e), [() => U(i).tags?.[0] ? Ms(n(), U(i).tags[0]) : U(a)?.name]), K(e, t);
					};
					J(m, (e) => {
						(U(i).tags?.length || U(a)) && e(h);
					});
					var g = V(m, 2), _ = z(g);
					Tc(_, {
						size: 16,
						"aria-hidden": "true"
					});
					var v = V(_, 2), y = (e) => {
						var t = vg(), r = Sn(t), a = B(r, !0), o = V(r, 2), s = B(o);
						H((e, t) => {
							q(a, e), Y(o, "datetime", U(i).dueTime ? `${U(i).dueDate}T${U(i).dueTime}` : U(i).dueDate), Y(o, "title", U(i).dueDate), q(s, `${t ?? ""}${U(i).dueTime ? ` ${U(i).dueTime}` : ""}`);
						}, [() => n()("截止日期：", "Due date:"), () => U(u).format(/* @__PURE__ */ new Date(U(i).dueDate + "T12:00"))]), K(e, t);
					}, b = (e) => {
						var t = yg(), r = B(t, !0);
						H((e) => q(r, e), [() => n()("未设日期", "No date")]), K(e, t);
					};
					J(v, (e) => {
						U(i).dueDate ? e(y) : e(b, -1);
					}), F(g), sm(V(g, 2), {
						size: 16,
						"aria-hidden": "true"
					}), F(d), F(o), H((e, t) => {
						Y(o, "id", "pw-item-" + U(i).id), s = no(o, 1, "", null, s, { completed: U(i).status === "已完成" }), wo(l, U(i).status === "已完成"), Y(l, "aria-label", e), Y(d, "aria-label", t), Y(d, "aria-describedby", "pw-due-" + U(i).id), q(p, U(i).title), Y(g, "id", "pw-due-" + U(i).id);
					}, [() => (U(i).status === "已完成" ? n()("取消完成 ", "Reopen ") : n()("完成 ", "Complete ")) + U(i).title, () => n()("查看任务 ", "View task ") + U(i).title]), W("change", l, () => le(U(i))), W("click", d, ({ currentTarget: e }) => se(U(i), U(r), e)), K(e, o);
				}, (e) => {
					var t = xg(), i = z(t), a = (e) => {
						rg(e, { get quadrant() {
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
						var t = yg(), r = B(t, !0);
						H((e) => q(r, e), [() => n()("当前没有紧急的重要任务", "No urgent and important tasks")]), K(e, t);
					};
					J(u, (e) => {
						U(r).id === "first" && e(d);
					});
					var f = V(u, 2), p = (e) => {
						var t = yg(), r = B(t, !0);
						H((e) => q(r, e), [() => n()("可考虑分配给团队成员", "Consider delegating to a teammate")]), K(e, t);
					};
					J(f, (e) => {
						U(r).id === "urgent" && e(p);
					}), F(t), H((e) => q(l, e), [() => n()("暂无任务", "No tasks")]), K(e, t);
				}), F(s);
				var c = V(s, 2), l = z(c), d = z(l);
				Kc(d, {
					size: 16,
					"aria-hidden": "true"
				});
				var f = V(d, 1, !0);
				F(l), F(c), H((e, t) => {
					Y(s, "id", "pw-quadrant-tasks-" + U(r).id), Y(l, "aria-label", e), q(f, t);
				}, [() => n()(`添加任务到${U(r).title}`, `Add task to ${U(r).title}`), () => n()("添加任务", "Add task")]), W("click", l, ({ currentTarget: e }) => t.createTask(U(r), e)), K(e, a);
			}, S = (e) => {
				var t = Cg(), a = z(t), o = B(a, !0), s = V(a, 2), c = z(s);
				zh(V(c), {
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
				U(d) ? e(x) : e(S, -1);
			}), F(a), H(() => {
				Y(a, "data-quadrant", U(r).id), Y(a, "aria-labelledby", "pw-quadrant-" + U(r).id), Y(f, "id", "pw-quadrant-" + U(r).id), q(p, U(r).title), q(m, U(r).label), q(g, U(r).detail);
			}), K(e, a);
		}), F(T), F(i);
		var E = V(i, 2), ee = (e) => {
			var t = Tg(), r = z(t), i = z(r);
			ym(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = V(i, 1, !0);
			F(r);
			var o = V(r, 2), s = z(o);
			Oc(s, {
				size: 15,
				"aria-hidden": "true"
			});
			var c = V(s, 1, !0);
			F(o), F(t), H((e, t) => {
				q(a, e), q(c, t);
			}, [() => n()("重要且紧急的任务优先处理，重要但不紧急的任务制定计划。", "Do urgent and important work first. Schedule important work that can wait."), () => n()("重置视图", "Reset view")]), W("click", o, k), K(e, t);
		};
		J(E, (e) => {
			U(d) && e(ee);
		});
		var te = V(E, 2), ne = z(te), re = (e) => {
			var r = Mg(), i = z(r), a = B(i, !0), o = V(i, 2), s = B(o), l = V(o, 2), u = (e) => {
				var t = Eg(), n = B(t, !0);
				H(() => q(n, U(m).description)), K(e, t);
			};
			J(l, (e) => {
				U(m).description && e(u);
			});
			var d = V(l, 2), f = (e) => {
				var t = Og();
				Ka(t, 20, () => U(m).tags, (e) => e, (e, t) => {
					var r = Dg(), i = B(r, !0);
					H((e) => q(i, e), [() => Ms(n(), t)]), K(e, r);
				}), F(t), H((e) => Y(t, "aria-label", e), [() => n()("任务标签", "Task tags")]), K(e, t);
			};
			J(d, (e) => {
				U(m).tags?.length && e(f);
			});
			var _ = V(d, 2), v = (e) => {
				var r = Ag(), i = z(r), a = B(i, !0);
				Ka(V(i, 2), 17, () => U(m).subtasks, Ra, (e, n, r) => {
					var i = kg(), a = z(i);
					So(a);
					var o = V(a, 1, !0);
					F(i), H(() => {
						wo(a, U(n).completed), q(o, U(n).title);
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
			So(x), F(y);
			var S = V(y, 2), C = z(S), w = B(C, !0);
			Ka(V(C, 2), 17, () => U(c), (e) => e.id, (e, t) => {
				var n = ya(), r = Sn(n), i = (e) => {
					var n = jg(), r = B(n, !0);
					H(() => q(r, U(t).label)), W("click", n, () => ce(U(t))), K(e, n);
				};
				J(r, (e) => {
					U(t).id !== U(h).id && e(i);
				}), K(e, n);
			}), F(S);
			var T = V(S, 2), E = B(T, !0);
			F(r), H((e, t, n, r, i) => {
				q(a, U(m).title), q(s, `${e ?? ""} · ${t ?? ""}`), q(b, `${n ?? ""} `), Co(x, U(m).dueDate ?? ""), q(w, r), q(E, i);
			}, [
				() => t.projects.find((e) => e.id === U(m)?.project)?.name ?? n()("无关联项目", "No project"),
				() => ks(n(), U(m).status),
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
		J(ne, (e) => {
			U(m) && U(h) && e(re);
		}), F(te), Fo(te, (e) => R(p, e), () => U(p)), H((e, t, n, r, i, a) => {
			q(l, e), q(_, t), q(v, n), q(x, r), q(C, i), q(w, a);
		}, [
			() => n()("紧急程度", "Urgency"),
			() => n()("不紧急", "Not urgent"),
			() => n()("紧急", "Urgent"),
			() => n()("高", "High"),
			() => n()("重要程度", "Importance"),
			() => n()("低", "Low")
		]), K(e, r);
	};
	J(Te, (e) => {
		U(l) === "matrix" && !t.searchResults && e(Ee);
	}), F(Ce), F(de), H((e, n, r, i) => {
		q(j, e), Y(M, "aria-label", n), q(he, r), q(_e, i), Y(be, "hidden", U(l) !== "status" || !!t.searchResults), Y(Ce, "hidden", U(l) !== "matrix" || !!t.searchResults), we = no(Ce, 1, "", null, we, { expanded: U(d) !== void 0 });
	}, [
		() => U(g)?.(n()) ?? "",
		() => n()("任务看板视图", "Task board views"),
		() => n()("任务清单", "Task list"),
		() => n()("日历视图", "Calendar")
	]), K(e, ue), $e(), a();
}
oa([
	"click",
	"keydown",
	"change"
]);
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/reactivity/set.js
var Ig = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], Lg = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], Rg = !1, zg = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ L(0);
	#n = /* @__PURE__ */ L(0);
	#r = ni || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		Rg || this.#a();
	}
	#i(e) {
		return ni === this.#r ? /* @__PURE__ */ L(e) : Xt(e);
	}
	#a() {
		Rg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of Ig) t[e] = function(...t) {
			return U(this.#t), n[e].apply(this, t);
		};
		for (let r of Lg) t[r] = function(...t) {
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
		return Qt(this.#t), super.has(e) || (super.add(e), $t(this.#n, super.size), on(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		Qt(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), $t(n, !1)), r && ($t(this.#n, super.size), on(this.#t)), r;
	}
	clear() {
		if (Qt(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) $t(t, !1);
			e.clear(), $t(this.#n, 0), on(this.#t);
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
}, Bg = {
	name: "circle-play",
	size: 24,
	node: [["path", { d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]],
	aliases: ["play-circle"]
};
Bg.node;
var Vg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hg(e, t) {
	let n = /* @__PURE__ */ Xo(t, Vg);
	ls(e, Qo(() => n, { get icon() {
		return Bg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var Ug = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
Ug.node;
var Wg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Gg(e, t) {
	let n = /* @__PURE__ */ Xo(t, Wg);
	ls(e, Qo(() => n, { get icon() {
		return Ug;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/pencil.svelte
var Kg = {
	name: "pencil",
	size: 24,
	node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]
};
Kg.node;
var qg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jg(e, t) {
	let n = /* @__PURE__ */ Xo(t, qg);
	ls(e, Qo(() => n, { get icon() {
		return Kg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var Yg = {
	name: "chevron-left",
	size: 24,
	node: [["path", { d: "m15 18-6-6 6-6" }]]
};
Yg.node;
var Xg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zg(e, t) {
	let n = /* @__PURE__ */ Xo(t, Xg);
	ls(e, Qo(() => n, { get icon() {
		return Yg;
	} }));
}
// src/TaskList.svelte
var Qg = /* @__PURE__ */ G("<small class=\"pw-due-label\"> </small>"), $g = /* @__PURE__ */ G("<time> </time><!>", 1), e_ = /* @__PURE__ */ G("<span> </span>"), t_ = /* @__PURE__ */ G("<button class=\"tl-row-quick\" type=\"button\"><!></button>"), n_ = /* @__PURE__ */ G("<!> <button class=\"tl-row-quick\" type=\"button\"><!></button>", 1), r_ = /* @__PURE__ */ G("<button type=\"button\"> </button>"), i_ = /* @__PURE__ */ G("<li class=\"tl-row\" tabindex=\"-1\"><label class=\"tl-row-select\"><input type=\"checkbox\"/></label> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\"> </button> <!></div></div></li>"), a_ = /* @__PURE__ */ G("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), o_ = /* @__PURE__ */ G("<button type=\"button\"><!><span> </span><span> </span></button>"), s_ = /* @__PURE__ */ G("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), c_ = /* @__PURE__ */ G("<option> </option>"), l_ = /* @__PURE__ */ G("<button class=\"tl-scope\" type=\"button\"> </button>"), u_ = /* @__PURE__ */ G("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), d_ = /* @__PURE__ */ G("<div class=\"tl-empty\"><!><p> </p><button type=\"button\"> </button></div>"), f_ = /* @__PURE__ */ G("<section class=\"tl-panel\" aria-labelledby=\"tl-heading\"><!> <div class=\"tl-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary> <!></summary> <div class=\"tl-filter-content\"><fieldset><legend> </legend> <!></fieldset> <fieldset><legend> </legend> <!> <!></fieldset> <fieldset><legend> </legend> <!></fieldset> <details class=\"tl-more\"><summary> <!></summary> <label> <select><option> </option><option> </option><!></select></label> <label> <select><option> </option><!></select></label> <label> <select><option> </option><!></select></label> <button type=\"button\"> </button></details></div></details> <section class=\"tl-workspace\"><div class=\"tl-tools\"><!> <!> <label><input id=\"pw-task-select-page\" type=\"checkbox\"/> </label> <select><option> </option><!></select> <select><option> </option><option> </option><option> </option><option> </option></select> <select><option> </option><option> </option><option> </option></select> <div class=\"tl-layout\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\"><!></button> <select></select></div></footer></section></div></section>");
function p_(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = (e, i = f) => {
		let a = /* @__PURE__ */ I(() => U(s)[le(i())]);
		var o = i_(), c = z(o), l = z(c);
		So(l), F(c);
		var u = V(c, 2), d = B(u, !0), p = V(u, 2), m = B(p, !0), h = V(p, 2);
		let g;
		var _ = z(h);
		Tc(_, {
			size: 19,
			"aria-hidden": "true"
		});
		var v = V(_, 2), y = (e) => {
			var a = $g(), o = Sn(a), s = B(o, !0), c = V(o), l = (e) => {
				var t = Qg(), r = B(t, !0);
				H((e) => q(r, e), [() => n()("已到时间", "Due now")]), K(e, t);
			}, u = /* @__PURE__ */ I(() => sh(i(), t.now));
			J(c, (e) => {
				U(u) && e(l);
			}), H((e) => {
				Y(o, "datetime", i().dueTime ? `${i().dueDate}T${i().dueTime}` : i().dueDate), q(s, e);
			}, [() => oh(i().dueDate, i().dueTime, t.today, r())]), K(e, a);
		}, b = (e) => {
			var t = e_(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("未设日期", "No date")]), K(e, t);
		};
		J(v, (e) => {
			i().dueDate ? e(y) : e(b, -1);
		}), F(h);
		var x = V(h, 2);
		Zm(z(x), {}), F(x);
		var S = V(x, 2);
		let C;
		var w = B(S, !0), T = V(S, 2), E = z(T), ee = (e) => {
			var r = n_(), a = Sn(r), o = (e) => {
				var t = t_();
				Hg(z(t), {
					size: 19,
					"aria-hidden": "true"
				}), F(t), H((e) => Y(t, "aria-label", e), [() => n()("开始 ", "Start ") + i().title]), W("click", t, () => he(i())), K(e, t);
			};
			J(a, (e) => {
				i().status === "待办" && e(o);
			});
			var s = V(a, 2);
			Jg(z(s), {
				size: 19,
				"aria-hidden": "true"
			}), F(s), H((e) => Y(s, "aria-label", e), [() => n()("编辑 ", "Edit ") + i().title]), W("click", s, ({ currentTarget: e }) => t.editTask(i(), e)), K(e, r);
		};
		J(E, (e) => {
			U(a).id === "first" && e(ee);
		});
		var te = V(E, 2);
		sm(z(te), {
			size: 20,
			"aria-hidden": "true"
		}), F(te);
		var ie = V(te, 2), D = z(ie), O = B(D);
		Ka(V(D, 2), 16, () => Fm.filter((e) => e !== i().status), (e) => e, (e, t) => {
			var r = r_(), a = B(r, !0);
			H((e) => q(a, e), [() => n()(`设为${t}`, `Set to ${ks(n(), t)}`)]), W("click", r, ({ currentTarget: e }) => {
				e.parentElement && ge(i(), t, e.parentElement);
			}), K(e, r);
		}), F(ie), F(T), F(o), H((e, n, r, s, c) => {
			Y(o, "id", "pw-item-" + i().id), Y(o, "data-tone", U(a).id), wo(l, e), Y(l, "aria-label", n), Y(u, "title", U(a).title), q(d, U(a).rank), q(m, i().title), g = no(h, 1, "tl-date", null, g, { today: i().dueDate === t.today }), Y(x, "title", t.owner), Y(x, "aria-label", t.owner), C = no(S, 1, "tl-tag", null, C, { empty: !i().tags?.length && !U(re)[i().project] }), q(w, r), Y(te, "aria-label", s), Y(te, "popovertarget", "tl-actions-" + i().id), Y(ie, "id", "tl-actions-" + i().id), q(O, `${c ?? ""}`);
		}, [
			() => ne.has(i().id),
			() => n()("选择 ", "Select ") + i().title,
			() => i().tags?.[0] ? Ms(n(), i().tags[0]) : U(re)[i().project],
			() => n()(`更多操作 ${i().title}`, `More actions for ${i().title}`),
			() => n()("编辑任务", "Edit task")
		]), W("change", l, ({ currentTarget: e }) => {
			e.checked ? ne.add(i().id) : ne.delete(i().id);
		}), W("click", p, ({ currentTarget: e }) => t.editTask(i(), e)), W("click", D, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let n = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(i().id)}"]`);
			n && t.editTask(i(), n);
		}), K(e, o);
	}, s = /* @__PURE__ */ I(() => [
		{
			id: "first",
			title: n()("重要 · 紧急", "Important · Urgent"),
			rank: n()("高", "High"),
			icon: Om
		},
		{
			id: "plan",
			title: n()("重要 · 不紧急", "Important · Not urgent"),
			rank: n()("高", "High"),
			icon: Tc
		},
		{
			id: "urgent",
			title: n()("不重要 · 紧急", "Not important · Urgent"),
			rank: n()("中", "Medium"),
			icon: Pc
		},
		{
			id: "later",
			title: n()("不重要 · 不紧急", "Not important · Not urgent"),
			rank: n()("低", "Low"),
			icon: Gg
		}
	]), c = /* @__PURE__ */ I(() => [
		{
			value: "",
			title: n()("全部", "All"),
			icon: Ih
		},
		{
			value: "待办",
			title: n()("未开始", "To do"),
			icon: Ih
		},
		{
			value: "进行中",
			title: n()("进行中", "In progress"),
			icon: Hg
		},
		{
			value: "已完成",
			title: n()("已完成", "Completed"),
			icon: Ih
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
	]), u = $o(t, "filter", 15), d = $o(t, "scope", 15, ""), p = $o(t, "project", 15, ""), m = $o(t, "heading", 15), h = /* @__PURE__ */ L(""), g = /* @__PURE__ */ L(""), _ = /* @__PURE__ */ L(""), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L("default"), b = /* @__PURE__ */ L("priority"), x = /* @__PURE__ */ L("rows"), S = /* @__PURE__ */ L(20), C = /* @__PURE__ */ L(1), w = /* @__PURE__ */ L(void 0), T, E, ee, te = matchMedia("(min-width: 40rem)").matches, ne = new zg(), re = /* @__PURE__ */ I(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), ie = /* @__PURE__ */ I(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), D = /* @__PURE__ */ I(() => rh(t.today)), O = /* @__PURE__ */ I(() => {
		let e = U(h).trim().toLowerCase(), n = t.tasks.filter((n) => nh(n, d(), t.today) && (!U(g) || ih(n) === U(g)) && ue(n, u()) && A(n, U(_)) && (!p() || n.project === p()) && (!U(v) || n.tags?.includes(U(v))) && (!e || [
			n.title,
			n.description,
			U(re)[n.project],
			...n.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return U(y) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), U(y) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, r())), U(y) === "newest" && n.reverse(), U(b) === "priority" && n.sort((e, t) => le(e) - le(t)), U(b) === "status" && n.sort((e, t) => Fm.indexOf(e.status) - Fm.indexOf(t.status)), n;
	}), ae = /* @__PURE__ */ I(() => Math.max(1, Math.ceil(U(O).length / U(S)))), oe = /* @__PURE__ */ I(() => Math.min(U(C), U(ae))), k = /* @__PURE__ */ I(() => U(O).slice((U(oe) - 1) * U(S), U(oe) * U(S))), se = /* @__PURE__ */ I(() => U(b) === "none" ? [{
		id: "all",
		title: n()("全部任务", "All tasks"),
		icon: Sm,
		tasks: U(k)
	}] : U(b) === "status" ? Fm.map((e) => ({
		id: e,
		title: ks(n(), e),
		icon: Ih,
		tasks: U(k).filter((t) => t.status === e)
	})) : U(s).map((e) => ({
		...e,
		tasks: U(k).filter((t) => ih(t) === e.id)
	}))), ce = /* @__PURE__ */ I(() => U(k).filter((e) => ne.has(e.id)).length);
	function le(e) {
		return U(s).findIndex((t) => t.id === ih(e));
	}
	function ue(e, t) {
		return t === "pending" ? e.status !== "已完成" : !t || e.status === t;
	}
	function A(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= U(D).monday && e.dueDate <= U(D).sunday : e.dueDate.startsWith(U(D).month + "-") : !1 : !0;
	}
	function j() {
		R(C, 1), ne.clear(), R(w, void 0);
	}
	function de() {
		u(R(g, R(_, p(R(v, R(h, d(""), !0), !0)), !0), !0)), j();
	}
	function fe(e) {
		R(C, e, !0), ee.scrollTop = 0;
	}
	async function M(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		U(O).includes(n) || de(), await Ii();
		let r = U(O).indexOf(n);
		r < 0 || (R(C, Math.floor(r / U(S)) + 1), await Ii(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function pe(e) {
		for (let t of U(k)) e ? ne.add(t.id) : ne.delete(t.id);
	}
	async function me(e) {
		let n = Fm.find((t) => t === e.currentTarget.value);
		if (!n) return;
		let r = [...ne];
		ne.clear();
		try {
			if (t.batchStatus) await t.batchStatus(r, n);
			else for (let e of r) t.setStatus(e, n);
			R(w, (e) => e(`已将 ${r.length} 项任务设为${n}`, `Set ${r.length} ${r.length === 1 ? "task" : "tasks"} to ${ks(e, n)}`));
		} catch {
			R(w, (e) => e("批量更新失败，任务保持不变。", "Batch update failed. Tasks were not changed."));
		}
		e.currentTarget.value = "", document.getElementById("pw-task-select-page")?.focus();
	}
	async function he(e) {
		t.setStatus(e.id, "进行中"), await Ii(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	async function ge(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Ii(), (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	var N = { reveal: M }, _e = f_(), P = z(_e);
	th(P, {
		get reminderBell() {
			return t.reminderBell;
		},
		searchChanged: j,
		get query() {
			return U(h);
		},
		set query(e) {
			R(h, e, !0);
		}
	});
	var ve = V(P, 2), ye = z(ve), be = z(ye), xe = B(be, !0);
	Fo(be, (e) => m(e), () => m());
	var Se = B(V(be), !0);
	F(ye);
	var Ce = V(ye, 2), we = z(Ce), Te = z(we);
	Kc(Te, {
		size: 20,
		"aria-hidden": "true"
	});
	var Ee = V(Te, 1, !0);
	F(we);
	var De = V(we, 2);
	Qp(z(De), {
		size: 18,
		"aria-hidden": "true"
	}), F(De), Fo(De, (e) => E = e, () => E);
	var Oe = V(De, 2);
	Ka(Oe, 21, () => U(s), (e) => e.id, (e, n) => {
		var r = r_(), i = B(r, !0);
		H(() => q(i, U(n).title)), W("click", r, () => {
			T.hidePopover(), t.createTask(E, {
				priority: U(n).id === "first" || U(n).id === "plan" ? "高" : "普通",
				urgent: U(n).id === "first" || U(n).id === "urgent"
			});
		}), K(e, r);
	}), F(Oe), Fo(Oe, (e) => T = e, () => T), F(Ce), F(ve);
	var ke = V(ve, 2), Ae = z(ke), je = z(Ae), Me = z(je);
	Qp(V(Me), {
		size: 16,
		"aria-hidden": "true"
	}), F(je);
	var Ne = V(je, 2), Pe = z(Ne), Fe = z(Pe), Ie = B(Fe, !0);
	Ka(V(Fe, 2), 17, () => U(s), (e) => e.id, (e, n) => {
		var r = a_(), i = V(z(r)), a = B(i, !0), o = B(V(i), !0);
		F(r), H((e) => {
			Y(r, "data-tone", U(n).id), Y(r, "aria-pressed", U(g) === U(n).id), q(a, U(n).title), q(o, e);
		}, [() => t.tasks.filter((e) => ih(e) === U(n).id).length]), W("click", r, () => {
			R(g, U(g) === U(n).id ? "" : U(n).id, !0), j();
		}), K(e, r);
	}), F(Pe);
	var Le = V(Pe, 2), Re = z(Le), ze = B(Re, !0), Be = V(Re, 2);
	Ka(Be, 17, () => U(c), (e) => e.value, (e, n) => {
		var r = o_(), i = z(r);
		$a(i, () => U(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = V(i), o = B(a, !0), s = B(V(a), !0);
		F(r), H((e) => {
			Y(r, "aria-pressed", u() === U(n).value), q(o, U(n).title), q(s, e);
		}, [() => t.tasks.filter((e) => ue(e, U(n).value)).length]), W("click", r, () => {
			u(U(n).value), j();
		}), K(e, r);
	});
	var Ve = V(Be, 2), He = (e) => {
		var r = s_(), i = z(r);
		Ih(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = V(i), o = B(a, !0), s = B(V(a), !0);
		F(r), H((e, t) => {
			q(o, e), q(s, t);
		}, [() => u() === "pending" ? n()("待处理", "Pending") : ks(n(), u()), () => t.tasks.filter((e) => ue(e, u())).length]), W("click", r, () => {
			u(""), j();
		}), K(e, r);
	};
	J(Ve, (e) => {
		(u() === "pending" || u() === "待验收") && e(He);
	}), F(Le);
	var Ue = V(Le, 2), We = z(Ue), Ge = B(We, !0);
	Ka(V(We, 2), 17, () => U(l), (e) => e.value, (e, n) => {
		var r = o_(), i = z(r);
		Tc(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = V(i), o = B(a, !0), s = B(V(a), !0);
		F(r), H((e) => {
			Y(r, "aria-pressed", U(_) === U(n).value), q(o, U(n).title), q(s, e);
		}, [() => U(n).value ? t.tasks.filter((e) => A(e, U(n).value)).length : ""]), W("click", r, () => {
			R(_, U(n).value, !0), j();
		}), K(e, r);
	}), F(Ue);
	var Ke = V(Ue, 2), qe = z(Ke), Je = z(qe);
	Qp(V(Je), {
		size: 15,
		"aria-hidden": "true"
	}), F(qe);
	var Ye = V(qe, 2), Xe = z(Ye, !0), Ze = V(Xe), et = z(Ze), tt = B(et, !0);
	et.value = et.__value = "";
	var nt = V(et), rt = B(nt, !0);
	nt.value = nt.__value = "pending", Ka(V(nt), 16, () => Fm, (e) => e, (e, t) => {
		var r = c_(), i = B(r, !0), a = {};
		H((e) => {
			q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => ks(n(), t)]), K(e, r);
	}), F(Ze), lo(Ze), F(Ye);
	var it = V(Ye, 2), at = z(it, !0), ot = V(at), st = z(ot), ct = B(st, !0);
	st.value = st.__value = "", Ka(V(st), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = c_(), r = B(n, !0), i = {};
		H(() => {
			q(r, U(t).name), i !== (i = U(t).id) && (n.value = (n.__value = i) ?? "");
		}), K(e, n);
	}), F(ot), lo(ot), F(it);
	var lt = V(it, 2), ut = z(lt, !0), dt = V(ut), ft = z(dt), pt = B(ft, !0);
	ft.value = ft.__value = "", Ka(V(ft), 16, () => U(ie), (e) => e, (e, t) => {
		var r = c_(), i = B(r, !0), a = {};
		H((e) => {
			q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => Ms(n(), t)]), K(e, r);
	}), F(dt), lo(dt), F(lt);
	var mt = V(lt, 2), ht = B(mt, !0);
	F(Ke), F(Ne), F(Ae);
	var gt = V(Ae, 2), _t = z(gt), vt = z(_t), yt = (e) => {
		var t = l_(), r = B(t);
		H((e, n) => {
			Y(t, "aria-label", e), q(r, `${n ?? ""} ×`);
		}, [() => n()("清除工作台筛选", "Clear workbench filter"), () => d() === "due" ? n()("今日到期", "Due today") : d() === "urgent" ? n()("紧急待办", "Urgent tasks") : n()("今日完成", "Completed today")]), W("click", t, () => {
			d(""), j();
		}), K(e, t);
	};
	J(vt, (e) => {
		d() && e(yt);
	});
	var bt = V(vt, 2), xt = (e) => {
		var t = l_(), r = B(t);
		H((e, n) => {
			Y(t, "aria-label", e), q(r, `${n ?? ""} ×`);
		}, [() => n()("清除项目筛选", "Clear project filter"), () => U(re)[p()] ?? n()("未知项目", "Unknown project")]), W("click", t, () => {
			p(""), j();
		}), K(e, t);
	};
	J(bt, (e) => {
		p() && e(xt);
	});
	var St = V(bt, 2), Ct = z(St);
	So(Ct);
	var wt = V(Ct, 1, !0);
	F(St);
	var Tt = V(St, 2), Et = z(Tt), Dt = B(Et, !0);
	Et.value = Et.__value = "", Ka(V(Et), 16, () => Fm, (e) => e, (e, t) => {
		var r = c_(), i = B(r, !0), a = {};
		H((e) => {
			q(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => n()(`设为${t}`, `Set to ${ks(n(), t)}`)]), K(e, r);
	}), F(Tt);
	var Ot = V(Tt, 2), kt = z(Ot), At = B(kt, !0);
	kt.value = kt.__value = "default";
	var jt = V(kt), Mt = B(jt, !0);
	jt.value = jt.__value = "deadline";
	var Nt = V(jt), Pt = B(Nt, !0);
	Nt.value = Nt.__value = "name";
	var Ft = V(Nt), It = B(Ft, !0);
	Ft.value = Ft.__value = "newest", F(Ot), lo(Ot);
	var Lt = V(Ot, 2), Rt = z(Lt), zt = B(Rt, !0);
	Rt.value = Rt.__value = "priority";
	var Bt = V(Rt), Vt = B(Bt, !0);
	Bt.value = Bt.__value = "status";
	var Ht = V(Bt), Ut = B(Ht, !0);
	Ht.value = Ht.__value = "none", F(Lt), lo(Lt);
	var Wt = V(Lt, 2), Gt = z(Wt), Kt = z(Gt);
	Sm(Kt, {
		size: 19,
		"aria-hidden": "true"
	});
	var qt = V(Kt, 1, !0);
	F(Gt);
	var Jt = V(Gt, 2), Yt = z(Jt);
	gm(Yt, {
		size: 17,
		"aria-hidden": "true"
	});
	var Xt = V(Yt, 1, !0);
	F(Jt), F(Wt), F(_t);
	var Zt = V(_t, 2);
	let Qt;
	Ka(Zt, 21, () => U(se).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = u_(), i = z(r), a = z(i);
		$a(a, () => U(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var s = V(a), c = B(s, !0), l = B(V(s), !0);
		F(i);
		var u = V(i, 2);
		Ka(u, 21, () => U(t).tasks, (e) => e.id, (e, t) => {
			o(e, () => U(t));
		}), F(u), F(r), H((e) => {
			Y(r, "data-tone", U(t).id), Y(r, "aria-labelledby", "tl-group-" + U(t).id), Y(s, "id", "tl-group-" + U(t).id), q(c, U(t).title), q(l, e);
		}, [() => n()(`（${U(t).tasks.length} 项）`, `(${U(t).tasks.length})`)]), K(e, r);
	}, (e) => {
		var t = d_(), r = z(t);
		Sm(r, {
			size: 28,
			"aria-hidden": "true"
		});
		var i = V(r), a = B(i, !0), o = V(i), s = B(o, !0);
		F(t), H((e, t) => {
			q(a, e), q(s, t);
		}, [() => n()("没有符合条件的任务", "No matching tasks"), () => n()("清除筛选", "Clear filters")]), W("click", o, de), K(e, t);
	}), F(Zt), Fo(Zt, (e) => ee = e, () => ee);
	var $t = V(Zt, 2), en = z($t), tn = B(en, !0), nn = V(en, 2), rn = z(nn), an = B(rn, !0), on = V(rn, 2);
	Zg(z(on), {
		size: 17,
		"aria-hidden": "true"
	}), F(on);
	var sn = V(on, 2), cn = B(sn, !0), ln = V(sn, 2);
	zh(z(ln), {
		size: 17,
		"aria-hidden": "true"
	}), F(ln);
	var un = V(ln, 2);
	Ka(un, 20, () => [
		20,
		50,
		100
	], (e) => e, (e, t) => {
		var r = c_(), i = B(r), a = {};
		H((e) => {
			q(i, `${t ?? ""} / ${e ?? ""}`), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => n()("页", "page")]), K(e, r);
	}), F(un), lo(un), F(nn), F($t), F(gt), F(ke), F(_e), H((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, S, C, w, T, E, ee, re, ie, D, O, se, le, ue, A, j, de, fe) => {
		q(xe, e), q(Se, t), q(Ee, n), Y(De, "aria-label", r), Ae.open = te, q(Me, `${i ?? ""} `), q(Ie, a), q(ze, o), q(Ge, s), q(Je, `${c ?? ""} `), q(Xe, l), q(tt, u), q(rt, d), q(at, f), q(ct, p), q(ut, m), q(pt, h), q(ht, g), Y(gt, "aria-label", _), wo(Ct, U(k).length > 0 && U(ce) === U(k).length), Ct.indeterminate = U(ce) > 0 && U(ce) < U(k).length, Ct.disabled = !U(k).length, q(wt, v), Y(Tt, "aria-label", y), Tt.disabled = !ne.size, q(Dt, b), Y(Ot, "aria-label", S), q(At, C), q(Mt, w), q(Pt, T), q(It, E), Y(Lt, "aria-label", ee), q(zt, re), q(Vt, ie), q(Ut, D), Y(Wt, "aria-label", O), Y(Gt, "aria-pressed", U(x) === "rows"), q(qt, se), Y(Jt, "aria-pressed", U(x) === "cards"), q(Xt, le), Qt = no(Zt, 1, "tl-groups", null, Qt, { cards: U(x) === "cards" }), q(tn, ue), q(an, A), Y(on, "aria-label", j), on.disabled = U(oe) <= 1, q(cn, U(oe)), Y(ln, "aria-label", de), ln.disabled = U(oe) >= U(ae), Y(un, "aria-label", fe);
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
		() => n()("全部状态", "All statuses"),
		() => n()("待处理", "Pending"),
		() => n()("关联项目", "Project"),
		() => n()("全部项目", "All projects"),
		() => n()("标签", "Tag"),
		() => n()("全部标签", "All tags"),
		() => n()("清除筛选", "Clear filters"),
		() => n()("任务列表", "Tasks"),
		() => n()("全选", "Select all"),
		() => n()("批量操作", "Bulk actions"),
		() => n()("批量操作", "Bulk actions"),
		() => n()("排序", "Sort"),
		() => n()("排序", "Sort"),
		() => n()("截止时间", "Deadline"),
		() => n()("任务名称", "Task name"),
		() => n()("最近添加", "Newest first"),
		() => n()("分组", "Group"),
		() => n()("按优先级", "By priority"),
		() => n()("按状态", "By status"),
		() => n()("不分组", "No grouping"),
		() => n()("显示方式", "Display layout"),
		() => n()("列表", "List"),
		() => n()("卡片", "Cards"),
		() => U(w)?.(n()) ?? n()(`已选择 ${ne.size} 项任务`, `${ne.size} tasks selected`),
		() => n()(`共 ${U(O).length} 项`, `${U(O).length} total`),
		() => n()("上一页", "Previous page"),
		() => n()("下一页", "Next page"),
		() => n()("每页任务数", "Tasks per page")
	]), W("click", we, ({ currentTarget: e }) => t.createTask(e)), W("change", Ze, j), uo(Ze, u), W("change", ot, j), uo(ot, p), W("change", dt, j), uo(dt, () => U(v), (e) => R(v, e)), W("click", mt, de), W("change", Ct, ({ currentTarget: e }) => pe(e.checked)), W("change", Tt, me), W("change", Ot, () => R(C, 1)), uo(Ot, () => U(y), (e) => R(y, e)), W("change", Lt, () => R(C, 1)), uo(Lt, () => U(b), (e) => R(b, e)), W("click", Gt, () => R(x, "rows")), W("click", Jt, () => R(x, "cards")), W("click", on, () => fe(U(oe) - 1)), W("click", ln, () => fe(U(oe) + 1)), W("change", un, () => fe(1)), uo(un, () => U(S), (e) => R(S, e)), K(e, _e);
	var dn = $e(N);
	return a(), dn;
}
oa(["change", "click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var m_ = {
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
m_.node;
var h_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function g_(e, t) {
	let n = /* @__PURE__ */ Xo(t, h_);
	ls(e, Qo(() => n, { get icon() {
		return m_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var __ = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
__.node;
var v_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function y_(e, t) {
	let n = /* @__PURE__ */ Xo(t, v_);
	ls(e, Qo(() => n, { get icon() {
		return __;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var b_ = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
b_.node;
var x_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function S_(e, t) {
	let n = /* @__PURE__ */ Xo(t, x_);
	ls(e, Qo(() => n, { get icon() {
		return b_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var C_ = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
C_.node;
var w_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function T_(e, t) {
	let n = /* @__PURE__ */ Xo(t, w_);
	ls(e, Qo(() => n, { get icon() {
		return C_;
	} }));
}
// src/TaskCreateForm.svelte
var E_ = /* @__PURE__ */ G("<div class=\"pw-task-calendar\"><button type=\"button\" class=\"wp-secondary-action\"> </button> <small> </small></div>"), D_ = /* @__PURE__ */ G("<button type=\"button\"> </button>"), O_ = /* @__PURE__ */ G("<li><span> </span><button type=\"button\"><!></button></li>"), k_ = /* @__PURE__ */ G("<ul class=\"pw-task-subtasks\"></ul>"), A_ = /* @__PURE__ */ G("<option> </option>"), j_ = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), M_ = /* @__PURE__ */ G("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span> <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span> </span> <textarea name=\"description\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend> </legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!> </span> <div><label><input type=\"radio\" name=\"priority\" value=\"高\"/><span> </span></label> <label><input type=\"radio\" name=\"priority\" value=\"普通\"/><span> </span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!> </span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span> </span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span> </span></label></div></div></fieldset> <div class=\"pw-task-schedule\"><label class=\"pw-task-field\"><span> </span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <label class=\"pw-task-field\"><span> </span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span> </span><select name=\"reminderMinutes\"><option> </option><option> </option><option> </option><option> </option><option> </option></select></label> <small> </small></div> <!> <div class=\"pw-task-field\"><label for=\"pw-task-tag\"> </label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\"> </label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" maxlength=\"80\"/><button type=\"button\"><!></button></div></div> <details class=\"pw-task-options\"><summary> <!></summary> <label class=\"pw-task-field\"><span> </span><select name=\"project\"><option> </option><!></select></label></details> <!></div> <footer><button type=\"button\"> </button> <button type=\"submit\"><!> </button></footer></form>");
function N_(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ L(ln(Vi(() => t.existing?.title ?? ""))), o = /* @__PURE__ */ L(ln(Vi(() => t.existing?.description ?? ""))), s = /* @__PURE__ */ L(ln(Vi(() => t.existing?.tags?.slice() ?? []))), c = /* @__PURE__ */ L(""), l = ln(Vi(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(ln(Vi(() => t.existing?.dueDate ?? ""))), f = /* @__PURE__ */ L(ln(Vi(() => t.existing?.dueTime ?? ""))), p = /* @__PURE__ */ L(ln(Vi(() => String(t.existing?.reminderMinutes ?? "")))), m = /* @__PURE__ */ I(() => t.existing?.dueDate === U(d) && t.existing?.dueTime === U(f) && String(t.existing?.reminderMinutes ?? "") === U(p)), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(void 0);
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
				priority: n.get("priority") === "高" ? "高" : "普通",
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
	var b = M_(), x = z(b), S = z(x), C = z(S);
	g_(C, {
		size: 32,
		"aria-hidden": "true"
	});
	var w = V(C, 1, !0);
	F(S);
	var T = V(S, 2);
	y_(z(T), {
		size: 22,
		"aria-hidden": "true"
	}), F(T), F(x);
	var E = V(x, 2), ee = z(E), te = z(ee), ne = z(te);
	be(), F(te);
	var re = V(te, 2);
	So(re), Y(re, "maxlength", 200);
	var ie = B(V(re, 2));
	F(ee);
	var D = V(ee, 2), O = z(D), ae = B(O, !0), oe = V(O, 2);
	Nr(oe), Y(oe, "maxlength", 500);
	var k = B(V(oe, 2));
	F(D);
	var se = V(D, 2), ce = z(se), le = B(ce, !0), ue = V(ce, 2), A = z(ue), j = z(A);
	S_(j, {
		size: 18,
		"aria-hidden": "true"
	});
	var de = V(j, 1, !0);
	F(A);
	var fe = V(A, 2), M = z(fe), pe = z(M);
	So(pe);
	var me = B(V(pe), !0);
	F(M);
	var he = V(M, 2), ge = z(he);
	So(ge);
	var N = B(V(ge), !0);
	F(he), F(fe), F(ue);
	var _e = V(ue, 2), P = z(_e), ve = z(P);
	Om(ve, {
		size: 18,
		"aria-hidden": "true"
	});
	var ye = V(ve, 1, !0);
	F(P);
	var xe = V(P, 2), Se = z(xe), Ce = z(Se);
	So(Ce);
	var we = B(V(Ce), !0);
	F(Se);
	var Te = V(Se, 2), Ee = z(Te);
	So(Ee);
	var De = B(V(Ee), !0);
	F(Te), F(xe), F(_e), F(se);
	var Oe = V(se, 2), ke = z(Oe), Ae = z(ke), je = B(Ae, !0), Me = V(Ae), Ne = z(Me);
	Tc(Ne, {
		size: 18,
		"aria-hidden": "true"
	});
	var Pe = V(Ne);
	So(Pe), F(Me), F(ke);
	var Fe = V(ke, 2), Ie = z(Fe), Le = B(Ie, !0), Re = V(Ie);
	So(Re), F(Fe);
	var ze = V(Fe, 2), Be = z(ze), Ve = B(Be, !0), He = V(Be), Ue = z(He), We = B(Ue, !0);
	Ue.value = Ue.__value = "";
	var Ge = V(Ue), Ke = B(Ge, !0);
	Ge.value = Ge.__value = "0";
	var qe = V(Ge), Je = B(qe, !0);
	qe.value = qe.__value = "5";
	var Ye = V(qe), Xe = B(Ye, !0);
	Ye.value = Ye.__value = "15";
	var Ze = V(Ye), et = B(Ze, !0);
	Ze.value = Ze.__value = "60", F(He), lo(He), F(ze);
	var tt = B(V(ze, 2), !0);
	F(Oe);
	var nt = V(Oe, 2), rt = (e) => {
		var r = E_(), i = z(r), a = B(i, !0), o = B(V(i, 2), !0);
		F(r), H((e, t) => {
			i.disabled = !U(m) || U(h), q(a, e), q(o, t);
		}, [() => n()("加入系统日历 (.ics)", "Add to system calendar (.ics)"), () => U(m) ? n()("导入日历后请确认通知已开启；改期不会自动同步。", "Confirm notifications are enabled after importing; rescheduling does not sync automatically.") : n()("请先保存时间和提醒设置，再从任务详情导出。", "Save time and reminder settings before exporting from task details.")]), W("click", i, () => _h(t.existing)), K(e, r);
	};
	J(nt, (e) => {
		t.existing?.dueAt != null && e(rt);
	});
	var it = V(nt, 2), at = z(it), ot = B(at, !0), st = V(at, 2), ct = z(st);
	T_(ct, {
		size: 18,
		"aria-hidden": "true"
	});
	var lt = V(ct, 2);
	So(lt), F(st);
	var ut = V(st, 2), dt = z(ut);
	Ka(dt, 16, () => js, (e) => e, (e, t) => {
		var r = D_(), i = B(r, !0);
		H((e, t) => {
			Y(r, "aria-pressed", e), q(i, t);
		}, [() => U(s).includes(t), () => Ms(n(), t)]), W("click", r, () => {
			U(s).includes(t) ? R(s, U(s).filter((e) => e !== t), !0) : _(t);
		}), K(e, r);
	}), Ka(V(dt, 2), 16, () => U(s).filter((e) => !js.includes(e)), (e) => e, (e, t) => {
		var r = D_(), i = B(r);
		H((e) => {
			Y(r, "aria-label", e), q(i, `${t ?? ""} ×`);
		}, [() => n()("移除标签 ", "Remove tag ") + t]), W("click", r, () => R(s, U(s).filter((e) => e !== t), !0)), K(e, r);
	}), F(ut), F(it);
	var ft = V(it, 2), pt = z(ft), mt = B(pt, !0), ht = V(pt, 2), gt = (e) => {
		var t = k_();
		Ka(t, 21, () => l, Ra, (e, t, r) => {
			var i = O_(), a = z(i), o = B(a, !0), s = V(a);
			y_(z(s), {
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
	So(vt);
	var yt = V(vt);
	g_(z(yt), {
		size: 18,
		"aria-hidden": "true"
	}), F(yt), F(_t), F(ft);
	var bt = V(ft, 2), xt = z(bt), St = z(xt);
	Qp(V(St), {
		size: 16,
		"aria-hidden": "true"
	}), F(xt);
	var Ct = V(xt, 2), wt = z(Ct), Tt = B(wt, !0), Et = V(wt), Dt = z(Et), Ot = B(Dt, !0);
	Dt.value = Dt.__value = "", Ka(V(Dt), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = A_(), r = B(n, !0), i = {};
		H(() => {
			q(r, U(t).name), i !== (i = U(t).id) && (n.value = (n.__value = i) ?? "");
		}), K(e, n);
	}), F(Et);
	var kt;
	lo(Et), F(Ct), F(bt);
	var At = V(bt, 2), jt = (e) => {
		var t = j_(), r = B(t, !0);
		H((e) => q(r, e), [() => qs(U(g), n())]), K(e, t);
	};
	J(At, (e) => {
		U(g) && e(jt);
	}), F(E);
	var Mt = V(E, 2), Nt = z(Mt), Pt = B(Nt, !0), Ft = V(Nt, 2), It = z(Ft);
	Yp(It, {
		size: 18,
		"aria-hidden": "true"
	});
	var Lt = V(It, 1, !0);
	F(Ft), F(Mt), F(b), H((e, n, r, i, s, c, l, u, p, m, g, _, v, y, b, x, S, C, E, ee, te, D, O, se, ce, ue, A, j, fe, M, he, _e, P) => {
		q(w, e), Y(T, "aria-label", n), q(ne, `${r ?? ""} `), Y(re, "placeholder", i), q(ie, `${U(a).length ?? ""}/200`), q(ae, s), Y(oe, "placeholder", c), q(k, `${U(o).length ?? ""}/500`), q(le, l), q(de, u), wo(pe, (t.existing ?? t.defaults)?.priority === "高"), q(me, p), wo(ge, (t.existing ?? t.defaults)?.priority !== "高"), q(N, m), q(ye, g), wo(Ce, (t.existing ?? t.defaults)?.urgent === !0), q(we, _), wo(Ee, (t.existing ?? t.defaults)?.urgent !== !0), q(De, v), q(je, y), q(Le, b), Re.disabled = !U(d), q(Ve, x), He.disabled = !U(d) || !U(f), q(We, S), q(Ke, C), q(Je, E), q(Xe, ee), q(et, te), q(tt, D), q(ot, O), Y(lt, "placeholder", se), q(mt, ce), Y(vt, "placeholder", ue), Y(yt, "aria-label", A), yt.disabled = j, q(St, `${fe ?? ""} `), q(Tt, M), q(Ot, he), kt !== (kt = t.existing?.project ?? "") && (Et.value = (Et.__value = kt) ?? "", co(Et, kt)), Nt.disabled = U(h), q(Pt, _e), Ft.disabled = U(h), q(Lt, P);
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
		() => n()("低", "Normal"),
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
		() => U(d) && U(f) ? n()(`按工作台时区 ${gh(t.utcOffsetMinutes)} 提醒`, `Reminder in workspace timezone ${gh(t.utcOffsetMinutes)}`) : n()("填写日期和时间后可设置定时提醒", "Set a reminder after entering a date and time"),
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
	]), aa("submit", b, y), W("click", T, function(...e) {
		t.close?.apply(this, e);
	}), Ao(re, () => U(a), (e) => R(a, e)), Ao(oe, () => U(o), (e) => R(o, e)), Ao(Pe, () => U(d), (e) => R(d, e)), Ao(Re, () => U(f), (e) => R(f, e)), uo(He, () => U(p), (e) => R(p, e)), W("keydown", lt, (e) => {
		e.key === "Enter" && (e.preventDefault(), _(U(c)));
	}), Ao(lt, () => U(c), (e) => R(c, e)), W("keydown", vt, (e) => {
		e.key === "Enter" && (e.preventDefault(), v());
	}), Ao(vt, () => U(u), (e) => R(u, e)), W("click", yt, v), W("click", Nt, function(...e) {
		t.close?.apply(this, e);
	}), K(e, b), $e(), i();
}
oa(["click", "keydown"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock-3.svelte
var P_ = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6h4" }]]
};
P_.node;
var F_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function I_(e, t) {
	let n = /* @__PURE__ */ Xo(t, F_);
	ls(e, Qo(() => n, { get icon() {
		return P_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/map-pin.svelte
var L_ = {
	name: "map-pin",
	size: 24,
	node: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", {
		cx: "12",
		cy: "10",
		r: "3"
	}]]
};
L_.node;
var R_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function z_(e, t) {
	let n = /* @__PURE__ */ Xo(t, R_);
	ls(e, Qo(() => n, { get icon() {
		return L_;
	} }));
}
// src/CalendarSchedule.svelte
var B_ = /* @__PURE__ */ G("<button type=\"button\"> </button>"), V_ = /* @__PURE__ */ G("<button class=\"cs-create\" type=\"button\"><!> </button>"), H_ = /* @__PURE__ */ G("<span> </span>"), U_ = /* @__PURE__ */ G("<span class=\"cs-event-chip\"> </span>"), W_ = /* @__PURE__ */ G("<button type=\"button\"><span class=\"cs-day-number\"> </span> <span class=\"cs-cell-events\"></span></button>"), G_ = /* @__PURE__ */ G("<div class=\"cs-calendar\"><div class=\"cs-weekdays\"></div> <div class=\"cs-grid\"></div></div>"), K_ = /* @__PURE__ */ G("<button type=\"button\"><small> </small><strong> </strong> <span> </span></button>"), q_ = /* @__PURE__ */ G("<div></div>"), J_ = /* @__PURE__ */ G("<!> ", 1), Y_ = /* @__PURE__ */ G("<li><time> <!></time><div><strong> </strong><span><!><em> </em></span></div></li>"), X_ = /* @__PURE__ */ G("<li class=\"cs-empty\"> </li>"), Z_ = /* @__PURE__ */ G("<div class=\"cs-tools\"><div class=\"cs-period\"><button type=\"button\"><!></button> <strong> </strong> <button type=\"button\"><!></button> <button class=\"cs-today\" type=\"button\"> </button></div> <div class=\"cs-controls\"><div class=\"cs-view-switch\" role=\"group\"></div> <!></div></div> <!> <section class=\"cs-selected\" aria-labelledby=\"cs-selected-title\"><div class=\"cs-section-head\"><h2 id=\"cs-selected-title\"> </h2><a href=\"#schedule\"> <!></a></div> <ul class=\"cs-day-list\"></ul></section>", 1), Q_ = /* @__PURE__ */ G("<small> </small>"), $_ = /* @__PURE__ */ G("<li tabindex=\"-1\"><time> <br/><strong> </strong><!></time><i aria-hidden=\"true\"></i><div><strong> </strong><span> <!></span></div><em> </em></li>"), e1 = /* @__PURE__ */ G("<section class=\"cs-timeline-group\"><h3> </h3> <ul class=\"cs-timeline\"></ul></section>"), t1 = /* @__PURE__ */ G("<div class=\"cs-timeline-groups\"></div>"), n1 = /* @__PURE__ */ G("<p class=\"cs-empty\"> </p>"), r1 = /* @__PURE__ */ G("<div class=\"cs-schedule\" id=\"schedule\"><div class=\"cs-scope-tabs\" role=\"group\"></div> <!></div>"), i1 = /* @__PURE__ */ G("<section class=\"cs-panel\"><!></section>");
function a1(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = {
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
	})), g = /* @__PURE__ */ I(() => new Intl.NumberFormat(r())), _ = /* @__PURE__ */ L("month"), v = /* @__PURE__ */ L("all"), y = /* @__PURE__ */ L(ln(Vi(() => t.today))), b = /* @__PURE__ */ L(ln(/* @__PURE__ */ new Date()));
	ur(() => {
		let e = setInterval(() => R(b, /* @__PURE__ */ new Date(), !0), 3e4);
		return () => clearInterval(e);
	});
	let x = /* @__PURE__ */ I(() => S(U(y)));
	function S(e) {
		return /* @__PURE__ */ new Date(`${e}T12:00:00`);
	}
	let C = Rm;
	function w(e) {
		return U(k).filter((t) => t.date === e).sort((e, t) => e.time.localeCompare(t.time));
	}
	function T(e, t) {
		return Array.from({ length: t }, (t, n) => C(e, n));
	}
	function E(e) {
		return e.scope ?? "mine";
	}
	function ee(e) {
		let n = U(b).toTimeString().slice(0, 5);
		return e.date > t.today || e.date === t.today && e.time > n ? "upcoming" : e.date === t.today && e.endTime && e.endTime > n ? "active" : "ended";
	}
	function te(e) {
		let t = ee(e);
		return t === "upcoming" ? n()("待开始", "Upcoming") : t === "active" ? n()("进行中", "In progress") : n()("已结束", "Ended");
	}
	function ne(e) {
		return e === t.today ? n()("今天", "Today") : U(m).format(S(e));
	}
	function re(e) {
		let t = /* @__PURE__ */ new Date(`2000-01-01T${e}Z`);
		return Number.isNaN(t.getTime()) ? e : U(h).format(t);
	}
	function ie(e, t) {
		let r = U(p).format(S(e)), i = U(g).format(t);
		return n()(`${r}，${i} 项日程`, `${r}, ${i} ${t === 1 ? "event" : "events"}`);
	}
	function D(e) {
		R(y, e, !0);
	}
	function O(e) {
		if (U(_) !== "month") {
			D(C(U(y), e * (U(_) === "week" ? 7 : 1)));
			return;
		}
		let t = new Date(U(x).getFullYear(), U(x).getMonth() + e, 1, 12), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
		t.setDate(Math.min(n, U(x).getDate())), D(Lm(t));
	}
	function ae() {
		D(t.today);
	}
	function oe(e) {
		let t = S(e);
		return t.setDate(t.getDate() - (t.getDay() + 6) % 7), Lm(t);
	}
	let k = /* @__PURE__ */ I(() => t.appointments.filter((e) => U(v) === "all" || E(e) === U(v)).filter((e) => {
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
				date: Lm(r),
				day: r.getDate(),
				current: r.getMonth() === U(x).getMonth()
			};
		});
	}), ce = /* @__PURE__ */ I(() => T(oe(U(y)), 7)), le = /* @__PURE__ */ I(() => t.calendar && U(_) === "month" ? U(f).format(U(x)) : U(p).format(S(U(y)))), ue = /* @__PURE__ */ I(() => w(U(y))), A = /* @__PURE__ */ I(() => {
		let e = [...U(k).filter((e) => e.date === t.today)].sort((e, t) => {
			let n = ee(e) !== "ended";
			return n === (ee(t) !== "ended") ? n ? e.time.localeCompare(t.time) : t.time.localeCompare(e.time) : n ? -1 : 1;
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
	var j = i1(), de = z(j), fe = (e) => {
		var r = Z_(), i = Sn(r), a = z(i), o = z(a);
		Zg(z(o), {
			size: 18,
			"aria-hidden": "true"
		}), F(o);
		var c = V(o, 2), l = B(c, !0), u = V(c, 2);
		zh(z(u), {
			size: 18,
			"aria-hidden": "true"
		}), F(u);
		var f = V(u, 2), m = B(f, !0);
		F(a);
		var h = V(a, 2), v = z(h);
		Ka(v, 21, () => U(s), (e) => e.id, (e, t) => {
			var n = B_(), r = B(n, !0);
			H(() => {
				Y(n, "aria-pressed", U(_) === U(t).id), q(r, U(t).label);
			}), W("click", n, () => R(_, U(t).id, !0)), K(e, n);
		}), F(v);
		var b = V(v, 2), x = (e) => {
			var r = V_(), i = z(r);
			Kc(i, {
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
			var n = G_(), r = z(n);
			Ka(r, 21, () => U(d), Ra, (e, t) => {
				var n = H_(), r = B(n, !0);
				H(() => q(r, U(t))), K(e, n);
			}), F(r);
			var i = V(r, 2);
			Ka(i, 21, () => U(se), (e) => e.date, (e, n) => {
				let r = /* @__PURE__ */ I(() => w(U(n).date));
				var i = W_();
				let a;
				var o = z(i), s = B(o, !0), c = V(o, 2);
				Ka(c, 21, () => U(r), (e) => e.id, (e, t) => {
					var n = U_(), r = B(n);
					H((e, i) => {
						Y(n, "data-tone", e), Y(n, "title", U(t).title), q(r, `${i ?? ""} ${U(t).title ?? ""}`);
					}, [() => E(U(t)), () => re(U(t).time)]), K(e, n);
				}), F(c), F(i), H((e, r) => {
					Y(i, "aria-label", e), Y(i, "aria-pressed", U(y) === U(n).date), a = no(i, 1, "cs-cell", null, a, {
						adjacent: !U(n).current,
						selected: U(y) === U(n).date,
						current: t.today === U(n).date
					}), q(s, r);
				}, [() => ie(U(n).date, U(r).length), () => U(g).format(U(n).day)]), W("click", i, () => D(U(n).date)), K(e, i);
			}), F(i), F(n), H(() => Y(n, "aria-label", U(le))), K(e, n);
		}, ee = (e) => {
			let r = /* @__PURE__ */ I(() => U(_) === "week" ? U(ce) : [U(y)]);
			var i = q_();
			let a;
			Ka(i, 20, () => U(r), (e) => e, (e, r) => {
				let i = /* @__PURE__ */ I(() => w(r).length), a = /* @__PURE__ */ I(() => U(g).format(U(i)));
				var o = K_();
				let s;
				var c = z(o), l = B(c, !0), u = V(c), f = B(u, !0), p = B(V(u, 2), !0);
				F(o), H((e, n, i, a) => {
					Y(o, "aria-label", e), Y(o, "aria-pressed", r === U(y)), s = no(o, 1, "", null, s, {
						selected: r === U(y),
						current: r === t.today
					}), q(l, n), q(f, i), q(p, a);
				}, [
					() => ie(r, U(i)),
					() => U(d)[(S(r).getDay() + 6) % 7],
					() => r.slice(8),
					() => n()(`${U(a)} 项`, `${U(a)} ${U(i) === 1 ? "event" : "events"}`)
				]), W("click", o, () => D(r)), K(e, o);
			}), F(i), H(() => a = no(i, 1, "cs-range-grid", null, a, { single: U(_) === "day" })), K(e, i);
		};
		J(C, (e) => {
			U(_) === "month" ? e(T) : e(ee, -1);
		});
		var ne = V(C, 2), oe = z(ne), k = z(oe), A = B(k), j = V(k), de = z(j);
		Lp(V(de), {
			size: 14,
			"aria-hidden": "true"
		}), F(j), F(oe);
		var fe = V(oe, 2);
		Ka(fe, 21, () => U(ue), (e) => e.id, (e, t) => {
			var n = Y_(), r = z(n), i = z(r, !0), a = V(i), o = (e) => {
				var n = va();
				H((e) => q(n, `–${e ?? ""}`), [() => re(U(t).endTime)]), K(e, n);
			};
			J(a, (e) => {
				U(t).endTime && e(o);
			}), F(r);
			var s = V(r), c = z(s), l = B(c, !0), u = V(c), d = z(u), f = (e) => {
				var n = J_(), r = Sn(n);
				z_(r, {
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
				() => E(U(t)),
				() => re(U(t).time),
				() => te(U(t))
			]), K(e, n);
		}, (e) => {
			var t = X_(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("这一天暂无日程", "No events on this day")]), K(e, t);
		}), F(fe), F(ne), H((e, t, n, r, i, a, s) => {
			Y(o, "aria-label", e), q(l, U(le)), Y(u, "aria-label", t), q(m, n), Y(v, "aria-label", r), q(A, `${i ?? ""} · ${a ?? ""}`), q(de, `${s ?? ""} `);
		}, [
			() => n()("上一个时段", "Previous period"),
			() => n()("下一个时段", "Next period"),
			() => n()("今天", "Today"),
			() => n()("日历视图", "Calendar view"),
			() => U(y) === t.today ? n()("今日日程", "Today's schedule") : n()("当天日程", "Daily schedule"),
			() => U(p).format(S(U(y))),
			() => n()("全部", "All events")
		]), W("click", o, () => O(-1)), W("click", u, () => O(1)), W("click", f, ae), K(e, r);
	}, M = (e) => {
		var t = r1(), r = z(t);
		Ka(r, 20, () => u, (e) => e, (e, t) => {
			var n = B_(), r = B(n, !0);
			H(() => {
				Y(n, "aria-pressed", U(v) === t), q(r, U(c)[t]);
			}), W("click", n, () => R(v, t, !0)), K(e, n);
		}), F(r);
		var i = V(r, 2), a = (e) => {
			var t = t1();
			Ka(t, 23, () => U(A), (e) => e.id, (e, t, n) => {
				var r = e1(), i = z(r), a = B(i, !0), o = V(i, 2);
				Ka(o, 21, () => U(t).items, (e) => e.id, (e, t) => {
					var n = $_(), r = z(n), i = z(r, !0), a = V(i, 2), o = B(a, !0), s = V(a), l = (e) => {
						var n = Q_(), r = B(n);
						H((e) => q(r, `–${e ?? ""}`), [() => re(U(t).endTime)]), K(e, n);
					};
					J(s, (e) => {
						U(t).endTime && e(l);
					}), F(r);
					var u = V(r, 2), d = z(u), f = B(d, !0), p = V(d), m = z(p, !0), h = V(m), g = (e) => {
						var n = va();
						H(() => q(n, `· ${U(t).location ?? ""}`)), K(e, n);
					};
					J(h, (e) => {
						U(t).location && e(g);
					}), F(p), F(u);
					var _ = B(V(u), !0);
					F(n), H((e, a, s, c, l) => {
						Y(n, "id", "pw-item-" + U(t).id), Y(n, "data-tone", e), Y(r, "datetime", `${U(t).date}T${U(t).time}`), q(i, a), q(o, s), q(f, U(t).title), q(m, c), q(_, l);
					}, [
						() => E(U(t)),
						() => ne(U(t).date),
						() => re(U(t).time),
						() => U(c)[E(U(t))] ?? U(c).mine,
						() => te(U(t))
					]), K(e, n);
				}), F(o), F(r), H(() => {
					Y(r, "aria-labelledby", "cs-group-" + U(n)), Y(i, "id", "cs-group-" + U(n)), q(a, U(l)[U(t).id]);
				}), K(e, r);
			}), F(t), K(e, t);
		}, o = (e) => {
			var t = n1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无匹配的日程", "No matching events")]), K(e, t);
		};
		J(i, (e) => {
			U(A).length ? e(a) : e(o, -1);
		}), F(t), H((e) => Y(r, "aria-label", e), [() => n()("日程范围", "Schedule scope")]), K(e, t);
	};
	J(de, (e) => {
		t.calendar ? e(fe) : e(M, -1);
	}), F(j), H((e) => Y(j, "aria-label", e), [() => t.calendar ? n()("日历", "Calendar") : n()("日程安排", "Schedule")]), K(e, j), $e(), a();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-kanban.svelte
var o1 = {
	name: "folder-kanban",
	size: 24,
	node: [
		["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }],
		["path", { d: "M8 10v4" }],
		["path", { d: "M12 10v2" }],
		["path", { d: "M16 10v6" }]
	]
};
o1.node;
var s1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function c1(e, t) {
	let n = /* @__PURE__ */ Xo(t, s1);
	ls(e, Qo(() => n, { get icon() {
		return o1;
	} }));
}
// src/ProjectBoard.svelte
var l1 = /* @__PURE__ */ G("<time> </time>"), u1 = /* @__PURE__ */ G("<span> </span>"), d1 = /* @__PURE__ */ G("<article class=\"project-card\" tabindex=\"-1\"><div class=\"project-card-title\"><h3> </h3><span> </span></div> <progress max=\"100\"></progress> <p> </p> <footer><span> </span><!></footer> <a class=\"project-task-link\"> </a></article>"), f1 = /* @__PURE__ */ G("<p class=\"project-empty\"> </p>"), p1 = /* @__PURE__ */ G("<section><header><h2><!> </h2><span> </span></header> <div class=\"project-cards\"></div></section>"), m1 = /* @__PURE__ */ G("<div class=\"project-columns\"></div>"), h1 = /* @__PURE__ */ G("<span class=\"project-no-date\"> </span>"), g1 = /* @__PURE__ */ G("<article class=\"project-list-row\" role=\"listitem\" tabindex=\"-1\"><span class=\"project-list-icon\"><!></span> <div><h2> </h2><p> </p></div> <progress max=\"100\"></progress> <strong> </strong> <!> <a class=\"project-task-link\"> </a></article>"), _1 = /* @__PURE__ */ G("<div class=\"project-list\" role=\"list\"></div>"), v1 = /* @__PURE__ */ G("<section class=\"project-board\"><div class=\"project-toolbar\"><div class=\"project-switcher\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div> <button type=\"button\" class=\"project-create\"><!> </button></div> <!></section>");
function y1(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = /* @__PURE__ */ L("board"), s = /* @__PURE__ */ I(() => t.query.trim().toLowerCase()), c = /* @__PURE__ */ I(() => U(s) ? t.projects.filter((e) => `${e.name} ${e.detail}`.toLowerCase().includes(U(s))) : t.projects), l = /* @__PURE__ */ I(() => {
		let e = {
			active: [],
			done: [],
			overdue: []
		};
		for (let n of U(c)) {
			let r = Bm(t.tasks, n.id);
			e[r.total > 0 && r.complete === r.total ? "done" : n.dueDate && n.dueDate < t.today ? "overdue" : "active"].push(n);
		}
		return e;
	}), u = /* @__PURE__ */ I(() => [
		{
			id: "active",
			label: n()("进行中", "In progress"),
			tone: "active",
			icon: I_
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			tone: "done",
			icon: Ih
		},
		{
			id: "overdue",
			label: n()("延期", "Overdue"),
			tone: "overdue",
			icon: Tc
		}
	]), d = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), f = /* @__PURE__ */ I(() => new Intl.NumberFormat(r())), p = /* @__PURE__ */ I(() => new Intl.NumberFormat(r(), { style: "percent" }));
	function m(e) {
		return e ? U(d).format(/* @__PURE__ */ new Date(e + "T12:00")) : n()("未设置截止日期", "No due date");
	}
	function h(e) {
		return Bm(t.tasks, e.id);
	}
	var g = v1(), _ = z(g), v = z(_), y = z(v), b = z(y);
	gm(b, {
		size: 17,
		"aria-hidden": "true"
	});
	var x = V(b, 1, !0);
	F(y);
	var S = V(y, 2), C = z(S);
	Sm(C, {
		size: 17,
		"aria-hidden": "true"
	});
	var w = V(C, 1, !0);
	F(S), F(v);
	var T = V(v, 2), E = z(T);
	c1(E, {
		size: 17,
		"aria-hidden": "true"
	});
	var ee = V(E, 1, !0);
	F(T), F(_);
	var te = V(_, 2), ne = (e) => {
		var t = m1();
		Ka(t, 21, () => U(u), (e) => e.id, (e, t) => {
			var r = p1(), i = z(r), a = z(i), o = z(a);
			$a(o, () => U(t).icon, (e, t) => {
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
			Ka(u, 21, () => U(l)[U(t).id], (e) => e.id, (e, t) => {
				let r = /* @__PURE__ */ I(() => h(U(t)));
				var i = d1(), a = z(i), o = z(a), s = B(o, !0), c = B(V(o), !0);
				F(a);
				var l = V(a, 2), u = V(l, 2), d = B(u, !0), g = V(u, 2), _ = z(g), v = B(_), y = V(_), b = (e) => {
					var n = l1(), r = B(n, !0);
					H((e) => {
						Y(n, "datetime", U(t).dueDate), q(r, e);
					}, [() => m(U(t).dueDate)]), K(e, n);
				}, x = (e) => {
					var t = u1(), n = B(t, !0);
					H((e) => q(n, e), [() => m()]), K(e, t);
				};
				J(y, (e) => {
					U(t).dueDate ? e(b) : e(x, -1);
				}), F(g);
				var S = V(g, 2), C = B(S, !0);
				F(i), H((e, n, a, o, u, f, p, m, h) => {
					Y(i, "id", "pw-item-" + U(t).id), q(s, U(t).name), q(c, e), Co(l, U(r).percent), Y(l, "aria-label", n), q(d, a), q(v, `${o ?? ""}/${u ?? ""} ${f ?? ""}`), Y(S, "href", p), Y(S, "aria-label", m), q(C, h);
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
				var t = f1(), r = B(t, !0);
				H((e) => q(r, e), [() => n()("暂无项目", "No projects")]), K(e, t);
			}), F(u), F(r), H((e) => {
				no(r, 1, "project-column project-column-" + U(t).tone), Y(r, "aria-labelledby", "project-" + U(t).id), Y(a, "id", "project-" + U(t).id), q(s, U(t).label), q(c, e);
			}, [() => U(f).format(U(l)[U(t).id].length)]), K(e, r);
		}), F(t), K(e, t);
	}, re = (e) => {
		var t = _1();
		Ka(t, 21, () => U(c), (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ I(() => h(U(t)));
			var i = g1(), a = z(i);
			c1(z(a), {
				size: 19,
				"aria-hidden": "true"
			}), F(a);
			var o = V(a, 2), s = z(o), c = B(s, !0), l = B(V(s), !0);
			F(o);
			var u = V(o, 2), d = V(u, 2), f = B(d, !0), g = V(d, 2), _ = (e) => {
				var n = l1(), r = B(n, !0);
				H((e) => {
					Y(n, "datetime", U(t).dueDate), q(r, e);
				}, [() => m(U(t).dueDate)]), K(e, n);
			}, v = (e) => {
				var t = h1(), n = B(t, !0);
				H((e) => q(n, e), [() => m()]), K(e, t);
			};
			J(g, (e) => {
				U(t).dueDate ? e(_) : e(v, -1);
			});
			var y = V(g, 2), b = B(y, !0);
			F(i), H((e, n, a, o, s, d) => {
				Y(i, "id", "pw-item-" + U(t).id), q(c, U(t).name), q(l, e), Co(u, U(r).percent), Y(u, "aria-label", n), q(f, a), Y(y, "href", o), Y(y, "aria-label", s), q(b, d);
			}, [
				() => U(t).detail || n()("暂无项目描述", "No project description"),
				() => n()(`${U(t).name}完成度`, `Progress for ${U(t).name}`),
				() => U(p).format(U(r).percent / 100),
				() => "#tasks?project=" + encodeURIComponent(U(t).id),
				() => n()(`查看${U(t).name}的任务`, `View tasks for ${U(t).name}`),
				() => n()("查看任务", "View tasks")
			]), K(e, i);
		}, (e) => {
			var t = f1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无匹配项目", "No matching projects")]), K(e, t);
		}), F(t), K(e, t);
	};
	J(te, (e) => {
		U(o) === "board" ? e(ne) : e(re, -1);
	}), F(g), H((e, t, n, r, i) => {
		Y(g, "aria-label", e), Y(v, "aria-label", t), Y(y, "aria-pressed", U(o) === "board"), q(x, n), Y(S, "aria-pressed", U(o) === "list"), q(w, r), q(ee, i);
	}, [
		() => n()("项目看板", "Project board"),
		() => n()("项目视图", "Project view"),
		() => n()("看板", "Board"),
		() => n()("列表", "List"),
		() => n()("新建项目", "New project")
	]), W("click", y, () => R(o, "board")), W("click", S, () => R(o, "list")), W("click", T, function(...e) {
		t.create?.apply(this, e);
	}), K(e, g), $e(), a();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/download.svelte
var b1 = {
	name: "download",
	size: 24,
	node: [
		["path", { d: "M12 15V3" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "m7 10 5 5 5-5" }]
	]
};
b1.node;
var x1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function S1(e, t) {
	let n = /* @__PURE__ */ Xo(t, x1);
	ls(e, Qo(() => n, { get icon() {
		return b1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle.svelte
var C1 = {
	name: "circle",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]]
};
C1.node;
var w1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function T1(e, t) {
	let n = /* @__PURE__ */ Xo(t, w1);
	ls(e, Qo(() => n, { get icon() {
		return C1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/sticky-note.svelte
var E1 = {
	name: "sticky-note",
	size: 24,
	node: [["path", { d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" }], ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5" }]]
};
E1.node;
var D1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function O1(e, t) {
	let n = /* @__PURE__ */ Xo(t, D1);
	ls(e, Qo(() => n, { get icon() {
		return E1;
	} }));
}
// src/WorkspaceRecords.svelte
var k1 = /* @__PURE__ */ G("<button type=\"button\"> </button>"), A1 = /* @__PURE__ */ G("<div><!> <strong> </strong><span> </span></div>"), j1 = /* @__PURE__ */ G("<div class=\"review-metrics\"></div>"), M1 = /* @__PURE__ */ G("<h2 class=\"records-subtitle\"> </h2>"), N1 = /* @__PURE__ */ G("<p> </p>"), P1 = /* @__PURE__ */ G("<span> </span>"), F1 = /* @__PURE__ */ G("<time> </time>"), I1 = /* @__PURE__ */ G("<button type=\"button\"><!></button>"), L1 = /* @__PURE__ */ G("<a><!></a>"), R1 = /* @__PURE__ */ G("<article class=\"record-row\" tabindex=\"-1\"><span class=\"record-icon\"><!></span> <div class=\"record-main\"><h2> </h2><!></div> <div class=\"record-meta\"><span> </span> <!> <!></div> <div class=\"record-actions\"><!> <!> <button type=\"button\"><!></button> <button type=\"button\"><!></button></div></article>"), z1 = /* @__PURE__ */ G("<button type=\"button\" class=\"ws-add\"><!> </button>"), B1 = /* @__PURE__ */ G("<div class=\"records-empty\"><p> </p> <!></div>"), V1 = /* @__PURE__ */ G("<nav class=\"records-pagination\"><span> </span><button type=\"button\"> </button><span role=\"status\"> </span><button type=\"button\"> </button></nav>"), H1 = /* @__PURE__ */ G("<section><header class=\"records-toolbar\"><div class=\"records-tabs\" role=\"group\"></div></header> <!> <!> <div class=\"records-list\"></div> <!></section>");
function U1(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = [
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
	ur(() => {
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
		return t.kind === "notes" ? O1 : t.kind === "files" ? pm : e.completed ? Yp : T1;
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
	var E = H1(), ee = z(E), te = z(ee);
	Ka(te, 20, () => U(f), (e) => e, (e, t) => {
		var n = k1(), r = B(n, !0);
		H(() => {
			Y(n, "aria-pressed", U(l) === t), q(r, U(p)[t]);
		}), W("click", n, () => w(t)), K(e, n);
	}), F(te), F(ee);
	var ne = V(ee, 2), re = (e) => {
		var t = j1();
		Ka(t, 21, () => U(y), (e) => e.tone, (e, t) => {
			var n = A1(), r = z(n), i = (e) => {
				Bp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				Yp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				Tc(e, {
					size: 22,
					"aria-hidden": "true"
				});
			};
			J(r, (e) => {
				U(t).tone === "blue" ? e(i) : U(t).tone === "green" ? e(a, 1) : e(o, -1);
			});
			var s = V(r, 2), c = B(s, !0), l = B(V(s), !0);
			F(n), H((e) => {
				no(n, 1, "review-metric metric-" + U(t).tone), q(c, e), q(l, U(t).label);
			}, [() => U(x).format(U(t).value)]), K(e, n);
		}), F(t), H((e) => Y(t, "aria-label", e), [() => n()("复盘统计", "Review statistics")]), K(e, t);
	};
	J(ne, (e) => {
		t.kind === "reviews" && e(re);
	});
	var ie = V(ne, 2), D = (e) => {
		var t = M1(), r = B(t, !0);
		H((e) => q(r, e), [() => n()("复盘列表", "Reviews")]), K(e, t);
	};
	J(ie, (e) => {
		t.kind === "reviews" && e(D);
	});
	var O = V(ie, 2);
	Ka(O, 21, () => U(v), (e) => e.id, (e, r) => {
		let i = /* @__PURE__ */ I(() => C(U(r)));
		var a = R1(), o = z(a);
		$a(z(o), () => U(i), (e, t) => {
			t(e, {
				size: 21,
				"aria-hidden": "true"
			});
		}), F(o);
		var s = V(o, 2), c = z(s), l = B(c, !0), u = V(c), d = (e) => {
			var t = N1(), n = B(t, !0);
			H((e) => q(n, e), [() => [U(r).detail, U(r).fileName === U(r).title ? void 0 : U(r).fileName].filter(Boolean).join(" · ")]), K(e, t);
		};
		J(u, (e) => {
			(U(r).detail || U(r).fileName && U(r).fileName !== U(r).title) && e(d);
		}), F(s);
		var f = V(s, 2), h = z(f), g = B(h, !0), _ = V(h, 2), v = (e) => {
			var t = P1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("无附件", "No attachment")]), K(e, t);
		};
		J(_, (e) => {
			t.kind === "files" && !U(r).hasAttachment && e(v);
		});
		var y = V(_, 2), b = (e) => {
			var t = F1(), n = B(t, !0);
			H((e) => {
				Y(t, "datetime", U(r).date), q(n, e);
			}, [() => S(U(r).date)]), K(e, t);
		};
		J(y, (e) => {
			U(r).date && e(b);
		}), F(f);
		var x = V(f, 2), w = z(x), E = (e) => {
			var t = I1(), i = z(t), a = (e) => {
				Yp(e, {
					size: 17,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				T1(e, {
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
			t.kind === "reviews" && e(E);
		});
		var ee = V(w, 2), te = (e) => {
			var t = L1();
			S1(z(t), {
				size: 17,
				"aria-hidden": "true"
			}), F(t), H((e, n, i) => {
				Y(t, "href", e), Y(t, "download", U(r).fileName || U(r).title), Y(t, "aria-label", n), Y(t, "title", i);
			}, [
				() => Ws.attachment(U(r).id),
				() => n()(`下载 ${U(r).title}`, `Download ${U(r).title}`),
				() => n()("下载", "Download")
			]), K(e, t);
		};
		J(ee, (e) => {
			t.kind === "files" && U(r).hasAttachment && e(te);
		});
		var ne = V(ee, 2);
		Jg(z(ne), {
			size: 17,
			"aria-hidden": "true"
		}), F(ne);
		var re = V(ne, 2);
		Zh(z(re), {
			size: 17,
			"aria-hidden": "true"
		}), F(re), F(x), F(a), H((e, t, n, i, o) => {
			Y(a, "id", "pw-item-" + U(r).id), q(l, U(r).title), q(g, e), Y(ne, "aria-label", t), Y(ne, "title", n), Y(re, "aria-label", i), Y(re, "title", o);
		}, [
			() => U(p)[t.kind === "files" ? m(U(r)) : t.kind === "reviews" ? U(r).completed ? "已完成" : "进行中" : U(r).shared ? "团队共享" : "仅自己"],
			() => n()(`编辑 ${U(r).title}`, `Edit ${U(r).title}`),
			() => n()("编辑", "Edit"),
			() => n()(`删除 ${U(r).title}`, `Delete ${U(r).title}`),
			() => n()("删除", "Delete")
		]), W("click", ne, () => t.edit(U(r))), W("click", re, () => t.remove(U(r))), K(e, a);
	}, (e) => {
		var r = B1(), i = z(r), a = B(i, !0), o = V(i, 2), s = (e) => {
			var r = z1(), i = z(r);
			Kc(i, {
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
	}), F(O);
	var ae = V(O, 2), oe = (e) => {
		var t = V1(), r = z(t), i = B(r, !0), a = V(r), o = B(a, !0), s = V(a), c = B(s), l = V(s), d = B(l, !0);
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
	J(ae, (e) => {
		t.kind === "files" && e(oe);
	}), F(E), H((e, n) => {
		no(E, 1, "workspace-records workspace-records-" + t.kind), Y(E, "aria-label", e), Y(te, "aria-label", n);
	}, [() => t.kind === "files" ? n()("资料归档列表", "Archived files") : t.kind === "reviews" ? n()("复盘列表", "Reviews") : n()("工作纪要列表", "Work notes"), () => n()("筛选记录", "Filter records")]), K(e, E), $e(), a();
}
oa(["click"]);
// src/WorkspacePeople.svelte
var W1 = /* @__PURE__ */ G("<button type=\"button\"> </button>"), G1 = /* @__PURE__ */ G("<li><span class=\"wp-avatar\" aria-hidden=\"true\"> </span><div class=\"wp-message-body\"><header><strong> </strong><time> </time></header><p> </p><button type=\"button\"> </button></div></li>"), K1 = /* @__PURE__ */ G("<ul class=\"wp-messages\"></ul>"), q1 = /* @__PURE__ */ G("<p class=\"wp-empty\"> </p>"), J1 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), Y1 = /* @__PURE__ */ G("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!> <form class=\"wp-composer\"><label for=\"wp-message\"> </label><textarea id=\"wp-message\" rows=\"3\" maxlength=\"2000\"></textarea><!><div><span> </span><button type=\"submit\"> </button></div></form></section>"), X1 = /* @__PURE__ */ G("<time> </time>"), Z1 = /* @__PURE__ */ G("<li><span class=\"wp-notice-mark\" aria-hidden=\"true\">•</span><div><strong> </strong><p> </p></div><!></li>"), Q1 = /* @__PURE__ */ G("<ul class=\"wp-notifications\"></ul>"), $1 = /* @__PURE__ */ G("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!></section>"), e0 = /* @__PURE__ */ G("<a> </a>"), t0 = /* @__PURE__ */ G("<li><span aria-hidden=\"true\">▤</span><div><strong> </strong><p> <!></p><p> </p></div><!></li>"), n0 = /* @__PURE__ */ G("<ul class=\"wp-files\"></ul>"), r0 = /* @__PURE__ */ G("<div class=\"wp-people\"><nav class=\"wp-tabs\"></nav> <!></div>");
function i0(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = $o(t, "messagesEnabled", 3, !0), s = /* @__PURE__ */ I(() => [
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
	]), c = /* @__PURE__ */ L("discussion"), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(void 0), f = /* @__PURE__ */ I(() => U(d) ? qs(U(d).cause, n()) : ""), p = /* @__PURE__ */ I(() => t.query.trim().toLocaleLowerCase()), m = /* @__PURE__ */ I(() => t.messages.filter((e) => !U(p) || `${e.author} ${e.text}`.toLocaleLowerCase().includes(U(p)))), h = /* @__PURE__ */ I(() => t.people.filter((e) => !U(p) || `${e.title} ${e.detail}`.toLocaleLowerCase().includes(U(p)))), g = /* @__PURE__ */ I(() => t.files.filter((e) => !U(p) || `${e.title} ${e.detail} ${e.fileName ?? ""}`.toLocaleLowerCase().includes(U(p)))), _ = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), {
		dateStyle: "medium",
		timeStyle: "short"
	})), v = /* @__PURE__ */ I(() => new Intl.DateTimeFormat(r(), { dateStyle: "medium" })), y = /* @__PURE__ */ I(() => new Intl.NumberFormat(r())), b = /^\d{4}-\d{2}-\d{2}$/;
	function x(e) {
		if (b.test(e)) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r);
		}
		let t = new Date(e);
		return Number.isNaN(t.getTime()) ? null : t;
	}
	function S(e) {
		let t = x(e);
		return t ? (b.test(e) ? U(v) : U(_)).format(t) : e;
	}
	function C(e) {
		let t = x(e.at);
		return {
			...e,
			labelTime: S(e.at),
			datetime: e.at,
			timestamp: t?.getTime() ?? 0
		};
	}
	let w = /* @__PURE__ */ I(() => [
		...t.people.map((e) => C({
			id: `person-${e.id}`,
			label: n()("成员记录", "Member record"),
			detail: `${e.title} · ${e.detail}`,
			at: e.date ?? ""
		})),
		...o() ? t.messages.map((e) => C({
			id: `message-${e.id}`,
			label: n()("讨论消息", "Discussion message"),
			detail: n()(`${e.author}：${e.text}`, `${e.author}: ${e.text}`),
			at: e.at
		})) : [],
		...t.files.map((e) => C({
			id: `file-${e.id}`,
			label: n()("文件归档", "Archived file"),
			detail: e.title,
			at: e.date ?? ""
		}))
	].filter((e) => !U(p) || `${e.label} ${e.detail}`.toLocaleLowerCase().includes(U(p))).sort((e, t) => t.timestamp - e.timestamp));
	function T(e) {
		switch (e) {
			case "文档": return n()("文档", "Documents");
			case "图片": return n()("图片", "Images");
			case "代码": return n()("代码", "Code");
			case "其他": return n()("其他", "Other");
			default: return e ?? n()("工作区记录", "Workspace record");
		}
	}
	let E = /* @__PURE__ */ I(() => U(y).format(U(h).length)), ee = /* @__PURE__ */ I(() => U(y).format(U(m).length)), te = /* @__PURE__ */ I(() => U(y).format(U(g).length));
	async function ne(e) {
		e.preventDefault();
		let n = U(l).trim();
		if (n && !U(u)) {
			R(u, !0), R(d, void 0);
			try {
				await t.send(n), U(l).trim() === n && R(l, "");
			} catch (e) {
				R(d, { cause: e }, !0);
			} finally {
				R(u, !1);
			}
		}
	}
	function re(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
		return Math.abs(t) % 360;
	}
	var ie = r0(), D = z(ie);
	Ka(D, 21, () => U(s), (e) => e.id, (e, t) => {
		var n = W1();
		let r;
		var i = B(n, !0);
		H(() => {
			Y(n, "aria-pressed", U(c) === U(t).id), r = no(n, 1, "", null, r, { active: U(c) === U(t).id }), q(i, U(t).label);
		}), W("click", n, () => R(c, U(t).id, !0)), K(e, n);
	}), F(D);
	var O = V(D, 2), ae = (e) => {
		var r = Y1(), i = z(r), a = z(i), o = B(a, !0), s = B(V(a), !0);
		F(i);
		var c = V(i, 2), d = (e) => {
			var r = K1();
			Ka(r, 21, () => U(m), (e) => e.id, (e, r) => {
				var i = G1(), a = z(i);
				let o;
				var s = B(a, !0), c = V(a), l = z(c), u = z(l), d = B(u, !0), f = V(u), p = B(f, !0);
				F(l);
				var m = V(l), h = B(m, !0), g = V(m);
				let _;
				var v = B(g);
				F(c), F(i), H((e, t, n, i, c) => {
					o = io(a, "", o, { "--wp-avatar-hue": e }), q(s, t), q(d, U(r).author), Y(f, "datetime", U(r).at), q(p, n), q(h, U(r).text), Y(g, "aria-pressed", !!U(r).liked), Y(g, "aria-label", i), _ = no(g, 1, "", null, _, { liked: U(r).liked }), q(v, `♥ ${c ?? ""}`);
				}, [
					() => re(U(r).author),
					() => U(r).author.slice(0, 1),
					() => S(U(r).at),
					() => U(r).liked ? n()("取消点赞", "Unlike") : n()("点赞", "Like"),
					() => U(r).liked ? n()("已赞", "Liked") : n()("点赞", "Like")
				]), W("click", g, () => t.toggleLike(U(r).id)), K(e, i);
			}), F(r), K(e, r);
		}, p = (e) => {
			var t = q1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("还没有讨论消息，发出第一条消息吧。", "No messages yet. Start the conversation.")]), K(e, t);
		};
		J(c, (e) => {
			U(m).length ? e(d) : e(p, -1);
		});
		var g = V(c, 2), _ = z(g), v = B(_, !0), b = V(_);
		Nr(b);
		var x = V(b), C = (e) => {
			var t = J1(), n = B(t, !0);
			H(() => q(n, U(f))), K(e, t);
		};
		J(x, (e) => {
			U(f) && e(C);
		});
		var w = V(x), T = z(w), te = B(T), ie = V(T), D = B(ie, !0);
		F(w), F(g), F(r), H((e, t, n, i, a, c, l, u, d) => {
			Y(r, "aria-label", e), q(o, t), q(s, n), q(v, i), Y(b, "placeholder", a), q(te, `${c ?? ""}/${l ?? ""}`), ie.disabled = u, q(D, d);
		}, [
			() => n()("团队讨论", "Team discussion"),
			() => n()("团队讨论", "Team discussion"),
			() => n()(`${U(E)} 位成员 · ${U(ee)} 条消息`, `${U(E)} ${U(h).length === 1 ? "member" : "members"} · ${U(ee)} ${U(m).length === 1 ? "message" : "messages"}`),
			() => n()("发送讨论消息", "Send a discussion message"),
			() => n()("写下消息…", "Write a message…"),
			() => U(y).format(U(l).length),
			() => U(y).format(2e3),
			() => U(u) || !U(l).trim(),
			() => n()("发送消息", "Send message")
		]), aa("submit", g, ne), Ao(b, () => U(l), (e) => R(l, e)), K(e, r);
	}, oe = (e) => {
		var t = $1(), r = z(t), i = z(r), a = B(i, !0), o = B(V(i), !0);
		F(r);
		var s = V(r, 2), c = (e) => {
			var t = Q1();
			Ka(t, 21, () => U(w), (e) => e.id, (e, t) => {
				var n = Z1(), r = V(z(n)), i = z(r), a = B(i, !0), o = B(V(i), !0);
				F(r);
				var s = V(r), c = (e) => {
					var n = X1(), r = B(n, !0);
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
			var t = q1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无团队动态", "No team activity yet")]), K(e, t);
		};
		J(s, (e) => {
			U(w).length ? e(c) : e(l, -1);
		}), F(t), H((e, n, r) => {
			Y(t, "aria-label", e), q(a, n), q(o, r);
		}, [
			() => n()("团队通知", "Team notifications"),
			() => n()("团队动态", "Team activity"),
			() => n()("来自本地成员、消息与文件记录", "From local member, message, and file records")
		]), K(e, t);
	}, k = (e) => {
		var t = $1(), r = z(t), i = z(r), a = B(i, !0), o = B(V(i), !0);
		F(r);
		var s = V(r, 2), c = (e) => {
			var t = n0();
			Ka(t, 21, () => U(g), (e) => e.id, (e, t) => {
				var r = t0(), i = V(z(r)), a = z(i), o = B(a, !0), s = V(a), c = z(s), l = V(c), u = (e) => {
					var n = X1(), r = B(n, !0);
					H((e) => {
						Y(n, "datetime", U(t).date), q(r, e);
					}, [() => S(U(t).date)]), K(e, n);
				}, d = (e) => {
					var t = va();
					H((e) => q(t, e), [() => n()("未记录日期", "No date recorded")]), K(e, t);
				};
				J(l, (e) => {
					U(t).date ? e(u) : e(d, -1);
				}), F(s);
				var f = B(V(s), !0);
				F(i);
				var p = V(i), m = (e) => {
					var r = e0(), i = B(r, !0);
					H((e, n) => {
						Y(r, "href", e), Y(r, "download", U(t).fileName || U(t).title), q(i, n);
					}, [() => Ws.attachment(U(t).id), () => n()("下载", "Download")]), K(e, r);
				};
				J(p, (e) => {
					U(t).hasAttachment && e(m);
				}), F(r), H((e) => {
					q(o, U(t).title), q(c, `${e ?? ""} · `), q(f, U(t).detail);
				}, [() => U(t).fileName ?? T(U(t).category)]), K(e, r);
			}), F(t), K(e, t);
		}, l = (e) => {
			var t = q1(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("暂无匹配文件", "No matching files")]), K(e, t);
		};
		J(s, (e) => {
			U(g).length ? e(c) : e(l, -1);
		}), F(t), H((e, n, r) => {
			Y(t, "aria-label", e), q(a, n), q(o, r);
		}, [
			() => n()("团队文件", "Team files"),
			() => n()("共享文件", "Shared files"),
			() => n()(`${U(te)} 份`, `${U(te)} ${U(g).length === 1 ? "file" : "files"}`)
		]), K(e, t);
	};
	J(O, (e) => {
		U(c) === "discussion" ? e(ae) : U(c) === "notifications" ? e(oe, 1) : e(k, -1);
	}), F(ie), H((e) => Y(D, "aria-label", e), [() => n()("团队协同分区", "Team collaboration sections")]), K(e, ie), $e(), a();
}
oa(["click"]);
// src/WorkspaceSettings.svelte
var a0 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), o0 = /* @__PURE__ */ G("<p role=\"status\"> </p>"), s0 = /* @__PURE__ */ G("<div class=\"wp-settings\"><section class=\"wp-settings-group\" aria-labelledby=\"wp-general-title\"><header><h2 id=\"wp-general-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input maxlength=\"40\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <div class=\"wp-setting-row\"><span><strong> </strong></span><!></div></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-notification-title\"><header><h2 id=\"wp-notification-title\"> </h2><p> </p></header> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-advanced-title\"><header><h2 id=\"wp-advanced-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><button type=\"button\" class=\"wp-secondary-action\"> </button></div> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><button type=\"button\" class=\"wp-secondary-action\"> </button></div></section> <section class=\"wp-settings-group wp-about\" aria-labelledby=\"wp-about-title\"><header><h2 id=\"wp-about-title\"> </h2><p> </p></header> <p> </p></section> <!> <!> <footer class=\"wp-settings-footer\"><span aria-live=\"polite\"> </span><button type=\"button\"> </button></footer></div>");
function c0(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ L(ln(Vi(() => t.data.name))), o = /* @__PURE__ */ L(ln(Vi(() => t.data.compact))), s = ln(Vi(() => ({
		tasks: t.data.notifications?.tasks ?? !0,
		messages: t.data.notifications?.messages ?? !0,
		email: t.data.notifications?.email ?? !1
	}))), c = /* @__PURE__ */ L(ln(Vi(() => t.data.startInCalendar ?? !1))), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(void 0), f = /* @__PURE__ */ L(!1);
	function p(e) {
		return JSON.stringify(e);
	}
	let m = /* @__PURE__ */ I(() => U(a).trim()), h = /* @__PURE__ */ I(() => ({
		name: U(m),
		compact: U(o),
		notifications: { ...s },
		startInCalendar: U(c)
	})), g = /* @__PURE__ */ L(ln(p(Vi(() => U(h))))), _ = /* @__PURE__ */ I(() => p(U(h)) === U(g) ? U(l) ? "saved" : "unchanged" : "dirty");
	async function v() {
		if (U(u) || U(_) !== "dirty") return;
		let e = {
			...U(h),
			notifications: { ...U(h).notifications }
		};
		R(u, !0), R(d, void 0);
		try {
			await t.save(e), R(g, p(e), !0), R(l, !0);
		} catch (e) {
			R(d, (t) => qs(e, t));
		} finally {
			R(u, !1);
		}
	}
	async function y() {
		if (!U(u)) {
			R(u, !0), R(d, void 0), R(f, !1);
			try {
				let e = zm();
				if (!e) {
					R(f, !0);
					return;
				}
				let r = await Ws.me(), i = `${e.tasks.length} ${n()("项任务", "tasks")}, ${e.projects.length} ${n()("个项目", "projects")}, ${e.schedule.length} ${n()("项日程", "events")}, ${e.files.length + e.reviews.length + e.notes.length + e.people.length} ${n()("条记录", "records")}, ${e.messages?.length ?? 0} ${n()("条讨论", "messages")} ${n()("及工作台设置", "and workbench settings")}`;
				window.confirm(n()(`导入到 ${r.email}？\n导入范围：${i}。原浏览器数据不会删除。`, `Import into ${r.email}?\nScope: ${i}. The original browser data will be kept.`)) && await t.importWorkspace(e);
			} catch (e) {
				R(d, e instanceof SyntaxError ? (e) => e("浏览器中的旧版工作台数据格式无效。", "The legacy workbench data in this browser is invalid.") : (t) => qs(e, t), !0);
			} finally {
				R(u, !1);
			}
		}
	}
	function b() {
		try {
			localStorage.removeItem("portico.ssr-svelte.appearance"), window.dispatchEvent(new StorageEvent("storage", { key: "portico.ssr-svelte.appearance" }));
		} catch (e) {
			R(d, (t) => qs(e, t));
		}
	}
	var x = s0(), S = z(x), C = z(S), w = z(C), T = B(w, !0), E = B(V(w), !0);
	F(C);
	var ee = V(C, 2), te = z(ee), ne = z(te), re = B(ne, !0), ie = B(V(ne), !0);
	F(te), Pp(V(te), {}), F(ee);
	var D = V(ee, 2), O = z(D), ae = z(O), oe = B(ae, !0), k = B(V(ae), !0);
	F(O);
	var se = V(O);
	So(se), F(D);
	var ce = V(D, 2), le = z(ce), ue = z(le), A = B(ue, !0), j = B(V(ue), !0);
	F(le);
	var de = V(le);
	So(de), F(ce);
	var fe = V(ce, 2), M = z(fe), pe = z(M), me = B(pe, !0), he = B(V(pe), !0);
	F(M);
	var ge = V(M);
	So(ge), F(fe);
	var N = V(fe, 2), _e = z(N), P = B(z(_e), !0);
	F(_e), Bs(V(_e), {}), F(N), F(S);
	var ve = V(S, 2), ye = z(ve), be = z(ye), xe = B(be, !0), Se = B(V(be), !0);
	F(ye);
	var Ce = V(ye, 2), we = z(Ce), Te = z(we), Ee = B(Te, !0), De = B(V(Te), !0);
	F(we);
	var Oe = V(we);
	So(Oe), F(Ce);
	var ke = V(Ce, 2), Ae = z(ke), je = z(Ae), Me = B(je, !0), Ne = B(V(je), !0);
	F(Ae);
	var Pe = V(Ae);
	So(Pe), F(ke);
	var Fe = V(ke, 2), Ie = z(Fe), Le = z(Ie), Re = B(Le, !0), ze = B(V(Le), !0);
	F(Ie);
	var Be = V(Ie);
	So(Be), F(Fe), F(ve);
	var Ve = V(ve, 2), He = z(Ve), Ue = z(He), We = B(Ue, !0), Ge = B(V(Ue), !0);
	F(He);
	var Ke = V(He, 2), qe = z(Ke), Je = z(qe), Ye = B(Je, !0), Xe = B(V(Je), !0);
	F(qe);
	var Ze = V(qe), et = B(Ze, !0);
	F(Ke);
	var tt = V(Ke, 2), nt = z(tt), rt = z(nt), it = B(rt, !0), at = B(V(rt), !0);
	F(nt);
	var ot = V(nt), st = B(ot, !0);
	F(tt), F(Ve);
	var ct = V(Ve, 2), lt = z(ct), ut = z(lt), dt = B(ut, !0), ft = B(V(ut), !0);
	F(lt);
	var pt = B(V(lt, 2), !0);
	F(ct);
	var mt = V(ct, 2), ht = (e) => {
		var t = a0(), r = B(t, !0);
		H((e) => q(r, e), [() => U(d)(n())]), K(e, t);
	};
	J(mt, (e) => {
		U(d) && e(ht);
	});
	var gt = V(mt, 2), _t = (e) => {
		var t = o0(), r = B(t, !0);
		H((e) => q(r, e), [() => n()("此浏览器没有旧版工作台数据。", "No legacy workbench data was found in this browser.")]), K(e, t);
	};
	J(gt, (e) => {
		U(f) && e(_t);
	});
	var vt = V(gt, 2), yt = z(vt), bt = B(yt, !0), xt = V(yt), St = B(xt, !0);
	F(vt), F(x), H((e, t, n, r, i, a, o, s, c, l, d, f, p, m, h, g, v, y, b, x, S, C, w, ee, te, ne, D, O, ae, ce, le, ue, de, fe) => {
		q(T, e), q(E, t), q(re, n), q(ie, r), q(oe, i), q(k, a), Y(se, "aria-label", o), Y(se, "placeholder", s), q(A, c), q(j, l), q(me, d), q(he, f), q(P, p), q(xe, m), q(Se, h), q(Ee, g), q(De, v), q(Me, y), q(Ne, b), q(Re, x), q(ze, S), q(We, C), q(Ge, w), q(Ye, ee), q(Xe, te), q(et, ne), q(it, D), q(at, O), ot.disabled = U(u), q(st, ae), q(dt, ce), q(ft, le), q(pt, ue), q(bt, de), xt.disabled = U(u) || U(_) !== "dirty", q(St, fe);
	}, [
		() => n()("通用设置", "General settings"),
		() => n()("管理工作台显示和启动方式", "Configure your workbench"),
		() => n()("界面主题", "Appearance"),
		() => n()("配色和明暗模式会保存在此浏览器", "Theme and display mode are saved in this browser"),
		() => n()("工作台名称", "Workbench name"),
		() => n()("显示在个人工作台中", "Shown in your workbench"),
		() => n()("工作台名称", "Workbench name"),
		() => n()("工作伙伴", "Work partner"),
		() => n()("紧凑布局", "Compact layout"),
		() => n()("减少列表间距，一屏显示更多内容", "Reduce spacing to show more items"),
		() => n()("启动时打开日历", "Open calendar on start"),
		() => n()("关闭时进入今日工作台", "Otherwise open Today"),
		() => n()("界面语言", "Interface language"),
		() => n()("通知设置", "Notifications"),
		() => n()("仅影响工作台内提示，不会发送邮件或系统通知", "Affects in-workbench notices only; no emails or system notifications are sent"),
		() => n()("任务截止提醒", "Task reminders"),
		() => n()("显示工作台到期列表和任务定时提示；不影响已导入的系统日历", "Show due tasks and timed reminders; imported calendar events are unaffected"),
		() => n()("团队消息", "Team messages"),
		() => n()("在团队协同的通知页显示讨论动态", "Show discussions in Team activity"),
		() => n()("邮件通知", "Email notifications"),
		() => n()("当前版本只保存偏好，不发送邮件", "Preference only; email delivery is not available"),
		() => n()("高级设置", "Advanced"),
		() => n()("管理此浏览器保存的外观偏好", "Manage appearance preferences saved in this browser"),
		() => n()("外观缓存", "Appearance cache"),
		() => n()("重置配色和深色模式；不会删除工作记录", "Reset theme and dark mode; work records are kept"),
		() => n()("重置外观", "Reset appearance"),
		() => n()("旧版工作台数据", "Legacy workbench data"),
		() => n()("将此浏览器保留的旧记录导入当前账号", "Import old browser data into this account"),
		() => n()("导入旧版数据", "Import legacy data"),
		() => n()("关于工作台", "About"),
		() => n()("个人工作台 · 本地工作管理工具", "Personal workbench · Work management"),
		() => n()("任务、项目、日程和业务记录按账号保存在服务端。语言与外观偏好保存在此浏览器。", "Tasks, projects, events, and records are stored per account on the server. Language and appearance preferences are stored in this browser."),
		() => U(_) === "saved" ? n()("设置已保存", "Settings saved") : U(_) === "dirty" ? n()("有未保存的更改", "Unsaved changes") : n()("设置未更改", "No changes"),
		() => n()("保存设置", "Save settings")
	]), Ao(se, () => U(a), (e) => R(a, e)), jo(de, () => U(o), (e) => R(o, e)), jo(ge, () => U(c), (e) => R(c, e)), jo(Oe, () => s.tasks, (e) => s.tasks = e), jo(Pe, () => s.messages, (e) => s.messages = e), jo(Be, () => s.email, (e) => s.email = e), W("click", Ze, b), W("click", ot, y), W("click", xt, v), K(e, x), $e(), i();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/log-out.svelte
var l0 = {
	name: "log-out",
	size: 24,
	node: [
		["path", { d: "m16 17 5-5-5-5" }],
		["path", { d: "M21 12H9" }],
		["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }]
	]
};
l0.node;
var u0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function d0(e, t) {
	let n = /* @__PURE__ */ Xo(t, u0);
	ls(e, Qo(() => n, { get icon() {
		return l0;
	} }));
}
// src/PersonalWorkbench.svelte
var f0 = /* @__PURE__ */ G("<a><!><span> </span></a>"), p0 = /* @__PURE__ */ G("<sup> </sup>"), m0 = /* @__PURE__ */ G("<li><button type=\"button\"><strong> </strong><small> </small></button> <button type=\"button\"> </button></li>"), h0 = /* @__PURE__ */ G("<h3> </h3> <ul></ul>", 1), g0 = /* @__PURE__ */ G("<button type=\"button\"> </button>"), _0 = /* @__PURE__ */ G("<h3> </h3> <!>", 1), v0 = /* @__PURE__ */ G("<p> </p>"), y0 = /* @__PURE__ */ G("<button type=\"button\" class=\"tl-bell\" popovertarget=\"pw-reminders\"><!><!></button> <div id=\"pw-reminders\" popover=\"\" class=\"tl-popover pw-reminder-list\"><h2> </h2> <!> <!> <!></div>", 1), b0 = /* @__PURE__ */ G("<button type=\"button\" class=\"pw-search-clear\"> </button>"), x0 = /* @__PURE__ */ G("<!> ", 1), S0 = /* @__PURE__ */ G("<div class=\"pw-search\"><!><input type=\"search\"/><!></div> <!> <!> <!>", 1), C0 = /* @__PURE__ */ G("<li><button><strong> </strong><small> </small></button></li>"), w0 = /* @__PURE__ */ G("<li class=\"pw-empty\"> </li>"), T0 = /* @__PURE__ */ G("<section class=\"pw-card pw-search-results\"><ul class=\"pw-records\"></ul></section>"), E0 = /* @__PURE__ */ G("<p class=\"pw-muted\" role=\"status\"> </p>"), D0 = /* @__PURE__ */ G("<h1 class=\"sr-only\" tabindex=\"-1\"> </h1>"), O0 = /* @__PURE__ */ G("<p class=\"ws-form-error\" role=\"alert\"> </p>"), k0 = /* @__PURE__ */ G("<aside aria-labelledby=\"pw-reminder-title\"><div class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <div><h2 id=\"pw-reminder-title\"> </h2> <p><strong> </strong><span> </span></p></div></div> <div class=\"pw-reminder-actions\"><!> <!> <!></div></aside>"), A0 = /* @__PURE__ */ G("<label class=\"tl-search\"><!><input type=\"search\"/></label> <button type=\"button\" class=\"tl-profile\" popovertarget=\"ws-appearance\"><!></button> <div id=\"ws-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1), j0 = /* @__PURE__ */ G("<button class=\"ws-add\" type=\"button\"><!> </button>"), M0 = /* @__PURE__ */ G("<section class=\"ws-panel\" aria-labelledby=\"pw-workspace-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-workspace-title\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!> <!> <!></div></header> <!></section>"), N0 = /* @__PURE__ */ G("<label> <input name=\"date\" type=\"date\" required=\"\"/></label> <label> <input name=\"time\" type=\"time\" required=\"\"/></label> <label> <input name=\"endTime\" type=\"time\"/></label> <label> <input name=\"location\" maxlength=\"80\"/></label> <label> <select name=\"scope\"><option> </option><option> </option><option> </option></select></label>", 1), P0 = /* @__PURE__ */ G("<label> <input name=\"date\" type=\"date\"/></label>"), F0 = /* @__PURE__ */ G("<option> </option>"), I0 = /* @__PURE__ */ G("<label> <select name=\"category\"></select></label> <label> <input name=\"file\" type=\"file\"/></label>", 1), L0 = /* @__PURE__ */ G("<label> <select name=\"category\"></select></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"completed\"/> </label>", 1), R0 = /* @__PURE__ */ G("<label class=\"pw-check\"><input type=\"checkbox\" name=\"shared\"/> </label>"), z0 = /* @__PURE__ */ G("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label> <!> <!>", 1), B0 = /* @__PURE__ */ G("<form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <!> <div class=\"pw-actions\"><!><!></div></form>"), V0 = /* @__PURE__ */ G("<!> <div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!> </a> <div class=\"pw-mobile-actions\"><button class=\"pw-menu\" type=\"button\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> </button></div> <nav class=\"pw-nav pw-nav-desktop\"><!></nav> <div class=\"pw-account-actions\"><!> <button class=\"pw-signout\" type=\"button\"><!> </button></div> <svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg></aside> <main class=\"pw-main\"><!> <!> <!> <p class=\"sr-only\" role=\"status\"> </p> <!> <!></main></div> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\"> </h2><button type=\"button\"> </button></div> <nav class=\"pw-nav\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><!></dialog>", 1);
function H0(e, t) {
	Qe(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = (e) => {
		var t = ya();
		Ka(Sn(t), 17, () => U(l), (e) => e.id, (e, t) => {
			var n = f0(), r = z(n);
			$a(r, () => U(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = B(V(r), !0);
			F(n), H(() => {
				Y(n, "href", "#" + U(t).id), Y(n, "aria-current", U(T) === U(t).id ? "location" : void 0), q(i, U(t).name);
			}), W("click", n, (e) => Le(e, U(t).id)), K(e, n);
		}), K(e, t);
	}, o = (e) => {
		let t = /* @__PURE__ */ I(() => U(P).length + U(ve).length);
		var r = y0(), i = Sn(r), a = z(i);
		sc(a, {
			size: 23,
			"aria-hidden": "true"
		});
		var o = V(a), s = (e) => {
			var n = p0(), r = B(n, !0);
			H(() => q(r, U(t))), K(e, n);
		};
		J(o, (e) => {
			U(t) && e(s);
		}), F(i);
		var c = V(i, 2), l = z(c), u = B(l, !0), d = V(l, 2), f = (e) => {
			var t = h0(), r = Sn(t), i = B(r, !0), a = V(r, 2);
			Ka(a, 21, () => U(P), (e) => e.id, (e, t) => {
				var r = m0(), i = z(r), a = z(i), o = B(a, !0), s = B(V(a), !0);
				F(i);
				var c = V(i, 2), l = B(c, !0);
				F(r), H((e, n, r) => {
					q(o, U(t).title), q(s, e), c.disabled = !!U(Se), Y(c, "aria-label", n), q(l, r);
				}, [
					() => uh(U(t), U(b), n()),
					() => n()("确认提醒：", "Acknowledge: ") + U(t).title,
					() => n()("知道了", "Got it")
				]), W("click", i, () => Ne(U(t))), W("click", c, () => Me(U(t))), K(e, r);
			}), F(a), H((e) => q(i, e), [() => n()("待确认提醒", "Unacknowledged reminders")]), K(e, t);
		};
		J(d, (e) => {
			U(P).length && e(f);
		});
		var p = V(d, 2), m = (e) => {
			var t = _0(), r = Sn(t), i = B(r, !0);
			Ka(V(r, 2), 17, () => U(ve), (e) => e.id, (e, t) => {
				var n = g0(), r = B(n, !0);
				H(() => q(r, U(t).title)), W("click", n, () => Ne(U(t))), K(e, n);
			}), H((e) => q(i, e), [() => n()("按日期到期", "Due by date")]), K(e, t);
		};
		J(p, (e) => {
			U(ve).length && e(m);
		});
		var h = V(p, 2), g = (e) => {
			var t = v0(), r = B(t, !0);
			H((e) => q(r, e), [() => U(_e) ? n()("没有待处理的提醒", "No pending reminders") : n()("任务提醒已关闭", "Task reminders are off")]), K(e, t);
		};
		J(h, (e) => {
			U(t) || e(g);
		}), F(c), Fo(c, (e) => ye = e, () => ye), H((e, t) => {
			Y(i, "aria-label", e), q(u, t);
		}, [() => n()(`任务提醒 ${U(t)} 项`, `Task reminders: ${U(t)}`), () => n()("任务提醒", "Task reminders")]), K(e, r);
	}, s = (e, t = f) => {
		var r = S0(), i = Sn(r), a = z(i);
		Bc(a, {
			size: 17,
			"aria-hidden": "true"
		});
		var s = V(a);
		So(s);
		var c = V(s), l = (e) => {
			var t = b0(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("清除", "Clear")]), W("click", t, () => {
				R(se, ""), document.querySelector(".pw-board-actions input")?.focus();
			}), K(e, t);
		};
		J(c, (e) => {
			U(se) && e(l);
		}), F(i);
		var d = V(i, 2);
		o(d);
		var p = V(d, 2);
		Pp(p, {});
		var m = V(p, 2), h = (e) => {
			Ap(e, {
				onclick: () => Re("tasks"),
				children: (e, t) => {
					var n = x0(), r = Sn(n);
					Kc(r, {
						size: 16,
						"aria-hidden": "true"
					});
					var i = V(r, 1, !0);
					H(() => q(i, U(u).tasks)), K(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		J(m, (e) => {
			t() && e(h);
		}), H((e, t) => {
			Y(s, "aria-label", e), Y(s, "placeholder", t);
		}, [() => n()("搜索工作台", "Search workbench"), () => n()("搜索工作台…", "Search workbench…")]), Ao(s, () => U(se), (e) => R(se, e)), K(e, r);
	}, c = (e) => {
		var t = T0(), r = z(t);
		Ka(r, 21, () => U(le), (e) => e.panel + e.id, (e, t) => {
			var n = C0(), r = z(n), i = z(r), a = B(i, !0), o = B(V(i));
			F(r), F(n), H((e) => {
				q(a, U(t).label), q(o, `${e ?? ""} · ${U(t).detail ?? ""}`);
			}, [() => U(l).find((e) => e.id === U(t).panel)?.name]), W("click", r, () => Ie(U(t).panel, { itemId: U(t).id })), K(e, n);
		}, (e) => {
			var t = w0(), r = B(t, !0);
			H((e) => q(r, e), [() => n()("没有找到匹配项目。", "No matching items.")]), K(e, t);
		}), F(r), F(t), H((e) => Y(t, "aria-label", e), [() => n()("搜索结果", "Search results")]), K(e, t);
	}, l = /* @__PURE__ */ I(() => [
		{
			id: "today",
			name: n()("今日工作台", "Today"),
			icon: uc
		},
		{
			id: "tasks",
			name: n()("任务清单", "Task list"),
			icon: pc
		},
		{
			id: "board",
			name: n()("任务看板", "Task board"),
			icon: gc
		},
		{
			id: "calendar",
			name: n()("日历视图", "Calendar"),
			icon: Tc
		},
		{
			id: "projects",
			name: n()("项目看板", "Projects"),
			icon: yc
		},
		{
			id: "files",
			name: n()("资料归档", "Files"),
			icon: Sc
		},
		{
			id: "schedule",
			name: n()("日程安排", "Schedule"),
			icon: Tc
		},
		{
			id: "reviews",
			name: n()("复盘中心", "Reviews"),
			icon: Oc
		},
		{
			id: "notes",
			name: n()("工作纪要", "Notes"),
			icon: jc
		},
		{
			id: "people",
			name: n()("团队协同", "Team"),
			icon: Pc
		},
		{
			id: "settings",
			name: n()("系统设置", "Settings"),
			icon: Lc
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
		files: n()("分类或来源", "Category or source"),
		reviews: n()("结论与后续行动", "Findings and next steps"),
		notes: n()("要点与待跟进事项", "Key points and follow-ups"),
		people: n()("角色和职责", "Role and responsibilities")
	})), p = /* @__PURE__ */ I(() => ({
		calendar: n()("查看日程安排，规划工作时间", "See upcoming events and plan your time"),
		projects: n()("可视化管理项目进度", "Track project progress"),
		files: n()("统一管理项目资料与文档", "Organize project files and documents"),
		schedule: n()("管理工作日程，合理安排时间", "Manage your work schedule"),
		reviews: n()("总结经验，持续改进", "Capture lessons and next steps"),
		notes: n()("记录会议要点，沉淀知识", "Keep meeting notes and decisions"),
		people: n()("高效协作，共同前进", "Organize team records and discussions"),
		settings: n()("个性化配置，提升效率", "Set up your workbench")
	}));
	function m() {
		let e = location.hash.split("?")[0];
		return U(l).find((t) => "#" + t.id === e)?.id ?? (e === "#mine" ? "tasks" : !e && U(w).startInCalendar ? "calendar" : "today");
	}
	let h = "#tasks?status=pending";
	function g() {
		let e = new URLSearchParams(location.hash.split("?")[1]).get("scope");
		return e === "due" || e === "urgent" || e === "done" ? e : "";
	}
	let v = /* @__PURE__ */ L(ln(Lm())), y = /* @__PURE__ */ L(480), b = /* @__PURE__ */ L(0), x = 0, S = 0, C = /* @__PURE__ */ L(ln(g())), w = /* @__PURE__ */ L(ln({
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
	})), T = /* @__PURE__ */ L(ln(m())), E = /* @__PURE__ */ L(ln(new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "")), ee = /* @__PURE__ */ L(void 0), te = /* @__PURE__ */ L(ln(location.hash === h ? "pending" : "")), ne = /* @__PURE__ */ L(ln(location.hash === "#board?view=status" ? "status" : "matrix")), re = /* @__PURE__ */ I(() => U(l).find((e) => e.id === U(T))), ie = /* @__PURE__ */ I(() => U(T) in U(p) ? U(T) : null), D = /* @__PURE__ */ I(() => U(T) === "today" || U(T) === "board" || U(T) === "tasks" ? "tasks" : U(T) === "calendar" ? "schedule" : U(T) in U(u) ? U(T) : null), O = /* @__PURE__ */ L(void 0), ae, oe, k = /* @__PURE__ */ L(!1), se = /* @__PURE__ */ L(""), ce = /* @__PURE__ */ I(() => U(se).trim().toLowerCase()), le = /* @__PURE__ */ I(() => U(ce) ? [
		...U(w).tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: ks(n(), e.status)
		})),
		...U(w).projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...U(w).schedule.map((e) => ({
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
		].flatMap((e) => U(w)[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(U(ce))) : []), ue, A, j, de = /* @__PURE__ */ L(void 0), fe = /* @__PURE__ */ L(void 0), M = /* @__PURE__ */ L(0), pe = /* @__PURE__ */ L("projects"), me = /* @__PURE__ */ L(0), he = /* @__PURE__ */ L(void 0), ge = /* @__PURE__ */ L(void 0), N = /* @__PURE__ */ L(!1), _e = /* @__PURE__ */ I(() => U(w).notifications?.tasks !== !1), P = /* @__PURE__ */ I(() => U(_e) ? ch(U(w).tasks, U(b)) : []), ve = /* @__PURE__ */ I(() => U(_e) ? U(w).tasks.filter((e) => e.status !== "已完成" && !e.dueTime && e.dueDate && e.dueDate <= U(v)) : []), ye, xe = /* @__PURE__ */ I(() => U(P).find((e) => sh(e, U(b))) ?? U(P)[0]), Se = /* @__PURE__ */ L(void 0), Ce = /* @__PURE__ */ L(void 0), we = /* @__PURE__ */ L(!0), Te = /* @__PURE__ */ L(!1), Ee = /* @__PURE__ */ L(void 0);
	async function De() {
		if (!U(Te)) {
			R(Te, !0), R(Ee, void 0);
			try {
				await Ws.logout(), location.replace("/login");
			} catch (e) {
				R(Ee, e, !0), R(Te, !1);
			}
		}
	}
	let Oe = /* @__PURE__ */ L(0);
	function ke(e) {
		R(w, e.workspace, !0), R(v, e.today, !0), R(y, e.utcOffsetMinutes, !0), x = e.serverTime, S = Date.now(), R(b, x, !0), an(Oe);
	}
	async function Ae() {
		R(we, !0);
		try {
			return ke(await Ws.workspace()), !0;
		} catch (e) {
			return R(Ce, (t) => qs(e, t)), e?.status === 401 && (location.href = "/login"), !1;
		} finally {
			R(we, !1);
		}
	}
	Ae().then((e) => {
		e && !location.hash && R(T, m(), !0);
	});
	function je() {
		x && (R(b, x + Math.floor((Date.now() - S) / 1e3)), R(v, (/* @__PURE__ */ new Date((U(b) + U(y) * 60) * 1e3)).toISOString().slice(0, 10), !0));
	}
	async function Me(e) {
		if (U(Se) || e.reminderAt == null || e.reminderVersion == null) return;
		let t = lh(e);
		R(Se, t, !0);
		try {
			await Ws.acknowledgeReminder(e.id, e.reminderVersion, e.reminderAt);
			let n = U(w).tasks.find((e) => lh(e) === t);
			n && (n.reminderAcknowledged = !0);
		} catch (e) {
			R(Ce, (t) => qs(e, t));
		} finally {
			R(Se, void 0);
		}
	}
	async function Ne(e) {
		ye?.matches(":popover-open") && ye.hidePopover(), await Ie("tasks", { itemId: e.id }), await Re("tasks", void 0, e);
	}
	ur(() => {
		let e = window.setInterval(je, 2e3);
		return () => window.clearInterval(e);
	});
	function Pe() {
		ae.open && !oe.getClientRects().length && (ae.close(), U(O)?.focus());
	}
	function Fe() {
		R(T, m(), !0), R(te, location.hash === h ? "pending" : "", !0), R(C, g(), !0), R(E, U(T) === "tasks" ? new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "" : "", !0), R(ne, location.hash === "#board?view=status" ? "status" : "matrix", !0), ae.open && ae.close(), R(se, ""), R(Ce, void 0);
	}
	async function Ie(e, { create: t = !1, itemId: n, pending: r = !1, scope: i = "" } = {}) {
		let a = r ? h : i ? `#${e}?scope=${i}` : "#" + e;
		a !== location.hash && (e !== "today" || location.hash || U(w).startInCalendar) && history.pushState(null, "", a), Fe(), await Ii(), n && U(ee) && e === "tasks" ? await U(ee).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? U(O))?.focus(), t && U(D) && await Re(U(D)));
	}
	function Le(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), Ie(t));
	}
	async function Re(e, t, n, r, i) {
		if (e === "tasks") {
			j = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, R(de, t, !0), R(fe, n, !0), an(M), await Ii(), A.showModal(), A.querySelector("input[name=title]")?.focus();
			return;
		}
		R(pe, e, !0), R(he, r, !0), R(ge, void 0), an(me), await Ii();
		let a = ue.querySelector("input[name=date]");
		a && (a.value = i ?? (e === "schedule" ? U(v) : "")), ue.showModal();
	}
	async function ze(e) {
		if (e.preventDefault(), U(N)) return;
		let t = e.currentTarget, n = new FormData(t), r = (e) => String(n.get(e) ?? "").trim(), i = U(pe), a = U(he), o = n.get("file"), s = r("title") || (i === "files" && o instanceof File ? o.name : ""), c = r("detail");
		if (!s) R(ge, (e) => e("请输入名称或选择文件。", "Enter a name or choose a file."));
		else {
			R(N, !0), R(ge, void 0);
			try {
				if (i === "projects") {
					let e = await Ws.createProject({
						name: s,
						detail: c,
						dueDate: r("date") || void 0
					});
					U(w).projects = [...U(w).projects, e];
				} else if (i === "schedule") {
					let e = r("time"), t = r("endTime");
					if (t && t <= e) {
						R(ge, (e) => e("结束时间必须晚于开始时间。", "End time must be after start time."));
						return;
					}
					let n = r("scope"), i = await Ws.createAppointment({
						date: r("date"),
						time: e,
						endTime: t || void 0,
						title: s,
						location: r("location") || void 0,
						scope: n === "team" || n === "shared" ? n : "mine"
					});
					U(w).schedule = [...U(w).schedule, i].sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time));
				} else {
					let e;
					if (o instanceof File && o.name) {
						if (o.size > 524288) {
							R(ge, (e) => e("附件不能超过 512 KB。", "Attachments cannot exceed 512 KiB."));
							return;
						}
						e = await new Promise((e, t) => {
							let n = new FileReader();
							n.onload = () => e(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(o);
						});
					}
					let t = {
						kind: i,
						title: s,
						detail: c,
						date: a?.date ?? U(v)
					};
					i === "notes" && (t.shared = n.has("shared")), i === "reviews" && (t.completed = n.has("completed"), t.category = r("category")), i === "files" && (t.category = r("category"), e !== void 0 && (t.attachmentBase64 = e, t.fileName = o instanceof File ? o.name : void 0));
					let l = a ? await Ws.updateEntry(a.id, t) : await Ws.createEntry(t);
					U(w)[i] = a ? U(w)[i].map((e) => e.id === a.id ? l : e) : [...U(w)[i], l];
				}
				ue.close(), R(Ce, (e) => e(`已保存：${s}`, `Saved: ${s}`));
			} catch (e) {
				R(ge, (t) => qs(e, t));
			} finally {
				R(N, !1);
			}
		}
	}
	async function Be(e, t) {
		if (window.confirm(n()(`删除「${t.title}」？此操作无法撤销。`, `Delete “${t.title}”? This cannot be undone.`))) try {
			await Ws.deleteEntry(t.id), U(w)[e] = U(w)[e].filter((e) => e.id !== t.id), R(Ce, (e) => e(`已移除：${t.title}`, `Removed: ${t.title}`));
		} catch (e) {
			R(Ce, (t) => qs(e, t));
		}
	}
	async function Ve(e) {
		let t = await Ws.message(e);
		U(w).messages = [...U(w).messages ?? [], t];
	}
	async function He(e) {
		let t = U(w).messages?.find((t) => t.id === e);
		if (t) try {
			let n = await Ws.like(e, !t.liked);
			U(w).messages = U(w).messages?.map((t) => t.id === e ? n : t);
		} catch (e) {
			R(Ce, (t) => qs(e, t));
		}
	}
	async function Ue(e) {
		Object.assign(U(w), await Ws.saveSettings(e));
	}
	async function We(e) {
		ke(await Ws.importWorkspace(e)), R(Ce, (e) => e("旧版数据已导入，浏览器原数据仍保留。", "Legacy data imported. The original browser data was kept."));
	}
	async function Ge(e, t) {
		try {
			let n = await Ws.updateEntry(t.id, { completed: t.completed });
			U(w)[e] = U(w)[e].map((e) => e.id === n.id ? n : e);
		} catch (e) {
			R(Ce, (t) => qs(e, t));
		}
	}
	async function Ke(e) {
		let t = U(fe)?.id, n = t ? await Ws.updateTask(t, {
			...e,
			dueDate: e.dueDate ?? null,
			dueTime: e.dueTime ?? null,
			description: e.description ?? "",
			tags: e.tags ?? [],
			subtasks: e.subtasks ?? []
		}) : await Ws.createTask({
			...e,
			status: U(de)?.status
		});
		U(w).tasks = t ? U(w).tasks.map((e) => e.id === t ? n : e) : [...U(w).tasks, n], A.close(), R(Ce, (t) => t(`已保存：${e.title}`, `Saved: ${e.title}`));
	}
	async function qe(e, t) {
		if (!U(w).tasks.find((t) => t.id === e)) return;
		let n = { ...t };
		Object.hasOwn(t, "dueDate") && (n.dueDate = t.dueDate ?? null), Object.hasOwn(t, "dueTime") && (n.dueTime = t.dueTime ?? null);
		try {
			let t = await Ws.updateTask(e, n);
			U(w).tasks = U(w).tasks.map((n) => n.id === e ? t : n);
		} catch (e) {
			R(Ce, (t) => qs(e, t));
		}
	}
	async function Je(e, t) {
		let n = U(w).tasks.find((t) => t.id === e);
		if (n && n.status !== t) try {
			let n = await Ws.updateTask(e, { status: t });
			U(w).tasks = U(w).tasks.map((t) => t.id === e ? n : t);
		} catch (e) {
			R(Ce, (t) => qs(e, t));
		}
	}
	async function Ye(e, t) {
		try {
			let n = await Ws.batchStatus(e, t);
			U(w).tasks = U(w).tasks.map((e) => n.find((t) => t.id === e.id) ?? e);
		} catch (e) {
			throw R(Ce, (t) => qs(e, t)), e;
		}
	}
	async function Xe() {
		await Ae() && R(Ce, (e) => e("工作台数据已刷新", "Workbench refreshed"));
	}
	var Ze = V0();
	aa("popstate", fn, Fe), aa("hashchange", fn, Fe), aa("focus", fn, je), aa("resize", fn, Pe), aa("visibilitychange", pn, je);
	var et = Sn(Ze), tt = (e) => {
		var t = E0(), r = B(t, !0);
		H((e) => q(r, e), [() => n()("工作台加载中…", "Loading workbench…")]), K(e, t);
	};
	J(et, (e) => {
		U(we) && e(tt);
	});
	var nt = V(et, 2);
	let rt;
	var it = z(nt), at = z(it), ot = z(at);
	Zm(ot, {});
	var st = V(ot, 1, !0);
	F(at);
	var ct = V(at, 2), lt = z(ct), ut = z(lt);
	Uc(ut, {
		size: 20,
		"aria-hidden": "true"
	});
	var dt = V(ut, 1, !0);
	F(lt), Fo(lt, (e) => oe = e, () => oe), F(ct);
	var ft = V(ct, 2);
	a(z(ft)), F(ft);
	var pt = V(ft, 2), mt = z(pt);
	Bs(mt, {});
	var ht = V(mt, 2), gt = z(ht);
	d0(gt, {
		size: 18,
		"aria-hidden": "true"
	});
	var _t = V(gt, 1, !0);
	F(ht), F(pt), be(2), F(it);
	var vt = V(it, 2), yt = z(vt), bt = (e) => {
		var t = D0(), r = B(t, !0);
		Fo(t, (e) => R(O, e), () => U(O)), H((e) => q(r, e), [() => n()("任务看板", "Task board")]), K(e, t);
	};
	J(yt, (e) => {
		U(T) === "board" && e(bt);
	});
	var xt = V(yt, 2), St = (e) => {
		var t = O0(), r = B(t, !0);
		H((e) => q(r, e), [() => qs(U(Ee), n())]), K(e, t);
	};
	J(xt, (e) => {
		U(Ee) && e(St);
	});
	var Ct = V(xt, 2), wt = (e) => {
		var t = E0(), r = B(t, !0);
		H((e) => q(r, e), [() => U(Ce)(n())]), K(e, t);
	};
	J(Ct, (e) => {
		U(Ce) && e(wt);
	});
	var Tt = V(Ct, 2), Et = B(Tt, !0), Dt = V(Tt, 2), Ot = (e) => {
		let t = /* @__PURE__ */ I(() => U(xe)), r = /* @__PURE__ */ I(() => sh(U(t), U(b)));
		var i = k0();
		let a;
		var o = z(i), s = z(o);
		sc(z(s), {
			size: 22,
			"aria-hidden": "true"
		}), F(s);
		var c = V(s, 2), l = z(c), u = B(l, !0), d = V(l, 2), f = z(d), p = B(f, !0), m = B(V(f), !0);
		F(d), F(c), F(o);
		var h = V(o, 2), g = z(h), _ = (e) => {
			Ap(e, {
				variant: "ghost",
				popovertarget: "pw-reminders",
				children: (e, t) => {
					be();
					var r = va();
					H((e) => q(r, e), [() => n()(`全部提醒（${U(P).length}）`, `All reminders (${U(P).length})`)]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		J(g, (e) => {
			U(P).length > 1 && e(_);
		});
		var v = V(g, 2);
		Ap(v, {
			variant: "outline",
			onclick: () => Ne(U(t)),
			children: (e, t) => {
				be();
				var r = va();
				H((e) => q(r, e), [() => n()("查看任务", "View task")]), K(e, r);
			},
			$$slots: { default: !0 }
		});
		var y = V(v, 2);
		{
			let e = /* @__PURE__ */ I(() => !!U(Se));
			Ap(y, {
				get disabled() {
					return U(e);
				},
				onclick: () => Me(U(t)),
				children: (e, t) => {
					be();
					var r = va();
					H((e) => q(r, e), [() => n()("知道了", "Got it")]), K(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		F(h), F(i), H((e, n) => {
			a = no(i, 1, "pw-reminder-banner", null, a, { due: U(r) }), q(u, e), q(p, U(t).title), q(m, n);
		}, [() => U(r) ? n()("任务已到时间", "Task due now") : n()("任务即将到期", "Task due soon"), () => uh(U(t), U(b), n())]), K(e, i);
	};
	J(Dt, (e) => {
		U(xe) && e(Ot);
	});
	var kt = V(Dt, 2), At = (e) => {
		{
			let t = /* @__PURE__ */ I(() => U(w).name || n()("工作伙伴", "Work partner"));
			Fo(p_(e, {
				get tasks() {
					return U(w).tasks;
				},
				get projects() {
					return U(w).projects;
				},
				get today() {
					return U(v);
				},
				get now() {
					return U(b);
				},
				get reminderBell() {
					return o;
				},
				get owner() {
					return U(t);
				},
				setStatus: Je,
				batchStatus: Ye,
				createTask: (e, t) => {
					e.focus({ preventScroll: !0 }), Re("tasks", t);
				},
				editTask: (e, t) => {
					t.focus({ preventScroll: !0 }), Re("tasks", void 0, e);
				},
				get heading() {
					return U(O);
				},
				set heading(e) {
					R(O, e, !0);
				},
				get project() {
					return U(E);
				},
				set project(e) {
					R(E, e, !0);
				},
				get filter() {
					return U(te);
				},
				set filter(e) {
					R(te, e, !0);
				},
				get scope() {
					return U(C);
				},
				set scope(e) {
					R(C, e, !0);
				}
			}), (e) => R(ee, e, !0), () => U(ee));
		}
	}, jt = (e) => {
		{
			let t = /* @__PURE__ */ I(() => U(ce) ? c : void 0);
			Fg(e, {
				get tasks() {
					return U(w).tasks;
				},
				get projects() {
					return U(w).projects;
				},
				get today() {
					return U(v);
				},
				get initialView() {
					return U(ne);
				},
				update: qe,
				get toolbar() {
					return s;
				},
				get searchResults() {
					return U(t);
				},
				createTask: (e, t, n) => {
					t.focus({ preventScroll: !0 }), Re("tasks", {
						...e,
						status: n
					});
				}
			});
		}
	}, Mt = (e) => {
		Ah(e, {
			get data() {
				return U(w);
			},
			get today() {
				return U(v);
			},
			get now() {
				return U(b);
			},
			get reminderBell() {
				return o;
			},
			open: Ie,
			refresh: Xe,
			createTask: (e, t) => {
				e.focus({ preventScroll: !0 }), Re("tasks", t);
			},
			editTask: (e, t) => {
				t.focus({ preventScroll: !0 }), Re("tasks", void 0, e);
			},
			setStatus: Je,
			get heading() {
				return U(O);
			},
			set heading(e) {
				R(O, e, !0);
			}
		});
	}, Nt = (e) => {
		var t = M0(), r = z(t), i = z(r), a = z(i), s = B(a, !0);
		Fo(a, (e) => R(O, e), () => U(O));
		var c = B(V(a), !0);
		F(i);
		var l = V(i, 2), d = z(l);
		o(d);
		var f = V(d, 2), m = (e) => {
			var t = A0(), r = Sn(t), i = z(r);
			Bc(i, {
				size: 20,
				"aria-hidden": "true"
			});
			var a = V(i);
			So(a), F(r);
			var o = V(r, 2);
			Zm(z(o), {}), F(o);
			var s = V(o, 2);
			Pp(z(s), {}), F(s), H((e, t, n) => {
				Y(a, "aria-label", e), Y(a, "placeholder", t), Y(o, "aria-label", n);
			}, [
				() => n()(`搜索${U(re).name}`, `Search ${U(re).name.toLowerCase()}`),
				() => n()(`搜索${U(re).name}…`, `Search ${U(re).name.toLowerCase()}…`),
				() => n()("外观设置", "Appearance")
			]), Ao(a, () => U(se), (e) => R(se, e)), K(e, t);
		};
		J(f, (e) => {
			U(ie) !== "settings" && e(m);
		});
		var h = V(f, 2), g = (e) => {
			var t = j0(), n = z(t);
			Kc(n, {
				size: 18,
				"aria-hidden": "true"
			});
			var r = V(n, 1, !0);
			F(t), H(() => q(r, U(u)[U(D)])), W("click", t, () => U(D) && Re(U(D))), K(e, t);
		};
		J(h, (e) => {
			U(D) && U(ie) !== "projects" && U(ie) !== "calendar" && e(g);
		}), F(l), F(r);
		var _ = V(r, 2), y = (e) => {
			{
				let t = /* @__PURE__ */ I(() => U(T) === "calendar");
				a1(e, {
					get appointments() {
						return U(w).schedule;
					},
					get today() {
						return U(v);
					},
					get calendar() {
						return U(t);
					},
					get query() {
						return U(se);
					},
					create: (e) => Re("schedule", void 0, void 0, void 0, e)
				});
			}
		}, b = (e) => {
			y1(e, {
				get projects() {
					return U(w).projects;
				},
				get tasks() {
					return U(w).tasks;
				},
				get today() {
					return U(v);
				},
				get query() {
					return U(se);
				},
				create: () => Re("projects")
			});
		}, x = (e) => {
			let t = /* @__PURE__ */ I(() => U(T));
			var n = ya();
			ka(Sn(n), () => U(t), (e) => {
				U1(e, {
					get kind() {
						return U(t);
					},
					get entries() {
						return U(w)[U(t)];
					},
					get query() {
						return U(se);
					},
					get today() {
						return U(v);
					},
					create: () => Re(U(t)),
					edit: (e) => Re(U(t), void 0, void 0, e),
					remove: (e) => Be(U(t), e),
					update: (e) => Ge(U(t), e)
				});
			}), K(e, n);
		}, S = (e) => {
			{
				let t = /* @__PURE__ */ I(() => U(w).messages ?? []), n = /* @__PURE__ */ I(() => U(w).notifications?.messages);
				i0(e, {
					get people() {
						return U(w).people;
					},
					get files() {
						return U(w).files;
					},
					get messages() {
						return U(t);
					},
					get query() {
						return U(se);
					},
					send: Ve,
					toggleLike: He,
					get messagesEnabled() {
						return U(n);
					}
				});
			}
		}, C = (e) => {
			var t = ya(), n = Sn(t), r = (e) => {
				var t = ya();
				ka(Sn(t), () => U(Oe), (e) => {
					c0(e, {
						get data() {
							return U(w);
						},
						save: Ue,
						importWorkspace: We
					});
				}), K(e, t);
			};
			J(n, (e) => {
				U(we) || e(r);
			}), K(e, t);
		};
		J(_, (e) => {
			U(T) === "calendar" || U(T) === "schedule" ? e(y) : U(T) === "projects" ? e(b, 1) : U(T) === "files" || U(T) === "reviews" || U(T) === "notes" ? e(x, 2) : U(T) === "people" ? e(S, 3) : U(T) === "settings" && e(C, 4);
		}), F(t), H(() => {
			q(s, U(re).name), q(c, U(p)[U(ie)]);
		}), K(e, t);
	};
	J(kt, (e) => {
		U(T) === "tasks" ? e(At) : U(T) === "board" ? e(jt, 1) : U(T) === "today" ? e(Mt, 2) : U(ie) && e(Nt, 3);
	}), F(vt), F(nt);
	var Pt = V(nt, 2), Ft = z(Pt), It = z(Ft), Lt = B(It, !0), Rt = V(It), zt = B(Rt, !0);
	F(Ft);
	var Bt = V(Ft, 2);
	a(z(Bt)), F(Bt), F(Pt), Fo(Pt, (e) => ae = e, () => ae);
	var Vt = V(Pt, 2);
	ka(z(Vt), () => U(M), (e) => {
		N_(e, {
			get projects() {
				return U(w).projects;
			},
			get defaults() {
				return U(de);
			},
			get existing() {
				return U(fe);
			},
			get utcOffsetMinutes() {
				return U(y);
			},
			close: () => A.close(),
			save: Ke
		});
	}), F(Vt), Fo(Vt, (e) => A = e, () => A);
	var Ht = V(Vt, 2);
	ka(z(Ht), () => U(me), (e) => {
		var t = B0(), r = z(t), i = B(r, !0), a = V(r, 2), o = z(a, !0), s = V(o);
		So(s), F(a);
		var c = V(a, 2), l = (e) => {
			var t = N0(), r = Sn(t), i = z(r, !0);
			be(), F(r);
			var a = V(r, 2), o = z(a, !0);
			be(), F(a);
			var s = V(a, 2), c = z(s, !0);
			be(), F(s);
			var l = V(s, 2), u = z(l, !0);
			be(), F(l);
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
		}, f = (e) => {
			var t = z0(), r = Sn(t), i = z(r, !0), a = V(i);
			Nr(a), F(r);
			var o = V(r, 2), s = (e) => {
				var t = P0(), r = z(t, !0);
				be(), F(t), H((e) => q(r, e), [() => n()("截止日期", "Due date")]), K(e, t);
			};
			J(o, (e) => {
				U(pe) === "projects" && e(s);
			});
			var c = V(o, 2), l = (e) => {
				var t = I0(), r = Sn(t), i = z(r, !0), a = V(i);
				Ka(a, 20, () => [
					["文档", "Documents"],
					["图片", "Images"],
					["代码", "Code"],
					["其他", "Other"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ I(() => _(t, 2));
					let i = () => U(r)[0], a = () => U(r)[1];
					var o = F0(), s = B(o, !0), c = {};
					H((e) => {
						q(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), K(e, o);
				}), F(a);
				var o;
				lo(a), F(r);
				var s = V(r, 2), c = z(s, !0);
				be(), F(s), H((e, t) => {
					q(i, e), o !== (o = U(he)?.category ?? "文档") && (a.value = (a.__value = o) ?? "", co(a, o)), q(c, t);
				}, [() => n()("类型", "Type"), () => n()("本地附件（最多 512 KB）", "Attachment (up to 512 KiB)")]), K(e, t);
			}, u = (e) => {
				var t = L0(), r = Sn(t), i = z(r, !0), a = V(i);
				Ka(a, 20, () => [
					["项目复盘", "Project review"],
					["团队复盘", "Team review"],
					["个人复盘", "Personal review"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ I(() => _(t, 2));
					let i = () => U(r)[0], a = () => U(r)[1];
					var o = F0(), s = B(o, !0), c = {};
					H((e) => {
						q(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), K(e, o);
				}), F(a);
				var o;
				lo(a), F(r);
				var s = V(r, 2), c = z(s);
				So(c);
				var l = V(c, 1, !0);
				F(s), H((e, t) => {
					q(i, e), o !== (o = U(he)?.category ?? "项目复盘") && (a.value = (a.__value = o) ?? "", co(a, o)), wo(c, U(he)?.completed), q(l, t);
				}, [() => n()("复盘类型", "Review type"), () => n()("已完成", "Completed")]), K(e, t);
			}, f = (e) => {
				var t = R0(), r = z(t);
				So(r);
				var i = V(r, 1, !0);
				F(t), H((e) => {
					wo(r, U(he)?.shared), q(i, e);
				}, [() => n()("团队共享", "Team category")]), K(e, t);
			};
			J(c, (e) => {
				U(pe) === "files" ? e(l) : U(pe) === "reviews" ? e(u, 1) : U(pe) === "notes" && e(f, 2);
			}), H((e) => {
				q(i, e), Co(a, U(he)?.detail ?? "");
			}, [() => U(pe) === "projects" ? n()("项目说明", "Project description") : U(d)[U(pe)]]), K(e, t);
		};
		J(c, (e) => {
			U(pe) === "schedule" ? e(l) : e(f, -1);
		});
		var p = V(c, 2), m = (e) => {
			var t = O0(), r = B(t, !0);
			H((e) => q(r, e), [() => U(ge)(n())]), K(e, t);
		};
		J(p, (e) => {
			U(ge) && e(m);
		});
		var h = V(p, 2), g = z(h);
		Ap(g, {
			variant: "outline",
			get disabled() {
				return U(N);
			},
			onclick: () => ue.close(),
			children: (e, t) => {
				be();
				var r = va();
				H((e) => q(r, e), [() => n()("取消", "Cancel")]), K(e, r);
			},
			$$slots: { default: !0 }
		}), Ap(V(g), {
			type: "submit",
			get disabled() {
				return U(N);
			},
			children: (e, t) => {
				be();
				var r = va();
				H((e) => q(r, e), [() => n()("保存", "Save")]), K(e, r);
			},
			$$slots: { default: !0 }
		}), F(h), F(t), H((e, t) => {
			q(i, e), q(o, t), Co(s, U(he)?.title ?? ""), s.required = U(pe) !== "files";
		}, [() => U(he) ? n()("编辑记录", "Edit record") : U(u)[U(pe)], () => U(pe) === "people" ? n()("姓名", "Name") : n()("名称", "Title")]), aa("submit", t, ze), K(e, t);
	}), F(Ht), Fo(Ht, (e) => ue = e, () => ue), H((e, t, n, r, i, a, o, s, c) => {
		rt = no(nt, 1, "pw-shell list-shell", null, rt, {
			compact: U(w).compact,
			"board-shell": U(T) === "board",
			"today-shell": U(T) === "today",
			"workspace-shell": U(ie) !== null
		}), q(st, e), Y(lt, "aria-label", t), Y(lt, "aria-expanded", U(k)), q(dt, n), Y(ft, "aria-label", r), ht.disabled = U(Te), q(_t, i), q(Et, a), q(Lt, o), q(zt, s), Y(Bt, "aria-label", c);
	}, [
		() => n()("个人工作台", "Workbench"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("菜单", "Menu"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("退出登录", "Sign out"),
		() => U(xe) ? n()(`${U(P).length} 项待确认提醒：${U(xe).title}`, `${U(P).length} pending ${U(P).length === 1 ? "reminder" : "reminders"}: ${U(xe).title}`) : "",
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("关闭", "Close"),
		() => n()("工作台菜单", "Workbench menu")
	]), W("click", at, (e) => Le(e, "today")), W("click", lt, () => {
		ae.showModal(), R(k, !0);
	}), W("click", ht, De), aa("close", Pt, () => R(k, !1)), W("click", Rt, () => ae.close()), aa("close", Vt, () => j?.focus({ preventScroll: !0 })), aa("cancel", Ht, (e) => {
		U(N) && e.preventDefault();
	}), K(e, Ze), $e(), i();
}
oa(["click"]);
// src/main.ts
var U0 = document.querySelector("#personal-workbench"), W0, G0, K0, q0 = {
	login: ["登录 · AutoOwl", "Sign in · AutoOwl"],
	register: ["注册 · AutoOwl", "Sign up · AutoOwl"],
	workbench: ["个人工作台 · Portico", "Workbench · Portico"]
};
function J0(e) {
	let [t, n] = q0[e];
	document.title = K0(t, n);
}
Ts.subscribe((e) => {
	document.documentElement.lang = e;
}), Es.subscribe((e) => {
	K0 = e, G0 && J0(G0);
});
function Y0(e) {
	if (e === G0) return;
	G0 = e, J0(e), W0 &&= (Ea(W0), void 0), U0.replaceChildren();
	let t = (e) => {
		e === "workbench" ? location.assign("/personal-workbench") : (history.pushState(null, "", e === "login" ? "/login" : "/register"), Y0(e));
	};
	W0 = e === "login" ? Sa(Zs, {
		target: U0,
		props: { switchTo: t }
	}) : e === "register" ? Sa(ic, {
		target: U0,
		props: { switchTo: t }
	}) : Sa(H0, { target: U0 });
}
function X0() {
	return location.pathname === "/register" || location.hash === "#register" ? "register" : location.pathname === "/personal-workbench" || location.hash === "#today" || location.hash.startsWith("#tasks") ? "workbench" : "login";
}
window.addEventListener("popstate", () => Y0(X0())), window.addEventListener("hashchange", () => {
	G0 !== "workbench" && Y0(X0());
}), Y0(X0());
