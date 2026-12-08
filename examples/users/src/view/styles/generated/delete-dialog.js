/* See /users/assets/delete-dialog-licenses.txt for license notices. */
// node_modules/svelte/src/internal/shared/utils.js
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
// node_modules/svelte/src/internal/client/constants.js
var h = 1 << 24, g = 1024, _ = 2048, v = 4096, y = 8192, ee = 16384, te = 32768, ne = 1 << 25, re = 65536, b = 1 << 19, x = 1 << 20, ie = 1 << 25, ae = 1 << 21, oe = 1 << 22, se = 1 << 23, ce = 1 << 26, S = Symbol("$state"), C = Symbol("component"), le = Symbol("legacy props"), ue = Symbol("attributes"), de = Symbol("class"), w = Symbol("style"), fe = Symbol("text"), pe = Symbol("form reset");
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
var me = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), he = {}, T = Symbol("uninitialized"), E = "@attach";
function ge() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function _e(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function D() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ve() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var O = !1;
function ye(e) {
	O = e;
}
var k;
function be(e) {
	if (e === null) throw _e(), he;
	return k = e;
}
function xe() {
	return be(/* @__PURE__ */ _n(k));
}
function Se(e) {
	if (O) {
		if (/* @__PURE__ */ _n(k) !== null) throw _e(), he;
		k = e;
	}
}
function Ce(e = 1) {
	if (O) {
		for (var t = e, n = k; t--;) n = /* @__PURE__ */ _n(n);
		k = n;
	}
}
function we(e = !0) {
	for (var t = 0, n = k;;) {
		if (On(n) === 8) {
			var r = Rn(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ _n(n);
		e && Fn(n), n = i;
	}
}
function Te(e) {
	if (!e || On(e) !== 8) throw _e(), he;
	return Rn(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function Ee(e) {
	return e === this.v;
}
function De(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Oe(e) {
	return !De(e, this.v);
}
// node_modules/svelte/src/internal/shared/errors.js
function ke(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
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
// node_modules/svelte/src/internal/flags/index.js
var Be = [];
function Ve() {
	var e = Be;
	Be = [], p(e);
}
function He(e) {
	if (Be.length === 0 && !Tt) {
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
// node_modules/svelte/src/internal/client/reactivity/status.js
var We = ~(_ | v | g);
function Ge(e, t) {
	e.f = e.f & We | t;
}
function Ke(e) {
	e.f & 512 || e.edges === null ? Ge(e, g) : Ge(e, v);
}
// node_modules/svelte/src/internal/shared/context.js
function qe(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function Je(e, t) {
	return e === null && ke(t), e.c ??= new Map(qe(e) || void 0);
}
// node_modules/svelte/src/internal/client/context.js
var Ye = null;
function Xe(e) {
	Ye = e;
}
function Ze(e) {
	return Je(Ye, "getContext").get(e);
}
function Qe(e, t) {
	return Je(Ye, "setContext").set(e, t), t;
}
function $e(e) {
	return Je(Ye, "hasContext").has(e);
}
function et() {
	return Je(Ye, "getAllContexts");
}
function A(e, t = !1, n) {
	Ye = {
		p: Ye,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: B,
		l: null
	};
}
function j(e) {
	var t = Ye, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) cr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, Ye = t.p, tt(e);
}
function tt(e = {}) {
	return i(e, C, { value: !0 }), e;
}
function nt() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var rt = null;
// node_modules/svelte/src/internal/client/reactivity/async.js
function it(e, t, n, r) {
	r(t.map(nt() ? ot : ct));
}
function at(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function ot(e) {
	var t = 2 | _;
	return B !== null && (B.f |= b), {
		ctx: Ye,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Ee,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: T,
		wv: 0,
		parent: B,
		ac: null
	};
}
var st = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function M(e) {
	let t = /* @__PURE__ */ ot(e);
	return Ur(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ct(e) {
	let t = /* @__PURE__ */ ot(e);
	return t.equals = Oe, t;
}
function lt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Sr(t[n]);
	}
}
function ut(e) {
	var t = B, n = e.parent;
	if (!Fr && n !== null && e.v !== T && n.f & 24576) return ge(), Ke(e), e.v;
	Vr(n);
	try {
		return lt(e), gi(e);
	} finally {
		Vr(t);
	}
}
function dt(e) {
	var t = e;
	if (ui(t)) {
		var n = St?.records, r = n?.get(t);
		r !== void 0 && si(r.deps, r.dv) ? (n.delete(t), Ci(t, r)) : ut(t);
	}
}
function ft(e) {
	var t = xt, n = t.get(e);
	if (n !== void 0 || $r !== null && !(e.f & 512) && (n = ri(e), n !== void 0)) return n;
	var r = ei, i = St, a = F.get(e), o = a ?? e, s = a === void 0 ? (e.f & ce) !== 0 : a.assigned, c = i.get_record(e);
	return s && !ci((c ?? e).deps, o.wv) ? n = o : c !== void 0 && si(c.deps, c.dv) ? n = c : a === void 0 && !s && e.dv !== null && si(e.deps, e.dv) ? n = e : (ut(e), n = i.records?.get(e) ?? e), e.f & 512 ? t.set(e, n) : $r !== null && ii(e, n, r), n;
}
function pt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), Oi(t), br(t));
}
function mt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && ki(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var ht = null, gt = null, N = null, _t = null, P = null;
function vt(e) {
	P = e;
}
function yt(e) {
	var t = P = {
		reverted_values: new Map(P?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: P
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function bt(e) {
	for (var t = P; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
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
			!(n & 24576) && !this.#d(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, v), this.revalidate_branch(t));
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
					t.f ^= g;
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
		if (N = _t = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (P?.derived_cache.clear(), this.started = !0, Mt = this.id, this.#a.size > 0) {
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
		if (N = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, v);
		}
		if (Et = null, Dt = null, this.merge_requests.size > 0) {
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
			for (let e of this.#s) Gt(e);
			return i.length > 0 ? N : null;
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
		var f = N;
		if (this.#n.size === 0 && (this.#o.length === 0 || f !== null) && this.#w(), f !== null && P !== null) for (let [e, t] of P.reverted_values) f.previous.get(e)?.wv !== t.wv && P.reverted_values.delete(e);
		return f;
	}
	#h(e, t, n) {
		e.f ^= g;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 139264 || this.#d(r)) && r.fn !== null) {
				a ? r.f ^= g : i & 4 ? t.push(r) : ui(r) && ki(r);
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
			var n = e[t], r = n.f & (_ | v);
			r !== 0 && (this.#y(n, n.dv === null ? v : r), Ge(n, g));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Ht(this, e);
		a === void 0 && (a = o?.previous.get(e), a !== void 0 || e.v === T && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & se) !== 0,
			assigned: (e.f & ce) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Fr ? bt(e) : a !== void 0 && (P?.reverted_values.set(e, a), P?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ai(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & oe) !== 0
		};
		this.current.set(e, s), It && (Lt ??= /* @__PURE__ */ new Set()).add(e), F?.set(e, s), n && ti(), xt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Ut(e, s), n || (kt = null, At = 0, this.mark(e, _, i), kt = null, ur && Kt.size > 0 && qt === 0 && $t());
	}
	deactivate() {
		N = _t = F = xt = St = null;
	}
	flush() {
		var e = yt(this.previous);
		try {
			if (this.#p(), wt.size > 0) for (let e of wt) wt.delete(e), e.linked && !e.#l && e.#p();
		} finally {
			Ot = 0, Ct = null, Et = null, Dt = null, P = e.parent, this.deactivate();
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
		this.#e.set(e, zt?.size ? zt : null);
	}
	ondiscard(e) {
		this.#t.set(e, zt?.size ? zt : null);
	}
	#x(e) {
		Fi(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = yt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					P = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (N === null) {
			let t = N = new e();
			_t === null && !Tt && He(() => {
				t.started || t.flush();
			});
		}
		return N;
	}
	activate() {
		N = this, St = this, Mt !== this.id && (Mt = null), F = xt = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = nt(), a = r.length;
			if (At += a, At > 1e5 && kt === null && (kt = /* @__PURE__ */ new Set()), kt !== null) {
				if (kt.has(e)) return;
				kt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== B) {
					var l = (c & _) === 0;
					if (ur && c & 131072) this.is_fork || (l && Ge(s, t), Kt.add(s));
					else if (c & 2) {
						l && Ge(s, t);
						var u = s;
						xt?.delete(u), this.mark(u, v, n);
					} else if (l) {
						var d = s;
						c & 16 && Rt !== null && (Ge(d, t), Rt.add(d)), n === null ? this.schedule(d, t) : (Ge(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Ct = e, St !== null && St !== this && e !== z) this.#y(e, e.f & 2097152 ? t : v);
		else {
			if (_t !== this && z === null) {
				if (this.prev !== null || this.next !== null || this.is_fork) {
					this.#y(e, v);
					return;
				}
				t = v;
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
				var n = !!(r.f & 4194304) && pi(i) && !pi(r);
				if (e && !n && (Ci(r, i), r.f & 4194304)) for (let e = ht; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(st);
				Ti(r);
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
function Pt(e) {
	var t = Tt, n = St === N ? null : St;
	Tt = !0;
	try {
		var r;
		for (e && (Pt(), r = e());;) {
			if (Ue(), N === null) return r;
			N.flush();
		}
	} finally {
		Tt = t, St = n;
	}
}
function Ft() {
	try {
		Ne();
	} catch (e) {
		tr(e, Ct);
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
		if (!(i.f & 24576) && !N?.is_skipped(i) && !Bt(i) && ui(i)) {
			Rt = /* @__PURE__ */ new Set();
			var a = Jr;
			if (ki(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && wr(i), Rt?.size > 0) {
				var o = P;
				t !== null && yt(t);
				var s = zt;
				zt = new Map(t);
				try {
					for (let e of Rt) {
						if (e.f & 24576 || N?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Rt.has(n) && (Rt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || N?.is_skipped(n) || ki(n);
						}
					}
				} finally {
					zt = s, Rt?.clear(), P = o;
				}
			}
			if (Jr !== a && N !== null && Lt !== null) for (let e of Lt) {
				var c = N.current.get(e);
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
	ti(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | se : e.f & ~se, e.f & 2 && (e.f |= ce, Ke(e));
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
		Ge(e, g);
		for (var n = e.first; n !== null;) Gt(n, t), n = n.next;
	}
}
// node_modules/svelte/src/internal/client/dev/tracing.js
var Kt = /* @__PURE__ */ new Set(), qt = 0;
function Jt(e, t) {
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
function I(e, t) {
	let n = Jt(e, t);
	return Ur(n), n;
}
function Yt(e) {
	z !== null && (!zr || z.f & 131072) && nt() && z.f & 4325394 && (Hr === null || !Hr.has(e)) && Re();
}
function L(e, t, n = !1) {
	return Yt(e), Xt(e, t, n);
}
function Xt(e, t, n = !1) {
	return Qt(e, n ? on(t) : t, Dt);
}
function Zt(e, t) {
	return Yt(e), Qt(e, t, Dt);
}
function Qt(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = F?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Nt.ensure();
		(e.f & 67110914) == 2050 && ut(e), a.capture(e, t, r, !1, n), nt() && B !== null && B.f & 1024 && !(B.f & 96) && (Kr === null ? qr([e]) : Kr.push(e));
	} else Fr && bt(e);
	return t;
}
function $t() {
	Wt(en);
}
function en() {
	for (let e of Kt) {
		e.f & 1024 && Ge(e, v);
		let t;
		try {
			t = ui(e);
		} catch {
			t = !0;
		}
		t && ki(e);
	}
	Kt.clear();
}
function tn(e) {
	Zt(e, e.v + 1);
}
function nn(e) {
	Xt(e, e.v + 1);
}
function rn(e) {
	return (F?.get(e) ?? e).v;
}
function an(e) {
	return ((Fr && e.wv <= Ir ? P?.reverted_values.get(e) : void 0) ?? F?.get(e) ?? e).v;
}
function on(t) {
	if (typeof t != "object" || !t || S in t || C in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ I(0), u = null, d = Xr, f = (e) => {
		if (Xr === d) return e();
		var t = z, n = Xr;
		Br(null), Zr(d);
		var r = e();
		return Br(t), Zr(n), r;
	};
	i && r.set("length", /* @__PURE__ */ I(t.length, u));
	var p = (e, t) => f(() => {
		var e = t?.writable ? t.value : T, n = /* @__PURE__ */ I(e, u);
		try {
			n.v = on(e);
		} catch {}
		return n;
	});
	return new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Ie(), Yt(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ I(n.value, u);
				return r.set(t, e), e;
			}) : Xt(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			Yt(o);
			var n = r.get(t);
			return n === void 0 && t in e && (n = p(t, a(e, t)), r.set(t, n)), n !== void 0 && (Xt(n, T), nn(o)), !0;
		},
		get(e, n, i) {
			if (n === S) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ I(on(s ? e[n] : T), u)), r.set(n, o)), o !== void 0) {
				var c = H(o);
				return c === T ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = H(i);
				if (a === T) return;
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
			if (t === S) return !0;
			var n = r.get(t), i = n === void 0 && Reflect.has(e, t);
			return n !== void 0 || (B !== null || z !== null) && (!i || a(e, t)?.writable) ? (n === void 0 && (n = f(() => /* @__PURE__ */ I(i ? on(e[t]) : T, u)), r.set(t, n)), H(n) !== T) : i;
		},
		set(e, t, n, s) {
			Yt(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var u = n; u < rn(c); u += 1) {
				var d = r.get(u + "");
				d === void 0 && u in e && (d = p(u + "", a(e, u)), r.set(u + "", d)), d !== void 0 && Xt(d, T);
			}
			var m = a(e, t);
			if (c === void 0) (!l || m?.writable) && (c = p(t, m), Xt(c, on(n)), r.set(t, c));
			else {
				l = rn(c) !== T;
				var h = f(() => on(n));
				Xt(c, h);
			}
			if (m?.set && m.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= rn(g) && Xt(g, _ + 1);
				}
				nn(o);
			}
			return !0;
		},
		ownKeys(e) {
			H(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || an(t) !== T;
			});
			for (var [n, i] of r) an(i) !== T && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Le();
		}
	});
}
function sn(e) {
	try {
		if (typeof e == "object" && e && S in e) return e[S];
	} catch {}
	return e;
}
function cn(e, t) {
	return Object.is(sn(e), sn(t));
}
// node_modules/svelte/src/internal/client/dom/operations.js
var ln, un = Pe, dn = Pe;
function fn() {
	if (ln === void 0) {
		ln = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		un = a(t, "firstChild").get, dn = a(t, "nextSibling").get, u(e) && (e[de] = void 0, e[ue] = null, e[w] = void 0, e.__e = void 0), u(n) && (n[fe] = void 0);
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
function vn(e, t) {
	if (!O) return /* @__PURE__ */ gn(e);
	var n = /* @__PURE__ */ gn(k);
	if (n === null) n = Mn(k, mn());
	else if (t && On(n) !== 3) {
		var r = mn();
		return Nn(n, r), be(r), r;
	}
	return t && En(n), be(n), n;
}
function R(e, t = !1) {
	if (!O) {
		var n = /* @__PURE__ */ gn(e);
		return Dn(n) && Rn(n) === "" ? /* @__PURE__ */ _n(n) : n;
	}
	if (t) {
		if (On(k) !== 3) {
			var r = mn();
			return k && Nn(k, r), be(r), r;
		}
		En(k);
	}
	return k;
}
function yn(e, t = !1) {
	if (!O) return /* @__PURE__ */ gn(e);
	var n = vn(e, t);
	return Se(e), n;
}
function bn(e, t = 1, n = !1) {
	let r = O ? k : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ _n(r);
	if (!O) return r;
	if (n) {
		if (On(r) !== 3) {
			var a = mn();
			return r === null ? i && Pn(i, a) : Nn(r, a), be(a), a;
		}
		En(r);
	}
	return be(r), r;
}
function xn() {
	return zt !== null && (B.f & te) !== 0;
}
function Sn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Cn() {
	return document.createDocumentFragment();
}
function wn(e = "") {
	return document.createComment(e);
}
function Tn(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function En(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && On(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Dn(e) {
	return e instanceof Comment;
}
function On(e) {
	if (e != null) return e.nodeType;
}
function kn(e) {
	return e.nodeName;
}
function An(e) {
	return e.lastChild;
}
function jn(e) {
	return e.parentNode;
}
function Mn(e, t) {
	return e.appendChild(t);
}
function Nn(e, t) {
	e.before(t);
}
function Pn(e, t) {
	e.after(t);
}
function Fn(e) {
	e.remove();
}
function In(e, t) {
	return e.removeChild(t);
}
function Ln(e, t) {
	e.nodeValue = t;
}
function Rn(e) {
	return e.nodeValue;
}
function zn(e, t) {
	e.value = t ?? "";
}
function Bn(e, t) {
	e.checked = t;
}
function Vn(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function Hn(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function Un(e, t) {
	return e.getAttribute(t);
}
function Wn(e, t) {
	e.removeAttribute(t);
}
function Gn(e, t) {
	return e.hasAttribute(t);
}
function Kn(e, t) {
	e.innerHTML = t;
}
function qn(e, t) {
	return document.importNode(e, t);
}
function Jn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Yn(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function Xn(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function Zn(e, t) {
	e.style.removeProperty(t);
}
function Qn(e, t) {
	e.style.cssText = t;
}
function $n(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function er(e) {
	var t = B;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	tr(e, t);
}
function tr(e, t) {
	if (e === he) throw e;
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
// node_modules/svelte/src/internal/client/reactivity/effects.js
function nr(e) {
	B === null && (z === null && Me(e), je()), Fr && Ae(e);
}
function rr(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function ir(e, t) {
	var n = B;
	n !== null && n.f & 8192 && (e |= y);
	var r = {
		ctx: Ye,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | _ | 512,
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
	if (e & 4) Et === null ? Nt.ensure().schedule(r, _) : Et.push(r);
	else if (t !== null) {
		try {
			ki(r);
		} catch (e) {
			throw Sr(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= re));
	}
	if (i !== null && (i.parent = n, n !== null && rr(i, n), z !== null && z.f & 2 && !(e & 64))) {
		var a = z;
		(a.effects ??= []).push(i);
	}
	return r;
}
function ar() {
	return z !== null && !zr;
}
function or(e) {
	let t = ir(8, null);
	return Ge(t, g), t.teardown = e, t;
}
function sr(e) {
	nr("$effect");
	var t = B.f;
	if (!z && t & 32 && Ye !== null && !Ye.i) {
		var n = Ye;
		(n.e ??= []).push(e);
	} else return cr(e);
}
function cr(e) {
	return ir(4 | x, e);
}
function lr(e) {
	return nr("$effect.pre"), ir(8 | x, e);
}
var ur = !1;
function dr(e) {
	Nt.ensure();
	let t = ir(64 | b, e);
	return () => {
		Sr(t);
	};
}
function fr(e) {
	Nt.ensure();
	let t = ir(64 | b, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Tr(t, () => {
			Sr(t), n(void 0);
		}) : (Sr(t), n(void 0));
	});
}
function pr(e) {
	return ir(4, e);
}
function mr(e, t = 0) {
	return ir(8 | t, e);
}
function hr(e, t = [], n = [], r = []) {
	it(r, t, n, (t) => {
		ir(8, () => {
			e(...t.map(H));
		});
	});
}
function gr(e, t = 0) {
	return ir(16 | t, e);
}
function _r(e, t = 0) {
	return ir(h | t, e);
}
function vr(e) {
	return ir(32 | b, e);
}
function yr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Fr, r = Ir, i = P, a = z;
		Lr(!0), Br(null);
		try {
			t.call(null);
		} catch (t) {
			tr(t, e.parent);
		} finally {
			Lr(n, r), vt(i), Br(a);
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
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Cr(e.nodes.start, e.nodes.end), n = !0), e.f |= ne, br(e, t && !n), Oi(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		yr(e);
	} finally {}
	e.f ^= ne, e.f |= ee;
	var i = e.parent;
	i !== null && i.first !== null && wr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Cr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ _n(e);
		Fn(e), e = n;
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
		var o = P, s = () => {
			if (!--a) {
				var e = P;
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
		e.f ^= y;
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
		e.f ^= y, e.f & 1024 || Nt.ensure().schedule(e, v);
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
			var i = n === r ? null : /* @__PURE__ */ _n(n);
			Mn(t, n), n = i;
		}
	} finally {}
}
// node_modules/svelte/src/internal/client/legacy.js
var Ar = null;
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function jr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, He(() => {
			document.activeElement === t && e.focus();
		});
	}
}
var Mr = !1;
function Nr() {
	Mr || (Mr = !0, Jn(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[pe]?.();
		});
	}, { capture: !0 }));
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Pr(e) {
	var t = z, n = B;
	Br(null), Vr(null);
	try {
		return e();
	} finally {
		Br(t), Vr(n);
	}
}
// node_modules/svelte/src/internal/client/runtime.js
var Fr = !1, Ir = 0;
function Lr(e, t = Jr) {
	Fr = e, Ir = t;
}
var Rr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, z = null, zr = !1;
function Br(e) {
	z = e;
}
var B = null;
function Vr(e) {
	B = e;
}
var Hr = null;
function Ur(e) {
	z !== null && (z.f & 2097152 || z.f & 2) && (Hr ??= /* @__PURE__ */ new Set()).add(e);
}
var V = null, Wr = 0, Gr = null, Kr = null;
function qr(e) {
	Kr = e;
}
var Jr = 1, Yr = 0, Xr = Yr;
function Zr(e) {
	Xr = e;
}
var Qr = 0, $r = null, ei = 0;
function ti() {
	Qr !== 0 && ($r?.clear(), ei++);
}
function ni() {
	Qr = 0, $r = null;
}
function ri(e) {
	if ($r !== null) {
		var t = $r.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
}
function ii(e, t, n) {
	$r !== null && n === ei && $r.set(e, {
		entry: t,
		wv: t.wv
	});
}
function ai(e = !1) {
	return e || ti(), ++Jr;
}
function oi(e) {
	return F === null ? (dt(e), e.wv) : e.f & 2 ? ft(e).wv : (F.get(e) ?? e).wv;
}
function si(e, t) {
	if (e !== null) {
		Qr !== 0 && F !== null && (Qr += t.length, Qr > 1e5 && ($r ??= /* @__PURE__ */ new Map()));
		for (var n = 0; n < t.length; n++) if (oi(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function ci(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (F === null ? dt(i) : a = ft(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (ci(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (oi(i) > t) return !0;
	}
	return !1;
}
function li(e) {
	return !!(e.f & 4194320) && St?.get_record(e) || e;
}
function ui(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (ci(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = li(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (F === null) {
			var a = Qr !== 0, o = ei;
			if (a && (Qr += i.length, Qr > 1e5 && ($r ??= /* @__PURE__ */ new Map(), !(t & 512) && $r.get(e) === null))) return !1;
			for (var s = 0, c = i.length; s < c; s++) {
				var l = r[s];
				if (dt(l), l.wv !== i[s]) return !0;
			}
			a && (t & 514) == 2 && o === ei && $r?.set(e, null);
		} else if (!si(r, i)) return !0;
	}
	return t & 512 && Ge(e, g), !1;
}
function di(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(Hr !== null && Hr.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		if (a.f & 2) {
			var o = a;
			if (n ??= /* @__PURE__ */ new Set(), n.has(o)) continue;
			n.add(o), di(o, t, n);
		} else t === a && N.schedule(t, n === void 0 ? _ : v);
	}
}
var fi = null;
function pi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function mi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (F === null || t.previous.size === 0 || e.folded.includes(t));
}
function hi(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : St !== null && St === N;
}
function gi(e) {
	var t = V, n = Wr, r = Gr, i = Kr, a = z, o = Hr, s = Ye, c = zr, l = Xr, u = e.f;
	V = null, Wr = 0, Gr = null, Kr = null, z = u & 96 ? null : e, Hr = null, Xe(e.ctx), zr = !1, Xr = ++Yr;
	var d = fi;
	fi = null;
	try {
		e.f |= ae;
		var f = (0, e.fn)();
		if (e.f |= te, _i(e, u, f, !1), nt() && Kr !== null && !zr && (V !== null || Wr > 0) && !(e.f & 6146)) for (var p = 0; p < Kr.length; p++) di(Kr[p], e);
		if (a !== null && a !== e) {
			if (Yr++, a.deps !== null) for (let e = 0; e < n; e += 1) a.deps[e].rv = Yr;
			if (t !== null) for (let e of t) e.rv = Yr;
			Kr !== null && (i === null ? i = Kr : i.push(...Kr));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = er(t);
		} finally {
			_i(e, u, m, m === t);
		}
		return m;
	} finally {
		fi?.signal, e.f ^= ae, V = t, Wr = n, Gr = r, Kr = i, z = a, Hr = o, Xe(s), zr = c, Xr = l, fi = d;
	}
}
function _i(e, t, n, r) {
	var i = e.deps, a = Wr + (V === null ? 0 : V.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && Fr) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < Wr ? i[c] : V[c - Wr];
				s = Math.max(s, Pi(l));
			}
			Rr = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & ce) !== 0
			};
		} else if (t & 2 && F === null && ht !== null && ht.next !== null && bi(e, t), V === null && F === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && vi(e, n, r);
		} else yi(e, t, a, n, r);
	}
}
function vi(e, t, n) {
	var r = e.f & ~ce;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ai(!0), r = n ? r | se : r & ~se), e.f = r, Ke(e);
}
function yi(e, t, r, i, a) {
	var o = hi(t);
	if (F !== null && t & 2) {
		var s = F.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(V !== null || Wr !== c?.length) && (l = Wr === 0 ? V : c.slice(0, Wr).concat(V ?? []));
	for (var u = !o && F === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = xi(f), F !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && F !== null && t & 2 && bi(e, t);
	var p = o || wi(e), m = ar() && !!(e.f & 512), h = e.edges;
	if (o && h !== null) {
		if (V !== null) {
			e.edges = h = h.slice();
			for (f of V) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = Wr; d < h.length; d++) Di(e, h[d]);
		if (m && V !== null) for (f of V) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = ht; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || Di(e, f);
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
			wv: Si(e, y, i, a),
			ac: fi
		} : {
			deps: l,
			dv: u,
			ac: fi
		});
	} else e.deps = l, e.dv = u, t & 2 && (vi(e, i, a), St?.records?.delete(e));
}
function bi(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = null, a = i !== null && N !== null && N.is_fork && !i.signal.aborted, o = ht; o !== null; o = o.next) o !== St && !o.records?.has(e) && (i === null || a || mi(N, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & se) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function xi(e) {
	if (F === null) return e.wv;
	if (e.f & 2) {
		var t = xt.get(e);
		return t === void 0 ? Gr?.get(e) ?? -1 : t.wv;
	}
	return (F.get(e) ?? e).wv;
}
function Si(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return ai(!0);
}
function Ci(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | se : n.f & ~se) & ~ce, Ke(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function wi(e) {
	for (var t = ht; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Ti(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || wi(e))) {
		for (var i of t) r !== null && n.call(r, i) || Di(e, i);
		e.edges = r;
	}
}
function Ei(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Di(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (V === null || !n.call(V, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512, xt?.delete(s)), s.v !== T && Ke(s), pt(s), Oi(s);
	}
}
function Oi(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Di(e, t[n]);
}
function ki(e) {
	var t = e.f;
	if (!(t & 16384)) {
		Ge(e, g);
		var n = B;
		B = e;
		try {
			t & 16777232 ? xr(e) : br(e), yr(e);
			var r = gi(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = Jr;
		} finally {
			B = n;
		}
	}
}
async function Ai() {
	await Promise.resolve(), Pt();
}
function H(e) {
	var t = e.f, r = !!(t & 2), i = !1;
	Ar?.add(e);
	var a = null;
	if (z !== null && !zr && !(B !== null && B.f & 16384) && (Hr === null || !Hr.has(e))) {
		i = r && !(e.f & 512) && !!(z.f & 512);
		var o = z.deps;
		if (z.f & 2097152) e.rv < Yr && (e.rv = Yr, V === null && o !== null && o[Wr] === e ? Wr++ : V === null ? V = [e] : V.push(e));
		else {
			a = z;
			var s = z.edges;
			s !== null && n.call(s, e) || (z.edges = s === null ? [e] : [...s, e]), Ei(e, z);
		}
	}
	if (Fr) {
		var c = Ni(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (r) {
		var u = e, d = (u.f & te) === 0;
		if (i && (u.f |= 512), !(t & 512) && !d && Qr === 0) {
			Qr = 1;
			try {
				F === null ? dt(u) : l = ft(u);
			} finally {
				ni();
			}
		} else F === null ? dt(u) : l = ft(u);
		if (l !== void 0 && !(u.f & 512) && z !== null && !zr && z.f & 2097152) {
			var f = (Gr ??= /* @__PURE__ */ new Map()).get(u);
			Gr.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		i && !d && (mt(u), Mi(u));
	} else F !== null && (l = F.get(e));
	if (a !== null && ji(a, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function ji(e, t, r) {
	var i = li(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Mi(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Ei(t, e), t.f & 2 && !(t.f & 512) && (mt(t), Mi(t));
}
function Ni(e) {
	var t = e.wv > Ir ? void 0 : P?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (P ?? yt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? F?.get(n), o = a === void 0 ? (n.f & ce) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & se) !== 0,
		assigned: (n.f & ce) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Pi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (ut(n), i = Rr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Pi(e) {
	return (Ni(e) ?? F?.get(e) ?? e).wv;
}
function Fi(e) {
	var t = zr;
	try {
		return zr = !0, e();
	} finally {
		zr = t;
	}
}
// node_modules/svelte/src/attachments/index.js
function Ii() {
	return Symbol(E);
}
// node_modules/svelte/src/utils.js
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
// node_modules/svelte/src/internal/client/dom/elements/events.js
var Gi = Symbol("events"), Ki = Symbol("propagation stopped at"), qi = /* @__PURE__ */ new Set(), Ji = /* @__PURE__ */ new Set();
function Yi(e, t, n, r = {}) {
	var i = rt != null;
	function a(...e) {
		if (i) return Pr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || ra.call(t, a), r.capture || a[Ki] !== t) return Pr(() => n?.call(this, a));
	}
	return Jn(t, e, a, r), a;
}
function Xi(e, t, n, r = {}) {
	var i = Yi(t, e, n, r);
	return () => {
		Yn(e, t, i, r);
	};
}
function Zi(e, t, n) {
	(t[Gi] ??= {})[e] = n;
}
function Qi(e) {
	for (var t = 0; t < e.length; t++) qi.add(e[t]);
	for (var n of Ji) n(e);
}
var $i = /* @__PURE__ */ new Map();
function ea(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Wi(i);
				for (let t of [e, document]) {
					var o = $i.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), $i.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, ra, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(qi)), Ji.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = $i.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, ra), i.delete(r), i.size === 0 && $i.delete(t)) : i.set(r, a);
		}
		Ji.delete(n);
	};
}
var ta = null, na = !1;
function ra(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[Ki] === t)) {
		n || delete e[Ki];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		ta = e, na || (na = !0, setTimeout(() => {
			na = !1, ta = null;
		}));
		var c = 0, l = ta === e && e[Gi];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[Gi] = t;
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
			var f = z, p = B;
			Br(null), Vr(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[Gi]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[Ki] = t);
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
				s = null, e[Gi] = t, delete e.currentTarget, Br(f), Vr(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var ia = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function aa(e) {
	return ia?.createHTML(e) ?? e;
}
function oa(e) {
	var t = Sn("template");
	return Kn(t, aa(e.replaceAll("<!>", "<!---->"))), t.content;
}
// node_modules/svelte/src/internal/client/dom/template.js
function sa(e, t) {
	var n = B;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function ca(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (O) return sa(k, null), k;
		r === void 0 && (r = oa(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ gn(r)));
		var t = qn(r, !0);
		return n ? sa(/* @__PURE__ */ gn(t), An(t)) : sa(t, t), t;
	};
}
function la(e = "") {
	if (!O) {
		var t = pn(e + "");
		return sa(t, t), t;
	}
	var n = k;
	return On(n) === 3 ? En(n) : (Nn(n, n = mn()), be(n)), sa(n, n), n;
}
function U() {
	if (O) return sa(k, null), k;
	var e = Cn(), t = wn(""), n = hn();
	return Mn(e, t), Mn(e, n), sa(t, n), e;
}
function W(e, t) {
	if (O) {
		var n = B;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = k), xe();
	} else e !== null && Nn(e, t);
}
function ua() {
	let e;
	if (O && k && On(k) === 8 && (e = Rn(k))?.startsWith("$")) {
		let t = e.substring(1);
		return xe(), t;
	}
	return (globalThis.__svelte ??= {}).uid ??= 1, `c${globalThis.__svelte.uid++}`;
}
// node_modules/svelte/src/reactivity/create-subscriber.js
function da(e) {
	let t = 0, n = Jt(0), r;
	return () => {
		ar() && (H(n), mr(() => (t === 0 && (r = Fi(() => e(() => tn(n)))), t += 1, () => {
			He(() => {
				--t, t === 0 && (r?.(), r = void 0, tn(n));
			});
		})));
	};
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var fa = re | b, pa = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = O ? k : null;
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
			var t = B;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = B.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = gr(() => {
			if (O) {
				let e = Te(this.#t);
				if (xe(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, fa), O && (this.#e = k);
	}
	#u() {
		var e = O;
		try {
			this.#a = vr(() => this.#r(this.#e));
		} catch (t) {
			e && ye(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		He(r), t && (this.#s = vr(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? ve() : (t = !0, n && ze(), this.#s !== null && Tr(this.#s, () => {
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
					tr(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (ee | ne)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = vr(() => {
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
		var t = B, n = z, r = Ye;
		Vr(this.#i), Br(this.#i), Xe(this.#i.ctx);
		try {
			return Nt.ensure(), e();
		} finally {
			Vr(t), Br(n), Xe(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && Tr(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Nn(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	queue_effects(e) {
		for (let t of this.#l) Ge(t, _), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function ma(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[fe] ??= Rn(e)) && (e[fe] = n, Ln(e, `${n}`));
}
function ha(e, t) {
	return ga(e, t);
}
function ga(e, t) {
	return _a(e, t);
}
function _a(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = fr(() => {
		var o = n ?? Mn(t, hn());
		new pa(o, { pending: () => {} }, (t) => {
			A({});
			var n = Ye;
			if (a && (n.c = a), i && (r.$$events = i), O && sa(t, null), l = e(t, r) || tt(), O && (B.nodes.end = k, k === null || On(k) !== 8 || Rn(k) !== "]")) throw _e(), he;
			j();
		}, s);
		var u = c ? null : ea(t);
		return () => {
			if (u?.(), o !== n) {
				var e = jn(o);
				e && In(e, o);
			}
		};
	});
	return va.set(l, u), l;
}
var va = /* @__PURE__ */ new WeakMap();
function ya(e, t) {
	let n = va.get(e);
	return n ? (va.delete(e), n(t)) : Promise.resolve();
}
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
var ba = class {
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
			if (n) Dr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Dr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Fn(An(r.fragment)), Nn(this.anchor, r.fragment), n = r.effect, n.f &= ~ie);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = Cn();
						kr(r, t), Mn(t, hn()), this.#n.set(e, {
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
		var n = N, r = xn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = Cn(), a = hn();
				Mn(i, a);
				var o = vr(() => t(a));
				o.f |= ie, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, vr(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else O && (this.anchor = k), this.#o(n);
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function xa(e, t, n = !1) {
	var r;
	O && (r = k, xe());
	var i = new ba(e), a = n ? re : 0;
	function o(e, t) {
		if (O) {
			var n = Te(r);
			if (e !== parseInt(n.substring(1))) {
				var a = we();
				be(a), i.anchor = a, ye(!1), i.ensure(e, t), ye(!0);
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
// node_modules/svelte/src/internal/client/dom/blocks/key.js
var Sa = Symbol("NaN");
function Ca(e, t, n) {
	O && xe();
	var r = new ba(e), i = !nt();
	gr(() => {
		var e = t();
		e !== e && (e = Sa), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// node_modules/clsx/dist/clsx.mjs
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
// node_modules/svelte/src/internal/shared/attributes.js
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
// node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function G(e, t, ...n) {
	var r = new ba(e);
	gr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, re);
}
// node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Ma(e, t, n) {
	var r;
	O && (r = k, xe());
	var i = new ba(e);
	gr(() => {
		var e = t() ?? null;
		if (O && Te(r) === "[" != (e !== null)) {
			var a = we();
			be(a), i.anchor = a, ye(!1), i.ensure(e, e && ((t) => n(t, e))), ye(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, re);
}
// node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Na(e, t) {
	var n = void 0, r;
	_r(() => {
		n !== (n = t()) && (r &&= (Sr(r), null), n && (r = vr(() => {
			pr(() => n(e));
		})));
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function Pa(e, t, n, r, i, a) {
	var o = e[de];
	if (O || o !== n || o === void 0) {
		var s = Oa(n, r, a);
		O && s === Un(e, "class") || (s == null ? Wn(e, "class") : t ? e.className = s : Tn(e, "class", s)), e[de] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && $n(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function Fa(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? Zn(e, i) : Xn(e, i, a, r));
	}
}
function Ia(e, t, n, r) {
	var i = e[w];
	if (O || i !== t) {
		var a = ja(t, r);
		O && a === Un(e, "style") || (a == null ? Wn(e, "style") : Qn(e, a)), e[w] = t;
	} else r && (Array.isArray(r) ? (Fa(e, n?.[0], r[0]), Fa(e, n?.[1], r[1], "important")) : Fa(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function La(e, t) {
	t ? Gn(e, "selected") || Tn(e, "selected", "") : Wn(e, "selected");
}
function Ra(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, za(e, !n || "__value" in e));
}
function za(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = Ha(c);
			La(c, i ? a.includes(l) : cn(l, r));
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
function Ba(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return D();
		for (var i of t.options) i.selected = n.includes(Ha(i));
	} else {
		for (i of t.options) if (cn(Ha(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function Va(e) {
	var t = new MutationObserver((t) => {
		t.every(Ua) || ("__defaultValue" in e && za(e, !1), "__value" in e && Ba(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), or(() => {
		t.disconnect();
	});
}
function Ha(e) {
	return "__value" in e ? e.__value : e.value;
}
function Ua(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var Wa = Symbol("class"), Ga = Symbol("style"), Ka = Symbol("is custom element"), qa = Symbol("is html"), Ja = me ? "link" : "LINK", Ya = me ? "input" : "INPUT", Xa = me ? "option" : "OPTION", Za = me ? "select" : "SELECT";
function Qa(e) {
	if (O) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, Gn(e, "value")) {
					var n = e.value;
					$a(e, "value", null), e.value = n;
				}
				if (Gn(e, "checked")) {
					var r = e.checked;
					$a(e, "checked", null), e.checked = r;
				}
			}
		};
		e[pe] = n, He(n), Nr();
	}
}
function $a(e, t, n, r) {
	var i = no(e);
	if (!(O && (i[t] = Un(e, t), t === "src" || t === "srcset" || t === "href" && kn(e) === Ja))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? Wn(e, t) : typeof n != "string" && io(e).has(t) ? e[t] = n : (!O || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && Tn(e, t, n));
	}
}
function eo(e, t, n, r, i = !1, a = !1) {
	O && i && kn(e) === Ya && ("defaultValue" in n || "defaultChecked" in n || Qa(e));
	var o = no(e), s = o[Ka], c = !o[qa];
	let l = O && s;
	l && ye(!1);
	var u = t || {}, d = kn(e) === Xa, f = kn(e) === Za;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = Ea(n.class) : (r || n[Wa]) && (n.class = null), n[Ga] && (n.style ??= null);
		var m = io(e);
		if (rt == null && kn(e) === Ya && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, $a(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") Pa(e, rt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[Wa], n[Wa]), u[i] = l, u[Wa] = n[Wa];
			else if (i === "style") Ia(e, l, t?.[Ga], n[Ga]), u[i] = l, u[Ga] = n[Ga];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && Gn(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = rt == null && zi(r);
							if (Li(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								Yn(e, r, u[n], t), u[n] = null;
							}
							if (v) Zi(r, e, l), Qi([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = Yi(r, e, a, t);
							}
						} else if (i === "style") $a(e, i, l);
						else if (i === "autofocus") rt == null ? jr(e, !!l) : l ? Tn(e, i, l) : Wn(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || rt != null || typeof l != "string" || e.value !== l) && zn(e, l);
						else if (i === "selected" && d) La(e, l);
						else {
							var y = i;
							c || (y = Hi(y));
							var ee = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !ee) {
								if (o[i] = null, (y === "value" || y === "checked") && rt == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										Wn(n, y), Vn(n, e), zn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										Wn(n, y), Hn(n, e), Bn(n, r ? e : !1);
									}
								} else Wn(e, i), y === "value" && (e.__value = null);
							} else ee && rt != null ? (y === "defaultValue" ? Vn(e, l) : Hn(e, l), y in o && (o[y] = T)) : ee || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = T)) : (rt != null || typeof l != "function") && $a(e, y, l, a);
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
function to(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	it(i, n, r, (n) => {
		var r = void 0, i = {}, c = kn(e) === Za, l = !1;
		if (_r(() => {
			var u = t(...n.map(H)), d = eo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && Ra(f, u.defaultValue), "value" in u && Ba(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Sr(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Sr(i[t]), i[t] = vr(() => Na(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			pr(() => {
				var e = r;
				"defaultValue" in e && Ra(u, e.defaultValue), Ba(u, e.value, !0), Va(u);
			});
		}
		l = !0;
	});
}
function no(e) {
	return e[ue] ??= {
		[Ka]: kn(e).includes("-"),
		[qa]: rt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var ro = /* @__PURE__ */ new Map();
function io(e) {
	var t = Un(e, "is"), n = t || kn(e), r = ro.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || ro.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function ao(e, t) {
	return e === t || e?.[S] === t;
}
function oo(e = tt(), t, n, r) {
	var i = Ye.r, a = B;
	return pr(() => {
		var o, s;
		return mr(() => {
			o = s, s = r?.() || [], Fi(() => {
				ao(n(...s), e) || (t(e, ...s), o && ao(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && ao(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var so = !1;
function co(e) {
	var t = so;
	try {
		return so = !1, [e(), so];
	} finally {
		so = t;
	}
}
// node_modules/svelte/src/internal/client/reactivity/props.js
var lo = {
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
function uo(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, lo);
}
var fo = {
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
		if (t === S || t === le) return !1;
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
function po(...e) {
	return new Proxy({ props: e }, fo);
}
function K(e, t, n, r) {
	var i = !0, o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ ot(r), H(u)) : (l && (l = !1, c = s ? Fi(r) : r), c);
	let f;
	if (o) {
		var p = S in e || le in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = co(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Fe(t), f(m)));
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
	var ee = B;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? H(y) : i && o ? on(e) : e;
			return L(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Fr && v || ee.f & 16384 ? y.v : H(y);
	});
}
// node_modules/svelte/src/index-client.js
function mo(e) {
	Ye === null && ke("onMount"), sr(() => {
		let t = Fi(e);
		if (typeof t == "function") return t;
	});
}
// node_modules/svelte/src/internal/disclose-version.js
fn(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/svelte-toolbelt/dist/utils/is.js
function ho(e) {
	return typeof e == "object" && !!e;
}
var go = [
	"string",
	"number",
	"bigint",
	"boolean"
];
function _o(e) {
	return e == null || go.includes(typeof e) ? !0 : Array.isArray(e) ? e.every((e) => _o(e)) : typeof e == "object" && Object.getPrototypeOf(e) === Object.prototype;
}
// node_modules/svelte-toolbelt/dist/box/box-extras.svelte.js
var vo = Symbol("box"), yo = Symbol("is-writable");
function q(e, t) {
	let n = /* @__PURE__ */ M(e);
	return t ? {
		[vo]: !0,
		[yo]: !0,
		get current() {
			return H(n);
		},
		set current(e) {
			t(e);
		}
	} : {
		[vo]: !0,
		get current() {
			return e();
		}
	};
}
function bo(e) {
	return ho(e) && vo in e;
}
function xo(e) {
	let t = /* @__PURE__ */ I(on(e));
	return {
		[vo]: !0,
		[yo]: !0,
		get current() {
			return H(t);
		},
		set current(e) {
			L(t, e, !0);
		}
	};
}
// node_modules/svelte-toolbelt/dist/utils/compose-handlers.js
function So(...e) {
	return function(t) {
		for (let n of e) if (n) {
			if (t.defaultPrevented) return;
			typeof n == "function" ? n.call(this, t) : n.current?.call(this, t);
		}
	};
}
// node_modules/inline-style-parser/esm/index.mjs
var Co = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g, wo = /\n/g, To = /^\s*/, Eo = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/, Do = /^:\s*/, Oo = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/, ko = /^[;\s]*/, Ao = /^\s+|\s+$/g, jo = "\n", Mo = "/", No = "*", Po = "", Fo = "comment", Io = "declaration";
function Lo(e, t) {
	if (typeof e != "string") throw TypeError("First argument must be a string");
	if (!e) return [];
	t ||= {};
	var n = 1, r = 1;
	function i(e) {
		var t = e.match(wo);
		t && (n += t.length);
		var i = e.lastIndexOf(jo);
		r = ~i ? e.length - i : r + e.length;
	}
	function a() {
		var e = {
			line: n,
			column: r
		};
		return function(t) {
			return t.position = new o(e), l(), t;
		};
	}
	function o(e) {
		this.start = e, this.end = {
			line: n,
			column: r
		}, this.source = t.source;
	}
	o.prototype.content = e;
	function s(i) {
		var a = /* @__PURE__ */ Error(t.source + ":" + n + ":" + r + ": " + i);
		if (a.reason = i, a.filename = t.source, a.line = n, a.column = r, a.source = e, !t.silent) throw a;
	}
	function c(t) {
		var n = t.exec(e);
		if (n) {
			var r = n[0];
			return i(r), e = e.slice(r.length), n;
		}
	}
	function l() {
		c(To);
	}
	function u(e) {
		var t;
		for (e ||= []; t = d();) t !== !1 && e.push(t);
		return e;
	}
	function d() {
		var t = a();
		if (Mo == e.charAt(0) && No == e.charAt(1)) {
			for (var n = 2; Po != e.charAt(n) && (No != e.charAt(n) || Mo != e.charAt(n + 1));) ++n;
			if (n += 2, Po === e.charAt(n - 1)) return s("End of comment missing");
			var o = e.slice(2, n - 2);
			return r += 2, i(o), e = e.slice(n), r += 2, t({
				type: Fo,
				comment: o
			});
		}
	}
	function f() {
		var e = a(), t = c(Eo);
		if (t) {
			if (d(), !c(Do)) return s("property missing ':'");
			var n = c(Oo), r = e({
				type: Io,
				property: Ro(t[0].replace(Co, Po)),
				value: n ? Ro(n[0].replace(Co, Po)) : Po
			});
			return c(ko), r;
		}
	}
	function p() {
		var e = [];
		u(e);
		for (var t; t = f();) t !== !1 && (e.push(t), u(e));
		return e;
	}
	return l(), p();
}
function Ro(e) {
	return e ? e.replace(Ao, Po) : Po;
}
// node_modules/style-to-object/esm/index.mjs
function zo(e, t) {
	let n = null;
	if (!e || typeof e != "string") return n;
	let r = Lo(e), i = typeof t == "function";
	return r.forEach((e) => {
		if (e.type !== "declaration") return;
		let { property: r, value: a } = e;
		i ? t(r, a, e) : a && (n ||= {}, n[r] = a);
	}), n;
}
// node_modules/svelte-toolbelt/dist/utils/strings.js
var Bo = /\d/, Vo = [
	"-",
	"_",
	"/",
	"."
];
function Ho(e = "") {
	if (!Bo.test(e)) return e !== e.toLowerCase();
}
function Uo(e) {
	let t = [], n = "", r, i;
	for (let a of e) {
		let e = Vo.includes(a);
		if (e === !0) {
			t.push(n), n = "", r = void 0;
			continue;
		}
		let o = Ho(a);
		if (i === !1) {
			if (r === !1 && o === !0) {
				t.push(n), n = a, r = o;
				continue;
			}
			if (r === !0 && o === !1 && n.length > 1) {
				let e = n.at(-1);
				t.push(n.slice(0, Math.max(0, n.length - 1))), n = e + a, r = o;
				continue;
			}
		}
		n += a, r = o, i = e;
	}
	return t.push(n), t;
}
function Wo(e) {
	return e ? Uo(e).map((e) => Ko(e)).join("") : "";
}
function Go(e) {
	return qo(Wo(e || ""));
}
function Ko(e) {
	return e ? e[0].toUpperCase() + e.slice(1) : "";
}
function qo(e) {
	return e ? e[0].toLowerCase() + e.slice(1) : "";
}
// node_modules/svelte-toolbelt/dist/utils/css-to-style-obj.js
var Jo = 1e3, Yo = /* @__PURE__ */ new Map();
function Xo(e) {
	let t = Yo.get(e);
	return t === void 0 && (t = e.startsWith("-moz-") || e.startsWith("-webkit-") || e.startsWith("-ms-") || e.startsWith("-o-") ? Wo(e) : e.startsWith("--") ? e : Go(e), Yo.size >= Jo && Yo.clear(), Yo.set(e, t)), t;
}
var Zo = /["'\\{}]|\/\*/, Qo = /^[-\w]+$/;
function $o(e) {
	if (Zo.test(e)) return null;
	let t = [], n = 0, r = 0, i = -1;
	for (let a = 0; a <= e.length; a++) {
		let o = a < e.length ? e.charCodeAt(a) : 59;
		if (o === 40) n++;
		else if (o === 41) {
			if (--n < 0) return null;
		} else if (o === 58) i < 0 && (i = a);
		else if (o === 59) {
			if (n !== 0) return null;
			let o = e.slice(r, a);
			if (i < 0) {
				if (o.trim() || t.length === 0) return null;
			} else {
				let n = e.slice(r, i).trim(), o = e.slice(i + 1, a).trim();
				if (!Qo.test(n) || !o) return null;
				t.push(n, o);
			}
			r = a + 1, i = -1;
		}
	}
	return t;
}
function es(e, t) {
	let n = $o(t);
	if (n) for (let t = 0; t < n.length; t += 2) e[Xo(n[t])] = n[t + 1];
	else zo(t, (t, n) => {
		e[Xo(t)] = n;
	});
}
function ts(e) {
	if (!e) return {};
	let t = {};
	return es(t, e), t;
}
// node_modules/svelte-toolbelt/dist/utils/execute-callbacks.js
function ns(...e) {
	return (...t) => {
		for (let n of e) typeof n == "function" && n(...t);
	};
}
// node_modules/svelte-toolbelt/dist/utils/style-to-css.js
function rs(e, t) {
	let n = RegExp(e, "g");
	return (e) => {
		if (typeof e != "string") throw TypeError(`expected an argument of type string, but got ${typeof e}`);
		return e.match(n) ? e.replace(n, t) : e;
	};
}
var is = rs(/[A-Z]/, (e) => `-${e.toLowerCase()}`), as = /* @__PURE__ */ new Map();
function os(e) {
	let t = as.get(e);
	return t === void 0 && (t = is(e), as.size >= 1e3 && as.clear(), as.set(e, t)), t;
}
function ss(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError(`expected an argument of type object, but got ${typeof e}`);
	let t = "";
	for (let n of Object.keys(e)) {
		let r = e[n];
		r != null && r !== "" && (t += `${t ? "\n" : ""}${os(n)}: ${r};`);
	}
	return t;
}
// node_modules/svelte-toolbelt/dist/utils/style.js
function cs(e = {}) {
	return ss(e).replace("\n", " ");
}
var ls = new Set(/* @__PURE__ */ "onabort.onanimationcancel.onanimationend.onanimationiteration.onanimationstart.onauxclick.onbeforeinput.onbeforetoggle.onblur.oncancel.oncanplay.oncanplaythrough.onchange.onclick.onclose.oncompositionend.oncompositionstart.oncompositionupdate.oncontextlost.oncontextmenu.oncontextrestored.oncopy.oncuechange.oncut.ondblclick.ondrag.ondragend.ondragenter.ondragleave.ondragover.ondragstart.ondrop.ondurationchange.onemptied.onended.onerror.onfocus.onfocusin.onfocusout.onformdata.ongotpointercapture.oninput.oninvalid.onkeydown.onkeypress.onkeyup.onload.onloadeddata.onloadedmetadata.onloadstart.onlostpointercapture.onmousedown.onmouseenter.onmouseleave.onmousemove.onmouseout.onmouseover.onmouseup.onpaste.onpause.onplay.onplaying.onpointercancel.onpointerdown.onpointerenter.onpointerleave.onpointermove.onpointerout.onpointerover.onpointerup.onprogress.onratechange.onreset.onresize.onscroll.onscrollend.onsecuritypolicyviolation.onseeked.onseeking.onselect.onselectionchange.onselectstart.onslotchange.onstalled.onsubmit.onsuspend.ontimeupdate.ontoggle.ontouchcancel.ontouchend.ontouchmove.ontouchstart.ontransitioncancel.ontransitionend.ontransitionrun.ontransitionstart.onvolumechange.onwaiting.onwebkitanimationend.onwebkitanimationiteration.onwebkitanimationstart.onwebkittransitionend.onwheel".split("."));
// node_modules/svelte-toolbelt/dist/utils/merge-props.js
function us(e) {
	return ls.has(e);
}
function ds(...e) {
	let t = { ...e[0] };
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		if (r) {
			for (let e of Object.keys(r)) {
				let n = t[e], i = r[e], a = typeof n == "function", o = typeof i == "function";
				if (a && o && us(e)) t[e] = So(n, i);
				else if (a && o) t[e] = ns(n, i);
				else if (e === "class") {
					let r = _o(n), a = _o(i);
					r && a ? t[e] = Ta(n, i) : r ? t[e] = Ta(n) : a && (t[e] = Ta(i));
				} else if (e === "style") {
					let r = typeof n == "object", a = typeof i == "object", o = typeof n == "string", s = typeof i == "string";
					if (r && a) t[e] = {
						...n,
						...i
					};
					else if (r && s) {
						let r = ts(i);
						t[e] = {
							...n,
							...r
						};
					} else if (o && a) t[e] = {
						...ts(n),
						...i
					};
					else if (o && s) {
						let r = ts(n), a = ts(i);
						t[e] = {
							...r,
							...a
						};
					} else r ? t[e] = n : a ? t[e] = i : o ? t[e] = n : s && (t[e] = i);
				} else t[e] = i === void 0 ? n : i;
			}
			for (let e of Object.getOwnPropertySymbols(r)) {
				let n = t[e], i = r[e];
				t[e] = i === void 0 ? n : i;
			}
		}
	}
	return typeof t.style == "object" && (t.style = cs(t.style).replaceAll("\n", " ")), t.hidden === !1 && (t.hidden = void 0, delete t.hidden), t.disabled === !1 && (t.disabled = void 0, delete t.disabled), t;
}
// node_modules/runed/dist/internal/configurable-globals.js
var fs = typeof window < "u" ? window : void 0;
typeof window < "u" && window.document, typeof window < "u" && window.navigator, typeof window < "u" && window.location;
// node_modules/runed/dist/internal/utils/dom.js
function ps(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot;) {
		let e = t.shadowRoot.activeElement;
		if (e === t) break;
		t = e;
	}
	return t;
}
// node_modules/svelte/src/reactivity/map.js
var ms = class extends Map {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ I(0);
	#n = /* @__PURE__ */ I(0);
	#r = Xr || -1;
	constructor(e) {
		if (super(), e) {
			for (var [t, n] of e) super.set(t, n);
			this.#n.v = super.size;
		}
	}
	#i(e) {
		return Xr === this.#r ? /* @__PURE__ */ I(e) : Jt(e);
	}
	has(e) {
		var t = this.#e, n = t.get(e);
		if (n === void 0) {
			if (super.has(e)) n = this.#i(0), t.set(e, n);
			else return H(this.#t), !1;
		}
		return H(n), !0;
	}
	forEach(e, t) {
		H(this.#t), super.forEach(e, t);
	}
	get(e) {
		var t = this.#e, n = t.get(e);
		if (n === void 0) {
			if (super.has(e)) n = this.#i(0), t.set(e, n);
			else {
				H(this.#t);
				return;
			}
		}
		return H(n), super.get(e);
	}
	getOrInsert(e, t) {
		return super.has(e) || this.set(e, t), this.get(e);
	}
	getOrInsertComputed(e, t) {
		return super.has(e) || (Yt(this.#t), this.set(e, t(e))), this.get(e);
	}
	set(e, t) {
		var n = this.#e.get(e), r = super.get(e), i = super.has(e);
		Yt(this.#t);
		var a = super.set(e, t);
		return i && r === t || (i ? n !== void 0 && nn(n) : Xt(this.#n, super.size), nn(this.#t)), a;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		Yt(this.#t);
		var r = super.delete(e);
		return r && (n !== void 0 && (t.delete(e), Xt(n, -1)), Xt(this.#n, super.size), nn(this.#t)), r;
	}
	clear() {
		if (Yt(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			Xt(this.#n, 0);
			for (var t of e.values()) Xt(t, -1);
			e.clear(), nn(this.#t);
		}
	}
	keys() {
		return H(this.#n), super.keys();
	}
	values() {
		return H(this.#t), super.values();
	}
	entries() {
		return H(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return H(this.#n), super.size;
	}
};
new class {
	#e;
	#t;
	constructor(e = {}) {
		let { window: t = fs, document: n = t?.document } = e;
		t !== void 0 && (this.#e = n, this.#t = da((e) => {
			let n = Xi(t, "focusin", e), r = Xi(t, "focusout", e);
			return () => {
				n(), r();
			};
		}));
	}
	get current() {
		return this.#t?.(), this.#e ? ps(this.#e) : null;
	}
}();
// node_modules/runed/dist/utilities/context/context.js
var hs = class {
	#e;
	#t;
	constructor(e) {
		this.#e = e, this.#t = Symbol(e);
	}
	get key() {
		return this.#t;
	}
	exists() {
		return $e(this.#t);
	}
	get() {
		let e = Ze(this.#t);
		if (e === void 0) throw Error(`Context "${this.#e}" not found`);
		return e;
	}
	getOr(e) {
		let t = Ze(this.#t);
		return t === void 0 ? e : t;
	}
	set(e) {
		return Qe(this.#t, e);
	}
};
// node_modules/runed/dist/utilities/watch/watch.svelte.js
function gs(e, t) {
	switch (e) {
		case "post":
			sr(t);
			break;
		case "pre": lr(t);
	}
}
function _s(e, t, n, r = {}) {
	let { lazy: i = !1 } = r, a = !i, o = Array.isArray(e) ? [] : void 0;
	gs(t, () => {
		let t = Array.isArray(e) ? e.map((e) => e()) : e();
		if (!a) {
			a = !0, o = t;
			return;
		}
		let r = Fi(() => n(t, o));
		return o = t, r;
	});
}
function vs(e, t, n) {
	_s(e, "post", t, n);
}
vs.pre = function(e, t, n) {
	_s(e, "pre", t, n);
};
// node_modules/svelte-toolbelt/dist/utils/on-destroy-effect.svelte.js
function ys(e) {
	sr(() => () => {
		e();
	});
}
// node_modules/svelte-toolbelt/dist/utils/after-sleep.js
function bs(e, t) {
	return setTimeout(t, e);
}
// node_modules/svelte-toolbelt/dist/utils/after-tick.js
function xs(e) {
	Ai().then(e);
}
// node_modules/svelte-toolbelt/dist/utils/dom.js
var Ss = 1, Cs = 9, ws = 11;
function Ts(e) {
	return ho(e) && e.nodeType === Ss && typeof e.nodeName == "string";
}
function Es(e) {
	return ho(e) && e.nodeType === Cs;
}
function Ds(e) {
	return ho(e) && e.constructor?.name === "VisualViewport";
}
function Os(e) {
	return ho(e) && e.nodeType !== void 0;
}
function ks(e) {
	return Os(e) && e.nodeType === ws && "host" in e;
}
function As(e, t) {
	if (!e || !t || !Ts(e) || !Ts(t)) return !1;
	let n = t.getRootNode?.();
	if (e === t || e.contains(t)) return !0;
	if (n && ks(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function js(e) {
	return Es(e) ? e : Ds(e) ? e.document : e?.ownerDocument ?? document;
}
function Ms(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot;) {
		let e = t.shadowRoot.activeElement;
		if (e === t) break;
		t = e;
	}
	return t;
}
// node_modules/svelte-toolbelt/dist/utils/dom-context.svelte.js
var Ns = class {
	element;
	#e = /* @__PURE__ */ M(() => this.element.current ? this.element.current.getRootNode() ?? document : document);
	get root() {
		return H(this.#e);
	}
	set root(e) {
		L(this.#e, e);
	}
	constructor(e) {
		this.element = typeof e == "function" ? q(e) : e;
	}
	getDocument = () => js(this.root);
	getWindow = () => this.getDocument().defaultView ?? window;
	getActiveElement = () => Ms(this.root);
	isActiveElement = (e) => e === this.getActiveElement();
	getElementById(e) {
		return this.root.getElementById(e);
	}
	querySelector = (e) => this.root ? this.root.querySelector(e) : null;
	querySelectorAll = (e) => this.root ? this.root.querySelectorAll(e) : [];
	setTimeout = (e, t) => this.getWindow().setTimeout(e, t);
	clearTimeout = (e) => this.getWindow().clearTimeout(e);
};
// node_modules/svelte-toolbelt/dist/utils/attach-ref.js
function Ps(e, t) {
	return { [Ii()]: (n) => bo(e) ? (e.current = n, Fi(() => t?.(n)), () => {
		"isConnected" in n && n.isConnected || (e.current = null, t?.(null));
	}) : (e(n), Fi(() => t?.(n)), () => {
		"isConnected" in n && n.isConnected || (e(null), t?.(null));
	}) };
}
// node_modules/bits-ui/dist/internal/attrs.js
function Fs(e) {
	return e ? "" : void 0;
}
function Is(e) {
	return e ? "open" : "closed";
}
function Ls(e) {
	return e === "starting" ? { "data-starting-style": "" } : e === "ending" ? { "data-ending-style": "" } : {};
}
var Rs = class {
	#e;
	#t;
	attrs;
	constructor(e) {
		this.#e = e.getVariant ? e.getVariant() : null, this.#t = this.#e ? `data-${this.#e}-` : `data-${e.component}-`, this.getAttr = this.getAttr.bind(this), this.selector = this.selector.bind(this), this.attrs = Object.fromEntries(e.parts.map((e) => [e, this.getAttr(e)]));
	}
	getAttr(e, t) {
		return t ? `data-${t}-${e}` : `${this.#t}${e}`;
	}
	selector(e, t) {
		return `[${this.getAttr(e, t)}]`;
	}
};
function zs(e) {
	let t = new Rs(e);
	return {
		...t.attrs,
		selector: t.selector,
		getAttr: t.getAttr
	};
}
// node_modules/bits-ui/dist/internal/is.js
var Bs = typeof document < "u", Vs = Hs();
function Hs() {
	return Bs && window?.navigator?.userAgent && (/iP(ad|hone|od)/.test(window.navigator.userAgent) || window?.navigator?.maxTouchPoints > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Us(e) {
	return e instanceof HTMLElement;
}
function Ws(e) {
	return e instanceof Element || e instanceof SVGElement;
}
// node_modules/bits-ui/dist/internal/animations-complete.js
var Gs = class {
	#e;
	#t = null;
	#n = null;
	#r = 0;
	constructor(e) {
		this.#e = e, ys(() => this.#i());
	}
	#i() {
		this.#t !== null && (window.cancelAnimationFrame(this.#t), this.#t = null), this.#n?.disconnect(), this.#n = null, this.#r++;
	}
	run(e) {
		this.#i();
		let t = this.#r, n = () => {
			t === this.#r && this.#a(e);
		}, r = () => {
			if (t !== this.#r) return;
			let i = this.#e.ref.current;
			if (!i) return;
			if (typeof i.getAnimations != "function") {
				this.#a(e);
				return;
			}
			let a = i.getAnimations();
			a.length === 0 ? n() : Promise.all(a.map((e) => e.finished)).then(() => {
				n();
			}).catch(() => {
				t === this.#r && (i.getAnimations().some((e) => e.pending || e.playState !== "finished") ? r() : n());
			});
		}, i = () => {
			this.#t = window.requestAnimationFrame(() => {
				this.#t = null, r();
			});
		};
		this.#e.afterTick.current ? this.#t = window.requestAnimationFrame(() => {
			this.#t = null;
			let e = "data-starting-style", n = this.#e.ref.current;
			n && (n.hasAttribute(e) ? (this.#n = new MutationObserver(() => {
				t === this.#r && (n.hasAttribute(e) || (this.#n?.disconnect(), this.#n = null, i()));
			}), this.#n.observe(n, {
				attributes: !0,
				attributeFilter: [e]
			})) : i());
		}) : i();
	}
	#a(e) {
		let t = this.#r, n = () => {
			t === this.#r && e();
		};
		this.#e.afterTick.current ? xs(n) : n();
	}
}, Ks = class {
	#e;
	#t;
	#n;
	#r = /* @__PURE__ */ I(!1);
	#i = /* @__PURE__ */ I(void 0);
	#a = !1;
	#o = null;
	constructor(e) {
		this.#e = e, L(this.#r, e.open.current, !0), this.#t = e.enabled ?? !0, this.#n = new Gs({
			ref: this.#e.ref,
			afterTick: this.#e.open
		}), ys(() => this.#s()), vs(() => this.#e.open.current, (e) => {
			this.#a ? (this.#s(), !e && this.#e.shouldSkipExitAnimation?.() ? (L(this.#r, !1), L(this.#i, void 0), this.#e.onComplete?.()) : (e && L(this.#r, !0), L(this.#i, e ? "starting" : "ending", !0), e && (this.#o = window.requestAnimationFrame(() => {
				this.#o = null, this.#e.open.current && L(this.#i, void 0);
			})), this.#t ? this.#n.run(() => {
				e === this.#e.open.current && (this.#e.open.current || L(this.#r, !1), L(this.#i, void 0), this.#e.onComplete?.());
			}) : (e || L(this.#r, !1), L(this.#i, void 0), this.#e.onComplete?.()))) : this.#a = !0;
		});
	}
	get shouldRender() {
		return H(this.#r);
	}
	get transitionStatus() {
		return H(this.#i);
	}
	#s() {
		this.#o !== null && (window.cancelAnimationFrame(this.#o), this.#o = null);
	}
};
// node_modules/bits-ui/dist/internal/noop.js
function qs() {}
// node_modules/bits-ui/dist/internal/create-id.js
function Js(e, t) {
	return t === void 0 ? `bits-${e}` : `bits-${e}-${t}`;
}
// node_modules/bits-ui/dist/bits/dialog/dialog.svelte.js
var Ys = zs({
	component: "dialog",
	parts: [
		"content",
		"trigger",
		"overlay",
		"title",
		"description",
		"close",
		"cancel",
		"action"
	]
}), Xs = new hs("Dialog.Root | AlertDialog.Root"), Zs = class e {
	static create(t) {
		let n = Xs.getOr(null);
		return Xs.set(new e(t, n));
	}
	opts;
	#e = /* @__PURE__ */ I(null);
	get triggerNode() {
		return H(this.#e);
	}
	set triggerNode(e) {
		L(this.#e, e, !0);
	}
	#t = /* @__PURE__ */ I(null);
	get contentNode() {
		return H(this.#t);
	}
	set contentNode(e) {
		L(this.#t, e, !0);
	}
	#n = /* @__PURE__ */ I(null);
	get overlayNode() {
		return H(this.#n);
	}
	set overlayNode(e) {
		L(this.#n, e, !0);
	}
	#r = /* @__PURE__ */ I(null);
	get descriptionNode() {
		return H(this.#r);
	}
	set descriptionNode(e) {
		L(this.#r, e, !0);
	}
	#i = /* @__PURE__ */ I(void 0);
	get contentId() {
		return H(this.#i);
	}
	set contentId(e) {
		L(this.#i, e, !0);
	}
	#a = /* @__PURE__ */ I(void 0);
	get titleId() {
		return H(this.#a);
	}
	set titleId(e) {
		L(this.#a, e, !0);
	}
	#o = /* @__PURE__ */ I(void 0);
	get triggerId() {
		return H(this.#o);
	}
	set triggerId(e) {
		L(this.#o, e, !0);
	}
	#s = /* @__PURE__ */ I(void 0);
	get descriptionId() {
		return H(this.#s);
	}
	set descriptionId(e) {
		L(this.#s, e, !0);
	}
	#c = /* @__PURE__ */ I(null);
	get cancelNode() {
		return H(this.#c);
	}
	set cancelNode(e) {
		L(this.#c, e, !0);
	}
	#l = /* @__PURE__ */ I(0);
	get nestedOpenCount() {
		return H(this.#l);
	}
	set nestedOpenCount(e) {
		L(this.#l, e, !0);
	}
	depth;
	parent;
	contentPresence;
	overlayPresence;
	constructor(e, t) {
		this.opts = e, this.parent = t, this.depth = t ? t.depth + 1 : 0, this.handleOpen = this.handleOpen.bind(this), this.handleClose = this.handleClose.bind(this), this.contentPresence = new Ks({
			ref: q(() => this.contentNode),
			open: this.opts.open,
			enabled: !0,
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			}
		}), this.overlayPresence = new Ks({
			ref: q(() => this.overlayNode),
			open: this.opts.open,
			enabled: !0
		}), vs(() => this.opts.open.current, (e) => {
			this.parent && (e ? this.parent.incrementNested() : this.parent.decrementNested());
		}, { lazy: !0 }), ys(() => {
			this.opts.open.current && this.parent?.decrementNested();
		});
	}
	handleOpen() {
		this.opts.open.current || (this.opts.open.current = !0);
	}
	handleClose() {
		this.opts.open.current && (this.opts.open.current = !1);
	}
	getBitsAttr = (e) => Ys.getAttr(e, this.opts.variant.current);
	incrementNested() {
		this.nestedOpenCount++, this.parent?.incrementNested();
	}
	decrementNested() {
		this.nestedOpenCount !== 0 && (this.nestedOpenCount--, this.parent?.decrementNested());
	}
	#u = /* @__PURE__ */ M(() => ({ "data-state": Is(this.opts.open.current) }));
	get sharedProps() {
		return H(this.#u);
	}
	set sharedProps(e) {
		L(this.#u, e);
	}
}, Qs = class e {
	static create(t) {
		return new e(t, Xs.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = Ps(this.opts.ref);
	}
	#e = /* @__PURE__ */ M(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("action")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return H(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, $s = class e {
	static create(t) {
		return new e(t, Xs.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.titleId = this.opts.id.current, this.attachment = Ps(this.opts.ref), vs.pre(() => this.opts.id.current, (e) => {
			this.root.titleId = e;
		});
	}
	#e = /* @__PURE__ */ M(() => ({
		id: this.opts.id.current,
		role: "heading",
		"aria-level": this.opts.level.current,
		[this.root.getBitsAttr("title")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return H(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, ec = class e {
	static create(t) {
		return new e(t, Xs.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.descriptionId = this.opts.id.current, this.attachment = Ps(this.opts.ref, (e) => {
			this.root.descriptionNode = e;
		}), vs.pre(() => this.opts.id.current, (e) => {
			this.root.descriptionId = e;
		});
	}
	#e = /* @__PURE__ */ M(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("description")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return H(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, tc = class e {
	static create(t) {
		return new e(t, Xs.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = Ps(this.opts.ref, (e) => {
			this.root.contentNode = e, this.root.contentId = e?.id;
		});
	}
	#e = /* @__PURE__ */ M(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return H(this.#e);
	}
	set snippetProps(e) {
		L(this.#e, e);
	}
	#t = /* @__PURE__ */ M(() => ({
		id: this.opts.id.current,
		role: this.root.opts.variant.current === "alert-dialog" ? "alertdialog" : "dialog",
		"aria-modal": "true",
		"aria-describedby": this.root.descriptionId,
		"aria-labelledby": this.root.titleId,
		[this.root.getBitsAttr("content")]: "",
		style: {
			pointerEvents: "auto",
			outline: this.root.opts.variant.current === "alert-dialog" ? "none" : void 0,
			"--bits-dialog-depth": this.root.depth,
			"--bits-dialog-nested-count": this.root.nestedOpenCount,
			contain: "layout style"
		},
		tabindex: this.root.opts.variant.current === "alert-dialog" ? -1 : void 0,
		"data-nested-open": Fs(this.root.nestedOpenCount > 0),
		"data-nested": Fs(this.root.parent !== null),
		...Ls(this.root.contentPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return H(this.#t);
	}
	set props(e) {
		L(this.#t, e);
	}
	get shouldRender() {
		return this.root.contentPresence.shouldRender;
	}
}, nc = class e {
	static create(t) {
		return new e(t, Xs.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = Ps(this.opts.ref, (e) => this.root.overlayNode = e);
	}
	#e = /* @__PURE__ */ M(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return H(this.#e);
	}
	set snippetProps(e) {
		L(this.#e, e);
	}
	#t = /* @__PURE__ */ M(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("overlay")]: "",
		style: {
			pointerEvents: "auto",
			"--bits-dialog-depth": this.root.depth,
			"--bits-dialog-nested-count": this.root.nestedOpenCount
		},
		"data-nested-open": Fs(this.root.nestedOpenCount > 0),
		"data-nested": Fs(this.root.parent !== null),
		...Ls(this.root.overlayPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return H(this.#t);
	}
	set props(e) {
		L(this.#t, e);
	}
	get shouldRender() {
		return this.root.overlayPresence.shouldRender;
	}
}, rc = class e {
	static create(t) {
		return new e(t, Xs.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = Ps(this.opts.ref, (e) => this.root.cancelNode = e), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || e.button > 0 || this.root.handleClose();
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.root.handleClose());
	}
	#e = /* @__PURE__ */ M(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("cancel")]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		tabindex: 0,
		disabled: this.opts.disabled.current,
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return H(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
};
// node_modules/bits-ui/dist/bits/alert-dialog/components/alert-dialog.svelte
function ic(e, t) {
	A(t, !0);
	let n = K(t, "open", 15, !1), r = K(t, "onOpenChange", 3, qs), i = K(t, "onOpenChangeComplete", 3, qs);
	Zs.create({
		variant: q(() => "alert-dialog"),
		open: q(() => n(), (e) => {
			n(e), r()(e);
		}),
		onOpenChangeComplete: q(() => i())
	});
	var a = U();
	G(R(a), () => t.children ?? f), W(e, a), j();
}
// node_modules/bits-ui/dist/bits/dialog/components/dialog-title.svelte
var ac = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"level"
]), oc = /* @__PURE__ */ ca("<div><!></div>");
function sc(e, t) {
	let n = ua();
	A(t, !0);
	let r = K(t, "id", 19, () => Js(n)), i = K(t, "ref", 15, null), a = K(t, "level", 3, 2), o = /* @__PURE__ */ uo(t, ac), s = $s.create({
		id: q(() => r()),
		level: q(() => a()),
		ref: q(() => i(), (e) => i(e))
	}), c = /* @__PURE__ */ M(() => ds(o, s.props));
	var l = U(), u = R(l), d = (e) => {
		var n = U();
		G(R(n), () => t.child, () => ({ props: H(c) })), W(e, n);
	}, p = (e) => {
		var n = oc();
		to(n, () => ({ ...H(c) })), G(vn(n), () => t.children ?? f), Se(n), W(e, n);
	};
	xa(u, (e) => {
		t.child ? e(d) : e(p, -1);
	}), W(e, l), j();
}
// node_modules/bits-ui/dist/bits/alert-dialog/components/alert-dialog-action.svelte
var cc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref"
]), lc = /* @__PURE__ */ ca("<button><!></button>");
function uc(e, t) {
	let n = ua();
	A(t, !0);
	let r = K(t, "id", 19, () => Js(n)), i = K(t, "ref", 15, null), a = /* @__PURE__ */ uo(t, cc), o = Qs.create({
		id: q(() => r()),
		ref: q(() => i(), (e) => i(e))
	}), s = /* @__PURE__ */ M(() => ds(a, o.props));
	var c = U(), l = R(c), u = (e) => {
		var n = U();
		G(R(n), () => t.child, () => ({ props: H(s) })), W(e, n);
	}, d = (e) => {
		var n = lc();
		to(n, () => ({ ...H(s) })), G(vn(n), () => t.children ?? f), Se(n), W(e, n);
	};
	xa(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), W(e, c), j();
}
// node_modules/bits-ui/dist/bits/alert-dialog/components/alert-dialog-cancel.svelte
var dc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"disabled"
]), fc = /* @__PURE__ */ ca("<button><!></button>");
function pc(e, t) {
	let n = ua();
	A(t, !0);
	let r = K(t, "id", 19, () => Js(n)), i = K(t, "ref", 15, null), a = K(t, "disabled", 3, !1), o = /* @__PURE__ */ uo(t, dc), s = rc.create({
		id: q(() => r()),
		ref: q(() => i(), (e) => i(e)),
		disabled: q(() => !!a())
	}), c = /* @__PURE__ */ M(() => ds(o, s.props));
	var l = U(), u = R(l), d = (e) => {
		var n = U();
		G(R(n), () => t.child, () => ({ props: H(c) })), W(e, n);
	}, p = (e) => {
		var n = fc();
		to(n, () => ({ ...H(c) })), G(vn(n), () => t.children ?? f), Se(n), W(e, n);
	};
	xa(u, (e) => {
		t.child ? e(d) : e(p, -1);
	}), W(e, l), j();
}
// node_modules/bits-ui/dist/bits/utilities/portal/portal-consumer.svelte
function mc(e, t) {
	var n = U();
	Ca(R(n), () => t.children, (e) => {
		var n = U();
		G(R(n), () => t.children ?? f), W(e, n);
	}), W(e, n);
}
// node_modules/bits-ui/dist/bits/utilities/config/bits-config.js
var hc = new hs("BitsConfig");
function gc() {
	let e = new _c(null, {});
	return hc.getOr(e).opts;
}
var _c = class {
	opts;
	constructor(e, t) {
		let n = vc(e, t);
		this.opts = {
			defaultPortalTo: n((e) => e.defaultPortalTo),
			defaultLocale: n((e) => e.defaultLocale)
		};
	}
};
function vc(e, t) {
	return (n) => q(() => {
		let r = n(t)?.current;
		if (r !== void 0) return r;
		if (e !== null) return n(e.opts)?.current;
	});
}
// node_modules/bits-ui/dist/bits/utilities/config/prop-resolvers.js
function yc(e, t) {
	return (n) => {
		let r = gc();
		return q(() => {
			let i = n();
			if (i !== void 0) return i;
			let a = e(r).current;
			return a === void 0 ? t : a;
		});
	};
}
var bc = yc((e) => e.defaultPortalTo, "body");
// node_modules/bits-ui/dist/bits/utilities/portal/portal.svelte
function xc(e, t) {
	A(t, !0);
	let n = bc(() => t.to), r = et(), i = /* @__PURE__ */ M(a);
	function a() {
		if (!Bs || t.disabled) return null;
		let e = null;
		return e = typeof n.current == "string" ? document.querySelector(n.current) : n.current, e;
	}
	let o;
	function s() {
		o &&= (ya(o), null);
	}
	vs([() => H(i), () => t.disabled], ([e, n]) => {
		if (!e || n) s();
		else return o = ha(mc, {
			target: e,
			props: { children: t.children },
			context: r
		}), () => {
			s();
		};
	});
	var c = U(), l = R(c), u = (e) => {
		var n = U();
		G(R(n), () => t.children ?? f), W(e, n);
	};
	xa(l, (e) => {
		t.disabled && e(u);
	}), W(e, c), j();
}
// node_modules/bits-ui/dist/internal/debounce.js
function Sc(e, t = 500) {
	let n = null, r = null, i = (...e) => {
		i.destroy(), r = e, n = setTimeout(i.flush, t);
	};
	return i.flush = () => {
		if (r === null) return;
		let t = r;
		i.destroy(), e(...t);
	}, i.destroy = () => {
		n !== null && (clearTimeout(n), n = null), r = null;
	}, i;
}
// node_modules/bits-ui/dist/internal/elements.js
function Cc(e, t) {
	return e === t || e.contains(t);
}
function wc(e) {
	return e?.ownerDocument ?? document;
}
// node_modules/bits-ui/dist/internal/dom.js
function Tc(e, t) {
	let { clientX: n, clientY: r } = e, i = t.getBoundingClientRect();
	return n < i.left || n > i.right || r < i.top || r > i.bottom;
}
// node_modules/bits-ui/dist/bits/menu/context-menu-attributes.js
var Ec = "data-context-menu-trigger", Dc = "data-context-menu-content";
// node_modules/bits-ui/dist/bits/utilities/dismissible-layer/use-dismissable-layer.svelte.js
globalThis.bitsDismissableLayers ??= /* @__PURE__ */ new Map();
var Oc = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	#e;
	#t;
	#n = { pointerdown: !1 };
	#r = !1;
	#i = null;
	#a = !1;
	#o = void 0;
	#s;
	#c = qs;
	#l = !1;
	constructor(e) {
		this.opts = e, this.#t = e.interactOutsideBehavior, this.#e = e.onInteractOutside, this.#s = e.onFocusOutside;
		let t = qs, n = null, r = () => {
			n = null, this.#y(), globalThis.bitsDismissableLayers.delete(this), this.#m.destroy(), this.#c(), t();
		};
		vs([() => this.opts.enabled.current, () => this.opts.ref.current], ([e, i]) => {
			let a = e ? i : null;
			n !== a && (r(), a && (n = a, this.#o = wc(a), globalThis.bitsDismissableLayers.set(this, this.#t), t = this.#d()));
		}), ys(() => {
			this.#l = !0, r();
		});
	}
	#u = (e) => {
		e.defaultPrevented || this.#l || !this.opts.ref.current || xs(() => {
			this.#l || this.opts.ref.current && !this.#v(e.target) && e.target && !this.#a && this.#s.current?.(e);
		});
	};
	#d() {
		let e = this.#o, t = (e) => {
			Fi(() => {
				this.#m.flush(), this.#h(e), this.#_(e);
			});
		}, n = (e) => {
			e.cancelBubble || e !== this.#i || (this.#g(e), e.pointerType === "touch" ? (this.#m.destroy(), this.#p(e)) : this.#m(e));
		};
		return e.addEventListener("pointerdown", t, !0), e.addEventListener("pointerdown", n), ns(() => e.removeEventListener("pointerdown", t, !0), () => e.removeEventListener("pointerdown", n), Xi(e, "focusin", this.#u));
	}
	#f = (e) => {
		let t = e;
		t.defaultPrevented && (t = Mc(e)), this.#e.current(e);
	};
	#p = (e) => {
		if (!this.opts.ref.current) {
			this.#c();
			return;
		}
		let t = this.opts.isValidEvent.current(e, this.opts.ref.current) || jc(e, this.opts.ref.current);
		if (!this.#r || this.#b() || !t) {
			this.#c();
			return;
		}
		let n = e;
		if (n.defaultPrevented && (n = Mc(n)), this.#t.current !== "close" && this.#t.current !== "defer-otherwise-close") this.#c();
		else if (e.pointerType === "touch") {
			this.#c();
			let e = null, t = qs, n = (e) => {
				t(), this.#f(e);
			};
			t = ns(Xi(this.#o, "click", n, { once: !0 }), Xi(this.#o, "click", (t) => {
				e = setTimeout(() => n(t), 0);
			}, {
				once: !0,
				capture: !0
			}), () => {
				e !== null && clearTimeout(e), e = null;
			}), this.#c = t;
		} else this.#e.current(n);
	};
	#m = Sc(this.#p, 10);
	#h = (e) => {
		this.#n[e.type] = !0;
	};
	#g = (e) => {
		this.#n[e.type] = !1;
	};
	#_ = (e) => {
		this.#i = e, this.opts.ref.current && (this.#r = Ac(this.opts.ref.current));
	};
	#v = (e) => this.opts.ref.current ? Cc(this.opts.ref.current, e) : !1;
	#y = () => {
		for (let e in this.#n) this.#n[e] = !1;
		this.#r = !1, this.#i = null;
	};
	#b() {
		return Object.values(this.#n).some(Boolean);
	}
	#x = () => {
		this.#a = !0;
	};
	#S = () => {
		this.#a = !1;
	};
	props = {
		onfocuscapture: this.#x,
		onblurcapture: this.#S
	};
};
function kc(e = [...globalThis.bitsDismissableLayers]) {
	return e.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
}
function Ac(e) {
	let t = [...globalThis.bitsDismissableLayers], n = kc(t);
	if (n) return n[0].opts.ref.current === e;
	let [r] = t[0];
	return r.opts.ref.current === e;
}
function jc(e, t) {
	let n = e.target;
	if (!Ws(n)) return !1;
	let r = !!n.closest(`[${Ec}]`), i = !!t.closest(`[${Dc}]`);
	return "button" in e && e.button > 0 && !r ? !1 : "button" in e && e.button === 0 && r && i ? !0 : r && i ? !1 : wc(n).documentElement.contains(n) && !Cc(t, n) && Tc(e, t);
}
function Mc(e) {
	let t = e.currentTarget, n = e.target, r;
	r = e instanceof PointerEvent ? new PointerEvent(e.type, e) : new PointerEvent("pointerdown", e);
	let i = !1;
	return new Proxy(r, { get: (r, a) => a === "currentTarget" ? t : a === "target" ? n : a === "preventDefault" ? () => {
		i = !0, typeof r.preventDefault == "function" && r.preventDefault();
	} : a === "defaultPrevented" ? i : a in r ? r[a] : e[a] });
}
// node_modules/bits-ui/dist/bits/utilities/dismissible-layer/dismissible-layer.svelte
function Nc(e, t) {
	A(t, !0);
	let n = K(t, "interactOutsideBehavior", 3, "close"), r = K(t, "onInteractOutside", 3, qs), i = K(t, "onFocusOutside", 3, qs), a = K(t, "isValidEvent", 3, () => !1), o = Oc.create({
		id: q(() => t.id),
		interactOutsideBehavior: q(() => n()),
		onInteractOutside: q(() => r()),
		enabled: q(() => t.enabled),
		onFocusOutside: q(() => i()),
		isValidEvent: q(() => a()),
		ref: t.ref
	});
	var s = U();
	G(R(s), () => t.children ?? f, () => ({ props: o.props })), W(e, s), j();
}
// node_modules/bits-ui/dist/bits/utilities/escape-layer/use-escape-layer.svelte.js
globalThis.bitsEscapeLayers ??= /* @__PURE__ */ new Map();
var Pc = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	constructor(e) {
		this.opts = e, this.domContext = new Ns(this.opts.ref);
		let t = qs;
		vs(() => e.enabled.current, (n) => (n && (globalThis.bitsEscapeLayers.set(this, e.escapeKeydownBehavior), t = this.#e()), () => {
			t(), globalThis.bitsEscapeLayers.delete(this);
		}));
	}
	#e = () => Xi(this.domContext.getDocument(), "keydown", this.#t, { passive: !1 });
	#t = (e) => {
		if (e.key !== "Escape" || !Fc(this)) return;
		let t = new KeyboardEvent(e.type, e);
		e.preventDefault();
		let n = this.opts.escapeKeydownBehavior.current;
		(n === "close" || n === "defer-otherwise-close") && this.opts.onEscapeKeydown.current(t);
	};
};
function Fc(e) {
	let t = [...globalThis.bitsEscapeLayers], n = t.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
	if (n) return n[0] === e;
	let [r] = t[0];
	return r === e;
}
// node_modules/bits-ui/dist/bits/utilities/escape-layer/escape-layer.svelte
function Ic(e, t) {
	A(t, !0);
	let n = K(t, "escapeKeydownBehavior", 3, "close"), r = K(t, "onEscapeKeydown", 3, qs);
	Pc.create({
		escapeKeydownBehavior: q(() => n()),
		onEscapeKeydown: q(() => r()),
		enabled: q(() => t.enabled),
		ref: t.ref
	});
	var i = U();
	G(R(i), () => t.children ?? f), W(e, i), j();
}
// node_modules/bits-ui/dist/bits/utilities/focus-scope/focus-scope-manager.js
var Lc = class e {
	static instance;
	#e = xo([]);
	#t = /* @__PURE__ */ new WeakMap();
	#n = /* @__PURE__ */ new WeakMap();
	static getInstance() {
		return this.instance ||= new e(), this.instance;
	}
	register(e) {
		let t = this.getActive();
		t && t !== e && t.pause();
		let n = Ms(document);
		n && n !== document.body && this.#n.set(e, n), this.#e.current = this.#e.current.filter((t) => t !== e), this.#e.current.unshift(e), e.resume();
	}
	unregister(e) {
		this.#e.current = this.#e.current.filter((t) => t !== e);
		let t = this.getActive();
		t && t.resume();
	}
	getActive() {
		return this.#e.current[0];
	}
	setFocusMemory(e, t) {
		this.#t.set(e, t);
	}
	getFocusMemory(e) {
		return this.#t.get(e);
	}
	isActiveScope(e) {
		return this.getActive() === e;
	}
	setPreFocusMemory(e, t) {
		this.#n.set(e, t);
	}
	getPreFocusMemory(e) {
		return this.#n.get(e);
	}
	clearPreFocusMemory(e) {
		this.#n.delete(e);
	}
}, Rc = [
	"input:not([inert]):not([inert] *)",
	"select:not([inert]):not([inert] *)",
	"textarea:not([inert]):not([inert] *)",
	"a[href]:not([inert]):not([inert] *)",
	"area[href]:not([inert]):not([inert] *)",
	"button:not([inert]):not([inert] *)",
	"[tabindex]:not(slot):not([inert]):not([inert] *)",
	"audio[controls]:not([inert]):not([inert] *)",
	"video[controls]:not([inert]):not([inert] *)",
	"[contenteditable=\"\"]:not([inert]):not([inert] *)",
	"[contenteditable=\"true\" i]:not([inert]):not([inert] *)",
	"[contenteditable=\"plaintext-only\" i]:not([inert]):not([inert] *)",
	"details>summary:first-of-type:not([inert]):not([inert] *)",
	"details:not([inert]):not([inert] *)"
], zc = /* #__PURE__ */ Rc.join(","), Bc = typeof Element > "u", Vc = Bc ? function() {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, Hc = !Bc && Element.prototype.getRootNode ? function(e) {
	return e == null || e.getRootNode == null ? void 0 : e.getRootNode();
} : function(e) {
	return e?.ownerDocument;
}, Uc = function(e, t) {
	return t === void 0 && (t = !0), !!(e != null && e.hasAttribute != null && e.hasAttribute("inert")) || t && e && (typeof e.closest == "function" ? e.closest("[inert]") : Uc(e.parentNode));
}, Wc = function(e) {
	if (e.tagName !== "DIALOG" || !e.open) return !1;
	try {
		return Vc.call(e, ":modal");
	} catch {
		return !1;
	}
}, Gc = function(e) {
	for (var t = e; t;) {
		if (Uc(t, !1)) return !0;
		if (Wc(t)) return !1;
		var n = t.assignedSlot || t.parentNode;
		t = n?.nodeType === 11 && n.host ? n.host : n;
	}
	return !1;
}, Kc = function(e) {
	var t, n = e == null || e.getAttribute == null || (t = e.getAttribute("contenteditable")) == null ? void 0 : t.toLowerCase();
	return n === "" || n === "true" || n === "plaintext-only";
}, qc = function(e, t, n) {
	if (Uc(e)) return [];
	var r = Array.prototype.slice.apply(e.querySelectorAll(zc));
	return t && Vc.call(e, zc) && r.unshift(e), r = r.filter(n), r;
}, Jc = function(e, t, n) {
	for (var r = [], i = Array.from(e); i.length;) {
		var a = i.shift();
		if (!Uc(a, !1)) {
			if (a.tagName === "SLOT") {
				var o = a.assignedElements(), s = Jc(o.length ? o : a.children, !0, n);
				n.flatten ? r.push.apply(r, s) : r.push({
					scopeParent: a,
					candidates: s
				});
			} else {
				Vc.call(a, zc) && n.filter(a) && (t || !e.includes(a)) && r.push(a);
				var c = a.shadowRoot || typeof n.getShadowRoot == "function" && n.getShadowRoot(a), l = !Uc(c, !1) && (!n.shadowRootFilter || n.shadowRootFilter(a));
				if (c && l) {
					var u = Jc(c === !0 ? a.children : c.children, !0, n);
					n.flatten ? r.push.apply(r, u) : r.push({
						scopeParent: a,
						candidates: u
					});
				} else i.unshift.apply(i, a.children);
			}
		}
	}
	return r;
}, Yc = function(e) {
	return !isNaN(parseInt(e.getAttribute("tabindex"), 10));
}, Xc = function(e) {
	if (!e) throw Error("No node provided");
	return e.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName) || Kc(e)) && !Yc(e) ? 0 : e.tabIndex;
}, Zc = function(e, t) {
	var n = Xc(e);
	return n < 0 && t && !Yc(e) ? 0 : n;
}, Qc = function(e, t) {
	return e.tabIndex === t.tabIndex ? e.documentOrder - t.documentOrder : e.tabIndex - t.tabIndex;
}, $c = function(e) {
	return e.tagName === "INPUT";
}, el = function(e) {
	return $c(e) && e.type === "hidden";
}, tl = function(e) {
	return e.tagName === "DETAILS" && Array.prototype.slice.apply(e.children).some(function(e) {
		return e.tagName === "SUMMARY";
	});
}, nl = function(e, t) {
	for (var n = 0; n < e.length; n++) if (e[n].checked && e[n].form === t) return e[n];
}, rl = function(e) {
	if (!e.name) return !0;
	var t = e.form || Hc(e), n = function(e) {
		return t.querySelectorAll("input[type=\"radio\"][name=\"" + e + "\"]");
	}, r;
	if (typeof window < "u" && window.CSS !== void 0 && typeof window.CSS.escape == "function") r = n(window.CSS.escape(e.name));
	else try {
		r = n(e.name);
	} catch (e) {
		return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", e.message), !1;
	}
	var i = nl(r, e.form);
	return !i || i === e;
}, il = function(e) {
	return $c(e) && e.type === "radio";
}, al = function(e) {
	return il(e) && !rl(e);
}, ol = function(e) {
	var t = e.getBoundingClientRect(), n = t.width, r = t.height;
	return n === 0 && r === 0;
}, sl = function(e, t) {
	var n = t.displayCheck, r = t.getShadowRoot;
	if (n === "full-native" && "checkVisibility" in e) return !e.checkVisibility({
		checkOpacity: !1,
		opacityProperty: !1,
		contentVisibilityAuto: !0,
		visibilityProperty: !0,
		checkVisibilityCSS: !0
	});
	var i = getComputedStyle(e).visibility;
	if (i === "hidden" || i === "collapse") return !0;
	var a = Vc.call(e, "details>summary:first-of-type") ? e.parentElement : e;
	if (Vc.call(a, "details:not([open]) *")) return !0;
	if (!n || n === "full" || n === "full-native" || n === "legacy-full") {
		if (typeof r == "function") {
			for (var o = e; e;) {
				var s = e.parentElement, c = Hc(e);
				if (s && !s.shadowRoot && r(s) === !0) return ol(e);
				e = e.assignedSlot ? e.assignedSlot : !s && c !== e.ownerDocument ? c.host : s;
			}
			e = o;
		}
		if (e.isConnected) return !e.getClientRects().length;
		if (n !== "legacy-full") return !0;
	} else if (n === "non-zero-area") return ol(e);
	return !1;
}, cl = function(e) {
	if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName)) for (var t = e.parentElement; t;) {
		if (t.tagName === "FIELDSET" && t.disabled) {
			for (var n = 0; n < t.children.length; n++) {
				var r = t.children.item(n);
				if (r.tagName === "LEGEND") return Vc.call(t, "fieldset[disabled] *") ? !0 : !r.contains(e);
			}
			return !0;
		}
		t = t.parentElement;
	}
	return !1;
}, ll = function(e, t) {
	return !(t.disabled || el(t) || sl(t, e) || tl(t) || cl(t));
}, ul = function(e, t) {
	return !(al(t) || Xc(t) < 0 || !ll(e, t));
}, dl = function(e) {
	var t = parseInt(e.getAttribute("tabindex"), 10);
	return !!(isNaN(t) || t >= 0);
}, fl = function(e) {
	var t = [], n = [];
	return e.forEach(function(e, r) {
		var i = !!e.scopeParent, a = i ? e.scopeParent : e, o = Zc(a, i), s = i ? fl(e.candidates) : a;
		o === 0 ? i ? t.push.apply(t, s) : t.push(a) : n.push({
			documentOrder: r,
			tabIndex: o,
			item: e,
			isScope: i,
			content: s
		});
	}), n.sort(Qc).reduce(function(e, t) {
		return t.isScope ? e.push.apply(e, t.content) : e.push(t.content), e;
	}, []).concat(t);
}, pl = function(e, t) {
	return t ||= {}, fl(t.getShadowRoot ? Jc([e], t.includeContainer, {
		filter: ul.bind(null, t),
		flatten: !1,
		getShadowRoot: t.getShadowRoot,
		shadowRootFilter: dl
	}) : qc(e, t.includeContainer, ul.bind(null, t)));
}, ml = function(e, t) {
	return t ||= {}, t.getShadowRoot ? Jc([e], t.includeContainer, {
		filter: ll.bind(null, t),
		flatten: !0,
		getShadowRoot: t.getShadowRoot
	}) : qc(e, t.includeContainer, ll.bind(null, t));
}, hl = /* #__PURE__ */ Rc.concat("iframe:not([inert]):not([inert] *)").join(","), gl = function(e, t) {
	if (t ||= {}, !e) throw Error("No node provided");
	return Vc.call(e, hl) === !1 || Gc(e) ? !1 : ll(t, e);
};
// node_modules/bits-ui/dist/bits/utilities/focus-scope/focus-scope.svelte.js
function _l(e, t) {
	let n = t.getRootNode();
	for (; e;) {
		let t = e.getRootNode();
		if (t === n) return e;
		e = t !== e && "host" in t ? t.host : null;
	}
	return null;
}
var vl = class e {
	#e = !1;
	#t = null;
	#n = Lc.getInstance();
	#r = [];
	#i;
	constructor(e) {
		this.#i = e;
	}
	get paused() {
		return this.#e;
	}
	pause() {
		this.#e = !0;
	}
	resume() {
		this.#e = !1;
	}
	#a() {
		for (let e of this.#r) e();
		this.#r = [];
	}
	mount(e) {
		this.#t && this.unmount(), this.#t = e, this.#n.register(this), this.#c(), this.#o();
	}
	unmount() {
		this.#t &&= (this.#a(), this.#s(), this.#n.unregister(this), this.#n.clearPreFocusMemory(this), null);
	}
	#o() {
		if (!this.#t) return;
		let e = new CustomEvent("focusScope.onOpenAutoFocus", {
			bubbles: !1,
			cancelable: !0
		});
		this.#i.onOpenAutoFocus.current(e), e.defaultPrevented || requestAnimationFrame(() => {
			if (!this.#t || this.#e || !this.#n.isActiveScope(this) || this.#t.contains(_l(Ms(this.#t.ownerDocument), this.#t))) return;
			let e = this.#u();
			e ? (e.focus({ preventScroll: !0 }), this.#n.setFocusMemory(this, e)) : this.#t.focus({ preventScroll: !0 });
		});
	}
	#s() {
		let e = new CustomEvent("focusScope.onCloseAutoFocus", {
			bubbles: !1,
			cancelable: !0
		});
		if (this.#i.onCloseAutoFocus.current?.(e), !e.defaultPrevented) {
			let e = this.#n.getPreFocusMemory(this);
			if (e && e.isConnected) try {
				e.focus({ preventScroll: !0 });
			} catch {
				document.body.focus();
			}
		}
	}
	#c() {
		if (!this.#t || !this.#i.trap.current) return;
		let e = this.#t, t = e.ownerDocument;
		this.#r.push(Xi(t, "focusin", (t) => {
			if (this.#e || !this.#n.isActiveScope(this)) return;
			let n = _l(t.composedPath()[0], e);
			if (n !== null && e.contains(n)) this.#n.setFocusMemory(this, n);
			else {
				let n = this.#n.getFocusMemory(this);
				if (n && e.contains(n) && gl(n)) t.preventDefault(), n.focus({ preventScroll: !0 });
				else {
					let t = this.#u(), n = this.#d()[0];
					(t || n || e).focus({ preventScroll: !0 });
				}
			}
		}, { capture: !0 }), Xi(e, "keydown", (e) => {
			if (!this.#i.loop || this.#e || e.key !== "Tab" || !this.#n.isActiveScope(this)) return;
			let n = this.#l();
			if (n.length === 0) return;
			let r = n[0], i = n[n.length - 1];
			!e.shiftKey && Ms(t) === i ? (e.preventDefault(), r.focus()) : e.shiftKey && Ms(t) === r && (e.preventDefault(), i.focus());
		}));
		let n = new MutationObserver(() => {
			let t = this.#n.getFocusMemory(this);
			if (t && !e.contains(t)) {
				let t = this.#u(), n = this.#d()[0], r = t || n;
				r ? (r.focus({ preventScroll: !0 }), this.#n.setFocusMemory(this, r)) : e.focus({ preventScroll: !0 });
			}
		});
		n.observe(e, {
			childList: !0,
			subtree: !0
		}), this.#r.push(() => n.disconnect());
	}
	#l() {
		return this.#t ? pl(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	#u() {
		return this.#l()[0] || null;
	}
	#d() {
		return this.#t ? ml(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	static use(t) {
		let n = null;
		return vs([() => t.ref.current, () => t.enabled.current], ([r, i]) => {
			r && i ? (n ||= new e(t), n.mount(r)) : n &&= (n.unmount(), null);
		}), ys(() => {
			n?.unmount();
		}), { get props() {
			return { tabindex: -1 };
		} };
	}
};
// node_modules/bits-ui/dist/bits/utilities/focus-scope/focus-scope.svelte
function yl(e, t) {
	A(t, !0);
	let n = K(t, "enabled", 3, !1), r = K(t, "trapFocus", 3, !1), i = K(t, "loop", 3, !1), a = K(t, "onCloseAutoFocus", 3, qs), o = K(t, "onOpenAutoFocus", 3, qs), s = vl.use({
		enabled: q(() => n()),
		trap: q(() => r()),
		loop: i(),
		onCloseAutoFocus: q(() => a()),
		onOpenAutoFocus: q(() => o()),
		ref: t.ref
	});
	var c = U();
	G(R(c), () => t.focusScope ?? f, () => ({ props: s.props })), W(e, c), j();
}
// node_modules/bits-ui/dist/bits/utilities/text-selection-layer/use-text-selection-layer.svelte.js
var bl = () => {};
globalThis.bitsTextSelectionLayers ??= /* @__PURE__ */ new Map();
var xl = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	#e = qs;
	#t = !1;
	#n = bl;
	#r = bl;
	constructor(e) {
		this.opts = e, this.domContext = new Ns(e.ref);
		let t = qs;
		vs(() => [
			this.opts.enabled.current,
			this.opts.onPointerDown.current,
			this.opts.onPointerUp.current
		], ([e, n, r]) => (this.#t = e, this.#n = n, this.#r = r, e && (globalThis.bitsTextSelectionLayers.set(this, this.opts.enabled), t(), t = this.#i()), () => {
			this.#t = !1, t(), this.#s(), globalThis.bitsTextSelectionLayers.delete(this);
		}));
	}
	#i() {
		return ns(Xi(this.domContext.getDocument(), "pointerdown", this.#o), Xi(this.domContext.getDocument(), "pointerup", this.#a));
	}
	#a = (e) => {
		this.#s(), e.defaultPrevented || this.#r(e);
	};
	#o = (e) => {
		if (!this.#t) return;
		this.#s();
		let t = this.opts.ref.current, n = e.target;
		Us(t) && Us(n) && Tl(this) && As(t, n) && (this.#n(e), e.defaultPrevented || (this.#e = Cl(t, this.domContext.getDocument().body)));
	};
	#s = () => {
		this.#e(), this.#e = qs;
	};
}, Sl = (e) => e.style.userSelect || e.style.webkitUserSelect;
function Cl(e, t) {
	let n = Sl(t), r = Sl(e);
	return wl(t, "none"), wl(e, "text"), () => {
		wl(t, n), wl(e, r);
	};
}
function wl(e, t) {
	e.style.userSelect = t, e.style.webkitUserSelect = t;
}
function Tl(e) {
	let t = [...globalThis.bitsTextSelectionLayers];
	if (!t.length) return !1;
	let n = t.at(-1);
	return n ? n[0] === e : !1;
}
// node_modules/bits-ui/dist/bits/utilities/text-selection-layer/text-selection-layer.svelte
function El(e, t) {
	A(t, !0);
	let n = K(t, "preventOverflowTextSelection", 3, !0), r = K(t, "onPointerDown", 3, qs), i = K(t, "onPointerUp", 3, qs);
	xl.create({
		id: q(() => t.id),
		onPointerDown: q(() => r()),
		onPointerUp: q(() => i()),
		enabled: q(() => t.enabled && n()),
		ref: t.ref
	});
	var a = U();
	G(R(a), () => t.children ?? f), W(e, a), j();
}
// node_modules/bits-ui/dist/internal/use-id.js
globalThis.bitsIdCounter ??= { current: 0 };
function Dl(e = "bits") {
	return globalThis.bitsIdCounter.current++, `${e}-${globalThis.bitsIdCounter.current}`;
}
// node_modules/bits-ui/dist/internal/shared-state.svelte.js
var Ol = class {
	#e;
	#t = 0;
	#n = /* @__PURE__ */ I();
	#r;
	constructor(e) {
		this.#e = e;
	}
	#i() {
		--this.#t, this.#r && this.#t <= 0 && (this.#r(), L(this.#n, void 0), this.#r = void 0);
	}
	get(...e) {
		return this.#t += 1, H(this.#n) === void 0 && (this.#r = dr(() => {
			L(this.#n, this.#e(...e), !0);
		})), sr(() => () => {
			this.#i();
		}), H(this.#n);
	}
}, kl = new ms(), Al = [
	"padding-right",
	"margin-right",
	"overflow",
	"overflow-x",
	"overflow-y",
	"pointer-events",
	"--scrollbar-width"
], jl = null, Ml = !1, Nl = /* @__PURE__ */ new Set(), Pl = null, Fl = null, Il = !1;
function Ll(e, t, n) {
	e.setProperty(t, n), Nl.add(t), t === "overflow" && (Nl.add("overflow-x"), Nl.add("overflow-y"));
}
var Rl = q(() => {
	for (let e of kl.values()) if (e) return !0;
	return !1;
}), zl = null, Bl = new Ol(() => {
	function e(e, t) {
		let n = jl?.get(t);
		n?.value ? e.body.style.setProperty(t, n.value, n.priority) : e.body.style.removeProperty(t);
	}
	function t(t) {
		for (let n of Al) Nl.has(n) && e(t, n);
		!Ml && t.body.style.length === 0 && t.body.removeAttribute("style"), jl = null, Nl.clear(), Vs && Pl?.();
	}
	function n(t) {
		Nl.delete("pointer-events") && e(t, "pointer-events");
	}
	function r() {
		Fl !== null && (window.clearTimeout(Fl), Fl = null);
	}
	function i(e, t) {
		r(), Il = !0, zl = Date.now();
		let n = zl, i = () => {
			Fl = null, zl === n && (Hl(kl) ? Il = !1 : (Il = !1, t()));
		}, a = e === null ? 24 : e;
		Fl = window.setTimeout(i, a);
	}
	function a() {
		if (jl === null && kl.size === 0 && !Il) {
			Ml = document.body.hasAttribute("style"), jl = /* @__PURE__ */ new Map();
			for (let e of Al) jl.set(e, {
				value: document.body.style.getPropertyValue(e),
				priority: document.body.style.getPropertyPriority(e)
			});
		}
	}
	return vs(() => Rl.current, () => {
		if (!Rl.current) return;
		a(), Il = !1;
		let e = getComputedStyle(document.documentElement), t = getComputedStyle(document.body), n = e.scrollbarGutter?.includes("stable") || t.scrollbarGutter?.includes("stable"), r = window.innerWidth - document.documentElement.clientWidth, i = {
			padding: Number.parseInt(t.paddingRight ?? "0", 10) + r,
			margin: Number.parseInt(t.marginRight ?? "0", 10)
		};
		r > 0 && !n && (Ll(document.body.style, "padding-right", `${i.padding}px`), Ll(document.body.style, "margin-right", `${i.margin}px`), Ll(document.body.style, "--scrollbar-width", `${r}px`)), Ll(document.body.style, "overflow", "hidden"), Vs && (Pl = Xi(document, "touchmove", (e) => {
			e.target === document.documentElement && (e.touches.length > 1 || e.preventDefault());
		}, { passive: !1 })), xs(() => {
			Ll(document.body.style, "pointer-events", "none"), Ll(document.body.style, "overflow", "hidden");
		});
	}), ys(() => () => {
		Pl?.();
	}), {
		get lockMap() {
			return kl;
		},
		resetBodyStyle: t,
		restorePointerEvents: n,
		scheduleCleanupIfNoNewLocks: i,
		cancelPendingCleanup: r,
		ensureInitialStyleCaptured: a
	};
}), Vl = class {
	#e = Dl();
	#t;
	#n = () => null;
	#r;
	locked;
	constructor(e, t = () => null) {
		this.#t = e, this.#n = t, this.#r = Bl.get(), this.#r && (this.#r.cancelPendingCleanup(), this.#r.ensureInitialStyleCaptured(), this.#r.lockMap.set(this.#e, this.#t ?? !1), this.locked = q(() => this.#r.lockMap.get(this.#e) ?? !1, (e) => this.#r.lockMap.set(this.#e, e)), ys(() => {
			if (this.#r.lockMap.delete(this.#e), Hl(this.#r.lockMap)) return;
			let e = this.#n(), t = document;
			this.#r.restorePointerEvents(t), this.#r.scheduleCleanupIfNoNewLocks(e, () => {
				this.#r.resetBodyStyle(t);
			});
		}));
	}
};
function Hl(e) {
	for (let [t, n] of e) if (n) return !0;
	return !1;
}
// node_modules/bits-ui/dist/bits/utilities/scroll-lock/scroll-lock.svelte
function Ul(e, t) {
	A(t, !0);
	let n = K(t, "preventScroll", 3, !0), r = K(t, "restoreScrollDelay", 3, null);
	n() && new Vl(n(), () => r()), j();
}
// node_modules/bits-ui/dist/bits/alert-dialog/components/alert-dialog-content.svelte
var Wl = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"children",
	"child",
	"ref",
	"forceMount",
	"interactOutsideBehavior",
	"onCloseAutoFocus",
	"onEscapeKeydown",
	"onOpenAutoFocus",
	"onInteractOutside",
	"preventScroll",
	"preventOverflowTextSelection",
	"trapFocus",
	"restoreScrollDelay"
]), Gl = /* @__PURE__ */ ca("<!> <!>", 1), Kl = /* @__PURE__ */ ca("<!> <div><!></div>", 1);
function ql(e, t) {
	let n = ua();
	A(t, !0);
	let r = K(t, "id", 19, () => Js(n)), i = K(t, "ref", 15, null), a = K(t, "forceMount", 3, !1), o = K(t, "interactOutsideBehavior", 3, "ignore"), s = K(t, "onCloseAutoFocus", 3, qs), c = K(t, "onEscapeKeydown", 3, qs), l = K(t, "onOpenAutoFocus", 3, qs), u = K(t, "onInteractOutside", 3, qs), d = K(t, "preventScroll", 3, !0), p = K(t, "preventOverflowTextSelection", 3, !0), m = K(t, "trapFocus", 3, !0), h = K(t, "restoreScrollDelay", 3, null), g = /* @__PURE__ */ uo(t, Wl), _ = tc.create({
		id: q(() => r()),
		ref: q(() => i(), (e) => i(e))
	}), v = /* @__PURE__ */ M(() => ds(g, _.props));
	var y = U(), ee = R(y), te = (e) => {
		yl(e, {
			get ref() {
				return _.opts.ref;
			},
			loop: !0,
			get trapFocus() {
				return m();
			},
			get enabled() {
				return _.root.opts.open.current;
			},
			get onCloseAutoFocus() {
				return s();
			},
			onOpenAutoFocus: (e) => {
				if (l()(e), e.defaultPrevented) return;
				e.preventDefault();
				let t = _.opts.ref.current;
				bs(0, () => {
					t?.isConnected && t.focus();
				});
			},
			focusScope: (e, n) => {
				let r = () => (n?.()).props;
				Ic(e, po(() => H(v), {
					get enabled() {
						return _.root.opts.open.current;
					},
					get ref() {
						return _.opts.ref;
					},
					onEscapeKeydown: (e) => {
						c()(e), e.defaultPrevented || _.root.handleClose();
					},
					children: (e, n) => {
						Nc(e, po(() => H(v), {
							get ref() {
								return _.opts.ref;
							},
							get enabled() {
								return _.root.opts.open.current;
							},
							get interactOutsideBehavior() {
								return o();
							},
							onInteractOutside: (e) => {
								u()(e), e.defaultPrevented || _.root.handleClose();
							},
							children: (e, n) => {
								El(e, po(() => H(v), {
									get preventOverflowTextSelection() {
										return p();
									},
									get ref() {
										return _.opts.ref;
									},
									get enabled() {
										return _.root.opts.open.current;
									},
									children: (e, n) => {
										var i = U(), a = R(i), o = (e) => {
											var n = Gl(), i = R(n), a = (e) => {
												Ul(e, {
													get preventScroll() {
														return d();
													},
													get restoreScrollDelay() {
														return h();
													}
												});
											};
											xa(i, (e) => {
												_.root.opts.open.current && e(a);
											});
											var o = bn(i, 2);
											{
												let e = /* @__PURE__ */ M(() => ({
													props: ds(H(v), r()),
													..._.snippetProps
												}));
												G(o, () => t.child, () => H(e));
											}
											W(e, n);
										}, s = (e) => {
											var n = Kl(), i = R(n);
											Ul(i, { get preventScroll() {
												return d();
											} });
											var a = bn(i, 2);
											to(a, (e) => ({ ...e }), [() => ds(H(v), r())]), G(vn(a), () => t.children ?? f), Se(a), W(e, n);
										};
										xa(a, (e) => {
											t.child ? e(o) : e(s, -1);
										}), W(e, i);
									},
									$$slots: { default: !0 }
								}));
							},
							$$slots: { default: !0 }
						}));
					},
					$$slots: { default: !0 }
				}));
			},
			$$slots: { focusScope: !0 }
		});
	};
	xa(ee, (e) => {
		(_.shouldRender || a()) && e(te);
	}), W(e, y), j();
}
// node_modules/bits-ui/dist/bits/dialog/components/dialog-overlay.svelte
var Jl = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"forceMount",
	"child",
	"children",
	"ref"
]), Yl = /* @__PURE__ */ ca("<div><!></div>");
function Xl(e, t) {
	let n = ua();
	A(t, !0);
	let r = K(t, "id", 19, () => Js(n)), i = K(t, "forceMount", 3, !1), a = K(t, "ref", 15, null), o = /* @__PURE__ */ uo(t, Jl), s = nc.create({
		id: q(() => r()),
		ref: q(() => a(), (e) => a(e))
	}), c = /* @__PURE__ */ M(() => ds(o, s.props));
	var l = U(), u = R(l), d = (e) => {
		var n = U(), r = R(n), i = (e) => {
			var n = U(), r = R(n);
			{
				let e = /* @__PURE__ */ M(() => ({
					props: ds(H(c)),
					...s.snippetProps
				}));
				G(r, () => t.child, () => H(e));
			}
			W(e, n);
		}, a = (e) => {
			var n = Yl();
			to(n, (e) => ({ ...e }), [() => ds(H(c))]), G(vn(n), () => t.children ?? f, () => s.snippetProps), Se(n), W(e, n);
		};
		xa(r, (e) => {
			t.child ? e(i) : e(a, -1);
		}), W(e, n);
	};
	xa(u, (e) => {
		(s.shouldRender || i()) && e(d);
	}), W(e, l), j();
}
// node_modules/bits-ui/dist/bits/dialog/components/dialog-description.svelte
var Zl = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"children",
	"child",
	"ref"
]), Ql = /* @__PURE__ */ ca("<div><!></div>");
function $l(e, t) {
	let n = ua();
	A(t, !0);
	let r = K(t, "id", 19, () => Js(n)), i = K(t, "ref", 15, null), a = /* @__PURE__ */ uo(t, Zl), o = ec.create({
		id: q(() => r()),
		ref: q(() => i(), (e) => i(e))
	}), s = /* @__PURE__ */ M(() => ds(a, o.props));
	var c = U(), l = R(c), u = (e) => {
		var n = U();
		G(R(n), () => t.child, () => ({ props: H(s) })), W(e, n);
	}, d = (e) => {
		var n = Ql();
		to(n, () => ({ ...H(s) })), G(vn(n), () => t.children ?? f), Se(n), W(e, n);
	};
	xa(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), W(e, c), j();
}
// node_modules/tailwind-variants/dist/chunk-OYFAXDFZ.js
var eu = Array.isArray, tu = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (eu(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : tu(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, nu = /\s+/g, ru = Array.isArray, iu = (e) => typeof e != "string" || !e ? e : e.replace(nu, " ").trim(), au = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, ou = (...e) => {
	let t = tu(e);
	if (t) return au(t) ? iu(t) : t;
}, su = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, cu = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, lu = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, uu = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? ou(n[e], r) : r;
	}
	return e;
}, du = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		ru(r) ? du(r, t) : r && t.push(r);
	}
}, fu = (...e) => {
	let t = [];
	du(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, pu = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = ru(t) || ru(n) ? fu(n, t) : typeof t == "object" && typeof n == "object" && t && n ? pu(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, mu = {
	twMerge: !0,
	twMergeConfig: {}
}, hu = 256, gu = 128, _u = /* @__PURE__ */ Symbol("tv-cache-miss"), vu = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", yu = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = su(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, bu = (e, t) => {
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
}, xu = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		a[s] = 1;
		let c = t[s];
		n && n[s] !== void 0 && (c = n[s]), r && r[s] !== void 0 && (c = r[s]);
		let l = yu(c);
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
		let c = yu(s);
		if (c === null) return null;
		i += a + ":" + c + ";";
	}
	return i;
}, Su = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = bu(n, i[t]), n += ",";
		}
		n += "c=", n = bu(n, i.class), n += "|cn=", n = bu(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = bu(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = bu(n, i.class), n += "|cn=", n = bu(n, i.className), n += ";";
	}
	return n;
}, Cu = (e = hu) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			let r = t.get(e);
			return r !== void 0 || t.has(e) ? r : n && (r = n.get(e), r !== void 0 || n.has(e)) ? (t.set(e, r), r) : _u;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, wu = (e = gu) => {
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
			return _u;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, Tu = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!vu(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= wu();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== _u) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function Eu() {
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
var Du = Eu(), Ou = (e) => {
	!cu(e.twMergeConfig) && !lu(e.twMergeConfig, Du.cachedTwMergeConfig) && (Du.didTwMergeConfigChange = !0, Du.cachedTwMergeConfig = e.twMergeConfig);
}, ku = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: cu(a)
		});
	}
	return n;
}, Au = (e) => {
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
}, ju = (e) => {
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
}, Mu = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, Nu = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...mu,
		...t
	}, l = e.slots !== void 0, u = n?.base ? ou(n.base, e?.base) : e?.base, d = n?.variants && !cu(n.variants) ? pu(i, n.variants) : i, f = n?.defaultVariants && !cu(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	Ou(c);
	let p = !n?.slots || cu(n.slots), m = l ? p && n?.base ? ou(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : ou(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : uu({ ...n?.slots }, cu(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || cu(n.compoundVariants) ? a : fu(n?.compoundVariants, a), v = !n?.compoundSlots || cu(n.compoundSlots) ? o : fu(n?.compoundSlots, o), y = Object.keys(d);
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
}, Pu = (e) => (e.compiledVariants === null && (e.compiledVariants = ku(e.variants, e.variantKeys), e.compiledCompoundVariants = Au(e.compoundVariants), e.compiledCompoundSlots = ju(e.compoundSlots), e.compiledCompoundSlotsBySlot = Mu(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), Fu = [], Iu = [], Lu = [], Ru = [], zu = [], Bu = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, Vu = (e) => e == null || e === !1, Hu = (e, t) => {
	if (!Array.isArray(e)) return e === t || Vu(e) && Vu(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || Vu(r) && Vu(t)) return !0;
	}
	return !1;
}, Uu = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = su(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? su(o);
	return e.values[s || "false"];
}, Wu = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!Hu(r[i], t[i])) return !1;
	}
	return !0;
}, Gu = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, Ku = (e, t, n) => {
	let r = Iu;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = Uu(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, qu = (e, t, n, r, i) => {
	let a = Iu;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = Uu(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, Ju = (e, t) => {
	let n = Lu;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Wu(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Yu = (e, t, n) => {
	let r = Ru;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		Wu(a, n) && (Gu(r, e, a.source.class), Gu(r, e, a.source.className));
	}
	return r;
}, Xu = (e, t) => {
	let n = zu;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Wu(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Zu = (e, t) => {
	let { base: n, config: r } = e, i = _u, a = Tu(t, r);
	return ((e) => (i === _u && (i = t(r, n)), a(i, e)));
}, Qu = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = Fu, u = null, d = Tu(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? Ju(s, Bu(i, e)) : void 0;
		return t(r, n, Ku(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (Pu(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? Fu);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= Cu();
			let e = xu(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? Su(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === _u ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, $u = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s, c = "", l = !1, u = 1, d = null;
	return ((f) => {
		if (i) throw i;
		if (d === null) {
			(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Pu(e);
			let i = e.compiledVariants, u = e.compiledCompoundVariants, f = e.compiledCompoundSlots, p = e.compiledCompoundSlotsBySlot, m = e.slotKeys, h = u.length > 0 || f.length > 0, g = null, _ = Tu(t, n), v = {};
			for (let e = 0; e < m.length; e++) {
				let d = m[e], f = p[d] ?? Fu, y = (e, o) => {
					let s = h ? Bu(r, e, o) : void 0, c = s ? Yu(d, u, s) : void 0, l = s ? Xu(f, s) : void 0;
					return t(n, a[d], qu(d, i, r, e, o), c, l);
				};
				v[d] = (e) => {
					let t = s, n;
					if (!l) n = y(t, e);
					else {
						g ??= Cu();
						let i = xu(o, r, t, e);
						if (i !== null) {
							let r = d + "|" + i + "#" + c, a = g.get(r);
							a === _u ? (n = y(t, e), g.set(r, n)) : n = a;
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
			c = t && n && (t.length > 0 || n.length > 0) ? Su(t, n) : "";
		}
		return d;
	});
}, ed = (e, t) => {
	if (e.mode === "plain") return Zu(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? $u(e, t) : Qu(e, t), n(r)));
}, td = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, nd = (e) => {
	let t = (t, n) => {
		let r = Nu(t, n), i = ed(r, e);
		return td(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? pu(e, r) : e)
	};
}, rd = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, id = (e, t) => ({
	classGroupId: e,
	validator: t
}), ad = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), od = "-", sd = [], cd = "arbitrary..", ld = (e) => {
	let t = fd(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return dd(e);
			let n = e.split(od);
			return ud(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? rd(i, t) : t : i || sd;
			}
			return n[e] || sd;
		}
	};
}, ud = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ud(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(od) : e.slice(t).join(od), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, dd = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? cd + r : void 0;
}, fd = (e) => {
	let { theme: t, classGroups: n } = e;
	return pd(n, t);
}, pd = (e, t) => {
	let n = ad();
	for (let r in e) md(e[r], n, r, t);
	return n;
}, md = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) hd(e[a], t, n, r);
}, hd = (e, t, n, r) => {
	typeof e == "string" ? gd(e, t, n) : typeof e == "function" ? _d(e, t, n, r) : vd(e, t, n, r);
}, gd = (e, t, n) => {
	let r = e === "" ? t : yd(t, e);
	r.classGroupId = n;
}, _d = (e, t, n, r) => {
	bd(e) ? md(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(id(n, e)));
}, vd = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		md(o, yd(t, a), n, r);
	}
}, yd = (e, t) => {
	let n = e, r = t.split(od), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = ad(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, bd = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, xd = "!", Sd = 58, Cd = 47, wd = 91, Td = 93, Ed = 40, Dd = 41, Od = 33, kd = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), Ad = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === Sd) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === Cd) {
				a = s;
				continue;
			}
		}
		o === wd ? n++ : o === Td ? n-- : o === Ed ? r++ : o === Dd && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === Od ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === Od && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return kd(t, l, c, d);
}, jd = (e) => {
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
}, Md = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, Nd = 4096, Pd = 16384, Fd = (e) => {
	let t = jd(e), n = Id(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = ld(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = Ad(e);
		if (a) return Md;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return Md;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + xd : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > Nd && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: Ad,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > Pd && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, Id = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Ld = 500, Rd = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = Fd(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > Ld && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(tu(e));
	return c.mergeString = o, c;
}, zd = [], Bd = (e) => {
	let t = (t) => t[e] || zd;
	return t.isThemeGetter = !0, t;
}, Vd = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Hd = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Ud = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Wd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Gd = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Kd = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, qd = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Jd = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Yd = Number, Xd = Number.isNaN, Zd = Number.isInteger, Qd = (e) => Ud.test(e), J = (e) => !!e && !Xd(Yd(e)), $d = (e) => !!e && Zd(Yd(e)), ef = (e) => e.endsWith("%") && J(e.slice(0, -1)), tf = (e) => Wd.test(e), nf = () => !0, rf = (e) => Gd.test(e) && !Kd.test(e), af = () => !1, of = (e) => qd.test(e), sf = (e) => Jd.test(e), cf = (e) => !Y(e) && !X(e), lf = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), uf = (e) => Tf(e, kf, af), Y = (e) => Vd.test(e), df = (e) => Tf(e, Af, rf), ff = (e) => Tf(e, jf, J), pf = (e) => Tf(e, Nf, nf), mf = (e) => Tf(e, Mf, af), hf = (e) => Tf(e, Df, af), gf = (e) => Tf(e, Of, sf), _f = (e) => Tf(e, Pf, of), X = (e) => Hd.test(e), vf = (e) => Ef(e, Af), yf = (e) => Ef(e, Mf), bf = (e) => Ef(e, Df), xf = (e) => Ef(e, kf), Sf = (e) => Ef(e, Of), Cf = (e) => Ef(e, Pf, !0), wf = (e) => Ef(e, Nf, !0), Tf = (e, t, n) => {
	let r = Vd.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Ef = (e, t, n = !1) => {
	let r = Hd.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Df = (e) => e === "position" || e === "percentage", Of = (e) => e === "image" || e === "url", kf = (e) => e === "length" || e === "size" || e === "bg-size", Af = (e) => e === "length", jf = (e) => e === "number", Mf = (e) => e === "family-name", Nf = (e) => e === "number" || e === "weight", Pf = (e) => e === "shadow", Ff = () => {
	let e = Bd("color"), t = Bd("font"), n = Bd("text"), r = Bd("font-weight"), i = Bd("tracking"), a = Bd("leading"), o = Bd("breakpoint"), s = Bd("container"), c = Bd("spacing"), l = Bd("radius"), u = Bd("shadow"), d = Bd("inset-shadow"), f = Bd("text-shadow"), p = Bd("drop-shadow"), m = Bd("blur"), h = Bd("perspective"), g = Bd("aspect"), _ = Bd("ease"), v = Bd("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], ee = () => [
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
	], te = () => [
		...ee(),
		X,
		Y
	], ne = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], re = () => [
		"auto",
		"contain",
		"none"
	], b = () => [
		X,
		Y,
		c
	], x = () => [
		Qd,
		"full",
		"auto",
		...b()
	], ie = () => [
		$d,
		"none",
		"subgrid",
		X,
		Y
	], ae = () => [
		"auto",
		{ span: [
			"full",
			$d,
			X,
			Y
		] },
		$d,
		X,
		Y
	], oe = () => [
		$d,
		"auto",
		X,
		Y
	], se = () => [
		"auto",
		"min",
		"max",
		"fr",
		X,
		Y
	], ce = () => [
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
	], S = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], C = () => ["auto", ...b()], le = () => [
		Qd,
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
		...b()
	], ue = () => [
		Qd,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...b()
	], de = () => [
		Qd,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...b()
	], w = () => [
		e,
		X,
		Y
	], fe = () => [
		...ee(),
		bf,
		hf,
		{ position: [X, Y] }
	], pe = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], me = () => [
		"auto",
		"cover",
		"contain",
		xf,
		uf,
		{ size: [X, Y] }
	], he = () => [
		ef,
		vf,
		df
	], T = () => [
		"",
		"none",
		"full",
		l,
		X,
		Y
	], E = () => [
		"",
		J,
		vf,
		df
	], ge = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], _e = () => [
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
	], D = () => [
		J,
		ef,
		bf,
		hf
	], ve = () => [
		"",
		"none",
		m,
		X,
		Y
	], O = () => [
		"none",
		J,
		X,
		Y
	], ye = () => [
		"none",
		J,
		X,
		Y
	], k = () => [
		J,
		X,
		Y
	], be = () => [
		Qd,
		"full",
		...b()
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
			blur: [tf],
			breakpoint: [tf],
			color: [nf],
			container: [tf],
			"drop-shadow": [tf],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [cf],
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
			"inset-shadow": [tf],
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
			radius: [tf],
			shadow: [tf],
			spacing: ["px", J],
			text: [tf],
			"text-shadow": [tf],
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
				Qd,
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
			"container-named": [lf],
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
			"object-position": [{ object: te() }],
			overflow: [{ overflow: ne() }],
			"overflow-x": [{ "overflow-x": ne() }],
			"overflow-y": [{ "overflow-y": ne() }],
			overscroll: [{ overscroll: re() }],
			"overscroll-x": [{ "overscroll-x": re() }],
			"overscroll-y": [{ "overscroll-y": re() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: x() }],
			"inset-x": [{ "inset-x": x() }],
			"inset-y": [{ "inset-y": x() }],
			start: [{
				"inset-s": x(),
				start: x()
			}],
			end: [{
				"inset-e": x(),
				end: x()
			}],
			"inset-bs": [{ "inset-bs": x() }],
			"inset-be": [{ "inset-be": x() }],
			top: [{ top: x() }],
			right: [{ right: x() }],
			bottom: [{ bottom: x() }],
			left: [{ left: x() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				$d,
				"auto",
				X,
				Y
			] }],
			basis: [{ basis: [
				Qd,
				"full",
				"auto",
				s,
				...b()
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
				Qd,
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
				$d,
				"first",
				"last",
				"none",
				X,
				Y
			] }],
			"grid-cols": [{ "grid-cols": ie() }],
			"col-start-end": [{ col: ae() }],
			"col-start": [{ "col-start": oe() }],
			"col-end": [{ "col-end": oe() }],
			"grid-rows": [{ "grid-rows": ie() }],
			"row-start-end": [{ row: ae() }],
			"row-start": [{ "row-start": oe() }],
			"row-end": [{ "row-end": oe() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": se() }],
			"auto-rows": [{ "auto-rows": se() }],
			gap: [{ gap: b() }],
			"gap-x": [{ "gap-x": b() }],
			"gap-y": [{ "gap-y": b() }],
			"justify-content": [{ justify: [...ce(), "normal"] }],
			"justify-items": [{ "justify-items": [...S(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...S()] }],
			"align-content": [{ content: ["normal", ...ce()] }],
			"align-items": [{ items: [...S(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...S(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ce() }],
			"place-items": [{ "place-items": [...S(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...S()] }],
			p: [{ p: b() }],
			px: [{ px: b() }],
			py: [{ py: b() }],
			ps: [{ ps: b() }],
			pe: [{ pe: b() }],
			pbs: [{ pbs: b() }],
			pbe: [{ pbe: b() }],
			pt: [{ pt: b() }],
			pr: [{ pr: b() }],
			pb: [{ pb: b() }],
			pl: [{ pl: b() }],
			m: [{ m: C() }],
			mx: [{ mx: C() }],
			my: [{ my: C() }],
			ms: [{ ms: C() }],
			me: [{ me: C() }],
			mbs: [{ mbs: C() }],
			mbe: [{ mbe: C() }],
			mt: [{ mt: C() }],
			mr: [{ mr: C() }],
			mb: [{ mb: C() }],
			ml: [{ ml: C() }],
			"space-x": [{ "space-x": b() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": b() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: le() }],
			"inline-size": [{ inline: ["auto", ...ue()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ue()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ue()] }],
			"block-size": [{ block: ["auto", ...de()] }],
			"min-block-size": [{ "min-block": ["auto", ...de()] }],
			"max-block-size": [{ "max-block": ["none", ...de()] }],
			w: [{ w: [
				s,
				"screen",
				...le()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...le()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...le()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...le()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...le()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...le()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				vf,
				df
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				wf,
				pf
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
				ef,
				Y
			] }],
			"font-family": [{ font: [
				yf,
				mf,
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
				ff
			] }],
			leading: [{ leading: [a, ...b()] }],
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
			"placeholder-color": [{ placeholder: w() }],
			"text-color": [{ text: w() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ge(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				J,
				"from-font",
				"auto",
				X,
				df
			] }],
			"text-decoration-color": [{ decoration: w() }],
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
			indent: [{ indent: b() }],
			"tab-size": [{ tab: [
				$d,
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
			"bg-position": [{ bg: fe() }],
			"bg-repeat": [{ bg: pe() }],
			"bg-size": [{ bg: me() }],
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
						$d,
						X,
						Y
					],
					radial: [
						"",
						X,
						Y
					],
					conic: [
						$d,
						X,
						Y
					]
				},
				Sf,
				gf
			] }],
			"bg-color": [{ bg: w() }],
			"gradient-from-pos": [{ from: he() }],
			"gradient-via-pos": [{ via: he() }],
			"gradient-to-pos": [{ to: he() }],
			"gradient-from": [{ from: w() }],
			"gradient-via": [{ via: w() }],
			"gradient-to": [{ to: w() }],
			rounded: [{ rounded: T() }],
			"rounded-s": [{ "rounded-s": T() }],
			"rounded-e": [{ "rounded-e": T() }],
			"rounded-t": [{ "rounded-t": T() }],
			"rounded-r": [{ "rounded-r": T() }],
			"rounded-b": [{ "rounded-b": T() }],
			"rounded-l": [{ "rounded-l": T() }],
			"rounded-ss": [{ "rounded-ss": T() }],
			"rounded-se": [{ "rounded-se": T() }],
			"rounded-ee": [{ "rounded-ee": T() }],
			"rounded-es": [{ "rounded-es": T() }],
			"rounded-tl": [{ "rounded-tl": T() }],
			"rounded-tr": [{ "rounded-tr": T() }],
			"rounded-br": [{ "rounded-br": T() }],
			"rounded-bl": [{ "rounded-bl": T() }],
			"border-w": [{ border: E() }],
			"border-w-x": [{ "border-x": E() }],
			"border-w-y": [{ "border-y": E() }],
			"border-w-s": [{ "border-s": E() }],
			"border-w-e": [{ "border-e": E() }],
			"border-w-bs": [{ "border-bs": E() }],
			"border-w-be": [{ "border-be": E() }],
			"border-w-t": [{ "border-t": E() }],
			"border-w-r": [{ "border-r": E() }],
			"border-w-b": [{ "border-b": E() }],
			"border-w-l": [{ "border-l": E() }],
			"divide-x": [{ "divide-x": E() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": E() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ge(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ge(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: w() }],
			"border-color-x": [{ "border-x": w() }],
			"border-color-y": [{ "border-y": w() }],
			"border-color-s": [{ "border-s": w() }],
			"border-color-e": [{ "border-e": w() }],
			"border-color-bs": [{ "border-bs": w() }],
			"border-color-be": [{ "border-be": w() }],
			"border-color-t": [{ "border-t": w() }],
			"border-color-r": [{ "border-r": w() }],
			"border-color-b": [{ "border-b": w() }],
			"border-color-l": [{ "border-l": w() }],
			"divide-color": [{ divide: w() }],
			"outline-style": [{ outline: [
				...ge(),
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
				vf,
				df
			] }],
			"outline-color": [{ outline: w() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Cf,
				_f
			] }],
			"shadow-color": [{ shadow: w() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Cf,
				_f
			] }],
			"inset-shadow-color": [{ "inset-shadow": w() }],
			"ring-w": [{ ring: E() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: w() }],
			"ring-offset-w": [{ "ring-offset": [J, df] }],
			"ring-offset-color": [{ "ring-offset": w() }],
			"inset-ring-w": [{ "inset-ring": E() }],
			"inset-ring-color": [{ "inset-ring": w() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Cf,
				_f
			] }],
			"text-shadow-color": [{ "text-shadow": w() }],
			opacity: [{ opacity: [
				J,
				X,
				Y
			] }],
			"mix-blend": [{ "mix-blend": [
				..._e(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": _e() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": D() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": w() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": w() }],
			"mask-image-t-from-pos": [{ "mask-t-from": D() }],
			"mask-image-t-to-pos": [{ "mask-t-to": D() }],
			"mask-image-t-from-color": [{ "mask-t-from": w() }],
			"mask-image-t-to-color": [{ "mask-t-to": w() }],
			"mask-image-r-from-pos": [{ "mask-r-from": D() }],
			"mask-image-r-to-pos": [{ "mask-r-to": D() }],
			"mask-image-r-from-color": [{ "mask-r-from": w() }],
			"mask-image-r-to-color": [{ "mask-r-to": w() }],
			"mask-image-b-from-pos": [{ "mask-b-from": D() }],
			"mask-image-b-to-pos": [{ "mask-b-to": D() }],
			"mask-image-b-from-color": [{ "mask-b-from": w() }],
			"mask-image-b-to-color": [{ "mask-b-to": w() }],
			"mask-image-l-from-pos": [{ "mask-l-from": D() }],
			"mask-image-l-to-pos": [{ "mask-l-to": D() }],
			"mask-image-l-from-color": [{ "mask-l-from": w() }],
			"mask-image-l-to-color": [{ "mask-l-to": w() }],
			"mask-image-x-from-pos": [{ "mask-x-from": D() }],
			"mask-image-x-to-pos": [{ "mask-x-to": D() }],
			"mask-image-x-from-color": [{ "mask-x-from": w() }],
			"mask-image-x-to-color": [{ "mask-x-to": w() }],
			"mask-image-y-from-pos": [{ "mask-y-from": D() }],
			"mask-image-y-to-pos": [{ "mask-y-to": D() }],
			"mask-image-y-from-color": [{ "mask-y-from": w() }],
			"mask-image-y-to-color": [{ "mask-y-to": w() }],
			"mask-image-radial": [{ "mask-radial": [X, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": D() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": w() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": w() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": ee() }],
			"mask-image-conic-pos": [{ "mask-conic": [J] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": D() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": D() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": w() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": w() }],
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
			"mask-position": [{ mask: fe() }],
			"mask-repeat": [{ mask: pe() }],
			"mask-size": [{ mask: me() }],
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
			blur: [{ blur: ve() }],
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
				Cf,
				_f
			] }],
			"drop-shadow-color": [{ "drop-shadow": w() }],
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
			"backdrop-blur": [{ "backdrop-blur": ve() }],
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
			"border-spacing": [{ "border-spacing": b() }],
			"border-spacing-x": [{ "border-spacing-x": b() }],
			"border-spacing-y": [{ "border-spacing-y": b() }],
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
			"perspective-origin": [{ "perspective-origin": te() }],
			rotate: [{ rotate: O() }],
			"rotate-x": [{ "rotate-x": O() }],
			"rotate-y": [{ "rotate-y": O() }],
			"rotate-z": [{ "rotate-z": O() }],
			scale: [{ scale: ye() }],
			"scale-x": [{ "scale-x": ye() }],
			"scale-y": [{ "scale-y": ye() }],
			"scale-z": [{ "scale-z": ye() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: k() }],
			"skew-x": [{ "skew-x": k() }],
			"skew-y": [{ "skew-y": k() }],
			transform: [{ transform: [
				X,
				Y,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: te() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: be() }],
			"translate-x": [{ "translate-x": be() }],
			"translate-y": [{ "translate-y": be() }],
			"translate-z": [{ "translate-z": be() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				$d,
				X,
				Y
			] }],
			accent: [{ accent: w() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: w() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": w() }],
			"scrollbar-track-color": [{ "scrollbar-track": w() }],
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
			"scroll-m": [{ "scroll-m": b() }],
			"scroll-mx": [{ "scroll-mx": b() }],
			"scroll-my": [{ "scroll-my": b() }],
			"scroll-ms": [{ "scroll-ms": b() }],
			"scroll-me": [{ "scroll-me": b() }],
			"scroll-mbs": [{ "scroll-mbs": b() }],
			"scroll-mbe": [{ "scroll-mbe": b() }],
			"scroll-mt": [{ "scroll-mt": b() }],
			"scroll-mr": [{ "scroll-mr": b() }],
			"scroll-mb": [{ "scroll-mb": b() }],
			"scroll-ml": [{ "scroll-ml": b() }],
			"scroll-p": [{ "scroll-p": b() }],
			"scroll-px": [{ "scroll-px": b() }],
			"scroll-py": [{ "scroll-py": b() }],
			"scroll-ps": [{ "scroll-ps": b() }],
			"scroll-pe": [{ "scroll-pe": b() }],
			"scroll-pbs": [{ "scroll-pbs": b() }],
			"scroll-pbe": [{ "scroll-pbe": b() }],
			"scroll-pt": [{ "scroll-pt": b() }],
			"scroll-pr": [{ "scroll-pr": b() }],
			"scroll-pb": [{ "scroll-pb": b() }],
			"scroll-pl": [{ "scroll-pl": b() }],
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
			fill: [{ fill: ["none", ...w()] }],
			"stroke-w": [{ stroke: [
				J,
				vf,
				df,
				ff
			] }],
			stroke: [{ stroke: ["none", ...w()] }],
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
}, If = (e, { extend: t = {}, override: n = {} }) => (Rf(e.theme, n.theme), Rf(e.classGroups, n.classGroups), Rf(e.conflictingClassGroups, n.conflictingClassGroups), Rf(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), Lf(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), Lf(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), zf(e.theme, t.theme), zf(e.classGroups, t.classGroups), zf(e.conflictingClassGroups, t.conflictingClassGroups), zf(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), Bf(e, t, "postfixLookupClassGroups"), Bf(e, t, "orderSensitiveModifiers"), e), Lf = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, Rf = (e, t) => {
	if (t) for (let n in t) Lf(e, n, t[n]);
}, zf = (e, t) => {
	if (t) for (let n in t) Bf(e, t, n);
}, Bf = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, Vf = (e) => Rd(e ? typeof e == "function" ? () => e(Ff()) : () => If(Ff(), e) : Ff), Hf = (e) => {
	if (cu(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !cu(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, Uf = (e) => {
	let t = Vf(Hf(e));
	return (e) => t.mergeString(e);
}, Wf, Gf = () => (Wf ||= Vf(), Wf), Kf = () => ((!Du.cachedTwMerge || Du.didTwMergeConfigChange) && (Du.didTwMergeConfigChange = !1, Du.cachedTwMerge = Uf(Du.cachedTwMergeConfig)), Du.cachedTwMerge), qf = (e) => {
	let t = e?.twMergeConfig;
	t && !cu(t) && (lu(t, Du.cachedTwMergeConfig) || (Du.cachedTwMergeConfig = t, Du.didTwMergeConfigChange = !0));
}, Jf = (e) => tu(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var Yf = Du.reset.bind(Du);
Du.reset = () => {
	Wf = void 0, Yf();
};
var Xf = (e, t) => {
	let n = Jf(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (qf(t), (t?.twMergeConfig && !cu(t.twMergeConfig) ? Kf() : Gf().mergeString)(n) || void 0);
}, Zf = nd((e, ...t) => Xf(t, e)), Qf = Zf.tv;
Zf.createTV;
// node_modules/tailwind-merge/dist/bundle-mjs.mjs
var $f = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, ep = (e, t) => ({
	classGroupId: e,
	validator: t
}), tp = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), np = "-", rp = [], ip = "arbitrary..", ap = (e) => {
	let t = cp(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return sp(e);
			let n = e.split(np);
			return op(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? $f(i, t) : t : i || rp;
			}
			return n[e] || rp;
		}
	};
}, op = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = op(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(np) : e.slice(t).join(np), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, sp = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? ip + r : void 0;
})(), cp = (e) => {
	let { theme: t, classGroups: n } = e;
	return lp(n, t);
}, lp = (e, t) => {
	let n = tp();
	for (let r in e) up(e[r], n, r, t);
	return n;
}, up = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) dp(e[a], t, n, r);
}, dp = (e, t, n, r) => {
	typeof e == "string" ? fp(e, t, n) : typeof e == "function" ? pp(e, t, n, r) : mp(e, t, n, r);
}, fp = (e, t, n) => {
	let r = e === "" ? t : hp(t, e);
	r.classGroupId = n;
}, pp = (e, t, n, r) => {
	gp(e) ? up(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(ep(n, e)));
}, mp = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		up(o, hp(t, a), n, r);
	}
}, hp = (e, t) => {
	let n = e, r = t.split(np), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = tp(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, gp = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, _p = (e) => {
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
}, vp = "!", yp = ":", bp = [], xp = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Sp = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === yp) {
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
		s.endsWith(vp) ? (c = s.slice(0, -1), l = !0) : s.startsWith(vp) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(vp) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return xp(t, l, c, d);
	};
	if (t) {
		let e = t + yp, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : xp(bp, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Cp = (e) => {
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
}, wp = (e) => ({
	cache: _p(e.cacheSize),
	parseClassName: Sp(e),
	sortModifiers: Cp(e),
	postfixLookupClassGroupIds: Tp(e),
	...ap(e)
}), Tp = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Ep = /\s+/, Dp = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Ep), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + vp : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let ee = i(g, h);
		for (let e = 0; e < ee.length; ++e) {
			let t = ee[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, Op = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = kp(n)) && (i && (i += " "), i += r);
	return i;
}, kp = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = kp(e[r])) && (n && (n += " "), n += t);
	return n;
}, Ap = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = wp(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Dp(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Op(...e));
}, jp = [], Mp = (e) => {
	let t = (t) => t[e] || jp;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Np = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Pp = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Fp = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Ip = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Lp = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Rp = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, zp = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Bp = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Vp = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Hp = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Up = (e) => Fp.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), Wp = (e) => !!e && Number.isInteger(Number(e)), Gp = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Kp = (e) => Ip.test(e), qp = () => !0, Jp = (e) => (Lp.test(e) || Rp.test(e)) && !zp.test(e), Yp = (e) => Bp.test(e) && !zp.test(e), Xp = () => !1, Zp = (e) => Vp.test(e), Qp = (e) => Hp.test(e), $p = (e) => !Q(e) && !$(e), em = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), tm = (e) => vm(e, Sm, Xp), Q = (e) => Np.test(e), nm = (e) => vm(e, Cm, Jp), rm = (e) => vm(e, wm, Yp), im = (e) => vm(e, Tm, Z), am = (e) => vm(e, Dm, qp), om = (e) => vm(e, Em, Xp), sm = (e) => vm(e, bm, Xp), cm = (e) => vm(e, xm, Qp), lm = (e) => vm(e, Om, Zp), $ = (e) => Pp.test(e), um = (e) => ym(e, Cm), dm = (e) => ym(e, wm, !0), fm = (e) => ym(e, Em), pm = (e) => ym(e, bm), mm = (e) => ym(e, Sm), hm = (e) => ym(e, xm), gm = (e) => ym(e, Om, !0), _m = (e) => ym(e, Dm, !0), vm = (e, t, n) => {
	let r = Np.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, ym = (e, t, n = !1) => {
	let r = Pp.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, bm = (e) => e === "position" || e === "percentage", xm = (e) => e === "image" || e === "url", Sm = (e) => e === "length" || e === "size" || e === "bg-size", Cm = (e) => e === "length", wm = (e) => e !== "color", Tm = (e) => e === "number", Em = (e) => e === "family-name", Dm = (e) => e === "number" || e === "weight", Om = (e) => e === "shadow", km = /*#__PURE__*/ Ap(() => {
	let e = Mp("color"), t = Mp("font"), n = Mp("text"), r = Mp("font-weight"), i = Mp("tracking"), a = Mp("leading"), o = Mp("breakpoint"), s = Mp("container"), c = Mp("spacing"), l = Mp("radius"), u = Mp("shadow"), d = Mp("inset-shadow"), f = Mp("text-shadow"), p = Mp("drop-shadow"), m = Mp("blur"), h = Mp("perspective"), g = Mp("aspect"), _ = Mp("ease"), v = Mp("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], ee = () => [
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
	], te = () => [
		...ee(),
		$,
		Q
	], ne = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], re = () => [
		"auto",
		"contain",
		"none"
	], b = () => [
		$,
		Q,
		c
	], x = () => [
		Up,
		"full",
		"auto",
		...b()
	], ie = () => [
		Wp,
		"none",
		"subgrid",
		$,
		Q
	], ae = () => [
		"auto",
		{ span: [
			"full",
			Wp,
			$,
			Q
		] },
		Wp,
		$,
		Q
	], oe = () => [
		Wp,
		"auto",
		$,
		Q
	], se = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		$,
		Q
	], ce = () => [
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
	], S = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], C = () => ["auto", ...b()], le = () => [
		Up,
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
		...b()
	], ue = () => [
		s,
		Up,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...b()
	], de = () => [
		Up,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...b()
	], w = () => [
		e,
		$,
		Q
	], fe = () => [
		...ee(),
		pm,
		sm,
		{ position: [$, Q] }
	], pe = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], me = () => [
		"auto",
		"cover",
		"contain",
		mm,
		tm,
		{ size: [$, Q] }
	], he = () => [
		Gp,
		um,
		nm
	], T = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], E = () => [
		"",
		Z,
		um,
		nm
	], ge = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], _e = () => [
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
	], D = () => [
		Z,
		Gp,
		dm,
		rm
	], ve = () => [
		"",
		"none",
		m,
		$,
		Q
	], O = () => [
		"none",
		Z,
		$,
		Q
	], ye = () => [
		"none",
		Z,
		$,
		Q
	], k = () => [
		Z,
		$,
		Q
	], be = () => [
		Up,
		"full",
		...b()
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
			blur: [Kp],
			breakpoint: [Kp],
			color: [qp],
			container: [Kp],
			"drop-shadow": [Kp],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [$p],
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
			"inset-shadow": [Kp],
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
			radius: [Kp],
			shadow: [Kp],
			spacing: ["px", Z],
			text: [Kp],
			"text-shadow": [Kp],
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
				Up,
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
			"container-named": [em],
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
			"object-position": [{ object: te() }],
			overflow: [{ overflow: ne() }],
			"overflow-x": [{ "overflow-x": ne() }],
			"overflow-y": [{ "overflow-y": ne() }],
			overscroll: [{ overscroll: re() }],
			"overscroll-x": [{ "overscroll-x": re() }],
			"overscroll-y": [{ "overscroll-y": re() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: x() }],
			"inset-x": [{ "inset-x": x() }],
			"inset-y": [{ "inset-y": x() }],
			start: [{
				"inset-s": x(),
				start: x()
			}],
			end: [{
				"inset-e": x(),
				end: x()
			}],
			"inset-bs": [{ "inset-bs": x() }],
			"inset-be": [{ "inset-be": x() }],
			top: [{ top: x() }],
			right: [{ right: x() }],
			bottom: [{ bottom: x() }],
			left: [{ left: x() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Wp,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Up,
				"full",
				"auto",
				s,
				...b()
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
				Up,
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
				Wp,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": ie() }],
			"col-start-end": [{ col: ae() }],
			"col-start": [{ "col-start": oe() }],
			"col-end": [{ "col-end": oe() }],
			"grid-rows": [{ "grid-rows": ie() }],
			"row-start-end": [{ row: ae() }],
			"row-start": [{ "row-start": oe() }],
			"row-end": [{ "row-end": oe() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": se() }],
			"auto-rows": [{ "auto-rows": se() }],
			gap: [{ gap: b() }],
			"gap-x": [{ "gap-x": b() }],
			"gap-y": [{ "gap-y": b() }],
			"justify-content": [{ justify: [...ce(), "normal"] }],
			"justify-items": [{ "justify-items": [...S(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...S()] }],
			"align-content": [{ content: ["normal", ...ce()] }],
			"align-items": [{ items: [...S(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...S(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ce() }],
			"place-items": [{ "place-items": [...S(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...S()] }],
			p: [{ p: b() }],
			px: [{ px: b() }],
			py: [{ py: b() }],
			ps: [{ ps: b() }],
			pe: [{ pe: b() }],
			pbs: [{ pbs: b() }],
			pbe: [{ pbe: b() }],
			pt: [{ pt: b() }],
			pr: [{ pr: b() }],
			pb: [{ pb: b() }],
			pl: [{ pl: b() }],
			m: [{ m: C() }],
			mx: [{ mx: C() }],
			my: [{ my: C() }],
			ms: [{ ms: C() }],
			me: [{ me: C() }],
			mbs: [{ mbs: C() }],
			mbe: [{ mbe: C() }],
			mt: [{ mt: C() }],
			mr: [{ mr: C() }],
			mb: [{ mb: C() }],
			ml: [{ ml: C() }],
			"space-x": [{ "space-x": b() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": b() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: le() }],
			"inline-size": [{ inline: ["auto", ...ue()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ue()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ue()] }],
			"block-size": [{ block: ["auto", ...de()] }],
			"min-block-size": [{ "min-block": ["auto", ...de()] }],
			"max-block-size": [{ "max-block": ["none", ...de()] }],
			w: [{ w: [
				s,
				"screen",
				...le()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...le()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...le()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...le()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...le()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...le()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				um,
				nm
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				_m,
				am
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
				Gp,
				$,
				Q
			] }],
			"font-family": [{ font: [
				fm,
				om,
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
				...b()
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
			"placeholder-color": [{ placeholder: w() }],
			"text-color": [{ text: w() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ge(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				um,
				pm,
				nm
			] }],
			"text-decoration-color": [{ decoration: w() }],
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
			indent: [{ indent: b() }],
			"tab-size": [{ tab: [
				Wp,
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
			"bg-position": [{ bg: fe() }],
			"bg-repeat": [{ bg: pe() }],
			"bg-size": [{ bg: me() }],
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
						Wp,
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
						Wp,
						$,
						Q
					]
				},
				hm,
				cm
			] }],
			"bg-color": [{ bg: w() }],
			"gradient-from-pos": [{ from: he() }],
			"gradient-via-pos": [{ via: he() }],
			"gradient-to-pos": [{ to: he() }],
			"gradient-from": [{ from: w() }],
			"gradient-via": [{ via: w() }],
			"gradient-to": [{ to: w() }],
			rounded: [{ rounded: T() }],
			"rounded-s": [{ "rounded-s": T() }],
			"rounded-e": [{ "rounded-e": T() }],
			"rounded-t": [{ "rounded-t": T() }],
			"rounded-r": [{ "rounded-r": T() }],
			"rounded-b": [{ "rounded-b": T() }],
			"rounded-l": [{ "rounded-l": T() }],
			"rounded-ss": [{ "rounded-ss": T() }],
			"rounded-se": [{ "rounded-se": T() }],
			"rounded-ee": [{ "rounded-ee": T() }],
			"rounded-es": [{ "rounded-es": T() }],
			"rounded-tl": [{ "rounded-tl": T() }],
			"rounded-tr": [{ "rounded-tr": T() }],
			"rounded-br": [{ "rounded-br": T() }],
			"rounded-bl": [{ "rounded-bl": T() }],
			"border-w": [{ border: E() }],
			"border-w-x": [{ "border-x": E() }],
			"border-w-y": [{ "border-y": E() }],
			"border-w-s": [{ "border-s": E() }],
			"border-w-e": [{ "border-e": E() }],
			"border-w-bs": [{ "border-bs": E() }],
			"border-w-be": [{ "border-be": E() }],
			"border-w-t": [{ "border-t": E() }],
			"border-w-r": [{ "border-r": E() }],
			"border-w-b": [{ "border-b": E() }],
			"border-w-l": [{ "border-l": E() }],
			"divide-x": [{ "divide-x": E() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": E() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ge(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ge(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: w() }],
			"border-color-x": [{ "border-x": w() }],
			"border-color-y": [{ "border-y": w() }],
			"border-color-s": [{ "border-s": w() }],
			"border-color-e": [{ "border-e": w() }],
			"border-color-bs": [{ "border-bs": w() }],
			"border-color-be": [{ "border-be": w() }],
			"border-color-t": [{ "border-t": w() }],
			"border-color-r": [{ "border-r": w() }],
			"border-color-b": [{ "border-b": w() }],
			"border-color-l": [{ "border-l": w() }],
			"divide-color": [{ divide: w() }],
			"outline-style": [{ outline: [
				...ge(),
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
				um,
				nm
			] }],
			"outline-color": [{ outline: w() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				gm,
				lm
			] }],
			"shadow-color": [{ shadow: w() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				gm,
				lm
			] }],
			"inset-shadow-color": [{ "inset-shadow": w() }],
			"ring-w": [{ ring: E() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: w() }],
			"ring-offset-w": [{ "ring-offset": [Z, nm] }],
			"ring-offset-color": [{ "ring-offset": w() }],
			"inset-ring-w": [{ "inset-ring": E() }],
			"inset-ring-color": [{ "inset-ring": w() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				gm,
				lm
			] }],
			"text-shadow-color": [{ "text-shadow": w() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				..._e(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": _e() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": D() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": w() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": w() }],
			"mask-image-t-from-pos": [{ "mask-t-from": D() }],
			"mask-image-t-to-pos": [{ "mask-t-to": D() }],
			"mask-image-t-from-color": [{ "mask-t-from": w() }],
			"mask-image-t-to-color": [{ "mask-t-to": w() }],
			"mask-image-r-from-pos": [{ "mask-r-from": D() }],
			"mask-image-r-to-pos": [{ "mask-r-to": D() }],
			"mask-image-r-from-color": [{ "mask-r-from": w() }],
			"mask-image-r-to-color": [{ "mask-r-to": w() }],
			"mask-image-b-from-pos": [{ "mask-b-from": D() }],
			"mask-image-b-to-pos": [{ "mask-b-to": D() }],
			"mask-image-b-from-color": [{ "mask-b-from": w() }],
			"mask-image-b-to-color": [{ "mask-b-to": w() }],
			"mask-image-l-from-pos": [{ "mask-l-from": D() }],
			"mask-image-l-to-pos": [{ "mask-l-to": D() }],
			"mask-image-l-from-color": [{ "mask-l-from": w() }],
			"mask-image-l-to-color": [{ "mask-l-to": w() }],
			"mask-image-x-from-pos": [{ "mask-x-from": D() }],
			"mask-image-x-to-pos": [{ "mask-x-to": D() }],
			"mask-image-x-from-color": [{ "mask-x-from": w() }],
			"mask-image-x-to-color": [{ "mask-x-to": w() }],
			"mask-image-y-from-pos": [{ "mask-y-from": D() }],
			"mask-image-y-to-pos": [{ "mask-y-to": D() }],
			"mask-image-y-from-color": [{ "mask-y-from": w() }],
			"mask-image-y-to-color": [{ "mask-y-to": w() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": D() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": w() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": w() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": te() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				Z,
				$,
				Q
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": D() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": D() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": w() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": w() }],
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
			"mask-position": [{ mask: fe() }],
			"mask-repeat": [{ mask: pe() }],
			"mask-size": [{ mask: me() }],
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
			blur: [{ blur: ve() }],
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
				gm,
				lm
			] }],
			"drop-shadow-color": [{ "drop-shadow": w() }],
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
			"backdrop-blur": [{ "backdrop-blur": ve() }],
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
			"border-spacing": [{ "border-spacing": b() }],
			"border-spacing-x": [{ "border-spacing-x": b() }],
			"border-spacing-y": [{ "border-spacing-y": b() }],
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
			"perspective-origin": [{ "perspective-origin": te() }],
			rotate: [{ rotate: O() }],
			"rotate-x": [{ "rotate-x": O() }],
			"rotate-y": [{ "rotate-y": O() }],
			"rotate-z": [{ "rotate-z": O() }],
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
			"transform-origin": [{ origin: te() }],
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
				Wp,
				$,
				Q
			] }],
			accent: [{ accent: w() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: w() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": w() }],
			"scrollbar-track-color": [{ "scrollbar-track": w() }],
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
			"scroll-m": [{ "scroll-m": b() }],
			"scroll-mx": [{ "scroll-mx": b() }],
			"scroll-my": [{ "scroll-my": b() }],
			"scroll-ms": [{ "scroll-ms": b() }],
			"scroll-me": [{ "scroll-me": b() }],
			"scroll-mbs": [{ "scroll-mbs": b() }],
			"scroll-mbe": [{ "scroll-mbe": b() }],
			"scroll-mt": [{ "scroll-mt": b() }],
			"scroll-mr": [{ "scroll-mr": b() }],
			"scroll-mb": [{ "scroll-mb": b() }],
			"scroll-ml": [{ "scroll-ml": b() }],
			"scroll-p": [{ "scroll-p": b() }],
			"scroll-px": [{ "scroll-px": b() }],
			"scroll-py": [{ "scroll-py": b() }],
			"scroll-ps": [{ "scroll-ps": b() }],
			"scroll-pe": [{ "scroll-pe": b() }],
			"scroll-pbs": [{ "scroll-pbs": b() }],
			"scroll-pbe": [{ "scroll-pbe": b() }],
			"scroll-pt": [{ "scroll-pt": b() }],
			"scroll-pr": [{ "scroll-pr": b() }],
			"scroll-pb": [{ "scroll-pb": b() }],
			"scroll-pl": [{ "scroll-pl": b() }],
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
			fill: [{ fill: ["none", ...w()] }],
			"stroke-w": [{ stroke: [
				Z,
				um,
				nm,
				im
			] }],
			stroke: [{ stroke: ["none", ...w()] }],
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
}), Am = (...e) => km(Ta(e)), jm = Qf({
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
}), Mm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class",
	"variant",
	"size"
]);
function Nm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = K(t, "variant", 3, "default"), i = K(t, "size", 3, "default"), a = /* @__PURE__ */ uo(t, Mm);
	var o = U(), s = R(o);
	{
		let e = /* @__PURE__ */ M(() => Am(jm({
			variant: r(),
			size: i()
		}), "", t.class));
		Ma(s, () => uc, (t, r) => {
			r(t, po({
				"data-slot": "alert-dialog-action",
				get class() {
					return H(e);
				}
			}, () => a, {
				get ref() {
					return n();
				},
				set ref(e) {
					n(e);
				}
			}));
		});
	}
	W(e, o), j();
}
// dialog/ui/alert-dialog/alert-dialog-cancel.svelte
var Pm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class",
	"variant",
	"size"
]);
function Fm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = K(t, "variant", 3, "outline"), i = K(t, "size", 3, "default"), a = /* @__PURE__ */ uo(t, Pm);
	var o = U(), s = R(o);
	{
		let e = /* @__PURE__ */ M(() => Am(jm({
			variant: r(),
			size: i()
		}), "", t.class));
		Ma(s, () => pc, (t, r) => {
			r(t, po({
				"data-slot": "alert-dialog-cancel",
				get class() {
					return H(e);
				}
			}, () => a, {
				get ref() {
					return n();
				},
				set ref(e) {
					n(e);
				}
			}));
		});
	}
	W(e, o), j();
}
// dialog/ui/alert-dialog/alert-dialog-overlay.svelte
var Im = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class"
]);
function Lm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = /* @__PURE__ */ uo(t, Im);
	var i = U(), a = R(i);
	{
		let e = /* @__PURE__ */ M(() => Am("data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 bg-scrim duration-100 supports-backdrop-filter:backdrop-blur-xs fixed inset-0 z-50", t.class));
		Ma(a, () => Xl, (t, i) => {
			i(t, po({
				"data-slot": "alert-dialog-overlay",
				get class() {
					return H(e);
				}
			}, () => r, {
				get ref() {
					return n();
				},
				set ref(e) {
					n(e);
				}
			}));
		});
	}
	W(e, i), j();
}
// dialog/ui/alert-dialog/alert-dialog-portal.svelte
var Rm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function zm(e, t) {
	let n = /* @__PURE__ */ uo(t, Rm);
	var r = U();
	Ma(R(r), () => xc, (e, t) => {
		t(e, po(() => n));
	}), W(e, r);
}
// dialog/ui/alert-dialog/alert-dialog-content.svelte
var Bm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class",
	"size",
	"portalProps"
]), Vm = /* @__PURE__ */ ca("<!> <!>", 1);
function Hm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = K(t, "size", 3, "default"), i = /* @__PURE__ */ uo(t, Bm);
	zm(e, po(() => t.portalProps, {
		children: (e, a) => {
			var o = Vm(), s = R(o);
			Lm(s, {});
			var c = bn(s, 2);
			{
				let e = /* @__PURE__ */ M(() => Am("data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 bg-popover text-popover-foreground ring-foreground/10 gap-6 rounded-xl p-6 ring-1 duration-100 data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-lg group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 outline-none", t.class));
				Ma(c, () => ql, (t, a) => {
					a(t, po({
						"data-slot": "alert-dialog-content",
						get "data-size"() {
							return r();
						},
						get class() {
							return H(e);
						}
					}, () => i, {
						get ref() {
							return n();
						},
						set ref(e) {
							n(e);
						}
					}));
				});
			}
			W(e, o);
		},
		$$slots: { default: !0 }
	})), j();
}
// dialog/ui/alert-dialog/alert-dialog-description.svelte
var Um = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class"
]);
function Wm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = /* @__PURE__ */ uo(t, Um);
	var i = U(), a = R(i);
	{
		let e = /* @__PURE__ */ M(() => Am("text-muted-foreground *:[a]:hover:text-foreground text-sm text-balance md:text-pretty *:[a]:underline *:[a]:underline-offset-3", t.class));
		Ma(a, () => $l, (t, i) => {
			i(t, po({
				"data-slot": "alert-dialog-description",
				get class() {
					return H(e);
				}
			}, () => r, {
				get ref() {
					return n();
				},
				set ref(e) {
					n(e);
				}
			}));
		});
	}
	W(e, i), j();
}
// dialog/ui/alert-dialog/alert-dialog-footer.svelte
var Gm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class",
	"children"
]), Km = /* @__PURE__ */ ca("<div><!></div>");
function qm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = /* @__PURE__ */ uo(t, Gm);
	var i = Km();
	to(i, (e) => ({
		"data-slot": "alert-dialog-footer",
		class: e,
		...r
	}), [() => Am("flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", t.class)]), G(vn(i), () => t.children ?? f), Se(i), oo(i, (e) => n(e), () => n()), W(e, i), j();
}
// dialog/ui/alert-dialog/alert-dialog-header.svelte
var Jm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class",
	"children"
]), Ym = /* @__PURE__ */ ca("<div><!></div>");
function Xm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = /* @__PURE__ */ uo(t, Jm);
	var i = Ym();
	to(i, (e) => ({
		"data-slot": "alert-dialog-header",
		class: e,
		...r
	}), [() => Am("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", t.class)]), G(vn(i), () => t.children ?? f), Se(i), oo(i, (e) => n(e), () => n()), W(e, i), j();
}
// dialog/ui/alert-dialog/alert-dialog-title.svelte
var Zm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"class"
]);
function Qm(e, t) {
	A(t, !0);
	let n = K(t, "ref", 15, null), r = /* @__PURE__ */ uo(t, Zm);
	var i = U(), a = R(i);
	{
		let e = /* @__PURE__ */ M(() => Am("cn-font-heading text-lg font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", t.class));
		Ma(a, () => sc, (t, i) => {
			i(t, po({
				"data-slot": "alert-dialog-title",
				get class() {
					return H(e);
				}
			}, () => r, {
				get ref() {
					return n();
				},
				set ref(e) {
					n(e);
				}
			}));
		});
	}
	W(e, i), j();
}
// dialog/ui/alert-dialog/alert-dialog.svelte
var $m = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"open"
]);
function eh(e, t) {
	A(t, !0);
	let n = K(t, "open", 15, !1), r = /* @__PURE__ */ uo(t, $m);
	var i = U();
	Ma(R(i), () => ic, (e, t) => {
		t(e, po(() => r, {
			get open() {
				return n();
			},
			set open(e) {
				n(e);
			}
		}));
	}), W(e, i), j();
}
// dialog/DeleteDialog.svelte
var th = /* @__PURE__ */ ca("将永久删除 <strong> </strong>。此操作无法撤销。", 1), nh = /* @__PURE__ */ ca("<!> <!>", 1), rh = /* @__PURE__ */ ca("<!> <form method=\"post\"><!></form>", 1);
function ih(e, t) {
	A(t, !0);
	let n = /* @__PURE__ */ I(!1), r = /* @__PURE__ */ I(""), i = /* @__PURE__ */ I(""), a, o, s = /* @__PURE__ */ I(null);
	function c(e) {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return;
		let t = e.target.closest("a[data-delete-name]");
		t && (e.preventDefault(), a = t, L(r, t.dataset.deleteName ?? "", !0), L(i, t.href, !0), L(n, !0));
	}
	function l(e) {
		H(s) && (e.preventDefault(), H(s).focus());
	}
	function u(e) {
		e.preventDefault(), a?.focus();
	}
	mo(() => (document.addEventListener("click", c), () => document.removeEventListener("click", c)));
	var d = U();
	Ma(R(d), () => eh, (e, t) => {
		t(e, {
			get open() {
				return H(n);
			},
			set open(e) {
				L(n, e, !0);
			},
			children: (e, t) => {
				var n = U();
				Ma(R(n), () => Hm, (e, t) => {
					t(e, {
						onOpenAutoFocus: l,
						onCloseAutoFocus: u,
						children: (e, t) => {
							var n = rh(), a = R(n);
							Ma(a, () => Xm, (e, t) => {
								t(e, {
									children: (e, t) => {
										var n = nh(), i = R(n);
										Ma(i, () => Qm, (e, t) => {
											t(e, {
												children: (e, t) => {
													Ce(), W(e, la("确认删除用户"));
												},
												$$slots: { default: !0 }
											});
										}), Ma(bn(i, 2), () => Wm, (e, t) => {
											t(e, {
												class: "wrap-anywhere",
												children: (e, t) => {
													Ce();
													var n = th(), i = yn(bn(R(n)), !0);
													Ce(), hr(() => ma(i, H(r))), W(e, n);
												},
												$$slots: { default: !0 }
											});
										}), W(e, n);
									},
									$$slots: { default: !0 }
								});
							});
							var c = bn(a, 2);
							Ma(vn(c), () => qm, (e, t) => {
								t(e, {
									children: (e, t) => {
										var n = nh(), r = R(n);
										Ma(r, () => Fm, (e, t) => {
											t(e, {
												get ref() {
													return H(s);
												},
												set ref(e) {
													L(s, e, !0);
												},
												children: (e, t) => {
													Ce(), W(e, la("取消"));
												},
												$$slots: { default: !0 }
											});
										}), Ma(bn(r, 2), () => Nm, (e, t) => {
											t(e, {
												variant: "destructive",
												onclick: () => o.requestSubmit(),
												children: (e, t) => {
													Ce(), W(e, la("确认删除"));
												},
												$$slots: { default: !0 }
											});
										}), W(e, n);
									},
									$$slots: { default: !0 }
								});
							}), Se(c), oo(c, (e) => o = e, () => o), hr(() => $a(c, "action", H(i))), W(e, n);
						},
						$$slots: { default: !0 }
					});
				}), W(e, n);
			},
			$$slots: { default: !0 }
		});
	}), W(e, d), j();
}
// dialog/mount.ts
var ah = document.getElementById("delete-dialog");
ah && ha(ih, { target: ah });
