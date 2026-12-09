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
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, x = 8192, S = 16384, C = 32768, w = 1 << 25, T = 65536, ee = 1 << 19, te = 1 << 20, E = 1 << 25, ne = 1 << 21, re = 1 << 22, ie = 1 << 23, D = 1 << 26, ae = Symbol("$state"), oe = Symbol("component"), se = Symbol("legacy props"), O = Symbol("attributes"), ce = Symbol("class"), le = Symbol("style"), ue = Symbol("text"), de = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var fe = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), pe = {}, me = Symbol("uninitialized"), he = "http://www.w3.org/2000/svg";
function ge() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function _e(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ve() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ye() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/hydration.js
var k = !1;
function be(e) {
	k = e;
}
var A;
function xe(e) {
	if (e === null) throw _e(), pe;
	return A = e;
}
function Se() {
	return xe(/* @__PURE__ */ Sn(A));
}
function j(e) {
	if (k) {
		if (/* @__PURE__ */ Sn(A) !== null) throw _e(), pe;
		A = e;
	}
}
function M(e = 1) {
	if (k) {
		for (var t = e, n = A; t--;) n = /* @__PURE__ */ Sn(n);
		A = n;
	}
}
function Ce(e = !0) {
	for (var t = 0, n = A;;) {
		if (Mn(n) === 8) {
			var r = Hn(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ Sn(n);
		e && zn(n), n = i;
	}
}
function we(e) {
	if (!e || Mn(e) !== 8) throw _e(), pe;
	return Hn(e) ?? "";
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/equality.js
function Te(e) {
	return e === this.v;
}
function Ee(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function De(e) {
	return !Ee(e, this.v);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/errors.js
function Oe(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ke(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function Ae(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function je() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Me(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Ne() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Pe() {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
function Fe(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Ie() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Le() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Re() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ze() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/index.js
var Be = !1;
function Ve() {
	Be = !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var He = [];
function Ue() {
	var e = He;
	He = [], p(e);
}
function We(e) {
	if (He.length === 0 && !kt) {
		var t = He;
		queueMicrotask(() => {
			t === He && Ue();
		});
	}
	He.push(e);
}
function Ge() {
	for (; He.length > 0;) Ue();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/status.js
var Ke = ~(y | b | v);
function qe(e, t) {
	e.f = e.f & Ke | t;
}
function Je(e) {
	e.f & 512 || e.edges === null ? qe(e, v) : qe(e, b);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/context.js
function Ye(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function Xe(e, t) {
	return e === null && Oe(t), e.c ??= new Map(Ye(e) || void 0);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/context.js
var Ze = null;
function Qe(e) {
	Ze = e;
}
function $e(e) {
	return Xe(Ze, "getContext").get(e);
}
function et(e, t = !1, n) {
	Ze = {
		p: Ze,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: Kr,
		l: Be && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function tt(e) {
	var t = Ze, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) fr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Ze = t.p, nt(e);
}
function nt(e = {}) {
	return i(e, oe, { value: !0 }), e;
}
function rt() {
	return !Be || Ze !== null && Ze.l === null;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var it = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function at(e, t, n, r) {
	r(t.map(rt() ? st : lt));
}
function ot(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function st(e) {
	var t = 2 | y;
	return Kr !== null && (Kr.f |= ee), {
		ctx: Ze,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Te,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: me,
		wv: 0,
		parent: Kr,
		ac: null
	};
}
var ct = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function N(e) {
	let t = /* @__PURE__ */ st(e);
	return Yr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function lt(e) {
	let t = /* @__PURE__ */ st(e);
	return t.equals = De, t;
}
function ut(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) wr(t[n]);
	}
}
function dt(e) {
	var t = Kr, n = e.parent;
	if (!zr && n !== null && e.v !== me && n.f & 24576) return ge(), Je(e), e.v;
	qr(n);
	try {
		return ut(e), Ci(e);
	} finally {
		qr(t);
	}
}
function ft(e) {
	var t = e;
	if (_i(t)) {
		var n = Et?.records, r = n?.get(t);
		r !== void 0 && mi(r.deps, r.dv) ? (n.delete(t), Ai(t, r)) : dt(t);
	}
}
function pt(e) {
	var t = Tt, n = t.get(e);
	if (n !== void 0 || oi !== null && !(e.f & 512) && (n = ui(e), n !== void 0)) return n;
	var r = si, i = Et, a = wt.get(e), o = a ?? e, s = a === void 0 ? (e.f & D) !== 0 : a.assigned, c = i.get_record(e);
	return s && !hi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && mi(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && mi(e.deps, e.dv) ? n = e : (dt(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : oi !== null && di(e, n, r), n;
}
function mt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Fi(t), Sr(t));
}
function ht(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Ii(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var gt = null, _t = null, vt = null, yt = null, bt = null;
function xt(e) {
	bt = e;
}
function St(e) {
	var t = bt = {
		reverted_values: new Map(bt?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: bt
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function Ct(e) {
	for (var t = bt; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var wt = null, Tt = null, Et = null, Dt = null, Ot = /* @__PURE__ */ new Set(), kt = !1, At = null, jt = null, Mt = 0, Nt = null, Pt = 0, Ft = 1, It = null, Lt = class e {
	id = Ft++;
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
		_t === null ? gt = _t = this : (_t.next = this, this.prev = _t), _t = this;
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
		if (vt = yt = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (bt?.derived_cache.clear(), this.started = !0, It = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#S(e, t);
			this.#a.clear();
		}
		this.activate();
		for (var n = At = [], r = [], i = jt = []; this.#o.length > 0;) {
			Mt++ > 1e3 && (this.#w(), zt());
			for (let e of this.#f()) try {
				this.#h(e, n, r);
			} catch (t) {
				throw Yt(e, !0), this.#u() || this.discard(), t;
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (vt = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, b);
		}
		if (At = null, jt = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, ot).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
			for (let e of this.#s) Yt(e);
			return i.length > 0 ? vt : null;
		}
		let l = this.#g();
		if (l) return this.#b(r), this.#b(n), l.#v(this), l;
		this.#C(!0), this.#x(this.#e);
		var u = Bt, d = Vt;
		try {
			Bt = !0, Gt(n, Gt(r));
		} finally {
			Bt = u, Vt = d;
		}
		this.#i?.resolve();
		var f = vt;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && bt !== null) for (let [e, t] of bt.reverted_values) f.previous.get(e)?.wv !== t.wv && bt.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= v;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= v : i & 4 ? t.push(r) : _i(r) && Ii(r);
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
			r !== 0 && (this.#y(n, n.dv === null ? b : r), qe(n, v));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Kt(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === me && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & ie) !== 0,
			assigned: (e.f & D) !== 0
		}), a !== void 0 && this.previous.set(e, a)), zr ? Ct(e) : a !== void 0 && (bt?.reverted_values.set(e, a), bt?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : fi(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & re) !== 0
		};
		this.current.set(e, s), Bt && (Vt ??= /* @__PURE__ */ new Set()).add(e), wt?.set(e, s), n && ci(), Tt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && qt(e, s), n || (Nt = null, Pt = 0, this.mark(e, y, i), Nt = null, mr && Xt.size > 0 && Zt === 0 && an());
	}
	deactivate() {
		vt = yt = wt = Tt = Et = null;
	}
	flush() {
		var e = St(this.previous);
		try {
			if (this.#p(), Ot.size > 0) for (let e of Ot) Ot.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			Mt = 0, Dt = null, At = null, jt = null, bt = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#x(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(ct);
		this.#w(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		this.#e.set(e, Ut?.size ? Ut : null);
	}
	ondiscard(e) {
		this.#t.set(e, Ut?.size ? Ut : null);
	}
	#x(e) {
		Hi(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = St();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					bt = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (vt === null) {
			let t = vt = new e();
			yt === null && !kt && We(() => {
				t.started || t.flush();
			});
		}
		return vt;
	}
	activate() {
		vt = this, Et = this, It !== this.id && (It = null), wt = Tt = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = rt(), a = r.length;
			if (Pt += a, Pt > 1e5 && Nt === null && (Nt = /* @__PURE__ */ new Set()), Nt !== null) {
				if (Nt.has(e)) return;
				Nt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== Kr) {
					var l = (c & y) === 0;
					if (mr && c & 131072) this.is_fork || (l && qe(s, t), Xt.add(s));
					else if (c & 2) {
						l && qe(s, t);
						var u = s;
						Tt?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && Ht !== null && (qe(d, t), Ht.add(d)), n === null ? this.schedule(d, t) : (qe(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Dt = e, Et !== null && Et !== this && e !== Ur) this.#y(e, e.f & 2097152 ? t : b);
		else {
			if (yt !== this && Ur === null) {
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
		e.f & 2048 || qe(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && bi(i) && !bi(r);
				if (e && !n && (Ai(r, i), r.f & 4194304)) for (let e = gt; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(ct);
				Mi(r);
			}
		}
	}
	#w() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? gt = t : e.next = t, t === null ? _t = e : t.prev = e, this.linked = !1, this.#C();
		}
	}
};
function Rt(e) {
	var t = kt, n = Et === vt ? null : Et;
	kt = !0;
	try {
		var r;
		for (e && (Rt(), r = e());;) {
			if (Ge(), vt === null) return r;
			vt.flush();
		}
	} finally {
		kt = t, Et = n;
	}
}
function zt() {
	try {
		Ne();
	} catch (e) {
		ar(e, Dt);
	}
}
var Bt = !1, Vt = null, Ht = null, Ut = null;
function Wt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Gt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !vt?.is_skipped(i) && !Wt(i) && _i(i)) {
			Ht = /* @__PURE__ */ new Set();
			var a = ti;
			if (Ii(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Er(i), Ht?.size > 0) {
				var o = bt;
				t !== null && St(t);
				var s = Ut;
				Ut = new Map(t);
				try {
					for (let e of Ht) {
						if (e.f & 24576 || vt?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Ht.has(n) && (Ht.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || vt?.is_skipped(n) || Ii(n);
						}
					}
				} finally {
					Ut = s, Ht?.clear(), bt = o;
				}
			}
			if (ti !== a && vt !== null && Vt !== null) for (let e of Vt) {
				var c = vt.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Vt?.clear();
	}
	return Ht = null, t;
}
function Kt(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function qt(e, t) {
	ci(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | ie : e.f & ~ie, e.f & 2 && (e.f |= D, Je(e));
}
function Jt(e) {
	var t = wt, n = Tt, r = Et;
	wt = Tt = Et = null;
	try {
		e();
	} finally {
		wt = t, Tt = n, Et = r;
	}
}
function Yt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		qe(e, v);
		for (var n = e.first; n !== null;) Yt(n, t), n = n.next;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dev/tracing.js
var Xt = /* @__PURE__ */ new Set(), Zt = 0;
function Qt(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Te,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function P(e, t) {
	let n = Qt(e, t);
	return Yr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function $t(e, t = !1, n = !0) {
	let r = Qt(e);
	return t || (r.equals = De), Be && n && Ze !== null && Ze.l !== null && (Ze.l.s ??= []).push(r), r;
}
function en(e) {
	Ur !== null && (!Wr || Ur.f & 131072) && rt() && Ur.f & 4325394 && (Jr === null || !Jr.has(e)) && Re();
}
function F(e, t, n = !1) {
	return en(e), tn(e, t, n);
}
function tn(e, t, n = !1) {
	return rn(e, n ? dn(t) : t, jt);
}
function nn(e, t) {
	return en(e), rn(e, t, jt);
}
function rn(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = wt?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Lt.ensure();
		(e.f & 67110914) == 2050 && dt(e), a.capture(e, t, r, !1, n), rt() && Kr !== null && Kr.f & 1024 && !(Kr.f & 96) && ($r === null ? ei([e]) : $r.push(e));
	} else zr && Ct(e);
	return t;
}
function an() {
	Jt(on);
}
function on() {
	for (let e of Xt) {
		e.f & 1024 && qe(e, b);
		let t;
		try {
			t = _i(e);
		} catch {
			t = !0;
		}
		t && Ii(e);
	}
	Xt.clear();
}
function sn(e, t = 1) {
	var n = B(e), r = t === 1 ? n++ : n--;
	return nn(e, n), r;
}
function cn(e) {
	tn(e, e.v + 1);
}
function ln(e) {
	return (wt?.get(e) ?? e).v;
}
function un(e) {
	return ((zr && e.wv <= Br ? bt?.reverted_values.get(e) : void 0) ?? wt?.get(e) ?? e).v;
}
function dn(t) {
	if (typeof t != "object" || !t || ae in t || oe in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ P(0), u = null, d = ri, f = (e) => {
		if (ri === d) return e();
		var t = Ur, n = ri;
		Gr(null), ii(d);
		var r = e();
		return Gr(t), ii(n), r;
	};
	i && r.set("length", /* @__PURE__ */ P(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : me, n = /* @__PURE__ */ P(e, u);
		try {
			n.v = dn(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Ie(), en(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ P(n.value, u);
				return r.set(t, e), e;
			}) : tn(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			en(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (tn(n, me), cn(o)), !0;
		},
		get(e, n, i) {
			if (n === ae) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ P(dn(s ? e[n] : me), u)), r.set(n, o)), o !== void 0) {
				var c = B(o);
				return c === me ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = B(i);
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
			if (t === ae) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (Kr !== null || Ur !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ P(i ? dn(e[t]) : me, u)), r.set(t, n)), B(n) !== me) : i;
		},
		set(e, t, n, s) {
			en(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < ln(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && tn(d, me);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), tn(c, dn(n)), r.set(t, c));
			else {
				l = ln(c) !== me;
				var h = f(() => dn(n));
				tn(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= ln(g) && tn(g, _ + 1);
				}
				cn(o);
			}
			return !0;
		},
		ownKeys(e) {
			B(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || un(t) !== me;
			});
			for (var [n, i] of r) un(i) !== me && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Le();
		}
	});
}
function fn(e) {
	try {
		if (typeof e == "object" && e && ae in e) return e[ae];
	} catch {}
	return e;
}
function pn(e, t) {
	return Object.is(fn(e), fn(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var mn, hn = Pe, gn = Pe;
function _n() {
	if (mn === void 0) {
		mn = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		hn = a(t, "firstChild").get, gn = a(t, "nextSibling").get, u(e) && (e[ce] = void 0, e[O] = null, e[le] = void 0, e.__e = void 0), u(n) && (n[ue] = void 0);
	}
}
function vn(e) {
	return document.createTextNode(e);
}
function yn() {
	return document.createTextNode("");
}
function bn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function xn(e) {
	return hn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function Sn(e) {
	return gn.call(e);
}
function I(e, t) {
	if (!k) return /* @__PURE__ */ xn(e);
	var n = /* @__PURE__ */ xn(A);
	if (n === null) n = In(A, yn());
	else if (t && Mn(n) !== 3) {
		var r = yn();
		return Ln(n, r), xe(r), r;
	}
	return t && An(n), xe(n), n;
}
function Cn(e, t = !1) {
	if (!k) {
		var n = /* @__PURE__ */ xn(e);
		return jn(n) && Hn(n) === "" ? /* @__PURE__ */ Sn(n) : n;
	}
	if (t) {
		if (Mn(A) !== 3) {
			var r = yn();
			return A && Ln(A, r), xe(r), r;
		}
		An(A);
	}
	return A;
}
function L(e, t = !1) {
	if (!k) return /* @__PURE__ */ xn(e);
	var n = I(e, t);
	return j(e), n;
}
function R(e, t = 1, n = !1) {
	let r = k ? A : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ Sn(r);
	if (!k) return r;
	if (n) {
		if (Mn(r) !== 3) {
			var a = yn();
			return r === null ? i && Rn(i, a) : Ln(r, a), xe(a), a;
		}
		An(r);
	}
	return xe(r), r;
}
function wn(e) {
	e.textContent = "";
}
function Tn() {
	return Ut !== null && (Kr.f & C) !== 0;
}
function En(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Dn() {
	return document.createDocumentFragment();
}
function On(e = "") {
	return document.createComment(e);
}
function kn(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function An(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Mn(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function jn(e) {
	return e instanceof Comment;
}
function Mn(e) {
	if (e != null) return e.nodeType;
}
function Nn(e) {
	return e.nodeName;
}
function Pn(e) {
	return e.lastChild;
}
function Fn(e) {
	return e.parentNode;
}
function In(e, t) {
	return e.appendChild(t);
}
function Ln(e, t) {
	e.before(t);
}
function Rn(e, t) {
	e.after(t);
}
function zn(e) {
	e.remove();
}
function Bn(e, t) {
	return e.removeChild(t);
}
function Vn(e, t) {
	e.nodeValue = t;
}
function Hn(e) {
	return e.nodeValue;
}
function Un(e, t) {
	e.value = t ?? "";
}
function Wn(e, t) {
	e.checked = t;
}
function Gn(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function Kn(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function qn(e, t) {
	return e.getAttribute(t);
}
function Jn(e, t) {
	e.removeAttribute(t);
}
function Yn(e, t) {
	return e.hasAttribute(t);
}
function Xn(e, t) {
	e.innerHTML = t;
}
function Zn(e, t) {
	return document.importNode(e, t);
}
function Qn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function $n(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function er(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function tr(e, t) {
	e.style.removeProperty(t);
}
function nr(e, t) {
	e.style.cssText = t;
}
function rr(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/error-handling.js
function ir(e) {
	var t = Kr;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ar(e, t);
}
function ar(e, t) {
	if (e === pe) throw e;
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
function or(e) {
	Kr === null && (Ur === null && Me(e), je()), zr && Ae(e);
}
function sr(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function cr(e, t) {
	var n = Kr;
	n !== null && n.f & 8192 && (e |= x);
	var r = {
		ctx: Ze,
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
		r: it
	}, i = r;
	if (e & 4) At === null ? Lt.ensure().schedule(r, y) : At.push(r);
	else if (t !== null) {
		try {
			Ii(r);
		} catch (e) {
			throw wr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= T));
	}
	if (i !== null && (i.parent = n, n !== null && sr(i, n), Ur !== null && Ur.f & 2 && !(e & 64))) {
		var a = Ur;
		(a.effects ??= []).push(i);
	}
	return r;
}
function lr() {
	return Ur !== null && !Wr;
}
function ur(e) {
	let t = cr(8, null);
	return qe(t, v), t.teardown = e, t;
}
function dr(e) {
	or("$effect");
	var t = Kr.f;
	if (!Ur && t & 32 && Ze !== null && !Ze.i) {
		var n = Ze;
		(n.e ??= []).push(e);
	} else return fr(e);
}
function fr(e) {
	return cr(4 | te, e);
}
function pr(e) {
	return or("$effect.pre"), cr(8 | te, e);
}
var mr = !1;
function hr(e) {
	Lt.ensure();
	let t = cr(64 | ee, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Dr(t, () => {
			wr(t), n(void 0);
		}) : (wr(t), n(void 0));
	});
}
function gr(e) {
	return cr(4, e);
}
function _r(e, t = 0) {
	return cr(8 | t, e);
}
function z(e, t = [], n = [], r = []) {
	at(r, t, n, (t) => {
		cr(8, () => {
			e(...t.map(B));
		});
	});
}
function vr(e, t = 0) {
	return cr(16 | t, e);
}
function yr(e, t = 0) {
	return cr(_ | t, e);
}
function br(e) {
	return cr(32 | ee, e);
}
function xr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = zr, r = Br, i = bt, a = Ur;
		Vr(!0), Gr(null);
		try {
			t.call(null);
		} catch (t) {
			ar(t, e.parent);
		} finally {
			Vr(n, r), xt(i), Gr(a);
		}
	}
}
function Sr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : wr(n, t), n = r;
	}
}
function Cr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || wr(t), t = n;
	}
}
function wr(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Tr(e.nodes.start, e.nodes.end), n = !0), e.f |= w, Sr(e, t && !n), Fi(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		xr(e);
	} finally {}
	e.f ^= w, e.f |= S;
	var i = e.parent;
	i !== null && i.first !== null && Er(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Tr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ Sn(e);
		zn(e), e = n;
	}
}
function Er(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Dr(e, t, n = !0) {
	var r = [];
	e.f |= 256, Or(e, r, !0);
	var i = () => {
		n && wr(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = bt, s = () => {
			if (!--a) {
				var e = bt;
				try {
					o && (o.derived_cache.clear(), xt(o)), i();
				} finally {
					o && xt(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function Or(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= x;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				Or(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function kr(e) {
	e.f &= -257, Ar(e, !0);
}
function Ar(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= x, e.f & 1024 || Lt.ensure().schedule(e, b);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			Ar(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function jr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ Sn(n);
			In(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var Mr = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function Nr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, We(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Pr(e) {
	k && /* @__PURE__ */ xn(e) !== null && wn(e);
}
var Fr = !1;
function Ir() {
	Fr || (Fr = !0, Qn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[de]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Lr(e) {
	var t = Ur, n = Kr;
	Gr(null), qr(null);
	try {
		return e();
	} finally {
		Gr(t), qr(n);
	}
}
function Rr(e, t, n, r = n) {
	e.addEventListener(t, () => Lr(n));
	let i = e[de];
	e[de] = i ? () => {
		i(), r(!0);
	} : () => r(!0), Ir();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var zr = !1, Br = 0;
function Vr(e, t = ti) {
	zr = e, Br = t;
}
var Hr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, Ur = null, Wr = !1;
function Gr(e) {
	Ur = e;
}
var Kr = null;
function qr(e) {
	Kr = e;
}
var Jr = null;
function Yr(e) {
	Ur !== null && (Ur.f & 2097152 || Ur.f & 2) && (Jr ??= /* @__PURE__ */ new Set()).add(e);
}
var Xr = null, Zr = 0, Qr = null, $r = null;
function ei(e) {
	$r = e;
}
var ti = 1, ni = 0, ri = ni;
function ii(e) {
	ri = e;
}
var ai = 0, oi = null, si = 0;
function ci() {
	ai !== 0 && (oi?.clear(), si++);
}
function li() {
	ai = 0, oi = null;
}
function ui(e) {
	if (oi !== null) {
		var t = oi.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function di(e, t, n) {
	oi !== null && n === si && oi.set(e, {
		entry: t,
		wv: t.wv
	});
}
function fi(e = !1) {
	return e || ci(), ++ti;
}
function pi(e) {
	return wt === null ? (ft(e), e.wv) : e.f & 2 ? pt(e).wv : (wt.get(e) ?? e).wv;
}
function mi(e, t) {
	if (e !== null) {
		ai !== 0 && wt !== null && (ai += t.length, ai > 1e5 && (oi ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (pi(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function hi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (wt === null ? ft(i) : a = pt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (hi(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (pi(i) > t) return !0;
	}
	return !1;
}
function gi(e) {
	return !!(e.f & 4194320) && Et?.get_record(e) || e;
}
function _i(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (hi(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = gi(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (wt === null) {
			var a = ai !== 0, o = si;
			if (a && (ai += i.length, ai > 1e5 && (oi ??= /* @__PURE__ */ new Map(), !(t & 512) && oi.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (ft(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === si && oi?.set(e, null);
		} else if (!mi(r, i)) return !0;
	}
	return t & 512 && qe(e, v), !1;
}
function vi(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Jr !== null && Jr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), vi(o, t, n);
		} else t === a && vt.schedule(t, n === void 0 ? y : b);
	}
}
var yi = null;
function bi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function xi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (wt === null || t.previous.size === 0 || e.folded.includes(t));
}
function Si(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : Et !== null && Et === vt;
}
function Ci(e) {
	var t = Xr, n = Zr, r = Qr, i = $r, a = Ur, o = Jr, s = Ze, c = Wr, l = ri, u = e.f;
	Xr = null, Zr = 0, Qr = null, $r = null, Ur = u & 96 ? null : e, Jr = null, Qe(e.ctx), Wr = !1, ri = ++ni;
	var d = yi;
	yi = null;
	try {
		e.f |= ne;
		var f = (0, e.fn)();
		if (e.f |= C, wi(e, u, f, !1), rt() && $r !== null && !Wr && (Xr !== null || Zr > 0) && !(e.f & 6146)) for (var p = 0; p < $r.length; p++) vi($r[p], e);
		if (a !== null && a !== e) {
			if (ni++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = ni;
			if (t !== null) for (let e of t) e.rv = ni;
			$r !== null && (i === null ? i = $r : i.push(...$r));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = ir(t);
		} finally {
			wi(e, u, m, m === t);
		}
		return m;
	} finally {
		yi?.signal, e.f ^= ne, Xr = t, Zr = n, Qr = r, $r = i, Ur = a, Jr = o, Qe(s), Wr = c, ri = l, yi = d;
	}
}
function wi(e, t, n, r) {
	var i = e.deps, a = Zr + (Xr === null ? 0 : Xr.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && zr) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Zr ? i[c] : Xr[c - Zr];
				s = Math.max(s, Vi(l));
			}
			Hr = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & D) !== 0
			};
		} else if (t & 2 && wt === null && gt !== null && gt.next !== null && Di(e, t), Xr === null && wt === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && Ti(e, n, r);
		} else Ei(e, t, a, n, r);
	}
}
function Ti(e, t, n) {
	var r = e.f & ~D;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = fi(!0), r = n ? r | ie : r & ~ie), e.f = r, Je(e);
}
function Ei(e, t, r, i, a) {
	var o = Si(t);
	if (wt !== null && t & 2) {
		var s = wt.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Xr !== null || Zr !== c?.length) && (l = Zr === 0 ? Xr : c.slice(0, Zr).concat(Xr ?? []));
	for (var u = !o && wt === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Oi(f), wt !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && wt !== null && t & 2 && Di(e, t);
	var p = o || ji(e), m = lr() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (Xr !== null) {
			e.edges = h = h.slice();
			for (f of Xr) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Zr; d < h.length; d++) Pi(e, h[d]);
		if (m && Xr !== null) for (f of Xr) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = gt; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Pi(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (o) {
		var y = Et;
		(y.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: i,
			e: a,
			wv: ki(e, y, i, a),
			ac: yi
		} : {
			deps: l,
			dv: u,
			ac: yi
		});
	} else e.deps = l, e.dv = u, t & 2 && (Ti(e, i, a), Et?.records?.delete(e));
}
function Di(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && vt !== null && vt.is_fork && !i.signal.aborted, o = gt; o !== null; o = o.next) o !== Et && !o.records?.has(e) && (i === null || a || xi(vt, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & ie) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Oi(e) {
	if (wt === null) return e.wv;
	if (e.f & 2) {
		var t = Tt.get(e);
		return t === void 0 ? Qr?.get(e) ?? -1 : t.wv;
	}
	return (wt.get(e) ?? e).wv;
}
function ki(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return fi(!0);
}
function Ai(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | ie : n.f & ~ie) & ~D, Je(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function ji(e) {
	for (var t = gt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Mi(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || ji(e))) {
		for (var i of t) r !== null && n.call(r, i) || Pi(e, i);
		e.edges = r;
	}
}
function Ni(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Pi(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Xr === null || !n.call(Xr, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, Tt?.delete(s)), s.v !== me && Je(s), mt(s), Fi(s);
	}
}
function Fi(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Pi(e, t[n]);
}
function Ii(e) {
	var t = e.f;
	if (!(t & 16384)) {
		qe(e, v);
		var n = Kr;
		Kr = e;
		try {
			t & 16777232 ? Cr(e) : Sr(e), xr(e);
			var r = Ci(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = ti;
		} finally {
			Kr = n;
		}
	}
}
async function Li() {
	await Promise.resolve(), Rt();
}
function B(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	Mr?.add(e);
	var a = null;
	if (Ur !== null && !Wr && !(Kr !== null && Kr.f & 16384) && (Jr === null || !Jr.has(e))) {
		i = r && !(e.f & 512) && !!(Ur.f & 512);
		var o = Ur.deps;
		if (Ur.f & 2097152) e.rv < ni && (e.rv = ni, Xr === null && o !== null && o[Zr] === e ? Zr++ : Xr === null ? Xr = [e] : Xr.push(e));
		else {
			a = Ur;
			var s = Ur.edges;
			s !== null && n.call(s, e) || (Ur.edges = s === null ? [e] : [...s, e]), Ni(e, Ur);
		}
	}
	if (zr) {
		var c = Bi(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & C) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && ai === 0) {
			ai = 1;
			try {
				wt === null ? ft(u) : l = pt(u);
			} finally {
				li();
			}
		} else wt === null ? ft(u) : l = pt(u);
		if (l !== void 0 && !(u.f & 512) && Ur !== null && !Wr && Ur.f & 2097152) {
			var f = (Qr ??= /* @__PURE__ */ new Map()).get(u);
			Qr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (ht(u), zi(u));
	} else wt !== null && (l = wt.get(e));
	if (a !== null && Ri(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function Ri(e, t, r) {
	var i = gi(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function zi(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Ni(t, e), t.f & 2 && !(t.f & 512) && (ht(t), zi(t));
}
function Bi(e) {
	var t = e.wv > Br ? void 0 : bt?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (bt ?? St()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? wt?.get(n), o = a === void 0 ? (n.f & D) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & ie) !== 0,
		assigned: (n.f & D) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Vi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (dt(n), i = Hr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Vi(e) {
	return (Bi(e) ?? wt?.get(e) ?? e).wv;
}
function Hi(e) {
	var t = Wr;
	try {
		return Wr = !0, e();
	} finally {
		Wr = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Ui(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Wi = [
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
function Gi(e) {
	return Wi.includes(e);
}
var Ki = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), qi = {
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
function Ji(e) {
	return e = e.toLowerCase(), qi[e] ?? e;
}
[...Ki];
var Yi = ["touchstart", "touchmove"];
function Xi(e) {
	return Yi.includes(e);
}
var Zi = [
	"textarea",
	"script",
	"style",
	"title"
];
function Qi(e) {
	return Zi.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var $i = Symbol("events"), ea = Symbol("propagation stopped at"), ta = /* @__PURE__ */ new Set(), na = /* @__PURE__ */ new Set();
function ra(e, t, n, r = {}) {
	var i = it != null;
	function a(...e) {
		if (i) return Lr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || ua.call(t, a), r.capture || a[ea] !== t) return Lr(() => n?.call(this, a));
	}
	return Qn(t, e, a, r), a;
}
function ia(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = ra(e, t, n, a);
	it == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ur(() => {
		$n(t, e, o, a);
	});
}
function V(e, t, n) {
	(t[$i] ??= {})[e] = n;
}
function aa(e) {
	for (var t = 0; t < e.length; t++) ta.add(e[t]);
	for (var n of na) n(e);
}
var oa = /* @__PURE__ */ new Map();
function sa(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Xi(i);
				for (let t of [e, document]) {
					var o = oa.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), oa.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, ua, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(ta)), na.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = oa.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, ua), i.delete(r), i.size === 0 && oa.delete(t)) : i.set(r, a);
		}
		na.delete(n);
	};
}
var ca = null, la = !1;
function ua(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[ea] === t)) {
		n || delete e[ea];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		ca = e, la || (la = !0, setTimeout(() => {
			la = !1, ca = null;
		}));
		var c = 0, l = ca === e && e[$i];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[$i] = t;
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
			var f = Ur, p = Kr;
			Gr(null), qr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[$i]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[ea] = t);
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
				s = null, e[$i] = t, delete e.currentTarget, Gr(f), qr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var da = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function fa(e) {
	return da?.createHTML(e) ?? e;
}
function pa(e) {
	var t = En("template");
	return Xn(t, fa(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function ma(e, t) {
	var n = Kr;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function H(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (k) return ma(A, null), A;
		r === void 0 && (r = pa(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ xn(r)));
		var t = Zn(r, !0);
		return n ? ma(/* @__PURE__ */ xn(t), Pn(t)) : ma(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ha(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (k) return ma(A, null), A;
		if (!o) {
			var e = /* @__PURE__ */ xn(pa(a));
			if (i) for (o = Dn(); /* @__PURE__ */ xn(e);) In(o, /* @__PURE__ */ xn(e));
			else o = /* @__PURE__ */ xn(e);
		}
		var t = Zn(o, !0);
		return i ? ma(/* @__PURE__ */ xn(t), Pn(t)) : ma(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ga(e, t) {
	return /* @__PURE__ */ ha(e, t, "svg");
}
function _a(e = "") {
	if (!k) {
		var t = vn(e + "");
		return ma(t, t), t;
	}
	var n = A;
	return Mn(n) === 3 ? An(n) : (Ln(n, n = yn()), xe(n)), ma(n, n), n;
}
function va() {
	if (k) return ma(A, null), A;
	var e = Dn(), t = On(""), n = bn();
	return In(e, t), In(e, n), ma(t, n), e;
}
function U(e, t) {
	if (k) {
		var n = Kr;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = A), Se();
	} else e !== null && Ln(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var ya = T | ee, ba = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = k ? A : null;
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
			var t = Kr;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = Kr.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = vr(() => {
			if (k) {
				let e = we(this.#t);
				if (Se(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, ya), k && (this.#e = A);
	}
	#u() {
		var e = k;
		try {
			this.#a = br(() => this.#r(this.#e));
		} catch (t) {
			e && be(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		We(r), t && (this.#s = br(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? ye() : (t = !0, n && ze(), this.#s !== null && Dr(this.#s, () => {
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
					ar(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (S | w)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = br(() => {
				this.#r(this.#e);
			}), Lt.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = Kr, n = Ur, r = Ze;
		qr(this.#i), Gr(this.#i), Qe(this.#i.ctx);
		try {
			return Lt.ensure(), e();
		} finally {
			qr(t), Gr(n), Qe(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && Dr(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Ln(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	queue_effects(e) {
		for (let t of this.#l) qe(t, y), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function W(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ue] ??= Hn(e)) && (e[ue] = n, Vn(e, `${n}`));
}
function xa(e, t) {
	return Sa(e, t);
}
function Sa(e, t) {
	return Ca(e, t);
}
function Ca(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = hr(() => {
		var o = n ?? In(t, bn());
		new ba(o, { pending: () => {} }, (t) => {
			et({});
			var n = Ze;
			if (a && (n.c = a), i && (r.$$events = i), k && ma(t, null), l = e(t, r) || nt(), k && (Kr.nodes.end = A, A === null || Mn(A) !== 8 || Hn(A) !== "]")) throw _e(), pe;
			tt();
		}, s);
		var u = c ? null : sa(t);
		return () => {
			if (u?.(), o !== n) {
				var e = Fn(o);
				e && Bn(e, o);
			}
		};
	});
	return wa.set(l, u), l;
}
var wa = /* @__PURE__ */ new WeakMap();
function Ta(e, t) {
	let n = wa.get(e);
	return n ? (wa.delete(e), n(t)) : Promise.resolve();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var Ea = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = it;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) kr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (kr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), zn(Pn(r.fragment)), Ln(this.anchor, r.fragment), n = r.effect, n.f &= ~E);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = Dn();
						jr(r, t), In(t, bn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else wr(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), Dr(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (wr(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = vt, r = Tn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = Dn(), a = bn();
				In(i, a);
				var o = br(() => t(a));
				o.f |= E, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, br(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else k && (this.anchor = A), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function G(e, t, n = !1) {
	var r;
	k && (r = A, Se());
	var i = new Ea(e), a = n ? T : 0;
	function o(e, t) {
		if (k) {
			var n = we(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Ce();
				xe(a), i.anchor = a, be(!1), i.ensure(e, t), be(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	vr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/key.js
var Da = Symbol("NaN");
function Oa(e, t, n) {
	k && Se();
	var r = new Ea(e), i = !rt();
	vr(() => {
		var e = t();
		e !== e && (e = Da), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function ka(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = ka(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Aa() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ka(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function ja(e) {
	return typeof e == "object" ? Aa(e) : e ?? "";
}
var Ma = [..." 	\n\r\f\xA0\v﻿"];
function Na(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Ma.includes(r[o - 1])) && (s === r.length || Ma.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Pa(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Fa(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Ia(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Fa)), i && c.push(...Object.keys(i).map(Fa));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Fa(e.substring(l, u).trim());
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
		return r && (n += Pa(r)), i && (n += Pa(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function La(e, t) {
	return t;
}
function Ra(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Dr(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Ba(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = Fn(l);
			wn(u), In(u, l), e.items.clear();
		}
		Ba(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function za(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Ba(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? za(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= E, jr(a, Dn()), a !== e.effect.last && (Ya(e, a.prev, a.next), Ya(e, e.effect.last, a), Ya(e, a, null))) : wr(t[i], n);
	}
}
function Va(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Ha = /* @__PURE__ */ new WeakMap(), Ua = {};
function Wa() {
	var e = Ha.get(it ?? Ua);
	if (e) return e;
	var t = bn();
	return Ha.set(it ?? Ua, t), t;
}
function K(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = k ? xe(/* @__PURE__ */ xn(u)) : In(u, bn());
	}
	k && Se();
	var d = null, f = /* @__PURE__ */ lt(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = B(f);
				v.fallback = d, Ka(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= E, Ja(d, null, c)) : kr(d) : Dr(d, () => {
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
				e ??= za(v), !e.has(t) && !Va(v, t) && wr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: vr(() => {
			var e = B(f), t = e.length;
			let r = !1;
			k && we(c) === "[!" != (t === 0) && (c = Ce(), xe(c), be(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = vt, v = Tn(), y = 0; y < t; y += 1) {
				k && Mn(A) === 8 && Hn(A) === "]" && (c = A, r = !0, be(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && rn(S.v, b), S.i && rn(S.i, y), v && _.unskip_effect(S.e)) : (S = qa(l, m ? c : Wa(), b, x, y, o, n, i), m || (S.e.f |= E, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = br(() => s(c)) : (d = br(() => s(Wa())), d.f |= E, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && ke("", "", ""), k && t > 0 && xe(Ce()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && be(!0), B(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, k && (c = A);
}
function Ga(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ka(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Ga(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (kr(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= E, _ === l) Ja(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Ya(e, d, _), Ya(e, _, y), Ja(_, y, n), d = _, p = [], m = [], l = Ga(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) Ja(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Ya(e, S.prev, C.next), Ya(e, d, S), Ya(e, C, b), l = b, d = C, --v, p = [], m = [];
				} else u.delete(_), Ja(_, l, n), Ya(e, _.prev, _.next), Ya(e, _, d === null ? e.effect.first : d.next), Ya(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Ga(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Ga(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Ba(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var w = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && w.push(l), l = Ga(l.next);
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
			Ra(e, w, ee);
		}
	}
	o && We(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function qa(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Qt(n) : /* @__PURE__ */ $t(n, !1, !1) : null, l = o & 2 ? Qt(i) : null;
	return {
		v: c,
		i: l,
		e: br(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Ja(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ Sn(r);
		if (Ln(a, r), r === i) return;
		r = o;
	}
}
function Ya(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Xa(e, t, ...n) {
	var r = new Ea(e);
	vr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Za(e, t, n) {
	var r;
	k && (r = A, Se());
	var i = new Ea(e);
	vr(() => {
		var e = t() ?? null;
		if (k && we(r) === "[" != (e !== null)) {
			var a = Ce();
			xe(a), i.anchor = a, be(!1), i.ensure(e, e && ((t) => n(t, e))), be(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Qa(e, t, n, r, i, a) {
	let o = k;
	k && Se();
	var s = null;
	k && Mn(A) === 1 && (s = A, Se());
	var c = k ? A : e, l = new Ea(c, !1);
	vr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? he : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = k;
				if (s = k ? s : En(e, a), ma(s, s), r) {
					var i = null;
					k && Qi(e) && In(s, i = On(""));
					var o = k ? /* @__PURE__ */ xn(s) : In(s, bn());
					k && (o === null ? be(!1) : xe(o)), r(s, o), i && Bn(s, i);
				}
				Kr.nodes.end = s, n || Ln(t, s);
			}
			k && xe(t);
		}), () => {};
	}, T), ur(() => {}), o && (be(!0), xe(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function $a(e, t) {
	var n = void 0, r;
	yr(() => {
		n !== (n = t()) && (r &&= (wr(r), null), n && (r = br(() => {
			gr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function eo(e, t, n, r, i, a) {
	var o = e[ce];
	if (k || o !== n || o === void 0) {
		var s = Na(n, r, a);
		k && s === qn(e, "class") || (s == null ? Jn(e, "class") : t ? e.className = s : kn(e, "class", s)), e[ce] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && rr(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function to(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? tr(e, i) : er(e, i, a, r));
	}
}
function no(e, t, n, r) {
	var i = e[le];
	if (k || i !== t) {
		var a = Ia(t, r);
		k && a === qn(e, "style") || (a == null ? Jn(e, "style") : nr(e, a)), e[le] = t;
	} else r && (Array.isArray(r) ? (to(e, n?.[0], r[0]), to(e, n?.[1], r[1], "important")) : to(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function ro(e, t) {
	t ? Yn(e, "selected") || kn(e, "selected", "") : Jn(e, "selected");
}
function io(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, ao(e, !n || "__value" in e));
}
function ao(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = lo(c);
			ro(c, i ? a.includes(l) : pn(l, r));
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
function oo(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return ve();
		for (var i of t.options) i.selected = n.includes(lo(i));
	} else {
		for (i of t.options) if (pn(lo(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function so(e) {
	var t = new MutationObserver((t) => {
		t.every(uo) || ("__defaultValue" in e && ao(e, !1), "__value" in e && oo(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), ur(() => {
		t.disconnect();
	});
}
function co(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Rr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), lo);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && lo(o);
		}
		n(a), e.__value = a, vt !== null && r.add(vt);
	}), gr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(Et))) {
			if (oo(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = lo(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function lo(e) {
	return "__value" in e ? e.__value : e.value;
}
function uo(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var fo = Symbol("class"), po = Symbol("style"), mo = Symbol("is custom element"), ho = Symbol("is html"), go = fe ? "link" : "LINK", _o = fe ? "input" : "INPUT", vo = fe ? "option" : "OPTION", yo = fe ? "select" : "SELECT";
function bo(e) {
	if (k) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Yn(e, "value")) {
					var n = e.value;
					q(e, "value", null), e.value = n;
				}
				if (Yn(e, "checked")) {
					var r = e.checked;
					q(e, "checked", null), e.checked = r;
				}
			}
		};
		e[de] = n, We(n), Ir();
	}
}
function xo(e, t) {
	var n = To(e);
	n.value === (n.value = t ?? void 0) || it == null && typeof t == "string" && e.value === t || Un(e, t);
}
function So(e, t) {
	var n = To(e);
	n.checked !== (n.checked = t ?? void 0) && Wn(e, t);
}
function q(e, t, n, r) {
	var i = To(e);
	if (!(k && (i[t] = qn(e, t), t === "src" || t === "srcset" || t === "href" && Nn(e) === go))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Jn(e, t) : typeof n != "string" && Do(e).has(t) ? e[t] = n : (!k || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && kn(e, t, n));
	}
}
function Co(e, t, n, r, i = !1, a = !1) {
	k && i && Nn(e) === _o && ("defaultValue" in n || "defaultChecked" in n || bo(e));
	var o = To(e), s = o[mo], c = !o[ho];
	let l = k && s;
	l && be(!1);
	var u = t || {}, d = Nn(e) === vo, f = Nn(e) === yo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = ja(n.class) : (r || n[fo]) && (n.class = null), n[po] && (n.style ??= null);
		var m = Do(e);
		if (it == null && Nn(e) === _o && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, q(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") eo(e, it == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[fo], n[fo]), u[i] = l, u[fo] = n[fo];
			else if (i === "style") no(e, l, t?.[po], n[po]), u[i] = l, u[po] = n[po];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Yn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = it == null && Gi(r);
							if (Ui(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								$n(e, r, u[n], t), u[n] = null;
							}
							if (v) V(r, e, l), aa([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = ra(r, e, a, t);
							}
						} else if (i === "style") q(e, i, l);
						else if (i === "autofocus") it == null ? Nr(e, !!l) : l ? kn(e, i, l) : Jn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || it != null || typeof l != "string" || e.value !== l) && Un(e, l);
						else if (i === "selected" && d) ro(e, l);
						else {
							var y = i;
							c || (y = Ji(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && it == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Jn(n, y), Gn(n, e), Un(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Jn(n, y), Kn(n, e), Wn(n, r ? e : !1);
									}
								} else Jn(e, i), y === "value" && (e.__value = null);
							} else b && it != null ? (y === "defaultValue" ? Gn(e, l) : Kn(e, l), y in o && (o[y] = me)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = me)) : (it != null || typeof l != "function") && q(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && be(!0);
	}
	return u;
}
function wo(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	at(i, n, r, (n) => {
		var r = void 0, i = {}, c = Nn(e) === yo, l = !1;
		if (yr(() => {
			var u = t(...n.map(B)), d = Co(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && io(f, u.defaultValue), "value" in u && oo(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || wr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && wr(i[t]), i[t] = br(() => $a(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			gr(() => {
				var e = r;
				"defaultValue" in e && io(u, e.defaultValue), oo(u, e.value, !0), so(u);
			});
		}
		l = !0;
	});
}
function To(e) {
	return e[O] ??= {
		[mo]: Nn(e).includes("-"),
		[ho]: it == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var Eo = /* @__PURE__ */ new Map();
function Do(e) {
	var t = qn(e, "is"), n = t || Nn(e), r = Eo.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || Eo.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Oo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Rr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = Ao(e) ? jo(a) : a, n(a), vt !== null && r.add(vt), await Li(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (k && e.defaultValue !== e.value || Hi(t) == null && e.value) && (n(Ao(e) ? jo(e.value) : e.value), vt !== null && r.add(vt)), _r(() => {
		var n = t();
		e === document.activeElement && r.has(Et) || Ao(e) && n === jo(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function ko(e, t, n = t) {
	Rr(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (k && e.defaultChecked !== e.checked || Hi(t) == null) && n(e.checked), _r(() => {
		e.checked = !!t();
	});
}
function Ao(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function jo(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Mo(e, t) {
	return e === t || e?.[ae] === t;
}
function No(e = nt(), t, n, r) {
	var i = Ze.r, a = Kr;
	return gr(() => {
		var o, s;
		return _r(() => {
			o = s, s = r?.() || [], Hi(() => {
				Mo(n(...s), e) || (t(e, ...s), o && Mo(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Mo(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var Po = !1;
function Fo(e) {
	var t = Po;
	try {
		return Po = !1, [e(), Po];
	} finally {
		Po = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var Io = {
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
function J(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, Io);
}
var Lo = {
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
		if (t === ae || t === se) return !1;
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
function Y(...e) {
	return new Proxy({ props: e }, Lo);
}
function Ro(e, t, n, r) {
	var i = !Be || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ st(r), B(u)) : (l && (l = !1, c = s ? Hi(r) : r), c);
	let f;
	if (o) {
		var p = ae in e || se in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = Fo(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Fe(t), f(m)));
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
	var v = !1, y = (n & 1 ? st : lt)(() => (v = !1, g()));
	o && B(y);
	var b = Kr;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? B(y) : i && o ? dn(e) : e;
			return F(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return zr && v || b.f & 16384 ? y.v : B(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
_n(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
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
}, Wo = Symbol("lucide-context"), Go = () => $e(Wo), Ko = /* @__PURE__ */ new Set([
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
]), qo = /* @__PURE__ */ ga("<svg><!><!></svg>");
function Jo(e, t) {
	et(t, !0);
	let n = Go() ?? {}, r = Ro(t, "color", 19, () => n.color ?? "currentColor"), i = Ro(t, "size", 19, () => n.size ?? 24), a = Ro(t, "width", 19, i), o = Ro(t, "height", 19, i), s = Ro(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = Ro(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = Ro(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = Ro(t, "iconNode", 19, () => []), d = Ro(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ J(t, Ko), m = /* @__PURE__ */ N(() => !!t.children || Uo(p)), _ = /* @__PURE__ */ N(() => Ho(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: Bo("lucide-icon", n.class),
		hasA11yProp: B(m),
		attributes: p
	})), v = /* @__PURE__ */ N(() => g(B(_), 3)), y = /* @__PURE__ */ N(() => B(v)[1]), b = /* @__PURE__ */ N(() => h(B(v)[2], () => [], !0)), x = /* @__PURE__ */ N(() => ({
		...B(y),
		class: [...B(y).class.split(" "), t.class]
	}));
	var S = qo();
	wo(S, () => ({ ...B(x) }));
	var C = I(S);
	K(C, 17, () => B(b), La, (e, t) => {
		var n = /* @__PURE__ */ N(() => g(B(t), 2));
		let r = () => B(n)[0], i = () => B(n)[1];
		var a = va();
		Qa(Cn(a), r, !0, (e, t) => {
			wo(e, () => ({ ...i() }));
		}), U(e, a);
	}), Xa(R(C), () => t.children ?? f), j(S), U(e, S), tt();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye.svelte
var Yo = {
	name: "eye",
	size: 24,
	node: [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
Yo.node;
var Xo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zo(e, t) {
	let n = /* @__PURE__ */ J(t, Xo);
	Jo(e, Y(() => n, { get icon() {
		return Yo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye-off.svelte
var Qo = {
	name: "eye-off",
	size: 24,
	node: [
		["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
		["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
		["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
		["path", { d: "m2 2 20 20" }]
	]
};
Qo.node;
var $o = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function es(e, t) {
	let n = /* @__PURE__ */ J(t, $o);
	Jo(e, Y(() => n, { get icon() {
		return Qo;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lock.svelte
var ts = {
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
ts.node;
var ns = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function rs(e, t) {
	let n = /* @__PURE__ */ J(t, ns);
	Jo(e, Y(() => n, { get icon() {
		return ts;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/mail.svelte
var is = {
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
is.node;
var as = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function os(e, t) {
	let n = /* @__PURE__ */ J(t, as);
	Jo(e, Y(() => n, { get icon() {
		return is;
	} }));
}
// src/AuthBrand.svelte
var ss = (e, t = f, n = f, r = f) => {
	var i = cs();
	z(() => q(i, "transform", `translate(${t() ?? ""} ${n() ?? ""}) scale(${r() ?? ""})`)), U(e, i);
}, cs = /* @__PURE__ */ ga("<g><ellipse cy=\"4\" rx=\"15\" ry=\"4\" fill=\"var(--auth-art-shadow)\" opacity=\".35\"></ellipse><path d=\"M-2 4v-22h4V4z\" fill=\"var(--auth-art-mid)\"></path><path d=\"M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z\" fill=\"url(#auth-tree)\"></path></g>"), ls = /* @__PURE__ */ ga("<path d=\"M29 307 109 281 184 310 105 347Z\" fill=\"var(--auth-art-shadow)\" opacity=\".27\"></path><path d=\"m25 307 86-32 74 27-79 38Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m25 307 81 33v11l-81-32Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m106 340 79-38v12l-79 37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m40 293 69-27 64 23-68 32Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m40 293 65 28v11l-65-27Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m105 321 68-32v12l-68 31Z\" fill=\"var(--auth-art-floor)\"></path><ellipse cx=\"105\" cy=\"298\" rx=\"35\" ry=\"7\" fill=\"var(--auth-art-shadow)\" opacity=\".34\"></ellipse><path d=\"M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z\" fill=\"url(#auth-body)\"></path><path d=\"M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z\" fill=\"url(#auth-body)\"></path><path d=\"M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z\" fill=\"url(#auth-belly)\"></path><path d=\"M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z\" fill=\"url(#auth-body)\"></path><path d=\"M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z\" fill=\"url(#auth-body)\"></path><ellipse cx=\"92\" cy=\"234\" rx=\"17\" ry=\"18\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 92 234)\"></ellipse><ellipse cx=\"117\" cy=\"225\" rx=\"15\" ry=\"17\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 117 225)\"></ellipse><circle cx=\"96\" cy=\"235\" r=\"8\" fill=\"var(--auth-ink)\"></circle><circle cx=\"120\" cy=\"226\" r=\"7\" fill=\"var(--auth-ink)\"></circle><circle cx=\"98\" cy=\"232\" r=\"2.5\" fill=\"var(--auth-art-white)\"></circle><circle cx=\"122\" cy=\"224\" r=\"2.4\" fill=\"var(--auth-art-white)\"></circle><path d=\"M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z\" fill=\"var(--avatar-beak)\"></path><path d=\"M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z\" fill=\"var(--avatar-beak)\"></path><path d=\"m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z\" fill=\"var(--auth-art-mid)\" opacity=\".57\"></path>", 1), us = /* @__PURE__ */ ga("<path d=\"m15 294 91-31 86 27-89 42Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m15 294 88 38v9l-88-37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m103 332 89-42v9l-89 42Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m86 288 24-10 24 9-23 11Z\" fill=\"var(--auth-art-mid)\"></path><path d=\"m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m104 273 9-4v20l-9 4Z\" fill=\"var(--auth-art-mid)\"></path><g transform=\"matrix(1 -.34 0 1 49 203)\"><rect x=\"-9\" y=\"4\" width=\"106\" height=\"85\" rx=\"8\" fill=\"var(--auth-art-mid)\"></rect><rect width=\"106\" height=\"85\" rx=\"8\" fill=\"url(#auth-plinth)\"></rect><path d=\"M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z\" fill=\"var(--auth-art-white)\"></path><path d=\"M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17\" stroke=\"var(--auth-art-highlight)\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><g fill=\"var(--auth-art-highlight)\"><circle cx=\"21\" cy=\"28\" r=\"4\"></circle><circle cx=\"21\" cy=\"45\" r=\"4\"></circle><circle cx=\"21\" cy=\"62\" r=\"4\"></circle><circle cx=\"91\" cy=\"8\" r=\"2\"></circle><circle cx=\"97\" cy=\"8\" r=\"2\"></circle></g><path d=\"M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z\" fill=\"var(--auth-art-mid)\"></path></g><ellipse cx=\"65\" cy=\"196\" rx=\"12\" ry=\"13\" fill=\"url(#auth-body)\" transform=\"rotate(20 65 196)\"></ellipse><path d=\"m60 196 4 4 6-8\" stroke=\"var(--auth-art-white)\" fill=\"none\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), ds = /* @__PURE__ */ H("<div class=\"auth-brand\"><div class=\"auth-brand-top\"><svg class=\"auth-owl-logo\" viewBox=\"0 0 40 38\" aria-hidden=\"true\"><path d=\"m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z\" fill=\"var(--auth-logo-fill)\"></path><path d=\"M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z\" fill=\"var(--auth-art-white)\"></path><circle cx=\"13\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><circle cx=\"27\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><path d=\"m16 25 4-3 4 3-4 6Z\" fill=\"var(--avatar-beak)\"></path></svg> <p class=\"auth-wordmark\">AutoOwl</p> <p> </p></div> <svg class=\"auth-scene\" viewBox=\"0 0 196 458\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"auth-tree\" x2=\".9\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-mid)\"></stop></linearGradient><linearGradient id=\"auth-plinth\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient><linearGradient id=\"auth-body\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-deep)\"></stop></linearGradient><linearGradient id=\"auth-belly\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient></defs><path d=\"M0 250q59-14 100 5t96-19v222H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".23\"></path><path d=\"M0 344q47 4 104 25t92 16v73H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".43\"></path><path d=\"M0 417q37-8 88-28t108-14v83H0Z\" fill=\"var(--auth-art-white)\" opacity=\".55\"></path><path d=\"M55 458q54-51 141-63v63Z\" fill=\"var(--auth-art-highlight)\" opacity=\".28\"></path><!><!><!><!><!><path d=\"m157 343 8-4 8 3-8 5Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z\" fill=\"var(--auth-art-mid)\" opacity=\".65\"></path></svg></div>");
function fs(e, t) {
	let n = Ro(t, "register", 3, !1);
	var r = ds(), i = I(r), a = L(R(I(i), 4), !0);
	j(i);
	var o = R(i, 2), s = R(I(o), 5), c = (e) => {
		var t = ls();
		M(21), U(e, t);
	}, l = (e) => {
		var t = us();
		M(8), U(e, t);
	};
	G(s, (e) => {
		n() ? e(c) : e(l, -1);
	});
	var u = R(s);
	ss(u, () => 30, () => 397, () => .9);
	var d = R(u);
	ss(d, () => 64, () => 394, () => .49);
	var f = R(d);
	ss(f, () => n() ? 39 : 24, () => n() ? 300 : 284, () => .48), ss(R(f), () => n() ? 170 : 179, () => n() ? 294 : 270, () => .58), M(2), j(o), j(r), z(() => W(a, n() ? "开启高效的工作之旅" : "让工作更高效 · 让管理更智能")), U(e, r);
}
// src/Login.svelte
var ps = /* @__PURE__ */ H("<p class=\"auth-error\" role=\"alert\"> </p>"), ms = /* @__PURE__ */ H("<p class=\"auth-feedback\" role=\"status\"> </p>"), hs = /* @__PURE__ */ H("<div class=\"auth-page\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><form class=\"auth-card\"><h2>欢迎回来</h2> <p class=\"auth-subtitle\">登录您的 AutoOwl 账号</p> <p class=\"auth-preview\" role=\"note\">前端预览：不会提交真实凭据。</p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input type=\"email\" name=\"email\" aria-label=\"邮箱地址\" placeholder=\"请输入邮箱地址\" autocomplete=\"email\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" aria-label=\"密码\" placeholder=\"请输入密码\" autocomplete=\"current-password\" required=\"\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <div class=\"auth-options\"><label class=\"auth-check\"><input type=\"checkbox\"/> 记住账号</label> <button type=\"button\" class=\"auth-link\">忘记密码？</button></div> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span>或使用以下方式登录</span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\" aria-label=\"Apple 登录（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"Google 登录（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"更多登录方式（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\">还没有账号？ <button type=\"button\" class=\"auth-link\">立即注册</button></p></form></div></div></div>");
function gs(e, t) {
	et(t, !0);
	let n = /* @__PURE__ */ P(""), r = /* @__PURE__ */ P(""), i = /* @__PURE__ */ P(!1), a = /* @__PURE__ */ P(!1), o = /* @__PURE__ */ P(""), s = /* @__PURE__ */ P(!1), c = /* @__PURE__ */ P("");
	function l(e) {
		e.preventDefault(), !B(n).trim() || !B(r) ? F(o, "请填写邮箱和密码") : (F(s, !0), F(o, ""), F(c, ""), setTimeout(() => {
			F(s, !1), t.switchTo("workbench");
		}, 600));
	}
	var u = hs(), d = I(u), f = I(d);
	fs(f, {});
	var p = R(f, 2), m = I(p), h = R(I(m), 6), g = (e) => {
		var t = ps(), n = L(t, !0);
		z(() => W(n, B(o))), U(e, t);
	};
	G(h, (e) => {
		B(o) && e(g);
	});
	var _ = R(h, 2), v = (e) => {
		var t = ms(), n = L(t, !0);
		z(() => W(n, B(c))), U(e, t);
	};
	G(_, (e) => {
		B(c) && e(v);
	});
	var y = R(_, 2), b = I(y);
	os(I(b), {
		size: 18,
		"aria-hidden": "true"
	}), j(b);
	var x = R(b, 2);
	bo(x), j(y);
	var S = R(y, 2), C = I(S);
	rs(I(C), {
		size: 18,
		"aria-hidden": "true"
	}), j(C);
	var w = R(C, 2);
	bo(w);
	var T = R(w, 2), ee = I(T), te = (e) => {
		es(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, E = (e) => {
		Zo(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	G(ee, (e) => {
		B(i) ? e(te) : e(E, -1);
	}), j(T), j(S);
	var ne = R(S, 2), re = I(ne), ie = I(re);
	bo(ie), M(), j(re);
	var D = R(re, 2);
	j(ne);
	var ae = R(ne, 2), oe = L(ae, !0), se = R(ae, 4), O = I(se), ce = R(O, 2), le = R(ce, 2);
	j(se);
	var ue = R(se, 2), de = R(I(ue));
	j(ue), j(m), j(p), j(d), j(u), z(() => {
		q(w, "type", B(i) ? "text" : "password"), q(T, "aria-label", B(i) ? "隐藏密码" : "显示密码"), ae.disabled = B(s), W(oe, B(s) ? "登录中…" : "登录");
	}), ia("submit", m, l), Oo(x, () => B(n), (e) => F(n, e)), Oo(w, () => B(r), (e) => F(r, e)), V("click", T, () => F(i, !B(i))), ko(ie, () => B(a), (e) => F(a, e)), V("click", D, () => F(c, "找回密码暂未接入（前端预览）")), V("click", O, () => F(c, "Apple 登录暂不可用（前端预览）")), V("click", ce, () => F(c, "Google 登录暂不可用（前端预览）")), V("click", le, () => F(c, "其他登录方式暂不可用（前端预览）")), V("click", de, () => t.switchTo("register")), U(e, u), tt();
}
aa(["click"]);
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
	let n = /* @__PURE__ */ J(t, vs);
	Jo(e, Y(() => n, { get icon() {
		return _s;
	} }));
}
// src/Register.svelte
var bs = /* @__PURE__ */ H("<p class=\"auth-error\" role=\"alert\"> </p>"), xs = /* @__PURE__ */ H("<p class=\"auth-feedback\" role=\"status\"> </p>"), Ss = /* @__PURE__ */ H("<div class=\"auth-page auth-register\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><form class=\"auth-card\"><h2>注册账号</h2> <p class=\"auth-subtitle\">创建您的 AutoOwl 账号</p> <p class=\"auth-preview\" role=\"note\">前端预览：不会创建真实账号。</p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input type=\"text\" name=\"name\" aria-label=\"用户名\" placeholder=\"请输入用户名\" autocomplete=\"username\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input type=\"email\" name=\"email\" aria-label=\"邮箱地址\" placeholder=\"请输入邮箱地址\" autocomplete=\"email\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" aria-label=\"密码\" placeholder=\"请输入密码\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"confirm\" aria-label=\"确认密码\" placeholder=\"请再次输入密码\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-check auth-terms\"><input type=\"checkbox\"/> <span>我已阅读并同意 <button type=\"button\" class=\"auth-link\">《用户协议》</button> 和 <button type=\"button\" class=\"auth-link\">《隐私政策》</button></span></label> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span>或使用以下方式注册</span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\" aria-label=\"Apple 注册（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"Google 注册（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"更多注册方式（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\">已有账号？<button type=\"button\" class=\"auth-link\">立即登录</button></p></form></div></div></div>");
function Cs(e, t) {
	et(t, !0);
	let n = /* @__PURE__ */ P(""), r = /* @__PURE__ */ P(""), i = /* @__PURE__ */ P(""), a = /* @__PURE__ */ P(""), o = /* @__PURE__ */ P(!1), s = /* @__PURE__ */ P(!1), c = /* @__PURE__ */ P(!1), l = /* @__PURE__ */ P(""), u = /* @__PURE__ */ P(!1), d = /* @__PURE__ */ P("");
	function f(e) {
		e.preventDefault(), B(n).trim() ? B(r).trim() ? B(i).length < 8 ? F(l, "密码至少 8 个字符") : B(i) === B(a) ? B(c) ? (F(u, !0), F(l, ""), F(d, ""), setTimeout(() => {
			F(u, !1), t.switchTo("workbench");
		}, 600)) : F(l, "请先同意用户协议和隐私政策") : F(l, "两次输入的密码不一致") : F(l, "请输入邮箱地址") : F(l, "请输入用户名");
	}
	var p = Ss(), m = I(p), h = I(m);
	fs(h, { register: !0 });
	var g = R(h, 2), _ = I(g), v = R(I(_), 6), y = (e) => {
		var t = bs(), n = L(t, !0);
		z(() => W(n, B(l))), U(e, t);
	};
	G(v, (e) => {
		B(l) && e(y);
	});
	var b = R(v, 2), x = (e) => {
		var t = xs(), n = L(t, !0);
		z(() => W(n, B(d))), U(e, t);
	};
	G(b, (e) => {
		B(d) && e(x);
	});
	var S = R(b, 2), C = I(S);
	ys(I(C), {
		size: 18,
		"aria-hidden": "true"
	}), j(C);
	var w = R(C, 2);
	bo(w), j(S);
	var T = R(S, 2), ee = I(T);
	os(I(ee), {
		size: 18,
		"aria-hidden": "true"
	}), j(ee);
	var te = R(ee, 2);
	bo(te), j(T);
	var E = R(T, 2), ne = I(E);
	rs(I(ne), {
		size: 18,
		"aria-hidden": "true"
	}), j(ne);
	var re = R(ne, 2);
	bo(re);
	var ie = R(re, 2), D = I(ie), ae = (e) => {
		es(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, oe = (e) => {
		Zo(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	G(D, (e) => {
		B(o) ? e(ae) : e(oe, -1);
	}), j(ie), j(E);
	var se = R(E, 2), O = I(se);
	rs(I(O), {
		size: 18,
		"aria-hidden": "true"
	}), j(O);
	var ce = R(O, 2);
	bo(ce);
	var le = R(ce, 2), ue = I(le), de = (e) => {
		es(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, fe = (e) => {
		Zo(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	G(ue, (e) => {
		B(s) ? e(de) : e(fe, -1);
	}), j(le), j(se);
	var pe = R(se, 2), me = I(pe);
	bo(me);
	var he = R(me, 2), ge = R(I(he)), _e = R(ge, 2);
	j(he), j(pe);
	var ve = R(pe, 2), ye = L(ve, !0), k = R(ve, 4), be = I(k), A = R(be, 2), xe = R(A, 2);
	j(k);
	var Se = R(k, 2), M = R(I(Se));
	j(Se), j(_), j(g), j(m), j(p), z(() => {
		q(re, "type", B(o) ? "text" : "password"), q(ie, "aria-label", B(o) ? "隐藏密码" : "显示密码"), q(ce, "type", B(s) ? "text" : "password"), q(le, "aria-label", B(s) ? "隐藏密码" : "显示密码"), ve.disabled = B(u), W(ye, B(u) ? "注册中…" : "注册");
	}), ia("submit", _, f), Oo(w, () => B(n), (e) => F(n, e)), Oo(te, () => B(r), (e) => F(r, e)), Oo(re, () => B(i), (e) => F(i, e)), V("click", ie, () => F(o, !B(o))), Oo(ce, () => B(a), (e) => F(a, e)), V("click", le, () => F(s, !B(s))), ko(me, () => B(c), (e) => F(c, e)), V("click", ge, () => F(d, "用户协议暂未提供（前端预览）")), V("click", _e, () => F(d, "隐私政策暂未提供（前端预览）")), V("click", be, () => F(d, "Apple 注册暂不可用（前端预览）")), V("click", A, () => F(d, "Google 注册暂不可用（前端预览）")), V("click", xe, () => F(d, "其他注册方式暂不可用（前端预览）")), V("click", M, () => t.switchTo("login")), U(e, p), tt();
}
aa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/bell.svelte
var ws = {
	name: "bell",
	size: 24,
	node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]
};
ws.node;
var Ts = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Es(e, t) {
	let n = /* @__PURE__ */ J(t, Ts);
	Jo(e, Y(() => n, { get icon() {
		return ws;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var Ds = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
Ds.node;
var Os = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ks(e, t) {
	let n = /* @__PURE__ */ J(t, Os);
	Jo(e, Y(() => n, { get icon() {
		return Ds;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var As = {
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
As.node;
var js = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ms(e, t) {
	let n = /* @__PURE__ */ J(t, js);
	Jo(e, Y(() => n, { get icon() {
		return As;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var Ns = {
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
Ns.node;
var Ps = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Fs(e, t) {
	let n = /* @__PURE__ */ J(t, Ps);
	Jo(e, Y(() => n, { get icon() {
		return Ns;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var Is = {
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
Is.node;
var Ls = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Rs(e, t) {
	let n = /* @__PURE__ */ J(t, Ls);
	Jo(e, Y(() => n, { get icon() {
		return Is;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var zs = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
zs.node;
var Bs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vs(e, t) {
	let n = /* @__PURE__ */ J(t, Bs);
	Jo(e, Y(() => n, { get icon() {
		return zs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var Hs = {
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
Hs.node;
var Us = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ws(e, t) {
	let n = /* @__PURE__ */ J(t, Us);
	Jo(e, Y(() => n, { get icon() {
		return Hs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var Gs = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
Gs.node;
var Ks = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function qs(e, t) {
	let n = /* @__PURE__ */ J(t, Ks);
	Jo(e, Y(() => n, { get icon() {
		return Gs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var Js = {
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
Js.node;
var Ys = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Xs(e, t) {
	let n = /* @__PURE__ */ J(t, Ys);
	Jo(e, Y(() => n, { get icon() {
		return Js;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var Zs = {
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
Zs.node;
var Qs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function $s(e, t) {
	let n = /* @__PURE__ */ J(t, Qs);
	Jo(e, Y(() => n, { get icon() {
		return Zs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var ec = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
ec.node;
var tc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function nc(e, t) {
	let n = /* @__PURE__ */ J(t, tc);
	Jo(e, Y(() => n, { get icon() {
		return ec;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var rc = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
rc.node;
var ic = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ac(e, t) {
	let n = /* @__PURE__ */ J(t, ic);
	Jo(e, Y(() => n, { get icon() {
		return rc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var oc = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
oc.node;
var sc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function cc(e, t) {
	let n = /* @__PURE__ */ J(t, sc);
	Jo(e, Y(() => n, { get icon() {
		return oc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var lc = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
lc.node;
var uc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dc(e, t) {
	let n = /* @__PURE__ */ J(t, uc);
	Jo(e, Y(() => n, { get icon() {
		return lc;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var fc = Array.isArray, pc = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (fc(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : pc(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, mc = /\s+/g, hc = Array.isArray, gc = (e) => typeof e != "string" || !e ? e : e.replace(mc, " ").trim(), _c = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, vc = (...e) => {
	let t = pc(e);
	if (t) return _c(t) ? gc(t) : t;
}, yc = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, bc = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, xc = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, Sc = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? vc(n[e], r) : r;
	}
	return e;
}, Cc = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		hc(r) ? Cc(r, t) : r && t.push(r);
	}
}, wc = (...e) => {
	let t = [];
	Cc(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, Tc = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = hc(t) || hc(n) ? wc(n, t) : typeof t == "object" && typeof n == "object" && t && n ? Tc(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, Ec = {
	twMerge: !0,
	twMergeConfig: {}
}, Dc = 256, Oc = 128, kc = /* @__PURE__ */ Symbol("tv-cache-miss"), Ac = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", jc = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = yc(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, Mc = (e, t) => {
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
}, Nc = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = jc(c);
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
		let c = jc(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, Pc = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Mc(n, i[t]), n += ",";
		}
		n += "c=", n = Mc(n, i.class), n += "|cn=", n = Mc(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Mc(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = Mc(n, i.class), n += "|cn=", n = Mc(n, i.className), n += ";";
	}
	return n;
}, Fc = (e = Dc) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : kc;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, Ic = (e = Oc) => {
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
			return kc;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, Lc = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!Ac(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= Ic();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== kc) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function Rc() {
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
var zc = Rc(), Bc = (e) => {
	!bc(e.twMergeConfig) && !xc(e.twMergeConfig, zc.cachedTwMergeConfig) && (zc.didTwMergeConfigChange = !0, zc.cachedTwMergeConfig = e.twMergeConfig);
}, Vc = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: bc(a)
		});
	}
	return n;
}, Hc = (e) => {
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
}, Uc = (e) => {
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
}, Wc = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, Gc = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...Ec,
		...t
	}, l = e.slots !== void 0, u = n?.base ? vc(n.base, e?.base) : e?.base, d = n?.variants && !bc(n.variants) ? Tc(i, n.variants) : i, f = n?.defaultVariants && !bc(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	Bc(c);
	let p = !n?.slots || bc(n.slots), m = l ? p && n?.base ? vc(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : vc(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : Sc({ ...n?.slots }, bc(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || bc(n.compoundVariants) ? a : wc(n?.compoundVariants, a), v = !n?.compoundSlots || bc(n.compoundSlots) ? o : wc(n?.compoundSlots, o), y = Object.keys(d);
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
}, Kc = (e) => (e.compiledVariants === null && (e.compiledVariants = Vc(e.variants, e.variantKeys), e.compiledCompoundVariants = Hc(e.compoundVariants), e.compiledCompoundSlots = Uc(e.compoundSlots), e.compiledCompoundSlotsBySlot = Wc(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), qc = [], Jc = [], Yc = [], Xc = [], Zc = [], Qc = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, $c = (e) => e == null || e === !1, el = (e, t) => {
	if (!Array.isArray(e)) return e === t || $c(e) && $c(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || $c(r) && $c(t)) return !0;
	}
	return !1;
}, tl = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = yc(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? yc(o);
	return e.values[s || "false"];
}, nl = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!el(r[i], t[i])) return !1;
	}
	return !0;
}, rl = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, il = (e, t, n) => {
	let r = Jc;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = tl(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, al = (e, t, n, r, i) => {
	let a = Jc;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = tl(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, ol = (e, t) => {
	let n = Yc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		nl(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, sl = (e, t, n) => {
	let r = Xc;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		nl(a, n) && (rl(r, e, a.source.class), rl(r, e, a.source.className));
	}
	return r;
}, cl = (e, t) => {
	let n = Zc;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		nl(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, ll = (e, t) => {
	let { base: n, config: r } = e, i = kc, a = Lc(t, r);
	return ((e) => (i === kc && (i = t(r, n)), a(i, e)));
}, ul = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = qc, u = null, d = Lc(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? ol(s, Qc(i, e)) : void 0;
		return t(r, n, il(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (Kc(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? qc);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= Fc();
			let e = Nc(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? Pc(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === kc ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, dl = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Kc(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = Lc(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? qc, y = (e, o) => {
					let s = h ? Qc(r, e, o) : void 0, c = s ? sl(d, u, s) : void 0, l = s ? cl(f, s) : void 0;
					return t(n, a[d], al(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= Fc();
						let i = Nc(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === kc ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? Pc(t, n) : "";
		}
		return d;
	});
}, fl = (e, t) => {
	if (e.mode === "plain") return ll(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? dl(e, t) : ul(e, t), n(r)));
}, pl = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, ml = (e) => {
	let t = (t, n) => {
		let r = Gc(t, n), i = fl(r, e);
		return pl(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? Tc(e, r) : e)
	};
}, hl = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, gl = (e, t) => ({
	classGroupId: e,
	validator: t
}), _l = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), vl = "-", yl = [], bl = "arbitrary..", xl = (e) => {
	let t = wl(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return Cl(e);
			let n = e.split(vl);
			return Sl(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? hl(i, t) : t : i || yl;
			}
			return n[e] || yl;
		}
	};
}, Sl = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Sl(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(vl) : e.slice(t).join(vl), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Cl = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? bl + r : void 0;
}, wl = (e) => {
	let { theme: t, classGroups: n } = e;
	return Tl(n, t);
}, Tl = (e, t) => {
	let n = _l();
	for (let r in e) El(e[r], n, r, t);
	return n;
}, El = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Dl(e[a], t, n, r);
}, Dl = (e, t, n, r) => {
	typeof e == "string" ? Ol(e, t, n) : typeof e == "function" ? kl(e, t, n, r) : Al(e, t, n, r);
}, Ol = (e, t, n) => {
	let r = e === "" ? t : jl(t, e);
	r.classGroupId = n;
}, kl = (e, t, n, r) => {
	Ml(e) ? El(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(gl(n, e)));
}, Al = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		El(o, jl(t, a), n, r);
	}
}, jl = (e, t) => {
	let n = e, r = t.split(vl), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = _l(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Ml = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Nl = "!", Pl = 58, Fl = 47, Il = 91, Ll = 93, Rl = 40, zl = 41, Bl = 33, Vl = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), Hl = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === Pl) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === Fl) {
				a = s;
				continue;
			}
		}
		o === Il ? n++ : o === Ll ? n-- : o === Rl ? r++ : o === zl && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === Bl ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === Bl && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return Vl(t, l, c, d);
}, Ul = (e) => {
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
}, Wl = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, Gl = 4096, Kl = 16384, ql = (e) => {
	let t = Ul(e), n = Jl(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = xl(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = Hl(e);
		if (a) return Wl;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return Wl;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + Nl : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > Gl && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: Hl,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > Kl && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, Jl = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Yl = 500, Xl = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = ql(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > Yl && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(pc(e));
	return c.mergeString = o, c;
}, Zl = [], Ql = (e) => {
	let t = (t) => t[e] || Zl;
	return t.isThemeGetter = !0, t;
}, $l = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, eu = /^\((?:(\w[\w-]*):)?(.+)\)$/i, tu = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, nu = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ru = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, iu = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, au = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ou = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, su = Number, cu = Number.isNaN, lu = Number.isInteger, uu = (e) => tu.test(e), du = (e) => !!e && !cu(su(e)), fu = (e) => !!e && lu(su(e)), pu = (e) => e.endsWith("%") && du(e.slice(0, -1)), mu = (e) => nu.test(e), hu = () => !0, gu = (e) => ru.test(e) && !iu.test(e), _u = () => !1, vu = (e) => au.test(e), yu = (e) => ou.test(e), bu = (e) => !X(e) && !Z(e), xu = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Su = (e) => Lu(e, Vu, _u), X = (e) => $l.test(e), Cu = (e) => Lu(e, Hu, gu), wu = (e) => Lu(e, Uu, du), Tu = (e) => Lu(e, Gu, hu), Eu = (e) => Lu(e, Wu, _u), Du = (e) => Lu(e, zu, _u), Ou = (e) => Lu(e, Bu, yu), ku = (e) => Lu(e, Ku, vu), Z = (e) => eu.test(e), Au = (e) => Ru(e, Hu), ju = (e) => Ru(e, Wu), Mu = (e) => Ru(e, zu), Nu = (e) => Ru(e, Vu), Pu = (e) => Ru(e, Bu), Fu = (e) => Ru(e, Ku, !0), Iu = (e) => Ru(e, Gu, !0), Lu = (e, t, n) => {
	let r = $l.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Ru = (e, t, n = !1) => {
	let r = eu.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, zu = (e) => e === "position" || e === "percentage", Bu = (e) => e === "image" || e === "url", Vu = (e) => e === "length" || e === "size" || e === "bg-size", Hu = (e) => e === "length", Uu = (e) => e === "number", Wu = (e) => e === "family-name", Gu = (e) => e === "number" || e === "weight", Ku = (e) => e === "shadow", qu = () => {
	let e = Ql("color"), t = Ql("font"), n = Ql("text"), r = Ql("font-weight"), i = Ql("tracking"), a = Ql("leading"), o = Ql("breakpoint"), s = Ql("container"), c = Ql("spacing"), l = Ql("radius"), u = Ql("shadow"), d = Ql("inset-shadow"), f = Ql("text-shadow"), p = Ql("drop-shadow"), m = Ql("blur"), h = Ql("perspective"), g = Ql("aspect"), _ = Ql("ease"), v = Ql("animate"), y = () => [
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
		uu,
		"full",
		"auto",
		...w()
	], ee = () => [
		fu,
		"none",
		"subgrid",
		Z,
		X
	], te = () => [
		"auto",
		{ span: [
			"full",
			fu,
			Z,
			X
		] },
		fu,
		Z,
		X
	], E = () => [
		fu,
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
	], D = () => ["auto", ...w()], ae = () => [
		uu,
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
	], oe = () => [
		uu,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], se = () => [
		uu,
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
	], O = () => [
		e,
		Z,
		X
	], ce = () => [
		...b(),
		Mu,
		Du,
		{ position: [Z, X] }
	], le = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ue = () => [
		"auto",
		"cover",
		"contain",
		Nu,
		Su,
		{ size: [Z, X] }
	], de = () => [
		pu,
		Au,
		Cu
	], fe = () => [
		"",
		"none",
		"full",
		l,
		Z,
		X
	], pe = () => [
		"",
		du,
		Au,
		Cu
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
	], ge = () => [
		du,
		pu,
		Mu,
		Du
	], _e = () => [
		"",
		"none",
		m,
		Z,
		X
	], ve = () => [
		"none",
		du,
		Z,
		X
	], ye = () => [
		"none",
		du,
		Z,
		X
	], k = () => [
		du,
		Z,
		X
	], be = () => [
		uu,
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
			blur: [mu],
			breakpoint: [mu],
			color: [hu],
			container: [mu],
			"drop-shadow": [mu],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [bu],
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
			"inset-shadow": [mu],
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
			radius: [mu],
			shadow: [mu],
			spacing: ["px", du],
			text: [mu],
			"text-shadow": [mu],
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
				uu,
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
			"container-named": [xu],
			columns: [{ columns: [
				du,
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
				fu,
				"auto",
				Z,
				X
			] }],
			basis: [{ basis: [
				uu,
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
				du,
				uu,
				"auto",
				"initial",
				"none",
				X
			] }],
			grow: [{ grow: [
				"",
				du,
				Z,
				X
			] }],
			shrink: [{ shrink: [
				"",
				du,
				Z,
				X
			] }],
			order: [{ order: [
				fu,
				"first",
				"last",
				"none",
				Z,
				X
			] }],
			"grid-cols": [{ "grid-cols": ee() }],
			"col-start-end": [{ col: te() }],
			"col-start": [{ "col-start": E() }],
			"col-end": [{ "col-end": E() }],
			"grid-rows": [{ "grid-rows": ee() }],
			"row-start-end": [{ row: te() }],
			"row-start": [{ "row-start": E() }],
			"row-end": [{ "row-end": E() }],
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
			size: [{ size: ae() }],
			"inline-size": [{ inline: ["auto", ...oe()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...oe()] }],
			"max-inline-size": [{ "max-inline": ["none", ...oe()] }],
			"block-size": [{ block: ["auto", ...se()] }],
			"min-block-size": [{ "min-block": ["auto", ...se()] }],
			"max-block-size": [{ "max-block": ["none", ...se()] }],
			w: [{ w: [
				s,
				"screen",
				...ae()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ae()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ae()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ae()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ae()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...ae()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Au,
				Cu
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Iu,
				Tu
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
				pu,
				X
			] }],
			"font-family": [{ font: [
				ju,
				Eu,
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
				du,
				"none",
				Z,
				wu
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
			"placeholder-color": [{ placeholder: O() }],
			"text-color": [{ text: O() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...me(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				du,
				"from-font",
				"auto",
				Z,
				Cu
			] }],
			"text-decoration-color": [{ decoration: O() }],
			"underline-offset": [{ "underline-offset": [
				du,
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
				fu,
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
			"bg-position": [{ bg: ce() }],
			"bg-repeat": [{ bg: le() }],
			"bg-size": [{ bg: ue() }],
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
						fu,
						Z,
						X
					],
					radial: [
						"",
						Z,
						X
					],
					conic: [
						fu,
						Z,
						X
					]
				},
				Pu,
				Ou
			] }],
			"bg-color": [{ bg: O() }],
			"gradient-from-pos": [{ from: de() }],
			"gradient-via-pos": [{ via: de() }],
			"gradient-to-pos": [{ to: de() }],
			"gradient-from": [{ from: O() }],
			"gradient-via": [{ via: O() }],
			"gradient-to": [{ to: O() }],
			rounded: [{ rounded: fe() }],
			"rounded-s": [{ "rounded-s": fe() }],
			"rounded-e": [{ "rounded-e": fe() }],
			"rounded-t": [{ "rounded-t": fe() }],
			"rounded-r": [{ "rounded-r": fe() }],
			"rounded-b": [{ "rounded-b": fe() }],
			"rounded-l": [{ "rounded-l": fe() }],
			"rounded-ss": [{ "rounded-ss": fe() }],
			"rounded-se": [{ "rounded-se": fe() }],
			"rounded-ee": [{ "rounded-ee": fe() }],
			"rounded-es": [{ "rounded-es": fe() }],
			"rounded-tl": [{ "rounded-tl": fe() }],
			"rounded-tr": [{ "rounded-tr": fe() }],
			"rounded-br": [{ "rounded-br": fe() }],
			"rounded-bl": [{ "rounded-bl": fe() }],
			"border-w": [{ border: pe() }],
			"border-w-x": [{ "border-x": pe() }],
			"border-w-y": [{ "border-y": pe() }],
			"border-w-s": [{ "border-s": pe() }],
			"border-w-e": [{ "border-e": pe() }],
			"border-w-bs": [{ "border-bs": pe() }],
			"border-w-be": [{ "border-be": pe() }],
			"border-w-t": [{ "border-t": pe() }],
			"border-w-r": [{ "border-r": pe() }],
			"border-w-b": [{ "border-b": pe() }],
			"border-w-l": [{ "border-l": pe() }],
			"divide-x": [{ "divide-x": pe() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": pe() }],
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
			"border-color": [{ border: O() }],
			"border-color-x": [{ "border-x": O() }],
			"border-color-y": [{ "border-y": O() }],
			"border-color-s": [{ "border-s": O() }],
			"border-color-e": [{ "border-e": O() }],
			"border-color-bs": [{ "border-bs": O() }],
			"border-color-be": [{ "border-be": O() }],
			"border-color-t": [{ "border-t": O() }],
			"border-color-r": [{ "border-r": O() }],
			"border-color-b": [{ "border-b": O() }],
			"border-color-l": [{ "border-l": O() }],
			"divide-color": [{ divide: O() }],
			"outline-style": [{ outline: [
				...me(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				du,
				Z,
				X
			] }],
			"outline-w": [{ outline: [
				"",
				du,
				Au,
				Cu
			] }],
			"outline-color": [{ outline: O() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Fu,
				ku
			] }],
			"shadow-color": [{ shadow: O() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Fu,
				ku
			] }],
			"inset-shadow-color": [{ "inset-shadow": O() }],
			"ring-w": [{ ring: pe() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: O() }],
			"ring-offset-w": [{ "ring-offset": [du, Cu] }],
			"ring-offset-color": [{ "ring-offset": O() }],
			"inset-ring-w": [{ "inset-ring": pe() }],
			"inset-ring-color": [{ "inset-ring": O() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Fu,
				ku
			] }],
			"text-shadow-color": [{ "text-shadow": O() }],
			opacity: [{ opacity: [
				du,
				Z,
				X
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
			"mask-image-linear-pos": [{ "mask-linear": [du] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": ge() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": ge() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": O() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": O() }],
			"mask-image-t-from-pos": [{ "mask-t-from": ge() }],
			"mask-image-t-to-pos": [{ "mask-t-to": ge() }],
			"mask-image-t-from-color": [{ "mask-t-from": O() }],
			"mask-image-t-to-color": [{ "mask-t-to": O() }],
			"mask-image-r-from-pos": [{ "mask-r-from": ge() }],
			"mask-image-r-to-pos": [{ "mask-r-to": ge() }],
			"mask-image-r-from-color": [{ "mask-r-from": O() }],
			"mask-image-r-to-color": [{ "mask-r-to": O() }],
			"mask-image-b-from-pos": [{ "mask-b-from": ge() }],
			"mask-image-b-to-pos": [{ "mask-b-to": ge() }],
			"mask-image-b-from-color": [{ "mask-b-from": O() }],
			"mask-image-b-to-color": [{ "mask-b-to": O() }],
			"mask-image-l-from-pos": [{ "mask-l-from": ge() }],
			"mask-image-l-to-pos": [{ "mask-l-to": ge() }],
			"mask-image-l-from-color": [{ "mask-l-from": O() }],
			"mask-image-l-to-color": [{ "mask-l-to": O() }],
			"mask-image-x-from-pos": [{ "mask-x-from": ge() }],
			"mask-image-x-to-pos": [{ "mask-x-to": ge() }],
			"mask-image-x-from-color": [{ "mask-x-from": O() }],
			"mask-image-x-to-color": [{ "mask-x-to": O() }],
			"mask-image-y-from-pos": [{ "mask-y-from": ge() }],
			"mask-image-y-to-pos": [{ "mask-y-to": ge() }],
			"mask-image-y-from-color": [{ "mask-y-from": O() }],
			"mask-image-y-to-color": [{ "mask-y-to": O() }],
			"mask-image-radial": [{ "mask-radial": [Z, X] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": ge() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": ge() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": O() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": O() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [du] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": ge() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": ge() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": O() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": O() }],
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
			"mask-position": [{ mask: ce() }],
			"mask-repeat": [{ mask: le() }],
			"mask-size": [{ mask: ue() }],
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
			blur: [{ blur: _e() }],
			brightness: [{ brightness: [
				du,
				Z,
				X
			] }],
			contrast: [{ contrast: [
				du,
				Z,
				X
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Fu,
				ku
			] }],
			"drop-shadow-color": [{ "drop-shadow": O() }],
			grayscale: [{ grayscale: [
				"",
				du,
				Z,
				X
			] }],
			"hue-rotate": [{ "hue-rotate": [
				du,
				Z,
				X
			] }],
			invert: [{ invert: [
				"",
				du,
				Z,
				X
			] }],
			saturate: [{ saturate: [
				du,
				Z,
				X
			] }],
			sepia: [{ sepia: [
				"",
				du,
				Z,
				X
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Z,
				X
			] }],
			"backdrop-blur": [{ "backdrop-blur": _e() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				du,
				Z,
				X
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				du,
				Z,
				X
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				du,
				Z,
				X
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				du,
				Z,
				X
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				du,
				Z,
				X
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				du,
				Z,
				X
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				du,
				Z,
				X
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				du,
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
				du,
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
				du,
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
			rotate: [{ rotate: ve() }],
			"rotate-x": [{ "rotate-x": ve() }],
			"rotate-y": [{ "rotate-y": ve() }],
			"rotate-z": [{ "rotate-z": ve() }],
			scale: [{ scale: ye() }],
			"scale-x": [{ "scale-x": ye() }],
			"scale-y": [{ "scale-y": ye() }],
			"scale-z": [{ "scale-z": ye() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: k() }],
			"skew-x": [{ "skew-x": k() }],
			"skew-y": [{ "skew-y": k() }],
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
			translate: [{ translate: be() }],
			"translate-x": [{ "translate-x": be() }],
			"translate-y": [{ "translate-y": be() }],
			"translate-z": [{ "translate-z": be() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				fu,
				Z,
				X
			] }],
			accent: [{ accent: O() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: O() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": O() }],
			"scrollbar-track-color": [{ "scrollbar-track": O() }],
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
			fill: [{ fill: ["none", ...O()] }],
			"stroke-w": [{ stroke: [
				du,
				Au,
				Cu,
				wu
			] }],
			stroke: [{ stroke: ["none", ...O()] }],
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
}, Ju = (e, { extend: t = {}, override: n = {} }) => (Xu(e.theme, n.theme), Xu(e.classGroups, n.classGroups), Xu(e.conflictingClassGroups, n.conflictingClassGroups), Xu(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), Yu(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), Yu(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), Zu(e.theme, t.theme), Zu(e.classGroups, t.classGroups), Zu(e.conflictingClassGroups, t.conflictingClassGroups), Zu(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), Qu(e, t, "postfixLookupClassGroups"), Qu(e, t, "orderSensitiveModifiers"), e), Yu = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, Xu = (e, t) => {
	if (t) for (let n in t) Yu(e, n, t[n]);
}, Zu = (e, t) => {
	if (t) for (let n in t) Qu(e, t, n);
}, Qu = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, $u = (e) => Xl(e ? typeof e == "function" ? () => e(qu()) : () => Ju(qu(), e) : qu), ed = (e) => {
	if (bc(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !bc(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, td = (e) => {
	let t = $u(ed(e));
	return (e) => t.mergeString(e);
}, nd, rd = () => (nd ||= $u(), nd), id = () => ((!zc.cachedTwMerge || zc.didTwMergeConfigChange) && (zc.didTwMergeConfigChange = !1, zc.cachedTwMerge = td(zc.cachedTwMergeConfig)), zc.cachedTwMerge), ad = (e) => {
	let t = e?.twMergeConfig;
	t && !bc(t) && (xc(t, zc.cachedTwMergeConfig) || (zc.cachedTwMergeConfig = t, zc.didTwMergeConfigChange = !0));
}, od = (e) => pc(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var sd = zc.reset.bind(zc);
zc.reset = () => {
	nd = void 0, sd();
};
var cd = (e, t) => {
	let n = od(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (ad(t), (t?.twMergeConfig && !bc(t.twMergeConfig) ? id() : rd().mergeString)(n) || void 0);
}, ld = ml((e, ...t) => cd(t, e)), ud = ld.tv;
ld.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var dd = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, fd = (e, t) => ({
	classGroupId: e,
	validator: t
}), pd = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), md = "-", hd = [], gd = "arbitrary..", _d = (e) => {
	let t = bd(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return yd(e);
			let n = e.split(md);
			return vd(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? dd(i, t) : t : i || hd;
			}
			return n[e] || hd;
		}
	};
}, vd = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = vd(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(md) : e.slice(t).join(md), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, yd = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? gd + r : void 0;
})(), bd = (e) => {
	let { theme: t, classGroups: n } = e;
	return xd(n, t);
}, xd = (e, t) => {
	let n = pd();
	for (let r in e) Sd(e[r], n, r, t);
	return n;
}, Sd = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Cd(e[a], t, n, r);
}, Cd = (e, t, n, r) => {
	typeof e == "string" ? wd(e, t, n) : typeof e == "function" ? Td(e, t, n, r) : Ed(e, t, n, r);
}, wd = (e, t, n) => {
	let r = e === "" ? t : Dd(t, e);
	r.classGroupId = n;
}, Td = (e, t, n, r) => {
	Od(e) ? Sd(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(fd(n, e)));
}, Ed = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Sd(o, Dd(t, a), n, r);
	}
}, Dd = (e, t) => {
	let n = e, r = t.split(md), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = pd(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Od = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, kd = (e) => {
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
}, Ad = "!", jd = ":", Md = [], Nd = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Pd = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === jd) {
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
		s.endsWith(Ad) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Ad) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(Ad) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return Nd(t, l, c, d);
	};
	if (t) {
		let e = t + jd, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Nd(Md, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Fd = (e) => {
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
}, Id = (e) => ({
	cache: kd(e.cacheSize),
	parseClassName: Pd(e),
	sortModifiers: Fd(e),
	postfixLookupClassGroupIds: Ld(e),
	..._d(e)
}), Ld = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Rd = /\s+/, zd = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Rd), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Ad : _, y = v + g;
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
}, Bd = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Vd(n)) && (i && (i += " "), i += r);
	return i;
}, Vd = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Vd(e[r])) && (n && (n += " "), n += t);
	return n;
}, Hd = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Id(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = zd(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Bd(...e));
}, Ud = [], Wd = (e) => {
	let t = (t) => t[e] || Ud;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Gd = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Kd = /^\((?:(\w[\w-]*):)?(.+)\)$/i, qd = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Jd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Yd = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Xd = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, Zd = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Qd = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, $d = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ef = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, tf = (e) => qd.test(e), nf = (e) => !!e && !Number.isNaN(Number(e)), rf = (e) => !!e && Number.isInteger(Number(e)), af = (e) => e.endsWith("%") && nf(e.slice(0, -1)), of = (e) => Jd.test(e), sf = () => !0, cf = (e) => (Yd.test(e) || Xd.test(e)) && !Zd.test(e), lf = (e) => Qd.test(e) && !Zd.test(e), uf = () => !1, df = (e) => $d.test(e), ff = (e) => ef.test(e), pf = (e) => !Q(e) && !$(e), mf = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), hf = (e) => Mf(e, If, uf), Q = (e) => Gd.test(e), gf = (e) => Mf(e, Lf, cf), _f = (e) => Mf(e, Rf, lf), vf = (e) => Mf(e, zf, nf), yf = (e) => Mf(e, Vf, sf), bf = (e) => Mf(e, Bf, uf), xf = (e) => Mf(e, Pf, uf), Sf = (e) => Mf(e, Ff, ff), Cf = (e) => Mf(e, Hf, df), $ = (e) => Kd.test(e), wf = (e) => Nf(e, Lf), Tf = (e) => Nf(e, Rf, !0), Ef = (e) => Nf(e, Bf), Df = (e) => Nf(e, Pf), Of = (e) => Nf(e, If), kf = (e) => Nf(e, Ff), Af = (e) => Nf(e, Hf, !0), jf = (e) => Nf(e, Vf, !0), Mf = (e, t, n) => {
	let r = Gd.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Nf = (e, t, n = !1) => {
	let r = Kd.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Pf = (e) => e === "position" || e === "percentage", Ff = (e) => e === "image" || e === "url", If = (e) => e === "length" || e === "size" || e === "bg-size", Lf = (e) => e === "length", Rf = (e) => e !== "color", zf = (e) => e === "number", Bf = (e) => e === "family-name", Vf = (e) => e === "number" || e === "weight", Hf = (e) => e === "shadow", Uf = /*#__PURE__*/ Hd(() => {
	let e = Wd("color"), t = Wd("font"), n = Wd("text"), r = Wd("font-weight"), i = Wd("tracking"), a = Wd("leading"), o = Wd("breakpoint"), s = Wd("container"), c = Wd("spacing"), l = Wd("radius"), u = Wd("shadow"), d = Wd("inset-shadow"), f = Wd("text-shadow"), p = Wd("drop-shadow"), m = Wd("blur"), h = Wd("perspective"), g = Wd("aspect"), _ = Wd("ease"), v = Wd("animate"), y = () => [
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
		tf,
		"full",
		"auto",
		...w()
	], ee = () => [
		rf,
		"none",
		"subgrid",
		$,
		Q
	], te = () => [
		"auto",
		{ span: [
			"full",
			rf,
			$,
			Q
		] },
		rf,
		$,
		Q
	], E = () => [
		rf,
		"auto",
		$,
		Q
	], ne = () => [
		"auto",
		"min",
		"max",
		"fr",
		nf,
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
	], D = () => ["auto", ...w()], ae = () => [
		tf,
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
	], oe = () => [
		s,
		tf,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], se = () => [
		tf,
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
	], O = () => [
		e,
		$,
		Q
	], ce = () => [
		...b(),
		Df,
		xf,
		{ position: [$, Q] }
	], le = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ue = () => [
		"auto",
		"cover",
		"contain",
		Of,
		hf,
		{ size: [$, Q] }
	], de = () => [
		af,
		wf,
		gf
	], fe = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], pe = () => [
		"",
		nf,
		wf,
		gf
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
	], ge = () => [
		nf,
		af,
		Tf,
		_f
	], _e = () => [
		"",
		"none",
		m,
		$,
		Q
	], ve = () => [
		"none",
		nf,
		$,
		Q
	], ye = () => [
		"none",
		nf,
		$,
		Q
	], k = () => [
		nf,
		$,
		Q
	], be = () => [
		tf,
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
			blur: [of],
			breakpoint: [of],
			color: [sf],
			container: [of],
			"drop-shadow": [of],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [pf],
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
			"inset-shadow": [of],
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
			radius: [of],
			shadow: [of],
			spacing: ["px", nf],
			text: [of],
			"text-shadow": [of],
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
				tf,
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
			"container-named": [mf],
			columns: [{ columns: [
				nf,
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
				rf,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				tf,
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
				nf,
				tf,
				"auto",
				"initial",
				"none",
				$,
				Q
			] }],
			grow: [{ grow: [
				"",
				nf,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				nf,
				$,
				Q
			] }],
			order: [{ order: [
				rf,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": ee() }],
			"col-start-end": [{ col: te() }],
			"col-start": [{ "col-start": E() }],
			"col-end": [{ "col-end": E() }],
			"grid-rows": [{ "grid-rows": ee() }],
			"row-start-end": [{ row: te() }],
			"row-start": [{ "row-start": E() }],
			"row-end": [{ "row-end": E() }],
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
			size: [{ size: ae() }],
			"inline-size": [{ inline: ["auto", ...oe()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...oe()] }],
			"max-inline-size": [{ "max-inline": ["none", ...oe()] }],
			"block-size": [{ block: ["auto", ...se()] }],
			"min-block-size": [{ "min-block": ["auto", ...se()] }],
			"max-block-size": [{ "max-block": ["none", ...se()] }],
			w: [{ w: [
				s,
				"screen",
				...ae()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ae()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ae()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ae()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ae()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...ae()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				wf,
				gf
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				jf,
				yf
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
				af,
				$,
				Q
			] }],
			"font-family": [{ font: [
				Ef,
				bf,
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
				nf,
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
			"placeholder-color": [{ placeholder: O() }],
			"text-color": [{ text: O() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...me(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				nf,
				"from-font",
				"auto",
				wf,
				Df,
				gf
			] }],
			"text-decoration-color": [{ decoration: O() }],
			"underline-offset": [{ "underline-offset": [
				nf,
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
				rf,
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
			"bg-position": [{ bg: ce() }],
			"bg-repeat": [{ bg: le() }],
			"bg-size": [{ bg: ue() }],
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
						rf,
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
						rf,
						$,
						Q
					]
				},
				kf,
				Sf
			] }],
			"bg-color": [{ bg: O() }],
			"gradient-from-pos": [{ from: de() }],
			"gradient-via-pos": [{ via: de() }],
			"gradient-to-pos": [{ to: de() }],
			"gradient-from": [{ from: O() }],
			"gradient-via": [{ via: O() }],
			"gradient-to": [{ to: O() }],
			rounded: [{ rounded: fe() }],
			"rounded-s": [{ "rounded-s": fe() }],
			"rounded-e": [{ "rounded-e": fe() }],
			"rounded-t": [{ "rounded-t": fe() }],
			"rounded-r": [{ "rounded-r": fe() }],
			"rounded-b": [{ "rounded-b": fe() }],
			"rounded-l": [{ "rounded-l": fe() }],
			"rounded-ss": [{ "rounded-ss": fe() }],
			"rounded-se": [{ "rounded-se": fe() }],
			"rounded-ee": [{ "rounded-ee": fe() }],
			"rounded-es": [{ "rounded-es": fe() }],
			"rounded-tl": [{ "rounded-tl": fe() }],
			"rounded-tr": [{ "rounded-tr": fe() }],
			"rounded-br": [{ "rounded-br": fe() }],
			"rounded-bl": [{ "rounded-bl": fe() }],
			"border-w": [{ border: pe() }],
			"border-w-x": [{ "border-x": pe() }],
			"border-w-y": [{ "border-y": pe() }],
			"border-w-s": [{ "border-s": pe() }],
			"border-w-e": [{ "border-e": pe() }],
			"border-w-bs": [{ "border-bs": pe() }],
			"border-w-be": [{ "border-be": pe() }],
			"border-w-t": [{ "border-t": pe() }],
			"border-w-r": [{ "border-r": pe() }],
			"border-w-b": [{ "border-b": pe() }],
			"border-w-l": [{ "border-l": pe() }],
			"divide-x": [{ "divide-x": pe() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": pe() }],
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
			"border-color": [{ border: O() }],
			"border-color-x": [{ "border-x": O() }],
			"border-color-y": [{ "border-y": O() }],
			"border-color-s": [{ "border-s": O() }],
			"border-color-e": [{ "border-e": O() }],
			"border-color-bs": [{ "border-bs": O() }],
			"border-color-be": [{ "border-be": O() }],
			"border-color-t": [{ "border-t": O() }],
			"border-color-r": [{ "border-r": O() }],
			"border-color-b": [{ "border-b": O() }],
			"border-color-l": [{ "border-l": O() }],
			"divide-color": [{ divide: O() }],
			"outline-style": [{ outline: [
				...me(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				nf,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				nf,
				wf,
				gf
			] }],
			"outline-color": [{ outline: O() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Af,
				Cf
			] }],
			"shadow-color": [{ shadow: O() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Af,
				Cf
			] }],
			"inset-shadow-color": [{ "inset-shadow": O() }],
			"ring-w": [{ ring: pe() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: O() }],
			"ring-offset-w": [{ "ring-offset": [nf, gf] }],
			"ring-offset-color": [{ "ring-offset": O() }],
			"inset-ring-w": [{ "inset-ring": pe() }],
			"inset-ring-color": [{ "inset-ring": O() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Af,
				Cf
			] }],
			"text-shadow-color": [{ "text-shadow": O() }],
			opacity: [{ opacity: [
				nf,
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
				nf,
				$,
				Q
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": ge() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": ge() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": O() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": O() }],
			"mask-image-t-from-pos": [{ "mask-t-from": ge() }],
			"mask-image-t-to-pos": [{ "mask-t-to": ge() }],
			"mask-image-t-from-color": [{ "mask-t-from": O() }],
			"mask-image-t-to-color": [{ "mask-t-to": O() }],
			"mask-image-r-from-pos": [{ "mask-r-from": ge() }],
			"mask-image-r-to-pos": [{ "mask-r-to": ge() }],
			"mask-image-r-from-color": [{ "mask-r-from": O() }],
			"mask-image-r-to-color": [{ "mask-r-to": O() }],
			"mask-image-b-from-pos": [{ "mask-b-from": ge() }],
			"mask-image-b-to-pos": [{ "mask-b-to": ge() }],
			"mask-image-b-from-color": [{ "mask-b-from": O() }],
			"mask-image-b-to-color": [{ "mask-b-to": O() }],
			"mask-image-l-from-pos": [{ "mask-l-from": ge() }],
			"mask-image-l-to-pos": [{ "mask-l-to": ge() }],
			"mask-image-l-from-color": [{ "mask-l-from": O() }],
			"mask-image-l-to-color": [{ "mask-l-to": O() }],
			"mask-image-x-from-pos": [{ "mask-x-from": ge() }],
			"mask-image-x-to-pos": [{ "mask-x-to": ge() }],
			"mask-image-x-from-color": [{ "mask-x-from": O() }],
			"mask-image-x-to-color": [{ "mask-x-to": O() }],
			"mask-image-y-from-pos": [{ "mask-y-from": ge() }],
			"mask-image-y-to-pos": [{ "mask-y-to": ge() }],
			"mask-image-y-from-color": [{ "mask-y-from": O() }],
			"mask-image-y-to-color": [{ "mask-y-to": O() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": ge() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": ge() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": O() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": O() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": x() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				nf,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": ge() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": ge() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": O() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": O() }],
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
			"mask-position": [{ mask: ce() }],
			"mask-repeat": [{ mask: le() }],
			"mask-size": [{ mask: ue() }],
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
			blur: [{ blur: _e() }],
			brightness: [{ brightness: [
				nf,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				nf,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Af,
				Cf
			] }],
			"drop-shadow-color": [{ "drop-shadow": O() }],
			grayscale: [{ grayscale: [
				"",
				nf,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				nf,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				nf,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				nf,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				nf,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": _e() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				nf,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				nf,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				nf,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				nf,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				nf,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				nf,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				nf,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				nf,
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
				nf,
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
				nf,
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
			rotate: [{ rotate: ve() }],
			"rotate-x": [{ "rotate-x": ve() }],
			"rotate-y": [{ "rotate-y": ve() }],
			"rotate-z": [{ "rotate-z": ve() }],
			scale: [{ scale: ye() }],
			"scale-x": [{ "scale-x": ye() }],
			"scale-y": [{ "scale-y": ye() }],
			"scale-z": [{ "scale-z": ye() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: k() }],
			"skew-x": [{ "skew-x": k() }],
			"skew-y": [{ "skew-y": k() }],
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
			translate: [{ translate: be() }],
			"translate-x": [{ "translate-x": be() }],
			"translate-y": [{ "translate-y": be() }],
			"translate-z": [{ "translate-z": be() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				rf,
				$,
				Q
			] }],
			accent: [{ accent: O() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: O() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": O() }],
			"scrollbar-track-color": [{ "scrollbar-track": O() }],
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
			fill: [{ fill: ["none", ...O()] }],
			"stroke-w": [{ stroke: [
				nf,
				wf,
				gf,
				vf
			] }],
			stroke: [{ stroke: ["none", ...O()] }],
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
}), Wf = (...e) => Uf(Aa(e)), Gf = ud({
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
}), Kf = /* @__PURE__ */ new Set([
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
]), qf = /* @__PURE__ */ H("<a><!></a>"), Jf = /* @__PURE__ */ H("<button><!></button>");
function Yf(e, t) {
	et(t, !0);
	let n = Ro(t, "variant", 3, "default"), r = Ro(t, "size", 3, "default"), i = Ro(t, "ref", 15, null), a = Ro(t, "href", 3, void 0), o = Ro(t, "type", 3, "button"), s = /* @__PURE__ */ J(t, Kf);
	var c = va(), l = Cn(c), u = (e) => {
		var o = qf();
		wo(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => Wf(Gf({
			variant: n(),
			size: r()
		}), t.class)]), Xa(I(o), () => t.children ?? f), j(o), No(o, (e) => i(e), () => i()), U(e, o);
	}, d = (e) => {
		var a = Jf();
		wo(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => Wf(Gf({
			variant: n(),
			size: r()
		}), t.class)]), Xa(I(a), () => t.children ?? f), j(a), No(a, (e) => i(e), () => i()), U(e, a);
	};
	G(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), U(e, c), tt();
}
// src/AppearanceControls.svelte
var Xf = /* @__PURE__ */ H("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), Zf = /* @__PURE__ */ H("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), Qf = /* @__PURE__ */ H("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function $f(e, t) {
	et(t, !0);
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
	], o = /* @__PURE__ */ P("forest"), s = /* @__PURE__ */ P(!1), c = /* @__PURE__ */ N(() => B(s) ? "dark" : "light"), l = /* @__PURE__ */ N(() => a.find((e) => e.value === B(o)) ?? a[0]), u, d = /* @__PURE__ */ P(null);
	function f() {
		n.dataset.palette = B(o), n.dataset.theme = B(s) ? "dark" : "light";
	}
	function p() {
		try {
			let [e, t] = (localStorage.getItem(i) ?? "").split(":");
			F(o, a.find((t) => t.value === e)?.value ?? "forest", !0), F(s, t === "dark"), f();
		} catch {}
	}
	function m() {
		f();
		try {
			localStorage.setItem(i, `${B(o)}:${B(s) ? "dark" : "light"}`);
		} catch {}
	}
	p();
	var h = Qf();
	ia("pageshow", mn, (e) => {
		e.persisted && p();
	}), ia("storage", mn, (e) => {
		e.key === i && p();
	});
	var g = I(h);
	Yf(g, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return B(d);
		},
		set ref(e) {
			F(d, e, !0);
		},
		children: (e, t) => {
			var n = Xf(), i = Cn(n), a = R(i);
			z(() => {
				q(i, "data-palette", B(o)), q(i, "data-theme", B(c)), W(a, ` ${r ? "配色" : "Palette"} · ${B(l).label ?? ""}`);
			}), U(e, n);
		},
		$$slots: { default: !0 }
	});
	var _ = R(g, 2), v = I(_);
	K(v, 21, () => a, (e) => e.value, (e, t) => {
		var n = Zf(), r = I(n), i = L(R(r, 2), !0);
		j(n), z(() => {
			q(n, "aria-pressed", B(t).value === B(o)), q(r, "data-palette", B(t).value), q(r, "data-theme", B(c)), W(i, B(t).label);
		}), V("click", n, () => {
			F(o, B(t).value, !0), m(), u.hidePopover(), B(d)?.focus();
		}), U(e, n);
	}), j(v), j(_), No(_, (e) => u = e, () => u);
	var y = R(_, 2);
	{
		let e = /* @__PURE__ */ N(() => B(s) ? "default" : "outline");
		Yf(y, {
			id: "theme-mode",
			get variant() {
				return B(e);
			},
			get "aria-pressed"() {
				return B(s);
			},
			onclick: () => {
				F(s, !B(s)), m();
			},
			children: (e, t) => {
				M();
				var n = _a();
				z(() => W(n, r ? "深色模式" : "Dark mode")), U(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	j(h), z(() => {
		q(h, "aria-label", r ? "外观设置" : "Appearance"), q(_, "aria-label", r ? "选择配色" : "Choose palette");
	}), U(e, h), tt();
}
aa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-right.svelte
var ep = {
	name: "arrow-right",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]]
};
ep.node;
var tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function np(e, t) {
	let n = /* @__PURE__ */ J(t, tp);
	Jo(e, Y(() => n, { get icon() {
		return ep;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-column-increasing.svelte
var rp = {
	name: "chart-no-axes-column-increasing",
	size: 24,
	node: [
		["path", { d: "M5 21v-6" }],
		["path", { d: "M12 21V9" }],
		["path", { d: "M19 21V3" }]
	],
	aliases: ["bar-chart"]
};
rp.node;
var ip = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ap(e, t) {
	let n = /* @__PURE__ */ J(t, ip);
	Jo(e, Y(() => n, { get icon() {
		return rp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/box.svelte
var op = {
	name: "box",
	size: 24,
	node: [
		["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
		["path", { d: "m3.3 7 8.7 5 8.7-5" }],
		["path", { d: "M12 22V12" }]
	]
};
op.node;
var sp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function cp(e, t) {
	let n = /* @__PURE__ */ J(t, sp);
	Jo(e, Y(() => n, { get icon() {
		return op;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-clock.svelte
var lp = {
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
lp.node;
var up = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dp(e, t) {
	let n = /* @__PURE__ */ J(t, up);
	Jo(e, Y(() => n, { get icon() {
		return lp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/check.svelte
var fp = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
fp.node;
var pp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function mp(e, t) {
	let n = /* @__PURE__ */ J(t, pp);
	Jo(e, Y(() => n, { get icon() {
		return fp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var hp = {
	name: "chevron-down",
	size: 24,
	node: [["path", { d: "m6 9 6 6 6-6" }]]
};
hp.node;
var gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function _p(e, t) {
	let n = /* @__PURE__ */ J(t, gp);
	Jo(e, Y(() => n, { get icon() {
		return hp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-list.svelte
var vp = {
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
vp.node;
var yp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function bp(e, t) {
	let n = /* @__PURE__ */ J(t, yp);
	Jo(e, Y(() => n, { get icon() {
		return vp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock.svelte
var xp = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6l4 2" }]]
};
xp.node;
var Sp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Cp(e, t) {
	let n = /* @__PURE__ */ J(t, Sp);
	Jo(e, Y(() => n, { get icon() {
		return xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var wp = {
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
wp.node;
var Tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ep(e, t) {
	let n = /* @__PURE__ */ J(t, Tp);
	Jo(e, Y(() => n, { get icon() {
		return wp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/flag.svelte
var Dp = {
	name: "flag",
	size: 24,
	node: [["path", { d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" }]]
};
Dp.node;
var Op = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function kp(e, t) {
	let n = /* @__PURE__ */ J(t, Op);
	Jo(e, Y(() => n, { get icon() {
		return Dp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder.svelte
var Ap = {
	name: "folder",
	size: 24,
	node: [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]
};
Ap.node;
var jp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Mp(e, t) {
	let n = /* @__PURE__ */ J(t, jp);
	Jo(e, Y(() => n, { get icon() {
		return Ap;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/layout-grid.svelte
var Np = {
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
Np.node;
var Pp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Fp(e, t) {
	let n = /* @__PURE__ */ J(t, Pp);
	Jo(e, Y(() => n, { get icon() {
		return Np;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var Ip = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { d: "M9 18h6" }],
		["path", { d: "M10 22h4" }]
	]
};
Ip.node;
var Lp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Rp(e, t) {
	let n = /* @__PURE__ */ J(t, Lp);
	Jo(e, Y(() => n, { get icon() {
		return Ip;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list.svelte
var zp = {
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
zp.node;
var Bp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vp(e, t) {
	let n = /* @__PURE__ */ J(t, Bp);
	Jo(e, Y(() => n, { get icon() {
		return zp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/refresh-cw.svelte
var Hp = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
		["path", { d: "M21 3v5h-5" }],
		["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
		["path", { d: "M8 16H3v5" }]
	]
};
Hp.node;
var Up = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Wp(e, t) {
	let n = /* @__PURE__ */ J(t, Up);
	Jo(e, Y(() => n, { get icon() {
		return Hp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var Gp = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
Gp.node;
var Kp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function qp(e, t) {
	let n = /* @__PURE__ */ J(t, Kp);
	Jo(e, Y(() => n, { get icon() {
		return Gp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-combined.svelte
var Jp = {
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
Jp.node;
var Yp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Xp(e, t) {
	let n = /* @__PURE__ */ J(t, Yp);
	Jo(e, Y(() => n, { get icon() {
		return Jp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-pie.svelte
var Zp = {
	name: "chart-pie",
	size: 24,
	node: [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]],
	aliases: ["pie-chart"]
};
Zp.node;
var Qp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function $p(e, t) {
	let n = /* @__PURE__ */ J(t, Qp);
	Jo(e, Y(() => n, { get icon() {
		return Zp;
	} }));
}
// src/model.ts
var em = [
	"待办",
	"进行中",
	"待验收",
	"已完成"
], tm = "portico.personal-workbench.v1";
function nm(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function rm(e, t) {
	let n = /* @__PURE__ */ new Date(`${e}T12:00`);
	return n.setDate(n.getDate() + t), nm(n);
}
var im = {
	t1: "12",
	t2: "20",
	t3: "22",
	t4: "15",
	t5: "20",
	t6: "24",
	t7: "25",
	t8: "28",
	t10: "15",
	t11: "18",
	t12: "20",
	t13: "22",
	t14: "12",
	t15: "14",
	t16: "16",
	t17: "20",
	t18: "08",
	t19: "07",
	t20: "06"
};
function am(e, t) {
	let n = t.slice(0, 7);
	for (let t of e) t.dueDate === void 0 && Object.hasOwn(im, t.id) && (t.dueDate = `${n}-${im[t.id]}`);
}
function om() {
	let e = nm(), t = [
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
			urgent: !0
		},
		{
			id: "t5",
			title: "汇总试用反馈",
			project: "p2",
			status: "进行中",
			priority: "普通",
			urgent: !0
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
		},
		{
			id: "t9",
			title: "完成发布流程交接",
			project: "p4",
			status: "已完成",
			priority: "普通"
		},
		{
			id: "t10",
			title: "评估 AI 工具在研发中的应用",
			project: "p1",
			status: "待办",
			priority: "高"
		},
		{
			id: "t11",
			title: "优化设备联机稳定性",
			project: "p2",
			status: "待办",
			priority: "普通"
		},
		{
			id: "t12",
			title: "撰写项目周报",
			project: "p1",
			status: "待办",
			priority: "普通"
		},
		{
			id: "t13",
			title: "调研开源视觉库",
			project: "p3",
			status: "待办",
			priority: "普通"
		},
		{
			id: "t14",
			title: "开发 MES 数据对接接口",
			project: "p2",
			status: "进行中",
			priority: "高"
		},
		{
			id: "t15",
			title: "实现设备参数配置功能",
			project: "p2",
			status: "进行中",
			priority: "普通"
		},
		{
			id: "t16",
			title: "优化报表导出性能",
			project: "p1",
			status: "进行中",
			priority: "普通"
		},
		{
			id: "t17",
			title: "增加日志分析功能",
			project: "p3",
			status: "进行中",
			priority: "普通"
		},
		{
			id: "t18",
			title: "修复登录异常问题",
			project: "p2",
			status: "已完成",
			priority: "高"
		},
		{
			id: "t19",
			title: "完善用户权限管理",
			project: "p1",
			status: "已完成",
			priority: "普通"
		},
		{
			id: "t20",
			title: "更新帮助文档",
			project: "p3",
			status: "已完成",
			priority: "普通"
		},
		{
			id: "t21",
			title: "增加数据备份功能",
			project: "p2",
			status: "待办",
			priority: "高",
			urgent: !0
		},
		{
			id: "t22",
			title: "优化查询性能",
			project: "p1",
			status: "进行中",
			priority: "普通"
		}
	];
	return [
		-6,
		-6,
		-6,
		-5,
		-3,
		-3,
		-2,
		0,
		-2,
		-4,
		-4,
		-3,
		-3,
		-5,
		-5,
		-4,
		-4,
		-7,
		-6,
		-5,
		-1,
		-2
	].forEach((n, r) => {
		t[r] && (t[r].createdOn = rm(e, n));
	}), t[2].completedOn = rm(e, -4), t[5].completedOn = rm(e, -1), t[6].completedOn = e, t[8].completedOn = rm(e, -1), t[17].completedOn = rm(e, -2), t[18].completedOn = rm(e, -3), t[19].completedOn = rm(e, -4), t[20].dueDate = rm(e, -2), t[21].dueDate = rm(e, -1), am(t, e), {
		tasks: t,
		projects: [
			{
				id: "p1",
				name: "品牌升级",
				detail: "整理访谈与方案，准备视觉评审。",
				dueDate: rm(e, 7)
			},
			{
				id: "p2",
				name: "产品发布",
				detail: "收集试用反馈，跟进上线事项。",
				dueDate: rm(e, 10)
			},
			{
				id: "p3",
				name: "内部知识库",
				detail: "集中整理常用文档与流程。",
				dueDate: rm(e, -2)
			},
			{
				id: "p4",
				name: "发布流程梳理",
				detail: "已完成发布检查和交接。",
				dueDate: e
			}
		],
		schedule: [
			{
				id: "a1",
				date: e,
				time: "09:30",
				endTime: "10:30",
				location: "研发部会议室",
				title: "需求对齐会"
			},
			{
				id: "a2",
				date: e,
				time: "11:00",
				endTime: "12:00",
				location: "线上会议",
				title: "品牌方案初稿检查",
				scope: "team"
			},
			{
				id: "a3",
				date: e,
				time: "13:30",
				endTime: "14:30",
				location: "会议室 A",
				title: "客户反馈整理"
			},
			{
				id: "a4",
				date: rm(e, 2),
				time: "15:30",
				title: "发布风险复盘",
				scope: "shared"
			},
			{
				id: "a5",
				date: rm(e, 5),
				time: "17:10",
				title: "梳理下周行动"
			}
		],
		files: [
			{
				id: "f1",
				title: "品牌访谈纪要",
				detail: "研究资料 · 品牌升级",
				category: "文档",
				date: e
			},
			{
				id: "f2",
				title: "发布检查清单",
				detail: "流程文档 · 产品发布",
				category: "文档",
				date: rm(e, -5)
			},
			{
				id: "f3",
				title: "工作台使用指引",
				detail: "内部文档 · 知识库",
				category: "其他",
				date: rm(e, -12)
			}
		],
		reviews: [{
			id: "r1",
			title: "试用反馈复盘",
			detail: "优先确认会阻碍用户完成任务的问题。",
			date: e,
			category: "项目复盘",
			completed: !0
		}, {
			id: "r2",
			title: "产品发布复盘",
			detail: "复核交接节奏和后续待办。",
			date: rm(e, -2),
			category: "项目复盘"
		}],
		notes: [{
			id: "n1",
			title: "周会纪要",
			detail: "周五评审聚焦首页信息层级和发布检查项。",
			date: e,
			shared: !0
		}, {
			id: "n2",
			title: "品牌方案评审纪要",
			detail: "下次评审前补齐素材。",
			date: rm(e, -4)
		}],
		messages: [{
			id: "msg1",
			author: "林澄",
			text: "请大家看一下最新的需求文档。",
			at: `${e}T09:30:00`,
			liked: !0
		}, {
			id: "msg2",
			author: "杨帆",
			text: "品牌方案已更新，欢迎反馈。",
			at: `${e}T11:00:00`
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
function sm() {
	try {
		let e = localStorage.getItem(tm);
		if (e) {
			let t = JSON.parse(e), n = nm();
			for (let e of t.schedule) e.date ??= n;
			return t.messages ??= [], am(t.tasks, n), t;
		}
	} catch {}
	return om();
}
function cm(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "已完成").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/DashboardCharts.svelte
var lm = /* @__PURE__ */ H("<li><i aria-hidden=\"true\"></i><span> </span><span> </span></li>"), um = /* @__PURE__ */ ga("<circle r=\"4.3\"><title> </title></circle>"), dm = /* @__PURE__ */ H("<span> <span class=\"sr-only\"> </span></span>"), fm = /* @__PURE__ */ H("<p class=\"dash-trend-empty\">暂无带创建日期的任务</p>"), pm = /* @__PURE__ */ H("<section class=\"dash-card dash-distribution\" aria-labelledby=\"dash-distribution-title\"><header><h2 id=\"dash-distribution-title\"><!>任务分布</h2><button type=\"button\">查看详情 <!></button></header> <div class=\"dash-distribution-body\"><div class=\"dash-donut\"><div><strong> </strong><span>总任务</span></div></div> <ul></ul></div></section> <section class=\"dash-card dash-trend\" aria-labelledby=\"dash-trend-title\"><header><h2 id=\"dash-trend-title\"><!>近7天工作趋势</h2><span>累计新建</span></header> <figure><svg viewBox=\"0 0 428 122\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"dash-trend-fill\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".23\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".025\"></stop></linearGradient></defs><path class=\"dash-trend-grid\" d=\"M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116\"></path><path fill=\"url(#dash-trend-fill)\"></path><path class=\"dash-trend-line\"></path><!><g class=\"dash-trend-value\"><rect x=\"-19\" y=\"-27\" width=\"34\" height=\"19\" rx=\"4\"></rect><path d=\"m-7-8 5 5 5-5Z\"></path><text x=\"-2\" y=\"-14\" text-anchor=\"middle\"> </text></g></svg> <figcaption></figcaption></figure> <!></section>", 1);
function mm(e, t) {
	et(t, !0);
	let n = /* @__PURE__ */ N(() => [
		{
			label: "待办",
			count: t.tasks.filter((e) => e.status === "待办").length,
			color: "var(--dash-blue-fill)"
		},
		{
			label: "进行中",
			count: t.tasks.filter((e) => e.status === "进行中" || e.status === "待验收").length,
			color: "var(--dash-green-fill)"
		},
		{
			label: "已完成",
			count: t.tasks.filter((e) => e.status === "已完成").length,
			color: "var(--dash-orange-fill)"
		}
	]), r = (e) => t.tasks.length ? e / t.tasks.length * 100 : 0, i = /* @__PURE__ */ N(() => r(B(n)[0].count)), a = /* @__PURE__ */ N(() => B(i) + r(B(n)[1].count)), o = /* @__PURE__ */ N(() => Array.from({ length: 7 }, (e, n) => rm(t.today, n - 6))), s = /* @__PURE__ */ N(() => B(o).map((e) => t.tasks.filter((t) => t.createdOn && t.createdOn <= e).length)), c = /* @__PURE__ */ N(() => Math.max(1, ...B(s))), l = /* @__PURE__ */ N(() => B(s).map((e, t) => ({
		x: 10 + t * 68,
		y: 116 - e * 86 / B(c)
	}))), u = /* @__PURE__ */ N(() => B(l).map(({ x: e, y: t }, n) => {
		if (!n) return `M${e},${t}`;
		let r = B(l)[n - 1], i = (r.x + e) / 2;
		return `C${i},${r.y} ${i},${t} ${e},${t}`;
	}).join(" "));
	var d = pm(), f = Cn(d), p = I(f), m = I(p);
	$p(I(m), {
		size: 23,
		"aria-hidden": "true"
	}), M(), j(m);
	var h = R(m);
	np(R(I(h)), {
		size: 15,
		"aria-hidden": "true"
	}), j(h), j(p);
	var g = R(p, 2), _ = I(g);
	let v;
	var y = I(_), b = L(I(y), !0);
	M(), j(y), j(_);
	var x = R(_, 2);
	K(x, 21, () => B(n), (e) => e.label, (e, t) => {
		var n = lm(), i = I(n);
		let a;
		var o = R(i), s = L(o, !0), c = L(R(o));
		j(n), z((e) => {
			a = no(i, "", a, { "--dash-dot": B(t).color }), W(s, B(t).label), W(c, `${B(t).count ?? ""} (${e ?? ""}%)`);
		}, [() => Math.round(r(B(t).count))]), U(e, n);
	}), j(x), j(g), j(f);
	var S = R(f, 2), C = I(S), w = I(C);
	Xp(I(w), {
		size: 23,
		"aria-hidden": "true"
	}), M(), j(w), M(), j(C);
	var T = R(C, 2), ee = I(T), te = R(I(ee), 2), E = R(te), ne = R(E);
	K(ne, 17, () => B(l), La, (e, t, n) => {
		var r = um(), i = L(I(r));
		j(r), z(() => {
			q(r, "cx", B(t).x), q(r, "cy", B(t).y), W(i, `${B(o)[n] ?? ""}：${B(s)[n] ?? ""} 项`);
		}), U(e, r);
	});
	var re = R(ne), ie = L(R(I(re), 2), !0);
	j(re), j(ee);
	var D = R(ee, 2);
	K(D, 22, () => B(o), (e) => e, (e, t, n) => {
		var r = dm(), i = I(r, !0), a = L(R(i));
		j(r), z((e) => {
			W(i, e), W(a, `：${B(s)[B(n)] ?? ""} 项`);
		}, [() => t.slice(5).replace("-", "/")]), U(e, r);
	}), j(D), j(T);
	var ae = R(T, 2), oe = (e) => {
		U(e, fm());
	};
	G(ae, (e) => {
		t.tasks.length && !B(s)[6] && e(oe);
	}), j(S), z(() => {
		v = no(_, "", v, { "--dash-ring": t.tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${B(i)}%, var(--dash-green-fill) ${B(i)}% ${B(a)}%, var(--dash-orange-fill) ${B(a)}% 100%)` : "var(--dash-track)" }), W(b, t.tasks.length), q(te, "d", `${B(u)} L418,116 L10,116 Z`), q(E, "d", B(u)), q(re, "transform", `translate(418 ${B(l)[6].y})`), W(ie, B(s)[6]);
	}), V("click", h, function(...e) {
		t.details?.apply(this, e);
	}), U(e, d), tt();
}
aa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var hm = {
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
hm.node;
var gm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function _m(e, t) {
	let n = /* @__PURE__ */ J(t, gm);
	Jo(e, Y(() => n, { get icon() {
		return hm;
	} }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
Ve();
// src/TaskAvatar.svelte
var vm = /* @__PURE__ */ ga("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function ym(e) {
	var t = vm();
	q(t, "viewBox", "0 0 64 64"), U(e, t);
}
// src/TaskToolbar.svelte
var bm = /* @__PURE__ */ H("<a href=\"#today\" aria-current=\"page\"><!>今日工作台</a>"), xm = /* @__PURE__ */ H("<a href=\"#tasks\" aria-current=\"page\"><!>任务清单</a>"), Sm = /* @__PURE__ */ H("<sup> </sup>"), Cm = /* @__PURE__ */ H("<button type=\"button\"> </button>"), wm = /* @__PURE__ */ H("<p> </p>"), Tm = /* @__PURE__ */ H("<header class=\"tl-top\"><nav aria-label=\"任务视图\"><a href=\"#board?view=status\"><!>任务看板</a> <a href=\"#board\"><!>重要·紧急矩阵</a> <!> <a href=\"#calendar\"><!>日历视图</a></nav> <div class=\"tl-top-actions\"><label class=\"tl-search\"><!><input type=\"search\" aria-label=\"搜索任务\" placeholder=\"搜索任务…\"/></label> <button type=\"button\" class=\"tl-bell\" popovertarget=\"tl-reminders\"><!><!></button> <div id=\"tl-reminders\" popover=\"\" class=\"tl-popover\"><h2>截止提醒</h2> <!></div> <button type=\"button\" class=\"tl-profile\" aria-label=\"外观设置\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div></div></header>");
function Em(e, t) {
	et(t, !0);
	let n = Ro(t, "dashboard", 3, !1), r = Ro(t, "query", 15, ""), i = Ro(t, "remindersEnabled", 3, !0), a, o = /* @__PURE__ */ N(() => i() ? t.tasks.filter((e) => e.status !== "已完成" && e.dueDate && e.dueDate <= t.today) : []);
	var s = Tm(), c = I(s), l = I(c);
	_m(I(l), {
		size: 23,
		"aria-hidden": "true"
	}), M(), j(l);
	var u = R(l, 2);
	Fp(I(u), {
		size: 23,
		"aria-hidden": "true"
	}), M(), j(u);
	var d = R(u, 2), f = (e) => {
		var t = bm();
		Ws(I(t), {
			size: 23,
			"aria-hidden": "true"
		}), M(), j(t), U(e, t);
	}, p = (e) => {
		var t = xm();
		Vp(I(t), {
			size: 23,
			"aria-hidden": "true"
		}), M(), j(t), U(e, t);
	};
	G(d, (e) => {
		n() ? e(f) : e(p, -1);
	});
	var m = R(d, 2);
	Ws(I(m), {
		size: 23,
		"aria-hidden": "true"
	}), M(), j(m), j(c);
	var h = R(c, 2), g = I(h), _ = I(g);
	ac(_, {
		size: 21,
		"aria-hidden": "true"
	});
	var v = R(_);
	bo(v), j(g);
	var y = R(g, 2), b = I(y);
	Es(b, {
		size: 24,
		"aria-hidden": "true"
	});
	var x = R(b), S = (e) => {
		var t = Sm(), n = L(t, !0);
		z(() => W(n, B(o).length)), U(e, t);
	};
	G(x, (e) => {
		B(o).length && e(S);
	}), j(y);
	var C = R(y, 2);
	K(R(I(C), 2), 17, () => B(o), (e) => e.id, (e, n) => {
		var r = Cm(), i = L(r, !0);
		z(() => W(i, B(n).title)), V("click", r, () => {
			a.hidePopover(), t.reveal(B(n).id);
		}), U(e, r);
	}, (e) => {
		var t = wm(), n = L(t, !0);
		z(() => W(n, i() ? "暂无到期任务" : "任务提醒已关闭")), U(e, t);
	}), j(C), No(C, (e) => a = e, () => a);
	var w = R(C, 2);
	ym(I(w), {}), j(w);
	var T = R(w, 2);
	$f(I(T), {}), j(T), j(h), j(s), z(() => q(y, "aria-label", `截止提醒 ${B(o).length} 项`)), V("input", v, function(...e) {
		t.searchChanged?.apply(this, e);
	}), Oo(v, r), U(e, s), tt();
}
aa(["input", "click"]);
// src/task-list.ts
function Dm(e, t, n) {
	switch (t) {
		case "due": return e.status !== "已完成" && e.dueDate === n;
		case "urgent": return e.status !== "已完成" && !!e.urgent;
		case "done": return e.status === "已完成" && e.completedOn === n;
		default: return !0;
	}
}
function Om(e) {
	let t = /* @__PURE__ */ new Date(`${e}T12:00`);
	t.setDate(t.getDate() - (t.getDay() + 6) % 7);
	let n = new Date(t);
	return n.setDate(n.getDate() + 6), {
		monday: nm(t),
		sunday: nm(n),
		month: e.slice(0, 7)
	};
}
function km(e) {
	return e.priority === "高" ? e.urgent ? "first" : "plan" : e.urgent ? "urgent" : "later";
}
var Am = new Intl.DateTimeFormat("zh-CN", {
	month: "long",
	day: "numeric"
});
function jm(e, t, n) {
	let r = e === n ? "今天" : Am.format(/* @__PURE__ */ new Date(`${e}T12:00`));
	return t ? `${r} ${t}` : r;
}
// src/Overview.svelte
var Mm = /* @__PURE__ */ H("<li><button type=\"button\"><strong> </strong><small> </small></button></li>"), Nm = /* @__PURE__ */ H("<li class=\"dash-empty\">没有匹配的任务</li>"), Pm = /* @__PURE__ */ H("<section class=\"dash-card dash-search-results\" aria-labelledby=\"dash-results\"><header><h2 id=\"dash-results\">任务搜索</h2></header> <ul class=\"pw-records\"></ul></section>"), Fm = /* @__PURE__ */ H("<button type=\"button\"><span class=\"dash-metric-icon\"><!></span> <span class=\"dash-metric-copy\"><strong> </strong><span> </span></span> <span class=\"dash-metric-art\"><!></span></button>"), Im = /* @__PURE__ */ H("<button type=\"button\"> </button>"), Lm = /* @__PURE__ */ H("<time> </time>"), Rm = /* @__PURE__ */ H("<span>未设日期</span>"), zm = /* @__PURE__ */ H("<li><label class=\"dash-check\"><input type=\"checkbox\"/></label> <span class=\"dash-rank\"> </span> <button class=\"dash-task-title\" type=\"button\"> </button> <span><!> <!></span> <span> </span> <button class=\"dash-task-more\" type=\"button\"><!></button></li>"), Bm = /* @__PURE__ */ H("<li class=\"dash-empty\">暂无符合条件的待办</li>"), Vm = /* @__PURE__ */ H("<li><span class=\"dash-project-icon\"><!></span> <div><strong> </strong><progress max=\"100\"></progress></div> <strong class=\"dash-project-percent\"> </strong></li>"), Hm = /* @__PURE__ */ H("<li class=\"dash-empty\">暂无项目</li>"), Um = /* @__PURE__ */ H("<div class=\"dash-metrics\" aria-label=\"今日任务摘要\"></div> <div class=\"dash-main-grid\"><section class=\"dash-card dash-tasks\" aria-labelledby=\"dash-tasks-title\"><header><h2 id=\"dash-tasks-title\"><!>优先待办</h2><button type=\"button\">查看全部 <!></button></header> <div class=\"dash-filters\" role=\"group\" aria-label=\"优先待办筛选\"></div> <ul class=\"dash-rows\"></ul></section> <section class=\"dash-card dash-projects\" aria-labelledby=\"dash-projects-title\"><header><h2 id=\"dash-projects-title\"><!>项目进度</h2><button type=\"button\">查看详情 <!></button></header> <ul></ul></section></div> <div class=\"dash-bottom-grid\"><!> <section class=\"dash-card dash-quick\" aria-labelledby=\"dash-quick-title\"><header><h2 id=\"dash-quick-title\"><!>快捷入口</h2></header> <div><button type=\"button\"><!>新建任务</button> <button type=\"button\"><!>日程安排</button> <button type=\"button\"><!>项目看板</button> <button type=\"button\"><!>系统设置</button></div></section></div>", 1), Wm = /* @__PURE__ */ H("<section class=\"dash-panel\" aria-labelledby=\"dash-heading\"><!> <div class=\"dash-content\"><header class=\"dash-heading\"><div><h1 id=\"dash-heading\" tabindex=\"-1\">今日工作台</h1><p>高效管理任务，聚焦关键工作</p></div> <div class=\"dash-heading-actions\"><time><!> </time> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!>新建任务</button> <button type=\"button\" class=\"tl-add-more\" aria-label=\"按优先级新建任务\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"><button type=\"button\">重要 · 紧急</button> <button type=\"button\">重要 · 不紧急</button> <button type=\"button\">不重要 · 紧急</button> <button type=\"button\">不重要 · 不紧急</button></div></div></div></header> <!></div> <footer class=\"dash-footer\"><p><!>小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。</p><button type=\"button\"><!>刷新数据</button></footer></section>");
function Gm(e, t) {
	et(t, !0);
	let n = Ro(t, "heading", 15), r = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full" }), i = [
		{
			id: "all",
			label: "全部"
		},
		{
			id: "urgent",
			label: "紧急"
		},
		{
			id: "normal",
			label: "普通"
		}
	], a = [
		{
			icon: cp,
			tone: "purple"
		},
		{
			icon: Ws,
			tone: "green"
		},
		{
			icon: Mp,
			tone: "orange"
		}
	], o = /* @__PURE__ */ P("all"), s = /* @__PURE__ */ P(""), c, l, u = /* @__PURE__ */ N(() => t.data.tasks.filter((e) => e.status !== "已完成")), d = /* @__PURE__ */ N(() => t.data.tasks.filter((e) => Dm(e, "urgent", t.today))), f = /* @__PURE__ */ N(() => t.data.tasks.filter((e) => Dm(e, "due", t.today))), p = /* @__PURE__ */ N(() => t.data.tasks.filter((e) => Dm(e, "done", t.today))), m = /* @__PURE__ */ N(() => [
		{
			tone: "blue",
			label: "待处理任务",
			count: B(u).length,
			icon: mp,
			art: bp,
			target: { pending: !0 }
		},
		{
			tone: "purple",
			label: "今日到期",
			count: B(f).length,
			icon: Cp,
			art: dp,
			target: { scope: "due" }
		},
		{
			tone: "red",
			label: "紧急任务",
			count: B(d).length,
			icon: qp,
			art: qp,
			target: { scope: "urgent" }
		},
		{
			tone: "green",
			label: "今日完成",
			count: B(p).length,
			icon: mp,
			art: kp,
			target: { scope: "done" }
		}
	]), h = /* @__PURE__ */ N(() => B(s).trim() ? t.data.tasks.filter((e) => [
		e.title,
		e.description,
		...e.tags ?? []
	].some((e) => e?.toLowerCase().includes(B(s).trim().toLowerCase()))) : []), g = /* @__PURE__ */ N(() => B(u).filter((e) => B(o) === "all" || B(o) === "urgent" == !!e.urgent).sort((e, t) => Number(!!(t.urgent && t.priority === "高")) - Number(!!(e.urgent && e.priority === "高"))).slice(0, 5));
	async function _(e) {
		t.setStatus(e.id, "已完成"), await Li(), document.activeElement === document.body && (document.querySelector(".dash-tasks li input") ?? document.getElementById("dash-filter-" + B(o)))?.focus({ preventScroll: !0 });
	}
	var v = Wm(), y = I(v);
	{
		let e = /* @__PURE__ */ N(() => t.data.notifications?.tasks);
		Em(y, {
			dashboard: !0,
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			get remindersEnabled() {
				return B(e);
			},
			reveal: (e) => t.open("tasks", { itemId: e }),
			get query() {
				return B(s);
			},
			set query(e) {
				F(s, e, !0);
			}
		});
	}
	var b = R(y, 2), x = I(b), S = I(x);
	No(I(S), (e) => n(e), () => n()), M(), j(S);
	var C = R(S, 2), w = I(C), T = I(w);
	Ws(T, {
		size: 18,
		"aria-hidden": "true"
	});
	var ee = R(T, 1, !0);
	j(w);
	var te = R(w, 2), E = I(te);
	dc(I(E), {
		size: 18,
		"aria-hidden": "true"
	}), M(), j(E);
	var ne = R(E, 2);
	_p(I(ne), {
		size: 16,
		"aria-hidden": "true"
	}), j(ne), No(ne, (e) => l = e, () => l);
	var re = R(ne, 2), ie = I(re), D = R(ie, 2), ae = R(D, 2), oe = R(ae, 2);
	j(re), No(re, (e) => c = e, () => c), j(te), j(C), j(x);
	var se = R(x, 2), O = (e) => {
		var n = Pm(), r = R(I(n), 2);
		K(r, 21, () => B(h), (e) => e.id, (e, n) => {
			var r = Mm(), i = I(r), a = I(i), o = L(a, !0), s = L(R(a), !0);
			j(i), j(r), z(() => {
				W(o, B(n).title), W(s, B(n).status);
			}), V("click", i, () => t.open("tasks", { itemId: B(n).id })), U(e, r);
		}, (e) => {
			U(e, Nm());
		}), j(r), j(n), U(e, n);
	}, ce = /* @__PURE__ */ N(() => B(s).trim()), le = (e) => {
		var n = Um(), r = Cn(n);
		K(r, 21, () => B(m), (e) => e.tone, (e, n) => {
			var r = Fm(), i = I(r);
			Za(I(i), () => B(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}), j(i);
			var a = R(i, 2), o = I(a), s = L(o, !0), c = L(R(o), !0);
			j(a);
			var l = R(a, 2);
			Za(I(l), () => B(n).art, (e, t) => {
				t(e, {
					size: 68,
					strokeWidth: 1.5,
					"aria-hidden": "true"
				});
			}), j(l), j(r), z(() => {
				q(r, "data-dash-tone", B(n).tone), W(s, B(n).count), W(c, B(n).label);
			}), V("click", r, () => t.open("tasks", B(n).target)), U(e, r);
		}), j(r);
		var s = R(r, 2), c = I(s), l = I(c), f = I(l);
		Vp(I(f), {
			size: 25,
			"aria-hidden": "true"
		}), M(), j(f);
		var p = R(f);
		np(R(I(p)), {
			size: 15,
			"aria-hidden": "true"
		}), j(p), j(l);
		var h = R(l, 2);
		K(h, 21, () => i, (e) => e.id, (e, t) => {
			var n = Im(), r = L(n);
			z(() => {
				q(n, "id", "dash-filter-" + B(t).id), q(n, "aria-pressed", B(o) === B(t).id), W(r, `${B(t).label ?? ""} (${(B(t).id === "all" ? B(u).length : B(t).id === "urgent" ? B(d).length : B(u).length - B(d).length) ?? ""})`);
			}), V("click", n, () => F(o, B(t).id, !0)), U(e, n);
		}), j(h);
		var v = R(h, 2);
		K(v, 21, () => B(g), (e) => e.id, (e, n) => {
			let r = /* @__PURE__ */ N(() => km(B(n)));
			var i = zm(), a = I(i), o = L(a), s = R(a, 2), c = L(s, !0), l = R(s, 2), u = L(l, !0), d = R(l, 2);
			let f;
			var p = I(d);
			Ws(p, {
				size: 17,
				"aria-hidden": "true"
			});
			var m = R(p, 2), h = (e) => {
				var r = Lm(), i = L(r, !0);
				z((e) => {
					q(r, "datetime", B(n).dueTime ? `${B(n).dueDate}T${B(n).dueTime}` : B(n).dueDate), W(i, e);
				}, [() => jm(B(n).dueDate, B(n).dueTime, t.today)]), U(e, r);
			}, g = (e) => {
				U(e, Rm());
			};
			G(m, (e) => {
				B(n).dueDate ? e(h) : e(g, -1);
			}), j(d);
			var v = R(d, 2);
			let y;
			var b = L(v, !0), x = R(v, 2);
			Ep(I(x), {
				size: 19,
				"aria-hidden": "true"
			}), j(x), j(i), z(() => {
				q(i, "data-dash-tone", B(r) === "first" ? "red" : B(r) === "urgent" ? "orange" : "blue"), q(o, "aria-label", "完成 " + B(n).title), W(c, B(r) === "first" ? "紧急" : B(r) === "urgent" ? "中" : "普通"), W(u, B(n).title), f = eo(d, 1, "dash-deadline", null, f, { "due-today": B(n).dueDate === t.today }), y = eo(v, 1, "dash-task-status", null, y, { "in-progress": B(n).status === "进行中" }), W(b, B(n).status === "待办" ? "待处理" : B(n).status), q(x, "aria-label", "编辑 " + B(n).title);
			}), V("change", o, () => _(B(n))), V("click", l, ({ currentTarget: e }) => t.editTask(B(n), e)), V("click", x, ({ currentTarget: e }) => t.editTask(B(n), e)), U(e, i);
		}, (e) => {
			U(e, Bm());
		}), j(v), j(c);
		var y = R(c, 2), b = I(y), x = I(b);
		ap(I(x), {
			size: 25,
			"aria-hidden": "true"
		}), M(), j(x);
		var S = R(x);
		np(R(I(S)), {
			size: 15,
			"aria-hidden": "true"
		}), j(S), j(b);
		var C = R(b, 2);
		K(C, 23, () => t.data.projects.slice(0, 3), (e) => e.id, (e, n, r) => {
			let i = /* @__PURE__ */ N(() => cm(t.data.tasks, B(n).id)), o = /* @__PURE__ */ N(() => a[B(r)]);
			var s = Vm(), c = I(s);
			Za(I(c), () => B(o).icon, (e, t) => {
				t(e, {
					size: 29,
					"aria-hidden": "true"
				});
			}), j(c);
			var l = R(c, 2), u = I(l), d = L(u, !0), f = R(u);
			j(l);
			var p = L(R(l, 2));
			j(s), z(() => {
				q(s, "data-dash-tone", B(o).tone), W(d, B(n).name), xo(f, B(i).percent), q(f, "aria-label", B(n).name), W(p, `${B(i).percent ?? ""}%`);
			}), U(e, s);
		}, (e) => {
			U(e, Hm());
		}), j(C), j(y), j(s);
		var w = R(s, 2), T = I(w);
		mm(T, {
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			details: () => t.open("tasks")
		});
		var ee = R(T, 2), te = I(ee), E = I(te);
		Fp(I(E), {
			size: 23,
			"aria-hidden": "true"
		}), M(), j(E), j(te);
		var ne = R(te, 2), re = I(ne);
		dc(I(re), {
			size: 26,
			"aria-hidden": "true"
		}), M(), j(re);
		var ie = R(re, 2);
		Ws(I(ie), {
			size: 25,
			"aria-hidden": "true"
		}), M(), j(ie);
		var D = R(ie, 2);
		ap(I(D), {
			size: 25,
			"aria-hidden": "true"
		}), M(), j(D);
		var ae = R(D, 2);
		nc(I(ae), {
			size: 25,
			"aria-hidden": "true"
		}), M(), j(ae), j(ne), j(ee), j(w), V("click", p, () => t.open("tasks", { pending: !0 })), V("click", S, () => t.open("projects")), V("click", re, ({ currentTarget: e }) => t.createTask(e)), V("click", ie, () => t.open("schedule")), V("click", D, () => t.open("projects")), V("click", ae, () => t.open("settings")), U(e, n);
	};
	G(se, (e) => {
		B(ce) ? e(O) : e(le, -1);
	}), j(b);
	var ue = R(b, 2), de = I(ue);
	Rp(I(de), {
		size: 23,
		"aria-hidden": "true"
	}), M(), j(de);
	var fe = R(de);
	Wp(I(fe), {
		size: 17,
		"aria-hidden": "true"
	}), M(), j(fe), j(ue), j(v), z((e) => {
		q(w, "datetime", t.today), W(ee, e);
	}, [() => r.format(/* @__PURE__ */ new Date(t.today + "T12:00"))]), V("click", E, ({ currentTarget: e }) => t.createTask(e)), V("click", ie, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "高",
			urgent: !0
		});
	}), V("click", D, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "高",
			urgent: !1
		});
	}), V("click", ae, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "普通",
			urgent: !0
		});
	}), V("click", oe, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "普通",
			urgent: !1
		});
	}), V("click", fe, function(...e) {
		t.refresh?.apply(this, e);
	}), U(e, v), tt();
}
aa(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var Km = {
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
Km.node;
var qm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jm(e, t) {
	let n = /* @__PURE__ */ J(t, qm);
	Jo(e, Y(() => n, { get icon() {
		return Km;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Ym = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Ym.node;
var Xm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zm(e, t) {
	let n = /* @__PURE__ */ J(t, Xm);
	Jo(e, Y(() => n, { get icon() {
		return Ym;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var Qm = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
Qm.node;
var $m = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function eh(e, t) {
	let n = /* @__PURE__ */ J(t, $m);
	Jo(e, Y(() => n, { get icon() {
		return Qm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/hourglass.svelte
var th = {
	name: "hourglass",
	size: 24,
	node: [
		["path", { d: "M5 22h14" }],
		["path", { d: "M5 2h14" }],
		["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }],
		["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]
	]
};
th.node;
var nh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function rh(e, t) {
	let n = /* @__PURE__ */ J(t, nh);
	Jo(e, Y(() => n, { get icon() {
		return th;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/play.svelte
var ih = {
	name: "play",
	size: 24,
	node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]]
};
ih.node;
var ah = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function oh(e, t) {
	let n = /* @__PURE__ */ J(t, ah);
	Jo(e, Y(() => n, { get icon() {
		return ih;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-up-down.svelte
var sh = {
	name: "arrow-up-down",
	size: 24,
	node: [
		["path", { d: "m21 16-4 4-4-4" }],
		["path", { d: "M17 20V4" }],
		["path", { d: "m3 8 4-4 4 4" }],
		["path", { d: "M7 4v16" }]
	]
};
sh.node;
var ch = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function lh(e, t) {
	let n = /* @__PURE__ */ J(t, ch);
	Jo(e, Y(() => n, { get icon() {
		return sh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var uh = {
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
uh.node;
var dh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fh(e, t) {
	let n = /* @__PURE__ */ J(t, dh);
	Jo(e, Y(() => n, { get icon() {
		return uh;
	} }));
}
// src/QuadrantArt.svelte
var ph = /* @__PURE__ */ ga("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), mh = /* @__PURE__ */ ga("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), hh = /* @__PURE__ */ ga("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), gh = /* @__PURE__ */ ga("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), _h = /* @__PURE__ */ ga("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function vh(e, t) {
	var n = _h(), r = R(I(n)), i = (e) => {
		var t = ph();
		M(3), U(e, t);
	}, a = (e) => {
		var t = mh();
		M(4), U(e, t);
	}, o = (e) => {
		var t = hh();
		M(5), U(e, t);
	}, s = (e) => {
		U(e, gh());
	};
	G(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), j(n), U(e, n);
}
// src/Tasks.svelte
var yh = /* @__PURE__ */ H("<button type=\"button\" role=\"tab\"><!> </button>"), bh = /* @__PURE__ */ H("<span class=\"kb-metric-note\"> </span>"), xh = /* @__PURE__ */ H("<div class=\"kb-metric\"><span class=\"kb-metric-icon\"><!></span> <div class=\"kb-metric-body\"><span class=\"kb-metric-label\"> </span> <strong class=\"kb-metric-count\"> </strong> <!></div></div>"), Sh = /* @__PURE__ */ H("<option> </option>"), Ch = /* @__PURE__ */ H("<span class=\"kb-card-check\"><!></span>"), wh = /* @__PURE__ */ H("<span class=\"kb-priority-pill\"> </span>"), Th = /* @__PURE__ */ H("<li class=\"kb-card\"><!> <div class=\"kb-card-body\"><strong> </strong> <div class=\"kb-card-meta\"><span><!> </span><span class=\"kb-card-avatar\"><!></span></div></div> <!></li>"), Eh = /* @__PURE__ */ H("<li class=\"kb-empty\">暂无任务</li>"), Dh = /* @__PURE__ */ H("<button type=\"button\" class=\"kb-view-all\"> <!></button>"), Oh = /* @__PURE__ */ H("<button type=\"button\" class=\"kb-add\"><!> 添加任务</button>"), kh = /* @__PURE__ */ H("<section class=\"kb-column\"><header class=\"kb-column-head\"><span class=\"kb-column-icon\"><!></span><h3> </h3><span class=\"kb-column-count\"> </span></header> <ul class=\"kb-cards\"></ul> <!> <!></section>"), Ah = /* @__PURE__ */ H("<div class=\"kb-wrap\"><header class=\"kb-heading\"><div><h2>任务看板</h2><p>可视化管理任务，快速跟踪任务进度</p></div> <div class=\"kb-heading-actions\"><div class=\"kb-view-toggle\" role=\"group\" aria-label=\"视图切换\"><button type=\"button\" aria-pressed=\"true\"><!>看板视图</button> <a href=\"#tasks\"><!>列表视图</a></div> <button type=\"button\" class=\"kb-create\"><!>新建任务</button></div></header> <div class=\"kb-metrics\" aria-label=\"任务统计\"></div> <div class=\"kb-filters\"><div class=\"kb-filter-group\"><label class=\"kb-select\"><select><option>全部状态</option><!></select></label> <label class=\"kb-select\"><select><option>全部优先级</option><option>高优先级</option><option>普通优先级</option></select></label> <label class=\"kb-date-range\"><!>截止日期：<input type=\"date\" aria-label=\"起始日期\"/><span>—</span><input type=\"date\" aria-label=\"结束日期\"/></label></div> <div class=\"kb-filter-actions\"><label class=\"kb-select kb-sort\"><!><select><option>按截止日期</option><option>按优先级</option><option>按创建时间</option></select></label> <button type=\"button\" class=\"kb-refresh\" aria-label=\"重置筛选\"><!></button></div></div> <div class=\"kb-columns\"></div></div>"), jh = /* @__PURE__ */ H("<span class=\"pw-quadrant-count\"> </span>"), Mh = /* @__PURE__ */ H("<small> </small>"), Nh = /* @__PURE__ */ H("<span class=\"sr-only\">截止日期：</span> <time> </time>", 1), Ph = /* @__PURE__ */ H("<span>未设日期</span>"), Fh = /* @__PURE__ */ H("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), Ih = /* @__PURE__ */ H("<span>当前没有紧急的重要任务</span>"), Lh = /* @__PURE__ */ H("<span>可考虑分配给团队成员</span>"), Rh = /* @__PURE__ */ H("<li class=\"pw-quadrant-empty\"><!> <strong>暂无任务</strong> <!> <!></li>"), zh = /* @__PURE__ */ H("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!>添加任务</button></footer>", 1), Bh = /* @__PURE__ */ H("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\">查看全部 <!></button></footer>"), Vh = /* @__PURE__ */ H("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h2 tabindex=\"-1\"> </h2> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), Hh = /* @__PURE__ */ H("<div class=\"pw-matrix-tools\"><p><!>重要且紧急的任务优先处理，重要但不紧急的任务制定计划。</p> <button type=\"button\"><!>重置视图</button></div>"), Uh = /* @__PURE__ */ H("<p class=\"pw-task-detail-description\"> </p>"), Wh = /* @__PURE__ */ H("<li> </li>"), Gh = /* @__PURE__ */ H("<ul class=\"pw-task-tags\" aria-label=\"任务标签\"></ul>"), Kh = /* @__PURE__ */ H("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), qh = /* @__PURE__ */ H("<fieldset class=\"pw-task-checklist\"><legend>任务清单（子任务）</legend> <!></fieldset>"), Jh = /* @__PURE__ */ H("<button type=\"button\"> </button>"), Yh = /* @__PURE__ */ H("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label>截止日期（可选） <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend>移至象限</legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\">关闭</button></div>"), Xh = /* @__PURE__ */ H("<div class=\"pw-matrix\"><div class=\"pw-matrix-axis pw-matrix-x\" aria-hidden=\"true\"><strong>紧急程度</strong><span class=\"pw-axis-tag\">不紧急</span><i></i><span class=\"pw-axis-tag pw-axis-urgent\">紧急</span></div> <div class=\"pw-matrix-axis pw-matrix-y\" aria-hidden=\"true\"><span class=\"pw-axis-tag\">高</span><i></i><strong>重要程度</strong><i></i><span class=\"pw-axis-tag\">低</span></div> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Zh = /* @__PURE__ */ H("<p class=\"sr-only\" role=\"status\"> </p> <div class=\"pw-board-panel\"><div class=\"pw-board-toolbar\"><div class=\"pw-board-tabs\" role=\"tablist\" aria-label=\"任务看板视图\"></div> <a href=\"#tasks\"><!>任务清单</a> <a href=\"#calendar\"><!>日历视图</a> <div class=\"pw-board-actions\"><!></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></div>", 1);
function Qh(e, t) {
	et(t, !0);
	let n = Zm, r = [{
		id: "status",
		label: "任务看板",
		icon: _m
	}, {
		id: "matrix",
		label: "重要·紧急矩阵",
		icon: Fp
	}], i = [
		{
			id: "plan",
			title: "② 计划做",
			label: "重要 · 不紧急",
			detail: "提前规划，持续推进",
			icon: Ws,
			priority: "高",
			urgent: !1
		},
		{
			id: "first",
			title: "① 立即做",
			label: "重要 · 紧急",
			detail: "优先处理，尽快完成",
			icon: qp,
			priority: "高",
			urgent: !0
		},
		{
			id: "later",
			title: "④ 减少做",
			label: "不重要 · 不紧急",
			detail: "适当精简，减少投入",
			icon: fh,
			priority: "普通",
			urgent: !1
		},
		{
			id: "urgent",
			title: "③ 授权做",
			label: "不重要 · 紧急",
			detail: "考虑委派，减少亲自处理",
			icon: $s,
			priority: "普通",
			urgent: !0
		}
	], a = /* @__PURE__ */ P("matrix");
	pr(() => {
		F(a, t.initialView, !0);
	});
	let o = new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}), s = /* @__PURE__ */ P(void 0), c = /* @__PURE__ */ P(void 0), l = /* @__PURE__ */ P(void 0), u = /* @__PURE__ */ P(void 0), d = /* @__PURE__ */ P(""), p = /* @__PURE__ */ N(() => rm(t.today, -6)), m = [
		{
			id: "todo",
			label: "待办",
			icon: oh,
			tone: "var(--matrix-accent)",
			filter: (e) => e.status === "待办" && !(e.dueDate && e.dueDate < t.today),
			createStatus: "待办"
		},
		{
			id: "doing",
			label: "进行中",
			icon: rh,
			tone: "var(--quadrant-urgent)",
			filter: (e) => (e.status === "进行中" || e.status === "待验收") && !(e.dueDate && e.dueDate < t.today),
			createStatus: "进行中"
		},
		{
			id: "done",
			label: "已完成",
			icon: Zm,
			tone: "var(--dash-green)",
			filter: (e) => e.status === "已完成",
			createStatus: null
		},
		{
			id: "overdue",
			label: "已延期",
			icon: Jm,
			tone: "var(--danger)",
			filter: (e) => e.status !== "已完成" && !!e.dueDate && e.dueDate < t.today,
			createStatus: null
		}
	], h = /* @__PURE__ */ N(() => m.map((e) => ({
		...e,
		items: t.tasks.filter(e.filter)
	}))), g = /* @__PURE__ */ N(() => t.tasks.filter((e) => e.status === "已完成" && e.completedOn && e.completedOn >= B(p) && e.completedOn <= t.today).length), _ = dn({}), v = /* @__PURE__ */ P(""), y = /* @__PURE__ */ P(""), b = /* @__PURE__ */ P(""), x = /* @__PURE__ */ P(""), S = /* @__PURE__ */ P("due");
	function C(e) {
		return !(B(v) && e.status !== B(v) || B(y) === "高" && e.priority !== "高" || B(y) === "普通" && e.priority !== "普通" || B(b) && (!e.dueDate || e.dueDate < B(b)) || B(x) && (!e.dueDate || e.dueDate > B(x)));
	}
	function w(e) {
		return [...e].sort((e, t) => B(S) === "due" ? (e.dueDate ?? "9999").localeCompare(t.dueDate ?? "9999") : B(S) === "priority" ? (e.priority === "高" ? 0 : 1) - (t.priority === "高" ? 0 : 1) : (t.createdOn ?? "").localeCompare(e.createdOn ?? ""));
	}
	let T = /* @__PURE__ */ N(() => B(h).map((e) => ({
		...e,
		filtered: w(e.items.filter(C))
	})));
	function ee(e) {
		return e.priority === "高" ? e.urgent ? "紧急" : "高" : "中";
	}
	function te(e) {
		return e.priority === "高" ? e.urgent ? "var(--quadrant-first)" : "var(--quadrant-plan)" : "var(--quadrant-urgent)";
	}
	function E(e) {
		let t = r.find((e) => e.id !== B(a));
		switch (e.key) {
			case "Home":
				F(a, r[0].id, !0);
				break;
			case "End":
				F(a, r[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				F(a, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + B(a))?.focus();
	}
	async function ne(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), F(d, `${n.title}已移至「${i}」`), await Li(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function re(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function ie(e) {
		F(s, e, !0), await Li(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function D() {
		let e = B(s);
		F(s, void 0), await Li(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function ae(e, t, n) {
		n.focus({ preventScroll: !0 }), F(l, e, !0), F(u, t, !0), await Li(), B(c)?.showModal();
	}
	function oe(e) {
		if (!B(l) || !B(c)) return;
		let t = document.getElementById("pw-item-" + B(l).id)?.querySelector("button");
		t && (B(c).close(), ne(t, B(l), {
			priority: e.priority,
			urgent: e.urgent
		}, e.label));
	}
	function se(e) {
		let n = e.status;
		if (n === "已完成") {
			let n = e.statusBeforeCompletion ?? "待办";
			t.update(e.id, {
				status: n,
				statusBeforeCompletion: void 0
			}), F(d, `${e.title}已恢复为「${n}」`);
		} else t.update(e.id, {
			status: "已完成",
			statusBeforeCompletion: n
		}), F(d, `${e.title}已完成`);
	}
	var O = Zh(), ce = Cn(O), le = L(ce, !0), ue = R(ce, 2), de = I(ue), fe = I(de);
	K(fe, 21, () => r, (e) => e.id, (e, t) => {
		var n = yh(), r = I(n);
		Za(r, () => B(t).icon, (e, t) => {
			t(e, {
				size: 19,
				"aria-hidden": "true"
			});
		});
		var i = R(r, 1, !0);
		j(n), z(() => {
			q(n, "id", "pw-view-" + B(t).id), q(n, "aria-controls", "pw-panel-" + B(t).id), q(n, "aria-selected", B(a) === B(t).id), q(n, "tabindex", B(a) === B(t).id ? 0 : -1), W(i, B(t).label);
		}), V("click", n, () => F(a, B(t).id, !0)), V("keydown", n, E), U(e, n);
	}), j(fe);
	var pe = R(fe, 2);
	_m(I(pe), {
		size: 18,
		"aria-hidden": "true"
	}), M(), j(pe);
	var me = R(pe, 2);
	Ws(I(me), {
		size: 18,
		"aria-hidden": "true"
	}), M(), j(me);
	var he = R(me, 2);
	Xa(I(he), () => t.toolbar ?? f, () => B(a) === "matrix"), j(he), j(de);
	var ge = R(de, 2), _e = (e) => {
		var n = va();
		Xa(Cn(n), () => t.searchResults), U(e, n);
	};
	G(ge, (e) => {
		t.searchResults && e(_e);
	});
	var ve = R(ge, 2), ye = I(ve), k = (e) => {
		var n = Ah(), r = I(n), i = R(I(r), 2), a = I(i), s = I(a);
		Fp(I(s), {
			size: 16,
			"aria-hidden": "true"
		}), M(), j(s);
		var c = R(s, 2);
		Vp(I(c), {
			size: 16,
			"aria-hidden": "true"
		}), M(), j(c), j(a);
		var l = R(a, 2);
		dc(I(l), {
			size: 16,
			"aria-hidden": "true"
		}), M(), j(l), j(i), j(r);
		var u = R(r, 2);
		K(u, 21, () => B(h), (e) => e.id, (e, t) => {
			var n = xh();
			let r;
			var i = I(n);
			Za(I(i), () => B(t).icon, (e, t) => {
				t(e, {
					size: 24,
					"aria-hidden": "true"
				});
			}), j(i);
			var a = R(i, 2), o = I(a), s = L(o, !0), c = R(o, 2), l = L(c, !0), u = R(c, 2), d = (e) => {
				var t = bh(), n = L(t);
				z(() => W(n, `近 7 天完成 ${B(g) ?? ""} 项`)), U(e, t);
			};
			G(u, (e) => {
				B(t).id === "done" && e(d);
			}), j(a), j(n), z(() => {
				r = no(n, "", r, { "--kb-tone": B(t).tone }), W(s, B(t).label), W(l, B(t).items.length);
			}), U(e, n);
		}), j(u);
		var d = R(u, 2), f = I(d), p = I(f), m = I(p), C = I(m);
		C.value = C.__value = "", K(R(C), 16, () => em, (e) => e, (e, t) => {
			var n = Sh(), r = L(n, !0), i = {};
			z(() => {
				W(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), U(e, n);
		}), j(m), so(m), j(p);
		var w = R(p, 2), E = I(w), ne = I(E);
		ne.value = ne.__value = "";
		var re = R(ne);
		re.value = re.__value = "高";
		var ie = R(re);
		ie.value = ie.__value = "普通", j(E), so(E), j(w);
		var D = R(w, 2), ae = I(D);
		Ws(ae, {
			size: 15,
			"aria-hidden": "true"
		});
		var oe = R(ae, 2);
		bo(oe);
		var se = R(oe, 2);
		bo(se), j(D), j(f);
		var O = R(f, 2), ce = I(O), le = I(ce);
		lh(le, {
			size: 15,
			"aria-hidden": "true"
		});
		var ue = R(le), de = I(ue);
		de.value = de.__value = "due";
		var fe = R(de);
		fe.value = fe.__value = "priority";
		var pe = R(fe);
		pe.value = pe.__value = "created", j(ue), so(ue), j(ce);
		var me = R(ce, 2);
		Wp(I(me), {
			size: 16,
			"aria-hidden": "true"
		}), j(me), j(O), j(d);
		var he = R(d, 2);
		K(he, 21, () => B(T), (e) => e.id, (e, n) => {
			let r = /* @__PURE__ */ N(() => B(n).id === "done" ? 3 : 5), i = /* @__PURE__ */ N(() => _[B(n).id] ? B(n).filtered : B(n).filtered.slice(0, B(r)));
			var a = kh();
			let s;
			var c = I(a), l = I(c);
			Za(I(l), () => B(n).icon, (e, t) => {
				t(e, {
					size: 20,
					"aria-hidden": "true"
				});
			}), j(l);
			var u = R(l), d = L(u, !0), f = L(R(u), !0);
			j(c);
			var p = R(c, 2);
			K(p, 21, () => B(i), (e) => e.id, (e, t) => {
				var r = Th(), i = I(r), a = (e) => {
					var t = Ch();
					Zm(I(t), {
						size: 18,
						"aria-hidden": "true"
					}), j(t), U(e, t);
				};
				G(i, (e) => {
					B(n).id === "done" && e(a);
				});
				var s = R(i, 2), c = I(s);
				let l;
				var u = L(c, !0), d = R(c, 2), f = I(d);
				let p;
				var m = I(f);
				Ws(m, {
					size: 13,
					"aria-hidden": "true"
				});
				var h = R(m, 1, !0);
				j(f);
				var g = R(f);
				ym(I(g), {}), j(g), j(d), j(s);
				var _ = R(s, 2), v = (e) => {
					var n = wh();
					let r;
					var i = L(n, !0);
					z((e, t) => {
						r = no(n, "", r, { "--pill-tone": e }), W(i, t);
					}, [() => te(B(t)), () => ee(B(t))]), U(e, n);
				};
				G(_, (e) => {
					B(n).id !== "done" && e(v);
				}), j(r), z((e) => {
					q(r, "id", "pw-item-" + B(t).id), l = eo(c, 1, "", null, l, { "kb-done": B(n).id === "done" }), W(u, B(t).title), p = eo(f, 1, "kb-card-date", null, p, { "kb-overdue": B(n).id === "overdue" }), W(h, e);
				}, [() => B(t).dueDate ? o.format(/* @__PURE__ */ new Date(B(t).dueDate + "T12:00")) : "无截止"]), U(e, r);
			}, (e) => {
				U(e, Eh());
			}), j(p);
			var m = R(p, 2), h = (e) => {
				var t = Dh(), r = I(t);
				eh(R(r), {
					size: 14,
					"aria-hidden": "true"
				}), j(t), z(() => {
					q(t, "aria-controls", "kb-cards-" + B(n).id), q(t, "aria-expanded", !!_[B(n).id]), W(r, `${_[B(n).id] ? "收起" : `查看全部 ${B(n).filtered.length} 项`} `);
				}), V("click", t, () => _[B(n).id] = !_[B(n).id]), U(e, t);
			};
			G(m, (e) => {
				B(n).filtered.length > B(r) && e(h);
			});
			var g = R(m, 2), v = (e) => {
				let r = /* @__PURE__ */ N(() => B(n).createStatus);
				var i = Oh();
				dc(I(i), {
					size: 14,
					"aria-hidden": "true"
				}), M(), j(i), z(() => q(i, "aria-label", "添加" + B(r) + "任务")), V("click", i, ({ currentTarget: e }) => t.createTask({
					priority: "普通",
					urgent: !1
				}, e, B(r))), U(e, i);
			};
			G(g, (e) => {
				B(n).createStatus && e(v);
			}), j(a), z(() => {
				q(a, "aria-labelledby", "kb-title-" + B(n).id), s = no(a, "", s, { "--kb-tone": B(n).tone }), q(u, "id", "kb-title-" + B(n).id), W(d, B(n).label), W(f, B(n).filtered.length), q(p, "id", "kb-cards-" + B(n).id);
			}), U(e, a);
		}), j(he), j(n), V("click", l, (e) => t.createTask({
			priority: "普通",
			urgent: !1
		}, e.currentTarget)), co(m, () => B(v), (e) => F(v, e)), co(E, () => B(y), (e) => F(y, e)), Oo(oe, () => B(b), (e) => F(b, e)), Oo(se, () => B(x), (e) => F(x, e)), co(ue, () => B(S), (e) => F(S, e)), V("click", me, () => {
			F(v, ""), F(y, ""), F(b, ""), F(x, ""), F(S, "due");
		}), U(e, n);
	};
	G(ye, (e) => {
		B(a) === "status" && !t.searchResults && e(k);
	}), j(ve);
	var be = R(ve, 2);
	let A;
	var xe = I(be), Se = (e) => {
		var r = Xh(), a = Cn(r), f = R(I(a), 4);
		K(f, 21, () => i, (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ N(() => t.tasks.filter((e) => re(e, B(r))));
			var a = Vh(), c = I(a), l = I(c), u = I(l);
			Za(u, () => B(r).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var d = R(u, 2), f = L(d, !0), p = L(R(d, 2), !0);
			j(l);
			var m = R(l, 2), h = L(m, !0), g = R(m, 2);
			vh(I(g), { get quadrant() {
				return B(r).id;
			} }), j(g);
			var _ = R(g, 2), v = (e) => {
				var t = jh(), n = L(t);
				z(() => W(n, `${B(i).length ?? ""} 项`)), U(e, t);
			};
			G(_, (e) => {
				B(s) && e(v);
			}), j(c);
			var y = R(c, 2), b = (e) => {
				var a = zh(), s = Cn(a);
				K(s, 21, () => B(i), (e) => e.id, (e, n) => {
					let i = /* @__PURE__ */ N(() => t.projects.find((e) => e.id === B(n).project));
					var a = Fh();
					let s;
					var c = I(a), l = I(c);
					bo(l), j(c);
					var u = R(c, 2), d = I(u), f = L(d, !0), p = R(d, 2), m = (e) => {
						var t = Mh(), r = L(t, !0);
						z(() => W(r, B(n).tags?.[0] ?? B(i)?.name)), U(e, t);
					};
					G(p, (e) => {
						(B(n).tags?.length || B(i)) && e(m);
					});
					var h = R(p, 2), g = I(h);
					Ws(g, {
						size: 16,
						"aria-hidden": "true"
					});
					var _ = R(g, 2), v = (e) => {
						var t = Nh(), r = R(Cn(t), 2), i = L(r);
						z((e) => {
							q(r, "datetime", B(n).dueTime ? `${B(n).dueDate}T${B(n).dueTime}` : B(n).dueDate), q(r, "title", B(n).dueDate), W(i, `${e ?? ""}${B(n).dueTime ? ` ${B(n).dueTime}` : ""}`);
						}, [() => o.format(/* @__PURE__ */ new Date(B(n).dueDate + "T12:00"))]), U(e, t);
					}, y = (e) => {
						U(e, Ph());
					};
					G(_, (e) => {
						B(n).dueDate ? e(v) : e(y, -1);
					}), j(h), Ep(R(h, 2), {
						size: 16,
						"aria-hidden": "true"
					}), j(u), j(a), z(() => {
						q(a, "id", "pw-item-" + B(n).id), s = eo(a, 1, "", null, s, { completed: B(n).status === "已完成" }), So(l, B(n).status === "已完成"), q(l, "aria-label", (B(n).status === "已完成" ? "取消完成 " : "完成 ") + B(n).title), q(u, "aria-label", "查看任务 " + B(n).title), q(u, "aria-describedby", "pw-due-" + B(n).id), W(f, B(n).title), q(h, "id", "pw-due-" + B(n).id);
					}), V("change", l, () => se(B(n))), V("click", u, ({ currentTarget: e }) => ae(B(n), B(r), e)), U(e, a);
				}, (e) => {
					var t = Rh(), i = I(t), a = (e) => {
						vh(e, { get quadrant() {
							return B(r).id;
						} });
					}, o = (e) => {
						n(e, {
							size: 34,
							"aria-hidden": "true"
						});
					};
					G(i, (e) => {
						B(r).id === "urgent" ? e(a) : e(o, -1);
					});
					var s = R(i, 4), c = (e) => {
						U(e, Ih());
					};
					G(s, (e) => {
						B(r).id === "first" && e(c);
					});
					var l = R(s, 2), u = (e) => {
						U(e, Lh());
					};
					G(l, (e) => {
						B(r).id === "urgent" && e(u);
					}), j(t), U(e, t);
				}), j(s);
				var c = R(s, 2), l = I(c);
				dc(I(l), {
					size: 16,
					"aria-hidden": "true"
				}), M(), j(l), j(c), z(() => {
					q(s, "id", "pw-quadrant-tasks-" + B(r).id), q(l, "aria-label", "添加任务到" + B(r).title);
				}), V("click", l, ({ currentTarget: e }) => t.createTask(B(r), e)), U(e, a);
			}, x = (e) => {
				var t = Bh(), n = I(t), a = L(n), o = R(n, 2);
				eh(R(I(o)), {
					size: 14,
					"aria-hidden": "true"
				}), j(o), j(t), z(() => {
					W(a, `${B(i).length ?? ""} 项任务`), q(o, "id", "pw-view-all-" + B(r).id), q(o, "aria-label", "查看全部" + B(r).title + "的任务");
				}), V("click", o, () => ie(B(r).id)), U(e, t);
			};
			G(y, (e) => {
				B(s) ? e(b) : e(x, -1);
			}), j(a), z(() => {
				q(a, "data-quadrant", B(r).id), q(a, "aria-labelledby", "pw-quadrant-" + B(r).id), q(d, "id", "pw-quadrant-" + B(r).id), W(f, B(r).title), W(p, B(r).label), W(h, B(r).detail);
			}), U(e, a);
		}), j(f), j(a);
		var p = R(a, 2), m = (e) => {
			var t = Hh(), n = I(t);
			Rp(I(n), {
				size: 17,
				"aria-hidden": "true"
			}), M(), j(n);
			var r = R(n, 2);
			qs(I(r), {
				size: 15,
				"aria-hidden": "true"
			}), M(), j(r), j(t), V("click", r, D), U(e, t);
		};
		G(p, (e) => {
			B(s) && e(m);
		});
		var h = R(p, 2), g = I(h), _ = (e) => {
			var n = Yh(), r = I(n), a = L(r, !0), o = R(r, 2), s = L(o), f = R(o, 2), p = (e) => {
				var t = Uh(), n = L(t, !0);
				z(() => W(n, B(l).description)), U(e, t);
			};
			G(f, (e) => {
				B(l).description && e(p);
			});
			var m = R(f, 2), h = (e) => {
				var t = Gh();
				K(t, 20, () => B(l).tags, (e) => e, (e, t) => {
					var n = Wh(), r = L(n, !0);
					z(() => W(r, t)), U(e, n);
				}), j(t), U(e, t);
			};
			G(m, (e) => {
				B(l).tags?.length && e(h);
			});
			var g = R(m, 2), _ = (e) => {
				var n = qh();
				K(R(I(n), 2), 17, () => B(l).subtasks, La, (e, n, r) => {
					var i = Kh(), a = I(i);
					bo(a);
					var o = R(a, 1, !0);
					j(i), z(() => {
						So(a, B(n).completed), W(o, B(n).title);
					}), V("change", a, ({ currentTarget: e }) => {
						if (!B(l)?.subtasks) return;
						let n = e.checked;
						t.update(B(l).id, { subtasks: B(l).subtasks.map((e, t) => t === r ? {
							...e,
							completed: n
						} : e) });
					}), U(e, i);
				}), j(n), U(e, n);
			};
			G(g, (e) => {
				B(l).subtasks?.length && e(_);
			});
			var v = R(g, 2), y = R(I(v));
			bo(y), j(v);
			var b = R(v, 2);
			K(R(I(b), 2), 17, () => i, (e) => e.id, (e, t) => {
				var n = va(), r = Cn(n), i = (e) => {
					var n = Jh(), r = L(n, !0);
					z(() => W(r, B(t).label)), V("click", n, () => oe(B(t))), U(e, n);
				};
				G(r, (e) => {
					B(t).id !== B(u).id && e(i);
				}), U(e, n);
			}), j(b);
			var x = R(b, 2);
			j(n), z((e) => {
				W(a, B(l).title), W(s, `${e ?? ""} · ${B(l).status ?? ""}`), xo(y, B(l).dueDate ?? "");
			}, [() => t.projects.find((e) => e.id === B(l)?.project)?.name ?? "无关联项目"]), V("change", y, ({ currentTarget: e }) => {
				B(l) && (t.update(B(l).id, {
					dueDate: e.value || null,
					...!e.value && { dueTime: void 0 }
				}), F(d, `${B(l).title}的截止日期已更新`));
			}), V("click", x, () => B(c)?.close()), U(e, n);
		};
		G(g, (e) => {
			B(l) && B(u) && e(_);
		}), j(h), No(h, (e) => F(c, e), () => B(c)), U(e, r);
	};
	G(xe, (e) => {
		B(a) === "matrix" && !t.searchResults && e(Se);
	}), j(be), j(ue), z(() => {
		W(le, B(d)), q(ve, "hidden", B(a) !== "status" || !!t.searchResults), q(be, "hidden", B(a) !== "matrix" || !!t.searchResults), A = eo(be, 1, "", null, A, { expanded: B(s) !== void 0 });
	}), U(e, O), tt();
}
aa([
	"click",
	"keydown",
	"change"
]);
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/reactivity/set.js
var $h = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], eg = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], tg = !1, ng = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ P(0);
	#n = /* @__PURE__ */ P(0);
	#r = ri || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		tg || this.#a();
	}
	#i(e) {
		return ri === this.#r ? /* @__PURE__ */ P(e) : Qt(e);
	}
	#a() {
		tg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of $h) t[e] = function(...t) {
			return B(this.#t), n[e].apply(this, t);
		};
		for (let r of eg) t[r] = function(...t) {
			B(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return B(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return B(r), t;
	}
	add(e) {
		return en(this.#t), super.has(e) || (super.add(e), tn(this.#n, super.size), cn(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		en(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), tn(n, !1)), r && (tn(this.#n, super.size), cn(this.#t)), r;
	}
	clear() {
		if (en(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) tn(t, !1);
			e.clear(), tn(this.#n, 0), cn(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return B(this.#t), super.values();
	}
	entries() {
		return B(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return B(this.#n);
	}
}, rg = {
	name: "circle-play",
	size: 24,
	node: [["path", { d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]],
	aliases: ["play-circle"]
};
rg.node;
var ig = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ag(e, t) {
	let n = /* @__PURE__ */ J(t, ig);
	Jo(e, Y(() => n, { get icon() {
		return rg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var og = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
og.node;
var sg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function cg(e, t) {
	let n = /* @__PURE__ */ J(t, sg);
	Jo(e, Y(() => n, { get icon() {
		return og;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/pencil.svelte
var lg = {
	name: "pencil",
	size: 24,
	node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]
};
lg.node;
var ug = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dg(e, t) {
	let n = /* @__PURE__ */ J(t, ug);
	Jo(e, Y(() => n, { get icon() {
		return lg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var fg = {
	name: "chevron-left",
	size: 24,
	node: [["path", { d: "m15 18-6-6 6-6" }]]
};
fg.node;
var pg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function mg(e, t) {
	let n = /* @__PURE__ */ J(t, pg);
	Jo(e, Y(() => n, { get icon() {
		return fg;
	} }));
}
// src/TaskList.svelte
var hg = /* @__PURE__ */ H("<time> </time>"), gg = /* @__PURE__ */ H("<span>未设日期</span>"), _g = /* @__PURE__ */ H("<button class=\"tl-row-quick\" type=\"button\"><!></button>"), vg = /* @__PURE__ */ H("<!> <button class=\"tl-row-quick\" type=\"button\"><!></button>", 1), yg = /* @__PURE__ */ H("<button type=\"button\"> </button>"), bg = /* @__PURE__ */ H("<li class=\"tl-row\" tabindex=\"-1\"><label class=\"tl-row-select\"><input type=\"checkbox\"/></label> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\">编辑任务</button> <!></div></div></li>"), xg = /* @__PURE__ */ H("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), Sg = /* @__PURE__ */ H("<button type=\"button\"><!><span> </span><span> </span></button>"), Cg = /* @__PURE__ */ H("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), wg = /* @__PURE__ */ H("<option> </option>"), Tg = /* @__PURE__ */ H("<button class=\"tl-scope\" type=\"button\" aria-label=\"清除工作台筛选\"> </button>"), Eg = /* @__PURE__ */ H("<button class=\"tl-scope\" type=\"button\" aria-label=\"清除项目筛选\"> </button>"), Dg = /* @__PURE__ */ H("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), Og = /* @__PURE__ */ H("<div class=\"tl-empty\"><!><p>没有符合条件的任务</p><button type=\"button\">清除筛选</button></div>"), kg = /* @__PURE__ */ H("<section class=\"tl-panel\" aria-labelledby=\"tl-heading\"><!> <div class=\"tl-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\">任务清单</h1><p>管理所有任务，按优先级高效处理</p></div> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!>添加任务</button> <button type=\"button\" class=\"tl-add-more\" aria-label=\"按优先级添加任务\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary>筛选与分类 <!></summary> <div class=\"tl-filter-content\"><fieldset><legend>优先级</legend> <!></fieldset> <fieldset><legend>状态</legend> <!> <!></fieldset> <fieldset><legend>截止时间</legend> <!></fieldset> <details class=\"tl-more\"><summary>更多筛选 <!></summary> <label>任务状态<select><option>全部状态</option><option>待处理</option><!></select></label> <label>关联项目<select><option>全部项目</option><!></select></label> <label>标签<select><option>全部标签</option><!></select></label> <button type=\"button\">清除筛选</button></details></div></details> <section class=\"tl-workspace\" aria-label=\"任务列表\"><div class=\"tl-tools\"><!> <!> <label><input id=\"pw-task-select-page\" type=\"checkbox\"/>全选</label> <select aria-label=\"批量操作\"><option>批量操作</option><!></select> <select aria-label=\"排序\"><option>排序</option><option>截止时间</option><option>任务名称</option><option>最近添加</option></select> <select aria-label=\"分组\"><option>分组</option><option>按状态</option><option>不分组</option></select> <div class=\"tl-layout\" role=\"group\" aria-label=\"显示方式\"><button type=\"button\"><!>列表</button> <button type=\"button\"><!>卡片</button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\" aria-label=\"上一页\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\" aria-label=\"下一页\"><!></button> <select aria-label=\"每页任务数\"></select></div></footer></section></div></section>");
function Ag(e, t) {
	et(t, !0);
	let n = (e, n = f) => {
		let i = /* @__PURE__ */ N(() => r[se(n())]);
		var a = bg(), o = I(a), s = I(o);
		bo(s), j(o);
		var c = R(o, 2), l = L(c, !0), u = R(c, 2), d = L(u, !0), p = R(u, 2);
		let m;
		var h = I(p);
		Ws(h, {
			size: 19,
			"aria-hidden": "true"
		});
		var g = R(h, 2), _ = (e) => {
			var r = hg(), i = L(r, !0);
			z((e) => {
				q(r, "datetime", n().dueTime ? `${n().dueDate}T${n().dueTime}` : n().dueDate), W(i, e);
			}, [() => jm(n().dueDate, n().dueTime, t.today)]), U(e, r);
		}, v = (e) => {
			U(e, gg());
		};
		G(g, (e) => {
			n().dueDate ? e(_) : e(v, -1);
		}), j(p);
		var y = R(p, 2);
		ym(I(y), {}), j(y);
		var b = R(y, 2);
		let x;
		var S = L(b, !0), C = R(b, 2), w = I(C), te = (e) => {
			var r = vg(), i = Cn(r), a = (e) => {
				var t = _g();
				ag(I(t), {
					size: 19,
					"aria-hidden": "true"
				}), j(t), z(() => q(t, "aria-label", "开始 " + n().title)), V("click", t, () => he(n())), U(e, t);
			};
			G(i, (e) => {
				n().status === "待办" && e(a);
			});
			var o = R(i, 2);
			dg(I(o), {
				size: 19,
				"aria-hidden": "true"
			}), j(o), z(() => q(o, "aria-label", "编辑 " + n().title)), V("click", o, ({ currentTarget: e }) => t.editTask(n(), e)), U(e, r);
		};
		G(w, (e) => {
			B(i).id === "first" && e(te);
		});
		var E = R(w, 2);
		Ep(I(E), {
			size: 20,
			"aria-hidden": "true"
		}), j(E);
		var ne = R(E, 2), re = I(ne);
		K(R(re, 2), 16, () => em.filter((e) => e !== n().status), (e) => e, (e, t) => {
			var r = yg(), i = L(r);
			z(() => W(i, `设为${t ?? ""}`)), V("click", r, ({ currentTarget: e }) => {
				e.parentElement && ge(n(), t, e.parentElement);
			}), U(e, r);
		}), j(ne), j(C), j(a), z((e) => {
			q(a, "id", "pw-item-" + n().id), q(a, "data-tone", B(i).id), So(s, e), q(s, "aria-label", "选择 " + n().title), q(c, "title", B(i).title), W(l, B(i).rank), W(d, n().title), m = eo(p, 1, "tl-date", null, m, { today: n().dueDate === t.today }), q(y, "title", t.owner), q(y, "aria-label", t.owner), x = eo(b, 1, "tl-tag", null, x, { empty: !n().tags?.length && !B(ee)[n().project] }), W(S, n().tags?.[0] ?? B(ee)[n().project]), q(E, "aria-label", "更多操作 " + n().title), q(E, "popovertarget", "tl-actions-" + n().id), q(ne, "id", "tl-actions-" + n().id);
		}, [() => T.has(n().id)]), V("change", s, ({ currentTarget: e }) => {
			e.checked ? T.add(n().id) : T.delete(n().id);
		}), V("click", u, ({ currentTarget: e }) => t.editTask(n(), e)), V("click", re, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let r = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(n().id)}"]`);
			r && t.editTask(n(), r);
		}), U(e, a);
	}, r = [
		{
			id: "first",
			title: "重要 · 紧急",
			rank: "高",
			icon: qp
		},
		{
			id: "plan",
			title: "重要 · 不紧急",
			rank: "高",
			icon: Ws
		},
		{
			id: "urgent",
			title: "不重要 · 紧急",
			rank: "中",
			icon: $s
		},
		{
			id: "later",
			title: "不重要 · 不紧急",
			rank: "低",
			icon: cg
		}
	], i = [
		{
			value: "",
			title: "全部",
			icon: Zm
		},
		{
			value: "待办",
			title: "未开始",
			icon: Zm
		},
		{
			value: "进行中",
			title: "进行中",
			icon: ag
		},
		{
			value: "已完成",
			title: "已完成",
			icon: Zm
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
	], o = Ro(t, "filter", 15), s = Ro(t, "scope", 15, ""), c = Ro(t, "project", 15, ""), l = Ro(t, "heading", 15), u = /* @__PURE__ */ P(""), d = /* @__PURE__ */ P(""), p = /* @__PURE__ */ P(""), m = /* @__PURE__ */ P(""), h = /* @__PURE__ */ P("default"), g = /* @__PURE__ */ P("priority"), _ = /* @__PURE__ */ P("rows"), v = /* @__PURE__ */ P(20), y = /* @__PURE__ */ P(1), b = /* @__PURE__ */ P(""), x, S, C, w = matchMedia("(min-width: 40rem)").matches, T = new ng(), ee = /* @__PURE__ */ N(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), te = /* @__PURE__ */ N(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), E = /* @__PURE__ */ N(() => Om(t.today)), ne = /* @__PURE__ */ N(() => {
		let e = B(u).trim().toLowerCase(), n = t.tasks.filter((n) => Dm(n, s(), t.today) && (!B(d) || km(n) === B(d)) && O(n, o()) && ce(n, B(p)) && (!c() || n.project === c()) && (!B(m) || n.tags?.includes(B(m))) && (!e || [
			n.title,
			n.description,
			B(ee)[n.project],
			...n.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return B(h) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), B(h) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, "zh-CN")), B(h) === "newest" && n.reverse(), B(g) === "priority" && n.sort((e, t) => se(e) - se(t)), B(g) === "status" && n.sort((e, t) => em.indexOf(e.status) - em.indexOf(t.status)), n;
	}), re = /* @__PURE__ */ N(() => Math.max(1, Math.ceil(B(ne).length / B(v)))), ie = /* @__PURE__ */ N(() => Math.min(B(y), B(re))), D = /* @__PURE__ */ N(() => B(ne).slice((B(ie) - 1) * B(v), B(ie) * B(v))), ae = /* @__PURE__ */ N(() => B(g) === "none" ? [{
		id: "all",
		title: "全部任务",
		icon: Vp,
		tasks: B(D)
	}] : B(g) === "status" ? em.map((e) => ({
		id: e,
		title: e,
		icon: Zm,
		tasks: B(D).filter((t) => t.status === e)
	})) : r.map((e) => ({
		...e,
		tasks: B(D).filter((t) => km(t) === e.id)
	}))), oe = /* @__PURE__ */ N(() => B(D).filter((e) => T.has(e.id)).length);
	function se(e) {
		return r.findIndex((t) => t.id === km(e));
	}
	function O(e, t) {
		return t === "pending" ? e.status !== "已完成" : !t || e.status === t;
	}
	function ce(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= B(E).monday && e.dueDate <= B(E).sunday : e.dueDate.startsWith(B(E).month + "-") : !1 : !0;
	}
	function le() {
		F(y, 1), T.clear(), F(b, "");
	}
	function ue() {
		o(F(d, F(p, c(F(m, F(u, s(""), !0), !0)), !0), !0)), le();
	}
	function de(e) {
		F(y, e, !0), C.scrollTop = 0;
	}
	async function fe(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		B(ne).includes(n) || ue(), await Li();
		let r = B(ne).indexOf(n);
		r < 0 || (F(y, Math.floor(r / B(v)) + 1), await Li(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function pe(e) {
		for (let t of B(D)) e ? T.add(t.id) : T.delete(t.id);
	}
	function me(e) {
		let n = em.find((t) => t === e.currentTarget.value);
		if (!n) return;
		let r = [...T];
		T.clear();
		for (let e of r) t.setStatus(e, n);
		F(b, `已将 ${r.length} 项任务设为${n}`), e.currentTarget.value = "", document.getElementById("pw-task-select-page")?.focus();
	}
	async function he(e) {
		t.setStatus(e.id, "进行中"), await Li(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? l())?.focus();
	}
	async function ge(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Li(), (document.getElementById(`pw-item-${e.id}`) ?? l())?.focus();
	}
	var _e = { reveal: fe }, ve = kg(), ye = I(ve);
	Em(ye, {
		get tasks() {
			return t.tasks;
		},
		get today() {
			return t.today;
		},
		get remindersEnabled() {
			return t.remindersEnabled;
		},
		searchChanged: le,
		reveal: fe,
		get query() {
			return B(u);
		},
		set query(e) {
			F(u, e, !0);
		}
	});
	var k = R(ye, 2), be = I(k);
	No(I(be), (e) => l(e), () => l()), M(), j(be);
	var A = R(be, 2), xe = I(A);
	dc(I(xe), {
		size: 20,
		"aria-hidden": "true"
	}), M(), j(xe);
	var Se = R(xe, 2);
	_p(I(Se), {
		size: 18,
		"aria-hidden": "true"
	}), j(Se), No(Se, (e) => S = e, () => S);
	var Ce = R(Se, 2);
	K(Ce, 21, () => r, (e) => e.id, (e, n) => {
		var r = yg(), i = L(r, !0);
		z(() => W(i, B(n).title)), V("click", r, () => {
			x.hidePopover(), t.createTask(S, {
				priority: B(n).rank === "高" ? "高" : "普通",
				urgent: B(n).id === "first" || B(n).id === "urgent"
			});
		}), U(e, r);
	}), j(Ce), No(Ce, (e) => x = e, () => x), j(A), j(k);
	var we = R(k, 2), Te = I(we), Ee = I(Te);
	_p(R(I(Ee)), {
		size: 16,
		"aria-hidden": "true"
	}), j(Ee);
	var De = R(Ee, 2), Oe = I(De);
	K(R(I(Oe), 2), 17, () => r, (e) => e.id, (e, n) => {
		var r = xg(), i = R(I(r)), a = L(i, !0), o = L(R(i), !0);
		j(r), z((e) => {
			q(r, "data-tone", B(n).id), q(r, "aria-pressed", B(d) === B(n).id), W(a, B(n).title), W(o, e);
		}, [() => t.tasks.filter((e) => km(e) === B(n).id).length]), V("click", r, () => {
			F(d, B(d) === B(n).id ? "" : B(n).id, !0), le();
		}), U(e, r);
	}), j(Oe);
	var ke = R(Oe, 2), Ae = R(I(ke), 2);
	K(Ae, 17, () => i, (e) => e.value, (e, n) => {
		var r = Sg(), i = I(r);
		Za(i, () => B(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = R(i), s = L(a, !0), c = L(R(a), !0);
		j(r), z((e) => {
			q(r, "aria-pressed", o() === B(n).value), W(s, B(n).title), W(c, e);
		}, [() => t.tasks.filter((e) => O(e, B(n).value)).length]), V("click", r, () => {
			o(B(n).value), le();
		}), U(e, r);
	});
	var je = R(Ae, 2), Me = (e) => {
		var n = Cg(), r = I(n);
		Zm(r, {
			size: 17,
			"aria-hidden": "true"
		});
		var i = R(r), a = L(i, !0), s = L(R(i), !0);
		j(n), z((e) => {
			W(a, o() === "pending" ? "待处理" : o()), W(s, e);
		}, [() => t.tasks.filter((e) => O(e, o())).length]), V("click", n, () => {
			o(""), le();
		}), U(e, n);
	};
	G(je, (e) => {
		(o() === "pending" || o() === "待验收") && e(Me);
	}), j(ke);
	var Ne = R(ke, 2);
	K(R(I(Ne), 2), 17, () => a, (e) => e.value, (e, n) => {
		var r = Sg(), i = I(r);
		Ws(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = R(i), o = L(a, !0), s = L(R(a), !0);
		j(r), z((e) => {
			q(r, "aria-pressed", B(p) === B(n).value), W(o, B(n).title), W(s, e);
		}, [() => B(n).value ? t.tasks.filter((e) => ce(e, B(n).value)).length : ""]), V("click", r, () => {
			F(p, B(n).value, !0), le();
		}), U(e, r);
	}), j(Ne);
	var Pe = R(Ne, 2), Fe = I(Pe);
	_p(R(I(Fe)), {
		size: 15,
		"aria-hidden": "true"
	}), j(Fe);
	var Ie = R(Fe, 2), Le = R(I(Ie)), Re = I(Le);
	Re.value = Re.__value = "";
	var ze = R(Re);
	ze.value = ze.__value = "pending", K(R(ze), 16, () => em, (e) => e, (e, t) => {
		var n = wg(), r = L(n, !0), i = {};
		z(() => {
			W(r, t), i !== (i = t) && (n.__value = i);
		}), U(e, n);
	}), j(Le), so(Le), j(Ie);
	var Be = R(Ie, 2), Ve = R(I(Be)), He = I(Ve);
	He.value = He.__value = "", K(R(He), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = wg(), r = L(n, !0), i = {};
		z(() => {
			W(r, B(t).name), i !== (i = B(t).id) && (n.value = (n.__value = i) ?? "");
		}), U(e, n);
	}), j(Ve), so(Ve), j(Be);
	var Ue = R(Be, 2), We = R(I(Ue)), Ge = I(We);
	Ge.value = Ge.__value = "", K(R(Ge), 16, () => B(te), (e) => e, (e, t) => {
		var n = wg(), r = L(n, !0), i = {};
		z(() => {
			W(r, t), i !== (i = t) && (n.__value = i);
		}), U(e, n);
	}), j(We), so(We), j(Ue);
	var Ke = R(Ue, 2);
	j(Pe), j(De), j(Te);
	var qe = R(Te, 2), Je = I(qe), Ye = I(Je), Xe = (e) => {
		var t = Tg(), n = L(t);
		z(() => W(n, `${s() === "due" ? "今日到期" : s() === "urgent" ? "紧急待办" : "今日完成"} ×`)), V("click", t, () => {
			s(""), le();
		}), U(e, t);
	};
	G(Ye, (e) => {
		s() && e(Xe);
	});
	var Ze = R(Ye, 2), Qe = (e) => {
		var t = Eg(), n = L(t);
		z(() => W(n, `${B(ee)[c()] ?? "未知项目" ?? ""} ×`)), V("click", t, () => {
			c(""), le();
		}), U(e, t);
	};
	G(Ze, (e) => {
		c() && e(Qe);
	});
	var $e = R(Ze, 2), nt = I($e);
	bo(nt), M(), j($e);
	var rt = R($e, 2), it = I(rt);
	it.value = it.__value = "", K(R(it), 16, () => em, (e) => e, (e, t) => {
		var n = wg(), r = L(n), i = {};
		z(() => {
			W(r, `设为${t ?? ""}`), i !== (i = t) && (n.value = (n.__value = i) ?? "");
		}), U(e, n);
	}), j(rt);
	var at = R(rt, 2), ot = I(at);
	ot.value = ot.__value = "default";
	var st = R(ot);
	st.value = st.__value = "deadline";
	var ct = R(st);
	ct.value = ct.__value = "name";
	var lt = R(ct);
	lt.value = lt.__value = "newest", j(at), so(at);
	var ut = R(at, 2), dt = I(ut);
	dt.value = dt.__value = "priority";
	var ft = R(dt);
	ft.value = ft.__value = "status";
	var pt = R(ft);
	pt.value = pt.__value = "none", j(ut), so(ut);
	var mt = R(ut, 2), ht = I(mt);
	Vp(I(ht), {
		size: 19,
		"aria-hidden": "true"
	}), M(), j(ht);
	var gt = R(ht, 2);
	Fp(I(gt), {
		size: 17,
		"aria-hidden": "true"
	}), M(), j(gt), j(mt), j(Je);
	var _t = R(Je, 2);
	let vt;
	K(_t, 21, () => B(ae).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = Dg(), i = I(r), a = I(i);
		Za(a, () => B(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var o = R(a), s = L(o, !0), c = L(R(o));
		j(i);
		var l = R(i, 2);
		K(l, 21, () => B(t).tasks, (e) => e.id, (e, t) => {
			n(e, () => B(t));
		}), j(l), j(r), z(() => {
			q(r, "data-tone", B(t).id), q(r, "aria-labelledby", "tl-group-" + B(t).id), q(o, "id", "tl-group-" + B(t).id), W(s, B(t).title), W(c, `（${B(t).tasks.length ?? ""} 项）`);
		}), U(e, r);
	}, (e) => {
		var t = Og(), n = I(t);
		Vp(n, {
			size: 28,
			"aria-hidden": "true"
		});
		var r = R(n, 2);
		j(t), V("click", r, ue), U(e, t);
	}), j(_t), No(_t, (e) => C = e, () => C);
	var yt = R(_t, 2), bt = I(yt), xt = L(bt, !0), St = R(bt, 2), Ct = I(St), wt = L(Ct), Tt = R(Ct, 2);
	mg(I(Tt), {
		size: 17,
		"aria-hidden": "true"
	}), j(Tt);
	var Et = R(Tt, 2), Dt = L(Et, !0), Ot = R(Et, 2);
	eh(I(Ot), {
		size: 17,
		"aria-hidden": "true"
	}), j(Ot);
	var kt = R(Ot, 2);
	return K(kt, 20, () => [
		20,
		50,
		100
	], (e) => e, (e, t) => {
		var n = wg(), r = L(n), i = {};
		z(() => {
			W(r, `${t ?? ""} / 页`), i !== (i = t) && (n.value = (n.__value = i) ?? "");
		}), U(e, n);
	}), j(kt), so(kt), j(St), j(yt), j(qe), j(we), j(ve), z(() => {
		Te.open = w, So(nt, B(D).length > 0 && B(oe) === B(D).length), nt.indeterminate = B(oe) > 0 && B(oe) < B(D).length, nt.disabled = !B(D).length, rt.disabled = !T.size, q(ht, "aria-pressed", B(_) === "rows"), q(gt, "aria-pressed", B(_) === "cards"), vt = eo(_t, 1, "tl-groups", null, vt, { cards: B(_) === "cards" }), W(xt, B(b) || `已选择 ${T.size} 项任务`), W(wt, `共 ${B(ne).length ?? ""} 项`), Tt.disabled = B(ie) <= 1, W(Dt, B(ie)), Ot.disabled = B(ie) >= B(re);
	}), V("click", xe, ({ currentTarget: e }) => t.createTask(e)), V("change", Le, le), co(Le, o), V("change", Ve, le), co(Ve, c), V("change", We, le), co(We, () => B(m), (e) => F(m, e)), V("click", Ke, ue), V("change", nt, ({ currentTarget: e }) => pe(e.checked)), V("change", rt, me), V("change", at, () => F(y, 1)), co(at, () => B(h), (e) => F(h, e)), V("change", ut, () => F(y, 1)), co(ut, () => B(g), (e) => F(g, e)), V("click", ht, () => F(_, "rows")), V("click", gt, () => F(_, "cards")), V("click", Tt, () => de(B(ie) - 1)), V("click", Ot, () => de(B(ie) + 1)), V("change", kt, () => de(1)), co(kt, () => B(v), (e) => F(v, e)), U(e, ve), tt(_e);
}
aa(["change", "click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var jg = {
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
jg.node;
var Mg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ng(e, t) {
	let n = /* @__PURE__ */ J(t, Mg);
	Jo(e, Y(() => n, { get icon() {
		return jg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var Pg = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
Pg.node;
var Fg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ig(e, t) {
	let n = /* @__PURE__ */ J(t, Fg);
	Jo(e, Y(() => n, { get icon() {
		return Pg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var Lg = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
Lg.node;
var Rg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zg(e, t) {
	let n = /* @__PURE__ */ J(t, Rg);
	Jo(e, Y(() => n, { get icon() {
		return Lg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var Bg = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
Bg.node;
var Vg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Hg(e, t) {
	let n = /* @__PURE__ */ J(t, Vg);
	Jo(e, Y(() => n, { get icon() {
		return Bg;
	} }));
}
// src/TaskCreateForm.svelte
var Ug = /* @__PURE__ */ H("<button type=\"button\"> </button>"), Wg = /* @__PURE__ */ H("<li><span> </span><button type=\"button\"><!></button></li>"), Gg = /* @__PURE__ */ H("<ul class=\"pw-task-subtasks\"></ul>"), Kg = /* @__PURE__ */ H("<option> </option>"), qg = /* @__PURE__ */ H("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\" aria-label=\"关闭\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span>任务标题 <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" placeholder=\"请输入任务标题…\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span>任务描述</span> <textarea name=\"description\" placeholder=\"请输入任务描述（可选）…\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend>重要性 &amp; 紧急性</legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!>重要性</span> <div><label><input type=\"radio\" name=\"priority\" value=\"高\"/><span>高</span></label> <label><input type=\"radio\" name=\"priority\" value=\"普通\"/><span>低</span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!>紧急程度</span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span>紧急</span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span>不紧急</span></label></div></div></fieldset> <label class=\"pw-task-field\"><span>截止日期</span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <div class=\"pw-task-field\"><label for=\"pw-task-tag\">任务标签</label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" placeholder=\"添加标签…\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\">任务清单（子任务）</label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" placeholder=\"添加子任务…\" maxlength=\"80\"/><button type=\"button\" aria-label=\"添加子任务\"><!></button></div></div> <details class=\"pw-task-options\"><summary>更多选项 <!></summary> <label class=\"pw-task-field\"><span>截止时间（可选）</span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span>关联项目</span><select name=\"project\"><option>无关联项目</option><!></select></label></details></div> <footer><button type=\"button\">取消</button> <button type=\"submit\"><!>保存任务</button></footer></form>");
function Jg(e, t) {
	et(t, !0);
	let n = [
		"技术",
		"项目",
		"学习",
		"工作",
		"其他"
	], r = /* @__PURE__ */ P(dn(Hi(() => t.existing?.title ?? ""))), i = /* @__PURE__ */ P(dn(Hi(() => t.existing?.description ?? ""))), a = /* @__PURE__ */ P(dn(Hi(() => t.existing?.tags?.slice() ?? []))), o = /* @__PURE__ */ P(""), s = dn(Hi(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), c = /* @__PURE__ */ P("");
	function l(e) {
		let t = e.trim();
		t && !B(a).includes(t) && B(a).push(t), F(o, "");
	}
	function u() {
		let e = B(c).trim();
		e && s.push({
			title: e,
			completed: !1
		}), F(c, "");
	}
	function d(e) {
		if (e.preventDefault(), !B(r).trim()) return;
		l(B(o)), u();
		let n = new FormData(e.currentTarget);
		t.save({
			title: B(r).trim(),
			project: String(n.get("project") ?? ""),
			priority: n.get("priority") === "高" ? "高" : "普通",
			urgent: n.get("urgent") === "yes",
			dueDate: String(n.get("dueDate") ?? "") || null,
			dueTime: n.get("dueDate") && String(n.get("dueTime") ?? "") || void 0,
			description: B(i).trim() || void 0,
			tags: B(a).length ? [...B(a)] : void 0,
			subtasks: s.length ? s.map((e) => ({ ...e })) : void 0
		});
	}
	var f = qg(), p = I(f), m = I(p), h = I(m);
	Ng(h, {
		size: 32,
		"aria-hidden": "true"
	});
	var g = R(h, 1, !0);
	j(m);
	var _ = R(m, 2);
	Ig(I(_), {
		size: 22,
		"aria-hidden": "true"
	}), j(_), j(p);
	var v = R(p, 2), y = I(v), b = R(I(y), 2);
	bo(b), q(b, "maxlength", 200);
	var x = L(R(b, 2));
	j(y);
	var S = R(y, 2), C = R(I(S), 2);
	Pr(C), q(C, "maxlength", 500);
	var w = L(R(C, 2));
	j(S);
	var T = R(S, 2), ee = R(I(T), 2), te = I(ee);
	zg(I(te), {
		size: 18,
		"aria-hidden": "true"
	}), M(), j(te);
	var E = R(te, 2), ne = I(E), re = I(ne);
	bo(re), M(), j(ne);
	var ie = R(ne, 2), D = I(ie);
	bo(D), M(), j(ie), j(E), j(ee);
	var ae = R(ee, 2), oe = I(ae);
	qp(I(oe), {
		size: 18,
		"aria-hidden": "true"
	}), M(), j(oe);
	var se = R(oe, 2), O = I(se), ce = I(O);
	bo(ce), M(), j(O);
	var le = R(O, 2), ue = I(le);
	bo(ue), M(), j(le), j(se), j(ae), j(T);
	var de = R(T, 2), fe = R(I(de)), pe = I(fe);
	Ws(pe, {
		size: 18,
		"aria-hidden": "true"
	});
	var me = R(pe);
	bo(me), j(fe), j(de);
	var he = R(de, 2), ge = R(I(he), 2), _e = I(ge);
	Hg(_e, {
		size: 18,
		"aria-hidden": "true"
	});
	var ve = R(_e, 2);
	bo(ve), j(ge);
	var ye = R(ge, 2), k = I(ye);
	K(k, 16, () => n, (e) => e, (e, t) => {
		var n = Ug(), r = L(n, !0);
		z((e) => {
			q(n, "aria-pressed", e), W(r, t);
		}, [() => B(a).includes(t)]), V("click", n, () => {
			B(a).includes(t) ? F(a, B(a).filter((e) => e !== t), !0) : l(t);
		}), U(e, n);
	}), K(R(k, 2), 16, () => B(a).filter((e) => !n.includes(e)), (e) => e, (e, t) => {
		var n = Ug(), r = L(n);
		z(() => {
			q(n, "aria-label", "移除标签 " + t), W(r, `${t ?? ""} ×`);
		}), V("click", n, () => F(a, B(a).filter((e) => e !== t), !0)), U(e, n);
	}), j(ye), j(he);
	var be = R(he, 2), A = R(I(be), 2), xe = (e) => {
		var t = Gg();
		K(t, 21, () => s, La, (e, t, n) => {
			var r = Wg(), i = I(r), a = L(i, !0), o = R(i);
			Ig(I(o), {
				size: 16,
				"aria-hidden": "true"
			}), j(o), j(r), z(() => {
				W(a, B(t).title), q(o, "aria-label", "移除子任务 " + B(t).title);
			}), V("click", o, () => s.splice(n, 1)), U(e, r);
		}), j(t), U(e, t);
	};
	G(A, (e) => {
		s.length && e(xe);
	});
	var Se = R(A, 2), Ce = I(Se);
	bo(Ce);
	var we = R(Ce);
	Ng(I(we), {
		size: 18,
		"aria-hidden": "true"
	}), j(we), j(Se), j(be);
	var Te = R(be, 2), Ee = I(Te);
	_p(R(I(Ee)), {
		size: 16,
		"aria-hidden": "true"
	}), j(Ee);
	var De = R(Ee, 2), Oe = R(I(De));
	bo(Oe), j(De);
	var ke = R(De, 2), Ae = R(I(ke)), je = I(Ae);
	je.value = je.__value = "", K(R(je), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = Kg(), r = L(n, !0), i = {};
		z(() => {
			W(r, B(t).name), i !== (i = B(t).id) && (n.value = (n.__value = i) ?? "");
		}), U(e, n);
	}), j(Ae);
	var Me;
	so(Ae), j(ke), j(Te), j(v);
	var Ne = R(v, 2), Pe = I(Ne), Fe = R(Pe, 2);
	mp(I(Fe), {
		size: 18,
		"aria-hidden": "true"
	}), M(), j(Fe), j(Ne), j(f), z((e) => {
		W(g, t.existing ? "编辑任务" : "添加任务"), W(x, `${B(r).length ?? ""}/200`), W(w, `${B(i).length ?? ""}/500`), So(re, (t.existing ?? t.defaults)?.priority === "高"), So(D, (t.existing ?? t.defaults)?.priority !== "高"), So(ce, (t.existing ?? t.defaults)?.urgent === !0), So(ue, (t.existing ?? t.defaults)?.urgent !== !0), xo(me, t.existing?.dueDate ?? ""), we.disabled = e, xo(Oe, t.existing?.dueTime ?? ""), Me !== (Me = t.existing?.project ?? "") && (Ae.value = (Ae.__value = Me) ?? "", oo(Ae, Me));
	}, [() => !B(c).trim()]), ia("submit", f, d), V("click", _, function(...e) {
		t.close?.apply(this, e);
	}), Oo(b, () => B(r), (e) => F(r, e)), Oo(C, () => B(i), (e) => F(i, e)), V("keydown", ve, (e) => {
		e.key === "Enter" && (e.preventDefault(), l(B(o)));
	}), Oo(ve, () => B(o), (e) => F(o, e)), V("keydown", Ce, (e) => {
		e.key === "Enter" && (e.preventDefault(), u());
	}), Oo(Ce, () => B(c), (e) => F(c, e)), V("click", we, u), V("click", Pe, function(...e) {
		t.close?.apply(this, e);
	}), U(e, f), tt();
}
aa(["click", "keydown"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock-3.svelte
var Yg = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6h4" }]]
};
Yg.node;
var Xg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Zg(e, t) {
	let n = /* @__PURE__ */ J(t, Xg);
	Jo(e, Y(() => n, { get icon() {
		return Yg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/map-pin.svelte
var Qg = {
	name: "map-pin",
	size: 24,
	node: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", {
		cx: "12",
		cy: "10",
		r: "3"
	}]]
};
Qg.node;
var $g = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function e_(e, t) {
	let n = /* @__PURE__ */ J(t, $g);
	Jo(e, Y(() => n, { get icon() {
		return Qg;
	} }));
}
// src/CalendarSchedule.svelte
var t_ = /* @__PURE__ */ H("<button type=\"button\"> </button>"), n_ = /* @__PURE__ */ H("<button class=\"cs-create\" type=\"button\"><!>新建日程</button>"), r_ = /* @__PURE__ */ H("<span> </span>"), i_ = /* @__PURE__ */ H("<span class=\"cs-event-chip\"> </span>"), a_ = /* @__PURE__ */ H("<button type=\"button\"><span class=\"cs-day-number\"> </span> <span class=\"cs-cell-events\"></span></button>"), o_ = /* @__PURE__ */ H("<div class=\"cs-calendar\"><div class=\"cs-weekdays\"></div> <div class=\"cs-grid\"></div></div>"), s_ = /* @__PURE__ */ H("<button type=\"button\"><small> </small><strong> </strong> <span> </span></button>"), c_ = /* @__PURE__ */ H("<div></div>"), l_ = /* @__PURE__ */ H("<!> ", 1), u_ = /* @__PURE__ */ H("<li><time> <!></time><div><strong> </strong><span><!><em> </em></span></div></li>"), d_ = /* @__PURE__ */ H("<li class=\"cs-empty\">这一天暂无日程</li>"), f_ = /* @__PURE__ */ H("<div class=\"cs-tools\"><div class=\"cs-period\"><button type=\"button\" aria-label=\"上一个时段\"><!></button> <strong> </strong> <button type=\"button\" aria-label=\"下一个时段\"><!></button> <button class=\"cs-today\" type=\"button\">今天</button></div> <div class=\"cs-controls\"><div class=\"cs-view-switch\" role=\"group\" aria-label=\"日历视图\"></div> <!></div></div> <!> <section class=\"cs-selected\" aria-labelledby=\"cs-selected-title\"><div class=\"cs-section-head\"><h2 id=\"cs-selected-title\"> </h2><a href=\"#schedule\">全部 <!></a></div> <ul class=\"cs-day-list\"></ul></section>", 1), p_ = /* @__PURE__ */ H("<small> </small>"), m_ = /* @__PURE__ */ H("<li tabindex=\"-1\"><time> <br/><strong> </strong><!></time><i aria-hidden=\"true\"></i><div><strong> </strong><span> <!></span></div><em> </em></li>"), h_ = /* @__PURE__ */ H("<section class=\"cs-timeline-group\"><h3> </h3> <ul class=\"cs-timeline\"></ul></section>"), g_ = /* @__PURE__ */ H("<div class=\"cs-timeline-groups\"></div>"), __ = /* @__PURE__ */ H("<p class=\"cs-empty\">暂无匹配的日程</p>"), v_ = /* @__PURE__ */ H("<div class=\"cs-schedule\" id=\"schedule\"><div class=\"cs-scope-tabs\" role=\"group\" aria-label=\"日程范围\"></div> <!></div>"), y_ = /* @__PURE__ */ H("<section class=\"cs-panel\"><!></section>");
function b_(e, t) {
	et(t, !0);
	let n = [
		"一",
		"二",
		"三",
		"四",
		"五",
		"六",
		"日"
	], r = [
		{
			id: "month",
			label: "月"
		},
		{
			id: "week",
			label: "周"
		},
		{
			id: "day",
			label: "日"
		}
	], i = [
		{
			id: "all",
			label: "全部"
		},
		{
			id: "mine",
			label: "我的日程"
		},
		{
			id: "team",
			label: "团队日程"
		},
		{
			id: "shared",
			label: "共享日程"
		}
	], a = new Intl.DateTimeFormat("zh-CN", {
		year: "numeric",
		month: "long"
	}), o = new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric",
		weekday: "long"
	}), s = /* @__PURE__ */ P("month"), c = /* @__PURE__ */ P("all"), l = /* @__PURE__ */ P(dn(Hi(() => t.today))), u = /* @__PURE__ */ P(dn(/* @__PURE__ */ new Date()));
	dr(() => {
		let e = setInterval(() => F(u, /* @__PURE__ */ new Date(), !0), 3e4);
		return () => clearInterval(e);
	});
	let d = /* @__PURE__ */ N(() => f(B(l)));
	function f(e) {
		return /* @__PURE__ */ new Date(`${e}T12:00:00`);
	}
	let p = rm;
	function m(e) {
		return B(C).filter((t) => t.date === e).sort((e, t) => e.time.localeCompare(t.time));
	}
	function h(e, t) {
		return Array.from({ length: t }, (t, n) => p(e, n));
	}
	function g(e) {
		return e.scope ?? "mine";
	}
	function _(e) {
		return i.find((t) => t.id === g(e))?.label ?? "我的日程";
	}
	function v(e) {
		let n = B(u).toTimeString().slice(0, 5);
		return e.date > t.today || e.date === t.today && e.time > n ? "待开始" : e.date === t.today && e.endTime && e.endTime > n ? "进行中" : "已结束";
	}
	function y(e) {
		F(l, e, !0);
	}
	function b(e) {
		if (B(s) !== "month") {
			y(p(B(l), e * (B(s) === "week" ? 7 : 1)));
			return;
		}
		let t = new Date(B(d).getFullYear(), B(d).getMonth() + e, 1, 12), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
		t.setDate(Math.min(n, B(d).getDate())), y(nm(t));
	}
	function x() {
		y(t.today);
	}
	function S(e) {
		let t = f(e);
		return t.setDate(t.getDate() - (t.getDay() + 6) % 7), nm(t);
	}
	let C = /* @__PURE__ */ N(() => t.appointments.filter((e) => B(c) === "all" || g(e) === B(c)).filter((e) => {
		let n = t.query.trim().toLowerCase();
		return !n || [
			e.title,
			e.location,
			e.date,
			e.time
		].some((e) => e?.toLowerCase().includes(n));
	})), w = /* @__PURE__ */ N(() => {
		let e = (new Date(B(d).getFullYear(), B(d).getMonth(), 1, 12).getDay() + 6) % 7, t = e + new Date(B(d).getFullYear(), B(d).getMonth() + 1, 0).getDate() > 35 ? 42 : 35;
		return Array.from({ length: t }, (t, n) => {
			let r = new Date(B(d).getFullYear(), B(d).getMonth(), n - e + 1, 12);
			return {
				date: nm(r),
				day: r.getDate(),
				current: r.getMonth() === B(d).getMonth()
			};
		});
	}), T = /* @__PURE__ */ N(() => h(S(B(l)), 7)), ee = /* @__PURE__ */ N(() => t.calendar && B(s) === "month" ? a.format(B(d)) : o.format(f(B(l)))), te = /* @__PURE__ */ N(() => m(B(l))), E = /* @__PURE__ */ N(() => {
		let e = [...B(C).filter((e) => e.date === t.today)].sort((e, t) => {
			let n = v(e) !== "已结束";
			return n === (v(t) !== "已结束") ? n ? e.time.localeCompare(t.time) : t.time.localeCompare(e.time) : n ? -1 : 1;
		}), n = [...B(C)].filter((e) => e.date > t.today).sort((e, t) => `${e.date}${e.time}`.localeCompare(`${t.date}${t.time}`)), r = [...B(C)].filter((e) => e.date < t.today).sort((e, t) => `${t.date}${t.time}`.localeCompare(`${e.date}${e.time}`));
		return [
			{
				label: "今天",
				items: e
			},
			{
				label: "即将开始",
				items: n
			},
			{
				label: "已结束",
				items: r
			}
		].filter((e) => e.items.length);
	});
	var ne = y_(), re = I(ne), ie = (e) => {
		var i = f_(), a = Cn(i), c = I(a), u = I(c);
		mg(I(u), {
			size: 18,
			"aria-hidden": "true"
		}), j(u);
		var d = R(u, 2), p = L(d, !0), h = R(d, 2);
		eh(I(h), {
			size: 18,
			"aria-hidden": "true"
		}), j(h);
		var _ = R(h, 2);
		j(c);
		var S = R(c, 2), C = I(S);
		K(C, 21, () => r, (e) => e.id, (e, t) => {
			var n = t_(), r = L(n, !0);
			z(() => {
				q(n, "aria-pressed", B(s) === B(t).id), W(r, B(t).label);
			}), V("click", n, () => F(s, B(t).id, !0)), U(e, n);
		}), j(C);
		var E = R(C, 2), ne = (e) => {
			var n = n_();
			dc(I(n), {
				size: 16,
				"aria-hidden": "true"
			}), M(), j(n), V("click", n, () => t.create?.(B(l))), U(e, n);
		};
		G(E, (e) => {
			t.create && e(ne);
		}), j(S), j(a);
		var re = R(a, 2), ie = (e) => {
			var r = o_(), i = I(r);
			K(i, 21, () => n, La, (e, t) => {
				var n = r_(), r = L(n, !0);
				z(() => W(r, B(t))), U(e, n);
			}), j(i);
			var a = R(i, 2);
			K(a, 21, () => B(w), (e) => e.date, (e, n) => {
				let r = /* @__PURE__ */ N(() => m(B(n).date));
				var i = a_();
				let a;
				var s = I(i), c = L(s, !0), u = R(s, 2);
				K(u, 21, () => B(r), (e) => e.id, (e, t) => {
					var n = i_(), r = L(n);
					z((e) => {
						q(n, "data-tone", e), q(n, "title", B(t).title), W(r, `${B(t).time ?? ""} ${B(t).title ?? ""}`);
					}, [() => g(B(t))]), U(e, n);
				}), j(u), j(i), z((e) => {
					q(i, "aria-label", e), q(i, "aria-pressed", B(l) === B(n).date), a = eo(i, 1, "cs-cell", null, a, {
						adjacent: !B(n).current,
						selected: B(l) === B(n).date,
						current: t.today === B(n).date
					}), W(c, B(n).day);
				}, [() => `${o.format(f(B(n).date))}，${B(r).length} 项日程`]), V("click", i, () => y(B(n).date)), U(e, i);
			}), j(a), j(r), z(() => q(r, "aria-label", B(ee))), U(e, r);
		}, D = (e) => {
			let r = /* @__PURE__ */ N(() => B(s) === "week" ? B(T) : [B(l)]);
			var i = c_();
			let a;
			K(i, 20, () => B(r), (e) => e, (e, r) => {
				var i = s_();
				let a;
				var s = I(i), c = L(s, !0), u = R(s), d = L(u, !0), p = L(R(u, 2));
				j(i), z((e, n, o, s) => {
					q(i, "aria-label", e), q(i, "aria-pressed", r === B(l)), a = eo(i, 1, "", null, a, {
						selected: r === B(l),
						current: r === t.today
					}), W(c, n), W(d, o), W(p, `${s ?? ""} 项`);
				}, [
					() => `${o.format(f(r))}，${m(r).length} 项日程`,
					() => n[(f(r).getDay() + 6) % 7],
					() => r.slice(8),
					() => m(r).length
				]), V("click", i, () => y(r)), U(e, i);
			}), j(i), z(() => a = eo(i, 1, "cs-range-grid", null, a, { single: B(s) === "day" })), U(e, i);
		};
		G(re, (e) => {
			B(s) === "month" ? e(ie) : e(D, -1);
		});
		var ae = R(re, 2), oe = I(ae), se = I(oe), O = L(se), ce = R(se);
		np(R(I(ce)), {
			size: 14,
			"aria-hidden": "true"
		}), j(ce), j(oe);
		var le = R(oe, 2);
		K(le, 21, () => B(te), (e) => e.id, (e, t) => {
			var n = u_(), r = I(n), i = I(r, !0), a = R(i), o = (e) => {
				var n = _a();
				z(() => W(n, `–${B(t).endTime ?? ""}`)), U(e, n);
			};
			G(a, (e) => {
				B(t).endTime && e(o);
			}), j(r);
			var s = R(r), c = I(s), l = L(c, !0), u = R(c), d = I(u), f = (e) => {
				var n = l_(), r = Cn(n);
				e_(r, {
					size: 14,
					"aria-hidden": "true"
				});
				var i = R(r, 1, !0);
				z(() => W(i, B(t).location)), U(e, n);
			};
			G(d, (e) => {
				B(t).location && e(f);
			});
			var p = L(R(d), !0);
			j(u), j(s), j(n), z((e, r) => {
				q(n, "data-tone", e), W(i, B(t).time), W(l, B(t).title), W(p, r);
			}, [() => g(B(t)), () => v(B(t))]), U(e, n);
		}, (e) => {
			U(e, d_());
		}), j(le), j(ae), z((e) => {
			W(p, B(ee)), W(O, `${B(l) === t.today ? "今日日程" : "当天日程"} · ${e ?? ""}`);
		}, [() => o.format(f(B(l)))]), V("click", u, () => b(-1)), V("click", h, () => b(1)), V("click", _, x), U(e, i);
	}, D = (e) => {
		var n = v_(), r = I(n);
		K(r, 21, () => i, (e) => e.id, (e, t) => {
			var n = t_(), r = L(n, !0);
			z(() => {
				q(n, "aria-pressed", B(c) === B(t).id), W(r, B(t).label);
			}), V("click", n, () => F(c, B(t).id, !0)), U(e, n);
		}), j(r);
		var a = R(r, 2), o = (e) => {
			var n = g_();
			K(n, 23, () => B(E), (e) => e.label, (e, n, r) => {
				var i = h_(), a = I(i), o = L(a, !0), s = R(a, 2);
				K(s, 21, () => B(n).items, (e) => e.id, (e, n) => {
					var r = m_(), i = I(r), a = I(i, !0), o = R(a, 2), s = L(o, !0), c = R(o), l = (e) => {
						var t = p_(), r = L(t);
						z(() => W(r, `–${B(n).endTime ?? ""}`)), U(e, t);
					};
					G(c, (e) => {
						B(n).endTime && e(l);
					}), j(i);
					var u = R(i, 2), d = I(u), f = L(d, !0), p = R(d), m = I(p, !0), h = R(m), y = (e) => {
						var t = _a();
						z(() => W(t, `· ${B(n).location ?? ""}`)), U(e, t);
					};
					G(h, (e) => {
						B(n).location && e(y);
					}), j(p), j(u);
					var b = L(R(u), !0);
					j(r), z((e, o, c) => {
						q(r, "id", "pw-item-" + B(n).id), q(r, "data-tone", e), q(i, "datetime", `${B(n).date}T${B(n).time}`), W(a, B(n).date === t.today ? "今天" : B(n).date), W(s, B(n).time), W(f, B(n).title), W(m, o), W(b, c);
					}, [
						() => g(B(n)),
						() => _(B(n)),
						() => v(B(n))
					]), U(e, r);
				}), j(s), j(i), z(() => {
					q(i, "aria-labelledby", "cs-group-" + B(r)), q(a, "id", "cs-group-" + B(r)), W(o, B(n).label);
				}), U(e, i);
			}), j(n), U(e, n);
		}, s = (e) => {
			U(e, __());
		};
		G(a, (e) => {
			B(E).length ? e(o) : e(s, -1);
		}), j(n), U(e, n);
	};
	G(re, (e) => {
		t.calendar ? e(ie) : e(D, -1);
	}), j(ne), z(() => q(ne, "aria-label", t.calendar ? "日历" : "日程安排")), U(e, ne), tt();
}
aa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-kanban.svelte
var x_ = {
	name: "folder-kanban",
	size: 24,
	node: [
		["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }],
		["path", { d: "M8 10v4" }],
		["path", { d: "M12 10v2" }],
		["path", { d: "M16 10v6" }]
	]
};
x_.node;
var S_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function C_(e, t) {
	let n = /* @__PURE__ */ J(t, S_);
	Jo(e, Y(() => n, { get icon() {
		return x_;
	} }));
}
// src/ProjectBoard.svelte
var w_ = /* @__PURE__ */ H("<time> </time>"), T_ = /* @__PURE__ */ H("<span> </span>"), E_ = /* @__PURE__ */ H("<article class=\"project-card\" tabindex=\"-1\"><div class=\"project-card-title\"><h3> </h3><span> </span></div> <progress max=\"100\"></progress> <p> </p> <footer><span> </span><!></footer> <a class=\"project-task-link\">查看任务</a></article>"), D_ = /* @__PURE__ */ H("<p class=\"project-empty\">暂无项目</p>"), O_ = /* @__PURE__ */ H("<section><header><h2><!> </h2><span> </span></header> <div class=\"project-cards\"></div></section>"), k_ = /* @__PURE__ */ H("<div class=\"project-columns\"></div>"), A_ = /* @__PURE__ */ H("<span class=\"project-no-date\"> </span>"), j_ = /* @__PURE__ */ H("<article class=\"project-list-row\" role=\"listitem\" tabindex=\"-1\"><span class=\"project-list-icon\"><!></span> <div><h2> </h2><p> </p></div> <progress max=\"100\"></progress> <strong> </strong> <!> <a class=\"project-task-link\">查看任务</a></article>"), M_ = /* @__PURE__ */ H("<p class=\"project-empty\">暂无匹配项目</p>"), N_ = /* @__PURE__ */ H("<div class=\"project-list\" role=\"list\"></div>"), P_ = /* @__PURE__ */ H("<section class=\"project-board\" aria-label=\"项目看板\"><div class=\"project-toolbar\"><div class=\"project-switcher\" role=\"group\" aria-label=\"项目视图\"><button type=\"button\"><!>看板</button> <button type=\"button\"><!>列表</button></div> <button type=\"button\" class=\"project-create\"><!>新建项目</button></div> <!></section>");
function F_(e, t) {
	et(t, !0);
	let n = /* @__PURE__ */ P("board"), r = /* @__PURE__ */ N(() => t.query.trim().toLowerCase()), i = /* @__PURE__ */ N(() => B(r) ? t.projects.filter((e) => `${e.name} ${e.detail}`.toLowerCase().includes(B(r))) : t.projects), a = /* @__PURE__ */ N(() => {
		let e = {
			active: [],
			done: [],
			overdue: []
		};
		for (let n of B(i)) {
			let r = cm(t.tasks, n.id);
			e[r.total > 0 && r.complete === r.total ? "done" : n.dueDate && n.dueDate < t.today ? "overdue" : "active"].push(n);
		}
		return e;
	}), o = [
		{
			id: "active",
			label: "进行中",
			tone: "active",
			icon: Zg
		},
		{
			id: "done",
			label: "已完成",
			tone: "done",
			icon: Zm
		},
		{
			id: "overdue",
			label: "延期",
			tone: "overdue",
			icon: Ws
		}
	], s = new Intl.DateTimeFormat("zh-CN", {
		month: "short",
		day: "numeric"
	});
	function c(e) {
		return e ? s.format(/* @__PURE__ */ new Date(e + "T12:00")) : "未设置截止日期";
	}
	function l(e) {
		return cm(t.tasks, e.id);
	}
	var u = P_(), d = I(u), f = I(d), p = I(f);
	Fp(I(p), {
		size: 17,
		"aria-hidden": "true"
	}), M(), j(p);
	var m = R(p, 2);
	Vp(I(m), {
		size: 17,
		"aria-hidden": "true"
	}), M(), j(m), j(f);
	var h = R(f, 2);
	C_(I(h), {
		size: 17,
		"aria-hidden": "true"
	}), M(), j(h), j(d);
	var g = R(d, 2), _ = (e) => {
		var t = k_();
		K(t, 21, () => o, (e) => e.id, (e, t) => {
			var n = O_(), r = I(n), i = I(r), o = I(i);
			Za(o, () => B(t).icon, (e, t) => {
				t(e, {
					size: 19,
					"aria-hidden": "true"
				});
			});
			var s = R(o, 1, !0);
			j(i);
			var u = L(R(i), !0);
			j(r);
			var d = R(r, 2);
			K(d, 21, () => B(a)[B(t).id], (e) => e.id, (e, t) => {
				let n = /* @__PURE__ */ N(() => l(B(t)));
				var r = E_(), i = I(r), a = I(i), o = L(a, !0), s = L(R(a));
				j(i);
				var u = R(i, 2), d = R(u, 2), f = L(d, !0), p = R(d, 2), m = I(p), h = L(m), g = R(m), _ = (e) => {
					var n = w_(), r = L(n, !0);
					z((e) => {
						q(n, "datetime", B(t).dueDate), W(r, e);
					}, [() => c(B(t).dueDate)]), U(e, n);
				}, v = (e) => {
					var t = T_(), n = L(t, !0);
					z((e) => W(n, e), [() => c()]), U(e, t);
				};
				G(g, (e) => {
					B(t).dueDate ? e(_) : e(v, -1);
				}), j(p);
				var y = R(p, 2);
				j(r), z((e) => {
					q(r, "id", "pw-item-" + B(t).id), W(o, B(t).name), W(s, `${B(n).percent ?? ""}%`), xo(u, B(n).percent), q(u, "aria-label", B(t).name + "完成度"), W(f, B(t).detail || "暂无项目描述"), W(h, `${B(n).complete ?? ""}/${B(n).total ?? ""} 项任务完成`), q(y, "href", e), q(y, "aria-label", "查看" + B(t).name + "的任务");
				}, [() => "#tasks?project=" + encodeURIComponent(B(t).id)]), U(e, r);
			}, (e) => {
				U(e, D_());
			}), j(d), j(n), z(() => {
				eo(n, 1, "project-column project-column-" + B(t).tone), q(n, "aria-labelledby", "project-" + B(t).id), q(i, "id", "project-" + B(t).id), W(s, B(t).label), W(u, B(a)[B(t).id].length);
			}), U(e, n);
		}), j(t), U(e, t);
	}, v = (e) => {
		var t = N_();
		K(t, 21, () => B(i), (e) => e.id, (e, t) => {
			let n = /* @__PURE__ */ N(() => l(B(t)));
			var r = j_(), i = I(r);
			C_(I(i), {
				size: 19,
				"aria-hidden": "true"
			}), j(i);
			var a = R(i, 2), o = I(a), s = L(o, !0), u = L(R(o), !0);
			j(a);
			var d = R(a, 2), f = R(d, 2), p = L(f), m = R(f, 2), h = (e) => {
				var n = w_(), r = L(n, !0);
				z((e) => {
					q(n, "datetime", B(t).dueDate), W(r, e);
				}, [() => c(B(t).dueDate)]), U(e, n);
			}, g = (e) => {
				var t = A_(), n = L(t, !0);
				z((e) => W(n, e), [() => c()]), U(e, t);
			};
			G(m, (e) => {
				B(t).dueDate ? e(h) : e(g, -1);
			});
			var _ = R(m, 2);
			j(r), z((e) => {
				q(r, "id", "pw-item-" + B(t).id), W(s, B(t).name), W(u, B(t).detail || "暂无项目描述"), xo(d, B(n).percent), q(d, "aria-label", B(t).name + "完成度"), W(p, `${B(n).percent ?? ""}%`), q(_, "href", e), q(_, "aria-label", "查看" + B(t).name + "的任务");
			}, [() => "#tasks?project=" + encodeURIComponent(B(t).id)]), U(e, r);
		}, (e) => {
			U(e, M_());
		}), j(t), U(e, t);
	};
	G(g, (e) => {
		B(n) === "board" ? e(_) : e(v, -1);
	}), j(u), z(() => {
		q(p, "aria-pressed", B(n) === "board"), q(m, "aria-pressed", B(n) === "list");
	}), V("click", p, () => F(n, "board")), V("click", m, () => F(n, "list")), V("click", h, function(...e) {
		t.create?.apply(this, e);
	}), U(e, u), tt();
}
aa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/download.svelte
var I_ = {
	name: "download",
	size: 24,
	node: [
		["path", { d: "M12 15V3" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "m7 10 5 5 5-5" }]
	]
};
I_.node;
var L_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function R_(e, t) {
	let n = /* @__PURE__ */ J(t, L_);
	Jo(e, Y(() => n, { get icon() {
		return I_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle.svelte
var z_ = {
	name: "circle",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]]
};
z_.node;
var B_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function V_(e, t) {
	let n = /* @__PURE__ */ J(t, B_);
	Jo(e, Y(() => n, { get icon() {
		return z_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/sticky-note.svelte
var H_ = {
	name: "sticky-note",
	size: 24,
	node: [["path", { d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" }], ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5" }]]
};
H_.node;
var U_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function W_(e, t) {
	let n = /* @__PURE__ */ J(t, U_);
	Jo(e, Y(() => n, { get icon() {
		return H_;
	} }));
}
// src/WorkspaceRecords.svelte
var G_ = /* @__PURE__ */ H("<button type=\"button\"> </button>"), K_ = /* @__PURE__ */ H("<div><!> <strong> </strong><span> </span></div>"), q_ = /* @__PURE__ */ H("<div class=\"review-metrics\" aria-label=\"复盘统计\"></div>"), J_ = /* @__PURE__ */ H("<h2 class=\"records-subtitle\">复盘列表</h2>"), Y_ = /* @__PURE__ */ H("<p> </p>"), X_ = /* @__PURE__ */ H("<span>无附件</span>"), Z_ = /* @__PURE__ */ H("<time> </time>"), Q_ = /* @__PURE__ */ H("<button type=\"button\"><!></button>"), $_ = /* @__PURE__ */ H("<a title=\"下载\"><!></a>"), e1 = /* @__PURE__ */ H("<article class=\"record-row\" tabindex=\"-1\"><span class=\"record-icon\"><!></span> <div class=\"record-main\"><h2> </h2><!></div> <div class=\"record-meta\"><span> </span> <!> <!></div> <div class=\"record-actions\"><!> <!> <button type=\"button\" title=\"编辑\"><!></button> <button type=\"button\" title=\"删除\"><!></button></div></article>"), t1 = /* @__PURE__ */ H("<button type=\"button\" class=\"ws-add\"><!> </button>"), n1 = /* @__PURE__ */ H("<div class=\"records-empty\"><p> </p> <!></div>"), r1 = /* @__PURE__ */ H("<nav class=\"records-pagination\" aria-label=\"记录分页\"><span> </span><button type=\"button\">上一页</button><span role=\"status\"> </span><button type=\"button\">下一页</button></nav>"), i1 = /* @__PURE__ */ H("<section><header class=\"records-toolbar\"><div class=\"records-tabs\" role=\"group\" aria-label=\"筛选记录\"></div></header> <!> <!> <div class=\"records-list\"></div> <!></section>");
function a1(e, t) {
	et(t, !0);
	let n = [
		"全部",
		"文档",
		"图片",
		"代码",
		"其他"
	], r = [
		"全部",
		"进行中",
		"已完成"
	], i = [
		"全部",
		"仅自己",
		"团队共享"
	], a = /* @__PURE__ */ P("全部"), o = /* @__PURE__ */ P(1), s = /* @__PURE__ */ N(() => t.query.trim().toLowerCase()), c = /* @__PURE__ */ N(() => t.kind === "files" ? n : t.kind === "reviews" ? r : i);
	function l(e) {
		return n.slice(1).find((t) => t === e.category) ?? "其他";
	}
	let u = /* @__PURE__ */ N(() => t.entries.filter((e) => B(s) && ![
		e.title,
		e.detail,
		e.category,
		e.fileName,
		e.date
	].some((e) => e?.toLowerCase().includes(B(s))) ? !1 : B(a) === "全部" ? !0 : t.kind === "files" ? l(e) === B(a) : t.kind === "reviews" ? B(a) === "已完成" == !!e.completed : B(a) === "团队共享" == !!e.shared)), d = /* @__PURE__ */ N(() => Math.max(1, Math.ceil(B(u).length / 6))), f = /* @__PURE__ */ N(() => Math.min(B(o), B(d))), p = /* @__PURE__ */ N(() => t.kind === "files" ? B(u).slice((B(f) - 1) * 6, B(f) * 6) : B(u));
	dr(() => {
		B(s) !== void 0 && F(o, 1);
	});
	let m = /* @__PURE__ */ N(() => {
		let e = t.today.slice(0, 7), n = (t) => t.date?.slice(0, 7) === e;
		return [
			{
				label: "本月复盘",
				value: t.entries.filter(n).length,
				tone: "blue"
			},
			{
				label: "已完成",
				value: t.entries.filter((e) => n(e) && e.completed).length,
				tone: "green"
			},
			{
				label: "进行中",
				value: t.entries.filter((e) => n(e) && !e.completed).length,
				tone: "orange"
			}
		];
	}), h = new Intl.DateTimeFormat("zh-CN", {
		month: "short",
		day: "numeric"
	});
	function g(e) {
		return e === t.today ? "今天" : h.format(/* @__PURE__ */ new Date(`${e}T12:00`));
	}
	function _(e) {
		return t.kind === "notes" ? W_ : t.kind === "files" ? Mp : e.completed ? mp : V_;
	}
	function v(e) {
		F(a, e, !0), F(o, 1);
	}
	function y(e) {
		t.update({
			...e,
			completed: !e.completed
		});
	}
	var b = i1(), x = I(b), S = I(x);
	K(S, 20, () => B(c), (e) => e, (e, t) => {
		var n = G_(), r = L(n, !0);
		z(() => {
			q(n, "aria-pressed", B(a) === t), W(r, t);
		}), V("click", n, () => v(t)), U(e, n);
	}), j(S), j(x);
	var C = R(x, 2), w = (e) => {
		var t = q_();
		K(t, 21, () => B(m), (e) => e.label, (e, t) => {
			var n = K_(), r = I(n), i = (e) => {
				ap(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				mp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				Ws(e, {
					size: 22,
					"aria-hidden": "true"
				});
			};
			G(r, (e) => {
				B(t).tone === "blue" ? e(i) : B(t).tone === "green" ? e(a, 1) : e(o, -1);
			});
			var s = R(r, 2), c = L(s, !0), l = L(R(s), !0);
			j(n), z(() => {
				eo(n, 1, "review-metric metric-" + B(t).tone), W(c, B(t).value), W(l, B(t).label);
			}), U(e, n);
		}), j(t), U(e, t);
	};
	G(C, (e) => {
		t.kind === "reviews" && e(w);
	});
	var T = R(C, 2), ee = (e) => {
		U(e, J_());
	};
	G(T, (e) => {
		t.kind === "reviews" && e(ee);
	});
	var te = R(T, 2);
	K(te, 21, () => B(p), (e) => e.id, (e, n) => {
		let r = /* @__PURE__ */ N(() => _(B(n)));
		var i = e1(), a = I(i);
		Za(I(a), () => B(r), (e, t) => {
			t(e, {
				size: 21,
				"aria-hidden": "true"
			});
		}), j(a);
		var o = R(a, 2), s = I(o), c = L(s, !0), u = R(s), d = (e) => {
			var t = Y_(), r = L(t, !0);
			z((e) => W(r, e), [() => [B(n).detail, B(n).fileName === B(n).title ? void 0 : B(n).fileName].filter(Boolean).join(" · ")]), U(e, t);
		};
		G(u, (e) => {
			(B(n).detail || B(n).fileName && B(n).fileName !== B(n).title) && e(d);
		}), j(o);
		var f = R(o, 2), p = I(f), m = L(p, !0), h = R(p, 2), v = (e) => {
			U(e, X_());
		}, b = /* @__PURE__ */ N(() => t.kind === "files" && !B(n).fileData?.startsWith("data:"));
		G(h, (e) => {
			B(b) && e(v);
		});
		var x = R(h, 2), S = (e) => {
			var t = Z_(), r = L(t, !0);
			z((e) => {
				q(t, "datetime", B(n).date), W(r, e);
			}, [() => g(B(n).date)]), U(e, t);
		};
		G(x, (e) => {
			B(n).date && e(S);
		}), j(f);
		var C = R(f, 2), w = I(C), T = (e) => {
			var t = Q_(), r = I(t), i = (e) => {
				mp(e, {
					size: 17,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				V_(e, {
					size: 17,
					"aria-hidden": "true"
				});
			};
			G(r, (e) => {
				B(n).completed ? e(i) : e(a, -1);
			}), j(t), z(() => {
				q(t, "aria-label", (B(n).completed ? "标记进行中 " : "完成 ") + B(n).title), q(t, "title", B(n).completed ? "标记进行中" : "标记已完成");
			}), V("click", t, () => y(B(n))), U(e, t);
		};
		G(w, (e) => {
			t.kind === "reviews" && e(T);
		});
		var ee = R(w, 2), te = (e) => {
			var t = $_();
			R_(I(t), {
				size: 17,
				"aria-hidden": "true"
			}), j(t), z(() => {
				q(t, "href", B(n).fileData), q(t, "download", B(n).fileName || B(n).title), q(t, "aria-label", "下载 " + B(n).title);
			}), U(e, t);
		}, E = /* @__PURE__ */ N(() => t.kind === "files" && B(n).fileData?.startsWith("data:"));
		G(ee, (e) => {
			B(E) && e(te);
		});
		var ne = R(ee, 2);
		dg(I(ne), {
			size: 17,
			"aria-hidden": "true"
		}), j(ne);
		var re = R(ne, 2);
		fh(I(re), {
			size: 17,
			"aria-hidden": "true"
		}), j(re), j(C), j(i), z((e) => {
			q(i, "id", "pw-item-" + B(n).id), W(c, B(n).title), W(m, e), q(ne, "aria-label", "编辑 " + B(n).title), q(re, "aria-label", "删除 " + B(n).title);
		}, [() => t.kind === "files" ? l(B(n)) : t.kind === "reviews" ? B(n).completed ? "已完成" : "进行中" : B(n).shared ? "团队共享" : "仅自己"]), V("click", ne, () => t.edit(B(n))), V("click", re, () => t.remove(B(n))), U(e, i);
	}, (e) => {
		var n = n1(), r = I(n), i = L(r, !0), a = R(r, 2), o = (e) => {
			var n = t1(), r = I(n);
			dc(r, {
				size: 17,
				"aria-hidden": "true"
			});
			var i = R(r, 1, !0);
			j(n), z(() => W(i, t.kind === "files" ? "上传" : t.kind === "reviews" ? "发起复盘" : "新建纪要")), V("click", n, function(...e) {
				t.create?.apply(this, e);
			}), U(e, n);
		};
		G(a, (e) => {
			!t.entries.length && !B(s) && e(o);
		}), j(n), z(() => W(i, t.entries.length ? "没有匹配的记录" : "暂无记录")), U(e, n);
	}), j(te);
	var E = R(te, 2), ne = (e) => {
		var t = r1(), n = I(t), r = L(n), i = R(n), a = R(i), s = L(a), c = R(a);
		j(t), z(() => {
			W(r, `共 ${B(u).length ?? ""} 项`), i.disabled = B(f) === 1, W(s, `${B(f) ?? ""} / ${B(d) ?? ""}`), c.disabled = B(f) === B(d);
		}), V("click", i, () => F(o, B(f) - 1)), V("click", c, () => F(o, B(f) + 1)), U(e, t);
	};
	G(E, (e) => {
		t.kind === "files" && e(ne);
	}), j(b), z(() => {
		eo(b, 1, "workspace-records workspace-records-" + t.kind), q(b, "aria-label", t.kind === "files" ? "资料归档列表" : t.kind === "reviews" ? "复盘列表" : "工作纪要列表");
	}), U(e, b), tt();
}
aa(["click"]);
// src/WorkspacePeople.svelte
var o1 = /* @__PURE__ */ H("<button type=\"button\"> </button>"), s1 = /* @__PURE__ */ H("<li><span class=\"wp-avatar\" aria-hidden=\"true\"> </span><div class=\"wp-message-body\"><header><strong> </strong><time> </time></header><p> </p><button type=\"button\"> </button></div></li>"), c1 = /* @__PURE__ */ H("<ul class=\"wp-messages\"></ul>"), l1 = /* @__PURE__ */ H("<p class=\"wp-empty\">还没有讨论消息，发出第一条消息吧。</p>"), u1 = /* @__PURE__ */ H("<section class=\"wp-content\" aria-label=\"团队讨论\"><div class=\"wp-list-head\"><h2>团队讨论</h2><span> </span></div> <!> <form class=\"wp-composer\"><label for=\"wp-message\"> </label><textarea id=\"wp-message\" rows=\"3\" maxlength=\"2000\" placeholder=\"写下消息…\"></textarea><div><span> </span><button type=\"submit\">发送消息</button></div></form></section>"), d1 = /* @__PURE__ */ H("<time> </time>"), f1 = /* @__PURE__ */ H("<li><span class=\"wp-notice-mark\" aria-hidden=\"true\">•</span><div><strong> </strong><p> </p></div><!></li>"), p1 = /* @__PURE__ */ H("<ul class=\"wp-notifications\"></ul>"), m1 = /* @__PURE__ */ H("<p class=\"wp-empty\">暂无团队动态</p>"), h1 = /* @__PURE__ */ H("<section class=\"wp-content\" aria-label=\"团队通知\"><div class=\"wp-list-head\"><h2>团队动态</h2><span>来自本地成员、消息与文件记录</span></div> <!></section>"), g1 = /* @__PURE__ */ H("<a>下载</a>"), _1 = /* @__PURE__ */ H("<li><span aria-hidden=\"true\">▤</span><div><strong> </strong><p> </p><p> </p></div><!></li>"), v1 = /* @__PURE__ */ H("<ul class=\"wp-files\"></ul>"), y1 = /* @__PURE__ */ H("<p class=\"wp-empty\">暂无匹配文件</p>"), b1 = /* @__PURE__ */ H("<section class=\"wp-content\" aria-label=\"团队文件\"><div class=\"wp-list-head\"><h2>共享文件</h2><span> </span></div> <!></section>"), x1 = /* @__PURE__ */ H("<div class=\"wp-people\"><nav class=\"wp-tabs\" aria-label=\"团队协同分区\"></nav> <!></div>");
function S1(e, t) {
	et(t, !0);
	let n = Ro(t, "messagesEnabled", 3, !0), r = [
		"讨论",
		"通知",
		"文件"
	], i = /* @__PURE__ */ P("讨论"), a = /* @__PURE__ */ P(""), o = /* @__PURE__ */ N(() => t.query.trim().toLocaleLowerCase()), s = /* @__PURE__ */ N(() => t.messages.filter((e) => !B(o) || `${e.author} ${e.text}`.toLocaleLowerCase().includes(B(o)))), c = /* @__PURE__ */ N(() => t.people.filter((e) => !B(o) || `${e.title} ${e.detail}`.toLocaleLowerCase().includes(B(o)))), l = /* @__PURE__ */ N(() => t.files.filter((e) => !B(o) || `${e.title} ${e.detail} ${e.fileName ?? ""}`.toLocaleLowerCase().includes(B(o)))), u = new Intl.DateTimeFormat("zh-CN", {
		dateStyle: "medium",
		timeStyle: "short"
	}), d = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }), f = /^\d{4}-\d{2}-\d{2}$/;
	function p(e) {
		if (f.test(e)) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r);
		}
		let t = new Date(e);
		return Number.isNaN(t.getTime()) ? null : t;
	}
	function m(e) {
		let t = p(e);
		return t ? (f.test(e) ? d : u).format(t) : e;
	}
	function h(e) {
		let t = p(e.at);
		return {
			...e,
			labelTime: m(e.at),
			datetime: e.at,
			timestamp: t?.getTime() ?? 0
		};
	}
	let g = /* @__PURE__ */ N(() => [
		...t.people.map((e) => h({
			id: `person-${e.id}`,
			label: "成员记录",
			detail: `${e.title} · ${e.detail}`,
			at: e.date ?? ""
		})),
		...n() ? t.messages.map((e) => h({
			id: `message-${e.id}`,
			label: "讨论消息",
			detail: `${e.author}：${e.text}`,
			at: e.at
		})) : [],
		...t.files.map((e) => h({
			id: `file-${e.id}`,
			label: "文件归档",
			detail: e.title,
			at: e.date ?? ""
		}))
	].filter((e) => !B(o) || `${e.label} ${e.detail}`.toLocaleLowerCase().includes(B(o))).sort((e, t) => t.timestamp - e.timestamp));
	function _(e) {
		e.preventDefault();
		let n = B(a).trim();
		n && (t.send(n), F(a, ""));
	}
	function v(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
		return Math.abs(t) % 360;
	}
	var y = x1(), b = I(y);
	K(b, 20, () => r, (e) => e, (e, t) => {
		var n = o1();
		let r;
		var a = L(n, !0);
		z(() => {
			q(n, "aria-pressed", B(i) === t), r = eo(n, 1, "", null, r, { active: B(i) === t }), W(a, t);
		}), V("click", n, () => F(i, t, !0)), U(e, n);
	}), j(b);
	var x = R(b, 2), S = (e) => {
		var n = u1(), r = I(n), i = L(R(I(r)));
		j(r);
		var o = R(r, 2), l = (e) => {
			var n = c1();
			K(n, 21, () => B(s), (e) => e.id, (e, n) => {
				var r = s1(), i = I(r);
				let a;
				var o = L(i, !0), s = R(i), c = I(s), l = I(c), u = L(l, !0), d = R(l), f = L(d, !0);
				j(c);
				var p = R(c), h = L(p, !0), g = R(p);
				let _;
				var y = L(g);
				j(s), j(r), z((e, t, r) => {
					a = no(i, "", a, { "--wp-avatar-hue": e }), W(o, t), W(u, B(n).author), q(d, "datetime", B(n).at), W(f, r), W(h, B(n).text), q(g, "aria-pressed", !!B(n).liked), q(g, "aria-label", B(n).liked ? "取消点赞" : "点赞"), _ = eo(g, 1, "", null, _, { liked: B(n).liked }), W(y, `♥ ${B(n).liked ? "已赞" : "点赞"}`);
				}, [
					() => v(B(n).author),
					() => B(n).author.slice(0, 1),
					() => m(B(n).at)
				]), V("click", g, () => t.toggleLike(B(n).id)), U(e, r);
			}), j(n), U(e, n);
		}, u = (e) => {
			U(e, l1());
		};
		G(o, (e) => {
			B(s).length ? e(l) : e(u, -1);
		});
		var d = R(o, 2), f = I(d), p = L(f), h = R(f);
		Pr(h);
		var g = R(h), y = I(g), b = L(y), x = R(y);
		j(g), j(d), j(n), z((e) => {
			W(i, `${B(c).length ?? ""} 位成员 · ${B(s).length ?? ""} 条消息`), W(p, `以 ${t.owner ?? ""} 的名义发言`), W(b, `${B(a).length ?? ""}/2000`), x.disabled = e;
		}, [() => !B(a).trim()]), ia("submit", d, _), Oo(h, () => B(a), (e) => F(a, e)), U(e, n);
	}, C = (e) => {
		var t = h1(), n = R(I(t), 2), r = (e) => {
			var t = p1();
			K(t, 21, () => B(g), (e) => e.id, (e, t) => {
				var n = f1(), r = R(I(n)), i = I(r), a = L(i, !0), o = L(R(i), !0);
				j(r);
				var s = R(r), c = (e) => {
					var n = d1(), r = L(n, !0);
					z(() => {
						q(n, "datetime", B(t).datetime), W(r, B(t).labelTime);
					}), U(e, n);
				};
				G(s, (e) => {
					B(t).at && e(c);
				}), j(n), z(() => {
					W(a, B(t).label), W(o, B(t).detail);
				}), U(e, n);
			}), j(t), U(e, t);
		}, i = (e) => {
			U(e, m1());
		};
		G(n, (e) => {
			B(g).length ? e(r) : e(i, -1);
		}), j(t), U(e, t);
	}, w = (e) => {
		var t = b1(), n = I(t), r = L(R(I(n)));
		j(n);
		var i = R(n, 2), a = (e) => {
			var t = v1();
			K(t, 21, () => B(l), (e) => e.id, (e, t) => {
				var n = _1(), r = R(I(n)), i = I(r), a = L(i, !0), o = R(i), s = L(o), c = L(R(o), !0);
				j(r);
				var l = R(r), u = (e) => {
					var n = g1();
					z(() => {
						q(n, "href", B(t).fileData), q(n, "download", B(t).fileName || B(t).title);
					}), U(e, n);
				}, d = /* @__PURE__ */ N(() => B(t).fileData?.startsWith("data:"));
				G(l, (e) => {
					B(d) && e(u);
				}), j(n), z(() => {
					W(a, B(t).title), W(s, `${B(t).fileName ?? B(t).category ?? "工作区记录" ?? ""} · ${B(t).date ?? "未记录日期" ?? ""}`), W(c, B(t).detail);
				}), U(e, n);
			}), j(t), U(e, t);
		}, o = (e) => {
			U(e, y1());
		};
		G(i, (e) => {
			B(l).length ? e(a) : e(o, -1);
		}), j(t), z(() => W(r, `${B(l).length ?? ""} 份`)), U(e, t);
	};
	G(x, (e) => {
		B(i) === "讨论" ? e(S) : B(i) === "通知" ? e(C, 1) : e(w, -1);
	}), j(y), U(e, y), tt();
}
aa(["click"]);
// src/WorkspaceSettings.svelte
var C1 = /* @__PURE__ */ H("<div class=\"wp-settings\"><section class=\"wp-settings-group\" aria-labelledby=\"wp-general-title\"><header><h2 id=\"wp-general-title\">通用设置</h2><p>管理工作台显示和启动方式</p></header> <div class=\"wp-setting-row\"><span><strong>界面主题</strong><small>配色和明暗模式会保存在此浏览器</small></span><!></div> <label class=\"wp-setting-row\"><span><strong>工作台名称</strong><small>显示在个人工作台中</small></span><input aria-label=\"工作台名称\" maxlength=\"40\"/></label> <label class=\"wp-setting-row\"><span><strong>紧凑布局</strong><small>减少列表间距，一屏显示更多内容</small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong>启动时打开日历</strong><small>关闭时进入今日工作台</small></span><input type=\"checkbox\"/></label> <div class=\"wp-setting-row wp-static-row\"><span><strong>界面语言</strong></span><span class=\"wp-readonly\">简体中文</span></div></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-notification-title\"><header><h2 id=\"wp-notification-title\">通知设置</h2><p>仅影响本地工作台提醒，不会发送邮件或系统通知</p></header> <label class=\"wp-setting-row\"><span><strong>任务截止提醒</strong><small>在工作台显示到期任务</small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong>团队消息</strong><small>在团队协同的通知页显示讨论动态</small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong>邮件通知</strong><small>本地演示不发送邮件，此项仅保存偏好</small></span><input type=\"checkbox\"/></label></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-advanced-title\"><header><h2 id=\"wp-advanced-title\">高级设置</h2><p>管理此浏览器保存的外观偏好</p></header> <div class=\"wp-setting-row\"><span><strong>外观缓存</strong><small>重置配色和深色模式；不会删除工作记录</small></span><button type=\"button\" class=\"wp-secondary-action\">重置外观</button></div></section> <section class=\"wp-settings-group wp-about\" aria-labelledby=\"wp-about-title\"><header><h2 id=\"wp-about-title\">关于工作台</h2><p>个人工作台 · 本地工作管理工具</p></header> <p>用于整理任务、项目、日程、资料与团队协作记录。工作数据保存在当前浏览器中，不会自动同步到其他设备或发送至服务器。</p></section> <footer class=\"wp-settings-footer\"><span aria-live=\"polite\"> </span><button type=\"button\">保存设置</button></footer></div>");
function w1(e, t) {
	et(t, !0);
	let n = /* @__PURE__ */ P(dn(Hi(() => t.data.name))), r = /* @__PURE__ */ P(dn(Hi(() => t.data.compact))), i = dn(Hi(() => ({
		tasks: t.data.notifications?.tasks ?? !0,
		messages: t.data.notifications?.messages ?? !0,
		email: t.data.notifications?.email ?? !1
	}))), a = /* @__PURE__ */ P(dn(Hi(() => t.data.startInCalendar ?? !1))), o = /* @__PURE__ */ P(!1);
	function s(e) {
		return JSON.stringify(e);
	}
	let c = /* @__PURE__ */ N(() => B(n).trim() || t.data.name), l = /* @__PURE__ */ N(() => ({
		name: B(c),
		compact: B(r),
		notifications: { ...i },
		startInCalendar: B(a)
	})), u = /* @__PURE__ */ P(dn(s(Hi(() => ({
		name: t.data.name,
		compact: t.data.compact,
		notifications: {
			tasks: t.data.notifications?.tasks ?? !0,
			messages: t.data.notifications?.messages ?? !0,
			email: t.data.notifications?.email ?? !1
		},
		startInCalendar: t.data.startInCalendar ?? !1
	}))))), d = /* @__PURE__ */ N(() => s(B(l)) === B(u) ? B(o) ? "saved" : "unchanged" : "dirty");
	function f() {
		if (B(d) !== "dirty") return;
		let e = {
			...B(l),
			notifications: { ...B(l).notifications }
		};
		t.save(e), F(n, e.name, !0), F(u, s(e), !0), F(o, !0);
	}
	var p = C1(), m = I(p), h = R(I(m), 2);
	$f(R(I(h)), {}), j(h);
	var g = R(h, 2), _ = R(I(g));
	bo(_), j(g);
	var v = R(g, 2), y = R(I(v));
	bo(y), j(v);
	var b = R(v, 2), x = R(I(b));
	bo(x), j(b), M(2), j(m);
	var S = R(m, 2), C = R(I(S), 2), w = R(I(C));
	bo(w), j(C);
	var T = R(C, 2), ee = R(I(T));
	bo(ee), j(T);
	var te = R(T, 2), E = R(I(te));
	bo(E), j(te), j(S);
	var ne = R(S, 2), re = R(I(ne), 2), ie = R(I(re));
	j(re), j(ne);
	var D = R(ne, 4), ae = I(D), oe = L(ae, !0), se = R(ae);
	j(D), j(p), z(() => {
		W(oe, B(d) === "saved" ? "设置已保存" : B(d) === "dirty" ? "有未保存的更改" : "设置未更改"), se.disabled = B(d) !== "dirty";
	}), Oo(_, () => B(n), (e) => F(n, e)), ko(y, () => B(r), (e) => F(r, e)), ko(x, () => B(a), (e) => F(a, e)), ko(w, () => i.tasks, (e) => i.tasks = e), ko(ee, () => i.messages, (e) => i.messages = e), ko(E, () => i.email, (e) => i.email = e), V("click", ie, function(...e) {
		t.clearPreferences?.apply(this, e);
	}), V("click", se, f), U(e, p), tt();
}
aa(["click"]);
// src/PersonalWorkbench.svelte
var T1 = /* @__PURE__ */ H("<a><!><span> </span></a>"), E1 = /* @__PURE__ */ H("<button type=\"button\" class=\"pw-search-clear\">清除</button>"), D1 = /* @__PURE__ */ H("<!>新建任务", 1), O1 = /* @__PURE__ */ H("<div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索工作台…\"/><!></div> <!> <!>", 1), k1 = /* @__PURE__ */ H("<li><button><strong> </strong><small> </small></button></li>"), A1 = /* @__PURE__ */ H("<li class=\"pw-empty\">没有找到匹配项目。</li>"), j1 = /* @__PURE__ */ H("<section class=\"pw-card pw-search-results\" aria-label=\"搜索结果\"><ul class=\"pw-records\"></ul></section>"), M1 = /* @__PURE__ */ H("<h1 class=\"sr-only\" tabindex=\"-1\">任务看板</h1>"), N1 = /* @__PURE__ */ H("<p class=\"sr-only\" role=\"status\"> </p>"), P1 = /* @__PURE__ */ H("<p role=\"status\" class=\"pw-muted\">浏览器存储不可用，刷新后会恢复演示数据。</p>"), F1 = /* @__PURE__ */ H("<sup> </sup>"), I1 = /* @__PURE__ */ H("<button type=\"button\"> </button>"), L1 = /* @__PURE__ */ H("<p>暂无到期任务</p>"), R1 = /* @__PURE__ */ H("<label class=\"tl-search\"><!><input type=\"search\"/></label> <button type=\"button\" class=\"tl-bell\" popovertarget=\"ws-reminders\"><!><!></button> <div id=\"ws-reminders\" popover=\"\" class=\"tl-popover\"><h2>截止提醒</h2> <!></div> <button type=\"button\" class=\"tl-profile\" aria-label=\"外观设置\" popovertarget=\"ws-appearance\"><!></button> <div id=\"ws-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1), z1 = /* @__PURE__ */ H("<button class=\"ws-add\" type=\"button\"><!> </button>"), B1 = /* @__PURE__ */ H("<section class=\"ws-panel\" aria-labelledby=\"pw-workspace-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-workspace-title\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!> <!></div></header> <!></section>"), V1 = /* @__PURE__ */ H("<label>日期<input name=\"date\" type=\"date\" required=\"\"/></label> <label>开始时间<input name=\"time\" type=\"time\" required=\"\"/></label> <label>结束时间<input name=\"endTime\" type=\"time\"/></label> <label>地点<input name=\"location\" maxlength=\"80\"/></label> <label>日程范围<select name=\"scope\"><option>我的日程</option><option>团队日程</option><option>共享日程</option></select></label>", 1), H1 = /* @__PURE__ */ H("<label>截止日期<input name=\"date\" type=\"date\"/></label>"), U1 = /* @__PURE__ */ H("<option> </option>"), W1 = /* @__PURE__ */ H("<label>类型<select name=\"category\"></select></label> <label>本地附件（最多 512 KB）<input name=\"file\" type=\"file\"/></label>", 1), G1 = /* @__PURE__ */ H("<label>复盘类型<select name=\"category\"><option>项目复盘</option><option>团队复盘</option><option>个人复盘</option></select></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"completed\"/>已完成</label>", 1), K1 = /* @__PURE__ */ H("<label class=\"pw-check\"><input type=\"checkbox\" name=\"shared\"/>团队共享</label>"), q1 = /* @__PURE__ */ H("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label> <!> <!>", 1), J1 = /* @__PURE__ */ H("<p class=\"ws-form-error\" role=\"alert\"> </p>"), Y1 = /* @__PURE__ */ H("<form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <!> <div class=\"pw-actions\"><!><!></div></form>"), X1 = /* @__PURE__ */ H("<div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!>个人工作台</a> <button class=\"pw-menu\" type=\"button\" aria-label=\"工作台菜单\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> 菜单</button> <nav class=\"pw-nav pw-nav-desktop\" aria-label=\"工作台菜单\"><!></nav> <svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg></aside> <main class=\"pw-main\"><!> <!> <!> <!></main></div> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\">工作台菜单</h2><button type=\"button\">关闭</button></div> <nav class=\"pw-nav\" aria-label=\"工作台菜单\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><!></dialog>", 1);
function Z1(e, t) {
	et(t, !0);
	let n = (e) => {
		var t = va();
		K(Cn(t), 17, () => a, (e) => e.id, (e, t) => {
			var n = T1(), r = I(n);
			Za(r, () => B(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = L(R(r), !0);
			j(n), z(() => {
				q(n, "href", "#" + B(t).id), q(n, "aria-current", B(g) === B(t).id ? "location" : void 0), W(i, B(t).name);
			}), V("click", n, (e) => be(e, B(t).id)), U(e, n);
		}), U(e, t);
	}, r = (e, t = f) => {
		var n = O1(), r = Cn(n), i = I(r);
		ac(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = R(i);
		bo(a);
		var o = R(a), s = (e) => {
			var t = E1();
			V("click", t, () => {
				F(E, ""), document.querySelector(".pw-board-actions input")?.focus();
			}), U(e, t);
		};
		G(o, (e) => {
			B(E) && e(s);
		}), j(r);
		var c = R(r, 2);
		$f(c, {});
		var l = R(c, 2), u = (e) => {
			Yf(e, {
				onclick: () => A("tasks"),
				children: (e, t) => {
					var n = D1();
					dc(Cn(n), {
						size: 16,
						"aria-hidden": "true"
					}), M(), U(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		G(l, (e) => {
			t() && e(u);
		}), Oo(a, () => B(E), (e) => F(E, e)), U(e, n);
	}, i = (e) => {
		var t = j1(), n = I(t);
		K(n, 21, () => B(re), (e) => e.panel + e.id, (e, t) => {
			var n = k1(), r = I(n), i = I(r), o = L(i, !0), s = L(R(i));
			j(r), j(n), z((e) => {
				W(o, B(t).label), W(s, `${e ?? ""} · ${B(t).detail ?? ""}`);
			}, [() => a.find((e) => e.id === B(t).panel)?.name]), V("click", r, () => k(B(t).panel, { itemId: B(t).id })), U(e, n);
		}, (e) => {
			U(e, A1());
		}), j(n), j(t), U(e, t);
	}, a = [
		{
			id: "today",
			name: "今日工作台",
			icon: ks
		},
		{
			id: "tasks",
			name: "任务清单",
			icon: Ms
		},
		{
			id: "board",
			name: "任务看板",
			icon: Fs
		},
		{
			id: "calendar",
			name: "日历视图",
			icon: Ws
		},
		{
			id: "projects",
			name: "项目看板",
			icon: Rs
		},
		{
			id: "files",
			name: "资料归档",
			icon: Vs
		},
		{
			id: "schedule",
			name: "日程安排",
			icon: Ws
		},
		{
			id: "reviews",
			name: "复盘中心",
			icon: qs
		},
		{
			id: "notes",
			name: "工作纪要",
			icon: Xs
		},
		{
			id: "people",
			name: "团队协同",
			icon: $s
		},
		{
			id: "settings",
			name: "系统设置",
			icon: nc
		}
	], o = {
		tasks: "新建任务",
		projects: "新建项目",
		files: "上传",
		schedule: "新建日程",
		reviews: "发起复盘",
		notes: "新建纪要",
		people: "添加成员"
	}, s = {
		files: "分类或来源",
		reviews: "结论与后续行动",
		notes: "要点与待跟进事项",
		people: "角色和职责"
	}, c = {
		calendar: "查看日程安排，规划工作时间",
		projects: "可视化管理项目进度",
		files: "统一管理项目资料与文档",
		schedule: "管理工作日程，合理安排时间",
		reviews: "总结经验，持续改进",
		notes: "记录会议要点，沉淀知识",
		people: "高效协作，共同前进",
		settings: "个性化配置，提升效率"
	};
	function l() {
		let e = location.hash.split("?")[0];
		return a.find((t) => "#" + t.id === e)?.id ?? (e === "#mine" ? "tasks" : !e && B(h).startInCalendar ? "calendar" : "today");
	}
	let u = "#tasks?status=pending";
	function d() {
		let e = new URLSearchParams(location.hash.split("?")[1]).get("scope");
		return e === "due" || e === "urgent" || e === "done" ? e : "";
	}
	let p = /* @__PURE__ */ P(dn(nm())), m = /* @__PURE__ */ P(dn(d())), h = /* @__PURE__ */ P(dn(sm())), g = /* @__PURE__ */ P(dn(l())), _ = /* @__PURE__ */ P(dn(new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "")), v = /* @__PURE__ */ P(void 0), y = /* @__PURE__ */ P(dn(location.hash === u ? "pending" : "")), b = /* @__PURE__ */ P(dn(location.hash === "#board?view=status" ? "status" : "matrix")), x = /* @__PURE__ */ N(() => a.find((e) => e.id === B(g))), S = /* @__PURE__ */ N(() => B(g) in c ? B(g) : null), C = /* @__PURE__ */ N(() => B(g) === "today" || B(g) === "board" || B(g) === "tasks" ? "tasks" : B(g) === "calendar" ? "schedule" : B(g) in o ? B(g) : null), w = /* @__PURE__ */ P(void 0), T, ee, te = /* @__PURE__ */ P(!1), E = /* @__PURE__ */ P(""), ne = /* @__PURE__ */ N(() => B(E).trim().toLowerCase()), re = /* @__PURE__ */ N(() => B(ne) ? [
		...B(h).tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: e.status
		})),
		...B(h).projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...B(h).schedule.map((e) => ({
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
		].flatMap((e) => B(h)[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(B(ne))) : []), ie, D, ae, oe = /* @__PURE__ */ P(void 0), se = /* @__PURE__ */ P(void 0), O = /* @__PURE__ */ P(0), ce = /* @__PURE__ */ P("projects"), le = /* @__PURE__ */ P(0), ue = /* @__PURE__ */ P(void 0), de = /* @__PURE__ */ P(""), fe = /* @__PURE__ */ P(!1), pe = /* @__PURE__ */ P(void 0), me = /* @__PURE__ */ N(() => B(h).notifications?.tasks === !1 ? [] : B(h).tasks.filter((e) => e.status !== "已完成" && e.dueDate && e.dueDate <= B(p))), he = /* @__PURE__ */ P(""), ge = /* @__PURE__ */ P(!0);
	dr(() => {
		try {
			localStorage.setItem(tm, JSON.stringify(B(h)));
		} catch {
			F(ge, !1);
		}
	}), dr(() => {
		let e = window.setInterval(_e, 6e4);
		return () => window.clearInterval(e);
	});
	function _e() {
		F(p, nm(), !0);
	}
	function ve() {
		T.open && !ee.getClientRects().length && (T.close(), B(w)?.focus());
	}
	function ye() {
		F(g, l(), !0), F(y, location.hash === u ? "pending" : "", !0), F(m, d(), !0), F(_, B(g) === "tasks" ? new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "" : "", !0), F(b, location.hash === "#board?view=status" ? "status" : "matrix", !0), T.open && T.close(), F(E, ""), F(he, "");
	}
	async function k(e, { create: t = !1, itemId: n, pending: r = !1, scope: i = "" } = {}) {
		let a = r ? u : i ? `#${e}?scope=${i}` : "#" + e;
		a !== location.hash && (e !== "today" || location.hash || B(h).startInCalendar) && history.pushState(null, "", a), ye(), await Li(), n && B(v) && e === "tasks" ? await B(v).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? B(w))?.focus(), t && B(C) && await A(B(C)));
	}
	function be(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), k(t));
	}
	async function A(e, t, n, r, i) {
		if (e === "tasks") {
			ae = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, F(oe, t, !0), F(se, n, !0), sn(O), await Li(), D.showModal(), D.querySelector("input[name=title]")?.focus();
			return;
		}
		F(ce, e, !0), F(ue, r, !0), F(de, ""), sn(le), await Li();
		let a = ie.querySelector("input[name=date]");
		a && (a.value = i ?? (e === "schedule" ? nm() : "")), ie.showModal();
	}
	async function xe(e) {
		if (e.preventDefault(), B(fe)) return;
		let t = e.currentTarget, n = new FormData(t), r = (e) => String(n.get(e) ?? "").trim(), i = B(ce), a = B(ue), o = n.get("file"), s = r("title") || (i === "files" && o instanceof File ? o.name : ""), c = r("detail");
		if (!s) {
			F(de, "请输入名称或选择文件。");
			return;
		}
		let l = a?.id ?? crypto.randomUUID();
		if (F(de, ""), i === "projects") B(h).projects.push({
			id: l,
			name: s,
			detail: c,
			dueDate: r("date") || void 0
		});
		else if (i === "schedule") {
			let e = r("time"), t = r("endTime");
			if (t && t <= e) {
				F(de, "结束时间必须晚于开始时间。");
				return;
			}
			let n = r("scope");
			B(h).schedule.push({
				id: l,
				date: r("date"),
				time: e,
				endTime: t,
				title: s,
				location: r("location"),
				scope: n === "team" || n === "shared" ? n : "mine"
			}), B(h).schedule.sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time));
		} else {
			let e = {
				...a,
				id: l,
				title: s,
				detail: c,
				date: a?.date ?? nm()
			};
			if (i === "notes" && (e.shared = n.has("shared")), i === "reviews" && (e.completed = n.has("completed"), e.category = r("category")), i === "files" && (e.category = r("category"), o instanceof File && o.name)) {
				if (o.size > 524288) {
					F(de, "本地附件不能超过 512 KB。");
					return;
				}
				F(fe, !0);
				try {
					e.fileData = await new Promise((e, t) => {
						let n = new FileReader();
						n.onload = () => e(String(n.result)), n.onerror = () => t(n.error), n.readAsDataURL(o);
					});
				} catch {
					F(de, "无法读取附件，请重新选择。");
					return;
				} finally {
					F(fe, !1);
				}
				e.fileName = o.name;
				let t = B(h).files.filter((e) => e.id !== l);
				try {
					localStorage.setItem(tm, JSON.stringify({
						...B(h),
						files: [...t, e]
					}));
				} catch {
					F(de, "浏览器空间不足，未保存附件。");
					return;
				}
			}
			a ? Object.assign(a, e) : B(h)[i].push(e);
		}
		ie.close(), F(he, "已保存：" + s);
	}
	function Se(e, t) {
		window.confirm(`删除「${t.title}」？此操作无法撤销。`) && (B(h)[e] = B(h)[e].filter((e) => e.id !== t.id), F(he, "已移除：" + t.title));
	}
	function Ce(e) {
		let t = {
			id: crypto.randomUUID(),
			author: B(h).name,
			text: e,
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		B(h).messages = [...B(h).messages ?? [], t];
	}
	function we(e) {
		let t = B(h).messages?.find((t) => t.id === e);
		t && (t.liked = !t.liked);
	}
	function Te(e) {
		Object.assign(B(h), e), F(he, "设置已保存");
	}
	function Ee() {
		try {
			localStorage.removeItem("portico.ssr-svelte.appearance");
		} catch {
			F(he, "无法清理外观缓存");
			return;
		}
		window.dispatchEvent(new StorageEvent("storage", { key: "portico.ssr-svelte.appearance" })), F(he, "已恢复默认外观，工作记录未受影响");
	}
	function De(e) {
		B(se) ? Object.assign(B(se), e) : B(h).tasks.push({
			...e,
			id: crypto.randomUUID(),
			status: B(oe)?.status ?? "待办",
			createdOn: nm()
		}), D.close(), F(he, "已保存：" + e.title);
	}
	function Oe(e, t) {
		let n = B(h).tasks.find((t) => t.id === e);
		n && (t.status && t.status !== n.status && (n.completedOn = t.status === "已完成" ? nm() : void 0), Object.assign(n, t));
	}
	function ke(e, t) {
		let n = B(h).tasks.find((t) => t.id === e);
		n && n.status !== t && Oe(e, {
			status: t,
			statusBeforeCompletion: t === "已完成" && n.status !== "已完成" ? n.status : void 0
		});
	}
	function Ae() {
		_e(), B(ge) && F(h, sm(), !0), F(he, "工作台数据已刷新");
	}
	var je = X1();
	ia("popstate", mn, ye), ia("hashchange", mn, ye), ia("focus", mn, _e), ia("resize", mn, ve);
	var Me = Cn(je);
	let Ne;
	var Pe = I(Me), Fe = I(Pe);
	ym(I(Fe), {}), M(), j(Fe);
	var Ie = R(Fe, 2);
	cc(I(Ie), {
		size: 20,
		"aria-hidden": "true"
	}), M(), j(Ie), No(Ie, (e) => ee = e, () => ee);
	var Le = R(Ie, 2);
	n(I(Le)), j(Le), M(2), j(Pe);
	var Re = R(Pe, 2), ze = I(Re), Be = (e) => {
		var t = M1();
		No(t, (e) => F(w, e), () => B(w)), U(e, t);
	};
	G(ze, (e) => {
		B(g) === "board" && e(Be);
	});
	var Ve = R(ze, 2), He = (e) => {
		var t = N1(), n = L(t, !0);
		z(() => W(n, B(he))), U(e, t);
	};
	G(Ve, (e) => {
		B(he) && e(He);
	});
	var Ue = R(Ve, 2), We = (e) => {
		U(e, P1());
	};
	G(Ue, (e) => {
		B(ge) || e(We);
	});
	var Ge = R(Ue, 2), Ke = (e) => {
		{
			let t = /* @__PURE__ */ N(() => B(h).notifications?.tasks);
			No(Ag(e, {
				get tasks() {
					return B(h).tasks;
				},
				get projects() {
					return B(h).projects;
				},
				get today() {
					return B(p);
				},
				get owner() {
					return B(h).name;
				},
				get remindersEnabled() {
					return B(t);
				},
				setStatus: ke,
				createTask: (e, t) => {
					e.focus({ preventScroll: !0 }), A("tasks", t);
				},
				editTask: (e, t) => {
					t.focus({ preventScroll: !0 }), A("tasks", void 0, e);
				},
				get heading() {
					return B(w);
				},
				set heading(e) {
					F(w, e, !0);
				},
				get project() {
					return B(_);
				},
				set project(e) {
					F(_, e, !0);
				},
				get filter() {
					return B(y);
				},
				set filter(e) {
					F(y, e, !0);
				},
				get scope() {
					return B(m);
				},
				set scope(e) {
					F(m, e, !0);
				}
			}), (e) => F(v, e, !0), () => B(v));
		}
	}, qe = (e) => {
		{
			let t = /* @__PURE__ */ N(() => B(ne) ? i : void 0);
			Qh(e, {
				get tasks() {
					return B(h).tasks;
				},
				get projects() {
					return B(h).projects;
				},
				get today() {
					return B(p);
				},
				get initialView() {
					return B(b);
				},
				update: Oe,
				get toolbar() {
					return r;
				},
				get searchResults() {
					return B(t);
				},
				createTask: (e, t, n) => {
					t.focus({ preventScroll: !0 }), A("tasks", {
						...e,
						status: n
					});
				}
			});
		}
	}, Je = (e) => {
		Gm(e, {
			get data() {
				return B(h);
			},
			get today() {
				return B(p);
			},
			open: k,
			refresh: Ae,
			createTask: (e, t) => {
				e.focus({ preventScroll: !0 }), A("tasks", t);
			},
			editTask: (e, t) => {
				t.focus({ preventScroll: !0 }), A("tasks", void 0, e);
			},
			setStatus: ke,
			get heading() {
				return B(w);
			},
			set heading(e) {
				F(w, e, !0);
			}
		});
	}, Ye = (e) => {
		var t = B1(), n = I(t), r = I(n), i = I(r), a = L(i, !0);
		No(i, (e) => F(w, e), () => B(w));
		var s = L(R(i), !0);
		j(r);
		var l = R(r, 2), u = I(l), d = (e) => {
			var t = R1(), n = Cn(t), r = I(n);
			ac(r, {
				size: 20,
				"aria-hidden": "true"
			});
			var i = R(r);
			bo(i), j(n);
			var a = R(n, 2), o = I(a);
			Es(o, {
				size: 23,
				"aria-hidden": "true"
			});
			var s = R(o), c = (e) => {
				var t = F1(), n = L(t, !0);
				z(() => W(n, B(me).length)), U(e, t);
			};
			G(s, (e) => {
				B(me).length && e(c);
			}), j(a);
			var l = R(a, 2);
			K(R(I(l), 2), 17, () => B(me), (e) => e.id, (e, t) => {
				var n = I1(), r = L(n, !0);
				z(() => W(r, B(t).title)), V("click", n, () => {
					B(pe)?.hidePopover(), k("tasks", { itemId: B(t).id });
				}), U(e, n);
			}, (e) => {
				U(e, L1());
			}), j(l), No(l, (e) => F(pe, e), () => B(pe));
			var u = R(l, 2);
			ym(I(u), {}), j(u);
			var d = R(u, 2);
			$f(I(d), {}), j(d), z(() => {
				q(i, "aria-label", "搜索" + B(x).name), q(i, "placeholder", "搜索" + B(x).name + "…"), q(a, "aria-label", `截止提醒 ${B(me).length} 项`);
			}), Oo(i, () => B(E), (e) => F(E, e)), U(e, t);
		};
		G(u, (e) => {
			B(S) !== "settings" && e(d);
		});
		var f = R(u, 2), m = (e) => {
			var t = z1(), n = I(t);
			dc(n, {
				size: 18,
				"aria-hidden": "true"
			});
			var r = R(n, 1, !0);
			j(t), z(() => W(r, o[B(C)])), V("click", t, () => B(C) && A(B(C))), U(e, t);
		};
		G(f, (e) => {
			B(C) && B(S) !== "projects" && B(S) !== "calendar" && e(m);
		}), j(l), j(n);
		var _ = R(n, 2), v = (e) => {
			{
				let t = /* @__PURE__ */ N(() => B(g) === "calendar");
				b_(e, {
					get appointments() {
						return B(h).schedule;
					},
					get today() {
						return B(p);
					},
					get calendar() {
						return B(t);
					},
					get query() {
						return B(E);
					},
					create: (e) => A("schedule", void 0, void 0, void 0, e)
				});
			}
		}, y = (e) => {
			F_(e, {
				get projects() {
					return B(h).projects;
				},
				get tasks() {
					return B(h).tasks;
				},
				get today() {
					return B(p);
				},
				get query() {
					return B(E);
				},
				create: () => A("projects")
			});
		}, b = (e) => {
			let t = /* @__PURE__ */ N(() => B(g));
			var n = va();
			Oa(Cn(n), () => B(t), (e) => {
				a1(e, {
					get kind() {
						return B(t);
					},
					get entries() {
						return B(h)[B(t)];
					},
					get query() {
						return B(E);
					},
					get today() {
						return B(p);
					},
					create: () => A(B(t)),
					edit: (e) => A(B(t), void 0, void 0, e),
					remove: (e) => Se(B(t), e),
					update: (e) => {
						let n = B(h)[B(t)].find((t) => t.id === e.id);
						n && Object.assign(n, e);
					}
				});
			}), U(e, n);
		}, T = (e) => {
			{
				let t = /* @__PURE__ */ N(() => B(h).messages ?? []), n = /* @__PURE__ */ N(() => B(h).notifications?.messages);
				S1(e, {
					get people() {
						return B(h).people;
					},
					get files() {
						return B(h).files;
					},
					get messages() {
						return B(t);
					},
					get owner() {
						return B(h).name;
					},
					get query() {
						return B(E);
					},
					send: Ce,
					toggleLike: we,
					get messagesEnabled() {
						return B(n);
					}
				});
			}
		}, ee = (e) => {
			w1(e, {
				get data() {
					return B(h);
				},
				save: Te,
				clearPreferences: Ee
			});
		};
		G(_, (e) => {
			B(g) === "calendar" || B(g) === "schedule" ? e(v) : B(g) === "projects" ? e(y, 1) : B(g) === "files" || B(g) === "reviews" || B(g) === "notes" ? e(b, 2) : B(g) === "people" ? e(T, 3) : B(g) === "settings" && e(ee, 4);
		}), j(t), z(() => {
			W(a, B(x).name), W(s, c[B(S)]);
		}), U(e, t);
	};
	G(Ge, (e) => {
		B(g) === "tasks" ? e(Ke) : B(g) === "board" ? e(qe, 1) : B(g) === "today" ? e(Je, 2) : B(S) && e(Ye, 3);
	}), j(Re), j(Me);
	var Xe = R(Me, 2), Ze = I(Xe), Qe = R(I(Ze));
	j(Ze);
	var $e = R(Ze, 2);
	n(I($e)), j($e), j(Xe), No(Xe, (e) => T = e, () => T);
	var nt = R(Xe, 2);
	Oa(I(nt), () => B(O), (e) => {
		Jg(e, {
			get projects() {
				return B(h).projects;
			},
			get defaults() {
				return B(oe);
			},
			get existing() {
				return B(se);
			},
			close: () => D.close(),
			save: De
		});
	}), j(nt), No(nt, (e) => D = e, () => D);
	var rt = R(nt, 2);
	Oa(I(rt), () => B(le), (e) => {
		var t = Y1(), n = I(t), r = L(n, !0), i = R(n, 2), a = I(i, !0), c = R(a);
		bo(c), j(i);
		var l = R(i, 2), u = (e) => {
			var t = V1(), n = R(Cn(t), 8), r = R(I(n)), i = I(r);
			i.value = i.__value = "mine";
			var a = R(i);
			a.value = a.__value = "team";
			var o = R(a);
			o.value = o.__value = "shared", j(r), j(n), U(e, t);
		}, d = (e) => {
			var t = q1(), n = Cn(t), r = I(n, !0), i = R(r);
			Pr(i), j(n);
			var a = R(n, 2), o = (e) => {
				U(e, H1());
			};
			G(a, (e) => {
				B(ce) === "projects" && e(o);
			});
			var c = R(a, 2), l = (e) => {
				var t = W1(), n = Cn(t), r = R(I(n));
				K(r, 20, () => [
					"文档",
					"图片",
					"代码",
					"其他"
				], (e) => e, (e, t) => {
					var n = U1(), r = L(n, !0), i = {};
					z(() => {
						W(r, t), i !== (i = t) && (n.__value = i);
					}), U(e, n);
				}), j(r);
				var i;
				so(r), j(n), M(2), z(() => {
					i !== (i = B(ue)?.category ?? "文档") && (r.value = (r.__value = i) ?? "", oo(r, i));
				}), U(e, t);
			}, u = (e) => {
				var t = G1(), n = Cn(t), r = R(I(n)), i;
				so(r), j(n);
				var a = R(n, 2), o = I(a);
				bo(o), M(), j(a), z(() => {
					i !== (i = B(ue)?.category ?? "项目复盘") && (r.value = (r.__value = i) ?? "", oo(r, i)), So(o, B(ue)?.completed);
				}), U(e, t);
			}, d = (e) => {
				var t = K1(), n = I(t);
				bo(n), M(), j(t), z(() => So(n, B(ue)?.shared)), U(e, t);
			};
			G(c, (e) => {
				B(ce) === "files" ? e(l) : B(ce) === "reviews" ? e(u, 1) : B(ce) === "notes" && e(d, 2);
			}), z(() => {
				W(r, B(ce) === "projects" ? "项目说明" : s[B(ce)]), xo(i, B(ue)?.detail ?? "");
			}), U(e, t);
		};
		G(l, (e) => {
			B(ce) === "schedule" ? e(u) : e(d, -1);
		});
		var f = R(l, 2), p = (e) => {
			var t = J1(), n = L(t, !0);
			z(() => W(n, B(de))), U(e, t);
		};
		G(f, (e) => {
			B(de) && e(p);
		});
		var m = R(f, 2), h = I(m);
		Yf(h, {
			variant: "outline",
			get disabled() {
				return B(fe);
			},
			onclick: () => ie.close(),
			children: (e, t) => {
				M(), U(e, _a("取消"));
			},
			$$slots: { default: !0 }
		}), Yf(R(h), {
			type: "submit",
			get disabled() {
				return B(fe);
			},
			children: (e, t) => {
				M(), U(e, _a("保存"));
			},
			$$slots: { default: !0 }
		}), j(m), j(t), z(() => {
			W(r, B(ue) ? "编辑记录" : o[B(ce)]), W(a, B(ce) === "people" ? "姓名" : "名称"), xo(c, B(ue)?.title ?? ""), c.required = B(ce) !== "files";
		}), ia("submit", t, xe), U(e, t);
	}), j(rt), No(rt, (e) => ie = e, () => ie), z(() => {
		Ne = eo(Me, 1, "pw-shell list-shell", null, Ne, {
			compact: B(h).compact,
			"board-shell": B(g) === "board",
			"today-shell": B(g) === "today",
			"workspace-shell": B(S) !== null
		}), q(Ie, "aria-expanded", B(te));
	}), V("click", Fe, (e) => be(e, "today")), V("click", Ie, () => {
		T.showModal(), F(te, !0);
	}), ia("close", Xe, () => F(te, !1)), V("click", Qe, () => T.close()), ia("close", nt, () => ae?.focus({ preventScroll: !0 })), ia("cancel", rt, (e) => {
		B(fe) && e.preventDefault();
	}), U(e, je), tt();
}
aa(["click"]);
// src/main.ts
var Q1 = document.querySelector("#personal-workbench"), $1, e0;
function t0(e) {
	if (e === e0) return;
	e0 = e, $1 &&= (Ta($1), void 0), Q1.replaceChildren();
	let t = (e) => {
		e === "workbench" && localStorage.setItem("auth_demo", "1"), location.hash = e === "workbench" ? "#today" : "#" + e, t0(e);
	};
	e === "login" ? (document.title = "登录 · AutoOwl", $1 = xa(gs, {
		target: Q1,
		props: { switchTo: t }
	})) : e === "register" ? (document.title = "注册 · AutoOwl", $1 = xa(Cs, {
		target: Q1,
		props: { switchTo: t }
	})) : (document.title = "个人工作台 · Portico", $1 = xa(Z1, { target: Q1 }));
}
function n0() {
	let e = location.hash;
	return e === "#login" ? "login" : e === "#register" ? "register" : localStorage.getItem("auth_demo") ? "workbench" : "login";
}
window.addEventListener("hashchange", () => t0(n0())), t0(n0());
