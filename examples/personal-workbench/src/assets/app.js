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
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, ee = 8192, x = 16384, S = 32768, C = 1 << 25, w = 65536, te = 1 << 19, ne = 1 << 20, re = 1 << 25, ie = 1 << 21, ae = 1 << 22, oe = 1 << 23, T = 1 << 26, se = Symbol("$state"), ce = Symbol("component"), le = Symbol("legacy props"), E = Symbol("attributes"), ue = Symbol("class"), de = Symbol("style"), fe = Symbol("text"), pe = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var D = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), O = {}, k = Symbol("uninitialized"), me = "http://www.w3.org/2000/svg";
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
	if (e === null) throw he(), O;
	return M = e;
}
function be() {
	return ye(/* @__PURE__ */ _n(M));
}
function N(e) {
	if (j) {
		if (/* @__PURE__ */ _n(M) !== null) throw he(), O;
		M = e;
	}
}
function xe(e = 1) {
	if (j) {
		for (var t = e, n = M; t--;) n = /* @__PURE__ */ _n(n);
		M = n;
	}
}
function Se(e = !0) {
	for (var t = 0, n = M;;) {
		if (Dn(n) === 8) {
			var r = Ln(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ _n(n);
		e && Pn(n), n = i;
	}
}
function Ce(e) {
	if (!e || Dn(e) !== 8) throw he(), O;
	return Ln(e) ?? "";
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
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var ze = [];
function Be() {
	var e = ze;
	ze = [], p(e);
}
function Ve(e) {
	if (ze.length === 0 && !Tt) {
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
	return e === null && De(t), e.c ??= new Map(Ke(e) || void 0);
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
		r: H,
		l: null
	};
}
function Qe(e) {
	var t = Je, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) sr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Je = t.p, $e(e);
}
function $e(e = {}) {
	return i(e, ce, { value: !0 }), e;
}
function et() {
	return !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var tt = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function nt(e, t, n, r) {
	r(t.map(et() ? it : st));
}
function rt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function it(e) {
	var t = 2 | y;
	return H !== null && (H.f |= te), {
		ctx: Je,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: we,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: k,
		wv: 0,
		parent: H,
		ac: null
	};
}
var at = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function ot(e) {
	let t = /* @__PURE__ */ it(e);
	return Br(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function st(e) {
	let t = /* @__PURE__ */ it(e);
	return t.equals = Ee, t;
}
function ct(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) vr(t[n]);
	}
}
function lt(e) {
	var t = H, n = e.parent;
	if (!Mr && n !== null && e.v !== k && n.f & 24576) return A(), Ge(e), e.v;
	Rr(n);
	try {
		return ct(e), mi(e);
	} finally {
		Rr(t);
	}
}
function ut(e) {
	var t = e;
	if (ci(t)) {
		var n = St?.records, r = n?.get(t);
		r !== void 0 && ai(r.deps, r.dv) ? (n.delete(t), xi(t, r)) : lt(t);
	}
}
function dt(e) {
	var t = xt, n = t.get(e);
	if (n !== void 0 || Zr !== null && !(e.f & 512) && (n = ti(e), n !== void 0)) return n;
	var r = Qr, i = St, a = F.get(e), o = a ?? e, s = a === void 0 ? (e.f & T) !== 0 : a.assigned, c = i.get_record(e);
	return s && !oi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && ai(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && ai(e.deps, e.dv) ? n = e : (lt(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : Zr !== null && ni(e, n, r), n;
}
function ft(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Ei(t), gr(t));
}
function pt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Di(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var mt = null, ht = null, P = null, gt = null, _t = null;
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
var F = null, xt = null, St = null, Ct = null, wt = /* @__PURE__ */ new Set(), Tt = !1, Et = null, Dt = null, Ot = 0, kt = null, At = 0, jt = 1, Mt = null, Nt = class e {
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
		if (P = gt = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (_t?.derived_cache.clear(), this.started = !0, Mt = this.id, this.#a.size > 0) {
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
		if (P = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, b);
		}
		if (Et = null, Dt = null, this.merge_requests.size > 0) {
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
			for (let e of this.#s) Gt(e);
			return i.length > 0 ? P : null;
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
		var f = P;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && _t !== null) for (let [e, t] of _t.reverted_values) f.previous.get(e)?.wv !== t.wv && _t.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= v;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= v : i & 4 ? t.push(r) : ci(r) && Di(r);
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
		var a = this.previous.get(e), o = Ht(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === k && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & oe) !== 0,
			assigned: (e.f & T) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Mr ? bt(e) : a !== void 0 && (_t?.reverted_values.set(e, a), _t?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ri(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ae) !== 0
		};
		this.current.set(e, s), It && (Lt ??= /* @__PURE__ */ new Set()).add(e), F?.set(e, s), n && $r(), xt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Ut(e, s), n || (kt = null, At = 0, this.mark(e, y, i), kt = null, cr && Kt.size > 0 && qt === 0 && en());
	}
	deactivate() {
		P = gt = F = xt = St = null;
	}
	flush() {
		var e = yt(this.previous);
		try {
			if (this.#p(), wt.size > 0) for (let e of wt) wt.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			Ot = 0, Ct = null, Et = null, Dt = null, _t = e.parent, this.deactivate();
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
		this.#e.set(e, zt?.size ? zt : null);
	}
	ondiscard(e) {
		this.#t.set(e, zt?.size ? zt : null);
	}
	#x(e) {
		Ni(() => {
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
		if (P === null) {
			let t = P = new e();
			gt === null && !Tt && Ve(() => {
				t.started || t.flush();
			});
		}
		return P;
	}
	activate() {
		P = this, St = this, Mt !== this.id && (Mt = null), F = xt = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = et(), a = r.length;
			if (At += a, At > 1e5 && kt === null && (kt = /* @__PURE__ */ new Set()), kt !== null) {
				if (kt.has(e)) return;
				kt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== H) {
					var l = (c & y) === 0;
					if (cr && c & 131072) this.is_fork || (l && We(s, t), Kt.add(s));
					else if (c & 2) {
						l && We(s, t);
						var u = s;
						xt?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && Rt !== null && (We(d, t), Rt.add(d)), n === null ? this.schedule(d, t) : (We(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Ct = e, St !== null && St !== this && e !== V) this.#y(e, e.f & 2097152 ? t : b);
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
		e.f & 2048 || We(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && di(i) && !di(r);
				if (e && !n && (xi(r, i), r.f & 4194304)) for (let e = mt; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(at);
				Ci(r);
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
function Pt(e) {
	var t = Tt, n = St === P ? null : St;
	Tt = !0;
	try {
		var r;
		for (e && (Pt(), r = e());;) {
			if (He(), P === null) return r;
			P.flush();
		}
	} finally {
		Tt = t, St = n;
	}
}
function Ft() {
	try {
		Me();
	} catch (e) {
		er(e, Ct);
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
		if (!(i.f & 24576) && !P?.is_skipped(i) && !Bt(i) && ci(i)) {
			Rt = /* @__PURE__ */ new Set();
			var a = Kr;
			if (Di(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && br(i), Rt?.size > 0) {
				var o = _t;
				t !== null && yt(t);
				var s = zt;
				zt = new Map(t);
				try {
					for (let e of Rt) {
						if (e.f & 24576 || P?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Rt.has(n) && (Rt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || P?.is_skipped(n) || Di(n);
						}
					}
				} finally {
					zt = s, Rt?.clear(), _t = o;
				}
			}
			if (Kr !== a && P !== null && Lt !== null) for (let e of Lt) {
				var c = P.current.get(e);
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
	$r(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | oe : e.f & ~oe, e.f & 2 && (e.f |= T, Ge(e));
}
function Wt(e) {
	var t = F, n = xt, r = St;
	F = xt = St = null;
	try {
		e();
	} finally {
		F = t, xt = n, St = r;
	}
}
function Gt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		We(e, v);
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
		equals: we,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function Yt(e, t) {
	let n = Jt(e, t);
	return Br(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Xt(e, t = !1, n = !0) {
	let r = Jt(e);
	return t || (r.equals = Ee), r;
}
function Zt(e) {
	V !== null && (!Ir || V.f & 131072) && et() && V.f & 4325394 && (zr === null || !zr.has(e)) && Le();
}
function I(e, t, n = !1) {
	return Zt(e), Qt(e, t, n);
}
function Qt(e, t, n = !1) {
	return $t(e, n ? on(t) : t, Dt);
}
function $t(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = F?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Nt.ensure();
		(e.f & 67110914) == 2050 && lt(e), a.capture(e, t, r, !1, n), et() && H !== null && H.f & 1024 && !(H.f & 96) && (Wr === null ? Gr([e]) : Wr.push(e));
	} else Mr && bt(e);
	return t;
}
function en() {
	Wt(tn);
}
function tn() {
	for (let e of Kt) {
		e.f & 1024 && We(e, b);
		let t;
		try {
			t = ci(e);
		} catch {
			t = !0;
		}
		t && Di(e);
	}
	Kt.clear();
}
function nn(e) {
	Qt(e, e.v + 1);
}
function rn(e) {
	return (F?.get(e) ?? e).v;
}
function an(e) {
	return ((Mr && e.wv <= Nr ? _t?.reverted_values.get(e) : void 0) ?? F?.get(e) ?? e).v;
}
function on(t) {
	if (typeof t != "object" || !t || se in t || ce in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ Yt(0), u = null, d = Jr, f = (e) => {
		if (Jr === d) return e();
		var t = V, n = Jr;
		Lr(null), Yr(d);
		var r = e();
		return Lr(t), Yr(n), r;
	};
	i && r.set("length", /* @__PURE__ */ Yt(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : k, n = /* @__PURE__ */ Yt(e, u);
		try {
			n.v = on(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Fe(), Zt(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ Yt(n.value, u);
				return r.set(t, e), e;
			}) : Qt(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			Zt(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (Qt(n, k), nn(o)), !0;
		},
		get(e, n, i) {
			if (n === se) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ Yt(on(s ? e[n] : k), u)), r.set(n, o)), o !== void 0) {
				var c = U(o);
				return c === k ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = U(i);
				if (a === k) return;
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
			return n !== void 0 || (H !== null || V !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ Yt(i ? on(e[t]) : k, u)), r.set(t, n)), U(n) !== k) : i;
		},
		set(e, t, n, s) {
			Zt(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < rn(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && Qt(d, k);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), Qt(c, on(n)), r.set(t, c));
			else {
				l = rn(c) !== k;
				var h = f(() => on(n));
				Qt(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= rn(g) && Qt(g, _ + 1);
				}
				nn(o);
			}
			return !0;
		},
		ownKeys(e) {
			U(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || an(t) !== k;
			});
			for (var [n, i] of r) an(i) !== k && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Ie();
		}
	});
}
function sn(e) {
	try {
		if (typeof e == "object" && e && se in e) return e[se];
	} catch {}
	return e;
}
function cn(e, t) {
	return Object.is(sn(e), sn(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var ln, un = Ne, dn = Ne;
function fn() {
	if (ln === void 0) {
		ln = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		un = a(t, "firstChild").get, dn = a(t, "nextSibling").get, u(e) && (e[ue] = void 0, e[E] = null, e[de] = void 0, e.__e = void 0), u(n) && (n[fe] = void 0);
	}
}
function pn(e) {
	return document.createTextNode(e);
}
function mn() {
	return document.createTextNode("");
}
function hn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function gn(e) {
	return un.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function _n(e) {
	return dn.call(e);
}
function L(e, t) {
	if (!j) return /* @__PURE__ */ gn(e);
	var n = /* @__PURE__ */ gn(M);
	if (n === null) n = jn(M, mn());
	else if (t && Dn(n) !== 3) {
		var r = mn();
		return Mn(n, r), ye(r), r;
	}
	return t && Tn(n), ye(n), n;
}
function vn(e, t = !1) {
	if (!j) {
		var n = /* @__PURE__ */ gn(e);
		return En(n) && Ln(n) === "" ? /* @__PURE__ */ _n(n) : n;
	}
	if (t) {
		if (Dn(M) !== 3) {
			var r = mn();
			return M && Mn(M, r), ye(r), r;
		}
		Tn(M);
	}
	return M;
}
function R(e, t = !1) {
	if (!j) return /* @__PURE__ */ gn(e);
	var n = L(e, t);
	return N(e), n;
}
function z(e, t = 1, n = !1) {
	let r = j ? M : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ _n(r);
	if (!j) return r;
	if (n) {
		if (Dn(r) !== 3) {
			var a = mn();
			return r === null ? i && Nn(i, a) : Mn(r, a), ye(a), a;
		}
		Tn(r);
	}
	return ye(r), r;
}
function yn(e) {
	e.textContent = "";
}
function bn() {
	return zt !== null && (H.f & S) !== 0;
}
function xn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Sn() {
	return document.createDocumentFragment();
}
function Cn(e = "") {
	return document.createComment(e);
}
function wn(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function Tn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Dn(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function En(e) {
	return e instanceof Comment;
}
function Dn(e) {
	if (e != null) return e.nodeType;
}
function On(e) {
	return e.nodeName;
}
function kn(e) {
	return e.lastChild;
}
function An(e) {
	return e.parentNode;
}
function jn(e, t) {
	return e.appendChild(t);
}
function Mn(e, t) {
	e.before(t);
}
function Nn(e, t) {
	e.after(t);
}
function Pn(e) {
	e.remove();
}
function Fn(e, t) {
	return e.removeChild(t);
}
function In(e, t) {
	e.nodeValue = t;
}
function Ln(e) {
	return e.nodeValue;
}
function Rn(e, t) {
	e.value = t ?? "";
}
function zn(e, t) {
	e.checked = t;
}
function Bn(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function Vn(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function Hn(e, t) {
	return e.getAttribute(t);
}
function Un(e, t) {
	e.removeAttribute(t);
}
function Wn(e, t) {
	return e.hasAttribute(t);
}
function Gn(e, t) {
	e.innerHTML = t;
}
function Kn(e, t) {
	return document.importNode(e, t);
}
function qn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Jn(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function Yn(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function Xn(e, t) {
	e.style.removeProperty(t);
}
function Zn(e, t) {
	e.style.cssText = t;
}
function Qn(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/error-handling.js
function $n(e) {
	var t = H;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	er(e, t);
}
function er(e, t) {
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
function tr(e) {
	H === null && (V === null && je(e), Ae()), Mr && ke(e);
}
function nr(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function rr(e, t) {
	var n = H;
	n !== null && n.f & 8192 && (e |= ee);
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
	if (e & 4) Et === null ? Nt.ensure().schedule(r, y) : Et.push(r);
	else if (t !== null) {
		try {
			Di(r);
		} catch (e) {
			throw vr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= w));
	}
	if (i !== null && (i.parent = n, n !== null && nr(i, n), V !== null && V.f & 2 && !(e & 64))) {
		var a = V;
		(a.effects ??= []).push(i);
	}
	return r;
}
function ir() {
	return V !== null && !Ir;
}
function ar(e) {
	let t = rr(8, null);
	return We(t, v), t.teardown = e, t;
}
function or(e) {
	tr("$effect");
	var t = H.f;
	if (!V && t & 32 && Je !== null && !Je.i) {
		var n = Je;
		(n.e ??= []).push(e);
	} else return sr(e);
}
function sr(e) {
	return rr(4 | ne, e);
}
var cr = !1;
function lr(e) {
	Nt.ensure();
	let t = rr(64 | te, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? xr(t, () => {
			vr(t), n(void 0);
		}) : (vr(t), n(void 0));
	});
}
function ur(e) {
	return rr(4, e);
}
function dr(e, t = 0) {
	return rr(8 | t, e);
}
function B(e, t = [], n = [], r = []) {
	nt(r, t, n, (t) => {
		rr(8, () => {
			e(...t.map(U));
		});
	});
}
function fr(e, t = 0) {
	return rr(16 | t, e);
}
function pr(e, t = 0) {
	return rr(_ | t, e);
}
function mr(e) {
	return rr(32 | te, e);
}
function hr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Mr, r = Nr, i = _t, a = V;
		Pr(!0), Lr(null);
		try {
			t.call(null);
		} catch (t) {
			er(t, e.parent);
		} finally {
			Pr(n, r), vt(i), Lr(a);
		}
	}
}
function gr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : vr(n, t), n = r;
	}
}
function _r(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || vr(t), t = n;
	}
}
function vr(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (yr(e.nodes.start, e.nodes.end), n = !0), e.f |= C, gr(e, t && !n), Ei(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		hr(e);
	} finally {}
	e.f ^= C, e.f |= x;
	var i = e.parent;
	i !== null && i.first !== null && br(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function yr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ _n(e);
		Pn(e), e = n;
	}
}
function br(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function xr(e, t, n = !0) {
	var r = [];
	e.f |= 256, Sr(e, r, !0);
	var i = () => {
		n && vr(e), t && t();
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
function Sr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= ee;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				Sr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Cr(e) {
	e.f &= -257, wr(e, !0);
}
function wr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= ee, e.f & 1024 || Nt.ensure().schedule(e, b);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			wr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Tr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ _n(n);
			jn(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var Er = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function Dr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, Ve(() => {
			document.activeElement === t && e.focus();
		});
	}
}
var Or = !1;
function kr() {
	Or || (Or = !0, qn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[pe]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Ar(e) {
	var t = V, n = H;
	Lr(null), Rr(null);
	try {
		return e();
	} finally {
		Lr(t), Rr(n);
	}
}
function jr(e, t, n, r = n) {
	e.addEventListener(t, () => Ar(n));
	let i = e[pe];
	e[pe] = i ? () => {
		i(), r(!0);
	} : () => r(!0), kr();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var Mr = !1, Nr = 0;
function Pr(e, t = Kr) {
	Mr = e, Nr = t;
}
var Fr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, V = null, Ir = !1;
function Lr(e) {
	V = e;
}
var H = null;
function Rr(e) {
	H = e;
}
var zr = null;
function Br(e) {
	V !== null && (V.f & 2097152 || V.f & 2) && (zr ??= /* @__PURE__ */ new Set()).add(e);
}
var Vr = null, Hr = 0, Ur = null, Wr = null;
function Gr(e) {
	Wr = e;
}
var Kr = 1, qr = 0, Jr = qr;
function Yr(e) {
	Jr = e;
}
var Xr = 0, Zr = null, Qr = 0;
function $r() {
	Xr !== 0 && (Zr?.clear(), Qr++);
}
function ei() {
	Xr = 0, Zr = null;
}
function ti(e) {
	if (Zr !== null) {
		var t = Zr.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function ni(e, t, n) {
	Zr !== null && n === Qr && Zr.set(e, {
		entry: t,
		wv: t.wv
	});
}
function ri(e = !1) {
	return e || $r(), ++Kr;
}
function ii(e) {
	return F === null ? (ut(e), e.wv) : e.f & 2 ? dt(e).wv : (F.get(e) ?? e).wv;
}
function ai(e, t) {
	if (e !== null) {
		Xr !== 0 && F !== null && (Xr += t.length, Xr > 1e5 && (Zr ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (ii(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function oi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (F === null ? ut(i) : a = dt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (oi(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (ii(i) > t) return !0;
	}
	return !1;
}
function si(e) {
	return !!(e.f & 4194320) && St?.get_record(e) || e;
}
function ci(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (oi(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = si(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (F === null) {
			var a = Xr !== 0, o = Qr;
			if (a && (Xr += i.length, Xr > 1e5 && (Zr ??= /* @__PURE__ */ new Map(), !(t & 512) && Zr.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (ut(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === Qr && Zr?.set(e, null);
		} else if (!ai(r, i)) return !0;
	}
	return t & 512 && We(e, v), !1;
}
function li(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(zr !== null && zr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), li(o, t, n);
		} else t === a && P.schedule(t, n === void 0 ? y : b);
	}
}
var ui = null;
function di({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function fi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (F === null || t.previous.size === 0 || e.folded.includes(t));
}
function pi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : St !== null && St === P;
}
function mi(e) {
	var t = Vr, n = Hr, r = Ur, i = Wr, a = V, o = zr, s = Je, c = Ir, l = Jr, u = e.f;
	Vr = null, Hr = 0, Ur = null, Wr = null, V = u & 96 ? null : e, zr = null, Ye(e.ctx), Ir = !1, Jr = ++qr;
	var d = ui;
	ui = null;
	try {
		e.f |= ie;
		var f = (0, e.fn)();
		if (e.f |= S, hi(e, u, f, !1), et() && Wr !== null && !Ir && (Vr !== null || Hr > 0) && !(e.f & 6146)) for (var p = 0; p < Wr.length; p++) li(Wr[p], e);
		if (a !== null && a !== e) {
			if (qr++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = qr;
			if (t !== null) for (let e of t) e.rv = qr;
			Wr !== null && (i === null ? i = Wr : i.push(...Wr));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = $n(t);
		} finally {
			hi(e, u, m, m === t);
		}
		return m;
	} finally {
		ui?.signal, e.f ^= ie, Vr = t, Hr = n, Ur = r, Wr = i, V = a, zr = o, Ye(s), Ir = c, Jr = l, ui = d;
	}
}
function hi(e, t, n, r) {
	var i = e.deps, a = Hr + (Vr === null ? 0 : Vr.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Mr) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Hr ? i[c] : Vr[c - Hr];
				s = Math.max(s, Mi(l));
			}
			Fr = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & T) !== 0
			};
		} else if (t & 2 && F === null && mt !== null && mt.next !== null && vi(e, t), Vr === null && F === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && gi(e, n, r);
		} else _i(e, t, a, n, r);
	}
}
function gi(e, t, n) {
	var r = e.f & ~T;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ri(!0), r = n ? r | oe : r & ~oe), e.f = r, Ge(e);
}
function _i(e, t, r, i, a) {
	var o = pi(t);
	if (F !== null && t & 2) {
		var s = F.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Vr !== null || Hr !== c?.length) && (l = Hr === 0 ? Vr : c.slice(0, Hr).concat(Vr ?? []));
	for (var u = !o && F === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = yi(f), F !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && F !== null && t & 2 && vi(e, t);
	var p = o || Si(e), m = ir() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (Vr !== null) {
			e.edges = h = h.slice();
			for (f of Vr) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Hr; d < h.length; d++) Ti(e, h[d]);
		if (m && Vr !== null) for (f of Vr) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = mt; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Ti(e, f);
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
			wv: bi(e, y, i, a),
			ac: ui
		} : {
			deps: l,
			dv: u,
			ac: ui
		});
	} else e.deps = l, e.dv = u, t & 2 && (gi(e, i, a), St?.records?.delete(e));
}
function vi(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && P !== null && P.is_fork && !i.signal.aborted, o = mt; o !== null; o = o.next) o !== St && !o.records?.has(e) && (i === null || a || fi(P, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & oe) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function yi(e) {
	if (F === null) return e.wv;
	if (e.f & 2) {
		var t = xt.get(e);
		return t === void 0 ? Ur?.get(e) ?? -1 : t.wv;
	}
	return (F.get(e) ?? e).wv;
}
function bi(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return ri(!0);
}
function xi(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | oe : n.f & ~oe) & ~T, Ge(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function Si(e) {
	for (var t = mt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Ci(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || Si(e))) {
		for (var i of t) r !== null && n.call(r, i) || Ti(e, i);
		e.edges = r;
	}
}
function wi(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Ti(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Vr === null || !n.call(Vr, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, xt?.delete(s)), s.v !== k && Ge(s), ft(s), Ei(s);
	}
}
function Ei(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Ti(e, t[n]);
}
function Di(e) {
	var t = e.f;
	if (!(t & 16384)) {
		We(e, v);
		var n = H;
		H = e;
		try {
			t & 16777232 ? _r(e) : gr(e), hr(e);
			var r = mi(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = Kr;
		} finally {
			H = n;
		}
	}
}
async function Oi() {
	await Promise.resolve(), Pt();
}
function U(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	Er?.add(e);
	var a = null;
	if (V !== null && !Ir && !(H !== null && H.f & 16384) && (zr === null || !zr.has(e))) {
		i = r && !(e.f & 512) && !!(V.f & 512);
		var o = V.deps;
		if (V.f & 2097152) e.rv < qr && (e.rv = qr, Vr === null && o !== null && o[Hr] === e ? Hr++ : Vr === null ? Vr = [e] : Vr.push(e));
		else {
			a = V;
			var s = V.edges;
			s !== null && n.call(s, e) || (V.edges = s === null ? [e] : [...s, e]), wi(e, V);
		}
	}
	if (Mr) {
		var c = ji(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & S) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && Xr === 0) {
			Xr = 1;
			try {
				F === null ? ut(u) : l = dt(u);
			} finally {
				ei();
			}
		} else F === null ? ut(u) : l = dt(u);
		if (l !== void 0 && !(u.f & 512) && V !== null && !Ir && V.f & 2097152) {
			var f = (Ur ??= /* @__PURE__ */ new Map()).get(u);
			Ur.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (pt(u), Ai(u));
	} else F !== null && (l = F.get(e));
	if (a !== null && ki(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function ki(e, t, r) {
	var i = si(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Ai(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) wi(t, e), t.f & 2 && !(t.f & 512) && (pt(t), Ai(t));
}
function ji(e) {
	var t = e.wv > Nr ? void 0 : _t?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (_t ?? yt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? F?.get(n), o = a === void 0 ? (n.f & T) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & oe) !== 0,
		assigned: (n.f & T) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Mi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (lt(n), i = Fr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Mi(e) {
	return (ji(e) ?? F?.get(e) ?? e).wv;
}
function Ni(e) {
	var t = Ir;
	try {
		return Ir = !0, e();
	} finally {
		Ir = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/utils.js
function Pi(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Fi = [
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
function Ii(e) {
	return Fi.includes(e);
}
var Li = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Ri = {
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
function zi(e) {
	return e = e.toLowerCase(), Ri[e] ?? e;
}
[...Li];
var Bi = ["touchstart", "touchmove"];
function Vi(e) {
	return Bi.includes(e);
}
var Hi = [
	"textarea",
	"script",
	"style",
	"title"
];
function Ui(e) {
	return Hi.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var Wi = Symbol("events"), Gi = Symbol("propagation stopped at"), Ki = /* @__PURE__ */ new Set(), qi = /* @__PURE__ */ new Set();
function Ji(e, t, n, r = {}) {
	var i = tt != null;
	function a(...e) {
		if (i) return Ar(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || na.call(t, a), r.capture || a[Gi] !== t) return Ar(() => n?.call(this, a));
	}
	return qn(t, e, a, r), a;
}
function Yi(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = Ji(e, t, n, a);
	tt == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ar(() => {
		Jn(t, e, o, a);
	});
}
function Xi(e, t, n) {
	(t[Wi] ??= {})[e] = n;
}
function Zi(e) {
	for (var t = 0; t < e.length; t++) Ki.add(e[t]);
	for (var n of qi) n(e);
}
var Qi = /* @__PURE__ */ new Map();
function $i(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Vi(i);
				for (let t of [e, document]) {
					var o = Qi.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), Qi.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, na, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(Ki)), qi.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = Qi.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, na), i.delete(r), i.size === 0 && Qi.delete(t)) : i.set(r, a);
		}
		qi.delete(n);
	};
}
var ea = null, ta = !1;
function na(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[Gi] === t)) {
		n || delete e[Gi];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		ea = e, ta || (ta = !0, setTimeout(() => {
			ta = !1, ea = null;
		}));
		var c = 0, l = ea === e && e[Wi];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[Wi] = t;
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
			Lr(null), Rr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[Wi]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[Gi] = t);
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
				s = null, e[Wi] = t, delete e.currentTarget, Lr(f), Rr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var ra = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ia(e) {
	return ra?.createHTML(e) ?? e;
}
function aa(e) {
	var t = xn("template");
	return Gn(t, ia(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function oa(e, t) {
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
		if (j) return oa(M, null), M;
		r === void 0 && (r = aa(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ gn(r)));
		var t = Kn(r, !0);
		return n ? oa(/* @__PURE__ */ gn(t), kn(t)) : oa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function sa(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (j) return oa(M, null), M;
		if (!o) {
			var e = /* @__PURE__ */ gn(aa(a));
			if (i) for (o = Sn(); /* @__PURE__ */ gn(e);) jn(o, /* @__PURE__ */ gn(e));
			else o = /* @__PURE__ */ gn(e);
		}
		var t = Kn(o, !0);
		return i ? oa(/* @__PURE__ */ gn(t), kn(t)) : oa(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ca(e, t) {
	return /* @__PURE__ */ sa(e, t, "svg");
}
function la(e = "") {
	if (!j) {
		var t = pn(e + "");
		return oa(t, t), t;
	}
	var n = M;
	return Dn(n) === 3 ? Tn(n) : (Mn(n, n = mn()), ye(n)), oa(n, n), n;
}
function ua() {
	if (j) return oa(M, null), M;
	var e = Sn(), t = Cn(""), n = hn();
	return jn(e, t), jn(e, n), oa(t, n), e;
}
function G(e, t) {
	if (j) {
		var n = H;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = M), be();
	} else e !== null && Mn(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var da = w | te, fa = class {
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
		}, this.parent = H.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = fr(() => {
			if (j) {
				let e = Ce(this.#t);
				if (be(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, da), j && (this.#e = M);
	}
	#u() {
		var e = j;
		try {
			this.#a = mr(() => this.#r(this.#e));
		} catch (t) {
			e && ve(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Ve(r), t && (this.#s = mr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? _e() : (t = !0, n && Re(), this.#s !== null && xr(this.#s, () => {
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
					er(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (x | C)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = mr(() => {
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
		var t = H, n = V, r = Je;
		Rr(this.#i), Lr(this.#i), Ye(this.#i.ctx);
		try {
			return Nt.ensure(), e();
		} finally {
			Rr(t), Lr(n), Ye(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && xr(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Mn(this.#e, this.#c), this.#c = null;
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
function K(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[fe] ??= Ln(e)) && (e[fe] = n, In(e, `${n}`));
}
function pa(e, t) {
	return ma(e, t);
}
function ma(e, t) {
	return ha(e, t);
}
function ha(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = lr(() => {
		var o = n ?? jn(t, hn());
		new fa(o, { pending: () => {} }, (t) => {
			Ze({});
			var n = Je;
			if (a && (n.c = a), i && (r.$$events = i), j && oa(t, null), l = e(t, r) || $e(), j && (H.nodes.end = M, M === null || Dn(M) !== 8 || Ln(M) !== "]")) throw he(), O;
			Qe();
		}, s);
		var u = c ? null : $i(t);
		return () => {
			if (u?.(), o !== n) {
				var e = An(o);
				e && Fn(e, o);
			}
		};
	});
	return ga.set(l, u), l;
}
var ga = /* @__PURE__ */ new WeakMap(), _a = class {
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
			if (n) Cr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Cr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Pn(kn(r.fragment)), Mn(this.anchor, r.fragment), n = r.effect, n.f &= ~re);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = Sn();
						Tr(r, t), jn(t, hn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else vr(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), xr(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (vr(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = P, r = bn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = Sn(), a = hn();
				jn(i, a);
				var o = mr(() => t(a));
				o.f |= re, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, mr(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else j && (this.anchor = M), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function va(e, t, n = !1) {
	var r;
	j && (r = M, be());
	var i = new _a(e), a = n ? w : 0;
	function o(e, t) {
		if (j) {
			var n = Ce(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Se();
				ye(a), i.anchor = a, ve(!1), i.ensure(e, t), ve(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	fr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function ya(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = ya(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function ba() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ya(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function xa(e) {
	return typeof e == "object" ? ba(e) : e ?? "";
}
var Sa = [..." 	\n\r\f\xA0\v﻿"];
function Ca(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Sa.includes(r[o - 1])) && (s === r.length || Sa.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function wa(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Ta(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Ea(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Ta)), i && c.push(...Object.keys(i).map(Ta));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Ta(e.substring(l, u).trim());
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
		return r && (n += wa(r)), i && (n += wa(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Da(e, t) {
	return t;
}
function Oa(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		xr(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Aa(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = An(l);
			yn(u), jn(u, l), e.items.clear();
		}
		Aa(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function ka(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Aa(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? ka(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= re, Tr(a, Sn()), a !== e.effect.last && (Ba(e, a.prev, a.next), Ba(e, e.effect.last, a), Ba(e, a, null))) : vr(t[i], n);
	}
}
function ja(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Ma = /* @__PURE__ */ new WeakMap(), Na = {};
function Pa() {
	var e = Ma.get(tt ?? Na);
	if (e) return e;
	var t = hn();
	return Ma.set(tt ?? Na, t), t;
}
function Fa(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = j ? ye(/* @__PURE__ */ gn(u)) : jn(u, hn());
	}
	j && be();
	var d = null, f = /* @__PURE__ */ st(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = U(f);
				v.fallback = d, La(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= re, za(d, null, c)) : Cr(d) : xr(d, () => {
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
				e ??= ka(v), !e.has(t) && !ja(v, t) && vr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: fr(() => {
			var e = U(f), t = e.length;
			let r = !1;
			j && Ce(c) === "[!" != (t === 0) && (c = Se(), ye(c), ve(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = P, v = bn(), y = 0; y < t; y += 1) {
				j && Dn(M) === 8 && Ln(M) === "]" && (c = M, r = !0, ve(!1));
				var b = e[y], ee = a(b, y), x = m ? null : l.get(ee);
				x ? (x.v && $t(x.v, b), x.i && $t(x.i, y), v && _.unskip_effect(x.e)) : (x = Ra(l, m ? c : Pa(), b, ee, y, o, n, i), m || (x.e.f |= re, v && _.unskip_new_effect(x.e)), l.set(ee, x)), u.add(ee);
			}
			if (t === 0 && s && !d && (m ? d = mr(() => s(c)) : (d = mr(() => s(Pa())), d.f |= re, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && Oe("", "", ""), j && t > 0 && ye(Se()), !m) {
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
function Ia(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function La(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Ia(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Cr(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= re, _ === l) za(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Ba(e, d, _), Ba(e, _, y), za(_, y, n), d = _, p = [], m = [], l = Ia(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], ee;
					d = b.prev;
					var x = p[0], S = p[p.length - 1];
					for (ee = 0; ee < p.length; ee += 1) za(p[ee], b, n);
					for (ee = 0; ee < m.length; ee += 1) u.delete(m[ee]);
					Ba(e, x.prev, S.next), Ba(e, d, x), Ba(e, S, b), l = b, d = S, --v, p = [], m = [];
				} else u.delete(_), za(_, l, n), Ba(e, _.prev, _.next), Ba(e, _, d === null ? e.effect.first : d.next), Ba(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Ia(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Ia(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Aa(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var C = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || C.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && C.push(l), l = Ia(l.next);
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
			Oa(e, C, te);
		}
	}
	o && Ve(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Ra(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Jt(n) : /* @__PURE__ */ Xt(n, !1, !1) : null, l = o & 2 ? Jt(i) : null;
	return {
		v: c,
		i: l,
		e: mr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function za(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ _n(r);
		if (Mn(a, r), r === i) return;
		r = o;
	}
}
function Ba(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Va(e, t, ...n) {
	var r = new _a(e);
	fr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Ha(e, t, n) {
	var r;
	j && (r = M, be());
	var i = new _a(e);
	fr(() => {
		var e = t() ?? null;
		if (j && Ce(r) === "[" != (e !== null)) {
			var a = Se();
			ye(a), i.anchor = a, ve(!1), i.ensure(e, e && ((t) => n(t, e))), ve(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, w);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Ua(e, t, n, r, i, a) {
	let o = j;
	j && be();
	var s = null;
	j && Dn(M) === 1 && (s = M, be());
	var c = j ? M : e, l = new _a(c, !1);
	fr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? me : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = j;
				if (s = j ? s : xn(e, a), oa(s, s), r) {
					var i = null;
					j && Ui(e) && jn(s, i = Cn(""));
					var o = j ? /* @__PURE__ */ gn(s) : jn(s, hn());
					j && (o === null ? ve(!1) : ye(o)), r(s, o), i && Fn(s, i);
				}
				H.nodes.end = s, n || Mn(t, s);
			}
			j && ye(t);
		}), () => {};
	}, w), ar(() => {}), o && (ve(!0), ye(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Wa(e, t) {
	var n = void 0, r;
	pr(() => {
		n !== (n = t()) && (r &&= (vr(r), null), n && (r = mr(() => {
			ur(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function Ga(e, t, n, r, i, a) {
	var o = e[ue];
	if (j || o !== n || o === void 0) {
		var s = Ca(n, r, a);
		j && s === Hn(e, "class") || (s == null ? Un(e, "class") : t ? e.className = s : wn(e, "class", s)), e[ue] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && Qn(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function Ka(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? Xn(e, i) : Yn(e, i, a, r));
	}
}
function qa(e, t, n, r) {
	var i = e[de];
	if (j || i !== t) {
		var a = Ea(t, r);
		j && a === Hn(e, "style") || (a == null ? Un(e, "style") : Zn(e, a)), e[de] = t;
	} else r && (Array.isArray(r) ? (Ka(e, n?.[0], r[0]), Ka(e, n?.[1], r[1], "important")) : Ka(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function Ja(e, t) {
	t ? Wn(e, "selected") || wn(e, "selected", "") : Un(e, "selected");
}
function Ya(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, Xa(e, !n || "__value" in e));
}
function Xa(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = eo(c);
			Ja(c, i ? a.includes(l) : cn(l, r));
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
function Za(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return ge();
		for (var i of t.options) i.selected = n.includes(eo(i));
	} else {
		for (i of t.options) if (cn(eo(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function Qa(e) {
	var t = new MutationObserver((t) => {
		t.every(to) || ("__defaultValue" in e && Xa(e, !1), "__value" in e && Za(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), ar(() => {
		t.disconnect();
	});
}
function $a(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	jr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), eo);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && eo(o);
		}
		n(a), e.__value = a, P !== null && r.add(P);
	}), ur(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(St))) {
			if (Za(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = eo(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function eo(e) {
	return "__value" in e ? e.__value : e.value;
}
function to(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var no = Symbol("class"), ro = Symbol("style"), io = Symbol("is custom element"), ao = Symbol("is html"), oo = D ? "link" : "LINK", so = D ? "input" : "INPUT", co = D ? "option" : "OPTION", lo = D ? "select" : "SELECT";
function uo(e) {
	if (j) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Wn(e, "value")) {
					var n = e.value;
					q(e, "value", null), e.value = n;
				}
				if (Wn(e, "checked")) {
					var r = e.checked;
					q(e, "checked", null), e.checked = r;
				}
			}
		};
		e[pe] = n, Ve(n), kr();
	}
}
function fo(e, t) {
	var n = go(e);
	n.value === (n.value = t ?? void 0) || tt == null && typeof t == "string" && e.value === t || Rn(e, t);
}
function po(e, t) {
	var n = go(e);
	n.checked !== (n.checked = t ?? void 0) && zn(e, t);
}
function q(e, t, n, r) {
	var i = go(e);
	if (!(j && (i[t] = Hn(e, t), t === "src" || t === "srcset" || t === "href" && On(e) === oo))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Un(e, t) : typeof n != "string" && vo(e).has(t) ? e[t] = n : (!j || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && wn(e, t, n));
	}
}
function mo(e, t, n, r, i = !1, a = !1) {
	j && i && On(e) === so && ("defaultValue" in n || "defaultChecked" in n || uo(e));
	var o = go(e), s = o[io], c = !o[ao];
	let l = j && s;
	l && ve(!1);
	var u = t || {}, d = On(e) === co, f = On(e) === lo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = xa(n.class) : (r || n[no]) && (n.class = null), n[ro] && (n.style ??= null);
		var m = vo(e);
		if (tt == null && On(e) === so && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, q(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") Ga(e, tt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[no], n[no]), u[i] = l, u[no] = n[no];
			else if (i === "style") qa(e, l, t?.[ro], n[ro]), u[i] = l, u[ro] = n[ro];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Wn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = tt == null && Ii(r);
							if (Pi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								Jn(e, r, u[n], t), u[n] = null;
							}
							if (v) Xi(r, e, l), Zi([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = Ji(r, e, a, t);
							}
						} else if (i === "style") q(e, i, l);
						else if (i === "autofocus") tt == null ? Dr(e, !!l) : l ? wn(e, i, l) : Un(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || tt != null || typeof l != "string" || e.value !== l) && Rn(e, l);
						else if (i === "selected" && d) Ja(e, l);
						else {
							var y = i;
							c || (y = zi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && tt == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Un(n, y), Bn(n, e), Rn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Un(n, y), Vn(n, e), zn(n, r ? e : !1);
									}
								} else Un(e, i), y === "value" && (e.__value = null);
							} else b && tt != null ? (y === "defaultValue" ? Bn(e, l) : Vn(e, l), y in o && (o[y] = k)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = k)) : (tt != null || typeof l != "function") && q(e, y, l, a);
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
function ho(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	nt(i, n, r, (n) => {
		var r = void 0, i = {}, c = On(e) === lo, l = !1;
		if (pr(() => {
			var u = t(...n.map(U)), d = mo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && Ya(f, u.defaultValue), "value" in u && Za(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || vr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && vr(i[t]), i[t] = mr(() => Wa(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			ur(() => {
				var e = r;
				"defaultValue" in e && Ya(u, e.defaultValue), Za(u, e.value, !0), Qa(u);
			});
		}
		l = !0;
	});
}
function go(e) {
	return e[E] ??= {
		[io]: On(e).includes("-"),
		[ao]: tt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var _o = /* @__PURE__ */ new Map();
function vo(e) {
	var t = Hn(e, "is"), n = t || On(e), r = _o.get(n);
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
	jr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = bo(e) ? xo(a) : a, n(a), P !== null && r.add(P), await Oi(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (j && e.defaultValue !== e.value || Ni(t) == null && e.value) && (n(bo(e) ? xo(e.value) : e.value), P !== null && r.add(P)), dr(() => {
		var n = t();
		e === document.activeElement && r.has(St) || bo(e) && n === xo(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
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
	return e === t || e?.[se] === t;
}
function Co(e = $e(), t, n, r) {
	var i = Je.r, a = H;
	return ur(() => {
		var o, s;
		return dr(() => {
			o = s, s = r?.() || [], Ni(() => {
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
function ko(...e) {
	return new Proxy({ props: e }, Oo);
}
function Ao(e, t, n, r) {
	var i = !0, o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ it(r), U(u)) : (l && (l = !1, c = s ? Ni(r) : r), c);
	let f;
	if (o) {
		var p = se in e || le in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = To(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Pe(t), f(m)));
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
	var v = !1, y = (n & 1 ? it : st)(() => (v = !1, g()));
	o && U(y);
	var b = H;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? U(y) : i && o ? on(e) : e;
			return I(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Mr && v || b.f & 16384 ? y.v : U(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
fn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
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
}, Io = Symbol("lucide-context"), Lo = () => Xe(Io), Ro = /* @__PURE__ */ new Set([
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
]), zo = /* @__PURE__ */ ca("<svg><!><!></svg>");
function Bo(e, t) {
	Ze(t, !0);
	let n = Lo() ?? {}, r = Ao(t, "color", 19, () => n.color ?? "currentColor"), i = Ao(t, "size", 19, () => n.size ?? 24), a = Ao(t, "width", 19, i), o = Ao(t, "height", 19, i), s = Ao(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = Ao(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = Ao(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = Ao(t, "iconNode", 19, () => []), d = Ao(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Do(t, Ro), m = /* @__PURE__ */ ot(() => !!t.children || Fo(p)), _ = /* @__PURE__ */ ot(() => Po(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: Mo("lucide-icon", n.class),
		hasA11yProp: U(m),
		attributes: p
	})), v = /* @__PURE__ */ ot(() => g(U(_), 3)), y = /* @__PURE__ */ ot(() => U(v)[1]), b = /* @__PURE__ */ ot(() => h(U(v)[2], () => [], !0)), ee = /* @__PURE__ */ ot(() => ({
		...U(y),
		class: [...U(y).class.split(" "), t.class]
	}));
	var x = zo();
	ho(x, () => ({ ...U(ee) }));
	var S = L(x);
	Fa(S, 17, () => U(b), Da, (e, t) => {
		var n = /* @__PURE__ */ ot(() => g(U(t), 2));
		let r = () => U(n)[0], i = () => U(n)[1];
		var a = ua();
		Ua(vn(a), r, !0, (e, t) => {
			ho(e, () => ({ ...i() }));
		}), G(e, a);
	}), Va(z(S), () => t.children ?? f), N(x), G(e, x), Qe();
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
	], ee = () => [
		...b(),
		X,
		Y
	], x = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], S = () => [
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
	], oe = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], T = () => ["auto", ...C()], se = () => [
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
	], ce = () => [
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
	], le = () => [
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
	], E = () => [
		e,
		X,
		Y
	], ue = () => [
		...b(),
		Gl,
		Bl,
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
		Kl,
		Fl,
		{ size: [X, Y] }
	], pe = () => [
		El,
		Ul,
		Il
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
		Ul,
		Il
	], k = () => [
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
		El,
		Gl,
		Bl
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
			"object-position": [{ object: ee() }],
			overflow: [{ overflow: x() }],
			"overflow-x": [{ "overflow-x": x() }],
			"overflow-y": [{ "overflow-y": x() }],
			overscroll: [{ overscroll: S() }],
			"overscroll-x": [{ "overscroll-x": S() }],
			"overscroll-y": [{ "overscroll-y": S() }],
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
			"placeholder-color": [{ placeholder: E() }],
			"text-color": [{ text: E() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...k(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				J,
				"from-font",
				"auto",
				X,
				Il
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
				...k(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...k(),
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
				...k(),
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
			"outline-color": [{ outline: E() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Jl,
				Hl
			] }],
			"shadow-color": [{ shadow: E() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Jl,
				Hl
			] }],
			"inset-shadow-color": [{ "inset-shadow": E() }],
			"ring-w": [{ ring: O() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: E() }],
			"ring-offset-w": [{ "ring-offset": [J, Il] }],
			"ring-offset-color": [{ "ring-offset": E() }],
			"inset-ring-w": [{ "inset-ring": O() }],
			"inset-ring-color": [{ "inset-ring": E() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Jl,
				Hl
			] }],
			"text-shadow-color": [{ "text-shadow": E() }],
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
			"mask-image-linear-from-color": [{ "mask-linear-from": E() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": E() }],
			"mask-image-t-from-pos": [{ "mask-t-from": A() }],
			"mask-image-t-to-pos": [{ "mask-t-to": A() }],
			"mask-image-t-from-color": [{ "mask-t-from": E() }],
			"mask-image-t-to-color": [{ "mask-t-to": E() }],
			"mask-image-r-from-pos": [{ "mask-r-from": A() }],
			"mask-image-r-to-pos": [{ "mask-r-to": A() }],
			"mask-image-r-from-color": [{ "mask-r-from": E() }],
			"mask-image-r-to-color": [{ "mask-r-to": E() }],
			"mask-image-b-from-pos": [{ "mask-b-from": A() }],
			"mask-image-b-to-pos": [{ "mask-b-to": A() }],
			"mask-image-b-from-color": [{ "mask-b-from": E() }],
			"mask-image-b-to-color": [{ "mask-b-to": E() }],
			"mask-image-l-from-pos": [{ "mask-l-from": A() }],
			"mask-image-l-to-pos": [{ "mask-l-to": A() }],
			"mask-image-l-from-color": [{ "mask-l-from": E() }],
			"mask-image-l-to-color": [{ "mask-l-to": E() }],
			"mask-image-x-from-pos": [{ "mask-x-from": A() }],
			"mask-image-x-to-pos": [{ "mask-x-to": A() }],
			"mask-image-x-from-color": [{ "mask-x-from": E() }],
			"mask-image-x-to-color": [{ "mask-x-to": E() }],
			"mask-image-y-from-pos": [{ "mask-y-from": A() }],
			"mask-image-y-to-pos": [{ "mask-y-to": A() }],
			"mask-image-y-from-color": [{ "mask-y-from": E() }],
			"mask-image-y-to-color": [{ "mask-y-to": E() }],
			"mask-image-radial": [{ "mask-radial": [X, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": A() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": A() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": E() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": E() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [J] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": A() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": A() }],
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
				Jl,
				Hl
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
			"perspective-origin": [{ "perspective-origin": ee() }],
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
			"transform-origin": [{ origin: ee() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ve() }],
			"translate-x": [{ "translate-x": ve() }],
			"translate-y": [{ "translate-y": ve() }],
			"translate-z": [{ "translate-z": ve() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Tl,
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
				Ul,
				Il,
				Ll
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
	], ee = () => [
		...b(),
		$,
		Q
	], x = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], S = () => [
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
	], oe = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], T = () => ["auto", ...C()], se = () => [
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
	], ce = () => [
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
	], le = () => [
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
	], E = () => [
		e,
		$,
		Q
	], ue = () => [
		...b(),
		Rd,
		Md,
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
		zd,
		Ed,
		{ size: [$, Q] }
	], pe = () => [
		gd,
		Fd,
		Dd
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
		Fd,
		Dd
	], k = () => [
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
		gd,
		Id,
		Od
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
			"object-position": [{ object: ee() }],
			overflow: [{ overflow: x() }],
			"overflow-x": [{ "overflow-x": x() }],
			"overflow-y": [{ "overflow-y": x() }],
			overscroll: [{ overscroll: S() }],
			"overscroll-x": [{ "overscroll-x": S() }],
			"overscroll-y": [{ "overscroll-y": S() }],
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
			"placeholder-color": [{ placeholder: E() }],
			"text-color": [{ text: E() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...k(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				Fd,
				Rd,
				Dd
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
				...k(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...k(),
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
				...k(),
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
			"outline-color": [{ outline: E() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Vd,
				Pd
			] }],
			"shadow-color": [{ shadow: E() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Vd,
				Pd
			] }],
			"inset-shadow-color": [{ "inset-shadow": E() }],
			"ring-w": [{ ring: O() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: E() }],
			"ring-offset-w": [{ "ring-offset": [Z, Dd] }],
			"ring-offset-color": [{ "ring-offset": E() }],
			"inset-ring-w": [{ "inset-ring": O() }],
			"inset-ring-color": [{ "inset-ring": E() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Vd,
				Pd
			] }],
			"text-shadow-color": [{ "text-shadow": E() }],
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
			"mask-image-linear-from-color": [{ "mask-linear-from": E() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": E() }],
			"mask-image-t-from-pos": [{ "mask-t-from": A() }],
			"mask-image-t-to-pos": [{ "mask-t-to": A() }],
			"mask-image-t-from-color": [{ "mask-t-from": E() }],
			"mask-image-t-to-color": [{ "mask-t-to": E() }],
			"mask-image-r-from-pos": [{ "mask-r-from": A() }],
			"mask-image-r-to-pos": [{ "mask-r-to": A() }],
			"mask-image-r-from-color": [{ "mask-r-from": E() }],
			"mask-image-r-to-color": [{ "mask-r-to": E() }],
			"mask-image-b-from-pos": [{ "mask-b-from": A() }],
			"mask-image-b-to-pos": [{ "mask-b-to": A() }],
			"mask-image-b-from-color": [{ "mask-b-from": E() }],
			"mask-image-b-to-color": [{ "mask-b-to": E() }],
			"mask-image-l-from-pos": [{ "mask-l-from": A() }],
			"mask-image-l-to-pos": [{ "mask-l-to": A() }],
			"mask-image-l-from-color": [{ "mask-l-from": E() }],
			"mask-image-l-to-color": [{ "mask-l-to": E() }],
			"mask-image-x-from-pos": [{ "mask-x-from": A() }],
			"mask-image-x-to-pos": [{ "mask-x-to": A() }],
			"mask-image-x-from-color": [{ "mask-x-from": E() }],
			"mask-image-x-to-color": [{ "mask-x-to": E() }],
			"mask-image-y-from-pos": [{ "mask-y-from": A() }],
			"mask-image-y-to-pos": [{ "mask-y-to": A() }],
			"mask-image-y-from-color": [{ "mask-y-from": E() }],
			"mask-image-y-to-color": [{ "mask-y-to": E() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": A() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": A() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": E() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": E() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": ee() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				Z,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": A() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": A() }],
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
				Vd,
				Pd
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
			"perspective-origin": [{ "perspective-origin": ee() }],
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
			"transform-origin": [{ origin: ee() }],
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
				hd,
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
				Fd,
				Dd,
				kd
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
}), tf = (...e) => ef(ba(e)), nf = Cu({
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
]), af = /* @__PURE__ */ W("<a><!></a>"), of = /* @__PURE__ */ W("<button><!></button>");
function sf(e, t) {
	Ze(t, !0);
	let n = Ao(t, "variant", 3, "default"), r = Ao(t, "size", 3, "default"), i = Ao(t, "ref", 15, null), a = Ao(t, "href", 3, void 0), o = Ao(t, "type", 3, "button"), s = /* @__PURE__ */ Do(t, rf);
	var c = ua(), l = vn(c), u = (e) => {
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
		}), t.class)]), Va(L(o), () => t.children ?? f), N(o), Co(o, (e) => i(e), () => i()), G(e, o);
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
		}), t.class)]), Va(L(a), () => t.children ?? f), N(a), Co(a, (e) => i(e), () => i()), G(e, a);
	};
	va(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), G(e, c), Qe();
}
// src/AppearanceControls.svelte
var cf = /* @__PURE__ */ W("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), lf = /* @__PURE__ */ W("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), uf = /* @__PURE__ */ W("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function df(e, t) {
	Ze(t, !0);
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
	], o = /* @__PURE__ */ Yt("forest"), s = /* @__PURE__ */ Yt(!1), c = /* @__PURE__ */ ot(() => U(s) ? "dark" : "light"), l = /* @__PURE__ */ ot(() => a.find((e) => e.value === U(o)) ?? a[0]), u, d = /* @__PURE__ */ Yt(null);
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
	var h = uf();
	Yi("pageshow", ln, (e) => {
		e.persisted && p();
	});
	var g = L(h);
	sf(g, {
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
			var n = cf(), i = vn(n), a = z(i);
			B(() => {
				q(i, "data-palette", U(o)), q(i, "data-theme", U(c)), K(a, ` ${r ? "配色" : "Palette"} · ${U(l).label ?? ""}`);
			}), G(e, n);
		},
		$$slots: { default: !0 }
	});
	var _ = z(g, 2), v = L(_);
	Fa(v, 21, () => a, (e) => e.value, (e, t) => {
		var n = lf(), r = L(n), i = R(z(r, 2), !0);
		N(n), B(() => {
			q(n, "aria-pressed", U(t).value === U(o)), q(r, "data-palette", U(t).value), q(r, "data-theme", U(c)), K(i, U(t).label);
		}), Xi("click", n, () => {
			I(o, U(t).value, !0), m(), u.hidePopover(), U(d)?.focus();
		}), G(e, n);
	}), N(v), N(_), Co(_, (e) => u = e, () => u);
	var y = z(_, 2);
	{
		let e = /* @__PURE__ */ ot(() => U(s) ? "default" : "outline");
		sf(y, {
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
				xe();
				var n = la();
				B(() => K(n, r ? "深色模式" : "Dark mode")), G(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	N(h), B(() => {
		q(h, "aria-label", r ? "外观设置" : "Appearance"), q(_, "aria-label", r ? "选择配色" : "Choose palette");
	}), G(e, h), Qe();
}
Zi(["click"]);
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
var vf = /* @__PURE__ */ W("<button type=\"button\"><i><!></i><span> </span><strong> </strong></button>"), yf = /* @__PURE__ */ W("<li><time> </time><span> </span></li>"), bf = /* @__PURE__ */ W("<li>今天暂无安排。</li>"), xf = /* @__PURE__ */ W("<li><div><span> </span><strong> </strong></div><progress max=\"100\"></progress></li>"), Sf = /* @__PURE__ */ W("<li><div aria-hidden=\"true\"><i></i></div><span> </span><strong> </strong></li>"), Cf = /* @__PURE__ */ W("<li><i aria-hidden=\"true\"></i><span> </span><strong> </strong></li>"), wf = /* @__PURE__ */ W("<div class=\"pw-stats\" aria-label=\"工作概况\"></div> <div class=\"pw-overview\"><section class=\"pw-card\" aria-labelledby=\"today-title\"><div class=\"pw-card-head\"><h2 id=\"today-title\">今日行动</h2><!></div> <ol class=\"pw-timeline\"></ol></section> <section class=\"pw-card\" aria-labelledby=\"projects-title\"><div class=\"pw-card-head\"><h2 id=\"projects-title\">项目进度</h2><!></div> <ul class=\"pw-progress-list\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"task-chart-title\"><div class=\"pw-card-head\"><h2 id=\"task-chart-title\">任务状态分布</h2><!></div> <ul class=\"pw-bars\"></ul></section> <section class=\"pw-card\" aria-labelledby=\"time-chart-title\"><div class=\"pw-card-head\"><h2 id=\"time-chart-title\">时间投入</h2><span class=\"pw-muted\">示例计划</span></div> <div class=\"pw-time\"><div class=\"pw-donut\" aria-hidden=\"true\"><span><strong> </strong>小时</span></div> <ul class=\"pw-legend\"></ul></div></section></div> <section class=\"pw-card pw-quick\" aria-labelledby=\"quick-title\"><h2 id=\"quick-title\">快捷入口</h2> <div class=\"pw-actions\"><!> <!> <!></div></section>", 1);
function Tf(e, t) {
	Ze(t, !0);
	let n = /* @__PURE__ */ ot(() => ff.map((e) => t.data.tasks.filter((t) => t.status === e).length)), r = /* @__PURE__ */ ot(() => Math.max(...U(n), 1)), i = /* @__PURE__ */ ot(() => t.today.slice(0, 5)), a = /* @__PURE__ */ ot(() => [
		{
			number: t.data.tasks.length - U(n)[3],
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
	var u = wf(), d = vn(u);
	Fa(d, 21, () => U(a), (e) => e.panel, (e, n) => {
		var r = vf(), i = L(r);
		Ha(L(i), () => U(n).icon, (e, t) => {
			t(e, {
				size: 18,
				"aria-hidden": "true"
			});
		}), N(i);
		var a = z(i), o = R(a, !0), s = R(z(a), !0);
		N(r), B(() => {
			K(o, U(n).label), K(s, U(n).number);
		}), Xi("click", r, () => t.open(U(n).panel, { pending: U(n).panel === "tasks" })), G(e, r);
	}), N(d);
	var f = z(d, 2), p = L(f), m = L(p);
	sf(z(L(m)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("schedule"),
		children: (e, t) => {
			xe(), G(e, la("查看日程"));
		},
		$$slots: { default: !0 }
	}), N(m);
	var h = z(m, 2);
	Fa(h, 21, () => U(i), (e) => e.id, (e, t) => {
		var n = yf(), r = L(n), i = R(r, !0), a = R(z(r), !0);
		N(n), B(() => {
			q(r, "datetime", U(t).time), K(i, U(t).time), K(a, U(t).title);
		}), G(e, n);
	}, (e) => {
		G(e, bf());
	}), N(h), N(p);
	var g = z(p, 2), _ = L(g);
	sf(z(L(_)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("projects"),
		children: (e, t) => {
			xe(), G(e, la("查看项目"));
		},
		$$slots: { default: !0 }
	}), N(_);
	var v = z(_, 2);
	Fa(v, 21, () => t.data.projects.slice(0, 5), (e) => e.id, (e, n) => {
		let r = /* @__PURE__ */ ot(() => _f(t.data.tasks, U(n).id));
		var i = xf(), a = L(i), o = L(a), s = R(o, !0), c = R(z(o));
		N(a);
		var l = z(a);
		N(i), B(() => {
			K(s, U(n).name), K(c, `${U(r).percent ?? ""}%`), fo(l, U(r).percent), q(l, "aria-label", U(n).name);
		}), G(e, i);
	}), N(v), N(g);
	var y = z(g, 2), b = L(y);
	sf(z(L(b)), {
		variant: "ghost",
		size: "sm",
		onclick: () => t.open("tasks"),
		children: (e, t) => {
			xe(), G(e, la("查看清单"));
		},
		$$slots: { default: !0 }
	}), N(b);
	var ee = z(b, 2);
	Fa(ee, 22, () => ff, (e) => e, (e, t, i) => {
		var a = Sf(), o = L(a), s = L(o);
		let c;
		N(o);
		var l = z(o), u = R(l, !0), d = R(z(l));
		N(a), B(() => {
			c = qa(s, "", c, {
				"--bar-height": U(n)[U(i)] / U(r) * 100 + "%",
				"--bar-color": "var(--chart-" + (U(i) + 1) + ")"
			}), K(u, t), K(d, `${U(n)[U(i)] ?? ""} 项`);
		}), G(e, a);
	}), N(ee), N(y);
	var x = z(y, 2), S = z(L(x), 2), C = L(S);
	let w;
	var te = L(C), ne = R(L(te), !0);
	xe(), N(te), N(C);
	var re = z(C, 2);
	Fa(re, 21, () => o, (e) => e.title, (e, t) => {
		var n = Cf(), r = L(n);
		let i;
		var a = z(r), o = R(a, !0), s = R(z(a));
		N(n), B(() => {
			i = qa(r, "", i, { background: U(t).color }), K(o, U(t).title), K(s, `${U(t).hours ?? ""} 小时`);
		}), G(e, n);
	}), N(re), N(S), N(x), N(f);
	var ie = z(f, 2), ae = z(L(ie), 2), oe = L(ae);
	sf(oe, {
		variant: "outline",
		onclick: () => t.open("projects", { create: !0 }),
		children: (e, t) => {
			xe(), G(e, la("新建项目"));
		},
		$$slots: { default: !0 }
	});
	var T = z(oe, 2);
	sf(T, {
		variant: "outline",
		onclick: () => t.open("files", { create: !0 }),
		children: (e, t) => {
			xe(), G(e, la("登记资料"));
		},
		$$slots: { default: !0 }
	}), sf(z(T, 2), {
		variant: "outline",
		onclick: () => t.open("reviews", { create: !0 }),
		children: (e, t) => {
			xe(), G(e, la("发起复盘"));
		},
		$$slots: { default: !0 }
	}), N(ae), N(ie), B(() => {
		w = qa(C, "", w, { background: "conic-gradient(" + l + ")" }), K(ne, s);
	}), G(e, u), Qe();
}
Zi(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-clock.svelte
var Ef = {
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
Ef.node;
var Df = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Of(e, t) {
	let n = /* @__PURE__ */ Do(t, Df);
	Bo(e, ko(() => n, { get icon() {
		return Ef;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var kf = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
kf.node;
var Af = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function jf(e, t) {
	let n = /* @__PURE__ */ Do(t, Af);
	Bo(e, ko(() => n, { get icon() {
		return kf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var Mf = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
Mf.node;
var Nf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Pf(e, t) {
	let n = /* @__PURE__ */ Do(t, Nf);
	Bo(e, ko(() => n, { get icon() {
		return Mf;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Ff = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Ff.node;
var If = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Lf(e, t) {
	let n = /* @__PURE__ */ Do(t, If);
	Bo(e, ko(() => n, { get icon() {
		return Ff;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var Rf = {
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
Rf.node;
var zf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bf(e, t) {
	let n = /* @__PURE__ */ Do(t, zf);
	Bo(e, ko(() => n, { get icon() {
		return Rf;
	} }));
}
// src/Tasks.svelte
var Vf = /* @__PURE__ */ W("<option> </option>"), Hf = /* @__PURE__ */ W("<li class=\"pw-task\" tabindex=\"-1\"><span><strong> </strong><small> </small></span> <select></select></li>"), Uf = /* @__PURE__ */ W("<button type=\"button\" role=\"tab\"> </button>"), Wf = /* @__PURE__ */ W("<li class=\"pw-muted\">暂无任务</li>"), Gf = /* @__PURE__ */ W("<section class=\"pw-card\"><div class=\"pw-card-head\"><h2> </h2><span class=\"pw-muted\"> </span></div> <ul></ul></section>"), Kf = /* @__PURE__ */ W("<div class=\"pw-board\"></div>"), qf = /* @__PURE__ */ W("<span class=\"pw-quadrant-count\"> </span>"), Jf = /* @__PURE__ */ W("<time><!> </time>"), Yf = /* @__PURE__ */ W("<label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <!></button>", 1), Xf = /* @__PURE__ */ W("<button type=\"button\" class=\"pw-matrix-task\" aria-haspopup=\"dialog\"> </button>"), Zf = /* @__PURE__ */ W("<li><!></li>"), Qf = /* @__PURE__ */ W("<li class=\"pw-quadrant-empty\"><!><span>暂无任务</span></li>"), $f = /* @__PURE__ */ W("<button type=\"button\" class=\"pw-quadrant-add\"><!>添加任务</button>"), ep = /* @__PURE__ */ W("<span> </span>"), tp = /* @__PURE__ */ W("<section class=\"pw-quadrant\"><header><div><h2> </h2> <p> </p> <p class=\"pw-quadrant-detail\"> </p></div> <div class=\"pw-quadrant-visual\"><!> <!></div></header> <ul></ul> <footer><!> <button type=\"button\"> </button></footer></section>"), np = /* @__PURE__ */ W("<button type=\"button\"> </button>"), rp = /* @__PURE__ */ W("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <label>截止日期（可选） <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend>移至象限</legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\">关闭</button></div>"), ip = /* @__PURE__ */ W("<div class=\"pw-matrix\"><div class=\"pw-matrix-axis pw-matrix-x\" aria-hidden=\"true\"><strong>紧急程度</strong><span class=\"pw-axis-tag\">不紧急</span><i></i><span class=\"pw-axis-tag pw-axis-urgent\">紧急</span></div> <div class=\"pw-matrix-axis pw-matrix-y\" aria-hidden=\"true\"><span class=\"pw-axis-tag\">高</span><i></i><strong>重要程度</strong><i></i><span class=\"pw-axis-tag\">低</span></div> <div class=\"pw-matrix-grid\"></div></div> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), ap = /* @__PURE__ */ W("<div class=\"pw-board-tabs\" role=\"tablist\" aria-label=\"任务看板视图\"></div> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div>", 1), op = /* @__PURE__ */ W("<li class=\"pw-empty\">没有匹配的任务。</li>"), sp = /* @__PURE__ */ W("<section class=\"pw-card\"><div class=\"pw-card-head\"><h2> </h2> <label class=\"pw-filter\">按状态筛选 <select><option>全部</option><option>待处理</option><!></select></label></div> <ul></ul></section>"), cp = /* @__PURE__ */ W("<p class=\"sr-only\" role=\"status\"> </p> <!>", 1);
function lp(e, t) {
	Ze(t, !0);
	let n = (e, n = f) => {
		var r = Hf(), i = L(r), a = L(i), o = R(a, !0), s = R(z(a));
		N(i);
		var c = z(i, 2);
		Fa(c, 20, () => ff, (e) => e, (e, t) => {
			var n = Vf(), r = R(n, !0), i = {};
			B(() => {
				K(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), G(e, n);
		}), N(c);
		var l;
		Qa(c), N(r), B((e) => {
			q(r, "id", "pw-item-" + n().id), K(o, n().title), K(s, `${e ?? ""}${n().priority === "高" ? " · 重要" : ""}${n().urgent ? " · 紧急" : ""}`), q(c, "aria-label", n().title + "的状态"), l !== (l = n().status) && (c.value = (c.__value = l) ?? "", Za(c, l));
		}, [() => t.projects.find((e) => e.id === n().project)?.name ?? "无关联项目"]), Xi("change", c, ({ currentTarget: e }) => {
			let t = e.value;
			_(e, n(), {
				status: t,
				statusBeforeCompletion: void 0
			}, t);
		}), G(e, r);
	}, r = [{
		id: "status",
		label: "状态看板"
	}, {
		id: "matrix",
		label: "重要·紧急矩阵"
	}], i = [
		{
			id: "plan",
			title: "计划做",
			label: "重要、不紧急",
			detail: "制定计划，持续推进",
			icon: Of,
			priority: "高",
			urgent: !1
		},
		{
			id: "first",
			title: "立即做",
			label: "重要、紧急",
			detail: "优先处理，尽快完成",
			icon: jf,
			priority: "高",
			urgent: !0
		},
		{
			id: "later",
			title: "减少做",
			label: "不重要、不紧急",
			detail: "适当精简，减少投入",
			icon: Pf,
			priority: "普通",
			urgent: !1
		},
		{
			id: "urgent",
			title: "授权做",
			label: "不重要、紧急",
			detail: "可以委派或限时处理",
			icon: ps,
			priority: "普通",
			urgent: !0
		}
	], a = Ao(t, "filter", 15), o = /* @__PURE__ */ Yt(void 0), s = /* @__PURE__ */ Yt("status"), c = new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}), l = on({}), u = /* @__PURE__ */ Yt(void 0), d = /* @__PURE__ */ Yt(void 0), p = /* @__PURE__ */ Yt(void 0), m = /* @__PURE__ */ Yt(""), h = /* @__PURE__ */ ot(() => t.board || !a() ? t.tasks : t.tasks.filter((e) => a() === "pending" ? e.status !== "已完成" : e.status === a()));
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
		t.update(n.id, r), I(m, `${n.title}已移至「${i}」`), await Oi(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button") ?? U(o))?.focus();
	}
	function v(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function y(e, t, n) {
		n.focus({ preventScroll: !0 }), I(d, e, !0), I(p, t, !0), await Oi(), U(u)?.showModal();
	}
	function b(e) {
		if (!U(d) || !U(u)) return;
		let n = document.getElementById("pw-item-" + U(d).id)?.querySelector("button");
		n && (t.tasks.filter((t) => v(t, e)).length >= 3 && (l[e.id] = !0), U(u).close(), _(n, U(d), {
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
	var x = cp(), S = vn(x), C = R(S, !0), w = z(S, 2), te = (e) => {
		var a = ap(), o = vn(a);
		Fa(o, 21, () => r, (e) => e.id, (e, t) => {
			var n = Uf(), r = R(n, !0);
			B(() => {
				q(n, "id", "pw-view-" + U(t).id), q(n, "aria-controls", "pw-panel-" + U(t).id), q(n, "aria-selected", U(s) === U(t).id), q(n, "tabindex", U(s) === U(t).id ? 0 : -1), K(r, U(t).label);
			}), Xi("click", n, () => I(s, U(t).id, !0)), Xi("keydown", n, g), G(e, n);
		}), N(o);
		var f = z(o, 2), _ = L(f), x = (e) => {
			var t = Kf();
			Fa(t, 20, () => ff, (e) => e, (e, t) => {
				let r = /* @__PURE__ */ ot(() => U(h).filter((e) => e.status === t));
				var i = Gf(), a = L(i), o = L(a), s = R(o, !0), c = R(z(o));
				N(a);
				var l = z(a, 2);
				Fa(l, 21, () => U(r), (e) => e.id, (e, t) => {
					n(e, () => U(t));
				}, (e) => {
					G(e, Wf());
				}), N(l), N(i), B(() => {
					K(s, t), K(c, `${U(r).length ?? ""} 项`);
				}), G(e, i);
			}), N(t), G(e, t);
		};
		va(_, (e) => {
			U(s) === "status" && e(x);
		}), N(f);
		var S = z(f, 2), C = L(S), w = (e) => {
			var n = ip(), r = vn(n), a = z(L(r), 4);
			Fa(a, 21, () => i, (e) => e.id, (e, n) => {
				let r = /* @__PURE__ */ ot(() => t.tasks.filter((e) => v(e, U(n))));
				var i = tp(), a = L(i), o = L(a), s = L(o), u = R(s, !0), d = z(s, 2), f = R(d, !0), p = R(z(d, 2), !0);
				N(o);
				var m = z(o, 2), h = L(m), g = (e) => {
					var t = qf(), n = R(t);
					B(() => K(n, `${U(r).length ?? ""} 项`)), G(e, t);
				};
				va(h, (e) => {
					l[U(n).id] && e(g);
				}), Ha(z(h, 2), () => U(n).icon, (e, t) => {
					t(e, {
						class: "pw-quadrant-icon",
						"aria-hidden": "true",
						strokeWidth: 1.5
					});
				}), N(m), N(a);
				var _ = z(a, 2);
				let b;
				Fa(_, 21, () => l[U(n).id] ? U(r) : U(r).slice(-3), (e) => e.id, (e, t) => {
					var r = Zf();
					let i;
					var a = L(r), o = (e) => {
						var r = Yf(), i = vn(r), a = L(i);
						uo(a), N(i);
						var o = z(i, 2), s = L(o), l = R(s, !0), u = z(s, 2), d = (e) => {
							var n = Jf(), r = L(n);
							is(r, {
								size: 14,
								"aria-hidden": "true"
							});
							var i = z(r, 1, !0);
							N(n), B((e) => {
								q(n, "datetime", U(t).dueDate), q(n, "title", U(t).dueDate), K(i, e);
							}, [() => c.format(/* @__PURE__ */ new Date(U(t).dueDate + "T12:00"))]), G(e, n);
						};
						va(u, (e) => {
							U(t).dueDate && e(d);
						}), Bf(z(u, 2), {
							size: 16,
							"aria-hidden": "true"
						}), N(o), B(() => {
							po(a, U(t).status === "已完成"), q(a, "aria-label", (U(t).status === "已完成" ? "取消完成 " : "完成 ") + U(t).title), q(o, "aria-label", "查看任务 " + U(t).title), K(l, U(t).title);
						}), Xi("change", a, () => ee(U(t))), Xi("click", o, ({ currentTarget: e }) => y(U(t), U(n), e)), G(e, r);
					}, s = (e) => {
						var r = Xf(), i = R(r, !0);
						B(() => K(i, U(t).title)), Xi("click", r, ({ currentTarget: e }) => y(U(t), U(n), e)), G(e, r);
					};
					va(a, (e) => {
						l[U(n).id] ? e(o) : e(s, -1);
					}), N(r), B(() => {
						q(r, "id", "pw-item-" + U(t).id), i = Ga(r, 1, "", null, i, { completed: U(t).status === "已完成" });
					}), G(e, r);
				}, (e) => {
					var t = ua(), r = vn(t), i = (e) => {
						var t = Qf();
						Lf(L(t), {
							size: 24,
							"aria-hidden": "true"
						}), xe(), N(t), G(e, t);
					};
					va(r, (e) => {
						l[U(n).id] && e(i);
					}), G(e, t);
				}), N(_);
				var x = z(_, 2), S = L(x), C = (e) => {
					var r = $f();
					Ts(L(r), {
						size: 16,
						"aria-hidden": "true"
					}), xe(), N(r), B(() => q(r, "aria-label", "添加任务到" + U(n).title)), Xi("click", r, ({ currentTarget: e }) => t.createTask(U(n), e)), G(e, r);
				}, w = (e) => {
					var t = ep(), n = R(t);
					B(() => K(n, `${U(r).length ?? ""} 项任务`)), G(e, t);
				};
				va(S, (e) => {
					l[U(n).id] ? e(C) : e(w, -1);
				});
				var te = z(S, 2), ne = R(te, !0);
				N(x), N(i), B((e) => {
					q(i, "data-quadrant", U(n).id), q(i, "aria-labelledby", "pw-quadrant-" + U(n).id), q(s, "id", "pw-quadrant-" + U(n).id), K(u, U(n).title), K(f, U(n).label), K(p, U(n).detail), b = Ga(_, 1, "pw-quadrant-tasks", null, b, { expanded: l[U(n).id] }), q(_, "id", "pw-quadrant-tasks-" + U(n).id), q(te, "aria-label", (l[U(n).id] ? "收起" : "查看全部") + U(n).title + "的任务"), q(te, "aria-expanded", e), q(te, "aria-controls", "pw-quadrant-tasks-" + U(n).id), K(ne, l[U(n).id] ? "收起" : "查看全部");
				}, [() => !!l[U(n).id]]), Xi("click", te, () => l[U(n).id] = !l[U(n).id]), G(e, i);
			}), N(a), N(r);
			var o = z(r, 2), s = L(o), f = (e) => {
				var n = rp(), r = L(n), a = R(r, !0), o = z(r, 2), s = R(o), c = z(o, 2), l = z(L(c));
				uo(l), N(c);
				var f = z(c, 2);
				Fa(z(L(f), 2), 17, () => i, (e) => e.id, (e, t) => {
					var n = ua(), r = vn(n), i = (e) => {
						var n = np(), r = R(n, !0);
						B(() => K(r, U(t).label)), Xi("click", n, () => b(U(t))), G(e, n);
					};
					va(r, (e) => {
						U(t).id !== U(p).id && e(i);
					}), G(e, n);
				}), N(f);
				var h = z(f, 2);
				N(n), B((e) => {
					K(a, U(d).title), K(s, `${e ?? ""} · ${U(d).status ?? ""}`), fo(l, U(d).dueDate ?? "");
				}, [() => t.projects.find((e) => e.id === U(d)?.project)?.name ?? "无关联项目"]), Xi("change", l, ({ currentTarget: e }) => {
					U(d) && (t.update(U(d).id, { dueDate: e.value || void 0 }), I(m, `${U(d).title}的截止日期已更新`));
				}), Xi("click", h, () => U(u)?.close()), G(e, n);
			};
			va(s, (e) => {
				U(d) && U(p) && e(f);
			}), N(o), Co(o, (e) => I(u, e), () => U(u)), G(e, n);
		};
		va(C, (e) => {
			U(s) === "matrix" && e(w);
		}), N(S), B(() => {
			q(f, "hidden", U(s) !== "status"), q(S, "hidden", U(s) !== "matrix");
		}), G(e, a);
	}, ne = (e) => {
		var t = sp(), r = L(t), i = L(r), s = R(i, !0), c = z(i, 2), l = z(L(c)), u = L(l);
		u.value = u.__value = "";
		var d = z(u);
		d.value = d.__value = "pending", Fa(z(d), 16, () => ff, (e) => e, (e, t) => {
			var n = Vf(), r = R(n, !0), i = {};
			B(() => {
				K(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), G(e, n);
		}), N(l), Co(l, (e) => I(o, e), () => U(o)), Qa(l), N(c), N(r);
		var f = z(r, 2);
		Fa(f, 21, () => U(h), (e) => e.id, (e, t) => {
			n(e, () => U(t));
		}, (e) => {
			G(e, op());
		}), N(f), N(t), B(() => K(s, a() === "pending" ? "待处理任务" : "全部任务")), $a(l, a), G(e, t);
	};
	va(w, (e) => {
		t.board ? e(te) : e(ne, -1);
	}), B(() => K(C, U(m))), G(e, x), Qe();
}
Zi([
	"change",
	"click",
	"keydown"
]);
// src/PersonalWorkbench.svelte
var up = /* @__PURE__ */ W("<a><!><span> </span></a>"), dp = /* @__PURE__ */ W("<p> <span>· 示例数据</span></p>"), fp = /* @__PURE__ */ W("<!> ", 1), pp = /* @__PURE__ */ W("<p class=\"pw-feedback\" role=\"status\"> </p>"), mp = /* @__PURE__ */ W("<p role=\"status\" class=\"pw-muted\">浏览器存储不可用，刷新后会恢复演示数据。</p>"), hp = /* @__PURE__ */ W("<li><button><strong> </strong><small> </small></button></li>"), gp = /* @__PURE__ */ W("<li class=\"pw-empty\">没有找到匹配项目。</li>"), _p = /* @__PURE__ */ W("<section class=\"pw-card\"><ul class=\"pw-records\"></ul></section>"), vp = /* @__PURE__ */ W("<section tabindex=\"-1\" class=\"pw-card\"><h2> </h2><p class=\"pw-muted\"> </p><div class=\"pw-card-head\"><span> </span><strong> </strong></div><progress max=\"100\"></progress></section>"), yp = /* @__PURE__ */ W("<div class=\"pw-projects\"></div>"), bp = /* @__PURE__ */ W("<li tabindex=\"-1\"><time> </time><span> </span></li>"), xp = /* @__PURE__ */ W("<li>暂无日程。</li>"), Sp = /* @__PURE__ */ W("<section class=\"pw-card\"><h2>日程时间线</h2><ol class=\"pw-timeline pw-schedule\"></ol></section>"), Cp = /* @__PURE__ */ W("<p> </p>"), wp = /* @__PURE__ */ W("<li tabindex=\"-1\"><strong> </strong><!></li>"), Tp = /* @__PURE__ */ W("<li class=\"pw-empty\"> </li>"), Ep = /* @__PURE__ */ W("<section class=\"pw-card\"><h2> </h2><ul class=\"pw-records\"></ul></section>"), Dp = /* @__PURE__ */ W("<form class=\"pw-card pw-form\"><h2>显示偏好</h2> <label>显示名称<input name=\"displayName\" required=\"\" maxlength=\"24\" pattern=\".*\\S.*\"/></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"compact\"/> 紧凑布局</label> <!></form>"), Op = /* @__PURE__ */ W("<option> </option>"), kp = /* @__PURE__ */ W("<label>关联项目<select name=\"project\"><option>无关联项目</option><!></select></label> <label>重要程度<select name=\"priority\"><option>不重要</option><option>重要</option></select></label> <label>紧急程度<select name=\"urgent\"><option>不紧急</option><option>紧急</option></select></label> <label>截止日期（可选）<input name=\"dueDate\" type=\"date\"/></label>", 1), Ap = /* @__PURE__ */ W("<label>日期<input name=\"date\" type=\"date\" required=\"\"/></label> <label>时间<input name=\"time\" type=\"time\" required=\"\"/></label>", 1), jp = /* @__PURE__ */ W("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label>"), Mp = /* @__PURE__ */ W("<div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><span><!></span>个人工作台</a> <button class=\"pw-menu\" type=\"button\" aria-label=\"工作台菜单\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> 菜单</button> <nav class=\"pw-nav pw-nav-desktop\" aria-label=\"工作台菜单\"><!></nav></aside> <main class=\"pw-main\"><header class=\"pw-top\"><div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索任务、项目和资料\"/></div> <!></header> <div class=\"pw-heading\"><div><h1 tabindex=\"-1\"> </h1><!></div> <!></div> <!> <!> <!></main></div> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\">工作台菜单</h2><button type=\"button\">关闭</button></div> <nav class=\"pw-nav\" aria-label=\"工作台菜单\"><!></nav></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" required=\"\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <div class=\"pw-actions\"><!><!></div></form></dialog>", 1);
function Np(e, t) {
	Ze(t, !0);
	let n = (e) => {
		var t = ua();
		Fa(vn(t), 17, () => r, (e) => e.id, (e, t) => {
			var n = up(), r = L(n);
			Ha(r, () => U(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = R(z(r), !0);
			N(n), B(() => {
				q(n, "href", "#" + U(t).id), q(n, "aria-current", U(f) === U(t).id ? "location" : void 0), K(i, U(t).name);
			}), Xi("click", n, (e) => se(e, U(t).id)), G(e, n);
		}), G(e, t);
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
	let s = "#tasks?status=pending", c = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full" }), l = /* @__PURE__ */ Yt(on(mf())), u = /* @__PURE__ */ ot(() => c.format(/* @__PURE__ */ new Date(U(l) + "T12:00"))), d = on(gf()), f = /* @__PURE__ */ Yt(on(o())), p = /* @__PURE__ */ Yt(on(location.hash === s ? "pending" : "")), m = /* @__PURE__ */ ot(() => d.schedule.filter((e) => e.date === U(l))), h = /* @__PURE__ */ ot(() => r.find((e) => e.id === U(f))), g = /* @__PURE__ */ ot(() => U(f) === "today" || U(f) === "board" ? "tasks" : U(f) in i ? U(f) : null), _ = /* @__PURE__ */ ot(() => U(f) in a ? U(f) : null), v, y, b, ee = /* @__PURE__ */ Yt(!1), x = /* @__PURE__ */ Yt(""), S = /* @__PURE__ */ ot(() => U(x).trim().toLowerCase()), C = /* @__PURE__ */ ot(() => U(S) ? [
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
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(U(S))) : []), w, te = /* @__PURE__ */ Yt("tasks"), ne = /* @__PURE__ */ Yt(""), re = /* @__PURE__ */ Yt(!0);
	or(() => {
		try {
			localStorage.setItem(pf, JSON.stringify(d));
		} catch {
			I(re, !1);
		}
	}), or(() => {
		let e = window.setInterval(ie, 6e4);
		return () => window.clearInterval(e);
	});
	function ie() {
		I(l, mf(), !0);
	}
	function ae() {
		y.open && !b.getClientRects().length && (y.close(), v.focus());
	}
	function oe() {
		I(f, o(), !0), I(p, location.hash === s ? "pending" : "", !0), y.open && y.close(), I(x, ""), I(ne, "");
	}
	async function T(e, { create: t = !1, itemId: n, pending: r = !1 } = {}) {
		let i = r ? s : "#" + e;
		i !== location.hash && (e !== "today" || location.hash) && history.pushState(null, "", i), oe(), await Oi(), ((n ? document.getElementById(`pw-item-${n}`) : null) ?? v).focus(), t && U(g) && await ce(U(g));
	}
	function se(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), T(t));
	}
	async function ce(e, t) {
		I(te, e, !0), await Oi();
		let n = w.querySelector("form");
		n?.reset(), n && t && (n.querySelector("select[name=priority]").value = t.priority, n.querySelector("select[name=urgent]").value = t.urgent ? "yes" : "no");
		let r = n?.querySelector("input[name=date]");
		r && (r.value = mf()), w.showModal();
	}
	function le(e) {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = String(t.get("title") ?? "").trim(), r = String(t.get("detail") ?? "").trim();
		if (!n) return;
		let i = crypto.randomUUID();
		U(te) === "tasks" ? d.tasks.push({
			id: i,
			title: n,
			project: String(t.get("project") ?? ""),
			status: "待办",
			priority: t.get("priority") === "高" ? "高" : "普通",
			urgent: t.get("urgent") === "yes",
			dueDate: String(t.get("dueDate") ?? "") || void 0
		}) : U(te) === "projects" ? d.projects.push({
			id: i,
			name: n,
			detail: r
		}) : U(te) === "schedule" ? (d.schedule.push({
			id: i,
			date: String(t.get("date")),
			time: String(t.get("time")),
			title: n
		}), d.schedule.sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time))) : d[U(te)].push({
			id: i,
			title: n,
			detail: r
		}), w.close(), I(ne, "已保存：" + n);
	}
	function E(e, t) {
		let n = d.tasks.find((t) => t.id === e);
		n && Object.assign(n, t);
	}
	var ue = Mp();
	Yi("popstate", ln, oe), Yi("hashchange", ln, oe), Yi("focus", ln, ie), Yi("resize", ln, ae);
	var de = vn(ue);
	let fe;
	var pe = L(de), D = L(pe), O = L(D);
	Uo(L(O), {
		size: 19,
		"aria-hidden": "true"
	}), N(O), xe(), N(D);
	var k = z(D, 2);
	Ss(L(k), {
		size: 20,
		"aria-hidden": "true"
	}), xe(), N(k), Co(k, (e) => b = e, () => b);
	var me = z(k, 2);
	n(L(me)), N(me), N(pe);
	var A = z(pe, 2), he = L(A), ge = L(he), _e = L(ge);
	ys(_e, {
		size: 17,
		"aria-hidden": "true"
	});
	var j = z(_e);
	uo(j), N(ge), df(z(ge, 2), {}), N(he);
	var ve = z(he, 2), M = L(ve), ye = L(M), be = R(ye, !0);
	Co(ye, (e) => v = e, () => v);
	var Se = z(ye), Ce = (e) => {
		var t = dp(), n = L(t);
		xe(), N(t), B(() => K(n, `${d.name ?? ""} · ${U(u) ?? ""} `)), G(e, t);
	};
	va(Se, (e) => {
		U(f) === "today" && !U(S) && e(Ce);
	}), N(M);
	var we = z(M, 2), Te = (e) => {
		sf(e, {
			variant: "outline",
			onclick: () => I(x, ""),
			children: (e, t) => {
				xe(), G(e, la("返回当前面板"));
			},
			$$slots: { default: !0 }
		});
	}, Ee = (e) => {
		sf(e, {
			onclick: () => {
				U(g) && ce(U(g));
			},
			children: (e, t) => {
				var n = fp(), r = vn(n);
				Ts(r, {
					size: 16,
					"aria-hidden": "true"
				});
				var a = z(r, 1, !0);
				B(() => K(a, i[U(g)])), G(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	va(we, (e) => {
		U(S) ? e(Te) : U(g) && e(Ee, 1);
	}), N(ve);
	var De = z(ve, 2), Oe = (e) => {
		var t = pp(), n = R(t, !0);
		B(() => K(n, U(ne))), G(e, t);
	};
	va(De, (e) => {
		U(ne) && e(Oe);
	});
	var ke = z(De, 2), Ae = (e) => {
		G(e, mp());
	};
	va(ke, (e) => {
		U(re) || e(Ae);
	});
	var je = z(ke, 2), Me = (e) => {
		var t = _p(), n = L(t);
		Fa(n, 21, () => U(C), (e) => e.panel + e.id, (e, t) => {
			var n = hp(), i = L(n), a = L(i), o = R(a, !0), s = R(z(a));
			N(i), N(n), B((e) => {
				K(o, U(t).label), K(s, `${e ?? ""} · ${U(t).detail ?? ""}`);
			}, [() => r.find((e) => e.id === U(t).panel)?.name]), Xi("click", i, () => T(U(t).panel, { itemId: U(t).id })), G(e, n);
		}, (e) => {
			G(e, gp());
		}), N(n), N(t), G(e, t);
	}, Ne = (e) => {
		Tf(e, {
			get data() {
				return d;
			},
			get today() {
				return U(m);
			},
			open: T
		});
	}, Pe = (e) => {
		{
			let t = /* @__PURE__ */ ot(() => U(f) === "board");
			lp(e, {
				get tasks() {
					return d.tasks;
				},
				get projects() {
					return d.projects;
				},
				get board() {
					return U(t);
				},
				update: E,
				createTask: (e, t) => {
					t.focus({ preventScroll: !0 }), ce("tasks", e);
				},
				get filter() {
					return U(p);
				},
				set filter(e) {
					I(p, e, !0);
				}
			});
		}
	}, Fe = (e) => {
		var t = yp();
		Fa(t, 21, () => d.projects, (e) => e.id, (e, t) => {
			let n = /* @__PURE__ */ ot(() => _f(d.tasks, U(t).id));
			var r = vp(), i = L(r), a = R(i, !0), o = z(i), s = R(o, !0), c = z(o), l = L(c), u = R(l), f = R(z(l));
			N(c);
			var p = z(c);
			N(r), B(() => {
				q(r, "id", "pw-item-" + U(t).id), K(a, U(t).name), K(s, U(t).detail), K(u, `${U(n).complete ?? ""} / ${U(n).total ?? ""} 项任务`), K(f, `${U(n).percent ?? ""}%`), fo(p, U(n).percent), q(p, "aria-label", U(t).name);
			}), G(e, r);
		}), N(t), G(e, t);
	}, Ie = (e) => {
		var t = Sp(), n = z(L(t));
		Fa(n, 21, () => d.schedule, (e) => e.id, (e, t) => {
			var n = bp(), r = L(n), i = R(r), a = R(z(r), !0);
			N(n), B(() => {
				q(n, "id", "pw-item-" + U(t).id), q(r, "datetime", U(t).date + "T" + U(t).time), K(i, `${U(t).date ?? ""} ${U(t).time ?? ""}`), K(a, U(t).title);
			}), G(e, n);
		}, (e) => {
			G(e, xp());
		}), N(n), N(t), G(e, t);
	}, Le = (e) => {
		var t = Ep(), n = L(t), r = R(n, !0), i = z(n);
		Fa(i, 21, () => d[U(_)], (e) => e.id, (e, t) => {
			var n = wp(), r = L(n), i = R(r, !0), a = z(r), o = (e) => {
				var n = Cp(), r = R(n, !0);
				B(() => K(r, U(t).detail)), G(e, n);
			};
			va(a, (e) => {
				U(t).detail && e(o);
			}), N(n), B(() => {
				q(n, "id", "pw-item-" + U(t).id), K(i, U(t).title);
			}), G(e, n);
		}, (e) => {
			var t = Tp(), n = R(t, !0);
			B(() => K(n, a[U(_)].empty)), G(e, t);
		}), N(i), N(t), B(() => K(r, a[U(_)].heading)), G(e, t);
	}, Re = (e) => {
		var t = Dp(), n = z(L(t), 2), r = z(L(n));
		uo(r), N(n);
		var i = z(n, 2), a = L(i);
		uo(a), xe(), N(i), sf(z(i, 2), {
			type: "submit",
			children: (e, t) => {
				xe(), G(e, la("保存设置"));
			},
			$$slots: { default: !0 }
		}), N(t), B(() => {
			fo(r, d.name), po(a, d.compact);
		}), Yi("submit", t, (e) => {
			e.preventDefault();
			let t = new FormData(e.currentTarget);
			d.name = String(t.get("displayName")).trim(), d.compact = t.has("compact"), I(ne, "设置已保存");
		}), G(e, t);
	};
	va(je, (e) => {
		U(S) ? e(Me) : U(f) === "today" ? e(Ne, 1) : U(f) === "tasks" || U(f) === "board" ? e(Pe, 2) : U(f) === "projects" ? e(Fe, 3) : U(f) === "schedule" ? e(Ie, 4) : U(_) ? e(Le, 5) : e(Re, -1);
	}), N(A), N(de);
	var ze = z(de, 2), Be = L(ze), Ve = z(L(Be));
	N(Be);
	var He = z(Be, 2);
	n(L(He)), N(He), N(ze), Co(ze, (e) => y = e, () => y);
	var Ue = z(ze, 2), We = L(Ue), Ge = L(We), Ke = R(Ge, !0), qe = z(Ge, 2), Je = L(qe, !0);
	xe(), N(qe);
	var Ye = z(qe, 2), Xe = (e) => {
		var t = kp(), n = vn(t), r = z(L(n)), i = L(r);
		i.value = i.__value = "", Fa(z(i), 17, () => d.projects, (e) => e.id, (e, t) => {
			var n = Op(), r = R(n, !0), i = {};
			B(() => {
				K(r, U(t).name), i !== (i = U(t).id) && (n.value = (n.__value = i) ?? "");
			}), G(e, n);
		}), N(r), N(n);
		var a = z(n, 2), o = z(L(a)), s = L(o);
		s.value = s.__value = "普通";
		var c = z(s);
		c.value = c.__value = "高", N(o), N(a);
		var l = z(a, 2), u = z(L(l)), f = L(u);
		f.value = f.__value = "no";
		var p = z(f);
		p.value = p.__value = "yes", N(u), N(l), xe(2), G(e, t);
	}, $e = (e) => {
		var t = Ap();
		xe(2), G(e, t);
	}, et = (e) => {
		var t = jp(), n = L(t, !0);
		xe(), N(t), B(() => K(n, U(te) === "projects" ? "项目说明" : a[U(te)].detail)), G(e, t);
	};
	va(Ye, (e) => {
		U(te) === "tasks" ? e(Xe) : U(te) === "schedule" ? e($e, 1) : e(et, -1);
	});
	var tt = z(Ye, 2), nt = L(tt);
	sf(nt, {
		variant: "outline",
		onclick: () => w.close(),
		children: (e, t) => {
			xe(), G(e, la("取消"));
		},
		$$slots: { default: !0 }
	}), sf(z(nt), {
		type: "submit",
		children: (e, t) => {
			xe(), G(e, la("保存"));
		},
		$$slots: { default: !0 }
	}), N(tt), N(We), N(Ue), Co(Ue, (e) => w = e, () => w), B(() => {
		fe = Ga(de, 1, "pw-shell", null, fe, { compact: d.compact }), q(k, "aria-expanded", U(ee)), K(be, U(S) ? "搜索结果" : U(h).name), K(Ke, i[U(te)]), K(Je, U(te) === "people" ? "姓名" : "名称");
	}), Xi("click", D, (e) => se(e, "today")), Xi("click", k, () => {
		y.showModal(), I(ee, !0);
	}), yo(j, () => U(x), (e) => I(x, e)), Yi("close", ze, () => I(ee, !1)), Xi("click", Ve, () => y.close()), Yi("submit", We, le), G(e, ue), Qe();
}
Zi(["click"]);
// src/main.ts
var Pp = document.querySelector("#personal-workbench");
Pp && (Pp.replaceChildren(), pa(Np, { target: Pp }));
