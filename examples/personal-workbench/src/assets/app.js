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
var ve;
function ye(e) {
	if (e === null) throw me(), de;
	return ve = e;
}
function be() {
	return ye(/* @__PURE__ */ Sn(ve));
}
function P(e) {
	if (N) {
		if (/* @__PURE__ */ Sn(ve) !== null) throw me(), de;
		ve = e;
	}
}
function xe(e = 1) {
	if (N) {
		for (var t = e, n = ve; t--;) n = /* @__PURE__ */ Sn(n);
		ve = n;
	}
}
function Se(e = !0) {
	for (var t = 0, n = ve;;) {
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
function Ce(e) {
	if (!e || Mn(e) !== 8) throw me(), de;
	return Hn(e) ?? "";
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
	Ve = [], m(e);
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
var Ge = ~(b | x | y);
function Ke(e, t) {
	e.f = e.f & Ge | t;
}
function qe(e) {
	e.f & 512 || e.edges === null ? Ke(e, y) : Ke(e, x);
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
		r: Kr,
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
		for (var r of n) fr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Xe = t.p, tt(e);
}
function tt(e = {}) {
	return i(e, oe, { value: !0 }), e;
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
	var t = 2 | b;
	return Kr !== null && (Kr.f |= ee), {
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
		v: fe,
		wv: 0,
		parent: Kr,
		ac: null
	};
}
var st = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function F(e) {
	let t = /* @__PURE__ */ ot(e);
	return Yr(t), t;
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
		for (var n = 0; n < t.length; n += 1) wr(t[n]);
	}
}
function ut(e) {
	var t = Kr, n = e.parent;
	if (!zr && n !== null && e.v !== fe && n.f & 24576) return pe(), qe(e), e.v;
	qr(n);
	try {
		return lt(e), Ci(e);
	} finally {
		qr(t);
	}
}
function dt(e) {
	var t = e;
	if (_i(t)) {
		var n = Tt?.records, r = n?.get(t);
		r !== void 0 && mi(r.deps, r.dv) ? (n.delete(t), Ai(t, r)) : ut(t);
	}
}
function ft(e) {
	var t = wt, n = t.get(e);
	if (n !== void 0 || oi !== null && !(e.f & 512) && (n = ui(e), n !== void 0)) return n;
	var r = si, i = Tt, a = Ct.get(e), o = a ?? e, s = a === void 0 ? (e.f & O) !== 0 : a.assigned, c = i.get_record(e);
	return s && !hi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && mi(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && mi(e.deps, e.dv) ? n = e : (ut(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : oi !== null && di(e, n, r), n;
}
function pt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Fi(t), Sr(t));
}
function mt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Ii(t);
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
			for (let e of i) e.f & 1024 || a.schedule(e, x);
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
		e.f ^= y;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= y : i & 4 ? t.push(r) : _i(r) && Ii(r);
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
			r !== 0 && (this.#y(n, n.dv === null ? x : r), Ke(n, y));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Gt(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === fe && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & D) !== 0,
			assigned: (e.f & O) !== 0
		}), a !== void 0 && this.previous.set(e, a)), zr ? St(e) : a !== void 0 && (yt?.reverted_values.set(e, a), yt?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : fi(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ie) !== 0
		};
		this.current.set(e, s), zt && (Bt ??= /* @__PURE__ */ new Set()).add(e), Ct?.set(e, s), n && ci(), wt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Kt(e, s), n || (Mt = null, Nt = 0, this.mark(e, b, i), Mt = null, mr && Yt.size > 0 && Xt === 0 && rn());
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
		Hi(() => {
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
		return (this.#i ??= h()).promise;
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
				if (i || s !== Kr) {
					var l = (c & b) === 0;
					if (mr && c & 131072) this.is_fork || (l && Ke(s, t), Yt.add(s));
					else if (c & 2) {
						l && Ke(s, t);
						var u = s;
						wt?.delete(u), this.mark(u, x, n);
					} else if (l) {
						var d = s;
						c & 16 && Vt !== null && (Ke(d, t), Vt.add(d)), n === null ? this.schedule(d, t) : (Ke(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Et = e, Tt !== null && Tt !== this && e !== Ur) this.#y(e, e.f & 2097152 ? t : x);
		else {
			if (vt !== this && Ur === null) {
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
		e.f & 2048 || Ke(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && bi(i) && !bi(r);
				if (e && !n && (Ai(r, i), r.f & 4194304)) for (let e = ht; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(st);
				Mi(r);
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
		ar(e, Et);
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
		if (!(i.f & 24576) && !_t?.is_skipped(i) && !Ut(i) && _i(i)) {
			Vt = /* @__PURE__ */ new Set();
			var a = ti;
			if (Ii(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Er(i), Vt?.size > 0) {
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
							n.f & 24576 || _t?.is_skipped(n) || Ii(n);
						}
					}
				} finally {
					Ht = s, Vt?.clear(), yt = o;
				}
			}
			if (ti !== a && _t !== null && Bt !== null) for (let e of Bt) {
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
	ci(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | D : e.f & ~D, e.f & 2 && (e.f |= O, qe(e));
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
		Ke(e, y);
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
function I(e, t) {
	let n = Zt(e, t);
	return Yr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Qt(e, t = !1, n = !0) {
	let r = Zt(e);
	return t || (r.equals = Ee), ze && n && Xe !== null && Xe.l !== null && (Xe.l.s ??= []).push(r), r;
}
function $t(e) {
	Ur !== null && (!Wr || Ur.f & 131072) && nt() && Ur.f & 4325394 && (Jr === null || !Jr.has(e)) && Le();
}
function L(e, t, n = !1) {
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
		(e.f & 67110914) == 2050 && ut(e), a.capture(e, t, r, !1, n), nt() && Kr !== null && Kr.f & 1024 && !(Kr.f & 96) && ($r === null ? ei([e]) : $r.push(e));
	} else zr && St(e);
	return t;
}
function rn() {
	qt(an);
}
function an() {
	for (let e of Yt) {
		e.f & 1024 && Ke(e, x);
		let t;
		try {
			t = _i(e);
		} catch {
			t = !0;
		}
		t && Ii(e);
	}
	Yt.clear();
}
function on(e, t = 1) {
	var n = H(e), r = t === 1 ? n++ : n--;
	return tn(e, n), r;
}
function sn(e) {
	en(e, e.v + 1);
}
function cn(e) {
	return (Ct?.get(e) ?? e).v;
}
function ln(e) {
	return ((zr && e.wv <= Br ? yt?.reverted_values.get(e) : void 0) ?? Ct?.get(e) ?? e).v;
}
function un(t) {
	if (typeof t != "object" || !t || ae in t || oe in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ I(0), u = null, d = ri, f = (e) => {
		if (ri === d) return e();
		var t = Ur, n = ri;
		Gr(null), ii(d);
		var r = e();
		return Gr(t), ii(n), r;
	};
	i && r.set("length", /* @__PURE__ */ I(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : fe, n = /* @__PURE__ */ I(e, u);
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
				var e = /* @__PURE__ */ I(n.value, u);
				return r.set(t, e), e;
			}) : en(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			$t(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (en(n, fe), sn(o)), !0;
		},
		get(e, n, i) {
			if (n === ae) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ I(un(s ? e[n] : fe), u)), r.set(n, o)), o !== void 0) {
				var c = H(o);
				return c === fe ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = H(i);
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
			return n !== void 0 || (Kr !== null || Ur !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ I(i ? un(e[t]) : fe, u)), r.set(t, n)), H(n) !== fe) : i;
		},
		set(e, t, n, s) {
			$t(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < cn(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && en(d, fe);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), en(c, un(n)), r.set(t, c));
			else {
				l = cn(c) !== fe;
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
			H(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || ln(t) !== fe;
			});
			for (var [n, i] of r) ln(i) !== fe && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Ie();
		}
	});
}
function dn(e) {
	try {
		if (typeof e == "object" && e && ae in e) return e[ae];
	} catch {}
	return e;
}
function fn(e, t) {
	return Object.is(dn(e), dn(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var pn, mn, hn = Ne, gn = Ne;
function _n() {
	if (pn === void 0) {
		pn = window, mn = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		hn = a(t, "firstChild").get, gn = a(t, "nextSibling").get, u(e) && (e[ce] = void 0, e[se] = null, e[le] = void 0, e.__e = void 0), u(n) && (n[ue] = void 0);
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
function R(e, t) {
	if (!N) return /* @__PURE__ */ xn(e);
	var n = /* @__PURE__ */ xn(ve);
	if (n === null) n = In(ve, yn());
	else if (t && Mn(n) !== 3) {
		var r = yn();
		return Ln(n, r), ye(r), r;
	}
	return t && An(n), ye(n), n;
}
function Cn(e, t = !1) {
	if (!N) {
		var n = /* @__PURE__ */ xn(e);
		return jn(n) && Hn(n) === "" ? /* @__PURE__ */ Sn(n) : n;
	}
	if (t) {
		if (Mn(ve) !== 3) {
			var r = yn();
			return ve && Ln(ve, r), ye(r), r;
		}
		An(ve);
	}
	return ve;
}
function z(e, t = !1) {
	if (!N) return /* @__PURE__ */ xn(e);
	var n = R(e, t);
	return P(e), n;
}
function B(e, t = 1, n = !1) {
	let r = N ? ve : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ Sn(r);
	if (!N) return r;
	if (n) {
		if (Mn(r) !== 3) {
			var a = yn();
			return r === null ? i && Rn(i, a) : Ln(r, a), ye(a), a;
		}
		An(r);
	}
	return ye(r), r;
}
function wn(e) {
	e.textContent = "";
}
function Tn() {
	return Ht !== null && (Kr.f & w) !== 0;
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
function or(e) {
	Kr === null && (Ur === null && je(e), Ae()), zr && ke(e);
}
function sr(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function cr(e, t) {
	var n = Kr;
	n !== null && n.f & 8192 && (e |= S);
	var r = {
		ctx: Xe,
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
		r: rt
	}, i = r;
	if (e & 4) kt === null ? It.ensure().schedule(r, b) : kt.push(r);
	else if (t !== null) {
		try {
			Ii(r);
		} catch (e) {
			throw wr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= E));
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
	return Ke(t, y), t.teardown = e, t;
}
function dr(e) {
	or("$effect");
	var t = Kr.f;
	if (!Ur && t & 32 && Xe !== null && !Xe.i) {
		var n = Xe;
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
	It.ensure();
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
function V(e, t = [], n = [], r = []) {
	it(r, t, n, (t) => {
		cr(8, () => {
			e(...t.map(H));
		});
	});
}
function vr(e, t = 0) {
	return cr(16 | t, e);
}
function yr(e, t = 0) {
	return cr(v | t, e);
}
function br(e) {
	return cr(32 | ee, e);
}
function xr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = zr, r = Br, i = yt, a = Ur;
		Vr(!0), Gr(null);
		try {
			t.call(null);
		} catch (t) {
			ar(t, e.parent);
		} finally {
			Vr(n, r), bt(i), Gr(a);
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
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Tr(e.nodes.start, e.nodes.end), n = !0), e.f |= T, Sr(e, t && !n), Fi(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		xr(e);
	} finally {}
	e.f ^= T, e.f |= C;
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
function Or(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= S;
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
		e.f ^= S, e.f & 1024 || It.ensure().schedule(e, x);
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
		e.autofocus = !0, Ue(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Pr(e) {
	N && /* @__PURE__ */ xn(e) !== null && wn(e);
}
var Fr = !1;
function Ir() {
	Fr || (Fr = !0, Qn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[A]?.();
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
	let i = e[A];
	e[A] = i ? () => {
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
	return Ct === null ? (dt(e), e.wv) : e.f & 2 ? ft(e).wv : (Ct.get(e) ?? e).wv;
}
function mi(e, t) {
	if (e !== null) {
		ai !== 0 && Ct !== null && (ai += t.length, ai > 1e5 && (oi ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (pi(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function hi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (Ct === null ? dt(i) : a = ft(i), a.wv > t) {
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
	return !!(e.f & 4194320) && Tt?.get_record(e) || e;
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
		if (Ct === null) {
			var a = ai !== 0, o = si;
			if (a && (ai += i.length, ai > 1e5 && (oi ??= /* @__PURE__ */ new Map(), !(t & 512) && oi.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (dt(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === si && oi?.set(e, null);
		} else if (!mi(r, i)) return !0;
	}
	return t & 512 && Ke(e, y), !1;
}
function vi(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Jr !== null && Jr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), vi(o, t, n);
		} else t === a && _t.schedule(t, n === void 0 ? b : x);
	}
}
var yi = null;
function bi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function xi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ct === null || t.previous.size === 0 || e.folded.includes(t));
}
function Si(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : Tt !== null && Tt === _t;
}
function Ci(e) {
	var t = Xr, n = Zr, r = Qr, i = $r, a = Ur, o = Jr, s = Xe, c = Wr, l = ri, u = e.f;
	Xr = null, Zr = 0, Qr = null, $r = null, Ur = u & 96 ? null : e, Jr = null, Ze(e.ctx), Wr = !1, ri = ++ni;
	var d = yi;
	yi = null;
	try {
		e.f |= re;
		var f = (0, e.fn)();
		if (e.f |= w, wi(e, u, f, !1), nt() && $r !== null && !Wr && (Xr !== null || Zr > 0) && !(e.f & 6146)) for (var p = 0; p < $r.length; p++) vi($r[p], e);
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
		yi?.signal, e.f ^= re, Xr = t, Zr = n, Qr = r, $r = i, Ur = a, Jr = o, Ze(s), Wr = c, ri = l, yi = d;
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
				assigned: (t & O) !== 0
			};
		} else if (t & 2 && Ct === null && ht !== null && ht.next !== null && Di(e, t), Xr === null && Ct === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && Ti(e, n, r);
		} else Ei(e, t, a, n, r);
	}
}
function Ti(e, t, n) {
	var r = e.f & ~O;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = fi(!0), r = n ? r | D : r & ~D), e.f = r, qe(e);
}
function Ei(e, t, r, i, a) {
	var o = Si(t);
	if (Ct !== null && t & 2) {
		var s = Ct.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Xr !== null || Zr !== c?.length) && (l = Zr === 0 ? Xr : c.slice(0, Zr).concat(Xr ?? []));
	for (var u = !o && Ct === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Oi(f), Ct !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && Ct !== null && t & 2 && Di(e, t);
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
		if (p) for (var _ = ht; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Pi(e, f);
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
			wv: ki(e, y, i, a),
			ac: yi
		} : {
			deps: l,
			dv: u,
			ac: yi
		});
	} else e.deps = l, e.dv = u, t & 2 && (Ti(e, i, a), Tt?.records?.delete(e));
}
function Di(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && _t !== null && _t.is_fork && !i.signal.aborted, o = ht; o !== null; o = o.next) o !== Tt && !o.records?.has(e) && (i === null || a || xi(_t, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & D) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Oi(e) {
	if (Ct === null) return e.wv;
	if (e.f & 2) {
		var t = wt.get(e);
		return t === void 0 ? Qr?.get(e) ?? -1 : t.wv;
	}
	return (Ct.get(e) ?? e).wv;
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
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | D : n.f & ~D) & ~O, qe(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function ji(e) {
	for (var t = ht; t !== null; t = t.next) if (t.records?.has(e)) return !0;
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
		s.f & 512 && (s.f ^= 512, wt?.delete(s)), s.v !== fe && qe(s), pt(s), Fi(s);
	}
}
function Fi(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Pi(e, t[n]);
}
function Ii(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Ke(e, y);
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
	await Promise.resolve(), Lt();
}
function H(e) {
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
		var u = e, d = (u.f & w) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && ai === 0) {
			ai = 1;
			try {
				Ct === null ? dt(u) : l = ft(u);
			} finally {
				li();
			}
		} else Ct === null ? dt(u) : l = ft(u);
		if (l !== void 0 && !(u.f & 512) && Ur !== null && !Wr && Ur.f & 2097152) {
			var f = (Qr ??= /* @__PURE__ */ new Map()).get(u);
			Qr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (mt(u), zi(u));
	} else Ct !== null && (l = Ct.get(e));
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
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Ni(t, e), t.f & 2 && !(t.f & 512) && (mt(t), zi(t));
}
function Bi(e) {
	var t = e.wv > Br ? void 0 : yt?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (yt ?? xt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? Ct?.get(n), o = a === void 0 ? (n.f & O) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & D) !== 0,
		assigned: (n.f & O) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Vi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (ut(n), i = Hr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Vi(e) {
	return (Bi(e) ?? Ct?.get(e) ?? e).wv;
}
function Hi(e) {
	var t = Wr;
	try {
		return Wr = !0, e();
	} finally {
		Wr = t;
	}
}
function Ui(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (ae in e) Wi(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && ae in n && Wi(n);
		}
	}
}
function Wi(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			Wi(e[n], t);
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
function Gi(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Ki = [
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
function qi(e) {
	return Ki.includes(e);
}
var Ji = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Yi = {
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
function Xi(e) {
	return e = e.toLowerCase(), Yi[e] ?? e;
}
[...Ji];
var Zi = ["touchstart", "touchmove"];
function Qi(e) {
	return Zi.includes(e);
}
var $i = [
	"textarea",
	"script",
	"style",
	"title"
];
function ea(e) {
	return $i.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var ta = Symbol("events"), na = Symbol("propagation stopped at"), ra = /* @__PURE__ */ new Set(), ia = /* @__PURE__ */ new Set();
function aa(e, t, n, r = {}) {
	var i = rt != null;
	function a(...e) {
		if (i) return Lr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || fa.call(t, a), r.capture || a[na] !== t) return Lr(() => n?.call(this, a));
	}
	return Qn(t, e, a, r), a;
}
function oa(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = aa(e, t, n, a);
	rt == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ur(() => {
		$n(t, e, o, a);
	});
}
function U(e, t, n) {
	(t[ta] ??= {})[e] = n;
}
function sa(e) {
	for (var t = 0; t < e.length; t++) ra.add(e[t]);
	for (var n of ia) n(e);
}
var ca = /* @__PURE__ */ new Map();
function la(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Qi(i);
				for (let t of [e, document]) {
					var o = ca.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), ca.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, fa, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(ra)), ia.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = ca.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, fa), i.delete(r), i.size === 0 && ca.delete(t)) : i.set(r, a);
		}
		ia.delete(n);
	};
}
var ua = null, da = !1;
function fa(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[na] === t)) {
		n || delete e[na];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		ua = e, da || (da = !0, setTimeout(() => {
			da = !1, ua = null;
		}));
		var c = 0, l = ua === e && e[ta];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[ta] = t;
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
						var g = s[ta]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[na] = t);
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
				s = null, e[ta] = t, delete e.currentTarget, Gr(f), qr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var pa = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ma(e) {
	return pa?.createHTML(e) ?? e;
}
function ha(e) {
	var t = En("template");
	return Xn(t, ma(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function ga(e, t) {
	var n = Kr;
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
		if (N) return ga(ve, null), ve;
		r === void 0 && (r = ha(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ xn(r)));
		var t = Zn(r, !0);
		return n ? ga(/* @__PURE__ */ xn(t), Pn(t)) : ga(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function _a(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (N) return ga(ve, null), ve;
		if (!o) {
			var e = /* @__PURE__ */ xn(ha(a));
			if (i) for (o = Dn(); /* @__PURE__ */ xn(e);) In(o, /* @__PURE__ */ xn(e));
			else o = /* @__PURE__ */ xn(e);
		}
		var t = Zn(o, !0);
		return i ? ga(/* @__PURE__ */ xn(t), Pn(t)) : ga(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function va(e, t) {
	return /* @__PURE__ */ _a(e, t, "svg");
}
function ya(e = "") {
	if (!N) {
		var t = vn(e + "");
		return ga(t, t), t;
	}
	var n = ve;
	return Mn(n) === 3 ? An(n) : (Ln(n, n = yn()), ye(n)), ga(n, n), n;
}
function ba() {
	if (N) return ga(ve, null), ve;
	var e = Dn(), t = On(""), n = bn();
	return In(e, t), In(e, n), ga(t, n), e;
}
function G(e, t) {
	if (N) {
		var n = Kr;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = ve), be();
	} else e !== null && Ln(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var xa = E | ee, Sa = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = N ? ve : null;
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
			if (N) {
				let e = Ce(this.#t);
				if (be(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, xa), N && (this.#e = ve);
	}
	#u() {
		var e = N;
		try {
			this.#a = br(() => this.#r(this.#e));
		} catch (t) {
			e && _e(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Ue(r), t && (this.#s = br(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? ge() : (t = !0, n && Re(), this.#s !== null && Dr(this.#s, () => {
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
		return (this.#i.f & (C | T)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = br(() => {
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
		var t = Kr, n = Ur, r = Xe;
		qr(this.#i), Gr(this.#i), Ze(this.#i.ctx);
		try {
			return It.ensure(), e();
		} finally {
			qr(t), Gr(n), Ze(r);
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
		for (let t of this.#l) Ke(t, b), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function K(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ue] ??= Hn(e)) && (e[ue] = n, Vn(e, `${n}`));
}
function Ca(e, t) {
	return wa(e, t);
}
function wa(e, t) {
	return Ta(e, t);
}
function Ta(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = hr(() => {
		var o = n ?? In(t, bn());
		new Sa(o, { pending: () => {} }, (t) => {
			$e({});
			var n = Xe;
			if (a && (n.c = a), i && (r.$$events = i), N && ga(t, null), l = e(t, r) || tt(), N && (Kr.nodes.end = ve, ve === null || Mn(ve) !== 8 || Hn(ve) !== "]")) throw me(), de;
			et();
		}, s);
		var u = c ? null : la(t);
		return () => {
			if (u?.(), o !== n) {
				var e = Fn(o);
				e && Bn(e, o);
			}
		};
	});
	return Ea.set(l, u), l;
}
var Ea = /* @__PURE__ */ new WeakMap();
function Da(e, t) {
	let n = Ea.get(e);
	return n ? (Ea.delete(e), n(t)) : Promise.resolve();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var Oa = class {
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
			if (n) kr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (kr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), zn(Pn(r.fragment)), Ln(this.anchor, r.fragment), n = r.effect, n.f &= ~ne);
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
		var n = _t, r = Tn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = Dn(), a = bn();
				In(i, a);
				var o = br(() => t(a));
				o.f |= ne, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, br(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else N && (this.anchor = ve), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function q(e, t, n = !1) {
	var r;
	N && (r = ve, be());
	var i = new Oa(e), a = n ? E : 0;
	function o(e, t) {
		if (N) {
			var n = Ce(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Se();
				ye(a), i.anchor = a, _e(!1), i.ensure(e, t), _e(!0);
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
var ka = Symbol("NaN");
function Aa(e, t, n) {
	N && be();
	var r = new Oa(e), i = !nt();
	vr(() => {
		var e = t();
		e !== e && (e = ka), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function ja(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = ja(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Ma() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ja(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function Na(e) {
	return typeof e == "object" ? Ma(e) : e ?? "";
}
var Pa = [..." 	\n\r\f\xA0\v﻿"];
function Fa(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Pa.includes(r[o - 1])) && (s === r.length || Pa.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Ia(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function La(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Ra(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(La)), i && c.push(...Object.keys(i).map(La));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = La(e.substring(l, u).trim());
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
		return r && (n += Ia(r)), i && (n += Ia(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function za(e, t) {
	return t;
}
function Ba(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Dr(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Ha(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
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
		Ha(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function Va(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Ha(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Va(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ne, jr(a, Dn()), a !== e.effect.last && (Za(e, a.prev, a.next), Za(e, e.effect.last, a), Za(e, a, null))) : wr(t[i], n);
	}
}
function Ua(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Wa = /* @__PURE__ */ new WeakMap(), Ga = {};
function Ka() {
	var e = Wa.get(rt ?? Ga);
	if (e) return e;
	var t = bn();
	return Wa.set(rt ?? Ga, t), t;
}
function J(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = N ? ye(/* @__PURE__ */ xn(u)) : In(u, bn());
	}
	N && be();
	var d = null, f = /* @__PURE__ */ ct(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = H(f);
				v.fallback = d, Ja(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= ne, Xa(d, null, c)) : kr(d) : Dr(d, () => {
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
				e ??= Va(v), !e.has(t) && !Ua(v, t) && wr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: vr(() => {
			var e = H(f), t = e.length;
			let r = !1;
			N && Ce(c) === "[!" != (t === 0) && (c = Se(), ye(c), _e(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = _t, v = Tn(), y = 0; y < t; y += 1) {
				N && Mn(ve) === 8 && Hn(ve) === "]" && (c = ve, r = !0, _e(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && nn(S.v, b), S.i && nn(S.i, y), v && _.unskip_effect(S.e)) : (S = Ya(l, m ? c : Ka(), b, x, y, o, n, i), m || (S.e.f |= ne, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = br(() => s(c)) : (d = br(() => s(Ka())), d.f |= ne, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && Oe("", "", ""), N && t > 0 && ye(Se()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && _e(!0), H(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, N && (c = ve);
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
		if (_.f & 8192 && (kr(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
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
		for (let t of e.outrogroups) t.pending.size === 0 && (Ha(e, r(t.done)), e.outrogroups?.delete(t));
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
			Ba(e, w, E);
		}
	}
	o && Ue(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Ya(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Zt(n) : /* @__PURE__ */ Qt(n, !1, !1) : null, l = o & 2 ? Zt(i) : null;
	return {
		v: c,
		i: l,
		e: br(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Xa(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ Sn(r);
		if (Ln(a, r), r === i) return;
		r = o;
	}
}
function Za(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Qa(e, t, ...n) {
	var r = new Oa(e);
	vr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, E);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function $a(e, t, n) {
	var r;
	N && (r = ve, be());
	var i = new Oa(e);
	vr(() => {
		var e = t() ?? null;
		if (N && Ce(r) === "[" != (e !== null)) {
			var a = Se();
			ye(a), i.anchor = a, _e(!1), i.ensure(e, e && ((t) => n(t, e))), _e(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, E);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function eo(e, t, n, r, i, a) {
	let o = N;
	N && be();
	var s = null;
	N && Mn(ve) === 1 && (s = ve, be());
	var c = N ? ve : e, l = new Oa(c, !1);
	vr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? M : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = N;
				if (s = N ? s : En(e, a), ga(s, s), r) {
					var i = null;
					N && ea(e) && In(s, i = On(""));
					var o = N ? /* @__PURE__ */ xn(s) : In(s, bn());
					N && (o === null ? _e(!1) : ye(o)), r(s, o), i && Bn(s, i);
				}
				Kr.nodes.end = s, n || Ln(t, s);
			}
			N && ye(t);
		}), () => {};
	}, E), ur(() => {}), o && (_e(!0), ye(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function to(e, t) {
	var n = void 0, r;
	yr(() => {
		n !== (n = t()) && (r &&= (wr(r), null), n && (r = br(() => {
			gr(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function no(e, t, n, r, i, a) {
	var o = e[ce];
	if (N || o !== n || o === void 0) {
		var s = Fa(n, r, a);
		N && s === qn(e, "class") || (s == null ? Jn(e, "class") : t ? e.className = s : kn(e, "class", s)), e[ce] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && rr(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function ro(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? tr(e, i) : er(e, i, a, r));
	}
}
function io(e, t, n, r) {
	var i = e[le];
	if (N || i !== t) {
		var a = Ra(t, r);
		N && a === qn(e, "style") || (a == null ? Jn(e, "style") : nr(e, a)), e[le] = t;
	} else r && (Array.isArray(r) ? (ro(e, n?.[0], r[0]), ro(e, n?.[1], r[1], "important")) : ro(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function ao(e, t) {
	t ? Yn(e, "selected") || kn(e, "selected", "") : Jn(e, "selected");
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
			ao(c, i ? a.includes(l) : fn(l, r));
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
		for (i of t.options) if (fn(fo(i), n)) {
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
	}), ur(() => {
		t.disconnect();
	});
}
function uo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Rr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), fo);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && fo(o);
		}
		n(a), e.__value = a, _t !== null && r.add(_t);
	}), gr(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(Tt))) {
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
				if (t = !0, Yn(e, "value")) {
					var n = e.value;
					Y(e, "value", null), e.value = n;
				}
				if (Yn(e, "checked")) {
					var r = e.checked;
					Y(e, "checked", null), e.checked = r;
				}
			}
		};
		e[A] = n, Ue(n), Ir();
	}
}
function Co(e, t) {
	var n = Do(e);
	n.value === (n.value = t ?? void 0) || rt == null && typeof t == "string" && e.value === t || Un(e, t);
}
function wo(e, t) {
	var n = Do(e);
	n.checked !== (n.checked = t ?? void 0) && Wn(e, t);
}
function Y(e, t, n, r) {
	var i = Do(e);
	if (!(N && (i[t] = qn(e, t), t === "src" || t === "srcset" || t === "href" && Nn(e) === vo))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Jn(e, t) : typeof n != "string" && ko(e).has(t) ? e[t] = n : (!N || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && kn(e, t, n));
	}
}
function To(e, t, n, r, i = !1, a = !1) {
	N && i && Nn(e) === yo && ("defaultValue" in n || "defaultChecked" in n || So(e));
	var o = Do(e), s = o[go], c = !o[_o];
	let l = N && s;
	l && _e(!1);
	var u = t || {}, d = Nn(e) === bo, f = Nn(e) === xo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Na(n.class) : (r || n[mo]) && (n.class = null), n[ho] && (n.style ??= null);
		var m = ko(e);
		if (rt == null && Nn(e) === yo && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, Y(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") no(e, rt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[mo], n[mo]), u[i] = l, u[mo] = n[mo];
			else if (i === "style") io(e, l, t?.[ho], n[ho]), u[i] = l, u[ho] = n[ho];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Yn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = rt == null && qi(r);
							if (Gi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								$n(e, r, u[n], t), u[n] = null;
							}
							if (v) U(r, e, l), sa([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = aa(r, e, a, t);
							}
						} else if (i === "style") Y(e, i, l);
						else if (i === "autofocus") rt == null ? Nr(e, !!l) : l ? kn(e, i, l) : Jn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || rt != null || typeof l != "string" || e.value !== l) && Un(e, l);
						else if (i === "selected" && d) ao(e, l);
						else {
							var y = i;
							c || (y = Xi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && rt == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Jn(n, y), Gn(n, e), Un(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Jn(n, y), Kn(n, e), Wn(n, r ? e : !1);
									}
								} else Jn(e, i), y === "value" && (e.__value = null);
							} else b && rt != null ? (y === "defaultValue" ? Gn(e, l) : Kn(e, l), y in o && (o[y] = fe)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = fe)) : (rt != null || typeof l != "function") && Y(e, y, l, a);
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
	it(i, n, r, (n) => {
		var r = void 0, i = {}, c = Nn(e) === xo, l = !1;
		if (yr(() => {
			var u = t(...n.map(H)), d = To(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && oo(f, u.defaultValue), "value" in u && co(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || wr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && wr(i[t]), i[t] = br(() => to(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			gr(() => {
				var e = r;
				"defaultValue" in e && oo(u, e.defaultValue), co(u, e.value, !0), lo(u);
			});
		}
		l = !0;
	});
}
function Do(e) {
	return e[se] ??= {
		[go]: Nn(e).includes("-"),
		[_o]: rt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var Oo = /* @__PURE__ */ new Map();
function ko(e) {
	var t = qn(e, "is"), n = t || Nn(e), r = Oo.get(n);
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
	Rr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = Mo(e) ? No(a) : a, n(a), _t !== null && r.add(_t), await Li(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (N && e.defaultValue !== e.value || Hi(t) == null && e.value) && (n(Mo(e) ? No(e.value) : e.value), _t !== null && r.add(_t)), _r(() => {
		var n = t();
		e === document.activeElement && r.has(Tt) || Mo(e) && n === No(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function jo(e, t, n = t) {
	Rr(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (N && e.defaultChecked !== e.checked || Hi(t) == null) && n(e.checked), _r(() => {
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
function Fo(e = tt(), t, n, r) {
	var i = Xe.r, a = Kr;
	return gr(() => {
		var o, s;
		return _r(() => {
			o = s, s = r?.() || [], Hi(() => {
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
	let t = Xe, n = t.l.u;
	if (!n) return;
	let r = () => Ui(t.s);
	if (e) {
		let e = 0, n = {}, i = /* @__PURE__ */ ot(() => {
			let r = !1, i = t.s;
			for (let e in i) i[e] !== n[e] && (n[e] = i[e], r = !0);
			return r && e++, e;
		});
		r = () => H(i);
	}
	n.b.length && pr(() => {
		Lo(t, r), m(n.b);
	}), dr(() => {
		let e = Hi(() => n.m.map(p));
		return () => {
			for (let t of e) typeof t == "function" && t();
		};
	}), n.a.length && dr(() => {
		Lo(t, r), m(n.a);
	});
}
function Lo(e, t) {
	if (e.l.s) for (let t of e.l.s) H(t);
	t();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/utils.js
function Ro(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = Hi(() => e.subscribe(t, n));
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
		if (Te(e, t) && (e = t, n)) {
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
		source: /* @__PURE__ */ Qt(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(Go in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = Ro(e, (e) => {
				i ? r.source.v = e : L(r.source, e);
			}), i = !1;
		}
	}
	return e && Go in n ? Uo(e) : H(r.source);
}
function qo() {
	let e = {};
	function t() {
		ur(() => {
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
	var i = !ze || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ ot(r), H(u)) : (l && (l = !1, c = s ? Hi(r) : r), c);
	let f;
	if (o) {
		var p = ae in e || k in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = Jo(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Pe(t), f(m)));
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
	o && H(y);
	var b = Kr;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? H(y) : i && o ? un(e) : e;
			return L(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return zr && v || b.f & 16384 ? y.v : H(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
_n(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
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
}, as = Symbol("lucide-context"), os = () => Qe(as), ss = /* @__PURE__ */ new Set([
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
]), cs = /* @__PURE__ */ va("<svg><!><!></svg>");
function ls(e, t) {
	$e(t, !0);
	let n = os() ?? {}, r = $o(t, "color", 19, () => n.color ?? "currentColor"), i = $o(t, "size", 19, () => n.size ?? 24), a = $o(t, "width", 19, i), o = $o(t, "height", 19, i), s = $o(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = $o(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = $o(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = $o(t, "iconNode", 19, () => []), d = $o(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Xo(t, ss), m = /* @__PURE__ */ F(() => !!t.children || is(p)), h = /* @__PURE__ */ F(() => rs(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: ts("lucide-icon", n.class),
		hasA11yProp: H(m),
		attributes: p
	})), v = /* @__PURE__ */ F(() => _(H(h), 3)), y = /* @__PURE__ */ F(() => H(v)[1]), b = /* @__PURE__ */ F(() => g(H(v)[2], () => [], !0)), x = /* @__PURE__ */ F(() => ({
		...H(y),
		class: [...H(y).class.split(" "), t.class]
	}));
	var S = cs();
	Eo(S, () => ({ ...H(x) }));
	var C = R(S);
	J(C, 17, () => H(b), za, (e, t) => {
		var n = /* @__PURE__ */ F(() => _(H(t), 2));
		let r = () => H(n)[0], i = () => H(n)[1];
		var a = ba();
		eo(Cn(a), r, !0, (e, t) => {
			Eo(e, () => ({ ...i() }));
		}), G(e, a);
	}), Qa(B(C), () => t.children ?? f), P(S), G(e, S), et();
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
	V(() => Y(i, "transform", `translate(${t() ?? ""} ${n() ?? ""}) scale(${r() ?? ""})`)), G(e, i);
}, Ps = /* @__PURE__ */ va("<g><ellipse cy=\"4\" rx=\"15\" ry=\"4\" fill=\"var(--auth-art-shadow)\" opacity=\".35\"></ellipse><path d=\"M-2 4v-22h4V4z\" fill=\"var(--auth-art-mid)\"></path><path d=\"M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z\" fill=\"url(#auth-tree)\"></path></g>"), Fs = /* @__PURE__ */ va("<path d=\"M29 307 109 281 184 310 105 347Z\" fill=\"var(--auth-art-shadow)\" opacity=\".27\"></path><path d=\"m25 307 86-32 74 27-79 38Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m25 307 81 33v11l-81-32Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m106 340 79-38v12l-79 37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m40 293 69-27 64 23-68 32Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m40 293 65 28v11l-65-27Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m105 321 68-32v12l-68 31Z\" fill=\"var(--auth-art-floor)\"></path><ellipse cx=\"105\" cy=\"298\" rx=\"35\" ry=\"7\" fill=\"var(--auth-art-shadow)\" opacity=\".34\"></ellipse><path d=\"M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z\" fill=\"url(#auth-body)\"></path><path d=\"M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z\" fill=\"url(#auth-body)\"></path><path d=\"M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z\" fill=\"url(#auth-belly)\"></path><path d=\"M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z\" fill=\"url(#auth-body)\"></path><path d=\"M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z\" fill=\"url(#auth-body)\"></path><ellipse cx=\"92\" cy=\"234\" rx=\"17\" ry=\"18\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 92 234)\"></ellipse><ellipse cx=\"117\" cy=\"225\" rx=\"15\" ry=\"17\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 117 225)\"></ellipse><circle cx=\"96\" cy=\"235\" r=\"8\" fill=\"var(--auth-ink)\"></circle><circle cx=\"120\" cy=\"226\" r=\"7\" fill=\"var(--auth-ink)\"></circle><circle cx=\"98\" cy=\"232\" r=\"2.5\" fill=\"var(--auth-art-white)\"></circle><circle cx=\"122\" cy=\"224\" r=\"2.4\" fill=\"var(--auth-art-white)\"></circle><path d=\"M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z\" fill=\"var(--avatar-beak)\"></path><path d=\"M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z\" fill=\"var(--avatar-beak)\"></path><path d=\"m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z\" fill=\"var(--auth-art-mid)\" opacity=\".57\"></path>", 1), Is = /* @__PURE__ */ va("<path d=\"m15 294 91-31 86 27-89 42Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m15 294 88 38v9l-88-37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m103 332 89-42v9l-89 42Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m86 288 24-10 24 9-23 11Z\" fill=\"var(--auth-art-mid)\"></path><path d=\"m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m104 273 9-4v20l-9 4Z\" fill=\"var(--auth-art-mid)\"></path><g transform=\"matrix(1 -.34 0 1 49 203)\"><rect x=\"-9\" y=\"4\" width=\"106\" height=\"85\" rx=\"8\" fill=\"var(--auth-art-mid)\"></rect><rect width=\"106\" height=\"85\" rx=\"8\" fill=\"url(#auth-plinth)\"></rect><path d=\"M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z\" fill=\"var(--auth-art-white)\"></path><path d=\"M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17\" stroke=\"var(--auth-art-highlight)\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><g fill=\"var(--auth-art-highlight)\"><circle cx=\"21\" cy=\"28\" r=\"4\"></circle><circle cx=\"21\" cy=\"45\" r=\"4\"></circle><circle cx=\"21\" cy=\"62\" r=\"4\"></circle><circle cx=\"91\" cy=\"8\" r=\"2\"></circle><circle cx=\"97\" cy=\"8\" r=\"2\"></circle></g><path d=\"M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z\" fill=\"var(--auth-art-mid)\"></path></g><ellipse cx=\"65\" cy=\"196\" rx=\"12\" ry=\"13\" fill=\"url(#auth-body)\" transform=\"rotate(20 65 196)\"></ellipse><path d=\"m60 196 4 4 6-8\" stroke=\"var(--auth-art-white)\" fill=\"none\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), Ls = /* @__PURE__ */ W("<div class=\"auth-brand\"><div class=\"auth-brand-top\"><svg class=\"auth-owl-logo\" viewBox=\"0 0 40 38\" aria-hidden=\"true\"><path d=\"m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z\" fill=\"var(--auth-logo-fill)\"></path><path d=\"M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z\" fill=\"var(--auth-art-white)\"></path><circle cx=\"13\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><circle cx=\"27\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><path d=\"m16 25 4-3 4 3-4 6Z\" fill=\"var(--avatar-beak)\"></path></svg> <p class=\"auth-wordmark\">AutoOwl</p> <p> </p></div> <svg class=\"auth-scene\" viewBox=\"0 0 196 458\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"auth-tree\" x2=\".9\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-mid)\"></stop></linearGradient><linearGradient id=\"auth-plinth\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient><linearGradient id=\"auth-body\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-deep)\"></stop></linearGradient><linearGradient id=\"auth-belly\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient></defs><path d=\"M0 250q59-14 100 5t96-19v222H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".23\"></path><path d=\"M0 344q47 4 104 25t92 16v73H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".43\"></path><path d=\"M0 417q37-8 88-28t108-14v83H0Z\" fill=\"var(--auth-art-white)\" opacity=\".55\"></path><path d=\"M55 458q54-51 141-63v63Z\" fill=\"var(--auth-art-highlight)\" opacity=\".28\"></path><!><!><!><!><!><path d=\"m157 343 8-4 8 3-8 5Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z\" fill=\"var(--auth-art-mid)\" opacity=\".65\"></path></svg></div>");
function Rs(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = $o(t, "register", 3, !1);
	var o = Ls(), s = R(o), c = z(B(R(s), 4), !0);
	P(s);
	var l = B(s, 2), u = B(R(l), 5), d = (e) => {
		var t = Fs();
		xe(21), G(e, t);
	}, f = (e) => {
		var t = Is();
		xe(8), G(e, t);
	};
	q(u, (e) => {
		a() ? e(d) : e(f, -1);
	});
	var p = B(u);
	Ns(p, () => 30, () => 397, () => .9);
	var m = B(p);
	Ns(m, () => 64, () => 394, () => .49);
	var h = B(m);
	Ns(h, () => a() ? 39 : 24, () => a() ? 300 : 284, () => .48), Ns(B(h), () => a() ? 170 : 179, () => a() ? 294 : 270, () => .58), xe(2), P(l), P(o), V((e) => K(c, e), [() => n()(a() ? "开启高效的工作之旅" : "让工作更高效 · 让管理更智能", a() ? "Start your productive journey" : "Work smarter · Manage better")]), G(e, o), et(), i();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
Be();
// src/LanguageSwitch.svelte
var zs = /* @__PURE__ */ W("<select class=\"pw-language\"><option lang=\"zh-CN\">简体中文</option><option lang=\"en\">English</option></select>");
function Bs(e, t) {
	$e(t, !1);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo();
	Io();
	var o = zs(), s = R(o);
	s.value = s.__value = "zh-CN";
	var c = B(s);
	c.value = c.__value = "en", P(o);
	var l;
	lo(o), V((e) => {
		Y(o, "aria-label", e), l !== (l = r()) && (o.value = (o.__value = l) ?? "", co(o, l));
	}, [() => n()("界面语言", "Interface language")]), U("change", o, ({ currentTarget: e }) => Ds(e.value === "en" ? "en" : "zh-CN")), G(e, o), et(), a();
}
sa(["change"]);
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
var Js = /* @__PURE__ */ W("<p class=\"auth-error\" role=\"alert\"> </p>"), Ys = /* @__PURE__ */ W("<p class=\"auth-feedback\" role=\"status\"> </p>"), Xs = /* @__PURE__ */ W("<div class=\"auth-page\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"identifier\" autocomplete=\"username\" autocapitalize=\"none\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"current-password\" required=\"\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <div class=\"auth-options\"><label class=\"auth-check\"><input type=\"checkbox\" name=\"remember\"/> </label> <button type=\"button\" class=\"auth-link\"> </button></div> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function Zs(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(void 0), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(void 0);
	async function l(e) {
		if (e.preventDefault(), H(s)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("identifier") ?? "").trim(), i = String(n.get("password") ?? ""), a = n.has("remember");
		L(s, !0), L(o, void 0), L(c, void 0);
		try {
			await Ws.login({
				identifier: r,
				password: i,
				remember: a
			}), t.switchTo("workbench");
		} catch (e) {
			L(o, (t) => qs(e, t));
		} finally {
			L(s, !1);
		}
	}
	var u = Xs(), d = R(u), f = R(d);
	Rs(f, {});
	var p = B(f, 2), m = R(p);
	Bs(R(m), {}), P(m);
	var h = B(m, 2), g = R(h), _ = z(g, !0), v = B(g, 2), y = z(v, !0), b = B(v, 2), x = (e) => {
		var t = Js(), r = z(t, !0);
		V((e) => K(r, e), [() => H(o)(n())]), G(e, t);
	};
	q(b, (e) => {
		H(o) && e(x);
	});
	var S = B(b, 2), C = (e) => {
		var t = Ys(), r = z(t, !0);
		V((e) => K(r, e), [() => H(c)(n())]), G(e, t);
	};
	q(S, (e) => {
		H(c) && e(C);
	});
	var w = B(S, 2), T = R(w);
	xs(R(T), {
		size: 18,
		"aria-hidden": "true"
	}), P(T);
	var E = B(T);
	Y(E, "spellcheck", !1), P(w);
	var ee = B(w, 2), te = R(ee);
	vs(R(te), {
		size: 18,
		"aria-hidden": "true"
	}), P(te);
	var ne = B(te, 2), re = B(ne, 2), ie = R(re), D = (e) => {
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
	q(ie, (e) => {
		H(a) ? e(D) : e(O, -1);
	}), P(re), P(ee);
	var ae = B(ee, 2), oe = R(ae), k = B(R(oe));
	P(oe);
	var se = B(oe, 2), ce = z(se, !0);
	P(ae);
	var le = B(ae, 2), ue = z(le, !0), A = B(le, 2), j = z(R(A), !0);
	P(A);
	var de = B(A, 2), fe = R(de), M = B(fe, 2), pe = B(M, 2);
	P(de);
	var me = B(de, 2), he = R(me), ge = B(he), N = z(ge, !0);
	P(me), P(h), P(p), P(d), P(u), V((e, t, n, r, i, o, c, l, u, d, f, p, m, h, g, v) => {
		K(_, e), K(y, t), Y(E, "aria-label", n), Y(E, "placeholder", r), Y(ne, "type", H(a) ? "text" : "password"), Y(ne, "aria-label", i), Y(ne, "placeholder", o), Y(re, "aria-label", c), K(k, ` ${l ?? ""}`), K(ce, u), le.disabled = H(s), K(ue, d), K(j, f), Y(fe, "aria-label", p), Y(M, "aria-label", m), Y(pe, "aria-label", h), K(he, `${g ?? ""} `), K(N, v);
	}, [
		() => n()("欢迎回来", "Welcome back"),
		() => n()("登录您的 AutoOwl 账号", "Sign in to your AutoOwl account"),
		() => n()("用户名或邮箱", "Username or email"),
		() => n()("请输入用户名或邮箱", "Enter your username or email"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => H(a) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("记住登录", "Remember me"),
		() => n()("忘记密码？", "Forgot password?"),
		() => H(s) ? n()("登录中…", "Signing in…") : n()("登录", "Sign in"),
		() => n()("或使用以下方式登录", "Or sign in with"),
		() => n()("Apple 登录（不可用）", "Apple sign-in (unavailable)"),
		() => n()("Google 登录（不可用）", "Google sign-in (unavailable)"),
		() => n()("更多登录方式（不可用）", "More sign-in options (unavailable)"),
		() => n()("还没有账号？", "Don't have an account?"),
		() => n()("立即注册", "Sign up now")
	]), oa("submit", h, l), U("click", re, () => L(a, !H(a))), U("click", se, () => L(c, (e) => e("找回密码暂未接入", "Password recovery is not available yet"))), U("click", fe, () => L(c, (e) => e("Apple 登录暂不可用", "Apple sign-in is not available yet"))), U("click", M, () => L(c, (e) => e("Google 登录暂不可用", "Google sign-in is not available yet"))), U("click", pe, () => L(c, (e) => e("其他登录方式暂不可用", "Other sign-in options are not available yet"))), U("click", ge, () => t.switchTo("register")), G(e, u), et(), i();
}
sa(["click"]);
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
var tc = /* @__PURE__ */ W("<p class=\"auth-error\" role=\"alert\"> </p>"), nc = /* @__PURE__ */ W("<p class=\"auth-feedback\" role=\"status\"> </p>"), rc = /* @__PURE__ */ W("<div class=\"auth-page auth-register\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"name\" autocomplete=\"nickname\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"email\" name=\"email\" autocomplete=\"username\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"confirm\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-check auth-terms\"><input type=\"checkbox\" name=\"agreed\"/><span> <button type=\"button\" class=\"auth-link\"> </button> <button type=\"button\" class=\"auth-link\"> </button></span></label> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function ic(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(void 0), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(void 0);
	async function u(e) {
		if (e.preventDefault(), H(c)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("name") ?? "").trim(), i = String(n.get("email") ?? "").trim(), a = String(n.get("password") ?? ""), o = String(n.get("confirm") ?? "");
		if (!r) L(s, (e) => e("请输入用户名", "Enter a username"));
		else if (r.includes("@")) L(s, (e) => e("用户名不能包含 @。", "Usernames cannot contain @."));
		else if (a.length < 8) L(s, (e) => e("密码至少 8 个字符", "Password must be at least 8 characters"));
		else if (a !== o) L(s, (e) => e("两次输入的密码不一致", "Passwords do not match"));
		else if (!n.has("agreed")) L(s, (e) => e("请先同意用户协议和隐私政策", "Please agree to the Terms of Service and Privacy Policy"));
		else {
			L(c, !0), L(s, void 0), L(l, void 0);
			try {
				await Ws.register({
					email: i,
					name: r,
					password: a
				}), t.switchTo("workbench");
			} catch (e) {
				L(s, (t) => qs(e, t));
			} finally {
				L(c, !1);
			}
		}
	}
	var d = rc(), f = R(d), p = R(f);
	Rs(p, { register: !0 });
	var m = B(p, 2), h = R(m);
	Bs(R(h), {}), P(h);
	var g = B(h, 2), _ = R(g), v = z(_, !0), y = B(_, 2), b = z(y, !0), x = B(y, 2), S = (e) => {
		var t = tc(), r = z(t, !0);
		V((e) => K(r, e), [() => H(s)(n())]), G(e, t);
	};
	q(x, (e) => {
		H(s) && e(S);
	});
	var C = B(x, 2), w = (e) => {
		var t = nc(), r = z(t, !0);
		V((e) => K(r, e), [() => H(l)(n())]), G(e, t);
	};
	q(C, (e) => {
		H(l) && e(w);
	});
	var T = B(C, 2), E = R(T);
	xs(R(E), {
		size: 18,
		"aria-hidden": "true"
	}), P(E);
	var ee = B(E);
	P(T);
	var te = B(T, 2), ne = R(te);
	ec(R(ne), {
		size: 18,
		"aria-hidden": "true"
	}), P(ne);
	var re = B(ne);
	P(te);
	var ie = B(te, 2), D = R(ie);
	vs(R(D), {
		size: 18,
		"aria-hidden": "true"
	}), P(D);
	var O = B(D, 2), ae = B(O, 2), oe = R(ae), k = (e) => {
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
	q(oe, (e) => {
		H(a) ? e(k) : e(se, -1);
	}), P(ae), P(ie);
	var ce = B(ie, 2), le = R(ce);
	vs(R(le), {
		size: 18,
		"aria-hidden": "true"
	}), P(le);
	var ue = B(le, 2), A = B(ue, 2), j = R(A), de = (e) => {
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
	q(j, (e) => {
		H(o) ? e(de) : e(fe, -1);
	}), P(A), P(ce);
	var M = B(ce, 2), pe = B(R(M)), me = R(pe), he = B(me), ge = z(he, !0), N = B(he), _e = B(N), ve = z(_e, !0);
	P(pe), P(M);
	var ye = B(M, 2), be = z(ye, !0), xe = B(ye, 2), Se = z(R(xe), !0);
	P(xe);
	var Ce = B(xe, 2), we = R(Ce), Te = B(we, 2), Ee = B(Te, 2);
	P(Ce);
	var De = B(Ce, 2), Oe = R(De), ke = B(Oe), Ae = z(ke, !0);
	P(De), P(g), P(m), P(f), P(d), V((e, t, n, r, i, s, l, u, d, f, p, m, h, g, _, y, x, S, C, w, T, E, te) => {
		K(v, e), K(b, t), Y(ee, "aria-label", n), Y(ee, "placeholder", r), Y(re, "aria-label", i), Y(re, "placeholder", s), Y(O, "type", H(a) ? "text" : "password"), Y(O, "aria-label", l), Y(O, "placeholder", u), Y(ae, "aria-label", d), Y(ue, "type", H(o) ? "text" : "password"), Y(ue, "aria-label", f), Y(ue, "placeholder", p), Y(A, "aria-label", m), K(me, `${h ?? ""} `), K(ge, g), K(N, ` ${_ ?? ""} `), K(ve, y), ye.disabled = H(c), K(be, x), K(Se, S), Y(we, "aria-label", C), Y(Te, "aria-label", w), Y(Ee, "aria-label", T), K(Oe, `${E ?? ""} `), K(Ae, te);
	}, [
		() => n()("注册账号", "Create an account"),
		() => n()("创建您的 AutoOwl 账号", "Create your AutoOwl account"),
		() => n()("用户名", "Username"),
		() => n()("请输入用户名", "Enter your username"),
		() => n()("邮箱地址", "Email address"),
		() => n()("请输入邮箱地址", "Enter your email address"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => H(a) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("确认密码", "Confirm password"),
		() => n()("请再次输入密码", "Enter your password again"),
		() => H(o) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("我已阅读并同意", "I have read and agree to the"),
		() => n()("《用户协议》", "Terms of Service"),
		() => n()("和", "and"),
		() => n()("《隐私政策》", "Privacy Policy"),
		() => H(c) ? n()("注册中…", "Signing up…") : n()("注册", "Sign up"),
		() => n()("或使用以下方式注册", "Or sign up with"),
		() => n()("Apple 注册（不可用）", "Apple sign-up (unavailable)"),
		() => n()("Google 注册（不可用）", "Google sign-up (unavailable)"),
		() => n()("更多注册方式（不可用）", "More sign-up options (unavailable)"),
		() => n()("已有账号？", "Already have an account?"),
		() => n()("立即登录", "Sign in now")
	]), oa("submit", g, u), U("click", ae, () => L(a, !H(a))), U("click", A, () => L(o, !H(o))), U("click", he, () => L(l, (e) => e("用户协议暂未提供", "Terms of Service are not available yet"))), U("click", _e, () => L(l, (e) => e("隐私政策暂未提供", "Privacy Policy is not available yet"))), U("click", we, () => L(l, (e) => e("Apple 注册暂不可用", "Apple sign-up is not available yet"))), U("click", Te, () => L(l, (e) => e("Google 注册暂不可用", "Google sign-up is not available yet"))), U("click", Ee, () => L(l, (e) => e("其他注册方式暂不可用", "Other sign-up options are not available yet"))), U("click", ke, () => t.switchTo("login")), G(e, d), et(), i();
}
sa(["click"]);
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
}), Tp = (...e) => wp(Ma(e)), Ep = Gd({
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
]), Op = /* @__PURE__ */ W("<a><!></a>"), kp = /* @__PURE__ */ W("<button><!></button>");
function Ap(e, t) {
	$e(t, !0);
	let n = $o(t, "variant", 3, "default"), r = $o(t, "size", 3, "default"), i = $o(t, "ref", 15, null), a = $o(t, "href", 3, void 0), o = $o(t, "type", 3, "button"), s = /* @__PURE__ */ Xo(t, Dp);
	var c = ba(), l = Cn(c), u = (e) => {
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
		}), t.class)]), Qa(R(o), () => t.children ?? f), P(o), Fo(o, (e) => i(e), () => i()), G(e, o);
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
		}), t.class)]), Qa(R(a), () => t.children ?? f), P(a), Fo(a, (e) => i(e), () => i()), G(e, a);
	};
	q(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), G(e, c), et();
}
// src/AppearanceControls.svelte
var jp = /* @__PURE__ */ W("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), Mp = /* @__PURE__ */ W("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), Np = /* @__PURE__ */ W("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function Pp(e, t) {
	$e(t, !0);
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
	], c = /* @__PURE__ */ I("forest"), l = /* @__PURE__ */ I(!1), u = /* @__PURE__ */ F(() => H(l) ? "dark" : "light"), d = /* @__PURE__ */ F(() => s.find((e) => e.value === H(c)) ?? s[0]), f, p = /* @__PURE__ */ I(null);
	function m() {
		a.dataset.palette = H(c), a.dataset.theme = H(l) ? "dark" : "light";
	}
	function h() {
		try {
			let [e, t] = (localStorage.getItem(o) ?? "").split(":");
			L(c, s.find((t) => t.value === e)?.value ?? "forest", !0), L(l, t === "dark"), m();
		} catch {}
	}
	function g() {
		m();
		try {
			localStorage.setItem(o, `${H(c)}:${H(l) ? "dark" : "light"}`);
		} catch {}
	}
	h();
	var _ = Np();
	oa("pageshow", pn, (e) => {
		e.persisted && h();
	}), oa("storage", pn, (e) => {
		e.key === o && h();
	});
	var v = R(_);
	Ap(v, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return H(p);
		},
		set ref(e) {
			L(p, e, !0);
		},
		children: (e, t) => {
			var r = jp(), i = Cn(r), a = B(i);
			V((e, t) => {
				Y(i, "data-palette", H(c)), Y(i, "data-theme", H(u)), K(a, ` ${e ?? ""} · ${t ?? ""}`);
			}, [() => n()("配色", "Palette"), () => n()(H(d).zh, H(d).en)]), G(e, r);
		},
		$$slots: { default: !0 }
	});
	var y = B(v, 2), b = R(y);
	J(b, 21, () => s, (e) => e.value, (e, t) => {
		var r = Mp(), i = R(r), a = z(B(i, 2), !0);
		P(r), V((e) => {
			Y(r, "aria-pressed", H(t).value === H(c)), Y(i, "data-palette", H(t).value), Y(i, "data-theme", H(u)), K(a, e);
		}, [() => n()(H(t).zh, H(t).en)]), U("click", r, () => {
			L(c, H(t).value, !0), g(), f.hidePopover(), H(p)?.focus();
		}), G(e, r);
	}), P(b), P(y), Fo(y, (e) => f = e, () => f);
	var x = B(y, 2);
	{
		let e = /* @__PURE__ */ F(() => H(l) ? "default" : "outline");
		Ap(x, {
			id: "theme-mode",
			get variant() {
				return H(e);
			},
			get "aria-pressed"() {
				return H(l);
			},
			onclick: () => {
				L(l, !H(l)), g();
			},
			children: (e, t) => {
				xe();
				var r = ya();
				V((e) => K(r, e), [() => n()("深色模式", "Dark mode")]), G(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	P(_), V((e, t) => {
		Y(_, "aria-label", e), Y(y, "aria-label", t);
	}, [() => n()("外观设置", "Appearance"), () => n()("选择配色", "Choose palette")]), G(e, _), et(), i();
}
sa(["click"]);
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
var Vm = /* @__PURE__ */ W("<li><i aria-hidden=\"true\"></i><span> </span><span> </span></li>"), Hm = /* @__PURE__ */ va("<circle r=\"4.3\"><title> </title></circle>"), Um = /* @__PURE__ */ W("<span> <span class=\"sr-only\"> </span></span>"), Wm = /* @__PURE__ */ W("<p class=\"dash-trend-empty\"> </p>"), Gm = /* @__PURE__ */ W("<section class=\"dash-card dash-distribution\" aria-labelledby=\"dash-distribution-title\"><header><h2 id=\"dash-distribution-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-distribution-body\"><div class=\"dash-donut\"><div><strong> </strong><span> </span></div></div> <ul></ul></div></section> <section class=\"dash-card dash-trend\" aria-labelledby=\"dash-trend-title\"><header><h2 id=\"dash-trend-title\"><!> </h2><span> </span></header> <figure><svg viewBox=\"0 0 428 122\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"dash-trend-fill\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".23\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".025\"></stop></linearGradient></defs><path class=\"dash-trend-grid\" d=\"M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116\"></path><path fill=\"url(#dash-trend-fill)\"></path><path class=\"dash-trend-line\"></path><!><g class=\"dash-trend-value\"><rect x=\"-19\" y=\"-27\" width=\"34\" height=\"19\" rx=\"4\"></rect><path d=\"m-7-8 5 5 5-5Z\"></path><text x=\"-2\" y=\"-14\" text-anchor=\"middle\"> </text></g></svg> <figcaption></figcaption></figure> <!></section>", 1);
function Km(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ F(() => [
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
	]), o = (e) => t.tasks.length ? e / t.tasks.length * 100 : 0, s = /* @__PURE__ */ F(() => o(H(a)[0].count)), c = /* @__PURE__ */ F(() => H(s) + o(H(a)[1].count)), l = /* @__PURE__ */ F(() => Array.from({ length: 7 }, (e, n) => Rm(t.today, n - 6))), u = /* @__PURE__ */ F(() => H(l).map((e) => t.tasks.filter((t) => t.createdOn && t.createdOn <= e).length)), d = /* @__PURE__ */ F(() => Math.max(1, ...H(u))), f = /* @__PURE__ */ F(() => H(u).map((e, t) => ({
		x: 10 + t * 68,
		y: 116 - e * 86 / H(d)
	}))), p = /* @__PURE__ */ F(() => H(f).map(({ x: e, y: t }, n) => {
		if (!n) return `M${e},${t}`;
		let r = H(f)[n - 1], i = (r.x + e) / 2;
		return `C${i},${r.y} ${i},${t} ${e},${t}`;
	}).join(" "));
	var m = Gm(), h = Cn(m), g = R(h), _ = R(g), v = R(_);
	Pm(v, {
		size: 23,
		"aria-hidden": "true"
	});
	var y = B(v, 1, !0);
	P(_);
	var b = B(_), x = R(b);
	Lp(B(x), {
		size: 15,
		"aria-hidden": "true"
	}), P(b), P(g);
	var S = B(g, 2), C = R(S);
	let w;
	var T = R(C), E = R(T), ee = z(E, !0), te = z(B(E), !0);
	P(T), P(C);
	var ne = B(C, 2);
	J(ne, 21, () => H(a), (e) => e.label, (e, t) => {
		var n = Vm(), r = R(n);
		let i;
		var a = B(r), s = z(a, !0), c = z(B(a));
		P(n), V((e) => {
			i = io(r, "", i, { "--dash-dot": H(t).color }), K(s, H(t).label), K(c, `${H(t).count ?? ""} (${e ?? ""}%)`);
		}, [() => Math.round(o(H(t).count))]), G(e, n);
	}), P(ne), P(S), P(h);
	var re = B(h, 2), ie = R(re), D = R(ie), O = R(D);
	jm(O, {
		size: 23,
		"aria-hidden": "true"
	});
	var ae = B(O, 1, !0);
	P(D);
	var oe = z(B(D), !0);
	P(ie);
	var k = B(ie, 2), se = R(k), ce = B(R(se), 2), le = B(ce), ue = B(le);
	J(ue, 17, () => H(f), za, (e, t, r) => {
		var i = Hm(), a = z(R(i));
		P(i), V((e) => {
			Y(i, "cx", H(t).x), Y(i, "cy", H(t).y), K(a, `${H(l)[r] ?? ""}：${H(u)[r] ?? ""}${e ?? ""}`);
		}, [() => n()("项", "tasks")]), G(e, i);
	});
	var A = B(ue), j = z(B(R(A), 2), !0);
	P(A), P(se);
	var de = B(se, 2);
	J(de, 22, () => H(l), (e) => e, (e, t, r) => {
		var i = Um(), a = R(i, !0), o = z(B(a));
		P(i), V((e, t) => {
			K(a, e), K(o, `：${H(u)[H(r)] ?? ""} ${t ?? ""}`);
		}, [() => t.slice(5).replace("-", "/"), () => n()("项", "tasks")]), G(e, i);
	}), P(de), P(k);
	var fe = B(k, 2), M = (e) => {
		var t = Wm(), r = z(t, !0);
		V((e) => K(r, e), [() => n()("暂无带创建日期的任务", "No tasks with creation dates")]), G(e, t);
	};
	q(fe, (e) => {
		t.tasks.length && !H(u)[6] && e(M);
	}), P(re), V((e, n, r, i, a) => {
		K(y, e), K(x, `${n ?? ""} `), w = io(C, "", w, { "--dash-ring": t.tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${H(s)}%, var(--dash-green-fill) ${H(s)}% ${H(c)}%, var(--dash-orange-fill) ${H(c)}% 100%)` : "var(--dash-track)" }), K(ee, t.tasks.length), K(te, r), K(ae, i), K(oe, a), Y(ce, "d", `${H(p)} L418,116 L10,116 Z`), Y(le, "d", H(p)), Y(A, "transform", `translate(418 ${H(f)[6].y})`), K(j, H(u)[6]);
	}, [
		() => n()("任务分布", "Task distribution"),
		() => n()("查看详情", "View details"),
		() => n()("总任务", "Total tasks"),
		() => n()("近7天工作趋势", "7-day work trend"),
		() => n()("累计新建", "Created total")
	]), U("click", b, function(...e) {
		t.details?.apply(this, e);
	}), G(e, m), et(), i();
}
sa(["click"]);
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
var Xm = /* @__PURE__ */ va("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function Zm(e) {
	var t = Xm();
	Y(t, "viewBox", "0 0 64 64"), G(e, t);
}
// src/TaskToolbar.svelte
var Qm = /* @__PURE__ */ W("<a href=\"#today\" aria-current=\"page\"><!> </a>"), $m = /* @__PURE__ */ W("<a href=\"#tasks\" aria-current=\"page\"><!> </a>"), eh = /* @__PURE__ */ W("<header class=\"tl-top\"><nav><a href=\"#board?view=status\"><!> </a> <a href=\"#board\"><!> </a> <!> <a href=\"#calendar\"><!> </a></nav> <div class=\"tl-top-actions\"><label class=\"tl-search\"><!><input type=\"search\"/></label> <!> <button type=\"button\" class=\"tl-profile\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div></div></header>");
function th(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = $o(t, "dashboard", 3, !1), o = $o(t, "query", 15, "");
	var s = eh(), c = R(s), l = R(c), u = R(l);
	Ym(u, {
		size: 23,
		"aria-hidden": "true"
	});
	var d = B(u, 1, !0);
	P(l);
	var f = B(l, 2), p = R(f);
	gm(p, {
		size: 23,
		"aria-hidden": "true"
	});
	var m = B(p, 1, !0);
	P(f);
	var h = B(f, 2), g = (e) => {
		var t = Qm(), r = R(t);
		Tc(r, {
			size: 23,
			"aria-hidden": "true"
		});
		var i = B(r, 1, !0);
		P(t), V((e) => K(i, e), [() => n()("今日工作台", "Today's workspace")]), G(e, t);
	}, _ = (e) => {
		var t = $m(), r = R(t);
		Sm(r, {
			size: 23,
			"aria-hidden": "true"
		});
		var i = B(r, 1, !0);
		P(t), V((e) => K(i, e), [() => n()("任务清单", "Task list")]), G(e, t);
	};
	q(h, (e) => {
		a() ? e(g) : e(_, -1);
	});
	var v = B(h, 2), y = R(v);
	Tc(y, {
		size: 23,
		"aria-hidden": "true"
	});
	var b = B(y, 1, !0);
	P(v), P(c);
	var x = B(c, 2), S = R(x), C = R(S);
	Bc(C, {
		size: 21,
		"aria-hidden": "true"
	});
	var w = B(C);
	So(w), P(S);
	var T = B(S, 2);
	Qa(T, () => t.reminderBell);
	var E = B(T, 2);
	Zm(R(E), {}), P(E);
	var ee = B(E, 2);
	Pp(R(ee), {}), P(ee), P(x), P(s), V((e, t, n, r, i, a, o) => {
		Y(c, "aria-label", e), K(d, t), K(m, n), K(b, r), Y(w, "aria-label", i), Y(w, "placeholder", a), Y(E, "aria-label", o);
	}, [
		() => n()("任务视图", "Task views"),
		() => n()("任务看板", "Task board"),
		() => n()("重要·紧急矩阵", "Urgent/important matrix"),
		() => n()("日历视图", "Calendar"),
		() => n()("搜索任务", "Search tasks"),
		() => n()("搜索任务…", "Search tasks…"),
		() => n()("外观设置", "Appearance settings")
	]), U("input", w, function(...e) {
		t.searchChanged?.apply(this, e);
	}), Ao(w, o), G(e, s), et(), i();
}
sa(["input"]);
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
function dh(e, t, n) {
	let r = new Notification(e, {
		body: t,
		tag: n
	});
	return r.onclick = () => {
		r.close(), window.focus();
	}, r;
}
var fh = new TextEncoder();
function ph(e) {
	let t = 0, n = "";
	for (let r of e) {
		let e = fh.encode(r).length;
		t + e > 75 && (n += "\r\n ", t = 1), n += r, t += e;
	}
	return n;
}
function mh(e) {
	return e.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}
function hh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}
function gh(e, t) {
	if (e.dueAt == null) return null;
	let n = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Portico//Personal Workbench//ZH",
		"BEGIN:VEVENT",
		`UID:${mh(e.id)}@personal-workbench.portico`,
		`DTSTAMP:${hh(t)}`,
		`DTSTART:${hh(e.dueAt)}`,
		`SUMMARY:${mh(e.title)}`
	];
	if (e.description && n.push(`DESCRIPTION:${mh(e.description)}`), e.reminderMinutes != null) {
		let t = e.reminderMinutes;
		n.push("BEGIN:VALARM", `TRIGGER:${t === 0 ? "PT0M" : `-PT${t}M`}`, "ACTION:DISPLAY", `DESCRIPTION:${mh(e.title)}`, "END:VALARM");
	}
	return [
		...n,
		"END:VEVENT",
		"END:VCALENDAR",
		""
	].map(ph).join("\r\n");
}
function _h(e) {
	let t = Math.abs(e);
	return `UTC${e < 0 ? "−" : "+"}${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function vh(e) {
	let t = gh(e, Math.floor(Date.now() / 1e3));
	if (t == null) return;
	let n = URL.createObjectURL(new Blob([t], { type: "text/calendar;charset=utf-8" })), r = document.createElement("a");
	r.href = n, r.download = `workbench-${e.id}.ics`, r.click(), window.setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
// src/Overview.svelte
var yh = /* @__PURE__ */ W("<li><button type=\"button\"><strong> </strong><small> </small></button></li>"), bh = /* @__PURE__ */ W("<li class=\"dash-empty\"> </li>"), xh = /* @__PURE__ */ W("<section class=\"dash-card dash-search-results\" aria-labelledby=\"dash-results\"><header><h2 id=\"dash-results\"> </h2></header><ul class=\"pw-records\"></ul></section>"), Sh = /* @__PURE__ */ W("<button type=\"button\"><span class=\"dash-metric-icon\"><!></span><span class=\"dash-metric-copy\"><strong> </strong><span> </span></span><span class=\"dash-metric-art\"><!></span></button>"), Ch = /* @__PURE__ */ W("<button type=\"button\"> </button>"), wh = /* @__PURE__ */ W("<small class=\"pw-due-label\"> </small>"), Th = /* @__PURE__ */ W("<time> </time><!>", 1), Eh = /* @__PURE__ */ W("<span> </span>"), Dh = /* @__PURE__ */ W("<li><label class=\"dash-check\"><input type=\"checkbox\"/></label> <span class=\"dash-rank\"> </span> <button class=\"dash-task-title\" type=\"button\"> </button> <span><!><!></span> <span> </span> <button class=\"dash-task-more\" type=\"button\"><!></button></li>"), Oh = /* @__PURE__ */ W("<li><span class=\"dash-project-icon\"><!></span><div><strong> </strong><progress max=\"100\"></progress></div><strong class=\"dash-project-percent\"> </strong></li>"), kh = /* @__PURE__ */ W("<div class=\"dash-metrics\"></div> <div class=\"dash-main-grid\"><section class=\"dash-card dash-tasks\" aria-labelledby=\"dash-tasks-title\"><header><h2 id=\"dash-tasks-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-filters\" role=\"group\"></div> <ul class=\"dash-rows\"></ul></section> <section class=\"dash-card dash-projects\" aria-labelledby=\"dash-projects-title\"><header><h2 id=\"dash-projects-title\"><!> </h2><button type=\"button\"> <!></button></header> <ul></ul></section></div> <div class=\"dash-bottom-grid\"><!> <section class=\"dash-card dash-quick\" aria-labelledby=\"dash-quick-title\"><header><h2 id=\"dash-quick-title\"><!> </h2></header> <div><button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></section></div>", 1), Ah = /* @__PURE__ */ W("<section class=\"dash-panel\" aria-labelledby=\"dash-heading\"><!> <div class=\"dash-content\"><header class=\"dash-heading\"><div><h1 id=\"dash-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"dash-heading-actions\"><time><!> </time> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div></div></header> <!></div> <footer class=\"dash-footer\"><p><!> </p><button type=\"button\"><!> </button></footer></section>");
function jh(e, t) {
	$e(t, !0);
	let n = () => Ko(Ts, "$language", i), r = () => Ko(Es, "$t", i), [i, a] = qo(), o = $o(t, "heading", 15), s = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(n(), { dateStyle: "full" })), c = /* @__PURE__ */ F(() => [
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
	], u = /* @__PURE__ */ I("all"), d = /* @__PURE__ */ I(""), f, p, m = /* @__PURE__ */ F(() => t.data.tasks.filter((e) => e.status !== "已完成")), h = /* @__PURE__ */ F(() => t.data.tasks.filter((e) => nh(e, "urgent", t.today))), g = /* @__PURE__ */ F(() => t.data.tasks.filter((e) => nh(e, "due", t.today))), _ = /* @__PURE__ */ F(() => t.data.tasks.filter((e) => nh(e, "done", t.today))), v = /* @__PURE__ */ F(() => [
		{
			tone: "blue",
			label: r()("待处理任务", "Pending tasks"),
			count: H(m).length,
			icon: Yp,
			art: tm,
			target: { pending: !0 }
		},
		{
			tone: "purple",
			label: r()("今日到期", "Due today"),
			count: H(g).length,
			icon: im,
			art: Kp,
			target: { scope: "due" }
		},
		{
			tone: "red",
			label: r()("紧急任务", "Urgent tasks"),
			count: H(h).length,
			icon: Om,
			art: Om,
			target: { scope: "urgent" }
		},
		{
			tone: "green",
			label: r()("今日完成", "Completed today"),
			count: H(_).length,
			icon: Yp,
			art: um,
			target: { scope: "done" }
		}
	]), y = /* @__PURE__ */ F(() => H(d).trim().toLowerCase()), b = /* @__PURE__ */ F(() => H(y) ? t.data.tasks.filter((e) => [
		e.title,
		e.description,
		...(e.tags ?? []).flatMap((e) => [e, Ms(r(), e)])
	].some((e) => e?.toLowerCase().includes(H(y)))) : []), x = /* @__PURE__ */ F(() => H(m).filter((e) => H(u) === "all" || H(u) === "urgent" == !!e.urgent).sort((e, t) => Number(!!(t.urgent && t.priority === "高")) - Number(!!(e.urgent && e.priority === "高"))).slice(0, 5));
	async function S(e) {
		t.setStatus(e.id, "已完成"), await Li(), document.activeElement === document.body && (document.querySelector(".dash-tasks li input") ?? document.getElementById("dash-filter-" + H(u)))?.focus({ preventScroll: !0 });
	}
	var C = Ah(), w = R(C);
	th(w, {
		dashboard: !0,
		get reminderBell() {
			return t.reminderBell;
		},
		get query() {
			return H(d);
		},
		set query(e) {
			L(d, e, !0);
		}
	});
	var T = B(w, 2), E = R(T), ee = R(E), te = R(ee), ne = z(te, !0);
	Fo(te, (e) => o(e), () => o());
	var re = z(B(te), !0);
	P(ee);
	var ie = B(ee, 2), D = R(ie), O = R(D);
	Tc(O, {
		size: 18,
		"aria-hidden": "true"
	});
	var ae = B(O, 1, !0);
	P(D);
	var oe = B(D, 2), k = R(oe), se = R(k);
	Kc(se, {
		size: 18,
		"aria-hidden": "true"
	});
	var ce = B(se, 1, !0);
	P(k);
	var le = B(k, 2);
	Qp(R(le), {
		size: 16,
		"aria-hidden": "true"
	}), P(le), Fo(le, (e) => p = e, () => p);
	var ue = B(le, 2), A = R(ue), j = z(A, !0), de = B(A, 2), fe = z(de, !0), M = B(de, 2), pe = z(M, !0), me = B(M, 2), he = z(me, !0);
	P(ue), Fo(ue, (e) => f = e, () => f), P(oe), P(ie), P(E);
	var ge = B(E, 2), N = (e) => {
		var n = xh(), i = R(n), a = z(R(i), !0);
		P(i);
		var o = B(i);
		J(o, 21, () => H(b), (e) => e.id, (e, n) => {
			var i = yh(), a = R(i), o = R(a), s = z(o, !0), c = z(B(o), !0);
			P(a), P(i), V((e) => {
				K(s, H(n).title), K(c, e);
			}, [() => ks(r(), H(n).status)]), U("click", a, () => t.open("tasks", { itemId: H(n).id })), G(e, i);
		}, (e) => {
			var t = bh(), n = z(t, !0);
			V((e) => K(n, e), [() => r()("没有匹配的任务", "No matching tasks")]), G(e, t);
		}), P(o), P(n), V((e) => K(a, e), [() => r()("任务搜索", "Task search")]), G(e, n);
	}, _e = /* @__PURE__ */ F(() => H(d).trim()), ve = (e) => {
		var i = kh(), a = Cn(i);
		J(a, 21, () => H(v), (e) => e.tone, (e, n) => {
			var r = Sh(), i = R(r);
			$a(R(i), () => H(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}), P(i);
			var a = B(i), o = R(a), s = z(o, !0), c = z(B(o), !0);
			P(a);
			var l = B(a);
			$a(R(l), () => H(n).art, (e, t) => {
				t(e, {
					size: 68,
					strokeWidth: 1.5,
					"aria-hidden": "true"
				});
			}), P(l), P(r), V(() => {
				Y(r, "data-dash-tone", H(n).tone), K(s, H(n).count), K(c, H(n).label);
			}), U("click", r, () => t.open("tasks", H(n).target)), G(e, r);
		}), P(a);
		var o = B(a, 2), s = R(o), d = R(s), f = R(d), p = R(f);
		Sm(p, {
			size: 25,
			"aria-hidden": "true"
		});
		var g = B(p, 1, !0);
		P(f);
		var _ = B(f), y = R(_);
		Lp(B(y), {
			size: 15,
			"aria-hidden": "true"
		}), P(_), P(d);
		var b = B(d, 2);
		J(b, 21, () => H(c), (e) => e.id, (e, t) => {
			var n = Ch(), r = z(n);
			V(() => {
				Y(n, "id", "dash-filter-" + H(t).id), Y(n, "aria-pressed", H(u) === H(t).id), K(r, `${H(t).label ?? ""} (${(H(t).id === "all" ? H(m).length : H(t).id === "urgent" ? H(h).length : H(m).length - H(h).length) ?? ""})`);
			}), U("click", n, () => L(u, H(t).id, !0)), G(e, n);
		}), P(b);
		var C = B(b, 2);
		J(C, 21, () => H(x), (e) => e.id, (e, i) => {
			let a = /* @__PURE__ */ F(() => ih(H(i)));
			var o = Dh(), s = R(o), c = z(s), l = B(s, 2), u = z(l, !0), d = B(l, 2), f = z(d, !0), p = B(d, 2);
			let m;
			var h = R(p);
			Tc(h, {
				size: 17,
				"aria-hidden": "true"
			});
			var g = B(h), _ = (e) => {
				var a = Th(), o = Cn(a), s = z(o, !0), c = B(o), l = (e) => {
					var t = wh(), n = z(t, !0);
					V((e) => K(n, e), [() => r()("已到时间", "Due now")]), G(e, t);
				}, u = /* @__PURE__ */ F(() => sh(H(i), t.now));
				q(c, (e) => {
					H(u) && e(l);
				}), V((e) => {
					Y(o, "datetime", H(i).dueTime ? `${H(i).dueDate}T${H(i).dueTime}` : H(i).dueDate), K(s, e);
				}, [() => oh(H(i).dueDate, H(i).dueTime, t.today, n())]), G(e, a);
			}, v = (e) => {
				var t = Eh(), n = z(t, !0);
				V((e) => K(n, e), [() => r()("未设日期", "No date")]), G(e, t);
			};
			q(g, (e) => {
				H(i).dueDate ? e(_) : e(v, -1);
			}), P(p);
			var y = B(p, 2);
			let b;
			var x = z(y, !0), C = B(y, 2);
			sm(R(C), {
				size: 19,
				"aria-hidden": "true"
			}), P(C), P(o), V((e, n, r, s) => {
				Y(o, "data-dash-tone", H(a) === "first" ? "red" : H(a) === "urgent" ? "orange" : "blue"), Y(c, "aria-label", e), K(u, n), K(f, H(i).title), m = no(p, 1, "dash-deadline", null, m, { "due-today": H(i).dueDate === t.today }), b = no(y, 1, "dash-task-status", null, b, { "in-progress": H(i).status === "进行中" }), K(x, r), Y(C, "aria-label", s);
			}, [
				() => r()("完成 ", "Complete ") + H(i).title,
				() => H(a) === "first" ? r()("紧急", "Urgent") : H(a) === "urgent" ? r()("中", "Medium") : r()("普通", "Normal"),
				() => ks(r(), H(i).status),
				() => r()("编辑 ", "Edit ") + H(i).title
			]), U("change", c, () => S(H(i))), U("click", d, ({ currentTarget: e }) => t.editTask(H(i), e)), U("click", C, ({ currentTarget: e }) => t.editTask(H(i), e)), G(e, o);
		}, (e) => {
			var t = bh(), n = z(t, !0);
			V((e) => K(n, e), [() => r()("暂无符合条件的待办", "No matching pending tasks")]), G(e, t);
		}), P(C), P(s);
		var w = B(s, 2), T = R(w), E = R(T), ee = R(E);
		Bp(ee, {
			size: 25,
			"aria-hidden": "true"
		});
		var te = B(ee, 1, !0);
		P(E);
		var ne = B(E), re = R(ne);
		Lp(B(re), {
			size: 15,
			"aria-hidden": "true"
		}), P(ne), P(T);
		var ie = B(T, 2);
		J(ie, 23, () => t.data.projects.slice(0, 3), (e) => e.id, (e, n, r) => {
			let i = /* @__PURE__ */ F(() => Bm(t.data.tasks, H(n).id)), a = /* @__PURE__ */ F(() => l[H(r)]);
			var o = Oh(), s = R(o);
			$a(R(s), () => H(a).icon, (e, t) => {
				t(e, {
					size: 29,
					"aria-hidden": "true"
				});
			}), P(s);
			var c = B(s), u = R(c), d = z(u, !0), f = B(u);
			P(c);
			var p = z(B(c));
			P(o), V(() => {
				Y(o, "data-dash-tone", H(a).tone), K(d, H(n).name), Co(f, H(i).percent), Y(f, "aria-label", H(n).name), K(p, `${H(i).percent ?? ""}%`);
			}), G(e, o);
		}, (e) => {
			var t = bh(), n = z(t, !0);
			V((e) => K(n, e), [() => r()("暂无项目", "No projects")]), G(e, t);
		}), P(ie), P(w), P(o);
		var D = B(o, 2), O = R(D);
		Km(O, {
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			details: () => t.open("tasks")
		});
		var ae = B(O, 2), oe = R(ae), k = R(oe), se = R(k);
		gm(se, {
			size: 23,
			"aria-hidden": "true"
		});
		var ce = B(se, 1, !0);
		P(k), P(oe);
		var le = B(oe, 2), ue = R(le), A = R(ue);
		Kc(A, {
			size: 26,
			"aria-hidden": "true"
		});
		var j = B(A, 1, !0);
		P(ue);
		var de = B(ue, 2), fe = R(de);
		Tc(fe, {
			size: 25,
			"aria-hidden": "true"
		});
		var M = B(fe, 1, !0);
		P(de);
		var pe = B(de, 2), me = R(pe);
		Bp(me, {
			size: 25,
			"aria-hidden": "true"
		});
		var he = B(me, 1, !0);
		P(pe);
		var ge = B(pe, 2), N = R(ge);
		Lc(N, {
			size: 25,
			"aria-hidden": "true"
		});
		var _e = B(N, 1, !0);
		P(ge), P(le), P(ae), P(D), V((e, t, n, r, i, o, s, c, l, u, d) => {
			Y(a, "aria-label", e), K(g, t), K(y, `${n ?? ""} `), Y(b, "aria-label", r), K(te, i), K(re, `${o ?? ""} `), K(ce, s), K(j, c), K(M, l), K(he, u), K(_e, d);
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
		]), U("click", _, () => t.open("tasks", { pending: !0 })), U("click", ne, () => t.open("projects")), U("click", ue, ({ currentTarget: e }) => t.createTask(e)), U("click", de, () => t.open("schedule")), U("click", pe, () => t.open("projects")), U("click", ge, () => t.open("settings")), G(e, i);
	};
	q(ge, (e) => {
		H(_e) ? e(N) : e(ve, -1);
	}), P(T);
	var ye = B(T, 2), be = R(ye), xe = R(be);
	ym(xe, {
		size: 23,
		"aria-hidden": "true"
	});
	var Se = B(xe, 1, !0);
	P(be);
	var Ce = B(be), we = R(Ce);
	Tm(we, {
		size: 17,
		"aria-hidden": "true"
	});
	var Te = B(we, 1, !0);
	P(Ce), P(ye), P(C), V((e, n, r, i, a, o, s, c, l, u, d) => {
		K(ne, e), K(re, n), Y(D, "datetime", t.today), K(ae, r), K(ce, i), Y(le, "aria-label", a), K(j, o), K(fe, s), K(pe, c), K(he, l), K(Se, u), K(Te, d);
	}, [
		() => r()("今日工作台", "Today's workspace"),
		() => r()("高效管理任务，聚焦关键工作", "Manage tasks efficiently and focus on what matters"),
		() => H(s).format(/* @__PURE__ */ new Date(t.today + "T12:00")),
		() => r()("新建任务", "New task"),
		() => r()("按优先级新建任务", "New task by priority"),
		() => r()("重要 · 紧急", "Important · Urgent"),
		() => r()("重要 · 不紧急", "Important · Not urgent"),
		() => r()("不重要 · 紧急", "Not important · Urgent"),
		() => r()("不重要 · 不紧急", "Not important · Not urgent"),
		() => r()("小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。", "Tip: prioritize tasks thoughtfully and follow up on important work."),
		() => r()("刷新数据", "Refresh")
	]), U("click", k, ({ currentTarget: e }) => t.createTask(e)), U("click", A, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "高",
			urgent: !0
		});
	}), U("click", de, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "高",
			urgent: !1
		});
	}), U("click", M, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "普通",
			urgent: !0
		});
	}), U("click", me, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "普通",
			urgent: !1
		});
	}), U("click", Ce, function(...e) {
		t.refresh?.apply(this, e);
	}), G(e, C), et(), a();
}
sa(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var Mh = {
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
Mh.node;
var Nh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ph(e, t) {
	let n = /* @__PURE__ */ Xo(t, Nh);
	ls(e, Qo(() => n, { get icon() {
		return Mh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Fh = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Fh.node;
var Ih = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Lh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Ih);
	ls(e, Qo(() => n, { get icon() {
		return Fh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var Rh = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
Rh.node;
var zh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bh(e, t) {
	let n = /* @__PURE__ */ Xo(t, zh);
	ls(e, Qo(() => n, { get icon() {
		return Rh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/hourglass.svelte
var Vh = {
	name: "hourglass",
	size: 24,
	node: [
		["path", { d: "M5 22h14" }],
		["path", { d: "M5 2h14" }],
		["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }],
		["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]
	]
};
Vh.node;
var Hh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Uh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Hh);
	ls(e, Qo(() => n, { get icon() {
		return Vh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/play.svelte
var Wh = {
	name: "play",
	size: 24,
	node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]]
};
Wh.node;
var Gh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Gh);
	ls(e, Qo(() => n, { get icon() {
		return Wh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-up-down.svelte
var qh = {
	name: "arrow-up-down",
	size: 24,
	node: [
		["path", { d: "m21 16-4 4-4-4" }],
		["path", { d: "M17 20V4" }],
		["path", { d: "m3 8 4-4 4 4" }],
		["path", { d: "M7 4v16" }]
	]
};
qh.node;
var Jh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Jh);
	ls(e, Qo(() => n, { get icon() {
		return qh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var Xh = {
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
Xh.node;
var Zh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qh(e, t) {
	let n = /* @__PURE__ */ Xo(t, Zh);
	ls(e, Qo(() => n, { get icon() {
		return Xh;
	} }));
}
// src/QuadrantArt.svelte
var $h = /* @__PURE__ */ va("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), eg = /* @__PURE__ */ va("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), tg = /* @__PURE__ */ va("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), ng = /* @__PURE__ */ va("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), rg = /* @__PURE__ */ va("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function ig(e, t) {
	var n = rg(), r = B(R(n)), i = (e) => {
		var t = $h();
		xe(3), G(e, t);
	}, a = (e) => {
		var t = eg();
		xe(4), G(e, t);
	}, o = (e) => {
		var t = tg();
		xe(5), G(e, t);
	}, s = (e) => {
		G(e, ng());
	};
	q(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), P(n), G(e, n);
}
// src/Tasks.svelte
var ag = /* @__PURE__ */ W("<button type=\"button\" role=\"tab\"><!> </button>"), og = /* @__PURE__ */ W("<span class=\"kb-metric-note\"> </span>"), sg = /* @__PURE__ */ W("<div class=\"kb-metric\"><span class=\"kb-metric-icon\"><!></span> <div class=\"kb-metric-body\"><span class=\"kb-metric-label\"> </span> <strong class=\"kb-metric-count\"> </strong> <!></div></div>"), cg = /* @__PURE__ */ W("<option> </option>"), lg = /* @__PURE__ */ W("<span class=\"kb-card-check\"><!></span>"), ug = /* @__PURE__ */ W("<span class=\"kb-priority-pill\"> </span>"), dg = /* @__PURE__ */ W("<li class=\"kb-card\"><!> <div class=\"kb-card-body\"><strong> </strong> <div class=\"kb-card-meta\"><span><!> </span><span class=\"kb-card-avatar\"><!></span></div></div> <!></li>"), fg = /* @__PURE__ */ W("<li class=\"kb-empty\"> </li>"), pg = /* @__PURE__ */ W("<button type=\"button\" class=\"kb-view-all\"> <!></button>"), mg = /* @__PURE__ */ W("<button type=\"button\" class=\"kb-add\"><!> </button>"), hg = /* @__PURE__ */ W("<section class=\"kb-column\"><header class=\"kb-column-head\"><span class=\"kb-column-icon\"><!></span><h3> </h3><span class=\"kb-column-count\"> </span></header> <ul class=\"kb-cards\"></ul> <!> <!></section>"), gg = /* @__PURE__ */ W("<div class=\"kb-wrap\"><header class=\"kb-heading\"><div><h2> </h2><p> </p></div> <div class=\"kb-heading-actions\"><div class=\"kb-view-toggle\" role=\"group\"><button type=\"button\" aria-pressed=\"true\"><!> </button> <a href=\"#tasks\"><!> </a></div> <button type=\"button\" class=\"kb-create\"><!> </button></div></header> <div class=\"kb-metrics\"></div> <div class=\"kb-filters\"><div class=\"kb-filter-group\"><label class=\"kb-select\"><select><option> </option><!></select></label> <label class=\"kb-select\"><select><option> </option><option> </option><option> </option></select></label> <label class=\"kb-date-range\"><!> <input type=\"date\"/><span>—</span><input type=\"date\"/></label></div> <div class=\"kb-filter-actions\"><label class=\"kb-select kb-sort\"><!><select><option> </option><option> </option><option> </option></select></label> <button type=\"button\" class=\"kb-refresh\"><!></button></div></div> <div class=\"kb-columns\"></div></div>"), _g = /* @__PURE__ */ W("<span class=\"pw-quadrant-count\"> </span>"), vg = /* @__PURE__ */ W("<small> </small>"), yg = /* @__PURE__ */ W("<span class=\"sr-only\"> </span> <time> </time>", 1), bg = /* @__PURE__ */ W("<span> </span>"), xg = /* @__PURE__ */ W("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), Sg = /* @__PURE__ */ W("<li class=\"pw-quadrant-empty\"><!> <strong> </strong> <!> <!></li>"), Cg = /* @__PURE__ */ W("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!> </button></footer>", 1), wg = /* @__PURE__ */ W("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\"> <!></button></footer>"), Tg = /* @__PURE__ */ W("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h2 tabindex=\"-1\"> </h2> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), Eg = /* @__PURE__ */ W("<div class=\"pw-matrix-tools\"><p><!> </p> <button type=\"button\"><!> </button></div>"), Dg = /* @__PURE__ */ W("<p class=\"pw-task-detail-description\"> </p>"), Og = /* @__PURE__ */ W("<li> </li>"), kg = /* @__PURE__ */ W("<ul class=\"pw-task-tags\"></ul>"), Ag = /* @__PURE__ */ W("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), jg = /* @__PURE__ */ W("<fieldset class=\"pw-task-checklist\"><legend> </legend> <!></fieldset>"), Mg = /* @__PURE__ */ W("<button type=\"button\"> </button>"), Ng = /* @__PURE__ */ W("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label> <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend> </legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\"> </button></div>"), Pg = /* @__PURE__ */ W("<div class=\"pw-matrix\"><div class=\"pw-matrix-axis pw-matrix-x\" aria-hidden=\"true\"><strong> </strong><span class=\"pw-axis-tag\"> </span><i></i><span class=\"pw-axis-tag pw-axis-urgent\"> </span></div> <div class=\"pw-matrix-axis pw-matrix-y\" aria-hidden=\"true\"><span class=\"pw-axis-tag\"> </span><i></i><strong> </strong><i></i><span class=\"pw-axis-tag\"> </span></div> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Fg = /* @__PURE__ */ W("<p class=\"sr-only\" role=\"status\"> </p> <div class=\"pw-board-panel\"><div class=\"pw-board-toolbar\"><div class=\"pw-board-tabs\" role=\"tablist\"></div> <a href=\"#tasks\"><!> </a> <a href=\"#calendar\"><!> </a> <div class=\"pw-board-actions\"><!></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></div>", 1);
function Ig(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = Lh, s = /* @__PURE__ */ F(() => [{
		id: "status",
		label: n()("任务看板", "Task board"),
		icon: Ym
	}, {
		id: "matrix",
		label: n()("重要·紧急矩阵", "Urgent/important matrix"),
		icon: gm
	}]), c = /* @__PURE__ */ F(() => [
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
			icon: Qh,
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
	]), l = /* @__PURE__ */ I("matrix");
	pr(() => {
		L(l, t.initialView, !0);
	});
	let u = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric"
	})), d = /* @__PURE__ */ I(void 0), p = /* @__PURE__ */ I(void 0), m = /* @__PURE__ */ I(void 0), h = /* @__PURE__ */ I(void 0), g = /* @__PURE__ */ I(void 0), _ = /* @__PURE__ */ F(() => Rm(t.today, -6)), v = /* @__PURE__ */ F(() => [
		{
			id: "todo",
			label: n()("待办", "To do"),
			icon: Kh,
			tone: "var(--matrix-accent)",
			filter: (e) => e.status === "待办" && !(e.dueDate && e.dueDate < t.today),
			createStatus: "待办"
		},
		{
			id: "doing",
			label: n()("进行中", "In progress"),
			icon: Uh,
			tone: "var(--quadrant-urgent)",
			filter: (e) => (e.status === "进行中" || e.status === "待验收") && !(e.dueDate && e.dueDate < t.today),
			createStatus: "进行中"
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			icon: Lh,
			tone: "var(--dash-green)",
			filter: (e) => e.status === "已完成",
			createStatus: null
		},
		{
			id: "overdue",
			label: n()("已延期", "Overdue"),
			icon: Ph,
			tone: "var(--danger)",
			filter: (e) => e.status !== "已完成" && !!e.dueDate && e.dueDate < t.today,
			createStatus: null
		}
	]), y = /* @__PURE__ */ F(() => H(v).map((e) => ({
		...e,
		items: t.tasks.filter(e.filter)
	}))), b = /* @__PURE__ */ F(() => t.tasks.filter((e) => e.status === "已完成" && e.completedOn && e.completedOn >= H(_) && e.completedOn <= t.today).length), x = un({}), S = /* @__PURE__ */ I(""), C = /* @__PURE__ */ I(""), w = /* @__PURE__ */ I(""), T = /* @__PURE__ */ I(""), E = /* @__PURE__ */ I("due");
	function ee(e) {
		return !(H(S) && e.status !== H(S) || H(C) === "高" && e.priority !== "高" || H(C) === "普通" && e.priority !== "普通" || H(w) && (!e.dueDate || e.dueDate < H(w)) || H(T) && (!e.dueDate || e.dueDate > H(T)));
	}
	function te(e) {
		return [...e].sort((e, t) => H(E) === "due" ? (e.dueDate ?? "9999").localeCompare(t.dueDate ?? "9999") : H(E) === "priority" ? (e.priority === "高" ? 0 : 1) - (t.priority === "高" ? 0 : 1) : (t.createdOn ?? "").localeCompare(e.createdOn ?? ""));
	}
	let ne = /* @__PURE__ */ F(() => H(y).map((e) => ({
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
		let t = H(s).find((e) => e.id !== H(l));
		switch (e.key) {
			case "Home":
				L(l, H(s)[0].id, !0);
				break;
			case "End":
				L(l, H(s)[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				L(l, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + H(l))?.focus();
	}
	async function O(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), L(g, (e) => {
			let t = H(c).find((e) => e.id === i)?.label;
			return e(`${n.title}已移至「${t}」`, `Moved ${n.title} to ${t}`);
		}), await Li(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function ae(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function oe(e) {
		L(d, e, !0), await Li(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function k() {
		let e = H(d);
		L(d, void 0), await Li(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function se(e, t, n) {
		n.focus({ preventScroll: !0 }), L(m, e, !0), L(h, t, !0), await Li(), H(p)?.showModal();
	}
	function ce(e) {
		if (!H(m) || !H(p)) return;
		let t = document.getElementById("pw-item-" + H(m).id)?.querySelector("button");
		t && (H(p).close(), O(t, H(m), {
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
			}), L(g, (t) => t(`${e.title}已恢复为「${n}」`, `Restored ${e.title} to ${ks(t, n)}`));
		} else t.update(e.id, {
			status: "已完成",
			statusBeforeCompletion: n
		}), L(g, (t) => t(`${e.title}已完成`, `Completed ${e.title}`));
	}
	var ue = Fg(), A = Cn(ue), j = z(A, !0), de = B(A, 2), fe = R(de), M = R(fe);
	J(M, 21, () => H(s), (e) => e.id, (e, t) => {
		var n = ag(), r = R(n);
		$a(r, () => H(t).icon, (e, t) => {
			t(e, {
				size: 19,
				"aria-hidden": "true"
			});
		});
		var i = B(r, 1, !0);
		P(n), V(() => {
			Y(n, "id", "pw-view-" + H(t).id), Y(n, "aria-controls", "pw-panel-" + H(t).id), Y(n, "aria-selected", H(l) === H(t).id), Y(n, "tabindex", H(l) === H(t).id ? 0 : -1), K(i, H(t).label);
		}), U("click", n, () => L(l, H(t).id, !0)), U("keydown", n, D), G(e, n);
	}), P(M);
	var pe = B(M, 2), me = R(pe);
	Ym(me, {
		size: 18,
		"aria-hidden": "true"
	});
	var he = B(me, 1, !0);
	P(pe);
	var ge = B(pe, 2), N = R(ge);
	Tc(N, {
		size: 18,
		"aria-hidden": "true"
	});
	var _e = B(N, 1, !0);
	P(ge);
	var ve = B(ge, 2);
	Qa(R(ve), () => t.toolbar ?? f, () => H(l) === "matrix"), P(ve), P(fe);
	var ye = B(fe, 2), be = (e) => {
		var n = ba();
		Qa(Cn(n), () => t.searchResults), G(e, n);
	};
	q(ye, (e) => {
		t.searchResults && e(be);
	});
	var xe = B(ye, 2), Se = R(xe), Ce = (e) => {
		var r = gg(), i = R(r), a = R(i), o = R(a), s = z(o, !0), c = z(B(o), !0);
		P(a);
		var l = B(a, 2), d = R(l), f = R(d), p = R(f);
		gm(p, {
			size: 16,
			"aria-hidden": "true"
		});
		var m = B(p, 1, !0);
		P(f);
		var h = B(f, 2), g = R(h);
		Sm(g, {
			size: 16,
			"aria-hidden": "true"
		});
		var _ = B(g, 1, !0);
		P(h), P(d);
		var v = B(d, 2), ee = R(v);
		Kc(ee, {
			size: 16,
			"aria-hidden": "true"
		});
		var te = B(ee, 1, !0);
		P(v), P(l), P(i);
		var D = B(i, 2);
		J(D, 21, () => H(y), (e) => e.id, (e, t) => {
			var r = sg();
			let i;
			var a = R(r);
			$a(R(a), () => H(t).icon, (e, t) => {
				t(e, {
					size: 24,
					"aria-hidden": "true"
				});
			}), P(a);
			var o = B(a, 2), s = R(o), c = z(s, !0), l = B(s, 2), u = z(l, !0), d = B(l, 2), f = (e) => {
				var t = og(), r = z(t, !0);
				V((e) => K(r, e), [() => n()(`近 7 天完成 ${H(b)} 项`, `${H(b)} completed in the past 7 days`)]), G(e, t);
			};
			q(d, (e) => {
				H(t).id === "done" && e(f);
			}), P(o), P(r), V(() => {
				i = io(r, "", i, { "--kb-tone": H(t).tone }), K(c, H(t).label), K(u, H(t).items.length);
			}), G(e, r);
		}), P(D);
		var O = B(D, 2), ae = R(O), oe = R(ae), k = R(oe), se = R(k), ce = z(se, !0);
		se.value = se.__value = "", J(B(se), 16, () => Fm, (e) => e, (e, t) => {
			var r = cg(), i = z(r, !0), a = {};
			V((e) => {
				K(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
			}, [() => ks(n(), t)]), G(e, r);
		}), P(k), lo(k), P(oe);
		var le = B(oe, 2), ue = R(le), A = R(ue), j = z(A, !0);
		A.value = A.__value = "";
		var de = B(A), fe = z(de, !0);
		de.value = de.__value = "高";
		var M = B(de), pe = z(M, !0);
		M.value = M.__value = "普通", P(ue), lo(ue), P(le);
		var me = B(le, 2), he = R(me);
		Tc(he, {
			size: 15,
			"aria-hidden": "true"
		});
		var ge = B(he, 1, !0), N = B(ge);
		So(N);
		var _e = B(N, 2);
		So(_e), P(me), P(ae);
		var ve = B(ae, 2), ye = R(ve), be = R(ye);
		Yh(be, {
			size: 15,
			"aria-hidden": "true"
		});
		var xe = B(be), Se = R(xe), Ce = z(Se, !0);
		Se.value = Se.__value = "due";
		var we = B(Se), Te = z(we, !0);
		we.value = we.__value = "priority";
		var Ee = B(we), De = z(Ee, !0);
		Ee.value = Ee.__value = "created", P(xe), lo(xe), P(ye);
		var Oe = B(ye, 2);
		Tm(R(Oe), {
			size: 16,
			"aria-hidden": "true"
		}), P(Oe), P(ve), P(O);
		var ke = B(O, 2);
		J(ke, 21, () => H(ne), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ F(() => H(r).id === "done" ? 3 : 5), a = /* @__PURE__ */ F(() => x[H(r).id] ? H(r).filtered : H(r).filtered.slice(0, H(i)));
			var o = hg();
			let s;
			var c = R(o), l = R(c);
			$a(R(l), () => H(r).icon, (e, t) => {
				t(e, {
					size: 20,
					"aria-hidden": "true"
				});
			}), P(l);
			var d = B(l), f = z(d, !0), p = z(B(d), !0);
			P(c);
			var m = B(c, 2);
			J(m, 21, () => H(a), (e) => e.id, (e, t) => {
				var i = dg(), a = R(i), o = (e) => {
					var t = lg();
					Lh(R(t), {
						size: 18,
						"aria-hidden": "true"
					}), P(t), G(e, t);
				};
				q(a, (e) => {
					H(r).id === "done" && e(o);
				});
				var s = B(a, 2), c = R(s);
				let l;
				var d = z(c, !0), f = B(c, 2), p = R(f);
				let m;
				var h = R(p);
				Tc(h, {
					size: 13,
					"aria-hidden": "true"
				});
				var g = B(h, 1, !0);
				P(p);
				var _ = B(p);
				Zm(R(_), {}), P(_), P(f), P(s);
				var v = B(s, 2), y = (e) => {
					var n = ug();
					let r;
					var i = z(n, !0);
					V((e, t) => {
						r = io(n, "", r, { "--pill-tone": e }), K(i, t);
					}, [() => ie(H(t)), () => re(H(t))]), G(e, n);
				};
				q(v, (e) => {
					H(r).id !== "done" && e(y);
				}), P(i), V((e) => {
					Y(i, "id", "pw-item-" + H(t).id), l = no(c, 1, "", null, l, { "kb-done": H(r).id === "done" }), K(d, H(t).title), m = no(p, 1, "kb-card-date", null, m, { "kb-overdue": H(r).id === "overdue" }), K(g, e);
				}, [() => H(t).dueDate ? H(u).format(/* @__PURE__ */ new Date(H(t).dueDate + "T12:00")) : n()("无截止", "No due date")]), G(e, i);
			}, (e) => {
				var t = fg(), r = z(t, !0);
				V((e) => K(r, e), [() => n()("暂无任务", "No tasks")]), G(e, t);
			}), P(m);
			var h = B(m, 2), g = (e) => {
				var t = pg(), i = R(t);
				Bh(B(i), {
					size: 14,
					"aria-hidden": "true"
				}), P(t), V((e) => {
					Y(t, "aria-controls", "kb-cards-" + H(r).id), Y(t, "aria-expanded", !!x[H(r).id]), K(i, `${e ?? ""} `);
				}, [() => x[H(r).id] ? n()("收起", "Show less") : n()(`查看全部 ${H(r).filtered.length} 项`, `View all ${H(r).filtered.length}`)]), U("click", t, () => x[H(r).id] = !x[H(r).id]), G(e, t);
			};
			q(h, (e) => {
				H(r).filtered.length > H(i) && e(g);
			});
			var _ = B(h, 2), v = (e) => {
				let i = /* @__PURE__ */ F(() => H(r).createStatus);
				var a = mg(), o = R(a);
				Kc(o, {
					size: 14,
					"aria-hidden": "true"
				});
				var s = B(o, 1, !0);
				P(a), V((e, t) => {
					Y(a, "aria-label", e), K(s, t);
				}, [() => n()(`添加${H(i)}任务`, `Add task to ${H(r).label}`), () => n()("添加任务", "Add task")]), U("click", a, ({ currentTarget: e }) => t.createTask({
					priority: "普通",
					urgent: !1
				}, e, H(i))), G(e, a);
			};
			q(_, (e) => {
				H(r).createStatus && e(v);
			}), P(o), V(() => {
				Y(o, "aria-labelledby", "kb-title-" + H(r).id), s = io(o, "", s, { "--kb-tone": H(r).tone }), Y(d, "id", "kb-title-" + H(r).id), K(f, H(r).label), K(p, H(r).filtered.length), Y(m, "id", "kb-cards-" + H(r).id);
			}), G(e, o);
		}), P(ke), P(r), V((e, t, n, r, i, a, o, l, u, f, p, h, g, v, y, b, x, S, C, w, T) => {
			K(s, e), K(c, t), Y(d, "aria-label", n), K(m, r), K(_, i), K(te, a), Y(D, "aria-label", o), Y(k, "aria-label", l), K(ce, u), Y(ue, "aria-label", f), K(j, p), K(fe, h), K(pe, g), K(ge, v), Y(N, "aria-label", y), Y(_e, "aria-label", b), Y(xe, "aria-label", x), K(Ce, S), K(Te, C), K(De, w), Y(Oe, "aria-label", T);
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
		]), U("click", v, (e) => t.createTask({
			priority: "普通",
			urgent: !1
		}, e.currentTarget)), uo(k, () => H(S), (e) => L(S, e)), uo(ue, () => H(C), (e) => L(C, e)), Ao(N, () => H(w), (e) => L(w, e)), Ao(_e, () => H(T), (e) => L(T, e)), uo(xe, () => H(E), (e) => L(E, e)), U("click", Oe, () => {
			L(S, ""), L(C, ""), L(w, ""), L(T, ""), L(E, "due");
		}), G(e, r);
	};
	q(Se, (e) => {
		H(l) === "status" && !t.searchResults && e(Ce);
	}), P(xe);
	var we = B(xe, 2);
	let Te;
	var Ee = R(we), De = (e) => {
		var r = Pg(), i = Cn(r), a = R(i), s = R(a), l = z(s, !0), f = B(s), _ = z(f, !0), v = z(B(f, 2), !0);
		P(a);
		var y = B(a, 2), b = R(y), x = z(b, !0), S = B(b, 2), C = z(S, !0), w = z(B(S, 2), !0);
		P(y);
		var T = B(y, 2);
		J(T, 21, () => H(c), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ F(() => t.tasks.filter((e) => ae(e, H(r))));
			var a = Tg(), s = R(a), c = R(s), l = R(c);
			$a(l, () => H(r).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var f = B(l, 2), p = z(f, !0), m = z(B(f, 2), !0);
			P(c);
			var h = B(c, 2), g = z(h, !0), _ = B(h, 2);
			ig(R(_), { get quadrant() {
				return H(r).id;
			} }), P(_);
			var v = B(_, 2), y = (e) => {
				var t = _g(), r = z(t, !0);
				V((e) => K(r, e), [() => n()(`${H(i).length} 项`, `${H(i).length}`)]), G(e, t);
			};
			q(v, (e) => {
				H(d) && e(y);
			}), P(s);
			var b = B(s, 2), x = (e) => {
				var a = Cg(), s = Cn(a);
				J(s, 21, () => H(i), (e) => e.id, (e, i) => {
					let a = /* @__PURE__ */ F(() => t.projects.find((e) => e.id === H(i).project));
					var o = xg();
					let s;
					var c = R(o), l = R(c);
					So(l), P(c);
					var d = B(c, 2), f = R(d), p = z(f, !0), m = B(f, 2), h = (e) => {
						var t = vg(), r = z(t, !0);
						V((e) => K(r, e), [() => H(i).tags?.[0] ? Ms(n(), H(i).tags[0]) : H(a)?.name]), G(e, t);
					};
					q(m, (e) => {
						(H(i).tags?.length || H(a)) && e(h);
					});
					var g = B(m, 2), _ = R(g);
					Tc(_, {
						size: 16,
						"aria-hidden": "true"
					});
					var v = B(_, 2), y = (e) => {
						var t = yg(), r = Cn(t), a = z(r, !0), o = B(r, 2), s = z(o);
						V((e, t) => {
							K(a, e), Y(o, "datetime", H(i).dueTime ? `${H(i).dueDate}T${H(i).dueTime}` : H(i).dueDate), Y(o, "title", H(i).dueDate), K(s, `${t ?? ""}${H(i).dueTime ? ` ${H(i).dueTime}` : ""}`);
						}, [() => n()("截止日期：", "Due date:"), () => H(u).format(/* @__PURE__ */ new Date(H(i).dueDate + "T12:00"))]), G(e, t);
					}, b = (e) => {
						var t = bg(), r = z(t, !0);
						V((e) => K(r, e), [() => n()("未设日期", "No date")]), G(e, t);
					};
					q(v, (e) => {
						H(i).dueDate ? e(y) : e(b, -1);
					}), P(g), sm(B(g, 2), {
						size: 16,
						"aria-hidden": "true"
					}), P(d), P(o), V((e, t) => {
						Y(o, "id", "pw-item-" + H(i).id), s = no(o, 1, "", null, s, { completed: H(i).status === "已完成" }), wo(l, H(i).status === "已完成"), Y(l, "aria-label", e), Y(d, "aria-label", t), Y(d, "aria-describedby", "pw-due-" + H(i).id), K(p, H(i).title), Y(g, "id", "pw-due-" + H(i).id);
					}, [() => (H(i).status === "已完成" ? n()("取消完成 ", "Reopen ") : n()("完成 ", "Complete ")) + H(i).title, () => n()("查看任务 ", "View task ") + H(i).title]), U("change", l, () => le(H(i))), U("click", d, ({ currentTarget: e }) => se(H(i), H(r), e)), G(e, o);
				}, (e) => {
					var t = Sg(), i = R(t), a = (e) => {
						ig(e, { get quadrant() {
							return H(r).id;
						} });
					}, s = (e) => {
						o(e, {
							size: 34,
							"aria-hidden": "true"
						});
					};
					q(i, (e) => {
						H(r).id === "urgent" ? e(a) : e(s, -1);
					});
					var c = B(i, 2), l = z(c, !0), u = B(c, 2), d = (e) => {
						var t = bg(), r = z(t, !0);
						V((e) => K(r, e), [() => n()("当前没有紧急的重要任务", "No urgent and important tasks")]), G(e, t);
					};
					q(u, (e) => {
						H(r).id === "first" && e(d);
					});
					var f = B(u, 2), p = (e) => {
						var t = bg(), r = z(t, !0);
						V((e) => K(r, e), [() => n()("可考虑分配给团队成员", "Consider delegating to a teammate")]), G(e, t);
					};
					q(f, (e) => {
						H(r).id === "urgent" && e(p);
					}), P(t), V((e) => K(l, e), [() => n()("暂无任务", "No tasks")]), G(e, t);
				}), P(s);
				var c = B(s, 2), l = R(c), d = R(l);
				Kc(d, {
					size: 16,
					"aria-hidden": "true"
				});
				var f = B(d, 1, !0);
				P(l), P(c), V((e, t) => {
					Y(s, "id", "pw-quadrant-tasks-" + H(r).id), Y(l, "aria-label", e), K(f, t);
				}, [() => n()(`添加任务到${H(r).title}`, `Add task to ${H(r).title}`), () => n()("添加任务", "Add task")]), U("click", l, ({ currentTarget: e }) => t.createTask(H(r), e)), G(e, a);
			}, S = (e) => {
				var t = wg(), a = R(t), o = z(a, !0), s = B(a, 2), c = R(s);
				Bh(B(c), {
					size: 14,
					"aria-hidden": "true"
				}), P(s), P(t), V((e, t, n) => {
					K(o, e), Y(s, "id", "pw-view-all-" + H(r).id), Y(s, "aria-label", t), K(c, `${n ?? ""} `);
				}, [
					() => n()(`${H(i).length} 项任务`, `${H(i).length} ${H(i).length === 1 ? "task" : "tasks"}`),
					() => n()(`查看全部${H(r).title}的任务`, `View all tasks in ${H(r).title}`),
					() => n()("查看全部", "View all")
				]), U("click", s, () => oe(H(r).id)), G(e, t);
			};
			q(b, (e) => {
				H(d) ? e(x) : e(S, -1);
			}), P(a), V(() => {
				Y(a, "data-quadrant", H(r).id), Y(a, "aria-labelledby", "pw-quadrant-" + H(r).id), Y(f, "id", "pw-quadrant-" + H(r).id), K(p, H(r).title), K(m, H(r).label), K(g, H(r).detail);
			}), G(e, a);
		}), P(T), P(i);
		var E = B(i, 2), ee = (e) => {
			var t = Eg(), r = R(t), i = R(r);
			ym(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = B(i, 1, !0);
			P(r);
			var o = B(r, 2), s = R(o);
			Oc(s, {
				size: 15,
				"aria-hidden": "true"
			});
			var c = B(s, 1, !0);
			P(o), P(t), V((e, t) => {
				K(a, e), K(c, t);
			}, [() => n()("重要且紧急的任务优先处理，重要但不紧急的任务制定计划。", "Do urgent and important work first. Schedule important work that can wait."), () => n()("重置视图", "Reset view")]), U("click", o, k), G(e, t);
		};
		q(E, (e) => {
			H(d) && e(ee);
		});
		var te = B(E, 2), ne = R(te), re = (e) => {
			var r = Ng(), i = R(r), a = z(i, !0), o = B(i, 2), s = z(o), l = B(o, 2), u = (e) => {
				var t = Dg(), n = z(t, !0);
				V(() => K(n, H(m).description)), G(e, t);
			};
			q(l, (e) => {
				H(m).description && e(u);
			});
			var d = B(l, 2), f = (e) => {
				var t = kg();
				J(t, 20, () => H(m).tags, (e) => e, (e, t) => {
					var r = Og(), i = z(r, !0);
					V((e) => K(i, e), [() => Ms(n(), t)]), G(e, r);
				}), P(t), V((e) => Y(t, "aria-label", e), [() => n()("任务标签", "Task tags")]), G(e, t);
			};
			q(d, (e) => {
				H(m).tags?.length && e(f);
			});
			var _ = B(d, 2), v = (e) => {
				var r = jg(), i = R(r), a = z(i, !0);
				J(B(i, 2), 17, () => H(m).subtasks, za, (e, n, r) => {
					var i = Ag(), a = R(i);
					So(a);
					var o = B(a, 1, !0);
					P(i), V(() => {
						wo(a, H(n).completed), K(o, H(n).title);
					}), U("change", a, ({ currentTarget: e }) => {
						if (!H(m)?.subtasks) return;
						let n = e.checked;
						t.update(H(m).id, { subtasks: H(m).subtasks.map((e, t) => t === r ? {
							...e,
							completed: n
						} : e) });
					}), G(e, i);
				}), P(r), V((e) => K(a, e), [() => n()("任务清单（子任务）", "Subtasks")]), G(e, r);
			};
			q(_, (e) => {
				H(m).subtasks?.length && e(v);
			});
			var y = B(_, 2), b = R(y), x = B(b);
			So(x), P(y);
			var S = B(y, 2), C = R(S), w = z(C, !0);
			J(B(C, 2), 17, () => H(c), (e) => e.id, (e, t) => {
				var n = ba(), r = Cn(n), i = (e) => {
					var n = Mg(), r = z(n, !0);
					V(() => K(r, H(t).label)), U("click", n, () => ce(H(t))), G(e, n);
				};
				q(r, (e) => {
					H(t).id !== H(h).id && e(i);
				}), G(e, n);
			}), P(S);
			var T = B(S, 2), E = z(T, !0);
			P(r), V((e, t, n, r, i) => {
				K(a, H(m).title), K(s, `${e ?? ""} · ${t ?? ""}`), K(b, `${n ?? ""} `), Co(x, H(m).dueDate ?? ""), K(w, r), K(E, i);
			}, [
				() => t.projects.find((e) => e.id === H(m)?.project)?.name ?? n()("无关联项目", "No project"),
				() => ks(n(), H(m).status),
				() => n()("截止日期（可选）", "Due date (optional)"),
				() => n()("移至象限", "Move to quadrant"),
				() => n()("关闭", "Close")
			]), U("change", x, ({ currentTarget: e }) => {
				if (!H(m)) return;
				t.update(H(m).id, {
					dueDate: e.value || null,
					...!e.value && { dueTime: void 0 }
				});
				let n = H(m).title;
				L(g, (e) => e(`${n}的截止日期已更新`, `Updated the due date for ${n}`));
			}), U("click", T, () => H(p)?.close()), G(e, r);
		};
		q(ne, (e) => {
			H(m) && H(h) && e(re);
		}), P(te), Fo(te, (e) => L(p, e), () => H(p)), V((e, t, n, r, i, a) => {
			K(l, e), K(_, t), K(v, n), K(x, r), K(C, i), K(w, a);
		}, [
			() => n()("紧急程度", "Urgency"),
			() => n()("不紧急", "Not urgent"),
			() => n()("紧急", "Urgent"),
			() => n()("高", "High"),
			() => n()("重要程度", "Importance"),
			() => n()("低", "Low")
		]), G(e, r);
	};
	q(Ee, (e) => {
		H(l) === "matrix" && !t.searchResults && e(De);
	}), P(we), P(de), V((e, n, r, i) => {
		K(j, e), Y(M, "aria-label", n), K(he, r), K(_e, i), Y(xe, "hidden", H(l) !== "status" || !!t.searchResults), Y(we, "hidden", H(l) !== "matrix" || !!t.searchResults), Te = no(we, 1, "", null, Te, { expanded: H(d) !== void 0 });
	}, [
		() => H(g)?.(n()) ?? "",
		() => n()("任务看板视图", "Task board views"),
		() => n()("任务清单", "Task list"),
		() => n()("日历视图", "Calendar")
	]), G(e, ue), et(), a();
}
sa([
	"click",
	"keydown",
	"change"
]);
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/reactivity/set.js
var Lg = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], Rg = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], zg = !1, Bg = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ I(0);
	#n = /* @__PURE__ */ I(0);
	#r = ri || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		zg || this.#a();
	}
	#i(e) {
		return ri === this.#r ? /* @__PURE__ */ I(e) : Zt(e);
	}
	#a() {
		zg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of Lg) t[e] = function(...t) {
			return H(this.#t), n[e].apply(this, t);
		};
		for (let r of Rg) t[r] = function(...t) {
			H(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return H(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return H(r), t;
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
		return H(this.#t), super.values();
	}
	entries() {
		return H(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return H(this.#n);
	}
}, Vg = {
	name: "circle-play",
	size: 24,
	node: [["path", { d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]],
	aliases: ["play-circle"]
};
Vg.node;
var Hg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ug(e, t) {
	let n = /* @__PURE__ */ Xo(t, Hg);
	ls(e, Qo(() => n, { get icon() {
		return Vg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var Wg = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
Wg.node;
var Gg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kg(e, t) {
	let n = /* @__PURE__ */ Xo(t, Gg);
	ls(e, Qo(() => n, { get icon() {
		return Wg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/pencil.svelte
var qg = {
	name: "pencil",
	size: 24,
	node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]
};
qg.node;
var Jg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yg(e, t) {
	let n = /* @__PURE__ */ Xo(t, Jg);
	ls(e, Qo(() => n, { get icon() {
		return qg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var Xg = {
	name: "chevron-left",
	size: 24,
	node: [["path", { d: "m15 18-6-6 6-6" }]]
};
Xg.node;
var Zg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qg(e, t) {
	let n = /* @__PURE__ */ Xo(t, Zg);
	ls(e, Qo(() => n, { get icon() {
		return Xg;
	} }));
}
// src/TaskList.svelte
var $g = /* @__PURE__ */ W("<small class=\"pw-due-label\"> </small>"), e_ = /* @__PURE__ */ W("<time> </time><!>", 1), t_ = /* @__PURE__ */ W("<span> </span>"), n_ = /* @__PURE__ */ W("<button class=\"tl-row-quick\" type=\"button\"><!></button>"), r_ = /* @__PURE__ */ W("<!> <button class=\"tl-row-quick\" type=\"button\"><!></button>", 1), i_ = /* @__PURE__ */ W("<button type=\"button\"> </button>"), a_ = /* @__PURE__ */ W("<li class=\"tl-row\" tabindex=\"-1\"><label class=\"tl-row-select\"><input type=\"checkbox\"/></label> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\"> </button> <!></div></div></li>"), o_ = /* @__PURE__ */ W("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), s_ = /* @__PURE__ */ W("<button type=\"button\"><!><span> </span><span> </span></button>"), c_ = /* @__PURE__ */ W("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), l_ = /* @__PURE__ */ W("<option> </option>"), u_ = /* @__PURE__ */ W("<button class=\"tl-scope\" type=\"button\"> </button>"), d_ = /* @__PURE__ */ W("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), f_ = /* @__PURE__ */ W("<div class=\"tl-empty\"><!><p> </p><button type=\"button\"> </button></div>"), p_ = /* @__PURE__ */ W("<section class=\"tl-panel\" aria-labelledby=\"tl-heading\"><!> <div class=\"tl-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary> <!></summary> <div class=\"tl-filter-content\"><fieldset><legend> </legend> <!></fieldset> <fieldset><legend> </legend> <!> <!></fieldset> <fieldset><legend> </legend> <!></fieldset> <details class=\"tl-more\"><summary> <!></summary> <label> <select><option> </option><option> </option><!></select></label> <label> <select><option> </option><!></select></label> <label> <select><option> </option><!></select></label> <button type=\"button\"> </button></details></div></details> <section class=\"tl-workspace\"><div class=\"tl-tools\"><!> <!> <label><input id=\"pw-task-select-page\" type=\"checkbox\"/> </label> <select><option> </option><!></select> <select><option> </option><option> </option><option> </option><option> </option></select> <select><option> </option><option> </option><option> </option></select> <div class=\"tl-layout\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\"><!></button> <select></select></div></footer></section></div></section>");
function m_(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = (e, i = f) => {
		let a = /* @__PURE__ */ F(() => H(s)[le(i())]);
		var o = a_(), c = R(o), l = R(c);
		So(l), P(c);
		var u = B(c, 2), d = z(u, !0), p = B(u, 2), m = z(p, !0), h = B(p, 2);
		let g;
		var _ = R(h);
		Tc(_, {
			size: 19,
			"aria-hidden": "true"
		});
		var v = B(_, 2), y = (e) => {
			var a = e_(), o = Cn(a), s = z(o, !0), c = B(o), l = (e) => {
				var t = $g(), r = z(t, !0);
				V((e) => K(r, e), [() => n()("已到时间", "Due now")]), G(e, t);
			}, u = /* @__PURE__ */ F(() => sh(i(), t.now));
			q(c, (e) => {
				H(u) && e(l);
			}), V((e) => {
				Y(o, "datetime", i().dueTime ? `${i().dueDate}T${i().dueTime}` : i().dueDate), K(s, e);
			}, [() => oh(i().dueDate, i().dueTime, t.today, r())]), G(e, a);
		}, b = (e) => {
			var t = t_(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("未设日期", "No date")]), G(e, t);
		};
		q(v, (e) => {
			i().dueDate ? e(y) : e(b, -1);
		}), P(h);
		var x = B(h, 2);
		Zm(R(x), {}), P(x);
		var S = B(x, 2);
		let C;
		var w = z(S, !0), T = B(S, 2), E = R(T), ee = (e) => {
			var r = r_(), a = Cn(r), o = (e) => {
				var t = n_();
				Ug(R(t), {
					size: 19,
					"aria-hidden": "true"
				}), P(t), V((e) => Y(t, "aria-label", e), [() => n()("开始 ", "Start ") + i().title]), U("click", t, () => he(i())), G(e, t);
			};
			q(a, (e) => {
				i().status === "待办" && e(o);
			});
			var s = B(a, 2);
			Yg(R(s), {
				size: 19,
				"aria-hidden": "true"
			}), P(s), V((e) => Y(s, "aria-label", e), [() => n()("编辑 ", "Edit ") + i().title]), U("click", s, ({ currentTarget: e }) => t.editTask(i(), e)), G(e, r);
		};
		q(E, (e) => {
			H(a).id === "first" && e(ee);
		});
		var te = B(E, 2);
		sm(R(te), {
			size: 20,
			"aria-hidden": "true"
		}), P(te);
		var ie = B(te, 2), D = R(ie), O = z(D);
		J(B(D, 2), 16, () => Fm.filter((e) => e !== i().status), (e) => e, (e, t) => {
			var r = i_(), a = z(r, !0);
			V((e) => K(a, e), [() => n()(`设为${t}`, `Set to ${ks(n(), t)}`)]), U("click", r, ({ currentTarget: e }) => {
				e.parentElement && ge(i(), t, e.parentElement);
			}), G(e, r);
		}), P(ie), P(T), P(o), V((e, n, r, s, c) => {
			Y(o, "id", "pw-item-" + i().id), Y(o, "data-tone", H(a).id), wo(l, e), Y(l, "aria-label", n), Y(u, "title", H(a).title), K(d, H(a).rank), K(m, i().title), g = no(h, 1, "tl-date", null, g, { today: i().dueDate === t.today }), Y(x, "title", t.owner), Y(x, "aria-label", t.owner), C = no(S, 1, "tl-tag", null, C, { empty: !i().tags?.length && !H(re)[i().project] }), K(w, r), Y(te, "aria-label", s), Y(te, "popovertarget", "tl-actions-" + i().id), Y(ie, "id", "tl-actions-" + i().id), K(O, `${c ?? ""}`);
		}, [
			() => ne.has(i().id),
			() => n()("选择 ", "Select ") + i().title,
			() => i().tags?.[0] ? Ms(n(), i().tags[0]) : H(re)[i().project],
			() => n()(`更多操作 ${i().title}`, `More actions for ${i().title}`),
			() => n()("编辑任务", "Edit task")
		]), U("change", l, ({ currentTarget: e }) => {
			e.checked ? ne.add(i().id) : ne.delete(i().id);
		}), U("click", p, ({ currentTarget: e }) => t.editTask(i(), e)), U("click", D, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let n = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(i().id)}"]`);
			n && t.editTask(i(), n);
		}), G(e, o);
	}, s = /* @__PURE__ */ F(() => [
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
			icon: Kg
		}
	]), c = /* @__PURE__ */ F(() => [
		{
			value: "",
			title: n()("全部", "All"),
			icon: Lh
		},
		{
			value: "待办",
			title: n()("未开始", "To do"),
			icon: Lh
		},
		{
			value: "进行中",
			title: n()("进行中", "In progress"),
			icon: Ug
		},
		{
			value: "已完成",
			title: n()("已完成", "Completed"),
			icon: Lh
		}
	]), l = /* @__PURE__ */ F(() => [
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
	]), u = $o(t, "filter", 15), d = $o(t, "scope", 15, ""), p = $o(t, "project", 15, ""), m = $o(t, "heading", 15), h = /* @__PURE__ */ I(""), g = /* @__PURE__ */ I(""), _ = /* @__PURE__ */ I(""), v = /* @__PURE__ */ I(""), y = /* @__PURE__ */ I("default"), b = /* @__PURE__ */ I("priority"), x = /* @__PURE__ */ I("rows"), S = /* @__PURE__ */ I(20), C = /* @__PURE__ */ I(1), w = /* @__PURE__ */ I(void 0), T, E, ee, te = matchMedia("(min-width: 40rem)").matches, ne = new Bg(), re = /* @__PURE__ */ F(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), ie = /* @__PURE__ */ F(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), D = /* @__PURE__ */ F(() => rh(t.today)), O = /* @__PURE__ */ F(() => {
		let e = H(h).trim().toLowerCase(), n = t.tasks.filter((n) => nh(n, d(), t.today) && (!H(g) || ih(n) === H(g)) && ue(n, u()) && A(n, H(_)) && (!p() || n.project === p()) && (!H(v) || n.tags?.includes(H(v))) && (!e || [
			n.title,
			n.description,
			H(re)[n.project],
			...n.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return H(y) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), H(y) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, r())), H(y) === "newest" && n.reverse(), H(b) === "priority" && n.sort((e, t) => le(e) - le(t)), H(b) === "status" && n.sort((e, t) => Fm.indexOf(e.status) - Fm.indexOf(t.status)), n;
	}), ae = /* @__PURE__ */ F(() => Math.max(1, Math.ceil(H(O).length / H(S)))), oe = /* @__PURE__ */ F(() => Math.min(H(C), H(ae))), k = /* @__PURE__ */ F(() => H(O).slice((H(oe) - 1) * H(S), H(oe) * H(S))), se = /* @__PURE__ */ F(() => H(b) === "none" ? [{
		id: "all",
		title: n()("全部任务", "All tasks"),
		icon: Sm,
		tasks: H(k)
	}] : H(b) === "status" ? Fm.map((e) => ({
		id: e,
		title: ks(n(), e),
		icon: Lh,
		tasks: H(k).filter((t) => t.status === e)
	})) : H(s).map((e) => ({
		...e,
		tasks: H(k).filter((t) => ih(t) === e.id)
	}))), ce = /* @__PURE__ */ F(() => H(k).filter((e) => ne.has(e.id)).length);
	function le(e) {
		return H(s).findIndex((t) => t.id === ih(e));
	}
	function ue(e, t) {
		return t === "pending" ? e.status !== "已完成" : !t || e.status === t;
	}
	function A(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= H(D).monday && e.dueDate <= H(D).sunday : e.dueDate.startsWith(H(D).month + "-") : !1 : !0;
	}
	function j() {
		L(C, 1), ne.clear(), L(w, void 0);
	}
	function de() {
		u(L(g, L(_, p(L(v, L(h, d(""), !0), !0)), !0), !0)), j();
	}
	function fe(e) {
		L(C, e, !0), ee.scrollTop = 0;
	}
	async function M(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		H(O).includes(n) || de(), await Li();
		let r = H(O).indexOf(n);
		r < 0 || (L(C, Math.floor(r / H(S)) + 1), await Li(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function pe(e) {
		for (let t of H(k)) e ? ne.add(t.id) : ne.delete(t.id);
	}
	async function me(e) {
		let n = Fm.find((t) => t === e.currentTarget.value);
		if (!n) return;
		let r = [...ne];
		ne.clear();
		try {
			if (t.batchStatus) await t.batchStatus(r, n);
			else for (let e of r) t.setStatus(e, n);
			L(w, (e) => e(`已将 ${r.length} 项任务设为${n}`, `Set ${r.length} ${r.length === 1 ? "task" : "tasks"} to ${ks(e, n)}`));
		} catch {
			L(w, (e) => e("批量更新失败，任务保持不变。", "Batch update failed. Tasks were not changed."));
		}
		e.currentTarget.value = "", document.getElementById("pw-task-select-page")?.focus();
	}
	async function he(e) {
		t.setStatus(e.id, "进行中"), await Li(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	async function ge(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Li(), (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	var N = { reveal: M }, _e = p_(), ve = R(_e);
	th(ve, {
		get reminderBell() {
			return t.reminderBell;
		},
		searchChanged: j,
		get query() {
			return H(h);
		},
		set query(e) {
			L(h, e, !0);
		}
	});
	var ye = B(ve, 2), be = R(ye), xe = R(be), Se = z(xe, !0);
	Fo(xe, (e) => m(e), () => m());
	var Ce = z(B(xe), !0);
	P(be);
	var we = B(be, 2), Te = R(we), Ee = R(Te);
	Kc(Ee, {
		size: 20,
		"aria-hidden": "true"
	});
	var De = B(Ee, 1, !0);
	P(Te);
	var Oe = B(Te, 2);
	Qp(R(Oe), {
		size: 18,
		"aria-hidden": "true"
	}), P(Oe), Fo(Oe, (e) => E = e, () => E);
	var ke = B(Oe, 2);
	J(ke, 21, () => H(s), (e) => e.id, (e, n) => {
		var r = i_(), i = z(r, !0);
		V(() => K(i, H(n).title)), U("click", r, () => {
			T.hidePopover(), t.createTask(E, {
				priority: H(n).id === "first" || H(n).id === "plan" ? "高" : "普通",
				urgent: H(n).id === "first" || H(n).id === "urgent"
			});
		}), G(e, r);
	}), P(ke), Fo(ke, (e) => T = e, () => T), P(we), P(ye);
	var Ae = B(ye, 2), je = R(Ae), Me = R(je), Ne = R(Me);
	Qp(B(Ne), {
		size: 16,
		"aria-hidden": "true"
	}), P(Me);
	var Pe = B(Me, 2), Fe = R(Pe), Ie = R(Fe), Le = z(Ie, !0);
	J(B(Ie, 2), 17, () => H(s), (e) => e.id, (e, n) => {
		var r = o_(), i = B(R(r)), a = z(i, !0), o = z(B(i), !0);
		P(r), V((e) => {
			Y(r, "data-tone", H(n).id), Y(r, "aria-pressed", H(g) === H(n).id), K(a, H(n).title), K(o, e);
		}, [() => t.tasks.filter((e) => ih(e) === H(n).id).length]), U("click", r, () => {
			L(g, H(g) === H(n).id ? "" : H(n).id, !0), j();
		}), G(e, r);
	}), P(Fe);
	var Re = B(Fe, 2), ze = R(Re), Be = z(ze, !0), Ve = B(ze, 2);
	J(Ve, 17, () => H(c), (e) => e.value, (e, n) => {
		var r = s_(), i = R(r);
		$a(i, () => H(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = B(i), o = z(a, !0), s = z(B(a), !0);
		P(r), V((e) => {
			Y(r, "aria-pressed", u() === H(n).value), K(o, H(n).title), K(s, e);
		}, [() => t.tasks.filter((e) => ue(e, H(n).value)).length]), U("click", r, () => {
			u(H(n).value), j();
		}), G(e, r);
	});
	var He = B(Ve, 2), Ue = (e) => {
		var r = c_(), i = R(r);
		Lh(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = B(i), o = z(a, !0), s = z(B(a), !0);
		P(r), V((e, t) => {
			K(o, e), K(s, t);
		}, [() => u() === "pending" ? n()("待处理", "Pending") : ks(n(), u()), () => t.tasks.filter((e) => ue(e, u())).length]), U("click", r, () => {
			u(""), j();
		}), G(e, r);
	};
	q(He, (e) => {
		(u() === "pending" || u() === "待验收") && e(Ue);
	}), P(Re);
	var We = B(Re, 2), Ge = R(We), Ke = z(Ge, !0);
	J(B(Ge, 2), 17, () => H(l), (e) => e.value, (e, n) => {
		var r = s_(), i = R(r);
		Tc(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = B(i), o = z(a, !0), s = z(B(a), !0);
		P(r), V((e) => {
			Y(r, "aria-pressed", H(_) === H(n).value), K(o, H(n).title), K(s, e);
		}, [() => H(n).value ? t.tasks.filter((e) => A(e, H(n).value)).length : ""]), U("click", r, () => {
			L(_, H(n).value, !0), j();
		}), G(e, r);
	}), P(We);
	var qe = B(We, 2), Je = R(qe), Ye = R(Je);
	Qp(B(Ye), {
		size: 15,
		"aria-hidden": "true"
	}), P(Je);
	var Xe = B(Je, 2), Ze = R(Xe, !0), Qe = B(Ze), tt = R(Qe), nt = z(tt, !0);
	tt.value = tt.__value = "";
	var rt = B(tt), it = z(rt, !0);
	rt.value = rt.__value = "pending", J(B(rt), 16, () => Fm, (e) => e, (e, t) => {
		var r = l_(), i = z(r, !0), a = {};
		V((e) => {
			K(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => ks(n(), t)]), G(e, r);
	}), P(Qe), lo(Qe), P(Xe);
	var at = B(Xe, 2), ot = R(at, !0), st = B(ot), ct = R(st), lt = z(ct, !0);
	ct.value = ct.__value = "", J(B(ct), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = l_(), r = z(n, !0), i = {};
		V(() => {
			K(r, H(t).name), i !== (i = H(t).id) && (n.value = (n.__value = i) ?? "");
		}), G(e, n);
	}), P(st), lo(st), P(at);
	var ut = B(at, 2), dt = R(ut, !0), ft = B(dt), pt = R(ft), mt = z(pt, !0);
	pt.value = pt.__value = "", J(B(pt), 16, () => H(ie), (e) => e, (e, t) => {
		var r = l_(), i = z(r, !0), a = {};
		V((e) => {
			K(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => Ms(n(), t)]), G(e, r);
	}), P(ft), lo(ft), P(ut);
	var ht = B(ut, 2), gt = z(ht, !0);
	P(qe), P(Pe), P(je);
	var _t = B(je, 2), vt = R(_t), yt = R(vt), bt = (e) => {
		var t = u_(), r = z(t);
		V((e, n) => {
			Y(t, "aria-label", e), K(r, `${n ?? ""} ×`);
		}, [() => n()("清除工作台筛选", "Clear workbench filter"), () => d() === "due" ? n()("今日到期", "Due today") : d() === "urgent" ? n()("紧急待办", "Urgent tasks") : n()("今日完成", "Completed today")]), U("click", t, () => {
			d(""), j();
		}), G(e, t);
	};
	q(yt, (e) => {
		d() && e(bt);
	});
	var xt = B(yt, 2), St = (e) => {
		var t = u_(), r = z(t);
		V((e, n) => {
			Y(t, "aria-label", e), K(r, `${n ?? ""} ×`);
		}, [() => n()("清除项目筛选", "Clear project filter"), () => H(re)[p()] ?? n()("未知项目", "Unknown project")]), U("click", t, () => {
			p(""), j();
		}), G(e, t);
	};
	q(xt, (e) => {
		p() && e(St);
	});
	var Ct = B(xt, 2), wt = R(Ct);
	So(wt);
	var Tt = B(wt, 1, !0);
	P(Ct);
	var Et = B(Ct, 2), Dt = R(Et), Ot = z(Dt, !0);
	Dt.value = Dt.__value = "", J(B(Dt), 16, () => Fm, (e) => e, (e, t) => {
		var r = l_(), i = z(r, !0), a = {};
		V((e) => {
			K(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => n()(`设为${t}`, `Set to ${ks(n(), t)}`)]), G(e, r);
	}), P(Et);
	var kt = B(Et, 2), At = R(kt), jt = z(At, !0);
	At.value = At.__value = "default";
	var Mt = B(At), Nt = z(Mt, !0);
	Mt.value = Mt.__value = "deadline";
	var Pt = B(Mt), Ft = z(Pt, !0);
	Pt.value = Pt.__value = "name";
	var It = B(Pt), Lt = z(It, !0);
	It.value = It.__value = "newest", P(kt), lo(kt);
	var Rt = B(kt, 2), zt = R(Rt), Bt = z(zt, !0);
	zt.value = zt.__value = "priority";
	var Vt = B(zt), Ht = z(Vt, !0);
	Vt.value = Vt.__value = "status";
	var Ut = B(Vt), Wt = z(Ut, !0);
	Ut.value = Ut.__value = "none", P(Rt), lo(Rt);
	var Gt = B(Rt, 2), Kt = R(Gt), qt = R(Kt);
	Sm(qt, {
		size: 19,
		"aria-hidden": "true"
	});
	var Jt = B(qt, 1, !0);
	P(Kt);
	var Yt = B(Kt, 2), Xt = R(Yt);
	gm(Xt, {
		size: 17,
		"aria-hidden": "true"
	});
	var Zt = B(Xt, 1, !0);
	P(Yt), P(Gt), P(vt);
	var Qt = B(vt, 2);
	let $t;
	J(Qt, 21, () => H(se).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = d_(), i = R(r), a = R(i);
		$a(a, () => H(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var s = B(a), c = z(s, !0), l = z(B(s), !0);
		P(i);
		var u = B(i, 2);
		J(u, 21, () => H(t).tasks, (e) => e.id, (e, t) => {
			o(e, () => H(t));
		}), P(u), P(r), V((e) => {
			Y(r, "data-tone", H(t).id), Y(r, "aria-labelledby", "tl-group-" + H(t).id), Y(s, "id", "tl-group-" + H(t).id), K(c, H(t).title), K(l, e);
		}, [() => n()(`（${H(t).tasks.length} 项）`, `(${H(t).tasks.length})`)]), G(e, r);
	}, (e) => {
		var t = f_(), r = R(t);
		Sm(r, {
			size: 28,
			"aria-hidden": "true"
		});
		var i = B(r), a = z(i, !0), o = B(i), s = z(o, !0);
		P(t), V((e, t) => {
			K(a, e), K(s, t);
		}, [() => n()("没有符合条件的任务", "No matching tasks"), () => n()("清除筛选", "Clear filters")]), U("click", o, de), G(e, t);
	}), P(Qt), Fo(Qt, (e) => ee = e, () => ee);
	var en = B(Qt, 2), tn = R(en), nn = z(tn, !0), rn = B(tn, 2), an = R(rn), on = z(an, !0), sn = B(an, 2);
	Qg(R(sn), {
		size: 17,
		"aria-hidden": "true"
	}), P(sn);
	var cn = B(sn, 2), ln = z(cn, !0), un = B(cn, 2);
	Bh(R(un), {
		size: 17,
		"aria-hidden": "true"
	}), P(un);
	var dn = B(un, 2);
	J(dn, 20, () => [
		20,
		50,
		100
	], (e) => e, (e, t) => {
		var r = l_(), i = z(r), a = {};
		V((e) => {
			K(i, `${t ?? ""} / ${e ?? ""}`), a !== (a = t) && (r.value = (r.__value = a) ?? "");
		}, [() => n()("页", "page")]), G(e, r);
	}), P(dn), lo(dn), P(rn), P(en), P(_t), P(Ae), P(_e), V((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, S, C, w, T, E, ee, re, ie, D, O, se, le, ue, A, j, de, fe) => {
		K(Se, e), K(Ce, t), K(De, n), Y(Oe, "aria-label", r), je.open = te, K(Ne, `${i ?? ""} `), K(Le, a), K(Be, o), K(Ke, s), K(Ye, `${c ?? ""} `), K(Ze, l), K(nt, u), K(it, d), K(ot, f), K(lt, p), K(dt, m), K(mt, h), K(gt, g), Y(_t, "aria-label", _), wo(wt, H(k).length > 0 && H(ce) === H(k).length), wt.indeterminate = H(ce) > 0 && H(ce) < H(k).length, wt.disabled = !H(k).length, K(Tt, v), Y(Et, "aria-label", y), Et.disabled = !ne.size, K(Ot, b), Y(kt, "aria-label", S), K(jt, C), K(Nt, w), K(Ft, T), K(Lt, E), Y(Rt, "aria-label", ee), K(Bt, re), K(Ht, ie), K(Wt, D), Y(Gt, "aria-label", O), Y(Kt, "aria-pressed", H(x) === "rows"), K(Jt, se), Y(Yt, "aria-pressed", H(x) === "cards"), K(Zt, le), $t = no(Qt, 1, "tl-groups", null, $t, { cards: H(x) === "cards" }), K(nn, ue), K(on, A), Y(sn, "aria-label", j), sn.disabled = H(oe) <= 1, K(ln, H(oe)), Y(un, "aria-label", de), un.disabled = H(oe) >= H(ae), Y(dn, "aria-label", fe);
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
		() => H(w)?.(n()) ?? n()(`已选择 ${ne.size} 项任务`, `${ne.size} tasks selected`),
		() => n()(`共 ${H(O).length} 项`, `${H(O).length} total`),
		() => n()("上一页", "Previous page"),
		() => n()("下一页", "Next page"),
		() => n()("每页任务数", "Tasks per page")
	]), U("click", Te, ({ currentTarget: e }) => t.createTask(e)), U("change", Qe, j), uo(Qe, u), U("change", st, j), uo(st, p), U("change", ft, j), uo(ft, () => H(v), (e) => L(v, e)), U("click", ht, de), U("change", wt, ({ currentTarget: e }) => pe(e.checked)), U("change", Et, me), U("change", kt, () => L(C, 1)), uo(kt, () => H(y), (e) => L(y, e)), U("change", Rt, () => L(C, 1)), uo(Rt, () => H(b), (e) => L(b, e)), U("click", Kt, () => L(x, "rows")), U("click", Yt, () => L(x, "cards")), U("click", sn, () => fe(H(oe) - 1)), U("click", un, () => fe(H(oe) + 1)), U("change", dn, () => fe(1)), uo(dn, () => H(S), (e) => L(S, e)), G(e, _e);
	var fn = et(N);
	return a(), fn;
}
sa(["change", "click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var h_ = {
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
h_.node;
var g_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function __(e, t) {
	let n = /* @__PURE__ */ Xo(t, g_);
	ls(e, Qo(() => n, { get icon() {
		return h_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var v_ = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
v_.node;
var y_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function b_(e, t) {
	let n = /* @__PURE__ */ Xo(t, y_);
	ls(e, Qo(() => n, { get icon() {
		return v_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var x_ = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
x_.node;
var S_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function C_(e, t) {
	let n = /* @__PURE__ */ Xo(t, S_);
	ls(e, Qo(() => n, { get icon() {
		return x_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var w_ = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
w_.node;
var T_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function E_(e, t) {
	let n = /* @__PURE__ */ Xo(t, T_);
	ls(e, Qo(() => n, { get icon() {
		return w_;
	} }));
}
// src/TaskCreateForm.svelte
var D_ = /* @__PURE__ */ W("<div class=\"pw-task-calendar\"><button type=\"button\" class=\"wp-secondary-action\"> </button> <small> </small></div>"), O_ = /* @__PURE__ */ W("<button type=\"button\"> </button>"), k_ = /* @__PURE__ */ W("<li><span> </span><button type=\"button\"><!></button></li>"), A_ = /* @__PURE__ */ W("<ul class=\"pw-task-subtasks\"></ul>"), j_ = /* @__PURE__ */ W("<option> </option>"), M_ = /* @__PURE__ */ W("<p class=\"ws-form-error\" role=\"alert\"> </p>"), N_ = /* @__PURE__ */ W("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span> <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span> </span> <textarea name=\"description\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend> </legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!> </span> <div><label><input type=\"radio\" name=\"priority\" value=\"高\"/><span> </span></label> <label><input type=\"radio\" name=\"priority\" value=\"普通\"/><span> </span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!> </span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span> </span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span> </span></label></div></div></fieldset> <div class=\"pw-task-schedule\"><label class=\"pw-task-field\"><span> </span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <label class=\"pw-task-field\"><span> </span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span> </span><select name=\"reminderMinutes\"><option> </option><option> </option><option> </option><option> </option><option> </option></select></label> <small> </small></div> <!> <div class=\"pw-task-field\"><label for=\"pw-task-tag\"> </label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\"> </label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" maxlength=\"80\"/><button type=\"button\"><!></button></div></div> <details class=\"pw-task-options\"><summary> <!></summary> <label class=\"pw-task-field\"><span> </span><select name=\"project\"><option> </option><!></select></label></details> <!></div> <footer><button type=\"button\"> </button> <button type=\"submit\"><!> </button></footer></form>");
function P_(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ I(un(Hi(() => t.existing?.title ?? ""))), o = /* @__PURE__ */ I(un(Hi(() => t.existing?.description ?? ""))), s = /* @__PURE__ */ I(un(Hi(() => t.existing?.tags?.slice() ?? []))), c = /* @__PURE__ */ I(""), l = un(Hi(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(un(Hi(() => t.existing?.dueDate ?? ""))), f = /* @__PURE__ */ I(un(Hi(() => t.existing?.dueTime ?? ""))), p = /* @__PURE__ */ I(un(Hi(() => String(t.existing?.reminderMinutes ?? "")))), m = /* @__PURE__ */ F(() => t.existing?.dueDate === H(d) && t.existing?.dueTime === H(f) && String(t.existing?.reminderMinutes ?? "") === H(p)), h = /* @__PURE__ */ I(!1), g = /* @__PURE__ */ I(void 0);
	function _(e) {
		let t = e.trim();
		t && !H(s).includes(t) && H(s).push(t), L(c, "");
	}
	function v() {
		let e = H(u).trim();
		e && l.push({
			title: e,
			completed: !1
		}), L(u, "");
	}
	async function y(e) {
		if (e.preventDefault(), !H(a).trim() || H(h)) return;
		_(H(c)), v();
		let n = new FormData(e.currentTarget);
		L(h, !0), L(g, void 0);
		try {
			await t.save({
				title: H(a).trim(),
				project: String(n.get("project") ?? ""),
				priority: n.get("priority") === "高" ? "高" : "普通",
				urgent: n.get("urgent") === "yes",
				dueDate: H(d) || null,
				dueTime: H(d) && H(f) ? H(f) : void 0,
				reminderMinutes: H(d) && H(f) && H(p) !== "" ? Number(H(p)) : null,
				description: H(o).trim(),
				tags: [...H(s)],
				subtasks: l.map((e) => ({ ...e }))
			});
		} catch (e) {
			L(g, e, !0);
		} finally {
			L(h, !1);
		}
	}
	var b = N_(), x = R(b), S = R(x), C = R(S);
	__(C, {
		size: 32,
		"aria-hidden": "true"
	});
	var w = B(C, 1, !0);
	P(S);
	var T = B(S, 2);
	b_(R(T), {
		size: 22,
		"aria-hidden": "true"
	}), P(T), P(x);
	var E = B(x, 2), ee = R(E), te = R(ee), ne = R(te);
	xe(), P(te);
	var re = B(te, 2);
	So(re), Y(re, "maxlength", 200);
	var ie = z(B(re, 2));
	P(ee);
	var D = B(ee, 2), O = R(D), ae = z(O, !0), oe = B(O, 2);
	Pr(oe), Y(oe, "maxlength", 500);
	var k = z(B(oe, 2));
	P(D);
	var se = B(D, 2), ce = R(se), le = z(ce, !0), ue = B(ce, 2), A = R(ue), j = R(A);
	C_(j, {
		size: 18,
		"aria-hidden": "true"
	});
	var de = B(j, 1, !0);
	P(A);
	var fe = B(A, 2), M = R(fe), pe = R(M);
	So(pe);
	var me = z(B(pe), !0);
	P(M);
	var he = B(M, 2), ge = R(he);
	So(ge);
	var N = z(B(ge), !0);
	P(he), P(fe), P(ue);
	var _e = B(ue, 2), ve = R(_e), ye = R(ve);
	Om(ye, {
		size: 18,
		"aria-hidden": "true"
	});
	var be = B(ye, 1, !0);
	P(ve);
	var Se = B(ve, 2), Ce = R(Se), we = R(Ce);
	So(we);
	var Te = z(B(we), !0);
	P(Ce);
	var Ee = B(Ce, 2), De = R(Ee);
	So(De);
	var Oe = z(B(De), !0);
	P(Ee), P(Se), P(_e), P(se);
	var ke = B(se, 2), Ae = R(ke), je = R(Ae), Me = z(je, !0), Ne = B(je), Pe = R(Ne);
	Tc(Pe, {
		size: 18,
		"aria-hidden": "true"
	});
	var Fe = B(Pe);
	So(Fe), P(Ne), P(Ae);
	var Ie = B(Ae, 2), Le = R(Ie), Re = z(Le, !0), ze = B(Le);
	So(ze), P(Ie);
	var Be = B(Ie, 2), Ve = R(Be), He = z(Ve, !0), Ue = B(Ve), We = R(Ue), Ge = z(We, !0);
	We.value = We.__value = "";
	var Ke = B(We), qe = z(Ke, !0);
	Ke.value = Ke.__value = "0";
	var Je = B(Ke), Ye = z(Je, !0);
	Je.value = Je.__value = "5";
	var Xe = B(Je), Ze = z(Xe, !0);
	Xe.value = Xe.__value = "15";
	var Qe = B(Xe), tt = z(Qe, !0);
	Qe.value = Qe.__value = "60", P(Ue), lo(Ue), P(Be);
	var nt = z(B(Be, 2), !0);
	P(ke);
	var rt = B(ke, 2), it = (e) => {
		var r = D_(), i = R(r), a = z(i, !0), o = z(B(i, 2), !0);
		P(r), V((e, t) => {
			i.disabled = !H(m) || H(h), K(a, e), K(o, t);
		}, [() => n()("加入系统日历 (.ics)", "Add to system calendar (.ics)"), () => H(m) ? n()("导入日历后请确认通知已开启；改期不会自动同步。", "Confirm notifications are enabled after importing; rescheduling does not sync automatically.") : n()("请先保存时间和提醒设置，再从任务详情导出。", "Save time and reminder settings before exporting from task details.")]), U("click", i, () => vh(t.existing)), G(e, r);
	};
	q(rt, (e) => {
		t.existing?.dueAt != null && e(it);
	});
	var at = B(rt, 2), ot = R(at), st = z(ot, !0), ct = B(ot, 2), lt = R(ct);
	E_(lt, {
		size: 18,
		"aria-hidden": "true"
	});
	var ut = B(lt, 2);
	So(ut), P(ct);
	var dt = B(ct, 2), ft = R(dt);
	J(ft, 16, () => js, (e) => e, (e, t) => {
		var r = O_(), i = z(r, !0);
		V((e, t) => {
			Y(r, "aria-pressed", e), K(i, t);
		}, [() => H(s).includes(t), () => Ms(n(), t)]), U("click", r, () => {
			H(s).includes(t) ? L(s, H(s).filter((e) => e !== t), !0) : _(t);
		}), G(e, r);
	}), J(B(ft, 2), 16, () => H(s).filter((e) => !js.includes(e)), (e) => e, (e, t) => {
		var r = O_(), i = z(r);
		V((e) => {
			Y(r, "aria-label", e), K(i, `${t ?? ""} ×`);
		}, [() => n()("移除标签 ", "Remove tag ") + t]), U("click", r, () => L(s, H(s).filter((e) => e !== t), !0)), G(e, r);
	}), P(dt), P(at);
	var pt = B(at, 2), mt = R(pt), ht = z(mt, !0), gt = B(mt, 2), _t = (e) => {
		var t = A_();
		J(t, 21, () => l, za, (e, t, r) => {
			var i = k_(), a = R(i), o = z(a, !0), s = B(a);
			b_(R(s), {
				size: 16,
				"aria-hidden": "true"
			}), P(s), P(i), V((e) => {
				K(o, H(t).title), Y(s, "aria-label", e);
			}, [() => n()("移除子任务 ", "Remove subtask ") + H(t).title]), U("click", s, () => l.splice(r, 1)), G(e, i);
		}), P(t), G(e, t);
	};
	q(gt, (e) => {
		l.length && e(_t);
	});
	var vt = B(gt, 2), yt = R(vt);
	So(yt);
	var bt = B(yt);
	__(R(bt), {
		size: 18,
		"aria-hidden": "true"
	}), P(bt), P(vt), P(pt);
	var xt = B(pt, 2), St = R(xt), Ct = R(St);
	Qp(B(Ct), {
		size: 16,
		"aria-hidden": "true"
	}), P(St);
	var wt = B(St, 2), Tt = R(wt), Et = z(Tt, !0), Dt = B(Tt), Ot = R(Dt), kt = z(Ot, !0);
	Ot.value = Ot.__value = "", J(B(Ot), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = j_(), r = z(n, !0), i = {};
		V(() => {
			K(r, H(t).name), i !== (i = H(t).id) && (n.value = (n.__value = i) ?? "");
		}), G(e, n);
	}), P(Dt);
	var At;
	lo(Dt), P(wt), P(xt);
	var jt = B(xt, 2), Mt = (e) => {
		var t = M_(), r = z(t, !0);
		V((e) => K(r, e), [() => qs(H(g), n())]), G(e, t);
	};
	q(jt, (e) => {
		H(g) && e(Mt);
	}), P(E);
	var Nt = B(E, 2), Pt = R(Nt), Ft = z(Pt, !0), It = B(Pt, 2), Lt = R(It);
	Yp(Lt, {
		size: 18,
		"aria-hidden": "true"
	});
	var Rt = B(Lt, 1, !0);
	P(It), P(Nt), P(b), V((e, n, r, i, s, c, l, u, p, m, g, _, v, y, b, x, S, C, E, ee, te, D, O, se, ce, ue, A, j, fe, M, he, _e, ve) => {
		K(w, e), Y(T, "aria-label", n), K(ne, `${r ?? ""} `), Y(re, "placeholder", i), K(ie, `${H(a).length ?? ""}/200`), K(ae, s), Y(oe, "placeholder", c), K(k, `${H(o).length ?? ""}/500`), K(le, l), K(de, u), wo(pe, (t.existing ?? t.defaults)?.priority === "高"), K(me, p), wo(ge, (t.existing ?? t.defaults)?.priority !== "高"), K(N, m), K(be, g), wo(we, (t.existing ?? t.defaults)?.urgent === !0), K(Te, _), wo(De, (t.existing ?? t.defaults)?.urgent !== !0), K(Oe, v), K(Me, y), K(Re, b), ze.disabled = !H(d), K(He, x), Ue.disabled = !H(d) || !H(f), K(Ge, S), K(qe, C), K(Ye, E), K(Ze, ee), K(tt, te), K(nt, D), K(st, O), Y(ut, "placeholder", se), K(ht, ce), Y(yt, "placeholder", ue), Y(bt, "aria-label", A), bt.disabled = j, K(Ct, `${fe ?? ""} `), K(Et, M), K(kt, he), At !== (At = t.existing?.project ?? "") && (Dt.value = (Dt.__value = At) ?? "", co(Dt, At)), Pt.disabled = H(h), K(Ft, _e), It.disabled = H(h), K(Rt, ve);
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
		() => H(d) && H(f) ? n()(`按工作台时区 ${_h(t.utcOffsetMinutes)} 提醒`, `Reminder in workspace timezone ${_h(t.utcOffsetMinutes)}`) : n()("填写日期和时间后可设置定时提醒", "Set a reminder after entering a date and time"),
		() => n()("任务标签", "Task tags"),
		() => n()("添加标签…", "Add tag…"),
		() => n()("任务清单（子任务）", "Subtasks"),
		() => n()("添加子任务…", "Add subtask…"),
		() => n()("添加子任务", "Add subtask"),
		() => !H(u).trim(),
		() => n()("更多选项", "More options"),
		() => n()("关联项目", "Project"),
		() => n()("无关联项目", "No project"),
		() => n()("取消", "Cancel"),
		() => n()("保存任务", "Save task")
	]), oa("submit", b, y), U("click", T, function(...e) {
		t.close?.apply(this, e);
	}), Ao(re, () => H(a), (e) => L(a, e)), Ao(oe, () => H(o), (e) => L(o, e)), Ao(Fe, () => H(d), (e) => L(d, e)), Ao(ze, () => H(f), (e) => L(f, e)), uo(Ue, () => H(p), (e) => L(p, e)), U("keydown", ut, (e) => {
		e.key === "Enter" && (e.preventDefault(), _(H(c)));
	}), Ao(ut, () => H(c), (e) => L(c, e)), U("keydown", yt, (e) => {
		e.key === "Enter" && (e.preventDefault(), v());
	}), Ao(yt, () => H(u), (e) => L(u, e)), U("click", bt, v), U("click", Pt, function(...e) {
		t.close?.apply(this, e);
	}), G(e, b), et(), i();
}
sa(["click", "keydown"]);
// src/DueReminderDialog.svelte
var F_ = /* @__PURE__ */ W("<li><p><strong> </strong><time> </time></p> <div class=\"pw-reminder-actions\"><!> <!></div></li>"), I_ = /* @__PURE__ */ W("<p class=\"ws-form-error\" role=\"alert\"> </p>"), L_ = /* @__PURE__ */ W("<dialog class=\"pw-dialog pw-due-dialog\" aria-labelledby=\"pw-due-dialog-title\"><header class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <h2 id=\"pw-due-dialog-title\"> </h2></header> <ul class=\"pw-due-dialog-list\"></ul> <!> <footer><!></footer></dialog>");
function R_(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ I(void 0), o = /* @__PURE__ */ new Set(), s = new Bg(), c = /* @__PURE__ */ F(() => t.dueTasks.filter((e) => s.has(lh(e))));
	dr(() => {
		let e = H(a), n = t.openedAt, r = t.dueTasks;
		if (!e || n === void 0 || (e.open && !H(c).length && e.close(), document.hidden || !document.hasFocus()) || !e.open && document.querySelector("dialog[open], :popover-open, :is(input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])):focus")) return;
		let i = r.filter((e) => e.dueAt > n && !o.has(lh(e)));
		if (i.length) {
			e.open || s.clear();
			for (let e of i) {
				let t = lh(e);
				o.add(t), s.add(t);
			}
			e.open || e.showModal();
		}
	});
	var l = L_(), u = R(l), d = R(u);
	sc(R(d), {
		size: 22,
		"aria-hidden": "true"
	}), P(d);
	var f = z(B(d, 2), !0);
	P(u);
	var p = B(u, 2);
	J(p, 21, () => H(c), (e) => lh(e), (e, r) => {
		var i = F_(), o = R(i), s = R(o), c = z(s, !0), l = B(s), u = z(l, !0);
		P(o);
		var d = B(o, 2), f = R(d);
		{
			let e = /* @__PURE__ */ F(() => n()(`查看任务：${H(r).title}`, `View task: ${H(r).title}`));
			Ap(f, {
				variant: "outline",
				get "aria-label"() {
					return H(e);
				},
				onclick: () => {
					H(a)?.close(), t.view(H(r));
				},
				children: (e, t) => {
					xe();
					var r = ya();
					V((e) => K(r, e), [() => n()("查看任务", "View task")]), G(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var p = B(f, 2);
		{
			let e = /* @__PURE__ */ F(() => n()(`确认提醒：${H(r).title}`, `Acknowledge: ${H(r).title}`));
			Ap(p, {
				get disabled() {
					return t.acknowledging;
				},
				get "aria-label"() {
					return H(e);
				},
				onclick: () => t.acknowledge(H(r)),
				children: (e, t) => {
					xe();
					var r = ya();
					V((e) => K(r, e), [() => n()("知道了", "Got it")]), G(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		P(d), P(i), V(() => {
			K(c, H(r).title), Y(l, "datetime", `${H(r).dueDate}T${H(r).dueTime}`), K(u, H(r).dueTime);
		}), G(e, i);
	}), P(p);
	var m = B(p, 2), h = (e) => {
		var r = I_(), i = z(r, !0);
		V((e) => K(i, e), [() => t.error(n())]), G(e, r);
	};
	q(m, (e) => {
		t.error && e(h);
	});
	var g = B(m, 2);
	Ap(R(g), {
		variant: "ghost",
		onclick: () => H(a)?.close(),
		children: (e, t) => {
			xe();
			var r = ya();
			V((e) => K(r, e), [() => n()("稍后处理", "Later")]), G(e, r);
		},
		$$slots: { default: !0 }
	}), P(g), P(l), Fo(l, (e) => L(a, e), () => H(a)), V((e) => K(f, e), [() => n()("任务时间到了", "Tasks due now")]), G(e, l), et(), i();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock-3.svelte
var z_ = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6h4" }]]
};
z_.node;
var B_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function V_(e, t) {
	let n = /* @__PURE__ */ Xo(t, B_);
	ls(e, Qo(() => n, { get icon() {
		return z_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/map-pin.svelte
var H_ = {
	name: "map-pin",
	size: 24,
	node: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", {
		cx: "12",
		cy: "10",
		r: "3"
	}]]
};
H_.node;
var U_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function W_(e, t) {
	let n = /* @__PURE__ */ Xo(t, U_);
	ls(e, Qo(() => n, { get icon() {
		return H_;
	} }));
}
// src/CalendarSchedule.svelte
var G_ = /* @__PURE__ */ W("<button type=\"button\"> </button>"), K_ = /* @__PURE__ */ W("<button class=\"cs-create\" type=\"button\"><!> </button>"), q_ = /* @__PURE__ */ W("<span> </span>"), J_ = /* @__PURE__ */ W("<span class=\"cs-event-chip\"> </span>"), Y_ = /* @__PURE__ */ W("<button type=\"button\"><span class=\"cs-day-number\"> </span> <span class=\"cs-cell-events\"></span></button>"), X_ = /* @__PURE__ */ W("<div class=\"cs-calendar\"><div class=\"cs-weekdays\"></div> <div class=\"cs-grid\"></div></div>"), Z_ = /* @__PURE__ */ W("<button type=\"button\"><small> </small><strong> </strong> <span> </span></button>"), Q_ = /* @__PURE__ */ W("<div></div>"), $_ = /* @__PURE__ */ W("<!> ", 1), e1 = /* @__PURE__ */ W("<li><time> <!></time><div><strong> </strong><span><!><em> </em></span></div></li>"), t1 = /* @__PURE__ */ W("<li class=\"cs-empty\"> </li>"), n1 = /* @__PURE__ */ W("<div class=\"cs-tools\"><div class=\"cs-period\"><button type=\"button\"><!></button> <strong> </strong> <button type=\"button\"><!></button> <button class=\"cs-today\" type=\"button\"> </button></div> <div class=\"cs-controls\"><div class=\"cs-view-switch\" role=\"group\"></div> <!></div></div> <!> <section class=\"cs-selected\" aria-labelledby=\"cs-selected-title\"><div class=\"cs-section-head\"><h2 id=\"cs-selected-title\"> </h2><a href=\"#schedule\"> <!></a></div> <ul class=\"cs-day-list\"></ul></section>", 1), r1 = /* @__PURE__ */ W("<small> </small>"), i1 = /* @__PURE__ */ W("<li tabindex=\"-1\"><time> <br/><strong> </strong><!></time><i aria-hidden=\"true\"></i><div><strong> </strong><span> <!></span></div><em> </em></li>"), a1 = /* @__PURE__ */ W("<section class=\"cs-timeline-group\"><h3> </h3> <ul class=\"cs-timeline\"></ul></section>"), o1 = /* @__PURE__ */ W("<div class=\"cs-timeline-groups\"></div>"), s1 = /* @__PURE__ */ W("<p class=\"cs-empty\"> </p>"), c1 = /* @__PURE__ */ W("<div class=\"cs-schedule\" id=\"schedule\"><div class=\"cs-scope-tabs\" role=\"group\"></div> <!></div>"), l1 = /* @__PURE__ */ W("<section class=\"cs-panel\"><!></section>");
function u1(e, t) {
	$e(t, !0);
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
	}, s = /* @__PURE__ */ F(() => [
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
	]), c = /* @__PURE__ */ F(() => ({
		all: n()("全部", "All"),
		mine: n()("我的日程", "My schedule"),
		team: n()("团队日程", "Team schedule"),
		shared: n()("共享日程", "Shared schedule")
	})), l = /* @__PURE__ */ F(() => ({
		today: n()("今天", "Today"),
		upcoming: n()("即将开始", "Upcoming"),
		ended: n()("已结束", "Ended")
	})), u = [
		"all",
		"mine",
		"team",
		"shared"
	], d = /* @__PURE__ */ F(() => o[r() === "zh-CN" ? "zh-CN" : "en"]), f = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "long"
	})), p = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric",
		weekday: "long"
	})), m = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "short",
		day: "numeric"
	})), h = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		timeStyle: "short",
		timeZone: "UTC"
	})), g = /* @__PURE__ */ F(() => new Intl.NumberFormat(r())), _ = /* @__PURE__ */ I("month"), v = /* @__PURE__ */ I("all"), y = /* @__PURE__ */ I(un(Hi(() => t.today))), b = /* @__PURE__ */ I(un(/* @__PURE__ */ new Date()));
	dr(() => {
		let e = setInterval(() => L(b, /* @__PURE__ */ new Date(), !0), 3e4);
		return () => clearInterval(e);
	});
	let x = /* @__PURE__ */ F(() => S(H(y)));
	function S(e) {
		return /* @__PURE__ */ new Date(`${e}T12:00:00`);
	}
	let C = Rm;
	function w(e) {
		return H(k).filter((t) => t.date === e).sort((e, t) => e.time.localeCompare(t.time));
	}
	function T(e, t) {
		return Array.from({ length: t }, (t, n) => C(e, n));
	}
	function E(e) {
		return e.scope ?? "mine";
	}
	function ee(e) {
		let n = H(b).toTimeString().slice(0, 5);
		return e.date > t.today || e.date === t.today && e.time > n ? "upcoming" : e.date === t.today && e.endTime && e.endTime > n ? "active" : "ended";
	}
	function te(e) {
		let t = ee(e);
		return t === "upcoming" ? n()("待开始", "Upcoming") : t === "active" ? n()("进行中", "In progress") : n()("已结束", "Ended");
	}
	function ne(e) {
		return e === t.today ? n()("今天", "Today") : H(m).format(S(e));
	}
	function re(e) {
		let t = /* @__PURE__ */ new Date(`2000-01-01T${e}Z`);
		return Number.isNaN(t.getTime()) ? e : H(h).format(t);
	}
	function ie(e, t) {
		let r = H(p).format(S(e)), i = H(g).format(t);
		return n()(`${r}，${i} 项日程`, `${r}, ${i} ${t === 1 ? "event" : "events"}`);
	}
	function D(e) {
		L(y, e, !0);
	}
	function O(e) {
		if (H(_) !== "month") {
			D(C(H(y), e * (H(_) === "week" ? 7 : 1)));
			return;
		}
		let t = new Date(H(x).getFullYear(), H(x).getMonth() + e, 1, 12), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
		t.setDate(Math.min(n, H(x).getDate())), D(Lm(t));
	}
	function ae() {
		D(t.today);
	}
	function oe(e) {
		let t = S(e);
		return t.setDate(t.getDate() - (t.getDay() + 6) % 7), Lm(t);
	}
	let k = /* @__PURE__ */ F(() => t.appointments.filter((e) => H(v) === "all" || E(e) === H(v)).filter((e) => {
		let n = t.query.trim().toLowerCase();
		return !n || [
			e.title,
			e.location,
			e.date,
			e.time
		].some((e) => e?.toLowerCase().includes(n));
	})), se = /* @__PURE__ */ F(() => {
		let e = (new Date(H(x).getFullYear(), H(x).getMonth(), 1, 12).getDay() + 6) % 7, t = e + new Date(H(x).getFullYear(), H(x).getMonth() + 1, 0).getDate() > 35 ? 42 : 35;
		return Array.from({ length: t }, (t, n) => {
			let r = new Date(H(x).getFullYear(), H(x).getMonth(), n - e + 1, 12);
			return {
				date: Lm(r),
				day: r.getDate(),
				current: r.getMonth() === H(x).getMonth()
			};
		});
	}), ce = /* @__PURE__ */ F(() => T(oe(H(y)), 7)), le = /* @__PURE__ */ F(() => t.calendar && H(_) === "month" ? H(f).format(H(x)) : H(p).format(S(H(y)))), ue = /* @__PURE__ */ F(() => w(H(y))), A = /* @__PURE__ */ F(() => {
		let e = [...H(k).filter((e) => e.date === t.today)].sort((e, t) => {
			let n = ee(e) !== "ended";
			return n === (ee(t) !== "ended") ? n ? e.time.localeCompare(t.time) : t.time.localeCompare(e.time) : n ? -1 : 1;
		}), n = [...H(k)].filter((e) => e.date > t.today).sort((e, t) => `${e.date}${e.time}`.localeCompare(`${t.date}${t.time}`)), r = [...H(k)].filter((e) => e.date < t.today).sort((e, t) => `${t.date}${t.time}`.localeCompare(`${e.date}${e.time}`));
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
	var j = l1(), de = R(j), fe = (e) => {
		var r = n1(), i = Cn(r), a = R(i), o = R(a);
		Qg(R(o), {
			size: 18,
			"aria-hidden": "true"
		}), P(o);
		var c = B(o, 2), l = z(c, !0), u = B(c, 2);
		Bh(R(u), {
			size: 18,
			"aria-hidden": "true"
		}), P(u);
		var f = B(u, 2), m = z(f, !0);
		P(a);
		var h = B(a, 2), v = R(h);
		J(v, 21, () => H(s), (e) => e.id, (e, t) => {
			var n = G_(), r = z(n, !0);
			V(() => {
				Y(n, "aria-pressed", H(_) === H(t).id), K(r, H(t).label);
			}), U("click", n, () => L(_, H(t).id, !0)), G(e, n);
		}), P(v);
		var b = B(v, 2), x = (e) => {
			var r = K_(), i = R(r);
			Kc(i, {
				size: 16,
				"aria-hidden": "true"
			});
			var a = B(i, 1, !0);
			P(r), V((e) => K(a, e), [() => n()("新建日程", "New event")]), U("click", r, () => t.create?.(H(y))), G(e, r);
		};
		q(b, (e) => {
			t.create && e(x);
		}), P(h), P(i);
		var C = B(i, 2), T = (e) => {
			var n = X_(), r = R(n);
			J(r, 21, () => H(d), za, (e, t) => {
				var n = q_(), r = z(n, !0);
				V(() => K(r, H(t))), G(e, n);
			}), P(r);
			var i = B(r, 2);
			J(i, 21, () => H(se), (e) => e.date, (e, n) => {
				let r = /* @__PURE__ */ F(() => w(H(n).date));
				var i = Y_();
				let a;
				var o = R(i), s = z(o, !0), c = B(o, 2);
				J(c, 21, () => H(r), (e) => e.id, (e, t) => {
					var n = J_(), r = z(n);
					V((e, i) => {
						Y(n, "data-tone", e), Y(n, "title", H(t).title), K(r, `${i ?? ""} ${H(t).title ?? ""}`);
					}, [() => E(H(t)), () => re(H(t).time)]), G(e, n);
				}), P(c), P(i), V((e, r) => {
					Y(i, "aria-label", e), Y(i, "aria-pressed", H(y) === H(n).date), a = no(i, 1, "cs-cell", null, a, {
						adjacent: !H(n).current,
						selected: H(y) === H(n).date,
						current: t.today === H(n).date
					}), K(s, r);
				}, [() => ie(H(n).date, H(r).length), () => H(g).format(H(n).day)]), U("click", i, () => D(H(n).date)), G(e, i);
			}), P(i), P(n), V(() => Y(n, "aria-label", H(le))), G(e, n);
		}, ee = (e) => {
			let r = /* @__PURE__ */ F(() => H(_) === "week" ? H(ce) : [H(y)]);
			var i = Q_();
			let a;
			J(i, 20, () => H(r), (e) => e, (e, r) => {
				let i = /* @__PURE__ */ F(() => w(r).length), a = /* @__PURE__ */ F(() => H(g).format(H(i)));
				var o = Z_();
				let s;
				var c = R(o), l = z(c, !0), u = B(c), f = z(u, !0), p = z(B(u, 2), !0);
				P(o), V((e, n, i, a) => {
					Y(o, "aria-label", e), Y(o, "aria-pressed", r === H(y)), s = no(o, 1, "", null, s, {
						selected: r === H(y),
						current: r === t.today
					}), K(l, n), K(f, i), K(p, a);
				}, [
					() => ie(r, H(i)),
					() => H(d)[(S(r).getDay() + 6) % 7],
					() => r.slice(8),
					() => n()(`${H(a)} 项`, `${H(a)} ${H(i) === 1 ? "event" : "events"}`)
				]), U("click", o, () => D(r)), G(e, o);
			}), P(i), V(() => a = no(i, 1, "cs-range-grid", null, a, { single: H(_) === "day" })), G(e, i);
		};
		q(C, (e) => {
			H(_) === "month" ? e(T) : e(ee, -1);
		});
		var ne = B(C, 2), oe = R(ne), k = R(oe), A = z(k), j = B(k), de = R(j);
		Lp(B(de), {
			size: 14,
			"aria-hidden": "true"
		}), P(j), P(oe);
		var fe = B(oe, 2);
		J(fe, 21, () => H(ue), (e) => e.id, (e, t) => {
			var n = e1(), r = R(n), i = R(r, !0), a = B(i), o = (e) => {
				var n = ya();
				V((e) => K(n, `–${e ?? ""}`), [() => re(H(t).endTime)]), G(e, n);
			};
			q(a, (e) => {
				H(t).endTime && e(o);
			}), P(r);
			var s = B(r), c = R(s), l = z(c, !0), u = B(c), d = R(u), f = (e) => {
				var n = $_(), r = Cn(n);
				W_(r, {
					size: 14,
					"aria-hidden": "true"
				});
				var i = B(r, 1, !0);
				V(() => K(i, H(t).location)), G(e, n);
			};
			q(d, (e) => {
				H(t).location && e(f);
			});
			var p = z(B(d), !0);
			P(u), P(s), P(n), V((e, a, o) => {
				Y(n, "data-tone", e), Y(r, "datetime", `${H(t).date}T${H(t).time}`), K(i, a), K(l, H(t).title), K(p, o);
			}, [
				() => E(H(t)),
				() => re(H(t).time),
				() => te(H(t))
			]), G(e, n);
		}, (e) => {
			var t = t1(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("这一天暂无日程", "No events on this day")]), G(e, t);
		}), P(fe), P(ne), V((e, t, n, r, i, a, s) => {
			Y(o, "aria-label", e), K(l, H(le)), Y(u, "aria-label", t), K(m, n), Y(v, "aria-label", r), K(A, `${i ?? ""} · ${a ?? ""}`), K(de, `${s ?? ""} `);
		}, [
			() => n()("上一个时段", "Previous period"),
			() => n()("下一个时段", "Next period"),
			() => n()("今天", "Today"),
			() => n()("日历视图", "Calendar view"),
			() => H(y) === t.today ? n()("今日日程", "Today's schedule") : n()("当天日程", "Daily schedule"),
			() => H(p).format(S(H(y))),
			() => n()("全部", "All events")
		]), U("click", o, () => O(-1)), U("click", u, () => O(1)), U("click", f, ae), G(e, r);
	}, M = (e) => {
		var t = c1(), r = R(t);
		J(r, 20, () => u, (e) => e, (e, t) => {
			var n = G_(), r = z(n, !0);
			V(() => {
				Y(n, "aria-pressed", H(v) === t), K(r, H(c)[t]);
			}), U("click", n, () => L(v, t, !0)), G(e, n);
		}), P(r);
		var i = B(r, 2), a = (e) => {
			var t = o1();
			J(t, 23, () => H(A), (e) => e.id, (e, t, n) => {
				var r = a1(), i = R(r), a = z(i, !0), o = B(i, 2);
				J(o, 21, () => H(t).items, (e) => e.id, (e, t) => {
					var n = i1(), r = R(n), i = R(r, !0), a = B(i, 2), o = z(a, !0), s = B(a), l = (e) => {
						var n = r1(), r = z(n);
						V((e) => K(r, `–${e ?? ""}`), [() => re(H(t).endTime)]), G(e, n);
					};
					q(s, (e) => {
						H(t).endTime && e(l);
					}), P(r);
					var u = B(r, 2), d = R(u), f = z(d, !0), p = B(d), m = R(p, !0), h = B(m), g = (e) => {
						var n = ya();
						V(() => K(n, `· ${H(t).location ?? ""}`)), G(e, n);
					};
					q(h, (e) => {
						H(t).location && e(g);
					}), P(p), P(u);
					var _ = z(B(u), !0);
					P(n), V((e, a, s, c, l) => {
						Y(n, "id", "pw-item-" + H(t).id), Y(n, "data-tone", e), Y(r, "datetime", `${H(t).date}T${H(t).time}`), K(i, a), K(o, s), K(f, H(t).title), K(m, c), K(_, l);
					}, [
						() => E(H(t)),
						() => ne(H(t).date),
						() => re(H(t).time),
						() => H(c)[E(H(t))] ?? H(c).mine,
						() => te(H(t))
					]), G(e, n);
				}), P(o), P(r), V(() => {
					Y(r, "aria-labelledby", "cs-group-" + H(n)), Y(i, "id", "cs-group-" + H(n)), K(a, H(l)[H(t).id]);
				}), G(e, r);
			}), P(t), G(e, t);
		}, o = (e) => {
			var t = s1(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("暂无匹配的日程", "No matching events")]), G(e, t);
		};
		q(i, (e) => {
			H(A).length ? e(a) : e(o, -1);
		}), P(t), V((e) => Y(r, "aria-label", e), [() => n()("日程范围", "Schedule scope")]), G(e, t);
	};
	q(de, (e) => {
		t.calendar ? e(fe) : e(M, -1);
	}), P(j), V((e) => Y(j, "aria-label", e), [() => t.calendar ? n()("日历", "Calendar") : n()("日程安排", "Schedule")]), G(e, j), et(), a();
}
sa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-kanban.svelte
var d1 = {
	name: "folder-kanban",
	size: 24,
	node: [
		["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }],
		["path", { d: "M8 10v4" }],
		["path", { d: "M12 10v2" }],
		["path", { d: "M16 10v6" }]
	]
};
d1.node;
var f1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function p1(e, t) {
	let n = /* @__PURE__ */ Xo(t, f1);
	ls(e, Qo(() => n, { get icon() {
		return d1;
	} }));
}
// src/ProjectBoard.svelte
var m1 = /* @__PURE__ */ W("<time> </time>"), h1 = /* @__PURE__ */ W("<span> </span>"), g1 = /* @__PURE__ */ W("<article class=\"project-card\" tabindex=\"-1\"><div class=\"project-card-title\"><h3> </h3><span> </span></div> <progress max=\"100\"></progress> <p> </p> <footer><span> </span><!></footer> <a class=\"project-task-link\"> </a></article>"), _1 = /* @__PURE__ */ W("<p class=\"project-empty\"> </p>"), v1 = /* @__PURE__ */ W("<section><header><h2><!> </h2><span> </span></header> <div class=\"project-cards\"></div></section>"), y1 = /* @__PURE__ */ W("<div class=\"project-columns\"></div>"), b1 = /* @__PURE__ */ W("<span class=\"project-no-date\"> </span>"), x1 = /* @__PURE__ */ W("<article class=\"project-list-row\" role=\"listitem\" tabindex=\"-1\"><span class=\"project-list-icon\"><!></span> <div><h2> </h2><p> </p></div> <progress max=\"100\"></progress> <strong> </strong> <!> <a class=\"project-task-link\"> </a></article>"), S1 = /* @__PURE__ */ W("<div class=\"project-list\" role=\"list\"></div>"), C1 = /* @__PURE__ */ W("<section class=\"project-board\"><div class=\"project-toolbar\"><div class=\"project-switcher\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div> <button type=\"button\" class=\"project-create\"><!> </button></div> <!></section>");
function w1(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = /* @__PURE__ */ I("board"), s = /* @__PURE__ */ F(() => t.query.trim().toLowerCase()), c = /* @__PURE__ */ F(() => H(s) ? t.projects.filter((e) => `${e.name} ${e.detail}`.toLowerCase().includes(H(s))) : t.projects), l = /* @__PURE__ */ F(() => {
		let e = {
			active: [],
			done: [],
			overdue: []
		};
		for (let n of H(c)) {
			let r = Bm(t.tasks, n.id);
			e[r.total > 0 && r.complete === r.total ? "done" : n.dueDate && n.dueDate < t.today ? "overdue" : "active"].push(n);
		}
		return e;
	}), u = /* @__PURE__ */ F(() => [
		{
			id: "active",
			label: n()("进行中", "In progress"),
			tone: "active",
			icon: V_
		},
		{
			id: "done",
			label: n()("已完成", "Completed"),
			tone: "done",
			icon: Lh
		},
		{
			id: "overdue",
			label: n()("延期", "Overdue"),
			tone: "overdue",
			icon: Tc
		}
	]), d = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), f = /* @__PURE__ */ F(() => new Intl.NumberFormat(r())), p = /* @__PURE__ */ F(() => new Intl.NumberFormat(r(), { style: "percent" }));
	function m(e) {
		return e ? H(d).format(/* @__PURE__ */ new Date(e + "T12:00")) : n()("未设置截止日期", "No due date");
	}
	function h(e) {
		return Bm(t.tasks, e.id);
	}
	var g = C1(), _ = R(g), v = R(_), y = R(v), b = R(y);
	gm(b, {
		size: 17,
		"aria-hidden": "true"
	});
	var x = B(b, 1, !0);
	P(y);
	var S = B(y, 2), C = R(S);
	Sm(C, {
		size: 17,
		"aria-hidden": "true"
	});
	var w = B(C, 1, !0);
	P(S), P(v);
	var T = B(v, 2), E = R(T);
	p1(E, {
		size: 17,
		"aria-hidden": "true"
	});
	var ee = B(E, 1, !0);
	P(T), P(_);
	var te = B(_, 2), ne = (e) => {
		var t = y1();
		J(t, 21, () => H(u), (e) => e.id, (e, t) => {
			var r = v1(), i = R(r), a = R(i), o = R(a);
			$a(o, () => H(t).icon, (e, t) => {
				t(e, {
					size: 19,
					"aria-hidden": "true"
				});
			});
			var s = B(o, 1, !0);
			P(a);
			var c = z(B(a), !0);
			P(i);
			var u = B(i, 2);
			J(u, 21, () => H(l)[H(t).id], (e) => e.id, (e, t) => {
				let r = /* @__PURE__ */ F(() => h(H(t)));
				var i = g1(), a = R(i), o = R(a), s = z(o, !0), c = z(B(o), !0);
				P(a);
				var l = B(a, 2), u = B(l, 2), d = z(u, !0), g = B(u, 2), _ = R(g), v = z(_), y = B(_), b = (e) => {
					var n = m1(), r = z(n, !0);
					V((e) => {
						Y(n, "datetime", H(t).dueDate), K(r, e);
					}, [() => m(H(t).dueDate)]), G(e, n);
				}, x = (e) => {
					var t = h1(), n = z(t, !0);
					V((e) => K(n, e), [() => m()]), G(e, t);
				};
				q(y, (e) => {
					H(t).dueDate ? e(b) : e(x, -1);
				}), P(g);
				var S = B(g, 2), C = z(S, !0);
				P(i), V((e, n, a, o, u, f, p, m, h) => {
					Y(i, "id", "pw-item-" + H(t).id), K(s, H(t).name), K(c, e), Co(l, H(r).percent), Y(l, "aria-label", n), K(d, a), K(v, `${o ?? ""}/${u ?? ""} ${f ?? ""}`), Y(S, "href", p), Y(S, "aria-label", m), K(C, h);
				}, [
					() => H(p).format(H(r).percent / 100),
					() => n()(`${H(t).name}完成度`, `Progress for ${H(t).name}`),
					() => H(t).detail || n()("暂无项目描述", "No project description"),
					() => H(f).format(H(r).complete),
					() => H(f).format(H(r).total),
					() => n()("项任务完成", H(r).total === 1 ? "task complete" : "tasks complete"),
					() => "#tasks?project=" + encodeURIComponent(H(t).id),
					() => n()(`查看${H(t).name}的任务`, `View tasks for ${H(t).name}`),
					() => n()("查看任务", "View tasks")
				]), G(e, i);
			}, (e) => {
				var t = _1(), r = z(t, !0);
				V((e) => K(r, e), [() => n()("暂无项目", "No projects")]), G(e, t);
			}), P(u), P(r), V((e) => {
				no(r, 1, "project-column project-column-" + H(t).tone), Y(r, "aria-labelledby", "project-" + H(t).id), Y(a, "id", "project-" + H(t).id), K(s, H(t).label), K(c, e);
			}, [() => H(f).format(H(l)[H(t).id].length)]), G(e, r);
		}), P(t), G(e, t);
	}, re = (e) => {
		var t = S1();
		J(t, 21, () => H(c), (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ F(() => h(H(t)));
			var i = x1(), a = R(i);
			p1(R(a), {
				size: 19,
				"aria-hidden": "true"
			}), P(a);
			var o = B(a, 2), s = R(o), c = z(s, !0), l = z(B(s), !0);
			P(o);
			var u = B(o, 2), d = B(u, 2), f = z(d, !0), g = B(d, 2), _ = (e) => {
				var n = m1(), r = z(n, !0);
				V((e) => {
					Y(n, "datetime", H(t).dueDate), K(r, e);
				}, [() => m(H(t).dueDate)]), G(e, n);
			}, v = (e) => {
				var t = b1(), n = z(t, !0);
				V((e) => K(n, e), [() => m()]), G(e, t);
			};
			q(g, (e) => {
				H(t).dueDate ? e(_) : e(v, -1);
			});
			var y = B(g, 2), b = z(y, !0);
			P(i), V((e, n, a, o, s, d) => {
				Y(i, "id", "pw-item-" + H(t).id), K(c, H(t).name), K(l, e), Co(u, H(r).percent), Y(u, "aria-label", n), K(f, a), Y(y, "href", o), Y(y, "aria-label", s), K(b, d);
			}, [
				() => H(t).detail || n()("暂无项目描述", "No project description"),
				() => n()(`${H(t).name}完成度`, `Progress for ${H(t).name}`),
				() => H(p).format(H(r).percent / 100),
				() => "#tasks?project=" + encodeURIComponent(H(t).id),
				() => n()(`查看${H(t).name}的任务`, `View tasks for ${H(t).name}`),
				() => n()("查看任务", "View tasks")
			]), G(e, i);
		}, (e) => {
			var t = _1(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("暂无匹配项目", "No matching projects")]), G(e, t);
		}), P(t), G(e, t);
	};
	q(te, (e) => {
		H(o) === "board" ? e(ne) : e(re, -1);
	}), P(g), V((e, t, n, r, i) => {
		Y(g, "aria-label", e), Y(v, "aria-label", t), Y(y, "aria-pressed", H(o) === "board"), K(x, n), Y(S, "aria-pressed", H(o) === "list"), K(w, r), K(ee, i);
	}, [
		() => n()("项目看板", "Project board"),
		() => n()("项目视图", "Project view"),
		() => n()("看板", "Board"),
		() => n()("列表", "List"),
		() => n()("新建项目", "New project")
	]), U("click", y, () => L(o, "board")), U("click", S, () => L(o, "list")), U("click", T, function(...e) {
		t.create?.apply(this, e);
	}), G(e, g), et(), a();
}
sa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/download.svelte
var T1 = {
	name: "download",
	size: 24,
	node: [
		["path", { d: "M12 15V3" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "m7 10 5 5 5-5" }]
	]
};
T1.node;
var E1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function D1(e, t) {
	let n = /* @__PURE__ */ Xo(t, E1);
	ls(e, Qo(() => n, { get icon() {
		return T1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle.svelte
var O1 = {
	name: "circle",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]]
};
O1.node;
var k1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function A1(e, t) {
	let n = /* @__PURE__ */ Xo(t, k1);
	ls(e, Qo(() => n, { get icon() {
		return O1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/sticky-note.svelte
var j1 = {
	name: "sticky-note",
	size: 24,
	node: [["path", { d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" }], ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5" }]]
};
j1.node;
var M1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function N1(e, t) {
	let n = /* @__PURE__ */ Xo(t, M1);
	ls(e, Qo(() => n, { get icon() {
		return j1;
	} }));
}
// src/WorkspaceRecords.svelte
var P1 = /* @__PURE__ */ W("<button type=\"button\"> </button>"), F1 = /* @__PURE__ */ W("<div><!> <strong> </strong><span> </span></div>"), I1 = /* @__PURE__ */ W("<div class=\"review-metrics\"></div>"), L1 = /* @__PURE__ */ W("<h2 class=\"records-subtitle\"> </h2>"), R1 = /* @__PURE__ */ W("<p> </p>"), z1 = /* @__PURE__ */ W("<span> </span>"), B1 = /* @__PURE__ */ W("<time> </time>"), V1 = /* @__PURE__ */ W("<button type=\"button\"><!></button>"), H1 = /* @__PURE__ */ W("<a><!></a>"), U1 = /* @__PURE__ */ W("<article class=\"record-row\" tabindex=\"-1\"><span class=\"record-icon\"><!></span> <div class=\"record-main\"><h2> </h2><!></div> <div class=\"record-meta\"><span> </span> <!> <!></div> <div class=\"record-actions\"><!> <!> <button type=\"button\"><!></button> <button type=\"button\"><!></button></div></article>"), W1 = /* @__PURE__ */ W("<button type=\"button\" class=\"ws-add\"><!> </button>"), G1 = /* @__PURE__ */ W("<div class=\"records-empty\"><p> </p> <!></div>"), K1 = /* @__PURE__ */ W("<nav class=\"records-pagination\"><span> </span><button type=\"button\"> </button><span role=\"status\"> </span><button type=\"button\"> </button></nav>"), q1 = /* @__PURE__ */ W("<section><header class=\"records-toolbar\"><div class=\"records-tabs\" role=\"group\"></div></header> <!> <!> <div class=\"records-list\"></div> <!></section>");
function J1(e, t) {
	$e(t, !0);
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
	], l = /* @__PURE__ */ I("全部"), u = /* @__PURE__ */ I(1), d = /* @__PURE__ */ F(() => t.query.trim().toLowerCase()), f = /* @__PURE__ */ F(() => t.kind === "files" ? o : t.kind === "reviews" ? s : c), p = /* @__PURE__ */ F(() => ({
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
	let h = /* @__PURE__ */ F(() => t.entries.filter((e) => H(d) && ![
		e.title,
		e.detail,
		e.category,
		e.fileName,
		e.date
	].some((e) => e?.toLowerCase().includes(H(d))) ? !1 : H(l) === "全部" ? !0 : t.kind === "files" ? m(e) === H(l) : t.kind === "reviews" ? H(l) === "已完成" == !!e.completed : H(l) === "团队共享" == !!e.shared)), g = /* @__PURE__ */ F(() => Math.max(1, Math.ceil(H(h).length / 6))), _ = /* @__PURE__ */ F(() => Math.min(H(u), H(g))), v = /* @__PURE__ */ F(() => t.kind === "files" ? H(h).slice((H(_) - 1) * 6, H(_) * 6) : H(h));
	dr(() => {
		H(d) !== void 0 && L(u, 1);
	});
	let y = /* @__PURE__ */ F(() => {
		let e = t.today.slice(0, 7), r = (t) => t.date?.slice(0, 7) === e;
		return [
			{
				label: n()("本月复盘", "Reviews this month"),
				value: t.entries.filter(r).length,
				tone: "blue"
			},
			{
				label: H(p).已完成,
				value: t.entries.filter((e) => r(e) && e.completed).length,
				tone: "green"
			},
			{
				label: H(p).进行中,
				value: t.entries.filter((e) => r(e) && !e.completed).length,
				tone: "orange"
			}
		];
	}), b = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), x = /* @__PURE__ */ F(() => new Intl.NumberFormat(r()));
	function S(e) {
		return e === t.today ? n()("今天", "Today") : H(b).format(/* @__PURE__ */ new Date(`${e}T12:00`));
	}
	function C(e) {
		return t.kind === "notes" ? N1 : t.kind === "files" ? pm : e.completed ? Yp : A1;
	}
	function w(e) {
		L(l, e, !0), L(u, 1);
	}
	function T(e) {
		t.update({
			...e,
			completed: !e.completed
		});
	}
	var E = q1(), ee = R(E), te = R(ee);
	J(te, 20, () => H(f), (e) => e, (e, t) => {
		var n = P1(), r = z(n, !0);
		V(() => {
			Y(n, "aria-pressed", H(l) === t), K(r, H(p)[t]);
		}), U("click", n, () => w(t)), G(e, n);
	}), P(te), P(ee);
	var ne = B(ee, 2), re = (e) => {
		var t = I1();
		J(t, 21, () => H(y), (e) => e.tone, (e, t) => {
			var n = F1(), r = R(n), i = (e) => {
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
			q(r, (e) => {
				H(t).tone === "blue" ? e(i) : H(t).tone === "green" ? e(a, 1) : e(o, -1);
			});
			var s = B(r, 2), c = z(s, !0), l = z(B(s), !0);
			P(n), V((e) => {
				no(n, 1, "review-metric metric-" + H(t).tone), K(c, e), K(l, H(t).label);
			}, [() => H(x).format(H(t).value)]), G(e, n);
		}), P(t), V((e) => Y(t, "aria-label", e), [() => n()("复盘统计", "Review statistics")]), G(e, t);
	};
	q(ne, (e) => {
		t.kind === "reviews" && e(re);
	});
	var ie = B(ne, 2), D = (e) => {
		var t = L1(), r = z(t, !0);
		V((e) => K(r, e), [() => n()("复盘列表", "Reviews")]), G(e, t);
	};
	q(ie, (e) => {
		t.kind === "reviews" && e(D);
	});
	var O = B(ie, 2);
	J(O, 21, () => H(v), (e) => e.id, (e, r) => {
		let i = /* @__PURE__ */ F(() => C(H(r)));
		var a = U1(), o = R(a);
		$a(R(o), () => H(i), (e, t) => {
			t(e, {
				size: 21,
				"aria-hidden": "true"
			});
		}), P(o);
		var s = B(o, 2), c = R(s), l = z(c, !0), u = B(c), d = (e) => {
			var t = R1(), n = z(t, !0);
			V((e) => K(n, e), [() => [H(r).detail, H(r).fileName === H(r).title ? void 0 : H(r).fileName].filter(Boolean).join(" · ")]), G(e, t);
		};
		q(u, (e) => {
			(H(r).detail || H(r).fileName && H(r).fileName !== H(r).title) && e(d);
		}), P(s);
		var f = B(s, 2), h = R(f), g = z(h, !0), _ = B(h, 2), v = (e) => {
			var t = z1(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("无附件", "No attachment")]), G(e, t);
		};
		q(_, (e) => {
			t.kind === "files" && !H(r).hasAttachment && e(v);
		});
		var y = B(_, 2), b = (e) => {
			var t = B1(), n = z(t, !0);
			V((e) => {
				Y(t, "datetime", H(r).date), K(n, e);
			}, [() => S(H(r).date)]), G(e, t);
		};
		q(y, (e) => {
			H(r).date && e(b);
		}), P(f);
		var x = B(f, 2), w = R(x), E = (e) => {
			var t = V1(), i = R(t), a = (e) => {
				Yp(e, {
					size: 17,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				A1(e, {
					size: 17,
					"aria-hidden": "true"
				});
			};
			q(i, (e) => {
				H(r).completed ? e(a) : e(o, -1);
			}), P(t), V((e, n) => {
				Y(t, "aria-label", e), Y(t, "title", n);
			}, [() => H(r).completed ? n()(`标记进行中 ${H(r).title}`, `Mark ${H(r).title} as in progress`) : n()(`完成 ${H(r).title}`, `Complete ${H(r).title}`), () => H(r).completed ? n()("标记进行中", "Mark as in progress") : n()("标记已完成", "Mark as completed")]), U("click", t, () => T(H(r))), G(e, t);
		};
		q(w, (e) => {
			t.kind === "reviews" && e(E);
		});
		var ee = B(w, 2), te = (e) => {
			var t = H1();
			D1(R(t), {
				size: 17,
				"aria-hidden": "true"
			}), P(t), V((e, n, i) => {
				Y(t, "href", e), Y(t, "download", H(r).fileName || H(r).title), Y(t, "aria-label", n), Y(t, "title", i);
			}, [
				() => Ws.attachment(H(r).id),
				() => n()(`下载 ${H(r).title}`, `Download ${H(r).title}`),
				() => n()("下载", "Download")
			]), G(e, t);
		};
		q(ee, (e) => {
			t.kind === "files" && H(r).hasAttachment && e(te);
		});
		var ne = B(ee, 2);
		Yg(R(ne), {
			size: 17,
			"aria-hidden": "true"
		}), P(ne);
		var re = B(ne, 2);
		Qh(R(re), {
			size: 17,
			"aria-hidden": "true"
		}), P(re), P(x), P(a), V((e, t, n, i, o) => {
			Y(a, "id", "pw-item-" + H(r).id), K(l, H(r).title), K(g, e), Y(ne, "aria-label", t), Y(ne, "title", n), Y(re, "aria-label", i), Y(re, "title", o);
		}, [
			() => H(p)[t.kind === "files" ? m(H(r)) : t.kind === "reviews" ? H(r).completed ? "已完成" : "进行中" : H(r).shared ? "团队共享" : "仅自己"],
			() => n()(`编辑 ${H(r).title}`, `Edit ${H(r).title}`),
			() => n()("编辑", "Edit"),
			() => n()(`删除 ${H(r).title}`, `Delete ${H(r).title}`),
			() => n()("删除", "Delete")
		]), U("click", ne, () => t.edit(H(r))), U("click", re, () => t.remove(H(r))), G(e, a);
	}, (e) => {
		var r = G1(), i = R(r), a = z(i, !0), o = B(i, 2), s = (e) => {
			var r = W1(), i = R(r);
			Kc(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = B(i, 1, !0);
			P(r), V((e) => K(a, e), [() => t.kind === "files" ? n()("上传", "Upload") : t.kind === "reviews" ? n()("发起复盘", "Start a review") : n()("新建纪要", "New note")]), U("click", r, function(...e) {
				t.create?.apply(this, e);
			}), G(e, r);
		};
		q(o, (e) => {
			!t.entries.length && !H(d) && e(s);
		}), P(r), V((e) => K(a, e), [() => t.entries.length ? n()("没有匹配的记录", "No matching records") : n()("暂无记录", "No records yet")]), G(e, r);
	}), P(O);
	var ae = B(O, 2), oe = (e) => {
		var t = K1(), r = R(t), i = z(r, !0), a = B(r), o = z(a, !0), s = B(a), c = z(s), l = B(s), d = z(l, !0);
		P(t), V((e, n, r, s, u, f) => {
			Y(t, "aria-label", e), K(i, n), a.disabled = H(_) === 1, K(o, r), K(c, `${s ?? ""} / ${u ?? ""}`), l.disabled = H(_) === H(g), K(d, f);
		}, [
			() => n()("记录分页", "Records pagination"),
			() => n()(`共 ${H(x).format(H(h).length)} 项`, `${H(x).format(H(h).length)} ${H(h).length === 1 ? "record" : "records"}`),
			() => n()("上一页", "Previous"),
			() => H(x).format(H(_)),
			() => H(x).format(H(g)),
			() => n()("下一页", "Next")
		]), U("click", a, () => L(u, H(_) - 1)), U("click", l, () => L(u, H(_) + 1)), G(e, t);
	};
	q(ae, (e) => {
		t.kind === "files" && e(oe);
	}), P(E), V((e, n) => {
		no(E, 1, "workspace-records workspace-records-" + t.kind), Y(E, "aria-label", e), Y(te, "aria-label", n);
	}, [() => t.kind === "files" ? n()("资料归档列表", "Archived files") : t.kind === "reviews" ? n()("复盘列表", "Reviews") : n()("工作纪要列表", "Work notes"), () => n()("筛选记录", "Filter records")]), G(e, E), et(), a();
}
sa(["click"]);
// src/WorkspacePeople.svelte
var Y1 = /* @__PURE__ */ W("<button type=\"button\"> </button>"), X1 = /* @__PURE__ */ W("<li><span class=\"wp-avatar\" aria-hidden=\"true\"> </span><div class=\"wp-message-body\"><header><strong> </strong><time> </time></header><p> </p><button type=\"button\"> </button></div></li>"), Z1 = /* @__PURE__ */ W("<ul class=\"wp-messages\"></ul>"), Q1 = /* @__PURE__ */ W("<p class=\"wp-empty\"> </p>"), $1 = /* @__PURE__ */ W("<p class=\"ws-form-error\" role=\"alert\"> </p>"), e0 = /* @__PURE__ */ W("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!> <form class=\"wp-composer\"><label for=\"wp-message\"> </label><textarea id=\"wp-message\" rows=\"3\" maxlength=\"2000\"></textarea><!><div><span> </span><button type=\"submit\"> </button></div></form></section>"), t0 = /* @__PURE__ */ W("<time> </time>"), n0 = /* @__PURE__ */ W("<li><span class=\"wp-notice-mark\" aria-hidden=\"true\">•</span><div><strong> </strong><p> </p></div><!></li>"), r0 = /* @__PURE__ */ W("<ul class=\"wp-notifications\"></ul>"), i0 = /* @__PURE__ */ W("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!></section>"), a0 = /* @__PURE__ */ W("<a> </a>"), o0 = /* @__PURE__ */ W("<li><span aria-hidden=\"true\">▤</span><div><strong> </strong><p> <!></p><p> </p></div><!></li>"), s0 = /* @__PURE__ */ W("<ul class=\"wp-files\"></ul>"), c0 = /* @__PURE__ */ W("<div class=\"wp-people\"><nav class=\"wp-tabs\"></nav> <!></div>");
function l0(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", i), r = () => Ko(Ts, "$language", i), [i, a] = qo(), o = $o(t, "messagesEnabled", 3, !0), s = /* @__PURE__ */ F(() => [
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
	]), c = /* @__PURE__ */ I("discussion"), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(!1), d = /* @__PURE__ */ I(void 0), f = /* @__PURE__ */ F(() => H(d) ? qs(H(d).cause, n()) : ""), p = /* @__PURE__ */ F(() => t.query.trim().toLocaleLowerCase()), m = /* @__PURE__ */ F(() => t.messages.filter((e) => !H(p) || `${e.author} ${e.text}`.toLocaleLowerCase().includes(H(p)))), h = /* @__PURE__ */ F(() => t.people.filter((e) => !H(p) || `${e.title} ${e.detail}`.toLocaleLowerCase().includes(H(p)))), g = /* @__PURE__ */ F(() => t.files.filter((e) => !H(p) || `${e.title} ${e.detail} ${e.fileName ?? ""}`.toLocaleLowerCase().includes(H(p)))), _ = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), {
		dateStyle: "medium",
		timeStyle: "short"
	})), v = /* @__PURE__ */ F(() => new Intl.DateTimeFormat(r(), { dateStyle: "medium" })), y = /* @__PURE__ */ F(() => new Intl.NumberFormat(r())), b = /^\d{4}-\d{2}-\d{2}$/;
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
		return t ? (b.test(e) ? H(v) : H(_)).format(t) : e;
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
	let w = /* @__PURE__ */ F(() => [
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
	].filter((e) => !H(p) || `${e.label} ${e.detail}`.toLocaleLowerCase().includes(H(p))).sort((e, t) => t.timestamp - e.timestamp));
	function T(e) {
		switch (e) {
			case "文档": return n()("文档", "Documents");
			case "图片": return n()("图片", "Images");
			case "代码": return n()("代码", "Code");
			case "其他": return n()("其他", "Other");
			default: return e ?? n()("工作区记录", "Workspace record");
		}
	}
	let E = /* @__PURE__ */ F(() => H(y).format(H(h).length)), ee = /* @__PURE__ */ F(() => H(y).format(H(m).length)), te = /* @__PURE__ */ F(() => H(y).format(H(g).length));
	async function ne(e) {
		e.preventDefault();
		let n = H(l).trim();
		if (n && !H(u)) {
			L(u, !0), L(d, void 0);
			try {
				await t.send(n), H(l).trim() === n && L(l, "");
			} catch (e) {
				L(d, { cause: e }, !0);
			} finally {
				L(u, !1);
			}
		}
	}
	function re(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
		return Math.abs(t) % 360;
	}
	var ie = c0(), D = R(ie);
	J(D, 21, () => H(s), (e) => e.id, (e, t) => {
		var n = Y1();
		let r;
		var i = z(n, !0);
		V(() => {
			Y(n, "aria-pressed", H(c) === H(t).id), r = no(n, 1, "", null, r, { active: H(c) === H(t).id }), K(i, H(t).label);
		}), U("click", n, () => L(c, H(t).id, !0)), G(e, n);
	}), P(D);
	var O = B(D, 2), ae = (e) => {
		var r = e0(), i = R(r), a = R(i), o = z(a, !0), s = z(B(a), !0);
		P(i);
		var c = B(i, 2), d = (e) => {
			var r = Z1();
			J(r, 21, () => H(m), (e) => e.id, (e, r) => {
				var i = X1(), a = R(i);
				let o;
				var s = z(a, !0), c = B(a), l = R(c), u = R(l), d = z(u, !0), f = B(u), p = z(f, !0);
				P(l);
				var m = B(l), h = z(m, !0), g = B(m);
				let _;
				var v = z(g);
				P(c), P(i), V((e, t, n, i, c) => {
					o = io(a, "", o, { "--wp-avatar-hue": e }), K(s, t), K(d, H(r).author), Y(f, "datetime", H(r).at), K(p, n), K(h, H(r).text), Y(g, "aria-pressed", !!H(r).liked), Y(g, "aria-label", i), _ = no(g, 1, "", null, _, { liked: H(r).liked }), K(v, `♥ ${c ?? ""}`);
				}, [
					() => re(H(r).author),
					() => H(r).author.slice(0, 1),
					() => S(H(r).at),
					() => H(r).liked ? n()("取消点赞", "Unlike") : n()("点赞", "Like"),
					() => H(r).liked ? n()("已赞", "Liked") : n()("点赞", "Like")
				]), U("click", g, () => t.toggleLike(H(r).id)), G(e, i);
			}), P(r), G(e, r);
		}, p = (e) => {
			var t = Q1(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("还没有讨论消息，发出第一条消息吧。", "No messages yet. Start the conversation.")]), G(e, t);
		};
		q(c, (e) => {
			H(m).length ? e(d) : e(p, -1);
		});
		var g = B(c, 2), _ = R(g), v = z(_, !0), b = B(_);
		Pr(b);
		var x = B(b), C = (e) => {
			var t = $1(), n = z(t, !0);
			V(() => K(n, H(f))), G(e, t);
		};
		q(x, (e) => {
			H(f) && e(C);
		});
		var w = B(x), T = R(w), te = z(T), ie = B(T), D = z(ie, !0);
		P(w), P(g), P(r), V((e, t, n, i, a, c, l, u, d) => {
			Y(r, "aria-label", e), K(o, t), K(s, n), K(v, i), Y(b, "placeholder", a), K(te, `${c ?? ""}/${l ?? ""}`), ie.disabled = u, K(D, d);
		}, [
			() => n()("团队讨论", "Team discussion"),
			() => n()("团队讨论", "Team discussion"),
			() => n()(`${H(E)} 位成员 · ${H(ee)} 条消息`, `${H(E)} ${H(h).length === 1 ? "member" : "members"} · ${H(ee)} ${H(m).length === 1 ? "message" : "messages"}`),
			() => n()("发送讨论消息", "Send a discussion message"),
			() => n()("写下消息…", "Write a message…"),
			() => H(y).format(H(l).length),
			() => H(y).format(2e3),
			() => H(u) || !H(l).trim(),
			() => n()("发送消息", "Send message")
		]), oa("submit", g, ne), Ao(b, () => H(l), (e) => L(l, e)), G(e, r);
	}, oe = (e) => {
		var t = i0(), r = R(t), i = R(r), a = z(i, !0), o = z(B(i), !0);
		P(r);
		var s = B(r, 2), c = (e) => {
			var t = r0();
			J(t, 21, () => H(w), (e) => e.id, (e, t) => {
				var n = n0(), r = B(R(n)), i = R(r), a = z(i, !0), o = z(B(i), !0);
				P(r);
				var s = B(r), c = (e) => {
					var n = t0(), r = z(n, !0);
					V(() => {
						Y(n, "datetime", H(t).datetime), K(r, H(t).labelTime);
					}), G(e, n);
				};
				q(s, (e) => {
					H(t).at && e(c);
				}), P(n), V(() => {
					K(a, H(t).label), K(o, H(t).detail);
				}), G(e, n);
			}), P(t), G(e, t);
		}, l = (e) => {
			var t = Q1(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("暂无团队动态", "No team activity yet")]), G(e, t);
		};
		q(s, (e) => {
			H(w).length ? e(c) : e(l, -1);
		}), P(t), V((e, n, r) => {
			Y(t, "aria-label", e), K(a, n), K(o, r);
		}, [
			() => n()("团队通知", "Team notifications"),
			() => n()("团队动态", "Team activity"),
			() => n()("来自本地成员、消息与文件记录", "From local member, message, and file records")
		]), G(e, t);
	}, k = (e) => {
		var t = i0(), r = R(t), i = R(r), a = z(i, !0), o = z(B(i), !0);
		P(r);
		var s = B(r, 2), c = (e) => {
			var t = s0();
			J(t, 21, () => H(g), (e) => e.id, (e, t) => {
				var r = o0(), i = B(R(r)), a = R(i), o = z(a, !0), s = B(a), c = R(s), l = B(c), u = (e) => {
					var n = t0(), r = z(n, !0);
					V((e) => {
						Y(n, "datetime", H(t).date), K(r, e);
					}, [() => S(H(t).date)]), G(e, n);
				}, d = (e) => {
					var t = ya();
					V((e) => K(t, e), [() => n()("未记录日期", "No date recorded")]), G(e, t);
				};
				q(l, (e) => {
					H(t).date ? e(u) : e(d, -1);
				}), P(s);
				var f = z(B(s), !0);
				P(i);
				var p = B(i), m = (e) => {
					var r = a0(), i = z(r, !0);
					V((e, n) => {
						Y(r, "href", e), Y(r, "download", H(t).fileName || H(t).title), K(i, n);
					}, [() => Ws.attachment(H(t).id), () => n()("下载", "Download")]), G(e, r);
				};
				q(p, (e) => {
					H(t).hasAttachment && e(m);
				}), P(r), V((e) => {
					K(o, H(t).title), K(c, `${e ?? ""} · `), K(f, H(t).detail);
				}, [() => H(t).fileName ?? T(H(t).category)]), G(e, r);
			}), P(t), G(e, t);
		}, l = (e) => {
			var t = Q1(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("暂无匹配文件", "No matching files")]), G(e, t);
		};
		q(s, (e) => {
			H(g).length ? e(c) : e(l, -1);
		}), P(t), V((e, n, r) => {
			Y(t, "aria-label", e), K(a, n), K(o, r);
		}, [
			() => n()("团队文件", "Team files"),
			() => n()("共享文件", "Shared files"),
			() => n()(`${H(te)} 份`, `${H(te)} ${H(g).length === 1 ? "file" : "files"}`)
		]), G(e, t);
	};
	q(O, (e) => {
		H(c) === "discussion" ? e(ae) : H(c) === "notifications" ? e(oe, 1) : e(k, -1);
	}), P(ie), V((e) => Y(D, "aria-label", e), [() => n()("团队协同分区", "Team collaboration sections")]), G(e, ie), et(), a();
}
sa(["click"]);
// src/WorkspaceSettings.svelte
var u0 = /* @__PURE__ */ W("<small> </small>"), d0 = /* @__PURE__ */ W("<button type=\"button\" class=\"wp-secondary-action\"> </button>"), f0 = /* @__PURE__ */ W("<input type=\"checkbox\"/>"), p0 = /* @__PURE__ */ W("<small role=\"alert\"> </small>"), m0 = /* @__PURE__ */ W("<div class=\"wp-setting-row\"><span><strong> </strong> <small> </small> <!></span> <button type=\"button\" class=\"wp-secondary-action\"> </button></div>"), h0 = /* @__PURE__ */ W("<p class=\"ws-form-error\" role=\"alert\"> </p>"), g0 = /* @__PURE__ */ W("<p role=\"status\"> </p>"), _0 = /* @__PURE__ */ W("<div class=\"wp-settings\"><section class=\"wp-settings-group\" aria-labelledby=\"wp-general-title\"><header><h2 id=\"wp-general-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input maxlength=\"40\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <div class=\"wp-setting-row\"><span><strong> </strong></span><!></div></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-notification-title\"><header><h2 id=\"wp-notification-title\"> </h2><p> </p></header> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span> <!></div> <!> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input type=\"checkbox\"/></label></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-advanced-title\"><header><h2 id=\"wp-advanced-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><button type=\"button\" class=\"wp-secondary-action\"> </button></div> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><button type=\"button\" class=\"wp-secondary-action\"> </button></div></section> <section class=\"wp-settings-group wp-about\" aria-labelledby=\"wp-about-title\"><header><h2 id=\"wp-about-title\"> </h2><p> </p></header> <p> </p></section> <!> <!> <footer class=\"wp-settings-footer\"><span aria-live=\"polite\"> </span><button type=\"button\"> </button></footer></div>");
function v0(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = /* @__PURE__ */ I(un(Hi(() => t.data.name))), o = /* @__PURE__ */ I(un(Hi(() => t.data.compact))), s = un(Hi(() => ({
		tasks: t.data.notifications?.tasks ?? !0,
		messages: t.data.notifications?.messages ?? !0,
		email: t.data.notifications?.email ?? !1
	}))), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(!1), u = /* @__PURE__ */ I(un(Hi(() => t.data.startInCalendar ?? !1))), d = /* @__PURE__ */ I(!1), f = /* @__PURE__ */ I(!1), p = /* @__PURE__ */ I(void 0), m = /* @__PURE__ */ I(!1);
	function h(e) {
		return JSON.stringify(e);
	}
	let g = /* @__PURE__ */ F(() => H(a).trim()), _ = /* @__PURE__ */ F(() => ({
		name: H(g),
		compact: H(o),
		notifications: { ...s },
		startInCalendar: H(u)
	})), v = /* @__PURE__ */ I(un(h(Hi(() => H(_))))), y = /* @__PURE__ */ F(() => h(H(_)) === H(v) ? H(d) ? "saved" : "unchanged" : "dirty");
	async function b() {
		if (H(f) || H(y) !== "dirty") return;
		let e = {
			...H(_),
			notifications: { ...H(_).notifications }
		};
		L(f, !0), L(p, void 0);
		try {
			await t.save(e), L(v, h(e), !0), L(d, !0);
		} catch (e) {
			L(p, (t) => qs(e, t));
		} finally {
			L(f, !1);
		}
	}
	async function x() {
		if (!H(c)) {
			L(c, !0);
			try {
				await t.enableDesktopNotifications() === "granted" && t.setDesktopNotifications(!0);
			} catch (e) {
				L(p, (t) => qs(e, t));
			} finally {
				L(c, !1);
			}
		}
	}
	function S() {
		L(l, !1);
		try {
			let e = dh(n()("个人工作台 · 测试通知", "Workbench · Test notification"), n()("这是一条测试通知，不会影响任务提醒。", "This test notification does not affect task reminders."), "workbench-test");
			e.onerror = () => {
				L(l, !0);
			};
		} catch (e) {
			if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			L(l, !0);
		}
	}
	async function C() {
		if (!H(f)) {
			L(f, !0), L(p, void 0), L(m, !1);
			try {
				let e = zm();
				if (!e) {
					L(m, !0);
					return;
				}
				let r = await Ws.me(), i = `${e.tasks.length} ${n()("项任务", "tasks")}, ${e.projects.length} ${n()("个项目", "projects")}, ${e.schedule.length} ${n()("项日程", "events")}, ${e.files.length + e.reviews.length + e.notes.length + e.people.length} ${n()("条记录", "records")}, ${e.messages?.length ?? 0} ${n()("条讨论", "messages")} ${n()("及工作台设置", "and workbench settings")}`;
				window.confirm(n()(`导入到 ${r.email}？\n导入范围：${i}。原浏览器数据不会删除。`, `Import into ${r.email}?\nScope: ${i}. The original browser data will be kept.`)) && await t.importWorkspace(e);
			} catch (e) {
				L(p, e instanceof SyntaxError ? (e) => e("浏览器中的旧版工作台数据格式无效。", "The legacy workbench data in this browser is invalid.") : (t) => qs(e, t), !0);
			} finally {
				L(f, !1);
			}
		}
	}
	function w() {
		try {
			localStorage.removeItem("portico.ssr-svelte.appearance"), window.dispatchEvent(new StorageEvent("storage", { key: "portico.ssr-svelte.appearance" }));
		} catch (e) {
			L(p, (t) => qs(e, t));
		}
	}
	var T = _0(), E = R(T), ee = R(E), te = R(ee), ne = z(te, !0), re = z(B(te), !0);
	P(ee);
	var ie = B(ee, 2), D = R(ie), O = R(D), ae = z(O, !0), oe = z(B(O), !0);
	P(D), Pp(B(D), {}), P(ie);
	var k = B(ie, 2), se = R(k), ce = R(se), le = z(ce, !0), ue = z(B(ce), !0);
	P(se);
	var A = B(se);
	So(A), P(k);
	var j = B(k, 2), de = R(j), fe = R(de), M = z(fe, !0), pe = z(B(fe), !0);
	P(de);
	var me = B(de);
	So(me), P(j);
	var he = B(j, 2), ge = R(he), N = R(ge), _e = z(N, !0), ve = z(B(N), !0);
	P(ge);
	var ye = B(ge);
	So(ye), P(he);
	var be = B(he, 2), xe = R(be), Se = z(R(xe), !0);
	P(xe), Bs(B(xe), {}), P(be), P(E);
	var Ce = B(E, 2), we = R(Ce), Te = R(we), Ee = z(Te, !0), De = z(B(Te), !0);
	P(we);
	var Oe = B(we, 2), ke = R(Oe), Ae = R(ke), je = z(Ae, !0), Me = z(B(Ae), !0);
	P(ke);
	var Ne = B(ke);
	So(Ne), P(Oe);
	var Pe = B(Oe, 2), Fe = R(Pe), Ie = R(Fe), Le = z(Ie, !0), Re = z(B(Ie), !0);
	P(Fe);
	var ze = B(Fe, 2), Be = (e) => {
		var t = u0(), r = z(t, !0);
		V((e) => K(r, e), [() => n()("需要受支持的桌面浏览器和 HTTPS 或本地地址。", "Requires a supported desktop browser and HTTPS or a local address.")]), G(e, t);
	}, Ve = (e) => {
		var t = u0(), r = z(t, !0);
		V((e) => K(r, e), [() => n()("浏览器已阻止。请在此站点的权限设置中允许通知。", "Blocked by your browser. Allow notifications in this site’s permissions.")]), G(e, t);
	}, He = (e) => {
		var t = d0(), r = z(t, !0);
		V((e) => {
			t.disabled = H(c), K(r, e);
		}, [() => H(c) ? n()("正在请求…", "Requesting…") : n()("开启桌面通知", "Enable desktop notifications")]), U("click", t, x), G(e, t);
	}, Ue = (e) => {
		var r = f0();
		So(r), V((e) => {
			Y(r, "aria-label", e), wo(r, t.desktopNotifications);
		}, [() => n()("浏览器桌面通知", "Browser desktop notifications")]), U("change", r, ({ currentTarget: e }) => t.setDesktopNotifications(e.checked)), G(e, r);
	};
	q(ze, (e) => {
		t.desktopNotificationPermission === "unsupported" ? e(Be) : t.desktopNotificationPermission === "denied" ? e(Ve, 1) : t.desktopNotificationPermission === "default" ? e(He, 2) : e(Ue, -1);
	}), P(Pe);
	var We = B(Pe, 2), Ge = (e) => {
		var t = m0(), r = R(t), i = R(r), a = z(i, !0), o = B(i, 2), s = z(o, !0), c = B(o, 2), u = (e) => {
			var t = p0(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("发送失败，请检查浏览器和系统的通知设置。", "Could not send a notification. Check your browser and system notification settings.")]), G(e, t);
		};
		q(c, (e) => {
			H(l) && e(u);
		}), P(r);
		var d = B(r, 2), f = z(d, !0);
		P(t), V((e, t, n) => {
			K(a, e), K(s, t), K(f, n);
		}, [
			() => n()("测试桌面通知", "Test desktop notification"),
			() => n()("立即发送一条测试通知，不必等待任务到期。", "Send a test notification now, without waiting for a task to be due."),
			() => n()("发送测试通知", "Send test notification")
		]), U("click", d, S), G(e, t);
	};
	q(We, (e) => {
		t.desktopNotificationPermission === "granted" && e(Ge);
	});
	var Ke = B(We, 2), qe = R(Ke), Je = R(qe), Ye = z(Je, !0), Xe = z(B(Je), !0);
	P(qe);
	var Ze = B(qe);
	So(Ze), P(Ke);
	var Qe = B(Ke, 2), tt = R(Qe), nt = R(tt), rt = z(nt, !0), it = z(B(nt), !0);
	P(tt);
	var at = B(tt);
	So(at), P(Qe), P(Ce);
	var ot = B(Ce, 2), st = R(ot), ct = R(st), lt = z(ct, !0), ut = z(B(ct), !0);
	P(st);
	var dt = B(st, 2), ft = R(dt), pt = R(ft), mt = z(pt, !0), ht = z(B(pt), !0);
	P(ft);
	var gt = B(ft), _t = z(gt, !0);
	P(dt);
	var vt = B(dt, 2), yt = R(vt), bt = R(yt), xt = z(bt, !0), St = z(B(bt), !0);
	P(yt);
	var Ct = B(yt), wt = z(Ct, !0);
	P(vt), P(ot);
	var Tt = B(ot, 2), Et = R(Tt), Dt = R(Et), Ot = z(Dt, !0), kt = z(B(Dt), !0);
	P(Et);
	var At = z(B(Et, 2), !0);
	P(Tt);
	var jt = B(Tt, 2), Mt = (e) => {
		var t = h0(), r = z(t, !0);
		V((e) => K(r, e), [() => H(p)(n())]), G(e, t);
	};
	q(jt, (e) => {
		H(p) && e(Mt);
	});
	var Nt = B(jt, 2), Pt = (e) => {
		var t = g0(), r = z(t, !0);
		V((e) => K(r, e), [() => n()("此浏览器没有旧版工作台数据。", "No legacy workbench data was found in this browser.")]), G(e, t);
	};
	q(Nt, (e) => {
		H(m) && e(Pt);
	});
	var Ft = B(Nt, 2), It = R(Ft), Lt = z(It, !0), Rt = B(It), zt = z(Rt, !0);
	P(Ft), P(T), V((e, t, n, r, i, a, o, s, c, l, u, d, p, m, h, g, _, v, b, x, S, C, w, T, E, ee, te, ie, D, O, k, se, ce, j, de, fe) => {
		K(ne, e), K(re, t), K(ae, n), K(oe, r), K(le, i), K(ue, a), Y(A, "aria-label", o), Y(A, "placeholder", s), K(M, c), K(pe, l), K(_e, u), K(ve, d), K(Se, p), K(Ee, m), K(De, h), K(je, g), K(Me, _), K(Le, v), K(Re, b), K(Ye, x), K(Xe, S), K(rt, C), K(it, w), K(lt, T), K(ut, E), K(mt, ee), K(ht, te), K(_t, ie), K(xt, D), K(St, O), Ct.disabled = H(f), K(wt, k), K(Ot, se), K(kt, ce), K(At, j), K(Lt, de), Rt.disabled = H(f) || H(y) !== "dirty", K(zt, fe);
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
		() => n()("管理任务提醒和团队动态。", "Manage task reminders and team activity."),
		() => n()("任务截止提醒", "Task reminders"),
		() => n()("显示工作台到期列表和任务定时提示；不影响已导入的系统日历", "Show due tasks and timed reminders; imported calendar events are unaffected"),
		() => n()("浏览器桌面通知", "Browser desktop notifications"),
		() => n()("保持工作台打开，切到其他标签页或应用时也能收到到点提醒。此设置仅保存在当前浏览器。", "Get due reminders in other tabs or apps while the workbench stays open. This preference is saved in this browser."),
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
		() => H(y) === "saved" ? n()("设置已保存", "Settings saved") : H(y) === "dirty" ? n()("有未保存的更改", "Unsaved changes") : n()("设置未更改", "No changes"),
		() => n()("保存设置", "Save settings")
	]), Ao(A, () => H(a), (e) => L(a, e)), jo(me, () => H(o), (e) => L(o, e)), jo(ye, () => H(u), (e) => L(u, e)), jo(Ne, () => s.tasks, (e) => s.tasks = e), jo(Ze, () => s.messages, (e) => s.messages = e), jo(at, () => s.email, (e) => s.email = e), U("click", gt, w), U("click", Ct, C), U("click", Rt, b), G(e, T), et(), i();
}
sa(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/log-out.svelte
var y0 = {
	name: "log-out",
	size: 24,
	node: [
		["path", { d: "m16 17 5-5-5-5" }],
		["path", { d: "M21 12H9" }],
		["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }]
	]
};
y0.node;
var b0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function x0(e, t) {
	let n = /* @__PURE__ */ Xo(t, b0);
	ls(e, Qo(() => n, { get icon() {
		return y0;
	} }));
}
// src/PersonalWorkbench.svelte
var S0 = /* @__PURE__ */ W("<a><!><span> </span></a>"), C0 = /* @__PURE__ */ W("<sup> </sup>"), w0 = /* @__PURE__ */ W("<li><button type=\"button\"><strong> </strong><small> </small></button> <button type=\"button\"> </button></li>"), T0 = /* @__PURE__ */ W("<h3> </h3> <ul></ul>", 1), E0 = /* @__PURE__ */ W("<button type=\"button\"> </button>"), D0 = /* @__PURE__ */ W("<h3> </h3> <!>", 1), O0 = /* @__PURE__ */ W("<p> </p>"), k0 = /* @__PURE__ */ W("<button type=\"button\" class=\"tl-bell\" popovertarget=\"pw-reminders\"><!><!></button> <div id=\"pw-reminders\" popover=\"\" class=\"tl-popover pw-reminder-list\"><h2> </h2> <!> <!> <!></div>", 1), A0 = /* @__PURE__ */ W("<button type=\"button\" class=\"pw-search-clear\"> </button>"), j0 = /* @__PURE__ */ W("<!> ", 1), M0 = /* @__PURE__ */ W("<div class=\"pw-search\"><!><input type=\"search\"/><!></div> <!> <!> <!>", 1), N0 = /* @__PURE__ */ W("<li><button><strong> </strong><small> </small></button></li>"), P0 = /* @__PURE__ */ W("<li class=\"pw-empty\"> </li>"), F0 = /* @__PURE__ */ W("<section class=\"pw-card pw-search-results\"><ul class=\"pw-records\"></ul></section>"), I0 = /* @__PURE__ */ W("<p class=\"pw-muted\" role=\"status\"> </p>"), L0 = /* @__PURE__ */ W("<h1 class=\"sr-only\" tabindex=\"-1\"> </h1>"), R0 = /* @__PURE__ */ W("<p class=\"ws-form-error\" role=\"alert\"> </p>"), z0 = /* @__PURE__ */ W("<p class=\"ws-form-error pw-reminder-error\" role=\"alert\"> </p>"), B0 = /* @__PURE__ */ W("<aside aria-labelledby=\"pw-reminder-title\"><div class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <div><h2 id=\"pw-reminder-title\"> </h2> <p><strong> </strong><span> </span></p></div></div> <div class=\"pw-reminder-actions\"><!> <!> <!></div> <!></aside>"), V0 = /* @__PURE__ */ W("<label class=\"tl-search\"><!><input type=\"search\"/></label> <button type=\"button\" class=\"tl-profile\" popovertarget=\"ws-appearance\"><!></button> <div id=\"ws-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1), H0 = /* @__PURE__ */ W("<button class=\"ws-add\" type=\"button\"><!> </button>"), U0 = /* @__PURE__ */ W("<section class=\"ws-panel\" aria-labelledby=\"pw-workspace-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-workspace-title\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!> <!> <!></div></header> <!></section>"), W0 = /* @__PURE__ */ W("<label> <input name=\"date\" type=\"date\" required=\"\"/></label> <label> <input name=\"time\" type=\"time\" required=\"\"/></label> <label> <input name=\"endTime\" type=\"time\"/></label> <label> <input name=\"location\" maxlength=\"80\"/></label> <label> <select name=\"scope\"><option> </option><option> </option><option> </option></select></label>", 1), G0 = /* @__PURE__ */ W("<label> <input name=\"date\" type=\"date\"/></label>"), K0 = /* @__PURE__ */ W("<option> </option>"), q0 = /* @__PURE__ */ W("<label> <select name=\"category\"></select></label> <label> <input name=\"file\" type=\"file\"/></label>", 1), J0 = /* @__PURE__ */ W("<label> <select name=\"category\"></select></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"completed\"/> </label>", 1), Y0 = /* @__PURE__ */ W("<label class=\"pw-check\"><input type=\"checkbox\" name=\"shared\"/> </label>"), X0 = /* @__PURE__ */ W("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label> <!> <!>", 1), Z0 = /* @__PURE__ */ W("<form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <!> <div class=\"pw-actions\"><!><!></div></form>"), Q0 = /* @__PURE__ */ W("<!> <div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!> </a> <div class=\"pw-mobile-actions\"><button class=\"pw-menu\" type=\"button\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> </button></div> <nav class=\"pw-nav pw-nav-desktop\"><!></nav> <div class=\"pw-account-actions\"><!> <button class=\"pw-signout\" type=\"button\"><!> </button></div> <svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg></aside> <main class=\"pw-main\"><!> <!> <!> <p class=\"sr-only\" role=\"status\"> </p> <!> <!></main></div> <!> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\"> </h2><button type=\"button\"> </button></div> <nav class=\"pw-nav\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><!></dialog>", 1);
function $0(e, t) {
	$e(t, !0);
	let n = () => Ko(Es, "$t", r), [r, i] = qo(), a = (e) => {
		var t = ba();
		J(Cn(t), 17, () => H(l), (e) => e.id, (e, t) => {
			var n = S0(), r = R(n);
			$a(r, () => H(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = z(B(r), !0);
			P(n), V(() => {
				Y(n, "href", "#" + H(t).id), Y(n, "aria-current", H(O) === H(t).id ? "location" : void 0), K(i, H(t).name);
			}), U("click", n, (e) => Xe(e, H(t).id)), G(e, n);
		}), G(e, t);
	}, o = (e) => {
		let t = /* @__PURE__ */ F(() => H(De).length + H(ke).length);
		var r = k0(), i = Cn(r), a = R(i);
		sc(a, {
			size: 23,
			"aria-hidden": "true"
		});
		var o = B(a), s = (e) => {
			var n = C0(), r = z(n, !0);
			V(() => K(r, H(t))), G(e, n);
		};
		q(o, (e) => {
			H(t) && e(s);
		}), P(i);
		var c = B(i, 2), l = R(c), u = z(l, !0), d = B(l, 2), f = (e) => {
			var t = T0(), r = Cn(t), i = z(r, !0), a = B(r, 2);
			J(a, 21, () => H(De), (e) => e.id, (e, t) => {
				var r = w0(), i = R(r), a = R(i), o = z(a, !0), s = z(B(a), !0);
				P(i);
				var c = B(i, 2), l = z(c, !0);
				P(r), V((e, n, r) => {
					K(o, H(t).title), K(s, e), c.disabled = !!H(Me), Y(c, "aria-label", n), K(l, r);
				}, [
					() => uh(H(t), H(b), n()),
					() => n()("确认提醒：", "Acknowledge: ") + H(t).title,
					() => n()("知道了", "Got it")
				]), U("click", i, () => Ke(H(t))), U("click", c, () => Ge(H(t))), G(e, r);
			}), P(a), V((e) => K(i, e), [() => n()("待确认提醒", "Unacknowledged reminders")]), G(e, t);
		};
		q(d, (e) => {
			H(De).length && e(f);
		});
		var p = B(d, 2), m = (e) => {
			var t = D0(), r = Cn(t), i = z(r, !0);
			J(B(r, 2), 17, () => H(ke), (e) => e.id, (e, t) => {
				var n = E0(), r = z(n, !0);
				V(() => K(r, H(t).title)), U("click", n, () => Ke(H(t))), G(e, n);
			}), V((e) => K(i, e), [() => n()("按日期到期", "Due by date")]), G(e, t);
		};
		q(p, (e) => {
			H(ke).length && e(m);
		});
		var h = B(p, 2), g = (e) => {
			var t = O0(), r = z(t, !0);
			V((e) => K(r, e), [() => H(Ee) ? n()("没有待处理的提醒", "No pending reminders") : n()("任务提醒已关闭", "Task reminders are off")]), G(e, t);
		};
		q(h, (e) => {
			H(t) || e(g);
		}), P(c), Fo(c, (e) => Ae = e, () => Ae), V((e, t) => {
			Y(i, "aria-label", e), K(u, t);
		}, [() => n()(`任务提醒 ${H(t)} 项`, `Task reminders: ${H(t)}`), () => n()("任务提醒", "Task reminders")]), G(e, r);
	}, s = (e, t = f) => {
		var r = M0(), i = Cn(r), a = R(i);
		Bc(a, {
			size: 17,
			"aria-hidden": "true"
		});
		var s = B(a);
		So(s);
		var c = B(s), l = (e) => {
			var t = A0(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("清除", "Clear")]), U("click", t, () => {
				L(M, ""), document.querySelector(".pw-board-actions input")?.focus();
			}), G(e, t);
		};
		q(c, (e) => {
			H(M) && e(l);
		}), P(i);
		var d = B(i, 2);
		o(d);
		var p = B(d, 2);
		Pp(p, {});
		var m = B(p, 2), h = (e) => {
			Ap(e, {
				onclick: () => Ze("tasks"),
				children: (e, t) => {
					var n = j0(), r = Cn(n);
					Kc(r, {
						size: 16,
						"aria-hidden": "true"
					});
					var i = B(r, 1, !0);
					V(() => K(i, H(u).tasks)), G(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		q(m, (e) => {
			t() && e(h);
		}), V((e, t) => {
			Y(s, "aria-label", e), Y(s, "placeholder", t);
		}, [() => n()("搜索工作台", "Search workbench"), () => n()("搜索工作台…", "Search workbench…")]), Ao(s, () => H(M), (e) => L(M, e)), G(e, r);
	}, c = (e) => {
		var t = F0(), r = R(t);
		J(r, 21, () => H(me), (e) => e.panel + e.id, (e, t) => {
			var n = N0(), r = R(n), i = R(r), a = z(i, !0), o = z(B(i));
			P(r), P(n), V((e) => {
				K(a, H(t).label), K(o, `${e ?? ""} · ${H(t).detail ?? ""}`);
			}, [() => H(l).find((e) => e.id === H(t).panel)?.name]), U("click", r, () => Ye(H(t).panel, { itemId: H(t).id })), G(e, n);
		}, (e) => {
			var t = P0(), r = z(t, !0);
			V((e) => K(r, e), [() => n()("没有找到匹配项目。", "No matching items.")]), G(e, t);
		}), P(r), P(t), V((e) => Y(t, "aria-label", e), [() => n()("搜索结果", "Search results")]), G(e, t);
	}, l = /* @__PURE__ */ F(() => [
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
	]), u = /* @__PURE__ */ F(() => ({
		tasks: n()("新建任务", "New task"),
		projects: n()("新建项目", "New project"),
		files: n()("上传", "Upload"),
		schedule: n()("新建日程", "New event"),
		reviews: n()("发起复盘", "New review"),
		notes: n()("新建纪要", "New note"),
		people: n()("添加成员", "Add member")
	})), d = /* @__PURE__ */ F(() => ({
		files: n()("分类或来源", "Category or source"),
		reviews: n()("结论与后续行动", "Findings and next steps"),
		notes: n()("要点与待跟进事项", "Key points and follow-ups"),
		people: n()("角色和职责", "Role and responsibilities")
	})), p = /* @__PURE__ */ F(() => ({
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
		return H(l).find((t) => "#" + t.id === e)?.id ?? (e === "#mine" ? "tasks" : !e && H(D).startInCalendar ? "calendar" : "today");
	}
	let h = "#tasks?status=pending";
	function g() {
		let e = new URLSearchParams(location.hash.split("?")[1]).get("scope");
		return e === "due" || e === "urgent" || e === "done" ? e : "";
	}
	let v = /* @__PURE__ */ I(un(Lm())), y = /* @__PURE__ */ I(480), b = /* @__PURE__ */ I(0), x = 0, S = 0, C = /* @__PURE__ */ I(void 0), w = "portico.personal-workbench.desktop-notifications";
	function T() {
		return window.isSecureContext && typeof Notification < "u" ? Notification.permission : "unsupported";
	}
	function E() {
		try {
			return localStorage.getItem(w) === "true";
		} catch {
			return !1;
		}
	}
	let ee = /* @__PURE__ */ I(un(T())), te = /* @__PURE__ */ I(un(E())), ne = /* @__PURE__ */ I(un(document.hidden || !document.hasFocus())), re = /* @__PURE__ */ new Set(), ie = /* @__PURE__ */ I(un(g())), D = /* @__PURE__ */ I(un({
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
	})), O = /* @__PURE__ */ I(un(m())), ae = /* @__PURE__ */ I(un(new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "")), oe = /* @__PURE__ */ I(void 0), k = /* @__PURE__ */ I(un(location.hash === h ? "pending" : "")), se = /* @__PURE__ */ I(un(location.hash === "#board?view=status" ? "status" : "matrix")), ce = /* @__PURE__ */ F(() => H(l).find((e) => e.id === H(O))), le = /* @__PURE__ */ F(() => H(O) in H(p) ? H(O) : null), ue = /* @__PURE__ */ F(() => H(O) === "today" || H(O) === "board" || H(O) === "tasks" ? "tasks" : H(O) === "calendar" ? "schedule" : H(O) in H(u) ? H(O) : null), A = /* @__PURE__ */ I(void 0), j, de, fe = /* @__PURE__ */ I(!1), M = /* @__PURE__ */ I(""), pe = /* @__PURE__ */ F(() => H(M).trim().toLowerCase()), me = /* @__PURE__ */ F(() => H(pe) ? [
		...H(D).tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: ks(n(), e.status)
		})),
		...H(D).projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...H(D).schedule.map((e) => ({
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
		].flatMap((e) => H(D)[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(H(pe))) : []), he, ge, N, _e = /* @__PURE__ */ I(void 0), ve = /* @__PURE__ */ I(void 0), ye = /* @__PURE__ */ I(0), be = /* @__PURE__ */ I("projects"), Se = /* @__PURE__ */ I(0), Ce = /* @__PURE__ */ I(void 0), we = /* @__PURE__ */ I(void 0), Te = /* @__PURE__ */ I(!1), Ee = /* @__PURE__ */ F(() => H(D).notifications?.tasks !== !1), De = /* @__PURE__ */ F(() => H(Ee) ? ch(H(D).tasks, H(b)) : []), Oe = /* @__PURE__ */ F(() => H(De).filter((e) => sh(e, H(b)))), ke = /* @__PURE__ */ F(() => H(Ee) ? H(D).tasks.filter((e) => e.status !== "已完成" && !e.dueTime && e.dueDate && e.dueDate <= H(v)) : []), Ae, je = /* @__PURE__ */ F(() => H(Oe)[0] ?? H(De)[0]), Me = /* @__PURE__ */ I(void 0), Ne = /* @__PURE__ */ I(void 0), Pe = /* @__PURE__ */ I(void 0), Fe = /* @__PURE__ */ I(!0), Ie = /* @__PURE__ */ I(!1), Le = /* @__PURE__ */ I(void 0);
	async function Re() {
		if (!H(Ie)) {
			L(Ie, !0), L(Le, void 0);
			try {
				await Ws.logout(), location.replace("/login");
			} catch (e) {
				L(Le, e, !0), L(Ie, !1);
			}
		}
	}
	let ze = /* @__PURE__ */ I(0);
	function Be(e) {
		L(D, e.workspace, !0), L(v, e.today, !0), L(y, e.utcOffsetMinutes, !0), x = e.serverTime, L(C, H(C) ?? x, !0), S = Date.now(), L(b, x, !0), on(ze);
	}
	async function Ve() {
		L(Fe, !0);
		try {
			return Be(await Ws.workspace()), !0;
		} catch (e) {
			return L(Pe, (t) => qs(e, t)), e?.status === 401 && (location.href = "/login"), !1;
		} finally {
			L(Fe, !1);
		}
	}
	Ve().then((e) => {
		e && !location.hash && L(O, m(), !0);
	});
	function He() {
		L(ee, T(), !0), L(ne, document.hidden || !document.hasFocus(), !0), x && (L(b, x + Math.floor((Date.now() - S) / 1e3)), L(v, (/* @__PURE__ */ new Date((H(b) + H(y) * 60) * 1e3)).toISOString().slice(0, 10), !0));
	}
	async function Ue() {
		return typeof Notification > "u" || !window.isSecureContext ? "unsupported" : (L(ee, await Notification.requestPermission(), !0), H(ee));
	}
	function We(e) {
		L(te, e, !0);
		try {
			localStorage.setItem(w, String(e));
		} catch {}
	}
	async function Ge(e) {
		if (H(Me) || e.reminderAt == null || e.reminderVersion == null) return;
		let t = lh(e);
		L(Me, t, !0), L(Ne, void 0);
		try {
			await Ws.acknowledgeReminder(e.id, e.reminderVersion, e.reminderAt);
			let n = H(D).tasks.find((e) => lh(e) === t);
			n && (n.reminderAcknowledged = !0);
		} catch (e) {
			L(Ne, (t) => qs(e, t));
		} finally {
			L(Me, void 0);
		}
	}
	async function Ke(e) {
		Ae?.matches(":popover-open") && Ae.hidePopover(), await Ye("tasks", { itemId: e.id }), await Ze("tasks", void 0, e);
	}
	dr(() => {
		let e = H(C);
		if (e != null) for (let t of H(Oe)) {
			let r = lh(t);
			if (!(t.dueAt <= e || re.has(r)) && (re.add(r), H(te) && H(ne) && H(ee) === "granted")) try {
				dh(n()("任务时间到了", "Task due now"), `${t.title}\n${uh(t, H(b), n())}`, r);
			} catch (e) {
				if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			}
		}
	}), dr(() => {
		let e = window.setInterval(He, 2e3);
		return () => window.clearInterval(e);
	});
	function qe() {
		j.open && !de.getClientRects().length && (j.close(), H(A)?.focus());
	}
	function Je() {
		L(O, m(), !0), L(k, location.hash === h ? "pending" : "", !0), L(ie, g(), !0), L(ae, H(O) === "tasks" ? new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "" : "", !0), L(se, location.hash === "#board?view=status" ? "status" : "matrix", !0), j.open && j.close(), L(M, ""), L(Pe, void 0);
	}
	async function Ye(e, { create: t = !1, itemId: n, pending: r = !1, scope: i = "" } = {}) {
		let a = r ? h : i ? `#${e}?scope=${i}` : "#" + e;
		a !== location.hash && (e !== "today" || location.hash || H(D).startInCalendar) && history.pushState(null, "", a), Je(), await Li(), n && H(oe) && e === "tasks" ? await H(oe).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? H(A))?.focus(), t && H(ue) && await Ze(H(ue)));
	}
	function Xe(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), Ye(t));
	}
	async function Ze(e, t, n, r, i) {
		if (e === "tasks") {
			N = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, L(_e, t, !0), L(ve, n, !0), on(ye), await Li(), ge.showModal(), ge.querySelector("input[name=title]")?.focus();
			return;
		}
		L(be, e, !0), L(Ce, r, !0), L(we, void 0), on(Se), await Li();
		let a = he.querySelector("input[name=date]");
		a && (a.value = i ?? (e === "schedule" ? H(v) : "")), he.showModal();
	}
	async function Qe(e) {
		if (e.preventDefault(), H(Te)) return;
		let t = e.currentTarget, n = new FormData(t), r = (e) => String(n.get(e) ?? "").trim(), i = H(be), a = H(Ce), o = n.get("file"), s = r("title") || (i === "files" && o instanceof File ? o.name : ""), c = r("detail");
		if (!s) L(we, (e) => e("请输入名称或选择文件。", "Enter a name or choose a file."));
		else {
			L(Te, !0), L(we, void 0);
			try {
				if (i === "projects") {
					let e = await Ws.createProject({
						name: s,
						detail: c,
						dueDate: r("date") || void 0
					});
					H(D).projects = [...H(D).projects, e];
				} else if (i === "schedule") {
					let e = r("time"), t = r("endTime");
					if (t && t <= e) {
						L(we, (e) => e("结束时间必须晚于开始时间。", "End time must be after start time."));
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
					H(D).schedule = [...H(D).schedule, i].sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time));
				} else {
					let e;
					if (o instanceof File && o.name) {
						if (o.size > 524288) {
							L(we, (e) => e("附件不能超过 512 KB。", "Attachments cannot exceed 512 KiB."));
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
						date: a?.date ?? H(v)
					};
					i === "notes" && (t.shared = n.has("shared")), i === "reviews" && (t.completed = n.has("completed"), t.category = r("category")), i === "files" && (t.category = r("category"), e !== void 0 && (t.attachmentBase64 = e, t.fileName = o instanceof File ? o.name : void 0));
					let l = a ? await Ws.updateEntry(a.id, t) : await Ws.createEntry(t);
					H(D)[i] = a ? H(D)[i].map((e) => e.id === a.id ? l : e) : [...H(D)[i], l];
				}
				he.close(), L(Pe, (e) => e(`已保存：${s}`, `Saved: ${s}`));
			} catch (e) {
				L(we, (t) => qs(e, t));
			} finally {
				L(Te, !1);
			}
		}
	}
	async function tt(e, t) {
		if (window.confirm(n()(`删除「${t.title}」？此操作无法撤销。`, `Delete “${t.title}”? This cannot be undone.`))) try {
			await Ws.deleteEntry(t.id), H(D)[e] = H(D)[e].filter((e) => e.id !== t.id), L(Pe, (e) => e(`已移除：${t.title}`, `Removed: ${t.title}`));
		} catch (e) {
			L(Pe, (t) => qs(e, t));
		}
	}
	async function nt(e) {
		let t = await Ws.message(e);
		H(D).messages = [...H(D).messages ?? [], t];
	}
	async function rt(e) {
		let t = H(D).messages?.find((t) => t.id === e);
		if (t) try {
			let n = await Ws.like(e, !t.liked);
			H(D).messages = H(D).messages?.map((t) => t.id === e ? n : t);
		} catch (e) {
			L(Pe, (t) => qs(e, t));
		}
	}
	async function it(e) {
		Object.assign(H(D), await Ws.saveSettings(e));
	}
	async function at(e) {
		Be(await Ws.importWorkspace(e)), L(Pe, (e) => e("旧版数据已导入，浏览器原数据仍保留。", "Legacy data imported. The original browser data was kept."));
	}
	async function ot(e, t) {
		try {
			let n = await Ws.updateEntry(t.id, { completed: t.completed });
			H(D)[e] = H(D)[e].map((e) => e.id === n.id ? n : e);
		} catch (e) {
			L(Pe, (t) => qs(e, t));
		}
	}
	async function st(e) {
		let t = H(ve)?.id, n = t ? await Ws.updateTask(t, {
			...e,
			dueDate: e.dueDate ?? null,
			dueTime: e.dueTime ?? null,
			description: e.description ?? "",
			tags: e.tags ?? [],
			subtasks: e.subtasks ?? []
		}) : await Ws.createTask({
			...e,
			status: H(_e)?.status
		});
		H(D).tasks = t ? H(D).tasks.map((e) => e.id === t ? n : e) : [...H(D).tasks, n], ge.close(), L(Pe, (t) => t(`已保存：${e.title}`, `Saved: ${e.title}`));
	}
	async function ct(e, t) {
		if (!H(D).tasks.find((t) => t.id === e)) return;
		let n = { ...t };
		Object.hasOwn(t, "dueDate") && (n.dueDate = t.dueDate ?? null), Object.hasOwn(t, "dueTime") && (n.dueTime = t.dueTime ?? null);
		try {
			let t = await Ws.updateTask(e, n);
			H(D).tasks = H(D).tasks.map((n) => n.id === e ? t : n);
		} catch (e) {
			L(Pe, (t) => qs(e, t));
		}
	}
	async function lt(e, t) {
		let n = H(D).tasks.find((t) => t.id === e);
		if (n && n.status !== t) try {
			let n = await Ws.updateTask(e, { status: t });
			H(D).tasks = H(D).tasks.map((t) => t.id === e ? n : t);
		} catch (e) {
			L(Pe, (t) => qs(e, t));
		}
	}
	async function ut(e, t) {
		try {
			let n = await Ws.batchStatus(e, t);
			H(D).tasks = H(D).tasks.map((e) => n.find((t) => t.id === e.id) ?? e);
		} catch (e) {
			throw L(Pe, (t) => qs(e, t)), e;
		}
	}
	async function dt() {
		await Ve() && L(Pe, (e) => e("工作台数据已刷新", "Workbench refreshed"));
	}
	var ft = Q0();
	oa("popstate", pn, Je), oa("hashchange", pn, Je), oa("focus", pn, He), oa("blur", pn, He), oa("resize", pn, qe), oa("storage", pn, (e) => {
		(e.key === w || e.key === null) && L(te, E(), !0);
	}), oa("visibilitychange", mn, He);
	var pt = Cn(ft), mt = (e) => {
		var t = I0(), r = z(t, !0);
		V((e) => K(r, e), [() => n()("工作台加载中…", "Loading workbench…")]), G(e, t);
	};
	q(pt, (e) => {
		H(Fe) && e(mt);
	});
	var ht = B(pt, 2);
	let gt;
	var _t = R(ht), vt = R(_t), yt = R(vt);
	Zm(yt, {});
	var bt = B(yt, 1, !0);
	P(vt);
	var xt = B(vt, 2), St = R(xt), Ct = R(St);
	Uc(Ct, {
		size: 20,
		"aria-hidden": "true"
	});
	var wt = B(Ct, 1, !0);
	P(St), Fo(St, (e) => de = e, () => de), P(xt);
	var Tt = B(xt, 2);
	a(R(Tt)), P(Tt);
	var Et = B(Tt, 2), Dt = R(Et);
	Bs(Dt, {});
	var Ot = B(Dt, 2), kt = R(Ot);
	x0(kt, {
		size: 18,
		"aria-hidden": "true"
	});
	var At = B(kt, 1, !0);
	P(Ot), P(Et), xe(2), P(_t);
	var jt = B(_t, 2), Mt = R(jt), Nt = (e) => {
		var t = L0(), r = z(t, !0);
		Fo(t, (e) => L(A, e), () => H(A)), V((e) => K(r, e), [() => n()("任务看板", "Task board")]), G(e, t);
	};
	q(Mt, (e) => {
		H(O) === "board" && e(Nt);
	});
	var Pt = B(Mt, 2), Ft = (e) => {
		var t = R0(), r = z(t, !0);
		V((e) => K(r, e), [() => qs(H(Le), n())]), G(e, t);
	};
	q(Pt, (e) => {
		H(Le) && e(Ft);
	});
	var It = B(Pt, 2), Lt = (e) => {
		var t = I0(), r = z(t, !0);
		V((e) => K(r, e), [() => H(Pe)(n())]), G(e, t);
	};
	q(It, (e) => {
		H(Pe) && e(Lt);
	});
	var Rt = B(It, 2), zt = z(Rt, !0), Bt = B(Rt, 2), Vt = (e) => {
		let t = /* @__PURE__ */ F(() => H(je)), r = /* @__PURE__ */ F(() => sh(H(t), H(b)));
		var i = B0();
		let a;
		var o = R(i), s = R(o);
		sc(R(s), {
			size: 22,
			"aria-hidden": "true"
		}), P(s);
		var c = B(s, 2), l = R(c), u = z(l, !0), d = B(l, 2), f = R(d), p = z(f, !0), m = z(B(f), !0);
		P(d), P(c), P(o);
		var h = B(o, 2), g = R(h), _ = (e) => {
			Ap(e, {
				variant: "ghost",
				popovertarget: "pw-reminders",
				children: (e, t) => {
					xe();
					var r = ya();
					V((e) => K(r, e), [() => n()(`全部提醒（${H(De).length}）`, `All reminders (${H(De).length})`)]), G(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		q(g, (e) => {
			H(De).length > 1 && e(_);
		});
		var v = B(g, 2);
		Ap(v, {
			variant: "outline",
			onclick: () => Ke(H(t)),
			children: (e, t) => {
				xe();
				var r = ya();
				V((e) => K(r, e), [() => n()("查看任务", "View task")]), G(e, r);
			},
			$$slots: { default: !0 }
		});
		var y = B(v, 2);
		{
			let e = /* @__PURE__ */ F(() => !!H(Me));
			Ap(y, {
				get disabled() {
					return H(e);
				},
				onclick: () => Ge(H(t)),
				children: (e, t) => {
					xe();
					var r = ya();
					V((e) => K(r, e), [() => n()("知道了", "Got it")]), G(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		P(h);
		var x = B(h, 2), S = (e) => {
			var t = z0(), r = z(t, !0);
			V((e) => K(r, e), [() => H(Ne)(n())]), G(e, t);
		};
		q(x, (e) => {
			H(Ne) && e(S);
		}), P(i), V((e, n) => {
			a = no(i, 1, "pw-reminder-banner", null, a, { due: H(r) }), K(u, e), K(p, H(t).title), K(m, n);
		}, [() => H(r) ? n()("任务已到时间", "Task due now") : n()("任务即将到期", "Task due soon"), () => uh(H(t), H(b), n())]), G(e, i);
	};
	q(Bt, (e) => {
		H(je) && e(Vt);
	});
	var Ht = B(Bt, 2), Ut = (e) => {
		{
			let t = /* @__PURE__ */ F(() => H(D).name || n()("工作伙伴", "Work partner"));
			Fo(m_(e, {
				get tasks() {
					return H(D).tasks;
				},
				get projects() {
					return H(D).projects;
				},
				get today() {
					return H(v);
				},
				get now() {
					return H(b);
				},
				get reminderBell() {
					return o;
				},
				get owner() {
					return H(t);
				},
				setStatus: lt,
				batchStatus: ut,
				createTask: (e, t) => {
					e.focus({ preventScroll: !0 }), Ze("tasks", t);
				},
				editTask: (e, t) => {
					t.focus({ preventScroll: !0 }), Ze("tasks", void 0, e);
				},
				get heading() {
					return H(A);
				},
				set heading(e) {
					L(A, e, !0);
				},
				get project() {
					return H(ae);
				},
				set project(e) {
					L(ae, e, !0);
				},
				get filter() {
					return H(k);
				},
				set filter(e) {
					L(k, e, !0);
				},
				get scope() {
					return H(ie);
				},
				set scope(e) {
					L(ie, e, !0);
				}
			}), (e) => L(oe, e, !0), () => H(oe));
		}
	}, Wt = (e) => {
		{
			let t = /* @__PURE__ */ F(() => H(pe) ? c : void 0);
			Ig(e, {
				get tasks() {
					return H(D).tasks;
				},
				get projects() {
					return H(D).projects;
				},
				get today() {
					return H(v);
				},
				get initialView() {
					return H(se);
				},
				update: ct,
				get toolbar() {
					return s;
				},
				get searchResults() {
					return H(t);
				},
				createTask: (e, t, n) => {
					t.focus({ preventScroll: !0 }), Ze("tasks", {
						...e,
						status: n
					});
				}
			});
		}
	}, Gt = (e) => {
		jh(e, {
			get data() {
				return H(D);
			},
			get today() {
				return H(v);
			},
			get now() {
				return H(b);
			},
			get reminderBell() {
				return o;
			},
			open: Ye,
			refresh: dt,
			createTask: (e, t) => {
				e.focus({ preventScroll: !0 }), Ze("tasks", t);
			},
			editTask: (e, t) => {
				t.focus({ preventScroll: !0 }), Ze("tasks", void 0, e);
			},
			setStatus: lt,
			get heading() {
				return H(A);
			},
			set heading(e) {
				L(A, e, !0);
			}
		});
	}, Kt = (e) => {
		var t = U0(), r = R(t), i = R(r), a = R(i), s = z(a, !0);
		Fo(a, (e) => L(A, e), () => H(A));
		var c = z(B(a), !0);
		P(i);
		var l = B(i, 2), d = R(l);
		o(d);
		var f = B(d, 2), m = (e) => {
			var t = V0(), r = Cn(t), i = R(r);
			Bc(i, {
				size: 20,
				"aria-hidden": "true"
			});
			var a = B(i);
			So(a), P(r);
			var o = B(r, 2);
			Zm(R(o), {}), P(o);
			var s = B(o, 2);
			Pp(R(s), {}), P(s), V((e, t, n) => {
				Y(a, "aria-label", e), Y(a, "placeholder", t), Y(o, "aria-label", n);
			}, [
				() => n()(`搜索${H(ce).name}`, `Search ${H(ce).name.toLowerCase()}`),
				() => n()(`搜索${H(ce).name}…`, `Search ${H(ce).name.toLowerCase()}…`),
				() => n()("外观设置", "Appearance")
			]), Ao(a, () => H(M), (e) => L(M, e)), G(e, t);
		};
		q(f, (e) => {
			H(le) !== "settings" && e(m);
		});
		var h = B(f, 2), g = (e) => {
			var t = H0(), n = R(t);
			Kc(n, {
				size: 18,
				"aria-hidden": "true"
			});
			var r = B(n, 1, !0);
			P(t), V(() => K(r, H(u)[H(ue)])), U("click", t, () => H(ue) && Ze(H(ue))), G(e, t);
		};
		q(h, (e) => {
			H(ue) && H(le) !== "projects" && H(le) !== "calendar" && e(g);
		}), P(l), P(r);
		var _ = B(r, 2), y = (e) => {
			{
				let t = /* @__PURE__ */ F(() => H(O) === "calendar");
				u1(e, {
					get appointments() {
						return H(D).schedule;
					},
					get today() {
						return H(v);
					},
					get calendar() {
						return H(t);
					},
					get query() {
						return H(M);
					},
					create: (e) => Ze("schedule", void 0, void 0, void 0, e)
				});
			}
		}, b = (e) => {
			w1(e, {
				get projects() {
					return H(D).projects;
				},
				get tasks() {
					return H(D).tasks;
				},
				get today() {
					return H(v);
				},
				get query() {
					return H(M);
				},
				create: () => Ze("projects")
			});
		}, x = (e) => {
			let t = /* @__PURE__ */ F(() => H(O));
			var n = ba();
			Aa(Cn(n), () => H(t), (e) => {
				J1(e, {
					get kind() {
						return H(t);
					},
					get entries() {
						return H(D)[H(t)];
					},
					get query() {
						return H(M);
					},
					get today() {
						return H(v);
					},
					create: () => Ze(H(t)),
					edit: (e) => Ze(H(t), void 0, void 0, e),
					remove: (e) => tt(H(t), e),
					update: (e) => ot(H(t), e)
				});
			}), G(e, n);
		}, S = (e) => {
			{
				let t = /* @__PURE__ */ F(() => H(D).messages ?? []), n = /* @__PURE__ */ F(() => H(D).notifications?.messages);
				l0(e, {
					get people() {
						return H(D).people;
					},
					get files() {
						return H(D).files;
					},
					get messages() {
						return H(t);
					},
					get query() {
						return H(M);
					},
					send: nt,
					toggleLike: rt,
					get messagesEnabled() {
						return H(n);
					}
				});
			}
		}, C = (e) => {
			var t = ba(), n = Cn(t), r = (e) => {
				var t = ba();
				Aa(Cn(t), () => H(ze), (e) => {
					v0(e, {
						get data() {
							return H(D);
						},
						save: it,
						importWorkspace: at,
						get desktopNotificationPermission() {
							return H(ee);
						},
						get desktopNotifications() {
							return H(te);
						},
						enableDesktopNotifications: Ue,
						setDesktopNotifications: We
					});
				}), G(e, t);
			};
			q(n, (e) => {
				H(Fe) || e(r);
			}), G(e, t);
		};
		q(_, (e) => {
			H(O) === "calendar" || H(O) === "schedule" ? e(y) : H(O) === "projects" ? e(b, 1) : H(O) === "files" || H(O) === "reviews" || H(O) === "notes" ? e(x, 2) : H(O) === "people" ? e(S, 3) : H(O) === "settings" && e(C, 4);
		}), P(t), V(() => {
			K(s, H(ce).name), K(c, H(p)[H(le)]);
		}), G(e, t);
	};
	q(Ht, (e) => {
		H(O) === "tasks" ? e(Ut) : H(O) === "board" ? e(Wt, 1) : H(O) === "today" ? e(Gt, 2) : H(le) && e(Kt, 3);
	}), P(jt), P(ht);
	var qt = B(ht, 2);
	{
		let e = /* @__PURE__ */ F(() => !!H(Me));
		R_(qt, {
			get dueTasks() {
				return H(Oe);
			},
			get openedAt() {
				return H(C);
			},
			get acknowledging() {
				return H(e);
			},
			get error() {
				return H(Ne);
			},
			acknowledge: Ge,
			view: Ke
		});
	}
	var Jt = B(qt, 2), Yt = R(Jt), Xt = R(Yt), Zt = z(Xt, !0), Qt = B(Xt), $t = z(Qt, !0);
	P(Yt);
	var en = B(Yt, 2);
	a(R(en)), P(en), P(Jt), Fo(Jt, (e) => j = e, () => j);
	var tn = B(Jt, 2);
	Aa(R(tn), () => H(ye), (e) => {
		P_(e, {
			get projects() {
				return H(D).projects;
			},
			get defaults() {
				return H(_e);
			},
			get existing() {
				return H(ve);
			},
			get utcOffsetMinutes() {
				return H(y);
			},
			close: () => ge.close(),
			save: st
		});
	}), P(tn), Fo(tn, (e) => ge = e, () => ge);
	var nn = B(tn, 2);
	Aa(R(nn), () => H(Se), (e) => {
		var t = Z0(), r = R(t), i = z(r, !0), a = B(r, 2), o = R(a, !0), s = B(o);
		So(s), P(a);
		var c = B(a, 2), l = (e) => {
			var t = W0(), r = Cn(t), i = R(r, !0);
			xe(), P(r);
			var a = B(r, 2), o = R(a, !0);
			xe(), P(a);
			var s = B(a, 2), c = R(s, !0);
			xe(), P(s);
			var l = B(s, 2), u = R(l, !0);
			xe(), P(l);
			var d = B(l, 2), f = R(d, !0), p = B(f), m = R(p), h = z(m, !0);
			m.value = m.__value = "mine";
			var g = B(m), _ = z(g, !0);
			g.value = g.__value = "team";
			var v = B(g), y = z(v, !0);
			v.value = v.__value = "shared", P(p), P(d), V((e, t, n, r, a, s, l, d) => {
				K(i, e), K(o, t), K(c, n), K(u, r), K(f, a), K(h, s), K(_, l), K(y, d);
			}, [
				() => n()("日期", "Date"),
				() => n()("开始时间", "Start time"),
				() => n()("结束时间", "End time"),
				() => n()("地点", "Location"),
				() => n()("日程范围", "Calendar category"),
				() => n()("我的日程", "Personal"),
				() => n()("团队日程", "Team"),
				() => n()("共享日程", "Shared")
			]), G(e, t);
		}, f = (e) => {
			var t = X0(), r = Cn(t), i = R(r, !0), a = B(i);
			Pr(a), P(r);
			var o = B(r, 2), s = (e) => {
				var t = G0(), r = R(t, !0);
				xe(), P(t), V((e) => K(r, e), [() => n()("截止日期", "Due date")]), G(e, t);
			};
			q(o, (e) => {
				H(be) === "projects" && e(s);
			});
			var c = B(o, 2), l = (e) => {
				var t = q0(), r = Cn(t), i = R(r, !0), a = B(i);
				J(a, 20, () => [
					["文档", "Documents"],
					["图片", "Images"],
					["代码", "Code"],
					["其他", "Other"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ F(() => _(t, 2));
					let i = () => H(r)[0], a = () => H(r)[1];
					var o = K0(), s = z(o, !0), c = {};
					V((e) => {
						K(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), G(e, o);
				}), P(a);
				var o;
				lo(a), P(r);
				var s = B(r, 2), c = R(s, !0);
				xe(), P(s), V((e, t) => {
					K(i, e), o !== (o = H(Ce)?.category ?? "文档") && (a.value = (a.__value = o) ?? "", co(a, o)), K(c, t);
				}, [() => n()("类型", "Type"), () => n()("本地附件（最多 512 KB）", "Attachment (up to 512 KiB)")]), G(e, t);
			}, u = (e) => {
				var t = J0(), r = Cn(t), i = R(r, !0), a = B(i);
				J(a, 20, () => [
					["项目复盘", "Project review"],
					["团队复盘", "Team review"],
					["个人复盘", "Personal review"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ F(() => _(t, 2));
					let i = () => H(r)[0], a = () => H(r)[1];
					var o = K0(), s = z(o, !0), c = {};
					V((e) => {
						K(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), G(e, o);
				}), P(a);
				var o;
				lo(a), P(r);
				var s = B(r, 2), c = R(s);
				So(c);
				var l = B(c, 1, !0);
				P(s), V((e, t) => {
					K(i, e), o !== (o = H(Ce)?.category ?? "项目复盘") && (a.value = (a.__value = o) ?? "", co(a, o)), wo(c, H(Ce)?.completed), K(l, t);
				}, [() => n()("复盘类型", "Review type"), () => n()("已完成", "Completed")]), G(e, t);
			}, f = (e) => {
				var t = Y0(), r = R(t);
				So(r);
				var i = B(r, 1, !0);
				P(t), V((e) => {
					wo(r, H(Ce)?.shared), K(i, e);
				}, [() => n()("团队共享", "Team category")]), G(e, t);
			};
			q(c, (e) => {
				H(be) === "files" ? e(l) : H(be) === "reviews" ? e(u, 1) : H(be) === "notes" && e(f, 2);
			}), V((e) => {
				K(i, e), Co(a, H(Ce)?.detail ?? "");
			}, [() => H(be) === "projects" ? n()("项目说明", "Project description") : H(d)[H(be)]]), G(e, t);
		};
		q(c, (e) => {
			H(be) === "schedule" ? e(l) : e(f, -1);
		});
		var p = B(c, 2), m = (e) => {
			var t = R0(), r = z(t, !0);
			V((e) => K(r, e), [() => H(we)(n())]), G(e, t);
		};
		q(p, (e) => {
			H(we) && e(m);
		});
		var h = B(p, 2), g = R(h);
		Ap(g, {
			variant: "outline",
			get disabled() {
				return H(Te);
			},
			onclick: () => he.close(),
			children: (e, t) => {
				xe();
				var r = ya();
				V((e) => K(r, e), [() => n()("取消", "Cancel")]), G(e, r);
			},
			$$slots: { default: !0 }
		}), Ap(B(g), {
			type: "submit",
			get disabled() {
				return H(Te);
			},
			children: (e, t) => {
				xe();
				var r = ya();
				V((e) => K(r, e), [() => n()("保存", "Save")]), G(e, r);
			},
			$$slots: { default: !0 }
		}), P(h), P(t), V((e, t) => {
			K(i, e), K(o, t), Co(s, H(Ce)?.title ?? ""), s.required = H(be) !== "files";
		}, [() => H(Ce) ? n()("编辑记录", "Edit record") : H(u)[H(be)], () => H(be) === "people" ? n()("姓名", "Name") : n()("名称", "Title")]), oa("submit", t, Qe), G(e, t);
	}), P(nn), Fo(nn, (e) => he = e, () => he), V((e, t, n, r, i, a, o, s, c) => {
		gt = no(ht, 1, "pw-shell list-shell", null, gt, {
			compact: H(D).compact,
			"board-shell": H(O) === "board",
			"today-shell": H(O) === "today",
			"workspace-shell": H(le) !== null
		}), K(bt, e), Y(St, "aria-label", t), Y(St, "aria-expanded", H(fe)), K(wt, n), Y(Tt, "aria-label", r), Ot.disabled = H(Ie), K(At, i), K(zt, a), K(Zt, o), K($t, s), Y(en, "aria-label", c);
	}, [
		() => n()("个人工作台", "Workbench"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("菜单", "Menu"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("退出登录", "Sign out"),
		() => H(je) ? n()(`${H(De).length} 项待确认提醒：${H(je).title}`, `${H(De).length} pending ${H(De).length === 1 ? "reminder" : "reminders"}: ${H(je).title}`) : "",
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("关闭", "Close"),
		() => n()("工作台菜单", "Workbench menu")
	]), U("click", vt, (e) => Xe(e, "today")), U("click", St, () => {
		j.showModal(), L(fe, !0);
	}), U("click", Ot, Re), oa("close", Jt, () => L(fe, !1)), U("click", Qt, () => j.close()), oa("close", tn, () => N?.focus({ preventScroll: !0 })), oa("cancel", nn, (e) => {
		H(Te) && e.preventDefault();
	}), G(e, ft), et(), i();
}
sa(["click"]);
// src/main.ts
var ev = document.querySelector("#personal-workbench"), tv, nv, rv, iv = {
	login: ["登录 · AutoOwl", "Sign in · AutoOwl"],
	register: ["注册 · AutoOwl", "Sign up · AutoOwl"],
	workbench: ["个人工作台 · Portico", "Workbench · Portico"]
};
function av(e) {
	let [t, n] = iv[e];
	document.title = rv(t, n);
}
Ts.subscribe((e) => {
	document.documentElement.lang = e;
}), Es.subscribe((e) => {
	rv = e, nv && av(nv);
});
function ov(e) {
	if (e === nv) return;
	nv = e, av(e), tv &&= (Da(tv), void 0), ev.replaceChildren();
	let t = (e) => {
		e === "workbench" ? location.assign("/personal-workbench") : (history.pushState(null, "", e === "login" ? "/login" : "/register"), ov(e));
	};
	tv = e === "login" ? Ca(Zs, {
		target: ev,
		props: { switchTo: t }
	}) : e === "register" ? Ca(ic, {
		target: ev,
		props: { switchTo: t }
	}) : Ca($0, { target: ev });
}
function sv() {
	return location.pathname === "/register" || location.hash === "#register" ? "register" : location.pathname === "/personal-workbench" || location.hash === "#today" || location.hash.startsWith("#tasks") ? "workbench" : "login";
}
window.addEventListener("popstate", () => ov(sv())), window.addEventListener("hashchange", () => {
	nv !== "workbench" && ov(sv());
}), ov(sv());
