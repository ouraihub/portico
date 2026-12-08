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
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, x = 8192, S = 16384, ee = 32768, C = 1 << 25, w = 65536, te = 1 << 19, ne = 1 << 20, re = 1 << 25, ie = 1 << 21, ae = 1 << 22, oe = 1 << 23, T = 1 << 26, se = Symbol("$state"), ce = Symbol("component"), le = Symbol("legacy props"), E = Symbol("attributes"), ue = Symbol("class"), de = Symbol("style"), fe = Symbol("text"), pe = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var D = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), O = {}, me = Symbol("uninitialized"), he = "http://www.w3.org/2000/svg";
function k() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function ge(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function _e() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ve() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/hydration.js
var A = !1;
function ye(e) {
	A = e;
}
var j;
function be(e) {
	if (e === null) throw ge(), O;
	return j = e;
}
function xe() {
	return be(/* @__PURE__ */ xn(j));
}
function M(e) {
	if (A) {
		if (/* @__PURE__ */ xn(j) !== null) throw ge(), O;
		j = e;
	}
}
function N(e = 1) {
	if (A) {
		for (var t = e, n = j; t--;) n = /* @__PURE__ */ xn(n);
		j = n;
	}
}
function Se(e = !0) {
	for (var t = 0, n = j;;) {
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
function Ce(e) {
	if (!e || jn(e) !== 8) throw ge(), O;
	return Vn(e) ?? "";
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/equality.js
function we(e) {
	return e === this.v;
}
function Te(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Ee(e) {
	return !Te(e, this.v);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/errors.js
function De(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Oe(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function ke(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function Ae() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function je(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Me() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ne() {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
function Pe(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Fe() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ie() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Le() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Re() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/index.js
var ze = !1;
function Be() {
	ze = !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var Ve = [];
function He() {
	var e = Ve;
	Ve = [], p(e);
}
function Ue(e) {
	if (Ve.length === 0 && !Ot) {
		var t = Ve;
		queueMicrotask(() => {
			t === Ve && He();
		});
	}
	Ve.push(e);
}
function We() {
	for (; Ve.length > 0;) He();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/status.js
var Ge = ~(y | b | v);
function Ke(e, t) {
	e.f = e.f & Ge | t;
}
function qe(e) {
	e.f & 512 || e.edges === null ? Ke(e, v) : Ke(e, b);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/context.js
function Je(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function Ye(e, t) {
	return e === null && De(t), e.c ??= new Map(Je(e) || void 0);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/context.js
var Xe = null;
function Ze(e) {
	Xe = e;
}
function Qe(e) {
	return Ye(Xe, "getContext").get(e);
}
function $e(e, t = !1, n) {
	Xe = {
		p: Xe,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: Gr,
		l: ze && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function et(e) {
	var t = Xe, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) dr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Xe = t.p, tt(e);
}
function tt(e = {}) {
	return i(e, ce, { value: !0 }), e;
}
function nt() {
	return !ze || Xe !== null && Xe.l === null;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var rt = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function it(e, t, n, r) {
	r(t.map(nt() ? ot : ct));
}
function at(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function ot(e) {
	var t = 2 | y;
	return Gr !== null && (Gr.f |= te), {
		ctx: Xe,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: we,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: me,
		wv: 0,
		parent: Gr,
		ac: null
	};
}
var st = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function P(e) {
	let t = /* @__PURE__ */ ot(e);
	return Jr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ct(e) {
	let t = /* @__PURE__ */ ot(e);
	return t.equals = Ee, t;
}
function lt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Cr(t[n]);
	}
}
function ut(e) {
	var t = Gr, n = e.parent;
	if (!Rr && n !== null && e.v !== me && n.f & 24576) return k(), qe(e), e.v;
	Kr(n);
	try {
		return lt(e), Si(e);
	} finally {
		Kr(t);
	}
}
function dt(e) {
	var t = e;
	if (gi(t)) {
		var n = Tt?.records, r = n?.get(t);
		r !== void 0 && pi(r.deps, r.dv) ? (n.delete(t), ki(t, r)) : ut(t);
	}
}
function ft(e) {
	var t = wt, n = t.get(e);
	if (n !== void 0 || ai !== null && !(e.f & 512) && (n = li(e), n !== void 0)) return n;
	var r = oi, i = Tt, a = Ct.get(e), o = a ?? e, s = a === void 0 ? (e.f & T) !== 0 : a.assigned, c = i.get_record(e);
	return s && !mi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && pi(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && pi(e.deps, e.dv) ? n = e : (ut(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : ai !== null && ui(e, n, r), n;
}
function pt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Pi(t), xr(t));
}
function mt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Fi(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var ht = null, gt = null, _t = null, vt = null, yt = null;
function bt(e) {
	yt = e;
}
function xt(e) {
	var t = yt = {
		reverted_values: new Map(yt?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: yt
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function St(e) {
	for (var t = yt; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var Ct = null, wt = null, Tt = null, Et = null, Dt = /* @__PURE__ */ new Set(), Ot = !1, kt = null, At = null, jt = 0, Mt = null, Nt = 0, Pt = 1, Ft = null, It = class e {
	id = Pt++;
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
		gt === null ? ht = gt = this : (gt.next = this, this.prev = gt), gt = this;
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
		if (_t = vt = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (yt?.derived_cache.clear(), this.started = !0, Ft = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#S(e, t);
			this.#a.clear();
		}
		this.activate();
		for (var n = kt = [], r = [], i = At = []; this.#o.length > 0;) {
			jt++ > 1e3 && (this.#w(), Rt());
			for (let e of this.#f()) try {
				this.#h(e, n, r);
			} catch (t) {
				throw Jt(e, !0), this.#u() || this.discard(), t;
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (_t = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, b);
		}
		if (kt = null, At = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, at).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
			for (let e of this.#s) Jt(e);
			return i.length > 0 ? _t : null;
		}
		let l = this.#g();
		if (l) return this.#b(r), this.#b(n), l.#v(this), l;
		this.#C(!0), this.#x(this.#e);
		var u = zt, d = Bt;
		try {
			zt = !0, Wt(n, Wt(r));
		} finally {
			zt = u, Bt = d;
		}
		this.#i?.resolve();
		var f = _t;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && yt !== null) for (let [e, t] of yt.reverted_values) f.previous.get(e)?.wv !== t.wv && yt.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= v;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= v : i & 4 ? t.push(r) : gi(r) && Fi(r);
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
			r !== 0 && (this.#y(n, n.dv === null ? b : r), Ke(n, v));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Gt(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === me && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & oe) !== 0,
			assigned: (e.f & T) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Rr ? St(e) : a !== void 0 && (yt?.reverted_values.set(e, a), yt?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : di(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ae) !== 0
		};
		this.current.set(e, s), zt && (Bt ??= /* @__PURE__ */ new Set()).add(e), Ct?.set(e, s), n && si(), wt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Kt(e, s), n || (Mt = null, Nt = 0, this.mark(e, y, i), Mt = null, pr && Yt.size > 0 && Xt === 0 && rn());
	}
	deactivate() {
		_t = vt = Ct = wt = Tt = null;
	}
	flush() {
		var e = xt(this.previous);
		try {
			if (this.#p(), Dt.size > 0) for (let e of Dt) Dt.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			jt = 0, Et = null, kt = null, At = null, yt = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#x(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(st);
		this.#w(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		this.#e.set(e, Ht?.size ? Ht : null);
	}
	ondiscard(e) {
		this.#t.set(e, Ht?.size ? Ht : null);
	}
	#x(e) {
		Vi(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = xt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					yt = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (_t === null) {
			let t = _t = new e();
			vt === null && !Ot && Ue(() => {
				t.started || t.flush();
			});
		}
		return _t;
	}
	activate() {
		_t = this, Tt = this, Ft !== this.id && (Ft = null), Ct = wt = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = nt(), a = r.length;
			if (Nt += a, Nt > 1e5 && Mt === null && (Mt = /* @__PURE__ */ new Set()), Mt !== null) {
				if (Mt.has(e)) return;
				Mt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== Gr) {
					var l = (c & y) === 0;
					if (pr && c & 131072) this.is_fork || (l && Ke(s, t), Yt.add(s));
					else if (c & 2) {
						l && Ke(s, t);
						var u = s;
						wt?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && Vt !== null && (Ke(d, t), Vt.add(d)), n === null ? this.schedule(d, t) : (Ke(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Et = e, Tt !== null && Tt !== this && e !== Hr) this.#y(e, e.f & 2097152 ? t : b);
		else {
			if (vt !== this && Hr === null) {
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
		e.f & 2048 || Ke(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && yi(i) && !yi(r);
				if (e && !n && (ki(r, i), r.f & 4194304)) for (let e = ht; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(st);
				ji(r);
			}
		}
	}
	#w() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? ht = t : e.next = t, t === null ? gt = e : t.prev = e, this.linked = !1, this.#C();
		}
	}
};
function Lt(e) {
	var t = Ot, n = Tt === _t ? null : Tt;
	Ot = !0;
	try {
		var r;
		for (e && (Lt(), r = e());;) {
			if (We(), _t === null) return r;
			_t.flush();
		}
	} finally {
		Ot = t, Tt = n;
	}
}
function Rt() {
	try {
		Me();
	} catch (e) {
		ir(e, Et);
	}
}
var zt = !1, Bt = null, Vt = null, Ht = null;
function Ut(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Wt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !_t?.is_skipped(i) && !Ut(i) && gi(i)) {
			Vt = /* @__PURE__ */ new Set();
			var a = ei;
			if (Fi(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Tr(i), Vt?.size > 0) {
				var o = yt;
				t !== null && xt(t);
				var s = Ht;
				Ht = new Map(t);
				try {
					for (let e of Vt) {
						if (e.f & 24576 || _t?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Vt.has(n) && (Vt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || _t?.is_skipped(n) || Fi(n);
						}
					}
				} finally {
					Ht = s, Vt?.clear(), yt = o;
				}
			}
			if (ei !== a && _t !== null && Bt !== null) for (let e of Bt) {
				var c = _t.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Bt?.clear();
	}
	return Vt = null, t;
}
function Gt(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function Kt(e, t) {
	si(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | oe : e.f & ~oe, e.f & 2 && (e.f |= T, qe(e));
}
function qt(e) {
	var t = Ct, n = wt, r = Tt;
	Ct = wt = Tt = null;
	try {
		e();
	} finally {
		Ct = t, wt = n, Tt = r;
	}
}
function Jt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		Ke(e, v);
		for (var n = e.first; n !== null;) Jt(n, t), n = n.next;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dev/tracing.js
var Yt = /* @__PURE__ */ new Set(), Xt = 0;
function Zt(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: we,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function F(e, t) {
	let n = Zt(e, t);
	return Jr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Qt(e, t = !1, n = !0) {
	let r = Zt(e);
	return t || (r.equals = Ee), ze && n && Xe !== null && Xe.l !== null && (Xe.l.s ??= []).push(r), r;
}
function $t(e) {
	Hr !== null && (!Ur || Hr.f & 131072) && nt() && Hr.f & 4325394 && (qr === null || !qr.has(e)) && Le();
}
function I(e, t, n = !1) {
	return $t(e), en(e, t, n);
}
function en(e, t, n = !1) {
	return nn(e, n ? un(t) : t, At);
}
function tn(e, t) {
	return $t(e), nn(e, t, At);
}
function nn(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = Ct?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = It.ensure();
		(e.f & 67110914) == 2050 && ut(e), a.capture(e, t, r, !1, n), nt() && Gr !== null && Gr.f & 1024 && !(Gr.f & 96) && (Qr === null ? $r([e]) : Qr.push(e));
	} else Rr && St(e);
	return t;
}
function rn() {
	qt(an);
}
function an() {
	for (let e of Yt) {
		e.f & 1024 && Ke(e, b);
		let t;
		try {
			t = gi(e);
		} catch {
			t = !0;
		}
		t && Fi(e);
	}
	Yt.clear();
}
function on(e, t = 1) {
	var n = V(e), r = t === 1 ? n++ : n--;
	return tn(e, n), r;
}
function sn(e) {
	en(e, e.v + 1);
}
function cn(e) {
	return (Ct?.get(e) ?? e).v;
}
function ln(e) {
	return ((Rr && e.wv <= zr ? yt?.reverted_values.get(e) : void 0) ?? Ct?.get(e) ?? e).v;
}
function un(t) {
	if (typeof t != "object" || !t || se in t || ce in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ F(0), u = null, d = ni, f = (e) => {
		if (ni === d) return e();
		var t = Hr, n = ni;
		Wr(null), ri(d);
		var r = e();
		return Wr(t), ri(n), r;
	};
	i && r.set("length", /* @__PURE__ */ F(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : me, n = /* @__PURE__ */ F(e, u);
		try {
			n.v = un(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Fe(), $t(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ F(n.value, u);
				return r.set(t, e), e;
			}) : en(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			$t(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (en(n, me), sn(o)), !0;
		},
		get(e, n, i) {
			if (n === se) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ F(un(s ? e[n] : me), u)), r.set(n, o)), o !== void 0) {
				var c = V(o);
				return c === me ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = V(i);
				if (a === me) return;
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
			if (t === se) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (Gr !== null || Hr !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ F(i ? un(e[t]) : me, u)), r.set(t, n)), V(n) !== me) : i;
		},
		set(e, t, n, s) {
			$t(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < cn(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && en(d, me);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), en(c, un(n)), r.set(t, c));
			else {
				l = cn(c) !== me;
				var h = f(() => un(n));
				en(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= cn(g) && en(g, _ + 1);
				}
				sn(o);
			}
			return !0;
		},
		ownKeys(e) {
			V(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || ln(t) !== me;
			});
			for (var [n, i] of r) ln(i) !== me && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Ie();
		}
	});
}
function dn(e) {
	try {
		if (typeof e == "object" && e && se in e) return e[se];
	} catch {}
	return e;
}
function fn(e, t) {
	return Object.is(dn(e), dn(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var pn, mn = Ne, hn = Ne;
function gn() {
	if (pn === void 0) {
		pn = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		mn = a(t, "firstChild").get, hn = a(t, "nextSibling").get, u(e) && (e[ue] = void 0, e[E] = null, e[de] = void 0, e.__e = void 0), u(n) && (n[fe] = void 0);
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
function L(e, t) {
	if (!A) return /* @__PURE__ */ bn(e);
	var n = /* @__PURE__ */ bn(j);
	if (n === null) n = Fn(j, vn());
	else if (t && jn(n) !== 3) {
		var r = vn();
		return In(n, r), be(r), r;
	}
	return t && kn(n), be(n), n;
}
function Sn(e, t = !1) {
	if (!A) {
		var n = /* @__PURE__ */ bn(e);
		return An(n) && Vn(n) === "" ? /* @__PURE__ */ xn(n) : n;
	}
	if (t) {
		if (jn(j) !== 3) {
			var r = vn();
			return j && In(j, r), be(r), r;
		}
		kn(j);
	}
	return j;
}
function R(e, t = !1) {
	if (!A) return /* @__PURE__ */ bn(e);
	var n = L(e, t);
	return M(e), n;
}
function z(e, t = 1, n = !1) {
	let r = A ? j : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ xn(r);
	if (!A) return r;
	if (n) {
		if (jn(r) !== 3) {
			var a = vn();
			return r === null ? i && Ln(i, a) : In(r, a), be(a), a;
		}
		kn(r);
	}
	return be(r), r;
}
function Cn(e) {
	e.textContent = "";
}
function wn() {
	return Ht !== null && (Gr.f & ee) !== 0;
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
	if (e === O) throw e;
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
	Gr === null && (Hr === null && je(e), Ae()), Rr && ke(e);
}
function or(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function sr(e, t) {
	var n = Gr;
	n !== null && n.f & 8192 && (e |= x);
	var r = {
		ctx: Xe,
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
		r: rt
	}, i = r;
	if (e & 4) kt === null ? It.ensure().schedule(r, y) : kt.push(r);
	else if (t !== null) {
		try {
			Fi(r);
		} catch (e) {
			throw Cr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= w));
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
	return Ke(t, v), t.teardown = e, t;
}
function ur(e) {
	ar("$effect");
	var t = Gr.f;
	if (!Hr && t & 32 && Xe !== null && !Xe.i) {
		var n = Xe;
		(n.e ??= []).push(e);
	} else return dr(e);
}
function dr(e) {
	return sr(4 | ne, e);
}
function fr(e) {
	return ar("$effect.pre"), sr(8 | ne, e);
}
var pr = !1;
function mr(e) {
	It.ensure();
	let t = sr(64 | te, e);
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
function B(e, t = [], n = [], r = []) {
	it(r, t, n, (t) => {
		sr(8, () => {
			e(...t.map(V));
		});
	});
}
function _r(e, t = 0) {
	return sr(16 | t, e);
}
function vr(e, t = 0) {
	return sr(_ | t, e);
}
function yr(e) {
	return sr(32 | te, e);
}
function br(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Rr, r = zr, i = yt, a = Hr;
		Br(!0), Wr(null);
		try {
			t.call(null);
		} catch (t) {
			ir(t, e.parent);
		} finally {
			Br(n, r), bt(i), Wr(a);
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
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (wr(e.nodes.start, e.nodes.end), n = !0), e.f |= C, xr(e, t && !n), Pi(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		br(e);
	} finally {}
	e.f ^= C, e.f |= S;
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
		var o = yt, s = () => {
			if (!--a) {
				var e = yt;
				try {
					o && (o.derived_cache.clear(), bt(o)), i();
				} finally {
					o && bt(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function Dr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= x;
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
		e.f ^= x, e.f & 1024 || It.ensure().schedule(e, b);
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
		e.autofocus = !0, Ue(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Nr(e) {
	A && /* @__PURE__ */ bn(e) !== null && Cn(e);
}
var Pr = !1;
function Fr() {
	Pr || (Pr = !0, Zn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[pe]?.();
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
	let i = e[pe];
	e[pe] = i ? () => {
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
	return Ct === null ? (dt(e), e.wv) : e.f & 2 ? ft(e).wv : (Ct.get(e) ?? e).wv;
}
function pi(e, t) {
	if (e !== null) {
		ii !== 0 && Ct !== null && (ii += t.length, ii > 1e5 && (ai ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (fi(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function mi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (Ct === null ? dt(i) : a = ft(i), a.wv > t) {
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
	return !!(e.f & 4194320) && Tt?.get_record(e) || e;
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
		if (Ct === null) {
			var a = ii !== 0, o = oi;
			if (a && (ii += i.length, ii > 1e5 && (ai ??= /* @__PURE__ */ new Map(), !(t & 512) && ai.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (dt(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === oi && ai?.set(e, null);
		} else if (!pi(r, i)) return !0;
	}
	return t & 512 && Ke(e, v), !1;
}
function _i(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(qr !== null && qr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), _i(o, t, n);
		} else t === a && _t.schedule(t, n === void 0 ? y : b);
	}
}
var vi = null;
function yi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function bi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ct === null || t.previous.size === 0 || e.folded.includes(t));
}
function xi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : Tt !== null && Tt === _t;
}
function Si(e) {
	var t = Yr, n = Xr, r = Zr, i = Qr, a = Hr, o = qr, s = Xe, c = Ur, l = ni, u = e.f;
	Yr = null, Xr = 0, Zr = null, Qr = null, Hr = u & 96 ? null : e, qr = null, Ze(e.ctx), Ur = !1, ni = ++ti;
	var d = vi;
	vi = null;
	try {
		e.f |= ie;
		var f = (0, e.fn)();
		if (e.f |= ee, Ci(e, u, f, !1), nt() && Qr !== null && !Ur && (Yr !== null || Xr > 0) && !(e.f & 6146)) for (var p = 0; p < Qr.length; p++) _i(Qr[p], e);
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
		vi?.signal, e.f ^= ie, Yr = t, Xr = n, Zr = r, Qr = i, Hr = a, qr = o, Ze(s), Ur = c, ni = l, vi = d;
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
				assigned: (t & T) !== 0
			};
		} else if (t & 2 && Ct === null && ht !== null && ht.next !== null && Ei(e, t), Yr === null && Ct === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && wi(e, n, r);
		} else Ti(e, t, a, n, r);
	}
}
function wi(e, t, n) {
	var r = e.f & ~T;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = di(!0), r = n ? r | oe : r & ~oe), e.f = r, qe(e);
}
function Ti(e, t, r, i, a) {
	var o = xi(t);
	if (Ct !== null && t & 2) {
		var s = Ct.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Yr !== null || Xr !== c?.length) && (l = Xr === 0 ? Yr : c.slice(0, Xr).concat(Yr ?? []));
	for (var u = !o && Ct === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Di(f), Ct !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && Ct !== null && t & 2 && Ei(e, t);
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
		if (p) for (var _ = ht; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Ni(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (o) {
		var y = Tt;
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
	} else e.deps = l, e.dv = u, t & 2 && (wi(e, i, a), Tt?.records?.delete(e));
}
function Ei(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && _t !== null && _t.is_fork && !i.signal.aborted, o = ht; o !== null; o = o.next) o !== Tt && !o.records?.has(e) && (i === null || a || bi(_t, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & oe) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Di(e) {
	if (Ct === null) return e.wv;
	if (e.f & 2) {
		var t = wt.get(e);
		return t === void 0 ? Zr?.get(e) ?? -1 : t.wv;
	}
	return (Ct.get(e) ?? e).wv;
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
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | oe : n.f & ~oe) & ~T, qe(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function Ai(e) {
	for (var t = ht; t !== null; t = t.next) if (t.records?.has(e)) return !0;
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
		s.f & 512 && (s.f ^= 512, wt?.delete(s)), s.v !== me && qe(s), pt(s), Pi(s);
	}
}
function Pi(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Ni(e, t[n]);
}
function Fi(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Ke(e, v);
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
	await Promise.resolve(), Lt();
}
function V(e) {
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
		var u = e, d = (u.f & ee) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && ii === 0) {
			ii = 1;
			try {
				Ct === null ? dt(u) : l = ft(u);
			} finally {
				ci();
			}
		} else Ct === null ? dt(u) : l = ft(u);
		if (l !== void 0 && !(u.f & 512) && Hr !== null && !Ur && Hr.f & 2097152) {
			var f = (Zr ??= /* @__PURE__ */ new Map()).get(u);
			Zr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (mt(u), Ri(u));
	} else Ct !== null && (l = Ct.get(e));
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
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Mi(t, e), t.f & 2 && !(t.f & 512) && (mt(t), Ri(t));
}
function zi(e) {
	var t = e.wv > zr ? void 0 : yt?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (yt ?? xt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? Ct?.get(n), o = a === void 0 ? (n.f & T) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & oe) !== 0,
		assigned: (n.f & T) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Bi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (ut(n), i = Vr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Bi(e) {
	return (zi(e) ?? Ct?.get(e) ?? e).wv;
}
function Vi(e) {
	var t = Ur;
	try {
		return Ur = !0, e();
	} finally {
		Ur = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Hi(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Ui = [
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
function Wi(e) {
	return Ui.includes(e);
}
var Gi = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Ki = {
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
function qi(e) {
	return e = e.toLowerCase(), Ki[e] ?? e;
}
[...Gi];
var Ji = ["touchstart", "touchmove"];
function Yi(e) {
	return Ji.includes(e);
}
var Xi = [
	"textarea",
	"script",
	"style",
	"title"
];
function Zi(e) {
	return Xi.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var Qi = Symbol("events"), $i = Symbol("propagation stopped at"), ea = /* @__PURE__ */ new Set(), ta = /* @__PURE__ */ new Set();
function na(e, t, n, r = {}) {
	var i = rt != null;
	function a(...e) {
		if (i) return Ir(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || la.call(t, a), r.capture || a[$i] !== t) return Ir(() => n?.call(this, a));
	}
	return Zn(t, e, a, r), a;
}
function ra(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = na(e, t, n, a);
	rt == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && lr(() => {
		Qn(t, e, o, a);
	});
}
function H(e, t, n) {
	(t[Qi] ??= {})[e] = n;
}
function ia(e) {
	for (var t = 0; t < e.length; t++) ea.add(e[t]);
	for (var n of ta) n(e);
}
var aa = /* @__PURE__ */ new Map();
function oa(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Yi(i);
				for (let t of [e, document]) {
					var o = aa.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), aa.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, la, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(ea)), ta.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = aa.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, la), i.delete(r), i.size === 0 && aa.delete(t)) : i.set(r, a);
		}
		ta.delete(n);
	};
}
var sa = null, ca = !1;
function la(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[$i] === t)) {
		n || delete e[$i];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		sa = e, ca || (ca = !0, setTimeout(() => {
			ca = !1, sa = null;
		}));
		var c = 0, l = sa === e && e[Qi];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[Qi] = t;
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
						var g = s[Qi]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[$i] = t);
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
				s = null, e[Qi] = t, delete e.currentTarget, Wr(f), Kr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var ua = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function da(e) {
	return ua?.createHTML(e) ?? e;
}
function fa(e) {
	var t = Tn("template");
	return Yn(t, da(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function pa(e, t) {
	var n = Gr;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function U(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (A) return pa(j, null), j;
		r === void 0 && (r = fa(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ bn(r)));
		var t = Xn(r, !0);
		return n ? pa(/* @__PURE__ */ bn(t), Nn(t)) : pa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ma(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (A) return pa(j, null), j;
		if (!o) {
			var e = /* @__PURE__ */ bn(fa(a));
			if (i) for (o = En(); /* @__PURE__ */ bn(e);) Fn(o, /* @__PURE__ */ bn(e));
			else o = /* @__PURE__ */ bn(e);
		}
		var t = Xn(o, !0);
		return i ? pa(/* @__PURE__ */ bn(t), Nn(t)) : pa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ha(e, t) {
	return /* @__PURE__ */ ma(e, t, "svg");
}
function ga(e = "") {
	if (!A) {
		var t = _n(e + "");
		return pa(t, t), t;
	}
	var n = j;
	return jn(n) === 3 ? kn(n) : (In(n, n = vn()), be(n)), pa(n, n), n;
}
function _a() {
	if (A) return pa(j, null), j;
	var e = En(), t = Dn(""), n = yn();
	return Fn(e, t), Fn(e, n), pa(t, n), e;
}
function W(e, t) {
	if (A) {
		var n = Gr;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = j), xe();
	} else e !== null && In(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var va = w | te, ya = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = A ? j : null;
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
			if (A) {
				let e = Ce(this.#t);
				if (xe(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, va), A && (this.#e = j);
	}
	#u() {
		var e = A;
		try {
			this.#a = yr(() => this.#r(this.#e));
		} catch (t) {
			e && ye(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Ue(r), t && (this.#s = yr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? ve() : (t = !0, n && Re(), this.#s !== null && Er(this.#s, () => {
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
		return (this.#i.f & (S | C)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = yr(() => {
				this.#r(this.#e);
			}), It.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = Gr, n = Hr, r = Xe;
		Kr(this.#i), Wr(this.#i), Ze(this.#i.ctx);
		try {
			return It.ensure(), e();
		} finally {
			Kr(t), Wr(n), Ze(r);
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
		for (let t of this.#l) Ke(t, y), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function G(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[fe] ??= Vn(e)) && (e[fe] = n, Bn(e, `${n}`));
}
function ba(e, t) {
	return xa(e, t);
}
function xa(e, t) {
	return Sa(e, t);
}
function Sa(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = mr(() => {
		var o = n ?? Fn(t, yn());
		new ya(o, { pending: () => {} }, (t) => {
			$e({});
			var n = Xe;
			if (a && (n.c = a), i && (r.$$events = i), A && pa(t, null), l = e(t, r) || tt(), A && (Gr.nodes.end = j, j === null || jn(j) !== 8 || Vn(j) !== "]")) throw ge(), O;
			et();
		}, s);
		var u = c ? null : oa(t);
		return () => {
			if (u?.(), o !== n) {
				var e = Pn(o);
				e && zn(e, o);
			}
		};
	});
	return Ca.set(l, u), l;
}
var Ca = /* @__PURE__ */ new WeakMap(), wa = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = rt;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) Or(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Or(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Rn(Nn(r.fragment)), In(this.anchor, r.fragment), n = r.effect, n.f &= ~re);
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
		var n = _t, r = wn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = En(), a = yn();
				Fn(i, a);
				var o = yr(() => t(a));
				o.f |= re, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, yr(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else A && (this.anchor = j), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function Ta(e, t, n = !1) {
	var r;
	A && (r = j, xe());
	var i = new wa(e), a = n ? w : 0;
	function o(e, t) {
		if (A) {
			var n = Ce(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Se();
				be(a), i.anchor = a, ye(!1), i.ensure(e, t), ye(!0);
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
var Ea = Symbol("NaN");
function Da(e, t, n) {
	A && xe();
	var r = new wa(e), i = !nt();
	_r(() => {
		var e = t();
		e !== e && (e = Ea), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Oa(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Oa(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function ka() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Oa(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function Aa(e) {
	return typeof e == "object" ? ka(e) : e ?? "";
}
var ja = [..." 	\n\r\f\xA0\v﻿"];
function Ma(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || ja.includes(r[o - 1])) && (s === r.length || ja.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Na(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Pa(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Fa(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Pa)), i && c.push(...Object.keys(i).map(Pa));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Pa(e.substring(l, u).trim());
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
		return r && (n += Na(r)), i && (n += Na(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Ia(e, t) {
	return t;
}
function La(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Er(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					za(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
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
		za(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function Ra(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function za(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Ra(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= re, Ar(a, En()), a !== e.effect.last && (Ja(e, a.prev, a.next), Ja(e, e.effect.last, a), Ja(e, a, null))) : Cr(t[i], n);
	}
}
function Ba(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Va = /* @__PURE__ */ new WeakMap(), Ha = {};
function Ua() {
	var e = Va.get(rt ?? Ha);
	if (e) return e;
	var t = yn();
	return Va.set(rt ?? Ha, t), t;
}
function K(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = A ? be(/* @__PURE__ */ bn(u)) : Fn(u, yn());
	}
	A && xe();
	var d = null, f = /* @__PURE__ */ ct(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = V(f);
				v.fallback = d, Ga(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= re, qa(d, null, c)) : Or(d) : Er(d, () => {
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
				e ??= Ra(v), !e.has(t) && !Ba(v, t) && Cr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: _r(() => {
			var e = V(f), t = e.length;
			let r = !1;
			A && Ce(c) === "[!" != (t === 0) && (c = Se(), be(c), ye(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = _t, v = wn(), y = 0; y < t; y += 1) {
				A && jn(j) === 8 && Vn(j) === "]" && (c = j, r = !0, ye(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && nn(S.v, b), S.i && nn(S.i, y), v && _.unskip_effect(S.e)) : (S = Ka(l, m ? c : Ua(), b, x, y, o, n, i), m || (S.e.f |= re, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = yr(() => s(c)) : (d = yr(() => s(Ua())), d.f |= re, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && Oe("", "", ""), A && t > 0 && be(Se()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && ye(!0), V(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, A && (c = j);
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
		if (_.f & 8192 && (Or(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= re, _ === l) qa(_, null, n);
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
					var S = p[0], ee = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) qa(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Ja(e, S.prev, ee.next), Ja(e, d, S), Ja(e, ee, b), l = b, d = ee, --v, p = [], m = [];
				} else u.delete(_), qa(_, l, n), Ja(e, _.prev, _.next), Ja(e, _, d === null ? e.effect.first : d.next), Ja(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Wa(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Wa(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (za(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var C = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || C.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && C.push(l), l = Wa(l.next);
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
			La(e, C, te);
		}
	}
	o && Ue(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Ka(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Zt(n) : /* @__PURE__ */ Qt(n, !1, !1) : null, l = o & 2 ? Zt(i) : null;
	return {
		v: c,
		i: l,
		e: yr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function qa(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ xn(r);
		if (In(a, r), r === i) return;
		r = o;
	}
}
function Ja(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Ya(e, t, ...n) {
	var r = new wa(e);
	_r(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Xa(e, t, n) {
	var r;
	A && (r = j, xe());
	var i = new wa(e);
	_r(() => {
		var e = t() ?? null;
		if (A && Ce(r) === "[" != (e !== null)) {
			var a = Se();
			be(a), i.anchor = a, ye(!1), i.ensure(e, e && ((t) => n(t, e))), ye(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Za(e, t, n, r, i, a) {
	let o = A;
	A && xe();
	var s = null;
	A && jn(j) === 1 && (s = j, xe());
	var c = A ? j : e, l = new wa(c, !1);
	_r(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? he : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = A;
				if (s = A ? s : Tn(e, a), pa(s, s), r) {
					var i = null;
					A && Zi(e) && Fn(s, i = Dn(""));
					var o = A ? /* @__PURE__ */ bn(s) : Fn(s, yn());
					A && (o === null ? ye(!1) : be(o)), r(s, o), i && zn(s, i);
				}
				Gr.nodes.end = s, n || In(t, s);
			}
			A && be(t);
		}), () => {};
	}, w), lr(() => {}), o && (ye(!0), be(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Qa(e, t) {
	var n = void 0, r;
	vr(() => {
		n !== (n = t()) && (r &&= (Cr(r), null), n && (r = yr(() => {
			hr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function $a(e, t, n, r, i, a) {
	var o = e[ue];
	if (A || o !== n || o === void 0) {
		var s = Ma(n, r, a);
		A && s === Kn(e, "class") || (s == null ? qn(e, "class") : t ? e.className = s : On(e, "class", s)), e[ue] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && nr(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function eo(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? er(e, i) : $n(e, i, a, r));
	}
}
function to(e, t, n, r) {
	var i = e[de];
	if (A || i !== t) {
		var a = Fa(t, r);
		A && a === Kn(e, "style") || (a == null ? qn(e, "style") : tr(e, a)), e[de] = t;
	} else r && (Array.isArray(r) ? (eo(e, n?.[0], r[0]), eo(e, n?.[1], r[1], "important")) : eo(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function no(e, t) {
	t ? Jn(e, "selected") || On(e, "selected", "") : qn(e, "selected");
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
			no(c, i ? a.includes(l) : fn(l, r));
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
		if (!e(n)) return _e();
		for (var i of t.options) i.selected = n.includes(co(i));
	} else {
		for (i of t.options) if (fn(co(i), n)) {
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
	}), lr(() => {
		t.disconnect();
	});
}
function so(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Lr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), co);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && co(o);
		}
		n(a), e.__value = a, _t !== null && r.add(_t);
	}), hr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(Tt))) {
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
var uo = Symbol("class"), fo = Symbol("style"), po = Symbol("is custom element"), mo = Symbol("is html"), ho = D ? "link" : "LINK", go = D ? "input" : "INPUT", _o = D ? "option" : "OPTION", vo = D ? "select" : "SELECT";
function yo(e) {
	if (A) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Jn(e, "value")) {
					var n = e.value;
					q(e, "value", null), e.value = n;
				}
				if (Jn(e, "checked")) {
					var r = e.checked;
					q(e, "checked", null), e.checked = r;
				}
			}
		};
		e[pe] = n, Ue(n), Fr();
	}
}
function bo(e, t) {
	var n = wo(e);
	n.value === (n.value = t ?? void 0) || rt == null && typeof t == "string" && e.value === t || Hn(e, t);
}
function xo(e, t) {
	var n = wo(e);
	n.checked !== (n.checked = t ?? void 0) && Un(e, t);
}
function q(e, t, n, r) {
	var i = wo(e);
	if (!(A && (i[t] = Kn(e, t), t === "src" || t === "srcset" || t === "href" && Mn(e) === ho))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? qn(e, t) : typeof n != "string" && Eo(e).has(t) ? e[t] = n : (!A || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && On(e, t, n));
	}
}
function So(e, t, n, r, i = !1, a = !1) {
	A && i && Mn(e) === go && ("defaultValue" in n || "defaultChecked" in n || yo(e));
	var o = wo(e), s = o[po], c = !o[mo];
	let l = A && s;
	l && ye(!1);
	var u = t || {}, d = Mn(e) === _o, f = Mn(e) === vo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Aa(n.class) : (r || n[uo]) && (n.class = null), n[fo] && (n.style ??= null);
		var m = Eo(e);
		if (rt == null && Mn(e) === go && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, q(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") $a(e, rt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[uo], n[uo]), u[i] = l, u[uo] = n[uo];
			else if (i === "style") to(e, l, t?.[fo], n[fo]), u[i] = l, u[fo] = n[fo];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Jn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = rt == null && Wi(r);
							if (Hi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								Qn(e, r, u[n], t), u[n] = null;
							}
							if (v) H(r, e, l), ia([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = na(r, e, a, t);
							}
						} else if (i === "style") q(e, i, l);
						else if (i === "autofocus") rt == null ? Mr(e, !!l) : l ? On(e, i, l) : qn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || rt != null || typeof l != "string" || e.value !== l) && Hn(e, l);
						else if (i === "selected" && d) no(e, l);
						else {
							var y = i;
							c || (y = qi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && rt == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										qn(n, y), Wn(n, e), Hn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										qn(n, y), Gn(n, e), Un(n, r ? e : !1);
									}
								} else qn(e, i), y === "value" && (e.__value = null);
							} else b && rt != null ? (y === "defaultValue" ? Wn(e, l) : Gn(e, l), y in o && (o[y] = me)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = me)) : (rt != null || typeof l != "function") && q(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && ye(!0);
	}
	return u;
}
function Co(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	it(i, n, r, (n) => {
		var r = void 0, i = {}, c = Mn(e) === vo, l = !1;
		if (vr(() => {
			var u = t(...n.map(V)), d = So(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && ro(f, u.defaultValue), "value" in u && ao(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Cr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Cr(i[t]), i[t] = yr(() => Qa(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			hr(() => {
				var e = r;
				"defaultValue" in e && ro(u, e.defaultValue), ao(u, e.value, !0), oo(u);
			});
		}
		l = !0;
	});
}
function wo(e) {
	return e[E] ??= {
		[po]: Mn(e).includes("-"),
		[mo]: rt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var To = /* @__PURE__ */ new Map();
function Eo(e) {
	var t = Kn(e, "is"), n = t || Mn(e), r = To.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || To.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Do(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Lr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = Oo(e) ? ko(a) : a, n(a), _t !== null && r.add(_t), await Ii(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (A && e.defaultValue !== e.value || Vi(t) == null && e.value) && (n(Oo(e) ? ko(e.value) : e.value), _t !== null && r.add(_t)), gr(() => {
		var n = t();
		e === document.activeElement && r.has(Tt) || Oo(e) && n === ko(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function Oo(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function ko(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Ao(e, t) {
	return e === t || e?.[se] === t;
}
function jo(e = tt(), t, n, r) {
	var i = Xe.r, a = Gr;
	return hr(() => {
		var o, s;
		return gr(() => {
			o = s, s = r?.() || [], Vi(() => {
				Ao(n(...s), e) || (t(e, ...s), o && Ao(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Ao(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var Mo = !1;
function No(e) {
	var t = Mo;
	try {
		return Mo = !1, [e(), Mo];
	} finally {
		Mo = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var Po = {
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
function Fo(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, Po);
}
var Io = {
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
		if (t === se || t === le) return !1;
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
function Lo(...e) {
	return new Proxy({ props: e }, Io);
}
function Ro(e, t, n, r) {
	var i = !ze || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ ot(r), V(u)) : (l && (l = !1, c = s ? Vi(r) : r), c);
	let f;
	if (o) {
		var p = se in e || le in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = No(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Pe(t), f(m)));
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
	var v = !1, y = (n & 1 ? ot : ct)(() => (v = !1, g()));
	o && V(y);
	var b = Gr;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? V(y) : i && o ? un(e) : e;
			return I(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Rr && v || b.f & 16384 ? y.v : V(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
gn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var zo = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, Bo = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function Vo(e) {
	return e != null;
}
function Ho(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? zo.width, a = e.size ?? e.height ?? zo.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? Bo(...c) : Bo("lucide", ...s, ...c), u = t.strokeWidth ?? zo["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? zo.width) / Number(t.size ?? t.width ?? zo.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(zo).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && Vo(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && Vo(t.width) && { [r("width")]: t.width },
			..."height" in t && Vo(t.height) && { [r("height")]: t.height },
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
var Uo = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, Wo = Symbol("lucide-context"), Go = () => Qe(Wo), Ko = /* @__PURE__ */ new Set([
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
]), qo = /* @__PURE__ */ ha("<svg><!><!></svg>");
function Jo(e, t) {
	$e(t, !0);
	let n = Go() ?? {}, r = Ro(t, "color", 19, () => n.color ?? "currentColor"), i = Ro(t, "size", 19, () => n.size ?? 24), a = Ro(t, "width", 19, i), o = Ro(t, "height", 19, i), s = Ro(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = Ro(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = Ro(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = Ro(t, "iconNode", 19, () => []), d = Ro(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Fo(t, Ko), m = /* @__PURE__ */ P(() => !!t.children || Uo(p)), _ = /* @__PURE__ */ P(() => Ho(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: Bo("lucide-icon", n.class),
		hasA11yProp: V(m),
		attributes: p
	})), v = /* @__PURE__ */ P(() => g(V(_), 3)), y = /* @__PURE__ */ P(() => V(v)[1]), b = /* @__PURE__ */ P(() => h(V(v)[2], () => [], !0)), x = /* @__PURE__ */ P(() => ({
		...V(y),
		class: [...V(y).class.split(" "), t.class]
	}));
	var S = qo();
	Co(S, () => ({ ...V(x) }));
	var ee = L(S);
	K(ee, 17, () => V(b), Ia, (e, t) => {
		var n = /* @__PURE__ */ P(() => g(V(t), 2));
		let r = () => V(n)[0], i = () => V(n)[1];
		var a = _a();
		Za(Sn(a), r, !0, (e, t) => {
			Co(e, () => ({ ...i() }));
		}), W(e, a);
	}), Ya(z(ee), () => t.children ?? f), M(S), W(e, S), et();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var Yo = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
Yo.node;
var Xo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zo(e, t) {
	let n = /* @__PURE__ */ Fo(t, Xo);
	Jo(e, Lo(() => n, { get icon() {
		return Yo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var Qo = {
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
Qo.node;
var $o = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function es(e, t) {
	let n = /* @__PURE__ */ Fo(t, $o);
	Jo(e, Lo(() => n, { get icon() {
		return Qo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var ts = {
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
ts.node;
var ns = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function rs(e, t) {
	let n = /* @__PURE__ */ Fo(t, ns);
	Jo(e, Lo(() => n, { get icon() {
		return ts;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var is = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
is.node;
var as = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function os(e, t) {
	let n = /* @__PURE__ */ Fo(t, as);
	Jo(e, Lo(() => n, { get icon() {
		return is;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var ss = {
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
ss.node;
var cs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ls(e, t) {
	let n = /* @__PURE__ */ Fo(t, cs);
	Jo(e, Lo(() => n, { get icon() {
		return ss;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var us = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
us.node;
var ds = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fs(e, t) {
	let n = /* @__PURE__ */ Fo(t, ds);
	Jo(e, Lo(() => n, { get icon() {
		return us;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var ps = {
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
ps.node;
var ms = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hs(e, t) {
	let n = /* @__PURE__ */ Fo(t, ms);
	Jo(e, Lo(() => n, { get icon() {
		return ps;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var gs = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
gs.node;
var _s = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function vs(e, t) {
	let n = /* @__PURE__ */ Fo(t, _s);
	Jo(e, Lo(() => n, { get icon() {
		return gs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var ys = {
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
ys.node;
var bs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function xs(e, t) {
	let n = /* @__PURE__ */ Fo(t, bs);
	Jo(e, Lo(() => n, { get icon() {
		return ys;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var Ss = {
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
Ss.node;
var Cs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ws(e, t) {
	let n = /* @__PURE__ */ Fo(t, Cs);
	Jo(e, Lo(() => n, { get icon() {
		return Ss;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var Ts = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
Ts.node;
var Es = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ds(e, t) {
	let n = /* @__PURE__ */ Fo(t, Es);
	Jo(e, Lo(() => n, { get icon() {
		return Ts;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var Os = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
Os.node;
var ks = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function As(e, t) {
	let n = /* @__PURE__ */ Fo(t, ks);
	Jo(e, Lo(() => n, { get icon() {
		return Os;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var js = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
js.node;
var Ms = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ns(e, t) {
	let n = /* @__PURE__ */ Fo(t, Ms);
	Jo(e, Lo(() => n, { get icon() {
		return js;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var Ps = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
Ps.node;
var Fs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Is(e, t) {
	let n = /* @__PURE__ */ Fo(t, Fs);
	Jo(e, Lo(() => n, { get icon() {
		return Ps;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var Ls = Array.isArray, Rs = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (Ls(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Rs(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, zs = /\s+/g, Bs = Array.isArray, Vs = (e) => typeof e != "string" || !e ? e : e.replace(zs, " ").trim(), Hs = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, Us = (...e) => {
	let t = Rs(e);
	if (t) return Hs(t) ? Vs(t) : t;
}, Ws = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, Gs = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Ks = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, qs = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? Us(n[e], r) : r;
	}
	return e;
}, Js = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Bs(r) ? Js(r, t) : r && t.push(r);
	}
}, Ys = (...e) => {
	let t = [];
	Js(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, Xs = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = Bs(t) || Bs(n) ? Ys(n, t) : typeof t == "object" && typeof n == "object" && t && n ? Xs(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, Zs = {
	twMerge: !0,
	twMergeConfig: {}
}, Qs = 256, $s = 128, ec = /* @__PURE__ */ Symbol("tv-cache-miss"), tc = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", nc = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = Ws(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, rc = (e, t) => {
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
}, ic = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = nc(c);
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
		let c = nc(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, ac = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = rc(n, i[t]), n += ",";
		}
		n += "c=", n = rc(n, i.class), n += "|cn=", n = rc(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = rc(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = rc(n, i.class), n += "|cn=", n = rc(n, i.className), n += ";";
	}
	return n;
}, oc = (e = Qs) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : ec;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, sc = (e = $s) => {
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
			return ec;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, cc = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!tc(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= sc();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== ec) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function lc() {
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
var uc = lc(), dc = (e) => {
	!Gs(e.twMergeConfig) && !Ks(e.twMergeConfig, uc.cachedTwMergeConfig) && (uc.didTwMergeConfigChange = !0, uc.cachedTwMergeConfig = e.twMergeConfig);
}, fc = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: Gs(a)
		});
	}
	return n;
}, pc = (e) => {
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
}, mc = (e) => {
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
}, hc = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, gc = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...Zs,
		...t
	}, l = e.slots !== void 0, u = n?.base ? Us(n.base, e?.base) : e?.base, d = n?.variants && !Gs(n.variants) ? Xs(i, n.variants) : i, f = n?.defaultVariants && !Gs(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	dc(c);
	let p = !n?.slots || Gs(n.slots), m = l ? p && n?.base ? Us(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : Us(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : qs({ ...n?.slots }, Gs(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || Gs(n.compoundVariants) ? a : Ys(n?.compoundVariants, a), v = !n?.compoundSlots || Gs(n.compoundSlots) ? o : Ys(n?.compoundSlots, o), y = Object.keys(d);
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
}, _c = (e) => (e.compiledVariants === null && (e.compiledVariants = fc(e.variants, e.variantKeys), e.compiledCompoundVariants = pc(e.compoundVariants), e.compiledCompoundSlots = mc(e.compoundSlots), e.compiledCompoundSlotsBySlot = hc(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), vc = [], yc = [], bc = [], xc = [], Sc = [], Cc = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, wc = (e) => e == null || e === !1, Tc = (e, t) => {
	if (!Array.isArray(e)) return e === t || wc(e) && wc(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || wc(r) && wc(t)) return !0;
	}
	return !1;
}, Ec = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = Ws(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? Ws(o);
	return e.values[s || "false"];
}, Dc = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!Tc(r[i], t[i])) return !1;
	}
	return !0;
}, Oc = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, kc = (e, t, n) => {
	let r = yc;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = Ec(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, Ac = (e, t, n, r, i) => {
	let a = yc;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = Ec(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, jc = (e, t) => {
	let n = bc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Dc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Mc = (e, t, n) => {
	let r = xc;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		Dc(a, n) && (Oc(r, e, a.source.class), Oc(r, e, a.source.className));
	}
	return r;
}, Nc = (e, t) => {
	let n = Sc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Dc(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Pc = (e, t) => {
	let { base: n, config: r } = e, i = ec, a = cc(t, r);
	return ((e) => (i === ec && (i = t(r, n)), a(i, e)));
}, Fc = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = vc, u = null, d = cc(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? jc(s, Cc(i, e)) : void 0;
		return t(r, n, kc(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (_c(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? vc);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= oc();
			let e = ic(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? ac(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === ec ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, Ic = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && _c(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = cc(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? vc, y = (e, o) => {
					let s = h ? Cc(r, e, o) : void 0, c = s ? Mc(d, u, s) : void 0, l = s ? Nc(f, s) : void 0;
					return t(n, a[d], Ac(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= oc();
						let i = ic(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === ec ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? ac(t, n) : "";
		}
		return d;
	});
}, Lc = (e, t) => {
	if (e.mode === "plain") return Pc(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? Ic(e, t) : Fc(e, t), n(r)));
}, Rc = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, zc = (e) => {
	let t = (t, n) => {
		let r = gc(t, n), i = Lc(r, e);
		return Rc(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? Xs(e, r) : e)
	};
}, Bc = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, Vc = (e, t) => ({
	classGroupId: e,
	validator: t
}), Hc = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Uc = "-", Wc = [], Gc = "arbitrary..", Kc = (e) => {
	let t = Yc(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return Jc(e);
			let n = e.split(Uc);
			return qc(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Bc(i, t) : t : i || Wc;
			}
			return n[e] || Wc;
		}
	};
}, qc = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = qc(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Uc) : e.slice(t).join(Uc), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Jc = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? Gc + r : void 0;
}, Yc = (e) => {
	let { theme: t, classGroups: n } = e;
	return Xc(n, t);
}, Xc = (e, t) => {
	let n = Hc();
	for (let r in e) Zc(e[r], n, r, t);
	return n;
}, Zc = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Qc(e[a], t, n, r);
}, Qc = (e, t, n, r) => {
	typeof e == "string" ? $c(e, t, n) : typeof e == "function" ? el(e, t, n, r) : tl(e, t, n, r);
}, $c = (e, t, n) => {
	let r = e === "" ? t : nl(t, e);
	r.classGroupId = n;
}, el = (e, t, n, r) => {
	rl(e) ? Zc(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Vc(n, e)));
}, tl = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Zc(o, nl(t, a), n, r);
	}
}, nl = (e, t) => {
	let n = e, r = t.split(Uc), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Hc(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, rl = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, il = "!", al = 58, ol = 47, sl = 91, cl = 93, ll = 40, ul = 41, dl = 33, fl = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), pl = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === al) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === ol) {
				a = s;
				continue;
			}
		}
		o === sl ? n++ : o === cl ? n-- : o === ll ? r++ : o === ul && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === dl ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === dl && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return fl(t, l, c, d);
}, ml = (e) => {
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
}, hl = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, gl = 4096, _l = 16384, vl = (e) => {
	let t = ml(e), n = yl(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = Kc(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = pl(e);
		if (a) return hl;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return hl;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + il : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > gl && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: pl,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > _l && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, yl = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, bl = 500, xl = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = vl(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > bl && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(Rs(e));
	return c.mergeString = o, c;
}, Sl = [], Cl = (e) => {
	let t = (t) => t[e] || Sl;
	return t.isThemeGetter = !0, t;
}, wl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Tl = /^\((?:(\w[\w-]*):)?(.+)\)$/i, El = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Dl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ol = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, kl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Al = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, jl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ml = Number, Nl = Number.isNaN, Pl = Number.isInteger, Fl = (e) => El.test(e), J = (e) => !!e && !Nl(Ml(e)), Il = (e) => !!e && Pl(Ml(e)), Ll = (e) => e.endsWith("%") && J(e.slice(0, -1)), Rl = (e) => Dl.test(e), zl = () => !0, Bl = (e) => Ol.test(e) && !kl.test(e), Vl = () => !1, Hl = (e) => Al.test(e), Ul = (e) => jl.test(e), Wl = (e) => !Y(e) && !X(e), Gl = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Kl = (e) => su(e, du, Vl), Y = (e) => wl.test(e), ql = (e) => su(e, fu, Bl), Jl = (e) => su(e, pu, J), Yl = (e) => su(e, hu, zl), Xl = (e) => su(e, mu, Vl), Zl = (e) => su(e, lu, Vl), Ql = (e) => su(e, uu, Ul), $l = (e) => su(e, gu, Hl), X = (e) => Tl.test(e), eu = (e) => cu(e, fu), tu = (e) => cu(e, mu), nu = (e) => cu(e, lu), ru = (e) => cu(e, du), iu = (e) => cu(e, uu), au = (e) => cu(e, gu, !0), ou = (e) => cu(e, hu, !0), su = (e, t, n) => {
	let r = wl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, cu = (e, t, n = !1) => {
	let r = Tl.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, lu = (e) => e === "position" || e === "percentage", uu = (e) => e === "image" || e === "url", du = (e) => e === "length" || e === "size" || e === "bg-size", fu = (e) => e === "length", pu = (e) => e === "number", mu = (e) => e === "family-name", hu = (e) => e === "number" || e === "weight", gu = (e) => e === "shadow", _u = () => {
	let e = Cl("color"), t = Cl("font"), n = Cl("text"), r = Cl("font-weight"), i = Cl("tracking"), a = Cl("leading"), o = Cl("breakpoint"), s = Cl("container"), c = Cl("spacing"), l = Cl("radius"), u = Cl("shadow"), d = Cl("inset-shadow"), f = Cl("text-shadow"), p = Cl("drop-shadow"), m = Cl("blur"), h = Cl("perspective"), g = Cl("aspect"), _ = Cl("ease"), v = Cl("animate"), y = () => [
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
		Fl,
		"full",
		"auto",
		...C()
	], te = () => [
		Il,
		"none",
		"subgrid",
		X,
		Y
	], ne = () => [
		"auto",
		{ span: [
			"full",
			Il,
			X,
			Y
		] },
		Il,
		X,
		Y
	], re = () => [
		Il,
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
	], T = () => ["auto", ...C()], se = () => [
		Fl,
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
	], ce = () => [
		Fl,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...C()
	], le = () => [
		Fl,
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
	], E = () => [
		e,
		X,
		Y
	], ue = () => [
		...b(),
		nu,
		Zl,
		{ position: [X, Y] }
	], de = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], fe = () => [
		"auto",
		"cover",
		"contain",
		ru,
		Kl,
		{ size: [X, Y] }
	], pe = () => [
		Ll,
		eu,
		ql
	], D = () => [
		"",
		"none",
		"full",
		l,
		X,
		Y
	], O = () => [
		"",
		J,
		eu,
		ql
	], me = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], he = () => [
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
	], k = () => [
		J,
		Ll,
		nu,
		Zl
	], ge = () => [
		"",
		"none",
		m,
		X,
		Y
	], _e = () => [
		"none",
		J,
		X,
		Y
	], ve = () => [
		"none",
		J,
		X,
		Y
	], A = () => [
		J,
		X,
		Y
	], ye = () => [
		Fl,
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
			blur: [Rl],
			breakpoint: [Rl],
			color: [zl],
			container: [Rl],
			"drop-shadow": [Rl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Wl],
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
			"inset-shadow": [Rl],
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
			radius: [Rl],
			shadow: [Rl],
			spacing: ["px", J],
			text: [Rl],
			"text-shadow": [Rl],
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
				Fl,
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
			"container-named": [Gl],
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
				Il,
				"auto",
				X,
				Y
			] }],
			basis: [{ basis: [
				Fl,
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
				Fl,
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
				Il,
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
			size: [{ size: se() }],
			"inline-size": [{ inline: ["auto", ...ce()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ce()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ce()] }],
			"block-size": [{ block: ["auto", ...le()] }],
			"min-block-size": [{ "min-block": ["auto", ...le()] }],
			"max-block-size": [{ "max-block": ["none", ...le()] }],
			w: [{ w: [
				s,
				"screen",
				...se()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...se()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...se()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...se()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...se()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...se()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				eu,
				ql
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				ou,
				Yl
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
				Ll,
				Y
			] }],
			"font-family": [{ font: [
				tu,
				Xl,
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
				Jl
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
			"placeholder-color": [{ placeholder: E() }],
			"text-color": [{ text: E() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...me(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				J,
				"from-font",
				"auto",
				X,
				ql
			] }],
			"text-decoration-color": [{ decoration: E() }],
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
				Il,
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
			"bg-position": [{ bg: ue() }],
			"bg-repeat": [{ bg: de() }],
			"bg-size": [{ bg: fe() }],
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
						Il,
						X,
						Y
					],
					radial: [
						"",
						X,
						Y
					],
					conic: [
						Il,
						X,
						Y
					]
				},
				iu,
				Ql
			] }],
			"bg-color": [{ bg: E() }],
			"gradient-from-pos": [{ from: pe() }],
			"gradient-via-pos": [{ via: pe() }],
			"gradient-to-pos": [{ to: pe() }],
			"gradient-from": [{ from: E() }],
			"gradient-via": [{ via: E() }],
			"gradient-to": [{ to: E() }],
			rounded: [{ rounded: D() }],
			"rounded-s": [{ "rounded-s": D() }],
			"rounded-e": [{ "rounded-e": D() }],
			"rounded-t": [{ "rounded-t": D() }],
			"rounded-r": [{ "rounded-r": D() }],
			"rounded-b": [{ "rounded-b": D() }],
			"rounded-l": [{ "rounded-l": D() }],
			"rounded-ss": [{ "rounded-ss": D() }],
			"rounded-se": [{ "rounded-se": D() }],
			"rounded-ee": [{ "rounded-ee": D() }],
			"rounded-es": [{ "rounded-es": D() }],
			"rounded-tl": [{ "rounded-tl": D() }],
			"rounded-tr": [{ "rounded-tr": D() }],
			"rounded-br": [{ "rounded-br": D() }],
			"rounded-bl": [{ "rounded-bl": D() }],
			"border-w": [{ border: O() }],
			"border-w-x": [{ "border-x": O() }],
			"border-w-y": [{ "border-y": O() }],
			"border-w-s": [{ "border-s": O() }],
			"border-w-e": [{ "border-e": O() }],
			"border-w-bs": [{ "border-bs": O() }],
			"border-w-be": [{ "border-be": O() }],
			"border-w-t": [{ "border-t": O() }],
			"border-w-r": [{ "border-r": O() }],
			"border-w-b": [{ "border-b": O() }],
			"border-w-l": [{ "border-l": O() }],
			"divide-x": [{ "divide-x": O() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": O() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...me(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...me(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: E() }],
			"border-color-x": [{ "border-x": E() }],
			"border-color-y": [{ "border-y": E() }],
			"border-color-s": [{ "border-s": E() }],
			"border-color-e": [{ "border-e": E() }],
			"border-color-bs": [{ "border-bs": E() }],
			"border-color-be": [{ "border-be": E() }],
			"border-color-t": [{ "border-t": E() }],
			"border-color-r": [{ "border-r": E() }],
			"border-color-b": [{ "border-b": E() }],
			"border-color-l": [{ "border-l": E() }],
			"divide-color": [{ divide: E() }],
			"outline-style": [{ outline: [
				...me(),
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
				eu,
				ql
			] }],
			"outline-color": [{ outline: E() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				au,
				$l
			] }],
			"shadow-color": [{ shadow: E() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				au,
				$l
			] }],
			"inset-shadow-color": [{ "inset-shadow": E() }],
			"ring-w": [{ ring: O() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: E() }],
			"ring-offset-w": [{ "ring-offset": [J, ql] }],
			"ring-offset-color": [{ "ring-offset": E() }],
			"inset-ring-w": [{ "inset-ring": O() }],
			"inset-ring-color": [{ "inset-ring": E() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				au,
				$l
			] }],
			"text-shadow-color": [{ "text-shadow": E() }],
			opacity: [{ opacity: [
				J,
				X,
				Y
			] }],
			"mix-blend": [{ "mix-blend": [
				...he(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": he() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": k() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": k() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": E() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": E() }],
			"mask-image-t-from-pos": [{ "mask-t-from": k() }],
			"mask-image-t-to-pos": [{ "mask-t-to": k() }],
			"mask-image-t-from-color": [{ "mask-t-from": E() }],
			"mask-image-t-to-color": [{ "mask-t-to": E() }],
			"mask-image-r-from-pos": [{ "mask-r-from": k() }],
			"mask-image-r-to-pos": [{ "mask-r-to": k() }],
			"mask-image-r-from-color": [{ "mask-r-from": E() }],
			"mask-image-r-to-color": [{ "mask-r-to": E() }],
			"mask-image-b-from-pos": [{ "mask-b-from": k() }],
			"mask-image-b-to-pos": [{ "mask-b-to": k() }],
			"mask-image-b-from-color": [{ "mask-b-from": E() }],
			"mask-image-b-to-color": [{ "mask-b-to": E() }],
			"mask-image-l-from-pos": [{ "mask-l-from": k() }],
			"mask-image-l-to-pos": [{ "mask-l-to": k() }],
			"mask-image-l-from-color": [{ "mask-l-from": E() }],
			"mask-image-l-to-color": [{ "mask-l-to": E() }],
			"mask-image-x-from-pos": [{ "mask-x-from": k() }],
			"mask-image-x-to-pos": [{ "mask-x-to": k() }],
			"mask-image-x-from-color": [{ "mask-x-from": E() }],
			"mask-image-x-to-color": [{ "mask-x-to": E() }],
			"mask-image-y-from-pos": [{ "mask-y-from": k() }],
			"mask-image-y-to-pos": [{ "mask-y-to": k() }],
			"mask-image-y-from-color": [{ "mask-y-from": E() }],
			"mask-image-y-to-color": [{ "mask-y-to": E() }],
			"mask-image-radial": [{ "mask-radial": [X, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": k() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": k() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": E() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": E() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [J] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": k() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": k() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": E() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": E() }],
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
			"mask-position": [{ mask: ue() }],
			"mask-repeat": [{ mask: de() }],
			"mask-size": [{ mask: fe() }],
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
			blur: [{ blur: ge() }],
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
				au,
				$l
			] }],
			"drop-shadow-color": [{ "drop-shadow": E() }],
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
			"backdrop-blur": [{ "backdrop-blur": ge() }],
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
			rotate: [{ rotate: _e() }],
			"rotate-x": [{ "rotate-x": _e() }],
			"rotate-y": [{ "rotate-y": _e() }],
			"rotate-z": [{ "rotate-z": _e() }],
			scale: [{ scale: ve() }],
			"scale-x": [{ "scale-x": ve() }],
			"scale-y": [{ "scale-y": ve() }],
			"scale-z": [{ "scale-z": ve() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: A() }],
			"skew-x": [{ "skew-x": A() }],
			"skew-y": [{ "skew-y": A() }],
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
			translate: [{ translate: ye() }],
			"translate-x": [{ "translate-x": ye() }],
			"translate-y": [{ "translate-y": ye() }],
			"translate-z": [{ "translate-z": ye() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Il,
				X,
				Y
			] }],
			accent: [{ accent: E() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: E() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": E() }],
			"scrollbar-track-color": [{ "scrollbar-track": E() }],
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
			fill: [{ fill: ["none", ...E()] }],
			"stroke-w": [{ stroke: [
				J,
				eu,
				ql,
				Jl
			] }],
			stroke: [{ stroke: ["none", ...E()] }],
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
}, vu = (e, { extend: t = {}, override: n = {} }) => (bu(e.theme, n.theme), bu(e.classGroups, n.classGroups), bu(e.conflictingClassGroups, n.conflictingClassGroups), bu(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), yu(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), yu(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), xu(e.theme, t.theme), xu(e.classGroups, t.classGroups), xu(e.conflictingClassGroups, t.conflictingClassGroups), xu(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), Su(e, t, "postfixLookupClassGroups"), Su(e, t, "orderSensitiveModifiers"), e), yu = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, bu = (e, t) => {
	if (t) for (let n in t) yu(e, n, t[n]);
}, xu = (e, t) => {
	if (t) for (let n in t) Su(e, t, n);
}, Su = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, Cu = (e) => xl(e ? typeof e == "function" ? () => e(_u()) : () => vu(_u(), e) : _u), wu = (e) => {
	if (Gs(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !Gs(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, Tu = (e) => {
	let t = Cu(wu(e));
	return (e) => t.mergeString(e);
}, Eu, Du = () => (Eu ||= Cu(), Eu), Ou = () => ((!uc.cachedTwMerge || uc.didTwMergeConfigChange) && (uc.didTwMergeConfigChange = !1, uc.cachedTwMerge = Tu(uc.cachedTwMergeConfig)), uc.cachedTwMerge), ku = (e) => {
	let t = e?.twMergeConfig;
	t && !Gs(t) && (Ks(t, uc.cachedTwMergeConfig) || (uc.cachedTwMergeConfig = t, uc.didTwMergeConfigChange = !0));
}, Au = (e) => Rs(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var ju = uc.reset.bind(uc);
uc.reset = () => {
	Eu = void 0, ju();
};
var Mu = (e, t) => {
	let n = Au(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (ku(t), (t?.twMergeConfig && !Gs(t.twMergeConfig) ? Ou() : Du().mergeString)(n) || void 0);
}, Nu = zc((e, ...t) => Mu(t, e)), Pu = Nu.tv;
Nu.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Fu = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Iu = (e, t) => ({
	classGroupId: e,
	validator: t
}), Lu = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Ru = "-", zu = [], Bu = "arbitrary..", Vu = (e) => {
	let t = Wu(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Uu(e);
			let n = e.split(Ru);
			return Hu(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Fu(i, t) : t : i || zu;
			}
			return n[e] || zu;
		}
	};
}, Hu = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Hu(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Ru) : e.slice(t).join(Ru), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Uu = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Bu + r : void 0;
})(), Wu = (e) => {
	let { theme: t, classGroups: n } = e;
	return Gu(n, t);
}, Gu = (e, t) => {
	let n = Lu();
	for (let r in e) Ku(e[r], n, r, t);
	return n;
}, Ku = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) qu(e[a], t, n, r);
}, qu = (e, t, n, r) => {
	typeof e == "string" ? Ju(e, t, n) : typeof e == "function" ? Yu(e, t, n, r) : Xu(e, t, n, r);
}, Ju = (e, t, n) => {
	let r = e === "" ? t : Zu(t, e);
	r.classGroupId = n;
}, Yu = (e, t, n, r) => {
	Qu(e) ? Ku(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Iu(n, e)));
}, Xu = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Ku(o, Zu(t, a), n, r);
	}
}, Zu = (e, t) => {
	let n = e, r = t.split(Ru), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Lu(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Qu = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, $u = (e) => {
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
}, ed = "!", td = ":", nd = [], rd = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), id = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === td) {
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
		s.endsWith(ed) ? (c = s.slice(0, -1), l = !0) : s.startsWith(ed) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(ed) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return rd(t, l, c, d);
	};
	if (t) {
		let e = t + td, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : rd(nd, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, ad = (e) => {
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
}, od = (e) => ({
	cache: $u(e.cacheSize),
	parseClassName: id(e),
	sortModifiers: ad(e),
	postfixLookupClassGroupIds: sd(e),
	...Vu(e)
}), sd = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, cd = /\s+/, ld = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(cd), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + ed : _, y = v + g;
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
}, ud = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = dd(n)) && (i && (i += " "), i += r);
	return i;
}, dd = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = dd(e[r])) && (n && (n += " "), n += t);
	return n;
}, fd = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = od(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = ld(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(ud(...e));
}, pd = [], md = (e) => {
	let t = (t) => t[e] || pd;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, hd = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, gd = /^\((?:(\w[\w-]*):)?(.+)\)$/i, _d = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, vd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, yd = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, bd = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, xd = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Sd = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Cd = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, wd = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Td = (e) => _d.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), Ed = (e) => !!e && Number.isInteger(Number(e)), Dd = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Od = (e) => vd.test(e), kd = () => !0, Ad = (e) => (yd.test(e) || bd.test(e)) && !xd.test(e), jd = (e) => Sd.test(e) && !xd.test(e), Md = () => !1, Nd = (e) => Cd.test(e), Pd = (e) => wd.test(e), Fd = (e) => !Q(e) && !$(e), Id = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Ld = (e) => ef(e, af, Md), Q = (e) => hd.test(e), Rd = (e) => ef(e, of, Ad), zd = (e) => ef(e, sf, jd), Bd = (e) => ef(e, cf, Z), Vd = (e) => ef(e, uf, kd), Hd = (e) => ef(e, lf, Md), Ud = (e) => ef(e, nf, Md), Wd = (e) => ef(e, rf, Pd), Gd = (e) => ef(e, df, Nd), $ = (e) => gd.test(e), Kd = (e) => tf(e, of), qd = (e) => tf(e, sf, !0), Jd = (e) => tf(e, lf), Yd = (e) => tf(e, nf), Xd = (e) => tf(e, af), Zd = (e) => tf(e, rf), Qd = (e) => tf(e, df, !0), $d = (e) => tf(e, uf, !0), ef = (e, t, n) => {
	let r = hd.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, tf = (e, t, n = !1) => {
	let r = gd.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, nf = (e) => e === "position" || e === "percentage", rf = (e) => e === "image" || e === "url", af = (e) => e === "length" || e === "size" || e === "bg-size", of = (e) => e === "length", sf = (e) => e !== "color", cf = (e) => e === "number", lf = (e) => e === "family-name", uf = (e) => e === "number" || e === "weight", df = (e) => e === "shadow", ff = /*#__PURE__*/ fd(() => {
	let e = md("color"), t = md("font"), n = md("text"), r = md("font-weight"), i = md("tracking"), a = md("leading"), o = md("breakpoint"), s = md("container"), c = md("spacing"), l = md("radius"), u = md("shadow"), d = md("inset-shadow"), f = md("text-shadow"), p = md("drop-shadow"), m = md("blur"), h = md("perspective"), g = md("aspect"), _ = md("ease"), v = md("animate"), y = () => [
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
		Td,
		"full",
		"auto",
		...C()
	], te = () => [
		Ed,
		"none",
		"subgrid",
		$,
		Q
	], ne = () => [
		"auto",
		{ span: [
			"full",
			Ed,
			$,
			Q
		] },
		Ed,
		$,
		Q
	], re = () => [
		Ed,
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
	], T = () => ["auto", ...C()], se = () => [
		Td,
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
	], ce = () => [
		s,
		Td,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...C()
	], le = () => [
		Td,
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
	], E = () => [
		e,
		$,
		Q
	], ue = () => [
		...b(),
		Yd,
		Ud,
		{ position: [$, Q] }
	], de = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], fe = () => [
		"auto",
		"cover",
		"contain",
		Xd,
		Ld,
		{ size: [$, Q] }
	], pe = () => [
		Dd,
		Kd,
		Rd
	], D = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], O = () => [
		"",
		Z,
		Kd,
		Rd
	], me = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], he = () => [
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
	], k = () => [
		Z,
		Dd,
		qd,
		zd
	], ge = () => [
		"",
		"none",
		m,
		$,
		Q
	], _e = () => [
		"none",
		Z,
		$,
		Q
	], ve = () => [
		"none",
		Z,
		$,
		Q
	], A = () => [
		Z,
		$,
		Q
	], ye = () => [
		Td,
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
			blur: [Od],
			breakpoint: [Od],
			color: [kd],
			container: [Od],
			"drop-shadow": [Od],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Fd],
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
			"inset-shadow": [Od],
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
			radius: [Od],
			shadow: [Od],
			spacing: ["px", Z],
			text: [Od],
			"text-shadow": [Od],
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
				Td,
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
			"container-named": [Id],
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
				Ed,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Td,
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
				Td,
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
				Ed,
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
			size: [{ size: se() }],
			"inline-size": [{ inline: ["auto", ...ce()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ce()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ce()] }],
			"block-size": [{ block: ["auto", ...le()] }],
			"min-block-size": [{ "min-block": ["auto", ...le()] }],
			"max-block-size": [{ "max-block": ["none", ...le()] }],
			w: [{ w: [
				s,
				"screen",
				...se()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...se()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...se()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...se()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...se()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...se()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Kd,
				Rd
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				$d,
				Vd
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
				Dd,
				$,
				Q
			] }],
			"font-family": [{ font: [
				Jd,
				Hd,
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
			"placeholder-color": [{ placeholder: E() }],
			"text-color": [{ text: E() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...me(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				Kd,
				Yd,
				Rd
			] }],
			"text-decoration-color": [{ decoration: E() }],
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
				Ed,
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
			"bg-position": [{ bg: ue() }],
			"bg-repeat": [{ bg: de() }],
			"bg-size": [{ bg: fe() }],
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
						Ed,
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
						Ed,
						$,
						Q
					]
				},
				Zd,
				Wd
			] }],
			"bg-color": [{ bg: E() }],
			"gradient-from-pos": [{ from: pe() }],
			"gradient-via-pos": [{ via: pe() }],
			"gradient-to-pos": [{ to: pe() }],
			"gradient-from": [{ from: E() }],
			"gradient-via": [{ via: E() }],
			"gradient-to": [{ to: E() }],
			rounded: [{ rounded: D() }],
			"rounded-s": [{ "rounded-s": D() }],
			"rounded-e": [{ "rounded-e": D() }],
			"rounded-t": [{ "rounded-t": D() }],
			"rounded-r": [{ "rounded-r": D() }],
			"rounded-b": [{ "rounded-b": D() }],
			"rounded-l": [{ "rounded-l": D() }],
			"rounded-ss": [{ "rounded-ss": D() }],
			"rounded-se": [{ "rounded-se": D() }],
			"rounded-ee": [{ "rounded-ee": D() }],
			"rounded-es": [{ "rounded-es": D() }],
			"rounded-tl": [{ "rounded-tl": D() }],
			"rounded-tr": [{ "rounded-tr": D() }],
			"rounded-br": [{ "rounded-br": D() }],
			"rounded-bl": [{ "rounded-bl": D() }],
			"border-w": [{ border: O() }],
			"border-w-x": [{ "border-x": O() }],
			"border-w-y": [{ "border-y": O() }],
			"border-w-s": [{ "border-s": O() }],
			"border-w-e": [{ "border-e": O() }],
			"border-w-bs": [{ "border-bs": O() }],
			"border-w-be": [{ "border-be": O() }],
			"border-w-t": [{ "border-t": O() }],
			"border-w-r": [{ "border-r": O() }],
			"border-w-b": [{ "border-b": O() }],
			"border-w-l": [{ "border-l": O() }],
			"divide-x": [{ "divide-x": O() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": O() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...me(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...me(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: E() }],
			"border-color-x": [{ "border-x": E() }],
			"border-color-y": [{ "border-y": E() }],
			"border-color-s": [{ "border-s": E() }],
			"border-color-e": [{ "border-e": E() }],
			"border-color-bs": [{ "border-bs": E() }],
			"border-color-be": [{ "border-be": E() }],
			"border-color-t": [{ "border-t": E() }],
			"border-color-r": [{ "border-r": E() }],
			"border-color-b": [{ "border-b": E() }],
			"border-color-l": [{ "border-l": E() }],
			"divide-color": [{ divide: E() }],
			"outline-style": [{ outline: [
				...me(),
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
				Kd,
				Rd
			] }],
			"outline-color": [{ outline: E() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Qd,
				Gd
			] }],
			"shadow-color": [{ shadow: E() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Qd,
				Gd
			] }],
			"inset-shadow-color": [{ "inset-shadow": E() }],
			"ring-w": [{ ring: O() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: E() }],
			"ring-offset-w": [{ "ring-offset": [Z, Rd] }],
			"ring-offset-color": [{ "ring-offset": E() }],
			"inset-ring-w": [{ "inset-ring": O() }],
			"inset-ring-color": [{ "inset-ring": E() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Qd,
				Gd
			] }],
			"text-shadow-color": [{ "text-shadow": E() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...he(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": he() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": k() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": k() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": E() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": E() }],
			"mask-image-t-from-pos": [{ "mask-t-from": k() }],
			"mask-image-t-to-pos": [{ "mask-t-to": k() }],
			"mask-image-t-from-color": [{ "mask-t-from": E() }],
			"mask-image-t-to-color": [{ "mask-t-to": E() }],
			"mask-image-r-from-pos": [{ "mask-r-from": k() }],
			"mask-image-r-to-pos": [{ "mask-r-to": k() }],
			"mask-image-r-from-color": [{ "mask-r-from": E() }],
			"mask-image-r-to-color": [{ "mask-r-to": E() }],
			"mask-image-b-from-pos": [{ "mask-b-from": k() }],
			"mask-image-b-to-pos": [{ "mask-b-to": k() }],
			"mask-image-b-from-color": [{ "mask-b-from": E() }],
			"mask-image-b-to-color": [{ "mask-b-to": E() }],
			"mask-image-l-from-pos": [{ "mask-l-from": k() }],
			"mask-image-l-to-pos": [{ "mask-l-to": k() }],
			"mask-image-l-from-color": [{ "mask-l-from": E() }],
			"mask-image-l-to-color": [{ "mask-l-to": E() }],
			"mask-image-x-from-pos": [{ "mask-x-from": k() }],
			"mask-image-x-to-pos": [{ "mask-x-to": k() }],
			"mask-image-x-from-color": [{ "mask-x-from": E() }],
			"mask-image-x-to-color": [{ "mask-x-to": E() }],
			"mask-image-y-from-pos": [{ "mask-y-from": k() }],
			"mask-image-y-to-pos": [{ "mask-y-to": k() }],
			"mask-image-y-from-color": [{ "mask-y-from": E() }],
			"mask-image-y-to-color": [{ "mask-y-to": E() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": k() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": k() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": E() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": E() }],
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
			"mask-image-conic-from-pos": [{ "mask-conic-from": k() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": k() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": E() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": E() }],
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
			"mask-position": [{ mask: ue() }],
			"mask-repeat": [{ mask: de() }],
			"mask-size": [{ mask: fe() }],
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
			blur: [{ blur: ge() }],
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
				Qd,
				Gd
			] }],
			"drop-shadow-color": [{ "drop-shadow": E() }],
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
			"backdrop-blur": [{ "backdrop-blur": ge() }],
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
			rotate: [{ rotate: _e() }],
			"rotate-x": [{ "rotate-x": _e() }],
			"rotate-y": [{ "rotate-y": _e() }],
			"rotate-z": [{ "rotate-z": _e() }],
			scale: [{ scale: ve() }],
			"scale-x": [{ "scale-x": ve() }],
			"scale-y": [{ "scale-y": ve() }],
			"scale-z": [{ "scale-z": ve() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: A() }],
			"skew-x": [{ "skew-x": A() }],
			"skew-y": [{ "skew-y": A() }],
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
			translate: [{ translate: ye() }],
			"translate-x": [{ "translate-x": ye() }],
			"translate-y": [{ "translate-y": ye() }],
			"translate-z": [{ "translate-z": ye() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				Ed,
				$,
				Q
			] }],
			accent: [{ accent: E() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: E() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": E() }],
			"scrollbar-track-color": [{ "scrollbar-track": E() }],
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
			fill: [{ fill: ["none", ...E()] }],
			"stroke-w": [{ stroke: [
				Z,
				Kd,
				Rd,
				Bd
			] }],
			stroke: [{ stroke: ["none", ...E()] }],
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
}), pf = (...e) => ff(ka(e)), mf = Pu({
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
}), hf = /* @__PURE__ */ new Set([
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
]), gf = /* @__PURE__ */ U("<a><!></a>"), _f = /* @__PURE__ */ U("<button><!></button>");
function vf(e, t) {
	$e(t, !0);
	let n = Ro(t, "variant", 3, "default"), r = Ro(t, "size", 3, "default"), i = Ro(t, "ref", 15, null), a = Ro(t, "href", 3, void 0), o = Ro(t, "type", 3, "button"), s = /* @__PURE__ */ Fo(t, hf);
	var c = _a(), l = Sn(c), u = (e) => {
		var o = gf();
		Co(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => pf(mf({
			variant: n(),
			size: r()
		}), t.class)]), Ya(L(o), () => t.children ?? f), M(o), jo(o, (e) => i(e), () => i()), W(e, o);
	}, d = (e) => {
		var a = _f();
		Co(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => pf(mf({
			variant: n(),
			size: r()
		}), t.class)]), Ya(L(a), () => t.children ?? f), M(a), jo(a, (e) => i(e), () => i()), W(e, a);
	};
	Ta(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), W(e, c), et();
}
// src/AppearanceControls.svelte
var yf = /* @__PURE__ */ U("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), bf = /* @__PURE__ */ U("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), xf = /* @__PURE__ */ U("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function Sf(e, t) {
	$e(t, !0);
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
	], o = /* @__PURE__ */ F("forest"), s = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ P(() => V(s) ? "dark" : "light"), l = /* @__PURE__ */ P(() => a.find((e) => e.value === V(o)) ?? a[0]), u, d = /* @__PURE__ */ F(null);
	function f() {
		n.dataset.palette = V(o), n.dataset.theme = V(s) ? "dark" : "light";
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
			localStorage.setItem(i, `${V(o)}:${V(s) ? "dark" : "light"}`);
		} catch {}
	}
	p();
	var h = xf();
	ra("pageshow", pn, (e) => {
		e.persisted && p();
	});
	var g = L(h);
	vf(g, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return V(d);
		},
		set ref(e) {
			I(d, e, !0);
		},
		children: (e, t) => {
			var n = yf(), i = Sn(n), a = z(i);
			B(() => {
				q(i, "data-palette", V(o)), q(i, "data-theme", V(c)), G(a, ` ${r ? "配色" : "Palette"} · ${V(l).label ?? ""}`);
			}), W(e, n);
		},
		$$slots: { default: !0 }
	});
	var _ = z(g, 2), v = L(_);
	K(v, 21, () => a, (e) => e.value, (e, t) => {
		var n = bf(), r = L(n), i = R(z(r, 2), !0);
		M(n), B(() => {
			q(n, "aria-pressed", V(t).value === V(o)), q(r, "data-palette", V(t).value), q(r, "data-theme", V(c)), G(i, V(t).label);
		}), H("click", n, () => {
			I(o, V(t).value, !0), m(), u.hidePopover(), V(d)?.focus();
		}), W(e, n);
	}), M(v), M(_), jo(_, (e) => u = e, () => u);
	var y = z(_, 2);
	{
		let e = /* @__PURE__ */ P(() => V(s) ? "default" : "outline");
		vf(y, {
			id: "theme-mode",
			get variant() {
				return V(e);
			},
			get "aria-pressed"() {
				return V(s);
			},
			onclick: () => {
				I(s, !V(s)), m();
			},
			children: (e, t) => {
				N();
				var n = ga();
				B(() => G(n, r ? "深色模式" : "Dark mode")), W(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	M(h), B(() => {
		q(h, "aria-label", r ? "外观设置" : "Appearance"), q(_, "aria-label", r ? "选择配色" : "Choose palette");
	}), W(e, h), et();
}
ia(["click"]);
// src/model.ts
var Cf = [
	"待办",
	"进行中",
	"待验收",
	"已完成"
], wf = "portico.personal-workbench.v1";
function Tf(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
var Ef = {
	t1: "12",
	t2: "20",
	t3: "22",
	t4: "15",
	t5: "20",
	t6: "24",
	t7: "25",
	t8: "28"
};
function Df(e, t) {
	let n = t.slice(0, 7);
	for (let t of e) t.dueDate === void 0 && Object.hasOwn(Ef, t.id) && (t.dueDate = `${n}-${Ef[t.id]}`);
}
function Of() {
	let e = Tf(), t = [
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
			priority: "高",
			urgent: !0,
			dueDate: e,
			dueTime: "18:00"
		},
		{
			id: "t5",
			title: "汇总试用反馈",
			project: "p2",
			status: "进行中",
			priority: "普通",
			urgent: !0,
			dueDate: e,
			dueTime: "17:00"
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
	];
	return Df(t, e), {
		tasks: t,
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
function kf() {
	try {
		let e = localStorage.getItem(wf);
		if (e) {
			let t = JSON.parse(e), n = Tf();
			for (let e of t.schedule) e.date ??= n;
			return Df(t.tasks, n), t;
		}
	} catch {}
	return Of();
}
function Af(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "已完成").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/Overview.svelte
var jf = /* @__PURE__ */ U("<button type=\"button\"><i><!></i><span> </span><strong> </strong></button>"), Mf = /* @__PURE__ */ U("<li><time> </time><span> </span></li>"), Nf = /* @__PURE__ */ U("<li>今天暂无安排。</li>"), Pf = /* @__PURE__ */ U("<li><div><span> </span><strong> </strong></div><progress max=\"100\"></progress></li>"), Ff = /* @__PURE__ */ U("<li><div aria-hidden=\"true\"><i></i></div><span> </span><strong> </strong></li>"), If = /* @__PURE__ */ U("<li><i aria-hidden=\"true\"></i><span> </span><strong> </strong></li>"), Lf = /* @__PURE__ */ U("<div class=\"pw-stats\" aria-label=\"工作概况\"></div> <div class=\"pw-overview\"><section class=\"pw-card\" aria-labelledby=\"today-title\"><div class=\"pw-card-head\"><h2 id=\"today-title\">今日行动</h2><!></div> <ol class=\"pw-timeline\"></ol></section> <section class=\"pw-card\" aria-labelledby=\"projects-title\"><div class=\"pw-card-head\"><h2 id=\"projects-title\">项目进度</h2><!></div> <ul class=\"pw-progress-list\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"task-chart-title\"><div class=\"pw-card-head\"><h2 id=\"task-chart-title\">任务状态分布</h2><!></div> <ul class=\"pw-bars\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"time-chart-title\"><div class=\"pw-card-head\"><h2 id=\"time-chart-title\">时间投入</h2><span class=\"pw-muted\">示例计划</span></div> <div class=\"pw-time\"><div class=\"pw-donut\" aria-hidden=\"true\"><span><strong> </strong>小时</span></div> <ul class=\"pw-legend\"></ul></div></section></div> <section class=\"pw-card pw-quick\" aria-labelledby=\"quick-title\"><h2 id=\"quick-title\">快捷入口</h2> <div class=\"pw-actions\"><!> <!> <!></div></section>", 1);
function Rf(e, t) {
	$e(t, !0);
	let n = /* @__PURE__ */ P(() => Cf.map((e) => t.data.tasks.filter((t) => t.status === e).length)), r = /* @__PURE__ */ P(() => Math.max(...V(n), 1)), i = /* @__PURE__ */ P(() => t.today.slice(0, 5)), a = /* @__PURE__ */ P(() => [
		{
			number: t.data.tasks.length - V(n)[3],
			label: "待处理任务",
			panel: "tasks",
			icon: es
		},
		{
			number: t.data.projects.length,
			label: "跟进项目",
			panel: "projects",
			icon: ls
		},
		{
			number: t.today.length,
			label: "今日安排",
			panel: "schedule",
			icon: hs
		},
		{
			number: t.data.files.length,
			label: "资料归档",
			panel: "files",
			icon: fs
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
	var u = Lf(), d = Sn(u);
	K(d, 21, () => V(a), (e) => e.panel, (e, n) => {
		var r = jf(), i = L(r);
		Xa(L(i), () => V(n).icon, (e, t) => {
			t(e, {
				size: 18,
				"aria-hidden": "true"
			});
		}), M(i);
		var a = z(i), o = R(a, !0), s = R(z(a), !0);
		M(r), B(() => {
			G(o, V(n).label), G(s, V(n).number);
		}), H("click", r, () => t.open(V(n).panel, { pending: V(n).panel === "tasks" })), W(e, r);
	}), M(d);
	var f = z(d, 2), p = L(f), m = L(p);
	vf(z(L(m)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("schedule"),
		children: (e, t) => {
			N(), W(e, ga("查看日程"));
		},
		$$slots: { default: !0 }
	}), M(m);
	var h = z(m, 2);
	K(h, 21, () => V(i), (e) => e.id, (e, t) => {
		var n = Mf(), r = L(n), i = R(r, !0), a = R(z(r), !0);
		M(n), B(() => {
			q(r, "datetime", V(t).time), G(i, V(t).time), G(a, V(t).title);
		}), W(e, n);
	}, (e) => {
		W(e, Nf());
	}), M(h), M(p);
	var g = z(p, 2), _ = L(g);
	vf(z(L(_)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("projects"),
		children: (e, t) => {
			N(), W(e, ga("查看项目"));
		},
		$$slots: { default: !0 }
	}), M(_);
	var v = z(_, 2);
	K(v, 21, () => t.data.projects.slice(0, 5), (e) => e.id, (e, n) => {
		let r = /* @__PURE__ */ P(() => Af(t.data.tasks, V(n).id));
		var i = Pf(), a = L(i), o = L(a), s = R(o, !0), c = R(z(o));
		M(a);
		var l = z(a);
		M(i), B(() => {
			G(s, V(n).name), G(c, `${V(r).percent ?? ""}%`), bo(l, V(r).percent), q(l, "aria-label", V(n).name);
		}), W(e, i);
	}), M(v), M(g);
	var y = z(g, 2), b = L(y);
	vf(z(L(b)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("tasks"),
		children: (e, t) => {
			N(), W(e, ga("查看清单"));
		},
		$$slots: { default: !0 }
	}), M(b);
	var x = z(b, 2);
	K(x, 22, () => Cf, (e) => e, (e, t, i) => {
		var a = Ff(), o = L(a), s = L(o);
		let c;
		M(o);
		var l = z(o), u = R(l, !0), d = R(z(l));
		M(a), B(() => {
			c = to(s, "", c, {
				"--bar-height": V(n)[V(i)] / V(r) * 100 + "%",
				"--bar-color": "var(--chart-" + (V(i) + 1) + ")"
			}), G(u, t), G(d, `${V(n)[V(i)] ?? ""} 项`);
		}), W(e, a);
	}), M(x), M(y);
	var S = z(y, 2), ee = z(L(S), 2), C = L(ee);
	let w;
	var te = L(C), ne = R(L(te), !0);
	N(), M(te), M(C);
	var re = z(C, 2);
	K(re, 21, () => o, (e) => e.title, (e, t) => {
		var n = If(), r = L(n);
		let i;
		var a = z(r), o = R(a, !0), s = R(z(a));
		M(n), B(() => {
			i = to(r, "", i, { background: V(t).color }), G(o, V(t).title), G(s, `${V(t).hours ?? ""} 小时`);
		}), W(e, n);
	}), M(re), M(ee), M(S), M(f);
	var ie = z(f, 2), ae = z(L(ie), 2), oe = L(ae);
	vf(oe, {
		variant: "outline",
		onclick: () => t.open("projects", { create: !0 }),
		children: (e, t) => {
			N(), W(e, ga("新建项目"));
		},
		$$slots: { default: !0 }
	});
	var T = z(oe, 2);
	vf(T, {
		variant: "outline",
		onclick: () => t.open("files", { create: !0 }),
		children: (e, t) => {
			N(), W(e, ga("登记资料"));
		},
		$$slots: { default: !0 }
	}), vf(z(T, 2), {
		variant: "outline",
		onclick: () => t.open("reviews", { create: !0 }),
		children: (e, t) => {
			N(), W(e, ga("发起复盘"));
		},
		$$slots: { default: !0 }
	}), M(ae), M(ie), B(() => {
		w = to(C, "", w, { background: "conic-gradient(" + l + ")" }), G(ne, s);
	}), W(e, u), et();
}
ia(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var zf = {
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
zf.node;
var Bf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vf(e, t) {
	let n = /* @__PURE__ */ Fo(t, Bf);
	Jo(e, Lo(() => n, { get icon() {
		return zf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/layout-grid.svelte
var Hf = {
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
Hf.node;
var Uf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Wf(e, t) {
	let n = /* @__PURE__ */ Fo(t, Uf);
	Jo(e, Lo(() => n, { get icon() {
		return Hf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var Gf = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
Gf.node;
var Kf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function qf(e, t) {
	let n = /* @__PURE__ */ Fo(t, Kf);
	Jo(e, Lo(() => n, { get icon() {
		return Gf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var Jf = {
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
Jf.node;
var Yf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Xf(e, t) {
	let n = /* @__PURE__ */ Fo(t, Yf);
	Jo(e, Lo(() => n, { get icon() {
		return Jf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var Zf = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
Zf.node;
var Qf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function $f(e, t) {
	let n = /* @__PURE__ */ Fo(t, Qf);
	Jo(e, Lo(() => n, { get icon() {
		return Zf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var ep = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { d: "M9 18h6" }],
		["path", { d: "M10 22h4" }]
	]
};
ep.node;
var tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function np(e, t) {
	let n = /* @__PURE__ */ Fo(t, tp);
	Jo(e, Lo(() => n, { get icon() {
		return ep;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var rp = {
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
rp.node;
var ip = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ap(e, t) {
	let n = /* @__PURE__ */ Fo(t, ip);
	Jo(e, Lo(() => n, { get icon() {
		return rp;
	} }));
}
// src/QuadrantArt.svelte
var op = /* @__PURE__ */ ha("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), sp = /* @__PURE__ */ ha("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), cp = /* @__PURE__ */ ha("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), lp = /* @__PURE__ */ ha("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), up = /* @__PURE__ */ ha("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function dp(e, t) {
	var n = up(), r = z(L(n)), i = (e) => {
		var t = op();
		N(3), W(e, t);
	}, a = (e) => {
		var t = sp();
		N(4), W(e, t);
	}, o = (e) => {
		var t = cp();
		N(5), W(e, t);
	}, s = (e) => {
		W(e, lp());
	};
	Ta(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), M(n), W(e, n);
}
// src/Tasks.svelte
var fp = /* @__PURE__ */ U("<option> </option>"), pp = /* @__PURE__ */ U("<li class=\"pw-task\" tabindex=\"-1\"><span><strong> </strong><small> </small></span> <select></select></li>"), mp = /* @__PURE__ */ U("<button type=\"button\" role=\"tab\"><!> </button>"), hp = /* @__PURE__ */ U("<li class=\"pw-muted\">暂无任务</li>"), gp = /* @__PURE__ */ U("<section class=\"pw-card\"><div class=\"pw-card-head\"><h2> </h2><span class=\"pw-muted\"> </span></div> <ul></ul></section>"), _p = /* @__PURE__ */ U("<div class=\"pw-board\"></div>"), vp = /* @__PURE__ */ U("<span class=\"pw-quadrant-count\"> </span>"), yp = /* @__PURE__ */ U("<small> </small>"), bp = /* @__PURE__ */ U("<span class=\"sr-only\">截止日期：</span> <time> </time>", 1), xp = /* @__PURE__ */ U("<span>未设日期</span>"), Sp = /* @__PURE__ */ U("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), Cp = /* @__PURE__ */ U("<span>当前没有紧急的重要任务</span>"), wp = /* @__PURE__ */ U("<span>可考虑分配给团队成员</span>"), Tp = /* @__PURE__ */ U("<li class=\"pw-quadrant-empty\"><!> <strong>暂无任务</strong> <!> <!></li>"), Ep = /* @__PURE__ */ U("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!>添加任务</button></footer>", 1), Dp = /* @__PURE__ */ U("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\">查看全部 <!></button></footer>"), Op = /* @__PURE__ */ U("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h2 tabindex=\"-1\"> </h2> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), kp = /* @__PURE__ */ U("<div class=\"pw-matrix-tools\"><p><!>重要且紧急的任务优先处理，重要但不紧急的任务制定计划。</p> <button type=\"button\"><!>重置视图</button></div>"), Ap = /* @__PURE__ */ U("<p class=\"pw-task-detail-description\"> </p>"), jp = /* @__PURE__ */ U("<li> </li>"), Mp = /* @__PURE__ */ U("<ul class=\"pw-task-tags\" aria-label=\"任务标签\"></ul>"), Np = /* @__PURE__ */ U("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), Pp = /* @__PURE__ */ U("<fieldset class=\"pw-task-checklist\"><legend>任务清单（子任务）</legend> <!></fieldset>"), Fp = /* @__PURE__ */ U("<button type=\"button\"> </button>"), Ip = /* @__PURE__ */ U("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label>截止日期（可选） <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend>移至象限</legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\">关闭</button></div>"), Lp = /* @__PURE__ */ U("<div class=\"pw-matrix\"><div class=\"pw-matrix-axis pw-matrix-x\" aria-hidden=\"true\"><strong>紧急程度</strong><span class=\"pw-axis-tag\">不紧急</span><i></i><span class=\"pw-axis-tag pw-axis-urgent\">紧急</span></div> <div class=\"pw-matrix-axis pw-matrix-y\" aria-hidden=\"true\"><span class=\"pw-axis-tag\">高</span><i></i><strong>重要程度</strong><i></i><span class=\"pw-axis-tag\">低</span></div> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Rp = /* @__PURE__ */ U("<p class=\"sr-only\" role=\"status\"> </p> <div class=\"pw-board-panel\"><div class=\"pw-board-toolbar\"><div class=\"pw-board-tabs\" role=\"tablist\" aria-label=\"任务看板视图\"></div> <a href=\"#tasks\"><!>任务清单</a> <a href=\"#schedule\"><!>日历视图</a> <div class=\"pw-board-actions\"><!></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></div>", 1);
function zp(e, t) {
	$e(t, !0);
	let n = (e, n = f) => {
		var r = pp(), i = L(r), a = L(i), o = R(a, !0), s = R(z(a));
		M(i);
		var c = z(i, 2);
		K(c, 20, () => Cf, (e) => e, (e, t) => {
			var n = fp(), r = R(n, !0), i = {};
			B(() => {
				G(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), W(e, n);
		}), M(c);
		var l;
		oo(c), M(r), B((e) => {
			q(r, "id", "pw-item-" + n().id), G(o, n().title), G(s, `${e ?? ""}${n().priority === "高" ? " · 重要" : ""}${n().urgent ? " · 紧急" : ""}`), q(c, "aria-label", n().title + "的状态"), l !== (l = n().status) && (c.value = (c.__value = l) ?? "", ao(c, l));
		}, [() => t.projects.find((e) => e.id === n().project)?.name ?? "无关联项目"]), H("change", c, ({ currentTarget: e }) => {
			let t = e.value;
			m(e, n(), {
				status: t,
				statusBeforeCompletion: void 0
			}, t);
		}), W(e, r);
	}, r = [{
		id: "status",
		label: "任务看板",
		icon: Vf
	}, {
		id: "matrix",
		label: "重要·紧急矩阵",
		icon: Wf
	}], i = [
		{
			id: "plan",
			title: "② 计划做",
			label: "重要 · 不紧急",
			detail: "提前规划，持续推进",
			icon: hs,
			priority: "高",
			urgent: !1
		},
		{
			id: "first",
			title: "① 立即做",
			label: "重要 · 紧急",
			detail: "优先处理，尽快完成",
			icon: qf,
			priority: "高",
			urgent: !0
		},
		{
			id: "later",
			title: "④ 减少做",
			label: "不重要 · 不紧急",
			detail: "适当精简，减少投入",
			icon: Xf,
			priority: "普通",
			urgent: !1
		},
		{
			id: "urgent",
			title: "③ 授权做",
			label: "不重要 · 紧急",
			detail: "考虑委派，减少亲自处理",
			icon: ws,
			priority: "普通",
			urgent: !0
		}
	], a = /* @__PURE__ */ F("matrix");
	fr(() => {
		I(a, t.initialView, !0);
	});
	let o = new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}), s = /* @__PURE__ */ F(void 0), c = /* @__PURE__ */ F(void 0), l = /* @__PURE__ */ F(void 0), u = /* @__PURE__ */ F(void 0), d = /* @__PURE__ */ F("");
	function p(e) {
		let t = r.find((e) => e.id !== V(a));
		switch (e.key) {
			case "Home":
				I(a, r[0].id, !0);
				break;
			case "End":
				I(a, r[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				I(a, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + V(a))?.focus();
	}
	async function m(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), I(d, `${n.title}已移至「${i}」`), await Ii(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function h(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function g(e) {
		I(s, e, !0), await Ii(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function _() {
		let e = V(s);
		I(s, void 0), await Ii(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function v(e, t, n) {
		n.focus({ preventScroll: !0 }), I(l, e, !0), I(u, t, !0), await Ii(), V(c)?.showModal();
	}
	function y(e) {
		if (!V(l) || !V(c)) return;
		let t = document.getElementById("pw-item-" + V(l).id)?.querySelector("button");
		t && (V(c).close(), m(t, V(l), {
			priority: e.priority,
			urgent: e.urgent
		}, e.label));
	}
	function b(e) {
		let n = e.status;
		if (n === "已完成") {
			let n = e.statusBeforeCompletion ?? "待办";
			t.update(e.id, {
				status: n,
				statusBeforeCompletion: void 0
			}), I(d, `${e.title}已恢复为「${n}」`);
		} else t.update(e.id, {
			status: "已完成",
			statusBeforeCompletion: n
		}), I(d, `${e.title}已完成`);
	}
	var x = Rp(), S = Sn(x), ee = R(S, !0), C = z(S, 2), w = L(C), te = L(w);
	K(te, 21, () => r, (e) => e.id, (e, t) => {
		var n = mp(), r = L(n);
		Xa(r, () => V(t).icon, (e, t) => {
			t(e, {
				size: 19,
				"aria-hidden": "true"
			});
		});
		var i = z(r, 1, !0);
		M(n), B(() => {
			q(n, "id", "pw-view-" + V(t).id), q(n, "aria-controls", "pw-panel-" + V(t).id), q(n, "aria-selected", V(a) === V(t).id), q(n, "tabindex", V(a) === V(t).id ? 0 : -1), G(i, V(t).label);
		}), H("click", n, () => I(a, V(t).id, !0)), H("keydown", n, p), W(e, n);
	}), M(te);
	var ne = z(te, 2);
	Vf(L(ne), {
		size: 18,
		"aria-hidden": "true"
	}), N(), M(ne);
	var re = z(ne, 2);
	hs(L(re), {
		size: 18,
		"aria-hidden": "true"
	}), N(), M(re);
	var ie = z(re, 2);
	Ya(L(ie), () => t.toolbar ?? f), M(ie), M(w);
	var ae = z(w, 2), oe = (e) => {
		var n = _a();
		Ya(Sn(n), () => t.searchResults), W(e, n);
	};
	Ta(ae, (e) => {
		t.searchResults && e(oe);
	});
	var T = z(ae, 2), se = L(T), ce = (e) => {
		var r = _p();
		K(r, 20, () => Cf, (e) => e, (e, r) => {
			let i = /* @__PURE__ */ P(() => t.tasks.filter((e) => e.status === r));
			var a = gp(), o = L(a), s = L(o), c = R(s, !0), l = R(z(s));
			M(o);
			var u = z(o, 2);
			K(u, 21, () => V(i), (e) => e.id, (e, t) => {
				n(e, () => V(t));
			}, (e) => {
				W(e, hp());
			}), M(u), M(a), B(() => {
				G(c, r), G(l, `${V(i).length ?? ""} 项`);
			}), W(e, a);
		}), M(r), W(e, r);
	};
	Ta(se, (e) => {
		V(a) === "status" && !t.searchResults && e(ce);
	}), M(T);
	var le = z(T, 2);
	let E;
	var ue = L(le), de = (e) => {
		var n = Lp(), r = Sn(n), a = z(L(r), 4);
		K(a, 21, () => i, (e) => e.id, (e, n) => {
			let r = /* @__PURE__ */ P(() => t.tasks.filter((e) => h(e, V(n))));
			var i = Op(), a = L(i), c = L(a), l = L(c);
			Xa(l, () => V(n).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var u = z(l, 2), d = R(u, !0), f = R(z(u, 2), !0);
			M(c);
			var p = z(c, 2), m = R(p, !0), _ = z(p, 2);
			dp(L(_), { get quadrant() {
				return V(n).id;
			} }), M(_);
			var y = z(_, 2), x = (e) => {
				var t = vp(), n = R(t);
				B(() => G(n, `${V(r).length ?? ""} 项`)), W(e, t);
			};
			Ta(y, (e) => {
				V(s) && e(x);
			}), M(a);
			var S = z(a, 2), ee = (e) => {
				var i = Ep(), a = Sn(i);
				K(a, 21, () => V(r), (e) => e.id, (e, r) => {
					let i = /* @__PURE__ */ P(() => t.projects.find((e) => e.id === V(r).project));
					var a = Sp();
					let s;
					var c = L(a), l = L(c);
					yo(l), M(c);
					var u = z(c, 2), d = L(u), f = R(d, !0), p = z(d, 2), m = (e) => {
						var t = yp(), n = R(t, !0);
						B(() => G(n, V(r).tags?.[0] ?? V(i)?.name)), W(e, t);
					};
					Ta(p, (e) => {
						(V(r).tags?.length || V(i)) && e(m);
					});
					var h = z(p, 2), g = L(h);
					hs(g, {
						size: 16,
						"aria-hidden": "true"
					});
					var _ = z(g, 2), y = (e) => {
						var t = bp(), n = z(Sn(t), 2), i = R(n);
						B((e) => {
							q(n, "datetime", V(r).dueTime ? `${V(r).dueDate}T${V(r).dueTime}` : V(r).dueDate), q(n, "title", V(r).dueDate), G(i, `${e ?? ""}${V(r).dueTime ? ` ${V(r).dueTime}` : ""}`);
						}, [() => o.format(/* @__PURE__ */ new Date(V(r).dueDate + "T12:00"))]), W(e, t);
					}, x = (e) => {
						W(e, xp());
					};
					Ta(_, (e) => {
						V(r).dueDate ? e(y) : e(x, -1);
					}), M(h), ap(z(h, 2), {
						size: 16,
						"aria-hidden": "true"
					}), M(u), M(a), B(() => {
						q(a, "id", "pw-item-" + V(r).id), s = $a(a, 1, "", null, s, { completed: V(r).status === "已完成" }), xo(l, V(r).status === "已完成"), q(l, "aria-label", (V(r).status === "已完成" ? "取消完成 " : "完成 ") + V(r).title), q(u, "aria-label", "查看任务 " + V(r).title), q(u, "aria-describedby", "pw-due-" + V(r).id), G(f, V(r).title), q(h, "id", "pw-due-" + V(r).id);
					}), H("change", l, () => b(V(r))), H("click", u, ({ currentTarget: e }) => v(V(r), V(n), e)), W(e, a);
				}, (e) => {
					var t = Tp(), r = L(t), i = (e) => {
						dp(e, { get quadrant() {
							return V(n).id;
						} });
					}, a = (e) => {
						os(e, {
							size: 34,
							"aria-hidden": "true"
						});
					};
					Ta(r, (e) => {
						V(n).id === "urgent" ? e(i) : e(a, -1);
					});
					var o = z(r, 4), s = (e) => {
						W(e, Cp());
					};
					Ta(o, (e) => {
						V(n).id === "first" && e(s);
					});
					var c = z(o, 2), l = (e) => {
						W(e, wp());
					};
					Ta(c, (e) => {
						V(n).id === "urgent" && e(l);
					}), M(t), W(e, t);
				}), M(a);
				var s = z(a, 2), c = L(s);
				Is(L(c), {
					size: 16,
					"aria-hidden": "true"
				}), N(), M(c), M(s), B(() => {
					q(a, "id", "pw-quadrant-tasks-" + V(n).id), q(c, "aria-label", "添加任务到" + V(n).title);
				}), H("click", c, ({ currentTarget: e }) => t.createTask(V(n), e)), W(e, i);
			}, C = (e) => {
				var t = Dp(), i = L(t), a = R(i), o = z(i, 2);
				$f(z(L(o)), {
					size: 14,
					"aria-hidden": "true"
				}), M(o), M(t), B(() => {
					G(a, `${V(r).length ?? ""} 项任务`), q(o, "id", "pw-view-all-" + V(n).id), q(o, "aria-label", "查看全部" + V(n).title + "的任务");
				}), H("click", o, () => g(V(n).id)), W(e, t);
			};
			Ta(S, (e) => {
				V(s) ? e(ee) : e(C, -1);
			}), M(i), B(() => {
				q(i, "data-quadrant", V(n).id), q(i, "aria-labelledby", "pw-quadrant-" + V(n).id), q(u, "id", "pw-quadrant-" + V(n).id), G(d, V(n).title), G(f, V(n).label), G(m, V(n).detail);
			}), W(e, i);
		}), M(a), M(r);
		var f = z(r, 2), p = (e) => {
			var t = kp(), n = L(t);
			np(L(n), {
				size: 17,
				"aria-hidden": "true"
			}), N(), M(n);
			var r = z(n, 2);
			vs(L(r), {
				size: 15,
				"aria-hidden": "true"
			}), N(), M(r), M(t), H("click", r, _), W(e, t);
		};
		Ta(f, (e) => {
			V(s) && e(p);
		});
		var m = z(f, 2), x = L(m), S = (e) => {
			var n = Ip(), r = L(n), a = R(r, !0), o = z(r, 2), s = R(o), f = z(o, 2), p = (e) => {
				var t = Ap(), n = R(t, !0);
				B(() => G(n, V(l).description)), W(e, t);
			};
			Ta(f, (e) => {
				V(l).description && e(p);
			});
			var m = z(f, 2), h = (e) => {
				var t = Mp();
				K(t, 20, () => V(l).tags, (e) => e, (e, t) => {
					var n = jp(), r = R(n, !0);
					B(() => G(r, t)), W(e, n);
				}), M(t), W(e, t);
			};
			Ta(m, (e) => {
				V(l).tags?.length && e(h);
			});
			var g = z(m, 2), _ = (e) => {
				var n = Pp();
				K(z(L(n), 2), 17, () => V(l).subtasks, Ia, (e, n, r) => {
					var i = Np(), a = L(i);
					yo(a);
					var o = z(a, 1, !0);
					M(i), B(() => {
						xo(a, V(n).completed), G(o, V(n).title);
					}), H("change", a, ({ currentTarget: e }) => {
						if (!V(l)?.subtasks) return;
						let n = e.checked;
						t.update(V(l).id, { subtasks: V(l).subtasks.map((e, t) => t === r ? {
							...e,
							completed: n
						} : e) });
					}), W(e, i);
				}), M(n), W(e, n);
			};
			Ta(g, (e) => {
				V(l).subtasks?.length && e(_);
			});
			var v = z(g, 2), b = z(L(v));
			yo(b), M(v);
			var x = z(v, 2);
			K(z(L(x), 2), 17, () => i, (e) => e.id, (e, t) => {
				var n = _a(), r = Sn(n), i = (e) => {
					var n = Fp(), r = R(n, !0);
					B(() => G(r, V(t).label)), H("click", n, () => y(V(t))), W(e, n);
				};
				Ta(r, (e) => {
					V(t).id !== V(u).id && e(i);
				}), W(e, n);
			}), M(x);
			var S = z(x, 2);
			M(n), B((e) => {
				G(a, V(l).title), G(s, `${e ?? ""} · ${V(l).status ?? ""}`), bo(b, V(l).dueDate ?? "");
			}, [() => t.projects.find((e) => e.id === V(l)?.project)?.name ?? "无关联项目"]), H("change", b, ({ currentTarget: e }) => {
				V(l) && (t.update(V(l).id, {
					dueDate: e.value || null,
					...!e.value && { dueTime: void 0 }
				}), I(d, `${V(l).title}的截止日期已更新`));
			}), H("click", S, () => V(c)?.close()), W(e, n);
		};
		Ta(x, (e) => {
			V(l) && V(u) && e(S);
		}), M(m), jo(m, (e) => I(c, e), () => V(c)), W(e, n);
	};
	Ta(ue, (e) => {
		V(a) === "matrix" && !t.searchResults && e(de);
	}), M(le), M(C), B(() => {
		G(ee, V(d)), q(T, "hidden", V(a) !== "status" || !!t.searchResults), q(le, "hidden", V(a) !== "matrix" || !!t.searchResults), E = $a(le, 1, "", null, E, { expanded: V(s) !== void 0 });
	}), W(e, x), et();
}
ia([
	"change",
	"click",
	"keydown"
]);
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/reactivity/set.js
var Bp = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], Vp = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], Hp = !1, Up = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ F(0);
	#n = /* @__PURE__ */ F(0);
	#r = ni || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		Hp || this.#a();
	}
	#i(e) {
		return ni === this.#r ? /* @__PURE__ */ F(e) : Zt(e);
	}
	#a() {
		Hp = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of Bp) t[e] = function(...t) {
			return V(this.#t), n[e].apply(this, t);
		};
		for (let r of Vp) t[r] = function(...t) {
			V(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return V(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return V(r), t;
	}
	add(e) {
		return $t(this.#t), super.has(e) || (super.add(e), en(this.#n, super.size), sn(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		$t(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), en(n, !1)), r && (en(this.#n, super.size), sn(this.#t)), r;
	}
	clear() {
		if ($t(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) en(t, !1);
			e.clear(), en(this.#n, 0), sn(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return V(this.#t), super.values();
	}
	entries() {
		return V(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return V(this.#n);
	}
}, Wp = {
	name: "bell",
	size: 24,
	node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]
};
Wp.node;
var Gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kp(e, t) {
	let n = /* @__PURE__ */ Fo(t, Gp);
	Jo(e, Lo(() => n, { get icon() {
		return Wp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-play.svelte
var qp = {
	name: "circle-play",
	size: 24,
	node: [["path", { d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]],
	aliases: ["play-circle"]
};
qp.node;
var Jp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yp(e, t) {
	let n = /* @__PURE__ */ Fo(t, Jp);
	Jo(e, Lo(() => n, { get icon() {
		return qp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var Xp = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
Xp.node;
var Zp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qp(e, t) {
	let n = /* @__PURE__ */ Fo(t, Zp);
	Jo(e, Lo(() => n, { get icon() {
		return Xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list.svelte
var $p = {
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
$p.node;
var em = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function tm(e, t) {
	let n = /* @__PURE__ */ Fo(t, em);
	Jo(e, Lo(() => n, { get icon() {
		return $p;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/pencil.svelte
var nm = {
	name: "pencil",
	size: 24,
	node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]
};
nm.node;
var rm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function im(e, t) {
	let n = /* @__PURE__ */ Fo(t, rm);
	Jo(e, Lo(() => n, { get icon() {
		return nm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var am = {
	name: "chevron-down",
	size: 24,
	node: [["path", { d: "m6 9 6 6 6-6" }]]
};
am.node;
var om = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function sm(e, t) {
	let n = /* @__PURE__ */ Fo(t, om);
	Jo(e, Lo(() => n, { get icon() {
		return am;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var cm = {
	name: "chevron-left",
	size: 24,
	node: [["path", { d: "m15 18-6-6 6-6" }]]
};
cm.node;
var lm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function um(e, t) {
	let n = /* @__PURE__ */ Fo(t, lm);
	Jo(e, Lo(() => n, { get icon() {
		return cm;
	} }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
Be();
// src/TaskAvatar.svelte
var dm = /* @__PURE__ */ ha("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function fm(e) {
	var t = dm();
	q(t, "viewBox", "0 0 64 64"), W(e, t);
}
// src/task-list.ts
function pm(e) {
	let t = /* @__PURE__ */ new Date(`${e}T12:00`);
	t.setDate(t.getDate() - (t.getDay() + 6) % 7);
	let n = new Date(t);
	return n.setDate(n.getDate() + 6), {
		monday: Tf(t),
		sunday: Tf(n),
		month: e.slice(0, 7)
	};
}
function mm(e) {
	return e.priority === "高" ? e.urgent ? "first" : "plan" : e.urgent ? "urgent" : "later";
}
var hm = new Intl.DateTimeFormat("zh-CN", {
	month: "long",
	day: "numeric"
});
function gm(e, t, n) {
	let r = e === n ? "今天" : hm.format(/* @__PURE__ */ new Date(`${e}T12:00`));
	return t ? `${r} ${t}` : r;
}
// src/TaskList.svelte
var _m = /* @__PURE__ */ U("<time> </time>"), vm = /* @__PURE__ */ U("<span>未设日期</span>"), ym = /* @__PURE__ */ U("<button type=\"button\"><!></button>"), bm = /* @__PURE__ */ U("<!> <button type=\"button\"><!></button>", 1), xm = /* @__PURE__ */ U("<button type=\"button\"> </button>"), Sm = /* @__PURE__ */ U("<li class=\"tl-row\" tabindex=\"-1\"><input type=\"checkbox\"/> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\">编辑任务</button> <!></div></div></li>"), Cm = /* @__PURE__ */ U("<sup> </sup>"), wm = /* @__PURE__ */ U("<p>暂无到期任务</p>"), Tm = /* @__PURE__ */ U("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), Em = /* @__PURE__ */ U("<button type=\"button\"><!><span> </span><span> </span></button>"), Dm = /* @__PURE__ */ U("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), Om = /* @__PURE__ */ U("<option> </option>"), km = /* @__PURE__ */ U("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), Am = /* @__PURE__ */ U("<div class=\"tl-empty\"><!><p>没有符合条件的任务</p><button type=\"button\">清除筛选</button></div>"), jm = /* @__PURE__ */ U("<section class=\"tl-panel\" aria-labelledby=\"tl-heading\"><header class=\"tl-top\"><nav aria-label=\"任务视图\"><a href=\"#board?view=status\"><!>任务看板</a> <a href=\"#board\"><!>重要·紧急矩阵</a> <a href=\"#tasks\" aria-current=\"page\"><!>任务清单</a> <a href=\"#schedule\"><!>日历视图</a></nav> <div class=\"tl-top-actions\"><label class=\"tl-search\"><!><input type=\"search\" aria-label=\"搜索任务\" placeholder=\"搜索任务…\"/></label> <button type=\"button\" class=\"tl-bell\" popovertarget=\"tl-reminders\"><!><!></button> <div id=\"tl-reminders\" popover=\"\" class=\"tl-popover\"><h2>截止提醒</h2> <!></div> <button type=\"button\" class=\"tl-profile\" aria-label=\"外观设置\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div></div></header> <div class=\"tl-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\"> </h1><p>管理所有任务，按优先级高效处理</p></div> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!>添加任务</button> <button type=\"button\" class=\"tl-add-more\" aria-label=\"按优先级添加任务\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary>筛选与分类 <!></summary> <div class=\"tl-filter-content\"><fieldset><legend>优先级</legend> <!></fieldset> <fieldset><legend>状态</legend> <!> <!></fieldset> <fieldset><legend>截止时间</legend> <!></fieldset> <details class=\"tl-more\"><summary>更多筛选 <!></summary> <label>任务状态<select><option>全部状态</option><option>待处理</option><!></select></label> <label>关联项目<select><option>全部项目</option><!></select></label> <label>标签<select><option>全部标签</option><!></select></label> <button type=\"button\">清除筛选</button></details></div></details> <section class=\"tl-workspace\" aria-label=\"任务列表\"><div class=\"tl-tools\"><label><input id=\"pw-task-select-page\" type=\"checkbox\"/>全选</label> <select aria-label=\"批量操作\"><option>批量操作</option><!></select> <select aria-label=\"排序\"><option>排序</option><option>截止时间</option><option>任务名称</option><option>最近添加</option></select> <select aria-label=\"分组\"><option>分组</option><option>按状态</option><option>不分组</option></select> <div class=\"tl-layout\" role=\"group\" aria-label=\"显示方式\"><button type=\"button\"><!>列表</button> <button type=\"button\"><!>卡片</button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\" aria-label=\"上一页\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\" aria-label=\"下一页\"><!></button> <select aria-label=\"每页任务数\"></select></div></footer></section></div></section>");
function Mm(e, t) {
	$e(t, !0);
	let n = (e, n = f) => {
		let i = /* @__PURE__ */ P(() => r[E(n())]);
		var a = Sm(), o = L(a);
		yo(o);
		var s = z(o, 2), c = R(s, !0), l = z(s, 2), u = R(l, !0), d = z(l, 2);
		let p;
		var m = L(d);
		hs(m, {
			size: 19,
			"aria-hidden": "true"
		});
		var h = z(m, 2), g = (e) => {
			var r = _m(), i = R(r, !0);
			B((e) => {
				q(r, "datetime", n().dueTime ? `${n().dueDate}T${n().dueTime}` : n().dueDate), G(i, e);
			}, [() => gm(n().dueDate, n().dueTime, t.today)]), W(e, r);
		}, _ = (e) => {
			W(e, vm());
		};
		Ta(h, (e) => {
			n().dueDate ? e(g) : e(_, -1);
		}), M(d);
		var v = z(d, 2);
		fm(L(v), {}), M(v);
		var y = z(v, 2);
		let b;
		var x = R(y, !0), S = z(y, 2), ee = L(S), C = (e) => {
			var r = bm(), i = Sn(r), a = (e) => {
				var t = ym();
				Yp(L(t), {
					size: 19,
					"aria-hidden": "true"
				}), M(t), B(() => q(t, "aria-label", "开始 " + n().title)), H("click", t, () => k(n())), W(e, t);
			};
			Ta(i, (e) => {
				n().status === "待办" && e(a);
			});
			var o = z(i, 2);
			im(L(o), {
				size: 19,
				"aria-hidden": "true"
			}), M(o), B(() => q(o, "aria-label", "编辑 " + n().title)), H("click", o, ({ currentTarget: e }) => t.editTask(n(), e)), W(e, r);
		};
		Ta(ee, (e) => {
			V(i).id === "first" && e(C);
		});
		var ne = z(ee, 2);
		ap(L(ne), {
			size: 20,
			"aria-hidden": "true"
		}), M(ne);
		var re = z(ne, 2), ie = L(re);
		K(z(ie, 2), 16, () => Cf.filter((e) => e !== n().status), (e) => e, (e, t) => {
			var r = xm(), i = R(r);
			B(() => G(i, `设为${t ?? ""}`)), H("click", r, ({ currentTarget: e }) => {
				e.parentElement && ge(n(), t, e.parentElement);
			}), W(e, r);
		}), M(re), M(S), M(a), B((e) => {
			q(a, "id", "pw-item-" + n().id), q(a, "data-tone", V(i).id), xo(o, e), q(o, "aria-label", "选择 " + n().title), q(s, "title", V(i).title), G(c, V(i).rank), G(u, n().title), p = $a(d, 1, "tl-date", null, p, { today: n().dueDate === t.today }), q(v, "title", t.owner), q(v, "aria-label", t.owner), b = $a(y, 1, "tl-tag", null, b, { empty: !n().tags?.length && !V(te)[n().project] }), G(x, n().tags?.[0] ?? V(te)[n().project]), q(ne, "aria-label", "更多操作 " + n().title), q(ne, "popovertarget", "tl-actions-" + n().id), q(re, "id", "tl-actions-" + n().id);
		}, [() => w.has(n().id)]), H("change", o, ({ currentTarget: e }) => {
			e.checked ? w.add(n().id) : w.delete(n().id);
		}), H("click", l, ({ currentTarget: e }) => t.editTask(n(), e)), H("click", ie, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let r = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(n().id)}"]`);
			r && t.editTask(n(), r);
		}), W(e, a);
	}, r = [
		{
			id: "first",
			title: "重要 · 紧急",
			rank: "高",
			icon: qf
		},
		{
			id: "plan",
			title: "重要 · 不紧急",
			rank: "高",
			icon: hs
		},
		{
			id: "urgent",
			title: "不重要 · 紧急",
			rank: "中",
			icon: ws
		},
		{
			id: "later",
			title: "不重要 · 不紧急",
			rank: "低",
			icon: Qp
		}
	], i = [
		{
			value: "",
			title: "全部",
			icon: os
		},
		{
			value: "待办",
			title: "未开始",
			icon: os
		},
		{
			value: "进行中",
			title: "进行中",
			icon: Yp
		},
		{
			value: "已完成",
			title: "已完成",
			icon: os
		}
	], a = [
		{
			value: "",
			title: "全部"
		},
		{
			value: "today",
			title: "今天"
		},
		{
			value: "week",
			title: "本周"
		},
		{
			value: "month",
			title: "本月"
		}
	], o = Ro(t, "filter", 15), s = Ro(t, "heading", 15), c = /* @__PURE__ */ F(""), l = /* @__PURE__ */ F(""), u = /* @__PURE__ */ F(""), d = /* @__PURE__ */ F(""), p = /* @__PURE__ */ F(""), m = /* @__PURE__ */ F("default"), h = /* @__PURE__ */ F("priority"), g = /* @__PURE__ */ F("rows"), _ = /* @__PURE__ */ F(20), v = /* @__PURE__ */ F(1), y = /* @__PURE__ */ F(""), b, x, S, ee, C = matchMedia("(min-width: 40rem)").matches, w = new Up(), te = /* @__PURE__ */ P(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), ne = /* @__PURE__ */ P(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), re = /* @__PURE__ */ P(() => pm(t.today)), ie = /* @__PURE__ */ P(() => t.tasks.filter((e) => e.status !== "已完成" && e.dueDate && e.dueDate <= t.today)), ae = /* @__PURE__ */ P(() => {
		let e = V(c).trim().toLowerCase(), n = t.tasks.filter((t) => (!V(l) || mm(t) === V(l)) && ue(t, o()) && de(t, V(u)) && (!V(d) || t.project === V(d)) && (!V(p) || t.tags?.includes(V(p))) && (!e || [
			t.title,
			t.description,
			V(te)[t.project],
			...t.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return V(m) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), V(m) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, "zh-CN")), V(m) === "newest" && n.reverse(), V(h) === "priority" && n.sort((e, t) => E(e) - E(t)), V(h) === "status" && n.sort((e, t) => Cf.indexOf(e.status) - Cf.indexOf(t.status)), n;
	}), oe = /* @__PURE__ */ P(() => Math.max(1, Math.ceil(V(ae).length / V(_)))), T = /* @__PURE__ */ P(() => Math.min(V(v), V(oe))), se = /* @__PURE__ */ P(() => V(ae).slice((V(T) - 1) * V(_), V(T) * V(_))), ce = /* @__PURE__ */ P(() => V(h) === "none" ? [{
		id: "all",
		title: "全部任务",
		icon: tm,
		tasks: V(se)
	}] : V(h) === "status" ? Cf.map((e) => ({
		id: e,
		title: e,
		icon: os,
		tasks: V(se).filter((t) => t.status === e)
	})) : r.map((e) => ({
		...e,
		tasks: V(se).filter((t) => mm(t) === e.id)
	}))), le = /* @__PURE__ */ P(() => V(se).filter((e) => w.has(e.id)).length);
	function E(e) {
		return r.findIndex((t) => t.id === mm(e));
	}
	function ue(e, t) {
		return t === "pending" ? e.status !== "已完成" : !t || e.status === t;
	}
	function de(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= V(re).monday && e.dueDate <= V(re).sunday : e.dueDate.startsWith(V(re).month + "-") : !1 : !0;
	}
	function fe() {
		I(v, 1), w.clear(), I(y, "");
	}
	function pe() {
		o(I(l, I(u, I(d, I(p, I(c, ""), !0), !0), !0), !0)), fe();
	}
	function D(e) {
		I(v, e, !0), ee.scrollTop = 0;
	}
	async function O(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		V(ae).includes(n) || pe(), await Ii();
		let r = V(ae).indexOf(n);
		r < 0 || (I(v, Math.floor(r / V(_)) + 1), await Ii(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function me(e) {
		for (let t of V(se)) e ? w.add(t.id) : w.delete(t.id);
	}
	function he(e) {
		let n = Cf.find((t) => t === e.currentTarget.value);
		if (!n) return;
		let r = [...w];
		w.clear();
		for (let e of r) t.setStatus(e, n);
		I(y, `已将 ${r.length} 项任务设为${n}`), e.currentTarget.value = "", document.getElementById("pw-task-select-page")?.focus();
	}
	async function k(e) {
		t.setStatus(e.id, "进行中"), await Ii(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? s())?.focus();
	}
	async function ge(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Ii(), (document.getElementById(`pw-item-${e.id}`) ?? s())?.focus();
	}
	var _e = { reveal: O }, ve = jm(), A = L(ve), ye = L(A), j = L(ye);
	Vf(L(j), {
		size: 23,
		"aria-hidden": "true"
	}), N(), M(j);
	var be = z(j, 2);
	Wf(L(be), {
		size: 23,
		"aria-hidden": "true"
	}), N(), M(be);
	var xe = z(be, 2);
	tm(L(xe), {
		size: 23,
		"aria-hidden": "true"
	}), N(), M(xe);
	var Se = z(xe, 2);
	hs(L(Se), {
		size: 23,
		"aria-hidden": "true"
	}), N(), M(Se), M(ye);
	var Ce = z(ye, 2), we = L(Ce), Te = L(we);
	As(Te, {
		size: 21,
		"aria-hidden": "true"
	});
	var Ee = z(Te);
	yo(Ee), M(we);
	var De = z(we, 2), Oe = L(De);
	Kp(Oe, {
		size: 24,
		"aria-hidden": "true"
	});
	var ke = z(Oe), Ae = (e) => {
		var t = Cm(), n = R(t, !0);
		B(() => G(n, V(ie).length)), W(e, t);
	};
	Ta(ke, (e) => {
		V(ie).length && e(Ae);
	}), M(De);
	var je = z(De, 2);
	K(z(L(je), 2), 17, () => V(ie), (e) => e.id, (e, t) => {
		var n = xm(), r = R(n, !0);
		B(() => G(r, V(t).title)), H("click", n, () => {
			b?.hidePopover(), O(V(t).id);
		}), W(e, n);
	}, (e) => {
		W(e, wm());
	}), M(je), jo(je, (e) => b = e, () => b);
	var Me = z(je, 2);
	fm(L(Me), {}), M(Me);
	var Ne = z(Me, 2);
	Sf(L(Ne), {}), M(Ne), M(Ce), M(A);
	var Pe = z(A, 2), Fe = L(Pe), Ie = L(Fe), Le = R(Ie, !0);
	jo(Ie, (e) => s(e), () => s()), N(), M(Fe);
	var Re = z(Fe, 2), ze = L(Re);
	Is(L(ze), {
		size: 20,
		"aria-hidden": "true"
	}), N(), M(ze);
	var Be = z(ze, 2);
	sm(L(Be), {
		size: 18,
		"aria-hidden": "true"
	}), M(Be), jo(Be, (e) => S = e, () => S);
	var Ve = z(Be, 2);
	K(Ve, 21, () => r, (e) => e.id, (e, n) => {
		var r = xm(), i = R(r, !0);
		B(() => G(i, V(n).title)), H("click", r, () => {
			x.hidePopover(), t.createTask(S, {
				priority: V(n).rank === "高" ? "高" : "普通",
				urgent: V(n).id === "first" || V(n).id === "urgent"
			});
		}), W(e, r);
	}), M(Ve), jo(Ve, (e) => x = e, () => x), M(Re), M(Pe);
	var He = z(Pe, 2), Ue = L(He), We = L(Ue);
	sm(z(L(We)), {
		size: 16,
		"aria-hidden": "true"
	}), M(We);
	var Ge = z(We, 2), Ke = L(Ge);
	K(z(L(Ke), 2), 17, () => r, (e) => e.id, (e, n) => {
		var r = Tm(), i = z(L(r)), a = R(i, !0), o = R(z(i), !0);
		M(r), B((e) => {
			q(r, "data-tone", V(n).id), q(r, "aria-pressed", V(l) === V(n).id), G(a, V(n).title), G(o, e);
		}, [() => t.tasks.filter((e) => mm(e) === V(n).id).length]), H("click", r, () => {
			I(l, V(l) === V(n).id ? "" : V(n).id, !0), fe();
		}), W(e, r);
	}), M(Ke);
	var qe = z(Ke, 2), Je = z(L(qe), 2);
	K(Je, 17, () => i, (e) => e.value, (e, n) => {
		var r = Em(), i = L(r);
		Xa(i, () => V(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = z(i), s = R(a, !0), c = R(z(a), !0);
		M(r), B((e) => {
			q(r, "aria-pressed", o() === V(n).value), G(s, V(n).title), G(c, e);
		}, [() => t.tasks.filter((e) => ue(e, V(n).value)).length]), H("click", r, () => {
			o(V(n).value), fe();
		}), W(e, r);
	});
	var Ye = z(Je, 2), Xe = (e) => {
		var n = Dm(), r = L(n);
		os(r, {
			size: 17,
			"aria-hidden": "true"
		});
		var i = z(r), a = R(i, !0), s = R(z(i), !0);
		M(n), B((e) => {
			G(a, o() === "pending" ? "待处理" : o()), G(s, e);
		}, [() => t.tasks.filter((e) => ue(e, o())).length]), H("click", n, () => {
			o(""), fe();
		}), W(e, n);
	};
	Ta(Ye, (e) => {
		(o() === "pending" || o() === "待验收") && e(Xe);
	}), M(qe);
	var Ze = z(qe, 2);
	K(z(L(Ze), 2), 17, () => a, (e) => e.value, (e, n) => {
		var r = Em(), i = L(r);
		hs(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = z(i), o = R(a, !0), s = R(z(a), !0);
		M(r), B((e) => {
			q(r, "aria-pressed", V(u) === V(n).value), G(o, V(n).title), G(s, e);
		}, [() => V(n).value ? t.tasks.filter((e) => de(e, V(n).value)).length : ""]), H("click", r, () => {
			I(u, V(n).value, !0), fe();
		}), W(e, r);
	}), M(Ze);
	var Qe = z(Ze, 2), tt = L(Qe);
	sm(z(L(tt)), {
		size: 15,
		"aria-hidden": "true"
	}), M(tt);
	var nt = z(tt, 2), rt = z(L(nt)), it = L(rt);
	it.value = it.__value = "";
	var at = z(it);
	at.value = at.__value = "pending", K(z(at), 16, () => Cf, (e) => e, (e, t) => {
		var n = Om(), r = R(n, !0), i = {};
		B(() => {
			G(r, t), i !== (i = t) && (n.__value = i);
		}), W(e, n);
	}), M(rt), oo(rt), M(nt);
	var ot = z(nt, 2), st = z(L(ot)), ct = L(st);
	ct.value = ct.__value = "", K(z(ct), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = Om(), r = R(n, !0), i = {};
		B(() => {
			G(r, V(t).name), i !== (i = V(t).id) && (n.value = (n.__value = i) ?? "");
		}), W(e, n);
	}), M(st), oo(st), M(ot);
	var lt = z(ot, 2), ut = z(L(lt)), dt = L(ut);
	dt.value = dt.__value = "", K(z(dt), 16, () => V(ne), (e) => e, (e, t) => {
		var n = Om(), r = R(n, !0), i = {};
		B(() => {
			G(r, t), i !== (i = t) && (n.__value = i);
		}), W(e, n);
	}), M(ut), oo(ut), M(lt);
	var ft = z(lt, 2);
	M(Qe), M(Ge), M(Ue);
	var pt = z(Ue, 2), mt = L(pt), ht = L(mt), gt = L(ht);
	yo(gt), N(), M(ht);
	var _t = z(ht, 2), vt = L(_t);
	vt.value = vt.__value = "", K(z(vt), 16, () => Cf, (e) => e, (e, t) => {
		var n = Om(), r = R(n), i = {};
		B(() => {
			G(r, `设为${t ?? ""}`), i !== (i = t) && (n.value = (n.__value = i) ?? "");
		}), W(e, n);
	}), M(_t);
	var yt = z(_t, 2), bt = L(yt);
	bt.value = bt.__value = "default";
	var xt = z(bt);
	xt.value = xt.__value = "deadline";
	var St = z(xt);
	St.value = St.__value = "name";
	var Ct = z(St);
	Ct.value = Ct.__value = "newest", M(yt), oo(yt);
	var wt = z(yt, 2), Tt = L(wt);
	Tt.value = Tt.__value = "priority";
	var Et = z(Tt);
	Et.value = Et.__value = "status";
	var Dt = z(Et);
	Dt.value = Dt.__value = "none", M(wt), oo(wt);
	var Ot = z(wt, 2), kt = L(Ot);
	tm(L(kt), {
		size: 19,
		"aria-hidden": "true"
	}), N(), M(kt);
	var At = z(kt, 2);
	Wf(L(At), {
		size: 17,
		"aria-hidden": "true"
	}), N(), M(At), M(Ot), M(mt);
	var jt = z(mt, 2);
	let Mt;
	K(jt, 21, () => V(ce).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = km(), i = L(r), a = L(i);
		Xa(a, () => V(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var o = z(a), s = R(o, !0), c = R(z(o));
		M(i);
		var l = z(i, 2);
		K(l, 21, () => V(t).tasks, (e) => e.id, (e, t) => {
			n(e, () => V(t));
		}), M(l), M(r), B(() => {
			q(r, "data-tone", V(t).id), q(r, "aria-labelledby", "tl-group-" + V(t).id), q(o, "id", "tl-group-" + V(t).id), G(s, V(t).title), G(c, `（${V(t).tasks.length ?? ""} 项）`);
		}), W(e, r);
	}, (e) => {
		var t = Am(), n = L(t);
		tm(n, {
			size: 28,
			"aria-hidden": "true"
		});
		var r = z(n, 2);
		M(t), H("click", r, pe), W(e, t);
	}), M(jt), jo(jt, (e) => ee = e, () => ee);
	var Nt = z(jt, 2), Pt = L(Nt), Ft = R(Pt, !0), It = z(Pt, 2), Lt = L(It), Rt = R(Lt), zt = z(Lt, 2);
	um(L(zt), {
		size: 17,
		"aria-hidden": "true"
	}), M(zt);
	var Bt = z(zt, 2), Vt = R(Bt, !0), Ht = z(Bt, 2);
	$f(L(Ht), {
		size: 17,
		"aria-hidden": "true"
	}), M(Ht);
	var Ut = z(Ht, 2);
	return K(Ut, 20, () => [
		20,
		50,
		100
	], (e) => e, (e, t) => {
		var n = Om(), r = R(n), i = {};
		B(() => {
			G(r, `${t ?? ""} / 页`), i !== (i = t) && (n.value = (n.__value = i) ?? "");
		}), W(e, n);
	}), M(Ut), oo(Ut), M(It), M(Nt), M(pt), M(He), M(ve), B(() => {
		q(De, "aria-label", `截止提醒 ${V(ie).length} 项`), G(Le, t.mine ? "我的任务" : "任务清单"), Ue.open = C, xo(gt, V(se).length > 0 && V(le) === V(se).length), gt.indeterminate = V(le) > 0 && V(le) < V(se).length, gt.disabled = !V(se).length, _t.disabled = !w.size, q(kt, "aria-pressed", V(g) === "rows"), q(At, "aria-pressed", V(g) === "cards"), Mt = $a(jt, 1, "tl-groups", null, Mt, { cards: V(g) === "cards" }), G(Ft, V(y) || `已选择 ${w.size} 项任务`), G(Rt, `共 ${V(ae).length ?? ""} 项`), zt.disabled = V(T) <= 1, G(Vt, V(T)), Ht.disabled = V(T) >= V(oe);
	}), H("input", Ee, fe), Do(Ee, () => V(c), (e) => I(c, e)), H("click", ze, ({ currentTarget: e }) => t.createTask(e)), H("change", rt, fe), so(rt, o), H("change", st, fe), so(st, () => V(d), (e) => I(d, e)), H("change", ut, fe), so(ut, () => V(p), (e) => I(p, e)), H("click", ft, pe), H("change", gt, ({ currentTarget: e }) => me(e.checked)), H("change", _t, he), H("change", yt, () => I(v, 1)), so(yt, () => V(m), (e) => I(m, e)), H("change", wt, () => I(v, 1)), so(wt, () => V(h), (e) => I(h, e)), H("click", kt, () => I(g, "rows")), H("click", At, () => I(g, "cards")), H("click", zt, () => D(V(T) - 1)), H("click", Ht, () => D(V(T) + 1)), H("change", Ut, () => D(1)), so(Ut, () => V(_), (e) => I(_, e)), W(e, ve), et(_e);
}
ia([
	"change",
	"click",
	"input"
]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var Nm = {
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
Nm.node;
var Pm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Fm(e, t) {
	let n = /* @__PURE__ */ Fo(t, Pm);
	Jo(e, Lo(() => n, { get icon() {
		return Nm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var Im = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
Im.node;
var Lm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Rm(e, t) {
	let n = /* @__PURE__ */ Fo(t, Lm);
	Jo(e, Lo(() => n, { get icon() {
		return Im;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var zm = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
zm.node;
var Bm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vm(e, t) {
	let n = /* @__PURE__ */ Fo(t, Bm);
	Jo(e, Lo(() => n, { get icon() {
		return zm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/check.svelte
var Hm = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
Hm.node;
var Um = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Wm(e, t) {
	let n = /* @__PURE__ */ Fo(t, Um);
	Jo(e, Lo(() => n, { get icon() {
		return Hm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var Gm = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
Gm.node;
var Km = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function qm(e, t) {
	let n = /* @__PURE__ */ Fo(t, Km);
	Jo(e, Lo(() => n, { get icon() {
		return Gm;
	} }));
}
// src/TaskCreateForm.svelte
var Jm = /* @__PURE__ */ U("<button type=\"button\"> </button>"), Ym = /* @__PURE__ */ U("<li><span> </span><button type=\"button\"><!></button></li>"), Xm = /* @__PURE__ */ U("<ul class=\"pw-task-subtasks\"></ul>"), Zm = /* @__PURE__ */ U("<option> </option>"), Qm = /* @__PURE__ */ U("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\" aria-label=\"关闭\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span>任务标题 <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" placeholder=\"请输入任务标题…\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span>任务描述</span> <textarea name=\"description\" placeholder=\"请输入任务描述（可选）…\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend>重要性 &amp; 紧急性</legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!>重要性</span> <div><label><input type=\"radio\" name=\"priority\" value=\"高\"/><span>高</span></label> <label><input type=\"radio\" name=\"priority\" value=\"普通\"/><span>低</span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!>紧急程度</span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span>紧急</span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span>不紧急</span></label></div></div></fieldset> <label class=\"pw-task-field\"><span>截止日期</span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <div class=\"pw-task-field\"><label for=\"pw-task-tag\">任务标签</label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" placeholder=\"添加标签…\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\">任务清单（子任务）</label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" placeholder=\"添加子任务…\" maxlength=\"80\"/><button type=\"button\" aria-label=\"添加子任务\"><!></button></div></div> <details class=\"pw-task-options\"><summary>更多选项 <!></summary> <label class=\"pw-task-field\"><span>截止时间（可选）</span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span>关联项目</span><select name=\"project\"><option>无关联项目</option><!></select></label></details></div> <footer><button type=\"button\">取消</button> <button type=\"submit\"><!>保存任务</button></footer></form>");
function $m(e, t) {
	$e(t, !0);
	let n = [
		"技术",
		"项目",
		"学习",
		"工作",
		"其他"
	], r = /* @__PURE__ */ F(un(Vi(() => t.existing?.title ?? ""))), i = /* @__PURE__ */ F(un(Vi(() => t.existing?.description ?? ""))), a = /* @__PURE__ */ F(un(Vi(() => t.existing?.tags?.slice() ?? []))), o = /* @__PURE__ */ F(""), s = un(Vi(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), c = /* @__PURE__ */ F("");
	function l(e) {
		let t = e.trim();
		t && !V(a).includes(t) && V(a).push(t), I(o, "");
	}
	function u() {
		let e = V(c).trim();
		e && s.push({
			title: e,
			completed: !1
		}), I(c, "");
	}
	function d(e) {
		if (e.preventDefault(), !V(r).trim()) return;
		l(V(o)), u();
		let n = new FormData(e.currentTarget);
		t.save({
			title: V(r).trim(),
			project: String(n.get("project") ?? ""),
			priority: n.get("priority") === "高" ? "高" : "普通",
			urgent: n.get("urgent") === "yes",
			dueDate: String(n.get("dueDate") ?? "") || null,
			dueTime: n.get("dueDate") && String(n.get("dueTime") ?? "") || void 0,
			description: V(i).trim() || void 0,
			tags: V(a).length ? [...V(a)] : void 0,
			subtasks: s.length ? s.map((e) => ({ ...e })) : void 0
		});
	}
	var f = Qm(), p = L(f), m = L(p), h = L(m);
	Fm(h, {
		size: 32,
		"aria-hidden": "true"
	});
	var g = z(h, 1, !0);
	M(m);
	var _ = z(m, 2);
	Rm(L(_), {
		size: 22,
		"aria-hidden": "true"
	}), M(_), M(p);
	var v = z(p, 2), y = L(v), b = z(L(y), 2);
	yo(b), q(b, "maxlength", 200);
	var x = R(z(b, 2));
	M(y);
	var S = z(y, 2), ee = z(L(S), 2);
	Nr(ee), q(ee, "maxlength", 500);
	var C = R(z(ee, 2));
	M(S);
	var w = z(S, 2), te = z(L(w), 2), ne = L(te);
	Vm(L(ne), {
		size: 18,
		"aria-hidden": "true"
	}), N(), M(ne);
	var re = z(ne, 2), ie = L(re), ae = L(ie);
	yo(ae), N(), M(ie);
	var oe = z(ie, 2), T = L(oe);
	yo(T), N(), M(oe), M(re), M(te);
	var se = z(te, 2), ce = L(se);
	qf(L(ce), {
		size: 18,
		"aria-hidden": "true"
	}), N(), M(ce);
	var le = z(ce, 2), E = L(le), ue = L(E);
	yo(ue), N(), M(E);
	var de = z(E, 2), fe = L(de);
	yo(fe), N(), M(de), M(le), M(se), M(w);
	var pe = z(w, 2), D = z(L(pe)), O = L(D);
	hs(O, {
		size: 18,
		"aria-hidden": "true"
	});
	var me = z(O);
	yo(me), M(D), M(pe);
	var he = z(pe, 2), k = z(L(he), 2), ge = L(k);
	qm(ge, {
		size: 18,
		"aria-hidden": "true"
	});
	var _e = z(ge, 2);
	yo(_e), M(k);
	var ve = z(k, 2), A = L(ve);
	K(A, 16, () => n, (e) => e, (e, t) => {
		var n = Jm(), r = R(n, !0);
		B((e) => {
			q(n, "aria-pressed", e), G(r, t);
		}, [() => V(a).includes(t)]), H("click", n, () => {
			V(a).includes(t) ? I(a, V(a).filter((e) => e !== t), !0) : l(t);
		}), W(e, n);
	}), K(z(A, 2), 16, () => V(a).filter((e) => !n.includes(e)), (e) => e, (e, t) => {
		var n = Jm(), r = R(n);
		B(() => {
			q(n, "aria-label", "移除标签 " + t), G(r, `${t ?? ""} ×`);
		}), H("click", n, () => I(a, V(a).filter((e) => e !== t), !0)), W(e, n);
	}), M(ve), M(he);
	var ye = z(he, 2), j = z(L(ye), 2), be = (e) => {
		var t = Xm();
		K(t, 21, () => s, Ia, (e, t, n) => {
			var r = Ym(), i = L(r), a = R(i, !0), o = z(i);
			Rm(L(o), {
				size: 16,
				"aria-hidden": "true"
			}), M(o), M(r), B(() => {
				G(a, V(t).title), q(o, "aria-label", "移除子任务 " + V(t).title);
			}), H("click", o, () => s.splice(n, 1)), W(e, r);
		}), M(t), W(e, t);
	};
	Ta(j, (e) => {
		s.length && e(be);
	});
	var xe = z(j, 2), Se = L(xe);
	yo(Se);
	var Ce = z(Se);
	Fm(L(Ce), {
		size: 18,
		"aria-hidden": "true"
	}), M(Ce), M(xe), M(ye);
	var we = z(ye, 2), Te = L(we);
	sm(z(L(Te)), {
		size: 16,
		"aria-hidden": "true"
	}), M(Te);
	var Ee = z(Te, 2), De = z(L(Ee));
	yo(De), M(Ee);
	var Oe = z(Ee, 2), ke = z(L(Oe)), Ae = L(ke);
	Ae.value = Ae.__value = "", K(z(Ae), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = Zm(), r = R(n, !0), i = {};
		B(() => {
			G(r, V(t).name), i !== (i = V(t).id) && (n.value = (n.__value = i) ?? "");
		}), W(e, n);
	}), M(ke);
	var je;
	oo(ke), M(Oe), M(we), M(v);
	var Me = z(v, 2), Ne = L(Me), Pe = z(Ne, 2);
	Wm(L(Pe), {
		size: 18,
		"aria-hidden": "true"
	}), N(), M(Pe), M(Me), M(f), B((e) => {
		G(g, t.existing ? "编辑任务" : "添加任务"), G(x, `${V(r).length ?? ""}/200`), G(C, `${V(i).length ?? ""}/500`), xo(ae, (t.existing ?? t.defaults)?.priority === "高"), xo(T, (t.existing ?? t.defaults)?.priority !== "高"), xo(ue, (t.existing ?? t.defaults)?.urgent === !0), xo(fe, (t.existing ?? t.defaults)?.urgent !== !0), bo(me, t.existing?.dueDate ?? ""), Ce.disabled = e, bo(De, t.existing?.dueTime ?? ""), je !== (je = t.existing?.project ?? "") && (ke.value = (ke.__value = je) ?? "", ao(ke, je));
	}, [() => !V(c).trim()]), ra("submit", f, d), H("click", _, function(...e) {
		t.close?.apply(this, e);
	}), Do(b, () => V(r), (e) => I(r, e)), Do(ee, () => V(i), (e) => I(i, e)), H("keydown", _e, (e) => {
		e.key === "Enter" && (e.preventDefault(), l(V(o)));
	}), Do(_e, () => V(o), (e) => I(o, e)), H("keydown", Se, (e) => {
		e.key === "Enter" && (e.preventDefault(), u());
	}), Do(Se, () => V(c), (e) => I(c, e)), H("click", Ce, u), H("click", Ne, function(...e) {
		t.close?.apply(this, e);
	}), W(e, f), et();
}
ia(["click", "keydown"]);
// src/PersonalWorkbench.svelte
var eh = /* @__PURE__ */ U("<a><!><span> </span></a>"), th = /* @__PURE__ */ U("<!>新建任务", 1), nh = /* @__PURE__ */ U("<div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索任务…\"/></div> <!> <!>", 1), rh = /* @__PURE__ */ U("<li><button><strong> </strong><small> </small></button></li>"), ih = /* @__PURE__ */ U("<li class=\"pw-empty\">没有找到匹配项目。</li>"), ah = /* @__PURE__ */ U("<section class=\"pw-card pw-search-results\" aria-label=\"搜索结果\"><ul class=\"pw-records\"></ul></section>"), oh = /* @__PURE__ */ U("<span><!></span>"), sh = /* @__PURE__ */ ha("<svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg>"), ch = /* @__PURE__ */ U("<p> <span>· 示例数据</span></p>"), lh = /* @__PURE__ */ U("<!> ", 1), uh = /* @__PURE__ */ U("<header class=\"pw-top\"><div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索任务、项目和资料\"/></div> <!></header> <div class=\"pw-heading\"><div><h1 tabindex=\"-1\"> </h1><!></div> <!></div>", 1), dh = /* @__PURE__ */ U("<h1 class=\"sr-only\" tabindex=\"-1\">任务看板</h1>"), fh = /* @__PURE__ */ U("<p role=\"status\"> </p>"), ph = /* @__PURE__ */ U("<p role=\"status\" class=\"pw-muted\">浏览器存储不可用，刷新后会恢复演示数据。</p>"), mh = /* @__PURE__ */ U("<section tabindex=\"-1\" class=\"pw-card\"><h2> </h2><p class=\"pw-muted\"> </p><div class=\"pw-card-head\"><span> </span><strong> </strong></div><progress max=\"100\"></progress></section>"), hh = /* @__PURE__ */ U("<div class=\"pw-projects\"></div>"), gh = /* @__PURE__ */ U("<li tabindex=\"-1\"><time> </time><span> </span></li>"), _h = /* @__PURE__ */ U("<li>暂无日程。</li>"), vh = /* @__PURE__ */ U("<section class=\"pw-card\"><h2>日程时间线</h2><ol class=\"pw-timeline pw-schedule\"></ol></section>"), yh = /* @__PURE__ */ U("<p> </p>"), bh = /* @__PURE__ */ U("<li tabindex=\"-1\"><strong> </strong><!></li>"), xh = /* @__PURE__ */ U("<li class=\"pw-empty\"> </li>"), Sh = /* @__PURE__ */ U("<section class=\"pw-card\"><h2> </h2><ul class=\"pw-records\"></ul></section>"), Ch = /* @__PURE__ */ U("<form class=\"pw-card pw-form\"><h2>显示偏好</h2> <label>显示名称<input name=\"displayName\" required=\"\" maxlength=\"24\" pattern=\".*\\S.*\"/></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"compact\"/> 紧凑布局</label> <!></form>"), wh = /* @__PURE__ */ U("<label>日期<input name=\"date\" type=\"date\" required=\"\"/></label> <label>时间<input name=\"time\" type=\"time\" required=\"\"/></label>", 1), Th = /* @__PURE__ */ U("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label>"), Eh = /* @__PURE__ */ U("<div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!>个人工作台</a> <button class=\"pw-menu\" type=\"button\" aria-label=\"工作台菜单\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> 菜单</button> <nav class=\"pw-nav pw-nav-desktop\" aria-label=\"工作台菜单\"><!></nav> <!></aside> <main class=\"pw-main\"><!> <!> <!> <!></main></div> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\">工作台菜单</h2><button type=\"button\">关闭</button></div> <nav class=\"pw-nav\" aria-label=\"工作台菜单\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" required=\"\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <div class=\"pw-actions\"><!><!></div></form></dialog>", 1);
function Dh(e, t) {
	$e(t, !0);
	let n = (e) => {
		var t = _a();
		K(Sn(t), 17, () => a, (e) => e.id, (e, t) => {
			var n = eh(), r = L(n);
			Xa(r, () => V(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = R(z(r), !0);
			M(n), B(() => {
				q(n, "href", "#" + V(t).id), q(n, "aria-current", V(m) === V(t).id ? "location" : void 0), G(i, V(t).name);
			}), H("click", n, (e) => me(e, V(t).id)), W(e, n);
		}), W(e, t);
	}, r = (e) => {
		var t = nh(), n = Sn(t), r = L(n);
		As(r, {
			size: 17,
			"aria-hidden": "true"
		});
		var i = z(r);
		yo(i), M(n);
		var a = z(n, 2);
		Sf(a, {}), vf(z(a, 2), {
			onclick: () => he("tasks"),
			children: (e, t) => {
				var n = th();
				Is(Sn(n), {
					size: 16,
					"aria-hidden": "true"
				}), N(), W(e, n);
			},
			$$slots: { default: !0 }
		}), Do(i, () => V(ne), (e) => I(ne, e)), W(e, t);
	}, i = (e) => {
		var t = ah(), n = L(t);
		K(n, 21, () => V(ie), (e) => e.panel + e.id, (e, t) => {
			var n = rh(), r = L(n), i = L(r), o = R(i, !0), s = R(z(i));
			M(r), M(n), B((e) => {
				G(o, V(t).label), G(s, `${e ?? ""} · ${V(t).detail ?? ""}`);
			}, [() => a.find((e) => e.id === V(t).panel)?.name]), H("click", r, () => O(V(t).panel, { itemId: V(t).id })), W(e, n);
		}, (e) => {
			W(e, ih());
		}), M(n), M(t), W(e, t);
	}, a = [
		{
			id: "today",
			name: "今日工作台",
			icon: Zo
		},
		{
			id: "tasks",
			name: "任务清单",
			icon: es
		},
		{
			id: "mine",
			name: "我的任务",
			icon: os
		},
		{
			id: "board",
			name: "任务看板",
			icon: rs
		},
		{
			id: "projects",
			name: "项目看板",
			icon: ls
		},
		{
			id: "files",
			name: "资料档案",
			icon: fs
		},
		{
			id: "schedule",
			name: "日程安排",
			icon: hs
		},
		{
			id: "reviews",
			name: "复盘中心",
			icon: vs
		},
		{
			id: "notes",
			name: "工作纪要",
			icon: xs
		},
		{
			id: "people",
			name: "团队协同",
			icon: ws
		},
		{
			id: "settings",
			name: "系统设置",
			icon: Ds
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
	let l = "#tasks?status=pending", u = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full" }), d = /* @__PURE__ */ F(un(Tf())), f = /* @__PURE__ */ P(() => u.format(/* @__PURE__ */ new Date(V(d) + "T12:00"))), p = un(kf()), m = /* @__PURE__ */ F(un(c())), h = /* @__PURE__ */ P(() => V(m) === "tasks" || V(m) === "mine"), g = /* @__PURE__ */ F(void 0), _ = /* @__PURE__ */ F(un(location.hash === l ? "pending" : "")), v = /* @__PURE__ */ F(un(location.hash === "#board?view=status" ? "status" : "matrix")), y = /* @__PURE__ */ P(() => p.schedule.filter((e) => e.date === V(d))), b = /* @__PURE__ */ P(() => a.find((e) => e.id === V(m))), x = /* @__PURE__ */ P(() => V(m) === "today" || V(m) === "board" || V(h) ? "tasks" : V(m) in o ? V(m) : null), S = /* @__PURE__ */ P(() => V(m) in s ? V(m) : null), ee = /* @__PURE__ */ F(void 0), C, w, te = /* @__PURE__ */ F(!1), ne = /* @__PURE__ */ F(""), re = /* @__PURE__ */ P(() => V(ne).trim().toLowerCase()), ie = /* @__PURE__ */ P(() => V(re) ? [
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
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(V(re))) : []), ae, oe, T, se = /* @__PURE__ */ F(void 0), ce = /* @__PURE__ */ F(void 0), le = /* @__PURE__ */ F(0), E = /* @__PURE__ */ F("projects"), ue = /* @__PURE__ */ F(""), de = /* @__PURE__ */ F(!0);
	ur(() => {
		try {
			localStorage.setItem(wf, JSON.stringify(p));
		} catch {
			I(de, !1);
		}
	}), ur(() => {
		let e = window.setInterval(fe, 6e4);
		return () => window.clearInterval(e);
	});
	function fe() {
		I(d, Tf(), !0);
	}
	function pe() {
		C.open && !w.getClientRects().length && (C.close(), V(ee)?.focus());
	}
	function D() {
		I(m, c(), !0), I(_, location.hash === l ? "pending" : "", !0), I(v, location.hash === "#board?view=status" ? "status" : "matrix", !0), C.open && C.close(), I(ne, ""), I(ue, "");
	}
	async function O(e, { create: t = !1, itemId: n, pending: r = !1 } = {}) {
		let i = r ? l : "#" + e;
		i !== location.hash && (e !== "today" || location.hash) && history.pushState(null, "", i), D(), await Ii(), n && V(g) && (e === "tasks" || e === "mine") ? await V(g).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? V(ee))?.focus(), t && V(x) && await he(V(x)));
	}
	function me(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), O(t));
	}
	async function he(e, t, n) {
		if (e === "tasks") {
			T = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, I(se, t, !0), I(ce, n, !0), on(le), await Ii(), oe.showModal(), oe.querySelector("input[name=title]")?.focus();
			return;
		}
		I(E, e, !0), await Ii();
		let r = ae.querySelector("form");
		r?.reset();
		let i = r?.querySelector("input[name=date]");
		i && (i.value = Tf()), ae.showModal();
	}
	function k(e) {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = String(t.get("title") ?? "").trim(), r = String(t.get("detail") ?? "").trim();
		if (!n) return;
		let i = crypto.randomUUID();
		V(E) === "projects" ? p.projects.push({
			id: i,
			name: n,
			detail: r
		}) : V(E) === "schedule" ? (p.schedule.push({
			id: i,
			date: String(t.get("date")),
			time: String(t.get("time")),
			title: n
		}), p.schedule.sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time))) : p[V(E)].push({
			id: i,
			title: n,
			detail: r
		}), ae.close(), I(ue, "已保存：" + n);
	}
	function ge(e) {
		V(ce) ? Object.assign(V(ce), e) : p.tasks.push({
			...e,
			id: crypto.randomUUID(),
			status: "待办"
		}), oe.close(), I(ue, "已保存：" + e.title);
	}
	function _e(e, t) {
		let n = p.tasks.find((t) => t.id === e);
		n && Object.assign(n, t);
	}
	function ve(e, t) {
		let n = p.tasks.find((t) => t.id === e);
		n && n.status !== t && (n.statusBeforeCompletion = t === "已完成" && n.status !== "已完成" ? n.status : void 0, n.status = t);
	}
	var A = Eh();
	ra("popstate", pn, D), ra("hashchange", pn, D), ra("focus", pn, fe), ra("resize", pn, pe);
	var ye = Sn(A);
	let j;
	var be = L(ye), xe = L(be), Se = L(xe), Ce = (e) => {
		fm(e, {});
	}, we = (e) => {
		var t = oh();
		Zo(L(t), {
			size: 19,
			"aria-hidden": "true"
		}), M(t), W(e, t);
	};
	Ta(Se, (e) => {
		V(h) ? e(Ce) : e(we, -1);
	}), N(), M(xe);
	var Te = z(xe, 2);
	Ns(L(Te), {
		size: 20,
		"aria-hidden": "true"
	}), N(), M(Te), jo(Te, (e) => w = e, () => w);
	var Ee = z(Te, 2), De = L(Ee), Oe = (e) => {
		var t = _a();
		K(Sn(t), 16, () => [
			"board",
			"tasks",
			"mine",
			"schedule",
			"settings"
		], (e) => e, (e, t) => {
			let n = /* @__PURE__ */ P(() => a.find((e) => e.id === t));
			var r = eh(), i = L(r);
			Xa(i, () => V(n).icon, (e, t) => {
				t(e, {
					size: 23,
					"aria-hidden": "true"
				});
			});
			var o = R(z(i), !0);
			M(r), B(() => {
				q(r, "href", t === "board" ? "#board?view=status" : "#" + t), q(r, "aria-current", V(m) === t ? "location" : void 0), G(o, t === "schedule" ? "日历视图" : t === "settings" ? "设置" : V(n).name);
			}), W(e, r);
		}), W(e, t);
	}, ke = (e) => {
		var t = _a();
		K(Sn(t), 16, () => [
			"board",
			"tasks",
			"schedule",
			"settings"
		], (e) => e, (e, t) => {
			let n = /* @__PURE__ */ P(() => a.find((e) => e.id === t));
			var r = eh(), i = L(r);
			Xa(i, () => V(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			});
			var o = R(z(i), !0);
			M(r), B(() => {
				q(r, "href", "#" + V(n).id), q(r, "aria-current", V(m) === V(n).id ? "location" : void 0), G(o, t === "schedule" ? "日历视图" : t === "settings" ? "设置" : V(n).name);
			}), H("click", r, (e) => me(e, V(n).id)), W(e, r);
		}), W(e, t);
	}, Ae = (e) => {
		n(e);
	};
	Ta(De, (e) => {
		V(h) ? e(Oe) : V(m) === "board" ? e(ke, 1) : e(Ae, -1);
	}), M(Ee);
	var je = z(Ee, 2), Me = (e) => {
		W(e, sh());
	};
	Ta(je, (e) => {
		V(h) && e(Me);
	}), M(be);
	var Ne = z(be, 2), Pe = L(Ne), Fe = (e) => {
		var t = uh(), n = Sn(t), r = L(n), i = L(r);
		As(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = z(i);
		yo(a), M(r), Sf(z(r, 2), {}), M(n);
		var s = z(n, 2), c = L(s), l = L(c), u = R(l, !0);
		jo(l, (e) => I(ee, e), () => V(ee));
		var d = z(l), h = (e) => {
			var t = ch(), n = L(t);
			N(), M(t), B(() => G(n, `${p.name ?? ""} · ${V(f) ?? ""} `)), W(e, t);
		};
		Ta(d, (e) => {
			V(m) === "today" && !V(re) && e(h);
		}), M(c);
		var g = z(c, 2), _ = (e) => {
			vf(e, {
				variant: "outline",
				onclick: () => I(ne, ""),
				children: (e, t) => {
					N(), W(e, ga("返回当前面板"));
				},
				$$slots: { default: !0 }
			});
		}, v = (e) => {
			vf(e, {
				onclick: () => {
					V(x) && he(V(x));
				},
				children: (e, t) => {
					var n = lh(), r = Sn(n);
					Is(r, {
						size: 16,
						"aria-hidden": "true"
					});
					var i = z(r, 1, !0);
					B(() => G(i, o[V(x)])), W(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		Ta(g, (e) => {
			V(re) ? e(_) : V(x) && e(v, 1);
		}), M(s), B(() => G(u, V(re) ? "搜索结果" : V(b).name)), Do(a, () => V(ne), (e) => I(ne, e)), W(e, t);
	}, Ie = (e) => {
		var t = dh();
		jo(t, (e) => I(ee, e), () => V(ee)), W(e, t);
	};
	Ta(Pe, (e) => {
		V(m) !== "board" && !V(h) ? e(Fe) : V(h) || e(Ie, 1);
	});
	var Le = z(Pe, 2), Re = (e) => {
		var t = fh();
		let n;
		var r = R(t, !0);
		B(() => {
			n = $a(t, 1, "pw-feedback", null, n, { "sr-only": V(h) }), G(r, V(ue));
		}), W(e, t);
	};
	Ta(Le, (e) => {
		V(ue) && e(Re);
	});
	var ze = z(Le, 2), Be = (e) => {
		W(e, ph());
	};
	Ta(ze, (e) => {
		V(de) || e(Be);
	});
	var Ve = z(ze, 2), He = (e) => {
		{
			let t = /* @__PURE__ */ P(() => V(m) === "mine");
			jo(Mm(e, {
				get tasks() {
					return p.tasks;
				},
				get projects() {
					return p.projects;
				},
				get today() {
					return V(d);
				},
				get owner() {
					return p.name;
				},
				get mine() {
					return V(t);
				},
				setStatus: ve,
				createTask: (e, t) => {
					e.focus({ preventScroll: !0 }), he("tasks", t);
				},
				editTask: (e, t) => {
					t.focus({ preventScroll: !0 }), he("tasks", void 0, e);
				},
				get heading() {
					return V(ee);
				},
				set heading(e) {
					I(ee, e, !0);
				},
				get filter() {
					return V(_);
				},
				set filter(e) {
					I(_, e, !0);
				}
			}), (e) => I(g, e, !0), () => V(g));
		}
	}, Ue = (e) => {
		{
			let t = /* @__PURE__ */ P(() => V(re) ? i : void 0);
			zp(e, {
				get tasks() {
					return p.tasks;
				},
				get projects() {
					return p.projects;
				},
				get initialView() {
					return V(v);
				},
				update: _e,
				get toolbar() {
					return r;
				},
				get searchResults() {
					return V(t);
				},
				createTask: (e, t) => {
					t.focus({ preventScroll: !0 }), he("tasks", e);
				}
			});
		}
	}, We = (e) => {
		i(e);
	}, Ge = (e) => {
		Rf(e, {
			get data() {
				return p;
			},
			get today() {
				return V(y);
			},
			open: O
		});
	}, Ke = (e) => {
		var t = hh();
		K(t, 21, () => p.projects, (e) => e.id, (e, t) => {
			let n = /* @__PURE__ */ P(() => Af(p.tasks, V(t).id));
			var r = mh(), i = L(r), a = R(i, !0), o = z(i), s = R(o, !0), c = z(o), l = L(c), u = R(l), d = R(z(l));
			M(c);
			var f = z(c);
			M(r), B(() => {
				q(r, "id", "pw-item-" + V(t).id), G(a, V(t).name), G(s, V(t).detail), G(u, `${V(n).complete ?? ""} / ${V(n).total ?? ""} 项任务`), G(d, `${V(n).percent ?? ""}%`), bo(f, V(n).percent), q(f, "aria-label", V(t).name);
			}), W(e, r);
		}), M(t), W(e, t);
	}, qe = (e) => {
		var t = vh(), n = z(L(t));
		K(n, 21, () => p.schedule, (e) => e.id, (e, t) => {
			var n = gh(), r = L(n), i = R(r), a = R(z(r), !0);
			M(n), B(() => {
				q(n, "id", "pw-item-" + V(t).id), q(r, "datetime", V(t).date + "T" + V(t).time), G(i, `${V(t).date ?? ""} ${V(t).time ?? ""}`), G(a, V(t).title);
			}), W(e, n);
		}, (e) => {
			W(e, _h());
		}), M(n), M(t), W(e, t);
	}, Je = (e) => {
		var t = Sh(), n = L(t), r = R(n, !0), i = z(n);
		K(i, 21, () => p[V(S)], (e) => e.id, (e, t) => {
			var n = bh(), r = L(n), i = R(r, !0), a = z(r), o = (e) => {
				var n = yh(), r = R(n, !0);
				B(() => G(r, V(t).detail)), W(e, n);
			};
			Ta(a, (e) => {
				V(t).detail && e(o);
			}), M(n), B(() => {
				q(n, "id", "pw-item-" + V(t).id), G(i, V(t).title);
			}), W(e, n);
		}, (e) => {
			var t = xh(), n = R(t, !0);
			B(() => G(n, s[V(S)].empty)), W(e, t);
		}), M(i), M(t), B(() => G(r, s[V(S)].heading)), W(e, t);
	}, Ye = (e) => {
		var t = Ch(), n = z(L(t), 2), r = z(L(n));
		yo(r), M(n);
		var i = z(n, 2), a = L(i);
		yo(a), N(), M(i), vf(z(i, 2), {
			type: "submit",
			children: (e, t) => {
				N(), W(e, ga("保存设置"));
			},
			$$slots: { default: !0 }
		}), M(t), B(() => {
			bo(r, p.name), xo(a, p.compact);
		}), ra("submit", t, (e) => {
			e.preventDefault();
			let t = new FormData(e.currentTarget);
			p.name = String(t.get("displayName")).trim(), p.compact = t.has("compact"), I(ue, "设置已保存");
		}), W(e, t);
	};
	Ta(Ve, (e) => {
		V(h) ? e(He) : V(m) === "board" ? e(Ue, 1) : V(re) ? e(We, 2) : V(m) === "today" ? e(Ge, 3) : V(m) === "projects" ? e(Ke, 4) : V(m) === "schedule" ? e(qe, 5) : V(S) ? e(Je, 6) : e(Ye, -1);
	}), M(Ne), M(ye);
	var Xe = z(ye, 2), Ze = L(Xe), Qe = z(L(Ze));
	M(Ze);
	var tt = z(Ze, 2);
	n(L(tt)), M(tt), M(Xe), jo(Xe, (e) => C = e, () => C);
	var nt = z(Xe, 2);
	Da(L(nt), () => V(le), (e) => {
		$m(e, {
			get projects() {
				return p.projects;
			},
			get defaults() {
				return V(se);
			},
			get existing() {
				return V(ce);
			},
			close: () => oe.close(),
			save: ge
		});
	}), M(nt), jo(nt, (e) => oe = e, () => oe);
	var rt = z(nt, 2), it = L(rt), at = L(it), ot = R(at, !0), st = z(at, 2), ct = L(st, !0);
	N(), M(st);
	var lt = z(st, 2), ut = (e) => {
		var t = wh();
		N(2), W(e, t);
	}, dt = (e) => {
		var t = Th(), n = L(t, !0);
		N(), M(t), B(() => G(n, V(E) === "projects" ? "项目说明" : s[V(E)].detail)), W(e, t);
	};
	Ta(lt, (e) => {
		V(E) === "schedule" ? e(ut) : e(dt, -1);
	});
	var ft = z(lt, 2), pt = L(ft);
	vf(pt, {
		variant: "outline",
		onclick: () => ae.close(),
		children: (e, t) => {
			N(), W(e, ga("取消"));
		},
		$$slots: { default: !0 }
	}), vf(z(pt), {
		type: "submit",
		children: (e, t) => {
			N(), W(e, ga("保存"));
		},
		$$slots: { default: !0 }
	}), M(ft), M(it), M(rt), jo(rt, (e) => ae = e, () => ae), B(() => {
		j = $a(ye, 1, "pw-shell", null, j, {
			compact: p.compact,
			"board-shell": V(m) === "board",
			"list-shell": V(h)
		}), q(Te, "aria-expanded", V(te)), G(ot, o[V(E)]), G(ct, V(E) === "people" ? "姓名" : "名称");
	}), H("click", xe, (e) => me(e, "today")), H("click", Te, () => {
		C.showModal(), I(te, !0);
	}), ra("close", Xe, () => I(te, !1)), H("click", Qe, () => C.close()), ra("close", nt, () => T?.focus({ preventScroll: !0 })), ra("submit", it, k), W(e, A), et();
}
ia(["click"]);
// src/main.ts
var Oh = document.querySelector("#personal-workbench");
Oh && (Oh.replaceChildren(), ba(Dh, { target: Oh }));
