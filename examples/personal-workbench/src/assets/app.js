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
var v = 1 << 24, y = 1024, b = 2048, x = 4096, S = 8192, C = 16384, w = 32768, T = 1 << 25, E = 65536, ee = 1 << 19, te = 1 << 20, ne = 1 << 25, re = 1 << 21, D = 1 << 22, O = 1 << 23, ie = 1 << 26, ae = Symbol("$state"), oe = Symbol("component"), k = Symbol("legacy props"), se = Symbol("attributes"), ce = Symbol("class"), le = Symbol("style"), ue = Symbol("text"), A = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var de = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), fe = {}, pe = Symbol("uninitialized"), j = "http://www.w3.org/2000/svg";
function me() {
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
var M = !1;
function ve(e) {
	M = e;
}
var ye;
function be(e) {
	if (e === null) throw he(), fe;
	return ye = e;
}
function xe() {
	return be(/* @__PURE__ */ Cn(ye));
}
function N(e) {
	if (M) {
		if (/* @__PURE__ */ Cn(ye) !== null) throw he(), fe;
		ye = e;
	}
}
function Se(e = 1) {
	if (M) {
		for (var t = e, n = ye; t--;) n = /* @__PURE__ */ Cn(n);
		ye = n;
	}
}
function Ce(e = !0) {
	for (var t = 0, n = ye;;) {
		if (Nn(n) === 8) {
			var r = Un(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ Cn(n);
		e && Bn(n), n = i;
	}
}
function we(e) {
	if (!e || Nn(e) !== 8) throw he(), fe;
	return Un(e) ?? "";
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
	He = [], m(e);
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
var Ke = ~(b | x | y);
function qe(e, t) {
	e.f = e.f & Ke | t;
}
function Je(e) {
	e.f & 512 || e.edges === null ? qe(e, y) : qe(e, x);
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
		r: qr,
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
		for (var r of n) pr(r);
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
	var t = 2 | b;
	return qr !== null && (qr.f |= ee), {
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
		v: pe,
		wv: 0,
		parent: qr,
		ac: null
	};
}
var ct = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function P(e) {
	let t = /* @__PURE__ */ st(e);
	return Xr(t), t;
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
		for (var n = 0; n < t.length; n += 1) Tr(t[n]);
	}
}
function dt(e) {
	var t = qr, n = e.parent;
	if (!Br && n !== null && e.v !== pe && n.f & 24576) return me(), Je(e), e.v;
	Jr(n);
	try {
		return ut(e), wi(e);
	} finally {
		Jr(t);
	}
}
function ft(e) {
	var t = e;
	if (vi(t)) {
		var n = Et?.records, r = n?.get(t);
		r !== void 0 && hi(r.deps, r.dv) ? (n.delete(t), ji(t, r)) : dt(t);
	}
}
function pt(e) {
	var t = Tt, n = t.get(e);
	if (n !== void 0 || si !== null && !(e.f & 512) && (n = di(e), n !== void 0)) return n;
	var r = ci, i = Et, a = wt.get(e), o = a ?? e, s = a === void 0 ? (e.f & ie) !== 0 : a.assigned, c = i.get_record(e);
	return s && !gi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && hi(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && hi(e.deps, e.dv) ? n = e : (dt(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : si !== null && fi(e, n, r), n;
}
function mt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Ii(t), Cr(t));
}
function ht(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Li(t);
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
			for (let e of i) e.f & 1024 || a.schedule(e, x);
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
		e.f ^= y;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= y : i & 4 ? t.push(r) : vi(r) && Li(r);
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
			r !== 0 && (this.#y(n, n.dv === null ? x : r), qe(n, y));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Kt(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === pe && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & O) !== 0,
			assigned: (e.f & ie) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Br ? Ct(e) : a !== void 0 && (bt?.reverted_values.set(e, a), bt?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : pi(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & D) !== 0
		};
		this.current.set(e, s), Bt && (Vt ??= /* @__PURE__ */ new Set()).add(e), wt?.set(e, s), n && li(), Tt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && qt(e, s), n || (Nt = null, Pt = 0, this.mark(e, b, i), Nt = null, hr && Xt.size > 0 && Zt === 0 && an());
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
		Ui(() => {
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
		return (this.#i ??= h()).promise;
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
				if (i || s !== qr) {
					var l = (c & b) === 0;
					if (hr && c & 131072) this.is_fork || (l && qe(s, t), Xt.add(s));
					else if (c & 2) {
						l && qe(s, t);
						var u = s;
						Tt?.delete(u), this.mark(u, x, n);
					} else if (l) {
						var d = s;
						c & 16 && Ht !== null && (qe(d, t), Ht.add(d)), n === null ? this.schedule(d, t) : (qe(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Dt = e, Et !== null && Et !== this && e !== Wr) this.#y(e, e.f & 2097152 ? t : x);
		else {
			if (yt !== this && Wr === null) {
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
		e.f & 2048 || qe(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && xi(i) && !xi(r);
				if (e && !n && (ji(r, i), r.f & 4194304)) for (let e = gt; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(ct);
				Ni(r);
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
		or(e, Dt);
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
		if (!(i.f & 24576) && !vt?.is_skipped(i) && !Wt(i) && vi(i)) {
			Ht = /* @__PURE__ */ new Set();
			var a = ni;
			if (Li(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Dr(i), Ht?.size > 0) {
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
							n.f & 24576 || vt?.is_skipped(n) || Li(n);
						}
					}
				} finally {
					Ut = s, Ht?.clear(), bt = o;
				}
			}
			if (ni !== a && vt !== null && Vt !== null) for (let e of Vt) {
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
	li(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | O : e.f & ~O, e.f & 2 && (e.f |= ie, Je(e));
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
		qe(e, y);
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
function F(e, t) {
	let n = Qt(e, t);
	return Xr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function $t(e, t = !1, n = !0) {
	let r = Qt(e);
	return t || (r.equals = De), Be && n && Ze !== null && Ze.l !== null && (Ze.l.s ??= []).push(r), r;
}
function en(e) {
	Wr !== null && (!Gr || Wr.f & 131072) && rt() && Wr.f & 4325394 && (Yr === null || !Yr.has(e)) && Re();
}
function I(e, t, n = !1) {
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
		(e.f & 67110914) == 2050 && dt(e), a.capture(e, t, r, !1, n), rt() && qr !== null && qr.f & 1024 && !(qr.f & 96) && (ei === null ? ti([e]) : ei.push(e));
	} else Br && Ct(e);
	return t;
}
function an() {
	Jt(on);
}
function on() {
	for (let e of Xt) {
		e.f & 1024 && qe(e, x);
		let t;
		try {
			t = vi(e);
		} catch {
			t = !0;
		}
		t && Li(e);
	}
	Xt.clear();
}
function sn(e, t = 1) {
	var n = V(e), r = t === 1 ? n++ : n--;
	return nn(e, n), r;
}
function cn(e) {
	tn(e, e.v + 1);
}
function ln(e) {
	return (wt?.get(e) ?? e).v;
}
function un(e) {
	return ((Br && e.wv <= Vr ? bt?.reverted_values.get(e) : void 0) ?? wt?.get(e) ?? e).v;
}
function dn(t) {
	if (typeof t != "object" || !t || ae in t || oe in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ F(0), u = null, d = ii, f = (e) => {
		if (ii === d) return e();
		var t = Wr, n = ii;
		Kr(null), ai(d);
		var r = e();
		return Kr(t), ai(n), r;
	};
	i && r.set("length", /* @__PURE__ */ F(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : pe, n = /* @__PURE__ */ F(e, u);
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
				var e = /* @__PURE__ */ F(n.value, u);
				return r.set(t, e), e;
			}) : tn(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			en(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (tn(n, pe), cn(o)), !0;
		},
		get(e, n, i) {
			if (n === ae) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ F(dn(s ? e[n] : pe), u)), r.set(n, o)), o !== void 0) {
				var c = V(o);
				return c === pe ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = V(i);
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
			if (t === ae) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (qr !== null || Wr !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ F(i ? dn(e[t]) : pe, u)), r.set(t, n)), V(n) !== pe) : i;
		},
		set(e, t, n, s) {
			en(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < ln(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && tn(d, pe);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), tn(c, dn(n)), r.set(t, c));
			else {
				l = ln(c) !== pe;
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
			V(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || un(t) !== pe;
			});
			for (var [n, i] of r) un(i) !== pe && !(n in e) && t.push(n);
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
var mn, hn, gn = Pe, _n = Pe;
function vn() {
	if (mn === void 0) {
		mn = window, hn = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		gn = a(t, "firstChild").get, _n = a(t, "nextSibling").get, u(e) && (e[ce] = void 0, e[se] = null, e[le] = void 0, e.__e = void 0), u(n) && (n[ue] = void 0);
	}
}
function yn(e) {
	return document.createTextNode(e);
}
function bn() {
	return document.createTextNode("");
}
function xn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function Sn(e) {
	return gn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function Cn(e) {
	return _n.call(e);
}
function L(e, t) {
	if (!M) return /* @__PURE__ */ Sn(e);
	var n = /* @__PURE__ */ Sn(ye);
	if (n === null) n = Ln(ye, bn());
	else if (t && Nn(n) !== 3) {
		var r = bn();
		return Rn(n, r), be(r), r;
	}
	return t && jn(n), be(n), n;
}
function wn(e, t = !1) {
	if (!M) {
		var n = /* @__PURE__ */ Sn(e);
		return Mn(n) && Un(n) === "" ? /* @__PURE__ */ Cn(n) : n;
	}
	if (t) {
		if (Nn(ye) !== 3) {
			var r = bn();
			return ye && Rn(ye, r), be(r), r;
		}
		jn(ye);
	}
	return ye;
}
function R(e, t = !1) {
	if (!M) return /* @__PURE__ */ Sn(e);
	var n = L(e, t);
	return N(e), n;
}
function z(e, t = 1, n = !1) {
	let r = M ? ye : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ Cn(r);
	if (!M) return r;
	if (n) {
		if (Nn(r) !== 3) {
			var a = bn();
			return r === null ? i && zn(i, a) : Rn(r, a), be(a), a;
		}
		jn(r);
	}
	return be(r), r;
}
function Tn(e) {
	e.textContent = "";
}
function En() {
	return Ut !== null && (qr.f & w) !== 0;
}
function Dn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function On() {
	return document.createDocumentFragment();
}
function kn(e = "") {
	return document.createComment(e);
}
function An(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function jn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Nn(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Mn(e) {
	return e instanceof Comment;
}
function Nn(e) {
	if (e != null) return e.nodeType;
}
function Pn(e) {
	return e.nodeName;
}
function Fn(e) {
	return e.lastChild;
}
function In(e) {
	return e.parentNode;
}
function Ln(e, t) {
	return e.appendChild(t);
}
function Rn(e, t) {
	e.before(t);
}
function zn(e, t) {
	e.after(t);
}
function Bn(e) {
	e.remove();
}
function Vn(e, t) {
	return e.removeChild(t);
}
function Hn(e, t) {
	e.nodeValue = t;
}
function Un(e) {
	return e.nodeValue;
}
function Wn(e, t) {
	e.value = t ?? "";
}
function Gn(e, t) {
	e.checked = t;
}
function Kn(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function qn(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function Jn(e, t) {
	return e.getAttribute(t);
}
function Yn(e, t) {
	e.removeAttribute(t);
}
function Xn(e, t) {
	return e.hasAttribute(t);
}
function Zn(e, t) {
	e.innerHTML = t;
}
function Qn(e, t) {
	return document.importNode(e, t);
}
function $n(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function er(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function tr(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function nr(e, t) {
	e.style.removeProperty(t);
}
function rr(e, t) {
	e.style.cssText = t;
}
function ir(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/error-handling.js
function ar(e) {
	var t = qr;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	or(e, t);
}
function or(e, t) {
	if (e === fe) throw e;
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
function sr(e) {
	qr === null && (Wr === null && Me(e), je()), Br && Ae(e);
}
function cr(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function lr(e, t) {
	var n = qr;
	n !== null && n.f & 8192 && (e |= S);
	var r = {
		ctx: Ze,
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
		r: it
	}, i = r;
	if (e & 4) At === null ? Lt.ensure().schedule(r, b) : At.push(r);
	else if (t !== null) {
		try {
			Li(r);
		} catch (e) {
			throw Tr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= E));
	}
	if (i !== null && (i.parent = n, n !== null && cr(i, n), Wr !== null && Wr.f & 2 && !(e & 64))) {
		var a = Wr;
		(a.effects ??= []).push(i);
	}
	return r;
}
function ur() {
	return Wr !== null && !Gr;
}
function dr(e) {
	let t = lr(8, null);
	return qe(t, y), t.teardown = e, t;
}
function fr(e) {
	sr("$effect");
	var t = qr.f;
	if (!Wr && t & 32 && Ze !== null && !Ze.i) {
		var n = Ze;
		(n.e ??= []).push(e);
	} else return pr(e);
}
function pr(e) {
	return lr(4 | te, e);
}
function mr(e) {
	return sr("$effect.pre"), lr(8 | te, e);
}
var hr = !1;
function gr(e) {
	Lt.ensure();
	let t = lr(64 | ee, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Or(t, () => {
			Tr(t), n(void 0);
		}) : (Tr(t), n(void 0));
	});
}
function _r(e) {
	return lr(4, e);
}
function vr(e, t = 0) {
	return lr(8 | t, e);
}
function B(e, t = [], n = [], r = []) {
	at(r, t, n, (t) => {
		lr(8, () => {
			e(...t.map(V));
		});
	});
}
function yr(e, t = 0) {
	return lr(16 | t, e);
}
function br(e, t = 0) {
	return lr(v | t, e);
}
function xr(e) {
	return lr(32 | ee, e);
}
function Sr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Br, r = Vr, i = bt, a = Wr;
		Hr(!0), Kr(null);
		try {
			t.call(null);
		} catch (t) {
			or(t, e.parent);
		} finally {
			Hr(n, r), xt(i), Kr(a);
		}
	}
}
function Cr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		var r = n.next;
		n.f & 64 ? n.parent = null : Tr(n, t), n = r;
	}
}
function wr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || Tr(t), t = n;
	}
}
function Tr(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Er(e.nodes.start, e.nodes.end), n = !0), e.f |= T, Cr(e, t && !n), Ii(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		Sr(e);
	} finally {}
	e.f ^= T, e.f |= C;
	var i = e.parent;
	i !== null && i.first !== null && Dr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Er(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ Cn(e);
		Bn(e), e = n;
	}
}
function Dr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Or(e, t, n = !0) {
	var r = [];
	e.f |= 256, kr(e, r, !0);
	var i = () => {
		n && Tr(e), t && t();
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
function kr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= S;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				kr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Ar(e) {
	e.f &= -257, jr(e, !0);
}
function jr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= S, e.f & 1024 || Lt.ensure().schedule(e, x);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			jr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Mr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ Cn(n);
			Ln(t, n), n = i;
		}
	} finally {}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/legacy.js
var Nr = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/misc.js
function Pr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, We(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Fr(e) {
	M && /* @__PURE__ */ Sn(e) !== null && Tn(e);
}
var Ir = !1;
function Lr() {
	Ir || (Ir = !0, $n(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[A]?.();
		});
	}, { capture: !0 }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Rr(e) {
	var t = Wr, n = qr;
	Kr(null), Jr(null);
	try {
		return e();
	} finally {
		Kr(t), Jr(n);
	}
}
function zr(e, t, n, r = n) {
	e.addEventListener(t, () => Rr(n));
	let i = e[A];
	e[A] = i ? () => {
		i(), r(!0);
	} : () => r(!0), Lr();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/runtime.js
var Br = !1, Vr = 0;
function Hr(e, t = ni) {
	Br = e, Vr = t;
}
var Ur = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, Wr = null, Gr = !1;
function Kr(e) {
	Wr = e;
}
var qr = null;
function Jr(e) {
	qr = e;
}
var Yr = null;
function Xr(e) {
	Wr !== null && (Wr.f & 2097152 || Wr.f & 2) && (Yr ??= /* @__PURE__ */ new Set()).add(e);
}
var Zr = null, Qr = 0, $r = null, ei = null;
function ti(e) {
	ei = e;
}
var ni = 1, ri = 0, ii = ri;
function ai(e) {
	ii = e;
}
var oi = 0, si = null, ci = 0;
function li() {
	oi !== 0 && (si?.clear(), ci++);
}
function ui() {
	oi = 0, si = null;
}
function di(e) {
	if (si !== null) {
		var t = si.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function fi(e, t, n) {
	si !== null && n === ci && si.set(e, {
		entry: t,
		wv: t.wv
	});
}
function pi(e = !1) {
	return e || li(), ++ni;
}
function mi(e) {
	return wt === null ? (ft(e), e.wv) : e.f & 2 ? pt(e).wv : (wt.get(e) ?? e).wv;
}
function hi(e, t) {
	if (e !== null) {
		oi !== 0 && wt !== null && (oi += t.length, oi > 1e5 && (si ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (mi(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function gi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (wt === null ? ft(i) : a = pt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (gi(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (mi(i) > t) return !0;
	}
	return !1;
}
function _i(e) {
	return !!(e.f & 4194320) && Et?.get_record(e) || e;
}
function vi(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (gi(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = _i(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (wt === null) {
			var a = oi !== 0, o = ci;
			if (a && (oi += i.length, oi > 1e5 && (si ??= /* @__PURE__ */ new Map(), !(t & 512) && si.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (ft(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === ci && si?.set(e, null);
		} else if (!hi(r, i)) return !0;
	}
	return t & 512 && qe(e, y), !1;
}
function yi(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Yr !== null && Yr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), yi(o, t, n);
		} else t === a && vt.schedule(t, n === void 0 ? b : x);
	}
}
var bi = null;
function xi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function Si(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (wt === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ci(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : Et !== null && Et === vt;
}
function wi(e) {
	var t = Zr, n = Qr, r = $r, i = ei, a = Wr, o = Yr, s = Ze, c = Gr, l = ii, u = e.f;
	Zr = null, Qr = 0, $r = null, ei = null, Wr = u & 96 ? null : e, Yr = null, Qe(e.ctx), Gr = !1, ii = ++ri;
	var d = bi;
	bi = null;
	try {
		e.f |= re;
		var f = (0, e.fn)();
		if (e.f |= w, Ti(e, u, f, !1), rt() && ei !== null && !Gr && (Zr !== null || Qr > 0) && !(e.f & 6146)) for (var p = 0; p < ei.length; p++) yi(ei[p], e);
		if (a !== null && a !== e) {
			if (ri++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = ri;
			if (t !== null) for (let e of t) e.rv = ri;
			ei !== null && (i === null ? i = ei : i.push(...ei));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = ar(t);
		} finally {
			Ti(e, u, m, m === t);
		}
		return m;
	} finally {
		bi?.signal, e.f ^= re, Zr = t, Qr = n, $r = r, ei = i, Wr = a, Yr = o, Qe(s), Gr = c, ii = l, bi = d;
	}
}
function Ti(e, t, n, r) {
	var i = e.deps, a = Qr + (Zr === null ? 0 : Zr.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Br) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Qr ? i[c] : Zr[c - Qr];
				s = Math.max(s, Hi(l));
			}
			Ur = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & ie) !== 0
			};
		} else if (t & 2 && wt === null && gt !== null && gt.next !== null && Oi(e, t), Zr === null && wt === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && Ei(e, n, r);
		} else Di(e, t, a, n, r);
	}
}
function Ei(e, t, n) {
	var r = e.f & ~ie;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = pi(!0), r = n ? r | O : r & ~O), e.f = r, Je(e);
}
function Di(e, t, r, i, a) {
	var o = Ci(t);
	if (wt !== null && t & 2) {
		var s = wt.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Zr !== null || Qr !== c?.length) && (l = Qr === 0 ? Zr : c.slice(0, Qr).concat(Zr ?? []));
	for (var u = !o && wt === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = ki(f), wt !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && wt !== null && t & 2 && Oi(e, t);
	var p = o || Mi(e), m = ur() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (Zr !== null) {
			e.edges = h = h.slice();
			for (f of Zr) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Qr; d < h.length; d++) Fi(e, h[d]);
		if (m && Zr !== null) for (f of Zr) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = gt; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Fi(e, f);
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
			wv: Ai(e, y, i, a),
			ac: bi
		} : {
			deps: l,
			dv: u,
			ac: bi
		});
	} else e.deps = l, e.dv = u, t & 2 && (Ei(e, i, a), Et?.records?.delete(e));
}
function Oi(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && vt !== null && vt.is_fork && !i.signal.aborted, o = gt; o !== null; o = o.next) o !== Et && !o.records?.has(e) && (i === null || a || Si(vt, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & O) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function ki(e) {
	if (wt === null) return e.wv;
	if (e.f & 2) {
		var t = Tt.get(e);
		return t === void 0 ? $r?.get(e) ?? -1 : t.wv;
	}
	return (wt.get(e) ?? e).wv;
}
function Ai(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return pi(!0);
}
function ji(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | O : n.f & ~O) & ~ie, Je(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function Mi(e) {
	for (var t = gt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Ni(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || Mi(e))) {
		for (var i of t) r !== null && n.call(r, i) || Fi(e, i);
		e.edges = r;
	}
}
function Pi(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Fi(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Zr === null || !n.call(Zr, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, Tt?.delete(s)), s.v !== pe && Je(s), mt(s), Ii(s);
	}
}
function Ii(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Fi(e, t[n]);
}
function Li(e) {
	var t = e.f;
	if (!(t & 16384)) {
		qe(e, y);
		var n = qr;
		qr = e;
		try {
			t & 16777232 ? wr(e) : Cr(e), Sr(e);
			var r = wi(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = ni;
		} finally {
			qr = n;
		}
	}
}
async function Ri() {
	await Promise.resolve(), Rt();
}
function V(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	Nr?.add(e);
	var a = null;
	if (Wr !== null && !Gr && !(qr !== null && qr.f & 16384) && (Yr === null || !Yr.has(e))) {
		i = r && !(e.f & 512) && !!(Wr.f & 512);
		var o = Wr.deps;
		if (Wr.f & 2097152) e.rv < ri && (e.rv = ri, Zr === null && o !== null && o[Qr] === e ? Qr++ : Zr === null ? Zr = [e] : Zr.push(e));
		else {
			a = Wr;
			var s = Wr.edges;
			s !== null && n.call(s, e) || (Wr.edges = s === null ? [e] : [...s, e]), Pi(e, Wr);
		}
	}
	if (Br) {
		var c = Vi(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & w) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && oi === 0) {
			oi = 1;
			try {
				wt === null ? ft(u) : l = pt(u);
			} finally {
				ui();
			}
		} else wt === null ? ft(u) : l = pt(u);
		if (l !== void 0 && !(u.f & 512) && Wr !== null && !Gr && Wr.f & 2097152) {
			var f = ($r ??= /* @__PURE__ */ new Map()).get(u);
			$r.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (ht(u), Bi(u));
	} else wt !== null && (l = wt.get(e));
	if (a !== null && zi(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function zi(e, t, r) {
	var i = _i(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Bi(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Pi(t, e), t.f & 2 && !(t.f & 512) && (ht(t), Bi(t));
}
function Vi(e) {
	var t = e.wv > Vr ? void 0 : bt?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (bt ?? St()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? wt?.get(n), o = a === void 0 ? (n.f & ie) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & O) !== 0,
		assigned: (n.f & ie) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Hi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (dt(n), i = Ur, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Hi(e) {
	return (Vi(e) ?? wt?.get(e) ?? e).wv;
}
function Ui(e) {
	var t = Gr;
	try {
		return Gr = !0, e();
	} finally {
		Gr = t;
	}
}
function Wi(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (ae in e) Gi(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && ae in n && Gi(n);
		}
	}
}
function Gi(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			Gi(e[n], t);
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
function Ki(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var qi = [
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
function Ji(e) {
	return qi.includes(e);
}
var Yi = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Xi = {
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
function Zi(e) {
	return e = e.toLowerCase(), Xi[e] ?? e;
}
[...Yi];
var Qi = ["touchstart", "touchmove"];
function $i(e) {
	return Qi.includes(e);
}
var ea = [
	"textarea",
	"script",
	"style",
	"title"
];
function ta(e) {
	return ea.includes(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/events.js
var na = Symbol("events"), ra = Symbol("propagation stopped at"), ia = /* @__PURE__ */ new Set(), aa = /* @__PURE__ */ new Set();
function oa(e, t, n, r = {}) {
	var i = it != null;
	function a(...e) {
		if (i) return Rr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || pa.call(t, a), r.capture || a[ra] !== t) return Rr(() => n?.call(this, a));
	}
	return $n(t, e, a, r), a;
}
function sa(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = oa(e, t, n, a);
	it == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && dr(() => {
		er(t, e, o, a);
	});
}
function H(e, t, n) {
	(t[na] ??= {})[e] = n;
}
function ca(e) {
	for (var t = 0; t < e.length; t++) ia.add(e[t]);
	for (var n of aa) n(e);
}
var la = /* @__PURE__ */ new Map();
function ua(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = $i(i);
				for (let t of [e, document]) {
					var o = la.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), la.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, pa, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(ia)), aa.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = la.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, pa), i.delete(r), i.size === 0 && la.delete(t)) : i.set(r, a);
		}
		aa.delete(n);
	};
}
var da = null, fa = !1;
function pa(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[ra] === t)) {
		n || delete e[ra];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		da = e, fa || (fa = !0, setTimeout(() => {
			fa = !1, da = null;
		}));
		var c = 0, l = da === e && e[na];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[na] = t;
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
			var f = Wr, p = qr;
			Kr(null), Jr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[na]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[ra] = t);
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
				s = null, e[na] = t, delete e.currentTarget, Kr(f), Jr(p);
			}
		}
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/reconciler.js
var ma = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ha(e) {
	return ma?.createHTML(e) ?? e;
}
function ga(e) {
	var t = Dn("template");
	return Zn(t, ha(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function _a(e, t) {
	var n = qr;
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
		if (M) return _a(ye, null), ye;
		r === void 0 && (r = ga(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Sn(r)));
		var t = Qn(r, !0);
		return n ? _a(/* @__PURE__ */ Sn(t), Fn(t)) : _a(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function va(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (M) return _a(ye, null), ye;
		if (!o) {
			var e = /* @__PURE__ */ Sn(ga(a));
			if (i) for (o = On(); /* @__PURE__ */ Sn(e);) Ln(o, /* @__PURE__ */ Sn(e));
			else o = /* @__PURE__ */ Sn(e);
		}
		var t = Qn(o, !0);
		return i ? _a(/* @__PURE__ */ Sn(t), Fn(t)) : _a(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ya(e, t) {
	return /* @__PURE__ */ va(e, t, "svg");
}
function ba(e = "") {
	if (!M) {
		var t = yn(e + "");
		return _a(t, t), t;
	}
	var n = ye;
	return Nn(n) === 3 ? jn(n) : (Rn(n, n = bn()), be(n)), _a(n, n), n;
}
function xa() {
	if (M) return _a(ye, null), ye;
	var e = On(), t = kn(""), n = xn();
	return Ln(e, t), Ln(e, n), _a(t, n), e;
}
function W(e, t) {
	if (M) {
		var n = qr;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = ye), xe();
	} else e !== null && Rn(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var Sa = E | ee, Ca = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = M ? ye : null;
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
			var t = qr;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = qr.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = yr(() => {
			if (M) {
				let e = we(this.#t);
				if (xe(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, Sa), M && (this.#e = ye);
	}
	#u() {
		var e = M;
		try {
			this.#a = xr(() => this.#r(this.#e));
		} catch (t) {
			e && ve(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		We(r), t && (this.#s = xr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? _e() : (t = !0, n && ze(), this.#s !== null && Or(this.#s, () => {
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
					or(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (C | T)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = xr(() => {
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
		var t = qr, n = Wr, r = Ze;
		Jr(this.#i), Kr(this.#i), Qe(this.#i.ctx);
		try {
			return Lt.ensure(), e();
		} finally {
			Jr(t), Kr(n), Qe(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && Or(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Rn(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	queue_effects(e) {
		for (let t of this.#l) qe(t, b), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function G(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ue] ??= Un(e)) && (e[ue] = n, Hn(e, `${n}`));
}
function wa(e, t) {
	return Ta(e, t);
}
function Ta(e, t) {
	return Ea(e, t);
}
function Ea(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = gr(() => {
		var o = n ?? Ln(t, xn());
		new Ca(o, { pending: () => {} }, (t) => {
			et({});
			var n = Ze;
			if (a && (n.c = a), i && (r.$$events = i), M && _a(t, null), l = e(t, r) || nt(), M && (qr.nodes.end = ye, ye === null || Nn(ye) !== 8 || Un(ye) !== "]")) throw he(), fe;
			tt();
		}, s);
		var u = c ? null : ua(t);
		return () => {
			if (u?.(), o !== n) {
				var e = In(o);
				e && Vn(e, o);
			}
		};
	});
	return Da.set(l, u), l;
}
var Da = /* @__PURE__ */ new WeakMap();
function Oa(e, t) {
	let n = Da.get(e);
	return n ? (Da.delete(e), n(t)) : Promise.resolve();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var ka = class {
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
			if (n) Ar(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Ar(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Bn(Fn(r.fragment)), Rn(this.anchor, r.fragment), n = r.effect, n.f &= ~ne);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = On();
						Mr(r, t), Ln(t, xn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else Tr(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), Or(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (Tr(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = vt, r = En();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = On(), a = xn();
				Ln(i, a);
				var o = xr(() => t(a));
				o.f |= ne, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, xr(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else M && (this.anchor = ye), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function K(e, t, n = !1) {
	var r;
	M && (r = ye, xe());
	var i = new ka(e), a = n ? E : 0;
	function o(e, t) {
		if (M) {
			var n = we(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Ce();
				be(a), i.anchor = a, ve(!1), i.ensure(e, t), ve(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	yr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/key.js
var Aa = Symbol("NaN");
function ja(e, t, n) {
	M && xe();
	var r = new ka(e), i = !rt();
	yr(() => {
		var e = t();
		e !== e && (e = Aa), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Ma(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Ma(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Na() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Ma(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/attributes.js
function Pa(e) {
	return typeof e == "object" ? Na(e) : e ?? "";
}
var Fa = [..." 	\n\r\f\xA0\v﻿"];
function Ia(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Fa.includes(r[o - 1])) && (s === r.length || Fa.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function La(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Ra(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function za(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Ra)), i && c.push(...Object.keys(i).map(Ra));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Ra(e.substring(l, u).trim());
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
		return r && (n += La(r)), i && (n += La(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Ba(e, t) {
	return t;
}
function Va(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Or(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Ua(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = In(l);
			Tn(u), Ln(u, l), e.items.clear();
		}
		Ua(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function Ha(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Ua(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Ha(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ne, Mr(a, On()), a !== e.effect.last && (Qa(e, a.prev, a.next), Qa(e, e.effect.last, a), Qa(e, a, null))) : Tr(t[i], n);
	}
}
function Wa(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Ga = /* @__PURE__ */ new WeakMap(), Ka = {};
function qa() {
	var e = Ga.get(it ?? Ka);
	if (e) return e;
	var t = xn();
	return Ga.set(it ?? Ka, t), t;
}
function q(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = M ? be(/* @__PURE__ */ Sn(u)) : Ln(u, xn());
	}
	M && xe();
	var d = null, f = /* @__PURE__ */ lt(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = V(f);
				v.fallback = d, Ya(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= ne, Za(d, null, c)) : Ar(d) : Or(d, () => {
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
				e ??= Ha(v), !e.has(t) && !Wa(v, t) && Tr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: yr(() => {
			var e = V(f), t = e.length;
			let r = !1;
			M && we(c) === "[!" != (t === 0) && (c = Ce(), be(c), ve(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = vt, v = En(), y = 0; y < t; y += 1) {
				M && Nn(ye) === 8 && Un(ye) === "]" && (c = ye, r = !0, ve(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && rn(S.v, b), S.i && rn(S.i, y), v && _.unskip_effect(S.e)) : (S = Xa(l, m ? c : qa(), b, x, y, o, n, i), m || (S.e.f |= ne, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = xr(() => s(c)) : (d = xr(() => s(qa())), d.f |= ne, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && ke("", "", ""), M && t > 0 && be(Ce()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && ve(!0), V(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, M && (c = ye);
}
function Ja(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ya(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Ja(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Ar(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= ne, _ === l) Za(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Qa(e, d, _), Qa(e, _, y), Za(_, y, n), d = _, p = [], m = [], l = Ja(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) Za(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Qa(e, S.prev, C.next), Qa(e, d, S), Qa(e, C, b), l = b, d = C, --v, p = [], m = [];
				} else u.delete(_), Za(_, l, n), Qa(e, _.prev, _.next), Qa(e, _, d === null ? e.effect.first : d.next), Qa(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Ja(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Ja(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Ua(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var w = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && w.push(l), l = Ja(l.next);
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
			Va(e, w, E);
		}
	}
	o && We(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Xa(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Qt(n) : /* @__PURE__ */ $t(n, !1, !1) : null, l = o & 2 ? Qt(i) : null;
	return {
		v: c,
		i: l,
		e: xr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Za(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ Cn(r);
		if (Rn(a, r), r === i) return;
		r = o;
	}
}
function Qa(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function $a(e, t, ...n) {
	var r = new ka(e);
	yr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, E);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function eo(e, t, n) {
	var r;
	M && (r = ye, xe());
	var i = new ka(e);
	yr(() => {
		var e = t() ?? null;
		if (M && we(r) === "[" != (e !== null)) {
			var a = Ce();
			be(a), i.anchor = a, ve(!1), i.ensure(e, e && ((t) => n(t, e))), ve(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, E);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function to(e, t, n, r, i, a) {
	let o = M;
	M && xe();
	var s = null;
	M && Nn(ye) === 1 && (s = ye, xe());
	var c = M ? ye : e, l = new ka(c, !1);
	yr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? j : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = M;
				if (s = M ? s : Dn(e, a), _a(s, s), r) {
					var i = null;
					M && ta(e) && Ln(s, i = kn(""));
					var o = M ? /* @__PURE__ */ Sn(s) : Ln(s, xn());
					M && (o === null ? ve(!1) : be(o)), r(s, o), i && Vn(s, i);
				}
				qr.nodes.end = s, n || Rn(t, s);
			}
			M && be(t);
		}), () => {};
	}, E), dr(() => {}), o && (ve(!0), be(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function no(e, t) {
	var n = void 0, r;
	br(() => {
		n !== (n = t()) && (r &&= (Tr(r), null), n && (r = xr(() => {
			_r(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function ro(e, t, n, r, i, a) {
	var o = e[ce];
	if (M || o !== n || o === void 0) {
		var s = Ia(n, r, a);
		M && s === Jn(e, "class") || (s == null ? Yn(e, "class") : t ? e.className = s : An(e, "class", s)), e[ce] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && ir(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function io(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? nr(e, i) : tr(e, i, a, r));
	}
}
function ao(e, t, n, r) {
	var i = e[le];
	if (M || i !== t) {
		var a = za(t, r);
		M && a === Jn(e, "style") || (a == null ? Yn(e, "style") : rr(e, a)), e[le] = t;
	} else r && (Array.isArray(r) ? (io(e, n?.[0], r[0]), io(e, n?.[1], r[1], "important")) : io(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function oo(e, t) {
	t ? Xn(e, "selected") || An(e, "selected", "") : Yn(e, "selected");
}
function so(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, co(e, !n || "__value" in e));
}
function co(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = po(c);
			oo(c, i ? a.includes(l) : pn(l, r));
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
function lo(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return ge();
		for (var i of t.options) i.selected = n.includes(po(i));
	} else {
		for (i of t.options) if (pn(po(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function uo(e) {
	var t = new MutationObserver((t) => {
		t.every(mo) || ("__defaultValue" in e && co(e, !1), "__value" in e && lo(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), dr(() => {
		t.disconnect();
	});
}
function fo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	zr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), po);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && po(o);
		}
		n(a), e.__value = a, vt !== null && r.add(vt);
	}), _r(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(Et))) {
			if (lo(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = po(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function po(e) {
	return "__value" in e ? e.__value : e.value;
}
function mo(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var ho = Symbol("class"), go = Symbol("style"), _o = Symbol("is custom element"), vo = Symbol("is html"), yo = de ? "link" : "LINK", bo = de ? "input" : "INPUT", xo = de ? "option" : "OPTION", So = de ? "select" : "SELECT";
function Co(e) {
	if (M) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Xn(e, "value")) {
					var n = e.value;
					J(e, "value", null), e.value = n;
				}
				if (Xn(e, "checked")) {
					var r = e.checked;
					J(e, "checked", null), e.checked = r;
				}
			}
		};
		e[A] = n, We(n), Lr();
	}
}
function wo(e, t) {
	var n = Oo(e);
	n.value === (n.value = t ?? void 0) || it == null && typeof t == "string" && e.value === t || Wn(e, t);
}
function To(e, t) {
	var n = Oo(e);
	n.checked !== (n.checked = t ?? void 0) && Gn(e, t);
}
function J(e, t, n, r) {
	var i = Oo(e);
	if (!(M && (i[t] = Jn(e, t), t === "src" || t === "srcset" || t === "href" && Pn(e) === yo))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Yn(e, t) : typeof n != "string" && Ao(e).has(t) ? e[t] = n : (!M || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && An(e, t, n));
	}
}
function Eo(e, t, n, r, i = !1, a = !1) {
	M && i && Pn(e) === bo && ("defaultValue" in n || "defaultChecked" in n || Co(e));
	var o = Oo(e), s = o[_o], c = !o[vo];
	let l = M && s;
	l && ve(!1);
	var u = t || {}, d = Pn(e) === xo, f = Pn(e) === So;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Pa(n.class) : (r || n[ho]) && (n.class = null), n[go] && (n.style ??= null);
		var m = Ao(e);
		if (it == null && Pn(e) === bo && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, J(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") ro(e, it == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[ho], n[ho]), u[i] = l, u[ho] = n[ho];
			else if (i === "style") ao(e, l, t?.[go], n[go]), u[i] = l, u[go] = n[go];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Xn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = it == null && Ji(r);
							if (Ki(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								er(e, r, u[n], t), u[n] = null;
							}
							if (v) H(r, e, l), ca([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = oa(r, e, a, t);
							}
						} else if (i === "style") J(e, i, l);
						else if (i === "autofocus") it == null ? Pr(e, !!l) : l ? An(e, i, l) : Yn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || it != null || typeof l != "string" || e.value !== l) && Wn(e, l);
						else if (i === "selected" && d) oo(e, l);
						else {
							var y = i;
							c || (y = Zi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && it == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Yn(n, y), Kn(n, e), Wn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Yn(n, y), qn(n, e), Gn(n, r ? e : !1);
									}
								} else Yn(e, i), y === "value" && (e.__value = null);
							} else b && it != null ? (y === "defaultValue" ? Kn(e, l) : qn(e, l), y in o && (o[y] = pe)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = pe)) : (it != null || typeof l != "function") && J(e, y, l, a);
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
function Do(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	at(i, n, r, (n) => {
		var r = void 0, i = {}, c = Pn(e) === So, l = !1;
		if (br(() => {
			var u = t(...n.map(V)), d = Eo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && so(f, u.defaultValue), "value" in u && lo(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Tr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Tr(i[t]), i[t] = xr(() => no(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			_r(() => {
				var e = r;
				"defaultValue" in e && so(u, e.defaultValue), lo(u, e.value, !0), uo(u);
			});
		}
		l = !0;
	});
}
function Oo(e) {
	return e[se] ??= {
		[_o]: Pn(e).includes("-"),
		[vo]: it == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var ko = /* @__PURE__ */ new Map();
function Ao(e) {
	var t = Jn(e, "is"), n = t || Pn(e), r = ko.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || ko.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/customizable-select.js
var jo = null;
function Mo() {
	if (jo === null) {
		var e = Dn("select");
		e.innerHTML = ha("<option><span>t</span></option>"), jo = e.firstChild?.firstChild?.nodeType === 1;
	}
	return jo;
}
function No(e, t) {
	var n = M;
	Mo() || (ve(!1), e.textContent = "", e.append(kn("")));
	try {
		t();
	} finally {
		n && (M ? N(e) : (ve(!0), be(e)));
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Po(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	zr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = Io(e) ? Lo(a) : a, n(a), vt !== null && r.add(vt), await Ri(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (M && e.defaultValue !== e.value || Ui(t) == null && e.value) && (n(Io(e) ? Lo(e.value) : e.value), vt !== null && r.add(vt)), vr(() => {
		var n = t();
		e === document.activeElement && r.has(Et) || Io(e) && n === Lo(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function Fo(e, t, n = t) {
	zr(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (M && e.defaultChecked !== e.checked || Ui(t) == null) && n(e.checked), vr(() => {
		e.checked = !!t();
	});
}
function Io(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function Lo(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Ro(e, t) {
	return e === t || e?.[ae] === t;
}
function zo(e = nt(), t, n, r) {
	var i = Ze.r, a = qr;
	return _r(() => {
		var o, s;
		return vr(() => {
			o = s, s = r?.() || [], Ui(() => {
				Ro(n(...s), e) || (t(e, ...s), o && Ro(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Ro(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/legacy/lifecycle.js
function Bo(e = !1) {
	let t = Ze, n = t.l.u;
	if (!n) return;
	let r = () => Wi(t.s);
	if (e) {
		let e = 0, n = {}, i = /* @__PURE__ */ st(() => {
			let r = !1, i = t.s;
			for (let e in i) i[e] !== n[e] && (n[e] = i[e], r = !0);
			return r && e++, e;
		});
		r = () => V(i);
	}
	n.b.length && mr(() => {
		Vo(t, r), m(n.b);
	}), fr(() => {
		let e = Ui(() => n.m.map(p));
		return () => {
			for (let t of e) typeof t == "function" && t();
		};
	}), n.a.length && fr(() => {
		Vo(t, r), m(n.a);
	});
}
function Vo(e, t) {
	if (e.l.s) for (let t of e.l.s) V(t);
	t();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/utils.js
function Ho(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = Ui(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/store/shared/index.js
var Uo = [];
function Wo(e, t) {
	return { subscribe: Go(e, t).subscribe };
}
function Go(e, t = f) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (Ee(e, t) && (e = t, n)) {
			let t = !Uo.length;
			for (let t of r) t[1](), Uo.push(t, e);
			if (t) {
				for (let e = 0; e < Uo.length; e += 2) Uo[e][0](Uo[e + 1]);
				Uo.length = 0;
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
function Ko(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return Wo(n, (e, n) => {
		let o = !1, s = [], c = 0, l = f, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : f;
		}, d = i.map((e, t) => Ho(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			m(d), l(), o = !1;
		};
	});
}
function qo(e) {
	let t;
	return Ho(e, (e) => t = e)(), t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var Jo = !1, Yo = Symbol("unmounted");
function Xo(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ $t(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(Yo in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = Ho(e, (e) => {
				i ? r.source.v = e : I(r.source, e);
			}), i = !1;
		}
	}
	return e && Yo in n ? qo(e) : V(r.source);
}
function Zo() {
	let e = {};
	function t() {
		dr(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, Yo, {
				enumerable: !1,
				value: !0
			});
		});
	}
	return [e, t];
}
function Qo(e) {
	var t = Jo;
	try {
		return Jo = !1, [e(), Jo];
	} finally {
		Jo = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var $o = {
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
function Y(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, $o);
}
var es = {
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
function ts(...e) {
	return new Proxy({ props: e }, es);
}
function ns(e, t, n, r) {
	var i = !Be || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ st(r), V(u)) : (l && (l = !1, c = s ? Ui(r) : r), c);
	let f;
	if (o) {
		var p = ae in e || k in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = Qo(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Fe(t), f(m)));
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
	o && V(y);
	var b = qr;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? V(y) : i && o ? dn(e) : e;
			return I(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Br && v || b.f & 16384 ? y.v : V(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
vn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var rs = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, is = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function as(e) {
	return e != null;
}
function os(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? rs.width, a = e.size ?? e.height ?? rs.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? is(...c) : is("lucide", ...s, ...c), u = t.strokeWidth ?? rs["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? rs.width) / Number(t.size ?? t.width ?? rs.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(rs).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && as(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && as(t.width) && { [r("width")]: t.width },
			..."height" in t && as(t.height) && { [r("height")]: t.height },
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
var ss = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, cs = Symbol("lucide-context"), ls = () => $e(cs), us = /* @__PURE__ */ new Set([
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
]), ds = /* @__PURE__ */ ya("<svg><!><!></svg>");
function fs(e, t) {
	et(t, !0);
	let n = ls() ?? {}, r = ns(t, "color", 19, () => n.color ?? "currentColor"), i = ns(t, "size", 19, () => n.size ?? 24), a = ns(t, "width", 19, i), o = ns(t, "height", 19, i), s = ns(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = ns(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = ns(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = ns(t, "iconNode", 19, () => []), d = ns(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ Y(t, us), m = /* @__PURE__ */ P(() => !!t.children || ss(p)), h = /* @__PURE__ */ P(() => os(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: is("lucide-icon", n.class),
		hasA11yProp: V(m),
		attributes: p
	})), v = /* @__PURE__ */ P(() => _(V(h), 3)), y = /* @__PURE__ */ P(() => V(v)[1]), b = /* @__PURE__ */ P(() => g(V(v)[2], () => [], !0)), x = /* @__PURE__ */ P(() => ({
		...V(y),
		class: [...V(y).class.split(" "), t.class]
	}));
	var S = ds();
	Do(S, () => ({ ...V(x) }));
	var C = L(S);
	q(C, 17, () => V(b), Ba, (e, t) => {
		var n = /* @__PURE__ */ P(() => _(V(t), 2));
		let r = () => V(n)[0], i = () => V(n)[1];
		var a = xa();
		to(wn(a), r, !0, (e, t) => {
			Do(e, () => ({ ...i() }));
		}), W(e, a);
	}), $a(z(C), () => t.children ?? f), N(S), W(e, S), tt();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye.svelte
var ps = {
	name: "eye",
	size: 24,
	node: [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
ps.node;
var ms = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hs(e, t) {
	let n = /* @__PURE__ */ Y(t, ms);
	fs(e, ts(() => n, { get icon() {
		return ps;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/eye-off.svelte
var gs = {
	name: "eye-off",
	size: 24,
	node: [
		["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
		["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
		["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
		["path", { d: "m2 2 20 20" }]
	]
};
gs.node;
var _s = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function vs(e, t) {
	let n = /* @__PURE__ */ Y(t, _s);
	fs(e, ts(() => n, { get icon() {
		return gs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lock.svelte
var ys = {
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
ys.node;
var bs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function xs(e, t) {
	let n = /* @__PURE__ */ Y(t, bs);
	fs(e, ts(() => n, { get icon() {
		return ys;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/user-round.svelte
var Ss = {
	name: "user-round",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "8",
		r: "5"
	}], ["path", { d: "M20 21a8 8 0 0 0-16 0" }]],
	aliases: ["user-2"]
};
Ss.node;
var Cs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ws(e, t) {
	let n = /* @__PURE__ */ Y(t, Cs);
	fs(e, ts(() => n, { get icon() {
		return Ss;
	} }));
}
// src/locale.ts
var Ts = "portico.personal-workbench.language";
function Es() {
	try {
		return localStorage.getItem(Ts) === "en" ? "en" : "zh-CN";
	} catch {
		return "zh-CN";
	}
}
var Ds = Go(Es()), Os = { subscribe: Ds.subscribe }, ks = Ko(Os, (e) => (t, n) => e === "en" ? n : t);
function As(e) {
	Ds.set(e);
	try {
		localStorage.setItem(Ts, e);
	} catch {}
}
var js = {
	待办: ["待办", "To do"],
	进行中: ["进行中", "In progress"],
	待验收: ["待验收", "In review"],
	已完成: ["已完成", "Completed"],
	高: ["高", "High"],
	普通: ["普通", "Normal"]
};
function Ms(e, t) {
	let n = js[t];
	return n ? e(...n) : t;
}
var Ns = {
	技术: "Technology",
	项目: "Project",
	学习: "Learning",
	工作: "Work",
	其他: "Other"
}, Ps = Object.keys(Ns);
function Fs(e, t) {
	return e(t, Object.hasOwn(Ns, t) ? Ns[t] : t);
}
// src/AuthBrand.svelte
var Is = (e, t = f, n = f, r = f) => {
	var i = Ls();
	B(() => J(i, "transform", `translate(${t() ?? ""} ${n() ?? ""}) scale(${r() ?? ""})`)), W(e, i);
}, Ls = /* @__PURE__ */ ya("<g><ellipse cy=\"4\" rx=\"15\" ry=\"4\" fill=\"var(--auth-art-shadow)\" opacity=\".35\"></ellipse><path d=\"M-2 4v-22h4V4z\" fill=\"var(--auth-art-mid)\"></path><path d=\"M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z\" fill=\"url(#auth-tree)\"></path></g>"), Rs = /* @__PURE__ */ ya("<path d=\"M29 307 109 281 184 310 105 347Z\" fill=\"var(--auth-art-shadow)\" opacity=\".27\"></path><path d=\"m25 307 86-32 74 27-79 38Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m25 307 81 33v11l-81-32Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m106 340 79-38v12l-79 37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m40 293 69-27 64 23-68 32Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m40 293 65 28v11l-65-27Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m105 321 68-32v12l-68 31Z\" fill=\"var(--auth-art-floor)\"></path><ellipse cx=\"105\" cy=\"298\" rx=\"35\" ry=\"7\" fill=\"var(--auth-art-shadow)\" opacity=\".34\"></ellipse><path d=\"M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z\" fill=\"url(#auth-body)\"></path><path d=\"M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z\" fill=\"url(#auth-body)\"></path><path d=\"M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z\" fill=\"url(#auth-belly)\"></path><path d=\"M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z\" fill=\"url(#auth-body)\"></path><path d=\"M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z\" fill=\"url(#auth-body)\"></path><ellipse cx=\"92\" cy=\"234\" rx=\"17\" ry=\"18\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 92 234)\"></ellipse><ellipse cx=\"117\" cy=\"225\" rx=\"15\" ry=\"17\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 117 225)\"></ellipse><circle cx=\"96\" cy=\"235\" r=\"8\" fill=\"var(--auth-ink)\"></circle><circle cx=\"120\" cy=\"226\" r=\"7\" fill=\"var(--auth-ink)\"></circle><circle cx=\"98\" cy=\"232\" r=\"2.5\" fill=\"var(--auth-art-white)\"></circle><circle cx=\"122\" cy=\"224\" r=\"2.4\" fill=\"var(--auth-art-white)\"></circle><path d=\"M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z\" fill=\"var(--avatar-beak)\"></path><path d=\"M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z\" fill=\"var(--avatar-beak)\"></path><path d=\"m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z\" fill=\"var(--auth-art-mid)\" opacity=\".57\"></path>", 1), zs = /* @__PURE__ */ ya("<path d=\"m15 294 91-31 86 27-89 42Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m15 294 88 38v9l-88-37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m103 332 89-42v9l-89 42Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m86 288 24-10 24 9-23 11Z\" fill=\"var(--auth-art-mid)\"></path><path d=\"m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m104 273 9-4v20l-9 4Z\" fill=\"var(--auth-art-mid)\"></path><g transform=\"matrix(1 -.34 0 1 49 203)\"><rect x=\"-9\" y=\"4\" width=\"106\" height=\"85\" rx=\"8\" fill=\"var(--auth-art-mid)\"></rect><rect width=\"106\" height=\"85\" rx=\"8\" fill=\"url(#auth-plinth)\"></rect><path d=\"M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z\" fill=\"var(--auth-art-white)\"></path><path d=\"M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17\" stroke=\"var(--auth-art-highlight)\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><g fill=\"var(--auth-art-highlight)\"><circle cx=\"21\" cy=\"28\" r=\"4\"></circle><circle cx=\"21\" cy=\"45\" r=\"4\"></circle><circle cx=\"21\" cy=\"62\" r=\"4\"></circle><circle cx=\"91\" cy=\"8\" r=\"2\"></circle><circle cx=\"97\" cy=\"8\" r=\"2\"></circle></g><path d=\"M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z\" fill=\"var(--auth-art-mid)\"></path></g><ellipse cx=\"65\" cy=\"196\" rx=\"12\" ry=\"13\" fill=\"url(#auth-body)\" transform=\"rotate(20 65 196)\"></ellipse><path d=\"m60 196 4 4 6-8\" stroke=\"var(--auth-art-white)\" fill=\"none\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), Bs = /* @__PURE__ */ U("<div class=\"auth-brand\"><div class=\"auth-brand-top\"><svg class=\"auth-owl-logo\" viewBox=\"0 0 40 38\" aria-hidden=\"true\"><path d=\"m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z\" fill=\"var(--auth-logo-fill)\"></path><path d=\"M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z\" fill=\"var(--auth-art-white)\"></path><circle cx=\"13\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><circle cx=\"27\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><path d=\"m16 25 4-3 4 3-4 6Z\" fill=\"var(--avatar-beak)\"></path></svg> <p class=\"auth-wordmark\">AutoOwl</p> <p> </p></div> <svg class=\"auth-scene\" viewBox=\"0 0 196 458\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"auth-tree\" x2=\".9\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-mid)\"></stop></linearGradient><linearGradient id=\"auth-plinth\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient><linearGradient id=\"auth-body\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-deep)\"></stop></linearGradient><linearGradient id=\"auth-belly\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient></defs><path d=\"M0 250q59-14 100 5t96-19v222H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".23\"></path><path d=\"M0 344q47 4 104 25t92 16v73H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".43\"></path><path d=\"M0 417q37-8 88-28t108-14v83H0Z\" fill=\"var(--auth-art-white)\" opacity=\".55\"></path><path d=\"M55 458q54-51 141-63v63Z\" fill=\"var(--auth-art-highlight)\" opacity=\".28\"></path><!><!><!><!><!><path d=\"m157 343 8-4 8 3-8 5Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z\" fill=\"var(--auth-art-mid)\" opacity=\".65\"></path></svg></div>");
function Vs(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = ns(t, "register", 3, !1);
	var o = Bs(), s = L(o), c = R(z(L(s), 4), !0);
	N(s);
	var l = z(s, 2), u = z(L(l), 5), d = (e) => {
		var t = Rs();
		Se(21), W(e, t);
	}, f = (e) => {
		var t = zs();
		Se(8), W(e, t);
	};
	K(u, (e) => {
		a() ? e(d) : e(f, -1);
	});
	var p = z(u);
	Is(p, () => 30, () => 397, () => .9);
	var m = z(p);
	Is(m, () => 64, () => 394, () => .49);
	var h = z(m);
	Is(h, () => a() ? 39 : 24, () => a() ? 300 : 284, () => .48), Is(z(h), () => a() ? 170 : 179, () => a() ? 294 : 270, () => .58), Se(2), N(l), N(o), B((e) => G(c, e), [() => n()(a() ? "开启高效的工作之旅" : "让工作更高效 · 让管理更智能", a() ? "Start your productive journey" : "Work smarter · Manage better")]), W(e, o), tt(), i();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
Ve();
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var Hs = {
	name: "chevron-down",
	size: 24,
	node: [["path", { d: "m6 9 6 6 6-6" }]]
};
Hs.node;
var Us = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ws(e, t) {
	let n = /* @__PURE__ */ Y(t, Us);
	fs(e, ts(() => n, { get icon() {
		return Hs;
	} }));
}
// src/lib/components/ui/NativeSelect.svelte
var Gs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value",
	"children"
]), Ks = /* @__PURE__ */ U("<span class=\"pw-select\"><select><!></select> <!></span>");
function qs(e, t) {
	et(t, !0);
	let n = ns(t, "value", 15), r = /* @__PURE__ */ Y(t, Gs);
	var i = Ks(), a = L(i);
	Do(a, () => ({ ...r })), No(a, () => {
		var e = L(a), n = xa();
		$a(wn(n), () => t.children ?? f), W(e, n);
	}), Ws(z(a, 2), { "aria-hidden": "true" }), N(i), fo(a, n), W(e, i), tt();
}
// src/LanguageSwitch.svelte
var Js = /* @__PURE__ */ U("<option lang=\"zh-CN\">简体中文</option> <option lang=\"en\">English</option>", 1);
function Ys(e, t) {
	et(t, !1);
	let n = () => Xo(ks, "$t", i), r = () => Xo(Os, "$language", i), [i, a] = Zo();
	Bo();
	{
		let t = /* @__PURE__ */ lt(() => n()("界面语言", "Interface language"));
		qs(e, {
			get "aria-label"() {
				return V(t);
			},
			get value() {
				return r();
			},
			onchange: ({ currentTarget: e }) => As(e.value === "en" ? "en" : "zh-CN"),
			children: (e, t) => {
				var n = Js(), r = wn(n);
				r.value = r.__value = "zh-CN";
				var i = z(r, 2);
				i.value = i.__value = "en", W(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	tt(), a();
}
// src/api.ts
async function Xs(e, t = {}) {
	let n = await fetch(e, {
		credentials: "same-origin",
		...t,
		headers: {
			...t.body ? { "Content-Type": "application/json" } : {},
			...t.headers ?? {}
		}
	});
	if (!n.ok) throw new ec(n.status, e);
	if (n.status === 204) return;
	let r = await n.json();
	return r && Object.hasOwn(r, "data") ? r.data : r;
}
var Zs = (e) => ({
	method: "POST",
	body: JSON.stringify(e)
}), Qs = (e) => ({
	method: "PATCH",
	body: JSON.stringify(e)
}), $s = {
	me: () => Xs("/api/auth/me"),
	login: (e) => Xs("/api/auth/login", Zs(e)),
	register: (e) => Xs("/api/auth/register", Zs(e)),
	logout: () => Xs("/api/auth/logout", Zs({})),
	workspace: () => Xs("/api/workspace"),
	importWorkspace: (e) => Xs("/api/workspace/import", Zs(e)),
	settings: () => Xs("/api/settings"),
	saveSettings: (e) => Xs("/api/settings", {
		method: "PUT",
		body: JSON.stringify(e)
	}),
	createTask: (e) => Xs("/api/tasks", Zs(e)),
	updateTask: (e, t) => Xs(`/api/tasks/${encodeURIComponent(e)}`, Qs(t)),
	acknowledgeReminder: (e, t, n) => Xs(`/api/tasks/${encodeURIComponent(e)}/reminder-ack`, {
		method: "PUT",
		body: JSON.stringify({
			version: t,
			at: n
		})
	}),
	batchStatus: (e, t) => Xs("/api/tasks/batch-status", Qs({
		ids: e,
		status: t
	})),
	createProject: (e) => Xs("/api/projects", Zs(e)),
	createAppointment: (e) => Xs("/api/appointments", Zs(e)),
	createEntry: (e) => Xs("/api/entries", Zs(e)),
	updateEntry: (e, t) => Xs(`/api/entries/${encodeURIComponent(e)}`, Qs(t)),
	deleteEntry: (e) => Xs(`/api/entries/${encodeURIComponent(e)}`, { method: "DELETE" }),
	attachment: (e) => `/api/entries/${encodeURIComponent(e)}/attachment`,
	message: (e) => Xs("/api/messages", Zs({ text: e })),
	like: (e, t) => Xs(`/api/messages/${encodeURIComponent(e)}/like`, {
		method: "PUT",
		body: JSON.stringify({ liked: t })
	})
}, ec = class extends Error {
	status;
	path;
	constructor(e, t) {
		super(`HTTP ${e}`), this.status = e, this.path = t;
	}
}, tc = {
	400: ["请求内容无效，请检查后重试。", "Check the details and try again."],
	401: ["请重新登录。", "Please sign in again."],
	403: ["当前操作不被允许。", "This action is not allowed."],
	404: ["未找到该记录。", "The requested item was not found."],
	409: ["数据已变化或存在冲突，请刷新后重试。", "The data changed or conflicts with an existing record. Refresh and try again."],
	413: ["请求内容超过允许大小。", "The request exceeds the allowed size."],
	429: ["操作过于频繁，请稍后重试。", "Too many requests. Please try again later."],
	503: ["服务暂时不可用，请稍后重试。", "The service is temporarily unavailable. Please try again later."]
};
function nc(e, t) {
	return e instanceof ec ? e.status === 401 && e.path === "/api/auth/login" ? t("账号或密码错误。若用户名重名，请使用注册邮箱登录。", "Incorrect account or password. If your username is shared, sign in with your registered email.") : e.status === 409 && e.path === "/api/auth/register" ? t("用户名或邮箱已被使用。", "This username or email is already in use.") : t(...tc[e.status] ?? ["请求失败，请稍后重试。", "The request failed. Please try again."]) : t("操作失败，请稍后重试。", "The operation failed. Please try again.");
}
// src/Login.svelte
var rc = /* @__PURE__ */ U("<p class=\"auth-error\" role=\"alert\"> </p>"), ic = /* @__PURE__ */ U("<p class=\"auth-feedback\" role=\"status\"> </p>"), ac = /* @__PURE__ */ U("<div class=\"auth-page\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"identifier\" autocomplete=\"username\" autocapitalize=\"none\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"current-password\" required=\"\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <div class=\"auth-options\"><label class=\"auth-check\"><input type=\"checkbox\" name=\"remember\"/> </label> <button type=\"button\" class=\"auth-link\"> </button></div> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function oc(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = /* @__PURE__ */ F(!1), o = /* @__PURE__ */ F(void 0), s = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ F(void 0);
	async function l(e) {
		if (e.preventDefault(), V(s)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("identifier") ?? "").trim(), i = String(n.get("password") ?? ""), a = n.has("remember");
		I(s, !0), I(o, void 0), I(c, void 0);
		try {
			await $s.login({
				identifier: r,
				password: i,
				remember: a
			}), t.switchTo("workbench");
		} catch (e) {
			I(o, (t) => nc(e, t));
		} finally {
			I(s, !1);
		}
	}
	var u = ac(), d = L(u), f = L(d);
	Vs(f, {});
	var p = z(f, 2), m = L(p);
	Ys(L(m), {}), N(m);
	var h = z(m, 2), g = L(h), _ = R(g, !0), v = z(g, 2), y = R(v, !0), b = z(v, 2), x = (e) => {
		var t = rc(), r = R(t, !0);
		B((e) => G(r, e), [() => V(o)(n())]), W(e, t);
	};
	K(b, (e) => {
		V(o) && e(x);
	});
	var S = z(b, 2), C = (e) => {
		var t = ic(), r = R(t, !0);
		B((e) => G(r, e), [() => V(c)(n())]), W(e, t);
	};
	K(S, (e) => {
		V(c) && e(C);
	});
	var w = z(S, 2), T = L(w);
	ws(L(T), {
		size: 18,
		"aria-hidden": "true"
	}), N(T);
	var E = z(T);
	J(E, "spellcheck", !1), N(w);
	var ee = z(w, 2), te = L(ee);
	xs(L(te), {
		size: 18,
		"aria-hidden": "true"
	}), N(te);
	var ne = z(te, 2), re = z(ne, 2), D = L(re), O = (e) => {
		vs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, ie = (e) => {
		hs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	K(D, (e) => {
		V(a) ? e(O) : e(ie, -1);
	}), N(re), N(ee);
	var ae = z(ee, 2), oe = L(ae), k = z(L(oe));
	N(oe);
	var se = z(oe, 2), ce = R(se, !0);
	N(ae);
	var le = z(ae, 2), ue = R(le, !0), A = z(le, 2), de = R(L(A), !0);
	N(A);
	var fe = z(A, 2), pe = L(fe), j = z(pe, 2), me = z(j, 2);
	N(fe);
	var he = z(fe, 2), ge = L(he), _e = z(ge), M = R(_e, !0);
	N(he), N(h), N(p), N(d), N(u), B((e, t, n, r, i, o, c, l, u, d, f, p, m, h, g, v) => {
		G(_, e), G(y, t), J(E, "aria-label", n), J(E, "placeholder", r), J(ne, "type", V(a) ? "text" : "password"), J(ne, "aria-label", i), J(ne, "placeholder", o), J(re, "aria-label", c), G(k, ` ${l ?? ""}`), G(ce, u), le.disabled = V(s), G(ue, d), G(de, f), J(pe, "aria-label", p), J(j, "aria-label", m), J(me, "aria-label", h), G(ge, `${g ?? ""} `), G(M, v);
	}, [
		() => n()("欢迎回来", "Welcome back"),
		() => n()("登录您的 AutoOwl 账号", "Sign in to your AutoOwl account"),
		() => n()("用户名或邮箱", "Username or email"),
		() => n()("请输入用户名或邮箱", "Enter your username or email"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => V(a) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("记住登录", "Remember me"),
		() => n()("忘记密码？", "Forgot password?"),
		() => V(s) ? n()("登录中…", "Signing in…") : n()("登录", "Sign in"),
		() => n()("或使用以下方式登录", "Or sign in with"),
		() => n()("Apple 登录（不可用）", "Apple sign-in (unavailable)"),
		() => n()("Google 登录（不可用）", "Google sign-in (unavailable)"),
		() => n()("更多登录方式（不可用）", "More sign-in options (unavailable)"),
		() => n()("还没有账号？", "Don't have an account?"),
		() => n()("立即注册", "Sign up now")
	]), sa("submit", h, l), H("click", re, () => I(a, !V(a))), H("click", se, () => I(c, (e) => e("找回密码暂未接入", "Password recovery is not available yet"))), H("click", pe, () => I(c, (e) => e("Apple 登录暂不可用", "Apple sign-in is not available yet"))), H("click", j, () => I(c, (e) => e("Google 登录暂不可用", "Google sign-in is not available yet"))), H("click", me, () => I(c, (e) => e("其他登录方式暂不可用", "Other sign-in options are not available yet"))), H("click", _e, () => t.switchTo("register")), W(e, u), tt(), i();
}
ca(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/mail.svelte
var sc = {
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
sc.node;
var cc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function lc(e, t) {
	let n = /* @__PURE__ */ Y(t, cc);
	fs(e, ts(() => n, { get icon() {
		return sc;
	} }));
}
// src/Register.svelte
var uc = /* @__PURE__ */ U("<p class=\"auth-error\" role=\"alert\"> </p>"), dc = /* @__PURE__ */ U("<p class=\"auth-feedback\" role=\"status\"> </p>"), fc = /* @__PURE__ */ U("<div class=\"auth-page auth-register\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><div class=\"auth-language\"><!></div> <form class=\"auth-card\"><h2> </h2> <p class=\"auth-subtitle\"> </p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"text\" name=\"name\" autocomplete=\"nickname\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span><input type=\"email\" name=\"email\" autocomplete=\"username\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"confirm\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-check auth-terms\"><input type=\"checkbox\" name=\"agreed\"/><span> <button type=\"button\" class=\"auth-link\"> </button> <button type=\"button\" class=\"auth-link\"> </button></span></label> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span> </span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\"> <button type=\"button\" class=\"auth-link\"> </button></p></form></div></div></div>");
function pc(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = /* @__PURE__ */ F(!1), o = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(void 0), c = /* @__PURE__ */ F(!1), l = /* @__PURE__ */ F(void 0);
	async function u(e) {
		if (e.preventDefault(), V(c)) return;
		let n = new FormData(e.currentTarget), r = String(n.get("name") ?? "").trim(), i = String(n.get("email") ?? "").trim(), a = String(n.get("password") ?? ""), o = String(n.get("confirm") ?? "");
		if (!r) I(s, (e) => e("请输入用户名", "Enter a username"));
		else if (r.includes("@")) I(s, (e) => e("用户名不能包含 @。", "Usernames cannot contain @."));
		else if (a.length < 8) I(s, (e) => e("密码至少 8 个字符", "Password must be at least 8 characters"));
		else if (a !== o) I(s, (e) => e("两次输入的密码不一致", "Passwords do not match"));
		else if (!n.has("agreed")) I(s, (e) => e("请先同意用户协议和隐私政策", "Please agree to the Terms of Service and Privacy Policy"));
		else {
			I(c, !0), I(s, void 0), I(l, void 0);
			try {
				await $s.register({
					email: i,
					name: r,
					password: a
				}), t.switchTo("workbench");
			} catch (e) {
				I(s, (t) => nc(e, t));
			} finally {
				I(c, !1);
			}
		}
	}
	var d = fc(), f = L(d), p = L(f);
	Vs(p, { register: !0 });
	var m = z(p, 2), h = L(m);
	Ys(L(h), {}), N(h);
	var g = z(h, 2), _ = L(g), v = R(_, !0), y = z(_, 2), b = R(y, !0), x = z(y, 2), S = (e) => {
		var t = uc(), r = R(t, !0);
		B((e) => G(r, e), [() => V(s)(n())]), W(e, t);
	};
	K(x, (e) => {
		V(s) && e(S);
	});
	var C = z(x, 2), w = (e) => {
		var t = dc(), r = R(t, !0);
		B((e) => G(r, e), [() => V(l)(n())]), W(e, t);
	};
	K(C, (e) => {
		V(l) && e(w);
	});
	var T = z(C, 2), E = L(T);
	ws(L(E), {
		size: 18,
		"aria-hidden": "true"
	}), N(E);
	var ee = z(E);
	N(T);
	var te = z(T, 2), ne = L(te);
	lc(L(ne), {
		size: 18,
		"aria-hidden": "true"
	}), N(ne);
	var re = z(ne);
	N(te);
	var D = z(te, 2), O = L(D);
	xs(L(O), {
		size: 18,
		"aria-hidden": "true"
	}), N(O);
	var ie = z(O, 2), ae = z(ie, 2), oe = L(ae), k = (e) => {
		vs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, se = (e) => {
		hs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	K(oe, (e) => {
		V(a) ? e(k) : e(se, -1);
	}), N(ae), N(D);
	var ce = z(D, 2), le = L(ce);
	xs(L(le), {
		size: 18,
		"aria-hidden": "true"
	}), N(le);
	var ue = z(le, 2), A = z(ue, 2), de = L(A), fe = (e) => {
		vs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, pe = (e) => {
		hs(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	K(de, (e) => {
		V(o) ? e(fe) : e(pe, -1);
	}), N(A), N(ce);
	var j = z(ce, 2), me = z(L(j)), he = L(me), ge = z(he), _e = R(ge, !0), M = z(ge), ve = z(M), ye = R(ve, !0);
	N(me), N(j);
	var be = z(j, 2), xe = R(be, !0), Se = z(be, 2), Ce = R(L(Se), !0);
	N(Se);
	var we = z(Se, 2), Te = L(we), Ee = z(Te, 2), De = z(Ee, 2);
	N(we);
	var Oe = z(we, 2), ke = L(Oe), Ae = z(ke), je = R(Ae, !0);
	N(Oe), N(g), N(m), N(f), N(d), B((e, t, n, r, i, s, l, u, d, f, p, m, h, g, _, y, x, S, C, w, T, E, te) => {
		G(v, e), G(b, t), J(ee, "aria-label", n), J(ee, "placeholder", r), J(re, "aria-label", i), J(re, "placeholder", s), J(ie, "type", V(a) ? "text" : "password"), J(ie, "aria-label", l), J(ie, "placeholder", u), J(ae, "aria-label", d), J(ue, "type", V(o) ? "text" : "password"), J(ue, "aria-label", f), J(ue, "placeholder", p), J(A, "aria-label", m), G(he, `${h ?? ""} `), G(_e, g), G(M, ` ${_ ?? ""} `), G(ye, y), be.disabled = V(c), G(xe, x), G(Ce, S), J(Te, "aria-label", C), J(Ee, "aria-label", w), J(De, "aria-label", T), G(ke, `${E ?? ""} `), G(je, te);
	}, [
		() => n()("注册账号", "Create an account"),
		() => n()("创建您的 AutoOwl 账号", "Create your AutoOwl account"),
		() => n()("用户名", "Username"),
		() => n()("请输入用户名", "Enter your username"),
		() => n()("邮箱地址", "Email address"),
		() => n()("请输入邮箱地址", "Enter your email address"),
		() => n()("密码", "Password"),
		() => n()("请输入密码", "Enter your password"),
		() => V(a) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("确认密码", "Confirm password"),
		() => n()("请再次输入密码", "Enter your password again"),
		() => V(o) ? n()("隐藏密码", "Hide password") : n()("显示密码", "Show password"),
		() => n()("我已阅读并同意", "I have read and agree to the"),
		() => n()("《用户协议》", "Terms of Service"),
		() => n()("和", "and"),
		() => n()("《隐私政策》", "Privacy Policy"),
		() => V(c) ? n()("注册中…", "Signing up…") : n()("注册", "Sign up"),
		() => n()("或使用以下方式注册", "Or sign up with"),
		() => n()("Apple 注册（不可用）", "Apple sign-up (unavailable)"),
		() => n()("Google 注册（不可用）", "Google sign-up (unavailable)"),
		() => n()("更多注册方式（不可用）", "More sign-up options (unavailable)"),
		() => n()("已有账号？", "Already have an account?"),
		() => n()("立即登录", "Sign in now")
	]), sa("submit", g, u), H("click", ae, () => I(a, !V(a))), H("click", A, () => I(o, !V(o))), H("click", ge, () => I(l, (e) => e("用户协议暂未提供", "Terms of Service are not available yet"))), H("click", ve, () => I(l, (e) => e("隐私政策暂未提供", "Privacy Policy is not available yet"))), H("click", Te, () => I(l, (e) => e("Apple 注册暂不可用", "Apple sign-up is not available yet"))), H("click", Ee, () => I(l, (e) => e("Google 注册暂不可用", "Google sign-up is not available yet"))), H("click", De, () => I(l, (e) => e("其他注册方式暂不可用", "Other sign-up options are not available yet"))), H("click", Ae, () => t.switchTo("login")), W(e, d), tt(), i();
}
ca(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/bell.svelte
var mc = {
	name: "bell",
	size: 24,
	node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]
};
mc.node;
var hc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gc(e, t) {
	let n = /* @__PURE__ */ Y(t, hc);
	fs(e, ts(() => n, { get icon() {
		return mc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var _c = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
_c.node;
var vc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function yc(e, t) {
	let n = /* @__PURE__ */ Y(t, vc);
	fs(e, ts(() => n, { get icon() {
		return _c;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var bc = {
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
bc.node;
var xc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Sc(e, t) {
	let n = /* @__PURE__ */ Y(t, xc);
	fs(e, ts(() => n, { get icon() {
		return bc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var Cc = {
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
Cc.node;
var wc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Tc(e, t) {
	let n = /* @__PURE__ */ Y(t, wc);
	fs(e, ts(() => n, { get icon() {
		return Cc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var Ec = {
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
Ec.node;
var Dc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Oc(e, t) {
	let n = /* @__PURE__ */ Y(t, Dc);
	fs(e, ts(() => n, { get icon() {
		return Ec;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var kc = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
kc.node;
var Ac = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function jc(e, t) {
	let n = /* @__PURE__ */ Y(t, Ac);
	fs(e, ts(() => n, { get icon() {
		return kc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var Mc = {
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
Mc.node;
var Nc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Pc(e, t) {
	let n = /* @__PURE__ */ Y(t, Nc);
	fs(e, ts(() => n, { get icon() {
		return Mc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var Fc = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
Fc.node;
var Ic = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Lc(e, t) {
	let n = /* @__PURE__ */ Y(t, Ic);
	fs(e, ts(() => n, { get icon() {
		return Fc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var Rc = {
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
Rc.node;
var zc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bc(e, t) {
	let n = /* @__PURE__ */ Y(t, zc);
	fs(e, ts(() => n, { get icon() {
		return Rc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var Vc = {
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
Vc.node;
var Hc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Uc(e, t) {
	let n = /* @__PURE__ */ Y(t, Hc);
	fs(e, ts(() => n, { get icon() {
		return Vc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var Wc = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
Wc.node;
var Gc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kc(e, t) {
	let n = /* @__PURE__ */ Y(t, Gc);
	fs(e, ts(() => n, { get icon() {
		return Wc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var qc = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
qc.node;
var Jc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yc(e, t) {
	let n = /* @__PURE__ */ Y(t, Jc);
	fs(e, ts(() => n, { get icon() {
		return qc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var Xc = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
Xc.node;
var Zc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qc(e, t) {
	let n = /* @__PURE__ */ Y(t, Zc);
	fs(e, ts(() => n, { get icon() {
		return Xc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var $c = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
$c.node;
var el = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function tl(e, t) {
	let n = /* @__PURE__ */ Y(t, el);
	fs(e, ts(() => n, { get icon() {
		return $c;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var nl = Array.isArray, rl = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (nl(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : rl(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, il = /\s+/g, al = Array.isArray, ol = (e) => typeof e != "string" || !e ? e : e.replace(il, " ").trim(), sl = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, cl = (...e) => {
	let t = rl(e);
	if (t) return sl(t) ? ol(t) : t;
}, ll = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, ul = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, dl = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, fl = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? cl(n[e], r) : r;
	}
	return e;
}, pl = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		al(r) ? pl(r, t) : r && t.push(r);
	}
}, ml = (...e) => {
	let t = [];
	pl(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, hl = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = al(t) || al(n) ? ml(n, t) : typeof t == "object" && typeof n == "object" && t && n ? hl(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, gl = {
	twMerge: !0,
	twMergeConfig: {}
}, _l = 256, vl = 128, yl = /* @__PURE__ */ Symbol("tv-cache-miss"), bl = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", xl = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = ll(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, Sl = (e, t) => {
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
}, Cl = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = xl(c);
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
		let c = xl(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, wl = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Sl(n, i[t]), n += ",";
		}
		n += "c=", n = Sl(n, i.class), n += "|cn=", n = Sl(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Sl(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = Sl(n, i.class), n += "|cn=", n = Sl(n, i.className), n += ";";
	}
	return n;
}, Tl = (e = _l) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : yl;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, El = (e = vl) => {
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
			return yl;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, Dl = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!bl(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= El();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== yl) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function Ol() {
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
var kl = Ol(), Al = (e) => {
	!ul(e.twMergeConfig) && !dl(e.twMergeConfig, kl.cachedTwMergeConfig) && (kl.didTwMergeConfigChange = !0, kl.cachedTwMergeConfig = e.twMergeConfig);
}, jl = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: ul(a)
		});
	}
	return n;
}, Ml = (e) => {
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
}, Nl = (e) => {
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
}, Pl = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, Fl = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...gl,
		...t
	}, l = e.slots !== void 0, u = n?.base ? cl(n.base, e?.base) : e?.base, d = n?.variants && !ul(n.variants) ? hl(i, n.variants) : i, f = n?.defaultVariants && !ul(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	Al(c);
	let p = !n?.slots || ul(n.slots), m = l ? p && n?.base ? cl(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : cl(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : fl({ ...n?.slots }, ul(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || ul(n.compoundVariants) ? a : ml(n?.compoundVariants, a), v = !n?.compoundSlots || ul(n.compoundSlots) ? o : ml(n?.compoundSlots, o), y = Object.keys(d);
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
}, Il = (e) => (e.compiledVariants === null && (e.compiledVariants = jl(e.variants, e.variantKeys), e.compiledCompoundVariants = Ml(e.compoundVariants), e.compiledCompoundSlots = Nl(e.compoundSlots), e.compiledCompoundSlotsBySlot = Pl(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), Ll = [], Rl = [], zl = [], Bl = [], Vl = [], Hl = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, Ul = (e) => e == null || e === !1, Wl = (e, t) => {
	if (!Array.isArray(e)) return e === t || Ul(e) && Ul(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || Ul(r) && Ul(t)) return !0;
	}
	return !1;
}, Gl = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = ll(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? ll(o);
	return e.values[s || "false"];
}, Kl = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!Wl(r[i], t[i])) return !1;
	}
	return !0;
}, ql = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, Jl = (e, t, n) => {
	let r = Rl;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = Gl(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, Yl = (e, t, n, r, i) => {
	let a = Rl;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = Gl(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, Xl = (e, t) => {
	let n = zl;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Kl(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Zl = (e, t, n) => {
	let r = Bl;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		Kl(a, n) && (ql(r, e, a.source.class), ql(r, e, a.source.className));
	}
	return r;
}, Ql = (e, t) => {
	let n = Vl;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Kl(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, $l = (e, t) => {
	let { base: n, config: r } = e, i = yl, a = Dl(t, r);
	return ((e) => (i === yl && (i = t(r, n)), a(i, e)));
}, eu = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = Ll, u = null, d = Dl(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? Xl(s, Hl(i, e)) : void 0;
		return t(r, n, Jl(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (Il(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? Ll);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= Tl();
			let e = Cl(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? wl(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === yl ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, tu = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Il(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = Dl(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? Ll, y = (e, o) => {
					let s = h ? Hl(r, e, o) : void 0, c = s ? Zl(d, u, s) : void 0, l = s ? Ql(f, s) : void 0;
					return t(n, a[d], Yl(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= Tl();
						let i = Cl(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === yl ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? wl(t, n) : "";
		}
		return d;
	});
}, nu = (e, t) => {
	if (e.mode === "plain") return $l(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? tu(e, t) : eu(e, t), n(r)));
}, ru = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, iu = (e) => {
	let t = (t, n) => {
		let r = Fl(t, n), i = nu(r, e);
		return ru(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? hl(e, r) : e)
	};
}, au = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, ou = (e, t) => ({
	classGroupId: e,
	validator: t
}), su = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), cu = "-", lu = [], uu = "arbitrary..", du = (e) => {
	let t = mu(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return pu(e);
			let n = e.split(cu);
			return fu(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? au(i, t) : t : i || lu;
			}
			return n[e] || lu;
		}
	};
}, fu = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = fu(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(cu) : e.slice(t).join(cu), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, pu = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? uu + r : void 0;
}, mu = (e) => {
	let { theme: t, classGroups: n } = e;
	return hu(n, t);
}, hu = (e, t) => {
	let n = su();
	for (let r in e) gu(e[r], n, r, t);
	return n;
}, gu = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) _u(e[a], t, n, r);
}, _u = (e, t, n, r) => {
	typeof e == "string" ? vu(e, t, n) : typeof e == "function" ? yu(e, t, n, r) : bu(e, t, n, r);
}, vu = (e, t, n) => {
	let r = e === "" ? t : xu(t, e);
	r.classGroupId = n;
}, yu = (e, t, n, r) => {
	Su(e) ? gu(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(ou(n, e)));
}, bu = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		gu(o, xu(t, a), n, r);
	}
}, xu = (e, t) => {
	let n = e, r = t.split(cu), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = su(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Su = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Cu = "!", wu = 58, Tu = 47, Eu = 91, Du = 93, Ou = 40, ku = 41, Au = 33, ju = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), Mu = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === wu) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === Tu) {
				a = s;
				continue;
			}
		}
		o === Eu ? n++ : o === Du ? n-- : o === Ou ? r++ : o === ku && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === Au ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === Au && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return ju(t, l, c, d);
}, Nu = (e) => {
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
}, Pu = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, Fu = 4096, Iu = 16384, Lu = (e) => {
	let t = Nu(e), n = Ru(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = du(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = Mu(e);
		if (a) return Pu;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return Pu;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + Cu : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > Fu && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: Mu,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > Iu && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, Ru = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, zu = 500, Bu = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = Lu(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > zu && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(rl(e));
	return c.mergeString = o, c;
}, Vu = [], Hu = (e) => {
	let t = (t) => t[e] || Vu;
	return t.isThemeGetter = !0, t;
}, Uu = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Wu = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gu = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Ku = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, qu = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Ju = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Yu = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Xu = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Zu = Number, Qu = Number.isNaN, $u = Number.isInteger, ed = (e) => Gu.test(e), td = (e) => !!e && !Qu(Zu(e)), nd = (e) => !!e && $u(Zu(e)), rd = (e) => e.endsWith("%") && td(e.slice(0, -1)), id = (e) => Ku.test(e), ad = () => !0, od = (e) => qu.test(e) && !Ju.test(e), sd = () => !1, cd = (e) => Yu.test(e), ld = (e) => Xu.test(e), ud = (e) => !X(e) && !Z(e), dd = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), fd = (e) => Dd(e, jd, sd), X = (e) => Uu.test(e), pd = (e) => Dd(e, Md, od), md = (e) => Dd(e, Nd, td), hd = (e) => Dd(e, Fd, ad), gd = (e) => Dd(e, Pd, sd), _d = (e) => Dd(e, kd, sd), vd = (e) => Dd(e, Ad, ld), yd = (e) => Dd(e, Id, cd), Z = (e) => Wu.test(e), bd = (e) => Od(e, Md), xd = (e) => Od(e, Pd), Sd = (e) => Od(e, kd), Cd = (e) => Od(e, jd), wd = (e) => Od(e, Ad), Td = (e) => Od(e, Id, !0), Ed = (e) => Od(e, Fd, !0), Dd = (e, t, n) => {
	let r = Uu.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Od = (e, t, n = !1) => {
	let r = Wu.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, kd = (e) => e === "position" || e === "percentage", Ad = (e) => e === "image" || e === "url", jd = (e) => e === "length" || e === "size" || e === "bg-size", Md = (e) => e === "length", Nd = (e) => e === "number", Pd = (e) => e === "family-name", Fd = (e) => e === "number" || e === "weight", Id = (e) => e === "shadow", Ld = () => {
	let e = Hu("color"), t = Hu("font"), n = Hu("text"), r = Hu("font-weight"), i = Hu("tracking"), a = Hu("leading"), o = Hu("breakpoint"), s = Hu("container"), c = Hu("spacing"), l = Hu("radius"), u = Hu("shadow"), d = Hu("inset-shadow"), f = Hu("text-shadow"), p = Hu("drop-shadow"), m = Hu("blur"), h = Hu("perspective"), g = Hu("aspect"), _ = Hu("ease"), v = Hu("animate"), y = () => [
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
		ed,
		"full",
		"auto",
		...w()
	], E = () => [
		nd,
		"none",
		"subgrid",
		Z,
		X
	], ee = () => [
		"auto",
		{ span: [
			"full",
			nd,
			Z,
			X
		] },
		nd,
		Z,
		X
	], te = () => [
		nd,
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
	], D = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], O = () => ["auto", ...w()], ie = () => [
		ed,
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
		ed,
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
		ed,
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
		Sd,
		_d,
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
		Cd,
		fd,
		{ size: [Z, X] }
	], ue = () => [
		rd,
		bd,
		pd
	], A = () => [
		"",
		"none",
		"full",
		l,
		Z,
		X
	], de = () => [
		"",
		td,
		bd,
		pd
	], fe = () => [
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
		td,
		rd,
		Sd,
		_d
	], me = () => [
		"",
		"none",
		m,
		Z,
		X
	], he = () => [
		"none",
		td,
		Z,
		X
	], ge = () => [
		"none",
		td,
		Z,
		X
	], _e = () => [
		td,
		Z,
		X
	], M = () => [
		ed,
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
			blur: [id],
			breakpoint: [id],
			color: [ad],
			container: [id],
			"drop-shadow": [id],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [ud],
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
			"inset-shadow": [id],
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
			radius: [id],
			shadow: [id],
			spacing: ["px", td],
			text: [id],
			"text-shadow": [id],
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
				ed,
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
			"container-named": [dd],
			columns: [{ columns: [
				td,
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
				nd,
				"auto",
				Z,
				X
			] }],
			basis: [{ basis: [
				ed,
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
				td,
				ed,
				"auto",
				"initial",
				"none",
				X
			] }],
			grow: [{ grow: [
				"",
				td,
				Z,
				X
			] }],
			shrink: [{ shrink: [
				"",
				td,
				Z,
				X
			] }],
			order: [{ order: [
				nd,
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
			"justify-items": [{ "justify-items": [...D(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...D()] }],
			"align-content": [{ content: ["normal", ...re()] }],
			"align-items": [{ items: [...D(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...D(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": re() }],
			"place-items": [{ "place-items": [...D(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...D()] }],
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
				bd,
				pd
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Ed,
				hd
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
				rd,
				X
			] }],
			"font-family": [{ font: [
				xd,
				gd,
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
				td,
				"none",
				Z,
				md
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
			"text-decoration-style": [{ decoration: [...fe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				td,
				"from-font",
				"auto",
				Z,
				pd
			] }],
			"text-decoration-color": [{ decoration: k() }],
			"underline-offset": [{ "underline-offset": [
				td,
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
				nd,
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
						nd,
						Z,
						X
					],
					radial: [
						"",
						Z,
						X
					],
					conic: [
						nd,
						Z,
						X
					]
				},
				wd,
				vd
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
			"border-w": [{ border: de() }],
			"border-w-x": [{ "border-x": de() }],
			"border-w-y": [{ "border-y": de() }],
			"border-w-s": [{ "border-s": de() }],
			"border-w-e": [{ "border-e": de() }],
			"border-w-bs": [{ "border-bs": de() }],
			"border-w-be": [{ "border-be": de() }],
			"border-w-t": [{ "border-t": de() }],
			"border-w-r": [{ "border-r": de() }],
			"border-w-b": [{ "border-b": de() }],
			"border-w-l": [{ "border-l": de() }],
			"divide-x": [{ "divide-x": de() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": de() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...fe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...fe(),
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
				...fe(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				td,
				Z,
				X
			] }],
			"outline-w": [{ outline: [
				"",
				td,
				bd,
				pd
			] }],
			"outline-color": [{ outline: k() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Td,
				yd
			] }],
			"shadow-color": [{ shadow: k() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Td,
				yd
			] }],
			"inset-shadow-color": [{ "inset-shadow": k() }],
			"ring-w": [{ ring: de() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: k() }],
			"ring-offset-w": [{ "ring-offset": [td, pd] }],
			"ring-offset-color": [{ "ring-offset": k() }],
			"inset-ring-w": [{ "inset-ring": de() }],
			"inset-ring-color": [{ "inset-ring": k() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Td,
				yd
			] }],
			"text-shadow-color": [{ "text-shadow": k() }],
			opacity: [{ opacity: [
				td,
				Z,
				X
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
			"mask-image-linear-pos": [{ "mask-linear": [td] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": j() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": j() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": k() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": k() }],
			"mask-image-t-from-pos": [{ "mask-t-from": j() }],
			"mask-image-t-to-pos": [{ "mask-t-to": j() }],
			"mask-image-t-from-color": [{ "mask-t-from": k() }],
			"mask-image-t-to-color": [{ "mask-t-to": k() }],
			"mask-image-r-from-pos": [{ "mask-r-from": j() }],
			"mask-image-r-to-pos": [{ "mask-r-to": j() }],
			"mask-image-r-from-color": [{ "mask-r-from": k() }],
			"mask-image-r-to-color": [{ "mask-r-to": k() }],
			"mask-image-b-from-pos": [{ "mask-b-from": j() }],
			"mask-image-b-to-pos": [{ "mask-b-to": j() }],
			"mask-image-b-from-color": [{ "mask-b-from": k() }],
			"mask-image-b-to-color": [{ "mask-b-to": k() }],
			"mask-image-l-from-pos": [{ "mask-l-from": j() }],
			"mask-image-l-to-pos": [{ "mask-l-to": j() }],
			"mask-image-l-from-color": [{ "mask-l-from": k() }],
			"mask-image-l-to-color": [{ "mask-l-to": k() }],
			"mask-image-x-from-pos": [{ "mask-x-from": j() }],
			"mask-image-x-to-pos": [{ "mask-x-to": j() }],
			"mask-image-x-from-color": [{ "mask-x-from": k() }],
			"mask-image-x-to-color": [{ "mask-x-to": k() }],
			"mask-image-y-from-pos": [{ "mask-y-from": j() }],
			"mask-image-y-to-pos": [{ "mask-y-to": j() }],
			"mask-image-y-from-color": [{ "mask-y-from": k() }],
			"mask-image-y-to-color": [{ "mask-y-to": k() }],
			"mask-image-radial": [{ "mask-radial": [Z, X] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": j() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": j() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": k() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": k() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [td] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": j() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": j() }],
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
			blur: [{ blur: me() }],
			brightness: [{ brightness: [
				td,
				Z,
				X
			] }],
			contrast: [{ contrast: [
				td,
				Z,
				X
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Td,
				yd
			] }],
			"drop-shadow-color": [{ "drop-shadow": k() }],
			grayscale: [{ grayscale: [
				"",
				td,
				Z,
				X
			] }],
			"hue-rotate": [{ "hue-rotate": [
				td,
				Z,
				X
			] }],
			invert: [{ invert: [
				"",
				td,
				Z,
				X
			] }],
			saturate: [{ saturate: [
				td,
				Z,
				X
			] }],
			sepia: [{ sepia: [
				"",
				td,
				Z,
				X
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Z,
				X
			] }],
			"backdrop-blur": [{ "backdrop-blur": me() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				td,
				Z,
				X
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				td,
				Z,
				X
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				td,
				Z,
				X
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				td,
				Z,
				X
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				td,
				Z,
				X
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				td,
				Z,
				X
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				td,
				Z,
				X
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				td,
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
				td,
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
				td,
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
			rotate: [{ rotate: he() }],
			"rotate-x": [{ "rotate-x": he() }],
			"rotate-y": [{ "rotate-y": he() }],
			"rotate-z": [{ "rotate-z": he() }],
			scale: [{ scale: ge() }],
			"scale-x": [{ "scale-x": ge() }],
			"scale-y": [{ "scale-y": ge() }],
			"scale-z": [{ "scale-z": ge() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: _e() }],
			"skew-x": [{ "skew-x": _e() }],
			"skew-y": [{ "skew-y": _e() }],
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
			translate: [{ translate: M() }],
			"translate-x": [{ "translate-x": M() }],
			"translate-y": [{ "translate-y": M() }],
			"translate-z": [{ "translate-z": M() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				nd,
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
				td,
				bd,
				pd,
				md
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
}, Rd = (e, { extend: t = {}, override: n = {} }) => (Bd(e.theme, n.theme), Bd(e.classGroups, n.classGroups), Bd(e.conflictingClassGroups, n.conflictingClassGroups), Bd(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), zd(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), zd(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), Vd(e.theme, t.theme), Vd(e.classGroups, t.classGroups), Vd(e.conflictingClassGroups, t.conflictingClassGroups), Vd(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), Hd(e, t, "postfixLookupClassGroups"), Hd(e, t, "orderSensitiveModifiers"), e), zd = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, Bd = (e, t) => {
	if (t) for (let n in t) zd(e, n, t[n]);
}, Vd = (e, t) => {
	if (t) for (let n in t) Hd(e, t, n);
}, Hd = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, Ud = (e) => Bu(e ? typeof e == "function" ? () => e(Ld()) : () => Rd(Ld(), e) : Ld), Wd = (e) => {
	if (ul(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !ul(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, Gd = (e) => {
	let t = Ud(Wd(e));
	return (e) => t.mergeString(e);
}, Kd, qd = () => (Kd ||= Ud(), Kd), Jd = () => ((!kl.cachedTwMerge || kl.didTwMergeConfigChange) && (kl.didTwMergeConfigChange = !1, kl.cachedTwMerge = Gd(kl.cachedTwMergeConfig)), kl.cachedTwMerge), Yd = (e) => {
	let t = e?.twMergeConfig;
	t && !ul(t) && (dl(t, kl.cachedTwMergeConfig) || (kl.cachedTwMergeConfig = t, kl.didTwMergeConfigChange = !0));
}, Xd = (e) => rl(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var Zd = kl.reset.bind(kl);
kl.reset = () => {
	Kd = void 0, Zd();
};
var Qd = (e, t) => {
	let n = Xd(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (Yd(t), (t?.twMergeConfig && !ul(t.twMergeConfig) ? Jd() : qd().mergeString)(n) || void 0);
}, $d = iu((e, ...t) => Qd(t, e)), ef = $d.tv;
$d.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var tf = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, nf = (e, t) => ({
	classGroupId: e,
	validator: t
}), rf = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), af = "-", of = [], sf = "arbitrary..", cf = (e) => {
	let t = df(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return uf(e);
			let n = e.split(af);
			return lf(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? tf(i, t) : t : i || of;
			}
			return n[e] || of;
		}
	};
}, lf = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = lf(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(af) : e.slice(t).join(af), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, uf = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? sf + r : void 0;
})(), df = (e) => {
	let { theme: t, classGroups: n } = e;
	return ff(n, t);
}, ff = (e, t) => {
	let n = rf();
	for (let r in e) pf(e[r], n, r, t);
	return n;
}, pf = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) mf(e[a], t, n, r);
}, mf = (e, t, n, r) => {
	typeof e == "string" ? hf(e, t, n) : typeof e == "function" ? gf(e, t, n, r) : _f(e, t, n, r);
}, hf = (e, t, n) => {
	let r = e === "" ? t : vf(t, e);
	r.classGroupId = n;
}, gf = (e, t, n, r) => {
	yf(e) ? pf(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(nf(n, e)));
}, _f = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		pf(o, vf(t, a), n, r);
	}
}, vf = (e, t) => {
	let n = e, r = t.split(af), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = rf(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, yf = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, bf = (e) => {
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
}, xf = "!", Sf = ":", Cf = [], wf = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Tf = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === Sf) {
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
		s.endsWith(xf) ? (c = s.slice(0, -1), l = !0) : s.startsWith(xf) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(xf) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return wf(t, l, c, d);
	};
	if (t) {
		let e = t + Sf, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : wf(Cf, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Ef = (e) => {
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
}, Df = (e) => ({
	cache: bf(e.cacheSize),
	parseClassName: Tf(e),
	sortModifiers: Ef(e),
	postfixLookupClassGroupIds: Of(e),
	...cf(e)
}), Of = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, kf = /\s+/, Af = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(kf), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + xf : _, y = v + g;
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
}, jf = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Mf(n)) && (i && (i += " "), i += r);
	return i;
}, Mf = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Mf(e[r])) && (n && (n += " "), n += t);
	return n;
}, Nf = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Df(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Af(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(jf(...e));
}, Pf = [], Ff = (e) => {
	let t = (t) => t[e] || Pf;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, If = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Lf = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Rf = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, zf = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Bf = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Vf = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, Hf = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Uf = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Wf = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Gf = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Kf = (e) => Rf.test(e), qf = (e) => !!e && !Number.isNaN(Number(e)), Jf = (e) => !!e && Number.isInteger(Number(e)), Yf = (e) => e.endsWith("%") && qf(e.slice(0, -1)), Xf = (e) => zf.test(e), Zf = () => !0, Qf = (e) => (Bf.test(e) || Vf.test(e)) && !Hf.test(e), $f = (e) => Uf.test(e) && !Hf.test(e), ep = () => !1, tp = (e) => Wf.test(e), np = (e) => Gf.test(e), rp = (e) => !Q(e) && !$(e), ip = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), ap = (e) => Sp(e, Ep, ep), Q = (e) => If.test(e), op = (e) => Sp(e, Dp, Qf), sp = (e) => Sp(e, Op, $f), cp = (e) => Sp(e, kp, qf), lp = (e) => Sp(e, jp, Zf), up = (e) => Sp(e, Ap, ep), dp = (e) => Sp(e, wp, ep), fp = (e) => Sp(e, Tp, np), pp = (e) => Sp(e, Mp, tp), $ = (e) => Lf.test(e), mp = (e) => Cp(e, Dp), hp = (e) => Cp(e, Op, !0), gp = (e) => Cp(e, Ap), _p = (e) => Cp(e, wp), vp = (e) => Cp(e, Ep), yp = (e) => Cp(e, Tp), bp = (e) => Cp(e, Mp, !0), xp = (e) => Cp(e, jp, !0), Sp = (e, t, n) => {
	let r = If.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Cp = (e, t, n = !1) => {
	let r = Lf.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, wp = (e) => e === "position" || e === "percentage", Tp = (e) => e === "image" || e === "url", Ep = (e) => e === "length" || e === "size" || e === "bg-size", Dp = (e) => e === "length", Op = (e) => e !== "color", kp = (e) => e === "number", Ap = (e) => e === "family-name", jp = (e) => e === "number" || e === "weight", Mp = (e) => e === "shadow", Np = /*#__PURE__*/ Nf(() => {
	let e = Ff("color"), t = Ff("font"), n = Ff("text"), r = Ff("font-weight"), i = Ff("tracking"), a = Ff("leading"), o = Ff("breakpoint"), s = Ff("container"), c = Ff("spacing"), l = Ff("radius"), u = Ff("shadow"), d = Ff("inset-shadow"), f = Ff("text-shadow"), p = Ff("drop-shadow"), m = Ff("blur"), h = Ff("perspective"), g = Ff("aspect"), _ = Ff("ease"), v = Ff("animate"), y = () => [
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
		Kf,
		"full",
		"auto",
		...w()
	], E = () => [
		Jf,
		"none",
		"subgrid",
		$,
		Q
	], ee = () => [
		"auto",
		{ span: [
			"full",
			Jf,
			$,
			Q
		] },
		Jf,
		$,
		Q
	], te = () => [
		Jf,
		"auto",
		$,
		Q
	], ne = () => [
		"auto",
		"min",
		"max",
		"fr",
		qf,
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
	], D = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], O = () => ["auto", ...w()], ie = () => [
		Kf,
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
		Kf,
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
		Kf,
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
		_p,
		dp,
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
		vp,
		ap,
		{ size: [$, Q] }
	], ue = () => [
		Yf,
		mp,
		op
	], A = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], de = () => [
		"",
		qf,
		mp,
		op
	], fe = () => [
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
		qf,
		Yf,
		hp,
		sp
	], me = () => [
		"",
		"none",
		m,
		$,
		Q
	], he = () => [
		"none",
		qf,
		$,
		Q
	], ge = () => [
		"none",
		qf,
		$,
		Q
	], _e = () => [
		qf,
		$,
		Q
	], M = () => [
		Kf,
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
			blur: [Xf],
			breakpoint: [Xf],
			color: [Zf],
			container: [Xf],
			"drop-shadow": [Xf],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [rp],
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
			"inset-shadow": [Xf],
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
			radius: [Xf],
			shadow: [Xf],
			spacing: ["px", qf],
			text: [Xf],
			"text-shadow": [Xf],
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
				Kf,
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
			"container-named": [ip],
			columns: [{ columns: [
				qf,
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
				Jf,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Kf,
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
				qf,
				Kf,
				"auto",
				"initial",
				"none",
				$,
				Q
			] }],
			grow: [{ grow: [
				"",
				qf,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				qf,
				$,
				Q
			] }],
			order: [{ order: [
				Jf,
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
			"justify-items": [{ "justify-items": [...D(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...D()] }],
			"align-content": [{ content: ["normal", ...re()] }],
			"align-items": [{ items: [...D(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...D(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": re() }],
			"place-items": [{ "place-items": [...D(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...D()] }],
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
				mp,
				op
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				xp,
				lp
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
				Yf,
				$,
				Q
			] }],
			"font-family": [{ font: [
				gp,
				up,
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
				qf,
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
			"text-decoration-style": [{ decoration: [...fe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				qf,
				"from-font",
				"auto",
				mp,
				_p,
				op
			] }],
			"text-decoration-color": [{ decoration: k() }],
			"underline-offset": [{ "underline-offset": [
				qf,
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
				Jf,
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
						Jf,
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
						Jf,
						$,
						Q
					]
				},
				yp,
				fp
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
			"border-w": [{ border: de() }],
			"border-w-x": [{ "border-x": de() }],
			"border-w-y": [{ "border-y": de() }],
			"border-w-s": [{ "border-s": de() }],
			"border-w-e": [{ "border-e": de() }],
			"border-w-bs": [{ "border-bs": de() }],
			"border-w-be": [{ "border-be": de() }],
			"border-w-t": [{ "border-t": de() }],
			"border-w-r": [{ "border-r": de() }],
			"border-w-b": [{ "border-b": de() }],
			"border-w-l": [{ "border-l": de() }],
			"divide-x": [{ "divide-x": de() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": de() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...fe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...fe(),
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
				...fe(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				qf,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				qf,
				mp,
				op
			] }],
			"outline-color": [{ outline: k() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				bp,
				pp
			] }],
			"shadow-color": [{ shadow: k() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				bp,
				pp
			] }],
			"inset-shadow-color": [{ "inset-shadow": k() }],
			"ring-w": [{ ring: de() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: k() }],
			"ring-offset-w": [{ "ring-offset": [qf, op] }],
			"ring-offset-color": [{ "ring-offset": k() }],
			"inset-ring-w": [{ "inset-ring": de() }],
			"inset-ring-color": [{ "inset-ring": k() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				bp,
				pp
			] }],
			"text-shadow-color": [{ "text-shadow": k() }],
			opacity: [{ opacity: [
				qf,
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
				qf,
				$,
				Q
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": j() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": j() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": k() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": k() }],
			"mask-image-t-from-pos": [{ "mask-t-from": j() }],
			"mask-image-t-to-pos": [{ "mask-t-to": j() }],
			"mask-image-t-from-color": [{ "mask-t-from": k() }],
			"mask-image-t-to-color": [{ "mask-t-to": k() }],
			"mask-image-r-from-pos": [{ "mask-r-from": j() }],
			"mask-image-r-to-pos": [{ "mask-r-to": j() }],
			"mask-image-r-from-color": [{ "mask-r-from": k() }],
			"mask-image-r-to-color": [{ "mask-r-to": k() }],
			"mask-image-b-from-pos": [{ "mask-b-from": j() }],
			"mask-image-b-to-pos": [{ "mask-b-to": j() }],
			"mask-image-b-from-color": [{ "mask-b-from": k() }],
			"mask-image-b-to-color": [{ "mask-b-to": k() }],
			"mask-image-l-from-pos": [{ "mask-l-from": j() }],
			"mask-image-l-to-pos": [{ "mask-l-to": j() }],
			"mask-image-l-from-color": [{ "mask-l-from": k() }],
			"mask-image-l-to-color": [{ "mask-l-to": k() }],
			"mask-image-x-from-pos": [{ "mask-x-from": j() }],
			"mask-image-x-to-pos": [{ "mask-x-to": j() }],
			"mask-image-x-from-color": [{ "mask-x-from": k() }],
			"mask-image-x-to-color": [{ "mask-x-to": k() }],
			"mask-image-y-from-pos": [{ "mask-y-from": j() }],
			"mask-image-y-to-pos": [{ "mask-y-to": j() }],
			"mask-image-y-from-color": [{ "mask-y-from": k() }],
			"mask-image-y-to-color": [{ "mask-y-to": k() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": j() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": j() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": k() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": k() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": x() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				qf,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": j() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": j() }],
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
			blur: [{ blur: me() }],
			brightness: [{ brightness: [
				qf,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				qf,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				bp,
				pp
			] }],
			"drop-shadow-color": [{ "drop-shadow": k() }],
			grayscale: [{ grayscale: [
				"",
				qf,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				qf,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				qf,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				qf,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				qf,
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
				qf,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				qf,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				qf,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				qf,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				qf,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				qf,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				qf,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				qf,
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
				qf,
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
				qf,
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
			skew: [{ skew: _e() }],
			"skew-x": [{ "skew-x": _e() }],
			"skew-y": [{ "skew-y": _e() }],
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
			translate: [{ translate: M() }],
			"translate-x": [{ "translate-x": M() }],
			"translate-y": [{ "translate-y": M() }],
			"translate-z": [{ "translate-z": M() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				Jf,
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
				qf,
				mp,
				op,
				cp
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
}), Pp = (...e) => Np(Na(e)), Fp = ef({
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
}), Ip = /* @__PURE__ */ new Set([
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
]), Lp = /* @__PURE__ */ U("<a><!></a>"), Rp = /* @__PURE__ */ U("<button><!></button>");
function zp(e, t) {
	et(t, !0);
	let n = ns(t, "variant", 3, "default"), r = ns(t, "size", 3, "default"), i = ns(t, "ref", 15, null), a = ns(t, "href", 3, void 0), o = ns(t, "type", 3, "button"), s = /* @__PURE__ */ Y(t, Ip);
	var c = xa(), l = wn(c), u = (e) => {
		var o = Lp();
		Do(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => Pp(Fp({
			variant: n(),
			size: r()
		}), t.class)]), $a(L(o), () => t.children ?? f), N(o), zo(o, (e) => i(e), () => i()), W(e, o);
	}, d = (e) => {
		var a = Rp();
		Do(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => Pp(Fp({
			variant: n(),
			size: r()
		}), t.class)]), $a(L(a), () => t.children ?? f), N(a), zo(a, (e) => i(e), () => i()), W(e, a);
	};
	K(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), W(e, c), tt();
}
// src/AppearanceControls.svelte
var Bp = /* @__PURE__ */ U("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), Vp = /* @__PURE__ */ U("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), Hp = /* @__PURE__ */ U("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function Up(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = document.documentElement, o = "portico.ssr-svelte.appearance", s = [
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
	], c = /* @__PURE__ */ F("forest"), l = /* @__PURE__ */ F(!1), u = /* @__PURE__ */ P(() => V(l) ? "dark" : "light"), d = /* @__PURE__ */ P(() => s.find((e) => e.value === V(c)) ?? s[0]), f, p = /* @__PURE__ */ F(null);
	function m() {
		a.dataset.palette = V(c), a.dataset.theme = V(l) ? "dark" : "light";
	}
	function h() {
		try {
			let [e, t] = (localStorage.getItem(o) ?? "").split(":");
			I(c, s.find((t) => t.value === e)?.value ?? "forest", !0), I(l, t === "dark"), m();
		} catch {}
	}
	function g() {
		m();
		try {
			localStorage.setItem(o, `${V(c)}:${V(l) ? "dark" : "light"}`);
		} catch {}
	}
	h();
	var _ = Hp();
	sa("pageshow", mn, (e) => {
		e.persisted && h();
	}), sa("storage", mn, (e) => {
		e.key === o && h();
	});
	var v = L(_);
	zp(v, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return V(p);
		},
		set ref(e) {
			I(p, e, !0);
		},
		children: (e, t) => {
			var r = Bp(), i = wn(r), a = z(i);
			B((e, t) => {
				J(i, "data-palette", V(c)), J(i, "data-theme", V(u)), G(a, ` ${e ?? ""} · ${t ?? ""}`);
			}, [() => n()("配色", "Palette"), () => n()(V(d).zh, V(d).en)]), W(e, r);
		},
		$$slots: { default: !0 }
	});
	var y = z(v, 2), b = L(y);
	q(b, 21, () => s, (e) => e.value, (e, t) => {
		var r = Vp(), i = L(r), a = R(z(i, 2), !0);
		N(r), B((e) => {
			J(r, "aria-pressed", V(t).value === V(c)), J(i, "data-palette", V(t).value), J(i, "data-theme", V(u)), G(a, e);
		}, [() => n()(V(t).zh, V(t).en)]), H("click", r, () => {
			I(c, V(t).value, !0), g(), f.hidePopover(), V(p)?.focus();
		}), W(e, r);
	}), N(b), N(y), zo(y, (e) => f = e, () => f);
	var x = z(y, 2);
	{
		let e = /* @__PURE__ */ P(() => V(l) ? "default" : "outline");
		zp(x, {
			id: "theme-mode",
			get variant() {
				return V(e);
			},
			get "aria-pressed"() {
				return V(l);
			},
			onclick: () => {
				I(l, !V(l)), g();
			},
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => n()("深色模式", "Dark mode")]), W(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	N(_), B((e, t) => {
		J(_, "aria-label", e), J(y, "aria-label", t);
	}, [() => n()("外观设置", "Appearance"), () => n()("选择配色", "Choose palette")]), W(e, _), tt(), i();
}
ca(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-right.svelte
var Wp = {
	name: "arrow-right",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]]
};
Wp.node;
var Gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kp(e, t) {
	let n = /* @__PURE__ */ Y(t, Gp);
	fs(e, ts(() => n, { get icon() {
		return Wp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-column-increasing.svelte
var qp = {
	name: "chart-no-axes-column-increasing",
	size: 24,
	node: [
		["path", { d: "M5 21v-6" }],
		["path", { d: "M12 21V9" }],
		["path", { d: "M19 21V3" }]
	],
	aliases: ["bar-chart"]
};
qp.node;
var Jp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yp(e, t) {
	let n = /* @__PURE__ */ Y(t, Jp);
	fs(e, ts(() => n, { get icon() {
		return qp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/box.svelte
var Xp = {
	name: "box",
	size: 24,
	node: [
		["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
		["path", { d: "m3.3 7 8.7 5 8.7-5" }],
		["path", { d: "M12 22V12" }]
	]
};
Xp.node;
var Zp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qp(e, t) {
	let n = /* @__PURE__ */ Y(t, Zp);
	fs(e, ts(() => n, { get icon() {
		return Xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/check.svelte
var $p = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
$p.node;
var em = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function tm(e, t) {
	let n = /* @__PURE__ */ Y(t, em);
	fs(e, ts(() => n, { get icon() {
		return $p;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-list.svelte
var nm = {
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
nm.node;
var rm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function im(e, t) {
	let n = /* @__PURE__ */ Y(t, rm);
	fs(e, ts(() => n, { get icon() {
		return nm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock.svelte
var am = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6l4 2" }]]
};
am.node;
var om = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function sm(e, t) {
	let n = /* @__PURE__ */ Y(t, om);
	fs(e, ts(() => n, { get icon() {
		return am;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var cm = {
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
cm.node;
var lm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function um(e, t) {
	let n = /* @__PURE__ */ Y(t, lm);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, fm);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, hm);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, vm);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, xm);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, wm);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Dm);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Am);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Nm);
	fs(e, ts(() => n, { get icon() {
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
var Vm = /* @__PURE__ */ U("<li><i aria-hidden=\"true\"></i><span> </span><span> </span></li>"), Hm = /* @__PURE__ */ ya("<circle r=\"4.3\"><title> </title></circle>"), Um = /* @__PURE__ */ U("<span> <span class=\"sr-only\"> </span></span>"), Wm = /* @__PURE__ */ U("<p class=\"dash-trend-empty\"> </p>"), Gm = /* @__PURE__ */ U("<section class=\"dash-card dash-distribution\" aria-labelledby=\"dash-distribution-title\"><header><h2 id=\"dash-distribution-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-distribution-body\"><div class=\"dash-donut\"><div><strong> </strong><span> </span></div></div> <ul></ul></div></section> <section class=\"dash-card dash-trend\" aria-labelledby=\"dash-trend-title\"><header><h2 id=\"dash-trend-title\"><!> </h2><span> </span></header> <figure><svg viewBox=\"0 0 428 122\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"dash-trend-fill\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".23\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".025\"></stop></linearGradient></defs><path class=\"dash-trend-grid\" d=\"M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116\"></path><path fill=\"url(#dash-trend-fill)\"></path><path class=\"dash-trend-line\"></path><!><g class=\"dash-trend-value\"><rect x=\"-19\" y=\"-27\" width=\"34\" height=\"19\" rx=\"4\"></rect><path d=\"m-7-8 5 5 5-5Z\"></path><text x=\"-2\" y=\"-14\" text-anchor=\"middle\"> </text></g></svg> <figcaption></figcaption></figure> <!></section>", 1);
function Km(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = /* @__PURE__ */ P(() => [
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
	]), o = (e) => t.tasks.length ? e / t.tasks.length * 100 : 0, s = /* @__PURE__ */ P(() => o(V(a)[0].count)), c = /* @__PURE__ */ P(() => V(s) + o(V(a)[1].count)), l = /* @__PURE__ */ P(() => Array.from({ length: 7 }, (e, n) => Rm(t.today, n - 6))), u = /* @__PURE__ */ P(() => V(l).map((e) => t.tasks.filter((t) => t.createdOn && t.createdOn <= e).length)), d = /* @__PURE__ */ P(() => Math.max(1, ...V(u))), f = /* @__PURE__ */ P(() => V(u).map((e, t) => ({
		x: 10 + t * 68,
		y: 116 - e * 86 / V(d)
	}))), p = /* @__PURE__ */ P(() => V(f).map(({ x: e, y: t }, n) => {
		if (!n) return `M${e},${t}`;
		let r = V(f)[n - 1], i = (r.x + e) / 2;
		return `C${i},${r.y} ${i},${t} ${e},${t}`;
	}).join(" "));
	var m = Gm(), h = wn(m), g = L(h), _ = L(g), v = L(_);
	Pm(v, {
		size: 23,
		"aria-hidden": "true"
	});
	var y = z(v, 1, !0);
	N(_);
	var b = z(_), x = L(b);
	Kp(z(x), {
		size: 15,
		"aria-hidden": "true"
	}), N(b), N(g);
	var S = z(g, 2), C = L(S);
	let w;
	var T = L(C), E = L(T), ee = R(E, !0), te = R(z(E), !0);
	N(T), N(C);
	var ne = z(C, 2);
	q(ne, 21, () => V(a), (e) => e.label, (e, t) => {
		var n = Vm(), r = L(n);
		let i;
		var a = z(r), s = R(a, !0), c = R(z(a));
		N(n), B((e) => {
			i = ao(r, "", i, { "--dash-dot": V(t).color }), G(s, V(t).label), G(c, `${V(t).count ?? ""} (${e ?? ""}%)`);
		}, [() => Math.round(o(V(t).count))]), W(e, n);
	}), N(ne), N(S), N(h);
	var re = z(h, 2), D = L(re), O = L(D), ie = L(O);
	jm(ie, {
		size: 23,
		"aria-hidden": "true"
	});
	var ae = z(ie, 1, !0);
	N(O);
	var oe = R(z(O), !0);
	N(D);
	var k = z(D, 2), se = L(k), ce = z(L(se), 2), le = z(ce), ue = z(le);
	q(ue, 17, () => V(f), Ba, (e, t, r) => {
		var i = Hm(), a = R(L(i));
		N(i), B((e) => {
			J(i, "cx", V(t).x), J(i, "cy", V(t).y), G(a, `${V(l)[r] ?? ""}：${V(u)[r] ?? ""}${e ?? ""}`);
		}, [() => n()("项", "tasks")]), W(e, i);
	});
	var A = z(ue), de = R(z(L(A), 2), !0);
	N(A), N(se);
	var fe = z(se, 2);
	q(fe, 22, () => V(l), (e) => e, (e, t, r) => {
		var i = Um(), a = L(i, !0), o = R(z(a));
		N(i), B((e, t) => {
			G(a, e), G(o, `：${V(u)[V(r)] ?? ""} ${t ?? ""}`);
		}, [() => t.slice(5).replace("-", "/"), () => n()("项", "tasks")]), W(e, i);
	}), N(fe), N(k);
	var pe = z(k, 2), j = (e) => {
		var t = Wm(), r = R(t, !0);
		B((e) => G(r, e), [() => n()("暂无带创建日期的任务", "No tasks with creation dates")]), W(e, t);
	};
	K(pe, (e) => {
		t.tasks.length && !V(u)[6] && e(j);
	}), N(re), B((e, n, r, i, a) => {
		G(y, e), G(x, `${n ?? ""} `), w = ao(C, "", w, { "--dash-ring": t.tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${V(s)}%, var(--dash-green-fill) ${V(s)}% ${V(c)}%, var(--dash-orange-fill) ${V(c)}% 100%)` : "var(--dash-track)" }), G(ee, t.tasks.length), G(te, r), G(ae, i), G(oe, a), J(ce, "d", `${V(p)} L418,116 L10,116 Z`), J(le, "d", V(p)), J(A, "transform", `translate(418 ${V(f)[6].y})`), G(de, V(u)[6]);
	}, [
		() => n()("任务分布", "Task distribution"),
		() => n()("查看详情", "View details"),
		() => n()("总任务", "Total tasks"),
		() => n()("近7天工作趋势", "7-day work trend"),
		() => n()("累计新建", "Created total")
	]), H("click", b, function(...e) {
		t.details?.apply(this, e);
	}), W(e, m), tt(), i();
}
ca(["click"]);
// src/TaskAvatar.svelte
var qm = /* @__PURE__ */ ya("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function Jm(e) {
	var t = qm();
	J(t, "viewBox", "0 0 64 64"), W(e, t);
}
// src/TaskToolbar.svelte
var Ym = /* @__PURE__ */ U("<label class=\"tl-search\"><!><input type=\"search\"/></label> <!> <button type=\"button\" class=\"tl-profile\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1);
function Xm(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = ns(t, "workspace", 3, !1), o = ns(t, "query", 15, "");
	var s = Ym(), c = wn(s), l = L(c);
	Yc(l, {
		size: 20,
		"aria-hidden": "true"
	});
	var u = z(l);
	Co(u), N(c);
	var d = z(c, 2);
	$a(d, () => t.reminderBell);
	var f = z(d, 2);
	Jm(L(f), {}), N(f);
	var p = z(f, 2);
	Up(L(p), {}), N(p), B((e, t, n) => {
		J(u, "aria-label", e), J(u, "placeholder", t), J(f, "aria-label", n);
	}, [
		() => a() ? n()("搜索工作台", "Search workbench") : n()("搜索任务", "Search tasks"),
		() => a() ? n()("搜索工作台…", "Search workbench…") : n()("搜索任务…", "Search tasks…"),
		() => n()("外观设置", "Appearance")
	]), H("input", u, function(...e) {
		t.searchChanged?.apply(this, e);
	}), Po(u, o), W(e, s), tt(), i();
}
ca(["input"]);
// src/task-list.ts
function Zm(e, t, n) {
	switch (t) {
		case "due": return e.status !== "已完成" && e.dueDate === n;
		case "urgent": return e.status !== "已完成" && !!e.urgent;
		case "done": return e.status === "已完成" && e.completedOn === n;
		default: return !0;
	}
}
function Qm(e) {
	let t = /* @__PURE__ */ new Date(`${e}T12:00`);
	t.setDate(t.getDate() - (t.getDay() + 6) % 7);
	let n = new Date(t);
	return n.setDate(n.getDate() + 6), {
		monday: Lm(t),
		sunday: Lm(n),
		month: e.slice(0, 7)
	};
}
function $m(e) {
	return e.priority === "高" ? e.urgent ? "first" : "plan" : e.urgent ? "urgent" : "later";
}
var eh = {
	"zh-CN": new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}),
	en: new Intl.DateTimeFormat("en", {
		month: "long",
		day: "numeric"
	})
};
function th(e, t, n, r) {
	let i = e === n ? r === "en" ? "Today" : "今天" : eh[r].format(/* @__PURE__ */ new Date(`${e}T12:00`));
	return t ? `${i} ${t}` : i;
}
// src/task-reminders.ts
function nh(e, t) {
	return e.status !== "已完成" && e.dueAt != null && e.dueAt <= t;
}
function rh(e, t) {
	return e.filter((e) => e.status !== "已完成" && !e.reminderAcknowledged && e.reminderAt != null && e.reminderAt <= t).sort((e, t) => t.reminderAt - e.reminderAt);
}
function ih(e) {
	return `${e.id}:${e.reminderVersion}:${e.reminderAt}`;
}
function ah(e, t, n) {
	let r = Math.ceil(((e.dueAt ?? t) - t) / 60);
	return r <= 0 ? n(`${e.dueTime}，已到时间`, `${e.dueTime}, due now`) : n(`${e.dueTime}，还有 ${r} 分钟`, `${e.dueTime}, ${r} ${r === 1 ? "minute" : "minutes"} left`);
}
function oh(e, t, n) {
	let r = new Notification(e, {
		body: t,
		tag: n
	});
	return r.onclick = () => {
		r.close(), window.focus();
	}, r;
}
var sh = new TextEncoder();
function ch(e) {
	let t = 0, n = "";
	for (let r of e) {
		let e = sh.encode(r).length;
		t + e > 75 && (n += "\r\n ", t = 1), n += r, t += e;
	}
	return n;
}
function lh(e) {
	return e.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}
function uh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}
function dh(e, t) {
	if (e.dueAt == null) return null;
	let n = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Portico//Personal Workbench//ZH",
		"BEGIN:VEVENT",
		`UID:${lh(e.id)}@personal-workbench.portico`,
		`DTSTAMP:${uh(t)}`,
		`DTSTART:${uh(e.dueAt)}`,
		`SUMMARY:${lh(e.title)}`
	];
	if (e.description && n.push(`DESCRIPTION:${lh(e.description)}`), e.reminderMinutes != null) {
		let t = e.reminderMinutes;
		n.push("BEGIN:VALARM", `TRIGGER:${t === 0 ? "PT0M" : `-PT${t}M`}`, "ACTION:DISPLAY", `DESCRIPTION:${lh(e.title)}`, "END:VALARM");
	}
	return [
		...n,
		"END:VEVENT",
		"END:VCALENDAR",
		""
	].map(ch).join("\r\n");
}
function fh(e) {
	let t = Math.abs(e);
	return `UTC${e < 0 ? "−" : "+"}${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function ph(e) {
	let t = dh(e, Math.floor(Date.now() / 1e3));
	if (t == null) return;
	let n = URL.createObjectURL(new Blob([t], { type: "text/calendar;charset=utf-8" })), r = document.createElement("a");
	r.href = n, r.download = `workbench-${e.id}.ics`, r.click(), window.setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
// src/Overview.svelte
var mh = /* @__PURE__ */ U("<li><button type=\"button\"><strong> </strong><small> </small></button></li>"), hh = /* @__PURE__ */ U("<li class=\"dash-empty\"> </li>"), gh = /* @__PURE__ */ U("<section class=\"dash-card dash-search-results\" aria-labelledby=\"dash-results\"><header><h2 id=\"dash-results\"> </h2></header><ul class=\"pw-records\"></ul></section>"), _h = /* @__PURE__ */ U("<button type=\"button\"><span class=\"dash-metric-icon\"><!></span><span class=\"dash-metric-copy\"><strong> </strong><span> </span></span></button>"), vh = /* @__PURE__ */ U("<button type=\"button\"> </button>"), yh = /* @__PURE__ */ U("<small class=\"pw-due-label\"> </small>"), bh = /* @__PURE__ */ U("<time> </time><!>", 1), xh = /* @__PURE__ */ U("<span> </span>"), Sh = /* @__PURE__ */ U("<li><label class=\"dash-check\"><input type=\"checkbox\"/></label> <span class=\"dash-rank\"> </span> <button class=\"dash-task-title\" type=\"button\"> </button> <span><!><!></span> <span> </span> <button class=\"dash-task-more\" type=\"button\"><!></button></li>"), Ch = /* @__PURE__ */ U("<li class=\"ws-empty\"><!> </li>"), wh = /* @__PURE__ */ U("<li><span class=\"dash-project-icon\"><!></span><div><strong> </strong><progress max=\"100\"></progress></div><strong class=\"dash-project-percent\"> </strong></li>"), Th = /* @__PURE__ */ U("<div class=\"dash-metrics\"></div> <div class=\"dash-main-grid\"><section class=\"dash-card dash-tasks\" aria-labelledby=\"dash-tasks-title\"><header><h2 id=\"dash-tasks-title\"><!> </h2><button type=\"button\"> <!></button></header> <div class=\"dash-filters ws-segmented\" role=\"group\"></div> <ul class=\"dash-rows\"></ul></section> <section class=\"dash-card dash-projects\" aria-labelledby=\"dash-projects-title\"><header><h2 id=\"dash-projects-title\"><!> </h2><button type=\"button\"> <!></button></header> <ul></ul></section></div> <div class=\"dash-bottom-grid\"><!> <section class=\"dash-card dash-quick\" aria-labelledby=\"dash-quick-title\"><header><h2 id=\"dash-quick-title\"><!> </h2></header> <div><button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></section></div>", 1), Eh = /* @__PURE__ */ U("<section class=\"ws-panel dash-panel\" aria-labelledby=\"dash-heading\"><header class=\"ws-heading\"><div><h1 id=\"dash-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"dash-content\"><div class=\"dash-header-tools\"><time><!> </time> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div></div> <!></div> <footer class=\"dash-footer\"><p><!> </p><button type=\"button\"><!> </button></footer></section>");
function Dh(e, t) {
	et(t, !0);
	let n = () => Xo(Os, "$language", i), r = () => Xo(ks, "$t", i), [i, a] = Zo(), o = ns(t, "heading", 15), s = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(n(), { dateStyle: "full" })), c = /* @__PURE__ */ P(() => [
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
			icon: Qp,
			tone: "purple"
		},
		{
			icon: Pc,
			tone: "green"
		},
		{
			icon: pm,
			tone: "orange"
		}
	], u = /* @__PURE__ */ F("all"), d = /* @__PURE__ */ F(""), f, p, m = /* @__PURE__ */ P(() => t.data.tasks.filter((e) => e.status !== "已完成")), h = /* @__PURE__ */ P(() => t.data.tasks.filter((e) => Zm(e, "urgent", t.today))), g = /* @__PURE__ */ P(() => t.data.tasks.filter((e) => Zm(e, "due", t.today))), _ = /* @__PURE__ */ P(() => t.data.tasks.filter((e) => Zm(e, "done", t.today))), v = /* @__PURE__ */ P(() => [
		{
			tone: "blue",
			label: r()("待处理任务", "Pending tasks"),
			count: V(m).length,
			icon: tm,
			target: { pending: !0 }
		},
		{
			tone: "purple",
			label: r()("今日到期", "Due today"),
			count: V(g).length,
			icon: sm,
			target: { scope: "due" }
		},
		{
			tone: "red",
			label: r()("紧急任务", "Urgent tasks"),
			count: V(h).length,
			icon: Om,
			target: { scope: "urgent" }
		},
		{
			tone: "green",
			label: r()("今日完成", "Completed today"),
			count: V(_).length,
			icon: tm,
			target: { scope: "done" }
		}
	]), y = /* @__PURE__ */ P(() => V(d).trim().toLowerCase()), b = /* @__PURE__ */ P(() => V(y) ? t.data.tasks.filter((e) => [
		e.title,
		e.description,
		...(e.tags ?? []).flatMap((e) => [e, Fs(r(), e)])
	].some((e) => e?.toLowerCase().includes(V(y)))) : []), x = /* @__PURE__ */ P(() => V(m).filter((e) => V(u) === "all" || V(u) === "urgent" == !!e.urgent).sort((e, t) => Number(!!(t.urgent && t.priority === "高")) - Number(!!(e.urgent && e.priority === "高"))).slice(0, 5));
	async function S(e) {
		t.setStatus(e.id, "已完成"), await Ri(), document.activeElement === document.body && (document.querySelector(".dash-tasks li input") ?? document.getElementById("dash-filter-" + V(u)))?.focus({ preventScroll: !0 });
	}
	var C = Eh(), w = L(C), T = L(w), E = L(T), ee = R(E, !0);
	zo(E, (e) => o(e), () => o());
	var te = R(z(E), !0);
	N(T);
	var ne = z(T, 2);
	Xm(L(ne), {
		get reminderBell() {
			return t.reminderBell;
		},
		get query() {
			return V(d);
		},
		set query(e) {
			I(d, e, !0);
		}
	}), N(ne), N(w);
	var re = z(w, 2), D = L(re), O = L(D), ie = L(O);
	Pc(ie, {
		size: 18,
		"aria-hidden": "true"
	});
	var ae = z(ie, 1, !0);
	N(O);
	var oe = z(O, 2), k = L(oe), se = L(k);
	tl(se, {
		size: 18,
		"aria-hidden": "true"
	});
	var ce = z(se, 1, !0);
	N(k);
	var le = z(k, 2);
	Ws(L(le), {
		size: 16,
		"aria-hidden": "true"
	}), N(le), zo(le, (e) => p = e, () => p);
	var ue = z(le, 2), A = L(ue), de = R(A, !0), fe = z(A, 2), pe = R(fe, !0), j = z(fe, 2), me = R(j, !0), he = z(j, 2), ge = R(he, !0);
	N(ue), zo(ue, (e) => f = e, () => f), N(oe), N(D);
	var _e = z(D, 2), M = (e) => {
		var n = gh(), i = L(n), a = R(L(i), !0);
		N(i);
		var o = z(i);
		q(o, 21, () => V(b), (e) => e.id, (e, n) => {
			var i = mh(), a = L(i), o = L(a), s = R(o, !0), c = R(z(o), !0);
			N(a), N(i), B((e) => {
				G(s, V(n).title), G(c, e);
			}, [() => Ms(r(), V(n).status)]), H("click", a, () => t.open("tasks", { itemId: V(n).id })), W(e, i);
		}, (e) => {
			var t = hh(), n = R(t, !0);
			B((e) => G(n, e), [() => r()("没有匹配的任务", "No matching tasks")]), W(e, t);
		}), N(o), N(n), B((e) => G(a, e), [() => r()("任务搜索", "Task search")]), W(e, n);
	}, ve = /* @__PURE__ */ P(() => V(d).trim()), ye = (e) => {
		var i = Th(), a = wn(i);
		q(a, 21, () => V(v), (e) => e.tone, (e, n) => {
			var r = _h(), i = L(r);
			eo(L(i), () => V(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}), N(i);
			var a = z(i), o = L(a), s = R(o, !0), c = R(z(o), !0);
			N(a), N(r), B(() => {
				J(r, "data-dash-tone", V(n).tone), G(s, V(n).count), G(c, V(n).label);
			}), H("click", r, () => t.open("tasks", V(n).target)), W(e, r);
		}), N(a);
		var o = z(a, 2), s = L(o), d = L(s), f = L(d), p = L(f);
		Sm(p, {
			size: 25,
			"aria-hidden": "true"
		});
		var g = z(p, 1, !0);
		N(f);
		var _ = z(f), y = L(_);
		Kp(z(y), {
			size: 15,
			"aria-hidden": "true"
		}), N(_), N(d);
		var b = z(d, 2);
		q(b, 21, () => V(c), (e) => e.id, (e, t) => {
			var n = vh(), r = R(n);
			B(() => {
				J(n, "id", "dash-filter-" + V(t).id), J(n, "aria-pressed", V(u) === V(t).id), G(r, `${V(t).label ?? ""} (${(V(t).id === "all" ? V(m).length : V(t).id === "urgent" ? V(h).length : V(m).length - V(h).length) ?? ""})`);
			}), H("click", n, () => I(u, V(t).id, !0)), W(e, n);
		}), N(b);
		var C = z(b, 2);
		q(C, 21, () => V(x), (e) => e.id, (e, i) => {
			let a = /* @__PURE__ */ P(() => $m(V(i)));
			var o = Sh(), s = L(o), c = R(s), l = z(s, 2), u = R(l, !0), d = z(l, 2), f = R(d, !0), p = z(d, 2);
			let m;
			var h = L(p);
			Pc(h, {
				size: 17,
				"aria-hidden": "true"
			});
			var g = z(h), _ = (e) => {
				var a = bh(), o = wn(a), s = R(o, !0), c = z(o), l = (e) => {
					var t = yh(), n = R(t, !0);
					B((e) => G(n, e), [() => r()("已到时间", "Due now")]), W(e, t);
				}, u = /* @__PURE__ */ P(() => nh(V(i), t.now));
				K(c, (e) => {
					V(u) && e(l);
				}), B((e) => {
					J(o, "datetime", V(i).dueTime ? `${V(i).dueDate}T${V(i).dueTime}` : V(i).dueDate), G(s, e);
				}, [() => th(V(i).dueDate, V(i).dueTime, t.today, n())]), W(e, a);
			}, v = (e) => {
				var t = xh(), n = R(t, !0);
				B((e) => G(n, e), [() => r()("未设日期", "No date")]), W(e, t);
			};
			K(g, (e) => {
				V(i).dueDate ? e(_) : e(v, -1);
			}), N(p);
			var y = z(p, 2);
			let b;
			var x = R(y, !0), C = z(y, 2);
			um(L(C), {
				size: 19,
				"aria-hidden": "true"
			}), N(C), N(o), B((e, n, r, s) => {
				J(o, "data-dash-tone", V(a) === "first" ? "red" : V(a) === "urgent" ? "orange" : "blue"), J(c, "aria-label", e), G(u, n), G(f, V(i).title), m = ro(p, 1, "dash-deadline", null, m, { "due-today": V(i).dueDate === t.today }), b = ro(y, 1, "dash-task-status", null, b, { "in-progress": V(i).status === "进行中" }), G(x, r), J(C, "aria-label", s);
			}, [
				() => r()("完成 ", "Complete ") + V(i).title,
				() => V(a) === "first" ? r()("紧急", "Urgent") : V(a) === "urgent" ? r()("中", "Medium") : r()("普通", "Normal"),
				() => Ms(r(), V(i).status),
				() => r()("编辑 ", "Edit ") + V(i).title
			]), H("change", c, () => S(V(i))), H("click", d, ({ currentTarget: e }) => t.editTask(V(i), e)), H("click", C, ({ currentTarget: e }) => t.editTask(V(i), e)), W(e, o);
		}, (e) => {
			var t = Ch(), n = L(t);
			im(n, { "aria-hidden": "true" });
			var i = z(n, 1, !0);
			N(t), B((e) => G(i, e), [() => r()("暂无符合条件的待办", "No matching pending tasks")]), W(e, t);
		}), N(C), N(s);
		var w = z(s, 2), T = L(w), E = L(T), ee = L(E);
		Yp(ee, {
			size: 25,
			"aria-hidden": "true"
		});
		var te = z(ee, 1, !0);
		N(E);
		var ne = z(E), re = L(ne);
		Kp(z(re), {
			size: 15,
			"aria-hidden": "true"
		}), N(ne), N(T);
		var D = z(T, 2);
		q(D, 23, () => t.data.projects.slice(0, 3), (e) => e.id, (e, n, r) => {
			let i = /* @__PURE__ */ P(() => Bm(t.data.tasks, V(n).id)), a = /* @__PURE__ */ P(() => l[V(r)]);
			var o = wh(), s = L(o);
			eo(L(s), () => V(a).icon, (e, t) => {
				t(e, {
					size: 29,
					"aria-hidden": "true"
				});
			}), N(s);
			var c = z(s), u = L(c), d = R(u, !0), f = z(u);
			N(c);
			var p = R(z(c));
			N(o), B(() => {
				J(o, "data-dash-tone", V(a).tone), G(d, V(n).name), wo(f, V(i).percent), J(f, "aria-label", V(n).name), G(p, `${V(i).percent ?? ""}%`);
			}), W(e, o);
		}, (e) => {
			var t = hh(), n = R(t, !0);
			B((e) => G(n, e), [() => r()("暂无项目", "No projects")]), W(e, t);
		}), N(D), N(w), N(o);
		var O = z(o, 2), ie = L(O);
		Km(ie, {
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			details: () => t.open("tasks")
		});
		var ae = z(ie, 2), oe = L(ae), k = L(oe), se = L(k);
		gm(se, {
			size: 23,
			"aria-hidden": "true"
		});
		var ce = z(se, 1, !0);
		N(k), N(oe);
		var le = z(oe, 2), ue = L(le), A = L(ue);
		tl(A, {
			size: 26,
			"aria-hidden": "true"
		});
		var de = z(A, 1, !0);
		N(ue);
		var fe = z(ue, 2), pe = L(fe);
		Pc(pe, {
			size: 25,
			"aria-hidden": "true"
		});
		var j = z(pe, 1, !0);
		N(fe);
		var me = z(fe, 2), he = L(me);
		Yp(he, {
			size: 25,
			"aria-hidden": "true"
		});
		var ge = z(he, 1, !0);
		N(me);
		var _e = z(me, 2), M = L(_e);
		Kc(M, {
			size: 25,
			"aria-hidden": "true"
		});
		var ve = z(M, 1, !0);
		N(_e), N(le), N(ae), N(O), B((e, t, n, r, i, o, s, c, l, u, d) => {
			J(a, "aria-label", e), G(g, t), G(y, `${n ?? ""} `), J(b, "aria-label", r), G(te, i), G(re, `${o ?? ""} `), G(ce, s), G(de, c), G(j, l), G(ge, u), G(ve, d);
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
		]), H("click", _, () => t.open("tasks", { pending: !0 })), H("click", ne, () => t.open("projects")), H("click", ue, ({ currentTarget: e }) => t.createTask(e)), H("click", fe, () => t.open("schedule")), H("click", me, () => t.open("projects")), H("click", _e, () => t.open("settings")), W(e, i);
	};
	K(_e, (e) => {
		V(ve) ? e(M) : e(ye, -1);
	}), N(re);
	var be = z(re, 2), xe = L(be), Se = L(xe);
	ym(Se, {
		size: 23,
		"aria-hidden": "true"
	});
	var Ce = z(Se, 1, !0);
	N(xe);
	var we = z(xe), Te = L(we);
	Tm(Te, {
		size: 17,
		"aria-hidden": "true"
	});
	var Ee = z(Te, 1, !0);
	N(we), N(be), N(C), B((e, n, r, i, a, o, s, c, l, u, d) => {
		G(ee, e), G(te, n), J(O, "datetime", t.today), G(ae, r), G(ce, i), J(le, "aria-label", a), G(de, o), G(pe, s), G(me, c), G(ge, l), G(Ce, u), G(Ee, d);
	}, [
		() => r()("今日工作台", "Today's workspace"),
		() => r()("高效管理任务，聚焦关键工作", "Manage tasks efficiently and focus on what matters"),
		() => V(s).format(/* @__PURE__ */ new Date(t.today + "T12:00")),
		() => r()("新建任务", "New task"),
		() => r()("按优先级新建任务", "New task by priority"),
		() => r()("重要 · 紧急", "Important · Urgent"),
		() => r()("重要 · 不紧急", "Important · Not urgent"),
		() => r()("不重要 · 紧急", "Not important · Urgent"),
		() => r()("不重要 · 不紧急", "Not important · Not urgent"),
		() => r()("小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。", "Tip: prioritize tasks thoughtfully and follow up on important work."),
		() => r()("刷新数据", "Refresh")
	]), H("click", k, ({ currentTarget: e }) => t.createTask(e)), H("click", A, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "高",
			urgent: !0
		});
	}), H("click", fe, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "高",
			urgent: !1
		});
	}), H("click", j, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "普通",
			urgent: !0
		});
	}), H("click", he, () => {
		f.hidePopover(), t.createTask(p, {
			priority: "普通",
			urgent: !1
		});
	}), H("click", we, function(...e) {
		t.refresh?.apply(this, e);
	}), W(e, C), tt(), a();
}
ca(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var Oh = {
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
Oh.node;
var kh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ah(e, t) {
	let n = /* @__PURE__ */ Y(t, kh);
	fs(e, ts(() => n, { get icon() {
		return Oh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var jh = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
jh.node;
var Mh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Nh(e, t) {
	let n = /* @__PURE__ */ Y(t, Mh);
	fs(e, ts(() => n, { get icon() {
		return jh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var Ph = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
Ph.node;
var Fh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ih(e, t) {
	let n = /* @__PURE__ */ Y(t, Fh);
	fs(e, ts(() => n, { get icon() {
		return Ph;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var Lh = {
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
Lh.node;
var Rh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zh(e, t) {
	let n = /* @__PURE__ */ Y(t, Rh);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Vh);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Wh);
	fs(e, ts(() => n, { get icon() {
		return Uh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var Kh = {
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
Kh.node;
var qh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Jh(e, t) {
	let n = /* @__PURE__ */ Y(t, qh);
	fs(e, ts(() => n, { get icon() {
		return Kh;
	} }));
}
// src/QuadrantArt.svelte
var Yh = /* @__PURE__ */ ya("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), Xh = /* @__PURE__ */ ya("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), Zh = /* @__PURE__ */ ya("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), Qh = /* @__PURE__ */ ya("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), $h = /* @__PURE__ */ ya("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function eg(e, t) {
	var n = $h(), r = z(L(n)), i = (e) => {
		var t = Yh();
		Se(3), W(e, t);
	}, a = (e) => {
		var t = Xh();
		Se(4), W(e, t);
	}, o = (e) => {
		var t = Zh();
		Se(5), W(e, t);
	}, s = (e) => {
		W(e, Qh());
	};
	K(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), N(n), W(e, n);
}
// src/Tasks.svelte
var tg = /* @__PURE__ */ U("<button type=\"button\" role=\"tab\"><!> </button>"), ng = /* @__PURE__ */ U("<span class=\"kb-metric-note\"> </span>"), rg = /* @__PURE__ */ U("<div class=\"kb-metric\"><span class=\"kb-metric-icon\"><!></span> <div class=\"kb-metric-body\"><span class=\"kb-metric-label\"> </span> <strong class=\"kb-metric-count\"> </strong> <!></div></div>"), ig = /* @__PURE__ */ U("<option> </option>"), ag = /* @__PURE__ */ U("<option> </option><!>", 1), og = /* @__PURE__ */ U("<option> </option><option> </option><option> </option>", 1), sg = /* @__PURE__ */ U("<span class=\"kb-card-check\"><!></span>"), cg = /* @__PURE__ */ U("<span class=\"kb-priority-pill\"> </span>"), lg = /* @__PURE__ */ U("<li class=\"kb-card\"><!> <div class=\"kb-card-body\"><strong> </strong> <div class=\"kb-card-meta\"><span><!> </span><span class=\"kb-card-avatar\"><!></span></div></div> <!></li>"), ug = /* @__PURE__ */ U("<li class=\"kb-empty\"> </li>"), dg = /* @__PURE__ */ U("<button type=\"button\" class=\"kb-view-all\"> <!></button>"), fg = /* @__PURE__ */ U("<button type=\"button\" class=\"kb-add\"><!> </button>"), pg = /* @__PURE__ */ U("<section class=\"kb-column\"><header class=\"kb-column-head\"><span class=\"kb-column-icon\"><!></span><h2> </h2><span class=\"kb-column-count\"> </span></header> <ul class=\"kb-cards\"></ul> <!> <!></section>"), mg = /* @__PURE__ */ U("<div class=\"kb-wrap\"><div class=\"kb-metrics\"></div> <div class=\"kb-filters\"><div class=\"kb-filter-group\"><!> <!> <label class=\"kb-date-range\"><!> <input type=\"date\"/><span>—</span><input type=\"date\"/></label></div> <div class=\"kb-filter-actions\"><!> <!></div></div> <div class=\"kb-columns\"></div></div>"), hg = /* @__PURE__ */ U("<span class=\"pw-quadrant-count\"> </span>"), gg = /* @__PURE__ */ U("<small> </small>"), _g = /* @__PURE__ */ U("<span class=\"sr-only\"> </span> <time> </time>", 1), vg = /* @__PURE__ */ U("<span> </span>"), yg = /* @__PURE__ */ U("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), bg = /* @__PURE__ */ U("<li class=\"pw-quadrant-empty\"><!> <strong> </strong> <!> <!></li>"), xg = /* @__PURE__ */ U("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!> </button></footer>", 1), Sg = /* @__PURE__ */ U("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\"> <!></button></footer>"), Cg = /* @__PURE__ */ U("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h3 tabindex=\"-1\"> </h3> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), wg = /* @__PURE__ */ U("<div class=\"pw-matrix-tools\"><p><!> </p> <button type=\"button\"><!> </button></div>"), Tg = /* @__PURE__ */ U("<p class=\"pw-task-detail-description\"> </p>"), Eg = /* @__PURE__ */ U("<li> </li>"), Dg = /* @__PURE__ */ U("<ul class=\"pw-task-tags\"></ul>"), Og = /* @__PURE__ */ U("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), kg = /* @__PURE__ */ U("<fieldset class=\"pw-task-checklist\"><legend> </legend> <!></fieldset>"), Ag = /* @__PURE__ */ U("<button type=\"button\"> </button>"), jg = /* @__PURE__ */ U("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label> <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend> </legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\"> </button></div>"), Mg = /* @__PURE__ */ U("<div class=\"pw-matrix\"><h2 class=\"pw-matrix-title\"> </h2> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), Ng = /* @__PURE__ */ U("<p class=\"sr-only\" role=\"status\"> </p> <section class=\"ws-panel\" aria-labelledby=\"pw-task-board-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-task-board-title\" tabindex=\"-1\"> </h1> <p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"pw-board-toolbar\"><div class=\"ws-segmented\" role=\"tablist\"></div> <div class=\"pw-board-links\"><a href=\"#tasks\"><!> </a> <button type=\"button\" class=\"ws-add\"><!> </button></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></section>", 1);
function Pg(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", i), r = () => Xo(Os, "$language", i), [i, a] = Zo(), o = Nh, s = /* @__PURE__ */ P(() => [{
		id: "matrix",
		label: n()("重要·紧急矩阵", "Urgent/important matrix"),
		icon: gm
	}, {
		id: "status",
		label: n()("状态看板", "Status board"),
		icon: zh
	}]), c = /* @__PURE__ */ P(() => [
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
			id: "plan",
			title: n()("② 计划做", "② Plan"),
			label: n()("重要 · 不紧急", "Important · Not urgent"),
			detail: n()("提前规划，持续推进", "Plan ahead and keep moving"),
			icon: Pc,
			priority: "高",
			urgent: !1
		},
		{
			id: "urgent",
			title: n()("③ 授权做", "③ Delegate"),
			label: n()("不重要 · 紧急", "Not important · Urgent"),
			detail: n()("考虑委派，减少亲自处理", "Consider delegating"),
			icon: Uc,
			priority: "普通",
			urgent: !0
		},
		{
			id: "later",
			title: n()("④ 减少做", "④ Do less"),
			label: n()("不重要 · 不紧急", "Not important · Not urgent"),
			detail: n()("适当精简，减少投入", "Simplify and reduce effort"),
			icon: Jh,
			priority: "普通",
			urgent: !1
		}
	]), l = ns(t, "heading", 15), u = /* @__PURE__ */ F("matrix");
	mr(() => {
		I(u, t.initialView, !0);
	});
	let d = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric"
	})), f = /* @__PURE__ */ F(void 0), p = /* @__PURE__ */ F(void 0), m = /* @__PURE__ */ F(void 0), h = /* @__PURE__ */ F(void 0), g = /* @__PURE__ */ F(void 0), _ = /* @__PURE__ */ P(() => Rm(t.today, -6)), v = /* @__PURE__ */ P(() => [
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
			icon: Nh,
			tone: "var(--dash-green)",
			filter: (e) => e.status === "已完成",
			createStatus: null
		},
		{
			id: "overdue",
			label: n()("已延期", "Overdue"),
			icon: Ah,
			tone: "var(--danger)",
			filter: (e) => e.status !== "已完成" && !!e.dueDate && e.dueDate < t.today,
			createStatus: null
		}
	]), y = /* @__PURE__ */ P(() => V(v).map((e) => ({
		...e,
		items: t.tasks.filter(e.filter)
	}))), b = /* @__PURE__ */ P(() => t.tasks.filter((e) => e.status === "已完成" && e.completedOn && e.completedOn >= V(_) && e.completedOn <= t.today).length), x = dn({}), S = /* @__PURE__ */ F(""), C = /* @__PURE__ */ F(""), w = /* @__PURE__ */ F(""), T = /* @__PURE__ */ F(""), E = /* @__PURE__ */ F("due");
	function ee(e) {
		return !(V(S) && e.status !== V(S) || V(C) === "高" && e.priority !== "高" || V(C) === "普通" && e.priority !== "普通" || V(w) && (!e.dueDate || e.dueDate < V(w)) || V(T) && (!e.dueDate || e.dueDate > V(T)));
	}
	function te(e) {
		return [...e].sort((e, t) => V(E) === "due" ? (e.dueDate ?? "9999").localeCompare(t.dueDate ?? "9999") : V(E) === "priority" ? (e.priority === "高" ? 0 : 1) - (t.priority === "高" ? 0 : 1) : (t.createdOn ?? "").localeCompare(e.createdOn ?? ""));
	}
	let ne = /* @__PURE__ */ P(() => V(y).map((e) => ({
		...e,
		filtered: te(e.items.filter(ee))
	})));
	function re(e) {
		return e.priority === "高" ? e.urgent ? n()("紧急", "Urgent") : n()("高", "High") : n()("中", "Medium");
	}
	function D(e) {
		return e.priority === "高" ? e.urgent ? "var(--quadrant-first)" : "var(--quadrant-plan)" : "var(--quadrant-urgent)";
	}
	function O(e) {
		let t = V(s).find((e) => e.id !== V(u));
		switch (e.key) {
			case "Home":
				I(u, V(s)[0].id, !0);
				break;
			case "End":
				I(u, V(s)[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				I(u, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + V(u))?.focus();
	}
	async function ie(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), I(g, (e) => {
			let t = V(c).find((e) => e.id === i)?.label;
			return e(`${n.title}已移至「${t}」`, `Moved ${n.title} to ${t}`);
		}), await Ri(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function ae(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function oe(e) {
		I(f, e, !0), await Ri(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function k() {
		let e = V(f);
		I(f, void 0), await Ri(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function se(e, t, n) {
		n.focus({ preventScroll: !0 }), I(m, e, !0), I(h, t, !0), await Ri(), V(p)?.showModal();
	}
	function ce(e) {
		if (!V(m) || !V(p)) return;
		let t = document.getElementById("pw-item-" + V(m).id)?.querySelector("button");
		t && (V(p).close(), ie(t, V(m), {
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
			}), I(g, (t) => t(`${e.title}已恢复为「${n}」`, `Restored ${e.title} to ${Ms(t, n)}`));
		} else t.update(e.id, {
			status: "已完成",
			statusBeforeCompletion: n
		}), I(g, (t) => t(`${e.title}已完成`, `Completed ${e.title}`));
	}
	var ue = Ng(), A = wn(ue), de = R(A, !0), fe = z(A, 2), pe = L(fe), j = L(pe), me = L(j), he = R(me, !0);
	zo(me, (e) => l(e), () => l());
	var ge = R(z(me, 2), !0);
	N(j);
	var _e = z(j, 2);
	$a(L(_e), () => t.toolbar), N(_e), N(pe);
	var M = z(pe, 2), ve = L(M);
	q(ve, 21, () => V(s), (e) => e.id, (e, t) => {
		var n = tg(), r = L(n);
		eo(r, () => V(t).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var i = z(r, 1, !0);
		N(n), B(() => {
			J(n, "id", "pw-view-" + V(t).id), J(n, "aria-controls", "pw-panel-" + V(t).id), J(n, "aria-selected", V(u) === V(t).id), J(n, "tabindex", V(u) === V(t).id ? 0 : -1), G(i, V(t).label);
		}), H("click", n, () => I(u, V(t).id, !0)), H("keydown", n, O), W(e, n);
	}), N(ve);
	var ye = z(ve, 2), be = L(ye), xe = L(be);
	Sm(xe, {
		size: 17,
		"aria-hidden": "true"
	});
	var Se = z(xe, 1, !0);
	N(be);
	var Ce = z(be, 2), we = L(Ce);
	tl(we, {
		size: 18,
		"aria-hidden": "true"
	});
	var Te = z(we, 1, !0);
	N(Ce), N(ye), N(M);
	var Ee = z(M, 2), De = (e) => {
		var n = xa();
		$a(wn(n), () => t.searchResults), W(e, n);
	};
	K(Ee, (e) => {
		t.searchResults && e(De);
	});
	var Oe = z(Ee, 2), ke = L(Oe), Ae = (e) => {
		var r = mg(), i = L(r);
		q(i, 21, () => V(y), (e) => e.id, (e, t) => {
			var r = rg();
			let i;
			var a = L(r);
			eo(L(a), () => V(t).icon, (e, t) => {
				t(e, {
					size: 24,
					"aria-hidden": "true"
				});
			}), N(a);
			var o = z(a, 2), s = L(o), c = R(s, !0), l = z(s, 2), u = R(l, !0), d = z(l, 2), f = (e) => {
				var t = ng(), r = R(t, !0);
				B((e) => G(r, e), [() => n()(`近 7 天完成 ${V(b)} 项`, `${V(b)} completed in the past 7 days`)]), W(e, t);
			};
			K(d, (e) => {
				V(t).id === "done" && e(f);
			}), N(o), N(r), B(() => {
				i = ao(r, "", i, { "--kb-tone": V(t).tone }), G(c, V(t).label), G(u, V(t).items.length);
			}), W(e, r);
		}), N(i);
		var a = z(i, 2), o = L(a), s = L(o);
		{
			let e = /* @__PURE__ */ P(() => n()("任务状态", "Task status"));
			qs(s, {
				get "aria-label"() {
					return V(e);
				},
				get value() {
					return V(S);
				},
				set value(e) {
					I(S, e, !0);
				},
				children: (e, t) => {
					var r = ag(), i = wn(r), a = R(i, !0);
					i.value = i.__value = "", q(z(i), 16, () => Fm, (e) => e, (e, t) => {
						var r = ig(), i = R(r, !0), a = {};
						B((e) => {
							G(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
						}, [() => Ms(n(), t)]), W(e, r);
					}), B((e) => G(a, e), [() => n()("全部状态", "All statuses")]), W(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var c = z(s, 2);
		{
			let e = /* @__PURE__ */ P(() => n()("优先级", "Priority"));
			qs(c, {
				get "aria-label"() {
					return V(e);
				},
				get value() {
					return V(C);
				},
				set value(e) {
					I(C, e, !0);
				},
				children: (e, t) => {
					var r = og(), i = wn(r), a = R(i, !0);
					i.value = i.__value = "";
					var o = z(i), s = R(o, !0);
					o.value = o.__value = "高";
					var c = z(o), l = R(c, !0);
					c.value = c.__value = "普通", B((e, t, n) => {
						G(a, e), G(s, t), G(l, n);
					}, [
						() => n()("全部优先级", "All priorities"),
						() => n()("高优先级", "High priority"),
						() => n()("普通优先级", "Normal priority")
					]), W(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var l = z(c, 2), u = L(l);
		Pc(u, {
			size: 15,
			"aria-hidden": "true"
		});
		var f = z(u, 1, !0), p = z(f);
		Co(p);
		var m = z(p, 2);
		Co(m), N(l), N(o);
		var h = z(o, 2), g = L(h);
		{
			let e = /* @__PURE__ */ P(() => n()("排序", "Sort"));
			qs(g, {
				get "aria-label"() {
					return V(e);
				},
				get value() {
					return V(E);
				},
				set value(e) {
					I(E, e, !0);
				},
				children: (e, t) => {
					var r = og(), i = wn(r), a = R(i, !0);
					i.value = i.__value = "due";
					var o = z(i), s = R(o, !0);
					o.value = o.__value = "priority";
					var c = z(o), l = R(c, !0);
					c.value = c.__value = "created", B((e, t, n) => {
						G(a, e), G(s, t), G(l, n);
					}, [
						() => n()("按截止日期", "By due date"),
						() => n()("按优先级", "By priority"),
						() => n()("按创建时间", "By creation date")
					]), W(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var _ = z(g, 2);
		{
			let e = /* @__PURE__ */ P(() => n()("重置筛选", "Reset filters"));
			zp(_, {
				variant: "outline",
				size: "icon",
				get "aria-label"() {
					return V(e);
				},
				onclick: () => {
					I(S, ""), I(C, ""), I(w, ""), I(T, ""), I(E, "due");
				},
				children: (e, t) => {
					Tm(e, { "aria-hidden": "true" });
				},
				$$slots: { default: !0 }
			});
		}
		N(h), N(a);
		var v = z(a, 2);
		q(v, 21, () => V(ne), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ P(() => V(r).id === "done" ? 3 : 5), a = /* @__PURE__ */ P(() => x[V(r).id] ? V(r).filtered : V(r).filtered.slice(0, V(i)));
			var o = pg();
			let s;
			var c = L(o), l = L(c);
			eo(L(l), () => V(r).icon, (e, t) => {
				t(e, {
					size: 20,
					"aria-hidden": "true"
				});
			}), N(l);
			var u = z(l), f = R(u, !0), p = R(z(u), !0);
			N(c);
			var m = z(c, 2);
			q(m, 21, () => V(a), (e) => e.id, (e, t) => {
				var i = lg(), a = L(i), o = (e) => {
					var t = sg();
					Nh(L(t), {
						size: 18,
						"aria-hidden": "true"
					}), N(t), W(e, t);
				};
				K(a, (e) => {
					V(r).id === "done" && e(o);
				});
				var s = z(a, 2), c = L(s);
				let l;
				var u = R(c, !0), f = z(c, 2), p = L(f);
				let m;
				var h = L(p);
				Pc(h, {
					size: 13,
					"aria-hidden": "true"
				});
				var g = z(h, 1, !0);
				N(p);
				var _ = z(p);
				Jm(L(_), {}), N(_), N(f), N(s);
				var v = z(s, 2), y = (e) => {
					var n = cg();
					let r;
					var i = R(n, !0);
					B((e, t) => {
						r = ao(n, "", r, { "--pill-tone": e }), G(i, t);
					}, [() => D(V(t)), () => re(V(t))]), W(e, n);
				};
				K(v, (e) => {
					V(r).id !== "done" && e(y);
				}), N(i), B((e) => {
					J(i, "id", "pw-item-" + V(t).id), l = ro(c, 1, "", null, l, { "kb-done": V(r).id === "done" }), G(u, V(t).title), m = ro(p, 1, "kb-card-date", null, m, { "kb-overdue": V(r).id === "overdue" }), G(g, e);
				}, [() => V(t).dueDate ? V(d).format(/* @__PURE__ */ new Date(V(t).dueDate + "T12:00")) : n()("无截止", "No due date")]), W(e, i);
			}, (e) => {
				var t = ug(), r = R(t, !0);
				B((e) => G(r, e), [() => n()("暂无任务", "No tasks")]), W(e, t);
			}), N(m);
			var h = z(m, 2), g = (e) => {
				var t = dg(), i = L(t);
				Ih(z(i), {
					size: 14,
					"aria-hidden": "true"
				}), N(t), B((e) => {
					J(t, "aria-controls", "kb-cards-" + V(r).id), J(t, "aria-expanded", !!x[V(r).id]), G(i, `${e ?? ""} `);
				}, [() => x[V(r).id] ? n()("收起", "Show less") : n()(`查看全部 ${V(r).filtered.length} 项`, `View all ${V(r).filtered.length}`)]), H("click", t, () => x[V(r).id] = !x[V(r).id]), W(e, t);
			};
			K(h, (e) => {
				V(r).filtered.length > V(i) && e(g);
			});
			var _ = z(h, 2), v = (e) => {
				let i = /* @__PURE__ */ P(() => V(r).createStatus);
				var a = fg(), o = L(a);
				tl(o, {
					size: 14,
					"aria-hidden": "true"
				});
				var s = z(o, 1, !0);
				N(a), B((e, t) => {
					J(a, "aria-label", e), G(s, t);
				}, [() => n()(`添加${V(i)}任务`, `Add task to ${V(r).label}`), () => n()("添加任务", "Add task")]), H("click", a, ({ currentTarget: e }) => t.createTask({
					priority: "普通",
					urgent: !1
				}, e, V(i))), W(e, a);
			};
			K(_, (e) => {
				V(r).createStatus && e(v);
			}), N(o), B(() => {
				J(o, "aria-labelledby", "kb-title-" + V(r).id), s = ao(o, "", s, { "--kb-tone": V(r).tone }), J(u, "id", "kb-title-" + V(r).id), G(f, V(r).label), G(p, V(r).filtered.length), J(m, "id", "kb-cards-" + V(r).id);
			}), W(e, o);
		}), N(v), N(r), B((e, t, n, r) => {
			J(i, "aria-label", e), G(f, t), J(p, "aria-label", n), J(m, "aria-label", r);
		}, [
			() => n()("任务统计", "Task statistics"),
			() => n()("截止日期：", "Due date:"),
			() => n()("起始日期", "Start date"),
			() => n()("结束日期", "End date")
		]), Po(p, () => V(w), (e) => I(w, e)), Po(m, () => V(T), (e) => I(T, e)), W(e, r);
	};
	K(ke, (e) => {
		V(u) === "status" && !t.searchResults && e(Ae);
	}), N(Oe);
	var je = z(Oe, 2);
	let Me;
	var Ne = L(je), Pe = (e) => {
		var r = Mg(), i = wn(r), a = L(i), s = R(a, !0), l = z(a, 2);
		q(l, 21, () => V(c), (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ P(() => t.tasks.filter((e) => ae(e, V(r))));
			var a = Cg(), s = L(a), c = L(s), l = L(c);
			eo(l, () => V(r).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var u = z(l, 2), p = R(u, !0), m = R(z(u, 2), !0);
			N(c);
			var h = z(c, 2), g = R(h, !0), _ = z(h, 2);
			eg(L(_), { get quadrant() {
				return V(r).id;
			} }), N(_);
			var v = z(_, 2), y = (e) => {
				var t = hg(), r = R(t, !0);
				B((e) => G(r, e), [() => n()(`${V(i).length} 项`, `${V(i).length}`)]), W(e, t);
			};
			K(v, (e) => {
				V(f) && e(y);
			}), N(s);
			var b = z(s, 2), x = (e) => {
				var a = xg(), s = wn(a);
				q(s, 21, () => V(i), (e) => e.id, (e, i) => {
					let a = /* @__PURE__ */ P(() => t.projects.find((e) => e.id === V(i).project));
					var o = yg();
					let s;
					var c = L(o), l = L(c);
					Co(l), N(c);
					var u = z(c, 2), f = L(u), p = R(f, !0), m = z(f, 2), h = (e) => {
						var t = gg(), r = R(t, !0);
						B((e) => G(r, e), [() => V(i).tags?.[0] ? Fs(n(), V(i).tags[0]) : V(a)?.name]), W(e, t);
					};
					K(m, (e) => {
						(V(i).tags?.length || V(a)) && e(h);
					});
					var g = z(m, 2), _ = L(g);
					Pc(_, {
						size: 16,
						"aria-hidden": "true"
					});
					var v = z(_, 2), y = (e) => {
						var t = _g(), r = wn(t), a = R(r, !0), o = z(r, 2), s = R(o);
						B((e, t) => {
							G(a, e), J(o, "datetime", V(i).dueTime ? `${V(i).dueDate}T${V(i).dueTime}` : V(i).dueDate), J(o, "title", V(i).dueDate), G(s, `${t ?? ""}${V(i).dueTime ? ` ${V(i).dueTime}` : ""}`);
						}, [() => n()("截止日期：", "Due date:"), () => V(d).format(/* @__PURE__ */ new Date(V(i).dueDate + "T12:00"))]), W(e, t);
					}, b = (e) => {
						var t = vg(), r = R(t, !0);
						B((e) => G(r, e), [() => n()("未设日期", "No date")]), W(e, t);
					};
					K(v, (e) => {
						V(i).dueDate ? e(y) : e(b, -1);
					}), N(g), um(z(g, 2), {
						size: 16,
						"aria-hidden": "true"
					}), N(u), N(o), B((e, t) => {
						J(o, "id", "pw-item-" + V(i).id), s = ro(o, 1, "", null, s, { completed: V(i).status === "已完成" }), To(l, V(i).status === "已完成"), J(l, "aria-label", e), J(u, "aria-label", t), J(u, "aria-describedby", "pw-due-" + V(i).id), G(p, V(i).title), J(g, "id", "pw-due-" + V(i).id);
					}, [() => (V(i).status === "已完成" ? n()("取消完成 ", "Reopen ") : n()("完成 ", "Complete ")) + V(i).title, () => n()("查看任务 ", "View task ") + V(i).title]), H("change", l, () => le(V(i))), H("click", u, ({ currentTarget: e }) => se(V(i), V(r), e)), W(e, o);
				}, (e) => {
					var t = bg(), i = L(t), a = (e) => {
						eg(e, { get quadrant() {
							return V(r).id;
						} });
					}, s = (e) => {
						o(e, {
							size: 34,
							"aria-hidden": "true"
						});
					};
					K(i, (e) => {
						V(r).id === "urgent" ? e(a) : e(s, -1);
					});
					var c = z(i, 2), l = R(c, !0), u = z(c, 2), d = (e) => {
						var t = vg(), r = R(t, !0);
						B((e) => G(r, e), [() => n()("当前没有紧急的重要任务", "No urgent and important tasks")]), W(e, t);
					};
					K(u, (e) => {
						V(r).id === "first" && e(d);
					});
					var f = z(u, 2), p = (e) => {
						var t = vg(), r = R(t, !0);
						B((e) => G(r, e), [() => n()("可考虑分配给团队成员", "Consider delegating to a teammate")]), W(e, t);
					};
					K(f, (e) => {
						V(r).id === "urgent" && e(p);
					}), N(t), B((e) => G(l, e), [() => n()("暂无任务", "No tasks")]), W(e, t);
				}), N(s);
				var c = z(s, 2), l = L(c), u = L(l);
				tl(u, {
					size: 16,
					"aria-hidden": "true"
				});
				var f = z(u, 1, !0);
				N(l), N(c), B((e, t) => {
					J(s, "id", "pw-quadrant-tasks-" + V(r).id), J(l, "aria-label", e), G(f, t);
				}, [() => n()(`添加任务到${V(r).title}`, `Add task to ${V(r).title}`), () => n()("添加任务", "Add task")]), H("click", l, ({ currentTarget: e }) => t.createTask(V(r), e)), W(e, a);
			}, S = (e) => {
				var t = Sg(), a = L(t), o = R(a, !0), s = z(a, 2), c = L(s);
				Ih(z(c), {
					size: 14,
					"aria-hidden": "true"
				}), N(s), N(t), B((e, t, n) => {
					G(o, e), J(s, "id", "pw-view-all-" + V(r).id), J(s, "aria-label", t), G(c, `${n ?? ""} `);
				}, [
					() => n()(`${V(i).length} 项任务`, `${V(i).length} ${V(i).length === 1 ? "task" : "tasks"}`),
					() => n()(`查看全部${V(r).title}的任务`, `View all tasks in ${V(r).title}`),
					() => n()("查看全部", "View all")
				]), H("click", s, () => oe(V(r).id)), W(e, t);
			};
			K(b, (e) => {
				V(f) ? e(x) : e(S, -1);
			}), N(a), B(() => {
				J(a, "data-quadrant", V(r).id), J(a, "aria-labelledby", "pw-quadrant-" + V(r).id), J(u, "id", "pw-quadrant-" + V(r).id), G(p, V(r).title), G(m, V(r).label), G(g, V(r).detail);
			}), W(e, a);
		}), N(l), N(i);
		var u = z(i, 2), _ = (e) => {
			var t = wg(), r = L(t), i = L(r);
			ym(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = z(i, 1, !0);
			N(r);
			var o = z(r, 2), s = L(o);
			Lc(s, {
				size: 15,
				"aria-hidden": "true"
			});
			var c = z(s, 1, !0);
			N(o), N(t), B((e, t) => {
				G(a, e), G(c, t);
			}, [() => n()("重要且紧急的任务优先处理，重要但不紧急的任务制定计划。", "Do urgent and important work first. Schedule important work that can wait."), () => n()("重置视图", "Reset view")]), H("click", o, k), W(e, t);
		};
		K(u, (e) => {
			V(f) && e(_);
		});
		var v = z(u, 2), y = L(v), b = (e) => {
			var r = jg(), i = L(r), a = R(i, !0), o = z(i, 2), s = R(o), l = z(o, 2), u = (e) => {
				var t = Tg(), n = R(t, !0);
				B(() => G(n, V(m).description)), W(e, t);
			};
			K(l, (e) => {
				V(m).description && e(u);
			});
			var d = z(l, 2), f = (e) => {
				var t = Dg();
				q(t, 20, () => V(m).tags, (e) => e, (e, t) => {
					var r = Eg(), i = R(r, !0);
					B((e) => G(i, e), [() => Fs(n(), t)]), W(e, r);
				}), N(t), B((e) => J(t, "aria-label", e), [() => n()("任务标签", "Task tags")]), W(e, t);
			};
			K(d, (e) => {
				V(m).tags?.length && e(f);
			});
			var _ = z(d, 2), v = (e) => {
				var r = kg(), i = L(r), a = R(i, !0);
				q(z(i, 2), 17, () => V(m).subtasks, Ba, (e, n, r) => {
					var i = Og(), a = L(i);
					Co(a);
					var o = z(a, 1, !0);
					N(i), B(() => {
						To(a, V(n).completed), G(o, V(n).title);
					}), H("change", a, ({ currentTarget: e }) => {
						if (!V(m)?.subtasks) return;
						let n = e.checked;
						t.update(V(m).id, { subtasks: V(m).subtasks.map((e, t) => t === r ? {
							...e,
							completed: n
						} : e) });
					}), W(e, i);
				}), N(r), B((e) => G(a, e), [() => n()("任务清单（子任务）", "Subtasks")]), W(e, r);
			};
			K(_, (e) => {
				V(m).subtasks?.length && e(v);
			});
			var y = z(_, 2), b = L(y), x = z(b);
			Co(x), N(y);
			var S = z(y, 2), C = L(S), w = R(C, !0);
			q(z(C, 2), 17, () => V(c), (e) => e.id, (e, t) => {
				var n = xa(), r = wn(n), i = (e) => {
					var n = Ag(), r = R(n, !0);
					B(() => G(r, V(t).label)), H("click", n, () => ce(V(t))), W(e, n);
				};
				K(r, (e) => {
					V(t).id !== V(h).id && e(i);
				}), W(e, n);
			}), N(S);
			var T = z(S, 2), E = R(T, !0);
			N(r), B((e, t, n, r, i) => {
				G(a, V(m).title), G(s, `${e ?? ""} · ${t ?? ""}`), G(b, `${n ?? ""} `), wo(x, V(m).dueDate ?? ""), G(w, r), G(E, i);
			}, [
				() => t.projects.find((e) => e.id === V(m)?.project)?.name ?? n()("无关联项目", "No project"),
				() => Ms(n(), V(m).status),
				() => n()("截止日期（可选）", "Due date (optional)"),
				() => n()("移至象限", "Move to quadrant"),
				() => n()("关闭", "Close")
			]), H("change", x, ({ currentTarget: e }) => {
				if (!V(m)) return;
				t.update(V(m).id, {
					dueDate: e.value || null,
					...!e.value && { dueTime: void 0 }
				});
				let n = V(m).title;
				I(g, (e) => e(`${n}的截止日期已更新`, `Updated the due date for ${n}`));
			}), H("click", T, () => V(p)?.close()), W(e, r);
		};
		K(y, (e) => {
			V(m) && V(h) && e(b);
		}), N(v), zo(v, (e) => I(p, e), () => V(p)), B((e) => G(s, e), [() => n()("重要·紧急矩阵", "Urgent/important matrix")]), W(e, r);
	};
	K(Ne, (e) => {
		V(u) === "matrix" && !t.searchResults && e(Pe);
	}), N(je), N(fe), B((e, n, r, i, a, o) => {
		G(de, e), G(he, n), G(ge, r), J(ve, "aria-label", i), G(Se, a), G(Te, o), J(Oe, "hidden", V(u) !== "status" || !!t.searchResults), J(je, "hidden", V(u) !== "matrix" || !!t.searchResults), Me = ro(je, 1, "", null, Me, { expanded: V(f) !== void 0 });
	}, [
		() => V(g)?.(n()) ?? "",
		() => n()("任务看板", "Task board"),
		() => n()("安排任务优先级，跟踪工作进度", "Prioritize tasks and track progress"),
		() => n()("任务看板视图", "Task board views"),
		() => n()("任务清单", "Task list"),
		() => n()("新建任务", "New task")
	]), H("click", Ce, ({ currentTarget: e }) => t.createTask({
		priority: "普通",
		urgent: !1
	}, e)), W(e, ue), tt(), a();
}
ca([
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
	#t = /* @__PURE__ */ F(0);
	#n = /* @__PURE__ */ F(0);
	#r = ii || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		Lg || this.#a();
	}
	#i(e) {
		return ii === this.#r ? /* @__PURE__ */ F(e) : Qt(e);
	}
	#a() {
		Lg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of Fg) t[e] = function(...t) {
			return V(this.#t), n[e].apply(this, t);
		};
		for (let r of Ig) t[r] = function(...t) {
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
	let n = /* @__PURE__ */ Y(t, Bg);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Ug);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Kg);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, Yg);
	fs(e, ts(() => n, { get icon() {
		return Jg;
	} }));
}
// src/TaskList.svelte
var Zg = /* @__PURE__ */ U("<small class=\"pw-due-label\"> </small>"), Qg = /* @__PURE__ */ U("<time> </time><!>", 1), $g = /* @__PURE__ */ U("<span> </span>"), e_ = /* @__PURE__ */ U("<button class=\"tl-row-quick\" type=\"button\"><!></button>"), t_ = /* @__PURE__ */ U("<!> <button class=\"tl-row-quick\" type=\"button\"><!></button>", 1), n_ = /* @__PURE__ */ U("<button type=\"button\"> </button>"), r_ = /* @__PURE__ */ U("<li class=\"tl-row\" tabindex=\"-1\"><label class=\"tl-row-select\"><input type=\"checkbox\"/></label> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\"> </button> <!></div></div></li>"), i_ = /* @__PURE__ */ U("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), a_ = /* @__PURE__ */ U("<button type=\"button\"><!><span> </span><span> </span></button>"), o_ = /* @__PURE__ */ U("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), s_ = /* @__PURE__ */ U("<option> </option>"), c_ = /* @__PURE__ */ U("<option> </option><option> </option><!>", 1), l_ = /* @__PURE__ */ U("<option> </option><!>", 1), u_ = /* @__PURE__ */ U("<button class=\"tl-scope\" type=\"button\"> </button>"), d_ = /* @__PURE__ */ U("<option> </option><option> </option><option> </option><option> </option>", 1), f_ = /* @__PURE__ */ U("<option> </option><option> </option><option> </option>", 1), p_ = /* @__PURE__ */ U("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), m_ = /* @__PURE__ */ U("<div class=\"ws-empty\"><!><p> </p><!></div>"), h_ = /* @__PURE__ */ U("<section class=\"ws-panel tl-panel\" aria-labelledby=\"tl-heading\"><header class=\"ws-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!></div></header> <div class=\"tl-page-actions\"><div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!> </button> <button type=\"button\" class=\"tl-add-more\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary> <!></summary> <div class=\"tl-filter-content\"><fieldset><legend> </legend> <!></fieldset> <fieldset><legend> </legend> <!> <!></fieldset> <fieldset><legend> </legend> <!></fieldset> <details class=\"tl-more\"><summary> <!></summary> <label> <!></label> <label> <!></label> <label> <!></label> <button type=\"button\"> </button></details></div></details> <section class=\"tl-workspace\"><div class=\"tl-tools\"><!> <!> <label><input id=\"pw-task-select-page\" type=\"checkbox\"/> </label> <!> <!> <!> <div class=\"tl-layout ws-segmented\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\"><!></button> <!></div></footer></section></div></section>");
function g_(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", i), r = () => Xo(Os, "$language", i), [i, a] = Zo(), o = (e, i = f) => {
		let a = /* @__PURE__ */ P(() => V(s)[ue(i())]);
		var o = r_(), c = L(o), l = L(c);
		Co(l), N(c);
		var u = z(c, 2), d = R(u, !0), p = z(u, 2), m = R(p, !0), h = z(p, 2);
		let g;
		var _ = L(h);
		Pc(_, {
			size: 19,
			"aria-hidden": "true"
		});
		var v = z(_, 2), y = (e) => {
			var a = Qg(), o = wn(a), s = R(o, !0), c = z(o), l = (e) => {
				var t = Zg(), r = R(t, !0);
				B((e) => G(r, e), [() => n()("已到时间", "Due now")]), W(e, t);
			}, u = /* @__PURE__ */ P(() => nh(i(), t.now));
			K(c, (e) => {
				V(u) && e(l);
			}), B((e) => {
				J(o, "datetime", i().dueTime ? `${i().dueDate}T${i().dueTime}` : i().dueDate), G(s, e);
			}, [() => th(i().dueDate, i().dueTime, t.today, r())]), W(e, a);
		}, b = (e) => {
			var t = $g(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("未设日期", "No date")]), W(e, t);
		};
		K(v, (e) => {
			i().dueDate ? e(y) : e(b, -1);
		}), N(h);
		var x = z(h, 2);
		Jm(L(x), {}), N(x);
		var S = z(x, 2);
		let C;
		var w = R(S, !0), T = z(S, 2), E = L(T), ee = (e) => {
			var r = t_(), a = wn(r), o = (e) => {
				var t = e_();
				Vg(L(t), {
					size: 19,
					"aria-hidden": "true"
				}), N(t), B((e) => J(t, "aria-label", e), [() => n()("开始 ", "Start ") + i().title]), H("click", t, () => _e(i())), W(e, t);
			};
			K(a, (e) => {
				i().status === "待办" && e(o);
			});
			var s = z(a, 2);
			qg(L(s), {
				size: 19,
				"aria-hidden": "true"
			}), N(s), B((e) => J(s, "aria-label", e), [() => n()("编辑 ", "Edit ") + i().title]), H("click", s, ({ currentTarget: e }) => t.editTask(i(), e)), W(e, r);
		};
		K(E, (e) => {
			V(a).id === "first" && e(ee);
		});
		var te = z(E, 2);
		um(L(te), {
			size: 20,
			"aria-hidden": "true"
		}), N(te);
		var ne = z(te, 2), O = L(ne), ie = R(O);
		q(z(O, 2), 16, () => Fm.filter((e) => e !== i().status), (e) => e, (e, t) => {
			var r = n_(), a = R(r, !0);
			B((e) => G(a, e), [() => n()(`设为${t}`, `Set to ${Ms(n(), t)}`)]), H("click", r, ({ currentTarget: e }) => {
				e.parentElement && M(i(), t, e.parentElement);
			}), W(e, r);
		}), N(ne), N(T), N(o), B((e, n, r, s, c) => {
			J(o, "id", "pw-item-" + i().id), J(o, "data-tone", V(a).id), To(l, e), J(l, "aria-label", n), J(u, "title", V(a).title), G(d, V(a).rank), G(m, i().title), g = ro(h, 1, "tl-date", null, g, { today: i().dueDate === t.today }), J(x, "title", t.owner), J(x, "aria-label", t.owner), C = ro(S, 1, "tl-tag", null, C, { empty: !i().tags?.length && !V(D)[i().project] }), G(w, r), J(te, "aria-label", s), J(te, "popovertarget", "tl-actions-" + i().id), J(ne, "id", "tl-actions-" + i().id), G(ie, `${c ?? ""}`);
		}, [
			() => re.has(i().id),
			() => n()("选择 ", "Select ") + i().title,
			() => i().tags?.[0] ? Fs(n(), i().tags[0]) : V(D)[i().project],
			() => n()(`更多操作 ${i().title}`, `More actions for ${i().title}`),
			() => n()("编辑任务", "Edit task")
		]), H("change", l, ({ currentTarget: e }) => {
			e.checked ? re.add(i().id) : re.delete(i().id);
		}), H("click", p, ({ currentTarget: e }) => t.editTask(i(), e)), H("click", O, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let n = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(i().id)}"]`);
			n && t.editTask(i(), n);
		}), W(e, o);
	}, s = /* @__PURE__ */ P(() => [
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
			icon: Pc
		},
		{
			id: "urgent",
			title: n()("不重要 · 紧急", "Not important · Urgent"),
			rank: n()("中", "Medium"),
			icon: Uc
		},
		{
			id: "later",
			title: n()("不重要 · 不紧急", "Not important · Not urgent"),
			rank: n()("低", "Low"),
			icon: Wg
		}
	]), c = /* @__PURE__ */ P(() => [
		{
			value: "",
			title: n()("全部", "All"),
			icon: Nh
		},
		{
			value: "待办",
			title: n()("未开始", "To do"),
			icon: Nh
		},
		{
			value: "进行中",
			title: n()("进行中", "In progress"),
			icon: Vg
		},
		{
			value: "已完成",
			title: n()("已完成", "Completed"),
			icon: Nh
		}
	]), l = /* @__PURE__ */ P(() => [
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
	]), u = ns(t, "filter", 15), d = ns(t, "scope", 15, ""), p = ns(t, "project", 15, ""), m = ns(t, "heading", 15), h = /* @__PURE__ */ F(""), g = /* @__PURE__ */ F(""), _ = /* @__PURE__ */ F(""), v = /* @__PURE__ */ F(""), y = /* @__PURE__ */ F("default"), b = /* @__PURE__ */ F(""), x = /* @__PURE__ */ F("priority"), S = /* @__PURE__ */ F("rows"), C = /* @__PURE__ */ F(20), w = /* @__PURE__ */ F(1), T = /* @__PURE__ */ F(void 0), E, ee, te, ne = matchMedia("(min-width: 40rem)").matches, re = new Rg(), D = /* @__PURE__ */ P(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), O = /* @__PURE__ */ P(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), ie = /* @__PURE__ */ P(() => Qm(t.today)), ae = /* @__PURE__ */ P(() => {
		let e = V(h).trim().toLowerCase(), n = t.tasks.filter((n) => Zm(n, d(), t.today) && (!V(g) || $m(n) === V(g)) && A(n, u()) && de(n, V(_)) && (!p() || n.project === p()) && (!V(v) || n.tags?.includes(V(v))) && (!e || [
			n.title,
			n.description,
			V(D)[n.project],
			...n.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return V(y) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), V(y) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, r())), V(y) === "newest" && n.reverse(), V(x) === "priority" && n.sort((e, t) => ue(e) - ue(t)), V(x) === "status" && n.sort((e, t) => Fm.indexOf(e.status) - Fm.indexOf(t.status)), n;
	}), oe = /* @__PURE__ */ P(() => Math.max(1, Math.ceil(V(ae).length / V(C)))), k = /* @__PURE__ */ P(() => Math.min(V(w), V(oe))), se = /* @__PURE__ */ P(() => V(ae).slice((V(k) - 1) * V(C), V(k) * V(C))), ce = /* @__PURE__ */ P(() => V(x) === "none" ? [{
		id: "all",
		title: n()("全部任务", "All tasks"),
		icon: Sm,
		tasks: V(se)
	}] : V(x) === "status" ? Fm.map((e) => ({
		id: e,
		title: Ms(n(), e),
		icon: Nh,
		tasks: V(se).filter((t) => t.status === e)
	})) : V(s).map((e) => ({
		...e,
		tasks: V(se).filter((t) => $m(t) === e.id)
	}))), le = /* @__PURE__ */ P(() => V(se).filter((e) => re.has(e.id)).length);
	function ue(e) {
		return V(s).findIndex((t) => t.id === $m(e));
	}
	function A(e, t) {
		return t === "pending" ? e.status !== "已完成" : !t || e.status === t;
	}
	function de(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= V(ie).monday && e.dueDate <= V(ie).sunday : e.dueDate.startsWith(V(ie).month + "-") : !1 : !0;
	}
	function fe() {
		I(w, 1), re.clear(), I(T, void 0);
	}
	function pe() {
		u(I(g, I(_, p(I(v, I(h, d(""), !0), !0)), !0), !0)), fe();
	}
	function j(e) {
		I(w, e, !0), te.scrollTop = 0;
	}
	async function me(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		V(ae).includes(n) || pe(), await Ri();
		let r = V(ae).indexOf(n);
		r < 0 || (I(w, Math.floor(r / V(C)) + 1), await Ri(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function he(e) {
		for (let t of V(se)) e ? re.add(t.id) : re.delete(t.id);
	}
	async function ge({ currentTarget: e }) {
		let n = Fm.find((t) => t === e.value);
		if (!n) return;
		let r = [...re];
		re.clear();
		try {
			if (t.batchStatus) await t.batchStatus(r, n);
			else for (let e of r) t.setStatus(e, n);
			I(T, (e) => e(`已将 ${r.length} 项任务设为${n}`, `Set ${r.length} ${r.length === 1 ? "task" : "tasks"} to ${Ms(e, n)}`));
		} catch {
			I(T, (e) => e("批量更新失败，任务保持不变。", "Batch update failed. Tasks were not changed."));
		}
		I(b, ""), document.getElementById("pw-task-select-page")?.focus();
	}
	async function _e(e) {
		t.setStatus(e.id, "进行中"), await Ri(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	async function M(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Ri(), (document.getElementById(`pw-item-${e.id}`) ?? m())?.focus();
	}
	var ve = { reveal: me }, ye = h_(), be = L(ye), xe = L(be), Ce = L(xe), we = R(Ce, !0);
	zo(Ce, (e) => m(e), () => m());
	var Te = R(z(Ce), !0);
	N(xe);
	var Ee = z(xe, 2);
	Xm(L(Ee), {
		get reminderBell() {
			return t.reminderBell;
		},
		searchChanged: fe,
		get query() {
			return V(h);
		},
		set query(e) {
			I(h, e, !0);
		}
	}), N(Ee), N(be);
	var De = z(be, 2), Oe = L(De), ke = L(Oe), Ae = L(ke);
	tl(Ae, {
		size: 20,
		"aria-hidden": "true"
	});
	var je = z(Ae, 1, !0);
	N(ke);
	var Me = z(ke, 2);
	Ws(L(Me), {
		size: 18,
		"aria-hidden": "true"
	}), N(Me), zo(Me, (e) => ee = e, () => ee);
	var Ne = z(Me, 2);
	q(Ne, 21, () => V(s), (e) => e.id, (e, n) => {
		var r = n_(), i = R(r, !0);
		B(() => G(i, V(n).title)), H("click", r, () => {
			E.hidePopover(), t.createTask(ee, {
				priority: V(n).id === "first" || V(n).id === "plan" ? "高" : "普通",
				urgent: V(n).id === "first" || V(n).id === "urgent"
			});
		}), W(e, r);
	}), N(Ne), zo(Ne, (e) => E = e, () => E), N(Oe), N(De);
	var Pe = z(De, 2), Fe = L(Pe), Ie = L(Fe), Le = L(Ie);
	Ws(z(Le), {
		size: 16,
		"aria-hidden": "true"
	}), N(Ie);
	var Re = z(Ie, 2), ze = L(Re), Be = L(ze), Ve = R(Be, !0);
	q(z(Be, 2), 17, () => V(s), (e) => e.id, (e, n) => {
		var r = i_(), i = z(L(r)), a = R(i, !0), o = R(z(i), !0);
		N(r), B((e) => {
			J(r, "data-tone", V(n).id), J(r, "aria-pressed", V(g) === V(n).id), G(a, V(n).title), G(o, e);
		}, [() => t.tasks.filter((e) => $m(e) === V(n).id).length]), H("click", r, () => {
			I(g, V(g) === V(n).id ? "" : V(n).id, !0), fe();
		}), W(e, r);
	}), N(ze);
	var He = z(ze, 2), Ue = L(He), We = R(Ue, !0), Ge = z(Ue, 2);
	q(Ge, 17, () => V(c), (e) => e.value, (e, n) => {
		var r = a_(), i = L(r);
		eo(i, () => V(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = z(i), o = R(a, !0), s = R(z(a), !0);
		N(r), B((e) => {
			J(r, "aria-pressed", u() === V(n).value), G(o, V(n).title), G(s, e);
		}, [() => t.tasks.filter((e) => A(e, V(n).value)).length]), H("click", r, () => {
			u(V(n).value), fe();
		}), W(e, r);
	});
	var Ke = z(Ge, 2), qe = (e) => {
		var r = o_(), i = L(r);
		Nh(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = z(i), o = R(a, !0), s = R(z(a), !0);
		N(r), B((e, t) => {
			G(o, e), G(s, t);
		}, [() => u() === "pending" ? n()("待处理", "Pending") : Ms(n(), u()), () => t.tasks.filter((e) => A(e, u())).length]), H("click", r, () => {
			u(""), fe();
		}), W(e, r);
	};
	K(Ke, (e) => {
		(u() === "pending" || u() === "待验收") && e(qe);
	}), N(He);
	var Je = z(He, 2), Ye = L(Je), Xe = R(Ye, !0);
	q(z(Ye, 2), 17, () => V(l), (e) => e.value, (e, n) => {
		var r = a_(), i = L(r);
		Pc(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = z(i), o = R(a, !0), s = R(z(a), !0);
		N(r), B((e) => {
			J(r, "aria-pressed", V(_) === V(n).value), G(o, V(n).title), G(s, e);
		}, [() => V(n).value ? t.tasks.filter((e) => de(e, V(n).value)).length : ""]), H("click", r, () => {
			I(_, V(n).value, !0), fe();
		}), W(e, r);
	}), N(Je);
	var Ze = z(Je, 2), Qe = L(Ze), $e = L(Qe);
	Ws(z($e), {
		size: 15,
		"aria-hidden": "true"
	}), N(Qe);
	var nt = z(Qe, 2), rt = L(nt, !0);
	qs(z(rt), {
		onchange: fe,
		get value() {
			return u();
		},
		set value(e) {
			u(e);
		},
		children: (e, t) => {
			var r = c_(), i = wn(r), a = R(i, !0);
			i.value = i.__value = "";
			var o = z(i), s = R(o, !0);
			o.value = o.__value = "pending", q(z(o), 16, () => Fm, (e) => e, (e, t) => {
				var r = s_(), i = R(r, !0), a = {};
				B((e) => {
					G(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
				}, [() => Ms(n(), t)]), W(e, r);
			}), B((e, t) => {
				G(a, e), G(s, t);
			}, [() => n()("全部状态", "All statuses"), () => n()("待处理", "Pending")]), W(e, r);
		},
		$$slots: { default: !0 }
	}), N(nt);
	var it = z(nt, 2), at = L(it, !0);
	qs(z(at), {
		onchange: fe,
		get value() {
			return p();
		},
		set value(e) {
			p(e);
		},
		children: (e, r) => {
			var i = l_(), a = wn(i), o = R(a, !0);
			a.value = a.__value = "", q(z(a), 17, () => t.projects, (e) => e.id, (e, t) => {
				var n = s_(), r = R(n, !0), i = {};
				B(() => {
					G(r, V(t).name), i !== (i = V(t).id) && (n.value = (n.__value = i) ?? "");
				}), W(e, n);
			}), B((e) => G(o, e), [() => n()("全部项目", "All projects")]), W(e, i);
		},
		$$slots: { default: !0 }
	}), N(it);
	var ot = z(it, 2), st = L(ot, !0);
	qs(z(st), {
		onchange: fe,
		get value() {
			return V(v);
		},
		set value(e) {
			I(v, e, !0);
		},
		children: (e, t) => {
			var r = l_(), i = wn(r), a = R(i, !0);
			i.value = i.__value = "", q(z(i), 16, () => V(O), (e) => e, (e, t) => {
				var r = s_(), i = R(r, !0), a = {};
				B((e) => {
					G(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
				}, [() => Fs(n(), t)]), W(e, r);
			}), B((e) => G(a, e), [() => n()("全部标签", "All tags")]), W(e, r);
		},
		$$slots: { default: !0 }
	}), N(ot);
	var ct = z(ot, 2), lt = R(ct, !0);
	N(Ze), N(Re), N(Fe);
	var ut = z(Fe, 2), dt = L(ut), ft = L(dt), pt = (e) => {
		var t = u_(), r = R(t);
		B((e, n) => {
			J(t, "aria-label", e), G(r, `${n ?? ""} ×`);
		}, [() => n()("清除工作台筛选", "Clear workbench filter"), () => d() === "due" ? n()("今日到期", "Due today") : d() === "urgent" ? n()("紧急待办", "Urgent tasks") : n()("今日完成", "Completed today")]), H("click", t, () => {
			d(""), fe();
		}), W(e, t);
	};
	K(ft, (e) => {
		d() && e(pt);
	});
	var mt = z(ft, 2), ht = (e) => {
		var t = u_(), r = R(t);
		B((e, n) => {
			J(t, "aria-label", e), G(r, `${n ?? ""} ×`);
		}, [() => n()("清除项目筛选", "Clear project filter"), () => V(D)[p()] ?? n()("未知项目", "Unknown project")]), H("click", t, () => {
			p(""), fe();
		}), W(e, t);
	};
	K(mt, (e) => {
		p() && e(ht);
	});
	var gt = z(mt, 2), _t = L(gt);
	Co(_t);
	var vt = z(_t, 1, !0);
	N(gt);
	var yt = z(gt, 2);
	{
		let e = /* @__PURE__ */ P(() => n()("批量操作", "Bulk actions")), t = /* @__PURE__ */ P(() => !re.size);
		qs(yt, {
			get "aria-label"() {
				return V(e);
			},
			get disabled() {
				return V(t);
			},
			onchange: ge,
			get value() {
				return V(b);
			},
			set value(e) {
				I(b, e, !0);
			},
			children: (e, t) => {
				var r = l_(), i = wn(r), a = R(i, !0);
				i.value = i.__value = "", q(z(i), 16, () => Fm, (e) => e, (e, t) => {
					var r = s_(), i = R(r, !0), a = {};
					B((e) => {
						G(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
					}, [() => n()(`设为${t}`, `Set to ${Ms(n(), t)}`)]), W(e, r);
				}), B((e) => G(a, e), [() => n()("批量操作", "Bulk actions")]), W(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var bt = z(yt, 2);
	{
		let e = /* @__PURE__ */ P(() => n()("排序", "Sort"));
		qs(bt, {
			get "aria-label"() {
				return V(e);
			},
			onchange: () => I(w, 1),
			get value() {
				return V(y);
			},
			set value(e) {
				I(y, e, !0);
			},
			children: (e, t) => {
				var r = d_(), i = wn(r), a = R(i, !0);
				i.value = i.__value = "default";
				var o = z(i), s = R(o, !0);
				o.value = o.__value = "deadline";
				var c = z(o), l = R(c, !0);
				c.value = c.__value = "name";
				var u = z(c), d = R(u, !0);
				u.value = u.__value = "newest", B((e, t, n, r) => {
					G(a, e), G(s, t), G(l, n), G(d, r);
				}, [
					() => n()("排序", "Sort"),
					() => n()("截止时间", "Deadline"),
					() => n()("任务名称", "Task name"),
					() => n()("最近添加", "Newest first")
				]), W(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var xt = z(bt, 2);
	{
		let e = /* @__PURE__ */ P(() => n()("分组", "Group"));
		qs(xt, {
			get "aria-label"() {
				return V(e);
			},
			onchange: () => I(w, 1),
			get value() {
				return V(x);
			},
			set value(e) {
				I(x, e, !0);
			},
			children: (e, t) => {
				var r = f_(), i = wn(r), a = R(i, !0);
				i.value = i.__value = "priority";
				var o = z(i), s = R(o, !0);
				o.value = o.__value = "status";
				var c = z(o), l = R(c, !0);
				c.value = c.__value = "none", B((e, t, n) => {
					G(a, e), G(s, t), G(l, n);
				}, [
					() => n()("按优先级", "By priority"),
					() => n()("按状态", "By status"),
					() => n()("不分组", "No grouping")
				]), W(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var St = z(xt, 2), Ct = L(St), wt = L(Ct);
	Sm(wt, {
		size: 19,
		"aria-hidden": "true"
	});
	var Tt = z(wt, 1, !0);
	N(Ct);
	var Et = z(Ct, 2), Dt = L(Et);
	gm(Dt, {
		size: 17,
		"aria-hidden": "true"
	});
	var Ot = z(Dt, 1, !0);
	N(Et), N(St), N(dt);
	var kt = z(dt, 2);
	let At;
	q(kt, 21, () => V(ce).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = p_(), i = L(r), a = L(i);
		eo(a, () => V(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var s = z(a), c = R(s, !0), l = R(z(s), !0);
		N(i);
		var u = z(i, 2);
		q(u, 21, () => V(t).tasks, (e) => e.id, (e, t) => {
			o(e, () => V(t));
		}), N(u), N(r), B((e) => {
			J(r, "data-tone", V(t).id), J(r, "aria-labelledby", "tl-group-" + V(t).id), J(s, "id", "tl-group-" + V(t).id), G(c, V(t).title), G(l, e);
		}, [() => n()(`（${V(t).tasks.length} 项）`, `(${V(t).tasks.length})`)]), W(e, r);
	}, (e) => {
		var t = m_(), r = L(t);
		Sm(r, { "aria-hidden": "true" });
		var i = z(r), a = R(i, !0);
		zp(z(i), {
			variant: "link",
			onclick: pe,
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => n()("清除筛选", "Clear filters")]), W(e, r);
			},
			$$slots: { default: !0 }
		}), N(t), B((e) => G(a, e), [() => n()("没有符合条件的任务", "No matching tasks")]), W(e, t);
	}), N(kt), zo(kt, (e) => te = e, () => te);
	var jt = z(kt, 2), Mt = L(jt), Nt = R(Mt, !0), Pt = z(Mt, 2), Ft = L(Pt), It = R(Ft, !0), Lt = z(Ft, 2);
	Xg(L(Lt), {
		size: 17,
		"aria-hidden": "true"
	}), N(Lt);
	var Rt = z(Lt, 2), zt = R(Rt, !0), Bt = z(Rt, 2);
	Ih(L(Bt), {
		size: 17,
		"aria-hidden": "true"
	}), N(Bt);
	var Vt = z(Bt, 2);
	{
		let e = /* @__PURE__ */ P(() => n()("每页任务数", "Tasks per page"));
		qs(Vt, {
			get "aria-label"() {
				return V(e);
			},
			onchange: () => j(1),
			get value() {
				return V(C);
			},
			set value(e) {
				I(C, e, !0);
			},
			children: (e, t) => {
				var r = xa();
				q(wn(r), 16, () => [
					20,
					50,
					100
				], (e) => e, (e, t) => {
					var r = s_(), i = R(r), a = {};
					B((e) => {
						G(i, `${t ?? ""} / ${e ?? ""}`), a !== (a = t) && (r.value = (r.__value = a) ?? "");
					}, [() => n()("页", "page")]), W(e, r);
				}), W(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	N(Pt), N(jt), N(ut), N(Pe), N(ye), B((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x) => {
		G(we, e), G(Te, t), G(je, n), J(Me, "aria-label", r), Fe.open = ne, G(Le, `${i ?? ""} `), G(Ve, a), G(We, o), G(Xe, s), G($e, `${c ?? ""} `), G(rt, l), G(at, u), G(st, d), G(lt, f), J(ut, "aria-label", p), To(_t, V(se).length > 0 && V(le) === V(se).length), _t.indeterminate = V(le) > 0 && V(le) < V(se).length, _t.disabled = !V(se).length, G(vt, m), J(St, "aria-label", h), J(Ct, "aria-pressed", V(S) === "rows"), G(Tt, g), J(Et, "aria-pressed", V(S) === "cards"), G(Ot, _), At = ro(kt, 1, "tl-groups", null, At, { cards: V(S) === "cards" }), G(Nt, v), G(It, y), J(Lt, "aria-label", b), Lt.disabled = V(k) <= 1, G(zt, V(k)), J(Bt, "aria-label", x), Bt.disabled = V(k) >= V(oe);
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
		() => V(T)?.(n()) ?? n()(`已选择 ${re.size} 项任务`, `${re.size} tasks selected`),
		() => n()(`共 ${V(ae).length} 项`, `${V(ae).length} total`),
		() => n()("上一页", "Previous page"),
		() => n()("下一页", "Next page")
	]), H("click", ke, ({ currentTarget: e }) => t.createTask(e)), H("click", ct, pe), H("change", _t, ({ currentTarget: e }) => he(e.checked)), H("click", Ct, () => I(S, "rows")), H("click", Et, () => I(S, "cards")), H("click", Lt, () => j(V(k) - 1)), H("click", Bt, () => j(V(k) + 1)), W(e, ye);
	var Ht = tt(ve);
	return a(), Ht;
}
ca(["change", "click"]);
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
	let n = /* @__PURE__ */ Y(t, v_);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, x_);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, w_);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, D_);
	fs(e, ts(() => n, { get icon() {
		return E_;
	} }));
}
// src/TaskCreateForm.svelte
var k_ = /* @__PURE__ */ U("<div class=\"pw-task-calendar\"><button type=\"button\" class=\"wp-secondary-action\"> </button> <small> </small></div>"), A_ = /* @__PURE__ */ U("<button type=\"button\"> </button>"), j_ = /* @__PURE__ */ U("<li><span> </span><button type=\"button\"><!></button></li>"), M_ = /* @__PURE__ */ U("<ul class=\"pw-task-subtasks\"></ul>"), N_ = /* @__PURE__ */ U("<option> </option>"), P_ = /* @__PURE__ */ U("<p class=\"ws-form-error\" role=\"alert\"> </p>"), F_ = /* @__PURE__ */ U("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span> <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span> </span> <textarea name=\"description\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend> </legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!> </span> <div><label><input type=\"radio\" name=\"priority\" value=\"高\"/><span> </span></label> <label><input type=\"radio\" name=\"priority\" value=\"普通\"/><span> </span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!> </span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span> </span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span> </span></label></div></div></fieldset> <div class=\"pw-task-schedule\"><label class=\"pw-task-field\"><span> </span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <label class=\"pw-task-field\"><span> </span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span> </span><select name=\"reminderMinutes\"><option> </option><option> </option><option> </option><option> </option><option> </option></select></label> <small> </small></div> <!> <div class=\"pw-task-field\"><label for=\"pw-task-tag\"> </label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\"> </label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" maxlength=\"80\"/><button type=\"button\"><!></button></div></div> <details class=\"pw-task-options\"><summary> <!></summary> <label class=\"pw-task-field\"><span> </span><select name=\"project\"><option> </option><!></select></label></details> <!></div> <footer><button type=\"button\"> </button> <button type=\"submit\"><!> </button></footer></form>");
function I_(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = /* @__PURE__ */ F(dn(Ui(() => t.existing?.title ?? ""))), o = /* @__PURE__ */ F(dn(Ui(() => t.existing?.description ?? ""))), s = /* @__PURE__ */ F(dn(Ui(() => t.existing?.tags?.slice() ?? []))), c = /* @__PURE__ */ F(""), l = dn(Ui(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), u = /* @__PURE__ */ F(""), d = /* @__PURE__ */ F(dn(Ui(() => t.existing?.dueDate ?? ""))), f = /* @__PURE__ */ F(dn(Ui(() => t.existing?.dueTime ?? ""))), p = /* @__PURE__ */ F(dn(Ui(() => String(t.existing?.reminderMinutes ?? "")))), m = /* @__PURE__ */ P(() => t.existing?.dueDate === V(d) && t.existing?.dueTime === V(f) && String(t.existing?.reminderMinutes ?? "") === V(p)), h = /* @__PURE__ */ F(!1), g = /* @__PURE__ */ F(void 0);
	function _(e) {
		let t = e.trim();
		t && !V(s).includes(t) && V(s).push(t), I(c, "");
	}
	function v() {
		let e = V(u).trim();
		e && l.push({
			title: e,
			completed: !1
		}), I(u, "");
	}
	async function y(e) {
		if (e.preventDefault(), !V(a).trim() || V(h)) return;
		_(V(c)), v();
		let n = new FormData(e.currentTarget);
		I(h, !0), I(g, void 0);
		try {
			await t.save({
				title: V(a).trim(),
				project: String(n.get("project") ?? ""),
				priority: n.get("priority") === "高" ? "高" : "普通",
				urgent: n.get("urgent") === "yes",
				dueDate: V(d) || null,
				dueTime: V(d) && V(f) ? V(f) : void 0,
				reminderMinutes: V(d) && V(f) && V(p) !== "" ? Number(V(p)) : null,
				description: V(o).trim(),
				tags: [...V(s)],
				subtasks: l.map((e) => ({ ...e }))
			});
		} catch (e) {
			I(g, e, !0);
		} finally {
			I(h, !1);
		}
	}
	var b = F_(), x = L(b), S = L(x), C = L(S);
	y_(C, {
		size: 32,
		"aria-hidden": "true"
	});
	var w = z(C, 1, !0);
	N(S);
	var T = z(S, 2);
	S_(L(T), {
		size: 22,
		"aria-hidden": "true"
	}), N(T), N(x);
	var E = z(x, 2), ee = L(E), te = L(ee), ne = L(te);
	Se(), N(te);
	var re = z(te, 2);
	Co(re), J(re, "maxlength", 200);
	var D = R(z(re, 2));
	N(ee);
	var O = z(ee, 2), ie = L(O), ae = R(ie, !0), oe = z(ie, 2);
	Fr(oe), J(oe, "maxlength", 500);
	var k = R(z(oe, 2));
	N(O);
	var se = z(O, 2), ce = L(se), le = R(ce, !0), ue = z(ce, 2), A = L(ue), de = L(A);
	T_(de, {
		size: 18,
		"aria-hidden": "true"
	});
	var fe = z(de, 1, !0);
	N(A);
	var pe = z(A, 2), j = L(pe), me = L(j);
	Co(me);
	var he = R(z(me), !0);
	N(j);
	var ge = z(j, 2), _e = L(ge);
	Co(_e);
	var M = R(z(_e), !0);
	N(ge), N(pe), N(ue);
	var ve = z(ue, 2), ye = L(ve), be = L(ye);
	Om(be, {
		size: 18,
		"aria-hidden": "true"
	});
	var xe = z(be, 1, !0);
	N(ye);
	var Ce = z(ye, 2), we = L(Ce), Te = L(we);
	Co(Te);
	var Ee = R(z(Te), !0);
	N(we);
	var De = z(we, 2), Oe = L(De);
	Co(Oe);
	var ke = R(z(Oe), !0);
	N(De), N(Ce), N(ve), N(se);
	var Ae = z(se, 2), je = L(Ae), Me = L(je), Ne = R(Me, !0), Pe = z(Me), Fe = L(Pe);
	Pc(Fe, {
		size: 18,
		"aria-hidden": "true"
	});
	var Ie = z(Fe);
	Co(Ie), N(Pe), N(je);
	var Le = z(je, 2), Re = L(Le), ze = R(Re, !0), Be = z(Re);
	Co(Be), N(Le);
	var Ve = z(Le, 2), He = L(Ve), Ue = R(He, !0), We = z(He), Ge = L(We), Ke = R(Ge, !0);
	Ge.value = Ge.__value = "";
	var qe = z(Ge), Je = R(qe, !0);
	qe.value = qe.__value = "0";
	var Ye = z(qe), Xe = R(Ye, !0);
	Ye.value = Ye.__value = "5";
	var Ze = z(Ye), Qe = R(Ze, !0);
	Ze.value = Ze.__value = "15";
	var $e = z(Ze), nt = R($e, !0);
	$e.value = $e.__value = "60", N(We), uo(We), N(Ve);
	var rt = R(z(Ve, 2), !0);
	N(Ae);
	var it = z(Ae, 2), at = (e) => {
		var r = k_(), i = L(r), a = R(i, !0), o = R(z(i, 2), !0);
		N(r), B((e, t) => {
			i.disabled = !V(m) || V(h), G(a, e), G(o, t);
		}, [() => n()("加入系统日历 (.ics)", "Add to system calendar (.ics)"), () => V(m) ? n()("导入日历后请确认通知已开启；改期不会自动同步。", "Confirm notifications are enabled after importing; rescheduling does not sync automatically.") : n()("请先保存时间和提醒设置，再从任务详情导出。", "Save time and reminder settings before exporting from task details.")]), H("click", i, () => ph(t.existing)), W(e, r);
	};
	K(it, (e) => {
		t.existing?.dueAt != null && e(at);
	});
	var ot = z(it, 2), st = L(ot), ct = R(st, !0), lt = z(st, 2), ut = L(lt);
	O_(ut, {
		size: 18,
		"aria-hidden": "true"
	});
	var dt = z(ut, 2);
	Co(dt), N(lt);
	var ft = z(lt, 2), pt = L(ft);
	q(pt, 16, () => Ps, (e) => e, (e, t) => {
		var r = A_(), i = R(r, !0);
		B((e, t) => {
			J(r, "aria-pressed", e), G(i, t);
		}, [() => V(s).includes(t), () => Fs(n(), t)]), H("click", r, () => {
			V(s).includes(t) ? I(s, V(s).filter((e) => e !== t), !0) : _(t);
		}), W(e, r);
	}), q(z(pt, 2), 16, () => V(s).filter((e) => !Ps.includes(e)), (e) => e, (e, t) => {
		var r = A_(), i = R(r);
		B((e) => {
			J(r, "aria-label", e), G(i, `${t ?? ""} ×`);
		}, [() => n()("移除标签 ", "Remove tag ") + t]), H("click", r, () => I(s, V(s).filter((e) => e !== t), !0)), W(e, r);
	}), N(ft), N(ot);
	var mt = z(ot, 2), ht = L(mt), gt = R(ht, !0), _t = z(ht, 2), vt = (e) => {
		var t = M_();
		q(t, 21, () => l, Ba, (e, t, r) => {
			var i = j_(), a = L(i), o = R(a, !0), s = z(a);
			S_(L(s), {
				size: 16,
				"aria-hidden": "true"
			}), N(s), N(i), B((e) => {
				G(o, V(t).title), J(s, "aria-label", e);
			}, [() => n()("移除子任务 ", "Remove subtask ") + V(t).title]), H("click", s, () => l.splice(r, 1)), W(e, i);
		}), N(t), W(e, t);
	};
	K(_t, (e) => {
		l.length && e(vt);
	});
	var yt = z(_t, 2), bt = L(yt);
	Co(bt);
	var xt = z(bt);
	y_(L(xt), {
		size: 18,
		"aria-hidden": "true"
	}), N(xt), N(yt), N(mt);
	var St = z(mt, 2), Ct = L(St), wt = L(Ct);
	Ws(z(wt), {
		size: 16,
		"aria-hidden": "true"
	}), N(Ct);
	var Tt = z(Ct, 2), Et = L(Tt), Dt = R(Et, !0), Ot = z(Et), kt = L(Ot), At = R(kt, !0);
	kt.value = kt.__value = "", q(z(kt), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = N_(), r = R(n, !0), i = {};
		B(() => {
			G(r, V(t).name), i !== (i = V(t).id) && (n.value = (n.__value = i) ?? "");
		}), W(e, n);
	}), N(Ot);
	var jt;
	uo(Ot), N(Tt), N(St);
	var Mt = z(St, 2), Nt = (e) => {
		var t = P_(), r = R(t, !0);
		B((e) => G(r, e), [() => nc(V(g), n())]), W(e, t);
	};
	K(Mt, (e) => {
		V(g) && e(Nt);
	}), N(E);
	var Pt = z(E, 2), Ft = L(Pt), It = R(Ft, !0), Lt = z(Ft, 2), Rt = L(Lt);
	tm(Rt, {
		size: 18,
		"aria-hidden": "true"
	});
	var zt = z(Rt, 1, !0);
	N(Lt), N(Pt), N(b), B((e, n, r, i, s, c, l, u, p, m, g, _, v, y, b, x, S, C, E, ee, te, O, ie, se, ce, ue, A, de, pe, j, ge, ve, ye) => {
		G(w, e), J(T, "aria-label", n), G(ne, `${r ?? ""} `), J(re, "placeholder", i), G(D, `${V(a).length ?? ""}/200`), G(ae, s), J(oe, "placeholder", c), G(k, `${V(o).length ?? ""}/500`), G(le, l), G(fe, u), To(me, (t.existing ?? t.defaults)?.priority === "高"), G(he, p), To(_e, (t.existing ?? t.defaults)?.priority !== "高"), G(M, m), G(xe, g), To(Te, (t.existing ?? t.defaults)?.urgent === !0), G(Ee, _), To(Oe, (t.existing ?? t.defaults)?.urgent !== !0), G(ke, v), G(Ne, y), G(ze, b), Be.disabled = !V(d), G(Ue, x), We.disabled = !V(d) || !V(f), G(Ke, S), G(Je, C), G(Xe, E), G(Qe, ee), G(nt, te), G(rt, O), G(ct, ie), J(dt, "placeholder", se), G(gt, ce), J(bt, "placeholder", ue), J(xt, "aria-label", A), xt.disabled = de, G(wt, `${pe ?? ""} `), G(Dt, j), G(At, ge), jt !== (jt = t.existing?.project ?? "") && (Ot.value = (Ot.__value = jt) ?? "", lo(Ot, jt)), Ft.disabled = V(h), G(It, ve), Lt.disabled = V(h), G(zt, ye);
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
		() => V(d) && V(f) ? n()(`按工作台时区 ${fh(t.utcOffsetMinutes)} 提醒`, `Reminder in workspace timezone ${fh(t.utcOffsetMinutes)}`) : n()("填写日期和时间后可设置定时提醒", "Set a reminder after entering a date and time"),
		() => n()("任务标签", "Task tags"),
		() => n()("添加标签…", "Add tag…"),
		() => n()("任务清单（子任务）", "Subtasks"),
		() => n()("添加子任务…", "Add subtask…"),
		() => n()("添加子任务", "Add subtask"),
		() => !V(u).trim(),
		() => n()("更多选项", "More options"),
		() => n()("关联项目", "Project"),
		() => n()("无关联项目", "No project"),
		() => n()("取消", "Cancel"),
		() => n()("保存任务", "Save task")
	]), sa("submit", b, y), H("click", T, function(...e) {
		t.close?.apply(this, e);
	}), Po(re, () => V(a), (e) => I(a, e)), Po(oe, () => V(o), (e) => I(o, e)), Po(Ie, () => V(d), (e) => I(d, e)), Po(Be, () => V(f), (e) => I(f, e)), fo(We, () => V(p), (e) => I(p, e)), H("keydown", dt, (e) => {
		e.key === "Enter" && (e.preventDefault(), _(V(c)));
	}), Po(dt, () => V(c), (e) => I(c, e)), H("keydown", bt, (e) => {
		e.key === "Enter" && (e.preventDefault(), v());
	}), Po(bt, () => V(u), (e) => I(u, e)), H("click", xt, v), H("click", Ft, function(...e) {
		t.close?.apply(this, e);
	}), W(e, b), tt(), i();
}
ca(["click", "keydown"]);
// src/DueReminderDialog.svelte
var L_ = /* @__PURE__ */ U("<li><p><strong> </strong><time> </time></p> <div class=\"pw-reminder-actions\"><!> <!></div></li>"), R_ = /* @__PURE__ */ U("<p class=\"ws-form-error\" role=\"alert\"> </p>"), z_ = /* @__PURE__ */ U("<dialog class=\"pw-dialog pw-due-dialog\" aria-labelledby=\"pw-due-dialog-title\"><header class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <h2 id=\"pw-due-dialog-title\"> </h2></header> <ul class=\"pw-due-dialog-list\"></ul> <!> <footer><!></footer></dialog>");
function B_(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = /* @__PURE__ */ F(void 0), o = /* @__PURE__ */ new Set(), s = new Rg(), c = /* @__PURE__ */ P(() => t.dueTasks.filter((e) => s.has(ih(e))));
	fr(() => {
		let e = V(a), n = t.openedAt, r = t.dueTasks;
		if (!e || n === void 0 || (e.open && !V(c).length && e.close(), document.hidden || !document.hasFocus()) || !e.open && document.querySelector("dialog[open], :popover-open, :is(input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])):focus")) return;
		let i = r.filter((e) => e.dueAt > n && !o.has(ih(e)));
		if (i.length) {
			e.open || s.clear();
			for (let e of i) {
				let t = ih(e);
				o.add(t), s.add(t);
			}
			e.open || e.showModal();
		}
	});
	var l = z_(), u = L(l), d = L(u);
	gc(L(d), {
		size: 22,
		"aria-hidden": "true"
	}), N(d);
	var f = R(z(d, 2), !0);
	N(u);
	var p = z(u, 2);
	q(p, 21, () => V(c), (e) => ih(e), (e, r) => {
		var i = L_(), o = L(i), s = L(o), c = R(s, !0), l = z(s), u = R(l, !0);
		N(o);
		var d = z(o, 2), f = L(d);
		{
			let e = /* @__PURE__ */ P(() => n()(`查看任务：${V(r).title}`, `View task: ${V(r).title}`));
			zp(f, {
				variant: "outline",
				get "aria-label"() {
					return V(e);
				},
				onclick: () => {
					V(a)?.close(), t.view(V(r));
				},
				children: (e, t) => {
					Se();
					var r = ba();
					B((e) => G(r, e), [() => n()("查看任务", "View task")]), W(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var p = z(f, 2);
		{
			let e = /* @__PURE__ */ P(() => n()(`确认提醒：${V(r).title}`, `Acknowledge: ${V(r).title}`));
			zp(p, {
				get disabled() {
					return t.acknowledging;
				},
				get "aria-label"() {
					return V(e);
				},
				onclick: () => t.acknowledge(V(r)),
				children: (e, t) => {
					Se();
					var r = ba();
					B((e) => G(r, e), [() => n()("知道了", "Got it")]), W(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		N(d), N(i), B(() => {
			G(c, V(r).title), J(l, "datetime", `${V(r).dueDate}T${V(r).dueTime}`), G(u, V(r).dueTime);
		}), W(e, i);
	}), N(p);
	var m = z(p, 2), h = (e) => {
		var r = R_(), i = R(r, !0);
		B((e) => G(i, e), [() => t.error(n())]), W(e, r);
	};
	K(m, (e) => {
		t.error && e(h);
	});
	var g = z(m, 2);
	zp(L(g), {
		variant: "ghost",
		onclick: () => V(a)?.close(),
		children: (e, t) => {
			Se();
			var r = ba();
			B((e) => G(r, e), [() => n()("稍后处理", "Later")]), W(e, r);
		},
		$$slots: { default: !0 }
	}), N(g), N(l), zo(l, (e) => I(a, e), () => V(a)), B((e) => G(f, e), [() => n()("任务时间到了", "Tasks due now")]), W(e, l), tt(), i();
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
	let n = /* @__PURE__ */ Y(t, H_);
	fs(e, ts(() => n, { get icon() {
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
	let n = /* @__PURE__ */ Y(t, G_);
	fs(e, ts(() => n, { get icon() {
		return W_;
	} }));
}
// src/CalendarSchedule.svelte
var q_ = /* @__PURE__ */ U("<button type=\"button\"> </button>"), J_ = /* @__PURE__ */ U("<button class=\"cs-create\" type=\"button\"><!> </button>"), Y_ = /* @__PURE__ */ U("<span> </span>"), X_ = /* @__PURE__ */ U("<span class=\"cs-event-chip\"> </span>"), Z_ = /* @__PURE__ */ U("<button type=\"button\"><span class=\"cs-day-number\"> </span> <span class=\"cs-cell-events\"></span></button>"), Q_ = /* @__PURE__ */ U("<div class=\"cs-calendar\"><div class=\"cs-weekdays\"></div> <div class=\"cs-grid\"></div></div>"), $_ = /* @__PURE__ */ U("<button type=\"button\"><small> </small><strong> </strong> <span> </span></button>"), e1 = /* @__PURE__ */ U("<div></div>"), t1 = /* @__PURE__ */ U("<!> ", 1), n1 = /* @__PURE__ */ U("<li><time> <!></time><div><strong> </strong><span><!><em> </em></span></div></li>"), r1 = /* @__PURE__ */ U("<li class=\"cs-empty\"> </li>"), i1 = /* @__PURE__ */ U("<div class=\"cs-tools\"><div class=\"cs-period\"><button type=\"button\"><!></button> <strong> </strong> <button type=\"button\"><!></button> <button class=\"cs-today\" type=\"button\"> </button></div> <div class=\"cs-controls\"><div class=\"cs-view-switch\" role=\"group\"></div> <!></div></div> <!> <section class=\"cs-selected\" aria-labelledby=\"cs-selected-title\"><div class=\"cs-section-head\"><h2 id=\"cs-selected-title\"> </h2><a href=\"#schedule\"> <!></a></div> <ul class=\"cs-day-list\"></ul></section>", 1), a1 = /* @__PURE__ */ U("<small> </small>"), o1 = /* @__PURE__ */ U("<li tabindex=\"-1\"><time> <br/><strong> </strong><!></time><i aria-hidden=\"true\"></i><div><strong> </strong><span> <!></span></div><em> </em></li>"), s1 = /* @__PURE__ */ U("<section class=\"cs-timeline-group\"><h3> </h3> <ul class=\"cs-timeline\"></ul></section>"), c1 = /* @__PURE__ */ U("<div class=\"cs-timeline-groups\"></div>"), l1 = /* @__PURE__ */ U("<p class=\"cs-empty\"> </p>"), u1 = /* @__PURE__ */ U("<div class=\"cs-schedule\" id=\"schedule\"><div class=\"cs-scope-tabs\" role=\"group\"></div> <!></div>"), d1 = /* @__PURE__ */ U("<section class=\"cs-panel\"><!></section>");
function f1(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", i), r = () => Xo(Os, "$language", i), [i, a] = Zo(), o = {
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
	}, s = /* @__PURE__ */ P(() => [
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
	]), c = /* @__PURE__ */ P(() => ({
		all: n()("全部", "All"),
		mine: n()("我的日程", "My schedule"),
		team: n()("团队日程", "Team schedule"),
		shared: n()("共享日程", "Shared schedule")
	})), l = /* @__PURE__ */ P(() => ({
		today: n()("今天", "Today"),
		upcoming: n()("即将开始", "Upcoming"),
		ended: n()("已结束", "Ended")
	})), u = [
		"all",
		"mine",
		"team",
		"shared"
	], d = /* @__PURE__ */ P(() => o[r() === "zh-CN" ? "zh-CN" : "en"]), f = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "long"
	})), p = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		month: "long",
		day: "numeric",
		weekday: "long"
	})), m = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		year: "numeric",
		month: "short",
		day: "numeric"
	})), h = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		timeStyle: "short",
		timeZone: "UTC"
	})), g = /* @__PURE__ */ P(() => new Intl.NumberFormat(r())), _ = /* @__PURE__ */ F("month"), v = /* @__PURE__ */ F("all"), y = /* @__PURE__ */ F(dn(Ui(() => t.today))), b = /* @__PURE__ */ F(dn(/* @__PURE__ */ new Date()));
	fr(() => {
		let e = setInterval(() => I(b, /* @__PURE__ */ new Date(), !0), 3e4);
		return () => clearInterval(e);
	});
	let x = /* @__PURE__ */ P(() => S(V(y)));
	function S(e) {
		return /* @__PURE__ */ new Date(`${e}T12:00:00`);
	}
	let C = Rm;
	function w(e) {
		return V(k).filter((t) => t.date === e).sort((e, t) => e.time.localeCompare(t.time));
	}
	function T(e, t) {
		return Array.from({ length: t }, (t, n) => C(e, n));
	}
	function E(e) {
		return e.scope ?? "mine";
	}
	function ee(e) {
		let n = V(b).toTimeString().slice(0, 5);
		return e.date > t.today || e.date === t.today && e.time > n ? "upcoming" : e.date === t.today && e.endTime && e.endTime > n ? "active" : "ended";
	}
	function te(e) {
		let t = ee(e);
		return t === "upcoming" ? n()("待开始", "Upcoming") : t === "active" ? n()("进行中", "In progress") : n()("已结束", "Ended");
	}
	function ne(e) {
		return e === t.today ? n()("今天", "Today") : V(m).format(S(e));
	}
	function re(e) {
		let t = /* @__PURE__ */ new Date(`2000-01-01T${e}Z`);
		return Number.isNaN(t.getTime()) ? e : V(h).format(t);
	}
	function D(e, t) {
		let r = V(p).format(S(e)), i = V(g).format(t);
		return n()(`${r}，${i} 项日程`, `${r}, ${i} ${t === 1 ? "event" : "events"}`);
	}
	function O(e) {
		I(y, e, !0);
	}
	function ie(e) {
		if (V(_) !== "month") {
			O(C(V(y), e * (V(_) === "week" ? 7 : 1)));
			return;
		}
		let t = new Date(V(x).getFullYear(), V(x).getMonth() + e, 1, 12), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
		t.setDate(Math.min(n, V(x).getDate())), O(Lm(t));
	}
	function ae() {
		O(t.today);
	}
	function oe(e) {
		let t = S(e);
		return t.setDate(t.getDate() - (t.getDay() + 6) % 7), Lm(t);
	}
	let k = /* @__PURE__ */ P(() => t.appointments.filter((e) => V(v) === "all" || E(e) === V(v)).filter((e) => {
		let n = t.query.trim().toLowerCase();
		return !n || [
			e.title,
			e.location,
			e.date,
			e.time
		].some((e) => e?.toLowerCase().includes(n));
	})), se = /* @__PURE__ */ P(() => {
		let e = (new Date(V(x).getFullYear(), V(x).getMonth(), 1, 12).getDay() + 6) % 7, t = e + new Date(V(x).getFullYear(), V(x).getMonth() + 1, 0).getDate() > 35 ? 42 : 35;
		return Array.from({ length: t }, (t, n) => {
			let r = new Date(V(x).getFullYear(), V(x).getMonth(), n - e + 1, 12);
			return {
				date: Lm(r),
				day: r.getDate(),
				current: r.getMonth() === V(x).getMonth()
			};
		});
	}), ce = /* @__PURE__ */ P(() => T(oe(V(y)), 7)), le = /* @__PURE__ */ P(() => t.calendar && V(_) === "month" ? V(f).format(V(x)) : V(p).format(S(V(y)))), ue = /* @__PURE__ */ P(() => w(V(y))), A = /* @__PURE__ */ P(() => {
		let e = [...V(k).filter((e) => e.date === t.today)].sort((e, t) => {
			let n = ee(e) !== "ended";
			return n === (ee(t) !== "ended") ? n ? e.time.localeCompare(t.time) : t.time.localeCompare(e.time) : n ? -1 : 1;
		}), n = [...V(k)].filter((e) => e.date > t.today).sort((e, t) => `${e.date}${e.time}`.localeCompare(`${t.date}${t.time}`)), r = [...V(k)].filter((e) => e.date < t.today).sort((e, t) => `${t.date}${t.time}`.localeCompare(`${e.date}${e.time}`));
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
	var de = d1(), fe = L(de), pe = (e) => {
		var r = i1(), i = wn(r), a = L(i), o = L(a);
		Xg(L(o), {
			size: 18,
			"aria-hidden": "true"
		}), N(o);
		var c = z(o, 2), l = R(c, !0), u = z(c, 2);
		Ih(L(u), {
			size: 18,
			"aria-hidden": "true"
		}), N(u);
		var f = z(u, 2), m = R(f, !0);
		N(a);
		var h = z(a, 2), v = L(h);
		q(v, 21, () => V(s), (e) => e.id, (e, t) => {
			var n = q_(), r = R(n, !0);
			B(() => {
				J(n, "aria-pressed", V(_) === V(t).id), G(r, V(t).label);
			}), H("click", n, () => I(_, V(t).id, !0)), W(e, n);
		}), N(v);
		var b = z(v, 2), x = (e) => {
			var r = J_(), i = L(r);
			tl(i, {
				size: 16,
				"aria-hidden": "true"
			});
			var a = z(i, 1, !0);
			N(r), B((e) => G(a, e), [() => n()("新建日程", "New event")]), H("click", r, () => t.create?.(V(y))), W(e, r);
		};
		K(b, (e) => {
			t.create && e(x);
		}), N(h), N(i);
		var C = z(i, 2), T = (e) => {
			var n = Q_(), r = L(n);
			q(r, 21, () => V(d), Ba, (e, t) => {
				var n = Y_(), r = R(n, !0);
				B(() => G(r, V(t))), W(e, n);
			}), N(r);
			var i = z(r, 2);
			q(i, 21, () => V(se), (e) => e.date, (e, n) => {
				let r = /* @__PURE__ */ P(() => w(V(n).date));
				var i = Z_();
				let a;
				var o = L(i), s = R(o, !0), c = z(o, 2);
				q(c, 21, () => V(r), (e) => e.id, (e, t) => {
					var n = X_(), r = R(n);
					B((e, i) => {
						J(n, "data-tone", e), J(n, "title", V(t).title), G(r, `${i ?? ""} ${V(t).title ?? ""}`);
					}, [() => E(V(t)), () => re(V(t).time)]), W(e, n);
				}), N(c), N(i), B((e, r) => {
					J(i, "aria-label", e), J(i, "aria-pressed", V(y) === V(n).date), a = ro(i, 1, "cs-cell", null, a, {
						adjacent: !V(n).current,
						selected: V(y) === V(n).date,
						current: t.today === V(n).date
					}), G(s, r);
				}, [() => D(V(n).date, V(r).length), () => V(g).format(V(n).day)]), H("click", i, () => O(V(n).date)), W(e, i);
			}), N(i), N(n), B(() => J(n, "aria-label", V(le))), W(e, n);
		}, ee = (e) => {
			let r = /* @__PURE__ */ P(() => V(_) === "week" ? V(ce) : [V(y)]);
			var i = e1();
			let a;
			q(i, 20, () => V(r), (e) => e, (e, r) => {
				let i = /* @__PURE__ */ P(() => w(r).length), a = /* @__PURE__ */ P(() => V(g).format(V(i)));
				var o = $_();
				let s;
				var c = L(o), l = R(c, !0), u = z(c), f = R(u, !0), p = R(z(u, 2), !0);
				N(o), B((e, n, i, a) => {
					J(o, "aria-label", e), J(o, "aria-pressed", r === V(y)), s = ro(o, 1, "", null, s, {
						selected: r === V(y),
						current: r === t.today
					}), G(l, n), G(f, i), G(p, a);
				}, [
					() => D(r, V(i)),
					() => V(d)[(S(r).getDay() + 6) % 7],
					() => r.slice(8),
					() => n()(`${V(a)} 项`, `${V(a)} ${V(i) === 1 ? "event" : "events"}`)
				]), H("click", o, () => O(r)), W(e, o);
			}), N(i), B(() => a = ro(i, 1, "cs-range-grid", null, a, { single: V(_) === "day" })), W(e, i);
		};
		K(C, (e) => {
			V(_) === "month" ? e(T) : e(ee, -1);
		});
		var ne = z(C, 2), oe = L(ne), k = L(oe), A = R(k), de = z(k), fe = L(de);
		Kp(z(fe), {
			size: 14,
			"aria-hidden": "true"
		}), N(de), N(oe);
		var pe = z(oe, 2);
		q(pe, 21, () => V(ue), (e) => e.id, (e, t) => {
			var n = n1(), r = L(n), i = L(r, !0), a = z(i), o = (e) => {
				var n = ba();
				B((e) => G(n, `–${e ?? ""}`), [() => re(V(t).endTime)]), W(e, n);
			};
			K(a, (e) => {
				V(t).endTime && e(o);
			}), N(r);
			var s = z(r), c = L(s), l = R(c, !0), u = z(c), d = L(u), f = (e) => {
				var n = t1(), r = wn(n);
				K_(r, {
					size: 14,
					"aria-hidden": "true"
				});
				var i = z(r, 1, !0);
				B(() => G(i, V(t).location)), W(e, n);
			};
			K(d, (e) => {
				V(t).location && e(f);
			});
			var p = R(z(d), !0);
			N(u), N(s), N(n), B((e, a, o) => {
				J(n, "data-tone", e), J(r, "datetime", `${V(t).date}T${V(t).time}`), G(i, a), G(l, V(t).title), G(p, o);
			}, [
				() => E(V(t)),
				() => re(V(t).time),
				() => te(V(t))
			]), W(e, n);
		}, (e) => {
			var t = r1(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("这一天暂无日程", "No events on this day")]), W(e, t);
		}), N(pe), N(ne), B((e, t, n, r, i, a, s) => {
			J(o, "aria-label", e), G(l, V(le)), J(u, "aria-label", t), G(m, n), J(v, "aria-label", r), G(A, `${i ?? ""} · ${a ?? ""}`), G(fe, `${s ?? ""} `);
		}, [
			() => n()("上一个时段", "Previous period"),
			() => n()("下一个时段", "Next period"),
			() => n()("今天", "Today"),
			() => n()("日历视图", "Calendar view"),
			() => V(y) === t.today ? n()("今日日程", "Today's schedule") : n()("当天日程", "Daily schedule"),
			() => V(p).format(S(V(y))),
			() => n()("全部", "All events")
		]), H("click", o, () => ie(-1)), H("click", u, () => ie(1)), H("click", f, ae), W(e, r);
	}, j = (e) => {
		var t = u1(), r = L(t);
		q(r, 20, () => u, (e) => e, (e, t) => {
			var n = q_(), r = R(n, !0);
			B(() => {
				J(n, "aria-pressed", V(v) === t), G(r, V(c)[t]);
			}), H("click", n, () => I(v, t, !0)), W(e, n);
		}), N(r);
		var i = z(r, 2), a = (e) => {
			var t = c1();
			q(t, 23, () => V(A), (e) => e.id, (e, t, n) => {
				var r = s1(), i = L(r), a = R(i, !0), o = z(i, 2);
				q(o, 21, () => V(t).items, (e) => e.id, (e, t) => {
					var n = o1(), r = L(n), i = L(r, !0), a = z(i, 2), o = R(a, !0), s = z(a), l = (e) => {
						var n = a1(), r = R(n);
						B((e) => G(r, `–${e ?? ""}`), [() => re(V(t).endTime)]), W(e, n);
					};
					K(s, (e) => {
						V(t).endTime && e(l);
					}), N(r);
					var u = z(r, 2), d = L(u), f = R(d, !0), p = z(d), m = L(p, !0), h = z(m), g = (e) => {
						var n = ba();
						B(() => G(n, `· ${V(t).location ?? ""}`)), W(e, n);
					};
					K(h, (e) => {
						V(t).location && e(g);
					}), N(p), N(u);
					var _ = R(z(u), !0);
					N(n), B((e, a, s, c, l) => {
						J(n, "id", "pw-item-" + V(t).id), J(n, "data-tone", e), J(r, "datetime", `${V(t).date}T${V(t).time}`), G(i, a), G(o, s), G(f, V(t).title), G(m, c), G(_, l);
					}, [
						() => E(V(t)),
						() => ne(V(t).date),
						() => re(V(t).time),
						() => V(c)[E(V(t))] ?? V(c).mine,
						() => te(V(t))
					]), W(e, n);
				}), N(o), N(r), B(() => {
					J(r, "aria-labelledby", "cs-group-" + V(n)), J(i, "id", "cs-group-" + V(n)), G(a, V(l)[V(t).id]);
				}), W(e, r);
			}), N(t), W(e, t);
		}, o = (e) => {
			var t = l1(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("暂无匹配的日程", "No matching events")]), W(e, t);
		};
		K(i, (e) => {
			V(A).length ? e(a) : e(o, -1);
		}), N(t), B((e) => J(r, "aria-label", e), [() => n()("日程范围", "Schedule scope")]), W(e, t);
	};
	K(fe, (e) => {
		t.calendar ? e(pe) : e(j, -1);
	}), N(de), B((e) => J(de, "aria-label", e), [() => t.calendar ? n()("日历", "Calendar") : n()("日程安排", "Schedule")]), W(e, de), tt(), a();
}
ca(["click"]);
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
	let n = /* @__PURE__ */ Y(t, m1);
	fs(e, ts(() => n, { get icon() {
		return p1;
	} }));
}
// src/ProjectBoard.svelte
var g1 = /* @__PURE__ */ U("<time> </time>"), _1 = /* @__PURE__ */ U("<span> </span>"), v1 = /* @__PURE__ */ U("<article class=\"project-card\" tabindex=\"-1\"><div class=\"project-card-title\"><h3> </h3><span> </span></div> <progress max=\"100\"></progress> <p> </p> <footer><span> </span><!></footer> <a class=\"project-task-link\"> </a></article>"), y1 = /* @__PURE__ */ U("<p class=\"project-empty\"> </p>"), b1 = /* @__PURE__ */ U("<section><header><h2><!> </h2><span> </span></header> <div class=\"project-cards\"></div></section>"), x1 = /* @__PURE__ */ U("<div class=\"project-columns\"></div>"), S1 = /* @__PURE__ */ U("<span class=\"project-no-date\"> </span>"), C1 = /* @__PURE__ */ U("<article class=\"project-list-row\" role=\"listitem\" tabindex=\"-1\"><span class=\"project-list-icon\"><!></span> <div><h2> </h2><p> </p></div> <progress max=\"100\"></progress> <strong> </strong> <!> <a class=\"project-task-link\"> </a></article>"), w1 = /* @__PURE__ */ U("<div class=\"project-list\" role=\"list\"></div>"), T1 = /* @__PURE__ */ U("<section class=\"project-board\"><div class=\"project-toolbar\"><div class=\"ws-segmented\" role=\"group\"><button type=\"button\"><!> </button> <button type=\"button\"><!> </button></div> <button type=\"button\" class=\"project-create\"><!> </button></div> <!></section>");
function E1(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", i), r = () => Xo(Os, "$language", i), [i, a] = Zo(), o = /* @__PURE__ */ F("board"), s = /* @__PURE__ */ P(() => t.query.trim().toLowerCase()), c = /* @__PURE__ */ P(() => V(s) ? t.projects.filter((e) => `${e.name} ${e.detail}`.toLowerCase().includes(V(s))) : t.projects), l = /* @__PURE__ */ P(() => {
		let e = {
			active: [],
			done: [],
			overdue: []
		};
		for (let n of V(c)) {
			let r = Bm(t.tasks, n.id);
			e[r.total > 0 && r.complete === r.total ? "done" : n.dueDate && n.dueDate < t.today ? "overdue" : "active"].push(n);
		}
		return e;
	}), u = /* @__PURE__ */ P(() => [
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
			icon: Nh
		},
		{
			id: "overdue",
			label: n()("延期", "Overdue"),
			tone: "overdue",
			icon: Pc
		}
	]), d = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), f = /* @__PURE__ */ P(() => new Intl.NumberFormat(r())), p = /* @__PURE__ */ P(() => new Intl.NumberFormat(r(), { style: "percent" }));
	function m(e) {
		return e ? V(d).format(/* @__PURE__ */ new Date(e + "T12:00")) : n()("未设置截止日期", "No due date");
	}
	function h(e) {
		return Bm(t.tasks, e.id);
	}
	var g = T1(), _ = L(g), v = L(_), y = L(v), b = L(y);
	gm(b, {
		size: 17,
		"aria-hidden": "true"
	});
	var x = z(b, 1, !0);
	N(y);
	var S = z(y, 2), C = L(S);
	Sm(C, {
		size: 17,
		"aria-hidden": "true"
	});
	var w = z(C, 1, !0);
	N(S), N(v);
	var T = z(v, 2), E = L(T);
	h1(E, {
		size: 17,
		"aria-hidden": "true"
	});
	var ee = z(E, 1, !0);
	N(T), N(_);
	var te = z(_, 2), ne = (e) => {
		var t = x1();
		q(t, 21, () => V(u), (e) => e.id, (e, t) => {
			var r = b1(), i = L(r), a = L(i), o = L(a);
			eo(o, () => V(t).icon, (e, t) => {
				t(e, {
					size: 19,
					"aria-hidden": "true"
				});
			});
			var s = z(o, 1, !0);
			N(a);
			var c = R(z(a), !0);
			N(i);
			var u = z(i, 2);
			q(u, 21, () => V(l)[V(t).id], (e) => e.id, (e, t) => {
				let r = /* @__PURE__ */ P(() => h(V(t)));
				var i = v1(), a = L(i), o = L(a), s = R(o, !0), c = R(z(o), !0);
				N(a);
				var l = z(a, 2), u = z(l, 2), d = R(u, !0), g = z(u, 2), _ = L(g), v = R(_), y = z(_), b = (e) => {
					var n = g1(), r = R(n, !0);
					B((e) => {
						J(n, "datetime", V(t).dueDate), G(r, e);
					}, [() => m(V(t).dueDate)]), W(e, n);
				}, x = (e) => {
					var t = _1(), n = R(t, !0);
					B((e) => G(n, e), [() => m()]), W(e, t);
				};
				K(y, (e) => {
					V(t).dueDate ? e(b) : e(x, -1);
				}), N(g);
				var S = z(g, 2), C = R(S, !0);
				N(i), B((e, n, a, o, u, f, p, m, h) => {
					J(i, "id", "pw-item-" + V(t).id), G(s, V(t).name), G(c, e), wo(l, V(r).percent), J(l, "aria-label", n), G(d, a), G(v, `${o ?? ""}/${u ?? ""} ${f ?? ""}`), J(S, "href", p), J(S, "aria-label", m), G(C, h);
				}, [
					() => V(p).format(V(r).percent / 100),
					() => n()(`${V(t).name}完成度`, `Progress for ${V(t).name}`),
					() => V(t).detail || n()("暂无项目描述", "No project description"),
					() => V(f).format(V(r).complete),
					() => V(f).format(V(r).total),
					() => n()("项任务完成", V(r).total === 1 ? "task complete" : "tasks complete"),
					() => "#tasks?project=" + encodeURIComponent(V(t).id),
					() => n()(`查看${V(t).name}的任务`, `View tasks for ${V(t).name}`),
					() => n()("查看任务", "View tasks")
				]), W(e, i);
			}, (e) => {
				var t = y1(), r = R(t, !0);
				B((e) => G(r, e), [() => n()("暂无项目", "No projects")]), W(e, t);
			}), N(u), N(r), B((e) => {
				ro(r, 1, "project-column project-column-" + V(t).tone), J(r, "aria-labelledby", "project-" + V(t).id), J(a, "id", "project-" + V(t).id), G(s, V(t).label), G(c, e);
			}, [() => V(f).format(V(l)[V(t).id].length)]), W(e, r);
		}), N(t), W(e, t);
	}, re = (e) => {
		var t = w1();
		q(t, 21, () => V(c), (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ P(() => h(V(t)));
			var i = C1(), a = L(i);
			h1(L(a), {
				size: 19,
				"aria-hidden": "true"
			}), N(a);
			var o = z(a, 2), s = L(o), c = R(s, !0), l = R(z(s), !0);
			N(o);
			var u = z(o, 2), d = z(u, 2), f = R(d, !0), g = z(d, 2), _ = (e) => {
				var n = g1(), r = R(n, !0);
				B((e) => {
					J(n, "datetime", V(t).dueDate), G(r, e);
				}, [() => m(V(t).dueDate)]), W(e, n);
			}, v = (e) => {
				var t = S1(), n = R(t, !0);
				B((e) => G(n, e), [() => m()]), W(e, t);
			};
			K(g, (e) => {
				V(t).dueDate ? e(_) : e(v, -1);
			});
			var y = z(g, 2), b = R(y, !0);
			N(i), B((e, n, a, o, s, d) => {
				J(i, "id", "pw-item-" + V(t).id), G(c, V(t).name), G(l, e), wo(u, V(r).percent), J(u, "aria-label", n), G(f, a), J(y, "href", o), J(y, "aria-label", s), G(b, d);
			}, [
				() => V(t).detail || n()("暂无项目描述", "No project description"),
				() => n()(`${V(t).name}完成度`, `Progress for ${V(t).name}`),
				() => V(p).format(V(r).percent / 100),
				() => "#tasks?project=" + encodeURIComponent(V(t).id),
				() => n()(`查看${V(t).name}的任务`, `View tasks for ${V(t).name}`),
				() => n()("查看任务", "View tasks")
			]), W(e, i);
		}, (e) => {
			var t = y1(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("暂无匹配项目", "No matching projects")]), W(e, t);
		}), N(t), W(e, t);
	};
	K(te, (e) => {
		V(o) === "board" ? e(ne) : e(re, -1);
	}), N(g), B((e, t, n, r, i) => {
		J(g, "aria-label", e), J(v, "aria-label", t), J(y, "aria-pressed", V(o) === "board"), G(x, n), J(S, "aria-pressed", V(o) === "list"), G(w, r), G(ee, i);
	}, [
		() => n()("项目看板", "Project board"),
		() => n()("项目视图", "Project view"),
		() => n()("看板", "Board"),
		() => n()("列表", "List"),
		() => n()("新建项目", "New project")
	]), H("click", y, () => I(o, "board")), H("click", S, () => I(o, "list")), H("click", T, function(...e) {
		t.create?.apply(this, e);
	}), W(e, g), tt(), a();
}
ca(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/download.svelte
var D1 = {
	name: "download",
	size: 24,
	node: [
		["path", { d: "M12 15V3" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "m7 10 5 5 5-5" }]
	]
};
D1.node;
var O1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function k1(e, t) {
	let n = /* @__PURE__ */ Y(t, O1);
	fs(e, ts(() => n, { get icon() {
		return D1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle.svelte
var A1 = {
	name: "circle",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]]
};
A1.node;
var j1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function M1(e, t) {
	let n = /* @__PURE__ */ Y(t, j1);
	fs(e, ts(() => n, { get icon() {
		return A1;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/sticky-note.svelte
var N1 = {
	name: "sticky-note",
	size: 24,
	node: [["path", { d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" }], ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5" }]]
};
N1.node;
var P1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function F1(e, t) {
	let n = /* @__PURE__ */ Y(t, P1);
	fs(e, ts(() => n, { get icon() {
		return N1;
	} }));
}
// src/WorkspaceRecords.svelte
var I1 = /* @__PURE__ */ U("<button type=\"button\"> </button>"), L1 = /* @__PURE__ */ U("<div><!> <strong> </strong><span> </span></div>"), R1 = /* @__PURE__ */ U("<div class=\"review-metrics\"></div>"), z1 = /* @__PURE__ */ U("<h2 class=\"records-subtitle\"> </h2>"), B1 = /* @__PURE__ */ U("<p> </p>"), V1 = /* @__PURE__ */ U("<span> </span>"), H1 = /* @__PURE__ */ U("<time> </time>"), U1 = /* @__PURE__ */ U("<button type=\"button\"><!></button>"), W1 = /* @__PURE__ */ U("<a><!></a>"), G1 = /* @__PURE__ */ U("<article class=\"record-row\" tabindex=\"-1\"><span class=\"record-icon\"><!></span> <div class=\"record-main\"><h2> </h2><!></div> <div class=\"record-meta\"><span> </span> <!> <!></div> <div class=\"record-actions\"><!> <!> <button type=\"button\"><!></button> <button type=\"button\"><!></button></div></article>"), K1 = /* @__PURE__ */ U("<button type=\"button\" class=\"ws-add\"><!> </button>"), q1 = /* @__PURE__ */ U("<div class=\"records-empty\"><p> </p> <!></div>"), J1 = /* @__PURE__ */ U("<nav class=\"records-pagination\"><span> </span><button type=\"button\"> </button><span role=\"status\"> </span><button type=\"button\"> </button></nav>"), Y1 = /* @__PURE__ */ U("<section><header class=\"records-toolbar\"><div class=\"ws-segmented\" role=\"group\"></div></header> <!> <!> <div class=\"records-list\"></div> <!></section>");
function X1(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", i), r = () => Xo(Os, "$language", i), [i, a] = Zo(), o = [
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
	], l = /* @__PURE__ */ F("全部"), u = /* @__PURE__ */ F(1), d = /* @__PURE__ */ P(() => t.query.trim().toLowerCase()), f = /* @__PURE__ */ P(() => t.kind === "files" ? o : t.kind === "reviews" ? s : c), p = /* @__PURE__ */ P(() => ({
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
	let h = /* @__PURE__ */ P(() => t.entries.filter((e) => V(d) && ![
		e.title,
		e.detail,
		e.category,
		e.fileName,
		e.date
	].some((e) => e?.toLowerCase().includes(V(d))) ? !1 : V(l) === "全部" ? !0 : t.kind === "files" ? m(e) === V(l) : t.kind === "reviews" ? V(l) === "已完成" == !!e.completed : V(l) === "团队共享" == !!e.shared)), g = /* @__PURE__ */ P(() => Math.max(1, Math.ceil(V(h).length / 6))), _ = /* @__PURE__ */ P(() => Math.min(V(u), V(g))), v = /* @__PURE__ */ P(() => t.kind === "files" ? V(h).slice((V(_) - 1) * 6, V(_) * 6) : V(h));
	fr(() => {
		V(d) !== void 0 && I(u, 1);
	});
	let y = /* @__PURE__ */ P(() => {
		let e = t.today.slice(0, 7), r = (t) => t.date?.slice(0, 7) === e;
		return [
			{
				label: n()("本月复盘", "Reviews this month"),
				value: t.entries.filter(r).length,
				tone: "blue"
			},
			{
				label: V(p).已完成,
				value: t.entries.filter((e) => r(e) && e.completed).length,
				tone: "green"
			},
			{
				label: V(p).进行中,
				value: t.entries.filter((e) => r(e) && !e.completed).length,
				tone: "orange"
			}
		];
	}), b = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		month: "short",
		day: "numeric"
	})), x = /* @__PURE__ */ P(() => new Intl.NumberFormat(r()));
	function S(e) {
		return e === t.today ? n()("今天", "Today") : V(b).format(/* @__PURE__ */ new Date(`${e}T12:00`));
	}
	function C(e) {
		return t.kind === "notes" ? F1 : t.kind === "files" ? pm : e.completed ? tm : M1;
	}
	function w(e) {
		I(l, e, !0), I(u, 1);
	}
	function T(e) {
		t.update({
			...e,
			completed: !e.completed
		});
	}
	var E = Y1(), ee = L(E), te = L(ee);
	q(te, 20, () => V(f), (e) => e, (e, t) => {
		var n = I1(), r = R(n, !0);
		B(() => {
			J(n, "aria-pressed", V(l) === t), G(r, V(p)[t]);
		}), H("click", n, () => w(t)), W(e, n);
	}), N(te), N(ee);
	var ne = z(ee, 2), re = (e) => {
		var t = R1();
		q(t, 21, () => V(y), (e) => e.tone, (e, t) => {
			var n = L1(), r = L(n), i = (e) => {
				Yp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				tm(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				Pc(e, {
					size: 22,
					"aria-hidden": "true"
				});
			};
			K(r, (e) => {
				V(t).tone === "blue" ? e(i) : V(t).tone === "green" ? e(a, 1) : e(o, -1);
			});
			var s = z(r, 2), c = R(s, !0), l = R(z(s), !0);
			N(n), B((e) => {
				ro(n, 1, "review-metric metric-" + V(t).tone), G(c, e), G(l, V(t).label);
			}, [() => V(x).format(V(t).value)]), W(e, n);
		}), N(t), B((e) => J(t, "aria-label", e), [() => n()("复盘统计", "Review statistics")]), W(e, t);
	};
	K(ne, (e) => {
		t.kind === "reviews" && e(re);
	});
	var D = z(ne, 2), O = (e) => {
		var t = z1(), r = R(t, !0);
		B((e) => G(r, e), [() => n()("复盘列表", "Reviews")]), W(e, t);
	};
	K(D, (e) => {
		t.kind === "reviews" && e(O);
	});
	var ie = z(D, 2);
	q(ie, 21, () => V(v), (e) => e.id, (e, r) => {
		let i = /* @__PURE__ */ P(() => C(V(r)));
		var a = G1(), o = L(a);
		eo(L(o), () => V(i), (e, t) => {
			t(e, {
				size: 21,
				"aria-hidden": "true"
			});
		}), N(o);
		var s = z(o, 2), c = L(s), l = R(c, !0), u = z(c), d = (e) => {
			var t = B1(), n = R(t, !0);
			B((e) => G(n, e), [() => [V(r).detail, V(r).fileName === V(r).title ? void 0 : V(r).fileName].filter(Boolean).join(" · ")]), W(e, t);
		};
		K(u, (e) => {
			(V(r).detail || V(r).fileName && V(r).fileName !== V(r).title) && e(d);
		}), N(s);
		var f = z(s, 2), h = L(f), g = R(h, !0), _ = z(h, 2), v = (e) => {
			var t = V1(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("无附件", "No attachment")]), W(e, t);
		};
		K(_, (e) => {
			t.kind === "files" && !V(r).hasAttachment && e(v);
		});
		var y = z(_, 2), b = (e) => {
			var t = H1(), n = R(t, !0);
			B((e) => {
				J(t, "datetime", V(r).date), G(n, e);
			}, [() => S(V(r).date)]), W(e, t);
		};
		K(y, (e) => {
			V(r).date && e(b);
		}), N(f);
		var x = z(f, 2), w = L(x), E = (e) => {
			var t = U1(), i = L(t), a = (e) => {
				tm(e, {
					size: 17,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				M1(e, {
					size: 17,
					"aria-hidden": "true"
				});
			};
			K(i, (e) => {
				V(r).completed ? e(a) : e(o, -1);
			}), N(t), B((e, n) => {
				J(t, "aria-label", e), J(t, "title", n);
			}, [() => V(r).completed ? n()(`标记进行中 ${V(r).title}`, `Mark ${V(r).title} as in progress`) : n()(`完成 ${V(r).title}`, `Complete ${V(r).title}`), () => V(r).completed ? n()("标记进行中", "Mark as in progress") : n()("标记已完成", "Mark as completed")]), H("click", t, () => T(V(r))), W(e, t);
		};
		K(w, (e) => {
			t.kind === "reviews" && e(E);
		});
		var ee = z(w, 2), te = (e) => {
			var t = W1();
			k1(L(t), {
				size: 17,
				"aria-hidden": "true"
			}), N(t), B((e, n, i) => {
				J(t, "href", e), J(t, "download", V(r).fileName || V(r).title), J(t, "aria-label", n), J(t, "title", i);
			}, [
				() => $s.attachment(V(r).id),
				() => n()(`下载 ${V(r).title}`, `Download ${V(r).title}`),
				() => n()("下载", "Download")
			]), W(e, t);
		};
		K(ee, (e) => {
			t.kind === "files" && V(r).hasAttachment && e(te);
		});
		var ne = z(ee, 2);
		qg(L(ne), {
			size: 17,
			"aria-hidden": "true"
		}), N(ne);
		var re = z(ne, 2);
		Jh(L(re), {
			size: 17,
			"aria-hidden": "true"
		}), N(re), N(x), N(a), B((e, t, n, i, o) => {
			J(a, "id", "pw-item-" + V(r).id), G(l, V(r).title), G(g, e), J(ne, "aria-label", t), J(ne, "title", n), J(re, "aria-label", i), J(re, "title", o);
		}, [
			() => V(p)[t.kind === "files" ? m(V(r)) : t.kind === "reviews" ? V(r).completed ? "已完成" : "进行中" : V(r).shared ? "团队共享" : "仅自己"],
			() => n()(`编辑 ${V(r).title}`, `Edit ${V(r).title}`),
			() => n()("编辑", "Edit"),
			() => n()(`删除 ${V(r).title}`, `Delete ${V(r).title}`),
			() => n()("删除", "Delete")
		]), H("click", ne, () => t.edit(V(r))), H("click", re, () => t.remove(V(r))), W(e, a);
	}, (e) => {
		var r = q1(), i = L(r), a = R(i, !0), o = z(i, 2), s = (e) => {
			var r = K1(), i = L(r);
			tl(i, {
				size: 17,
				"aria-hidden": "true"
			});
			var a = z(i, 1, !0);
			N(r), B((e) => G(a, e), [() => t.kind === "files" ? n()("上传", "Upload") : t.kind === "reviews" ? n()("发起复盘", "Start a review") : n()("新建纪要", "New note")]), H("click", r, function(...e) {
				t.create?.apply(this, e);
			}), W(e, r);
		};
		K(o, (e) => {
			!t.entries.length && !V(d) && e(s);
		}), N(r), B((e) => G(a, e), [() => t.entries.length ? n()("没有匹配的记录", "No matching records") : n()("暂无记录", "No records yet")]), W(e, r);
	}), N(ie);
	var ae = z(ie, 2), oe = (e) => {
		var t = J1(), r = L(t), i = R(r, !0), a = z(r), o = R(a, !0), s = z(a), c = R(s), l = z(s), d = R(l, !0);
		N(t), B((e, n, r, s, u, f) => {
			J(t, "aria-label", e), G(i, n), a.disabled = V(_) === 1, G(o, r), G(c, `${s ?? ""} / ${u ?? ""}`), l.disabled = V(_) === V(g), G(d, f);
		}, [
			() => n()("记录分页", "Records pagination"),
			() => n()(`共 ${V(x).format(V(h).length)} 项`, `${V(x).format(V(h).length)} ${V(h).length === 1 ? "record" : "records"}`),
			() => n()("上一页", "Previous"),
			() => V(x).format(V(_)),
			() => V(x).format(V(g)),
			() => n()("下一页", "Next")
		]), H("click", a, () => I(u, V(_) - 1)), H("click", l, () => I(u, V(_) + 1)), W(e, t);
	};
	K(ae, (e) => {
		t.kind === "files" && e(oe);
	}), N(E), B((e, n) => {
		ro(E, 1, "workspace-records workspace-records-" + t.kind), J(E, "aria-label", e), J(te, "aria-label", n);
	}, [() => t.kind === "files" ? n()("资料归档列表", "Archived files") : t.kind === "reviews" ? n()("复盘列表", "Reviews") : n()("工作纪要列表", "Work notes"), () => n()("筛选记录", "Filter records")]), W(e, E), tt(), a();
}
ca(["click"]);
// src/WorkspacePeople.svelte
var Z1 = /* @__PURE__ */ U("<button type=\"button\"> </button>"), Q1 = /* @__PURE__ */ U("<li><span class=\"wp-avatar\" aria-hidden=\"true\"> </span><div class=\"wp-message-body\"><header><strong> </strong><time> </time></header><p> </p><button type=\"button\"> </button></div></li>"), $1 = /* @__PURE__ */ U("<ul class=\"wp-messages\"></ul>"), e0 = /* @__PURE__ */ U("<p class=\"wp-empty\"> </p>"), t0 = /* @__PURE__ */ U("<p class=\"ws-form-error\" role=\"alert\"> </p>"), n0 = /* @__PURE__ */ U("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!> <form class=\"wp-composer\"><label for=\"wp-message\"> </label><textarea id=\"wp-message\" rows=\"3\" maxlength=\"2000\"></textarea><!><div><span> </span><button type=\"submit\"> </button></div></form></section>"), r0 = /* @__PURE__ */ U("<time> </time>"), i0 = /* @__PURE__ */ U("<li><span class=\"wp-notice-mark\" aria-hidden=\"true\">•</span><div><strong> </strong><p> </p></div><!></li>"), a0 = /* @__PURE__ */ U("<ul class=\"wp-notifications\"></ul>"), o0 = /* @__PURE__ */ U("<section class=\"wp-content\"><div class=\"wp-list-head\"><h2> </h2><span> </span></div> <!></section>"), s0 = /* @__PURE__ */ U("<a> </a>"), c0 = /* @__PURE__ */ U("<li><span aria-hidden=\"true\">▤</span><div><strong> </strong><p> <!></p><p> </p></div><!></li>"), l0 = /* @__PURE__ */ U("<ul class=\"wp-files\"></ul>"), u0 = /* @__PURE__ */ U("<div class=\"wp-people\"><nav class=\"wp-tabs\"></nav> <!></div>");
function d0(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", i), r = () => Xo(Os, "$language", i), [i, a] = Zo(), o = ns(t, "messagesEnabled", 3, !0), s = /* @__PURE__ */ P(() => [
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
	]), c = /* @__PURE__ */ F("discussion"), l = /* @__PURE__ */ F(""), u = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(void 0), f = /* @__PURE__ */ P(() => V(d) ? nc(V(d).cause, n()) : ""), p = /* @__PURE__ */ P(() => t.query.trim().toLocaleLowerCase()), m = /* @__PURE__ */ P(() => t.messages.filter((e) => !V(p) || `${e.author} ${e.text}`.toLocaleLowerCase().includes(V(p)))), h = /* @__PURE__ */ P(() => t.people.filter((e) => !V(p) || `${e.title} ${e.detail}`.toLocaleLowerCase().includes(V(p)))), g = /* @__PURE__ */ P(() => t.files.filter((e) => !V(p) || `${e.title} ${e.detail} ${e.fileName ?? ""}`.toLocaleLowerCase().includes(V(p)))), _ = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), {
		dateStyle: "medium",
		timeStyle: "short"
	})), v = /* @__PURE__ */ P(() => new Intl.DateTimeFormat(r(), { dateStyle: "medium" })), y = /* @__PURE__ */ P(() => new Intl.NumberFormat(r())), b = /^\d{4}-\d{2}-\d{2}$/;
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
		return t ? (b.test(e) ? V(v) : V(_)).format(t) : e;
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
	let w = /* @__PURE__ */ P(() => [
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
	].filter((e) => !V(p) || `${e.label} ${e.detail}`.toLocaleLowerCase().includes(V(p))).sort((e, t) => t.timestamp - e.timestamp));
	function T(e) {
		switch (e) {
			case "文档": return n()("文档", "Documents");
			case "图片": return n()("图片", "Images");
			case "代码": return n()("代码", "Code");
			case "其他": return n()("其他", "Other");
			default: return e ?? n()("工作区记录", "Workspace record");
		}
	}
	let E = /* @__PURE__ */ P(() => V(y).format(V(h).length)), ee = /* @__PURE__ */ P(() => V(y).format(V(m).length)), te = /* @__PURE__ */ P(() => V(y).format(V(g).length));
	async function ne(e) {
		e.preventDefault();
		let n = V(l).trim();
		if (n && !V(u)) {
			I(u, !0), I(d, void 0);
			try {
				await t.send(n), V(l).trim() === n && I(l, "");
			} catch (e) {
				I(d, { cause: e }, !0);
			} finally {
				I(u, !1);
			}
		}
	}
	function re(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
		return Math.abs(t) % 360;
	}
	var D = u0(), O = L(D);
	q(O, 21, () => V(s), (e) => e.id, (e, t) => {
		var n = Z1();
		let r;
		var i = R(n, !0);
		B(() => {
			J(n, "aria-pressed", V(c) === V(t).id), r = ro(n, 1, "", null, r, { active: V(c) === V(t).id }), G(i, V(t).label);
		}), H("click", n, () => I(c, V(t).id, !0)), W(e, n);
	}), N(O);
	var ie = z(O, 2), ae = (e) => {
		var r = n0(), i = L(r), a = L(i), o = R(a, !0), s = R(z(a), !0);
		N(i);
		var c = z(i, 2), d = (e) => {
			var r = $1();
			q(r, 21, () => V(m), (e) => e.id, (e, r) => {
				var i = Q1(), a = L(i);
				let o;
				var s = R(a, !0), c = z(a), l = L(c), u = L(l), d = R(u, !0), f = z(u), p = R(f, !0);
				N(l);
				var m = z(l), h = R(m, !0), g = z(m);
				let _;
				var v = R(g);
				N(c), N(i), B((e, t, n, i, c) => {
					o = ao(a, "", o, { "--wp-avatar-hue": e }), G(s, t), G(d, V(r).author), J(f, "datetime", V(r).at), G(p, n), G(h, V(r).text), J(g, "aria-pressed", !!V(r).liked), J(g, "aria-label", i), _ = ro(g, 1, "", null, _, { liked: V(r).liked }), G(v, `♥ ${c ?? ""}`);
				}, [
					() => re(V(r).author),
					() => V(r).author.slice(0, 1),
					() => S(V(r).at),
					() => V(r).liked ? n()("取消点赞", "Unlike") : n()("点赞", "Like"),
					() => V(r).liked ? n()("已赞", "Liked") : n()("点赞", "Like")
				]), H("click", g, () => t.toggleLike(V(r).id)), W(e, i);
			}), N(r), W(e, r);
		}, p = (e) => {
			var t = e0(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("还没有讨论消息，发出第一条消息吧。", "No messages yet. Start the conversation.")]), W(e, t);
		};
		K(c, (e) => {
			V(m).length ? e(d) : e(p, -1);
		});
		var g = z(c, 2), _ = L(g), v = R(_, !0), b = z(_);
		Fr(b);
		var x = z(b), C = (e) => {
			var t = t0(), n = R(t, !0);
			B(() => G(n, V(f))), W(e, t);
		};
		K(x, (e) => {
			V(f) && e(C);
		});
		var w = z(x), T = L(w), te = R(T), D = z(T), O = R(D, !0);
		N(w), N(g), N(r), B((e, t, n, i, a, c, l, u, d) => {
			J(r, "aria-label", e), G(o, t), G(s, n), G(v, i), J(b, "placeholder", a), G(te, `${c ?? ""}/${l ?? ""}`), D.disabled = u, G(O, d);
		}, [
			() => n()("团队讨论", "Team discussion"),
			() => n()("团队讨论", "Team discussion"),
			() => n()(`${V(E)} 位成员 · ${V(ee)} 条消息`, `${V(E)} ${V(h).length === 1 ? "member" : "members"} · ${V(ee)} ${V(m).length === 1 ? "message" : "messages"}`),
			() => n()("发送讨论消息", "Send a discussion message"),
			() => n()("写下消息…", "Write a message…"),
			() => V(y).format(V(l).length),
			() => V(y).format(2e3),
			() => V(u) || !V(l).trim(),
			() => n()("发送消息", "Send message")
		]), sa("submit", g, ne), Po(b, () => V(l), (e) => I(l, e)), W(e, r);
	}, oe = (e) => {
		var t = o0(), r = L(t), i = L(r), a = R(i, !0), o = R(z(i), !0);
		N(r);
		var s = z(r, 2), c = (e) => {
			var t = a0();
			q(t, 21, () => V(w), (e) => e.id, (e, t) => {
				var n = i0(), r = z(L(n)), i = L(r), a = R(i, !0), o = R(z(i), !0);
				N(r);
				var s = z(r), c = (e) => {
					var n = r0(), r = R(n, !0);
					B(() => {
						J(n, "datetime", V(t).datetime), G(r, V(t).labelTime);
					}), W(e, n);
				};
				K(s, (e) => {
					V(t).at && e(c);
				}), N(n), B(() => {
					G(a, V(t).label), G(o, V(t).detail);
				}), W(e, n);
			}), N(t), W(e, t);
		}, l = (e) => {
			var t = e0(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("暂无团队动态", "No team activity yet")]), W(e, t);
		};
		K(s, (e) => {
			V(w).length ? e(c) : e(l, -1);
		}), N(t), B((e, n, r) => {
			J(t, "aria-label", e), G(a, n), G(o, r);
		}, [
			() => n()("团队通知", "Team notifications"),
			() => n()("团队动态", "Team activity"),
			() => n()("来自本地成员、消息与文件记录", "From local member, message, and file records")
		]), W(e, t);
	}, k = (e) => {
		var t = o0(), r = L(t), i = L(r), a = R(i, !0), o = R(z(i), !0);
		N(r);
		var s = z(r, 2), c = (e) => {
			var t = l0();
			q(t, 21, () => V(g), (e) => e.id, (e, t) => {
				var r = c0(), i = z(L(r)), a = L(i), o = R(a, !0), s = z(a), c = L(s), l = z(c), u = (e) => {
					var n = r0(), r = R(n, !0);
					B((e) => {
						J(n, "datetime", V(t).date), G(r, e);
					}, [() => S(V(t).date)]), W(e, n);
				}, d = (e) => {
					var t = ba();
					B((e) => G(t, e), [() => n()("未记录日期", "No date recorded")]), W(e, t);
				};
				K(l, (e) => {
					V(t).date ? e(u) : e(d, -1);
				}), N(s);
				var f = R(z(s), !0);
				N(i);
				var p = z(i), m = (e) => {
					var r = s0(), i = R(r, !0);
					B((e, n) => {
						J(r, "href", e), J(r, "download", V(t).fileName || V(t).title), G(i, n);
					}, [() => $s.attachment(V(t).id), () => n()("下载", "Download")]), W(e, r);
				};
				K(p, (e) => {
					V(t).hasAttachment && e(m);
				}), N(r), B((e) => {
					G(o, V(t).title), G(c, `${e ?? ""} · `), G(f, V(t).detail);
				}, [() => V(t).fileName ?? T(V(t).category)]), W(e, r);
			}), N(t), W(e, t);
		}, l = (e) => {
			var t = e0(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("暂无匹配文件", "No matching files")]), W(e, t);
		};
		K(s, (e) => {
			V(g).length ? e(c) : e(l, -1);
		}), N(t), B((e, n, r) => {
			J(t, "aria-label", e), G(a, n), G(o, r);
		}, [
			() => n()("团队文件", "Team files"),
			() => n()("共享文件", "Shared files"),
			() => n()(`${V(te)} 份`, `${V(te)} ${V(g).length === 1 ? "file" : "files"}`)
		]), W(e, t);
	};
	K(ie, (e) => {
		V(c) === "discussion" ? e(ae) : V(c) === "notifications" ? e(oe, 1) : e(k, -1);
	}), N(D), B((e) => J(O, "aria-label", e), [() => n()("团队协同分区", "Team collaboration sections")]), W(e, D), tt(), a();
}
ca(["click"]);
// src/lib/components/ui/Switch.svelte
var f0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"checked"
]), p0 = /* @__PURE__ */ U("<span class=\"pw-switch\"><input/> <span aria-hidden=\"true\"></span></span>");
function m0(e, t) {
	et(t, !0);
	let n = ns(t, "checked", 15, !1), r = /* @__PURE__ */ Y(t, f0);
	var i = p0(), a = L(i);
	Do(a, () => ({
		...r,
		type: "checkbox",
		role: "switch"
	}), void 0, void 0, void 0, void 0, !0), Se(2), N(i), Fo(a, n), W(e, i), tt();
}
// src/WorkspaceSettings.svelte
var h0 = /* @__PURE__ */ U("<small> </small>"), g0 = /* @__PURE__ */ U("<small role=\"alert\"> </small>"), _0 = /* @__PURE__ */ U("<div class=\"wp-setting-row\"><span><strong> </strong> <small> </small> <!></span> <!></div>"), v0 = /* @__PURE__ */ U("<p class=\"ws-form-error\" role=\"alert\"> </p>"), y0 = /* @__PURE__ */ U("<p role=\"status\"> </p>"), b0 = /* @__PURE__ */ U("<div class=\"wp-settings\"><section class=\"wp-settings-group\" aria-labelledby=\"wp-general-title\"><header><h2 id=\"wp-general-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><input maxlength=\"40\"/></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <div class=\"wp-setting-row wp-language-row\"><span><strong> </strong></span><!></div></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-notification-title\"><header><h2 id=\"wp-notification-title\"> </h2><p> </p></header> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span> <!></div> <!> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label> <label class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></label></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-advanced-title\"><header><h2 id=\"wp-advanced-title\"> </h2><p> </p></header> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div> <div class=\"wp-setting-row\"><span><strong> </strong><small> </small></span><!></div></section> <section class=\"wp-settings-group wp-about\" aria-labelledby=\"wp-about-title\"><header><h2 id=\"wp-about-title\"> </h2><p> </p></header> <p> </p></section> <!> <!> <footer class=\"wp-settings-footer\"><span aria-live=\"polite\"> </span><!></footer></div>");
function x0(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = /* @__PURE__ */ F(dn(Ui(() => t.data.name))), o = /* @__PURE__ */ F(dn(Ui(() => t.data.compact))), s = dn(Ui(() => ({
		tasks: t.data.notifications?.tasks ?? !0,
		messages: t.data.notifications?.messages ?? !0,
		email: t.data.notifications?.email ?? !1
	}))), c = /* @__PURE__ */ F(!1), l = /* @__PURE__ */ F(!1), u = /* @__PURE__ */ F(dn(Ui(() => t.data.startInCalendar ?? !1))), d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(!1), p = /* @__PURE__ */ F(void 0), m = /* @__PURE__ */ F(!1);
	function h(e) {
		return JSON.stringify(e);
	}
	let g = /* @__PURE__ */ P(() => V(a).trim()), _ = /* @__PURE__ */ P(() => ({
		name: V(g),
		compact: V(o),
		notifications: { ...s },
		startInCalendar: V(u)
	})), v = /* @__PURE__ */ F(dn(h(Ui(() => V(_))))), y = /* @__PURE__ */ P(() => h(V(_)) === V(v) ? V(d) ? "saved" : "unchanged" : "dirty");
	async function b() {
		if (V(f) || V(y) !== "dirty") return;
		let e = {
			...V(_),
			notifications: { ...V(_).notifications }
		};
		I(f, !0), I(p, void 0);
		try {
			await t.save(e), I(v, h(e), !0), I(d, !0);
		} catch (e) {
			I(p, (t) => nc(e, t));
		} finally {
			I(f, !1);
		}
	}
	async function x() {
		if (!V(c)) {
			I(c, !0);
			try {
				await t.enableDesktopNotifications() === "granted" && t.setDesktopNotifications(!0);
			} catch (e) {
				I(p, (t) => nc(e, t));
			} finally {
				I(c, !1);
			}
		}
	}
	function S() {
		I(l, !1);
		try {
			let e = oh(n()("个人工作台 · 测试通知", "Workbench · Test notification"), n()("这是一条测试通知，不会影响任务提醒。", "This test notification does not affect task reminders."), "workbench-test");
			e.onerror = () => {
				I(l, !0);
			};
		} catch (e) {
			if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			I(l, !0);
		}
	}
	async function C() {
		if (!V(f)) {
			I(f, !0), I(p, void 0), I(m, !1);
			try {
				let e = zm();
				if (!e) {
					I(m, !0);
					return;
				}
				let r = await $s.me(), i = `${e.tasks.length} ${n()("项任务", "tasks")}, ${e.projects.length} ${n()("个项目", "projects")}, ${e.schedule.length} ${n()("项日程", "events")}, ${e.files.length + e.reviews.length + e.notes.length + e.people.length} ${n()("条记录", "records")}, ${e.messages?.length ?? 0} ${n()("条讨论", "messages")} ${n()("及工作台设置", "and workbench settings")}`;
				window.confirm(n()(`导入到 ${r.email}？\n导入范围：${i}。原浏览器数据不会删除。`, `Import into ${r.email}?\nScope: ${i}. The original browser data will be kept.`)) && await t.importWorkspace(e);
			} catch (e) {
				I(p, e instanceof SyntaxError ? (e) => e("浏览器中的旧版工作台数据格式无效。", "The legacy workbench data in this browser is invalid.") : (t) => nc(e, t), !0);
			} finally {
				I(f, !1);
			}
		}
	}
	function w() {
		try {
			localStorage.removeItem("portico.ssr-svelte.appearance"), window.dispatchEvent(new StorageEvent("storage", { key: "portico.ssr-svelte.appearance" }));
		} catch (e) {
			I(p, (t) => nc(e, t));
		}
	}
	var T = b0(), E = L(T), ee = L(E), te = L(ee), ne = R(te, !0), re = R(z(te), !0);
	N(ee);
	var D = z(ee, 2), O = L(D), ie = L(O), ae = R(ie, !0), oe = R(z(ie), !0);
	N(O), Up(z(O), {}), N(D);
	var k = z(D, 2), se = L(k), ce = L(se), le = R(ce, !0), ue = R(z(ce), !0);
	N(se);
	var A = z(se);
	Co(A), N(k);
	var de = z(k, 2), fe = L(de), pe = L(fe), j = R(pe, !0), me = R(z(pe), !0);
	N(fe), m0(z(fe), {
		get checked() {
			return V(o);
		},
		set checked(e) {
			I(o, e, !0);
		}
	}), N(de);
	var he = z(de, 2), ge = L(he), _e = L(ge), M = R(_e, !0), ve = R(z(_e), !0);
	N(ge), m0(z(ge), {
		get checked() {
			return V(u);
		},
		set checked(e) {
			I(u, e, !0);
		}
	}), N(he);
	var ye = z(he, 2), be = L(ye), xe = R(L(be), !0);
	N(be), Ys(z(be), {}), N(ye), N(E);
	var Ce = z(E, 2), we = L(Ce), Te = L(we), Ee = R(Te, !0), De = R(z(Te), !0);
	N(we);
	var Oe = z(we, 2), ke = L(Oe), Ae = L(ke), je = R(Ae, !0), Me = R(z(Ae), !0);
	N(ke), m0(z(ke), {
		get checked() {
			return s.tasks;
		},
		set checked(e) {
			s.tasks = e;
		}
	}), N(Oe);
	var Ne = z(Oe, 2), Pe = L(Ne), Fe = L(Pe), Ie = R(Fe, !0), Le = R(z(Fe), !0);
	N(Pe);
	var Re = z(Pe, 2), ze = (e) => {
		var t = h0(), r = R(t, !0);
		B((e) => G(r, e), [() => n()("需要受支持的桌面浏览器和 HTTPS 或本地地址。", "Requires a supported desktop browser and HTTPS or a local address.")]), W(e, t);
	}, Be = (e) => {
		var t = h0(), r = R(t, !0);
		B((e) => G(r, e), [() => n()("浏览器已阻止。请在此站点的权限设置中允许通知。", "Blocked by your browser. Allow notifications in this site’s permissions.")]), W(e, t);
	}, Ve = (e) => {
		zp(e, {
			variant: "outline",
			get disabled() {
				return V(c);
			},
			onclick: x,
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => V(c) ? n()("正在请求…", "Requesting…") : n()("开启桌面通知", "Enable desktop notifications")]), W(e, r);
			},
			$$slots: { default: !0 }
		});
	}, He = (e) => {
		{
			let r = /* @__PURE__ */ P(() => n()("浏览器桌面通知", "Browser desktop notifications"));
			m0(e, {
				get "aria-label"() {
					return V(r);
				},
				get checked() {
					return t.desktopNotifications;
				},
				onchange: ({ currentTarget: e }) => t.setDesktopNotifications(e.checked)
			});
		}
	};
	K(Re, (e) => {
		t.desktopNotificationPermission === "unsupported" ? e(ze) : t.desktopNotificationPermission === "denied" ? e(Be, 1) : t.desktopNotificationPermission === "default" ? e(Ve, 2) : e(He, -1);
	}), N(Ne);
	var Ue = z(Ne, 2), We = (e) => {
		var t = _0(), r = L(t), i = L(r), a = R(i, !0), o = z(i, 2), s = R(o, !0), c = z(o, 2), u = (e) => {
			var t = g0(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("发送失败，请检查浏览器和系统的通知设置。", "Could not send a notification. Check your browser and system notification settings.")]), W(e, t);
		};
		K(c, (e) => {
			V(l) && e(u);
		}), N(r), zp(z(r, 2), {
			variant: "outline",
			onclick: S,
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => n()("发送测试通知", "Send test notification")]), W(e, r);
			},
			$$slots: { default: !0 }
		}), N(t), B((e, t) => {
			G(a, e), G(s, t);
		}, [() => n()("测试桌面通知", "Test desktop notification"), () => n()("立即发送一条测试通知，不必等待任务到期。", "Send a test notification now, without waiting for a task to be due.")]), W(e, t);
	};
	K(Ue, (e) => {
		t.desktopNotificationPermission === "granted" && e(We);
	});
	var Ge = z(Ue, 2), Ke = L(Ge), qe = L(Ke), Je = R(qe, !0), Ye = R(z(qe), !0);
	N(Ke), m0(z(Ke), {
		get checked() {
			return s.messages;
		},
		set checked(e) {
			s.messages = e;
		}
	}), N(Ge);
	var Xe = z(Ge, 2), Ze = L(Xe), Qe = L(Ze), $e = R(Qe, !0), nt = R(z(Qe), !0);
	N(Ze), m0(z(Ze), {
		get checked() {
			return s.email;
		},
		set checked(e) {
			s.email = e;
		}
	}), N(Xe), N(Ce);
	var rt = z(Ce, 2), it = L(rt), at = L(it), ot = R(at, !0), st = R(z(at), !0);
	N(it);
	var ct = z(it, 2), lt = L(ct), ut = L(lt), dt = R(ut, !0), ft = R(z(ut), !0);
	N(lt), zp(z(lt), {
		variant: "outline",
		onclick: w,
		children: (e, t) => {
			Se();
			var r = ba();
			B((e) => G(r, e), [() => n()("重置外观", "Reset appearance")]), W(e, r);
		},
		$$slots: { default: !0 }
	}), N(ct);
	var pt = z(ct, 2), mt = L(pt), ht = L(mt), gt = R(ht, !0), _t = R(z(ht), !0);
	N(mt), zp(z(mt), {
		variant: "outline",
		get disabled() {
			return V(f);
		},
		onclick: C,
		children: (e, t) => {
			Se();
			var r = ba();
			B((e) => G(r, e), [() => n()("导入旧版数据", "Import legacy data")]), W(e, r);
		},
		$$slots: { default: !0 }
	}), N(pt), N(rt);
	var vt = z(rt, 2), yt = L(vt), bt = L(yt), xt = R(bt, !0), St = R(z(bt), !0);
	N(yt);
	var Ct = R(z(yt, 2), !0);
	N(vt);
	var wt = z(vt, 2), Tt = (e) => {
		var t = v0(), r = R(t, !0);
		B((e) => G(r, e), [() => V(p)(n())]), W(e, t);
	};
	K(wt, (e) => {
		V(p) && e(Tt);
	});
	var Et = z(wt, 2), Dt = (e) => {
		var t = y0(), r = R(t, !0);
		B((e) => G(r, e), [() => n()("此浏览器没有旧版工作台数据。", "No legacy workbench data was found in this browser.")]), W(e, t);
	};
	K(Et, (e) => {
		V(m) && e(Dt);
	});
	var Ot = z(Et, 2), kt = L(Ot), At = R(kt, !0), jt = z(kt);
	{
		let e = /* @__PURE__ */ P(() => V(f) || V(y) !== "dirty");
		zp(jt, {
			get disabled() {
				return V(e);
			},
			onclick: b,
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => n()("保存设置", "Save settings")]), W(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	N(Ot), N(T), B((e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, ee, te, D, O, ie, k) => {
		G(ne, e), G(re, t), G(ae, n), G(oe, r), G(le, i), G(ue, a), J(A, "aria-label", o), J(A, "placeholder", s), G(j, c), G(me, l), G(M, u), G(ve, d), G(xe, f), G(Ee, p), G(De, m), G(je, h), G(Me, g), G(Ie, _), G(Le, v), G(Je, y), G(Ye, b), G($e, x), G(nt, S), G(ot, C), G(st, w), G(dt, T), G(ft, E), G(gt, ee), G(_t, te), G(xt, D), G(St, O), G(Ct, ie), G(At, k);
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
		() => n()("旧版工作台数据", "Legacy workbench data"),
		() => n()("将此浏览器保留的旧记录导入当前账号", "Import old browser data into this account"),
		() => n()("关于工作台", "About"),
		() => n()("个人工作台 · 本地工作管理工具", "Personal workbench · Work management"),
		() => n()("任务、项目、日程和业务记录按账号保存在服务端。语言与外观偏好保存在此浏览器。", "Tasks, projects, events, and records are stored per account on the server. Language and appearance preferences are stored in this browser."),
		() => V(y) === "saved" ? n()("设置已保存", "Settings saved") : V(y) === "dirty" ? n()("有未保存的更改", "Unsaved changes") : n()("设置未更改", "No changes")
	]), Po(A, () => V(a), (e) => I(a, e)), W(e, T), tt(), i();
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/log-out.svelte
var S0 = {
	name: "log-out",
	size: 24,
	node: [
		["path", { d: "m16 17 5-5-5-5" }],
		["path", { d: "M21 12H9" }],
		["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }]
	]
};
S0.node;
var C0 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function w0(e, t) {
	let n = /* @__PURE__ */ Y(t, C0);
	fs(e, ts(() => n, { get icon() {
		return S0;
	} }));
}
// src/PersonalWorkbench.svelte
var T0 = /* @__PURE__ */ U("<a><!><span> </span></a>"), E0 = /* @__PURE__ */ U("<sup> </sup>"), D0 = /* @__PURE__ */ U("<li><button type=\"button\"><strong> </strong><small> </small></button> <button type=\"button\"> </button></li>"), O0 = /* @__PURE__ */ U("<h3> </h3> <ul></ul>", 1), k0 = /* @__PURE__ */ U("<button type=\"button\"> </button>"), A0 = /* @__PURE__ */ U("<h3> </h3> <!>", 1), j0 = /* @__PURE__ */ U("<p> </p>"), M0 = /* @__PURE__ */ U("<button type=\"button\" class=\"tl-bell\" popovertarget=\"pw-reminders\"><!><!></button> <div id=\"pw-reminders\" popover=\"\" class=\"tl-popover pw-reminder-list\"><h2> </h2> <!> <!> <!></div>", 1), N0 = /* @__PURE__ */ U("<li><button><strong> </strong><small> </small></button></li>"), P0 = /* @__PURE__ */ U("<li class=\"pw-empty\"> </li>"), F0 = /* @__PURE__ */ U("<section class=\"pw-card pw-search-results\"><ul class=\"pw-records\"></ul></section>"), I0 = /* @__PURE__ */ U("<p class=\"pw-muted\" role=\"status\"> </p>"), L0 = /* @__PURE__ */ U("<p class=\"ws-form-error\" role=\"alert\"> </p>"), R0 = /* @__PURE__ */ U("<p class=\"ws-form-error pw-reminder-error\" role=\"alert\"> </p>"), z0 = /* @__PURE__ */ U("<aside aria-labelledby=\"pw-reminder-title\"><div class=\"pw-reminder-message\"><span class=\"pw-reminder-icon\"><!></span> <div><h2 id=\"pw-reminder-title\"> </h2> <p><strong> </strong><span> </span></p></div></div> <div class=\"pw-reminder-actions\"><!> <!> <!></div> <!></aside>"), B0 = /* @__PURE__ */ U("<label class=\"tl-search\"><!><input type=\"search\"/></label> <button type=\"button\" class=\"tl-profile\" popovertarget=\"ws-appearance\"><!></button> <div id=\"ws-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1), V0 = /* @__PURE__ */ U("<button class=\"ws-add\" type=\"button\"><!> </button>"), H0 = /* @__PURE__ */ U("<section class=\"ws-panel\" aria-labelledby=\"pw-workspace-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-workspace-title\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!> <!> <!></div></header> <!></section>"), U0 = /* @__PURE__ */ U("<label> <input name=\"date\" type=\"date\" required=\"\"/></label> <label> <input name=\"time\" type=\"time\" required=\"\"/></label> <label> <input name=\"endTime\" type=\"time\"/></label> <label> <input name=\"location\" maxlength=\"80\"/></label> <label> <select name=\"scope\"><option> </option><option> </option><option> </option></select></label>", 1), W0 = /* @__PURE__ */ U("<label> <input name=\"date\" type=\"date\"/></label>"), G0 = /* @__PURE__ */ U("<option> </option>"), K0 = /* @__PURE__ */ U("<label> <select name=\"category\"></select></label> <label> <input name=\"file\" type=\"file\"/></label>", 1), q0 = /* @__PURE__ */ U("<label> <select name=\"category\"></select></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"completed\"/> </label>", 1), J0 = /* @__PURE__ */ U("<label class=\"pw-check\"><input type=\"checkbox\" name=\"shared\"/> </label>"), Y0 = /* @__PURE__ */ U("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label> <!> <!>", 1), X0 = /* @__PURE__ */ U("<form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <!> <div class=\"pw-actions\"><!><!></div></form>"), Z0 = /* @__PURE__ */ U("<!> <div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!> </a> <div class=\"pw-mobile-actions\"><button class=\"pw-menu\" type=\"button\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> </button></div> <nav class=\"pw-nav pw-nav-desktop\"><!></nav> <div class=\"pw-account-actions\"><button class=\"pw-signout\" type=\"button\"><!> </button></div> <svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg></aside> <main class=\"pw-main\"><!> <!> <p class=\"sr-only\" role=\"status\"> </p> <!> <!></main></div> <!> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\"> </h2><button type=\"button\"> </button></div> <nav class=\"pw-nav\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><!></dialog>", 1);
function Q0(e, t) {
	et(t, !0);
	let n = () => Xo(ks, "$t", r), [r, i] = Zo(), a = (e) => {
		var t = xa();
		q(wn(t), 17, () => V(l), (e) => e.id, (e, t) => {
			var n = T0(), r = L(n);
			eo(r, () => V(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = R(z(r), !0);
			N(n), B(() => {
				J(n, "href", "#" + V(t).id), J(n, "aria-current", V(O) === V(t).id ? "location" : void 0), G(i, V(t).name);
			}), H("click", n, (e) => Xe(e, V(t).id)), W(e, n);
		}), W(e, t);
	}, o = (e) => {
		let t = /* @__PURE__ */ P(() => V(De).length + V(ke).length);
		var r = M0(), i = wn(r), a = L(i);
		gc(a, {
			size: 23,
			"aria-hidden": "true"
		});
		var o = z(a), s = (e) => {
			var n = E0(), r = R(n, !0);
			B(() => G(r, V(t))), W(e, n);
		};
		K(o, (e) => {
			V(t) && e(s);
		}), N(i);
		var c = z(i, 2), l = L(c), u = R(l, !0), d = z(l, 2), f = (e) => {
			var t = O0(), r = wn(t), i = R(r, !0), a = z(r, 2);
			q(a, 21, () => V(De), (e) => e.id, (e, t) => {
				var r = D0(), i = L(r), a = L(i), o = R(a, !0), s = R(z(a), !0);
				N(i);
				var c = z(i, 2), l = R(c, !0);
				N(r), B((e, n, r) => {
					G(o, V(t).title), G(s, e), c.disabled = !!V(Me), J(c, "aria-label", n), G(l, r);
				}, [
					() => ah(V(t), V(y), n()),
					() => n()("确认提醒：", "Acknowledge: ") + V(t).title,
					() => n()("知道了", "Got it")
				]), H("click", i, () => Ke(V(t))), H("click", c, () => Ge(V(t))), W(e, r);
			}), N(a), B((e) => G(i, e), [() => n()("待确认提醒", "Unacknowledged reminders")]), W(e, t);
		};
		K(d, (e) => {
			V(De).length && e(f);
		});
		var p = z(d, 2), m = (e) => {
			var t = A0(), r = wn(t), i = R(r, !0);
			q(z(r, 2), 17, () => V(ke), (e) => e.id, (e, t) => {
				var n = k0(), r = R(n, !0);
				B(() => G(r, V(t).title)), H("click", n, () => Ke(V(t))), W(e, n);
			}), B((e) => G(i, e), [() => n()("按日期到期", "Due by date")]), W(e, t);
		};
		K(p, (e) => {
			V(ke).length && e(m);
		});
		var h = z(p, 2), g = (e) => {
			var t = j0(), r = R(t, !0);
			B((e) => G(r, e), [() => V(Ee) ? n()("没有待处理的提醒", "No pending reminders") : n()("任务提醒已关闭", "Task reminders are off")]), W(e, t);
		};
		K(h, (e) => {
			V(t) || e(g);
		}), N(c), zo(c, (e) => Ae = e, () => Ae), B((e, t) => {
			J(i, "aria-label", e), G(u, t);
		}, [() => n()(`任务提醒 ${V(t)} 项`, `Task reminders: ${V(t)}`), () => n()("任务提醒", "Task reminders")]), W(e, r);
	}, s = (e) => {
		Xm(e, {
			workspace: !0,
			get reminderBell() {
				return o;
			},
			get query() {
				return V(pe);
			},
			set query(e) {
				I(pe, e, !0);
			}
		});
	}, c = (e) => {
		var t = F0(), r = L(t);
		q(r, 21, () => V(me), (e) => e.panel + e.id, (e, t) => {
			var n = N0(), r = L(n), i = L(r), a = R(i, !0), o = R(z(i));
			N(r), N(n), B((e) => {
				G(a, V(t).label), G(o, `${e ?? ""} · ${V(t).detail ?? ""}`);
			}, [() => V(l).find((e) => e.id === V(t).panel)?.name]), H("click", r, () => Ye(V(t).panel, { itemId: V(t).id })), W(e, n);
		}, (e) => {
			var t = P0(), r = R(t, !0);
			B((e) => G(r, e), [() => n()("没有找到匹配项目。", "No matching items.")]), W(e, t);
		}), N(r), N(t), B((e) => J(t, "aria-label", e), [() => n()("搜索结果", "Search results")]), W(e, t);
	}, l = /* @__PURE__ */ P(() => [
		{
			id: "today",
			name: n()("今日工作台", "Today"),
			icon: yc
		},
		{
			id: "tasks",
			name: n()("任务清单", "Task list"),
			icon: Sc
		},
		{
			id: "board",
			name: n()("任务看板", "Task board"),
			icon: Tc
		},
		{
			id: "calendar",
			name: n()("日历视图", "Calendar"),
			icon: Pc
		},
		{
			id: "projects",
			name: n()("项目看板", "Projects"),
			icon: Oc
		},
		{
			id: "files",
			name: n()("资料归档", "Files"),
			icon: jc
		},
		{
			id: "schedule",
			name: n()("日程安排", "Schedule"),
			icon: Pc
		},
		{
			id: "reviews",
			name: n()("复盘中心", "Reviews"),
			icon: Lc
		},
		{
			id: "notes",
			name: n()("工作纪要", "Notes"),
			icon: Bc
		},
		{
			id: "people",
			name: n()("团队协同", "Team"),
			icon: Uc
		},
		{
			id: "settings",
			name: n()("系统设置", "Settings"),
			icon: Kc
		}
	]), u = /* @__PURE__ */ P(() => ({
		tasks: n()("新建任务", "New task"),
		projects: n()("新建项目", "New project"),
		files: n()("上传", "Upload"),
		schedule: n()("新建日程", "New event"),
		reviews: n()("发起复盘", "New review"),
		notes: n()("新建纪要", "New note"),
		people: n()("添加成员", "Add member")
	})), d = /* @__PURE__ */ P(() => ({
		files: n()("分类或来源", "Category or source"),
		reviews: n()("结论与后续行动", "Findings and next steps"),
		notes: n()("要点与待跟进事项", "Key points and follow-ups"),
		people: n()("角色和职责", "Role and responsibilities")
	})), f = /* @__PURE__ */ P(() => ({
		calendar: n()("查看日程安排，规划工作时间", "See upcoming events and plan your time"),
		projects: n()("可视化管理项目进度", "Track project progress"),
		files: n()("统一管理项目资料与文档", "Organize project files and documents"),
		schedule: n()("管理工作日程，合理安排时间", "Manage your work schedule"),
		reviews: n()("总结经验，持续改进", "Capture lessons and next steps"),
		notes: n()("记录会议要点，沉淀知识", "Keep meeting notes and decisions"),
		people: n()("高效协作，共同前进", "Organize team records and discussions"),
		settings: n()("个性化配置，提升效率", "Set up your workbench")
	}));
	function p() {
		let e = location.hash.split("?")[0];
		return V(l).find((t) => "#" + t.id === e)?.id ?? (e === "#mine" ? "tasks" : !e && V(D).startInCalendar ? "calendar" : "today");
	}
	let m = "#tasks?status=pending";
	function h() {
		let e = new URLSearchParams(location.hash.split("?")[1]).get("scope");
		return e === "due" || e === "urgent" || e === "done" ? e : "";
	}
	let g = /* @__PURE__ */ F(dn(Lm())), v = /* @__PURE__ */ F(480), y = /* @__PURE__ */ F(0), b = 0, x = 0, S = /* @__PURE__ */ F(void 0), C = "portico.personal-workbench.desktop-notifications";
	function w() {
		return window.isSecureContext && typeof Notification < "u" ? Notification.permission : "unsupported";
	}
	function T() {
		try {
			return localStorage.getItem(C) === "true";
		} catch {
			return !1;
		}
	}
	let E = /* @__PURE__ */ F(dn(w())), ee = /* @__PURE__ */ F(dn(T())), te = /* @__PURE__ */ F(dn(document.hidden || !document.hasFocus())), ne = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ F(dn(h())), D = /* @__PURE__ */ F(dn({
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
	})), O = /* @__PURE__ */ F(dn(p())), ie = /* @__PURE__ */ F(dn(new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "")), ae = /* @__PURE__ */ F(void 0), oe = /* @__PURE__ */ F(dn(location.hash === m ? "pending" : "")), k = /* @__PURE__ */ F(dn(location.hash === "#board?view=status" ? "status" : "matrix")), se = /* @__PURE__ */ P(() => V(l).find((e) => e.id === V(O))), ce = /* @__PURE__ */ P(() => V(O) in V(f) ? V(O) : null), le = /* @__PURE__ */ P(() => V(O) === "today" || V(O) === "board" || V(O) === "tasks" ? "tasks" : V(O) === "calendar" ? "schedule" : V(O) in V(u) ? V(O) : null), ue = /* @__PURE__ */ F(void 0), A, de, fe = /* @__PURE__ */ F(!1), pe = /* @__PURE__ */ F(""), j = /* @__PURE__ */ P(() => V(pe).trim().toLowerCase()), me = /* @__PURE__ */ P(() => V(j) ? [
		...V(D).tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: Ms(n(), e.status)
		})),
		...V(D).projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...V(D).schedule.map((e) => ({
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
		].flatMap((e) => V(D)[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(V(j))) : []), he, ge, _e, M = /* @__PURE__ */ F(void 0), ve = /* @__PURE__ */ F(void 0), ye = /* @__PURE__ */ F(0), be = /* @__PURE__ */ F("projects"), xe = /* @__PURE__ */ F(0), Ce = /* @__PURE__ */ F(void 0), we = /* @__PURE__ */ F(void 0), Te = /* @__PURE__ */ F(!1), Ee = /* @__PURE__ */ P(() => V(D).notifications?.tasks !== !1), De = /* @__PURE__ */ P(() => V(Ee) ? rh(V(D).tasks, V(y)) : []), Oe = /* @__PURE__ */ P(() => V(De).filter((e) => nh(e, V(y)))), ke = /* @__PURE__ */ P(() => V(Ee) ? V(D).tasks.filter((e) => e.status !== "已完成" && !e.dueTime && e.dueDate && e.dueDate <= V(g)) : []), Ae, je = /* @__PURE__ */ P(() => V(Oe)[0] ?? V(De)[0]), Me = /* @__PURE__ */ F(void 0), Ne = /* @__PURE__ */ F(void 0), Pe = /* @__PURE__ */ F(void 0), Fe = /* @__PURE__ */ F(!0), Ie = /* @__PURE__ */ F(!1), Le = /* @__PURE__ */ F(void 0);
	async function Re() {
		if (!V(Ie)) {
			I(Ie, !0), I(Le, void 0);
			try {
				await $s.logout(), location.replace("/login");
			} catch (e) {
				I(Le, e, !0), I(Ie, !1);
			}
		}
	}
	let ze = /* @__PURE__ */ F(0);
	function Be(e) {
		I(D, e.workspace, !0), I(g, e.today, !0), I(v, e.utcOffsetMinutes, !0), b = e.serverTime, I(S, V(S) ?? b, !0), x = Date.now(), I(y, b, !0), sn(ze);
	}
	async function Ve() {
		I(Fe, !0);
		try {
			return Be(await $s.workspace()), !0;
		} catch (e) {
			return I(Pe, (t) => nc(e, t)), e?.status === 401 && (location.href = "/login"), !1;
		} finally {
			I(Fe, !1);
		}
	}
	Ve().then((e) => {
		e && !location.hash && I(O, p(), !0);
	});
	function He() {
		I(E, w(), !0), I(te, document.hidden || !document.hasFocus(), !0), b && (I(y, b + Math.floor((Date.now() - x) / 1e3)), I(g, (/* @__PURE__ */ new Date((V(y) + V(v) * 60) * 1e3)).toISOString().slice(0, 10), !0));
	}
	async function Ue() {
		return typeof Notification > "u" || !window.isSecureContext ? "unsupported" : (I(E, await Notification.requestPermission(), !0), V(E));
	}
	function We(e) {
		I(ee, e, !0);
		try {
			localStorage.setItem(C, String(e));
		} catch {}
	}
	async function Ge(e) {
		if (V(Me) || e.reminderAt == null || e.reminderVersion == null) return;
		let t = ih(e);
		I(Me, t, !0), I(Ne, void 0);
		try {
			await $s.acknowledgeReminder(e.id, e.reminderVersion, e.reminderAt);
			let n = V(D).tasks.find((e) => ih(e) === t);
			n && (n.reminderAcknowledged = !0);
		} catch (e) {
			I(Ne, (t) => nc(e, t));
		} finally {
			I(Me, void 0);
		}
	}
	async function Ke(e) {
		Ae?.matches(":popover-open") && Ae.hidePopover(), await Ye("tasks", { itemId: e.id }), await Ze("tasks", void 0, e);
	}
	fr(() => {
		let e = V(S);
		if (e != null) for (let t of V(Oe)) {
			let r = ih(t);
			if (!(t.dueAt <= e || ne.has(r)) && (ne.add(r), V(ee) && V(te) && V(E) === "granted")) try {
				oh(n()("任务时间到了", "Task due now"), `${t.title}\n${ah(t, V(y), n())}`, r);
			} catch (e) {
				if (!(e instanceof TypeError || e instanceof DOMException)) throw e;
			}
		}
	}), fr(() => {
		let e = window.setInterval(He, 2e3);
		return () => window.clearInterval(e);
	});
	function qe() {
		A.open && !de.getClientRects().length && (A.close(), V(ue)?.focus());
	}
	function Je() {
		I(O, p(), !0), I(oe, location.hash === m ? "pending" : "", !0), I(re, h(), !0), I(ie, V(O) === "tasks" ? new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "" : "", !0), I(k, location.hash === "#board?view=status" ? "status" : "matrix", !0), A.open && A.close(), I(pe, ""), I(Pe, void 0);
	}
	async function Ye(e, { create: t = !1, itemId: n, pending: r = !1, scope: i = "" } = {}) {
		let a = r ? m : i ? `#${e}?scope=${i}` : "#" + e;
		a !== location.hash && (e !== "today" || location.hash || V(D).startInCalendar) && history.pushState(null, "", a), Je(), await Ri(), n && V(ae) && e === "tasks" ? await V(ae).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? V(ue))?.focus(), t && V(le) && await Ze(V(le)));
	}
	function Xe(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), Ye(t));
	}
	async function Ze(e, t, n, r, i) {
		if (e === "tasks") {
			_e = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, I(M, t, !0), I(ve, n, !0), sn(ye), await Ri(), ge.showModal(), ge.querySelector("input[name=title]")?.focus();
			return;
		}
		I(be, e, !0), I(Ce, r, !0), I(we, void 0), sn(xe), await Ri();
		let a = he.querySelector("input[name=date]");
		a && (a.value = i ?? (e === "schedule" ? V(g) : "")), he.showModal();
	}
	async function Qe(e) {
		if (e.preventDefault(), V(Te)) return;
		let t = e.currentTarget, n = new FormData(t), r = (e) => String(n.get(e) ?? "").trim(), i = V(be), a = V(Ce), o = n.get("file"), s = r("title") || (i === "files" && o instanceof File ? o.name : ""), c = r("detail");
		if (!s) I(we, (e) => e("请输入名称或选择文件。", "Enter a name or choose a file."));
		else {
			I(Te, !0), I(we, void 0);
			try {
				if (i === "projects") {
					let e = await $s.createProject({
						name: s,
						detail: c,
						dueDate: r("date") || void 0
					});
					V(D).projects = [...V(D).projects, e];
				} else if (i === "schedule") {
					let e = r("time"), t = r("endTime");
					if (t && t <= e) {
						I(we, (e) => e("结束时间必须晚于开始时间。", "End time must be after start time."));
						return;
					}
					let n = r("scope"), i = await $s.createAppointment({
						date: r("date"),
						time: e,
						endTime: t || void 0,
						title: s,
						location: r("location") || void 0,
						scope: n === "team" || n === "shared" ? n : "mine"
					});
					V(D).schedule = [...V(D).schedule, i].sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time));
				} else {
					let e;
					if (o instanceof File && o.name) {
						if (o.size > 524288) {
							I(we, (e) => e("附件不能超过 512 KB。", "Attachments cannot exceed 512 KiB."));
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
						date: a?.date ?? V(g)
					};
					i === "notes" && (t.shared = n.has("shared")), i === "reviews" && (t.completed = n.has("completed"), t.category = r("category")), i === "files" && (t.category = r("category"), e !== void 0 && (t.attachmentBase64 = e, t.fileName = o instanceof File ? o.name : void 0));
					let l = a ? await $s.updateEntry(a.id, t) : await $s.createEntry(t);
					V(D)[i] = a ? V(D)[i].map((e) => e.id === a.id ? l : e) : [...V(D)[i], l];
				}
				he.close(), I(Pe, (e) => e(`已保存：${s}`, `Saved: ${s}`));
			} catch (e) {
				I(we, (t) => nc(e, t));
			} finally {
				I(Te, !1);
			}
		}
	}
	async function $e(e, t) {
		if (window.confirm(n()(`删除「${t.title}」？此操作无法撤销。`, `Delete “${t.title}”? This cannot be undone.`))) try {
			await $s.deleteEntry(t.id), V(D)[e] = V(D)[e].filter((e) => e.id !== t.id), I(Pe, (e) => e(`已移除：${t.title}`, `Removed: ${t.title}`));
		} catch (e) {
			I(Pe, (t) => nc(e, t));
		}
	}
	async function nt(e) {
		let t = await $s.message(e);
		V(D).messages = [...V(D).messages ?? [], t];
	}
	async function rt(e) {
		let t = V(D).messages?.find((t) => t.id === e);
		if (t) try {
			let n = await $s.like(e, !t.liked);
			V(D).messages = V(D).messages?.map((t) => t.id === e ? n : t);
		} catch (e) {
			I(Pe, (t) => nc(e, t));
		}
	}
	async function it(e) {
		Object.assign(V(D), await $s.saveSettings(e));
	}
	async function at(e) {
		Be(await $s.importWorkspace(e)), I(Pe, (e) => e("旧版数据已导入，浏览器原数据仍保留。", "Legacy data imported. The original browser data was kept."));
	}
	async function ot(e, t) {
		try {
			let n = await $s.updateEntry(t.id, { completed: t.completed });
			V(D)[e] = V(D)[e].map((e) => e.id === n.id ? n : e);
		} catch (e) {
			I(Pe, (t) => nc(e, t));
		}
	}
	async function st(e) {
		let t = V(ve)?.id, n = t ? await $s.updateTask(t, {
			...e,
			dueDate: e.dueDate ?? null,
			dueTime: e.dueTime ?? null,
			description: e.description ?? "",
			tags: e.tags ?? [],
			subtasks: e.subtasks ?? []
		}) : await $s.createTask({
			...e,
			status: V(M)?.status
		});
		V(D).tasks = t ? V(D).tasks.map((e) => e.id === t ? n : e) : [...V(D).tasks, n], ge.close(), I(Pe, (t) => t(`已保存：${e.title}`, `Saved: ${e.title}`));
	}
	async function ct(e, t) {
		if (!V(D).tasks.find((t) => t.id === e)) return;
		let n = { ...t };
		Object.hasOwn(t, "dueDate") && (n.dueDate = t.dueDate ?? null), Object.hasOwn(t, "dueTime") && (n.dueTime = t.dueTime ?? null);
		try {
			let t = await $s.updateTask(e, n);
			V(D).tasks = V(D).tasks.map((n) => n.id === e ? t : n);
		} catch (e) {
			I(Pe, (t) => nc(e, t));
		}
	}
	async function lt(e, t) {
		let n = V(D).tasks.find((t) => t.id === e);
		if (n && n.status !== t) try {
			let n = await $s.updateTask(e, { status: t });
			V(D).tasks = V(D).tasks.map((t) => t.id === e ? n : t);
		} catch (e) {
			I(Pe, (t) => nc(e, t));
		}
	}
	async function ut(e, t) {
		try {
			let n = await $s.batchStatus(e, t);
			V(D).tasks = V(D).tasks.map((e) => n.find((t) => t.id === e.id) ?? e);
		} catch (e) {
			throw I(Pe, (t) => nc(e, t)), e;
		}
	}
	async function dt() {
		await Ve() && I(Pe, (e) => e("工作台数据已刷新", "Workbench refreshed"));
	}
	var ft = Z0();
	sa("popstate", mn, Je), sa("hashchange", mn, Je), sa("focus", mn, He), sa("blur", mn, He), sa("resize", mn, qe), sa("storage", mn, (e) => {
		(e.key === C || e.key === null) && I(ee, T(), !0);
	}), sa("visibilitychange", hn, He);
	var pt = wn(ft), mt = (e) => {
		var t = I0(), r = R(t, !0);
		B((e) => G(r, e), [() => n()("工作台加载中…", "Loading workbench…")]), W(e, t);
	};
	K(pt, (e) => {
		V(Fe) && e(mt);
	});
	var ht = z(pt, 2);
	let gt;
	var _t = L(ht), vt = L(_t), yt = L(vt);
	Jm(yt, {});
	var bt = z(yt, 1, !0);
	N(vt);
	var xt = z(vt, 2), St = L(xt), Ct = L(St);
	Qc(Ct, {
		size: 20,
		"aria-hidden": "true"
	});
	var wt = z(Ct, 1, !0);
	N(St), zo(St, (e) => de = e, () => de), N(xt);
	var Tt = z(xt, 2);
	a(L(Tt)), N(Tt);
	var Et = z(Tt, 2), Dt = L(Et), Ot = L(Dt);
	w0(Ot, {
		size: 18,
		"aria-hidden": "true"
	});
	var kt = z(Ot, 1, !0);
	N(Dt), N(Et), Se(2), N(_t);
	var At = z(_t, 2), jt = L(At), Mt = (e) => {
		var t = L0(), r = R(t, !0);
		B((e) => G(r, e), [() => nc(V(Le), n())]), W(e, t);
	};
	K(jt, (e) => {
		V(Le) && e(Mt);
	});
	var Nt = z(jt, 2), Pt = (e) => {
		var t = I0(), r = R(t, !0);
		B((e) => G(r, e), [() => V(Pe)(n())]), W(e, t);
	};
	K(Nt, (e) => {
		V(Pe) && e(Pt);
	});
	var Ft = z(Nt, 2), It = R(Ft, !0), Lt = z(Ft, 2), Rt = (e) => {
		let t = /* @__PURE__ */ P(() => V(je)), r = /* @__PURE__ */ P(() => nh(V(t), V(y)));
		var i = z0();
		let a;
		var o = L(i), s = L(o);
		gc(L(s), {
			size: 22,
			"aria-hidden": "true"
		}), N(s);
		var c = z(s, 2), l = L(c), u = R(l, !0), d = z(l, 2), f = L(d), p = R(f, !0), m = R(z(f), !0);
		N(d), N(c), N(o);
		var h = z(o, 2), g = L(h), _ = (e) => {
			zp(e, {
				variant: "ghost",
				popovertarget: "pw-reminders",
				children: (e, t) => {
					Se();
					var r = ba();
					B((e) => G(r, e), [() => n()(`全部提醒（${V(De).length}）`, `All reminders (${V(De).length})`)]), W(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		K(g, (e) => {
			V(De).length > 1 && e(_);
		});
		var v = z(g, 2);
		zp(v, {
			variant: "outline",
			onclick: () => Ke(V(t)),
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => n()("查看任务", "View task")]), W(e, r);
			},
			$$slots: { default: !0 }
		});
		var b = z(v, 2);
		{
			let e = /* @__PURE__ */ P(() => !!V(Me));
			zp(b, {
				get disabled() {
					return V(e);
				},
				onclick: () => Ge(V(t)),
				children: (e, t) => {
					Se();
					var r = ba();
					B((e) => G(r, e), [() => n()("知道了", "Got it")]), W(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		N(h);
		var x = z(h, 2), S = (e) => {
			var t = R0(), r = R(t, !0);
			B((e) => G(r, e), [() => V(Ne)(n())]), W(e, t);
		};
		K(x, (e) => {
			V(Ne) && e(S);
		}), N(i), B((e, n) => {
			a = ro(i, 1, "pw-reminder-banner", null, a, { due: V(r) }), G(u, e), G(p, V(t).title), G(m, n);
		}, [() => V(r) ? n()("任务已到时间", "Task due now") : n()("任务即将到期", "Task due soon"), () => ah(V(t), V(y), n())]), W(e, i);
	};
	K(Lt, (e) => {
		V(je) && e(Rt);
	});
	var zt = z(Lt, 2), Bt = (e) => {
		{
			let t = /* @__PURE__ */ P(() => V(D).name || n()("工作伙伴", "Work partner"));
			zo(g_(e, {
				get tasks() {
					return V(D).tasks;
				},
				get projects() {
					return V(D).projects;
				},
				get today() {
					return V(g);
				},
				get now() {
					return V(y);
				},
				get reminderBell() {
					return o;
				},
				get owner() {
					return V(t);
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
					return V(ue);
				},
				set heading(e) {
					I(ue, e, !0);
				},
				get project() {
					return V(ie);
				},
				set project(e) {
					I(ie, e, !0);
				},
				get filter() {
					return V(oe);
				},
				set filter(e) {
					I(oe, e, !0);
				},
				get scope() {
					return V(re);
				},
				set scope(e) {
					I(re, e, !0);
				}
			}), (e) => I(ae, e, !0), () => V(ae));
		}
	}, Vt = (e) => {
		{
			let t = /* @__PURE__ */ P(() => V(j) ? c : void 0);
			Pg(e, {
				get tasks() {
					return V(D).tasks;
				},
				get projects() {
					return V(D).projects;
				},
				get today() {
					return V(g);
				},
				get initialView() {
					return V(k);
				},
				update: ct,
				get toolbar() {
					return s;
				},
				get searchResults() {
					return V(t);
				},
				createTask: (e, t, n) => {
					t.focus({ preventScroll: !0 }), Ze("tasks", {
						...e,
						status: n
					});
				},
				get heading() {
					return V(ue);
				},
				set heading(e) {
					I(ue, e, !0);
				}
			});
		}
	}, Ht = (e) => {
		Dh(e, {
			get data() {
				return V(D);
			},
			get today() {
				return V(g);
			},
			get now() {
				return V(y);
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
				return V(ue);
			},
			set heading(e) {
				I(ue, e, !0);
			}
		});
	}, Ut = (e) => {
		var t = H0(), r = L(t), i = L(r), a = L(i), s = R(a, !0);
		zo(a, (e) => I(ue, e), () => V(ue));
		var c = R(z(a), !0);
		N(i);
		var l = z(i, 2), d = L(l);
		o(d);
		var p = z(d, 2), m = (e) => {
			var t = B0(), r = wn(t), i = L(r);
			Yc(i, {
				size: 20,
				"aria-hidden": "true"
			});
			var a = z(i);
			Co(a), N(r);
			var o = z(r, 2);
			Jm(L(o), {}), N(o);
			var s = z(o, 2);
			Up(L(s), {}), N(s), B((e, t, n) => {
				J(a, "aria-label", e), J(a, "placeholder", t), J(o, "aria-label", n);
			}, [
				() => n()(`搜索${V(se).name}`, `Search ${V(se).name.toLowerCase()}`),
				() => n()(`搜索${V(se).name}…`, `Search ${V(se).name.toLowerCase()}…`),
				() => n()("外观设置", "Appearance")
			]), Po(a, () => V(pe), (e) => I(pe, e)), W(e, t);
		};
		K(p, (e) => {
			V(ce) !== "settings" && e(m);
		});
		var h = z(p, 2), _ = (e) => {
			var t = V0(), n = L(t);
			tl(n, {
				size: 18,
				"aria-hidden": "true"
			});
			var r = z(n, 1, !0);
			N(t), B(() => G(r, V(u)[V(le)])), H("click", t, () => V(le) && Ze(V(le))), W(e, t);
		};
		K(h, (e) => {
			V(le) && V(ce) !== "projects" && V(ce) !== "calendar" && e(_);
		}), N(l), N(r);
		var v = z(r, 2), y = (e) => {
			{
				let t = /* @__PURE__ */ P(() => V(O) === "calendar");
				f1(e, {
					get appointments() {
						return V(D).schedule;
					},
					get today() {
						return V(g);
					},
					get calendar() {
						return V(t);
					},
					get query() {
						return V(pe);
					},
					create: (e) => Ze("schedule", void 0, void 0, void 0, e)
				});
			}
		}, b = (e) => {
			E1(e, {
				get projects() {
					return V(D).projects;
				},
				get tasks() {
					return V(D).tasks;
				},
				get today() {
					return V(g);
				},
				get query() {
					return V(pe);
				},
				create: () => Ze("projects")
			});
		}, x = (e) => {
			let t = /* @__PURE__ */ P(() => V(O));
			var n = xa();
			ja(wn(n), () => V(t), (e) => {
				X1(e, {
					get kind() {
						return V(t);
					},
					get entries() {
						return V(D)[V(t)];
					},
					get query() {
						return V(pe);
					},
					get today() {
						return V(g);
					},
					create: () => Ze(V(t)),
					edit: (e) => Ze(V(t), void 0, void 0, e),
					remove: (e) => $e(V(t), e),
					update: (e) => ot(V(t), e)
				});
			}), W(e, n);
		}, S = (e) => {
			{
				let t = /* @__PURE__ */ P(() => V(D).messages ?? []), n = /* @__PURE__ */ P(() => V(D).notifications?.messages);
				d0(e, {
					get people() {
						return V(D).people;
					},
					get files() {
						return V(D).files;
					},
					get messages() {
						return V(t);
					},
					get query() {
						return V(pe);
					},
					send: nt,
					toggleLike: rt,
					get messagesEnabled() {
						return V(n);
					}
				});
			}
		}, C = (e) => {
			var t = xa(), n = wn(t), r = (e) => {
				var t = xa();
				ja(wn(t), () => V(ze), (e) => {
					x0(e, {
						get data() {
							return V(D);
						},
						save: it,
						importWorkspace: at,
						get desktopNotificationPermission() {
							return V(E);
						},
						get desktopNotifications() {
							return V(ee);
						},
						enableDesktopNotifications: Ue,
						setDesktopNotifications: We
					});
				}), W(e, t);
			};
			K(n, (e) => {
				V(Fe) || e(r);
			}), W(e, t);
		};
		K(v, (e) => {
			V(O) === "calendar" || V(O) === "schedule" ? e(y) : V(O) === "projects" ? e(b, 1) : V(O) === "files" || V(O) === "reviews" || V(O) === "notes" ? e(x, 2) : V(O) === "people" ? e(S, 3) : V(O) === "settings" && e(C, 4);
		}), N(t), B(() => {
			G(s, V(se).name), G(c, V(f)[V(ce)]);
		}), W(e, t);
	};
	K(zt, (e) => {
		V(O) === "tasks" ? e(Bt) : V(O) === "board" ? e(Vt, 1) : V(O) === "today" ? e(Ht, 2) : V(ce) && e(Ut, 3);
	}), N(At), N(ht);
	var Wt = z(ht, 2);
	{
		let e = /* @__PURE__ */ P(() => !!V(Me));
		B_(Wt, {
			get dueTasks() {
				return V(Oe);
			},
			get openedAt() {
				return V(S);
			},
			get acknowledging() {
				return V(e);
			},
			get error() {
				return V(Ne);
			},
			acknowledge: Ge,
			view: Ke
		});
	}
	var Gt = z(Wt, 2), Kt = L(Gt), qt = L(Kt), Jt = R(qt, !0), Yt = z(qt), Xt = R(Yt, !0);
	N(Kt);
	var Zt = z(Kt, 2);
	a(L(Zt)), N(Zt), N(Gt), zo(Gt, (e) => A = e, () => A);
	var Qt = z(Gt, 2);
	ja(L(Qt), () => V(ye), (e) => {
		I_(e, {
			get projects() {
				return V(D).projects;
			},
			get defaults() {
				return V(M);
			},
			get existing() {
				return V(ve);
			},
			get utcOffsetMinutes() {
				return V(v);
			},
			close: () => ge.close(),
			save: st
		});
	}), N(Qt), zo(Qt, (e) => ge = e, () => ge);
	var $t = z(Qt, 2);
	ja(L($t), () => V(xe), (e) => {
		var t = X0(), r = L(t), i = R(r, !0), a = z(r, 2), o = L(a, !0), s = z(o);
		Co(s), N(a);
		var c = z(a, 2), l = (e) => {
			var t = U0(), r = wn(t), i = L(r, !0);
			Se(), N(r);
			var a = z(r, 2), o = L(a, !0);
			Se(), N(a);
			var s = z(a, 2), c = L(s, !0);
			Se(), N(s);
			var l = z(s, 2), u = L(l, !0);
			Se(), N(l);
			var d = z(l, 2), f = L(d, !0), p = z(f), m = L(p), h = R(m, !0);
			m.value = m.__value = "mine";
			var g = z(m), _ = R(g, !0);
			g.value = g.__value = "team";
			var v = z(g), y = R(v, !0);
			v.value = v.__value = "shared", N(p), N(d), B((e, t, n, r, a, s, l, d) => {
				G(i, e), G(o, t), G(c, n), G(u, r), G(f, a), G(h, s), G(_, l), G(y, d);
			}, [
				() => n()("日期", "Date"),
				() => n()("开始时间", "Start time"),
				() => n()("结束时间", "End time"),
				() => n()("地点", "Location"),
				() => n()("日程范围", "Calendar category"),
				() => n()("我的日程", "Personal"),
				() => n()("团队日程", "Team"),
				() => n()("共享日程", "Shared")
			]), W(e, t);
		}, f = (e) => {
			var t = Y0(), r = wn(t), i = L(r, !0), a = z(i);
			Fr(a), N(r);
			var o = z(r, 2), s = (e) => {
				var t = W0(), r = L(t, !0);
				Se(), N(t), B((e) => G(r, e), [() => n()("截止日期", "Due date")]), W(e, t);
			};
			K(o, (e) => {
				V(be) === "projects" && e(s);
			});
			var c = z(o, 2), l = (e) => {
				var t = K0(), r = wn(t), i = L(r, !0), a = z(i);
				q(a, 20, () => [
					["文档", "Documents"],
					["图片", "Images"],
					["代码", "Code"],
					["其他", "Other"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ P(() => _(t, 2));
					let i = () => V(r)[0], a = () => V(r)[1];
					var o = G0(), s = R(o, !0), c = {};
					B((e) => {
						G(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), W(e, o);
				}), N(a);
				var o;
				uo(a), N(r);
				var s = z(r, 2), c = L(s, !0);
				Se(), N(s), B((e, t) => {
					G(i, e), o !== (o = V(Ce)?.category ?? "文档") && (a.value = (a.__value = o) ?? "", lo(a, o)), G(c, t);
				}, [() => n()("类型", "Type"), () => n()("本地附件（最多 512 KB）", "Attachment (up to 512 KiB)")]), W(e, t);
			}, u = (e) => {
				var t = q0(), r = wn(t), i = L(r, !0), a = z(i);
				q(a, 20, () => [
					["项目复盘", "Project review"],
					["团队复盘", "Team review"],
					["个人复盘", "Personal review"]
				], ([e, t]) => e, (e, t) => {
					var r = /* @__PURE__ */ P(() => _(t, 2));
					let i = () => V(r)[0], a = () => V(r)[1];
					var o = G0(), s = R(o, !0), c = {};
					B((e) => {
						G(s, e), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
					}, [() => n()(i(), a())]), W(e, o);
				}), N(a);
				var o;
				uo(a), N(r);
				var s = z(r, 2), c = L(s);
				Co(c);
				var l = z(c, 1, !0);
				N(s), B((e, t) => {
					G(i, e), o !== (o = V(Ce)?.category ?? "项目复盘") && (a.value = (a.__value = o) ?? "", lo(a, o)), To(c, V(Ce)?.completed), G(l, t);
				}, [() => n()("复盘类型", "Review type"), () => n()("已完成", "Completed")]), W(e, t);
			}, f = (e) => {
				var t = J0(), r = L(t);
				Co(r);
				var i = z(r, 1, !0);
				N(t), B((e) => {
					To(r, V(Ce)?.shared), G(i, e);
				}, [() => n()("团队共享", "Team category")]), W(e, t);
			};
			K(c, (e) => {
				V(be) === "files" ? e(l) : V(be) === "reviews" ? e(u, 1) : V(be) === "notes" && e(f, 2);
			}), B((e) => {
				G(i, e), wo(a, V(Ce)?.detail ?? "");
			}, [() => V(be) === "projects" ? n()("项目说明", "Project description") : V(d)[V(be)]]), W(e, t);
		};
		K(c, (e) => {
			V(be) === "schedule" ? e(l) : e(f, -1);
		});
		var p = z(c, 2), m = (e) => {
			var t = L0(), r = R(t, !0);
			B((e) => G(r, e), [() => V(we)(n())]), W(e, t);
		};
		K(p, (e) => {
			V(we) && e(m);
		});
		var h = z(p, 2), g = L(h);
		zp(g, {
			variant: "outline",
			get disabled() {
				return V(Te);
			},
			onclick: () => he.close(),
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => n()("取消", "Cancel")]), W(e, r);
			},
			$$slots: { default: !0 }
		}), zp(z(g), {
			type: "submit",
			get disabled() {
				return V(Te);
			},
			children: (e, t) => {
				Se();
				var r = ba();
				B((e) => G(r, e), [() => n()("保存", "Save")]), W(e, r);
			},
			$$slots: { default: !0 }
		}), N(h), N(t), B((e, t) => {
			G(i, e), G(o, t), wo(s, V(Ce)?.title ?? ""), s.required = V(be) !== "files";
		}, [() => V(Ce) ? n()("编辑记录", "Edit record") : V(u)[V(be)], () => V(be) === "people" ? n()("姓名", "Name") : n()("名称", "Title")]), sa("submit", t, Qe), W(e, t);
	}), N($t), zo($t, (e) => he = e, () => he), B((e, t, n, r, i, a, o, s, c) => {
		gt = ro(ht, 1, "pw-shell list-shell", null, gt, {
			compact: V(D).compact,
			"board-shell": V(O) === "board"
		}), G(bt, e), J(St, "aria-label", t), J(St, "aria-expanded", V(fe)), G(wt, n), J(Tt, "aria-label", r), Dt.disabled = V(Ie), G(kt, i), G(It, a), G(Jt, o), G(Xt, s), J(Zt, "aria-label", c);
	}, [
		() => n()("个人工作台", "Workbench"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("菜单", "Menu"),
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("退出登录", "Sign out"),
		() => V(je) ? n()(`${V(De).length} 项待确认提醒：${V(je).title}`, `${V(De).length} pending ${V(De).length === 1 ? "reminder" : "reminders"}: ${V(je).title}`) : "",
		() => n()("工作台菜单", "Workbench menu"),
		() => n()("关闭", "Close"),
		() => n()("工作台菜单", "Workbench menu")
	]), H("click", vt, (e) => Xe(e, "today")), H("click", St, () => {
		A.showModal(), I(fe, !0);
	}), H("click", Dt, Re), sa("close", Gt, () => I(fe, !1)), H("click", Yt, () => A.close()), sa("close", Qt, () => _e?.focus({ preventScroll: !0 })), sa("cancel", $t, (e) => {
		V(Te) && e.preventDefault();
	}), W(e, ft), tt(), i();
}
ca(["click"]);
// src/main.ts
var $0 = document.querySelector("#personal-workbench"), ev, tv, nv, rv = {
	login: ["登录 · AutoOwl", "Sign in · AutoOwl"],
	register: ["注册 · AutoOwl", "Sign up · AutoOwl"],
	workbench: ["个人工作台 · Portico", "Workbench · Portico"]
};
function iv(e) {
	let [t, n] = rv[e];
	document.title = nv(t, n);
}
Os.subscribe((e) => {
	document.documentElement.lang = e;
}), ks.subscribe((e) => {
	nv = e, tv && iv(tv);
});
function av(e) {
	if (e === tv) return;
	tv = e, iv(e), ev &&= (Oa(ev), void 0), $0.replaceChildren();
	let t = (e) => {
		e === "workbench" ? location.assign("/personal-workbench") : (history.pushState(null, "", e === "login" ? "/login" : "/register"), av(e));
	};
	ev = e === "login" ? wa(oc, {
		target: $0,
		props: { switchTo: t }
	}) : e === "register" ? wa(pc, {
		target: $0,
		props: { switchTo: t }
	}) : wa(Q0, { target: $0 });
}
function ov() {
	return location.pathname === "/register" || location.hash === "#register" ? "register" : location.pathname === "/personal-workbench" || location.hash === "#today" || location.hash.startsWith("#tasks") ? "workbench" : "login";
}
window.addEventListener("popstate", () => av(ov())), window.addEventListener("hashchange", () => {
	tv !== "workbench" && av(ov());
}), av(ov());
