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
var _ = 1 << 24, v = 1024, y = 2048, b = 4096, x = 8192, S = 16384, C = 32768, w = 1 << 25, T = 65536, ee = 1 << 19, te = 1 << 20, ne = 1 << 25, re = 1 << 21, ie = 1 << 22, ae = 1 << 23, E = 1 << 26, oe = Symbol("$state"), se = Symbol("component"), ce = Symbol("legacy props"), D = Symbol("attributes"), le = Symbol("class"), ue = Symbol("style"), de = Symbol("text"), fe = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var pe = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), me = {}, he = Symbol("uninitialized"), ge = "http://www.w3.org/2000/svg";
function O() {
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
var xe;
function Se(e) {
	if (e === null) throw _e(), me;
	return xe = e;
}
function Ce() {
	return Se(/* @__PURE__ */ Cn(xe));
}
function A(e) {
	if (k) {
		if (/* @__PURE__ */ Cn(xe) !== null) throw _e(), me;
		xe = e;
	}
}
function j(e = 1) {
	if (k) {
		for (var t = e, n = xe; t--;) n = /* @__PURE__ */ Cn(n);
		xe = n;
	}
}
function we(e = !0) {
	for (var t = 0, n = xe;;) {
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
function Te(e) {
	if (!e || Nn(e) !== 8) throw _e(), me;
	return Un(e) ?? "";
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/equality.js
function Ee(e) {
	return e === this.v;
}
function De(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Oe(e) {
	return !De(e, this.v);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/errors.js
function ke(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ae(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function je(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function Me() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ne(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Pe() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Fe() {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
function Ie(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Le() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Re() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function ze() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Be() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/index.js
var Ve = !1;
function He() {
	Ve = !0;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/task.js
var Ue = [];
function We() {
	var e = Ue;
	Ue = [], p(e);
}
function Ge(e) {
	if (Ue.length === 0 && !At) {
		var t = Ue;
		queueMicrotask(() => {
			t === Ue && We();
		});
	}
	Ue.push(e);
}
function Ke() {
	for (; Ue.length > 0;) We();
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/status.js
var qe = ~(y | b | v);
function Je(e, t) {
	e.f = e.f & qe | t;
}
function Ye(e) {
	e.f & 512 || e.edges === null ? Je(e, v) : Je(e, b);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/shared/context.js
function Xe(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function Ze(e, t) {
	return e === null && ke(t), e.c ??= new Map(Xe(e) || void 0);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/context.js
var Qe = null;
function $e(e) {
	Qe = e;
}
function et(e) {
	return Ze(Qe, "getContext").get(e);
}
function tt(e, t = !1, n) {
	Qe = {
		p: Qe,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: qr,
		l: Ve && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function nt(e) {
	var t = Qe, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) pr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Qe = t.p, rt(e);
}
function rt(e = {}) {
	return i(e, se, { value: !0 }), e;
}
function it() {
	return !Ve || Qe !== null && Qe.l === null;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/custom-renderer/state.js
var at = null;
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/async.js
function ot(e, t, n, r) {
	r(t.map(it() ? ct : ut));
}
function st(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function ct(e) {
	var t = 2 | y;
	return qr !== null && (qr.f |= ee), {
		ctx: Qe,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Ee,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: he,
		wv: 0,
		parent: qr,
		ac: null
	};
}
var lt = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function M(e) {
	let t = /* @__PURE__ */ ct(e);
	return Xr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ut(e) {
	let t = /* @__PURE__ */ ct(e);
	return t.equals = Oe, t;
}
function dt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Tr(t[n]);
	}
}
function ft(e) {
	var t = qr, n = e.parent;
	if (!Br && n !== null && e.v !== he && n.f & 24576) return O(), Ye(e), e.v;
	Jr(n);
	try {
		return dt(e), wi(e);
	} finally {
		Jr(t);
	}
}
function pt(e) {
	var t = e;
	if (vi(t)) {
		var n = Dt?.records, r = n?.get(t);
		r !== void 0 && hi(r.deps, r.dv) ? (n.delete(t), ji(t, r)) : ft(t);
	}
}
function mt(e) {
	var t = Et, n = t.get(e);
	if (n !== void 0 || si !== null && !(e.f & 512) && (n = di(e), n !== void 0)) return n;
	var r = ci, i = Dt, a = Tt.get(e), o = a ?? e, s = a === void 0 ? (e.f & E) !== 0 : a.assigned, c = i.get_record(e);
	return s && !gi((c ?? e).deps, o.wv) ? n = o : c !== void 0 && hi(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && hi(e.deps, e.dv) ? n = e : (ft(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : si !== null && fi(e, n, r), n;
}
function ht(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Ii(t), Cr(t));
}
function gt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Li(t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/batch.js
var _t = null, vt = null, yt = null, bt = null, xt = null;
function St(e) {
	xt = e;
}
function Ct(e) {
	var t = xt = {
		reverted_values: new Map(xt?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: xt
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function wt(e) {
	for (var t = xt; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var Tt = null, Et = null, Dt = null, Ot = null, kt = /* @__PURE__ */ new Set(), At = !1, jt = null, Mt = null, Nt = 0, Pt = null, Ft = 0, It = 1, Lt = null, Rt = class e {
	id = It++;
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
		vt === null ? _t = vt = this : (vt.next = this, this.prev = vt), vt = this;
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
		if (yt = bt = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (xt?.derived_cache.clear(), this.started = !0, Lt = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#S(e, t);
			this.#a.clear();
		}
		this.activate();
		for (var n = jt = [], r = [], i = Mt = []; this.#o.length > 0;) {
			Nt++ > 1e3 && (this.#w(), Bt());
			for (let e of this.#f()) try {
				this.#h(e, n, r);
			} catch (t) {
				throw Xt(e, !0), this.#u() || this.discard(), t;
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (yt = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, b);
		}
		if (jt = null, Mt = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, st).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
			for (let e of this.#s) Xt(e);
			return i.length > 0 ? yt : null;
		}
		let l = this.#g();
		if (l) return this.#b(r), this.#b(n), l.#v(this), l;
		this.#C(!0), this.#x(this.#e);
		var u = Vt, d = Ht;
		try {
			Vt = !0, Kt(n, Kt(r));
		} finally {
			Vt = u, Ht = d;
		}
		this.#i?.resolve();
		var f = yt;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && xt !== null) for (let [e, t] of xt.reverted_values) f.previous.get(e)?.wv !== t.wv && xt.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= v;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= v : i & 4 ? t.push(r) : vi(r) && Li(r);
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
			r !== 0 && (this.#y(n, n.dv === null ? b : r), Je(n, v));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = qt(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === he && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & ae) !== 0,
			assigned: (e.f & E) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Br ? wt(e) : a !== void 0 && (xt?.reverted_values.set(e, a), xt?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : pi(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ie) !== 0
		};
		this.current.set(e, s), Vt && (Ht ??= /* @__PURE__ */ new Set()).add(e), Tt?.set(e, s), n && li(), Et?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Jt(e, s), n || (Pt = null, Ft = 0, this.mark(e, y, i), Pt = null, hr && Zt.size > 0 && Qt === 0 && on());
	}
	deactivate() {
		yt = bt = Tt = Et = Dt = null;
	}
	flush() {
		var e = Ct(this.previous);
		try {
			if (this.#p(), kt.size > 0) for (let e of kt) kt.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			Nt = 0, Ot = null, jt = null, Mt = null, xt = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#x(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(lt);
		this.#w(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		this.#e.set(e, Wt?.size ? Wt : null);
	}
	ondiscard(e) {
		this.#t.set(e, Wt?.size ? Wt : null);
	}
	#x(e) {
		Ui(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = Ct();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					xt = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (yt === null) {
			let t = yt = new e();
			bt === null && !At && Ge(() => {
				t.started || t.flush();
			});
		}
		return yt;
	}
	activate() {
		yt = this, Dt = this, Lt !== this.id && (Lt = null), Tt = Et = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = it(), a = r.length;
			if (Ft += a, Ft > 1e5 && Pt === null && (Pt = /* @__PURE__ */ new Set()), Pt !== null) {
				if (Pt.has(e)) return;
				Pt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== qr) {
					var l = (c & y) === 0;
					if (hr && c & 131072) this.is_fork || (l && Je(s, t), Zt.add(s));
					else if (c & 2) {
						l && Je(s, t);
						var u = s;
						Et?.delete(u), this.mark(u, b, n);
					} else if (l) {
						var d = s;
						c & 16 && Ut !== null && (Je(d, t), Ut.add(d)), n === null ? this.schedule(d, t) : (Je(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Ot = e, Dt !== null && Dt !== this && e !== Wr) this.#y(e, e.f & 2097152 ? t : b);
		else {
			if (bt !== this && Wr === null) {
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
		e.f & 2048 || Je(e, t), this.#o.push(e);
	}
	#C(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) if (!(r.f & 16386)) {
				var n = !!(r.f & 4194304) && xi(i) && !xi(r);
				if (e && !n && (ji(r, i), r.f & 4194304)) for (let e = _t; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(lt);
				Ni(r);
			}
		}
	}
	#w() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? _t = t : e.next = t, t === null ? vt = e : t.prev = e, this.linked = !1, this.#C();
		}
	}
};
function zt(e) {
	var t = At, n = Dt === yt ? null : Dt;
	At = !0;
	try {
		var r;
		for (e && (zt(), r = e());;) {
			if (Ke(), yt === null) return r;
			yt.flush();
		}
	} finally {
		At = t, Dt = n;
	}
}
function Bt() {
	try {
		Pe();
	} catch (e) {
		or(e, Ot);
	}
}
var Vt = !1, Ht = null, Ut = null, Wt = null;
function Gt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Kt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !yt?.is_skipped(i) && !Gt(i) && vi(i)) {
			Ut = /* @__PURE__ */ new Set();
			var a = ni;
			if (Li(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Dr(i), Ut?.size > 0) {
				var o = xt;
				t !== null && Ct(t);
				var s = Wt;
				Wt = new Map(t);
				try {
					for (let e of Ut) {
						if (e.f & 24576 || yt?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Ut.has(n) && (Ut.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || yt?.is_skipped(n) || Li(n);
						}
					}
				} finally {
					Wt = s, Ut?.clear(), xt = o;
				}
			}
			if (ni !== a && yt !== null && Ht !== null) for (let e of Ht) {
				var c = yt.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Ht?.clear();
	}
	return Ut = null, t;
}
function qt(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function Jt(e, t) {
	li(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | ae : e.f & ~ae, e.f & 2 && (e.f |= E, Ye(e));
}
function Yt(e) {
	var t = Tt, n = Et, r = Dt;
	Tt = Et = Dt = null;
	try {
		e();
	} finally {
		Tt = t, Et = n, Dt = r;
	}
}
function Xt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		Je(e, v);
		for (var n = e.first; n !== null;) Xt(n, t), n = n.next;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dev/tracing.js
var Zt = /* @__PURE__ */ new Set(), Qt = 0;
function $t(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Ee,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function N(e, t) {
	let n = $t(e, t);
	return Xr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function en(e, t = !1, n = !0) {
	let r = $t(e);
	return t || (r.equals = Oe), Ve && n && Qe !== null && Qe.l !== null && (Qe.l.s ??= []).push(r), r;
}
function tn(e) {
	Wr !== null && (!Gr || Wr.f & 131072) && it() && Wr.f & 4325394 && (Yr === null || !Yr.has(e)) && ze();
}
function P(e, t, n = !1) {
	return tn(e), nn(e, t, n);
}
function nn(e, t, n = !1) {
	return an(e, n ? fn(t) : t, Mt);
}
function rn(e, t) {
	return tn(e), an(e, t, Mt);
}
function an(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = Tt?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Rt.ensure();
		(e.f & 67110914) == 2050 && ft(e), a.capture(e, t, r, !1, n), it() && qr !== null && qr.f & 1024 && !(qr.f & 96) && (ei === null ? ti([e]) : ei.push(e));
	} else Br && wt(e);
	return t;
}
function on() {
	Yt(sn);
}
function sn() {
	for (let e of Zt) {
		e.f & 1024 && Je(e, b);
		let t;
		try {
			t = vi(e);
		} catch {
			t = !0;
		}
		t && Li(e);
	}
	Zt.clear();
}
function cn(e, t = 1) {
	var n = z(e), r = t === 1 ? n++ : n--;
	return rn(e, n), r;
}
function ln(e) {
	nn(e, e.v + 1);
}
function un(e) {
	return (Tt?.get(e) ?? e).v;
}
function dn(e) {
	return ((Br && e.wv <= Vr ? xt?.reverted_values.get(e) : void 0) ?? Tt?.get(e) ?? e).v;
}
function fn(t) {
	if (typeof t != "object" || !t || oe in t || se in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ N(0), u = null, d = ii, f = (e) => {
		if (ii === d) return e();
		var t = Wr, n = ii;
		Kr(null), ai(d);
		var r = e();
		return Kr(t), ai(n), r;
	};
	i && r.set("length", /* @__PURE__ */ N(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : he, n = /* @__PURE__ */ N(e, u);
		try {
			n.v = fn(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Le(), tn(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ N(n.value, u);
				return r.set(t, e), e;
			}) : nn(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			tn(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (nn(n, he), ln(o)), !0;
		},
		get(e, n, i) {
			if (n === oe) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ N(fn(s ? e[n] : he), u)), r.set(n, o)), o !== void 0) {
				var c = z(o);
				return c === he ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = z(i);
				if (a === he) return;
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
			return n !== void 0 || (qr !== null || Wr !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ N(i ? fn(e[t]) : he, u)), r.set(t, n)), z(n) !== he) : i;
		},
		set(e, t, n, s) {
			tn(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < un(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && nn(d, he);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), nn(c, fn(n)), r.set(t, c));
			else {
				l = un(c) !== he;
				var h = f(() => fn(n));
				nn(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= un(g) && nn(g, _ + 1);
				}
				ln(o);
			}
			return !0;
		},
		ownKeys(e) {
			z(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || dn(t) !== he;
			});
			for (var [n, i] of r) dn(i) !== he && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Re();
		}
	});
}
function pn(e) {
	try {
		if (typeof e == "object" && e && oe in e) return e[oe];
	} catch {}
	return e;
}
function mn(e, t) {
	return Object.is(pn(e), pn(t));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/operations.js
var hn, gn = Fe, _n = Fe;
function vn() {
	if (hn === void 0) {
		hn = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		gn = a(t, "firstChild").get, _n = a(t, "nextSibling").get, u(e) && (e[le] = void 0, e[D] = null, e[ue] = void 0, e.__e = void 0), u(n) && (n[de] = void 0);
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
function F(e, t) {
	if (!k) return /* @__PURE__ */ Sn(e);
	var n = /* @__PURE__ */ Sn(xe);
	if (n === null) n = Ln(xe, bn());
	else if (t && Nn(n) !== 3) {
		var r = bn();
		return Rn(n, r), Se(r), r;
	}
	return t && jn(n), Se(n), n;
}
function wn(e, t = !1) {
	if (!k) {
		var n = /* @__PURE__ */ Sn(e);
		return Mn(n) && Un(n) === "" ? /* @__PURE__ */ Cn(n) : n;
	}
	if (t) {
		if (Nn(xe) !== 3) {
			var r = bn();
			return xe && Rn(xe, r), Se(r), r;
		}
		jn(xe);
	}
	return xe;
}
function I(e, t = !1) {
	if (!k) return /* @__PURE__ */ Sn(e);
	var n = F(e, t);
	return A(e), n;
}
function L(e, t = 1, n = !1) {
	let r = k ? xe : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ Cn(r);
	if (!k) return r;
	if (n) {
		if (Nn(r) !== 3) {
			var a = bn();
			return r === null ? i && zn(i, a) : Rn(r, a), Se(a), a;
		}
		jn(r);
	}
	return Se(r), r;
}
function Tn(e) {
	e.textContent = "";
}
function En() {
	return Wt !== null && (qr.f & C) !== 0;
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
	if (e === me) throw e;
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
	qr === null && (Wr === null && Ne(e), Me()), Br && je(e);
}
function cr(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function lr(e, t) {
	var n = qr;
	n !== null && n.f & 8192 && (e |= x);
	var r = {
		ctx: Qe,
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
		r: at
	}, i = r;
	if (e & 4) jt === null ? Rt.ensure().schedule(r, y) : jt.push(r);
	else if (t !== null) {
		try {
			Li(r);
		} catch (e) {
			throw Tr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= T));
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
	return Je(t, v), t.teardown = e, t;
}
function fr(e) {
	sr("$effect");
	var t = qr.f;
	if (!Wr && t & 32 && Qe !== null && !Qe.i) {
		var n = Qe;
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
	Rt.ensure();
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
function R(e, t = [], n = [], r = []) {
	ot(r, t, n, (t) => {
		lr(8, () => {
			e(...t.map(z));
		});
	});
}
function yr(e, t = 0) {
	return lr(16 | t, e);
}
function br(e, t = 0) {
	return lr(_ | t, e);
}
function xr(e) {
	return lr(32 | ee, e);
}
function Sr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Br, r = Vr, i = xt, a = Wr;
		Hr(!0), Kr(null);
		try {
			t.call(null);
		} catch (t) {
			or(t, e.parent);
		} finally {
			Hr(n, r), St(i), Kr(a);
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
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Er(e.nodes.start, e.nodes.end), n = !0), e.f |= w, Cr(e, t && !n), Ii(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		Sr(e);
	} finally {}
	e.f ^= w, e.f |= S;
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
		var o = xt, s = () => {
			if (!--a) {
				var e = xt;
				try {
					o && (o.derived_cache.clear(), St(o)), i();
				} finally {
					o && St(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function kr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= x;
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
		e.f ^= x, e.f & 1024 || Rt.ensure().schedule(e, b);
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
		e.autofocus = !0, Ge(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Fr(e) {
	k && /* @__PURE__ */ Sn(e) !== null && Tn(e);
}
var Ir = !1;
function Lr() {
	Ir || (Ir = !0, $n(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[fe]?.();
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
	let i = e[fe];
	e[fe] = i ? () => {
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
	return Tt === null ? (pt(e), e.wv) : e.f & 2 ? mt(e).wv : (Tt.get(e) ?? e).wv;
}
function hi(e, t) {
	if (e !== null) {
		oi !== 0 && Tt !== null && (oi += t.length, oi > 1e5 && (si ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (mi(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function gi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (Tt === null ? pt(i) : a = mt(i), a.wv > t) {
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
	return !!(e.f & 4194320) && Dt?.get_record(e) || e;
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
		if (Tt === null) {
			var a = oi !== 0, o = ci;
			if (a && (oi += i.length, oi > 1e5 && (si ??= /* @__PURE__ */ new Map(), !(t & 512) && si.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (pt(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === ci && si?.set(e, null);
		} else if (!hi(r, i)) return !0;
	}
	return t & 512 && Je(e, v), !1;
}
function yi(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Yr !== null && Yr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), yi(o, t, n);
		} else t === a && yt.schedule(t, n === void 0 ? y : b);
	}
}
var bi = null;
function xi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function Si(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Tt === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ci(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : Dt !== null && Dt === yt;
}
function wi(e) {
	var t = Zr, n = Qr, r = $r, i = ei, a = Wr, o = Yr, s = Qe, c = Gr, l = ii, u = e.f;
	Zr = null, Qr = 0, $r = null, ei = null, Wr = u & 96 ? null : e, Yr = null, $e(e.ctx), Gr = !1, ii = ++ri;
	var d = bi;
	bi = null;
	try {
		e.f |= re;
		var f = (0, e.fn)();
		if (e.f |= C, Ti(e, u, f, !1), it() && ei !== null && !Gr && (Zr !== null || Qr > 0) && !(e.f & 6146)) for (var p = 0; p < ei.length; p++) yi(ei[p], e);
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
		bi?.signal, e.f ^= re, Zr = t, Qr = n, $r = r, ei = i, Wr = a, Yr = o, $e(s), Gr = c, ii = l, bi = d;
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
				assigned: (t & E) !== 0
			};
		} else if (t & 2 && Tt === null && _t !== null && _t.next !== null && Oi(e, t), Zr === null && Tt === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && Ei(e, n, r);
		} else Di(e, t, a, n, r);
	}
}
function Ei(e, t, n) {
	var r = e.f & ~E;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = pi(!0), r = n ? r | ae : r & ~ae), e.f = r, Ye(e);
}
function Di(e, t, r, i, a) {
	var o = Ci(t);
	if (Tt !== null && t & 2) {
		var s = Tt.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Zr !== null || Qr !== c?.length) && (l = Qr === 0 ? Zr : c.slice(0, Qr).concat(Zr ?? []));
	for (var u = !o && Tt === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = ki(f), Tt !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && Tt !== null && t & 2 && Oi(e, t);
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
		if (p) for (var _ = _t; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Fi(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (o) {
		var y = Dt;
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
	} else e.deps = l, e.dv = u, t & 2 && (Ei(e, i, a), Dt?.records?.delete(e));
}
function Oi(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && yt !== null && yt.is_fork && !i.signal.aborted, o = _t; o !== null; o = o.next) o !== Dt && !o.records?.has(e) && (i === null || a || Si(yt, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & ae) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function ki(e) {
	if (Tt === null) return e.wv;
	if (e.f & 2) {
		var t = Et.get(e);
		return t === void 0 ? $r?.get(e) ?? -1 : t.wv;
	}
	return (Tt.get(e) ?? e).wv;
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
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | ae : n.f & ~ae) & ~E, Ye(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function Mi(e) {
	for (var t = _t; t !== null; t = t.next) if (t.records?.has(e)) return !0;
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
		s.f & 512 && (s.f ^= 512, Et?.delete(s)), s.v !== he && Ye(s), ht(s), Ii(s);
	}
}
function Ii(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Fi(e, t[n]);
}
function Li(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Je(e, v);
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
	await Promise.resolve(), zt();
}
function z(e) {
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
		var u = e, d = (u.f & C) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && oi === 0) {
			oi = 1;
			try {
				Tt === null ? pt(u) : l = mt(u);
			} finally {
				ui();
			}
		} else Tt === null ? pt(u) : l = mt(u);
		if (l !== void 0 && !(u.f & 512) && Wr !== null && !Gr && Wr.f & 2097152) {
			var f = ($r ??= /* @__PURE__ */ new Map()).get(u);
			$r.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (gt(u), Bi(u));
	} else Tt !== null && (l = Tt.get(e));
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
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Pi(t, e), t.f & 2 && !(t.f & 512) && (gt(t), Bi(t));
}
function Vi(e) {
	var t = e.wv > Vr ? void 0 : xt?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (xt ?? Ct()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? Tt?.get(n), o = a === void 0 ? (n.f & E) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & ae) !== 0,
		assigned: (n.f & E) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Hi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (ft(n), i = Ur, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Hi(e) {
	return (Vi(e) ?? Tt?.get(e) ?? e).wv;
}
function Ui(e) {
	var t = Gr;
	try {
		return Gr = !0, e();
	} finally {
		Gr = t;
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
	var i = at != null;
	function a(...e) {
		if (i) return Rr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || da.call(t, a), r.capture || a[ta] !== t) return Rr(() => n?.call(this, a));
	}
	return $n(t, e, a, r), a;
}
function aa(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = ia(e, t, n, a);
	at == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && dr(() => {
		er(t, e, o, a);
	});
}
function B(e, t, n) {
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
			var f = Wr, p = qr;
			Kr(null), Jr(null);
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
				s = null, e[ea] = t, delete e.currentTarget, Kr(f), Jr(p);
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
	var t = Dn("template");
	return Zn(t, pa(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/template.js
function ha(e, t) {
	var n = qr;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function V(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (k) return ha(xe, null), xe;
		r === void 0 && (r = ma(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Sn(r)));
		var t = Qn(r, !0);
		return n ? ha(/* @__PURE__ */ Sn(t), Fn(t)) : ha(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ga(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (k) return ha(xe, null), xe;
		if (!o) {
			var e = /* @__PURE__ */ Sn(ma(a));
			if (i) for (o = On(); /* @__PURE__ */ Sn(e);) Ln(o, /* @__PURE__ */ Sn(e));
			else o = /* @__PURE__ */ Sn(e);
		}
		var t = Qn(o, !0);
		return i ? ha(/* @__PURE__ */ Sn(t), Fn(t)) : ha(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function _a(e, t) {
	return /* @__PURE__ */ ga(e, t, "svg");
}
function va(e = "") {
	if (!k) {
		var t = yn(e + "");
		return ha(t, t), t;
	}
	var n = xe;
	return Nn(n) === 3 ? jn(n) : (Rn(n, n = bn()), Se(n)), ha(n, n), n;
}
function ya() {
	if (k) return ha(xe, null), xe;
	var e = On(), t = kn(""), n = xn();
	return Ln(e, t), Ln(e, n), ha(t, n), e;
}
function H(e, t) {
	if (k) {
		var n = qr;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = xe), Ce();
	} else e !== null && Rn(e, t);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var ba = T | ee, xa = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = k ? xe : null;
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
			if (k) {
				let e = Te(this.#t);
				if (Ce(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, ba), k && (this.#e = xe);
	}
	#u() {
		var e = k;
		try {
			this.#a = xr(() => this.#r(this.#e));
		} catch (t) {
			e && be(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		Ge(r), t && (this.#s = xr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? ye() : (t = !0, n && Be(), this.#s !== null && Or(this.#s, () => {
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
		return (this.#i.f & (S | w)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = xr(() => {
				this.#r(this.#e);
			}), Rt.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = qr, n = Wr, r = Qe;
		Jr(this.#i), Kr(this.#i), $e(this.#i.ctx);
		try {
			return Rt.ensure(), e();
		} finally {
			Jr(t), Kr(n), $e(r);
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
		for (let t of this.#l) Je(t, y), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function U(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[de] ??= Un(e)) && (e[de] = n, Hn(e, `${n}`));
}
function Sa(e, t) {
	return Ca(e, t);
}
function Ca(e, t) {
	return wa(e, t);
}
function wa(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = gr(() => {
		var o = n ?? Ln(t, xn());
		new xa(o, { pending: () => {} }, (t) => {
			tt({});
			var n = Qe;
			if (a && (n.c = a), i && (r.$$events = i), k && ha(t, null), l = e(t, r) || rt(), k && (qr.nodes.end = xe, xe === null || Nn(xe) !== 8 || Un(xe) !== "]")) throw _e(), me;
			nt();
		}, s);
		var u = c ? null : ca(t);
		return () => {
			if (u?.(), o !== n) {
				var e = In(o);
				e && Vn(e, o);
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
		this.anchor = e, this.#i = t, this.#a = at;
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
		var n = yt, r = En();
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
		} else k && (this.anchor = xe), this.#o(n);
	}
};
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/if.js
function W(e, t, n = !1) {
	var r;
	k && (r = xe, Ce());
	var i = new Da(e), a = n ? T : 0;
	function o(e, t) {
		if (k) {
			var n = Te(r);
			if (e !== parseInt(n.substring(1))) {
				var a = we();
				Se(a), i.anchor = a, be(!1), i.ensure(e, t), be(!0);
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
var Oa = Symbol("NaN");
function ka(e, t, n) {
	k && Ce();
	var r = new Da(e), i = !it();
	yr(() => {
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
		Or(n, () => {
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
			var l = n, u = In(l);
			Tn(u), Ln(u, l), e.items.clear();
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
		r?.has(a) ? (a.f |= ne, Mr(a, On()), a !== e.effect.last && (Xa(e, a.prev, a.next), Xa(e, e.effect.last, a), Xa(e, a, null))) : Tr(t[i], n);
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
	var e = Ua.get(at ?? Wa);
	if (e) return e;
	var t = xn();
	return Ua.set(at ?? Wa, t), t;
}
function G(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = k ? Se(/* @__PURE__ */ Sn(u)) : Ln(u, xn());
	}
	k && Ce();
	var d = null, f = /* @__PURE__ */ ut(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = z(f);
				v.fallback = d, qa(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= ne, Ya(d, null, c)) : Ar(d) : Or(d, () => {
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
				e ??= Ba(v), !e.has(t) && !Ha(v, t) && Tr(t);
			}
			t = n;
		}
	}
	var v = {
		effect: yr(() => {
			var e = z(f), t = e.length;
			let r = !1;
			k && Te(c) === "[!" != (t === 0) && (c = we(), Se(c), be(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = yt, v = En(), y = 0; y < t; y += 1) {
				k && Nn(xe) === 8 && Un(xe) === "]" && (c = xe, r = !0, be(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && an(S.v, b), S.i && an(S.i, y), v && _.unskip_effect(S.e)) : (S = Ja(l, m ? c : Ga(), b, x, y, o, n, i), m || (S.e.f |= ne, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = xr(() => s(c)) : (d = xr(() => s(Ga())), d.f |= ne, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && Ae("", "", ""), k && t > 0 && Se(we()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && be(!0), z(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, k && (c = xe);
}
function Ka(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function qa(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = Ka(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Ar(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= ne, _ === l) Ya(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Xa(e, d, _), Xa(e, _, y), Ya(_, y, n), d = _, p = [], m = [], l = Ka(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) Ya(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					Xa(e, S.prev, C.next), Xa(e, d, S), Xa(e, C, b), l = b, d = C, --v, p = [], m = [];
				} else u.delete(_), Ya(_, l, n), Xa(e, _.prev, _.next), Xa(e, _, d === null ? e.effect.first : d.next), Xa(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Ka(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = Ka(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Va(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var w = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && w.push(l), l = Ka(l.next);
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
			za(e, w, ee);
		}
	}
	o && Ge(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function Ja(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? $t(n) : /* @__PURE__ */ en(n, !1, !1) : null, l = o & 2 ? $t(i) : null;
	return {
		v: c,
		i: l,
		e: xr(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Ya(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ Cn(r);
		if (Rn(a, r), r === i) return;
		r = o;
	}
}
function Xa(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Za(e, t, ...n) {
	var r = new Da(e);
	yr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Qa(e, t, n) {
	var r;
	k && (r = xe, Ce());
	var i = new Da(e);
	yr(() => {
		var e = t() ?? null;
		if (k && Te(r) === "[" != (e !== null)) {
			var a = we();
			Se(a), i.anchor = a, be(!1), i.ensure(e, e && ((t) => n(t, e))), be(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, T);
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function $a(e, t, n, r, i, a) {
	let o = k;
	k && Ce();
	var s = null;
	k && Nn(xe) === 1 && (s = xe, Ce());
	var c = k ? xe : e, l = new Da(c, !1);
	yr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? ge : void 0;
		if (e === null) l.ensure(null, null);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = k;
				if (s = k ? s : Dn(e, a), ha(s, s), r) {
					var i = null;
					k && $i(e) && Ln(s, i = kn(""));
					var o = k ? /* @__PURE__ */ Sn(s) : Ln(s, xn());
					k && (o === null ? be(!1) : Se(o)), r(s, o), i && Vn(s, i);
				}
				qr.nodes.end = s, n || Rn(t, s);
			}
			k && Se(t);
		}), () => {};
	}, T), dr(() => {}), o && (be(!0), Se(c));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function eo(e, t) {
	var n = void 0, r;
	br(() => {
		n !== (n = t()) && (r &&= (Tr(r), null), n && (r = xr(() => {
			_r(() => n(e));
		})));
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/class.js
function to(e, t, n, r, i, a) {
	var o = e[le];
	if (k || o !== n || o === void 0) {
		var s = Pa(n, r, a);
		k && s === Jn(e, "class") || (s == null ? Yn(e, "class") : t ? e.className = s : An(e, "class", s)), e[le] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && ir(e, c, l);
	}
	return a;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/style.js
function no(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? nr(e, i) : tr(e, i, a, r));
	}
}
function ro(e, t, n, r) {
	var i = e[ue];
	if (k || i !== t) {
		var a = La(t, r);
		k && a === Jn(e, "style") || (a == null ? Yn(e, "style") : rr(e, a)), e[ue] = t;
	} else r && (Array.isArray(r) ? (no(e, n?.[0], r[0]), no(e, n?.[1], r[1], "important")) : no(e, n, r));
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function io(e, t) {
	t ? Xn(e, "selected") || An(e, "selected", "") : Yn(e, "selected");
}
function ao(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, oo(e, !n || "__value" in e));
}
function oo(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = uo(c);
			io(c, i ? a.includes(l) : mn(l, r));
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
function so(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return ve();
		for (var i of t.options) i.selected = n.includes(uo(i));
	} else {
		for (i of t.options) if (mn(uo(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function co(e) {
	var t = new MutationObserver((t) => {
		t.every(fo) || ("__defaultValue" in e && oo(e, !1), "__value" in e && so(e, e.__value));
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
function lo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	zr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), uo);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && uo(o);
		}
		n(a), e.__value = a, yt !== null && r.add(yt);
	}), _r(() => {
		var a = t();
		if (!(e === document.activeElement && r.has(Dt))) {
			if (so(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = uo(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function uo(e) {
	return "__value" in e ? e.__value : e.value;
}
function fo(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var po = Symbol("class"), mo = Symbol("style"), ho = Symbol("is custom element"), go = Symbol("is html"), _o = pe ? "link" : "LINK", vo = pe ? "input" : "INPUT", yo = pe ? "option" : "OPTION", bo = pe ? "select" : "SELECT";
function xo(e) {
	if (k) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Xn(e, "value")) {
					var n = e.value;
					K(e, "value", null), e.value = n;
				}
				if (Xn(e, "checked")) {
					var r = e.checked;
					K(e, "checked", null), e.checked = r;
				}
			}
		};
		e[fe] = n, Ge(n), Lr();
	}
}
function So(e, t) {
	var n = Eo(e);
	n.value === (n.value = t ?? void 0) || at == null && typeof t == "string" && e.value === t || Wn(e, t);
}
function Co(e, t) {
	var n = Eo(e);
	n.checked !== (n.checked = t ?? void 0) && Gn(e, t);
}
function K(e, t, n, r) {
	var i = Eo(e);
	if (!(k && (i[t] = Jn(e, t), t === "src" || t === "srcset" || t === "href" && Pn(e) === _o))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Yn(e, t) : typeof n != "string" && Oo(e).has(t) ? e[t] = n : (!k || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && An(e, t, n));
	}
}
function wo(e, t, n, r, i = !1, a = !1) {
	k && i && Pn(e) === vo && ("defaultValue" in n || "defaultChecked" in n || xo(e));
	var o = Eo(e), s = o[ho], c = !o[go];
	let l = k && s;
	l && be(!1);
	var u = t || {}, d = Pn(e) === yo, f = Pn(e) === bo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Ma(n.class) : (r || n[po]) && (n.class = null), n[mo] && (n.style ??= null);
		var m = Oo(e);
		if (at == null && Pn(e) === vo && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, K(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") to(e, at == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[po], n[po]), u[i] = l, u[po] = n[po];
			else if (i === "style") ro(e, l, t?.[mo], n[mo]), u[i] = l, u[mo] = n[mo];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Xn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = at == null && Ki(r);
							if (Wi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								er(e, r, u[n], t), u[n] = null;
							}
							if (v) B(r, e, l), oa([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = ia(r, e, a, t);
							}
						} else if (i === "style") K(e, i, l);
						else if (i === "autofocus") at == null ? Pr(e, !!l) : l ? An(e, i, l) : Yn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || at != null || typeof l != "string" || e.value !== l) && Wn(e, l);
						else if (i === "selected" && d) io(e, l);
						else {
							var y = i;
							c || (y = Yi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && at == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Yn(n, y), Kn(n, e), Wn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Yn(n, y), qn(n, e), Gn(n, r ? e : !1);
									}
								} else Yn(e, i), y === "value" && (e.__value = null);
							} else b && at != null ? (y === "defaultValue" ? Kn(e, l) : qn(e, l), y in o && (o[y] = he)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = he)) : (at != null || typeof l != "function") && K(e, y, l, a);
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
function To(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	ot(i, n, r, (n) => {
		var r = void 0, i = {}, c = Pn(e) === bo, l = !1;
		if (br(() => {
			var u = t(...n.map(z)), d = wo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && ao(f, u.defaultValue), "value" in u && so(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Tr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Tr(i[t]), i[t] = xr(() => eo(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			_r(() => {
				var e = r;
				"defaultValue" in e && ao(u, e.defaultValue), so(u, e.value, !0), co(u);
			});
		}
		l = !0;
	});
}
function Eo(e) {
	return e[D] ??= {
		[ho]: Pn(e).includes("-"),
		[go]: at == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var Do = /* @__PURE__ */ new Map();
function Oo(e) {
	var t = Jn(e, "is"), n = t || Pn(e), r = Do.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || Do.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function ko(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	zr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = jo(e) ? Mo(a) : a, n(a), yt !== null && r.add(yt), await Ri(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (k && e.defaultValue !== e.value || Ui(t) == null && e.value) && (n(jo(e) ? Mo(e.value) : e.value), yt !== null && r.add(yt)), vr(() => {
		var n = t();
		e === document.activeElement && r.has(Dt) || jo(e) && n === Mo(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function Ao(e, t, n = t) {
	zr(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (k && e.defaultChecked !== e.checked || Ui(t) == null) && n(e.checked), vr(() => {
		e.checked = !!t();
	});
}
function jo(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function Mo(e) {
	return e === "" ? null : +e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function No(e, t) {
	return e === t || e?.[oe] === t;
}
function Po(e = rt(), t, n, r) {
	var i = Qe.r, a = qr;
	return _r(() => {
		var o, s;
		return vr(() => {
			o = s, s = r?.() || [], Ui(() => {
				No(n(...s), e) || (t(e, ...s), o && No(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && No(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/store.js
var Fo = !1;
function Io(e) {
	var t = Fo;
	try {
		return Fo = !1, [e(), Fo];
	} finally {
		Fo = t;
	}
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/client/reactivity/props.js
var Lo = {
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
function q(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, Lo);
}
var Ro = {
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
function J(...e) {
	return new Proxy({ props: e }, Ro);
}
function zo(e, t, n, r) {
	var i = !Ve || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ ct(r), z(u)) : (l && (l = !1, c = s ? Ui(r) : r), c);
	let f;
	if (o) {
		var p = oe in e || ce in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = Io(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Ie(t), f(m)));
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
	var v = !1, y = (n & 1 ? ct : ut)(() => (v = !1, g()));
	o && z(y);
	var b = qr;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? z(y) : i && o ? fn(e) : e;
			return P(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Br && v || b.f & 16384 ? y.v : z(y);
	});
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/disclose-version.js
vn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/defaultAttributes.js
var Bo = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, Vo = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
};
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function Ho(e) {
	return e != null;
}
function Uo(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? Bo.width, a = e.size ?? e.height ?? Bo.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? Vo(...c) : Vo("lucide", ...s, ...c), u = t.strokeWidth ?? Bo["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? Bo.width) / Number(t.size ?? t.width ?? Bo.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(Bo).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && Ho(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && Ho(t.width) && { [r("width")]: t.width },
			..."height" in t && Ho(t.height) && { [r("height")]: t.height },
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
var Wo = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, Go = Symbol("lucide-context"), Ko = () => et(Go), qo = /* @__PURE__ */ new Set([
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
]), Jo = /* @__PURE__ */ _a("<svg><!><!></svg>");
function Y(e, t) {
	tt(t, !0);
	let n = Ko() ?? {}, r = zo(t, "color", 19, () => n.color ?? "currentColor"), i = zo(t, "size", 19, () => n.size ?? 24), a = zo(t, "width", 19, i), o = zo(t, "height", 19, i), s = zo(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = zo(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = zo(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = zo(t, "iconNode", 19, () => []), d = zo(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), p = /* @__PURE__ */ q(t, qo), m = /* @__PURE__ */ M(() => !!t.children || Wo(p)), _ = /* @__PURE__ */ M(() => Uo(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: Vo("lucide-icon", n.class),
		hasA11yProp: z(m),
		attributes: p
	})), v = /* @__PURE__ */ M(() => g(z(_), 3)), y = /* @__PURE__ */ M(() => z(v)[1]), b = /* @__PURE__ */ M(() => h(z(v)[2], () => [], !0)), x = /* @__PURE__ */ M(() => ({
		...z(y),
		class: [...z(y).class.split(" "), t.class]
	}));
	var S = Jo();
	To(S, () => ({ ...z(x) }));
	var C = F(S);
	G(C, 17, () => z(b), Ra, (e, t) => {
		var n = /* @__PURE__ */ M(() => g(z(t), 2));
		let r = () => z(n)[0], i = () => z(n)[1];
		var a = ya();
		$a(wn(a), r, !0, (e, t) => {
			To(e, () => ({ ...i() }));
		}), H(e, a);
	}), Za(L(C), () => t.children ?? f), A(S), H(e, S), nt();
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
	let n = /* @__PURE__ */ q(t, Xo);
	Y(e, J(() => n, { get icon() {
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
	let n = /* @__PURE__ */ q(t, $o);
	Y(e, J(() => n, { get icon() {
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
	let n = /* @__PURE__ */ q(t, ns);
	Y(e, J(() => n, { get icon() {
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
	let n = /* @__PURE__ */ q(t, as);
	Y(e, J(() => n, { get icon() {
		return is;
	} }));
}
// src/AuthBrand.svelte
var ss = (e, t = f, n = f, r = f) => {
	var i = cs();
	R(() => K(i, "transform", `translate(${t() ?? ""} ${n() ?? ""}) scale(${r() ?? ""})`)), H(e, i);
}, cs = /* @__PURE__ */ _a("<g><ellipse cy=\"4\" rx=\"15\" ry=\"4\" fill=\"var(--auth-art-shadow)\" opacity=\".35\"></ellipse><path d=\"M-2 4v-22h4V4z\" fill=\"var(--auth-art-mid)\"></path><path d=\"M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z\" fill=\"url(#auth-tree)\"></path></g>"), ls = /* @__PURE__ */ _a("<path d=\"M29 307 109 281 184 310 105 347Z\" fill=\"var(--auth-art-shadow)\" opacity=\".27\"></path><path d=\"m25 307 86-32 74 27-79 38Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m25 307 81 33v11l-81-32Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m106 340 79-38v12l-79 37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m40 293 69-27 64 23-68 32Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m40 293 65 28v11l-65-27Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m105 321 68-32v12l-68 31Z\" fill=\"var(--auth-art-floor)\"></path><ellipse cx=\"105\" cy=\"298\" rx=\"35\" ry=\"7\" fill=\"var(--auth-art-shadow)\" opacity=\".34\"></ellipse><path d=\"M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z\" fill=\"url(#auth-body)\"></path><path d=\"M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z\" fill=\"url(#auth-body)\"></path><path d=\"M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z\" fill=\"url(#auth-belly)\"></path><path d=\"M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z\" fill=\"url(#auth-body)\"></path><path d=\"M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z\" fill=\"url(#auth-body)\"></path><ellipse cx=\"92\" cy=\"234\" rx=\"17\" ry=\"18\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 92 234)\"></ellipse><ellipse cx=\"117\" cy=\"225\" rx=\"15\" ry=\"17\" fill=\"var(--auth-art-white)\" transform=\"rotate(-13 117 225)\"></ellipse><circle cx=\"96\" cy=\"235\" r=\"8\" fill=\"var(--auth-ink)\"></circle><circle cx=\"120\" cy=\"226\" r=\"7\" fill=\"var(--auth-ink)\"></circle><circle cx=\"98\" cy=\"232\" r=\"2.5\" fill=\"var(--auth-art-white)\"></circle><circle cx=\"122\" cy=\"224\" r=\"2.4\" fill=\"var(--auth-art-white)\"></circle><path d=\"M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z\" fill=\"var(--avatar-beak)\"></path><path d=\"M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z\" fill=\"var(--avatar-beak)\"></path><path d=\"m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z\" fill=\"var(--auth-art-mid)\" opacity=\".57\"></path>", 1), us = /* @__PURE__ */ _a("<path d=\"m15 294 91-31 86 27-89 42Z\" fill=\"url(#auth-plinth)\"></path><path d=\"m15 294 88 38v9l-88-37Z\" fill=\"var(--auth-art-floor)\"></path><path d=\"m103 332 89-42v9l-89 42Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m86 288 24-10 24 9-23 11Z\" fill=\"var(--auth-art-mid)\"></path><path d=\"m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m104 273 9-4v20l-9 4Z\" fill=\"var(--auth-art-mid)\"></path><g transform=\"matrix(1 -.34 0 1 49 203)\"><rect x=\"-9\" y=\"4\" width=\"106\" height=\"85\" rx=\"8\" fill=\"var(--auth-art-mid)\"></rect><rect width=\"106\" height=\"85\" rx=\"8\" fill=\"url(#auth-plinth)\"></rect><path d=\"M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z\" fill=\"var(--auth-art-white)\"></path><path d=\"M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17\" stroke=\"var(--auth-art-highlight)\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><g fill=\"var(--auth-art-highlight)\"><circle cx=\"21\" cy=\"28\" r=\"4\"></circle><circle cx=\"21\" cy=\"45\" r=\"4\"></circle><circle cx=\"21\" cy=\"62\" r=\"4\"></circle><circle cx=\"91\" cy=\"8\" r=\"2\"></circle><circle cx=\"97\" cy=\"8\" r=\"2\"></circle></g><path d=\"M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z\" fill=\"var(--auth-art-mid)\"></path></g><ellipse cx=\"65\" cy=\"196\" rx=\"12\" ry=\"13\" fill=\"url(#auth-body)\" transform=\"rotate(20 65 196)\"></ellipse><path d=\"m60 196 4 4 6-8\" stroke=\"var(--auth-art-white)\" fill=\"none\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), ds = /* @__PURE__ */ V("<div class=\"auth-brand\"><div class=\"auth-brand-top\"><svg class=\"auth-owl-logo\" viewBox=\"0 0 40 38\" aria-hidden=\"true\"><path d=\"m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z\" fill=\"var(--auth-logo-fill)\"></path><path d=\"M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z\" fill=\"var(--auth-art-white)\"></path><circle cx=\"13\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><circle cx=\"27\" cy=\"23\" r=\"4\" fill=\"var(--auth-ink)\"></circle><path d=\"m16 25 4-3 4 3-4 6Z\" fill=\"var(--avatar-beak)\"></path></svg> <p class=\"auth-wordmark\">AutoOwl</p> <p> </p></div> <svg class=\"auth-scene\" viewBox=\"0 0 196 458\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"auth-tree\" x2=\".9\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-mid)\"></stop></linearGradient><linearGradient id=\"auth-plinth\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient><linearGradient id=\"auth-body\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-highlight)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-deep)\"></stop></linearGradient><linearGradient id=\"auth-belly\" x2=\".8\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"var(--auth-art-white)\"></stop><stop offset=\"1\" stop-color=\"var(--auth-art-highlight)\"></stop></linearGradient></defs><path d=\"M0 250q59-14 100 5t96-19v222H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".23\"></path><path d=\"M0 344q47 4 104 25t92 16v73H0Z\" fill=\"var(--auth-art-highlight)\" opacity=\".43\"></path><path d=\"M0 417q37-8 88-28t108-14v83H0Z\" fill=\"var(--auth-art-white)\" opacity=\".55\"></path><path d=\"M55 458q54-51 141-63v63Z\" fill=\"var(--auth-art-highlight)\" opacity=\".28\"></path><!><!><!><!><!><path d=\"m157 343 8-4 8 3-8 5Z\" fill=\"var(--auth-art-highlight)\"></path><path d=\"m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z\" fill=\"var(--auth-art-mid)\" opacity=\".65\"></path></svg></div>");
function fs(e, t) {
	let n = zo(t, "register", 3, !1);
	var r = ds(), i = F(r), a = I(L(F(i), 4), !0);
	A(i);
	var o = L(i, 2), s = L(F(o), 5), c = (e) => {
		var t = ls();
		j(21), H(e, t);
	}, l = (e) => {
		var t = us();
		j(8), H(e, t);
	};
	W(s, (e) => {
		n() ? e(c) : e(l, -1);
	});
	var u = L(s);
	ss(u, () => 30, () => 397, () => .9);
	var d = L(u);
	ss(d, () => 64, () => 394, () => .49);
	var f = L(d);
	ss(f, () => n() ? 39 : 24, () => n() ? 300 : 284, () => .48), ss(L(f), () => n() ? 170 : 179, () => n() ? 294 : 270, () => .58), j(2), A(o), A(r), R(() => U(a, n() ? "开启高效的工作之旅" : "让工作更高效 · 让管理更智能")), H(e, r);
}
// src/api.ts
async function ps(e, t = {}) {
	let n = await fetch(e, {
		credentials: "same-origin",
		...t,
		headers: {
			...t.body ? { "Content-Type": "application/json" } : {},
			...t.headers ?? {}
		}
	});
	if (!n.ok) {
		let e = `请求失败（${n.status}）`;
		try {
			let t = await n.json();
			e = t.message || t.error?.message || e;
		} catch {}
		let t = Error(e);
		throw t.status = n.status, t;
	}
	if (n.status === 204) return;
	let r = await n.json();
	return r && Object.hasOwn(r, "data") ? r.data : r;
}
var ms = (e) => ({
	method: "POST",
	body: JSON.stringify(e)
}), hs = (e) => ({
	method: "PATCH",
	body: JSON.stringify(e)
}), gs = {
	me: () => ps("/api/auth/me"),
	login: (e) => ps("/api/auth/login", ms(e)),
	register: (e) => ps("/api/auth/register", ms(e)),
	logout: () => ps("/api/auth/logout", ms({})),
	workspace: () => ps("/api/workspace"),
	importWorkspace: (e) => ps("/api/workspace/import", ms(e)),
	settings: () => ps("/api/settings"),
	saveSettings: (e) => ps("/api/settings", {
		method: "PUT",
		body: JSON.stringify(e)
	}),
	createTask: (e) => ps("/api/tasks", ms(e)),
	updateTask: (e, t) => ps(`/api/tasks/${encodeURIComponent(e)}`, hs(t)),
	batchStatus: (e, t) => ps("/api/tasks/batch-status", hs({
		ids: e,
		status: t
	})),
	createProject: (e) => ps("/api/projects", ms(e)),
	createAppointment: (e) => ps("/api/appointments", ms(e)),
	createEntry: (e) => ps("/api/entries", ms(e)),
	updateEntry: (e, t) => ps(`/api/entries/${encodeURIComponent(e)}`, hs(t)),
	deleteEntry: (e) => ps(`/api/entries/${encodeURIComponent(e)}`, { method: "DELETE" }),
	attachment: (e) => `/api/entries/${encodeURIComponent(e)}/attachment`,
	message: (e) => ps("/api/messages", ms({ text: e })),
	like: (e, t) => ps(`/api/messages/${encodeURIComponent(e)}/like`, {
		method: "PUT",
		body: JSON.stringify({ liked: t })
	})
};
function _s(e) {
	return e instanceof Error ? e.message : "网络请求失败，请稍后重试。";
}
// src/Login.svelte
var vs = /* @__PURE__ */ V("<p class=\"auth-error\" role=\"alert\"> </p>"), ys = /* @__PURE__ */ V("<p class=\"auth-feedback\" role=\"status\"> </p>"), bs = /* @__PURE__ */ V("<div class=\"auth-page\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><form class=\"auth-card\"><h2>欢迎回来</h2> <p class=\"auth-subtitle\">登录您的 AutoOwl 账号</p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input type=\"email\" name=\"email\" aria-label=\"邮箱地址\" placeholder=\"请输入邮箱地址\" autocomplete=\"email\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" aria-label=\"密码\" placeholder=\"请输入密码\" autocomplete=\"current-password\" required=\"\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <div class=\"auth-options\"><label class=\"auth-check\"><input type=\"checkbox\"/> 记住登录</label> <button type=\"button\" class=\"auth-link\">忘记密码？</button></div> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span>或使用以下方式登录</span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\" aria-label=\"Apple 登录（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"Google 登录（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"更多登录方式（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\">还没有账号？ <button type=\"button\" class=\"auth-link\">立即注册</button></p></form></div></div></div>");
function xs(e, t) {
	tt(t, !0);
	let n = /* @__PURE__ */ N(""), r = /* @__PURE__ */ N(""), i = /* @__PURE__ */ N(!1), a = /* @__PURE__ */ N(!1), o = /* @__PURE__ */ N(""), s = /* @__PURE__ */ N(!1), c = /* @__PURE__ */ N("");
	async function l(e) {
		if (e.preventDefault(), !z(n).trim() || !z(r)) P(o, "请填写邮箱和密码");
		else {
			P(s, !0), P(o, ""), P(c, "");
			try {
				await gs.login({
					email: z(n).trim(),
					password: z(r),
					remember: z(a)
				}), t.switchTo("workbench");
			} catch (e) {
				P(o, _s(e), !0);
			} finally {
				P(s, !1);
			}
		}
	}
	var u = bs(), d = F(u), f = F(d);
	fs(f, {});
	var p = L(f, 2), m = F(p), h = L(F(m), 4), g = (e) => {
		var t = vs(), n = I(t, !0);
		R(() => U(n, z(o))), H(e, t);
	};
	W(h, (e) => {
		z(o) && e(g);
	});
	var _ = L(h, 2), v = (e) => {
		var t = ys(), n = I(t, !0);
		R(() => U(n, z(c))), H(e, t);
	};
	W(_, (e) => {
		z(c) && e(v);
	});
	var y = L(_, 2), b = F(y);
	os(F(b), {
		size: 18,
		"aria-hidden": "true"
	}), A(b);
	var x = L(b, 2);
	xo(x), A(y);
	var S = L(y, 2), C = F(S);
	rs(F(C), {
		size: 18,
		"aria-hidden": "true"
	}), A(C);
	var w = L(C, 2);
	xo(w);
	var T = L(w, 2), ee = F(T), te = (e) => {
		es(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, ne = (e) => {
		Zo(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	W(ee, (e) => {
		z(i) ? e(te) : e(ne, -1);
	}), A(T), A(S);
	var re = L(S, 2), ie = F(re), ae = F(ie);
	xo(ae), j(), A(ie);
	var E = L(ie, 2);
	A(re);
	var oe = L(re, 2), se = I(oe, !0), ce = L(oe, 4), D = F(ce), le = L(D, 2), ue = L(le, 2);
	A(ce);
	var de = L(ce, 2), fe = L(F(de));
	A(de), A(m), A(p), A(d), A(u), R(() => {
		K(w, "type", z(i) ? "text" : "password"), K(T, "aria-label", z(i) ? "隐藏密码" : "显示密码"), oe.disabled = z(s), U(se, z(s) ? "登录中…" : "登录");
	}), aa("submit", m, l), ko(x, () => z(n), (e) => P(n, e)), ko(w, () => z(r), (e) => P(r, e)), B("click", T, () => P(i, !z(i))), Ao(ae, () => z(a), (e) => P(a, e)), B("click", E, () => P(c, "找回密码暂未接入（前端预览）")), B("click", D, () => P(c, "Apple 登录暂不可用（前端预览）")), B("click", le, () => P(c, "Google 登录暂不可用（前端预览）")), B("click", ue, () => P(c, "其他登录方式暂不可用（前端预览）")), B("click", fe, () => t.switchTo("register")), H(e, u), nt();
}
oa(["click"]);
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
	let n = /* @__PURE__ */ q(t, Cs);
	Y(e, J(() => n, { get icon() {
		return Ss;
	} }));
}
// src/Register.svelte
var Ts = /* @__PURE__ */ V("<p class=\"auth-error\" role=\"alert\"> </p>"), Es = /* @__PURE__ */ V("<p class=\"auth-feedback\" role=\"status\"> </p>"), Ds = /* @__PURE__ */ V("<div class=\"auth-page auth-register\"><div class=\"auth-layout\"><!> <div class=\"auth-form-area\"><form class=\"auth-card\"><h2>注册账号</h2> <p class=\"auth-subtitle\">创建您的 AutoOwl 账号</p> <!> <!> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input type=\"text\" name=\"name\" aria-label=\"用户名\" placeholder=\"请输入用户名\" autocomplete=\"username\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input type=\"email\" name=\"email\" aria-label=\"邮箱地址\" placeholder=\"请输入邮箱地址\" autocomplete=\"email\" required=\"\"/></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"password\" aria-label=\"密码\" placeholder=\"请输入密码\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-field\"><span class=\"auth-field-icon\"><!></span> <input name=\"confirm\" aria-label=\"确认密码\" placeholder=\"请再次输入密码\" autocomplete=\"new-password\" required=\"\" minlength=\"8\"/> <button type=\"button\" class=\"auth-eye\"><!></button></label> <label class=\"auth-check auth-terms\"><input type=\"checkbox\"/> <span>我已阅读并同意 <button type=\"button\" class=\"auth-link\">《用户协议》</button> 和 <button type=\"button\" class=\"auth-link\">《隐私政策》</button></span></label> <button type=\"submit\" class=\"auth-submit\"> </button> <div class=\"auth-divider\"><span>或使用以下方式注册</span></div> <div class=\"auth-social\"><button type=\"button\" class=\"auth-social-btn\" aria-label=\"Apple 注册（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\"><path d=\"M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"Google 注册（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\"><path d=\"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z\" fill=\"#4285F4\"></path><path d=\"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z\" fill=\"#34A853\"></path><path d=\"M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z\" fill=\"#FBBC05\"></path><path d=\"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z\" fill=\"#EA4335\"></path></svg></button> <button type=\"button\" class=\"auth-social-btn\" aria-label=\"更多注册方式（不可用）\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z\"></path></svg></button></div> <p class=\"auth-switch\">已有账号？<button type=\"button\" class=\"auth-link\">立即登录</button></p></form></div></div></div>");
function Os(e, t) {
	tt(t, !0);
	let n = /* @__PURE__ */ N(""), r = /* @__PURE__ */ N(""), i = /* @__PURE__ */ N(""), a = /* @__PURE__ */ N(""), o = /* @__PURE__ */ N(!1), s = /* @__PURE__ */ N(!1), c = /* @__PURE__ */ N(!1), l = /* @__PURE__ */ N(""), u = /* @__PURE__ */ N(!1), d = /* @__PURE__ */ N("");
	async function f(e) {
		if (e.preventDefault(), !z(n).trim()) P(l, "请输入用户名");
		else if (!z(r).trim()) P(l, "请输入邮箱地址");
		else if (z(i).length < 8) P(l, "密码至少 8 个字符");
		else if (z(i) !== z(a)) P(l, "两次输入的密码不一致");
		else if (!z(c)) P(l, "请先同意用户协议和隐私政策");
		else {
			P(u, !0), P(l, ""), P(d, "");
			try {
				await gs.register({
					email: z(r).trim(),
					name: z(n).trim(),
					password: z(i)
				}), t.switchTo("workbench");
			} catch (e) {
				P(l, _s(e), !0);
			} finally {
				P(u, !1);
			}
		}
	}
	var p = Ds(), m = F(p), h = F(m);
	fs(h, { register: !0 });
	var g = L(h, 2), _ = F(g), v = L(F(_), 4), y = (e) => {
		var t = Ts(), n = I(t, !0);
		R(() => U(n, z(l))), H(e, t);
	};
	W(v, (e) => {
		z(l) && e(y);
	});
	var b = L(v, 2), x = (e) => {
		var t = Es(), n = I(t, !0);
		R(() => U(n, z(d))), H(e, t);
	};
	W(b, (e) => {
		z(d) && e(x);
	});
	var S = L(b, 2), C = F(S);
	ws(F(C), {
		size: 18,
		"aria-hidden": "true"
	}), A(C);
	var w = L(C, 2);
	xo(w), A(S);
	var T = L(S, 2), ee = F(T);
	os(F(ee), {
		size: 18,
		"aria-hidden": "true"
	}), A(ee);
	var te = L(ee, 2);
	xo(te), A(T);
	var ne = L(T, 2), re = F(ne);
	rs(F(re), {
		size: 18,
		"aria-hidden": "true"
	}), A(re);
	var ie = L(re, 2);
	xo(ie);
	var ae = L(ie, 2), E = F(ae), oe = (e) => {
		es(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, se = (e) => {
		Zo(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	W(E, (e) => {
		z(o) ? e(oe) : e(se, -1);
	}), A(ae), A(ne);
	var ce = L(ne, 2), D = F(ce);
	rs(F(D), {
		size: 18,
		"aria-hidden": "true"
	}), A(D);
	var le = L(D, 2);
	xo(le);
	var ue = L(le, 2), de = F(ue), fe = (e) => {
		es(e, {
			size: 18,
			"aria-hidden": "true"
		});
	}, pe = (e) => {
		Zo(e, {
			size: 18,
			"aria-hidden": "true"
		});
	};
	W(de, (e) => {
		z(s) ? e(fe) : e(pe, -1);
	}), A(ue), A(ce);
	var me = L(ce, 2), he = F(me);
	xo(he);
	var ge = L(he, 2), O = L(F(ge)), _e = L(O, 2);
	A(ge), A(me);
	var ve = L(me, 2), ye = I(ve, !0), k = L(ve, 4), be = F(k), xe = L(be, 2), Se = L(xe, 2);
	A(k);
	var Ce = L(k, 2), j = L(F(Ce));
	A(Ce), A(_), A(g), A(m), A(p), R(() => {
		K(ie, "type", z(o) ? "text" : "password"), K(ae, "aria-label", z(o) ? "隐藏密码" : "显示密码"), K(le, "type", z(s) ? "text" : "password"), K(ue, "aria-label", z(s) ? "隐藏密码" : "显示密码"), ve.disabled = z(u), U(ye, z(u) ? "注册中…" : "注册");
	}), aa("submit", _, f), ko(w, () => z(n), (e) => P(n, e)), ko(te, () => z(r), (e) => P(r, e)), ko(ie, () => z(i), (e) => P(i, e)), B("click", ae, () => P(o, !z(o))), ko(le, () => z(a), (e) => P(a, e)), B("click", ue, () => P(s, !z(s))), Ao(he, () => z(c), (e) => P(c, e)), B("click", O, () => P(d, "用户协议暂未提供（前端预览）")), B("click", _e, () => P(d, "隐私政策暂未提供（前端预览）")), B("click", be, () => P(d, "Apple 注册暂不可用（前端预览）")), B("click", xe, () => P(d, "Google 注册暂不可用（前端预览）")), B("click", Se, () => P(d, "其他注册方式暂不可用（前端预览）")), B("click", j, () => t.switchTo("login")), H(e, p), nt();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/bell.svelte
var ks = {
	name: "bell",
	size: 24,
	node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]
};
ks.node;
var As = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function js(e, t) {
	let n = /* @__PURE__ */ q(t, As);
	Y(e, J(() => n, { get icon() {
		return ks;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/house.svelte
var Ms = {
	name: "house",
	size: 24,
	node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	aliases: ["home"]
};
Ms.node;
var Ns = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ps(e, t) {
	let n = /* @__PURE__ */ q(t, Ns);
	Y(e, J(() => n, { get icon() {
		return Ms;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list-checks.svelte
var Fs = {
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
Fs.node;
var Is = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ls(e, t) {
	let n = /* @__PURE__ */ q(t, Is);
	Y(e, J(() => n, { get icon() {
		return Fs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/columns-3.svelte
var Rs = {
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
Rs.node;
var zs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bs(e, t) {
	let n = /* @__PURE__ */ q(t, zs);
	Y(e, J(() => n, { get icon() {
		return Rs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/panels-top-left.svelte
var Vs = {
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
Vs.node;
var Hs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Us(e, t) {
	let n = /* @__PURE__ */ q(t, Hs);
	Y(e, J(() => n, { get icon() {
		return Vs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-open.svelte
var Ws = {
	name: "folder-open",
	size: 24,
	node: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]
};
Ws.node;
var Gs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ks(e, t) {
	let n = /* @__PURE__ */ q(t, Gs);
	Y(e, J(() => n, { get icon() {
		return Ws;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-days.svelte
var qs = {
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
qs.node;
var Js = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ys(e, t) {
	let n = /* @__PURE__ */ q(t, Js);
	Y(e, J(() => n, { get icon() {
		return qs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var Xs = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
Xs.node;
var Zs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qs(e, t) {
	let n = /* @__PURE__ */ q(t, Zs);
	Y(e, J(() => n, { get icon() {
		return Xs;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/notebook-pen.svelte
var $s = {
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
$s.node;
var ec = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function tc(e, t) {
	let n = /* @__PURE__ */ q(t, ec);
	Y(e, J(() => n, { get icon() {
		return $s;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/users.svelte
var nc = {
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
nc.node;
var rc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ic(e, t) {
	let n = /* @__PURE__ */ q(t, rc);
	Y(e, J(() => n, { get icon() {
		return nc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/settings.svelte
var ac = {
	name: "settings",
	size: 24,
	node: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]]
};
ac.node;
var oc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function sc(e, t) {
	let n = /* @__PURE__ */ q(t, oc);
	Y(e, J(() => n, { get icon() {
		return ac;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/search.svelte
var cc = {
	name: "search",
	size: 24,
	node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}]]
};
cc.node;
var lc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function uc(e, t) {
	let n = /* @__PURE__ */ q(t, lc);
	Y(e, J(() => n, { get icon() {
		return cc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/menu.svelte
var dc = {
	name: "menu",
	size: 24,
	node: [
		["path", { d: "M4 5h16" }],
		["path", { d: "M4 12h16" }],
		["path", { d: "M4 19h16" }]
	]
};
dc.node;
var fc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function pc(e, t) {
	let n = /* @__PURE__ */ q(t, fc);
	Y(e, J(() => n, { get icon() {
		return dc;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/plus.svelte
var mc = {
	name: "plus",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]
};
mc.node;
var hc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gc(e, t) {
	let n = /* @__PURE__ */ q(t, hc);
	Y(e, J(() => n, { get icon() {
		return mc;
	} }));
}
// node_modules/.pnpm/tailwind-variants@3.3.0_tai_ffe44c495a61b3ac65a6b2a338a29cd6/node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var _c = Array.isArray, vc = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (_c(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : vc(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, yc = /\s+/g, bc = Array.isArray, xc = (e) => typeof e != "string" || !e ? e : e.replace(yc, " ").trim(), Sc = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, Cc = (...e) => {
	let t = vc(e);
	if (t) return Sc(t) ? xc(t) : t;
}, wc = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, Tc = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Ec = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, Dc = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? Cc(n[e], r) : r;
	}
	return e;
}, Oc = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		bc(r) ? Oc(r, t) : r && t.push(r);
	}
}, kc = (...e) => {
	let t = [];
	Oc(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, Ac = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = bc(t) || bc(n) ? kc(n, t) : typeof t == "object" && typeof n == "object" && t && n ? Ac(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, jc = {
	twMerge: !0,
	twMergeConfig: {}
}, Mc = 256, Nc = 128, Pc = /* @__PURE__ */ Symbol("tv-cache-miss"), Fc = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", Ic = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = wc(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, Lc = (e, t) => {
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
}, Rc = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = Ic(c);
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
		let c = Ic(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, zc = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Lc(n, i[t]), n += ",";
		}
		n += "c=", n = Lc(n, i.class), n += "|cn=", n = Lc(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = Lc(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = Lc(n, i.class), n += "|cn=", n = Lc(n, i.className), n += ";";
	}
	return n;
}, Bc = (e = Mc) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : Pc;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, Vc = (e = Nc) => {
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
			return Pc;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, Hc = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!Fc(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= Vc();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== Pc) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function Uc() {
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
var Wc = Uc(), Gc = (e) => {
	!Tc(e.twMergeConfig) && !Ec(e.twMergeConfig, Wc.cachedTwMergeConfig) && (Wc.didTwMergeConfigChange = !0, Wc.cachedTwMergeConfig = e.twMergeConfig);
}, Kc = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: Tc(a)
		});
	}
	return n;
}, qc = (e) => {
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
}, Jc = (e) => {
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
}, Yc = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, Xc = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...jc,
		...t
	}, l = e.slots !== void 0, u = n?.base ? Cc(n.base, e?.base) : e?.base, d = n?.variants && !Tc(n.variants) ? Ac(i, n.variants) : i, f = n?.defaultVariants && !Tc(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	Gc(c);
	let p = !n?.slots || Tc(n.slots), m = l ? p && n?.base ? Cc(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : Cc(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : Dc({ ...n?.slots }, Tc(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || Tc(n.compoundVariants) ? a : kc(n?.compoundVariants, a), v = !n?.compoundSlots || Tc(n.compoundSlots) ? o : kc(n?.compoundSlots, o), y = Object.keys(d);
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
}, Zc = (e) => (e.compiledVariants === null && (e.compiledVariants = Kc(e.variants, e.variantKeys), e.compiledCompoundVariants = qc(e.compoundVariants), e.compiledCompoundSlots = Jc(e.compoundSlots), e.compiledCompoundSlotsBySlot = Yc(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), Qc = [], $c = [], el = [], tl = [], nl = [], rl = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, il = (e) => e == null || e === !1, al = (e, t) => {
	if (!Array.isArray(e)) return e === t || il(e) && il(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || il(r) && il(t)) return !0;
	}
	return !1;
}, ol = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = wc(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? wc(o);
	return e.values[s || "false"];
}, sl = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!al(r[i], t[i])) return !1;
	}
	return !0;
}, cl = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, ll = (e, t, n) => {
	let r = $c;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = ol(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, ul = (e, t, n, r, i) => {
	let a = $c;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = ol(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, dl = (e, t) => {
	let n = el;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		sl(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, fl = (e, t, n) => {
	let r = tl;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		sl(a, n) && (cl(r, e, a.source.class), cl(r, e, a.source.className));
	}
	return r;
}, pl = (e, t) => {
	let n = nl;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		sl(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, ml = (e, t) => {
	let { base: n, config: r } = e, i = Pc, a = Hc(t, r);
	return ((e) => (i === Pc && (i = t(r, n)), a(i, e)));
}, hl = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = Qc, u = null, d = Hc(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? dl(s, rl(i, e)) : void 0;
		return t(r, n, ll(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (Zc(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? Qc);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= Bc();
			let e = Rc(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? zc(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === Pc ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, gl = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Zc(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = Hc(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? Qc, y = (e, o) => {
					let s = h ? rl(r, e, o) : void 0, c = s ? fl(d, u, s) : void 0, l = s ? pl(f, s) : void 0;
					return t(n, a[d], ul(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= Bc();
						let i = Rc(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === Pc ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? zc(t, n) : "";
		}
		return d;
	});
}, _l = (e, t) => {
	if (e.mode === "plain") return ml(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? gl(e, t) : hl(e, t), n(r)));
}, vl = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, yl = (e) => {
	let t = (t, n) => {
		let r = Xc(t, n), i = _l(r, e);
		return vl(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? Ac(e, r) : e)
	};
}, bl = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, xl = (e, t) => ({
	classGroupId: e,
	validator: t
}), Sl = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Cl = "-", wl = [], Tl = "arbitrary..", El = (e) => {
	let t = kl(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return Ol(e);
			let n = e.split(Cl);
			return Dl(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? bl(i, t) : t : i || wl;
			}
			return n[e] || wl;
		}
	};
}, Dl = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Dl(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Cl) : e.slice(t).join(Cl), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Ol = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? Tl + r : void 0;
}, kl = (e) => {
	let { theme: t, classGroups: n } = e;
	return Al(n, t);
}, Al = (e, t) => {
	let n = Sl();
	for (let r in e) jl(e[r], n, r, t);
	return n;
}, jl = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Ml(e[a], t, n, r);
}, Ml = (e, t, n, r) => {
	typeof e == "string" ? Nl(e, t, n) : typeof e == "function" ? Pl(e, t, n, r) : Fl(e, t, n, r);
}, Nl = (e, t, n) => {
	let r = e === "" ? t : Il(t, e);
	r.classGroupId = n;
}, Pl = (e, t, n, r) => {
	Ll(e) ? jl(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(xl(n, e)));
}, Fl = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		jl(o, Il(t, a), n, r);
	}
}, Il = (e, t) => {
	let n = e, r = t.split(Cl), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Sl(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Ll = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Rl = "!", zl = 58, Bl = 47, Vl = 91, Hl = 93, Ul = 40, Wl = 41, Gl = 33, Kl = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), ql = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === zl) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === Bl) {
				a = s;
				continue;
			}
		}
		o === Vl ? n++ : o === Hl ? n-- : o === Ul ? r++ : o === Wl && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === Gl ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === Gl && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return Kl(t, l, c, d);
}, Jl = (e) => {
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
}, Yl = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, Xl = 4096, Zl = 16384, Ql = (e) => {
	let t = Jl(e), n = $l(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = El(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = ql(e);
		if (a) return Yl;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return Yl;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + Rl : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > Xl && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: ql,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > Zl && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, $l = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, eu = 500, tu = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = Ql(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > eu && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(vc(e));
	return c.mergeString = o, c;
}, nu = [], ru = (e) => {
	let t = (t) => t[e] || nu;
	return t.isThemeGetter = !0, t;
}, iu = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, au = /^\((?:(\w[\w-]*):)?(.+)\)$/i, ou = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, su = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, cu = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, lu = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, uu = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, du = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, fu = Number, pu = Number.isNaN, mu = Number.isInteger, hu = (e) => ou.test(e), gu = (e) => !!e && !pu(fu(e)), _u = (e) => !!e && mu(fu(e)), vu = (e) => e.endsWith("%") && gu(e.slice(0, -1)), yu = (e) => su.test(e), bu = () => !0, xu = (e) => cu.test(e) && !lu.test(e), Su = () => !1, Cu = (e) => uu.test(e), wu = (e) => du.test(e), Tu = (e) => !X(e) && !Z(e), Eu = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Du = (e) => Hu(e, Ku, Su), X = (e) => iu.test(e), Ou = (e) => Hu(e, qu, xu), ku = (e) => Hu(e, Ju, gu), Au = (e) => Hu(e, Xu, bu), ju = (e) => Hu(e, Yu, Su), Mu = (e) => Hu(e, Wu, Su), Nu = (e) => Hu(e, Gu, wu), Pu = (e) => Hu(e, Zu, Cu), Z = (e) => au.test(e), Fu = (e) => Uu(e, qu), Iu = (e) => Uu(e, Yu), Lu = (e) => Uu(e, Wu), Ru = (e) => Uu(e, Ku), zu = (e) => Uu(e, Gu), Bu = (e) => Uu(e, Zu, !0), Vu = (e) => Uu(e, Xu, !0), Hu = (e, t, n) => {
	let r = iu.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Uu = (e, t, n = !1) => {
	let r = au.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Wu = (e) => e === "position" || e === "percentage", Gu = (e) => e === "image" || e === "url", Ku = (e) => e === "length" || e === "size" || e === "bg-size", qu = (e) => e === "length", Ju = (e) => e === "number", Yu = (e) => e === "family-name", Xu = (e) => e === "number" || e === "weight", Zu = (e) => e === "shadow", Qu = () => {
	let e = ru("color"), t = ru("font"), n = ru("text"), r = ru("font-weight"), i = ru("tracking"), a = ru("leading"), o = ru("breakpoint"), s = ru("container"), c = ru("spacing"), l = ru("radius"), u = ru("shadow"), d = ru("inset-shadow"), f = ru("text-shadow"), p = ru("drop-shadow"), m = ru("blur"), h = ru("perspective"), g = ru("aspect"), _ = ru("ease"), v = ru("animate"), y = () => [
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
		hu,
		"full",
		"auto",
		...w()
	], ee = () => [
		_u,
		"none",
		"subgrid",
		Z,
		X
	], te = () => [
		"auto",
		{ span: [
			"full",
			_u,
			Z,
			X
		] },
		_u,
		Z,
		X
	], ne = () => [
		_u,
		"auto",
		Z,
		X
	], re = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		X
	], ie = () => [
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
	], ae = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], E = () => ["auto", ...w()], oe = () => [
		hu,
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
	], se = () => [
		hu,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ce = () => [
		hu,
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
	], D = () => [
		e,
		Z,
		X
	], le = () => [
		...b(),
		Lu,
		Mu,
		{ position: [Z, X] }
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
		Ru,
		Du,
		{ size: [Z, X] }
	], fe = () => [
		vu,
		Fu,
		Ou
	], pe = () => [
		"",
		"none",
		"full",
		l,
		Z,
		X
	], me = () => [
		"",
		gu,
		Fu,
		Ou
	], he = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ge = () => [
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
	], O = () => [
		gu,
		vu,
		Lu,
		Mu
	], _e = () => [
		"",
		"none",
		m,
		Z,
		X
	], ve = () => [
		"none",
		gu,
		Z,
		X
	], ye = () => [
		"none",
		gu,
		Z,
		X
	], k = () => [
		gu,
		Z,
		X
	], be = () => [
		hu,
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
			blur: [yu],
			breakpoint: [yu],
			color: [bu],
			container: [yu],
			"drop-shadow": [yu],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Tu],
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
			"inset-shadow": [yu],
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
			radius: [yu],
			shadow: [yu],
			spacing: ["px", gu],
			text: [yu],
			"text-shadow": [yu],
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
				hu,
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
			"container-named": [Eu],
			columns: [{ columns: [
				gu,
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
				_u,
				"auto",
				Z,
				X
			] }],
			basis: [{ basis: [
				hu,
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
				gu,
				hu,
				"auto",
				"initial",
				"none",
				X
			] }],
			grow: [{ grow: [
				"",
				gu,
				Z,
				X
			] }],
			shrink: [{ shrink: [
				"",
				gu,
				Z,
				X
			] }],
			order: [{ order: [
				_u,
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
			"auto-cols": [{ "auto-cols": re() }],
			"auto-rows": [{ "auto-rows": re() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...ie(), "normal"] }],
			"justify-items": [{ "justify-items": [...ae(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...ae()] }],
			"align-content": [{ content: ["normal", ...ie()] }],
			"align-items": [{ items: [...ae(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...ae(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ie() }],
			"place-items": [{ "place-items": [...ae(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...ae()] }],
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
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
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
				Fu,
				Ou
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Vu,
				Au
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
				vu,
				X
			] }],
			"font-family": [{ font: [
				Iu,
				ju,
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
				gu,
				"none",
				Z,
				ku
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
			"placeholder-color": [{ placeholder: D() }],
			"text-color": [{ text: D() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...he(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				gu,
				"from-font",
				"auto",
				Z,
				Ou
			] }],
			"text-decoration-color": [{ decoration: D() }],
			"underline-offset": [{ "underline-offset": [
				gu,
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
				_u,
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
						_u,
						Z,
						X
					],
					radial: [
						"",
						Z,
						X
					],
					conic: [
						_u,
						Z,
						X
					]
				},
				zu,
				Nu
			] }],
			"bg-color": [{ bg: D() }],
			"gradient-from-pos": [{ from: fe() }],
			"gradient-via-pos": [{ via: fe() }],
			"gradient-to-pos": [{ to: fe() }],
			"gradient-from": [{ from: D() }],
			"gradient-via": [{ via: D() }],
			"gradient-to": [{ to: D() }],
			rounded: [{ rounded: pe() }],
			"rounded-s": [{ "rounded-s": pe() }],
			"rounded-e": [{ "rounded-e": pe() }],
			"rounded-t": [{ "rounded-t": pe() }],
			"rounded-r": [{ "rounded-r": pe() }],
			"rounded-b": [{ "rounded-b": pe() }],
			"rounded-l": [{ "rounded-l": pe() }],
			"rounded-ss": [{ "rounded-ss": pe() }],
			"rounded-se": [{ "rounded-se": pe() }],
			"rounded-ee": [{ "rounded-ee": pe() }],
			"rounded-es": [{ "rounded-es": pe() }],
			"rounded-tl": [{ "rounded-tl": pe() }],
			"rounded-tr": [{ "rounded-tr": pe() }],
			"rounded-br": [{ "rounded-br": pe() }],
			"rounded-bl": [{ "rounded-bl": pe() }],
			"border-w": [{ border: me() }],
			"border-w-x": [{ "border-x": me() }],
			"border-w-y": [{ "border-y": me() }],
			"border-w-s": [{ "border-s": me() }],
			"border-w-e": [{ "border-e": me() }],
			"border-w-bs": [{ "border-bs": me() }],
			"border-w-be": [{ "border-be": me() }],
			"border-w-t": [{ "border-t": me() }],
			"border-w-r": [{ "border-r": me() }],
			"border-w-b": [{ "border-b": me() }],
			"border-w-l": [{ "border-l": me() }],
			"divide-x": [{ "divide-x": me() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": me() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...he(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...he(),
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
				...he(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				gu,
				Z,
				X
			] }],
			"outline-w": [{ outline: [
				"",
				gu,
				Fu,
				Ou
			] }],
			"outline-color": [{ outline: D() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Bu,
				Pu
			] }],
			"shadow-color": [{ shadow: D() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Bu,
				Pu
			] }],
			"inset-shadow-color": [{ "inset-shadow": D() }],
			"ring-w": [{ ring: me() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: D() }],
			"ring-offset-w": [{ "ring-offset": [gu, Ou] }],
			"ring-offset-color": [{ "ring-offset": D() }],
			"inset-ring-w": [{ "inset-ring": me() }],
			"inset-ring-color": [{ "inset-ring": D() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Bu,
				Pu
			] }],
			"text-shadow-color": [{ "text-shadow": D() }],
			opacity: [{ opacity: [
				gu,
				Z,
				X
			] }],
			"mix-blend": [{ "mix-blend": [
				...ge(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ge() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [gu] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": O() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": O() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": D() }],
			"mask-image-t-from-pos": [{ "mask-t-from": O() }],
			"mask-image-t-to-pos": [{ "mask-t-to": O() }],
			"mask-image-t-from-color": [{ "mask-t-from": D() }],
			"mask-image-t-to-color": [{ "mask-t-to": D() }],
			"mask-image-r-from-pos": [{ "mask-r-from": O() }],
			"mask-image-r-to-pos": [{ "mask-r-to": O() }],
			"mask-image-r-from-color": [{ "mask-r-from": D() }],
			"mask-image-r-to-color": [{ "mask-r-to": D() }],
			"mask-image-b-from-pos": [{ "mask-b-from": O() }],
			"mask-image-b-to-pos": [{ "mask-b-to": O() }],
			"mask-image-b-from-color": [{ "mask-b-from": D() }],
			"mask-image-b-to-color": [{ "mask-b-to": D() }],
			"mask-image-l-from-pos": [{ "mask-l-from": O() }],
			"mask-image-l-to-pos": [{ "mask-l-to": O() }],
			"mask-image-l-from-color": [{ "mask-l-from": D() }],
			"mask-image-l-to-color": [{ "mask-l-to": D() }],
			"mask-image-x-from-pos": [{ "mask-x-from": O() }],
			"mask-image-x-to-pos": [{ "mask-x-to": O() }],
			"mask-image-x-from-color": [{ "mask-x-from": D() }],
			"mask-image-x-to-color": [{ "mask-x-to": D() }],
			"mask-image-y-from-pos": [{ "mask-y-from": O() }],
			"mask-image-y-to-pos": [{ "mask-y-to": O() }],
			"mask-image-y-from-color": [{ "mask-y-from": D() }],
			"mask-image-y-to-color": [{ "mask-y-to": D() }],
			"mask-image-radial": [{ "mask-radial": [Z, X] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": O() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": O() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": D() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [gu] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": O() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": O() }],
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
				gu,
				Z,
				X
			] }],
			contrast: [{ contrast: [
				gu,
				Z,
				X
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Bu,
				Pu
			] }],
			"drop-shadow-color": [{ "drop-shadow": D() }],
			grayscale: [{ grayscale: [
				"",
				gu,
				Z,
				X
			] }],
			"hue-rotate": [{ "hue-rotate": [
				gu,
				Z,
				X
			] }],
			invert: [{ invert: [
				"",
				gu,
				Z,
				X
			] }],
			saturate: [{ saturate: [
				gu,
				Z,
				X
			] }],
			sepia: [{ sepia: [
				"",
				gu,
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
				gu,
				Z,
				X
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				gu,
				Z,
				X
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				gu,
				Z,
				X
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				gu,
				Z,
				X
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				gu,
				Z,
				X
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				gu,
				Z,
				X
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				gu,
				Z,
				X
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				gu,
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
				gu,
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
				gu,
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
				_u,
				Z,
				X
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
			fill: [{ fill: ["none", ...D()] }],
			"stroke-w": [{ stroke: [
				gu,
				Fu,
				Ou,
				ku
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
}, $u = (e, { extend: t = {}, override: n = {} }) => (td(e.theme, n.theme), td(e.classGroups, n.classGroups), td(e.conflictingClassGroups, n.conflictingClassGroups), td(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), ed(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), ed(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), nd(e.theme, t.theme), nd(e.classGroups, t.classGroups), nd(e.conflictingClassGroups, t.conflictingClassGroups), nd(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), rd(e, t, "postfixLookupClassGroups"), rd(e, t, "orderSensitiveModifiers"), e), ed = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, td = (e, t) => {
	if (t) for (let n in t) ed(e, n, t[n]);
}, nd = (e, t) => {
	if (t) for (let n in t) rd(e, t, n);
}, rd = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, id = (e) => tu(e ? typeof e == "function" ? () => e(Qu()) : () => $u(Qu(), e) : Qu), ad = (e) => {
	if (Tc(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !Tc(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, od = (e) => {
	let t = id(ad(e));
	return (e) => t.mergeString(e);
}, sd, cd = () => (sd ||= id(), sd), ld = () => ((!Wc.cachedTwMerge || Wc.didTwMergeConfigChange) && (Wc.didTwMergeConfigChange = !1, Wc.cachedTwMerge = od(Wc.cachedTwMergeConfig)), Wc.cachedTwMerge), ud = (e) => {
	let t = e?.twMergeConfig;
	t && !Tc(t) && (Ec(t, Wc.cachedTwMergeConfig) || (Wc.cachedTwMergeConfig = t, Wc.didTwMergeConfigChange = !0));
}, dd = (e) => vc(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var fd = Wc.reset.bind(Wc);
Wc.reset = () => {
	sd = void 0, fd();
};
var pd = (e, t) => {
	let n = dd(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (ud(t), (t?.twMergeConfig && !Tc(t.twMergeConfig) ? ld() : cd().mergeString)(n) || void 0);
}, md = yl((e, ...t) => pd(t, e)), hd = md.tv;
md.createTV;
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var gd = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, _d = (e, t) => ({
	classGroupId: e,
	validator: t
}), vd = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), yd = "-", bd = [], xd = "arbitrary..", Sd = (e) => {
	let t = Td(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return wd(e);
			let n = e.split(yd);
			return Cd(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? gd(i, t) : t : i || bd;
			}
			return n[e] || bd;
		}
	};
}, Cd = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Cd(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(yd) : e.slice(t).join(yd), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, wd = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? xd + r : void 0;
})(), Td = (e) => {
	let { theme: t, classGroups: n } = e;
	return Ed(n, t);
}, Ed = (e, t) => {
	let n = vd();
	for (let r in e) Dd(e[r], n, r, t);
	return n;
}, Dd = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Od(e[a], t, n, r);
}, Od = (e, t, n, r) => {
	typeof e == "string" ? kd(e, t, n) : typeof e == "function" ? Ad(e, t, n, r) : jd(e, t, n, r);
}, kd = (e, t, n) => {
	let r = e === "" ? t : Md(t, e);
	r.classGroupId = n;
}, Ad = (e, t, n, r) => {
	Nd(e) ? Dd(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(_d(n, e)));
}, jd = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Dd(o, Md(t, a), n, r);
	}
}, Md = (e, t) => {
	let n = e, r = t.split(yd), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = vd(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Nd = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Pd = (e) => {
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
}, Fd = "!", Id = ":", Ld = [], Rd = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), zd = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === Id) {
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
		s.endsWith(Fd) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Fd) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(Fd) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return Rd(t, l, c, d);
	};
	if (t) {
		let e = t + Id, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Rd(Ld, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Bd = (e) => {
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
}, Vd = (e) => ({
	cache: Pd(e.cacheSize),
	parseClassName: zd(e),
	sortModifiers: Bd(e),
	postfixLookupClassGroupIds: Hd(e),
	...Sd(e)
}), Hd = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Ud = /\s+/, Wd = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Ud), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Fd : _, y = v + g;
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
}, Gd = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Kd(n)) && (i && (i += " "), i += r);
	return i;
}, Kd = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Kd(e[r])) && (n && (n += " "), n += t);
	return n;
}, qd = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Vd(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Wd(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Gd(...e));
}, Jd = [], Yd = (e) => {
	let t = (t) => t[e] || Jd;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Xd = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Zd = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Qd = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, $d = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ef = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, tf = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, nf = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, rf = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, af = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, of = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, sf = (e) => Qd.test(e), cf = (e) => !!e && !Number.isNaN(Number(e)), lf = (e) => !!e && Number.isInteger(Number(e)), uf = (e) => e.endsWith("%") && cf(e.slice(0, -1)), df = (e) => $d.test(e), ff = () => !0, pf = (e) => (ef.test(e) || tf.test(e)) && !nf.test(e), mf = (e) => rf.test(e) && !nf.test(e), hf = () => !1, gf = (e) => af.test(e), _f = (e) => of.test(e), vf = (e) => !Q(e) && !$(e), yf = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), bf = (e) => Lf(e, Vf, hf), Q = (e) => Xd.test(e), xf = (e) => Lf(e, Hf, pf), Sf = (e) => Lf(e, Uf, mf), Cf = (e) => Lf(e, Wf, cf), wf = (e) => Lf(e, Kf, ff), Tf = (e) => Lf(e, Gf, hf), Ef = (e) => Lf(e, zf, hf), Df = (e) => Lf(e, Bf, _f), Of = (e) => Lf(e, qf, gf), $ = (e) => Zd.test(e), kf = (e) => Rf(e, Hf), Af = (e) => Rf(e, Uf, !0), jf = (e) => Rf(e, Gf), Mf = (e) => Rf(e, zf), Nf = (e) => Rf(e, Vf), Pf = (e) => Rf(e, Bf), Ff = (e) => Rf(e, qf, !0), If = (e) => Rf(e, Kf, !0), Lf = (e, t, n) => {
	let r = Xd.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Rf = (e, t, n = !1) => {
	let r = Zd.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, zf = (e) => e === "position" || e === "percentage", Bf = (e) => e === "image" || e === "url", Vf = (e) => e === "length" || e === "size" || e === "bg-size", Hf = (e) => e === "length", Uf = (e) => e !== "color", Wf = (e) => e === "number", Gf = (e) => e === "family-name", Kf = (e) => e === "number" || e === "weight", qf = (e) => e === "shadow", Jf = /*#__PURE__*/ qd(() => {
	let e = Yd("color"), t = Yd("font"), n = Yd("text"), r = Yd("font-weight"), i = Yd("tracking"), a = Yd("leading"), o = Yd("breakpoint"), s = Yd("container"), c = Yd("spacing"), l = Yd("radius"), u = Yd("shadow"), d = Yd("inset-shadow"), f = Yd("text-shadow"), p = Yd("drop-shadow"), m = Yd("blur"), h = Yd("perspective"), g = Yd("aspect"), _ = Yd("ease"), v = Yd("animate"), y = () => [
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
		sf,
		"full",
		"auto",
		...w()
	], ee = () => [
		lf,
		"none",
		"subgrid",
		$,
		Q
	], te = () => [
		"auto",
		{ span: [
			"full",
			lf,
			$,
			Q
		] },
		lf,
		$,
		Q
	], ne = () => [
		lf,
		"auto",
		$,
		Q
	], re = () => [
		"auto",
		"min",
		"max",
		"fr",
		cf,
		$,
		Q
	], ie = () => [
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
	], ae = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], E = () => ["auto", ...w()], oe = () => [
		sf,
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
	], se = () => [
		s,
		sf,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ce = () => [
		sf,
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
	], D = () => [
		e,
		$,
		Q
	], le = () => [
		...b(),
		Mf,
		Ef,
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
		Nf,
		bf,
		{ size: [$, Q] }
	], fe = () => [
		uf,
		kf,
		xf
	], pe = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], me = () => [
		"",
		cf,
		kf,
		xf
	], he = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ge = () => [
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
	], O = () => [
		cf,
		uf,
		Af,
		Sf
	], _e = () => [
		"",
		"none",
		m,
		$,
		Q
	], ve = () => [
		"none",
		cf,
		$,
		Q
	], ye = () => [
		"none",
		cf,
		$,
		Q
	], k = () => [
		cf,
		$,
		Q
	], be = () => [
		sf,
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
			blur: [df],
			breakpoint: [df],
			color: [ff],
			container: [df],
			"drop-shadow": [df],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [vf],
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
			"inset-shadow": [df],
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
			radius: [df],
			shadow: [df],
			spacing: ["px", cf],
			text: [df],
			"text-shadow": [df],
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
				sf,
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
			"container-named": [yf],
			columns: [{ columns: [
				cf,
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
				lf,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				sf,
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
				cf,
				sf,
				"auto",
				"initial",
				"none",
				$,
				Q
			] }],
			grow: [{ grow: [
				"",
				cf,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				cf,
				$,
				Q
			] }],
			order: [{ order: [
				lf,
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
			"auto-cols": [{ "auto-cols": re() }],
			"auto-rows": [{ "auto-rows": re() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...ie(), "normal"] }],
			"justify-items": [{ "justify-items": [...ae(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...ae()] }],
			"align-content": [{ content: ["normal", ...ie()] }],
			"align-items": [{ items: [...ae(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...ae(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ie() }],
			"place-items": [{ "place-items": [...ae(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...ae()] }],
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
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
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
				kf,
				xf
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				If,
				wf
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
				uf,
				$,
				Q
			] }],
			"font-family": [{ font: [
				jf,
				Tf,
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
				cf,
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
			"placeholder-color": [{ placeholder: D() }],
			"text-color": [{ text: D() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...he(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				cf,
				"from-font",
				"auto",
				kf,
				Mf,
				xf
			] }],
			"text-decoration-color": [{ decoration: D() }],
			"underline-offset": [{ "underline-offset": [
				cf,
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
				lf,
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
						lf,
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
						lf,
						$,
						Q
					]
				},
				Pf,
				Df
			] }],
			"bg-color": [{ bg: D() }],
			"gradient-from-pos": [{ from: fe() }],
			"gradient-via-pos": [{ via: fe() }],
			"gradient-to-pos": [{ to: fe() }],
			"gradient-from": [{ from: D() }],
			"gradient-via": [{ via: D() }],
			"gradient-to": [{ to: D() }],
			rounded: [{ rounded: pe() }],
			"rounded-s": [{ "rounded-s": pe() }],
			"rounded-e": [{ "rounded-e": pe() }],
			"rounded-t": [{ "rounded-t": pe() }],
			"rounded-r": [{ "rounded-r": pe() }],
			"rounded-b": [{ "rounded-b": pe() }],
			"rounded-l": [{ "rounded-l": pe() }],
			"rounded-ss": [{ "rounded-ss": pe() }],
			"rounded-se": [{ "rounded-se": pe() }],
			"rounded-ee": [{ "rounded-ee": pe() }],
			"rounded-es": [{ "rounded-es": pe() }],
			"rounded-tl": [{ "rounded-tl": pe() }],
			"rounded-tr": [{ "rounded-tr": pe() }],
			"rounded-br": [{ "rounded-br": pe() }],
			"rounded-bl": [{ "rounded-bl": pe() }],
			"border-w": [{ border: me() }],
			"border-w-x": [{ "border-x": me() }],
			"border-w-y": [{ "border-y": me() }],
			"border-w-s": [{ "border-s": me() }],
			"border-w-e": [{ "border-e": me() }],
			"border-w-bs": [{ "border-bs": me() }],
			"border-w-be": [{ "border-be": me() }],
			"border-w-t": [{ "border-t": me() }],
			"border-w-r": [{ "border-r": me() }],
			"border-w-b": [{ "border-b": me() }],
			"border-w-l": [{ "border-l": me() }],
			"divide-x": [{ "divide-x": me() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": me() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...he(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...he(),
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
				...he(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				cf,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				cf,
				kf,
				xf
			] }],
			"outline-color": [{ outline: D() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Ff,
				Of
			] }],
			"shadow-color": [{ shadow: D() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Ff,
				Of
			] }],
			"inset-shadow-color": [{ "inset-shadow": D() }],
			"ring-w": [{ ring: me() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: D() }],
			"ring-offset-w": [{ "ring-offset": [cf, xf] }],
			"ring-offset-color": [{ "ring-offset": D() }],
			"inset-ring-w": [{ "inset-ring": me() }],
			"inset-ring-color": [{ "inset-ring": D() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Ff,
				Of
			] }],
			"text-shadow-color": [{ "text-shadow": D() }],
			opacity: [{ opacity: [
				cf,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...ge(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ge() }],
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
				cf,
				$,
				Q
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": O() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": O() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": D() }],
			"mask-image-t-from-pos": [{ "mask-t-from": O() }],
			"mask-image-t-to-pos": [{ "mask-t-to": O() }],
			"mask-image-t-from-color": [{ "mask-t-from": D() }],
			"mask-image-t-to-color": [{ "mask-t-to": D() }],
			"mask-image-r-from-pos": [{ "mask-r-from": O() }],
			"mask-image-r-to-pos": [{ "mask-r-to": O() }],
			"mask-image-r-from-color": [{ "mask-r-from": D() }],
			"mask-image-r-to-color": [{ "mask-r-to": D() }],
			"mask-image-b-from-pos": [{ "mask-b-from": O() }],
			"mask-image-b-to-pos": [{ "mask-b-to": O() }],
			"mask-image-b-from-color": [{ "mask-b-from": D() }],
			"mask-image-b-to-color": [{ "mask-b-to": D() }],
			"mask-image-l-from-pos": [{ "mask-l-from": O() }],
			"mask-image-l-to-pos": [{ "mask-l-to": O() }],
			"mask-image-l-from-color": [{ "mask-l-from": D() }],
			"mask-image-l-to-color": [{ "mask-l-to": D() }],
			"mask-image-x-from-pos": [{ "mask-x-from": O() }],
			"mask-image-x-to-pos": [{ "mask-x-to": O() }],
			"mask-image-x-from-color": [{ "mask-x-from": D() }],
			"mask-image-x-to-color": [{ "mask-x-to": D() }],
			"mask-image-y-from-pos": [{ "mask-y-from": O() }],
			"mask-image-y-to-pos": [{ "mask-y-to": O() }],
			"mask-image-y-from-color": [{ "mask-y-from": D() }],
			"mask-image-y-to-color": [{ "mask-y-to": D() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": O() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": O() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": D() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": x() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				cf,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": O() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": O() }],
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
			blur: [{ blur: _e() }],
			brightness: [{ brightness: [
				cf,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				cf,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Ff,
				Of
			] }],
			"drop-shadow-color": [{ "drop-shadow": D() }],
			grayscale: [{ grayscale: [
				"",
				cf,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				cf,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				cf,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				cf,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				cf,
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
				cf,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				cf,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				cf,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				cf,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				cf,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				cf,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				cf,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				cf,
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
				cf,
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
				cf,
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
				lf,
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
			fill: [{ fill: ["none", ...D()] }],
			"stroke-w": [{ stroke: [
				cf,
				kf,
				xf,
				Cf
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
}), Yf = (...e) => Jf(ja(e)), Xf = hd({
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
}), Zf = /* @__PURE__ */ new Set([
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
]), Qf = /* @__PURE__ */ V("<a><!></a>"), $f = /* @__PURE__ */ V("<button><!></button>");
function ep(e, t) {
	tt(t, !0);
	let n = zo(t, "variant", 3, "default"), r = zo(t, "size", 3, "default"), i = zo(t, "ref", 15, null), a = zo(t, "href", 3, void 0), o = zo(t, "type", 3, "button"), s = /* @__PURE__ */ q(t, Zf);
	var c = ya(), l = wn(c), u = (e) => {
		var o = Qf();
		To(o, (e) => ({
			"data-slot": "button",
			class: e,
			href: t.disabled ? void 0 : a(),
			"aria-disabled": t.disabled,
			role: t.disabled ? "link" : void 0,
			tabindex: t.disabled ? -1 : void 0,
			...s
		}), [() => Yf(Xf({
			variant: n(),
			size: r()
		}), t.class)]), Za(F(o), () => t.children ?? f), A(o), Po(o, (e) => i(e), () => i()), H(e, o);
	}, d = (e) => {
		var a = $f();
		To(a, (e) => ({
			"data-slot": "button",
			class: e,
			type: o(),
			disabled: t.disabled,
			...s
		}), [() => Yf(Xf({
			variant: n(),
			size: r()
		}), t.class)]), Za(F(a), () => t.children ?? f), A(a), Po(a, (e) => i(e), () => i()), H(e, a);
	};
	W(l, (e) => {
		a() ? e(u) : e(d, -1);
	}), H(e, c), nt();
}
// src/AppearanceControls.svelte
var tp = /* @__PURE__ */ V("<span class=\"palette-swatch\" aria-hidden=\"true\"></span> ", 1), np = /* @__PURE__ */ V("<button type=\"button\"><span class=\"palette-swatch\" aria-hidden=\"true\"></span> <span> </span></button>"), rp = /* @__PURE__ */ V("<div class=\"page-appearance\" role=\"group\"><!> <div id=\"palette-picker\" popover=\"auto\" role=\"group\"><div class=\"palette-options\"></div></div> <!></div>");
function ip(e, t) {
	tt(t, !0);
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
	], o = /* @__PURE__ */ N("forest"), s = /* @__PURE__ */ N(!1), c = /* @__PURE__ */ M(() => z(s) ? "dark" : "light"), l = /* @__PURE__ */ M(() => a.find((e) => e.value === z(o)) ?? a[0]), u, d = /* @__PURE__ */ N(null);
	function f() {
		n.dataset.palette = z(o), n.dataset.theme = z(s) ? "dark" : "light";
	}
	function p() {
		try {
			let [e, t] = (localStorage.getItem(i) ?? "").split(":");
			P(o, a.find((t) => t.value === e)?.value ?? "forest", !0), P(s, t === "dark"), f();
		} catch {}
	}
	function m() {
		f();
		try {
			localStorage.setItem(i, `${z(o)}:${z(s) ? "dark" : "light"}`);
		} catch {}
	}
	p();
	var h = rp();
	aa("pageshow", hn, (e) => {
		e.persisted && p();
	}), aa("storage", hn, (e) => {
		e.key === i && p();
	});
	var g = F(h);
	ep(g, {
		id: "theme-palette",
		variant: "outline",
		popovertarget: "palette-picker",
		get ref() {
			return z(d);
		},
		set ref(e) {
			P(d, e, !0);
		},
		children: (e, t) => {
			var n = tp(), i = wn(n), a = L(i);
			R(() => {
				K(i, "data-palette", z(o)), K(i, "data-theme", z(c)), U(a, ` ${r ? "配色" : "Palette"} · ${z(l).label ?? ""}`);
			}), H(e, n);
		},
		$$slots: { default: !0 }
	});
	var _ = L(g, 2), v = F(_);
	G(v, 21, () => a, (e) => e.value, (e, t) => {
		var n = np(), r = F(n), i = I(L(r, 2), !0);
		A(n), R(() => {
			K(n, "aria-pressed", z(t).value === z(o)), K(r, "data-palette", z(t).value), K(r, "data-theme", z(c)), U(i, z(t).label);
		}), B("click", n, () => {
			P(o, z(t).value, !0), m(), u.hidePopover(), z(d)?.focus();
		}), H(e, n);
	}), A(v), A(_), Po(_, (e) => u = e, () => u);
	var y = L(_, 2);
	{
		let e = /* @__PURE__ */ M(() => z(s) ? "default" : "outline");
		ep(y, {
			id: "theme-mode",
			get variant() {
				return z(e);
			},
			get "aria-pressed"() {
				return z(s);
			},
			onclick: () => {
				P(s, !z(s)), m();
			},
			children: (e, t) => {
				j();
				var n = va();
				R(() => U(n, r ? "深色模式" : "Dark mode")), H(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	A(h), R(() => {
		K(h, "aria-label", r ? "外观设置" : "Appearance"), K(_, "aria-label", r ? "选择配色" : "Choose palette");
	}), H(e, h), nt();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-right.svelte
var ap = {
	name: "arrow-right",
	size: 24,
	node: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]]
};
ap.node;
var op = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function sp(e, t) {
	let n = /* @__PURE__ */ q(t, op);
	Y(e, J(() => n, { get icon() {
		return ap;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-column-increasing.svelte
var cp = {
	name: "chart-no-axes-column-increasing",
	size: 24,
	node: [
		["path", { d: "M5 21v-6" }],
		["path", { d: "M12 21V9" }],
		["path", { d: "M19 21V3" }]
	],
	aliases: ["bar-chart"]
};
cp.node;
var lp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function up(e, t) {
	let n = /* @__PURE__ */ q(t, lp);
	Y(e, J(() => n, { get icon() {
		return cp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/box.svelte
var dp = {
	name: "box",
	size: 24,
	node: [
		["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
		["path", { d: "m3.3 7 8.7 5 8.7-5" }],
		["path", { d: "M12 22V12" }]
	]
};
dp.node;
var fp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function pp(e, t) {
	let n = /* @__PURE__ */ q(t, fp);
	Y(e, J(() => n, { get icon() {
		return dp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/calendar-clock.svelte
var mp = {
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
mp.node;
var hp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gp(e, t) {
	let n = /* @__PURE__ */ q(t, hp);
	Y(e, J(() => n, { get icon() {
		return mp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/check.svelte
var _p = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
_p.node;
var vp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function yp(e, t) {
	let n = /* @__PURE__ */ q(t, vp);
	Y(e, J(() => n, { get icon() {
		return _p;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var bp = {
	name: "chevron-down",
	size: 24,
	node: [["path", { d: "m6 9 6 6 6-6" }]]
};
bp.node;
var xp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Sp(e, t) {
	let n = /* @__PURE__ */ q(t, xp);
	Y(e, J(() => n, { get icon() {
		return bp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-list.svelte
var Cp = {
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
Cp.node;
var wp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Tp(e, t) {
	let n = /* @__PURE__ */ q(t, wp);
	Y(e, J(() => n, { get icon() {
		return Cp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock.svelte
var Ep = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6l4 2" }]]
};
Ep.node;
var Dp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Op(e, t) {
	let n = /* @__PURE__ */ q(t, Dp);
	Y(e, J(() => n, { get icon() {
		return Ep;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/ellipsis.svelte
var kp = {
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
kp.node;
var Ap = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function jp(e, t) {
	let n = /* @__PURE__ */ q(t, Ap);
	Y(e, J(() => n, { get icon() {
		return kp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/flag.svelte
var Mp = {
	name: "flag",
	size: 24,
	node: [["path", { d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" }]]
};
Mp.node;
var Np = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Pp(e, t) {
	let n = /* @__PURE__ */ q(t, Np);
	Y(e, J(() => n, { get icon() {
		return Mp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder.svelte
var Fp = {
	name: "folder",
	size: 24,
	node: [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]
};
Fp.node;
var Ip = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Lp(e, t) {
	let n = /* @__PURE__ */ q(t, Ip);
	Y(e, J(() => n, { get icon() {
		return Fp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/layout-grid.svelte
var Rp = {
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
Rp.node;
var zp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bp(e, t) {
	let n = /* @__PURE__ */ q(t, zp);
	Y(e, J(() => n, { get icon() {
		return Rp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var Vp = {
	name: "lightbulb",
	size: 24,
	node: [
		["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { d: "M9 18h6" }],
		["path", { d: "M10 22h4" }]
	]
};
Vp.node;
var Hp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Up(e, t) {
	let n = /* @__PURE__ */ q(t, Hp);
	Y(e, J(() => n, { get icon() {
		return Vp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/list.svelte
var Wp = {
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
Wp.node;
var Gp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Kp(e, t) {
	let n = /* @__PURE__ */ q(t, Gp);
	Y(e, J(() => n, { get icon() {
		return Wp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/refresh-cw.svelte
var qp = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
		["path", { d: "M21 3v5h-5" }],
		["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
		["path", { d: "M8 16H3v5" }]
	]
};
qp.node;
var Jp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yp(e, t) {
	let n = /* @__PURE__ */ q(t, Jp);
	Y(e, J(() => n, { get icon() {
		return qp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/zap.svelte
var Xp = {
	name: "zap",
	size: 24,
	node: [["path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
Xp.node;
var Zp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Qp(e, t) {
	let n = /* @__PURE__ */ q(t, Zp);
	Y(e, J(() => n, { get icon() {
		return Xp;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-no-axes-combined.svelte
var $p = {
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
$p.node;
var em = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function tm(e, t) {
	let n = /* @__PURE__ */ q(t, em);
	Y(e, J(() => n, { get icon() {
		return $p;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chart-pie.svelte
var nm = {
	name: "chart-pie",
	size: 24,
	node: [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]],
	aliases: ["pie-chart"]
};
nm.node;
var rm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function im(e, t) {
	let n = /* @__PURE__ */ q(t, rm);
	Y(e, J(() => n, { get icon() {
		return nm;
	} }));
}
// src/model.ts
var am = [
	"待办",
	"进行中",
	"待验收",
	"已完成"
], om = "portico.personal-workbench.v1";
function sm(e = /* @__PURE__ */ new Date()) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${e.getFullYear()}-${t}-${n}`;
}
function cm(e, t) {
	let n = /* @__PURE__ */ new Date(`${e}T12:00`);
	return n.setDate(n.getDate() + t), sm(n);
}
function lm() {
	let e = localStorage.getItem(om);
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
	].every((e) => Array.isArray(t[e]))) throw Error("浏览器中的旧版工作台数据格式无效。");
	return t;
}
function um(e, t) {
	let n = e.filter((e) => e.project === t), r = n.filter((e) => e.status === "已完成").length;
	return {
		total: n.length,
		complete: r,
		percent: n.length ? Math.round(r * 100 / n.length) : 0
	};
}
// src/DashboardCharts.svelte
var dm = /* @__PURE__ */ V("<li><i aria-hidden=\"true\"></i><span> </span><span> </span></li>"), fm = /* @__PURE__ */ _a("<circle r=\"4.3\"><title> </title></circle>"), pm = /* @__PURE__ */ V("<span> <span class=\"sr-only\"> </span></span>"), mm = /* @__PURE__ */ V("<p class=\"dash-trend-empty\">暂无带创建日期的任务</p>"), hm = /* @__PURE__ */ V("<section class=\"dash-card dash-distribution\" aria-labelledby=\"dash-distribution-title\"><header><h2 id=\"dash-distribution-title\"><!>任务分布</h2><button type=\"button\">查看详情 <!></button></header> <div class=\"dash-distribution-body\"><div class=\"dash-donut\"><div><strong> </strong><span>总任务</span></div></div> <ul></ul></div></section> <section class=\"dash-card dash-trend\" aria-labelledby=\"dash-trend-title\"><header><h2 id=\"dash-trend-title\"><!>近7天工作趋势</h2><span>累计新建</span></header> <figure><svg viewBox=\"0 0 428 122\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><linearGradient id=\"dash-trend-fill\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".23\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".025\"></stop></linearGradient></defs><path class=\"dash-trend-grid\" d=\"M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116\"></path><path fill=\"url(#dash-trend-fill)\"></path><path class=\"dash-trend-line\"></path><!><g class=\"dash-trend-value\"><rect x=\"-19\" y=\"-27\" width=\"34\" height=\"19\" rx=\"4\"></rect><path d=\"m-7-8 5 5 5-5Z\"></path><text x=\"-2\" y=\"-14\" text-anchor=\"middle\"> </text></g></svg> <figcaption></figcaption></figure> <!></section>", 1);
function gm(e, t) {
	tt(t, !0);
	let n = /* @__PURE__ */ M(() => [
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
	]), r = (e) => t.tasks.length ? e / t.tasks.length * 100 : 0, i = /* @__PURE__ */ M(() => r(z(n)[0].count)), a = /* @__PURE__ */ M(() => z(i) + r(z(n)[1].count)), o = /* @__PURE__ */ M(() => Array.from({ length: 7 }, (e, n) => cm(t.today, n - 6))), s = /* @__PURE__ */ M(() => z(o).map((e) => t.tasks.filter((t) => t.createdOn && t.createdOn <= e).length)), c = /* @__PURE__ */ M(() => Math.max(1, ...z(s))), l = /* @__PURE__ */ M(() => z(s).map((e, t) => ({
		x: 10 + t * 68,
		y: 116 - e * 86 / z(c)
	}))), u = /* @__PURE__ */ M(() => z(l).map(({ x: e, y: t }, n) => {
		if (!n) return `M${e},${t}`;
		let r = z(l)[n - 1], i = (r.x + e) / 2;
		return `C${i},${r.y} ${i},${t} ${e},${t}`;
	}).join(" "));
	var d = hm(), f = wn(d), p = F(f), m = F(p);
	im(F(m), {
		size: 23,
		"aria-hidden": "true"
	}), j(), A(m);
	var h = L(m);
	sp(L(F(h)), {
		size: 15,
		"aria-hidden": "true"
	}), A(h), A(p);
	var g = L(p, 2), _ = F(g);
	let v;
	var y = F(_), b = I(F(y), !0);
	j(), A(y), A(_);
	var x = L(_, 2);
	G(x, 21, () => z(n), (e) => e.label, (e, t) => {
		var n = dm(), i = F(n);
		let a;
		var o = L(i), s = I(o, !0), c = I(L(o));
		A(n), R((e) => {
			a = ro(i, "", a, { "--dash-dot": z(t).color }), U(s, z(t).label), U(c, `${z(t).count ?? ""} (${e ?? ""}%)`);
		}, [() => Math.round(r(z(t).count))]), H(e, n);
	}), A(x), A(g), A(f);
	var S = L(f, 2), C = F(S), w = F(C);
	tm(F(w), {
		size: 23,
		"aria-hidden": "true"
	}), j(), A(w), j(), A(C);
	var T = L(C, 2), ee = F(T), te = L(F(ee), 2), ne = L(te), re = L(ne);
	G(re, 17, () => z(l), Ra, (e, t, n) => {
		var r = fm(), i = I(F(r));
		A(r), R(() => {
			K(r, "cx", z(t).x), K(r, "cy", z(t).y), U(i, `${z(o)[n] ?? ""}：${z(s)[n] ?? ""} 项`);
		}), H(e, r);
	});
	var ie = L(re), ae = I(L(F(ie), 2), !0);
	A(ie), A(ee);
	var E = L(ee, 2);
	G(E, 22, () => z(o), (e) => e, (e, t, n) => {
		var r = pm(), i = F(r, !0), a = I(L(i));
		A(r), R((e) => {
			U(i, e), U(a, `：${z(s)[z(n)] ?? ""} 项`);
		}, [() => t.slice(5).replace("-", "/")]), H(e, r);
	}), A(E), A(T);
	var oe = L(T, 2), se = (e) => {
		H(e, mm());
	};
	W(oe, (e) => {
		t.tasks.length && !z(s)[6] && e(se);
	}), A(S), R(() => {
		v = ro(_, "", v, { "--dash-ring": t.tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${z(i)}%, var(--dash-green-fill) ${z(i)}% ${z(a)}%, var(--dash-orange-fill) ${z(a)}% 100%)` : "var(--dash-track)" }), U(b, t.tasks.length), K(te, "d", `${z(u)} L418,116 L10,116 Z`), K(ne, "d", z(u)), K(ie, "transform", `translate(418 ${z(l)[6].y})`), U(ae, z(s)[6]);
	}), B("click", h, function(...e) {
		t.details?.apply(this, e);
	}), H(e, d), nt();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clipboard-check.svelte
var _m = {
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
_m.node;
var vm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ym(e, t) {
	let n = /* @__PURE__ */ q(t, vm);
	Y(e, J(() => n, { get icon() {
		return _m;
	} }));
}
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/internal/flags/legacy.js
He();
// src/TaskAvatar.svelte
var bm = /* @__PURE__ */ _a("<svg aria-hidden=\"true\" focusable=\"false\"><circle cx=\"32\" cy=\"33\" r=\"30\" fill=\"var(--avatar-bg)\"></circle><path d=\"m12 22-1-18 17 9a29 29 0 0 1 9 0l17-9-2 19c8 15 2 35-20 35S4 39 12 22Z\" fill=\"var(--avatar-body)\"></path><path d=\"M12 36c0-15 16-20 20-8 5-12 20-7 20 8 0 14-10 20-20 20S12 50 12 36Z\" fill=\"var(--avatar-face)\"></path><circle cx=\"23\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"42\" cy=\"33\" r=\"10\" fill=\"var(--avatar-white)\"></circle><circle cx=\"24\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><circle cx=\"41\" cy=\"34\" r=\"4.5\" fill=\"var(--avatar-eye)\"></circle><path d=\"m26 42 6-4 6 4-6 7Z\" fill=\"var(--avatar-beak)\"></path></svg>");
function xm(e) {
	var t = bm();
	K(t, "viewBox", "0 0 64 64"), H(e, t);
}
// src/TaskToolbar.svelte
var Sm = /* @__PURE__ */ V("<a href=\"#today\" aria-current=\"page\"><!>今日工作台</a>"), Cm = /* @__PURE__ */ V("<a href=\"#tasks\" aria-current=\"page\"><!>任务清单</a>"), wm = /* @__PURE__ */ V("<sup> </sup>"), Tm = /* @__PURE__ */ V("<button type=\"button\"> </button>"), Em = /* @__PURE__ */ V("<p> </p>"), Dm = /* @__PURE__ */ V("<header class=\"tl-top\"><nav aria-label=\"任务视图\"><a href=\"#board?view=status\"><!>任务看板</a> <a href=\"#board\"><!>重要·紧急矩阵</a> <!> <a href=\"#calendar\"><!>日历视图</a></nav> <div class=\"tl-top-actions\"><label class=\"tl-search\"><!><input type=\"search\" aria-label=\"搜索任务\" placeholder=\"搜索任务…\"/></label> <button type=\"button\" class=\"tl-bell\" popovertarget=\"tl-reminders\"><!><!></button> <div id=\"tl-reminders\" popover=\"\" class=\"tl-popover\"><h2>截止提醒</h2> <!></div> <button type=\"button\" class=\"tl-profile\" aria-label=\"外观设置\" popovertarget=\"tl-appearance\"><!></button> <div id=\"tl-appearance\" popover=\"\" class=\"tl-popover\"><!></div></div></header>");
function Om(e, t) {
	tt(t, !0);
	let n = zo(t, "dashboard", 3, !1), r = zo(t, "query", 15, ""), i = zo(t, "remindersEnabled", 3, !0), a, o = /* @__PURE__ */ M(() => i() ? t.tasks.filter((e) => e.status !== "已完成" && e.dueDate && e.dueDate <= t.today) : []);
	var s = Dm(), c = F(s), l = F(c);
	ym(F(l), {
		size: 23,
		"aria-hidden": "true"
	}), j(), A(l);
	var u = L(l, 2);
	Bp(F(u), {
		size: 23,
		"aria-hidden": "true"
	}), j(), A(u);
	var d = L(u, 2), f = (e) => {
		var t = Sm();
		Ys(F(t), {
			size: 23,
			"aria-hidden": "true"
		}), j(), A(t), H(e, t);
	}, p = (e) => {
		var t = Cm();
		Kp(F(t), {
			size: 23,
			"aria-hidden": "true"
		}), j(), A(t), H(e, t);
	};
	W(d, (e) => {
		n() ? e(f) : e(p, -1);
	});
	var m = L(d, 2);
	Ys(F(m), {
		size: 23,
		"aria-hidden": "true"
	}), j(), A(m), A(c);
	var h = L(c, 2), g = F(h), _ = F(g);
	uc(_, {
		size: 21,
		"aria-hidden": "true"
	});
	var v = L(_);
	xo(v), A(g);
	var y = L(g, 2), b = F(y);
	js(b, {
		size: 24,
		"aria-hidden": "true"
	});
	var x = L(b), S = (e) => {
		var t = wm(), n = I(t, !0);
		R(() => U(n, z(o).length)), H(e, t);
	};
	W(x, (e) => {
		z(o).length && e(S);
	}), A(y);
	var C = L(y, 2);
	G(L(F(C), 2), 17, () => z(o), (e) => e.id, (e, n) => {
		var r = Tm(), i = I(r, !0);
		R(() => U(i, z(n).title)), B("click", r, () => {
			a.hidePopover(), t.reveal(z(n).id);
		}), H(e, r);
	}, (e) => {
		var t = Em(), n = I(t, !0);
		R(() => U(n, i() ? "暂无到期任务" : "任务提醒已关闭")), H(e, t);
	}), A(C), Po(C, (e) => a = e, () => a);
	var w = L(C, 2);
	xm(F(w), {}), A(w);
	var T = L(w, 2);
	ip(F(T), {}), A(T), A(h), A(s), R(() => K(y, "aria-label", `截止提醒 ${z(o).length} 项`)), B("input", v, function(...e) {
		t.searchChanged?.apply(this, e);
	}), ko(v, r), H(e, s), nt();
}
oa(["input", "click"]);
// src/task-list.ts
function km(e, t, n) {
	switch (t) {
		case "due": return e.status !== "已完成" && e.dueDate === n;
		case "urgent": return e.status !== "已完成" && !!e.urgent;
		case "done": return e.status === "已完成" && e.completedOn === n;
		default: return !0;
	}
}
function Am(e) {
	let t = /* @__PURE__ */ new Date(`${e}T12:00`);
	t.setDate(t.getDate() - (t.getDay() + 6) % 7);
	let n = new Date(t);
	return n.setDate(n.getDate() + 6), {
		monday: sm(t),
		sunday: sm(n),
		month: e.slice(0, 7)
	};
}
function jm(e) {
	return e.priority === "高" ? e.urgent ? "first" : "plan" : e.urgent ? "urgent" : "later";
}
var Mm = new Intl.DateTimeFormat("zh-CN", {
	month: "long",
	day: "numeric"
});
function Nm(e, t, n) {
	let r = e === n ? "今天" : Mm.format(/* @__PURE__ */ new Date(`${e}T12:00`));
	return t ? `${r} ${t}` : r;
}
// src/Overview.svelte
var Pm = /* @__PURE__ */ V("<li><button type=\"button\"><strong> </strong><small> </small></button></li>"), Fm = /* @__PURE__ */ V("<li class=\"dash-empty\">没有匹配的任务</li>"), Im = /* @__PURE__ */ V("<section class=\"dash-card dash-search-results\" aria-labelledby=\"dash-results\"><header><h2 id=\"dash-results\">任务搜索</h2></header> <ul class=\"pw-records\"></ul></section>"), Lm = /* @__PURE__ */ V("<button type=\"button\"><span class=\"dash-metric-icon\"><!></span> <span class=\"dash-metric-copy\"><strong> </strong><span> </span></span> <span class=\"dash-metric-art\"><!></span></button>"), Rm = /* @__PURE__ */ V("<button type=\"button\"> </button>"), zm = /* @__PURE__ */ V("<time> </time>"), Bm = /* @__PURE__ */ V("<span>未设日期</span>"), Vm = /* @__PURE__ */ V("<li><label class=\"dash-check\"><input type=\"checkbox\"/></label> <span class=\"dash-rank\"> </span> <button class=\"dash-task-title\" type=\"button\"> </button> <span><!> <!></span> <span> </span> <button class=\"dash-task-more\" type=\"button\"><!></button></li>"), Hm = /* @__PURE__ */ V("<li class=\"dash-empty\">暂无符合条件的待办</li>"), Um = /* @__PURE__ */ V("<li><span class=\"dash-project-icon\"><!></span> <div><strong> </strong><progress max=\"100\"></progress></div> <strong class=\"dash-project-percent\"> </strong></li>"), Wm = /* @__PURE__ */ V("<li class=\"dash-empty\">暂无项目</li>"), Gm = /* @__PURE__ */ V("<div class=\"dash-metrics\" aria-label=\"今日任务摘要\"></div> <div class=\"dash-main-grid\"><section class=\"dash-card dash-tasks\" aria-labelledby=\"dash-tasks-title\"><header><h2 id=\"dash-tasks-title\"><!>优先待办</h2><button type=\"button\">查看全部 <!></button></header> <div class=\"dash-filters\" role=\"group\" aria-label=\"优先待办筛选\"></div> <ul class=\"dash-rows\"></ul></section> <section class=\"dash-card dash-projects\" aria-labelledby=\"dash-projects-title\"><header><h2 id=\"dash-projects-title\"><!>项目进度</h2><button type=\"button\">查看详情 <!></button></header> <ul></ul></section></div> <div class=\"dash-bottom-grid\"><!> <section class=\"dash-card dash-quick\" aria-labelledby=\"dash-quick-title\"><header><h2 id=\"dash-quick-title\"><!>快捷入口</h2></header> <div><button type=\"button\"><!>新建任务</button> <button type=\"button\"><!>日程安排</button> <button type=\"button\"><!>项目看板</button> <button type=\"button\"><!>系统设置</button></div></section></div>", 1), Km = /* @__PURE__ */ V("<section class=\"dash-panel\" aria-labelledby=\"dash-heading\"><!> <div class=\"dash-content\"><header class=\"dash-heading\"><div><h1 id=\"dash-heading\" tabindex=\"-1\">今日工作台</h1><p>高效管理任务，聚焦关键工作</p></div> <div class=\"dash-heading-actions\"><time><!> </time> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!>新建任务</button> <button type=\"button\" class=\"tl-add-more\" aria-label=\"按优先级新建任务\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"><button type=\"button\">重要 · 紧急</button> <button type=\"button\">重要 · 不紧急</button> <button type=\"button\">不重要 · 紧急</button> <button type=\"button\">不重要 · 不紧急</button></div></div></div></header> <!></div> <footer class=\"dash-footer\"><p><!>小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。</p><button type=\"button\"><!>刷新数据</button></footer></section>");
function qm(e, t) {
	tt(t, !0);
	let n = zo(t, "heading", 15), r = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full" }), i = [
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
			icon: pp,
			tone: "purple"
		},
		{
			icon: Ys,
			tone: "green"
		},
		{
			icon: Lp,
			tone: "orange"
		}
	], o = /* @__PURE__ */ N("all"), s = /* @__PURE__ */ N(""), c, l, u = /* @__PURE__ */ M(() => t.data.tasks.filter((e) => e.status !== "已完成")), d = /* @__PURE__ */ M(() => t.data.tasks.filter((e) => km(e, "urgent", t.today))), f = /* @__PURE__ */ M(() => t.data.tasks.filter((e) => km(e, "due", t.today))), p = /* @__PURE__ */ M(() => t.data.tasks.filter((e) => km(e, "done", t.today))), m = /* @__PURE__ */ M(() => [
		{
			tone: "blue",
			label: "待处理任务",
			count: z(u).length,
			icon: yp,
			art: Tp,
			target: { pending: !0 }
		},
		{
			tone: "purple",
			label: "今日到期",
			count: z(f).length,
			icon: Op,
			art: gp,
			target: { scope: "due" }
		},
		{
			tone: "red",
			label: "紧急任务",
			count: z(d).length,
			icon: Qp,
			art: Qp,
			target: { scope: "urgent" }
		},
		{
			tone: "green",
			label: "今日完成",
			count: z(p).length,
			icon: yp,
			art: Pp,
			target: { scope: "done" }
		}
	]), h = /* @__PURE__ */ M(() => z(s).trim() ? t.data.tasks.filter((e) => [
		e.title,
		e.description,
		...e.tags ?? []
	].some((e) => e?.toLowerCase().includes(z(s).trim().toLowerCase()))) : []), g = /* @__PURE__ */ M(() => z(u).filter((e) => z(o) === "all" || z(o) === "urgent" == !!e.urgent).sort((e, t) => Number(!!(t.urgent && t.priority === "高")) - Number(!!(e.urgent && e.priority === "高"))).slice(0, 5));
	async function _(e) {
		t.setStatus(e.id, "已完成"), await Ri(), document.activeElement === document.body && (document.querySelector(".dash-tasks li input") ?? document.getElementById("dash-filter-" + z(o)))?.focus({ preventScroll: !0 });
	}
	var v = Km(), y = F(v);
	{
		let e = /* @__PURE__ */ M(() => t.data.notifications?.tasks);
		Om(y, {
			dashboard: !0,
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			get remindersEnabled() {
				return z(e);
			},
			reveal: (e) => t.open("tasks", { itemId: e }),
			get query() {
				return z(s);
			},
			set query(e) {
				P(s, e, !0);
			}
		});
	}
	var b = L(y, 2), x = F(b), S = F(x);
	Po(F(S), (e) => n(e), () => n()), j(), A(S);
	var C = L(S, 2), w = F(C), T = F(w);
	Ys(T, {
		size: 18,
		"aria-hidden": "true"
	});
	var ee = L(T, 1, !0);
	A(w);
	var te = L(w, 2), ne = F(te);
	gc(F(ne), {
		size: 18,
		"aria-hidden": "true"
	}), j(), A(ne);
	var re = L(ne, 2);
	Sp(F(re), {
		size: 16,
		"aria-hidden": "true"
	}), A(re), Po(re, (e) => l = e, () => l);
	var ie = L(re, 2), ae = F(ie), E = L(ae, 2), oe = L(E, 2), se = L(oe, 2);
	A(ie), Po(ie, (e) => c = e, () => c), A(te), A(C), A(x);
	var ce = L(x, 2), D = (e) => {
		var n = Im(), r = L(F(n), 2);
		G(r, 21, () => z(h), (e) => e.id, (e, n) => {
			var r = Pm(), i = F(r), a = F(i), o = I(a, !0), s = I(L(a), !0);
			A(i), A(r), R(() => {
				U(o, z(n).title), U(s, z(n).status);
			}), B("click", i, () => t.open("tasks", { itemId: z(n).id })), H(e, r);
		}, (e) => {
			H(e, Fm());
		}), A(r), A(n), H(e, n);
	}, le = /* @__PURE__ */ M(() => z(s).trim()), ue = (e) => {
		var n = Gm(), r = wn(n);
		G(r, 21, () => z(m), (e) => e.tone, (e, n) => {
			var r = Lm(), i = F(r);
			Qa(F(i), () => z(n).icon, (e, t) => {
				t(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}), A(i);
			var a = L(i, 2), o = F(a), s = I(o, !0), c = I(L(o), !0);
			A(a);
			var l = L(a, 2);
			Qa(F(l), () => z(n).art, (e, t) => {
				t(e, {
					size: 68,
					strokeWidth: 1.5,
					"aria-hidden": "true"
				});
			}), A(l), A(r), R(() => {
				K(r, "data-dash-tone", z(n).tone), U(s, z(n).count), U(c, z(n).label);
			}), B("click", r, () => t.open("tasks", z(n).target)), H(e, r);
		}), A(r);
		var s = L(r, 2), c = F(s), l = F(c), f = F(l);
		Kp(F(f), {
			size: 25,
			"aria-hidden": "true"
		}), j(), A(f);
		var p = L(f);
		sp(L(F(p)), {
			size: 15,
			"aria-hidden": "true"
		}), A(p), A(l);
		var h = L(l, 2);
		G(h, 21, () => i, (e) => e.id, (e, t) => {
			var n = Rm(), r = I(n);
			R(() => {
				K(n, "id", "dash-filter-" + z(t).id), K(n, "aria-pressed", z(o) === z(t).id), U(r, `${z(t).label ?? ""} (${(z(t).id === "all" ? z(u).length : z(t).id === "urgent" ? z(d).length : z(u).length - z(d).length) ?? ""})`);
			}), B("click", n, () => P(o, z(t).id, !0)), H(e, n);
		}), A(h);
		var v = L(h, 2);
		G(v, 21, () => z(g), (e) => e.id, (e, n) => {
			let r = /* @__PURE__ */ M(() => jm(z(n)));
			var i = Vm(), a = F(i), o = I(a), s = L(a, 2), c = I(s, !0), l = L(s, 2), u = I(l, !0), d = L(l, 2);
			let f;
			var p = F(d);
			Ys(p, {
				size: 17,
				"aria-hidden": "true"
			});
			var m = L(p, 2), h = (e) => {
				var r = zm(), i = I(r, !0);
				R((e) => {
					K(r, "datetime", z(n).dueTime ? `${z(n).dueDate}T${z(n).dueTime}` : z(n).dueDate), U(i, e);
				}, [() => Nm(z(n).dueDate, z(n).dueTime, t.today)]), H(e, r);
			}, g = (e) => {
				H(e, Bm());
			};
			W(m, (e) => {
				z(n).dueDate ? e(h) : e(g, -1);
			}), A(d);
			var v = L(d, 2);
			let y;
			var b = I(v, !0), x = L(v, 2);
			jp(F(x), {
				size: 19,
				"aria-hidden": "true"
			}), A(x), A(i), R(() => {
				K(i, "data-dash-tone", z(r) === "first" ? "red" : z(r) === "urgent" ? "orange" : "blue"), K(o, "aria-label", "完成 " + z(n).title), U(c, z(r) === "first" ? "紧急" : z(r) === "urgent" ? "中" : "普通"), U(u, z(n).title), f = to(d, 1, "dash-deadline", null, f, { "due-today": z(n).dueDate === t.today }), y = to(v, 1, "dash-task-status", null, y, { "in-progress": z(n).status === "进行中" }), U(b, z(n).status === "待办" ? "待处理" : z(n).status), K(x, "aria-label", "编辑 " + z(n).title);
			}), B("change", o, () => _(z(n))), B("click", l, ({ currentTarget: e }) => t.editTask(z(n), e)), B("click", x, ({ currentTarget: e }) => t.editTask(z(n), e)), H(e, i);
		}, (e) => {
			H(e, Hm());
		}), A(v), A(c);
		var y = L(c, 2), b = F(y), x = F(b);
		up(F(x), {
			size: 25,
			"aria-hidden": "true"
		}), j(), A(x);
		var S = L(x);
		sp(L(F(S)), {
			size: 15,
			"aria-hidden": "true"
		}), A(S), A(b);
		var C = L(b, 2);
		G(C, 23, () => t.data.projects.slice(0, 3), (e) => e.id, (e, n, r) => {
			let i = /* @__PURE__ */ M(() => um(t.data.tasks, z(n).id)), o = /* @__PURE__ */ M(() => a[z(r)]);
			var s = Um(), c = F(s);
			Qa(F(c), () => z(o).icon, (e, t) => {
				t(e, {
					size: 29,
					"aria-hidden": "true"
				});
			}), A(c);
			var l = L(c, 2), u = F(l), d = I(u, !0), f = L(u);
			A(l);
			var p = I(L(l, 2));
			A(s), R(() => {
				K(s, "data-dash-tone", z(o).tone), U(d, z(n).name), So(f, z(i).percent), K(f, "aria-label", z(n).name), U(p, `${z(i).percent ?? ""}%`);
			}), H(e, s);
		}, (e) => {
			H(e, Wm());
		}), A(C), A(y), A(s);
		var w = L(s, 2), T = F(w);
		gm(T, {
			get tasks() {
				return t.data.tasks;
			},
			get today() {
				return t.today;
			},
			details: () => t.open("tasks")
		});
		var ee = L(T, 2), te = F(ee), ne = F(te);
		Bp(F(ne), {
			size: 23,
			"aria-hidden": "true"
		}), j(), A(ne), A(te);
		var re = L(te, 2), ie = F(re);
		gc(F(ie), {
			size: 26,
			"aria-hidden": "true"
		}), j(), A(ie);
		var ae = L(ie, 2);
		Ys(F(ae), {
			size: 25,
			"aria-hidden": "true"
		}), j(), A(ae);
		var E = L(ae, 2);
		up(F(E), {
			size: 25,
			"aria-hidden": "true"
		}), j(), A(E);
		var oe = L(E, 2);
		sc(F(oe), {
			size: 25,
			"aria-hidden": "true"
		}), j(), A(oe), A(re), A(ee), A(w), B("click", p, () => t.open("tasks", { pending: !0 })), B("click", S, () => t.open("projects")), B("click", ie, ({ currentTarget: e }) => t.createTask(e)), B("click", ae, () => t.open("schedule")), B("click", E, () => t.open("projects")), B("click", oe, () => t.open("settings")), H(e, n);
	};
	W(ce, (e) => {
		z(le) ? e(D) : e(ue, -1);
	}), A(b);
	var de = L(b, 2), fe = F(de);
	Up(F(fe), {
		size: 23,
		"aria-hidden": "true"
	}), j(), A(fe);
	var pe = L(fe);
	Yp(F(pe), {
		size: 17,
		"aria-hidden": "true"
	}), j(), A(pe), A(de), A(v), R((e) => {
		K(w, "datetime", t.today), U(ee, e);
	}, [() => r.format(/* @__PURE__ */ new Date(t.today + "T12:00"))]), B("click", ne, ({ currentTarget: e }) => t.createTask(e)), B("click", ae, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "高",
			urgent: !0
		});
	}), B("click", E, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "高",
			urgent: !1
		});
	}), B("click", oe, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "普通",
			urgent: !0
		});
	}), B("click", se, () => {
		c.hidePopover(), t.createTask(l, {
			priority: "普通",
			urgent: !1
		});
	}), B("click", pe, function(...e) {
		t.refresh?.apply(this, e);
	}), H(e, v), nt();
}
oa(["click", "change"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var Jm = {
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
Jm.node;
var Ym = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Xm(e, t) {
	let n = /* @__PURE__ */ q(t, Ym);
	Y(e, J(() => n, { get icon() {
		return Jm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var Zm = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m16 9-5.5 5.5L8 12" }]],
	aliases: ["check-circle-2"]
};
Zm.node;
var Qm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function $m(e, t) {
	let n = /* @__PURE__ */ q(t, Qm);
	Y(e, J(() => n, { get icon() {
		return Zm;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var eh = {
	name: "chevron-right",
	size: 24,
	node: [["path", { d: "m9 18 6-6-6-6" }]]
};
eh.node;
var th = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function nh(e, t) {
	let n = /* @__PURE__ */ q(t, th);
	Y(e, J(() => n, { get icon() {
		return eh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/hourglass.svelte
var rh = {
	name: "hourglass",
	size: 24,
	node: [
		["path", { d: "M5 22h14" }],
		["path", { d: "M5 2h14" }],
		["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }],
		["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]
	]
};
rh.node;
var ih = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ah(e, t) {
	let n = /* @__PURE__ */ q(t, ih);
	Y(e, J(() => n, { get icon() {
		return rh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/play.svelte
var oh = {
	name: "play",
	size: 24,
	node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]]
};
oh.node;
var sh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ch(e, t) {
	let n = /* @__PURE__ */ q(t, sh);
	Y(e, J(() => n, { get icon() {
		return oh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/arrow-up-down.svelte
var lh = {
	name: "arrow-up-down",
	size: 24,
	node: [
		["path", { d: "m21 16-4 4-4-4" }],
		["path", { d: "M17 20V4" }],
		["path", { d: "m3 8 4-4 4 4" }],
		["path", { d: "M7 4v16" }]
	]
};
lh.node;
var uh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dh(e, t) {
	let n = /* @__PURE__ */ q(t, uh);
	Y(e, J(() => n, { get icon() {
		return lh;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/trash.svelte
var fh = {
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
fh.node;
var ph = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function mh(e, t) {
	let n = /* @__PURE__ */ q(t, ph);
	Y(e, J(() => n, { get icon() {
		return fh;
	} }));
}
// src/QuadrantArt.svelte
var hh = /* @__PURE__ */ _a("<path d=\"M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z\" fill=\"currentColor\" opacity=\".16\"></path><path d=\"m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z\" fill=\"currentColor\" opacity=\".28\"></path><path d=\"m52 84 28-22a5 5 0 0 1 6 0l25 22Z\" fill=\"currentColor\" opacity=\".43\"></path><path d=\"M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\".67\"></path>", 1), gh = /* @__PURE__ */ _a("<path d=\"M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".22\"></path><path d=\"m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".63\"></path><circle cx=\"83\" cy=\"57\" r=\"30\" fill=\"currentColor\" opacity=\".15\"></circle><circle cx=\"83\" cy=\"57\" r=\"25\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"4\"></circle><path d=\"M83 43v15h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", 1), _h = /* @__PURE__ */ _a("<path d=\"M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".29\"></path><ellipse cx=\"77\" cy=\"84\" rx=\"49\" ry=\"8\" fill=\"currentColor\" opacity=\".2\"></ellipse><path d=\"M108 50h8a11 11 0 0 1 0 22h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" opacity=\".58\"></path><path d=\"M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z\" fill=\"currentColor\" opacity=\".57\"></path><ellipse cx=\"80\" cy=\"43\" rx=\"32\" ry=\"7\" fill=\"currentColor\"></ellipse><path d=\"m57 53 4 13a15 15 0 0 0 11 11\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".53\"></path>", 1), vh = /* @__PURE__ */ _a("<g fill=\"currentColor\"><circle cx=\"41\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><circle cx=\"119\" cy=\"45\" r=\"13\" opacity=\".43\"></circle><path d=\"M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z\" opacity=\".43\"></path><circle cx=\"80\" cy=\"35\" r=\"18\" opacity=\".68\"></circle><path d=\"M49 84v-5a31 31 0 0 1 62 0v5Z\" opacity=\".72\"></path></g>"), yh = /* @__PURE__ */ _a("<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"83\" cy=\"84\" rx=\"68\" ry=\"8\" fill=\"currentColor\" opacity=\".08\"></ellipse><!></svg>");
function bh(e, t) {
	var n = yh(), r = L(F(n)), i = (e) => {
		var t = hh();
		j(3), H(e, t);
	}, a = (e) => {
		var t = gh();
		j(4), H(e, t);
	}, o = (e) => {
		var t = _h();
		j(5), H(e, t);
	}, s = (e) => {
		H(e, vh());
	};
	W(r, (e) => {
		t.quadrant === "plan" ? e(i) : t.quadrant === "first" ? e(a, 1) : t.quadrant === "later" ? e(o, 2) : e(s, -1);
	}), A(n), H(e, n);
}
// src/Tasks.svelte
var xh = /* @__PURE__ */ V("<button type=\"button\" role=\"tab\"><!> </button>"), Sh = /* @__PURE__ */ V("<span class=\"kb-metric-note\"> </span>"), Ch = /* @__PURE__ */ V("<div class=\"kb-metric\"><span class=\"kb-metric-icon\"><!></span> <div class=\"kb-metric-body\"><span class=\"kb-metric-label\"> </span> <strong class=\"kb-metric-count\"> </strong> <!></div></div>"), wh = /* @__PURE__ */ V("<option> </option>"), Th = /* @__PURE__ */ V("<span class=\"kb-card-check\"><!></span>"), Eh = /* @__PURE__ */ V("<span class=\"kb-priority-pill\"> </span>"), Dh = /* @__PURE__ */ V("<li class=\"kb-card\"><!> <div class=\"kb-card-body\"><strong> </strong> <div class=\"kb-card-meta\"><span><!> </span><span class=\"kb-card-avatar\"><!></span></div></div> <!></li>"), Oh = /* @__PURE__ */ V("<li class=\"kb-empty\">暂无任务</li>"), kh = /* @__PURE__ */ V("<button type=\"button\" class=\"kb-view-all\"> <!></button>"), Ah = /* @__PURE__ */ V("<button type=\"button\" class=\"kb-add\"><!> 添加任务</button>"), jh = /* @__PURE__ */ V("<section class=\"kb-column\"><header class=\"kb-column-head\"><span class=\"kb-column-icon\"><!></span><h3> </h3><span class=\"kb-column-count\"> </span></header> <ul class=\"kb-cards\"></ul> <!> <!></section>"), Mh = /* @__PURE__ */ V("<div class=\"kb-wrap\"><header class=\"kb-heading\"><div><h2>任务看板</h2><p>可视化管理任务，快速跟踪任务进度</p></div> <div class=\"kb-heading-actions\"><div class=\"kb-view-toggle\" role=\"group\" aria-label=\"视图切换\"><button type=\"button\" aria-pressed=\"true\"><!>看板视图</button> <a href=\"#tasks\"><!>列表视图</a></div> <button type=\"button\" class=\"kb-create\"><!>新建任务</button></div></header> <div class=\"kb-metrics\" aria-label=\"任务统计\"></div> <div class=\"kb-filters\"><div class=\"kb-filter-group\"><label class=\"kb-select\"><select><option>全部状态</option><!></select></label> <label class=\"kb-select\"><select><option>全部优先级</option><option>高优先级</option><option>普通优先级</option></select></label> <label class=\"kb-date-range\"><!>截止日期：<input type=\"date\" aria-label=\"起始日期\"/><span>—</span><input type=\"date\" aria-label=\"结束日期\"/></label></div> <div class=\"kb-filter-actions\"><label class=\"kb-select kb-sort\"><!><select><option>按截止日期</option><option>按优先级</option><option>按创建时间</option></select></label> <button type=\"button\" class=\"kb-refresh\" aria-label=\"重置筛选\"><!></button></div></div> <div class=\"kb-columns\"></div></div>"), Nh = /* @__PURE__ */ V("<span class=\"pw-quadrant-count\"> </span>"), Ph = /* @__PURE__ */ V("<small> </small>"), Fh = /* @__PURE__ */ V("<span class=\"sr-only\">截止日期：</span> <time> </time>", 1), Ih = /* @__PURE__ */ V("<span>未设日期</span>"), Lh = /* @__PURE__ */ V("<li><label class=\"pw-matrix-complete\"><input type=\"checkbox\"/></label> <button type=\"button\" class=\"pw-matrix-row\" aria-haspopup=\"dialog\"><span class=\"pw-matrix-row-title\"> </span> <!> <span class=\"pw-matrix-date\"><!> <!></span> <!></button></li>"), Rh = /* @__PURE__ */ V("<span>当前没有紧急的重要任务</span>"), zh = /* @__PURE__ */ V("<span>可考虑分配给团队成员</span>"), Bh = /* @__PURE__ */ V("<li class=\"pw-quadrant-empty\"><!> <strong>暂无任务</strong> <!> <!></li>"), Vh = /* @__PURE__ */ V("<ul class=\"pw-quadrant-tasks\"></ul> <footer><button type=\"button\" class=\"pw-quadrant-add\"><!>添加任务</button></footer>", 1), Hh = /* @__PURE__ */ V("<footer><span class=\"pw-quadrant-total\"> </span> <button type=\"button\" class=\"pw-view-all\">查看全部 <!></button></footer>"), Uh = /* @__PURE__ */ V("<section class=\"pw-quadrant\"><header><div class=\"pw-quadrant-heading\"><!> <h2 tabindex=\"-1\"> </h2> <p> </p></div> <p class=\"pw-quadrant-detail\"> </p> <div class=\"pw-quadrant-art\" aria-hidden=\"true\"><!></div> <!></header> <!></section>"), Wh = /* @__PURE__ */ V("<div class=\"pw-matrix-tools\"><p><!>重要且紧急的任务优先处理，重要但不紧急的任务制定计划。</p> <button type=\"button\"><!>重置视图</button></div>"), Gh = /* @__PURE__ */ V("<p class=\"pw-task-detail-description\"> </p>"), Kh = /* @__PURE__ */ V("<li> </li>"), qh = /* @__PURE__ */ V("<ul class=\"pw-task-tags\" aria-label=\"任务标签\"></ul>"), Jh = /* @__PURE__ */ V("<label class=\"pw-check\"><input type=\"checkbox\"/> </label>"), Yh = /* @__PURE__ */ V("<fieldset class=\"pw-task-checklist\"><legend>任务清单（子任务）</legend> <!></fieldset>"), Xh = /* @__PURE__ */ V("<button type=\"button\"> </button>"), Zh = /* @__PURE__ */ V("<div class=\"pw-form\"><h2 id=\"pw-matrix-task-title\"> </h2> <p class=\"pw-muted\"> </p> <!> <!> <!> <label>截止日期（可选） <input type=\"date\"/></label> <fieldset class=\"pw-matrix-move\"><legend>移至象限</legend> <!></fieldset> <button class=\"pw-matrix-close\" type=\"button\">关闭</button></div>"), Qh = /* @__PURE__ */ V("<div class=\"pw-matrix\"><div class=\"pw-matrix-axis pw-matrix-x\" aria-hidden=\"true\"><strong>紧急程度</strong><span class=\"pw-axis-tag\">不紧急</span><i></i><span class=\"pw-axis-tag pw-axis-urgent\">紧急</span></div> <div class=\"pw-matrix-axis pw-matrix-y\" aria-hidden=\"true\"><span class=\"pw-axis-tag\">高</span><i></i><strong>重要程度</strong><i></i><span class=\"pw-axis-tag\">低</span></div> <div class=\"pw-matrix-grid\"></div></div> <!> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-matrix-task-title\"><!></dialog>", 1), $h = /* @__PURE__ */ V("<p class=\"sr-only\" role=\"status\"> </p> <div class=\"pw-board-panel\"><div class=\"pw-board-toolbar\"><div class=\"pw-board-tabs\" role=\"tablist\" aria-label=\"任务看板视图\"></div> <a href=\"#tasks\"><!>任务清单</a> <a href=\"#calendar\"><!>日历视图</a> <div class=\"pw-board-actions\"><!></div></div> <!> <div role=\"tabpanel\" id=\"pw-panel-status\" aria-labelledby=\"pw-view-status\"><!></div> <div role=\"tabpanel\" id=\"pw-panel-matrix\" aria-labelledby=\"pw-view-matrix\"><!></div></div>", 1);
function eg(e, t) {
	tt(t, !0);
	let n = $m, r = [{
		id: "status",
		label: "任务看板",
		icon: ym
	}, {
		id: "matrix",
		label: "重要·紧急矩阵",
		icon: Bp
	}], i = [
		{
			id: "plan",
			title: "② 计划做",
			label: "重要 · 不紧急",
			detail: "提前规划，持续推进",
			icon: Ys,
			priority: "高",
			urgent: !1
		},
		{
			id: "first",
			title: "① 立即做",
			label: "重要 · 紧急",
			detail: "优先处理，尽快完成",
			icon: Qp,
			priority: "高",
			urgent: !0
		},
		{
			id: "later",
			title: "④ 减少做",
			label: "不重要 · 不紧急",
			detail: "适当精简，减少投入",
			icon: mh,
			priority: "普通",
			urgent: !1
		},
		{
			id: "urgent",
			title: "③ 授权做",
			label: "不重要 · 紧急",
			detail: "考虑委派，减少亲自处理",
			icon: ic,
			priority: "普通",
			urgent: !0
		}
	], a = /* @__PURE__ */ N("matrix");
	mr(() => {
		P(a, t.initialView, !0);
	});
	let o = new Intl.DateTimeFormat("zh-CN", {
		month: "long",
		day: "numeric"
	}), s = /* @__PURE__ */ N(void 0), c = /* @__PURE__ */ N(void 0), l = /* @__PURE__ */ N(void 0), u = /* @__PURE__ */ N(void 0), d = /* @__PURE__ */ N(""), p = /* @__PURE__ */ M(() => cm(t.today, -6)), m = [
		{
			id: "todo",
			label: "待办",
			icon: ch,
			tone: "var(--matrix-accent)",
			filter: (e) => e.status === "待办" && !(e.dueDate && e.dueDate < t.today),
			createStatus: "待办"
		},
		{
			id: "doing",
			label: "进行中",
			icon: ah,
			tone: "var(--quadrant-urgent)",
			filter: (e) => (e.status === "进行中" || e.status === "待验收") && !(e.dueDate && e.dueDate < t.today),
			createStatus: "进行中"
		},
		{
			id: "done",
			label: "已完成",
			icon: $m,
			tone: "var(--dash-green)",
			filter: (e) => e.status === "已完成",
			createStatus: null
		},
		{
			id: "overdue",
			label: "已延期",
			icon: Xm,
			tone: "var(--danger)",
			filter: (e) => e.status !== "已完成" && !!e.dueDate && e.dueDate < t.today,
			createStatus: null
		}
	], h = /* @__PURE__ */ M(() => m.map((e) => ({
		...e,
		items: t.tasks.filter(e.filter)
	}))), g = /* @__PURE__ */ M(() => t.tasks.filter((e) => e.status === "已完成" && e.completedOn && e.completedOn >= z(p) && e.completedOn <= t.today).length), _ = fn({}), v = /* @__PURE__ */ N(""), y = /* @__PURE__ */ N(""), b = /* @__PURE__ */ N(""), x = /* @__PURE__ */ N(""), S = /* @__PURE__ */ N("due");
	function C(e) {
		return !(z(v) && e.status !== z(v) || z(y) === "高" && e.priority !== "高" || z(y) === "普通" && e.priority !== "普通" || z(b) && (!e.dueDate || e.dueDate < z(b)) || z(x) && (!e.dueDate || e.dueDate > z(x)));
	}
	function w(e) {
		return [...e].sort((e, t) => z(S) === "due" ? (e.dueDate ?? "9999").localeCompare(t.dueDate ?? "9999") : z(S) === "priority" ? (e.priority === "高" ? 0 : 1) - (t.priority === "高" ? 0 : 1) : (t.createdOn ?? "").localeCompare(e.createdOn ?? ""));
	}
	let T = /* @__PURE__ */ M(() => z(h).map((e) => ({
		...e,
		filtered: w(e.items.filter(C))
	})));
	function ee(e) {
		return e.priority === "高" ? e.urgent ? "紧急" : "高" : "中";
	}
	function te(e) {
		return e.priority === "高" ? e.urgent ? "var(--quadrant-first)" : "var(--quadrant-plan)" : "var(--quadrant-urgent)";
	}
	function ne(e) {
		let t = r.find((e) => e.id !== z(a));
		switch (e.key) {
			case "Home":
				P(a, r[0].id, !0);
				break;
			case "End":
				P(a, r[1].id, !0);
				break;
			case "ArrowLeft":
			case "ArrowRight":
				P(a, t.id, !0);
				break;
			default: return;
		}
		e.preventDefault(), document.getElementById("pw-view-" + z(a))?.focus();
	}
	async function re(e, n, r, i) {
		let a = document.activeElement === e;
		t.update(n.id, r), P(d, `${n.title}已移至「${i}」`), await Ri(), a && !e.isConnected && document.activeElement === document.body && (document.getElementById("pw-item-" + n.id)?.querySelector("select, button"))?.focus();
	}
	function ie(e, t) {
		return e.priority === t.priority && !!e.urgent === t.urgent;
	}
	async function ae(e) {
		P(s, e, !0), await Ri(), document.getElementById("pw-quadrant-" + e)?.focus({ preventScroll: !0 });
	}
	async function E() {
		let e = z(s);
		P(s, void 0), await Ri(), document.getElementById("pw-view-all-" + e)?.focus();
	}
	async function oe(e, t, n) {
		n.focus({ preventScroll: !0 }), P(l, e, !0), P(u, t, !0), await Ri(), z(c)?.showModal();
	}
	function se(e) {
		if (!z(l) || !z(c)) return;
		let t = document.getElementById("pw-item-" + z(l).id)?.querySelector("button");
		t && (z(c).close(), re(t, z(l), {
			priority: e.priority,
			urgent: e.urgent
		}, e.label));
	}
	function ce(e) {
		let n = e.status;
		if (n === "已完成") {
			let n = e.statusBeforeCompletion ?? "待办";
			t.update(e.id, {
				status: n,
				statusBeforeCompletion: void 0
			}), P(d, `${e.title}已恢复为「${n}」`);
		} else t.update(e.id, {
			status: "已完成",
			statusBeforeCompletion: n
		}), P(d, `${e.title}已完成`);
	}
	var D = $h(), le = wn(D), ue = I(le, !0), de = L(le, 2), fe = F(de), pe = F(fe);
	G(pe, 21, () => r, (e) => e.id, (e, t) => {
		var n = xh(), r = F(n);
		Qa(r, () => z(t).icon, (e, t) => {
			t(e, {
				size: 19,
				"aria-hidden": "true"
			});
		});
		var i = L(r, 1, !0);
		A(n), R(() => {
			K(n, "id", "pw-view-" + z(t).id), K(n, "aria-controls", "pw-panel-" + z(t).id), K(n, "aria-selected", z(a) === z(t).id), K(n, "tabindex", z(a) === z(t).id ? 0 : -1), U(i, z(t).label);
		}), B("click", n, () => P(a, z(t).id, !0)), B("keydown", n, ne), H(e, n);
	}), A(pe);
	var me = L(pe, 2);
	ym(F(me), {
		size: 18,
		"aria-hidden": "true"
	}), j(), A(me);
	var he = L(me, 2);
	Ys(F(he), {
		size: 18,
		"aria-hidden": "true"
	}), j(), A(he);
	var ge = L(he, 2);
	Za(F(ge), () => t.toolbar ?? f, () => z(a) === "matrix"), A(ge), A(fe);
	var O = L(fe, 2), _e = (e) => {
		var n = ya();
		Za(wn(n), () => t.searchResults), H(e, n);
	};
	W(O, (e) => {
		t.searchResults && e(_e);
	});
	var ve = L(O, 2), ye = F(ve), k = (e) => {
		var n = Mh(), r = F(n), i = L(F(r), 2), a = F(i), s = F(a);
		Bp(F(s), {
			size: 16,
			"aria-hidden": "true"
		}), j(), A(s);
		var c = L(s, 2);
		Kp(F(c), {
			size: 16,
			"aria-hidden": "true"
		}), j(), A(c), A(a);
		var l = L(a, 2);
		gc(F(l), {
			size: 16,
			"aria-hidden": "true"
		}), j(), A(l), A(i), A(r);
		var u = L(r, 2);
		G(u, 21, () => z(h), (e) => e.id, (e, t) => {
			var n = Ch();
			let r;
			var i = F(n);
			Qa(F(i), () => z(t).icon, (e, t) => {
				t(e, {
					size: 24,
					"aria-hidden": "true"
				});
			}), A(i);
			var a = L(i, 2), o = F(a), s = I(o, !0), c = L(o, 2), l = I(c, !0), u = L(c, 2), d = (e) => {
				var t = Sh(), n = I(t);
				R(() => U(n, `近 7 天完成 ${z(g) ?? ""} 项`)), H(e, t);
			};
			W(u, (e) => {
				z(t).id === "done" && e(d);
			}), A(a), A(n), R(() => {
				r = ro(n, "", r, { "--kb-tone": z(t).tone }), U(s, z(t).label), U(l, z(t).items.length);
			}), H(e, n);
		}), A(u);
		var d = L(u, 2), f = F(d), p = F(f), m = F(p), C = F(m);
		C.value = C.__value = "", G(L(C), 16, () => am, (e) => e, (e, t) => {
			var n = wh(), r = I(n, !0), i = {};
			R(() => {
				U(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), H(e, n);
		}), A(m), co(m), A(p);
		var w = L(p, 2), ne = F(w), re = F(ne);
		re.value = re.__value = "";
		var ie = L(re);
		ie.value = ie.__value = "高";
		var ae = L(ie);
		ae.value = ae.__value = "普通", A(ne), co(ne), A(w);
		var E = L(w, 2), oe = F(E);
		Ys(oe, {
			size: 15,
			"aria-hidden": "true"
		});
		var se = L(oe, 2);
		xo(se);
		var ce = L(se, 2);
		xo(ce), A(E), A(f);
		var D = L(f, 2), le = F(D), ue = F(le);
		dh(ue, {
			size: 15,
			"aria-hidden": "true"
		});
		var de = L(ue), fe = F(de);
		fe.value = fe.__value = "due";
		var pe = L(fe);
		pe.value = pe.__value = "priority";
		var me = L(pe);
		me.value = me.__value = "created", A(de), co(de), A(le);
		var he = L(le, 2);
		Yp(F(he), {
			size: 16,
			"aria-hidden": "true"
		}), A(he), A(D), A(d);
		var ge = L(d, 2);
		G(ge, 21, () => z(T), (e) => e.id, (e, n) => {
			let r = /* @__PURE__ */ M(() => z(n).id === "done" ? 3 : 5), i = /* @__PURE__ */ M(() => _[z(n).id] ? z(n).filtered : z(n).filtered.slice(0, z(r)));
			var a = jh();
			let s;
			var c = F(a), l = F(c);
			Qa(F(l), () => z(n).icon, (e, t) => {
				t(e, {
					size: 20,
					"aria-hidden": "true"
				});
			}), A(l);
			var u = L(l), d = I(u, !0), f = I(L(u), !0);
			A(c);
			var p = L(c, 2);
			G(p, 21, () => z(i), (e) => e.id, (e, t) => {
				var r = Dh(), i = F(r), a = (e) => {
					var t = Th();
					$m(F(t), {
						size: 18,
						"aria-hidden": "true"
					}), A(t), H(e, t);
				};
				W(i, (e) => {
					z(n).id === "done" && e(a);
				});
				var s = L(i, 2), c = F(s);
				let l;
				var u = I(c, !0), d = L(c, 2), f = F(d);
				let p;
				var m = F(f);
				Ys(m, {
					size: 13,
					"aria-hidden": "true"
				});
				var h = L(m, 1, !0);
				A(f);
				var g = L(f);
				xm(F(g), {}), A(g), A(d), A(s);
				var _ = L(s, 2), v = (e) => {
					var n = Eh();
					let r;
					var i = I(n, !0);
					R((e, t) => {
						r = ro(n, "", r, { "--pill-tone": e }), U(i, t);
					}, [() => te(z(t)), () => ee(z(t))]), H(e, n);
				};
				W(_, (e) => {
					z(n).id !== "done" && e(v);
				}), A(r), R((e) => {
					K(r, "id", "pw-item-" + z(t).id), l = to(c, 1, "", null, l, { "kb-done": z(n).id === "done" }), U(u, z(t).title), p = to(f, 1, "kb-card-date", null, p, { "kb-overdue": z(n).id === "overdue" }), U(h, e);
				}, [() => z(t).dueDate ? o.format(/* @__PURE__ */ new Date(z(t).dueDate + "T12:00")) : "无截止"]), H(e, r);
			}, (e) => {
				H(e, Oh());
			}), A(p);
			var m = L(p, 2), h = (e) => {
				var t = kh(), r = F(t);
				nh(L(r), {
					size: 14,
					"aria-hidden": "true"
				}), A(t), R(() => {
					K(t, "aria-controls", "kb-cards-" + z(n).id), K(t, "aria-expanded", !!_[z(n).id]), U(r, `${_[z(n).id] ? "收起" : `查看全部 ${z(n).filtered.length} 项`} `);
				}), B("click", t, () => _[z(n).id] = !_[z(n).id]), H(e, t);
			};
			W(m, (e) => {
				z(n).filtered.length > z(r) && e(h);
			});
			var g = L(m, 2), v = (e) => {
				let r = /* @__PURE__ */ M(() => z(n).createStatus);
				var i = Ah();
				gc(F(i), {
					size: 14,
					"aria-hidden": "true"
				}), j(), A(i), R(() => K(i, "aria-label", "添加" + z(r) + "任务")), B("click", i, ({ currentTarget: e }) => t.createTask({
					priority: "普通",
					urgent: !1
				}, e, z(r))), H(e, i);
			};
			W(g, (e) => {
				z(n).createStatus && e(v);
			}), A(a), R(() => {
				K(a, "aria-labelledby", "kb-title-" + z(n).id), s = ro(a, "", s, { "--kb-tone": z(n).tone }), K(u, "id", "kb-title-" + z(n).id), U(d, z(n).label), U(f, z(n).filtered.length), K(p, "id", "kb-cards-" + z(n).id);
			}), H(e, a);
		}), A(ge), A(n), B("click", l, (e) => t.createTask({
			priority: "普通",
			urgent: !1
		}, e.currentTarget)), lo(m, () => z(v), (e) => P(v, e)), lo(ne, () => z(y), (e) => P(y, e)), ko(se, () => z(b), (e) => P(b, e)), ko(ce, () => z(x), (e) => P(x, e)), lo(de, () => z(S), (e) => P(S, e)), B("click", he, () => {
			P(v, ""), P(y, ""), P(b, ""), P(x, ""), P(S, "due");
		}), H(e, n);
	};
	W(ye, (e) => {
		z(a) === "status" && !t.searchResults && e(k);
	}), A(ve);
	var be = L(ve, 2);
	let xe;
	var Se = F(be), Ce = (e) => {
		var r = Qh(), a = wn(r), f = L(F(a), 4);
		G(f, 21, () => i, (e) => e.id, (e, r) => {
			let i = /* @__PURE__ */ M(() => t.tasks.filter((e) => ie(e, z(r))));
			var a = Uh(), c = F(a), l = F(c), u = F(l);
			Qa(u, () => z(r).icon, (e, t) => {
				t(e, {
					class: "pw-quadrant-icon",
					"aria-hidden": "true"
				});
			});
			var d = L(u, 2), f = I(d, !0), p = I(L(d, 2), !0);
			A(l);
			var m = L(l, 2), h = I(m, !0), g = L(m, 2);
			bh(F(g), { get quadrant() {
				return z(r).id;
			} }), A(g);
			var _ = L(g, 2), v = (e) => {
				var t = Nh(), n = I(t);
				R(() => U(n, `${z(i).length ?? ""} 项`)), H(e, t);
			};
			W(_, (e) => {
				z(s) && e(v);
			}), A(c);
			var y = L(c, 2), b = (e) => {
				var a = Vh(), s = wn(a);
				G(s, 21, () => z(i), (e) => e.id, (e, n) => {
					let i = /* @__PURE__ */ M(() => t.projects.find((e) => e.id === z(n).project));
					var a = Lh();
					let s;
					var c = F(a), l = F(c);
					xo(l), A(c);
					var u = L(c, 2), d = F(u), f = I(d, !0), p = L(d, 2), m = (e) => {
						var t = Ph(), r = I(t, !0);
						R(() => U(r, z(n).tags?.[0] ?? z(i)?.name)), H(e, t);
					};
					W(p, (e) => {
						(z(n).tags?.length || z(i)) && e(m);
					});
					var h = L(p, 2), g = F(h);
					Ys(g, {
						size: 16,
						"aria-hidden": "true"
					});
					var _ = L(g, 2), v = (e) => {
						var t = Fh(), r = L(wn(t), 2), i = I(r);
						R((e) => {
							K(r, "datetime", z(n).dueTime ? `${z(n).dueDate}T${z(n).dueTime}` : z(n).dueDate), K(r, "title", z(n).dueDate), U(i, `${e ?? ""}${z(n).dueTime ? ` ${z(n).dueTime}` : ""}`);
						}, [() => o.format(/* @__PURE__ */ new Date(z(n).dueDate + "T12:00"))]), H(e, t);
					}, y = (e) => {
						H(e, Ih());
					};
					W(_, (e) => {
						z(n).dueDate ? e(v) : e(y, -1);
					}), A(h), jp(L(h, 2), {
						size: 16,
						"aria-hidden": "true"
					}), A(u), A(a), R(() => {
						K(a, "id", "pw-item-" + z(n).id), s = to(a, 1, "", null, s, { completed: z(n).status === "已完成" }), Co(l, z(n).status === "已完成"), K(l, "aria-label", (z(n).status === "已完成" ? "取消完成 " : "完成 ") + z(n).title), K(u, "aria-label", "查看任务 " + z(n).title), K(u, "aria-describedby", "pw-due-" + z(n).id), U(f, z(n).title), K(h, "id", "pw-due-" + z(n).id);
					}), B("change", l, () => ce(z(n))), B("click", u, ({ currentTarget: e }) => oe(z(n), z(r), e)), H(e, a);
				}, (e) => {
					var t = Bh(), i = F(t), a = (e) => {
						bh(e, { get quadrant() {
							return z(r).id;
						} });
					}, o = (e) => {
						n(e, {
							size: 34,
							"aria-hidden": "true"
						});
					};
					W(i, (e) => {
						z(r).id === "urgent" ? e(a) : e(o, -1);
					});
					var s = L(i, 4), c = (e) => {
						H(e, Rh());
					};
					W(s, (e) => {
						z(r).id === "first" && e(c);
					});
					var l = L(s, 2), u = (e) => {
						H(e, zh());
					};
					W(l, (e) => {
						z(r).id === "urgent" && e(u);
					}), A(t), H(e, t);
				}), A(s);
				var c = L(s, 2), l = F(c);
				gc(F(l), {
					size: 16,
					"aria-hidden": "true"
				}), j(), A(l), A(c), R(() => {
					K(s, "id", "pw-quadrant-tasks-" + z(r).id), K(l, "aria-label", "添加任务到" + z(r).title);
				}), B("click", l, ({ currentTarget: e }) => t.createTask(z(r), e)), H(e, a);
			}, x = (e) => {
				var t = Hh(), n = F(t), a = I(n), o = L(n, 2);
				nh(L(F(o)), {
					size: 14,
					"aria-hidden": "true"
				}), A(o), A(t), R(() => {
					U(a, `${z(i).length ?? ""} 项任务`), K(o, "id", "pw-view-all-" + z(r).id), K(o, "aria-label", "查看全部" + z(r).title + "的任务");
				}), B("click", o, () => ae(z(r).id)), H(e, t);
			};
			W(y, (e) => {
				z(s) ? e(b) : e(x, -1);
			}), A(a), R(() => {
				K(a, "data-quadrant", z(r).id), K(a, "aria-labelledby", "pw-quadrant-" + z(r).id), K(d, "id", "pw-quadrant-" + z(r).id), U(f, z(r).title), U(p, z(r).label), U(h, z(r).detail);
			}), H(e, a);
		}), A(f), A(a);
		var p = L(a, 2), m = (e) => {
			var t = Wh(), n = F(t);
			Up(F(n), {
				size: 17,
				"aria-hidden": "true"
			}), j(), A(n);
			var r = L(n, 2);
			Qs(F(r), {
				size: 15,
				"aria-hidden": "true"
			}), j(), A(r), A(t), B("click", r, E), H(e, t);
		};
		W(p, (e) => {
			z(s) && e(m);
		});
		var h = L(p, 2), g = F(h), _ = (e) => {
			var n = Zh(), r = F(n), a = I(r, !0), o = L(r, 2), s = I(o), f = L(o, 2), p = (e) => {
				var t = Gh(), n = I(t, !0);
				R(() => U(n, z(l).description)), H(e, t);
			};
			W(f, (e) => {
				z(l).description && e(p);
			});
			var m = L(f, 2), h = (e) => {
				var t = qh();
				G(t, 20, () => z(l).tags, (e) => e, (e, t) => {
					var n = Kh(), r = I(n, !0);
					R(() => U(r, t)), H(e, n);
				}), A(t), H(e, t);
			};
			W(m, (e) => {
				z(l).tags?.length && e(h);
			});
			var g = L(m, 2), _ = (e) => {
				var n = Yh();
				G(L(F(n), 2), 17, () => z(l).subtasks, Ra, (e, n, r) => {
					var i = Jh(), a = F(i);
					xo(a);
					var o = L(a, 1, !0);
					A(i), R(() => {
						Co(a, z(n).completed), U(o, z(n).title);
					}), B("change", a, ({ currentTarget: e }) => {
						if (!z(l)?.subtasks) return;
						let n = e.checked;
						t.update(z(l).id, { subtasks: z(l).subtasks.map((e, t) => t === r ? {
							...e,
							completed: n
						} : e) });
					}), H(e, i);
				}), A(n), H(e, n);
			};
			W(g, (e) => {
				z(l).subtasks?.length && e(_);
			});
			var v = L(g, 2), y = L(F(v));
			xo(y), A(v);
			var b = L(v, 2);
			G(L(F(b), 2), 17, () => i, (e) => e.id, (e, t) => {
				var n = ya(), r = wn(n), i = (e) => {
					var n = Xh(), r = I(n, !0);
					R(() => U(r, z(t).label)), B("click", n, () => se(z(t))), H(e, n);
				};
				W(r, (e) => {
					z(t).id !== z(u).id && e(i);
				}), H(e, n);
			}), A(b);
			var x = L(b, 2);
			A(n), R((e) => {
				U(a, z(l).title), U(s, `${e ?? ""} · ${z(l).status ?? ""}`), So(y, z(l).dueDate ?? "");
			}, [() => t.projects.find((e) => e.id === z(l)?.project)?.name ?? "无关联项目"]), B("change", y, ({ currentTarget: e }) => {
				z(l) && (t.update(z(l).id, {
					dueDate: e.value || null,
					...!e.value && { dueTime: void 0 }
				}), P(d, `${z(l).title}的截止日期已更新`));
			}), B("click", x, () => z(c)?.close()), H(e, n);
		};
		W(g, (e) => {
			z(l) && z(u) && e(_);
		}), A(h), Po(h, (e) => P(c, e), () => z(c)), H(e, r);
	};
	W(Se, (e) => {
		z(a) === "matrix" && !t.searchResults && e(Ce);
	}), A(be), A(de), R(() => {
		U(ue, z(d)), K(ve, "hidden", z(a) !== "status" || !!t.searchResults), K(be, "hidden", z(a) !== "matrix" || !!t.searchResults), xe = to(be, 1, "", null, xe, { expanded: z(s) !== void 0 });
	}), H(e, D), nt();
}
oa([
	"click",
	"keydown",
	"change"
]);
// node_modules/.pnpm/svelte@5.60.2/node_modules/svelte/src/reactivity/set.js
var tg = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], ng = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], rg = !1, ig = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ N(0);
	#n = /* @__PURE__ */ N(0);
	#r = ii || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		rg || this.#a();
	}
	#i(e) {
		return ii === this.#r ? /* @__PURE__ */ N(e) : $t(e);
	}
	#a() {
		rg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of tg) t[e] = function(...t) {
			return z(this.#t), n[e].apply(this, t);
		};
		for (let r of ng) t[r] = function(...t) {
			z(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return z(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return z(r), t;
	}
	add(e) {
		return tn(this.#t), super.has(e) || (super.add(e), nn(this.#n, super.size), ln(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		tn(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), nn(n, !1)), r && (nn(this.#n, super.size), ln(this.#t)), r;
	}
	clear() {
		if (tn(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) nn(t, !1);
			e.clear(), nn(this.#n, 0), ln(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return z(this.#t), super.values();
	}
	entries() {
		return z(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return z(this.#n);
	}
}, ag = {
	name: "circle-play",
	size: 24,
	node: [["path", { d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]],
	aliases: ["play-circle"]
};
ag.node;
var og = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function sg(e, t) {
	let n = /* @__PURE__ */ q(t, og);
	Y(e, J(() => n, { get icon() {
		return ag;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/coffee.svelte
var cg = {
	name: "coffee",
	size: 24,
	node: [
		["path", { d: "M10 2v2" }],
		["path", { d: "M14 2v2" }],
		["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }],
		["path", { d: "M6 2v2" }]
	]
};
cg.node;
var lg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function ug(e, t) {
	let n = /* @__PURE__ */ q(t, lg);
	Y(e, J(() => n, { get icon() {
		return cg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/pencil.svelte
var dg = {
	name: "pencil",
	size: 24,
	node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]
};
dg.node;
var fg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function pg(e, t) {
	let n = /* @__PURE__ */ q(t, fg);
	Y(e, J(() => n, { get icon() {
		return dg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var mg = {
	name: "chevron-left",
	size: 24,
	node: [["path", { d: "m15 18-6-6 6-6" }]]
};
mg.node;
var hg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function gg(e, t) {
	let n = /* @__PURE__ */ q(t, hg);
	Y(e, J(() => n, { get icon() {
		return mg;
	} }));
}
// src/TaskList.svelte
var _g = /* @__PURE__ */ V("<time> </time>"), vg = /* @__PURE__ */ V("<span>未设日期</span>"), yg = /* @__PURE__ */ V("<button class=\"tl-row-quick\" type=\"button\"><!></button>"), bg = /* @__PURE__ */ V("<!> <button class=\"tl-row-quick\" type=\"button\"><!></button>", 1), xg = /* @__PURE__ */ V("<button type=\"button\"> </button>"), Sg = /* @__PURE__ */ V("<li class=\"tl-row\" tabindex=\"-1\"><label class=\"tl-row-select\"><input type=\"checkbox\"/></label> <span class=\"tl-rank\"> </span> <button type=\"button\" class=\"tl-title\"> </button> <span><!> <!></span> <span class=\"tl-owner\" role=\"img\"><!></span> <span> </span> <div class=\"tl-row-actions\"><!> <button type=\"button\"><!></button> <div class=\"tl-popover tl-row-menu\" popover=\"\"><button type=\"button\">编辑任务</button> <!></div></div></li>"), Cg = /* @__PURE__ */ V("<button type=\"button\"><i class=\"tl-dot\" aria-hidden=\"true\"></i><span> </span><span> </span></button>"), wg = /* @__PURE__ */ V("<button type=\"button\"><!><span> </span><span> </span></button>"), Tg = /* @__PURE__ */ V("<button type=\"button\" aria-pressed=\"true\"><!><span> </span><span> </span></button>"), Eg = /* @__PURE__ */ V("<option> </option>"), Dg = /* @__PURE__ */ V("<button class=\"tl-scope\" type=\"button\" aria-label=\"清除工作台筛选\"> </button>"), Og = /* @__PURE__ */ V("<button class=\"tl-scope\" type=\"button\" aria-label=\"清除项目筛选\"> </button>"), kg = /* @__PURE__ */ V("<section class=\"tl-group\"><header><!><h2> </h2><span> </span></header> <ul></ul></section>"), Ag = /* @__PURE__ */ V("<div class=\"tl-empty\"><!><p>没有符合条件的任务</p><button type=\"button\">清除筛选</button></div>"), jg = /* @__PURE__ */ V("<section class=\"tl-panel\" aria-labelledby=\"tl-heading\"><!> <div class=\"tl-heading\"><div><h1 id=\"tl-heading\" tabindex=\"-1\">任务清单</h1><p>管理所有任务，按优先级高效处理</p></div> <div class=\"tl-add-actions\"><button type=\"button\" class=\"tl-add\"><!>添加任务</button> <button type=\"button\" class=\"tl-add-more\" aria-label=\"按优先级添加任务\" popovertarget=\"tl-add-menu\"><!></button> <div id=\"tl-add-menu\" class=\"tl-popover\" popover=\"\"></div></div></div> <div class=\"tl-body\"><details class=\"tl-filters\"><summary>筛选与分类 <!></summary> <div class=\"tl-filter-content\"><fieldset><legend>优先级</legend> <!></fieldset> <fieldset><legend>状态</legend> <!> <!></fieldset> <fieldset><legend>截止时间</legend> <!></fieldset> <details class=\"tl-more\"><summary>更多筛选 <!></summary> <label>任务状态<select><option>全部状态</option><option>待处理</option><!></select></label> <label>关联项目<select><option>全部项目</option><!></select></label> <label>标签<select><option>全部标签</option><!></select></label> <button type=\"button\">清除筛选</button></details></div></details> <section class=\"tl-workspace\" aria-label=\"任务列表\"><div class=\"tl-tools\"><!> <!> <label><input id=\"pw-task-select-page\" type=\"checkbox\"/>全选</label> <select aria-label=\"批量操作\"><option>批量操作</option><!></select> <select aria-label=\"排序\"><option>排序</option><option>截止时间</option><option>任务名称</option><option>最近添加</option></select> <select aria-label=\"分组\"><option>分组</option><option>按状态</option><option>不分组</option></select> <div class=\"tl-layout\" role=\"group\" aria-label=\"显示方式\"><button type=\"button\"><!>列表</button> <button type=\"button\"><!>卡片</button></div></div> <div></div> <footer class=\"tl-pagination\"><span aria-live=\"polite\"> </span> <div><span> </span> <button type=\"button\" aria-label=\"上一页\"><!></button> <span class=\"tl-page\" aria-current=\"page\"> </span> <button type=\"button\" aria-label=\"下一页\"><!></button> <select aria-label=\"每页任务数\"></select></div></footer></section></div></section>");
function Mg(e, t) {
	tt(t, !0);
	let n = (e, n = f) => {
		let i = /* @__PURE__ */ M(() => r[ce(n())]);
		var a = Sg(), o = F(a), s = F(o);
		xo(s), A(o);
		var c = L(o, 2), l = I(c, !0), u = L(c, 2), d = I(u, !0), p = L(u, 2);
		let m;
		var h = F(p);
		Ys(h, {
			size: 19,
			"aria-hidden": "true"
		});
		var g = L(h, 2), _ = (e) => {
			var r = _g(), i = I(r, !0);
			R((e) => {
				K(r, "datetime", n().dueTime ? `${n().dueDate}T${n().dueTime}` : n().dueDate), U(i, e);
			}, [() => Nm(n().dueDate, n().dueTime, t.today)]), H(e, r);
		}, v = (e) => {
			H(e, vg());
		};
		W(g, (e) => {
			n().dueDate ? e(_) : e(v, -1);
		}), A(p);
		var y = L(p, 2);
		xm(F(y), {}), A(y);
		var b = L(y, 2);
		let x;
		var S = I(b, !0), C = L(b, 2), w = F(C), te = (e) => {
			var r = bg(), i = wn(r), a = (e) => {
				var t = yg();
				sg(F(t), {
					size: 19,
					"aria-hidden": "true"
				}), A(t), R(() => K(t, "aria-label", "开始 " + n().title)), B("click", t, () => ge(n())), H(e, t);
			};
			W(i, (e) => {
				n().status === "待办" && e(a);
			});
			var o = L(i, 2);
			pg(F(o), {
				size: 19,
				"aria-hidden": "true"
			}), A(o), R(() => K(o, "aria-label", "编辑 " + n().title)), B("click", o, ({ currentTarget: e }) => t.editTask(n(), e)), H(e, r);
		};
		W(w, (e) => {
			z(i).id === "first" && e(te);
		});
		var ne = L(w, 2);
		jp(F(ne), {
			size: 20,
			"aria-hidden": "true"
		}), A(ne);
		var re = L(ne, 2), ie = F(re);
		G(L(ie, 2), 16, () => am.filter((e) => e !== n().status), (e) => e, (e, t) => {
			var r = xg(), i = I(r);
			R(() => U(i, `设为${t ?? ""}`)), B("click", r, ({ currentTarget: e }) => {
				e.parentElement && O(n(), t, e.parentElement);
			}), H(e, r);
		}), A(re), A(C), A(a), R((e) => {
			K(a, "id", "pw-item-" + n().id), K(a, "data-tone", z(i).id), Co(s, e), K(s, "aria-label", "选择 " + n().title), K(c, "title", z(i).title), U(l, z(i).rank), U(d, n().title), m = to(p, 1, "tl-date", null, m, { today: n().dueDate === t.today }), K(y, "title", t.owner), K(y, "aria-label", t.owner), x = to(b, 1, "tl-tag", null, x, { empty: !n().tags?.length && !z(ee)[n().project] }), U(S, n().tags?.[0] ?? z(ee)[n().project]), K(ne, "aria-label", "更多操作 " + n().title), K(ne, "popovertarget", "tl-actions-" + n().id), K(re, "id", "tl-actions-" + n().id);
		}, [() => T.has(n().id)]), B("change", s, ({ currentTarget: e }) => {
			e.checked ? T.add(n().id) : T.delete(n().id);
		}), B("click", u, ({ currentTarget: e }) => t.editTask(n(), e)), B("click", ie, ({ currentTarget: e }) => {
			e.parentElement?.hidePopover();
			let r = document.querySelector(`[popovertarget="tl-actions-${CSS.escape(n().id)}"]`);
			r && t.editTask(n(), r);
		}), H(e, a);
	}, r = [
		{
			id: "first",
			title: "重要 · 紧急",
			rank: "高",
			icon: Qp
		},
		{
			id: "plan",
			title: "重要 · 不紧急",
			rank: "高",
			icon: Ys
		},
		{
			id: "urgent",
			title: "不重要 · 紧急",
			rank: "中",
			icon: ic
		},
		{
			id: "later",
			title: "不重要 · 不紧急",
			rank: "低",
			icon: ug
		}
	], i = [
		{
			value: "",
			title: "全部",
			icon: $m
		},
		{
			value: "待办",
			title: "未开始",
			icon: $m
		},
		{
			value: "进行中",
			title: "进行中",
			icon: sg
		},
		{
			value: "已完成",
			title: "已完成",
			icon: $m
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
	], o = zo(t, "filter", 15), s = zo(t, "scope", 15, ""), c = zo(t, "project", 15, ""), l = zo(t, "heading", 15), u = /* @__PURE__ */ N(""), d = /* @__PURE__ */ N(""), p = /* @__PURE__ */ N(""), m = /* @__PURE__ */ N(""), h = /* @__PURE__ */ N("default"), g = /* @__PURE__ */ N("priority"), _ = /* @__PURE__ */ N("rows"), v = /* @__PURE__ */ N(20), y = /* @__PURE__ */ N(1), b = /* @__PURE__ */ N(""), x, S, C, w = matchMedia("(min-width: 40rem)").matches, T = new ig(), ee = /* @__PURE__ */ M(() => Object.fromEntries(t.projects.map((e) => [e.id, e.name]))), te = /* @__PURE__ */ M(() => [...new Set(t.tasks.flatMap((e) => e.tags ?? []))]), ne = /* @__PURE__ */ M(() => Am(t.today)), re = /* @__PURE__ */ M(() => {
		let e = z(u).trim().toLowerCase(), n = t.tasks.filter((n) => km(n, s(), t.today) && (!z(d) || jm(n) === z(d)) && D(n, o()) && le(n, z(p)) && (!c() || n.project === c()) && (!z(m) || n.tags?.includes(z(m))) && (!e || [
			n.title,
			n.description,
			z(ee)[n.project],
			...n.tags ?? []
		].some((t) => t?.toLowerCase().includes(e))));
		return z(h) === "deadline" && n.sort((e, t) => (e.dueDate || "￿").localeCompare(t.dueDate || "￿") || (e.dueTime ?? "").localeCompare(t.dueTime ?? "")), z(h) === "name" && n.sort((e, t) => e.title.localeCompare(t.title, "zh-CN")), z(h) === "newest" && n.reverse(), z(g) === "priority" && n.sort((e, t) => ce(e) - ce(t)), z(g) === "status" && n.sort((e, t) => am.indexOf(e.status) - am.indexOf(t.status)), n;
	}), ie = /* @__PURE__ */ M(() => Math.max(1, Math.ceil(z(re).length / z(v)))), ae = /* @__PURE__ */ M(() => Math.min(z(y), z(ie))), E = /* @__PURE__ */ M(() => z(re).slice((z(ae) - 1) * z(v), z(ae) * z(v))), oe = /* @__PURE__ */ M(() => z(g) === "none" ? [{
		id: "all",
		title: "全部任务",
		icon: Kp,
		tasks: z(E)
	}] : z(g) === "status" ? am.map((e) => ({
		id: e,
		title: e,
		icon: $m,
		tasks: z(E).filter((t) => t.status === e)
	})) : r.map((e) => ({
		...e,
		tasks: z(E).filter((t) => jm(t) === e.id)
	}))), se = /* @__PURE__ */ M(() => z(E).filter((e) => T.has(e.id)).length);
	function ce(e) {
		return r.findIndex((t) => t.id === jm(e));
	}
	function D(e, t) {
		return t === "pending" ? e.status !== "已完成" : !t || e.status === t;
	}
	function le(e, n) {
		return n ? e.dueDate ? n === "today" ? e.dueDate === t.today : n === "week" ? e.dueDate >= z(ne).monday && e.dueDate <= z(ne).sunday : e.dueDate.startsWith(z(ne).month + "-") : !1 : !0;
	}
	function ue() {
		P(y, 1), T.clear(), P(b, "");
	}
	function de() {
		o(P(d, P(p, c(P(m, P(u, s(""), !0), !0)), !0), !0)), ue();
	}
	function fe(e) {
		P(y, e, !0), C.scrollTop = 0;
	}
	async function pe(e) {
		let n = t.tasks.find((t) => t.id === e);
		if (!n) return;
		z(re).includes(n) || de(), await Ri();
		let r = z(re).indexOf(n);
		r < 0 || (P(y, Math.floor(r / z(v)) + 1), await Ri(), document.getElementById(`pw-item-${e}`)?.focus());
	}
	function me(e) {
		for (let t of z(E)) e ? T.add(t.id) : T.delete(t.id);
	}
	async function he(e) {
		let n = am.find((t) => t === e.currentTarget.value);
		if (!n) return;
		let r = [...T];
		T.clear();
		try {
			if (t.batchStatus) await t.batchStatus(r, n);
			else for (let e of r) t.setStatus(e, n);
			P(b, `已将 ${r.length} 项任务设为${n}`);
		} catch {
			P(b, "批量更新失败，任务保持不变。");
		}
		e.currentTarget.value = "", document.getElementById("pw-task-select-page")?.focus();
	}
	async function ge(e) {
		t.setStatus(e.id, "进行中"), await Ri(), document.activeElement === document.body && (document.getElementById(`pw-item-${e.id}`) ?? l())?.focus();
	}
	async function O(e, n, r) {
		r.hidePopover(), t.setStatus(e.id, n), await Ri(), (document.getElementById(`pw-item-${e.id}`) ?? l())?.focus();
	}
	var _e = { reveal: pe }, ve = jg(), ye = F(ve);
	Om(ye, {
		get tasks() {
			return t.tasks;
		},
		get today() {
			return t.today;
		},
		get remindersEnabled() {
			return t.remindersEnabled;
		},
		searchChanged: ue,
		reveal: pe,
		get query() {
			return z(u);
		},
		set query(e) {
			P(u, e, !0);
		}
	});
	var k = L(ye, 2), be = F(k);
	Po(F(be), (e) => l(e), () => l()), j(), A(be);
	var xe = L(be, 2), Se = F(xe);
	gc(F(Se), {
		size: 20,
		"aria-hidden": "true"
	}), j(), A(Se);
	var Ce = L(Se, 2);
	Sp(F(Ce), {
		size: 18,
		"aria-hidden": "true"
	}), A(Ce), Po(Ce, (e) => S = e, () => S);
	var we = L(Ce, 2);
	G(we, 21, () => r, (e) => e.id, (e, n) => {
		var r = xg(), i = I(r, !0);
		R(() => U(i, z(n).title)), B("click", r, () => {
			x.hidePopover(), t.createTask(S, {
				priority: z(n).rank === "高" ? "高" : "普通",
				urgent: z(n).id === "first" || z(n).id === "urgent"
			});
		}), H(e, r);
	}), A(we), Po(we, (e) => x = e, () => x), A(xe), A(k);
	var Te = L(k, 2), Ee = F(Te), De = F(Ee);
	Sp(L(F(De)), {
		size: 16,
		"aria-hidden": "true"
	}), A(De);
	var Oe = L(De, 2), ke = F(Oe);
	G(L(F(ke), 2), 17, () => r, (e) => e.id, (e, n) => {
		var r = Cg(), i = L(F(r)), a = I(i, !0), o = I(L(i), !0);
		A(r), R((e) => {
			K(r, "data-tone", z(n).id), K(r, "aria-pressed", z(d) === z(n).id), U(a, z(n).title), U(o, e);
		}, [() => t.tasks.filter((e) => jm(e) === z(n).id).length]), B("click", r, () => {
			P(d, z(d) === z(n).id ? "" : z(n).id, !0), ue();
		}), H(e, r);
	}), A(ke);
	var Ae = L(ke, 2), je = L(F(Ae), 2);
	G(je, 17, () => i, (e) => e.value, (e, n) => {
		var r = wg(), i = F(r);
		Qa(i, () => z(n).icon, (e, t) => {
			t(e, {
				size: 17,
				"aria-hidden": "true"
			});
		});
		var a = L(i), s = I(a, !0), c = I(L(a), !0);
		A(r), R((e) => {
			K(r, "aria-pressed", o() === z(n).value), U(s, z(n).title), U(c, e);
		}, [() => t.tasks.filter((e) => D(e, z(n).value)).length]), B("click", r, () => {
			o(z(n).value), ue();
		}), H(e, r);
	});
	var Me = L(je, 2), Ne = (e) => {
		var n = Tg(), r = F(n);
		$m(r, {
			size: 17,
			"aria-hidden": "true"
		});
		var i = L(r), a = I(i, !0), s = I(L(i), !0);
		A(n), R((e) => {
			U(a, o() === "pending" ? "待处理" : o()), U(s, e);
		}, [() => t.tasks.filter((e) => D(e, o())).length]), B("click", n, () => {
			o(""), ue();
		}), H(e, n);
	};
	W(Me, (e) => {
		(o() === "pending" || o() === "待验收") && e(Ne);
	}), A(Ae);
	var Pe = L(Ae, 2);
	G(L(F(Pe), 2), 17, () => a, (e) => e.value, (e, n) => {
		var r = wg(), i = F(r);
		Ys(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = L(i), o = I(a, !0), s = I(L(a), !0);
		A(r), R((e) => {
			K(r, "aria-pressed", z(p) === z(n).value), U(o, z(n).title), U(s, e);
		}, [() => z(n).value ? t.tasks.filter((e) => le(e, z(n).value)).length : ""]), B("click", r, () => {
			P(p, z(n).value, !0), ue();
		}), H(e, r);
	}), A(Pe);
	var Fe = L(Pe, 2), Ie = F(Fe);
	Sp(L(F(Ie)), {
		size: 15,
		"aria-hidden": "true"
	}), A(Ie);
	var Le = L(Ie, 2), Re = L(F(Le)), ze = F(Re);
	ze.value = ze.__value = "";
	var Be = L(ze);
	Be.value = Be.__value = "pending", G(L(Be), 16, () => am, (e) => e, (e, t) => {
		var n = Eg(), r = I(n, !0), i = {};
		R(() => {
			U(r, t), i !== (i = t) && (n.__value = i);
		}), H(e, n);
	}), A(Re), co(Re), A(Le);
	var Ve = L(Le, 2), He = L(F(Ve)), Ue = F(He);
	Ue.value = Ue.__value = "", G(L(Ue), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = Eg(), r = I(n, !0), i = {};
		R(() => {
			U(r, z(t).name), i !== (i = z(t).id) && (n.value = (n.__value = i) ?? "");
		}), H(e, n);
	}), A(He), co(He), A(Ve);
	var We = L(Ve, 2), Ge = L(F(We)), Ke = F(Ge);
	Ke.value = Ke.__value = "", G(L(Ke), 16, () => z(te), (e) => e, (e, t) => {
		var n = Eg(), r = I(n, !0), i = {};
		R(() => {
			U(r, t), i !== (i = t) && (n.__value = i);
		}), H(e, n);
	}), A(Ge), co(Ge), A(We);
	var qe = L(We, 2);
	A(Fe), A(Oe), A(Ee);
	var Je = L(Ee, 2), Ye = F(Je), Xe = F(Ye), Ze = (e) => {
		var t = Dg(), n = I(t);
		R(() => U(n, `${s() === "due" ? "今日到期" : s() === "urgent" ? "紧急待办" : "今日完成"} ×`)), B("click", t, () => {
			s(""), ue();
		}), H(e, t);
	};
	W(Xe, (e) => {
		s() && e(Ze);
	});
	var Qe = L(Xe, 2), $e = (e) => {
		var t = Og(), n = I(t);
		R(() => U(n, `${z(ee)[c()] ?? "未知项目" ?? ""} ×`)), B("click", t, () => {
			c(""), ue();
		}), H(e, t);
	};
	W(Qe, (e) => {
		c() && e($e);
	});
	var et = L(Qe, 2), rt = F(et);
	xo(rt), j(), A(et);
	var it = L(et, 2), at = F(it);
	at.value = at.__value = "", G(L(at), 16, () => am, (e) => e, (e, t) => {
		var n = Eg(), r = I(n), i = {};
		R(() => {
			U(r, `设为${t ?? ""}`), i !== (i = t) && (n.value = (n.__value = i) ?? "");
		}), H(e, n);
	}), A(it);
	var ot = L(it, 2), st = F(ot);
	st.value = st.__value = "default";
	var ct = L(st);
	ct.value = ct.__value = "deadline";
	var lt = L(ct);
	lt.value = lt.__value = "name";
	var ut = L(lt);
	ut.value = ut.__value = "newest", A(ot), co(ot);
	var dt = L(ot, 2), ft = F(dt);
	ft.value = ft.__value = "priority";
	var pt = L(ft);
	pt.value = pt.__value = "status";
	var mt = L(pt);
	mt.value = mt.__value = "none", A(dt), co(dt);
	var ht = L(dt, 2), gt = F(ht);
	Kp(F(gt), {
		size: 19,
		"aria-hidden": "true"
	}), j(), A(gt);
	var _t = L(gt, 2);
	Bp(F(_t), {
		size: 17,
		"aria-hidden": "true"
	}), j(), A(_t), A(ht), A(Ye);
	var vt = L(Ye, 2);
	let yt;
	G(vt, 21, () => z(oe).filter((e) => e.tasks.length), (e) => e.id, (e, t) => {
		var r = kg(), i = F(r), a = F(i);
		Qa(a, () => z(t).icon, (e, t) => {
			t(e, {
				size: 25,
				"aria-hidden": "true"
			});
		});
		var o = L(a), s = I(o, !0), c = I(L(o));
		A(i);
		var l = L(i, 2);
		G(l, 21, () => z(t).tasks, (e) => e.id, (e, t) => {
			n(e, () => z(t));
		}), A(l), A(r), R(() => {
			K(r, "data-tone", z(t).id), K(r, "aria-labelledby", "tl-group-" + z(t).id), K(o, "id", "tl-group-" + z(t).id), U(s, z(t).title), U(c, `（${z(t).tasks.length ?? ""} 项）`);
		}), H(e, r);
	}, (e) => {
		var t = Ag(), n = F(t);
		Kp(n, {
			size: 28,
			"aria-hidden": "true"
		});
		var r = L(n, 2);
		A(t), B("click", r, de), H(e, t);
	}), A(vt), Po(vt, (e) => C = e, () => C);
	var bt = L(vt, 2), xt = F(bt), St = I(xt, !0), Ct = L(xt, 2), wt = F(Ct), Tt = I(wt), Et = L(wt, 2);
	gg(F(Et), {
		size: 17,
		"aria-hidden": "true"
	}), A(Et);
	var Dt = L(Et, 2), Ot = I(Dt, !0), kt = L(Dt, 2);
	nh(F(kt), {
		size: 17,
		"aria-hidden": "true"
	}), A(kt);
	var At = L(kt, 2);
	return G(At, 20, () => [
		20,
		50,
		100
	], (e) => e, (e, t) => {
		var n = Eg(), r = I(n), i = {};
		R(() => {
			U(r, `${t ?? ""} / 页`), i !== (i = t) && (n.value = (n.__value = i) ?? "");
		}), H(e, n);
	}), A(At), co(At), A(Ct), A(bt), A(Je), A(Te), A(ve), R(() => {
		Ee.open = w, Co(rt, z(E).length > 0 && z(se) === z(E).length), rt.indeterminate = z(se) > 0 && z(se) < z(E).length, rt.disabled = !z(E).length, it.disabled = !T.size, K(gt, "aria-pressed", z(_) === "rows"), K(_t, "aria-pressed", z(_) === "cards"), yt = to(vt, 1, "tl-groups", null, yt, { cards: z(_) === "cards" }), U(St, z(b) || `已选择 ${T.size} 项任务`), U(Tt, `共 ${z(re).length ?? ""} 项`), Et.disabled = z(ae) <= 1, U(Ot, z(ae)), kt.disabled = z(ae) >= z(ie);
	}), B("click", Se, ({ currentTarget: e }) => t.createTask(e)), B("change", Re, ue), lo(Re, o), B("change", He, ue), lo(He, c), B("change", Ge, ue), lo(Ge, () => z(m), (e) => P(m, e)), B("click", qe, de), B("change", rt, ({ currentTarget: e }) => me(e.checked)), B("change", it, he), B("change", ot, () => P(y, 1)), lo(ot, () => z(h), (e) => P(h, e)), B("change", dt, () => P(y, 1)), lo(dt, () => z(g), (e) => P(g, e)), B("click", gt, () => P(_, "rows")), B("click", _t, () => P(_, "cards")), B("click", Et, () => fe(z(ae) - 1)), B("click", kt, () => fe(z(ae) + 1)), B("change", At, () => fe(1)), lo(At, () => z(v), (e) => P(v, e)), H(e, ve), nt(_e);
}
oa(["change", "click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle-plus.svelte
var Ng = {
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
Ng.node;
var Pg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Fg(e, t) {
	let n = /* @__PURE__ */ q(t, Pg);
	Y(e, J(() => n, { get icon() {
		return Ng;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/x.svelte
var Ig = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
Ig.node;
var Lg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Rg(e, t) {
	let n = /* @__PURE__ */ q(t, Lg);
	Y(e, J(() => n, { get icon() {
		return Ig;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/star.svelte
var zg = {
	name: "star",
	size: 24,
	node: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]
};
zg.node;
var Bg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Vg(e, t) {
	let n = /* @__PURE__ */ q(t, Bg);
	Y(e, J(() => n, { get icon() {
		return zg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/tag.svelte
var Hg = {
	name: "tag",
	size: 24,
	node: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	}]]
};
Hg.node;
var Ug = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Wg(e, t) {
	let n = /* @__PURE__ */ q(t, Ug);
	Y(e, J(() => n, { get icon() {
		return Hg;
	} }));
}
// src/TaskCreateForm.svelte
var Gg = /* @__PURE__ */ V("<button type=\"button\"> </button>"), Kg = /* @__PURE__ */ V("<li><span> </span><button type=\"button\"><!></button></li>"), qg = /* @__PURE__ */ V("<ul class=\"pw-task-subtasks\"></ul>"), Jg = /* @__PURE__ */ V("<option> </option>"), Yg = /* @__PURE__ */ V("<p class=\"ws-form-error\" role=\"alert\"> </p>"), Xg = /* @__PURE__ */ V("<form class=\"pw-task-form\"><header><h2 id=\"pw-task-drawer-title\"><!> </h2> <button type=\"button\" class=\"pw-task-drawer-close\" aria-label=\"关闭\"><!></button></header> <div class=\"pw-task-form-body\"><label class=\"pw-task-field\"><span>任务标题 <span class=\"pw-task-required\" aria-hidden=\"true\">*</span></span> <input name=\"title\" placeholder=\"请输入任务标题…\" required=\"\" pattern=\".*\\S.*\"/> <span class=\"pw-task-counter\"> </span></label> <label class=\"pw-task-field pw-task-description\"><span>任务描述</span> <textarea name=\"description\" placeholder=\"请输入任务描述（可选）…\" rows=\"4\"></textarea> <span class=\"pw-task-counter\"> </span></label> <fieldset class=\"pw-task-dimensions\"><legend>重要性 &amp; 紧急性</legend> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-importance\"><span id=\"pw-task-importance\"><!>重要性</span> <div><label><input type=\"radio\" name=\"priority\" value=\"高\"/><span>高</span></label> <label><input type=\"radio\" name=\"priority\" value=\"普通\"/><span>低</span></label></div></div> <div class=\"pw-task-segment\" role=\"group\" aria-labelledby=\"pw-task-urgency\"><span id=\"pw-task-urgency\"><!>紧急程度</span> <div><label><input type=\"radio\" name=\"urgent\" value=\"yes\"/><span>紧急</span></label> <label><input type=\"radio\" name=\"urgent\" value=\"no\"/><span>不紧急</span></label></div></div></fieldset> <label class=\"pw-task-field\"><span>截止日期</span><span class=\"pw-task-field-icon\"><!><input name=\"dueDate\" type=\"date\"/></span></label> <div class=\"pw-task-field\"><label for=\"pw-task-tag\">任务标签</label> <div class=\"pw-task-field-icon\"><!> <input id=\"pw-task-tag\" placeholder=\"添加标签…\" maxlength=\"24\"/></div> <div class=\"pw-task-tags\"><!> <!></div></div> <div class=\"pw-task-field\"><label for=\"pw-task-subtask\">任务清单（子任务）</label> <!> <div class=\"pw-task-subtask-input\"><input id=\"pw-task-subtask\" placeholder=\"添加子任务…\" maxlength=\"80\"/><button type=\"button\" aria-label=\"添加子任务\"><!></button></div></div> <details class=\"pw-task-options\"><summary>更多选项 <!></summary> <label class=\"pw-task-field\"><span>截止时间（可选）</span><input name=\"dueTime\" type=\"time\"/></label> <label class=\"pw-task-field\"><span>关联项目</span><select name=\"project\"><option>无关联项目</option><!></select></label></details> <!></div> <footer><button type=\"button\">取消</button> <button type=\"submit\"><!>保存任务</button></footer></form>");
function Zg(e, t) {
	tt(t, !0);
	let n = [
		"技术",
		"项目",
		"学习",
		"工作",
		"其他"
	], r = /* @__PURE__ */ N(fn(Ui(() => t.existing?.title ?? ""))), i = /* @__PURE__ */ N(fn(Ui(() => t.existing?.description ?? ""))), a = /* @__PURE__ */ N(fn(Ui(() => t.existing?.tags?.slice() ?? []))), o = /* @__PURE__ */ N(""), s = fn(Ui(() => t.existing?.subtasks?.map((e) => ({ ...e })) ?? [])), c = /* @__PURE__ */ N(""), l = /* @__PURE__ */ N(!1), u = /* @__PURE__ */ N("");
	function d(e) {
		let t = e.trim();
		t && !z(a).includes(t) && z(a).push(t), P(o, "");
	}
	function f() {
		let e = z(c).trim();
		e && s.push({
			title: e,
			completed: !1
		}), P(c, "");
	}
	async function p(e) {
		if (e.preventDefault(), !z(r).trim() || z(l)) return;
		d(z(o)), f();
		let n = new FormData(e.currentTarget);
		P(l, !0), P(u, "");
		try {
			await t.save({
				title: z(r).trim(),
				project: String(n.get("project") ?? ""),
				priority: n.get("priority") === "高" ? "高" : "普通",
				urgent: n.get("urgent") === "yes",
				dueDate: String(n.get("dueDate") ?? "") || null,
				dueTime: n.get("dueDate") && String(n.get("dueTime") ?? "") || void 0,
				description: z(i).trim(),
				tags: [...z(a)],
				subtasks: s.map((e) => ({ ...e }))
			});
		} catch (e) {
			P(u, _s(e), !0);
		} finally {
			P(l, !1);
		}
	}
	var m = Xg(), h = F(m), g = F(h), _ = F(g);
	Fg(_, {
		size: 32,
		"aria-hidden": "true"
	});
	var v = L(_, 1, !0);
	A(g);
	var y = L(g, 2);
	Rg(F(y), {
		size: 22,
		"aria-hidden": "true"
	}), A(y), A(h);
	var b = L(h, 2), x = F(b), S = L(F(x), 2);
	xo(S), K(S, "maxlength", 200);
	var C = I(L(S, 2));
	A(x);
	var w = L(x, 2), T = L(F(w), 2);
	Fr(T), K(T, "maxlength", 500);
	var ee = I(L(T, 2));
	A(w);
	var te = L(w, 2), ne = L(F(te), 2), re = F(ne);
	Vg(F(re), {
		size: 18,
		"aria-hidden": "true"
	}), j(), A(re);
	var ie = L(re, 2), ae = F(ie), E = F(ae);
	xo(E), j(), A(ae);
	var oe = L(ae, 2), se = F(oe);
	xo(se), j(), A(oe), A(ie), A(ne);
	var ce = L(ne, 2), D = F(ce);
	Qp(F(D), {
		size: 18,
		"aria-hidden": "true"
	}), j(), A(D);
	var le = L(D, 2), ue = F(le), de = F(ue);
	xo(de), j(), A(ue);
	var fe = L(ue, 2), pe = F(fe);
	xo(pe), j(), A(fe), A(le), A(ce), A(te);
	var me = L(te, 2), he = L(F(me)), ge = F(he);
	Ys(ge, {
		size: 18,
		"aria-hidden": "true"
	});
	var O = L(ge);
	xo(O), A(he), A(me);
	var _e = L(me, 2), ve = L(F(_e), 2), ye = F(ve);
	Wg(ye, {
		size: 18,
		"aria-hidden": "true"
	});
	var k = L(ye, 2);
	xo(k), A(ve);
	var be = L(ve, 2), xe = F(be);
	G(xe, 16, () => n, (e) => e, (e, t) => {
		var n = Gg(), r = I(n, !0);
		R((e) => {
			K(n, "aria-pressed", e), U(r, t);
		}, [() => z(a).includes(t)]), B("click", n, () => {
			z(a).includes(t) ? P(a, z(a).filter((e) => e !== t), !0) : d(t);
		}), H(e, n);
	}), G(L(xe, 2), 16, () => z(a).filter((e) => !n.includes(e)), (e) => e, (e, t) => {
		var n = Gg(), r = I(n);
		R(() => {
			K(n, "aria-label", "移除标签 " + t), U(r, `${t ?? ""} ×`);
		}), B("click", n, () => P(a, z(a).filter((e) => e !== t), !0)), H(e, n);
	}), A(be), A(_e);
	var Se = L(_e, 2), Ce = L(F(Se), 2), we = (e) => {
		var t = qg();
		G(t, 21, () => s, Ra, (e, t, n) => {
			var r = Kg(), i = F(r), a = I(i, !0), o = L(i);
			Rg(F(o), {
				size: 16,
				"aria-hidden": "true"
			}), A(o), A(r), R(() => {
				U(a, z(t).title), K(o, "aria-label", "移除子任务 " + z(t).title);
			}), B("click", o, () => s.splice(n, 1)), H(e, r);
		}), A(t), H(e, t);
	};
	W(Ce, (e) => {
		s.length && e(we);
	});
	var Te = L(Ce, 2), Ee = F(Te);
	xo(Ee);
	var De = L(Ee);
	Fg(F(De), {
		size: 18,
		"aria-hidden": "true"
	}), A(De), A(Te), A(Se);
	var Oe = L(Se, 2), ke = F(Oe);
	Sp(L(F(ke)), {
		size: 16,
		"aria-hidden": "true"
	}), A(ke);
	var Ae = L(ke, 2), je = L(F(Ae));
	xo(je), A(Ae);
	var Me = L(Ae, 2), Ne = L(F(Me)), Pe = F(Ne);
	Pe.value = Pe.__value = "", G(L(Pe), 17, () => t.projects, (e) => e.id, (e, t) => {
		var n = Jg(), r = I(n, !0), i = {};
		R(() => {
			U(r, z(t).name), i !== (i = z(t).id) && (n.value = (n.__value = i) ?? "");
		}), H(e, n);
	}), A(Ne);
	var Fe;
	co(Ne), A(Me), A(Oe);
	var Ie = L(Oe, 2), Le = (e) => {
		var t = Yg(), n = I(t, !0);
		R(() => U(n, z(u))), H(e, t);
	};
	W(Ie, (e) => {
		z(u) && e(Le);
	}), A(b);
	var Re = L(b, 2), ze = F(Re), Be = L(ze, 2);
	yp(F(Be), {
		size: 18,
		"aria-hidden": "true"
	}), j(), A(Be), A(Re), A(m), R((e) => {
		U(v, t.existing ? "编辑任务" : "添加任务"), U(C, `${z(r).length ?? ""}/200`), U(ee, `${z(i).length ?? ""}/500`), Co(E, (t.existing ?? t.defaults)?.priority === "高"), Co(se, (t.existing ?? t.defaults)?.priority !== "高"), Co(de, (t.existing ?? t.defaults)?.urgent === !0), Co(pe, (t.existing ?? t.defaults)?.urgent !== !0), So(O, t.existing?.dueDate ?? ""), De.disabled = e, So(je, t.existing?.dueTime ?? ""), Fe !== (Fe = t.existing?.project ?? "") && (Ne.value = (Ne.__value = Fe) ?? "", so(Ne, Fe)), ze.disabled = z(l), Be.disabled = z(l);
	}, [() => !z(c).trim()]), aa("submit", m, p), B("click", y, function(...e) {
		t.close?.apply(this, e);
	}), ko(S, () => z(r), (e) => P(r, e)), ko(T, () => z(i), (e) => P(i, e)), B("keydown", k, (e) => {
		e.key === "Enter" && (e.preventDefault(), d(z(o)));
	}), ko(k, () => z(o), (e) => P(o, e)), B("keydown", Ee, (e) => {
		e.key === "Enter" && (e.preventDefault(), f());
	}), ko(Ee, () => z(c), (e) => P(c, e)), B("click", De, f), B("click", ze, function(...e) {
		t.close?.apply(this, e);
	}), H(e, m), nt();
}
oa(["click", "keydown"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/clock-3.svelte
var Qg = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6h4" }]]
};
Qg.node;
var $g = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function e_(e, t) {
	let n = /* @__PURE__ */ q(t, $g);
	Y(e, J(() => n, { get icon() {
		return Qg;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/map-pin.svelte
var t_ = {
	name: "map-pin",
	size: 24,
	node: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", {
		cx: "12",
		cy: "10",
		r: "3"
	}]]
};
t_.node;
var n_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function r_(e, t) {
	let n = /* @__PURE__ */ q(t, n_);
	Y(e, J(() => n, { get icon() {
		return t_;
	} }));
}
// src/CalendarSchedule.svelte
var i_ = /* @__PURE__ */ V("<button type=\"button\"> </button>"), a_ = /* @__PURE__ */ V("<button class=\"cs-create\" type=\"button\"><!>新建日程</button>"), o_ = /* @__PURE__ */ V("<span> </span>"), s_ = /* @__PURE__ */ V("<span class=\"cs-event-chip\"> </span>"), c_ = /* @__PURE__ */ V("<button type=\"button\"><span class=\"cs-day-number\"> </span> <span class=\"cs-cell-events\"></span></button>"), l_ = /* @__PURE__ */ V("<div class=\"cs-calendar\"><div class=\"cs-weekdays\"></div> <div class=\"cs-grid\"></div></div>"), u_ = /* @__PURE__ */ V("<button type=\"button\"><small> </small><strong> </strong> <span> </span></button>"), d_ = /* @__PURE__ */ V("<div></div>"), f_ = /* @__PURE__ */ V("<!> ", 1), p_ = /* @__PURE__ */ V("<li><time> <!></time><div><strong> </strong><span><!><em> </em></span></div></li>"), m_ = /* @__PURE__ */ V("<li class=\"cs-empty\">这一天暂无日程</li>"), h_ = /* @__PURE__ */ V("<div class=\"cs-tools\"><div class=\"cs-period\"><button type=\"button\" aria-label=\"上一个时段\"><!></button> <strong> </strong> <button type=\"button\" aria-label=\"下一个时段\"><!></button> <button class=\"cs-today\" type=\"button\">今天</button></div> <div class=\"cs-controls\"><div class=\"cs-view-switch\" role=\"group\" aria-label=\"日历视图\"></div> <!></div></div> <!> <section class=\"cs-selected\" aria-labelledby=\"cs-selected-title\"><div class=\"cs-section-head\"><h2 id=\"cs-selected-title\"> </h2><a href=\"#schedule\">全部 <!></a></div> <ul class=\"cs-day-list\"></ul></section>", 1), g_ = /* @__PURE__ */ V("<small> </small>"), __ = /* @__PURE__ */ V("<li tabindex=\"-1\"><time> <br/><strong> </strong><!></time><i aria-hidden=\"true\"></i><div><strong> </strong><span> <!></span></div><em> </em></li>"), v_ = /* @__PURE__ */ V("<section class=\"cs-timeline-group\"><h3> </h3> <ul class=\"cs-timeline\"></ul></section>"), y_ = /* @__PURE__ */ V("<div class=\"cs-timeline-groups\"></div>"), b_ = /* @__PURE__ */ V("<p class=\"cs-empty\">暂无匹配的日程</p>"), x_ = /* @__PURE__ */ V("<div class=\"cs-schedule\" id=\"schedule\"><div class=\"cs-scope-tabs\" role=\"group\" aria-label=\"日程范围\"></div> <!></div>"), S_ = /* @__PURE__ */ V("<section class=\"cs-panel\"><!></section>");
function C_(e, t) {
	tt(t, !0);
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
	}), s = /* @__PURE__ */ N("month"), c = /* @__PURE__ */ N("all"), l = /* @__PURE__ */ N(fn(Ui(() => t.today))), u = /* @__PURE__ */ N(fn(/* @__PURE__ */ new Date()));
	fr(() => {
		let e = setInterval(() => P(u, /* @__PURE__ */ new Date(), !0), 3e4);
		return () => clearInterval(e);
	});
	let d = /* @__PURE__ */ M(() => f(z(l)));
	function f(e) {
		return /* @__PURE__ */ new Date(`${e}T12:00:00`);
	}
	let p = cm;
	function m(e) {
		return z(C).filter((t) => t.date === e).sort((e, t) => e.time.localeCompare(t.time));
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
		let n = z(u).toTimeString().slice(0, 5);
		return e.date > t.today || e.date === t.today && e.time > n ? "待开始" : e.date === t.today && e.endTime && e.endTime > n ? "进行中" : "已结束";
	}
	function y(e) {
		P(l, e, !0);
	}
	function b(e) {
		if (z(s) !== "month") {
			y(p(z(l), e * (z(s) === "week" ? 7 : 1)));
			return;
		}
		let t = new Date(z(d).getFullYear(), z(d).getMonth() + e, 1, 12), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
		t.setDate(Math.min(n, z(d).getDate())), y(sm(t));
	}
	function x() {
		y(t.today);
	}
	function S(e) {
		let t = f(e);
		return t.setDate(t.getDate() - (t.getDay() + 6) % 7), sm(t);
	}
	let C = /* @__PURE__ */ M(() => t.appointments.filter((e) => z(c) === "all" || g(e) === z(c)).filter((e) => {
		let n = t.query.trim().toLowerCase();
		return !n || [
			e.title,
			e.location,
			e.date,
			e.time
		].some((e) => e?.toLowerCase().includes(n));
	})), w = /* @__PURE__ */ M(() => {
		let e = (new Date(z(d).getFullYear(), z(d).getMonth(), 1, 12).getDay() + 6) % 7, t = e + new Date(z(d).getFullYear(), z(d).getMonth() + 1, 0).getDate() > 35 ? 42 : 35;
		return Array.from({ length: t }, (t, n) => {
			let r = new Date(z(d).getFullYear(), z(d).getMonth(), n - e + 1, 12);
			return {
				date: sm(r),
				day: r.getDate(),
				current: r.getMonth() === z(d).getMonth()
			};
		});
	}), T = /* @__PURE__ */ M(() => h(S(z(l)), 7)), ee = /* @__PURE__ */ M(() => t.calendar && z(s) === "month" ? a.format(z(d)) : o.format(f(z(l)))), te = /* @__PURE__ */ M(() => m(z(l))), ne = /* @__PURE__ */ M(() => {
		let e = [...z(C).filter((e) => e.date === t.today)].sort((e, t) => {
			let n = v(e) !== "已结束";
			return n === (v(t) !== "已结束") ? n ? e.time.localeCompare(t.time) : t.time.localeCompare(e.time) : n ? -1 : 1;
		}), n = [...z(C)].filter((e) => e.date > t.today).sort((e, t) => `${e.date}${e.time}`.localeCompare(`${t.date}${t.time}`)), r = [...z(C)].filter((e) => e.date < t.today).sort((e, t) => `${t.date}${t.time}`.localeCompare(`${e.date}${e.time}`));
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
	var re = S_(), ie = F(re), ae = (e) => {
		var i = h_(), a = wn(i), c = F(a), u = F(c);
		gg(F(u), {
			size: 18,
			"aria-hidden": "true"
		}), A(u);
		var d = L(u, 2), p = I(d, !0), h = L(d, 2);
		nh(F(h), {
			size: 18,
			"aria-hidden": "true"
		}), A(h);
		var _ = L(h, 2);
		A(c);
		var S = L(c, 2), C = F(S);
		G(C, 21, () => r, (e) => e.id, (e, t) => {
			var n = i_(), r = I(n, !0);
			R(() => {
				K(n, "aria-pressed", z(s) === z(t).id), U(r, z(t).label);
			}), B("click", n, () => P(s, z(t).id, !0)), H(e, n);
		}), A(C);
		var ne = L(C, 2), re = (e) => {
			var n = a_();
			gc(F(n), {
				size: 16,
				"aria-hidden": "true"
			}), j(), A(n), B("click", n, () => t.create?.(z(l))), H(e, n);
		};
		W(ne, (e) => {
			t.create && e(re);
		}), A(S), A(a);
		var ie = L(a, 2), ae = (e) => {
			var r = l_(), i = F(r);
			G(i, 21, () => n, Ra, (e, t) => {
				var n = o_(), r = I(n, !0);
				R(() => U(r, z(t))), H(e, n);
			}), A(i);
			var a = L(i, 2);
			G(a, 21, () => z(w), (e) => e.date, (e, n) => {
				let r = /* @__PURE__ */ M(() => m(z(n).date));
				var i = c_();
				let a;
				var s = F(i), c = I(s, !0), u = L(s, 2);
				G(u, 21, () => z(r), (e) => e.id, (e, t) => {
					var n = s_(), r = I(n);
					R((e) => {
						K(n, "data-tone", e), K(n, "title", z(t).title), U(r, `${z(t).time ?? ""} ${z(t).title ?? ""}`);
					}, [() => g(z(t))]), H(e, n);
				}), A(u), A(i), R((e) => {
					K(i, "aria-label", e), K(i, "aria-pressed", z(l) === z(n).date), a = to(i, 1, "cs-cell", null, a, {
						adjacent: !z(n).current,
						selected: z(l) === z(n).date,
						current: t.today === z(n).date
					}), U(c, z(n).day);
				}, [() => `${o.format(f(z(n).date))}，${z(r).length} 项日程`]), B("click", i, () => y(z(n).date)), H(e, i);
			}), A(a), A(r), R(() => K(r, "aria-label", z(ee))), H(e, r);
		}, E = (e) => {
			let r = /* @__PURE__ */ M(() => z(s) === "week" ? z(T) : [z(l)]);
			var i = d_();
			let a;
			G(i, 20, () => z(r), (e) => e, (e, r) => {
				var i = u_();
				let a;
				var s = F(i), c = I(s, !0), u = L(s), d = I(u, !0), p = I(L(u, 2));
				A(i), R((e, n, o, s) => {
					K(i, "aria-label", e), K(i, "aria-pressed", r === z(l)), a = to(i, 1, "", null, a, {
						selected: r === z(l),
						current: r === t.today
					}), U(c, n), U(d, o), U(p, `${s ?? ""} 项`);
				}, [
					() => `${o.format(f(r))}，${m(r).length} 项日程`,
					() => n[(f(r).getDay() + 6) % 7],
					() => r.slice(8),
					() => m(r).length
				]), B("click", i, () => y(r)), H(e, i);
			}), A(i), R(() => a = to(i, 1, "cs-range-grid", null, a, { single: z(s) === "day" })), H(e, i);
		};
		W(ie, (e) => {
			z(s) === "month" ? e(ae) : e(E, -1);
		});
		var oe = L(ie, 2), se = F(oe), ce = F(se), D = I(ce), le = L(ce);
		sp(L(F(le)), {
			size: 14,
			"aria-hidden": "true"
		}), A(le), A(se);
		var ue = L(se, 2);
		G(ue, 21, () => z(te), (e) => e.id, (e, t) => {
			var n = p_(), r = F(n), i = F(r, !0), a = L(i), o = (e) => {
				var n = va();
				R(() => U(n, `–${z(t).endTime ?? ""}`)), H(e, n);
			};
			W(a, (e) => {
				z(t).endTime && e(o);
			}), A(r);
			var s = L(r), c = F(s), l = I(c, !0), u = L(c), d = F(u), f = (e) => {
				var n = f_(), r = wn(n);
				r_(r, {
					size: 14,
					"aria-hidden": "true"
				});
				var i = L(r, 1, !0);
				R(() => U(i, z(t).location)), H(e, n);
			};
			W(d, (e) => {
				z(t).location && e(f);
			});
			var p = I(L(d), !0);
			A(u), A(s), A(n), R((e, r) => {
				K(n, "data-tone", e), U(i, z(t).time), U(l, z(t).title), U(p, r);
			}, [() => g(z(t)), () => v(z(t))]), H(e, n);
		}, (e) => {
			H(e, m_());
		}), A(ue), A(oe), R((e) => {
			U(p, z(ee)), U(D, `${z(l) === t.today ? "今日日程" : "当天日程"} · ${e ?? ""}`);
		}, [() => o.format(f(z(l)))]), B("click", u, () => b(-1)), B("click", h, () => b(1)), B("click", _, x), H(e, i);
	}, E = (e) => {
		var n = x_(), r = F(n);
		G(r, 21, () => i, (e) => e.id, (e, t) => {
			var n = i_(), r = I(n, !0);
			R(() => {
				K(n, "aria-pressed", z(c) === z(t).id), U(r, z(t).label);
			}), B("click", n, () => P(c, z(t).id, !0)), H(e, n);
		}), A(r);
		var a = L(r, 2), o = (e) => {
			var n = y_();
			G(n, 23, () => z(ne), (e) => e.label, (e, n, r) => {
				var i = v_(), a = F(i), o = I(a, !0), s = L(a, 2);
				G(s, 21, () => z(n).items, (e) => e.id, (e, n) => {
					var r = __(), i = F(r), a = F(i, !0), o = L(a, 2), s = I(o, !0), c = L(o), l = (e) => {
						var t = g_(), r = I(t);
						R(() => U(r, `–${z(n).endTime ?? ""}`)), H(e, t);
					};
					W(c, (e) => {
						z(n).endTime && e(l);
					}), A(i);
					var u = L(i, 2), d = F(u), f = I(d, !0), p = L(d), m = F(p, !0), h = L(m), y = (e) => {
						var t = va();
						R(() => U(t, `· ${z(n).location ?? ""}`)), H(e, t);
					};
					W(h, (e) => {
						z(n).location && e(y);
					}), A(p), A(u);
					var b = I(L(u), !0);
					A(r), R((e, o, c) => {
						K(r, "id", "pw-item-" + z(n).id), K(r, "data-tone", e), K(i, "datetime", `${z(n).date}T${z(n).time}`), U(a, z(n).date === t.today ? "今天" : z(n).date), U(s, z(n).time), U(f, z(n).title), U(m, o), U(b, c);
					}, [
						() => g(z(n)),
						() => _(z(n)),
						() => v(z(n))
					]), H(e, r);
				}), A(s), A(i), R(() => {
					K(i, "aria-labelledby", "cs-group-" + z(r)), K(a, "id", "cs-group-" + z(r)), U(o, z(n).label);
				}), H(e, i);
			}), A(n), H(e, n);
		}, s = (e) => {
			H(e, b_());
		};
		W(a, (e) => {
			z(ne).length ? e(o) : e(s, -1);
		}), A(n), H(e, n);
	};
	W(ie, (e) => {
		t.calendar ? e(ae) : e(E, -1);
	}), A(re), R(() => K(re, "aria-label", t.calendar ? "日历" : "日程安排")), H(e, re), nt();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/folder-kanban.svelte
var w_ = {
	name: "folder-kanban",
	size: 24,
	node: [
		["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }],
		["path", { d: "M8 10v4" }],
		["path", { d: "M12 10v2" }],
		["path", { d: "M16 10v6" }]
	]
};
w_.node;
var T_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function E_(e, t) {
	let n = /* @__PURE__ */ q(t, T_);
	Y(e, J(() => n, { get icon() {
		return w_;
	} }));
}
// src/ProjectBoard.svelte
var D_ = /* @__PURE__ */ V("<time> </time>"), O_ = /* @__PURE__ */ V("<span> </span>"), k_ = /* @__PURE__ */ V("<article class=\"project-card\" tabindex=\"-1\"><div class=\"project-card-title\"><h3> </h3><span> </span></div> <progress max=\"100\"></progress> <p> </p> <footer><span> </span><!></footer> <a class=\"project-task-link\">查看任务</a></article>"), A_ = /* @__PURE__ */ V("<p class=\"project-empty\">暂无项目</p>"), j_ = /* @__PURE__ */ V("<section><header><h2><!> </h2><span> </span></header> <div class=\"project-cards\"></div></section>"), M_ = /* @__PURE__ */ V("<div class=\"project-columns\"></div>"), N_ = /* @__PURE__ */ V("<span class=\"project-no-date\"> </span>"), P_ = /* @__PURE__ */ V("<article class=\"project-list-row\" role=\"listitem\" tabindex=\"-1\"><span class=\"project-list-icon\"><!></span> <div><h2> </h2><p> </p></div> <progress max=\"100\"></progress> <strong> </strong> <!> <a class=\"project-task-link\">查看任务</a></article>"), F_ = /* @__PURE__ */ V("<p class=\"project-empty\">暂无匹配项目</p>"), I_ = /* @__PURE__ */ V("<div class=\"project-list\" role=\"list\"></div>"), L_ = /* @__PURE__ */ V("<section class=\"project-board\" aria-label=\"项目看板\"><div class=\"project-toolbar\"><div class=\"project-switcher\" role=\"group\" aria-label=\"项目视图\"><button type=\"button\"><!>看板</button> <button type=\"button\"><!>列表</button></div> <button type=\"button\" class=\"project-create\"><!>新建项目</button></div> <!></section>");
function R_(e, t) {
	tt(t, !0);
	let n = /* @__PURE__ */ N("board"), r = /* @__PURE__ */ M(() => t.query.trim().toLowerCase()), i = /* @__PURE__ */ M(() => z(r) ? t.projects.filter((e) => `${e.name} ${e.detail}`.toLowerCase().includes(z(r))) : t.projects), a = /* @__PURE__ */ M(() => {
		let e = {
			active: [],
			done: [],
			overdue: []
		};
		for (let n of z(i)) {
			let r = um(t.tasks, n.id);
			e[r.total > 0 && r.complete === r.total ? "done" : n.dueDate && n.dueDate < t.today ? "overdue" : "active"].push(n);
		}
		return e;
	}), o = [
		{
			id: "active",
			label: "进行中",
			tone: "active",
			icon: e_
		},
		{
			id: "done",
			label: "已完成",
			tone: "done",
			icon: $m
		},
		{
			id: "overdue",
			label: "延期",
			tone: "overdue",
			icon: Ys
		}
	], s = new Intl.DateTimeFormat("zh-CN", {
		month: "short",
		day: "numeric"
	});
	function c(e) {
		return e ? s.format(/* @__PURE__ */ new Date(e + "T12:00")) : "未设置截止日期";
	}
	function l(e) {
		return um(t.tasks, e.id);
	}
	var u = L_(), d = F(u), f = F(d), p = F(f);
	Bp(F(p), {
		size: 17,
		"aria-hidden": "true"
	}), j(), A(p);
	var m = L(p, 2);
	Kp(F(m), {
		size: 17,
		"aria-hidden": "true"
	}), j(), A(m), A(f);
	var h = L(f, 2);
	E_(F(h), {
		size: 17,
		"aria-hidden": "true"
	}), j(), A(h), A(d);
	var g = L(d, 2), _ = (e) => {
		var t = M_();
		G(t, 21, () => o, (e) => e.id, (e, t) => {
			var n = j_(), r = F(n), i = F(r), o = F(i);
			Qa(o, () => z(t).icon, (e, t) => {
				t(e, {
					size: 19,
					"aria-hidden": "true"
				});
			});
			var s = L(o, 1, !0);
			A(i);
			var u = I(L(i), !0);
			A(r);
			var d = L(r, 2);
			G(d, 21, () => z(a)[z(t).id], (e) => e.id, (e, t) => {
				let n = /* @__PURE__ */ M(() => l(z(t)));
				var r = k_(), i = F(r), a = F(i), o = I(a, !0), s = I(L(a));
				A(i);
				var u = L(i, 2), d = L(u, 2), f = I(d, !0), p = L(d, 2), m = F(p), h = I(m), g = L(m), _ = (e) => {
					var n = D_(), r = I(n, !0);
					R((e) => {
						K(n, "datetime", z(t).dueDate), U(r, e);
					}, [() => c(z(t).dueDate)]), H(e, n);
				}, v = (e) => {
					var t = O_(), n = I(t, !0);
					R((e) => U(n, e), [() => c()]), H(e, t);
				};
				W(g, (e) => {
					z(t).dueDate ? e(_) : e(v, -1);
				}), A(p);
				var y = L(p, 2);
				A(r), R((e) => {
					K(r, "id", "pw-item-" + z(t).id), U(o, z(t).name), U(s, `${z(n).percent ?? ""}%`), So(u, z(n).percent), K(u, "aria-label", z(t).name + "完成度"), U(f, z(t).detail || "暂无项目描述"), U(h, `${z(n).complete ?? ""}/${z(n).total ?? ""} 项任务完成`), K(y, "href", e), K(y, "aria-label", "查看" + z(t).name + "的任务");
				}, [() => "#tasks?project=" + encodeURIComponent(z(t).id)]), H(e, r);
			}, (e) => {
				H(e, A_());
			}), A(d), A(n), R(() => {
				to(n, 1, "project-column project-column-" + z(t).tone), K(n, "aria-labelledby", "project-" + z(t).id), K(i, "id", "project-" + z(t).id), U(s, z(t).label), U(u, z(a)[z(t).id].length);
			}), H(e, n);
		}), A(t), H(e, t);
	}, v = (e) => {
		var t = I_();
		G(t, 21, () => z(i), (e) => e.id, (e, t) => {
			let n = /* @__PURE__ */ M(() => l(z(t)));
			var r = P_(), i = F(r);
			E_(F(i), {
				size: 19,
				"aria-hidden": "true"
			}), A(i);
			var a = L(i, 2), o = F(a), s = I(o, !0), u = I(L(o), !0);
			A(a);
			var d = L(a, 2), f = L(d, 2), p = I(f), m = L(f, 2), h = (e) => {
				var n = D_(), r = I(n, !0);
				R((e) => {
					K(n, "datetime", z(t).dueDate), U(r, e);
				}, [() => c(z(t).dueDate)]), H(e, n);
			}, g = (e) => {
				var t = N_(), n = I(t, !0);
				R((e) => U(n, e), [() => c()]), H(e, t);
			};
			W(m, (e) => {
				z(t).dueDate ? e(h) : e(g, -1);
			});
			var _ = L(m, 2);
			A(r), R((e) => {
				K(r, "id", "pw-item-" + z(t).id), U(s, z(t).name), U(u, z(t).detail || "暂无项目描述"), So(d, z(n).percent), K(d, "aria-label", z(t).name + "完成度"), U(p, `${z(n).percent ?? ""}%`), K(_, "href", e), K(_, "aria-label", "查看" + z(t).name + "的任务");
			}, [() => "#tasks?project=" + encodeURIComponent(z(t).id)]), H(e, r);
		}, (e) => {
			H(e, F_());
		}), A(t), H(e, t);
	};
	W(g, (e) => {
		z(n) === "board" ? e(_) : e(v, -1);
	}), A(u), R(() => {
		K(p, "aria-pressed", z(n) === "board"), K(m, "aria-pressed", z(n) === "list");
	}), B("click", p, () => P(n, "board")), B("click", m, () => P(n, "list")), B("click", h, function(...e) {
		t.create?.apply(this, e);
	}), H(e, u), nt();
}
oa(["click"]);
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/download.svelte
var z_ = {
	name: "download",
	size: 24,
	node: [
		["path", { d: "M12 15V3" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "m7 10 5 5 5-5" }]
	]
};
z_.node;
var B_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function V_(e, t) {
	let n = /* @__PURE__ */ q(t, B_);
	Y(e, J(() => n, { get icon() {
		return z_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/circle.svelte
var H_ = {
	name: "circle",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}]]
};
H_.node;
var U_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function W_(e, t) {
	let n = /* @__PURE__ */ q(t, U_);
	Y(e, J(() => n, { get icon() {
		return H_;
	} }));
}
// node_modules/.pnpm/@lucide+svelte@1.78.0_svelte@5.60.2/node_modules/@lucide/svelte/dist/icons/sticky-note.svelte
var G_ = {
	name: "sticky-note",
	size: 24,
	node: [["path", { d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" }], ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5" }]]
};
G_.node;
var K_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function q_(e, t) {
	let n = /* @__PURE__ */ q(t, K_);
	Y(e, J(() => n, { get icon() {
		return G_;
	} }));
}
// src/WorkspaceRecords.svelte
var J_ = /* @__PURE__ */ V("<button type=\"button\"> </button>"), Y_ = /* @__PURE__ */ V("<div><!> <strong> </strong><span> </span></div>"), X_ = /* @__PURE__ */ V("<div class=\"review-metrics\" aria-label=\"复盘统计\"></div>"), Z_ = /* @__PURE__ */ V("<h2 class=\"records-subtitle\">复盘列表</h2>"), Q_ = /* @__PURE__ */ V("<p> </p>"), $_ = /* @__PURE__ */ V("<span>无附件</span>"), e1 = /* @__PURE__ */ V("<time> </time>"), t1 = /* @__PURE__ */ V("<button type=\"button\"><!></button>"), n1 = /* @__PURE__ */ V("<a title=\"下载\"><!></a>"), r1 = /* @__PURE__ */ V("<article class=\"record-row\" tabindex=\"-1\"><span class=\"record-icon\"><!></span> <div class=\"record-main\"><h2> </h2><!></div> <div class=\"record-meta\"><span> </span> <!> <!></div> <div class=\"record-actions\"><!> <!> <button type=\"button\" title=\"编辑\"><!></button> <button type=\"button\" title=\"删除\"><!></button></div></article>"), i1 = /* @__PURE__ */ V("<button type=\"button\" class=\"ws-add\"><!> </button>"), a1 = /* @__PURE__ */ V("<div class=\"records-empty\"><p> </p> <!></div>"), o1 = /* @__PURE__ */ V("<nav class=\"records-pagination\" aria-label=\"记录分页\"><span> </span><button type=\"button\">上一页</button><span role=\"status\"> </span><button type=\"button\">下一页</button></nav>"), s1 = /* @__PURE__ */ V("<section><header class=\"records-toolbar\"><div class=\"records-tabs\" role=\"group\" aria-label=\"筛选记录\"></div></header> <!> <!> <div class=\"records-list\"></div> <!></section>");
function c1(e, t) {
	tt(t, !0);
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
	], a = /* @__PURE__ */ N("全部"), o = /* @__PURE__ */ N(1), s = /* @__PURE__ */ M(() => t.query.trim().toLowerCase()), c = /* @__PURE__ */ M(() => t.kind === "files" ? n : t.kind === "reviews" ? r : i);
	function l(e) {
		return n.slice(1).find((t) => t === e.category) ?? "其他";
	}
	let u = /* @__PURE__ */ M(() => t.entries.filter((e) => z(s) && ![
		e.title,
		e.detail,
		e.category,
		e.fileName,
		e.date
	].some((e) => e?.toLowerCase().includes(z(s))) ? !1 : z(a) === "全部" ? !0 : t.kind === "files" ? l(e) === z(a) : t.kind === "reviews" ? z(a) === "已完成" == !!e.completed : z(a) === "团队共享" == !!e.shared)), d = /* @__PURE__ */ M(() => Math.max(1, Math.ceil(z(u).length / 6))), f = /* @__PURE__ */ M(() => Math.min(z(o), z(d))), p = /* @__PURE__ */ M(() => t.kind === "files" ? z(u).slice((z(f) - 1) * 6, z(f) * 6) : z(u));
	fr(() => {
		z(s) !== void 0 && P(o, 1);
	});
	let m = /* @__PURE__ */ M(() => {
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
		return t.kind === "notes" ? q_ : t.kind === "files" ? Lp : e.completed ? yp : W_;
	}
	function v(e) {
		P(a, e, !0), P(o, 1);
	}
	function y(e) {
		t.update({
			...e,
			completed: !e.completed
		});
	}
	var b = s1(), x = F(b), S = F(x);
	G(S, 20, () => z(c), (e) => e, (e, t) => {
		var n = J_(), r = I(n, !0);
		R(() => {
			K(n, "aria-pressed", z(a) === t), U(r, t);
		}), B("click", n, () => v(t)), H(e, n);
	}), A(S), A(x);
	var C = L(x, 2), w = (e) => {
		var t = X_();
		G(t, 21, () => z(m), (e) => e.label, (e, t) => {
			var n = Y_(), r = F(n), i = (e) => {
				up(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				yp(e, {
					size: 22,
					"aria-hidden": "true"
				});
			}, o = (e) => {
				Ys(e, {
					size: 22,
					"aria-hidden": "true"
				});
			};
			W(r, (e) => {
				z(t).tone === "blue" ? e(i) : z(t).tone === "green" ? e(a, 1) : e(o, -1);
			});
			var s = L(r, 2), c = I(s, !0), l = I(L(s), !0);
			A(n), R(() => {
				to(n, 1, "review-metric metric-" + z(t).tone), U(c, z(t).value), U(l, z(t).label);
			}), H(e, n);
		}), A(t), H(e, t);
	};
	W(C, (e) => {
		t.kind === "reviews" && e(w);
	});
	var T = L(C, 2), ee = (e) => {
		H(e, Z_());
	};
	W(T, (e) => {
		t.kind === "reviews" && e(ee);
	});
	var te = L(T, 2);
	G(te, 21, () => z(p), (e) => e.id, (e, n) => {
		let r = /* @__PURE__ */ M(() => _(z(n)));
		var i = r1(), a = F(i);
		Qa(F(a), () => z(r), (e, t) => {
			t(e, {
				size: 21,
				"aria-hidden": "true"
			});
		}), A(a);
		var o = L(a, 2), s = F(o), c = I(s, !0), u = L(s), d = (e) => {
			var t = Q_(), r = I(t, !0);
			R((e) => U(r, e), [() => [z(n).detail, z(n).fileName === z(n).title ? void 0 : z(n).fileName].filter(Boolean).join(" · ")]), H(e, t);
		};
		W(u, (e) => {
			(z(n).detail || z(n).fileName && z(n).fileName !== z(n).title) && e(d);
		}), A(o);
		var f = L(o, 2), p = F(f), m = I(p, !0), h = L(p, 2), v = (e) => {
			H(e, $_());
		};
		W(h, (e) => {
			t.kind === "files" && !z(n).hasAttachment && e(v);
		});
		var b = L(h, 2), x = (e) => {
			var t = e1(), r = I(t, !0);
			R((e) => {
				K(t, "datetime", z(n).date), U(r, e);
			}, [() => g(z(n).date)]), H(e, t);
		};
		W(b, (e) => {
			z(n).date && e(x);
		}), A(f);
		var S = L(f, 2), C = F(S), w = (e) => {
			var t = t1(), r = F(t), i = (e) => {
				yp(e, {
					size: 17,
					"aria-hidden": "true"
				});
			}, a = (e) => {
				W_(e, {
					size: 17,
					"aria-hidden": "true"
				});
			};
			W(r, (e) => {
				z(n).completed ? e(i) : e(a, -1);
			}), A(t), R(() => {
				K(t, "aria-label", (z(n).completed ? "标记进行中 " : "完成 ") + z(n).title), K(t, "title", z(n).completed ? "标记进行中" : "标记已完成");
			}), B("click", t, () => y(z(n))), H(e, t);
		};
		W(C, (e) => {
			t.kind === "reviews" && e(w);
		});
		var T = L(C, 2), ee = (e) => {
			var t = n1();
			V_(F(t), {
				size: 17,
				"aria-hidden": "true"
			}), A(t), R((e) => {
				K(t, "href", e), K(t, "download", z(n).fileName || z(n).title), K(t, "aria-label", "下载 " + z(n).title);
			}, [() => gs.attachment(z(n).id)]), H(e, t);
		};
		W(T, (e) => {
			t.kind === "files" && z(n).hasAttachment && e(ee);
		});
		var te = L(T, 2);
		pg(F(te), {
			size: 17,
			"aria-hidden": "true"
		}), A(te);
		var ne = L(te, 2);
		mh(F(ne), {
			size: 17,
			"aria-hidden": "true"
		}), A(ne), A(S), A(i), R((e) => {
			K(i, "id", "pw-item-" + z(n).id), U(c, z(n).title), U(m, e), K(te, "aria-label", "编辑 " + z(n).title), K(ne, "aria-label", "删除 " + z(n).title);
		}, [() => t.kind === "files" ? l(z(n)) : t.kind === "reviews" ? z(n).completed ? "已完成" : "进行中" : z(n).shared ? "团队共享" : "仅自己"]), B("click", te, () => t.edit(z(n))), B("click", ne, () => t.remove(z(n))), H(e, i);
	}, (e) => {
		var n = a1(), r = F(n), i = I(r, !0), a = L(r, 2), o = (e) => {
			var n = i1(), r = F(n);
			gc(r, {
				size: 17,
				"aria-hidden": "true"
			});
			var i = L(r, 1, !0);
			A(n), R(() => U(i, t.kind === "files" ? "上传" : t.kind === "reviews" ? "发起复盘" : "新建纪要")), B("click", n, function(...e) {
				t.create?.apply(this, e);
			}), H(e, n);
		};
		W(a, (e) => {
			!t.entries.length && !z(s) && e(o);
		}), A(n), R(() => U(i, t.entries.length ? "没有匹配的记录" : "暂无记录")), H(e, n);
	}), A(te);
	var ne = L(te, 2), re = (e) => {
		var t = o1(), n = F(t), r = I(n), i = L(n), a = L(i), s = I(a), c = L(a);
		A(t), R(() => {
			U(r, `共 ${z(u).length ?? ""} 项`), i.disabled = z(f) === 1, U(s, `${z(f) ?? ""} / ${z(d) ?? ""}`), c.disabled = z(f) === z(d);
		}), B("click", i, () => P(o, z(f) - 1)), B("click", c, () => P(o, z(f) + 1)), H(e, t);
	};
	W(ne, (e) => {
		t.kind === "files" && e(re);
	}), A(b), R(() => {
		to(b, 1, "workspace-records workspace-records-" + t.kind), K(b, "aria-label", t.kind === "files" ? "资料归档列表" : t.kind === "reviews" ? "复盘列表" : "工作纪要列表");
	}), H(e, b), nt();
}
oa(["click"]);
// src/WorkspacePeople.svelte
var l1 = /* @__PURE__ */ V("<button type=\"button\"> </button>"), u1 = /* @__PURE__ */ V("<li><span class=\"wp-avatar\" aria-hidden=\"true\"> </span><div class=\"wp-message-body\"><header><strong> </strong><time> </time></header><p> </p><button type=\"button\"> </button></div></li>"), d1 = /* @__PURE__ */ V("<ul class=\"wp-messages\"></ul>"), f1 = /* @__PURE__ */ V("<p class=\"wp-empty\">还没有讨论消息，发出第一条消息吧。</p>"), p1 = /* @__PURE__ */ V("<p class=\"ws-form-error\" role=\"alert\"> </p>"), m1 = /* @__PURE__ */ V("<section class=\"wp-content\" aria-label=\"团队讨论\"><div class=\"wp-list-head\"><h2>团队讨论</h2><span> </span></div> <!> <form class=\"wp-composer\"><label for=\"wp-message\">发送讨论消息</label><textarea id=\"wp-message\" rows=\"3\" maxlength=\"2000\" placeholder=\"写下消息…\"></textarea><!><div><span> </span><button type=\"submit\">发送消息</button></div></form></section>"), h1 = /* @__PURE__ */ V("<time> </time>"), g1 = /* @__PURE__ */ V("<li><span class=\"wp-notice-mark\" aria-hidden=\"true\">•</span><div><strong> </strong><p> </p></div><!></li>"), _1 = /* @__PURE__ */ V("<ul class=\"wp-notifications\"></ul>"), v1 = /* @__PURE__ */ V("<p class=\"wp-empty\">暂无团队动态</p>"), y1 = /* @__PURE__ */ V("<section class=\"wp-content\" aria-label=\"团队通知\"><div class=\"wp-list-head\"><h2>团队动态</h2><span>来自本地成员、消息与文件记录</span></div> <!></section>"), b1 = /* @__PURE__ */ V("<a>下载</a>"), x1 = /* @__PURE__ */ V("<li><span aria-hidden=\"true\">▤</span><div><strong> </strong><p> </p><p> </p></div><!></li>"), S1 = /* @__PURE__ */ V("<ul class=\"wp-files\"></ul>"), C1 = /* @__PURE__ */ V("<p class=\"wp-empty\">暂无匹配文件</p>"), w1 = /* @__PURE__ */ V("<section class=\"wp-content\" aria-label=\"团队文件\"><div class=\"wp-list-head\"><h2>共享文件</h2><span> </span></div> <!></section>"), T1 = /* @__PURE__ */ V("<div class=\"wp-people\"><nav class=\"wp-tabs\" aria-label=\"团队协同分区\"></nav> <!></div>");
function E1(e, t) {
	tt(t, !0);
	let n = zo(t, "messagesEnabled", 3, !0), r = [
		"讨论",
		"通知",
		"文件"
	], i = /* @__PURE__ */ N("讨论"), a = /* @__PURE__ */ N(""), o = /* @__PURE__ */ N(!1), s = /* @__PURE__ */ N(""), c = /* @__PURE__ */ M(() => t.query.trim().toLocaleLowerCase()), l = /* @__PURE__ */ M(() => t.messages.filter((e) => !z(c) || `${e.author} ${e.text}`.toLocaleLowerCase().includes(z(c)))), u = /* @__PURE__ */ M(() => t.people.filter((e) => !z(c) || `${e.title} ${e.detail}`.toLocaleLowerCase().includes(z(c)))), d = /* @__PURE__ */ M(() => t.files.filter((e) => !z(c) || `${e.title} ${e.detail} ${e.fileName ?? ""}`.toLocaleLowerCase().includes(z(c)))), f = new Intl.DateTimeFormat("zh-CN", {
		dateStyle: "medium",
		timeStyle: "short"
	}), p = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }), m = /^\d{4}-\d{2}-\d{2}$/;
	function h(e) {
		if (m.test(e)) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r);
		}
		let t = new Date(e);
		return Number.isNaN(t.getTime()) ? null : t;
	}
	function g(e) {
		let t = h(e);
		return t ? (m.test(e) ? p : f).format(t) : e;
	}
	function _(e) {
		let t = h(e.at);
		return {
			...e,
			labelTime: g(e.at),
			datetime: e.at,
			timestamp: t?.getTime() ?? 0
		};
	}
	let v = /* @__PURE__ */ M(() => [
		...t.people.map((e) => _({
			id: `person-${e.id}`,
			label: "成员记录",
			detail: `${e.title} · ${e.detail}`,
			at: e.date ?? ""
		})),
		...n() ? t.messages.map((e) => _({
			id: `message-${e.id}`,
			label: "讨论消息",
			detail: `${e.author}：${e.text}`,
			at: e.at
		})) : [],
		...t.files.map((e) => _({
			id: `file-${e.id}`,
			label: "文件归档",
			detail: e.title,
			at: e.date ?? ""
		}))
	].filter((e) => !z(c) || `${e.label} ${e.detail}`.toLocaleLowerCase().includes(z(c))).sort((e, t) => t.timestamp - e.timestamp));
	async function y(e) {
		e.preventDefault();
		let n = z(a).trim();
		if (n && !z(o)) {
			P(o, !0), P(s, "");
			try {
				await t.send(n), z(a).trim() === n && P(a, "");
			} catch (e) {
				P(s, _s(e), !0);
			} finally {
				P(o, !1);
			}
		}
	}
	function b(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
		return Math.abs(t) % 360;
	}
	var x = T1(), S = F(x);
	G(S, 20, () => r, (e) => e, (e, t) => {
		var n = l1();
		let r;
		var a = I(n, !0);
		R(() => {
			K(n, "aria-pressed", z(i) === t), r = to(n, 1, "", null, r, { active: z(i) === t }), U(a, t);
		}), B("click", n, () => P(i, t, !0)), H(e, n);
	}), A(S);
	var C = L(S, 2), w = (e) => {
		var n = m1(), r = F(n), i = I(L(F(r)));
		A(r);
		var c = L(r, 2), d = (e) => {
			var n = d1();
			G(n, 21, () => z(l), (e) => e.id, (e, n) => {
				var r = u1(), i = F(r);
				let a;
				var o = I(i, !0), s = L(i), c = F(s), l = F(c), u = I(l, !0), d = L(l), f = I(d, !0);
				A(c);
				var p = L(c), m = I(p, !0), h = L(p);
				let _;
				var v = I(h);
				A(s), A(r), R((e, t, r) => {
					a = ro(i, "", a, { "--wp-avatar-hue": e }), U(o, t), U(u, z(n).author), K(d, "datetime", z(n).at), U(f, r), U(m, z(n).text), K(h, "aria-pressed", !!z(n).liked), K(h, "aria-label", z(n).liked ? "取消点赞" : "点赞"), _ = to(h, 1, "", null, _, { liked: z(n).liked }), U(v, `♥ ${z(n).liked ? "已赞" : "点赞"}`);
				}, [
					() => b(z(n).author),
					() => z(n).author.slice(0, 1),
					() => g(z(n).at)
				]), B("click", h, () => t.toggleLike(z(n).id)), H(e, r);
			}), A(n), H(e, n);
		}, f = (e) => {
			H(e, f1());
		};
		W(c, (e) => {
			z(l).length ? e(d) : e(f, -1);
		});
		var p = L(c, 2), m = L(F(p));
		Fr(m);
		var h = L(m), _ = (e) => {
			var t = p1(), n = I(t, !0);
			R(() => U(n, z(s))), H(e, t);
		};
		W(h, (e) => {
			z(s) && e(_);
		});
		var v = L(h), x = F(v), S = I(x), C = L(x);
		A(v), A(p), A(n), R((e) => {
			U(i, `${z(u).length ?? ""} 位成员 · ${z(l).length ?? ""} 条消息`), U(S, `${z(a).length ?? ""}/2000`), C.disabled = e;
		}, [() => z(o) || !z(a).trim()]), aa("submit", p, y), ko(m, () => z(a), (e) => P(a, e)), H(e, n);
	}, T = (e) => {
		var t = y1(), n = L(F(t), 2), r = (e) => {
			var t = _1();
			G(t, 21, () => z(v), (e) => e.id, (e, t) => {
				var n = g1(), r = L(F(n)), i = F(r), a = I(i, !0), o = I(L(i), !0);
				A(r);
				var s = L(r), c = (e) => {
					var n = h1(), r = I(n, !0);
					R(() => {
						K(n, "datetime", z(t).datetime), U(r, z(t).labelTime);
					}), H(e, n);
				};
				W(s, (e) => {
					z(t).at && e(c);
				}), A(n), R(() => {
					U(a, z(t).label), U(o, z(t).detail);
				}), H(e, n);
			}), A(t), H(e, t);
		}, i = (e) => {
			H(e, v1());
		};
		W(n, (e) => {
			z(v).length ? e(r) : e(i, -1);
		}), A(t), H(e, t);
	}, ee = (e) => {
		var t = w1(), n = F(t), r = I(L(F(n)));
		A(n);
		var i = L(n, 2), a = (e) => {
			var t = S1();
			G(t, 21, () => z(d), (e) => e.id, (e, t) => {
				var n = x1(), r = L(F(n)), i = F(r), a = I(i, !0), o = L(i), s = I(o), c = I(L(o), !0);
				A(r);
				var l = L(r), u = (e) => {
					var n = b1();
					R((e) => {
						K(n, "href", e), K(n, "download", z(t).fileName || z(t).title);
					}, [() => gs.attachment(z(t).id)]), H(e, n);
				};
				W(l, (e) => {
					z(t).hasAttachment && e(u);
				}), A(n), R(() => {
					U(a, z(t).title), U(s, `${z(t).fileName ?? z(t).category ?? "工作区记录" ?? ""} · ${z(t).date ?? "未记录日期" ?? ""}`), U(c, z(t).detail);
				}), H(e, n);
			}), A(t), H(e, t);
		}, o = (e) => {
			H(e, C1());
		};
		W(i, (e) => {
			z(d).length ? e(a) : e(o, -1);
		}), A(t), R(() => U(r, `${z(d).length ?? ""} 份`)), H(e, t);
	};
	W(C, (e) => {
		z(i) === "讨论" ? e(w) : z(i) === "通知" ? e(T, 1) : e(ee, -1);
	}), A(x), H(e, x), nt();
}
oa(["click"]);
// src/WorkspaceSettings.svelte
var D1 = /* @__PURE__ */ V("<p class=\"ws-form-error\" role=\"alert\"> </p>"), O1 = /* @__PURE__ */ V("<p role=\"status\"> </p>"), k1 = /* @__PURE__ */ V("<div class=\"wp-settings\"><section class=\"wp-settings-group\" aria-labelledby=\"wp-general-title\"><header><h2 id=\"wp-general-title\">通用设置</h2><p>管理工作台显示和启动方式</p></header> <div class=\"wp-setting-row\"><span><strong>界面主题</strong><small>配色和明暗模式会保存在此浏览器</small></span><!></div> <label class=\"wp-setting-row\"><span><strong>工作台名称</strong><small>显示在个人工作台中</small></span><input aria-label=\"工作台名称\" maxlength=\"40\"/></label> <label class=\"wp-setting-row\"><span><strong>紧凑布局</strong><small>减少列表间距，一屏显示更多内容</small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong>启动时打开日历</strong><small>关闭时进入今日工作台</small></span><input type=\"checkbox\"/></label> <div class=\"wp-setting-row wp-static-row\"><span><strong>界面语言</strong></span><span class=\"wp-readonly\">简体中文</span></div></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-notification-title\"><header><h2 id=\"wp-notification-title\">通知设置</h2><p>仅影响本地工作台提醒，不会发送邮件或系统通知</p></header> <label class=\"wp-setting-row\"><span><strong>任务截止提醒</strong><small>在工作台显示到期任务</small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong>团队消息</strong><small>在团队协同的通知页显示讨论动态</small></span><input type=\"checkbox\"/></label> <label class=\"wp-setting-row\"><span><strong>邮件通知</strong><small>本地演示不发送邮件，此项仅保存偏好</small></span><input type=\"checkbox\"/></label></section> <section class=\"wp-settings-group\" aria-labelledby=\"wp-advanced-title\"><header><h2 id=\"wp-advanced-title\">高级设置</h2><p>管理此浏览器保存的外观偏好</p></header> <div class=\"wp-setting-row\"><span><strong>外观缓存</strong><small>重置配色和深色模式；不会删除工作记录</small></span><button type=\"button\" class=\"wp-secondary-action\">重置外观</button></div> <div class=\"wp-setting-row\"><span><strong>旧版工作台数据</strong><small>将此浏览器保留的旧记录导入当前账号</small></span><button type=\"button\" class=\"wp-secondary-action\">导入旧版数据</button></div> <div class=\"wp-setting-row\"><span><strong>当前账号</strong><small>退出后需要重新登录</small></span><button type=\"button\" class=\"wp-secondary-action\">退出登录</button></div></section> <section class=\"wp-settings-group wp-about\" aria-labelledby=\"wp-about-title\"><header><h2 id=\"wp-about-title\">关于工作台</h2><p>个人工作台 · 本地工作管理工具</p></header> <p>任务、项目、日程和业务记录按账号保存在服务端。主题配色与深浅模式只保存在此浏览器。</p></section> <!> <!> <footer class=\"wp-settings-footer\"><span aria-live=\"polite\"> </span><button type=\"button\">保存设置</button></footer></div>");
function A1(e, t) {
	tt(t, !0);
	let n = /* @__PURE__ */ N(fn(Ui(() => t.data.name))), r = /* @__PURE__ */ N(fn(Ui(() => t.data.compact))), i = fn(Ui(() => ({
		tasks: t.data.notifications?.tasks ?? !0,
		messages: t.data.notifications?.messages ?? !0,
		email: t.data.notifications?.email ?? !1
	}))), a = /* @__PURE__ */ N(fn(Ui(() => t.data.startInCalendar ?? !1))), o = /* @__PURE__ */ N(!1), s = /* @__PURE__ */ N(!1), c = /* @__PURE__ */ N(""), l = /* @__PURE__ */ N("");
	function u(e) {
		return JSON.stringify(e);
	}
	let d = /* @__PURE__ */ M(() => z(n).trim() || t.data.name), f = /* @__PURE__ */ M(() => ({
		name: z(d),
		compact: z(r),
		notifications: { ...i },
		startInCalendar: z(a)
	})), p = /* @__PURE__ */ N(fn(u(Ui(() => ({
		name: t.data.name,
		compact: t.data.compact,
		notifications: {
			tasks: t.data.notifications?.tasks ?? !0,
			messages: t.data.notifications?.messages ?? !0,
			email: t.data.notifications?.email ?? !1
		},
		startInCalendar: t.data.startInCalendar ?? !1
	}))))), m = /* @__PURE__ */ M(() => u(z(f)) === z(p) ? z(o) ? "saved" : "unchanged" : "dirty");
	async function h() {
		if (z(s) || z(m) !== "dirty") return;
		let e = {
			...z(f),
			notifications: { ...z(f).notifications }
		};
		P(s, !0), P(c, "");
		try {
			await t.save(e), P(p, u(e), !0), P(o, !0);
		} catch (e) {
			P(c, _s(e), !0);
		} finally {
			P(s, !1);
		}
	}
	async function g() {
		if (!z(s)) {
			P(s, !0), P(c, ""), P(l, "");
			try {
				let e = lm();
				if (!e) {
					P(l, "此浏览器没有旧版工作台数据。");
					return;
				}
				let n = await gs.me(), r = `${e.tasks.length} 项任务、${e.projects.length} 个项目、${e.schedule.length} 项日程、${e.files.length + e.reviews.length + e.notes.length + e.people.length} 条记录、${e.messages?.length ?? 0} 条讨论及工作台设置`;
				window.confirm(`导入到 ${n.email}？\n导入范围：${r}。原浏览器数据不会删除。`) && await t.importWorkspace(e);
			} catch (e) {
				P(c, _s(e), !0);
			} finally {
				P(s, !1);
			}
		}
	}
	async function _() {
		if (!z(s)) {
			P(s, !0), P(c, "");
			try {
				await gs.logout(), location.replace("/login");
			} catch (e) {
				P(c, _s(e), !0);
			} finally {
				P(s, !1);
			}
		}
	}
	function v() {
		try {
			localStorage.removeItem("portico.ssr-svelte.appearance"), window.dispatchEvent(new StorageEvent("storage", { key: "portico.ssr-svelte.appearance" }));
		} catch (e) {
			P(c, _s(e), !0);
		}
	}
	var y = k1(), b = F(y), x = L(F(b), 2);
	ip(L(F(x)), {}), A(x);
	var S = L(x, 2), C = L(F(S));
	xo(C), A(S);
	var w = L(S, 2), T = L(F(w));
	xo(T), A(w);
	var ee = L(w, 2), te = L(F(ee));
	xo(te), A(ee), j(2), A(b);
	var ne = L(b, 2), re = L(F(ne), 2), ie = L(F(re));
	xo(ie), A(re);
	var ae = L(re, 2), E = L(F(ae));
	xo(E), A(ae);
	var oe = L(ae, 2), se = L(F(oe));
	xo(se), A(oe), A(ne);
	var ce = L(ne, 2), D = L(F(ce), 2), le = L(F(D));
	A(D);
	var ue = L(D, 2), de = L(F(ue));
	A(ue);
	var fe = L(ue, 2), pe = L(F(fe));
	A(fe), A(ce);
	var me = L(ce, 4), he = (e) => {
		var t = D1(), n = I(t, !0);
		R(() => U(n, z(c))), H(e, t);
	};
	W(me, (e) => {
		z(c) && e(he);
	});
	var ge = L(me, 2), O = (e) => {
		var t = O1(), n = I(t, !0);
		R(() => U(n, z(l))), H(e, t);
	};
	W(ge, (e) => {
		z(l) && e(O);
	});
	var _e = L(ge, 2), ve = F(_e), ye = I(ve, !0), k = L(ve);
	A(_e), A(y), R(() => {
		de.disabled = z(s), pe.disabled = z(s), U(ye, z(m) === "saved" ? "设置已保存" : z(m) === "dirty" ? "有未保存的更改" : "设置未更改"), k.disabled = z(s) || z(m) !== "dirty";
	}), ko(C, () => z(n), (e) => P(n, e)), Ao(T, () => z(r), (e) => P(r, e)), Ao(te, () => z(a), (e) => P(a, e)), Ao(ie, () => i.tasks, (e) => i.tasks = e), Ao(E, () => i.messages, (e) => i.messages = e), Ao(se, () => i.email, (e) => i.email = e), B("click", le, v), B("click", de, g), B("click", pe, _), B("click", k, h), H(e, y), nt();
}
oa(["click"]);
// src/PersonalWorkbench.svelte
var j1 = /* @__PURE__ */ V("<a><!><span> </span></a>"), M1 = /* @__PURE__ */ V("<button type=\"button\" class=\"pw-search-clear\">清除</button>"), N1 = /* @__PURE__ */ V("<!>新建任务", 1), P1 = /* @__PURE__ */ V("<div class=\"pw-search\"><!><input type=\"search\" aria-label=\"搜索工作台\" placeholder=\"搜索工作台…\"/><!></div> <!> <!>", 1), F1 = /* @__PURE__ */ V("<li><button><strong> </strong><small> </small></button></li>"), I1 = /* @__PURE__ */ V("<li class=\"pw-empty\">没有找到匹配项目。</li>"), L1 = /* @__PURE__ */ V("<section class=\"pw-card pw-search-results\" aria-label=\"搜索结果\"><ul class=\"pw-records\"></ul></section>"), R1 = /* @__PURE__ */ V("<p class=\"pw-muted\" role=\"status\">工作台加载中…</p>"), z1 = /* @__PURE__ */ V("<h1 class=\"sr-only\" tabindex=\"-1\">任务看板</h1>"), B1 = /* @__PURE__ */ V("<p class=\"pw-muted\" role=\"status\"> </p>"), V1 = /* @__PURE__ */ V("<sup> </sup>"), H1 = /* @__PURE__ */ V("<button type=\"button\"> </button>"), U1 = /* @__PURE__ */ V("<p>暂无到期任务</p>"), W1 = /* @__PURE__ */ V("<label class=\"tl-search\"><!><input type=\"search\"/></label> <button type=\"button\" class=\"tl-bell\" popovertarget=\"ws-reminders\"><!><!></button> <div id=\"ws-reminders\" popover=\"\" class=\"tl-popover\"><h2>截止提醒</h2> <!></div> <button type=\"button\" class=\"tl-profile\" aria-label=\"外观设置\" popovertarget=\"ws-appearance\"><!></button> <div id=\"ws-appearance\" popover=\"\" class=\"tl-popover\"><!></div>", 1), G1 = /* @__PURE__ */ V("<button class=\"ws-add\" type=\"button\"><!> </button>"), K1 = /* @__PURE__ */ V("<section class=\"ws-panel\" aria-labelledby=\"pw-workspace-title\"><header class=\"ws-heading\"><div><h1 id=\"pw-workspace-title\" tabindex=\"-1\"> </h1><p> </p></div> <div class=\"ws-heading-actions\"><!> <!></div></header> <!></section>"), q1 = /* @__PURE__ */ V("<label>日期<input name=\"date\" type=\"date\" required=\"\"/></label> <label>开始时间<input name=\"time\" type=\"time\" required=\"\"/></label> <label>结束时间<input name=\"endTime\" type=\"time\"/></label> <label>地点<input name=\"location\" maxlength=\"80\"/></label> <label>日程范围<select name=\"scope\"><option>我的日程</option><option>团队日程</option><option>共享日程</option></select></label>", 1), J1 = /* @__PURE__ */ V("<label>截止日期<input name=\"date\" type=\"date\"/></label>"), Y1 = /* @__PURE__ */ V("<option> </option>"), X1 = /* @__PURE__ */ V("<label>类型<select name=\"category\"></select></label> <label>本地附件（最多 512 KB）<input name=\"file\" type=\"file\"/></label>", 1), Z1 = /* @__PURE__ */ V("<label>复盘类型<select name=\"category\"><option>项目复盘</option><option>团队复盘</option><option>个人复盘</option></select></label> <label class=\"pw-check\"><input type=\"checkbox\" name=\"completed\"/>已完成</label>", 1), Q1 = /* @__PURE__ */ V("<label class=\"pw-check\"><input type=\"checkbox\" name=\"shared\"/>团队共享</label>"), $1 = /* @__PURE__ */ V("<label> <textarea name=\"detail\" maxlength=\"500\" rows=\"3\"></textarea></label> <!> <!>", 1), e0 = /* @__PURE__ */ V("<p class=\"ws-form-error\" role=\"alert\"> </p>"), t0 = /* @__PURE__ */ V("<form class=\"pw-form\"><h2 id=\"pw-dialog-title\"> </h2> <label> <input name=\"title\" maxlength=\"80\" pattern=\".*\\S.*\"/></label> <!> <!> <div class=\"pw-actions\"><!><!></div></form>"), n0 = /* @__PURE__ */ V("<!> <div><aside class=\"pw-sidebar\"><a class=\"pw-brand\" href=\"#today\"><!>个人工作台</a> <button class=\"pw-menu\" type=\"button\" aria-label=\"工作台菜单\" aria-haspopup=\"dialog\" aria-controls=\"pw-menu-drawer\"><!> 菜单</button> <nav class=\"pw-nav pw-nav-desktop\" aria-label=\"工作台菜单\"><!></nav> <svg class=\"tl-rail-art\" viewBox=\"0 0 176 265\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z\" fill=\"currentColor\" opacity=\".07\"></path><path d=\"M0 144c54 8 83 37 176 12v109H0Z\" fill=\"currentColor\" opacity=\".11\"></path><path d=\"M0 207c64-33 110-42 176-20v78H0Z\" fill=\"var(--tl-wash)\" opacity=\".78\"></path><g fill=\"currentColor\" opacity=\".36\"><path d=\"M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z\"></path><path d=\"M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z\"></path></g><path d=\"M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z\" fill=\"currentColor\" opacity=\".58\"></path></svg></aside> <main class=\"pw-main\"><!> <!> <!></main></div> <dialog class=\"pw-menu-drawer\" id=\"pw-menu-drawer\" aria-labelledby=\"pw-menu-title\"><div class=\"pw-card-head\"><h2 id=\"pw-menu-title\">工作台菜单</h2><button type=\"button\">关闭</button></div> <nav class=\"pw-nav\" aria-label=\"工作台菜单\"><!></nav></dialog> <dialog class=\"pw-task-drawer\" aria-labelledby=\"pw-task-drawer-title\"><!></dialog> <dialog class=\"pw-dialog\" aria-labelledby=\"pw-dialog-title\"><!></dialog>", 1);
function r0(e, t) {
	tt(t, !0);
	let n = (e) => {
		var t = ya();
		G(wn(t), 17, () => a, (e) => e.id, (e, t) => {
			var n = j1(), r = F(n);
			Qa(r, () => z(t).icon, (e, t) => {
				t(e, {
					size: 18,
					"aria-hidden": "true"
				});
			});
			var i = I(L(r), !0);
			A(n), R(() => {
				K(n, "href", "#" + z(t).id), K(n, "aria-current", z(_) === z(t).id ? "location" : void 0), U(i, z(t).name);
			}), B("click", n, (e) => Te(e, z(t).id)), H(e, n);
		}), H(e, t);
	}, r = (e, t = f) => {
		var n = P1(), r = wn(n), i = F(r);
		uc(i, {
			size: 17,
			"aria-hidden": "true"
		});
		var a = L(i);
		xo(a);
		var o = L(a), s = (e) => {
			var t = M1();
			B("click", t, () => {
				P(re, ""), document.querySelector(".pw-board-actions input")?.focus();
			}), H(e, t);
		};
		W(o, (e) => {
			z(re) && e(s);
		}), A(r);
		var c = L(r, 2);
		ip(c, {});
		var l = L(c, 2), u = (e) => {
			ep(e, {
				onclick: () => Ee("tasks"),
				children: (e, t) => {
					var n = N1();
					gc(wn(n), {
						size: 16,
						"aria-hidden": "true"
					}), j(), H(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		W(l, (e) => {
			t() && e(u);
		}), ko(a, () => z(re), (e) => P(re, e)), H(e, n);
	}, i = (e) => {
		var t = L1(), n = F(t);
		G(n, 21, () => z(ae), (e) => e.panel + e.id, (e, t) => {
			var n = F1(), r = F(n), i = F(r), o = I(i, !0), s = I(L(i));
			A(r), A(n), R((e) => {
				U(o, z(t).label), U(s, `${e ?? ""} · ${z(t).detail ?? ""}`);
			}, [() => a.find((e) => e.id === z(t).panel)?.name]), B("click", r, () => we(z(t).panel, { itemId: z(t).id })), H(e, n);
		}, (e) => {
			H(e, I1());
		}), A(n), A(t), H(e, t);
	}, a = [
		{
			id: "today",
			name: "今日工作台",
			icon: Ps
		},
		{
			id: "tasks",
			name: "任务清单",
			icon: Ls
		},
		{
			id: "board",
			name: "任务看板",
			icon: Bs
		},
		{
			id: "calendar",
			name: "日历视图",
			icon: Ys
		},
		{
			id: "projects",
			name: "项目看板",
			icon: Us
		},
		{
			id: "files",
			name: "资料归档",
			icon: Ks
		},
		{
			id: "schedule",
			name: "日程安排",
			icon: Ys
		},
		{
			id: "reviews",
			name: "复盘中心",
			icon: Qs
		},
		{
			id: "notes",
			name: "工作纪要",
			icon: tc
		},
		{
			id: "people",
			name: "团队协同",
			icon: ic
		},
		{
			id: "settings",
			name: "系统设置",
			icon: sc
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
		return a.find((t) => "#" + t.id === e)?.id ?? (e === "#mine" ? "tasks" : !e && z(g).startInCalendar ? "calendar" : "today");
	}
	let u = "#tasks?status=pending";
	function d() {
		let e = new URLSearchParams(location.hash.split("?")[1]).get("scope");
		return e === "due" || e === "urgent" || e === "done" ? e : "";
	}
	let p = /* @__PURE__ */ N(fn(sm())), m = /* @__PURE__ */ N(480), h = /* @__PURE__ */ N(fn(d())), g = /* @__PURE__ */ N(fn({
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
	})), _ = /* @__PURE__ */ N(fn(l())), v = /* @__PURE__ */ N(fn(new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "")), y = /* @__PURE__ */ N(void 0), b = /* @__PURE__ */ N(fn(location.hash === u ? "pending" : "")), x = /* @__PURE__ */ N(fn(location.hash === "#board?view=status" ? "status" : "matrix")), S = /* @__PURE__ */ M(() => a.find((e) => e.id === z(_))), C = /* @__PURE__ */ M(() => z(_) in c ? z(_) : null), w = /* @__PURE__ */ M(() => z(_) === "today" || z(_) === "board" || z(_) === "tasks" ? "tasks" : z(_) === "calendar" ? "schedule" : z(_) in o ? z(_) : null), T = /* @__PURE__ */ N(void 0), ee, te, ne = /* @__PURE__ */ N(!1), re = /* @__PURE__ */ N(""), ie = /* @__PURE__ */ M(() => z(re).trim().toLowerCase()), ae = /* @__PURE__ */ M(() => z(ie) ? [
		...z(g).tasks.map((e) => ({
			panel: "tasks",
			id: e.id,
			label: e.title,
			detail: e.status
		})),
		...z(g).projects.map((e) => ({
			panel: "projects",
			id: e.id,
			label: e.name,
			detail: e.detail
		})),
		...z(g).schedule.map((e) => ({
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
		].flatMap((e) => z(g)[e].map((t) => ({
			panel: e,
			id: t.id,
			label: t.title,
			detail: t.detail
		})))
	].filter((e) => (e.label + " " + e.detail).toLowerCase().includes(z(ie))) : []), E, oe, se, ce = /* @__PURE__ */ N(void 0), D = /* @__PURE__ */ N(void 0), le = /* @__PURE__ */ N(0), ue = /* @__PURE__ */ N("projects"), de = /* @__PURE__ */ N(0), fe = /* @__PURE__ */ N(void 0), pe = /* @__PURE__ */ N(""), me = /* @__PURE__ */ N(!1), he = /* @__PURE__ */ N(void 0), ge = /* @__PURE__ */ M(() => z(g).notifications?.tasks === !1 ? [] : z(g).tasks.filter((e) => e.status !== "已完成" && e.dueDate && e.dueDate <= z(p))), O = /* @__PURE__ */ N(""), _e = /* @__PURE__ */ N(!0), ve = /* @__PURE__ */ N(0);
	function ye(e) {
		P(g, e.workspace, !0), P(p, e.today, !0), P(m, e.utcOffsetMinutes, !0), cn(ve);
	}
	async function k() {
		P(_e, !0);
		try {
			return ye(await gs.workspace()), !0;
		} catch (e) {
			return P(O, _s(e), !0), e?.status === 401 && (location.href = "/login"), !1;
		} finally {
			P(_e, !1);
		}
	}
	k().then((e) => {
		e && !location.hash && P(_, l(), !0);
	});
	function be() {
		return new Date(Date.now() + z(m) * 6e4).toISOString().slice(0, 10);
	}
	fr(() => {
		let e = window.setInterval(xe, 6e4);
		return () => window.clearInterval(e);
	});
	function xe() {
		P(p, be(), !0);
	}
	function Se() {
		ee.open && !te.getClientRects().length && (ee.close(), z(T)?.focus());
	}
	function Ce() {
		P(_, l(), !0), P(b, location.hash === u ? "pending" : "", !0), P(h, d(), !0), P(v, z(_) === "tasks" ? new URLSearchParams(location.hash.split("?")[1]).get("project") ?? "" : "", !0), P(x, location.hash === "#board?view=status" ? "status" : "matrix", !0), ee.open && ee.close(), P(re, ""), P(O, "");
	}
	async function we(e, { create: t = !1, itemId: n, pending: r = !1, scope: i = "" } = {}) {
		let a = r ? u : i ? `#${e}?scope=${i}` : "#" + e;
		a !== location.hash && (e !== "today" || location.hash || z(g).startInCalendar) && history.pushState(null, "", a), Ce(), await Ri(), n && z(y) && e === "tasks" ? await z(y).reveal(n) : (((n ? document.getElementById(`pw-item-${n}`) : null) ?? z(T))?.focus(), t && z(w) && await Ee(z(w)));
	}
	function Te(e, t) {
		e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), we(t));
	}
	async function Ee(e, t, n, r, i) {
		if (e === "tasks") {
			se = document.activeElement instanceof HTMLElement ? document.activeElement : void 0, P(ce, t, !0), P(D, n, !0), cn(le), await Ri(), oe.showModal(), oe.querySelector("input[name=title]")?.focus();
			return;
		}
		P(ue, e, !0), P(fe, r, !0), P(pe, ""), cn(de), await Ri();
		let a = E.querySelector("input[name=date]");
		a && (a.value = i ?? (e === "schedule" ? z(p) : "")), E.showModal();
	}
	async function De(e) {
		if (e.preventDefault(), z(me)) return;
		let t = e.currentTarget, n = new FormData(t), r = (e) => String(n.get(e) ?? "").trim(), i = z(ue), a = z(fe), o = n.get("file"), s = r("title") || (i === "files" && o instanceof File ? o.name : ""), c = r("detail");
		if (!s) P(pe, "请输入名称或选择文件。");
		else {
			P(me, !0), P(pe, "");
			try {
				if (i === "projects") {
					let e = await gs.createProject({
						name: s,
						detail: c,
						dueDate: r("date") || void 0
					});
					z(g).projects = [...z(g).projects, e];
				} else if (i === "schedule") {
					let e = r("time"), t = r("endTime");
					if (t && t <= e) {
						P(pe, "结束时间必须晚于开始时间。");
						return;
					}
					let n = r("scope"), i = await gs.createAppointment({
						date: r("date"),
						time: e,
						endTime: t || void 0,
						title: s,
						location: r("location") || void 0,
						scope: n === "team" || n === "shared" ? n : "mine"
					});
					z(g).schedule = [...z(g).schedule, i].sort((e, t) => e.date.localeCompare(t.date) || e.time.localeCompare(t.time));
				} else {
					let e;
					if (o instanceof File && o.name) {
						if (o.size > 524288) {
							P(pe, "附件不能超过 512 KB。");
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
						date: a?.date ?? z(p)
					};
					i === "notes" && (t.shared = n.has("shared")), i === "reviews" && (t.completed = n.has("completed"), t.category = r("category")), i === "files" && (t.category = r("category"), e !== void 0 && (t.attachmentBase64 = e, t.fileName = o instanceof File ? o.name : void 0));
					let l = a ? await gs.updateEntry(a.id, t) : await gs.createEntry(t);
					z(g)[i] = a ? z(g)[i].map((e) => e.id === a.id ? l : e) : [...z(g)[i], l];
				}
				E.close(), P(O, "已保存：" + s);
			} catch (e) {
				P(pe, _s(e), !0);
			} finally {
				P(me, !1);
			}
		}
	}
	async function Oe(e, t) {
		if (window.confirm(`删除「${t.title}」？此操作无法撤销。`)) try {
			await gs.deleteEntry(t.id), z(g)[e] = z(g)[e].filter((e) => e.id !== t.id), P(O, "已移除：" + t.title);
		} catch (e) {
			P(O, _s(e), !0);
		}
	}
	async function ke(e) {
		let t = await gs.message(e);
		z(g).messages = [...z(g).messages ?? [], t];
	}
	async function Ae(e) {
		let t = z(g).messages?.find((t) => t.id === e);
		if (t) try {
			let n = await gs.like(e, !t.liked);
			z(g).messages = z(g).messages?.map((t) => t.id === e ? n : t);
		} catch (e) {
			P(O, _s(e), !0);
		}
	}
	async function je(e) {
		Object.assign(z(g), await gs.saveSettings(e));
	}
	async function Me(e) {
		ye(await gs.importWorkspace(e)), P(O, "旧版数据已导入，浏览器原数据仍保留。");
	}
	async function Ne(e, t) {
		try {
			let n = await gs.updateEntry(t.id, { completed: t.completed });
			z(g)[e] = z(g)[e].map((e) => e.id === n.id ? n : e);
		} catch (e) {
			P(O, _s(e), !0);
		}
	}
	async function Pe(e) {
		let t = z(D)?.id, n = t ? await gs.updateTask(t, {
			...e,
			dueDate: e.dueDate ?? null,
			dueTime: e.dueTime ?? null,
			description: e.description ?? "",
			tags: e.tags ?? [],
			subtasks: e.subtasks ?? []
		}) : await gs.createTask({
			...e,
			status: z(ce)?.status
		});
		z(g).tasks = t ? z(g).tasks.map((e) => e.id === t ? n : e) : [...z(g).tasks, n], oe.close(), P(O, "已保存：" + e.title);
	}
	async function Fe(e, t) {
		if (!z(g).tasks.find((t) => t.id === e)) return;
		let n = { ...t };
		Object.hasOwn(t, "dueDate") && (n.dueDate = t.dueDate ?? null), Object.hasOwn(t, "dueTime") && (n.dueTime = t.dueTime ?? null);
		try {
			let t = await gs.updateTask(e, n);
			z(g).tasks = z(g).tasks.map((n) => n.id === e ? t : n);
		} catch (e) {
			P(O, _s(e), !0);
		}
	}
	async function Ie(e, t) {
		let n = z(g).tasks.find((t) => t.id === e);
		if (n && n.status !== t) try {
			let n = await gs.updateTask(e, { status: t });
			z(g).tasks = z(g).tasks.map((t) => t.id === e ? n : t);
		} catch (e) {
			P(O, _s(e), !0);
		}
	}
	async function Le(e, t) {
		try {
			let n = await gs.batchStatus(e, t);
			z(g).tasks = z(g).tasks.map((e) => n.find((t) => t.id === e.id) ?? e);
		} catch (e) {
			throw P(O, _s(e), !0), e;
		}
	}
	async function Re() {
		await k() && P(O, "工作台数据已刷新");
	}
	var ze = n0();
	aa("popstate", hn, Ce), aa("hashchange", hn, Ce), aa("focus", hn, xe), aa("resize", hn, Se);
	var Be = wn(ze), Ve = (e) => {
		H(e, R1());
	};
	W(Be, (e) => {
		z(_e) && e(Ve);
	});
	var He = L(Be, 2);
	let Ue;
	var We = F(He), Ge = F(We);
	xm(F(Ge), {}), j(), A(Ge);
	var Ke = L(Ge, 2);
	pc(F(Ke), {
		size: 20,
		"aria-hidden": "true"
	}), j(), A(Ke), Po(Ke, (e) => te = e, () => te);
	var qe = L(Ke, 2);
	n(F(qe)), A(qe), j(2), A(We);
	var Je = L(We, 2), Ye = F(Je), Xe = (e) => {
		var t = z1();
		Po(t, (e) => P(T, e), () => z(T)), H(e, t);
	};
	W(Ye, (e) => {
		z(_) === "board" && e(Xe);
	});
	var Ze = L(Ye, 2), Qe = (e) => {
		var t = B1(), n = I(t, !0);
		R(() => U(n, z(O))), H(e, t);
	};
	W(Ze, (e) => {
		z(O) && e(Qe);
	});
	var $e = L(Ze, 2), et = (e) => {
		{
			let t = /* @__PURE__ */ M(() => z(g).notifications?.tasks);
			Po(Mg(e, {
				get tasks() {
					return z(g).tasks;
				},
				get projects() {
					return z(g).projects;
				},
				get today() {
					return z(p);
				},
				get owner() {
					return z(g).name;
				},
				get remindersEnabled() {
					return z(t);
				},
				setStatus: Ie,
				batchStatus: Le,
				createTask: (e, t) => {
					e.focus({ preventScroll: !0 }), Ee("tasks", t);
				},
				editTask: (e, t) => {
					t.focus({ preventScroll: !0 }), Ee("tasks", void 0, e);
				},
				get heading() {
					return z(T);
				},
				set heading(e) {
					P(T, e, !0);
				},
				get project() {
					return z(v);
				},
				set project(e) {
					P(v, e, !0);
				},
				get filter() {
					return z(b);
				},
				set filter(e) {
					P(b, e, !0);
				},
				get scope() {
					return z(h);
				},
				set scope(e) {
					P(h, e, !0);
				}
			}), (e) => P(y, e, !0), () => z(y));
		}
	}, rt = (e) => {
		{
			let t = /* @__PURE__ */ M(() => z(ie) ? i : void 0);
			eg(e, {
				get tasks() {
					return z(g).tasks;
				},
				get projects() {
					return z(g).projects;
				},
				get today() {
					return z(p);
				},
				get initialView() {
					return z(x);
				},
				update: Fe,
				get toolbar() {
					return r;
				},
				get searchResults() {
					return z(t);
				},
				createTask: (e, t, n) => {
					t.focus({ preventScroll: !0 }), Ee("tasks", {
						...e,
						status: n
					});
				}
			});
		}
	}, it = (e) => {
		qm(e, {
			get data() {
				return z(g);
			},
			get today() {
				return z(p);
			},
			open: we,
			refresh: Re,
			createTask: (e, t) => {
				e.focus({ preventScroll: !0 }), Ee("tasks", t);
			},
			editTask: (e, t) => {
				t.focus({ preventScroll: !0 }), Ee("tasks", void 0, e);
			},
			setStatus: Ie,
			get heading() {
				return z(T);
			},
			set heading(e) {
				P(T, e, !0);
			}
		});
	}, at = (e) => {
		var t = K1(), n = F(t), r = F(n), i = F(r), a = I(i, !0);
		Po(i, (e) => P(T, e), () => z(T));
		var s = I(L(i), !0);
		A(r);
		var l = L(r, 2), u = F(l), d = (e) => {
			var t = W1(), n = wn(t), r = F(n);
			uc(r, {
				size: 20,
				"aria-hidden": "true"
			});
			var i = L(r);
			xo(i), A(n);
			var a = L(n, 2), o = F(a);
			js(o, {
				size: 23,
				"aria-hidden": "true"
			});
			var s = L(o), c = (e) => {
				var t = V1(), n = I(t, !0);
				R(() => U(n, z(ge).length)), H(e, t);
			};
			W(s, (e) => {
				z(ge).length && e(c);
			}), A(a);
			var l = L(a, 2);
			G(L(F(l), 2), 17, () => z(ge), (e) => e.id, (e, t) => {
				var n = H1(), r = I(n, !0);
				R(() => U(r, z(t).title)), B("click", n, () => {
					z(he)?.hidePopover(), we("tasks", { itemId: z(t).id });
				}), H(e, n);
			}, (e) => {
				H(e, U1());
			}), A(l), Po(l, (e) => P(he, e), () => z(he));
			var u = L(l, 2);
			xm(F(u), {}), A(u);
			var d = L(u, 2);
			ip(F(d), {}), A(d), R(() => {
				K(i, "aria-label", "搜索" + z(S).name), K(i, "placeholder", "搜索" + z(S).name + "…"), K(a, "aria-label", `截止提醒 ${z(ge).length} 项`);
			}), ko(i, () => z(re), (e) => P(re, e)), H(e, t);
		};
		W(u, (e) => {
			z(C) !== "settings" && e(d);
		});
		var f = L(u, 2), m = (e) => {
			var t = G1(), n = F(t);
			gc(n, {
				size: 18,
				"aria-hidden": "true"
			});
			var r = L(n, 1, !0);
			A(t), R(() => U(r, o[z(w)])), B("click", t, () => z(w) && Ee(z(w))), H(e, t);
		};
		W(f, (e) => {
			z(w) && z(C) !== "projects" && z(C) !== "calendar" && e(m);
		}), A(l), A(n);
		var h = L(n, 2), v = (e) => {
			{
				let t = /* @__PURE__ */ M(() => z(_) === "calendar");
				C_(e, {
					get appointments() {
						return z(g).schedule;
					},
					get today() {
						return z(p);
					},
					get calendar() {
						return z(t);
					},
					get query() {
						return z(re);
					},
					create: (e) => Ee("schedule", void 0, void 0, void 0, e)
				});
			}
		}, y = (e) => {
			R_(e, {
				get projects() {
					return z(g).projects;
				},
				get tasks() {
					return z(g).tasks;
				},
				get today() {
					return z(p);
				},
				get query() {
					return z(re);
				},
				create: () => Ee("projects")
			});
		}, b = (e) => {
			let t = /* @__PURE__ */ M(() => z(_));
			var n = ya();
			ka(wn(n), () => z(t), (e) => {
				c1(e, {
					get kind() {
						return z(t);
					},
					get entries() {
						return z(g)[z(t)];
					},
					get query() {
						return z(re);
					},
					get today() {
						return z(p);
					},
					create: () => Ee(z(t)),
					edit: (e) => Ee(z(t), void 0, void 0, e),
					remove: (e) => Oe(z(t), e),
					update: (e) => Ne(z(t), e)
				});
			}), H(e, n);
		}, x = (e) => {
			{
				let t = /* @__PURE__ */ M(() => z(g).messages ?? []), n = /* @__PURE__ */ M(() => z(g).notifications?.messages);
				E1(e, {
					get people() {
						return z(g).people;
					},
					get files() {
						return z(g).files;
					},
					get messages() {
						return z(t);
					},
					get owner() {
						return z(g).name;
					},
					get query() {
						return z(re);
					},
					send: ke,
					toggleLike: Ae,
					get messagesEnabled() {
						return z(n);
					}
				});
			}
		}, ee = (e) => {
			var t = ya(), n = wn(t), r = (e) => {
				var t = ya();
				ka(wn(t), () => z(ve), (e) => {
					A1(e, {
						get data() {
							return z(g);
						},
						save: je,
						importWorkspace: Me
					});
				}), H(e, t);
			};
			W(n, (e) => {
				z(_e) || e(r);
			}), H(e, t);
		};
		W(h, (e) => {
			z(_) === "calendar" || z(_) === "schedule" ? e(v) : z(_) === "projects" ? e(y, 1) : z(_) === "files" || z(_) === "reviews" || z(_) === "notes" ? e(b, 2) : z(_) === "people" ? e(x, 3) : z(_) === "settings" && e(ee, 4);
		}), A(t), R(() => {
			U(a, z(S).name), U(s, c[z(C)]);
		}), H(e, t);
	};
	W($e, (e) => {
		z(_) === "tasks" ? e(et) : z(_) === "board" ? e(rt, 1) : z(_) === "today" ? e(it, 2) : z(C) && e(at, 3);
	}), A(Je), A(He);
	var ot = L(He, 2), st = F(ot), ct = L(F(st));
	A(st);
	var lt = L(st, 2);
	n(F(lt)), A(lt), A(ot), Po(ot, (e) => ee = e, () => ee);
	var ut = L(ot, 2);
	ka(F(ut), () => z(le), (e) => {
		Zg(e, {
			get projects() {
				return z(g).projects;
			},
			get defaults() {
				return z(ce);
			},
			get existing() {
				return z(D);
			},
			close: () => oe.close(),
			save: Pe
		});
	}), A(ut), Po(ut, (e) => oe = e, () => oe);
	var dt = L(ut, 2);
	ka(F(dt), () => z(de), (e) => {
		var t = t0(), n = F(t), r = I(n, !0), i = L(n, 2), a = F(i, !0), c = L(a);
		xo(c), A(i);
		var l = L(i, 2), u = (e) => {
			var t = q1(), n = L(wn(t), 8), r = L(F(n)), i = F(r);
			i.value = i.__value = "mine";
			var a = L(i);
			a.value = a.__value = "team";
			var o = L(a);
			o.value = o.__value = "shared", A(r), A(n), H(e, t);
		}, d = (e) => {
			var t = $1(), n = wn(t), r = F(n, !0), i = L(r);
			Fr(i), A(n);
			var a = L(n, 2), o = (e) => {
				H(e, J1());
			};
			W(a, (e) => {
				z(ue) === "projects" && e(o);
			});
			var c = L(a, 2), l = (e) => {
				var t = X1(), n = wn(t), r = L(F(n));
				G(r, 20, () => [
					"文档",
					"图片",
					"代码",
					"其他"
				], (e) => e, (e, t) => {
					var n = Y1(), r = I(n, !0), i = {};
					R(() => {
						U(r, t), i !== (i = t) && (n.__value = i);
					}), H(e, n);
				}), A(r);
				var i;
				co(r), A(n), j(2), R(() => {
					i !== (i = z(fe)?.category ?? "文档") && (r.value = (r.__value = i) ?? "", so(r, i));
				}), H(e, t);
			}, u = (e) => {
				var t = Z1(), n = wn(t), r = L(F(n)), i;
				co(r), A(n);
				var a = L(n, 2), o = F(a);
				xo(o), j(), A(a), R(() => {
					i !== (i = z(fe)?.category ?? "项目复盘") && (r.value = (r.__value = i) ?? "", so(r, i)), Co(o, z(fe)?.completed);
				}), H(e, t);
			}, d = (e) => {
				var t = Q1(), n = F(t);
				xo(n), j(), A(t), R(() => Co(n, z(fe)?.shared)), H(e, t);
			};
			W(c, (e) => {
				z(ue) === "files" ? e(l) : z(ue) === "reviews" ? e(u, 1) : z(ue) === "notes" && e(d, 2);
			}), R(() => {
				U(r, z(ue) === "projects" ? "项目说明" : s[z(ue)]), So(i, z(fe)?.detail ?? "");
			}), H(e, t);
		};
		W(l, (e) => {
			z(ue) === "schedule" ? e(u) : e(d, -1);
		});
		var f = L(l, 2), p = (e) => {
			var t = e0(), n = I(t, !0);
			R(() => U(n, z(pe))), H(e, t);
		};
		W(f, (e) => {
			z(pe) && e(p);
		});
		var m = L(f, 2), h = F(m);
		ep(h, {
			variant: "outline",
			get disabled() {
				return z(me);
			},
			onclick: () => E.close(),
			children: (e, t) => {
				j(), H(e, va("取消"));
			},
			$$slots: { default: !0 }
		}), ep(L(h), {
			type: "submit",
			get disabled() {
				return z(me);
			},
			children: (e, t) => {
				j(), H(e, va("保存"));
			},
			$$slots: { default: !0 }
		}), A(m), A(t), R(() => {
			U(r, z(fe) ? "编辑记录" : o[z(ue)]), U(a, z(ue) === "people" ? "姓名" : "名称"), So(c, z(fe)?.title ?? ""), c.required = z(ue) !== "files";
		}), aa("submit", t, De), H(e, t);
	}), A(dt), Po(dt, (e) => E = e, () => E), R(() => {
		Ue = to(He, 1, "pw-shell list-shell", null, Ue, {
			compact: z(g).compact,
			"board-shell": z(_) === "board",
			"today-shell": z(_) === "today",
			"workspace-shell": z(C) !== null
		}), K(Ke, "aria-expanded", z(ne));
	}), B("click", Ge, (e) => Te(e, "today")), B("click", Ke, () => {
		ee.showModal(), P(ne, !0);
	}), aa("close", ot, () => P(ne, !1)), B("click", ct, () => ee.close()), aa("close", ut, () => se?.focus({ preventScroll: !0 })), aa("cancel", dt, (e) => {
		z(me) && e.preventDefault();
	}), H(e, ze), nt();
}
oa(["click"]);
// src/main.ts
var i0 = document.querySelector("#personal-workbench"), a0, o0;
function s0(e) {
	if (e === o0) return;
	o0 = e, a0 &&= (Ea(a0), void 0), i0.replaceChildren();
	let t = (e) => {
		e === "workbench" ? location.assign("/personal-workbench") : (history.pushState(null, "", e === "login" ? "/login" : "/register"), s0(e));
	};
	e === "login" ? (document.title = "登录 · AutoOwl", a0 = Sa(xs, {
		target: i0,
		props: { switchTo: t }
	})) : e === "register" ? (document.title = "注册 · AutoOwl", a0 = Sa(Os, {
		target: i0,
		props: { switchTo: t }
	})) : (document.title = "个人工作台 · Portico", a0 = Sa(r0, { target: i0 }));
}
function c0() {
	return location.pathname === "/register" || location.hash === "#register" ? "register" : location.pathname === "/personal-workbench" || location.hash === "#today" || location.hash.startsWith("#tasks") ? "workbench" : "login";
}
window.addEventListener("popstate", () => s0(c0())), window.addEventListener("hashchange", () => {
	o0 !== "workbench" && s0(c0());
}), s0(c0());
