function $h(n) {
  let e, t = 0;
  const i = {};
  for (const r of n) {
    const { cad: s } = r;
    if (s !== void 0) {
      const o = (i[s] ?? 0) + 1;
      o > t && (t = o, e = s), i[s] = o;
    }
  }
  return e;
}
const go = "copper", Il = "soldermask", Ul = "silkscreen", Nl = "solderpaste", jh = "drill", Kh = "outline", Jh = "drawing", rs = "top", ss = "bottom", Qh = "inner", Ol = "all", ht = "kicad", Bt = "altium", ed = "allegro", nn = "eagle", lt = "eagle-legacy", qt = "eagle-oshpark", Yt = "eagle-pcbng", un = "geda-pcb", Zt = "orcad", hn = "diptrace", Rr = [
  // High-priority non-matches
  {
    type: void 0,
    side: void 0,
    matchers: [
      // Eagle gerber generation metadata
      {
        ext: "gpi",
        cad: [nn, lt, qt, Yt]
      },
      // Eagle drill generation metadata
      {
        ext: "dri",
        cad: [nn, lt, qt, Yt]
      },
      // General data/BOM files
      { ext: "csv", cad: void 0 },
      // Pick-n-place BOMs
      { match: /pnp_bom/, cad: Yt }
    ]
  },
  {
    type: go,
    side: rs,
    matchers: [
      { ext: "cmp", cad: lt },
      { ext: "top", cad: [lt, Zt] },
      { ext: "gtl", cad: [ht, Bt] },
      { ext: "toplayer\\.ger", cad: qt },
      { match: /top\.\w+$/, cad: [un, hn] },
      { match: /f[._]cu/, cad: ht },
      { match: /copper_top/, cad: nn },
      { match: /top_copper/, cad: Yt },
      { match: /top copper/, cad: void 0 }
    ]
  },
  {
    type: Il,
    side: rs,
    matchers: [
      { ext: "stc", cad: lt },
      { ext: "tsm", cad: lt },
      { ext: "gts", cad: [ht, Bt] },
      { ext: "smt", cad: Zt },
      { ext: "topsoldermask\\.ger", cad: qt },
      { match: /topmask\.\w+$/, cad: [un, hn] },
      { match: /f[._]mask/, cad: ht },
      { match: /soldermask_top/, cad: nn },
      { match: /top_mask/, cad: Yt },
      { match: /top solder resist/, cad: void 0 }
    ]
  },
  {
    type: Ul,
    side: rs,
    matchers: [
      { ext: "plc", cad: lt },
      { ext: "tsk", cad: lt },
      { ext: "gto", cad: [ht, Bt] },
      { ext: "sst", cad: Zt },
      { ext: "topsilkscreen\\.ger", cad: qt },
      { match: /topsilk\.\w+$/, cad: [un, hn] },
      { match: /f[._]silks/, cad: ht },
      { match: /silkscreen_top/, cad: nn },
      { match: /top_silk/, cad: Yt },
      { match: /top silk screen/, cad: void 0 }
    ]
  },
  {
    type: Nl,
    side: rs,
    matchers: [
      { ext: "crc", cad: lt },
      { ext: "tsp", cad: lt },
      { ext: "gtp", cad: [ht, Bt] },
      { ext: "spt", cad: Zt },
      { ext: "tcream\\.ger", cad: qt },
      { match: /toppaste\.\w+$/, cad: [un, hn] },
      { match: /f[._]paste/, cad: ht },
      { match: /solderpaste_top/, cad: nn },
      { match: /top_paste/, cad: Yt }
    ]
  },
  {
    type: go,
    side: ss,
    matchers: [
      { ext: "sol", cad: lt },
      { ext: "bot", cad: [lt, Zt] },
      { ext: "gbl", cad: [ht, Bt] },
      { ext: "bottomlayer\\.ger", cad: qt },
      { match: /bottom\.\w+$/, cad: [un, hn] },
      { match: /b[._]cu/, cad: ht },
      { match: /copper_bottom/, cad: nn },
      { match: /bottom_copper/, cad: Yt },
      { match: /bottom copper/, cad: void 0 }
    ]
  },
  {
    type: Il,
    side: ss,
    matchers: [
      { ext: "sts", cad: lt },
      { ext: "bsm", cad: lt },
      { ext: "gbs", cad: [ht, Bt] },
      { ext: "smb", cad: Zt },
      { ext: "bottomsoldermask\\.ger", cad: qt },
      { match: /bottommask\.\w+$/, cad: [un, hn] },
      { match: /b[._]mask/, cad: ht },
      { match: /soldermask_bottom/, cad: nn },
      { match: /bottom_mask/, cad: Yt },
      { match: /bottom solder resist/, cad: void 0 }
    ]
  },
  {
    type: Ul,
    side: ss,
    matchers: [
      { ext: "pls", cad: lt },
      { ext: "bsk", cad: lt },
      { ext: "gbo", cad: [ht, Bt] },
      { ext: "ssb", cad: Zt },
      { ext: "bottomsilkscreen\\.ger", cad: qt },
      { match: /bottomsilk\.\w+$/, cad: [un, hn] },
      { match: /b[._]silks/, cad: ht },
      { match: /silkscreen_bottom/, cad: nn },
      { match: /bottom_silk/, cad: Yt },
      { match: /bottom silk screen/, cad: void 0 }
    ]
  },
  {
    type: Nl,
    side: ss,
    matchers: [
      { ext: "crs", cad: lt },
      { ext: "bsp", cad: lt },
      { ext: "gbp", cad: [ht, Bt] },
      { ext: "spb", cad: Zt },
      { ext: "bcream\\.ger", cad: qt },
      { match: /bottompaste\.\w+$/, cad: [un, hn] },
      { match: /b[._]paste/, cad: ht },
      { match: /solderpaste_bottom/, cad: nn },
      { match: /bottom_paste/, cad: Yt }
    ]
  },
  {
    type: go,
    side: Qh,
    matchers: [
      { ext: "ly\\d+", cad: lt },
      { ext: "gp?\\d+", cad: [ht, Bt] },
      { ext: "in\\d+", cad: Zt },
      { ext: "internalplane\\d+\\.ger", cad: qt },
      { match: /in(?:ner)?\d+[._]cu/, cad: ht },
      { match: /inner/, cad: hn }
    ]
  },
  {
    type: Kh,
    side: Ol,
    matchers: [
      { ext: "dim", cad: lt },
      { ext: "mil", cad: lt },
      { ext: "gml", cad: lt },
      { ext: "gm\\d+", cad: [ht, Bt] },
      { ext: "gko", cad: Bt },
      { ext: "fab", cad: Zt },
      { ext: "drd", cad: Zt },
      { match: /outline/, cad: [un, Yt] },
      { match: /boardoutline/, cad: [qt, hn] },
      { match: /edge[._]cuts/, cad: ht },
      { match: /profile/, cad: nn },
      { match: /mechanical \d+/, cad: void 0 }
    ]
  },
  {
    type: jh,
    side: Ol,
    matchers: [
      {
        ext: "xln",
        cad: [nn, lt, qt]
      },
      { ext: "exc", cad: lt },
      { ext: "drd", cad: lt },
      { ext: "drl", cad: [ht, hn] },
      { ext: "tap", cad: Zt },
      { ext: "npt", cad: Zt },
      { ext: "plated-drill\\.cnc", cad: un },
      { match: /fab/, cad: un },
      { match: /npth/, cad: [ht, Bt] },
      { match: /pth/, cad: Bt },
      { match: /drill/, cad: Yt },
      { match: /st-link/, cad: Bt }
    ]
  },
  {
    type: Jh,
    side: void 0,
    matchers: [
      { ext: "pos", cad: ht },
      { ext: "art", cad: ed },
      { ext: "gbr", cad: void 0 },
      { ext: "gbx", cad: void 0 },
      { ext: "ger", cad: void 0 },
      { ext: "pho", cad: void 0 }
    ]
  }
], td = Rr.flatMap((n) => n.matchers.flatMap((e) => {
  const t = Array.isArray(e.cad) ? e.cad : [e.cad], i = "ext" in e ? new RegExp("\\." + e.ext + "$", "i") : new RegExp(e.match, "i");
  return t.map((r) => ({
    type: n.type,
    side: n.side,
    match: i,
    cad: r
  }));
}));
function nd(n) {
  return td.map((e) => e.match.test(n) ? { ...e, filename: n } : void 0).filter((e) => e !== void 0);
}
function Cy(n) {
  typeof n == "string" && (n = [n]);
  const e = n.flatMap((i) => nd(i)), t = $h(e);
  return Object.fromEntries(
    n.map((i) => {
      const r = id(e, i, t), s = r === void 0 ? { type: void 0, side: void 0 } : { type: r.type, side: r.side };
      return [i, s];
    })
  );
}
function Py() {
  return Rr.map((n) => ({ type: n.type, side: n.side })).filter((n) => n.type !== void 0);
}
function Ly(n) {
  const e = Rr.some((r) => r.side === n.side && r.type === n.type), t = Rr.some((r) => r.side === n.side), i = Rr.some((r) => r.type === n.type);
  return {
    valid: e,
    side: t ? n.side : void 0,
    type: i ? n.type : void 0
  };
}
function id(n, e, t) {
  const i = n.filter((s) => s.filename === e);
  return i.find((s) => s.cad === t) ?? i[0];
}
function rd(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Ns = { exports: {} }, sd = Ns.exports, Fl;
function od() {
  return Fl || (Fl = 1, function(n) {
    (function(e, t) {
      n.exports ? n.exports = t() : e.moo = t();
    })(sd, function() {
      var e = Object.prototype.hasOwnProperty, t = Object.prototype.toString, i = typeof new RegExp().sticky == "boolean";
      function r(x) {
        return x && t.call(x) === "[object RegExp]";
      }
      function s(x) {
        return x && typeof x == "object" && !r(x) && !Array.isArray(x);
      }
      function o(x) {
        return x.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
      }
      function a(x) {
        var C = new RegExp("|" + x);
        return C.exec("").length - 1;
      }
      function l(x) {
        return "(" + x + ")";
      }
      function c(x) {
        if (!x.length) return "(?!)";
        var C = x.map(function(P) {
          return "(?:" + P + ")";
        }).join("|");
        return "(?:" + C + ")";
      }
      function u(x) {
        if (typeof x == "string")
          return "(?:" + o(x) + ")";
        if (r(x)) {
          if (x.ignoreCase) throw new Error("RegExp /i flag not allowed");
          if (x.global) throw new Error("RegExp /g flag is implied");
          if (x.sticky) throw new Error("RegExp /y flag is implied");
          if (x.multiline) throw new Error("RegExp /m flag is implied");
          return x.source;
        } else
          throw new Error("Not a pattern: " + x);
      }
      function h(x, C) {
        return x.length > C ? x : Array(C - x.length + 1).join(" ") + x;
      }
      function d(x, C) {
        for (var P = x.length, N = 0; ; ) {
          var G = x.lastIndexOf(`
`, P - 1);
          if (G === -1 || (N++, P = G, N === C) || P === 0)
            break;
        }
        var F = N < C ? 0 : P + 1;
        return x.substring(F).split(`
`);
      }
      function f(x) {
        for (var C = Object.getOwnPropertyNames(x), P = [], N = 0; N < C.length; N++) {
          var G = C[N], F = x[G], q = [].concat(F);
          if (G === "include") {
            for (var H = 0; H < q.length; H++)
              P.push({ include: q[H] });
            continue;
          }
          var ne = [];
          q.forEach(function(ee) {
            s(ee) ? (ne.length && P.push(v(G, ne)), P.push(v(G, ee)), ne = []) : ne.push(ee);
          }), ne.length && P.push(v(G, ne));
        }
        return P;
      }
      function g(x) {
        for (var C = [], P = 0; P < x.length; P++) {
          var N = x[P];
          if (N.include) {
            for (var G = [].concat(N.include), F = 0; F < G.length; F++)
              C.push({ include: G[F] });
            continue;
          }
          if (!N.type)
            throw new Error("Rule has no type: " + JSON.stringify(N));
          C.push(v(N.type, N));
        }
        return C;
      }
      function v(x, C) {
        if (s(C) || (C = { match: C }), C.include)
          throw new Error("Matching rules cannot also include states");
        var P = {
          defaultType: x,
          lineBreaks: !!C.error || !!C.fallback,
          pop: !1,
          next: null,
          push: null,
          error: !1,
          fallback: !1,
          value: null,
          type: null,
          shouldThrow: !1
        };
        for (var N in C)
          e.call(C, N) && (P[N] = C[N]);
        if (typeof P.type == "string" && x !== P.type)
          throw new Error("Type transform cannot be a string (type '" + P.type + "' for token '" + x + "')");
        var G = P.match;
        return P.match = Array.isArray(G) ? G : G ? [G] : [], P.match.sort(function(F, q) {
          return r(F) && r(q) ? 0 : r(q) ? -1 : r(F) ? 1 : q.length - F.length;
        }), P;
      }
      function m(x) {
        return Array.isArray(x) ? g(x) : f(x);
      }
      var p = v("error", { lineBreaks: !0, shouldThrow: !0 });
      function A(x, C) {
        for (var P = null, N = /* @__PURE__ */ Object.create(null), G = !0, F = null, q = [], H = [], ne = 0; ne < x.length; ne++)
          x[ne].fallback && (G = !1);
        for (var ne = 0; ne < x.length; ne++) {
          var ee = x[ne];
          if (ee.include)
            throw new Error("Inheritance is not allowed in stateless lexers");
          if (ee.error || ee.fallback) {
            if (P)
              throw !ee.fallback == !P.fallback ? new Error("Multiple " + (ee.fallback ? "fallback" : "error") + " rules not allowed (for token '" + ee.defaultType + "')") : new Error("fallback and error are mutually exclusive (for token '" + ee.defaultType + "')");
            P = ee;
          }
          var he = ee.match.slice();
          if (G)
            for (; he.length && typeof he[0] == "string" && he[0].length === 1; ) {
              var Pe = he.shift();
              N[Pe.charCodeAt(0)] = ee;
            }
          if (ee.pop || ee.push || ee.next) {
            if (!C)
              throw new Error("State-switching options are not allowed in stateless lexers (for token '" + ee.defaultType + "')");
            if (ee.fallback)
              throw new Error("State-switching options are not allowed on fallback tokens (for token '" + ee.defaultType + "')");
          }
          if (he.length !== 0) {
            G = !1, q.push(ee);
            for (var Ge = 0; Ge < he.length; Ge++) {
              var j = he[Ge];
              if (r(j)) {
                if (F === null)
                  F = j.unicode;
                else if (F !== j.unicode && ee.fallback === !1)
                  throw new Error("If one rule is /u then all must be");
              }
            }
            var se = c(he.map(u)), fe = new RegExp(se);
            if (fe.test(""))
              throw new Error("RegExp matches empty string: " + fe);
            var de = a(se);
            if (de > 0)
              throw new Error("RegExp has capture groups: " + fe + `
Use (?: … ) instead`);
            if (!ee.lineBreaks && fe.test(`
`))
              throw new Error("Rule should declare lineBreaks: " + fe);
            H.push(l(se));
          }
        }
        var Ae = P && P.fallback, ke = i && !Ae ? "ym" : "gm", we = i || Ae ? "" : "|";
        F === !0 && (ke += "u");
        var qe = new RegExp(c(H) + we, ke);
        return { regexp: qe, groups: q, fast: N, error: P || p };
      }
      function E(x) {
        var C = A(m(x));
        return new w({ start: C }, "start");
      }
      function S(x, C, P) {
        var N = x && (x.push || x.next);
        if (N && !P[N])
          throw new Error("Missing state '" + N + "' (in token '" + x.defaultType + "' of state '" + C + "')");
        if (x && x.pop && +x.pop != 1)
          throw new Error("pop must be 1 (in token '" + x.defaultType + "' of state '" + C + "')");
      }
      function O(x, C) {
        var P = x.$all ? m(x.$all) : [];
        delete x.$all;
        var N = Object.getOwnPropertyNames(x);
        C || (C = N[0]);
        for (var G = /* @__PURE__ */ Object.create(null), F = 0; F < N.length; F++) {
          var q = N[F];
          G[q] = m(x[q]).concat(P);
        }
        for (var F = 0; F < N.length; F++)
          for (var q = N[F], H = G[q], ne = /* @__PURE__ */ Object.create(null), ee = 0; ee < H.length; ee++) {
            var he = H[ee];
            if (he.include) {
              var Pe = [ee, 1];
              if (he.include !== q && !ne[he.include]) {
                ne[he.include] = !0;
                var Ge = G[he.include];
                if (!Ge)
                  throw new Error("Cannot include nonexistent state '" + he.include + "' (in state '" + q + "')");
                for (var j = 0; j < Ge.length; j++) {
                  var se = Ge[j];
                  H.indexOf(se) === -1 && Pe.push(se);
                }
              }
              H.splice.apply(H, Pe), ee--;
            }
          }
        for (var fe = /* @__PURE__ */ Object.create(null), F = 0; F < N.length; F++) {
          var q = N[F];
          fe[q] = A(G[q], !0);
        }
        for (var F = 0; F < N.length; F++) {
          for (var de = N[F], Ae = fe[de], ke = Ae.groups, ee = 0; ee < ke.length; ee++)
            S(ke[ee], de, fe);
          for (var we = Object.getOwnPropertyNames(Ae.fast), ee = 0; ee < we.length; ee++)
            S(Ae.fast[we[ee]], de, fe);
        }
        return new w(fe, C);
      }
      function L(x) {
        for (var C = typeof Map < "u", P = C ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null), N = Object.getOwnPropertyNames(x), G = 0; G < N.length; G++) {
          var F = N[G], q = x[F], H = Array.isArray(q) ? q : [q];
          H.forEach(function(ne) {
            if (typeof ne != "string")
              throw new Error("keyword must be string (in keyword '" + F + "')");
            C ? P.set(ne, F) : P[ne] = F;
          });
        }
        return function(ne) {
          return C ? P.get(ne) : P[ne];
        };
      }
      var w = function(x, C) {
        this.startState = C, this.states = x, this.buffer = "", this.stack = [], this.reset();
      };
      w.prototype.reset = function(x, C) {
        return this.buffer = x || "", this.index = 0, this.line = C ? C.line : 1, this.col = C ? C.col : 1, this.queuedToken = C ? C.queuedToken : null, this.queuedText = C ? C.queuedText : "", this.queuedThrow = C ? C.queuedThrow : null, this.setState(C ? C.state : this.startState), this.stack = C && C.stack ? C.stack.slice() : [], this;
      }, w.prototype.save = function() {
        return {
          line: this.line,
          col: this.col,
          state: this.state,
          stack: this.stack.slice(),
          queuedToken: this.queuedToken,
          queuedText: this.queuedText,
          queuedThrow: this.queuedThrow
        };
      }, w.prototype.setState = function(x) {
        if (!(!x || this.state === x)) {
          this.state = x;
          var C = this.states[x];
          this.groups = C.groups, this.error = C.error, this.re = C.regexp, this.fast = C.fast;
        }
      }, w.prototype.popState = function() {
        this.setState(this.stack.pop());
      }, w.prototype.pushState = function(x) {
        this.stack.push(this.state), this.setState(x);
      };
      var U = i ? function(x, C) {
        return x.exec(C);
      } : function(x, C) {
        var P = x.exec(C);
        return P[0].length === 0 ? null : P;
      };
      w.prototype._getGroup = function(x) {
        for (var C = this.groups.length, P = 0; P < C; P++)
          if (x[P + 1] !== void 0)
            return this.groups[P];
        throw new Error("Cannot find token type for matched text");
      };
      function b() {
        return this.value;
      }
      if (w.prototype.next = function() {
        var x = this.index;
        if (this.queuedGroup) {
          var C = this._token(this.queuedGroup, this.queuedText, x);
          return this.queuedGroup = null, this.queuedText = "", C;
        }
        var P = this.buffer;
        if (x !== P.length) {
          var q = this.fast[P.charCodeAt(x)];
          if (q)
            return this._token(q, P.charAt(x), x);
          var N = this.re;
          N.lastIndex = x;
          var G = U(N, P), F = this.error;
          if (G == null)
            return this._token(F, P.slice(x, P.length), x);
          var q = this._getGroup(G), H = G[0];
          return F.fallback && G.index !== x ? (this.queuedGroup = q, this.queuedText = H, this._token(F, P.slice(x, G.index), x)) : this._token(q, H, x);
        }
      }, w.prototype._token = function(x, C, P) {
        var N = 0;
        if (x.lineBreaks) {
          var G = /\n/g, F = 1;
          if (C === `
`)
            N = 1;
          else
            for (; G.exec(C); )
              N++, F = G.lastIndex;
        }
        var q = {
          type: typeof x.type == "function" && x.type(C) || x.defaultType,
          value: typeof x.value == "function" ? x.value(C) : C,
          text: C,
          toString: b,
          offset: P,
          lineBreaks: N,
          line: this.line,
          col: this.col
        }, H = C.length;
        if (this.index += H, this.line += N, N !== 0 ? this.col = H - F + 1 : this.col += H, x.shouldThrow) {
          var ne = new Error(this.formatError(q, "invalid syntax"));
          throw ne;
        }
        return x.pop ? this.popState() : x.push ? this.pushState(x.push) : x.next && this.setState(x.next), q;
      }, typeof Symbol < "u" && Symbol.iterator) {
        var y = function(x) {
          this.lexer = x;
        };
        y.prototype.next = function() {
          var x = this.lexer.next();
          return { value: x, done: !x };
        }, y.prototype[Symbol.iterator] = function() {
          return this;
        }, w.prototype[Symbol.iterator] = function() {
          return new y(this);
        };
      }
      return w.prototype.formatError = function(x, C) {
        if (x == null)
          var P = this.buffer.slice(this.index), x = {
            text: P,
            offset: this.index,
            lineBreaks: P.indexOf(`
`) === -1 ? 0 : 1,
            line: this.line,
            col: this.col
          };
        var N = 2, G = Math.max(x.line - N, 1), F = x.line + N, q = String(F).length, H = d(
          this.buffer,
          this.line - x.line + N + 1
        ).slice(0, 5), ne = [];
        ne.push(C + " at line " + x.line + " col " + x.col + ":"), ne.push("");
        for (var ee = 0; ee < H.length; ee++) {
          var he = H[ee], Pe = G + ee;
          ne.push(h(String(Pe), q) + "  " + he), Pe === x.line && ne.push(h("", q + x.col + 1) + "^");
        }
        return ne.join(`
`);
      }, w.prototype.clone = function() {
        return new w(this.states, this.state);
      }, w.prototype.has = function(x) {
        return !0;
      }, {
        compile: E,
        states: O,
        error: Object.freeze({ error: !0 }),
        fallback: Object.freeze({ fallback: !0 }),
        keywords: L
      };
    });
  }(Ns)), Ns.exports;
}
var ad = od();
const au = /* @__PURE__ */ rd(ad), Cr = "T_CODE", Qe = "G_CODE", ni = "M_CODE", En = "D_CODE", ct = "ASTERISK", Ct = "PERCENT", lu = "EQUALS", ir = "COMMA", xi = "OPERATOR", ea = "GERBER_FORMAT", Ws = "GERBER_UNITS", cu = "GERBER_TOOL_MACRO", uu = "GERBER_TOOL_DEF", hu = "GERBER_LOAD_POLARITY", du = "GERBER_STEP_REPEAT", Ur = "GERBER_MACRO_VARIABLE", fu = "SEMICOLON", pu = "DRILL_UNITS", ta = "DRILL_ZERO_INCLUSION", vt = "COORD_CHAR", yt = "NUMBER", ld = "WORD", cd = "WHITESPACE", xn = "NEWLINE", ud = "CATCHALL", hd = "ERROR", dd = /^0*/, mu = (n) => n.replace(dd, ""), os = (n) => {
  const e = mu(n.slice(1));
  return e === "" ? "0" : e;
}, fd = {
  [Cr]: {
    match: /T\d+/,
    value: os
  },
  [Qe]: {
    match: /G\d+/,
    value: os
  },
  [ni]: {
    match: /M\d+/,
    value: os
  },
  [En]: {
    match: /D\d+/,
    value: os
  },
  [ct]: "*",
  [Ct]: "%",
  [lu]: "=",
  [ea]: {
    match: /FS[ADILT]+/,
    value: (n) => n.slice(2)
  },
  [Ws]: {
    match: /MO(?:IN|MM)/,
    value: (n) => n.slice(2)
  },
  [cu]: {
    // "-" in a tool name is illegal, but some gerber writers misbehave
    // https://github.com/mcous/gerber-parser/pull/13
    match: /AM[$.A-Z_a-z][\w.-]*/,
    value: (n) => n.slice(2)
  },
  [uu]: {
    match: /ADD\d+[$.A-Z_a-z][\w.-]*/,
    value: (n) => mu(n.slice(3))
  },
  [hu]: {
    match: /LP[CD]/,
    value: (n) => n.slice(2)
  },
  [du]: "SR",
  [Ur]: /\$\d+/,
  [fu]: ";",
  [pu]: /^(?:METRIC|INCH)/,
  [ta]: {
    match: /,(?:TZ|LZ)/,
    value: (n) => n.slice(1)
  },
  [vt]: /[A-CFH-JNSX-Z]/,
  [yt]: /[+-]?[\d.]+/,
  [xi]: ["x", "/", "+", "-", "(", ")"],
  [ir]: ",",
  [ld]: /[A-Za-z]+/,
  [cd]: /[\t ]+/,
  [xn]: {
    match: /\r?\n/,
    lineBreaks: !0
  },
  [ud]: /\S/,
  [hd]: au.error
};
function pd() {
  const n = au.compile(fd);
  return { feed: e };
  function e(i, r) {
    return n.reset(i, r), t((r == null ? void 0 : r.offset) ?? 0);
  }
  function t(i) {
    return {
      [Symbol.iterator]() {
        return this;
      },
      next() {
        const r = n.next();
        if (r !== void 0) {
          const s = { ...r, offset: i + r.offset }, o = {
            ...n.save(),
            offset: i + (n.index ?? 0)
          };
          return { value: [s, o] };
        }
        return { value: void 0, done: !0 };
      }
    };
  }
}
const gu = "gerber", Ei = "drill", el = "mm", Qs = "in", Pr = "leading", Nr = "trailing", md = "absolute", gd = "incremental", $r = "circle", tl = "rectangle", na = "obround", _u = "polygon", vu = "macroShape", _d = "1", vd = "2", xd = "20", yd = "21", Md = "22", Sd = "4", Ed = "5", Td = "6", bd = "7", jn = "shape", Si = "move", ji = "segment", nl = "slot", il = "line", eo = "cwArc", to = "ccwArc", xu = "single", Ad = "multi", yu = "dark", wd = "clear", no = "TOKEN", dr = "MIN_TO_MAX";
function X(n, e) {
  return { rule: no, type: n, value: e };
}
function Ti(n, e) {
  return { rule: no, type: n, value: e, negate: !0 };
}
function oi(n) {
  return { rule: dr, min: 1, max: 1, match: n };
}
function rr(n) {
  return { rule: dr, min: 0, max: 1, match: n };
}
function bn(n) {
  return { rule: dr, min: 0, max: Number.POSITIVE_INFINITY, match: n };
}
function Mu(n) {
  return { rule: dr, min: 1, max: Number.POSITIVE_INFINITY, match: n };
}
function bi(n, e, t) {
  return { rule: dr, min: n, max: e, match: t };
}
function Su(n, e) {
  const t = [];
  for (const i of e) {
    const r = Cd(n, i.rules);
    if (r === Tu)
      t.push(i);
    else if (r === Eu)
      return {
        filetype: i.filetype,
        nodes: i.createNodes(n)
      };
  }
  return t.length > 0 ? { candidates: t, tokens: n } : {};
}
const Eu = "FULL_MATCH", Tu = "PARTIAL_MATCH", Rd = "NO_MATCH";
function Cd(n, e) {
  let t = 0, i = 0, r = 0;
  for (; t < e.length && i < n.length; ) {
    const s = e[t], o = n[i];
    if (bu(s, o))
      s.rule === no || r >= s.max - 1 ? (t++, i++, r = 0) : (i++, r++);
    else if (s.rule === dr && r >= s.min)
      r = 0, t++;
    else
      return Rd;
  }
  return t < e.length ? Tu : Eu;
}
function bu(n, e) {
  if (n.rule === no) {
    const t = n.type === e.type, i = n.value === null || n.value === void 0 || typeof n.value == "string" && n.value === e.value || n.value instanceof RegExp && n.value.test(e.value), r = t && i;
    return n.negate === !0 ? !r : r;
  }
  return Array.isArray(n.match) ? n.match.some((t) => bu(t, e)) : !1;
}
const Pd = "root", rl = "comment", Ld = "drillHeader", sl = "done", io = "units", ol = "coordinateFormat", Or = "toolDefinition", Au = "toolMacro", jr = "toolChange", ia = "loadPolarity", Dd = "stepRepeat", zn = "graphic", Li = "interpolateMode", ra = "regionMode", wu = "quadrantMode", Id = "unimplemented", Ud = "macroComment", Ru = "macroVariable", Cu = "macroPrimitive";
function Ai(n) {
  return Object.fromEntries(
    n.map((e, t) => [
      e,
      t > 0 ? n[t - 1] : void 0
    ]).filter((e) => {
      const [t, i] = e;
      return t.type === yt && (i == null ? void 0 : i.type) === vt;
    }).map(([e, t]) => [t.value.toLowerCase(), e.value])
  );
}
function ro(n) {
  const e = n.filter((t) => t.type === Qe).map((t) => t.value === "0" ? Si : t.value === "1" ? il : t.value === "2" ? eo : t.value === "3" ? to : t.value === "5" ? Ei : !1);
  return typeof e[0] == "string" ? e[0] : void 0;
}
function Nd(n) {
  const e = n.filter((t) => t.type === En).map((t) => t.value === "1" ? ji : t.value === "2" ? Si : t.value === "3" ? jn : !1);
  return typeof e[0] == "string" ? e[0] : void 0;
}
function al(n) {
  return n.map((e) => e.value).join("").trim();
}
function et(n, e = {}) {
  const { head: t = n[0], length: i = 0 } = e, r = i > 0 ? n[n.indexOf(t) + i - 1] : n[n.length - 1];
  return {
    start: { line: t.line, column: t.col, offset: t.offset },
    end: { line: r.line, column: r.col, offset: r.offset }
  };
}
const Od = {
  name: "units",
  rules: [
    oi([
      X(pu),
      X(ni, "71"),
      X(ni, "72")
    ]),
    bn([
      X(ir),
      X(ta),
      X(yt, /^0{1,8}\.0{1,8}$/)
    ]),
    X(xn)
  ],
  createNodes(n) {
    const e = n[0].value === "INCH" || n[0].value === "72" ? Qs : el, t = n.filter((s) => s.type === ta).map((s) => s.value === "LZ" ? Nr : Pr), i = n.filter((s) => s.type === yt).map((s) => {
      const [o = "", a = ""] = s.value.split(".");
      return [o.length, a.length];
    }), r = [
      { type: io, position: et(n.slice(0, 2)), units: e }
    ];
    return (t.length > 0 || i.length > 0) && r.push({
      type: ol,
      position: et(n.slice(1)),
      mode: void 0,
      format: i[0],
      zeroSuppression: t[0]
    }), r;
  }
}, Fd = {
  name: "tool",
  rules: [
    X(Cr),
    bi(0, 12, [
      X(vt, "C"),
      X(vt, "F"),
      X(vt, "S"),
      X(vt, "B"),
      X(vt, "H"),
      X(vt, "Z"),
      X(yt)
    ]),
    X(xn)
  ],
  createNodes(n) {
    const e = n[0].value, t = et(n), { c: i } = Ai(n.slice(1, -1));
    return i === void 0 ? [{ type: jr, position: t, code: e }] : [
      {
        type: Or,
        shape: { type: $r, diameter: Number(i) },
        hole: void 0,
        position: t,
        code: e
      }
    ];
  }
}, Bd = {
  name: "operationMode",
  rules: [
    oi([
      X(Qe, "0"),
      X(Qe, "1"),
      X(Qe, "2"),
      X(Qe, "3"),
      X(Qe, "5")
    ]),
    X(xn)
  ],
  createNodes: (n) => [
    {
      type: Li,
      position: et(n),
      mode: ro(n)
    }
  ]
}, zd = {
  name: "operation",
  rules: [
    bi(0, 2, [
      X(Cr),
      X(Qe, "0"),
      X(Qe, "1"),
      X(Qe, "2"),
      X(Qe, "3"),
      X(Qe, "5")
    ]),
    bi(2, 8, [X(vt), X(yt)]),
    rr([X(Cr)]),
    X(xn)
  ],
  createNodes(n) {
    const e = n.filter(
      (h) => h.type === vt || h.type === yt
    ), t = n.find((h) => h.type === Qe), i = n.find((h) => h.type === Cr), r = Ai(e), s = i == null ? void 0 : i.value, o = ro(n), a = et(n, {
      head: e[0],
      length: e.length + 1
    }), l = et(n, { head: t, length: 2 }), c = et(n, { head: i, length: 2 }), u = [
      {
        type: zn,
        position: a,
        graphic: void 0,
        coordinates: r
      }
    ];
    return o !== void 0 && u.unshift({ type: Li, position: l, mode: o }), s !== void 0 && u.unshift({ type: jr, position: c, code: s }), u;
  }
}, kd = {
  name: "slot",
  rules: [
    bi(2, 4, [X(vt), X(yt)]),
    X(Qe, "85"),
    bi(2, 4, [X(vt), X(yt)]),
    X(xn)
  ],
  createNodes(n) {
    const e = n.find((s) => s.type === Qe), t = e === void 0 ? -1 : n.indexOf(e), i = Object.fromEntries(
      Object.entries(Ai(n.slice(0, t))).map(
        ([s, o]) => [`${s}0`, o]
      )
    ), r = Ai(n.slice(t));
    return [
      {
        type: zn,
        position: et(n),
        graphic: nl,
        coordinates: { ...i, ...r }
      }
    ];
  }
}, Hd = {
  name: "done",
  rules: [
    oi([X(ni, "30"), X(ni, "0")]),
    X(xn)
  ],
  createNodes: (n) => [
    { type: sl, position: et(n) }
  ]
}, Gd = {
  name: "header",
  rules: [
    oi([X(ni, "48"), X(Ct)]),
    X(xn)
  ],
  createNodes: (n) => [
    { type: Ld, position: et(n) }
  ]
}, Vd = {
  name: "comment",
  rules: [
    X(fu),
    bn([Ti(xn)]),
    X(xn)
  ],
  createNodes: (n) => [
    {
      type: rl,
      comment: al(n.slice(1, -1)),
      position: et(n)
    }
  ]
}, Pu = [
  Fd,
  Bd,
  zd,
  kd,
  Vd,
  Od,
  Hd,
  Gd
].map((n) => ({ ...n, filetype: Ei })), Wd = {
  name: "macroComment",
  rules: [
    X(yt, "0"),
    bn([Ti(ct)]),
    X(ct)
  ],
  createNodes: Yd
}, Xd = {
  name: "macroVariable",
  rules: [
    X(Ur),
    X(lu),
    Mu([
      X(yt),
      X(xi),
      X(Ur),
      X(vt, "X")
    ]),
    X(ct)
  ],
  createNodes: $d
}, qd = {
  name: "macroPrimitive",
  rules: [
    X(yt),
    X(ir),
    Mu([
      X(xn),
      X(ir),
      X(yt),
      X(xi),
      X(Ur),
      X(vt, "X")
    ]),
    X(ct)
  ],
  createNodes: Zd
};
function Yd(n) {
  const e = n.slice(1, -1).map((t) => t.text).join("").trim();
  return [
    { type: Ud, position: et(n), comment: e }
  ];
}
function Zd(n) {
  const e = n[0].value, t = [[]];
  let i = t[0];
  for (const s of n.slice(2, -1))
    s.type === ir ? (i = [], t.push(i)) : i.push(s);
  const r = t.map(
    (s) => Lu(s)
  );
  return [
    {
      type: Cu,
      position: et(n),
      code: e,
      parameters: r
    }
  ];
}
function $d(n) {
  const e = n[0].value, t = Lu(n.slice(2, -1));
  return [
    {
      type: Ru,
      position: et(n),
      name: e,
      value: t
    }
  ];
}
function Lu(n) {
  const e = n.map((o) => o.type === vt ? (
    // ? {...token, type: Lexer.OPERATOR, value: 'x'}
    Object.assign(o, { type: xi, value: "x" })
  ) : o);
  return s();
  function t() {
    return e[0];
  }
  function i() {
    const o = e.shift();
    if ((o == null ? void 0 : o.type) === yt) return Number(o.value);
    if ((o == null ? void 0 : o.type) === Ur) return o.value;
    const a = s();
    return e.shift(), a;
  }
  function r() {
    let o = i(), a = t();
    for (; (a == null ? void 0 : a.type) === xi && (a.value === "x" || a.value === "/"); )
      e.shift(), o = {
        left: o,
        right: i(),
        operator: a.value
      }, a = t();
    return o;
  }
  function s() {
    let o = r(), a = t();
    for (; (a == null ? void 0 : a.type) === xi && (a.value === "+" || a.value === "-") || (a == null ? void 0 : a.type) === yt; ) {
      let l = "+";
      a.type === xi && (e.shift(), l = a.value);
      const c = r();
      o = { left: o, right: c, operator: l }, a = t();
    }
    return o;
  }
}
const Bl = [qd, Xd, Wd];
function jd(n) {
  let e = Bl, t = [];
  const i = [];
  for (const r of n) {
    t.push(r);
    const s = Su(t, e);
    s.nodes !== void 0 && i.push(...s.nodes), t = s.tokens ?? [], e = s.candidates ?? Bl;
  }
  return i;
}
const _o = (n) => {
  if (n.length === 1) {
    const [e] = n;
    return { type: $r, diameter: e };
  }
  if (n.length === 2) {
    const [e, t] = n;
    return { type: tl, xSize: e, ySize: t };
  }
}, Kd = {
  name: "done",
  rules: [
    oi([X(ni, "0"), X(ni, "2")]),
    X(ct)
  ],
  createNodes: (n) => [
    { type: sl, position: et(n) }
  ]
}, Jd = {
  name: "comment",
  rules: [
    X(Qe, "4"),
    bn([Ti(ct)]),
    X(ct)
  ],
  createNodes: (n) => [
    {
      type: rl,
      position: et(n),
      comment: al(n.slice(1, -1))
    }
  ]
}, Qd = {
  name: "format",
  rules: [
    X(Ct),
    X(ea),
    bn([Ti(vt, "X")]),
    X(vt, "X"),
    X(yt),
    X(vt, "Y"),
    X(yt),
    bn([Ti(ct)]),
    X(ct),
    // Including units here is invalid syntax, but Cadence Allegro does it
    // https://github.com/tracespace/tracespace/issues/234
    bi(0, 2, [X(Ws), X(ct)]),
    X(Ct)
  ],
  createNodes(n) {
    var l;
    let e, t, i;
    const r = Ai(n), s = n.findIndex((c) => c.type === ct), o = n.find((c) => c.type === Ws);
    for (const c of n.filter((u) => u.type === ea))
      c.value.includes("T") && (t = Nr), c.value.includes("L") && (t = Pr), c.value.includes("I") && (i = gd), c.value.includes("A") && (i = md);
    if (r.x === r.y && ((l = r.x) == null ? void 0 : l.length) === 2) {
      const c = Number(r.x[0]), u = Number(r.x[1]);
      c > 0 && u > 0 && (e = [c, u]);
    }
    const a = [
      {
        type: ol,
        position: et(n.slice(1, s + 1)),
        zeroSuppression: t,
        format: e,
        mode: i
      }
    ];
    return o !== void 0 && a.push({
      type: io,
      position: et(n.slice(1, -1), { head: o }),
      units: o.value === "MM" ? el : Qs
    }), a;
  }
}, ef = {
  name: "units",
  rules: [
    X(Ct),
    X(Ws),
    X(ct),
    X(Ct)
  ],
  createNodes: (n) => [
    {
      type: io,
      position: et(n.slice(1, -1)),
      units: n[1].value === "MM" ? el : Qs
    }
  ]
}, tf = {
  name: "toolMacro",
  rules: [
    X(Ct),
    X(cu),
    X(ct),
    bn([Ti(Ct)]),
    X(Ct)
  ],
  createNodes(n) {
    const e = n[1].value, t = et(n.slice(1, -1)), i = n.slice(3, -1);
    return [
      {
        type: Au,
        position: t,
        children: jd(i),
        name: e
      }
    ];
  }
}, nf = {
  name: "toolDefinition",
  rules: [
    X(Ct),
    X(uu),
    bn([
      X(ir),
      X(yt),
      X(vt, "X")
    ]),
    X(ct),
    X(Ct)
  ],
  createNodes(n) {
    let e, t;
    const i = /(\d+)(.+)/.exec(n[1].value), [, r = "", s = ""] = i ?? [], o = n.slice(3, -2).filter((a) => a.type === yt).map((a) => Number(a.value));
    switch (s) {
      case "C": {
        const [a, ...l] = o;
        e = { type: $r, diameter: a }, t = _o(l);
        break;
      }
      case "R":
      case "O": {
        const [a, l, ...c] = o;
        e = { type: s === "R" ? tl : na, xSize: a, ySize: l }, t = _o(c);
        break;
      }
      case "P": {
        const [a, l, c, ...u] = o;
        e = { type: _u, diameter: a, vertices: l, rotation: c }, t = _o(u);
        break;
      }
      default:
        e = { type: vu, name: s, variableValues: o };
    }
    return [
      {
        type: Or,
        position: et(n.slice(1, -1)),
        code: r,
        shape: e,
        hole: t
      }
    ];
  }
}, rf = {
  name: "toolChange",
  rules: [
    rr([X(Qe, "54")]),
    X(En),
    X(ct)
  ],
  createNodes: (n) => n.filter(({ type: e }) => e === En).map(({ value: e }) => ({
    type: jr,
    position: et(n),
    code: e
  }))
}, Du = (n) => {
  const e = Nd(n), t = Ai(n), i = ro(n), r = et(n, {
    head: i === void 0 ? n[0] : n[1]
  }), s = Object.keys(t).length > 0 || e !== void 0 ? [{ type: zn, position: r, graphic: e, coordinates: t }] : [];
  if (i !== void 0) {
    const o = et(n, { head: n[0], length: 2 });
    s.unshift({ type: Li, position: o, mode: i });
  }
  return s;
}, sf = {
  name: "operation",
  rules: [
    rr([
      X(Qe, "1"),
      X(Qe, "2"),
      X(Qe, "3")
    ]),
    bi(2, 8, [X(vt), X(yt)]),
    rr([
      X(En, "1"),
      X(En, "2"),
      X(En, "3")
    ]),
    X(ct)
  ],
  createNodes: Du
}, of = {
  name: "operationWithoutCoords",
  rules: [
    rr([
      X(Qe, "1"),
      X(Qe, "2"),
      X(Qe, "3")
    ]),
    rr([
      X(En, "1"),
      X(En, "2"),
      X(En, "3")
    ]),
    X(ct)
  ],
  createNodes: Du
}, af = {
  name: "interpolationMode",
  rules: [
    oi([
      X(Qe, "1"),
      X(Qe, "2"),
      X(Qe, "3")
    ]),
    X(ct)
  ],
  createNodes: (n) => [
    {
      type: Li,
      position: et(n),
      mode: ro(n)
    }
  ]
}, lf = {
  name: "regionMode",
  rules: [
    oi([X(Qe, "36"), X(Qe, "37")]),
    X(ct)
  ],
  createNodes: (n) => [
    {
      type: ra,
      position: et(n),
      region: n[0].value === "36"
    }
  ]
}, cf = {
  name: "quadrantMode",
  rules: [
    oi([X(Qe, "74"), X(Qe, "75")]),
    X(ct)
  ],
  createNodes: (n) => [
    {
      type: wu,
      position: et(n),
      quadrant: n[0].value === "74" ? xu : Ad
    }
  ]
}, uf = {
  name: "loadPolarity",
  rules: [
    X(Ct),
    X(hu),
    X(ct),
    X(Ct)
  ],
  createNodes: (n) => [
    {
      type: ia,
      position: et(n.slice(1, -1)),
      polarity: n[1].value === "D" ? yu : wd
    }
  ]
}, hf = {
  name: "stepRepeat",
  rules: [
    X(Ct),
    X(du),
    bn([X(vt), X(yt)]),
    X(ct),
    X(Ct)
  ],
  createNodes(n) {
    const e = Ai(n), t = Object.fromEntries(
      Object.entries(e).map(([i, r]) => [
        i,
        Number(r)
      ])
    );
    return [
      {
        type: Dd,
        position: et(n.slice(1, -1)),
        stepRepeat: t
      }
    ];
  }
}, df = {
  name: "unimplementedExtendedCommand",
  rules: [
    X(Ct),
    bn([Ti(ct)]),
    X(ct),
    X(Ct)
  ],
  createNodes: (n) => [
    {
      type: Id,
      position: et(n.slice(1, -1)),
      value: al(n)
    }
  ]
}, Iu = [
  sf,
  of,
  af,
  rf,
  nf,
  tf,
  Jd,
  lf,
  cf,
  uf,
  hf,
  Qd,
  ef,
  Kd,
  df
].map((n) => ({ ...n, filetype: gu })), ff = [...Iu, ...Pu];
function pf(n, e) {
  const t = [];
  let i = a(), r = [], s, o = "";
  for (const [l, c] of n) {
    r.push(l);
    const u = Su(r, i);
    u.nodes === void 0 ? o += l.text : (t.push(...u.nodes), s = c, o = ""), e = e ?? u.filetype, r = u.tokens ?? [], i = u.candidates ?? a();
  }
  return {
    filetype: e,
    unmatched: o,
    nodes: t,
    lexerState: s
  };
  function a() {
    return e === gu ? Iu : e === Ei ? Pu : ff;
  }
}
function mf() {
  const n = pd(), e = [];
  let t, i, r = "";
  const s = { lexer: n, feed: o, result: a };
  return s;
  function o(l) {
    const c = n.feed(`${r}${l}`, i), u = pf(c, t);
    t = t ?? u.filetype, r = u.unmatched, i = u.lexerState ?? i;
    for (const h of u.nodes)
      e.push(h);
    return s;
  }
  function a() {
    if (t === void 0)
      throw new Error("File type not recognized");
    return { type: Pd, filetype: t, children: e };
  }
}
function Dy(n) {
  return mf().feed(n).result();
}
const { PI: ii } = Math, Fn = ii / 2, Uu = 3 * Fn, Mn = 2 * ii;
function sa(n) {
  return n >= 0 && n <= Mn ? n : n < 0 ? n + Mn : n > Mn ? n - Mn : sa(n);
}
function zl(n) {
  return n >= Fn ? n - Fn : n + Uu;
}
function Nu(n) {
  return n * ii / 180;
}
function Tn(n, e, t = 0) {
  const i = Nu(t), [r, s] = [Math.sin(i), Math.cos(i)], [o, a] = n, l = o * s - a * r + e[0], c = o * r + a * s + e[1];
  return [l, c];
}
function ll(n, e) {
  return n[0] === e[0] && n[1] === e[1];
}
const gf = "image", Fr = "imageShape", so = "imagePath", cl = "imageRegion", _t = "line", dt = "arc", kn = "circle", Jn = "rectangle", Vt = "polygon", sr = "outline", Kr = "layeredShape";
function Br(n) {
  return n.length === 0;
}
function Ou() {
  return [];
}
function Fu(n, e) {
  return Br(n) ? e : Br(e) ? n : [Math.min(n[0], e[0]), Math.min(n[1], e[1]), Math.max(n[2], e[2]), Math.max(n[3], e[3])];
}
function zr(n) {
  return n.reduce(Fu, Ou());
}
function Bu(n) {
  return zr(n.map(zu));
}
function zu(n) {
  return n.type === Fr ? oo(n.shape) : ul(n.segments, n.type === so ? n.width : void 0);
}
function oo(n) {
  switch (n.type) {
    case kn: {
      const { cx: e, cy: t, r: i } = n;
      return oa([e, t], i);
    }
    case Jn: {
      const { x: e, y: t, xSize: i, ySize: r } = n;
      return [e, t, e + i, t + r];
    }
    case Vt:
      return zr(n.points.map((e) => oa(e)));
    case sr:
      return ul(n.segments);
    case Kr:
      return zr(n.shapes.filter(({ erase: e }) => e !== !0).map(oo));
  }
}
function ul(n, e = 0) {
  const t = e / 2, i = [];
  for (const r of n)
    if (i.push(r.start, r.end), r.type === dt) {
      const { start: s, end: o, center: a, radius: l } = r, c = Math.abs(o[2] - s[2]);
      let [u, h] = o[2] > s[2] ? [s[2], o[2]] : [o[2], s[2]];
      u = sa(u), h = sa(h);
      const d = [
        [a[0] + l, a[1]],
        [a[0], a[1] + l],
        [a[0] - l, a[1]],
        [a[0], a[1] - l]
      ];
      for (const f of d)
        (u > h || c === Mn) && i.push(f), u = zl(u), h = zl(h);
    }
  return zr(i.map((r) => oa(r, t)));
}
function oa(n, e = 0) {
  return [n[0] - e, n[1] - e, n[0] + e, n[1] + e];
}
const Iy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  add: Fu,
  empty: Ou,
  fromGraphic: zu,
  fromGraphics: Bu,
  fromPath: ul,
  fromShape: oo,
  isEmpty: Br,
  sum: zr
}, Symbol.toStringTag, { value: "Module" })), Xs = "simpleTool", ku = "macroTool";
function _f() {
  return Object.create(vf);
}
const vf = {
  _currentToolCode: void 0,
  _toolsByCode: {},
  _macrosByName: {},
  use(n) {
    if (n.type === Au && (this._macrosByName[n.name] = n.children), n.type === Or) {
      const { code: e, shape: t, hole: i } = n, r = t.type === vu ? {
        type: ku,
        name: t.name,
        dcode: e,
        macro: this._macrosByName[t.name] ?? [],
        variableValues: t.variableValues
      } : { type: Xs, dcode: e, shape: t, hole: i ?? void 0 };
      this._toolsByCode[e] = r;
    }
    return (n.type === Or || n.type === jr) && (this._currentToolCode = n.code), typeof this._currentToolCode == "string" ? this._toolsByCode[this._currentToolCode] : void 0;
  }
};
function xf(n, e) {
  const t = n.type === _t ? yf(n, e) : [];
  return { type: cl, segments: t };
}
function yf(n, e) {
  const { start: t, end: i } = n, [r, s] = t, [o, a] = i, [l, c] = [e.xSize / 2, e.ySize / 2], u = Math.atan2(a - s, o - r), [h, d] = [r - l, r + l], [f, g] = [s - c, s + c], [v, m] = [o - l, o + l], [p, A] = [a - c, a + c];
  let E = [];
  return ll(t, i) ? E = [
    [h, f],
    [d, f],
    [m, p],
    [m, A],
    [v, A],
    [h, g]
  ] : u >= 0 && u < Fn ? E = [
    [h, f],
    [d, f],
    [m, p],
    [m, A],
    [v, A],
    [h, g]
  ] : u >= Fn && u <= ii ? E = [
    [d, f],
    [d, g],
    [m, A],
    [v, A],
    [v, p],
    [h, f]
  ] : u >= -ii && u < -Fn ? E = [
    [d, g],
    [h, g],
    [v, A],
    [v, p],
    [m, p],
    [d, f]
  ] : E = [
    [h, g],
    [h, f],
    [v, p],
    [m, p],
    [m, A],
    [d, g]
  ], E.map((O, L) => ({
    type: _t,
    start: O,
    end: E[(L + 1) % E.length]
  }));
}
const Hu = "cw", hl = "ccw";
function vo(n, e, t) {
  return e === void 0 ? Vu(n) : Sf(n, e, t);
}
function Gu(n) {
  if (n.length > 0)
    return { type: cl, segments: n };
}
function kl(n, e, t = !1) {
  if ((e == null ? void 0 : e.type) === Xs && e.shape.type === kn)
    return t ? {
      type: so,
      width: e.shape.diameter,
      segments: [n]
    } : Gu(Mf(n, e.shape.diameter));
  if ((e == null ? void 0 : e.type) === Xs && e.shape.type === Jn)
    return xf(n, e.shape);
}
function Vu(n) {
  return {
    type: _t,
    start: [n.startPoint.x, n.startPoint.y],
    end: [n.endPoint.x, n.endPoint.y]
  };
}
function Mf(n, e) {
  const { start: t, end: i } = n;
  if (n.type === _t) {
    const [r, s] = t, [o, a] = i, l = Math.atan2(a - s, o - r), c = -(e / 2) * Math.sin(l), u = e / 2 * Math.cos(l);
    return [
      {
        type: _t,
        start: [r + c, s + u],
        end: [o + c, a + u]
      },
      {
        type: dt,
        start: [o + c, a + u, l + Math.PI / 2],
        end: [o - c, a - u, l - Math.PI / 2],
        center: [o, a],
        radius: e / 2
      },
      {
        type: _t,
        start: [o - c, a - u],
        end: [r - c, s - u]
      },
      {
        type: dt,
        start: [r - c, s - u, l + Math.PI * 3 / 2],
        end: [r + c, s + u, l + Math.PI / 2],
        center: [r, s],
        radius: e / 2
      }
    ];
  } else {
    const { start: r, end: s, radius: o, center: a } = n, [l, c] = r, [u, h] = s, [d, f] = a, g = r[2], v = s[2], m = -(e / 2) * Math.sin(g - Math.PI / 2), p = e / 2 * Math.cos(g - Math.PI / 2), A = -(e / 2) * Math.sin(v - Math.PI / 2), E = e / 2 * Math.cos(v - Math.PI / 2);
    return g > v ? [
      {
        type: dt,
        start: [l + m, c + p, g],
        end: [u + A, h + E, v],
        center: [d, f],
        radius: o + e / 2
      },
      {
        type: dt,
        start: [u + A, h + E, v],
        end: [u - A, h - E, v - Math.PI],
        center: [u, h],
        radius: e / 2
      },
      {
        type: dt,
        start: [u - A, h - E, v],
        end: [l - m, c - p, g],
        center: [d, f],
        radius: o - e / 2
      },
      {
        type: dt,
        start: [l - m, c - p, g + Math.PI],
        end: [l + m, c + p, g],
        center: [l, c],
        radius: e / 2
      }
    ] : [
      {
        type: dt,
        start: [l + m, c + p, g],
        end: [u + A, h + E, v],
        center: [d, f],
        radius: o + e / 2
      },
      {
        type: dt,
        start: [u + A, h + E, v],
        end: [u - A, h - E, v + Math.PI],
        center: [u, h],
        radius: e / 2
      },
      {
        type: dt,
        start: [u - A, h - E, v],
        end: [l - m, c - p, g],
        center: [d, f],
        radius: o - e / 2
      },
      {
        type: dt,
        start: [l - m, c - p, g - Math.PI],
        end: [l + m, c + p, g],
        center: [l, c],
        radius: e / 2
      }
    ];
  }
}
function Sf(n, e, t = !1) {
  const { startPoint: i, endPoint: r, arcOffsets: s } = n, o = s.a > 0 ? s.a : (s.i ** 2 + s.j ** 2) ** 0.5;
  if (t || s.a > 0) {
    if (i.x === r.x && i.y === r.y)
      return Vu(n);
    const [h, d, f] = Ef(n, o).map((g) => qs(i, r, g, e)).sort(([g, v], [m, p]) => {
      const A = Math.abs(v[2] - g[2]), E = Math.abs(p[2] - m[2]);
      return A - E;
    })[0];
    return { type: dt, start: h, end: d, center: f, radius: o };
  }
  const a = {
    x: i.x + s.i,
    y: i.y + s.j
  }, [l, c, u] = qs(i, r, a, e);
  return { type: dt, start: l, end: c, center: u, radius: o };
}
function qs(n, e, t, i) {
  let r = Math.atan2(n.y - t.y, n.x - t.x), s = Math.atan2(e.y - t.y, e.x - t.x);
  return i === hl ? s = s > r ? s : s + Mn : r = r > s ? r : r + Mn, [
    [n.x, n.y, r],
    [e.x, e.y, s],
    [t.x, t.y]
  ];
}
function Ef(n, e) {
  const { x: t, y: i } = n.startPoint, { x: r, y: s } = n.endPoint, [o, a] = [r - t, s - i], [l, c] = [r + t, s + i], u = Math.sqrt(o ** 2 + a ** 2);
  if (e <= u / 2)
    return [{ x: t + o / 2, y: i + a / 2 }];
  const h = Math.sqrt(4 * e ** 2 / u ** 2 - 1), [d, f] = [l / 2, c / 2], [g, v] = [a * h / 2, o * h / 2];
  return [
    { x: d + g, y: f - v },
    { x: d - g, y: f + v }
  ];
}
function Tf(n, e) {
  const t = [], i = Object.fromEntries(
    n.variableValues.map((r, s) => [`$${s + 1}`, r])
  );
  for (const r of n.macro)
    if (r.type === Ru && (i[r.name] = Ys(r.value, i)), r.type === Cu) {
      const s = [e.endPoint.x, e.endPoint.y], o = r.parameters.map((a) => Ys(a, i));
      t.push(...bf(r.code, s, o));
    }
  return { type: Kr, shapes: t };
}
function Ys(n, e) {
  if (typeof n == "number") return n;
  if (typeof n == "string") return e[n];
  const t = Ys(n.left, e), i = Ys(n.right, e);
  switch (n.operator) {
    case "+":
      return t + i;
    case "-":
      return t - i;
    case "x":
      return t * i;
    case "/":
      return t / i;
  }
}
function bf(n, e, t) {
  switch (n) {
    case _d:
      return [Af(e, t)];
    case xd:
    case vd:
      return [wf(e, t)];
    case yd:
      return [Rf(e, t)];
    case Md:
      return [Cf(e, t)];
    case Sd:
      return [Pf(e, t)];
    case Ed:
      return [Lf(e, t)];
    case Td:
      return Df(e, t);
    case bd:
      return [If(e, t)];
  }
  return [];
}
function Af(n, e) {
  const [t, i, r, s, o] = e, a = i / 2, [l, c] = Tn([r, s], n, o);
  return { type: kn, erase: t === 0, cx: l, cy: c, r: a };
}
function wf(n, e) {
  const [t, i, r, s, o, a, l] = e, [c, u] = [a - s, o - r], h = i / 2, d = Math.sqrt(c ** 2 + u ** 2), [f, g] = [h * c / d, h * u / d];
  return {
    type: Vt,
    erase: t === 0,
    points: [
      [r + f, s - g],
      [o + f, a - g],
      [o - f, a + g],
      [r - f, s + g]
    ].map((v) => Tn(v, n, l))
  };
}
function Rf(n, e) {
  const [t, i, r, s, o, a] = e, [l, c] = [i / 2, r / 2];
  return {
    type: Vt,
    erase: t === 0,
    points: [
      [s - l, o - c],
      [s + l, o - c],
      [s + l, o + c],
      [s - l, o + c]
    ].map((u) => Tn(u, n, a))
  };
}
function Cf(n, e) {
  const [t, i, r, s, o, a] = e;
  return {
    type: Vt,
    erase: t === 0,
    points: [
      [s, o],
      [s + i, o],
      [s + i, o + r],
      [s, o + r]
    ].map((l) => Tn(l, n, a))
  };
}
function Pf(n, e) {
  const [t, , ...i] = e.slice(0, -1), r = e[e.length - 1];
  return {
    type: Vt,
    erase: t === 0,
    points: i.flatMap(
      (s, o) => o % 2 === 1 ? [[i[o - 1], s]] : []
    ).map((s) => Tn(s, n, r))
  };
}
function Lf(n, e) {
  const [t, i, r, s, o, a] = e, l = o / 2, c = 2 * ii / i, u = [];
  let h;
  for (h = 0; h < i; h++) {
    const d = c * h, f = r + l * Math.cos(d), g = s + l * Math.sin(d);
    u.push(Tn([f, g], n, a));
  }
  return { type: Vt, erase: t === 0, points: u };
}
function Df(n, e) {
  const t = (A) => Tn(A, n, e[8]), [i, r, s, o, a, l, c, u] = e, [h, d] = t([i, r]), f = c / 2, g = u / 2, v = [];
  let m = 0, p = s;
  for (; p >= 0 && m < l; ) {
    const A = p / 2, E = A - o;
    v.push({ r: A, erase: !1 }), E > 0 && v.push({ r: E, erase: !0 }), m += 1, p = 2 * (E - a);
  }
  return [
    ...v.flatMap(({ r: A, erase: E }) => ({ type: kn, cx: h, cy: d, r: A, erase: E })),
    // Vertical stroke
    {
      type: Vt,
      erase: !1,
      points: [
        [i - f, r - g],
        [i + f, r - g],
        [i + f, r + g],
        [i - f, r + g]
      ].map(t)
    },
    // Horizontal stroke
    {
      type: Vt,
      erase: !1,
      points: [
        [i - g, r - f],
        [i + g, r - f],
        [i + g, r + f],
        [i - g, r + f]
      ].map(t)
    }
  ];
}
function If(n, e) {
  const [t, i, r, s, o, a] = e, l = Tn([t, i], n, a), [c, u] = [r / 2, s / 2], h = o / 2, d = c ** 2 - h ** 2, f = u ** 2 - h ** 2, g = Math.sqrt(d), v = f >= 0 ? Math.sqrt(f) : h, m = [0, 90, 180, 270], p = [];
  for (const A of m) {
    const E = [
      [v, h],
      [g, h],
      [h, g],
      [h, v]
    ].map((w) => Tn(w, [t, i], A)).map((w) => Tn(w, n, a)), [S, O, L] = qs(
      { x: E[1][0], y: E[1][1] },
      { x: E[2][0], y: E[2][1] },
      { x: l[0], y: l[1] },
      hl
    );
    if (p.push(
      { type: _t, start: E[0], end: E[1] },
      { type: dt, start: S, end: O, center: L, radius: c },
      { type: _t, start: E[2], end: E[3] }
    ), !ll(E[0], E[3])) {
      const [w, U, b] = qs(
        { x: E[3][0], y: E[3][1] },
        { x: E[0][0], y: E[0][1] },
        { x: l[0], y: l[1] },
        Hu
      );
      p.push({
        type: dt,
        start: w,
        end: U,
        center: b,
        radius: u
      });
    }
  }
  return { type: sr, segments: p };
}
function Hl(n, e) {
  const { x: t, y: i } = e;
  switch (n.type) {
    case $r: {
      const { diameter: r } = n;
      return { type: kn, cx: t, cy: i, r: r / 2 };
    }
    case tl:
    case na: {
      const { xSize: r, ySize: s } = n, o = r / 2, a = s / 2, l = {
        type: Jn,
        x: t - o,
        y: i - a,
        xSize: r,
        ySize: s
      };
      return n.type === na && (l.r = Math.min(o, a)), l;
    }
    case _u: {
      const { diameter: r, rotation: s, vertices: o } = n, a = r / 2, l = Nu(s ?? 0), c = Mn / o, u = Array.from({ length: o }).map((h, d) => {
        const f = c * d + l, g = t + a * Math.cos(f), v = i + a * Math.sin(f);
        return [g, v];
      });
      return { type: Vt, points: u };
    }
  }
}
function Gl(n) {
  if (n.type === kn) {
    const { cx: e, cy: t, r: i } = n;
    return [
      {
        type: dt,
        start: [e + i, t, 0],
        end: [e + i, t, Mn],
        center: [e, t],
        radius: i
      }
    ];
  }
  if (n.type === Jn) {
    const { x: e, y: t, xSize: i, ySize: r, r: s } = n;
    return s === i / 2 ? [
      {
        type: _t,
        start: [e + i, t + s],
        end: [e + i, t + r - s]
      },
      {
        type: dt,
        start: [e + i, t + r - s, 0],
        end: [e, t + r - s, ii],
        center: [e + s, t + r - s],
        radius: s
      },
      { type: _t, start: [e, t + r - s], end: [e, t + s] },
      {
        type: dt,
        start: [e, t + s, ii],
        end: [e + i, t + s, Mn],
        center: [e + s, t + s],
        radius: s
      }
    ] : s === r / 2 ? [
      { type: _t, start: [e + s, t], end: [e + i - s, t] },
      {
        type: dt,
        start: [e + i - s, t, -Fn],
        end: [e + i - s, t + r, Fn],
        center: [e + i - s, t + s],
        radius: s
      },
      {
        type: _t,
        start: [e + i - s, t + r],
        end: [e + s, t + r]
      },
      {
        type: dt,
        start: [e + s, t + r, Fn],
        end: [e + s, t, Uu],
        center: [e + s, t + s],
        radius: s
      }
    ] : [
      { type: _t, start: [e, t], end: [e + i, t] },
      { type: _t, start: [e + i, t], end: [e + i, t + r] },
      { type: _t, start: [e + i, t + r], end: [e, t + r] },
      { type: _t, start: [e, t + r], end: [e, t] }
    ];
  }
  return n.type === Vt ? n.points.map((e, t) => {
    const i = t < n.points.length - 1 ? t + 1 : 0;
    return { type: _t, start: e, end: n.points[i] };
  }) : n.segments;
}
function Uf(n, e) {
  const { shape: t, hole: i } = n, r = Hl(t, e.endPoint);
  if (i !== void 0) {
    const s = Hl(i, e.endPoint);
    return {
      type: Kr,
      shapes: [
        {
          type: sr,
          erase: !1,
          segments: Gl(r)
        },
        {
          type: sr,
          erase: !0,
          segments: Gl(s)
        }
      ]
    };
  }
  return r;
}
function Nf(n, e) {
  let t = { ...Of };
  t._isOutline = e;
  const i = Object.create(t);
  return n === Ei ? Object.assign(i, Ff) : i;
}
const Of = {
  _currentPath: void 0,
  _arcDirection: void 0,
  _ambiguousArcCenter: !1,
  _regionMode: !1,
  _defaultGraphic: void 0,
  _polarity: yu,
  _isOutline: !1,
  plot(n, e, t) {
    const i = [];
    let r;
    n.type !== zn ? r = void 0 : n.graphic !== void 0 ? r = n.graphic : this._defaultGraphic !== void 0 && (r = this._defaultGraphic);
    const s = this._plotCurrentPath(n, e, r);
    if (s !== void 0 && i.push({
      ...s,
      polarity: this._polarity,
      dcode: void 0
    }), this._setGraphicState(n), r === jn && (e == null ? void 0 : e.type) === Xs && i.push({
      type: Fr,
      shape: Uf(e, t),
      polarity: this._polarity,
      dcode: e.dcode
    }), r === jn && (e == null ? void 0 : e.type) === ku && i.push({
      type: Fr,
      shape: Tf(e, t),
      polarity: this._polarity,
      dcode: e.dcode
    }), r === ji && this._regionMode && (this._currentPath = this._currentPath ?? {
      segments: [],
      region: this._regionMode,
      tool: e
    }, this._currentPath.segments.push(
      vo(t, this._arcDirection, this._ambiguousArcCenter)
    )), r === ji && !this._regionMode) {
      const o = kl(
        vo(t, this._arcDirection, this._ambiguousArcCenter),
        e,
        this._isOutline
      );
      o !== void 0 && i.push({
        ...o,
        polarity: this._polarity,
        dcode: e == null ? void 0 : e.dcode
      });
    }
    if (r === nl) {
      const o = kl(vo(t), e);
      o !== void 0 && i.push({
        ...o,
        polarity: this._polarity,
        dcode: e == null ? void 0 : e.dcode
      });
    }
    return i;
  },
  _setGraphicState(n) {
    if (n.type === Li && (this._arcDirection = Wu(n.mode)), n.type === wu && (this._ambiguousArcCenter = n.quadrant === xu), n.type === ra && (this._regionMode = n.region), n.type === ia && (this._polarity = n.polarity), n.type === zn)
      switch (n.graphic) {
        case ji: {
          this._defaultGraphic = ji;
          break;
        }
        case Si: {
          this._defaultGraphic = Si;
          break;
        }
        case jn: {
          this._defaultGraphic = jn;
          break;
        }
      }
  },
  _plotCurrentPath(n, e, t) {
    if (this._currentPath !== void 0 && (e !== this._currentPath.tool || n.type === ra || n.type === sl || t === Si && this._currentPath.region || t === jn || n.type === ia)) {
      const i = Gu(this._currentPath.segments);
      return this._currentPath = void 0, i;
    }
  }
}, Ff = {
  _defaultGraphic: jn,
  _ambiguousArcCenter: !0,
  _setGraphicState(n) {
    if (n.type === Li) {
      const { mode: e } = n;
      this._arcDirection = Wu(e), e === eo || e === to || e === il ? this._defaultGraphic = ji : e === Si ? this._defaultGraphic = Si : this._defaultGraphic = jn;
    }
    if (n.type === zn)
      return n.graphic ?? this._defaultGraphic;
  }
};
function Wu(n) {
  if (n === to) return hl;
  if (n === eo) return Hu;
}
function Bf() {
  return Object.create(zf);
}
const zf = {
  _DEFAULT_ARC_OFFSETS: { i: 0, j: 0, a: 0 },
  _previousPoint: { x: 0, y: 0 },
  use(n, e) {
    let t = this._DEFAULT_ARC_OFFSETS, i = this._previousPoint, r = i;
    if (n.type === zn) {
      const { coordinates: s } = n, o = ci(s.x0, i.x, e), a = ci(s.y0, i.y, e), l = ci(s.x, o, e), c = ci(s.y, a, e), u = ci(s.i, 0, e), h = ci(s.j, 0, e), d = ci(s.a, 0, e);
      (i.x !== o || i.y !== a) && (i = { x: o, y: a }), (r.x !== l || r.y !== c) && (r = { x: l, y: c }), (u !== 0 || h !== 0 || d !== 0) && (t = { i: u, j: h, a: d });
    }
    return this._previousPoint = r, { startPoint: i, endPoint: r, arcOffsets: t };
  }
};
function ci(n, e, t) {
  if (typeof n != "string")
    return e;
  if (n.includes(".") || n === "0")
    return Number(n);
  const { coordinateFormat: i, zeroSuppression: r } = t, [s, o] = i, [a, l] = n.startsWith("+") || n.startsWith("-") ? [n[0], n.slice(1)] : ["+", n], c = s + o, u = r === Nr ? l.padEnd(c, "0") : l.padStart(c, "0"), h = u.slice(0, s), d = u.slice(s);
  return +`${a}${h}.${d}`;
}
const kf = /FORMAT={?(\d):(\d)/;
function Hf(n) {
  const { children: e } = n;
  let t, i, r, s = 0;
  for (; s < e.length && (t === void 0 || i === void 0 || r === void 0); ) {
    const o = e[s];
    switch (o.type) {
      case io: {
        t = o.units;
        break;
      }
      case ol: {
        i = o.format ?? void 0, r = o.zeroSuppression ?? void 0;
        break;
      }
      case zn: {
        const { coordinates: a } = o;
        for (const l of Object.values(a)) {
          if (r !== void 0) break;
          (l == null ? void 0 : l.endsWith("0")) === !0 || (l == null ? void 0 : l.includes(".")) === !0 ? r = Pr : (l == null ? void 0 : l.startsWith("0")) === !0 && (r = Nr);
        }
        break;
      }
      case rl: {
        const { comment: a } = o, l = kf.exec(a);
        /suppress trailing/i.test(a) ? r = Nr : /(suppress leading|keep zeros)/i.test(a) && (r = Pr), l !== null && (i = [Number(l[1]), Number(l[2])]);
        break;
      }
    }
    s += 1;
  }
  return {
    units: t ?? Qs,
    coordinateFormat: i ?? [2, 4],
    zeroSuppression: r ?? Pr
  };
}
function Uy(n, e) {
  const t = Hf(n), i = _f(), r = Bf(), s = Nf(n.filetype, e), o = [];
  for (const a of n.children) {
    const l = i.use(a), c = r.use(a, t), u = s.plot(a, l, c);
    o.push(...u);
  }
  return {
    type: gf,
    units: t.units,
    tools: i._toolsByCode,
    size: Bu(o),
    children: o
  };
}
class Jr {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(e, t, i) {
    this.normal = t, this.property = e, i && (this.space = i);
  }
}
Jr.prototype.normal = {};
Jr.prototype.property = {};
Jr.prototype.space = void 0;
function Xu(n, e) {
  const t = {}, i = {};
  for (const r of n)
    Object.assign(t, r.property), Object.assign(i, r.normal);
  return new Jr(t, i, e);
}
function kr(n) {
  return n.toLowerCase();
}
class Wt {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(e, t) {
    this.attribute = t, this.property = e;
  }
}
Wt.prototype.attribute = "";
Wt.prototype.booleanish = !1;
Wt.prototype.boolean = !1;
Wt.prototype.commaOrSpaceSeparated = !1;
Wt.prototype.commaSeparated = !1;
Wt.prototype.defined = !1;
Wt.prototype.mustUseProperty = !1;
Wt.prototype.number = !1;
Wt.prototype.overloadedBoolean = !1;
Wt.prototype.property = "";
Wt.prototype.spaceSeparated = !1;
Wt.prototype.space = void 0;
let Gf = 0;
const Ne = Di(), Et = Di(), qu = Di(), oe = Di(), ot = Di(), Qi = Di(), Kt = Di();
function Di() {
  return 2 ** ++Gf;
}
const aa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  boolean: Ne,
  booleanish: Et,
  commaOrSpaceSeparated: Kt,
  commaSeparated: Qi,
  number: oe,
  overloadedBoolean: qu,
  spaceSeparated: ot
}, Symbol.toStringTag, { value: "Module" })), xo = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(aa)
);
class dl extends Wt {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(e, t, i, r) {
    let s = -1;
    if (super(e, t), Vl(this, "space", r), typeof i == "number")
      for (; ++s < xo.length; ) {
        const o = xo[s];
        Vl(this, xo[s], (i & aa[o]) === aa[o]);
      }
  }
}
dl.prototype.defined = !0;
function Vl(n, e, t) {
  t && (n[e] = t);
}
function fr(n) {
  const e = {}, t = {};
  for (const [i, r] of Object.entries(n.properties)) {
    const s = new dl(
      i,
      n.transform(n.attributes || {}, i),
      r,
      n.space
    );
    n.mustUseProperty && n.mustUseProperty.includes(i) && (s.mustUseProperty = !0), e[i] = s, t[kr(i)] = i, t[kr(s.attribute)] = i;
  }
  return new Jr(e, t, n.space);
}
const Yu = fr({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: Et,
    ariaAutoComplete: null,
    ariaBusy: Et,
    ariaChecked: Et,
    ariaColCount: oe,
    ariaColIndex: oe,
    ariaColSpan: oe,
    ariaControls: ot,
    ariaCurrent: null,
    ariaDescribedBy: ot,
    ariaDetails: null,
    ariaDisabled: Et,
    ariaDropEffect: ot,
    ariaErrorMessage: null,
    ariaExpanded: Et,
    ariaFlowTo: ot,
    ariaGrabbed: Et,
    ariaHasPopup: null,
    ariaHidden: Et,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: ot,
    ariaLevel: oe,
    ariaLive: null,
    ariaModal: Et,
    ariaMultiLine: Et,
    ariaMultiSelectable: Et,
    ariaOrientation: null,
    ariaOwns: ot,
    ariaPlaceholder: null,
    ariaPosInSet: oe,
    ariaPressed: Et,
    ariaReadOnly: Et,
    ariaRelevant: null,
    ariaRequired: Et,
    ariaRoleDescription: ot,
    ariaRowCount: oe,
    ariaRowIndex: oe,
    ariaRowSpan: oe,
    ariaSelected: Et,
    ariaSetSize: oe,
    ariaSort: null,
    ariaValueMax: oe,
    ariaValueMin: oe,
    ariaValueNow: oe,
    ariaValueText: null,
    role: null
  },
  transform(n, e) {
    return e === "role" ? e : "aria-" + e.slice(4).toLowerCase();
  }
});
function Zu(n, e) {
  return e in n ? n[e] : e;
}
function $u(n, e) {
  return Zu(n, e.toLowerCase());
}
const Vf = fr({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: Qi,
    acceptCharset: ot,
    accessKey: ot,
    action: null,
    allow: null,
    allowFullScreen: Ne,
    allowPaymentRequest: Ne,
    allowUserMedia: Ne,
    alt: null,
    as: null,
    async: Ne,
    autoCapitalize: null,
    autoComplete: ot,
    autoFocus: Ne,
    autoPlay: Ne,
    blocking: ot,
    capture: null,
    charSet: null,
    checked: Ne,
    cite: null,
    className: ot,
    cols: oe,
    colSpan: null,
    content: null,
    contentEditable: Et,
    controls: Ne,
    controlsList: ot,
    coords: oe | Qi,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: Ne,
    defer: Ne,
    dir: null,
    dirName: null,
    disabled: Ne,
    download: qu,
    draggable: Et,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: Ne,
    formTarget: null,
    headers: ot,
    height: oe,
    hidden: Ne,
    high: oe,
    href: null,
    hrefLang: null,
    htmlFor: ot,
    httpEquiv: ot,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: Ne,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: Ne,
    itemId: null,
    itemProp: ot,
    itemRef: ot,
    itemScope: Ne,
    itemType: ot,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: Ne,
    low: oe,
    manifest: null,
    max: null,
    maxLength: oe,
    media: null,
    method: null,
    min: null,
    minLength: oe,
    multiple: Ne,
    muted: Ne,
    name: null,
    nonce: null,
    noModule: Ne,
    noValidate: Ne,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: Ne,
    optimum: oe,
    pattern: null,
    ping: ot,
    placeholder: null,
    playsInline: Ne,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: Ne,
    referrerPolicy: null,
    rel: ot,
    required: Ne,
    reversed: Ne,
    rows: oe,
    rowSpan: oe,
    sandbox: ot,
    scope: null,
    scoped: Ne,
    seamless: Ne,
    selected: Ne,
    shadowRootClonable: Ne,
    shadowRootDelegatesFocus: Ne,
    shadowRootMode: null,
    shape: null,
    size: oe,
    sizes: null,
    slot: null,
    span: oe,
    spellCheck: Et,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: oe,
    step: null,
    style: null,
    tabIndex: oe,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: Ne,
    useMap: null,
    value: Et,
    width: oe,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: ot,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: oe,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: oe,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: Ne,
    // Lists. Use CSS to reduce space between items instead
    declare: Ne,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: oe,
    // `<img>` and `<object>`
    leftMargin: oe,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: oe,
    // `<body>`
    marginWidth: oe,
    // `<body>`
    noResize: Ne,
    // `<frame>`
    noHref: Ne,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: Ne,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: Ne,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: oe,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: Et,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: oe,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: oe,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    disablePictureInPicture: Ne,
    disableRemotePlayback: Ne,
    prefix: null,
    property: null,
    results: oe,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: $u
}), Wf = fr({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: Kt,
    accentHeight: oe,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: oe,
    amplitude: oe,
    arabicForm: null,
    ascent: oe,
    attributeName: null,
    attributeType: null,
    azimuth: oe,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: oe,
    by: null,
    calcMode: null,
    capHeight: oe,
    className: ot,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: oe,
    diffuseConstant: oe,
    direction: null,
    display: null,
    dur: null,
    divisor: oe,
    dominantBaseline: null,
    download: Ne,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: oe,
    enableBackground: null,
    end: null,
    event: null,
    exponent: oe,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: oe,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: Qi,
    g2: Qi,
    glyphName: Qi,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: oe,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: oe,
    horizOriginX: oe,
    horizOriginY: oe,
    id: null,
    ideographic: oe,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: oe,
    k: oe,
    k1: oe,
    k2: oe,
    k3: oe,
    k4: oe,
    kernelMatrix: Kt,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: oe,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: oe,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: oe,
    overlineThickness: oe,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: oe,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: ot,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: oe,
    pointsAtY: oe,
    pointsAtZ: oe,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: Kt,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: Kt,
    rev: Kt,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: Kt,
    requiredFeatures: Kt,
    requiredFonts: Kt,
    requiredFormats: Kt,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: oe,
    specularExponent: oe,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: oe,
    strikethroughThickness: oe,
    string: null,
    stroke: null,
    strokeDashArray: Kt,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: oe,
    strokeOpacity: oe,
    strokeWidth: null,
    style: null,
    surfaceScale: oe,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: Kt,
    tabIndex: oe,
    tableValues: null,
    target: null,
    targetX: oe,
    targetY: oe,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: Kt,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: oe,
    underlineThickness: oe,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: oe,
    values: null,
    vAlphabetic: oe,
    vMathematical: oe,
    vectorEffect: null,
    vHanging: oe,
    vIdeographic: oe,
    version: null,
    vertAdvY: oe,
    vertOriginX: oe,
    vertOriginY: oe,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: oe,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: Zu
}), ju = fr({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(n, e) {
    return "xlink:" + e.slice(5).toLowerCase();
  }
}), Ku = fr({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: $u
}), Ju = fr({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(n, e) {
    return "xml:" + e.slice(3).toLowerCase();
  }
}), Xf = /[A-Z]/g, Wl = /-[a-z]/g, qf = /^data[-\w.:]+$/i;
function Yf(n, e) {
  const t = kr(e);
  let i = e, r = Wt;
  if (t in n.normal)
    return n.property[n.normal[t]];
  if (t.length > 4 && t.slice(0, 4) === "data" && qf.test(e)) {
    if (e.charAt(4) === "-") {
      const s = e.slice(5).replace(Wl, $f);
      i = "data" + s.charAt(0).toUpperCase() + s.slice(1);
    } else {
      const s = e.slice(4);
      if (!Wl.test(s)) {
        let o = s.replace(Xf, Zf);
        o.charAt(0) !== "-" && (o = "-" + o), e = "data" + o;
      }
    }
    r = dl;
  }
  return new r(i, e);
}
function Zf(n) {
  return "-" + n.toLowerCase();
}
function $f(n) {
  return n.charAt(1).toUpperCase();
}
const jf = Xu([Yu, Vf, ju, Ku, Ju], "html"), Kf = Xu([Yu, Wf, ju, Ku, Ju], "svg");
function Xl(n) {
  const e = [], t = String(n || "");
  let i = t.indexOf(","), r = 0, s = !1;
  for (; !s; ) {
    i === -1 && (i = t.length, s = !0);
    const o = t.slice(r, i).trim();
    (o || !s) && e.push(o), r = i + 1, i = t.indexOf(",", r);
  }
  return e;
}
const ql = /[#.]/g;
function Jf(n, e) {
  const t = n || "", i = {};
  let r = 0, s, o;
  for (; r < t.length; ) {
    ql.lastIndex = r;
    const a = ql.exec(t), l = t.slice(r, a ? a.index : t.length);
    l && (s ? s === "#" ? i.id = l : Array.isArray(i.className) ? i.className.push(l) : i.className = [l] : o = l, r += l.length), a && (s = a[0], r++);
  }
  return {
    type: "element",
    // @ts-expect-error: tag name is parsed.
    tagName: o || e || "div",
    properties: i,
    children: []
  };
}
function Yl(n) {
  const e = String(n || "").trim();
  return e ? e.split(/[ \t\n\r\f]+/g) : [];
}
function Qu(n, e, t) {
  const i = t ? np(t) : void 0;
  function r(s, o, ...a) {
    let l;
    if (s == null) {
      l = { type: "root", children: [] };
      const c = (
        /** @type {Child} */
        o
      );
      a.unshift(c);
    } else {
      l = Jf(s, e);
      const c = l.tagName.toLowerCase(), u = i ? i.get(c) : void 0;
      if (l.tagName = u || c, Qf(o))
        a.unshift(o);
      else
        for (const [h, d] of Object.entries(o))
          ep(n, l.properties, h, d);
    }
    for (const c of a)
      la(l.children, c);
    return l.type === "element" && l.tagName === "template" && (l.content = { type: "root", children: l.children }, l.children = []), l;
  }
  return r;
}
function Qf(n) {
  if (n === null || typeof n != "object" || Array.isArray(n))
    return !0;
  if (typeof n.type != "string") return !1;
  const e = (
    /** @type {Record<string, unknown>} */
    n
  ), t = Object.keys(n);
  for (const i of t) {
    const r = e[i];
    if (r && typeof r == "object") {
      if (!Array.isArray(r)) return !0;
      const s = (
        /** @type {ReadonlyArray<unknown>} */
        r
      );
      for (const o of s)
        if (typeof o != "number" && typeof o != "string")
          return !0;
    }
  }
  return !!("children" in n && Array.isArray(n.children));
}
function ep(n, e, t, i) {
  const r = Yf(n, t);
  let s;
  if (i != null) {
    if (typeof i == "number") {
      if (Number.isNaN(i)) return;
      s = i;
    } else typeof i == "boolean" ? s = i : typeof i == "string" ? r.spaceSeparated ? s = Yl(i) : r.commaSeparated ? s = Xl(i) : r.commaOrSpaceSeparated ? s = Yl(Xl(i).join(" ")) : s = Zl(r, r.property, i) : Array.isArray(i) ? s = [...i] : s = r.property === "style" ? tp(i) : String(i);
    if (Array.isArray(s)) {
      const o = [];
      for (const a of s)
        o.push(
          /** @type {number | string} */
          Zl(r, r.property, a)
        );
      s = o;
    }
    r.property === "className" && Array.isArray(e.className) && (s = e.className.concat(
      /** @type {Array<number | string> | number | string} */
      s
    )), e[r.property] = s;
  }
}
function la(n, e) {
  if (e != null) if (typeof e == "number" || typeof e == "string")
    n.push({ type: "text", value: String(e) });
  else if (Array.isArray(e))
    for (const t of e)
      la(n, t);
  else if (typeof e == "object" && "type" in e)
    e.type === "root" ? la(n, e.children) : n.push(e);
  else
    throw new Error("Expected node, nodes, or string, got `" + e + "`");
}
function Zl(n, e, t) {
  if (typeof t == "string") {
    if (n.number && t && !Number.isNaN(Number(t)))
      return Number(t);
    if ((n.boolean || n.overloadedBoolean) && (t === "" || kr(t) === kr(e)))
      return !0;
  }
  return t;
}
function tp(n) {
  const e = [];
  for (const [t, i] of Object.entries(n))
    e.push([t, i].join(": "));
  return e.join("; ");
}
function np(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n)
    e.set(t.toLowerCase(), t);
  return e;
}
const ip = [
  "altGlyph",
  "altGlyphDef",
  "altGlyphItem",
  "animateColor",
  "animateMotion",
  "animateTransform",
  "clipPath",
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence",
  "foreignObject",
  "glyphRef",
  "linearGradient",
  "radialGradient",
  "solidColor",
  "textArea",
  "textPath"
];
Qu(jf, "div");
const sn = Qu(Kf, "g", ip), eh = "_ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", rp = `-0123456789${eh}`, $l = 12;
function sp(n = $l) {
  return n = Number.isFinite(n) && n > 0 ? n : $l, jl(1, eh) + jl(n - 1, rp);
}
function jl(n, e) {
  const t = e.length;
  let i = "";
  for (; n > 0; )
    n--, i += e[Math.floor(Math.random() * t)];
  return i;
}
function th(n) {
  return n.type === Fr ? op(n) : ap(n);
}
function op(n) {
  const { shape: e } = n;
  return ca(e);
}
function ca(n) {
  switch (n.type) {
    case kn: {
      const { cx: e, cy: t, r: i } = n;
      return sn("circle", { cx: e, cy: -t, r: i });
    }
    case Jn: {
      const { x: e, y: t, xSize: i, ySize: r, r: s } = n;
      return sn("rect", {
        x: e,
        y: -t - r,
        width: i,
        height: r,
        rx: s,
        ry: s
      });
    }
    case Vt: {
      const e = n.points.map(([t, i]) => `${t},${-i}`).join(" ");
      return sn("polygon", { points: e });
    }
    case sr:
      return sn("path", { d: nh(n.segments) });
    case Kr: {
      const e = oo(n), t = sp(), i = [];
      let r = [];
      for (const [s, o] of n.shapes.entries())
        if (o.erase === !0 && !Br(e)) {
          const a = `${t}__${s}`;
          i.push(sn("clipPath", { id: a }, [ca(o)])), r = [sn("g", { clipPath: `url(#${a})` }, r)];
        } else
          r.push(ca(o));
      return i.length > 0 && r.unshift(sn("defs", i)), r.length === 1 ? r[0] : sn("g", r);
    }
    default:
      return sn("g");
  }
}
function ap(n) {
  const e = nh(n.segments), t = n.type === so ? { strokeWidth: n.width, fill: "none" } : {};
  return sn("path", { ...t, d: e });
}
function nh(n) {
  const e = [];
  for (const [t, i] of n.entries()) {
    const r = t > 0 ? n[t - 1] : void 0, { start: s, end: o } = i;
    if ((r === void 0 || !ll(r.end, s)) && e.push(`M${s[0]} ${-s[1]}`), i.type === _t)
      e.push(`L${o[0]} ${-o[1]}`);
    else {
      const { start: a, end: l } = i, c = l[2] - a[2], u = Math.abs(c), { center: h, radius: d } = i, f = c < 0 ? "1" : "0";
      let g = u <= Math.PI ? "0" : "1";
      if (u === 2 * Math.PI) {
        const [v, m] = [2 * h[0] - o[0], -(2 * h[1] - o[1])];
        g = "0", e.push(`A${d} ${d} 0 0 ${f} ${v} ${m}`);
      }
      e.push(
        `A${d} ${d} 0 ${g} ${f} ${o[0]} ${-o[1]}`
      );
    }
  }
  return e.join("");
}
const lp = {
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink"
}, cp = {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "0",
  "fill-rule": "evenodd",
  "clip-rule": "evenodd",
  fill: "currentColor",
  stroke: "currentColor"
};
function Ny(n, e) {
  const { units: t, size: i, children: r } = n;
  return e = e ?? up(i), sn(
    "svg",
    {
      ...lp,
      ...cp,
      viewBox: e.join(" "),
      width: `${e[2]}${t}`,
      height: `${e[3]}${t}`
    },
    r.map(th)
  );
}
function Oy(n) {
  return sn("g", {}, n.children.map(th));
}
function up(n) {
  return Br(n) ? [0, 0, 0, 0] : [n[0], -n[3], n[2] - n[0], n[3] - n[1]];
}
function Fy(n) {
  const e = {
    usedTools: {},
    drillsPerTool: {},
    routesPerTool: {},
    totalDrills: 0,
    totalRoutes: 0,
    minDrillSize: null,
    maxDrillSize: null
  };
  for (const s of n)
    s.filetype === Ei && hp(e, s);
  const t = Object.entries(e.drillsPerTool).map(([s, o]) => ({
    diameter: e.usedTools[s],
    count: o
  })), i = Object.entries(e.routesPerTool).map(([s, o]) => ({
    diameter: e.usedTools[s],
    count: o
  }));
  return {
    drillHits: t,
    drillRoutes: i,
    totalDrills: e.totalDrills,
    totalRoutes: e.totalRoutes,
    minDrillSize: e.minDrillSize ?? 0,
    maxDrillSize: e.maxDrillSize ?? 0
  };
}
function hp(n, e) {
  let t = "", i = Ei;
  for (const r of e.children)
    switch (r.type) {
      case Or:
        t = r.code, r.shape.type === $r && (n.usedTools[t] = r.shape.diameter);
        break;
      case jr:
        t = r.code;
        break;
      case Li:
        r.mode && (i = r.mode);
        break;
      case zn: {
        if (t === null)
          continue;
        if (n.usedTools[t] !== void 0) {
          const s = n.usedTools[t];
          n.minDrillSize = Math.min(
            s,
            n.minDrillSize ?? Number.POSITIVE_INFINITY
          ), n.maxDrillSize = Math.max(
            s,
            n.maxDrillSize ?? Number.NEGATIVE_INFINITY
          );
        }
        if (r.graphic === null)
          switch (i) {
            case Ei: {
              n.totalDrills++;
              const s = n.drillsPerTool[t] ?? 0;
              n.drillsPerTool[t] = s + 1;
              break;
            }
            case il:
            case eo:
            case to: {
              n.totalRoutes++;
              const s = n.routesPerTool[t] ?? 0;
              n.routesPerTool[t] = s + 1;
              break;
            }
          }
        else if (r.graphic === nl) {
          n.totalRoutes++;
          const s = n.routesPerTool[t] ?? 0;
          n.routesPerTool[t] = s + 1;
        }
        break;
      }
    }
}
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const fl = "175", er = { ROTATE: 0, DOLLY: 1, PAN: 2 }, Ki = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, dp = 0, Kl = 1, fp = 2, ih = 1, pp = 2, In = 3, ri = 0, Ht = 1, Un = 2, Qn = 0, tr = 1, Jl = 2, Ql = 3, ec = 4, mp = 5, _i = 100, gp = 101, _p = 102, vp = 103, xp = 104, yp = 200, Mp = 201, Sp = 202, Ep = 203, ua = 204, ha = 205, Tp = 206, bp = 207, Ap = 208, wp = 209, Rp = 210, Cp = 211, Pp = 212, Lp = 213, Dp = 214, da = 0, fa = 1, pa = 2, or = 3, ma = 4, ga = 5, _a = 6, va = 7, rh = 0, Ip = 1, Up = 2, ei = 0, Np = 1, Op = 2, Fp = 3, Bp = 4, zp = 5, kp = 6, Hp = 7, sh = 300, ar = 301, lr = 302, xa = 303, ya = 304, ao = 306, Ma = 1e3, yi = 1001, Sa = 1002, _n = 1003, Gp = 1004, as = 1005, Sn = 1006, yo = 1007, Mi = 1008, Hn = 1009, oh = 1010, ah = 1011, Hr = 1012, pl = 1013, wi = 1014, Nn = 1015, Qr = 1016, ml = 1017, gl = 1018, Gr = 1020, lh = 35902, ch = 1021, uh = 1022, gn = 1023, hh = 1024, dh = 1025, Vr = 1026, Wr = 1027, fh = 1028, _l = 1029, ph = 1030, vl = 1031, xl = 1033, Os = 33776, Fs = 33777, Bs = 33778, zs = 33779, Ea = 35840, Ta = 35841, ba = 35842, Aa = 35843, wa = 36196, Ra = 37492, Ca = 37496, Pa = 37808, La = 37809, Da = 37810, Ia = 37811, Ua = 37812, Na = 37813, Oa = 37814, Fa = 37815, Ba = 37816, za = 37817, ka = 37818, Ha = 37819, Ga = 37820, Va = 37821, ks = 36492, Wa = 36494, Xa = 36495, mh = 36283, qa = 36284, Ya = 36285, Za = 36286, Vp = 3200, Wp = 3201, Xp = 0, qp = 1, Kn = "", on = "srgb", cr = "srgb-linear", Zs = "linear", it = "srgb", Oi = 7680, tc = 519, Yp = 512, Zp = 513, $p = 514, gh = 515, jp = 516, Kp = 517, Jp = 518, Qp = 519, nc = 35044, ic = "300 es", On = 2e3, $s = 2001;
class Ii {
  /**
   * Adds the given event listener to the given event type.
   *
   * @param {string} type - The type of event to listen to.
   * @param {Function} listener - The function that gets called when the event is fired.
   */
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const i = this._listeners;
    i[e] === void 0 && (i[e] = []), i[e].indexOf(t) === -1 && i[e].push(t);
  }
  /**
   * Returns `true` if the given event listener has been added to the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to check.
   * @return {boolean} Whether the given event listener has been added to the given event type.
   */
  hasEventListener(e, t) {
    const i = this._listeners;
    return i === void 0 ? !1 : i[e] !== void 0 && i[e].indexOf(t) !== -1;
  }
  /**
   * Removes the given event listener from the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to remove.
   */
  removeEventListener(e, t) {
    const i = this._listeners;
    if (i === void 0) return;
    const r = i[e];
    if (r !== void 0) {
      const s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  /**
   * Dispatches an event object.
   *
   * @param {Object} event - The event that gets fired.
   */
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const i = t[e.type];
    if (i !== void 0) {
      e.target = this;
      const r = i.slice(0);
      for (let s = 0, o = r.length; s < o; s++)
        r[s].call(this, e);
      e.target = null;
    }
  }
}
const Lt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Hs = Math.PI / 180, $a = 180 / Math.PI;
function pr() {
  const n = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0;
  return (Lt[n & 255] + Lt[n >> 8 & 255] + Lt[n >> 16 & 255] + Lt[n >> 24 & 255] + "-" + Lt[e & 255] + Lt[e >> 8 & 255] + "-" + Lt[e >> 16 & 15 | 64] + Lt[e >> 24 & 255] + "-" + Lt[t & 63 | 128] + Lt[t >> 8 & 255] + "-" + Lt[t >> 16 & 255] + Lt[t >> 24 & 255] + Lt[i & 255] + Lt[i >> 8 & 255] + Lt[i >> 16 & 255] + Lt[i >> 24 & 255]).toLowerCase();
}
function He(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function em(n, e) {
  return (n % e + e) % e;
}
function Mo(n, e, t) {
  return (1 - t) * n + t * e;
}
function xr(n, e) {
  switch (e.constructor) {
    case Float32Array:
      return n;
    case Uint32Array:
      return n / 4294967295;
    case Uint16Array:
      return n / 65535;
    case Uint8Array:
      return n / 255;
    case Int32Array:
      return Math.max(n / 2147483647, -1);
    case Int16Array:
      return Math.max(n / 32767, -1);
    case Int8Array:
      return Math.max(n / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function zt(n, e) {
  switch (e.constructor) {
    case Float32Array:
      return n;
    case Uint32Array:
      return Math.round(n * 4294967295);
    case Uint16Array:
      return Math.round(n * 65535);
    case Uint8Array:
      return Math.round(n * 255);
    case Int32Array:
      return Math.round(n * 2147483647);
    case Int16Array:
      return Math.round(n * 32767);
    case Int8Array:
      return Math.round(n * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const tm = {
  DEG2RAD: Hs
};
class ce {
  /**
   * Constructs a new 2D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   */
  constructor(e = 0, t = 0) {
    ce.prototype.isVector2 = !0, this.x = e, this.y = t;
  }
  /**
   * Alias for {@link Vector2#x}.
   *
   * @type {number}
   */
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  /**
   * Alias for {@link Vector2#y}.
   *
   * @type {number}
   */
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @return {Vector2} A reference to this vector.
   */
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector2} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @param {number} value - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector2} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector2} v - The vector to copy.
   * @return {Vector2} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector2} v - The vector to add.
   * @return {Vector2} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector2} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector2} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector2} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector2} v - The vector to subtract.
   * @return {Vector2} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector2} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector2} v - The vector to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector2} v - The vector to divide.
   * @return {Vector2} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector2} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Multiplies this vector (with an implicit 1 as the 3rd component) by
   * the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {Vector2} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, i = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * i + r[6], this.y = r[1] * t + r[4] * i + r[7], this;
  }
  /**
   * If this vector's x or y value is greater than the given vector's x or y
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is less than the given vector's x or y
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is greater than the max vector's x or y
   * value, it is replaced by the corresponding value.
   * If this vector's x or y value is less than the min vector's x or y value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector2} min - The minimum x and y values.
   * @param {Vector2} max - The maximum x and y values in the desired range.
   * @return {Vector2} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = He(this.x, e.x, t.x), this.y = He(this.y, e.y, t.y), this;
  }
  /**
   * If this vector's x or y values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x or y values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = He(this.x, e, t), this.y = He(this.y, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(He(i, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector2} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x and y = -y.
   *
   * @return {Vector2} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the cross product with.
   * @return {number} The result of the cross product.
   */
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Computes the angle in radians of this vector with respect to the positive x-axis.
   *
   * @return {number} The angle in radians.
   */
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector2} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const i = this.dot(e) / t;
    return Math.acos(He(i, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector2} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, i = this.y - e.y;
    return t * t + i * i;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector2} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector2} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector2} v1 - The first vector.
   * @param {Vector2} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector2} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]` and y
   * value to be `array[ offset + 1 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector2} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector2} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  /**
   * Rotates this vector around the given center by the given angle.
   *
   * @param {Vector2} center - The point around which to rotate.
   * @param {number} angle - The angle to rotate, in radians.
   * @return {Vector2} A reference to this vector.
   */
  rotateAround(e, t) {
    const i = Math.cos(t), r = Math.sin(t), s = this.x - e.x, o = this.y - e.y;
    return this.x = s * i - o * r + e.x, this.y = s * r + o * i + e.y, this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Fe {
  /**
   * Constructs a new 3x3 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   */
  constructor(e, t, i, r, s, o, a, l, c) {
    Fe.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, i, r, s, o, a, l, c);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @return {Matrix3} A reference to this matrix.
   */
  set(e, t, i, r, s, o, a, l, c) {
    const u = this.elements;
    return u[0] = e, u[1] = r, u[2] = a, u[3] = t, u[4] = s, u[5] = l, u[6] = i, u[7] = o, u[8] = c, this;
  }
  /**
   * Sets this matrix to the 3x3 identity matrix.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix3} m - The matrix to copy.
   * @return {Matrix3} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix3} A reference to this matrix.
   */
  extractBasis(e, t, i) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  /**
   * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[4],
      t[8],
      t[1],
      t[5],
      t[9],
      t[2],
      t[6],
      t[10]
    ), this;
  }
  /**
   * Post-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 3x3 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix3} a - The first matrix.
   * @param {Matrix3} b - The second matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const i = e.elements, r = t.elements, s = this.elements, o = i[0], a = i[3], l = i[6], c = i[1], u = i[4], h = i[7], d = i[2], f = i[5], g = i[8], v = r[0], m = r[3], p = r[6], A = r[1], E = r[4], S = r[7], O = r[2], L = r[5], w = r[8];
    return s[0] = o * v + a * A + l * O, s[3] = o * m + a * E + l * L, s[6] = o * p + a * S + l * w, s[1] = c * v + u * A + h * O, s[4] = c * m + u * E + h * L, s[7] = c * p + u * S + h * w, s[2] = d * v + f * A + g * O, s[5] = d * m + f * E + g * L, s[8] = d * p + f * S + g * w, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], i = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8];
    return t * o * u - t * a * c - i * s * u + i * a * l + r * s * c - r * o * l;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], i = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], h = u * o - a * c, d = a * l - u * s, f = c * s - o * l, g = t * h + i * d + r * f;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / g;
    return e[0] = h * v, e[1] = (r * c - u * i) * v, e[2] = (a * i - r * o) * v, e[3] = d * v, e[4] = (u * t - r * l) * v, e[5] = (r * s - a * t) * v, e[6] = f * v, e[7] = (i * l - c * t) * v, e[8] = (o * t - i * s) * v, this;
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  /**
   * Computes the normal matrix which is the inverse transpose of the upper
   * left 3x3 portion of the given 4x4 matrix.
   *
   * @param {Matrix4} matrix4 - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  /**
   * Transposes this matrix into the supplied array, and returns itself unchanged.
   *
   * @param {Array<number>} r - An array to store the transposed matrix elements.
   * @return {Matrix3} A reference to this matrix.
   */
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  /**
   * Sets the UV transform matrix from offset, repeat, rotation, and center.
   *
   * @param {number} tx - Offset x.
   * @param {number} ty - Offset y.
   * @param {number} sx - Repeat x.
   * @param {number} sy - Repeat y.
   * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
   * @param {number} cx - Center x of rotation.
   * @param {number} cy - Center y of rotation
   * @return {Matrix3} A reference to this matrix.
   */
  setUvTransform(e, t, i, r, s, o, a) {
    const l = Math.cos(s), c = Math.sin(s);
    return this.set(
      i * l,
      i * c,
      -i * (l * o + c * a) + o + e,
      -r * c,
      r * l,
      -r * (-c * o + l * a) + a + t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Scales this matrix with the given scalar values.
   *
   * @param {number} sx - The amount to scale in the X axis.
   * @param {number} sy - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  scale(e, t) {
    return this.premultiply(So.makeScale(e, t)), this;
  }
  /**
   * Rotates this matrix by the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  rotate(e) {
    return this.premultiply(So.makeRotation(-e)), this;
  }
  /**
   * Translates this matrix by the given scalar values.
   *
   * @param {number} tx - The amount to translate in the X axis.
   * @param {number} ty - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  translate(e, t) {
    return this.premultiply(So.makeTranslation(e, t)), this;
  }
  // for 2D Transforms
  /**
   * Sets this matrix as a 2D translation transform.
   *
   * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(
      1,
      0,
      e.x,
      0,
      1,
      e.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      e,
      0,
      1,
      t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D rotational transformation.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  makeRotation(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(
      t,
      -i,
      0,
      i,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D scale transform.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeScale(e, t) {
    return this.set(
      e,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix3} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, i = e.elements;
    for (let r = 0; r < 9; r++)
      if (t[r] !== i[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix3} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let i = 0; i < 9; i++)
      this.elements[i] = e[i + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix3} A clone of this instance.
   */
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const So = /* @__PURE__ */ new Fe();
function _h(n) {
  for (let e = n.length - 1; e >= 0; --e)
    if (n[e] >= 65535) return !0;
  return !1;
}
function js(n) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", n);
}
function nm() {
  const n = js("canvas");
  return n.style.display = "block", n;
}
const rc = {};
function Gs(n) {
  n in rc || (rc[n] = !0, console.warn(n));
}
function im(n, e, t) {
  return new Promise(function(i, r) {
    function s() {
      switch (n.clientWaitSync(e, n.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case n.WAIT_FAILED:
          r();
          break;
        case n.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          i();
      }
    }
    setTimeout(s, t);
  });
}
function rm(n) {
  const e = n.elements;
  e[2] = 0.5 * e[2] + 0.5 * e[3], e[6] = 0.5 * e[6] + 0.5 * e[7], e[10] = 0.5 * e[10] + 0.5 * e[11], e[14] = 0.5 * e[14] + 0.5 * e[15];
}
function sm(n) {
  const e = n.elements;
  e[11] === -1 ? (e[10] = -e[10] - 1, e[14] = -e[14]) : (e[10] = -e[10], e[14] = -e[14] + 1);
}
const sc = /* @__PURE__ */ new Fe().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), oc = /* @__PURE__ */ new Fe().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function om() {
  const n = {
    enabled: !0,
    workingColorSpace: cr,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(r, s, o) {
      return this.enabled === !1 || s === o || !s || !o || (this.spaces[s].transfer === it && (r.r = Bn(r.r), r.g = Bn(r.g), r.b = Bn(r.b)), this.spaces[s].primaries !== this.spaces[o].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === it && (r.r = nr(r.r), r.g = nr(r.g), r.b = nr(r.b))), r;
    },
    fromWorkingColorSpace: function(r, s) {
      return this.convert(r, this.workingColorSpace, s);
    },
    toWorkingColorSpace: function(r, s) {
      return this.convert(r, s, this.workingColorSpace);
    },
    getPrimaries: function(r) {
      return this.spaces[r].primaries;
    },
    getTransfer: function(r) {
      return r === Kn ? Zs : this.spaces[r].transfer;
    },
    getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
      return r.fromArray(this.spaces[s].luminanceCoefficients);
    },
    define: function(r) {
      Object.assign(this.spaces, r);
    },
    // Internal APIs
    _getMatrix: function(r, s, o) {
      return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(r) {
      return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(r = this.workingColorSpace) {
      return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
    }
  }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], i = [0.3127, 0.329];
  return n.define({
    [cr]: {
      primaries: e,
      whitePoint: i,
      transfer: Zs,
      toXYZ: sc,
      fromXYZ: oc,
      luminanceCoefficients: t,
      workingColorSpaceConfig: { unpackColorSpace: on },
      outputColorSpaceConfig: { drawingBufferColorSpace: on }
    },
    [on]: {
      primaries: e,
      whitePoint: i,
      transfer: it,
      toXYZ: sc,
      fromXYZ: oc,
      luminanceCoefficients: t,
      outputColorSpaceConfig: { drawingBufferColorSpace: on }
    }
  }), n;
}
const $e = /* @__PURE__ */ om();
function Bn(n) {
  return n < 0.04045 ? n * 0.0773993808 : Math.pow(n * 0.9478672986 + 0.0521327014, 2.4);
}
function nr(n) {
  return n < 31308e-7 ? n * 12.92 : 1.055 * Math.pow(n, 0.41666) - 0.055;
}
let Fi;
class am {
  /**
   * Returns a data URI containing a representation of the given image.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
   * @param {string} [type='image/png'] - Indicates the image format.
   * @return {string} The data URI.
   */
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let i;
    if (e instanceof HTMLCanvasElement)
      i = e;
    else {
      Fi === void 0 && (Fi = js("canvas")), Fi.width = e.width, Fi.height = e.height;
      const r = Fi.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), i = Fi;
    }
    return i.toDataURL(t);
  }
  /**
   * Converts the given sRGB image data to linear color space.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
   * @return {HTMLCanvasElement|Object} The converted image.
   */
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = js("canvas");
      t.width = e.width, t.height = e.height;
      const i = t.getContext("2d");
      i.drawImage(e, 0, 0, e.width, e.height);
      const r = i.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let o = 0; o < s.length; o++)
        s[o] = Bn(s[o] / 255) * 255;
      return i.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let i = 0; i < t.length; i++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[i] = Math.floor(Bn(t[i] / 255) * 255) : t[i] = Bn(t[i]);
      return {
        data: t,
        width: e.width,
        height: e.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let lm = 0;
class yl {
  /**
   * Constructs a new video texture.
   *
   * @param {any} [data=null] - The data definition of a texture.
   */
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: lm++ }), this.uuid = pr(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  /**
   * When the property is set to `true`, the engine allocates the memory
   * for the texture (if necessary) and triggers the actual texture upload
   * to the GPU next time the source is used.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Serializes the source into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized source.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0)
      return e.images[this.uuid];
    const i = {
      uuid: this.uuid,
      url: ""
    }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let o = 0, a = r.length; o < a; o++)
          r[o].isDataTexture ? s.push(Eo(r[o].image)) : s.push(Eo(r[o]));
      } else
        s = Eo(r);
      i.url = s;
    }
    return t || (e.images[this.uuid] = i), i;
  }
}
function Eo(n) {
  return typeof HTMLImageElement < "u" && n instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && n instanceof ImageBitmap ? am.getDataURL(n) : n.data ? {
    data: Array.from(n.data),
    width: n.width,
    height: n.height,
    type: n.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let cm = 0;
class Gt extends Ii {
  /**
   * Constructs a new texture.
   *
   * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(e = Gt.DEFAULT_IMAGE, t = Gt.DEFAULT_MAPPING, i = yi, r = yi, s = Sn, o = Mi, a = gn, l = Hn, c = Gt.DEFAULT_ANISOTROPY, u = Kn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: cm++ }), this.uuid = pr(), this.name = "", this.source = new yl(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = s, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new ce(0, 0), this.repeat = new ce(1, 1), this.center = new ce(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Fe(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  /**
   * The image object holding the texture data.
   *
   * @type {?Object}
   */
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  /**
   * Updates the texture transformation matrix from the from the properties {@link Texture#offset},
   * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
   */
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  /**
   * Returns a new texture with copied values from this instance.
   *
   * @return {Texture} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {Texture} source - The texture to copy.
   * @return {Texture} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  /**
   * Serializes the texture into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized texture.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const i = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (i.userData = this.userData), t || (e.textures[this.uuid] = i), i;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Texture#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Transforms the given uv vector with the textures uv transformation matrix.
   *
   * @param {Vector2} uv - The uv vector.
   * @return {Vector2} The transformed uv vector.
   */
  transformUv(e) {
    if (this.mapping !== sh) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case Ma:
          e.x = e.x - Math.floor(e.x);
          break;
        case yi:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case Sa:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case Ma:
          e.y = e.y - Math.floor(e.y);
          break;
        case yi:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case Sa:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  /**
   * Setting this property to `true` indicates the engine the texture
   * must be updated in the next render. This triggers a texture upload
   * to the GPU and ensures correct texture parameter configuration.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  /**
   * Setting this property to `true` indicates the engine the PMREM
   * must be regenerated.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
Gt.DEFAULT_IMAGE = null;
Gt.DEFAULT_MAPPING = sh;
Gt.DEFAULT_ANISOTROPY = 1;
class xt {
  /**
   * Constructs a new 4D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   * @param {number} [w=1] - The w value of this vector.
   */
  constructor(e = 0, t = 0, i = 0, r = 1) {
    xt.prototype.isVector4 = !0, this.x = e, this.y = t, this.z = i, this.w = r;
  }
  /**
   * Alias for {@link Vector4#z}.
   *
   * @type {number}
   */
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  /**
   * Alias for {@link Vector4#w}.
   *
   * @type {number}
   */
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @param {number} w - The value of the w component.
   * @return {Vector4} A reference to this vector.
   */
  set(e, t, i, r) {
    return this.x = e, this.y = t, this.z = i, this.w = r, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector4} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Sets the vector's w component to the given value
   *
   * @param {number} w - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setW(e) {
    return this.w = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @param {number} value - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector4} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3|Vector4} v - The vector to copy.
   * @return {Vector4} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector4} v - The vector to add.
   * @return {Vector4} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector4} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector4} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector4} v - The vector to subtract.
   * @return {Vector4} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector4} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector4} v - The vector to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  /**
   * Multiplies this vector with the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, i = this.y, r = this.z, s = this.w, o = e.elements;
    return this.x = o[0] * t + o[4] * i + o[8] * r + o[12] * s, this.y = o[1] * t + o[5] * i + o[9] * r + o[13] * s, this.z = o[2] * t + o[6] * i + o[10] * r + o[14] * s, this.w = o[3] * t + o[7] * i + o[11] * r + o[15] * s, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector4} v - The vector to divide.
   * @return {Vector4} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector4} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Sets the x, y and z components of this
   * vector to the quaternion's axis and w to the angle.
   *
   * @param {Quaternion} q - The Quaternion to set.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  /**
   * Sets the x, y and z components of this
   * vector to the axis of rotation and w to the angle.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromRotationMatrix(e) {
    let t, i, r, s;
    const l = e.elements, c = l[0], u = l[4], h = l[8], d = l[1], f = l[5], g = l[9], v = l[2], m = l[6], p = l[10];
    if (Math.abs(u - d) < 0.01 && Math.abs(h - v) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(u + d) < 0.1 && Math.abs(h + v) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + f + p - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const E = (c + 1) / 2, S = (f + 1) / 2, O = (p + 1) / 2, L = (u + d) / 4, w = (h + v) / 4, U = (g + m) / 4;
      return E > S && E > O ? E < 0.01 ? (i = 0, r = 0.707106781, s = 0.707106781) : (i = Math.sqrt(E), r = L / i, s = w / i) : S > O ? S < 0.01 ? (i = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(S), i = L / r, s = U / r) : O < 0.01 ? (i = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(O), i = w / s, r = U / s), this.set(i, r, s, t), this;
    }
    let A = Math.sqrt((m - g) * (m - g) + (h - v) * (h - v) + (d - u) * (d - u));
    return Math.abs(A) < 1e-3 && (A = 1), this.x = (m - g) / A, this.y = (h - v) / A, this.z = (d - u) / A, this.w = Math.acos((c + f + p - 1) / 2), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
   * value, it is replaced by the corresponding value.
   * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector4} min - The minimum x, y and z values.
   * @param {Vector4} max - The maximum x, y and z values in the desired range.
   * @return {Vector4} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = He(this.x, e.x, t.x), this.y = He(this.y, e.y, t.y), this.z = He(this.z, e.z, t.z), this.w = He(this.w, e.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y, z or w values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = He(this.x, e, t), this.y = He(this.y, e, t), this.z = He(this.z, e, t), this.w = He(this.w, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(He(i, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector4} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
   *
   * @return {Vector4} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector4} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector4} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector4} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector4} v1 - The first vector.
   * @param {Vector4} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this.w = e.w + (t.w - e.w) * i, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector4} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
   * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector4} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector4} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class um extends Ii {
  /**
   * Render target options.
   *
   * @typedef {Object} RenderTarget~Options
   * @property {boolean} [generateMipmaps=false] - Whether to generate mipmaps or not.
   * @property {number} [magFilter=LinearFilter] - The mag filter.
   * @property {number} [minFilter=LinearFilter] - The min filter.
   * @property {number} [format=RGBAFormat] - The texture format.
   * @property {number} [type=UnsignedByteType] - The texture type.
   * @property {?string} [internalFormat=null] - The texture's internal format.
   * @property {number} [wrapS=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [wrapT=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [anisotropy=1] - The texture's anisotropy value.
   * @property {string} [colorSpace=NoColorSpace] - The texture's color space.
   * @property {boolean} [depthBuffer=true] - Whether to allocate a depth buffer or not.
   * @property {boolean} [stencilBuffer=false] - Whether to allocate a stencil buffer or not.
   * @property {boolean} [resolveDepthBuffer=true] - Whether to resolve the depth buffer or not.
   * @property {boolean} [resolveStencilBuffer=true] - Whether  to resolve the stencil buffer or not.
   * @property {?Texture} [depthTexture=null] - Reference to a depth texture.
   * @property {number} [samples=0] - The MSAA samples count.
   * @property {number} [count=1] - Defines the number of color attachments . Must be at least `1`.
   */
  /**
   * Constructs a new render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, i = {}) {
    super(), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = 1, this.scissor = new xt(0, 0, e, t), this.scissorTest = !1, this.viewport = new xt(0, 0, e, t);
    const r = { width: e, height: t, depth: 1 };
    i = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: Sn,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, i);
    const s = new Gt(r, i.mapping, i.wrapS, i.wrapT, i.magFilter, i.minFilter, i.format, i.type, i.anisotropy, i.colorSpace);
    s.flipY = !1, s.generateMipmaps = i.generateMipmaps, s.internalFormat = i.internalFormat, this.textures = [];
    const o = i.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = s.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
    this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this._depthTexture = i.depthTexture, this.samples = i.samples;
  }
  /**
   * The texture representing the default color attachment.
   *
   * @type {Texture}
   */
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  /**
   * Instead of saving the depth in a renderbuffer, a texture
   * can be used instead which is useful for further processing
   * e.g. in context of post-processing.
   *
   * @type {?DepthTexture}
   * @default null
   */
  get depthTexture() {
    return this._depthTexture;
  }
  /**
   * Sets the size of this render target.
   *
   * @param {number} width - The width.
   * @param {number} height - The height.
   * @param {number} [depth=1] - The depth.
   */
  setSize(e, t, i = 1) {
    if (this.width !== e || this.height !== t || this.depth !== i) {
      this.width = e, this.height = t, this.depth = i;
      for (let r = 0, s = this.textures.length; r < s; r++)
        this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = i;
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  /**
   * Returns a new render target with copied values from this instance.
   *
   * @return {RenderTarget} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the settings of the given render target. This is a structural copy so
   * no resources are shared between render targets after the copy. That includes
   * all MRT textures and the depth texture.
   *
   * @param {RenderTarget} source - The render target to copy.
   * @return {RenderTarget} A reference to this instance.
   */
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, i = e.textures.length; t < i; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      const r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new yl(r);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires RenderTarget#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Ri extends um {
  /**
   * Constructs a new 3D render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, i = {}) {
    super(e, t, i), this.isWebGLRenderTarget = !0;
  }
}
class vh extends Gt {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, i = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: i, depth: r }, this.magFilter = _n, this.minFilter = _n, this.wrapR = yi, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  /**
   * Describes that a specific layer of the texture needs to be updated.
   * Normally when {@link Texture#needsUpdate} is set to `true`, the
   * entire data texture array is sent to the GPU. Marking specific
   * layers will only transmit subsets of all mipmaps associated with a
   * specific depth in the array which is often much more performant.
   *
   * @param {number} layerIndex - The layer index that should be updated.
   */
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  /**
   * Resets the layer updates registry.
   */
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class hm extends Gt {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, i = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: i, depth: r }, this.magFilter = _n, this.minFilter = _n, this.wrapR = yi, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Ci {
  /**
   * Constructs a new quaternion.
   *
   * @param {number} [x=0] - The x value of this quaternion.
   * @param {number} [y=0] - The y value of this quaternion.
   * @param {number} [z=0] - The z value of this quaternion.
   * @param {number} [w=1] - The w value of this quaternion.
   */
  constructor(e = 0, t = 0, i = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = i, this._w = r;
  }
  /**
   * Interpolates between two quaternions via SLERP. This implementation assumes the
   * quaternion data are managed  in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @param {number} t - The interpolation factor in the range `[0,1]`.
   * @see {@link Quaternion#slerp}
   */
  static slerpFlat(e, t, i, r, s, o, a) {
    let l = i[r + 0], c = i[r + 1], u = i[r + 2], h = i[r + 3];
    const d = s[o + 0], f = s[o + 1], g = s[o + 2], v = s[o + 3];
    if (a === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = u, e[t + 3] = h;
      return;
    }
    if (a === 1) {
      e[t + 0] = d, e[t + 1] = f, e[t + 2] = g, e[t + 3] = v;
      return;
    }
    if (h !== v || l !== d || c !== f || u !== g) {
      let m = 1 - a;
      const p = l * d + c * f + u * g + h * v, A = p >= 0 ? 1 : -1, E = 1 - p * p;
      if (E > Number.EPSILON) {
        const O = Math.sqrt(E), L = Math.atan2(O, p * A);
        m = Math.sin(m * L) / O, a = Math.sin(a * L) / O;
      }
      const S = a * A;
      if (l = l * m + d * S, c = c * m + f * S, u = u * m + g * S, h = h * m + v * S, m === 1 - a) {
        const O = 1 / Math.sqrt(l * l + c * c + u * u + h * h);
        l *= O, c *= O, u *= O, h *= O;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = u, e[t + 3] = h;
  }
  /**
   * Multiplies two quaternions. This implementation assumes the quaternion data are managed
   * in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @return {Array<number>} The destination array.
   * @see {@link Quaternion#multiplyQuaternions}.
   */
  static multiplyQuaternionsFlat(e, t, i, r, s, o) {
    const a = i[r], l = i[r + 1], c = i[r + 2], u = i[r + 3], h = s[o], d = s[o + 1], f = s[o + 2], g = s[o + 3];
    return e[t] = a * g + u * h + l * f - c * d, e[t + 1] = l * g + u * d + c * h - a * f, e[t + 2] = c * g + u * f + a * d - l * h, e[t + 3] = u * g - a * h - l * d - c * f, e;
  }
  /**
   * The x value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The y value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The z value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * The w value of this quaternion.
   *
   * @type {number}
   * @default 1
   */
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  /**
   * Sets the quaternion components.
   *
   * @param {number} x - The x value of this quaternion.
   * @param {number} y - The y value of this quaternion.
   * @param {number} z - The z value of this quaternion.
   * @param {number} w - The w value of this quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  set(e, t, i, r) {
    return this._x = e, this._y = t, this._z = i, this._w = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new quaternion with copied values from this instance.
   *
   * @return {Quaternion} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  /**
   * Copies the values of the given quaternion to this instance.
   *
   * @param {Quaternion} quaternion - The quaternion to copy.
   * @return {Quaternion} A reference to this quaternion.
   */
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the rotation specified by the given
   * Euler angles.
   *
   * @param {Euler} euler - The Euler angles.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromEuler(e, t = !0) {
    const i = e._x, r = e._y, s = e._z, o = e._order, a = Math.cos, l = Math.sin, c = a(i / 2), u = a(r / 2), h = a(s / 2), d = l(i / 2), f = l(r / 2), g = l(s / 2);
    switch (o) {
      case "XYZ":
        this._x = d * u * h + c * f * g, this._y = c * f * h - d * u * g, this._z = c * u * g + d * f * h, this._w = c * u * h - d * f * g;
        break;
      case "YXZ":
        this._x = d * u * h + c * f * g, this._y = c * f * h - d * u * g, this._z = c * u * g - d * f * h, this._w = c * u * h + d * f * g;
        break;
      case "ZXY":
        this._x = d * u * h - c * f * g, this._y = c * f * h + d * u * g, this._z = c * u * g + d * f * h, this._w = c * u * h - d * f * g;
        break;
      case "ZYX":
        this._x = d * u * h - c * f * g, this._y = c * f * h + d * u * g, this._z = c * u * g - d * f * h, this._w = c * u * h + d * f * g;
        break;
      case "YZX":
        this._x = d * u * h + c * f * g, this._y = c * f * h + d * u * g, this._z = c * u * g - d * f * h, this._w = c * u * h - d * f * g;
        break;
      case "XZY":
        this._x = d * u * h - c * f * g, this._y = c * f * h - d * u * g, this._z = c * u * g + d * f * h, this._w = c * u * h + d * f * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given axis and angle.
   *
   * @param {Vector3} axis - The normalized axis.
   * @param {number} angle - The angle in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromAxisAngle(e, t) {
    const i = t / 2, r = Math.sin(i);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromRotationMatrix(e) {
    const t = e.elements, i = t[0], r = t[4], s = t[8], o = t[1], a = t[5], l = t[9], c = t[2], u = t[6], h = t[10], d = i + a + h;
    if (d > 0) {
      const f = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / f, this._x = (u - l) * f, this._y = (s - c) * f, this._z = (o - r) * f;
    } else if (i > a && i > h) {
      const f = 2 * Math.sqrt(1 + i - a - h);
      this._w = (u - l) / f, this._x = 0.25 * f, this._y = (r + o) / f, this._z = (s + c) / f;
    } else if (a > h) {
      const f = 2 * Math.sqrt(1 + a - i - h);
      this._w = (s - c) / f, this._x = (r + o) / f, this._y = 0.25 * f, this._z = (l + u) / f;
    } else {
      const f = 2 * Math.sqrt(1 + h - i - a);
      this._w = (o - r) / f, this._x = (s + c) / f, this._y = (l + u) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion to the rotation required to rotate the direction vector
   * `vFrom` to the direction vector `vTo`.
   *
   * @param {Vector3} vFrom - The first (normalized) direction vector.
   * @param {Vector3} vTo - The second (normalized) direction vector.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromUnitVectors(e, t) {
    let i = e.dot(t) + 1;
    return i < Number.EPSILON ? (i = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = i)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = i), this.normalize();
  }
  /**
   * Returns the angle between this quaternion and the given one in radians.
   *
   * @param {Quaternion} q - The quaternion to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    return 2 * Math.acos(Math.abs(He(this.dot(e), -1, 1)));
  }
  /**
   * Rotates this quaternion by a given angular step to the given quaternion.
   * The method ensures that the final quaternion will not overshoot `q`.
   *
   * @param {Quaternion} q - The target quaternion.
   * @param {number} step - The angular step in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  rotateTowards(e, t) {
    const i = this.angleTo(e);
    if (i === 0) return this;
    const r = Math.min(1, t / i);
    return this.slerp(e, r), this;
  }
  /**
   * Sets this quaternion to the identity quaternion; that is, to the
   * quaternion that represents "no rotation".
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  identity() {
    return this.set(0, 0, 0, 1);
  }
  /**
   * Inverts this quaternion via {@link Quaternion#conjugate}. The
   * quaternion is assumed to have unit length.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  invert() {
    return this.conjugate();
  }
  /**
   * Returns the rotational conjugate of this quaternion. The conjugate of a
   * quaternion represents the same rotation in the opposite direction about
   * the rotational axis.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  /**
   * Calculates the dot product of this quaternion and the given one.
   *
   * @param {Quaternion} v - The quaternion to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  /**
   * Computes the squared Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector. This can be useful if you are comparing the
   * lengths of two quaternions, as this is a slightly more efficient calculation than
   * {@link Quaternion#length}.
   *
   * @return {number} The squared Euclidean length.
   */
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  /**
   * Computes the Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector.
   *
   * @return {number} The Euclidean length.
   */
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  /**
   * Normalizes this quaternion - that is, calculated the quaternion that performs
   * the same rotation as this one, but has a length equal to `1`.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  /**
   * Multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  /**
   * Pre-multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  /**
   * Multiplies the given quaternions and stores the result in this instance.
   *
   * @param {Quaternion} a - The first quaternion.
   * @param {Quaternion} b - The second quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiplyQuaternions(e, t) {
    const i = e._x, r = e._y, s = e._z, o = e._w, a = t._x, l = t._y, c = t._z, u = t._w;
    return this._x = i * u + o * a + r * c - s * l, this._y = r * u + o * l + s * a - i * c, this._z = s * u + o * c + i * l - r * a, this._w = o * u - i * a - r * l - s * c, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between quaternions.
   *
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    const i = this._x, r = this._y, s = this._z, o = this._w;
    let a = o * e._w + i * e._x + r * e._y + s * e._z;
    if (a < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, a = -a) : this.copy(e), a >= 1)
      return this._w = o, this._x = i, this._y = r, this._z = s, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const f = 1 - t;
      return this._w = f * o + t * this._w, this._x = f * i + t * this._x, this._y = f * r + t * this._y, this._z = f * s + t * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), u = Math.atan2(c, a), h = Math.sin((1 - t) * u) / c, d = Math.sin(t * u) / c;
    return this._w = o * h + this._w * d, this._x = i * h + this._x * d, this._y = r * h + this._y * d, this._z = s * h + this._z * d, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between the given quaternions
   * and stores the result in this quaternion.
   *
   * @param {Quaternion} qa - The source quaternion.
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerpQuaternions(e, t, i) {
    return this.copy(e).slerp(t, i);
  }
  /**
   * Sets this quaternion to a uniformly random, normalized quaternion.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), i = Math.random(), r = Math.sqrt(1 - i), s = Math.sqrt(i);
    return this.set(
      r * Math.sin(e),
      r * Math.cos(e),
      s * Math.sin(t),
      s * Math.cos(t)
    );
  }
  /**
   * Returns `true` if this quaternion is equal with the given one.
   *
   * @param {Quaternion} quaternion - The quaternion to test for equality.
   * @return {boolean} Whether this quaternion is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  /**
   * Sets this quaternion's components from the given array.
   *
   * @param {Array<number>} array - An array holding the quaternion component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this quaternion to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The quaternion components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  /**
   * Sets the components of this quaternion from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
   * @param {number} index - The index into the attribute.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the
   * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
   *
   * @return {Array<number>} The serialized quaternion.
   */
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class D {
  /**
   * Constructs a new 3D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   */
  constructor(e = 0, t = 0, i = 0) {
    D.prototype.isVector3 = !0, this.x = e, this.y = t, this.z = i;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @return {Vector3} A reference to this vector.
   */
  set(e, t, i) {
    return i === void 0 && (i = this.z), this.x = e, this.y = t, this.z = i, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector3} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @param {number} value - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector3} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3} v - The vector to copy.
   * @return {Vector3} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector3} v - The vector to add.
   * @return {Vector3} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector3} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector3|Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector3} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector3} v - The vector to subtract.
   * @return {Vector3} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector3} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector3} v - The vector to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  /**
   * Multiplies the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  /**
   * Applies the given Euler rotation to this vector.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Vector3} A reference to this vector.
   */
  applyEuler(e) {
    return this.applyQuaternion(ac.setFromEuler(e));
  }
  /**
   * Applies a rotation specified by an axis and an angle to this vector.
   *
   * @param {Vector3} axis - A normalized vector representing the rotation axis.
   * @param {number} angle - The angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  applyAxisAngle(e, t) {
    return this.applyQuaternion(ac.setFromAxisAngle(e, t));
  }
  /**
   * Multiplies this vector with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, i = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * i + s[6] * r, this.y = s[1] * t + s[4] * i + s[7] * r, this.z = s[2] * t + s[5] * i + s[8] * r, this;
  }
  /**
   * Multiplies this vector by the given normal matrix and normalizes
   * the result.
   *
   * @param {Matrix3} m - The normal matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  /**
   * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
   * divides by perspective.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, i = this.y, r = this.z, s = e.elements, o = 1 / (s[3] * t + s[7] * i + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * i + s[8] * r + s[12]) * o, this.y = (s[1] * t + s[5] * i + s[9] * r + s[13]) * o, this.z = (s[2] * t + s[6] * i + s[10] * r + s[14]) * o, this;
  }
  /**
   * Applies the given Quaternion to this vector.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Vector3} A reference to this vector.
   */
  applyQuaternion(e) {
    const t = this.x, i = this.y, r = this.z, s = e.x, o = e.y, a = e.z, l = e.w, c = 2 * (o * r - a * i), u = 2 * (a * t - s * r), h = 2 * (s * i - o * t);
    return this.x = t + l * c + o * h - a * u, this.y = i + l * u + a * c - s * h, this.z = r + l * h + s * u - o * c, this;
  }
  /**
   * Projects this vector from world space into the camera's normalized
   * device coordinate (NDC) space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  /**
   * Unprojects this vector from the camera's normalized device coordinate (NDC)
   * space into world space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  /**
   * Transforms the direction of this vector by a matrix (the upper left 3 x 3
   * subset of the given 4x4 matrix and then normalizes the result.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Vector3} A reference to this vector.
   */
  transformDirection(e) {
    const t = this.x, i = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * i + s[8] * r, this.y = s[1] * t + s[5] * i + s[9] * r, this.z = s[2] * t + s[6] * i + s[10] * r, this.normalize();
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector3} v - The vector to divide.
   * @return {Vector3} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector3} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * If this vector's x, y or z value is greater than the given vector's x, y or z
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is less than the given vector's x, y or z
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is greater than the max vector's x, y or z
   * value, it is replaced by the corresponding value.
   * If this vector's x, y or z value is less than the min vector's x, y or z value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector3} min - The minimum x, y and z values.
   * @param {Vector3} max - The maximum x, y and z values in the desired range.
   * @return {Vector3} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = He(this.x, e.x, t.x), this.y = He(this.y, e.y, t.y), this.z = He(this.z, e.z, t.z), this;
  }
  /**
   * If this vector's x, y or z values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y or z values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = He(this.x, e, t), this.y = He(this.y, e, t), this.z = He(this.z, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(He(i, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector3} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
   *
   * @return {Vector3} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  // TODO lengthSquared?
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector3} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector3} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector3} v1 - The first vector.
   * @param {Vector3} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the cross product with.
   * @return {Vector3} The result of the cross product.
   */
  cross(e) {
    return this.crossVectors(this, e);
  }
  /**
   * Calculates the cross product of the given vectors and stores the result
   * in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  crossVectors(e, t) {
    const i = e.x, r = e.y, s = e.z, o = t.x, a = t.y, l = t.z;
    return this.x = r * l - s * a, this.y = s * o - i * l, this.z = i * a - r * o, this;
  }
  /**
   * Projects this vector onto the given one.
   *
   * @param {Vector3} v - The vector to project to.
   * @return {Vector3} A reference to this vector.
   */
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const i = e.dot(this) / t;
    return this.copy(e).multiplyScalar(i);
  }
  /**
   * Projects this vector onto a plane by subtracting this
   * vector projected onto the plane's normal from this vector.
   *
   * @param {Vector3} planeNormal - The plane normal.
   * @return {Vector3} A reference to this vector.
   */
  projectOnPlane(e) {
    return To.copy(this).projectOnVector(e), this.sub(To);
  }
  /**
   * Reflects this vector off a plane orthogonal to the given normal vector.
   *
   * @param {Vector3} normal - The (normalized) normal vector.
   * @return {Vector3} A reference to this vector.
   */
  reflect(e) {
    return this.sub(To.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector3} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const i = this.dot(e) / t;
    return Math.acos(He(i, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector3} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, i = this.y - e.y, r = this.z - e.z;
    return t * t + i * i + r * r;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {Spherical} s - The spherical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The phi angle in radians.
   * @param {number} theta - The theta angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  setFromSphericalCoords(e, t, i) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(i), this.y = Math.cos(t) * e, this.z = r * Math.cos(i), this;
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {Cylindrical} c - The cylindrical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} theta - The theta angle in radians.
   * @param {number} y - The y value.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindricalCoords(e, t, i) {
    return this.x = e * Math.sin(t), this.y = i, this.z = e * Math.cos(t), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  /**
   * Sets the vector components to the scale elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), i = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = i, this.z = r, this;
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  /**
   * Sets the vector components from the given Euler angles.
   *
   * @param {Euler} e - The Euler angles to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  /**
   * Sets the vector components from the RGB components of the
   * given color.
   *
   * @param {Color} c - The color to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector3} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
   * and z value to be `array[ offset + 2 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector3} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector3} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  /**
   * Sets this vector to a uniformly random point on a unit sphere.
   *
   * @return {Vector3} A reference to this vector.
   */
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, i = Math.sqrt(1 - t * t);
    return this.x = i * Math.cos(e), this.y = t, this.z = i * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const To = /* @__PURE__ */ new D(), ac = /* @__PURE__ */ new Ci();
class es {
  /**
   * Constructs a new bounding box.
   *
   * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
   * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
   */
  constructor(e = new D(1 / 0, 1 / 0, 1 / 0), t = new D(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  /**
   * Sets the lower and upper boundaries of this box.
   * Please note that this method only copies the values from the given objects.
   *
   * @param {Vector3} min - The lower boundary of the box.
   * @param {Vector3} max - The upper boundary of the box.
   * @return {Box3} A reference to this bounding box.
   */
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<number>} array - An array holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t += 3)
      this.expandByPoint(dn.fromArray(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, i = e.count; t < i; t++)
      this.expandByPoint(dn.fromBufferAttribute(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
   * @return {Box3} A reference to this bounding box.
   */
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  /**
   * Centers this box on the given center vector and sets this box's width, height and
   * depth to the given size values.
   *
   * @param {Vector3} center - The center of the box.
   * @param {Vector3} size - The x, y and z dimensions of the box.
   * @return {Box3} A reference to this bounding box.
   */
  setFromCenterAndSize(e, t) {
    const i = dn.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(i), this.max.copy(e).add(i), this;
  }
  /**
   * Computes the world-axis-aligned bounding box for the given 3D object
   * (including its children), accounting for the object's, and children's,
   * world transforms. The function may result in a larger box than strictly necessary.
   *
   * @param {Object3D} object - The 3D object to compute the bounding box for.
   * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
   * world-axis-aligned bounding box at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  /**
   * Returns a new box with copied values from this instance.
   *
   * @return {Box3} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given box to this instance.
   *
   * @param {Box3} box - The box to copy.
   * @return {Box3} A reference to this bounding box.
   */
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  /**
   * Makes this box empty which means in encloses a zero space in 3D.
   *
   * @return {Box3} A reference to this bounding box.
   */
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  /**
   * Returns true if this box includes zero points within its bounds.
   * Note that a box with equal lower and upper bounds still includes one
   * point, the one both bounds share.
   *
   * @return {boolean} Whether this box is empty or not.
   */
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  /**
   * Returns the center point of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The center point.
   */
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  /**
   * Returns the dimensions of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The size.
   */
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  /**
   * Expands the boundaries of this box to include the given point.
   *
   * @param {Vector3} point - The point that should be included by the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  /**
   * Expands this box equilaterally by the given vector. The width of this
   * box will be expanded by the x component of the vector in both
   * directions. The height of this box will be expanded by the y component of
   * the vector in both directions. The depth of this box will be
   * expanded by the z component of the vector in both directions.
   *
   * @param {Vector3} vector - The vector that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  /**
   * Expands each dimension of the box by the given scalar. If negative, the
   * dimensions of the box will be contracted.
   *
   * @param {number} scalar - The scalar value that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  /**
   * Expands the boundaries of this box to include the given 3D object and
   * its children, accounting for the object's, and children's, world
   * transforms. The function may result in a larger box than strictly
   * necessary (unless the precise parameter is set to true).
   *
   * @param {Object3D} object - The 3D object that should expand the bounding box.
   * @param {boolean} precise - If set to `true`, the method expands the bounding box
   * as little as necessary at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const i = e.geometry;
    if (i !== void 0) {
      const s = i.getAttribute("position");
      if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0)
        for (let o = 0, a = s.count; o < a; o++)
          e.isMesh === !0 ? e.getVertexPosition(o, dn) : dn.fromBufferAttribute(s, o), dn.applyMatrix4(e.matrixWorld), this.expandByPoint(dn);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), ls.copy(e.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), ls.copy(i.boundingBox)), ls.applyMatrix4(e.matrixWorld), this.union(ls);
    }
    const r = e.children;
    for (let s = 0, o = r.length; s < o; s++)
      this.expandByObject(r[s], t);
    return this;
  }
  /**
   * Returns `true` if the given point lies within or on the boundaries of this box.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the bounding box contains the given point or not.
   */
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  /**
   * Returns `true` if this bounding box includes the entirety of the given bounding box.
   * If this box and the given one are identical, this function also returns `true`.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box contains the given bounding box or not.
   */
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  /**
   * Returns a point as a proportion of this box's width, height and depth.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A point as a proportion of this box's width, height and depth.
   */
  getParameter(e, t) {
    return t.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  /**
   * Returns `true` if the given bounding box intersects with this bounding box.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with this bounding box.
   */
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  /**
   * Returns `true` if the given bounding sphere intersects with this bounding box.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
   */
  intersectsSphere(e) {
    return this.clampPoint(e.center, dn), dn.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  /**
   * Returns `true` if the given plane intersects with this bounding box.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether the given plane intersects with this bounding box.
   */
  intersectsPlane(e) {
    let t, i;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, i = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, i = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, i += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, i += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, i += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, i += e.normal.z * this.min.z), t <= -e.constant && i >= -e.constant;
  }
  /**
   * Returns `true` if the given triangle intersects with this bounding box.
   *
   * @param {Triangle} triangle - The triangle to test.
   * @return {boolean} Whether the given triangle intersects with this bounding box.
   */
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(yr), cs.subVectors(this.max, yr), Bi.subVectors(e.a, yr), zi.subVectors(e.b, yr), ki.subVectors(e.c, yr), Vn.subVectors(zi, Bi), Wn.subVectors(ki, zi), ui.subVectors(Bi, ki);
    let t = [
      0,
      -Vn.z,
      Vn.y,
      0,
      -Wn.z,
      Wn.y,
      0,
      -ui.z,
      ui.y,
      Vn.z,
      0,
      -Vn.x,
      Wn.z,
      0,
      -Wn.x,
      ui.z,
      0,
      -ui.x,
      -Vn.y,
      Vn.x,
      0,
      -Wn.y,
      Wn.x,
      0,
      -ui.y,
      ui.x,
      0
    ];
    return !bo(t, Bi, zi, ki, cs) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !bo(t, Bi, zi, ki, cs)) ? !1 : (us.crossVectors(Vn, Wn), t = [us.x, us.y, us.z], bo(t, Bi, zi, ki, cs));
  }
  /**
   * Clamps the given point within the bounds of this box.
   *
   * @param {Vector3} point - The point to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  /**
   * Returns the euclidean distance from any edge of this box to the specified point. If
   * the given point lies inside of this box, the distance will be `0`.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The euclidean distance.
   */
  distanceToPoint(e) {
    return this.clampPoint(e, dn).distanceTo(e);
  }
  /**
   * Returns a bounding sphere that encloses this bounding box.
   *
   * @param {Sphere} target - The target sphere that is used to store the method's result.
   * @return {Sphere} The bounding sphere that encloses this bounding box.
   */
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(dn).length() * 0.5), e;
  }
  /**
   * Computes the intersection of this bounding box and the given one, setting the upper
   * bound of this box to the lesser of the two boxes' upper bounds and the
   * lower bound of this box to the greater of the two boxes' lower bounds. If
   * there's no overlap, makes this box empty.
   *
   * @param {Box3} box - The bounding box to intersect with.
   * @return {Box3} A reference to this bounding box.
   */
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  /**
   * Computes the union of this box and another and the given one, setting the upper
   * bound of this box to the greater of the two boxes' upper bounds and the
   * lower bound of this box to the lesser of the two boxes' lower bounds.
   *
   * @param {Box3} box - The bounding box that will be unioned with this instance.
   * @return {Box3} A reference to this bounding box.
   */
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  /**
   * Transforms this bounding box by the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Box3} A reference to this bounding box.
   */
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Rn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Rn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Rn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Rn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Rn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Rn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Rn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Rn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Rn), this);
  }
  /**
   * Adds the given offset to both the upper and lower bounds of this bounding box,
   * effectively moving it in 3D space.
   *
   * @param {Vector3} offset - The offset that should be used to translate the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  /**
   * Returns `true` if this bounding box is equal with the given one.
   *
   * @param {Box3} box - The box to test for equality.
   * @return {boolean} Whether this bounding box is equal with the given one.
   */
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
}
const Rn = [
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D()
], dn = /* @__PURE__ */ new D(), ls = /* @__PURE__ */ new es(), Bi = /* @__PURE__ */ new D(), zi = /* @__PURE__ */ new D(), ki = /* @__PURE__ */ new D(), Vn = /* @__PURE__ */ new D(), Wn = /* @__PURE__ */ new D(), ui = /* @__PURE__ */ new D(), yr = /* @__PURE__ */ new D(), cs = /* @__PURE__ */ new D(), us = /* @__PURE__ */ new D(), hi = /* @__PURE__ */ new D();
function bo(n, e, t, i, r) {
  for (let s = 0, o = n.length - 3; s <= o; s += 3) {
    hi.fromArray(n, s);
    const a = r.x * Math.abs(hi.x) + r.y * Math.abs(hi.y) + r.z * Math.abs(hi.z), l = e.dot(hi), c = t.dot(hi), u = i.dot(hi);
    if (Math.max(-Math.max(l, c, u), Math.min(l, c, u)) > a)
      return !1;
  }
  return !0;
}
const dm = /* @__PURE__ */ new es(), Mr = /* @__PURE__ */ new D(), Ao = /* @__PURE__ */ new D();
class lo {
  /**
   * Constructs a new sphere.
   *
   * @param {Vector3} [center=(0,0,0)] - The center of the sphere
   * @param {number} [radius=-1] - The radius of the sphere.
   */
  constructor(e = new D(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  /**
   * Sets the sphere's components by copying the given values.
   *
   * @param {Vector3} center - The center.
   * @param {number} radius - The radius.
   * @return {Sphere} A reference to this sphere.
   */
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  /**
   * Computes the minimum bounding sphere for list of points.
   * If the optional center point is given, it is used as the sphere's
   * center. Otherwise, the center of the axis-aligned bounding box
   * encompassing the points is calculated.
   *
   * @param {Array<Vector3>} points - A list of points in 3D space.
   * @param {Vector3} [optionalCenter] - The center of the sphere.
   * @return {Sphere} A reference to this sphere.
   */
  setFromPoints(e, t) {
    const i = this.center;
    t !== void 0 ? i.copy(t) : dm.setFromPoints(e).getCenter(i);
    let r = 0;
    for (let s = 0, o = e.length; s < o; s++)
      r = Math.max(r, i.distanceToSquared(e[s]));
    return this.radius = Math.sqrt(r), this;
  }
  /**
   * Copies the values of the given sphere to this instance.
   *
   * @param {Sphere} sphere - The sphere to copy.
   * @return {Sphere} A reference to this sphere.
   */
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  /**
   * Returns `true` if the sphere is empty (the radius set to a negative number).
   *
   * Spheres with a radius of `0` contain only their center point and are not
   * considered to be empty.
   *
   * @return {boolean} Whether this sphere is empty or not.
   */
  isEmpty() {
    return this.radius < 0;
  }
  /**
   * Makes this sphere empty which means in encloses a zero space in 3D.
   *
   * @return {Sphere} A reference to this sphere.
   */
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  /**
   * Returns `true` if this sphere contains the given point inclusive of
   * the surface of the sphere.
   *
   * @param {Vector3} point - The point to check.
   * @return {boolean} Whether this sphere contains the given point or not.
   */
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  /**
   * Returns the closest distance from the boundary of the sphere to the
   * given point. If the sphere contains the point, the distance will
   * be negative.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The distance to the point.
   */
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  /**
   * Returns `true` if this sphere intersects with the given one.
   *
   * @param {Sphere} sphere - The sphere to test.
   * @return {boolean} Whether this sphere intersects with the given one or not.
   */
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  /**
   * Returns `true` if this sphere intersects with the given box.
   *
   * @param {Box3} box - The box to test.
   * @return {boolean} Whether this sphere intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  /**
   * Returns `true` if this sphere intersects with the given plane.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether this sphere intersects with the given plane or not.
   */
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  /**
   * Clamps a point within the sphere. If the point is outside the sphere, it
   * will clamp it to the closest point on the edge of the sphere. Points
   * already inside the sphere will not be affected.
   *
   * @param {Vector3} point - The plane to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    const i = this.center.distanceToSquared(e);
    return t.copy(e), i > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  /**
   * Returns a bounding box that encloses this sphere.
   *
   * @param {Box3} target - The target box that is used to store the method's result.
   * @return {Box3} The bounding box that encloses this sphere.
   */
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  /**
   * Transforms this sphere with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Sphere} A reference to this sphere.
   */
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  /**
   * Translates the sphere's center by the given offset.
   *
   * @param {Vector3} offset - The offset.
   * @return {Sphere} A reference to this sphere.
   */
  translate(e) {
    return this.center.add(e), this;
  }
  /**
   * Expands the boundaries of this sphere to include the given point.
   *
   * @param {Vector3} point - The point to include.
   * @return {Sphere} A reference to this sphere.
   */
  expandByPoint(e) {
    if (this.isEmpty())
      return this.center.copy(e), this.radius = 0, this;
    Mr.subVectors(e, this.center);
    const t = Mr.lengthSq();
    if (t > this.radius * this.radius) {
      const i = Math.sqrt(t), r = (i - this.radius) * 0.5;
      this.center.addScaledVector(Mr, r / i), this.radius += r;
    }
    return this;
  }
  /**
   * Expands this sphere to enclose both the original sphere and the given sphere.
   *
   * @param {Sphere} sphere - The sphere to include.
   * @return {Sphere} A reference to this sphere.
   */
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Ao.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Mr.copy(e.center).add(Ao)), this.expandByPoint(Mr.copy(e.center).sub(Ao))), this);
  }
  /**
   * Returns `true` if this sphere is equal with the given one.
   *
   * @param {Sphere} sphere - The sphere to test for equality.
   * @return {boolean} Whether this bounding sphere is equal with the given one.
   */
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  /**
   * Returns a new sphere with copied values from this instance.
   *
   * @return {Sphere} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
const Cn = /* @__PURE__ */ new D(), wo = /* @__PURE__ */ new D(), hs = /* @__PURE__ */ new D(), Xn = /* @__PURE__ */ new D(), Ro = /* @__PURE__ */ new D(), ds = /* @__PURE__ */ new D(), Co = /* @__PURE__ */ new D();
class Ml {
  /**
   * Constructs a new ray.
   *
   * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
   * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
   */
  constructor(e = new D(), t = new D(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  /**
   * Sets the ray's components by copying the given values.
   *
   * @param {Vector3} origin - The origin.
   * @param {Vector3} direction - The direction.
   * @return {Ray} A reference to this ray.
   */
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  /**
   * Copies the values of the given ray to this instance.
   *
   * @param {Ray} ray - The ray to copy.
   * @return {Ray} A reference to this ray.
   */
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  /**
   * Returns a vector that is located at a given distance along this ray.
   *
   * @param {number} t - The distance along the ray to retrieve a position for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A position on the ray.
   */
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  /**
   * Adjusts the direction of the ray to point at the given vector in world space.
   *
   * @param {Vector3} v - The target position.
   * @return {Ray} A reference to this ray.
   */
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  /**
   * Shift the origin of this ray along its direction by the given distance.
   *
   * @param {number} t - The distance along the ray to interpolate.
   * @return {Ray} A reference to this ray.
   */
  recast(e) {
    return this.origin.copy(this.at(e, Cn)), this;
  }
  /**
   * Returns the point along this ray that is closest to the given point.
   *
   * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on this ray.
   */
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const i = t.dot(this.direction);
    return i < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, i);
  }
  /**
   * Returns the distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The distance.
   */
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  /**
   * Returns the squared distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The squared distance.
   */
  distanceSqToPoint(e) {
    const t = Cn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Cn.copy(this.origin).addScaledVector(this.direction, t), Cn.distanceToSquared(e));
  }
  /**
   * Returns the squared distance between this ray and the given line segment.
   *
   * @param {Vector3} v0 - The start point of the line segment.
   * @param {Vector3} v1 - The end point of the line segment.
   * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
   * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
   * @return {number} The squared distance.
   */
  distanceSqToSegment(e, t, i, r) {
    wo.copy(e).add(t).multiplyScalar(0.5), hs.copy(t).sub(e).normalize(), Xn.copy(this.origin).sub(wo);
    const s = e.distanceTo(t) * 0.5, o = -this.direction.dot(hs), a = Xn.dot(this.direction), l = -Xn.dot(hs), c = Xn.lengthSq(), u = Math.abs(1 - o * o);
    let h, d, f, g;
    if (u > 0)
      if (h = o * l - a, d = o * a - l, g = s * u, h >= 0)
        if (d >= -g)
          if (d <= g) {
            const v = 1 / u;
            h *= v, d *= v, f = h * (h + o * d + 2 * a) + d * (o * h + d + 2 * l) + c;
          } else
            d = s, h = Math.max(0, -(o * d + a)), f = -h * h + d * (d + 2 * l) + c;
        else
          d = -s, h = Math.max(0, -(o * d + a)), f = -h * h + d * (d + 2 * l) + c;
      else
        d <= -g ? (h = Math.max(0, -(-o * s + a)), d = h > 0 ? -s : Math.min(Math.max(-s, -l), s), f = -h * h + d * (d + 2 * l) + c) : d <= g ? (h = 0, d = Math.min(Math.max(-s, -l), s), f = d * (d + 2 * l) + c) : (h = Math.max(0, -(o * s + a)), d = h > 0 ? s : Math.min(Math.max(-s, -l), s), f = -h * h + d * (d + 2 * l) + c);
    else
      d = o > 0 ? -s : s, h = Math.max(0, -(o * d + a)), f = -h * h + d * (d + 2 * l) + c;
    return i && i.copy(this.origin).addScaledVector(this.direction, h), r && r.copy(wo).addScaledVector(hs, d), f;
  }
  /**
   * Intersects this ray with the given sphere, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectSphere(e, t) {
    Cn.subVectors(e.center, this.origin);
    const i = Cn.dot(this.direction), r = Cn.dot(Cn) - i * i, s = e.radius * e.radius;
    if (r > s) return null;
    const o = Math.sqrt(s - r), a = i - o, l = i + o;
    return l < 0 ? null : a < 0 ? this.at(l, t) : this.at(a, t);
  }
  /**
   * Returns `true` if this ray intersects with the given sphere.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @return {boolean} Whether this ray intersects with the given sphere or not.
   */
  intersectsSphere(e) {
    return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  /**
   * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
   * does not intersect with the plane.
   *
   * @param {Plane} plane - The plane to compute the distance to.
   * @return {?number} Whether this ray intersects with the given sphere or not.
   */
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const i = -(this.origin.dot(e.normal) + e.constant) / t;
    return i >= 0 ? i : null;
  }
  /**
   * Intersects this ray with the given plane, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Plane} plane - The plane to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectPlane(e, t) {
    const i = this.distanceToPlane(e);
    return i === null ? null : this.at(i, t);
  }
  /**
   * Returns `true` if this ray intersects with the given plane.
   *
   * @param {Plane} plane - The plane to intersect.
   * @return {boolean} Whether this ray intersects with the given plane or not.
   */
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  /**
   * Intersects this ray with the given bounding box, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Box3} box - The box to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectBox(e, t) {
    let i, r, s, o, a, l;
    const c = 1 / this.direction.x, u = 1 / this.direction.y, h = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (i = (e.min.x - d.x) * c, r = (e.max.x - d.x) * c) : (i = (e.max.x - d.x) * c, r = (e.min.x - d.x) * c), u >= 0 ? (s = (e.min.y - d.y) * u, o = (e.max.y - d.y) * u) : (s = (e.max.y - d.y) * u, o = (e.min.y - d.y) * u), i > o || s > r || ((s > i || isNaN(i)) && (i = s), (o < r || isNaN(r)) && (r = o), h >= 0 ? (a = (e.min.z - d.z) * h, l = (e.max.z - d.z) * h) : (a = (e.max.z - d.z) * h, l = (e.min.z - d.z) * h), i > l || a > r) || ((a > i || i !== i) && (i = a), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(i >= 0 ? i : r, t);
  }
  /**
   * Returns `true` if this ray intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this ray intersects with the given box or not.
   */
  intersectsBox(e) {
    return this.intersectBox(e, Cn) !== null;
  }
  /**
   * Intersects this ray with the given triangle, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Vector3} a - The first vertex of the triangle.
   * @param {Vector3} b - The second vertex of the triangle.
   * @param {Vector3} c - The third vertex of the triangle.
   * @param {boolean} backfaceCulling - Whether to use backface culling or not.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectTriangle(e, t, i, r, s) {
    Ro.subVectors(t, e), ds.subVectors(i, e), Co.crossVectors(Ro, ds);
    let o = this.direction.dot(Co), a;
    if (o > 0) {
      if (r) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    Xn.subVectors(this.origin, e);
    const l = a * this.direction.dot(ds.crossVectors(Xn, ds));
    if (l < 0)
      return null;
    const c = a * this.direction.dot(Ro.cross(Xn));
    if (c < 0 || l + c > o)
      return null;
    const u = -a * Xn.dot(Co);
    return u < 0 ? null : this.at(u / o, s);
  }
  /**
   * Transforms this ray with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix4 - The transformation matrix.
   * @return {Ray} A reference to this ray.
   */
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  /**
   * Returns `true` if this ray is equal with the given one.
   *
   * @param {Ray} ray - The ray to test for equality.
   * @return {boolean} Whether this ray is equal with the given one.
   */
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  /**
   * Returns a new ray with copied values from this instance.
   *
   * @return {Ray} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class at {
  /**
   * Constructs a new 4x4 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   */
  constructor(e, t, i, r, s, o, a, l, c, u, h, d, f, g, v, m) {
    at.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, i, r, s, o, a, l, c, u, h, d, f, g, v, m);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   * @return {Matrix4} A reference to this matrix.
   */
  set(e, t, i, r, s, o, a, l, c, u, h, d, f, g, v, m) {
    const p = this.elements;
    return p[0] = e, p[4] = t, p[8] = i, p[12] = r, p[1] = s, p[5] = o, p[9] = a, p[13] = l, p[2] = c, p[6] = u, p[10] = h, p[14] = d, p[3] = f, p[7] = g, p[11] = v, p[15] = m, this;
  }
  /**
   * Sets this matrix to the 4x4 identity matrix.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix4} A clone of this instance.
   */
  clone() {
    return new at().fromArray(this.elements);
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix4} m - The matrix to copy.
   * @return {Matrix4} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], t[9] = i[9], t[10] = i[10], t[11] = i[11], t[12] = i[12], t[13] = i[13], t[14] = i[14], t[15] = i[15], this;
  }
  /**
   * Copies the translation component of the given matrix
   * into this matrix's translation component.
   *
   * @param {Matrix4} m - The matrix to copy the translation component.
   * @return {Matrix4} A reference to this matrix.
   */
  copyPosition(e) {
    const t = this.elements, i = e.elements;
    return t[12] = i[12], t[13] = i[13], t[14] = i[14], this;
  }
  /**
   * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[3],
      t[6],
      0,
      t[1],
      t[4],
      t[7],
      0,
      t[2],
      t[5],
      t[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  extractBasis(e, t, i) {
    return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this;
  }
  /**
   * Sets the given basis vectors to this matrix.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeBasis(e, t, i) {
    return this.set(
      e.x,
      t.x,
      i.x,
      0,
      e.y,
      t.y,
      i.y,
      0,
      e.z,
      t.z,
      i.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the rotation component of the given matrix
   * into this matrix's rotation component.
   *
   * Note: This method does not support reflection matrices.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  extractRotation(e) {
    const t = this.elements, i = e.elements, r = 1 / Hi.setFromMatrixColumn(e, 0).length(), s = 1 / Hi.setFromMatrixColumn(e, 1).length(), o = 1 / Hi.setFromMatrixColumn(e, 2).length();
    return t[0] = i[0] * r, t[1] = i[1] * r, t[2] = i[2] * r, t[3] = 0, t[4] = i[4] * s, t[5] = i[5] * s, t[6] = i[6] * s, t[7] = 0, t[8] = i[8] * o, t[9] = i[9] * o, t[10] = i[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
   * the rotation specified by the given Euler angles. The rest of
   * the matrix is set to the identity. Depending on the {@link Euler#order},
   * there are six possible outcomes. See [this page]{@link https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix}
   * for a complete list.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromEuler(e) {
    const t = this.elements, i = e.x, r = e.y, s = e.z, o = Math.cos(i), a = Math.sin(i), l = Math.cos(r), c = Math.sin(r), u = Math.cos(s), h = Math.sin(s);
    if (e.order === "XYZ") {
      const d = o * u, f = o * h, g = a * u, v = a * h;
      t[0] = l * u, t[4] = -l * h, t[8] = c, t[1] = f + g * c, t[5] = d - v * c, t[9] = -a * l, t[2] = v - d * c, t[6] = g + f * c, t[10] = o * l;
    } else if (e.order === "YXZ") {
      const d = l * u, f = l * h, g = c * u, v = c * h;
      t[0] = d + v * a, t[4] = g * a - f, t[8] = o * c, t[1] = o * h, t[5] = o * u, t[9] = -a, t[2] = f * a - g, t[6] = v + d * a, t[10] = o * l;
    } else if (e.order === "ZXY") {
      const d = l * u, f = l * h, g = c * u, v = c * h;
      t[0] = d - v * a, t[4] = -o * h, t[8] = g + f * a, t[1] = f + g * a, t[5] = o * u, t[9] = v - d * a, t[2] = -o * c, t[6] = a, t[10] = o * l;
    } else if (e.order === "ZYX") {
      const d = o * u, f = o * h, g = a * u, v = a * h;
      t[0] = l * u, t[4] = g * c - f, t[8] = d * c + v, t[1] = l * h, t[5] = v * c + d, t[9] = f * c - g, t[2] = -c, t[6] = a * l, t[10] = o * l;
    } else if (e.order === "YZX") {
      const d = o * l, f = o * c, g = a * l, v = a * c;
      t[0] = l * u, t[4] = v - d * h, t[8] = g * h + f, t[1] = h, t[5] = o * u, t[9] = -a * u, t[2] = -c * u, t[6] = f * h + g, t[10] = d - v * h;
    } else if (e.order === "XZY") {
      const d = o * l, f = o * c, g = a * l, v = a * c;
      t[0] = l * u, t[4] = -h, t[8] = c * u, t[1] = d * h + v, t[5] = o * u, t[9] = f * h - g, t[2] = g * h - f, t[6] = a * u, t[10] = v * h + d;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component of this matrix to the rotation specified by
   * the given Quaternion as outlined [here]{@link https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion}
   * The rest of the matrix is set to the identity.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromQuaternion(e) {
    return this.compose(fm, e, pm);
  }
  /**
   * Sets the rotation component of the transformation matrix, looking from `eye` towards
   * `target`, and oriented by the up-direction.
   *
   * @param {Vector3} eye - The eye vector.
   * @param {Vector3} target - The target vector.
   * @param {Vector3} up - The up vector.
   * @return {Matrix4} A reference to this matrix.
   */
  lookAt(e, t, i) {
    const r = this.elements;
    return $t.subVectors(e, t), $t.lengthSq() === 0 && ($t.z = 1), $t.normalize(), qn.crossVectors(i, $t), qn.lengthSq() === 0 && (Math.abs(i.z) === 1 ? $t.x += 1e-4 : $t.z += 1e-4, $t.normalize(), qn.crossVectors(i, $t)), qn.normalize(), fs.crossVectors($t, qn), r[0] = qn.x, r[4] = fs.x, r[8] = $t.x, r[1] = qn.y, r[5] = fs.y, r[9] = $t.y, r[2] = qn.z, r[6] = fs.z, r[10] = $t.z, this;
  }
  /**
   * Post-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 4x4 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix4} a - The first matrix.
   * @param {Matrix4} b - The second matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const i = e.elements, r = t.elements, s = this.elements, o = i[0], a = i[4], l = i[8], c = i[12], u = i[1], h = i[5], d = i[9], f = i[13], g = i[2], v = i[6], m = i[10], p = i[14], A = i[3], E = i[7], S = i[11], O = i[15], L = r[0], w = r[4], U = r[8], b = r[12], y = r[1], x = r[5], C = r[9], P = r[13], N = r[2], G = r[6], F = r[10], q = r[14], H = r[3], ne = r[7], ee = r[11], he = r[15];
    return s[0] = o * L + a * y + l * N + c * H, s[4] = o * w + a * x + l * G + c * ne, s[8] = o * U + a * C + l * F + c * ee, s[12] = o * b + a * P + l * q + c * he, s[1] = u * L + h * y + d * N + f * H, s[5] = u * w + h * x + d * G + f * ne, s[9] = u * U + h * C + d * F + f * ee, s[13] = u * b + h * P + d * q + f * he, s[2] = g * L + v * y + m * N + p * H, s[6] = g * w + v * x + m * G + p * ne, s[10] = g * U + v * C + m * F + p * ee, s[14] = g * b + v * P + m * q + p * he, s[3] = A * L + E * y + S * N + O * H, s[7] = A * w + E * x + S * G + O * ne, s[11] = A * U + E * C + S * F + O * ee, s[15] = A * b + E * P + S * q + O * he, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * Based on the method outlined [here]{@link http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html}.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], i = e[4], r = e[8], s = e[12], o = e[1], a = e[5], l = e[9], c = e[13], u = e[2], h = e[6], d = e[10], f = e[14], g = e[3], v = e[7], m = e[11], p = e[15];
    return g * (+s * l * h - r * c * h - s * a * d + i * c * d + r * a * f - i * l * f) + v * (+t * l * f - t * c * d + s * o * d - r * o * f + r * c * u - s * l * u) + m * (+t * c * h - t * a * f - s * o * h + i * o * f + s * a * u - i * c * u) + p * (-r * a * u - t * l * h + t * a * d + r * o * h - i * o * d + i * l * u);
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  /**
   * Sets the position component for this matrix from the given vector,
   * without affecting the rest of the matrix.
   *
   * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
   * @param {number} y - The y component of the vector.
   * @param {number} z - The z component of the vector.
   * @return {Matrix4} A reference to this matrix.
   */
  setPosition(e, t, i) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = i), this;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], i = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], h = e[9], d = e[10], f = e[11], g = e[12], v = e[13], m = e[14], p = e[15], A = h * m * c - v * d * c + v * l * f - a * m * f - h * l * p + a * d * p, E = g * d * c - u * m * c - g * l * f + o * m * f + u * l * p - o * d * p, S = u * v * c - g * h * c + g * a * f - o * v * f - u * a * p + o * h * p, O = g * h * l - u * v * l - g * a * d + o * v * d + u * a * m - o * h * m, L = t * A + i * E + r * S + s * O;
    if (L === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const w = 1 / L;
    return e[0] = A * w, e[1] = (v * d * s - h * m * s - v * r * f + i * m * f + h * r * p - i * d * p) * w, e[2] = (a * m * s - v * l * s + v * r * c - i * m * c - a * r * p + i * l * p) * w, e[3] = (h * l * s - a * d * s - h * r * c + i * d * c + a * r * f - i * l * f) * w, e[4] = E * w, e[5] = (u * m * s - g * d * s + g * r * f - t * m * f - u * r * p + t * d * p) * w, e[6] = (g * l * s - o * m * s - g * r * c + t * m * c + o * r * p - t * l * p) * w, e[7] = (o * d * s - u * l * s + u * r * c - t * d * c - o * r * f + t * l * f) * w, e[8] = S * w, e[9] = (g * h * s - u * v * s - g * i * f + t * v * f + u * i * p - t * h * p) * w, e[10] = (o * v * s - g * a * s + g * i * c - t * v * c - o * i * p + t * a * p) * w, e[11] = (u * a * s - o * h * s - u * i * c + t * h * c + o * i * f - t * a * f) * w, e[12] = O * w, e[13] = (u * v * r - g * h * r + g * i * d - t * v * d - u * i * m + t * h * m) * w, e[14] = (g * a * r - o * v * r - g * i * l + t * v * l + o * i * m - t * a * m) * w, e[15] = (o * h * r - u * a * r + u * i * l - t * h * l - o * i * d + t * a * d) * w, this;
  }
  /**
   * Multiplies the columns of this matrix by the given vector.
   *
   * @param {Vector3} v - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  scale(e) {
    const t = this.elements, i = e.x, r = e.y, s = e.z;
    return t[0] *= i, t[4] *= r, t[8] *= s, t[1] *= i, t[5] *= r, t[9] *= s, t[2] *= i, t[6] *= r, t[10] *= s, t[3] *= i, t[7] *= r, t[11] *= s, this;
  }
  /**
   * Gets the maximum scale value of the three axes.
   *
   * @return {number} The maximum scale.
   */
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], i = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, i, r));
  }
  /**
   * Sets this matrix as a translation transform from the given vector.
   *
   * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @param {number} z - The amount to translate in the z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeTranslation(e, t, i) {
    return e.isVector3 ? this.set(
      1,
      0,
      0,
      e.x,
      0,
      1,
      0,
      e.y,
      0,
      0,
      1,
      e.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      e,
      0,
      1,
      0,
      t,
      0,
      0,
      1,
      i,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the X axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationX(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      t,
      -i,
      0,
      0,
      i,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Y axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationY(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(
      t,
      0,
      i,
      0,
      0,
      1,
      0,
      0,
      -i,
      0,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Z axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationZ(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(
      t,
      -i,
      0,
      0,
      i,
      t,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the given axis by
   * the given angle.
   *
   * This is a somewhat controversial but mathematically sound alternative to
   * rotating via Quaternions. See the discussion [here]{@link https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199}.
   *
   * @param {Vector3} axis - The normalized rotation axis.
   * @param {number} angle - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationAxis(e, t) {
    const i = Math.cos(t), r = Math.sin(t), s = 1 - i, o = e.x, a = e.y, l = e.z, c = s * o, u = s * a;
    return this.set(
      c * o + i,
      c * a - r * l,
      c * l + r * a,
      0,
      c * a + r * l,
      u * a + i,
      u * l - r * o,
      0,
      c * l - r * a,
      u * l + r * o,
      s * l * l + i,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a scale transformation.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @param {number} z - The amount to scale in the Z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeScale(e, t, i) {
    return this.set(
      e,
      0,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      0,
      i,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a shear transformation.
   *
   * @param {number} xy - The amount to shear X by Y.
   * @param {number} xz - The amount to shear X by Z.
   * @param {number} yx - The amount to shear Y by X.
   * @param {number} yz - The amount to shear Y by Z.
   * @param {number} zx - The amount to shear Z by X.
   * @param {number} zy - The amount to shear Z by Y.
   * @return {Matrix4} A reference to this matrix.
   */
  makeShear(e, t, i, r, s, o) {
    return this.set(
      1,
      i,
      s,
      0,
      e,
      1,
      o,
      0,
      t,
      r,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix to the transformation composed of the given position,
   * rotation (Quaternion) and scale.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  compose(e, t, i) {
    const r = this.elements, s = t._x, o = t._y, a = t._z, l = t._w, c = s + s, u = o + o, h = a + a, d = s * c, f = s * u, g = s * h, v = o * u, m = o * h, p = a * h, A = l * c, E = l * u, S = l * h, O = i.x, L = i.y, w = i.z;
    return r[0] = (1 - (v + p)) * O, r[1] = (f + S) * O, r[2] = (g - E) * O, r[3] = 0, r[4] = (f - S) * L, r[5] = (1 - (d + p)) * L, r[6] = (m + A) * L, r[7] = 0, r[8] = (g + E) * w, r[9] = (m - A) * w, r[10] = (1 - (d + v)) * w, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  /**
   * Decomposes this matrix into its position, rotation and scale components
   * and provides the result in the given objects.
   *
   * Note: Not all matrices are decomposable in this way. For example, if an
   * object has a non-uniformly scaled parent, then the object's world matrix
   * may not be decomposable, and this method may not be appropriate.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  decompose(e, t, i) {
    const r = this.elements;
    let s = Hi.set(r[0], r[1], r[2]).length();
    const o = Hi.set(r[4], r[5], r[6]).length(), a = Hi.set(r[8], r[9], r[10]).length();
    this.determinant() < 0 && (s = -s), e.x = r[12], e.y = r[13], e.z = r[14], fn.copy(this);
    const c = 1 / s, u = 1 / o, h = 1 / a;
    return fn.elements[0] *= c, fn.elements[1] *= c, fn.elements[2] *= c, fn.elements[4] *= u, fn.elements[5] *= u, fn.elements[6] *= u, fn.elements[8] *= h, fn.elements[9] *= h, fn.elements[10] *= h, t.setFromRotationMatrix(fn), i.x = s, i.y = o, i.z = a, this;
  }
  /**
  	 * Creates a perspective projection matrix. This is used internally by
  	 * {@link PerspectiveCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makePerspective(e, t, i, r, s, o, a = On) {
    const l = this.elements, c = 2 * s / (t - e), u = 2 * s / (i - r), h = (t + e) / (t - e), d = (i + r) / (i - r);
    let f, g;
    if (a === On)
      f = -(o + s) / (o - s), g = -2 * o * s / (o - s);
    else if (a === $s)
      f = -o / (o - s), g = -o * s / (o - s);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = c, l[4] = 0, l[8] = h, l[12] = 0, l[1] = 0, l[5] = u, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  /**
  	 * Creates a orthographic projection matrix. This is used internally by
  	 * {@link OrthographicCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makeOrthographic(e, t, i, r, s, o, a = On) {
    const l = this.elements, c = 1 / (t - e), u = 1 / (i - r), h = 1 / (o - s), d = (t + e) * c, f = (i + r) * u;
    let g, v;
    if (a === On)
      g = (o + s) * h, v = -2 * h;
    else if (a === $s)
      g = s * h, v = -1 * h;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * u, l[9] = 0, l[13] = -f, l[2] = 0, l[6] = 0, l[10] = v, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix4} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, i = e.elements;
    for (let r = 0; r < 16; r++)
      if (t[r] !== i[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix4} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let i = 0; i < 16; i++)
      this.elements[i] = e[i + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e[t + 9] = i[9], e[t + 10] = i[10], e[t + 11] = i[11], e[t + 12] = i[12], e[t + 13] = i[13], e[t + 14] = i[14], e[t + 15] = i[15], e;
  }
}
const Hi = /* @__PURE__ */ new D(), fn = /* @__PURE__ */ new at(), fm = /* @__PURE__ */ new D(0, 0, 0), pm = /* @__PURE__ */ new D(1, 1, 1), qn = /* @__PURE__ */ new D(), fs = /* @__PURE__ */ new D(), $t = /* @__PURE__ */ new D(), lc = /* @__PURE__ */ new at(), cc = /* @__PURE__ */ new Ci();
class Gn {
  /**
   * Constructs a new euler instance.
   *
   * @param {number} [x=0] - The angle of the x axis in radians.
   * @param {number} [y=0] - The angle of the y axis in radians.
   * @param {number} [z=0] - The angle of the z axis in radians.
   * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
   */
  constructor(e = 0, t = 0, i = 0, r = Gn.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = i, this._order = r;
  }
  /**
   * The angle of the x axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The angle of the y axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The angle of the z axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * A string representing the order that the rotations are applied.
   *
   * @type {string}
   * @default 'XYZ'
   */
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  /**
   * Sets the Euler components.
   *
   * @param {number} x - The angle of the x axis in radians.
   * @param {number} y - The angle of the y axis in radians.
   * @param {number} z - The angle of the z axis in radians.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  set(e, t, i, r = this._order) {
    return this._x = e, this._y = t, this._z = i, this._order = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new Euler instance with copied values from this instance.
   *
   * @return {Euler} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  /**
   * Copies the values of the given Euler instance to this instance.
   *
   * @param {Euler} euler - The Euler instance to copy.
   * @return {Euler} A reference to this Euler instance.
   */
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a pure rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromRotationMatrix(e, t = this._order, i = !0) {
    const r = e.elements, s = r[0], o = r[4], a = r[8], l = r[1], c = r[5], u = r[9], h = r[2], d = r[6], f = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(He(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-u, f), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-He(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(a, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-h, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(He(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-h, f), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-He(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(He(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-u, c), this._y = Math.atan2(-h, s)) : (this._x = 0, this._y = Math.atan2(a, f));
        break;
      case "XZY":
        this._z = Math.asin(-He(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(a, s)) : (this._x = Math.atan2(-u, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, i === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a normalized quaternion.
   *
   * @param {Quaternion} q - A normalized Quaternion.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromQuaternion(e, t, i) {
    return lc.makeRotationFromQuaternion(e), this.setFromRotationMatrix(lc, t, i);
  }
  /**
   * Sets the angles of this Euler instance from the given vector.
   *
   * @param {Vector3} v - The vector.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  /**
   * Resets the euler angle with a new order by creating a quaternion from this
   * euler angle and then setting this euler angle with the quaternion and the
   * new order.
   *
   * Warning: This discards revolution information.
   *
   * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  reorder(e) {
    return cc.setFromEuler(this), this.setFromQuaternion(cc, e);
  }
  /**
   * Returns `true` if this Euler instance is equal with the given one.
   *
   * @param {Euler} euler - The Euler instance to test for equality.
   * @return {boolean} Whether this Euler instance is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  /**
   * Sets this Euler instance's components to values from the given array. The first three
   * entries of the array are assign to the x,y and z components. An optional fourth entry
   * defines the Euler order.
   *
   * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
   * @return {Euler} A reference to this Euler instance.
   */
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this Euler instance to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number,number,number,string>} The Euler components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
Gn.DEFAULT_ORDER = "XYZ";
class xh {
  /**
   * Constructs a new layers instance, with membership
   * initially set to layer `0`.
   */
  constructor() {
    this.mask = 1;
  }
  /**
   * Sets membership to the given layer, and remove membership all other layers.
   *
   * @param {number} layer - The layer to set.
   */
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  /**
   * Adds membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  /**
   * Adds membership to all layers.
   */
  enableAll() {
    this.mask = -1;
  }
  /**
   * Toggles the membership of the given layer.
   *
   * @param {number} layer - The layer to toggle.
   */
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  /**
   * Removes membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  /**
   * Removes the membership from all layers.
   */
  disableAll() {
    this.mask = 0;
  }
  /**
   * Returns `true` if this and the given layers object have at least one
   * layer in common.
   *
   * @param {Layers} layers - The layers to test.
   * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
   */
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  /**
   * Returns `true` if the given layer is enabled.
   *
   * @param {number} layer - The layer to test.
   * @return {boolean } Whether the given layer is enabled or not.
   */
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let mm = 0;
const uc = /* @__PURE__ */ new D(), Gi = /* @__PURE__ */ new Ci(), Pn = /* @__PURE__ */ new at(), ps = /* @__PURE__ */ new D(), Sr = /* @__PURE__ */ new D(), gm = /* @__PURE__ */ new D(), _m = /* @__PURE__ */ new Ci(), hc = /* @__PURE__ */ new D(1, 0, 0), dc = /* @__PURE__ */ new D(0, 1, 0), fc = /* @__PURE__ */ new D(0, 0, 1), pc = { type: "added" }, vm = { type: "removed" }, Vi = { type: "childadded", child: null }, Po = { type: "childremoved", child: null };
class Ot extends Ii {
  /**
   * Constructs a new 3D object.
   */
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: mm++ }), this.uuid = pr(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ot.DEFAULT_UP.clone();
    const e = new D(), t = new Gn(), i = new Ci(), r = new D(1, 1, 1);
    function s() {
      i.setFromEuler(t, !1);
    }
    function o() {
      t.setFromQuaternion(i, void 0, !1);
    }
    t._onChange(s), i._onChange(o), Object.defineProperties(this, {
      /**
       * Represents the object's local position.
       *
       * @name Object3D#position
       * @type {Vector3}
       * @default (0,0,0)
       */
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      /**
       * Represents the object's local rotation as Euler angles, in radians.
       *
       * @name Object3D#rotation
       * @type {Euler}
       * @default (0,0,0)
       */
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      /**
       * Represents the object's local rotation as Quaternions.
       *
       * @name Object3D#quaternion
       * @type {Quaternion}
       */
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      /**
       * Represents the object's local scale.
       *
       * @name Object3D#scale
       * @type {Vector3}
       * @default (1,1,1)
       */
      scale: {
        configurable: !0,
        enumerable: !0,
        value: r
      },
      /**
       * Represents the object's model-view matrix.
       *
       * @name Object3D#modelViewMatrix
       * @type {Matrix4}
       */
      modelViewMatrix: {
        value: new at()
      },
      /**
       * Represents the object's normal matrix.
       *
       * @name Object3D#normalMatrix
       * @type {Matrix3}
       */
      normalMatrix: {
        value: new Fe()
      }
    }), this.matrix = new at(), this.matrixWorld = new at(), this.matrixAutoUpdate = Ot.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new xh(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeShadow() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onAfterShadow() {
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onAfterRender() {
  }
  /**
   * Applies the given transformation matrix to the object and updates the object's position,
   * rotation and scale.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   */
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  /**
   * Applies a rotation represented by given the quaternion to the 3D object.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Object3D} A reference to this instance.
   */
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  /**
   * Sets the given rotation represented as an axis/angle couple to the 3D object.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   */
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  /**
   * Sets the given rotation represented as Euler angles to the 3D object.
   *
   * @param {Euler} euler - The Euler angles.
   */
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  /**
   * Sets the given rotation represented as rotation matrix to the 3D object.
   *
   * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
   * a pure rotation matrix (i.e, unscaled).
   */
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  /**
   * Sets the given rotation represented as a Quaternion to the 3D object.
   *
   * @param {Quaternion} q - The Quaternion
   */
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  /**
   * Rotates the 3D object along an axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnAxis(e, t) {
    return Gi.setFromAxisAngle(e, t), this.quaternion.multiply(Gi), this;
  }
  /**
   * Rotates the 3D object along an axis in world space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnWorldAxis(e, t) {
    return Gi.setFromAxisAngle(e, t), this.quaternion.premultiply(Gi), this;
  }
  /**
   * Rotates the 3D object around its X axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateX(e) {
    return this.rotateOnAxis(hc, e);
  }
  /**
   * Rotates the 3D object around its Y axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateY(e) {
    return this.rotateOnAxis(dc, e);
  }
  /**
   * Rotates the 3D object around its Z axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateZ(e) {
    return this.rotateOnAxis(fc, e);
  }
  /**
   * Translate the 3D object by a distance along the given axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateOnAxis(e, t) {
    return uc.copy(e).applyQuaternion(this.quaternion), this.position.add(uc.multiplyScalar(t)), this;
  }
  /**
   * Translate the 3D object by a distance along its X-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateX(e) {
    return this.translateOnAxis(hc, e);
  }
  /**
   * Translate the 3D object by a distance along its Y-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateY(e) {
    return this.translateOnAxis(dc, e);
  }
  /**
   * Translate the 3D object by a distance along its Z-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateZ(e) {
    return this.translateOnAxis(fc, e);
  }
  /**
   * Converts the given vector from this 3D object's local space to world space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  /**
   * Converts the given vector from this 3D object's word space to local space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Pn.copy(this.matrixWorld).invert());
  }
  /**
   * Rotates the object to face a point in world space.
   *
   * This method does not support objects having non-uniformly-scaled parent(s).
   *
   * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
   * @param {number} [y] - The y coordinate in world space.
   * @param {number} [z] - The z coordinate in world space.
   */
  lookAt(e, t, i) {
    e.isVector3 ? ps.copy(e) : ps.set(e, t, i);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), Sr.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Pn.lookAt(Sr, ps, this.up) : Pn.lookAt(ps, Sr, this.up), this.quaternion.setFromRotationMatrix(Pn), r && (Pn.extractRotation(r.matrixWorld), Gi.setFromRotationMatrix(Pn), this.quaternion.premultiply(Gi.invert()));
  }
  /**
   * Adds the given 3D object as a child to this 3D object. An arbitrary number of
   * objects may be added. Any current parent on an object passed in here will be
   * removed, since an object can have at most one parent.
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to add.
   * @return {Object3D} A reference to this instance.
   */
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(pc), Vi.child = e, this.dispatchEvent(Vi), Vi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  /**
   * Removes the given 3D object as child from this 3D object.
   * An arbitrary number of objects may be removed.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @param {Object3D} object - The 3D object to remove.
   * @return {Object3D} A reference to this instance.
   */
  remove(e) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++)
        this.remove(arguments[i]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(vm), Po.child = e, this.dispatchEvent(Po), Po.child = null), this;
  }
  /**
   * Removes this 3D object from its current parent.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  /**
   * Removes all child objects.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  clear() {
    return this.remove(...this.children);
  }
  /**
   * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
   * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to attach.
   * @return {Object3D} A reference to this instance.
   */
  attach(e) {
    return this.updateWorldMatrix(!0, !1), Pn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Pn.multiply(e.parent.matrixWorld)), e.applyMatrix4(Pn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(pc), Vi.child = e, this.dispatchEvent(Vi), Vi.child = null, this;
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching ID.
   *
   * @param {number} id - The id.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching name.
   *
   * @param {string} name - The name.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let i = 0, r = this.children.length; i < r; i++) {
      const o = this.children[i].getObjectByProperty(e, t);
      if (o !== void 0)
        return o;
    }
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns all 3D objects with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @param {Array<Object3D>} result - The method stores the result in this array.
   * @return {Array<Object3D>} The found 3D objects.
   */
  getObjectsByProperty(e, t, i = []) {
    this[e] === t && i.push(this);
    const r = this.children;
    for (let s = 0, o = r.length; s < o; s++)
      r[s].getObjectsByProperty(e, t, i);
    return i;
  }
  /**
   * Returns a vector representing the position of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's position in world space.
   */
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  /**
   * Returns a Quaternion representing the position of the 3D object in world space.
   *
   * @param {Quaternion} target - The target Quaternion the result is stored to.
   * @return {Quaternion} The 3D object's rotation in world space.
   */
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Sr, e, gm), e;
  }
  /**
   * Returns a vector representing the scale of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's scale in world space.
   */
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Sr, _m, e), e;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  /**
   * Abstract method to get intersections between a casted ray and this
   * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
   * implement this method in order to use raycasting.
   *
   * @abstract
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - An array holding the result of the method.
   */
  raycast() {
  }
  /**
   * Executes the callback on this 3D object and all descendants.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverse(e) {
    e(this);
    const t = this.children;
    for (let i = 0, r = t.length; i < r; i++)
      t[i].traverse(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
   * Descendants of invisible 3D objects are not traversed.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let i = 0, r = t.length; i < r; i++)
      t[i].traverseVisible(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  /**
   * Updates the transformation matrix in local space by computing it from the current
   * position, rotation and scale values.
   */
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  /**
   * Updates the transformation matrix in world space of this 3D objects and its descendants.
   *
   * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
   * local space. The computation of the local and world matrix can be controlled with the
   * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
   * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
   *
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldAutoUpdate} is set to `false`.
   */
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let i = 0, r = t.length; i < r; i++)
      t[i].updateMatrixWorld(e);
  }
  /**
   * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
   * update of ancestor and descendant nodes.
   *
   * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
   * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
   */
  updateWorldMatrix(e, t) {
    const i = this.parent;
    if (e === !0 && i !== null && i.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === !0) {
      const r = this.children;
      for (let s = 0, o = r.length; s < o; s++)
        r[s].updateWorldMatrix(!1, !0);
    }
  }
  /**
   * Serializes the 3D object into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized 3D object.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", i = {};
    t && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, i.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.visibility = this._visibility, r.active = this._active, r.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.geometryCount = this._geometryCount, r.matricesTexture = this._matricesTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = {
      center: r.boundingSphere.center.toArray(),
      radius: r.boundingSphere.radius
    }), this.boundingBox !== null && (r.boundingBox = {
      min: r.boundingBox.min.toArray(),
      max: r.boundingBox.max.toArray()
    }));
    function s(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l))
          for (let c = 0, u = l.length; c < u; c++) {
            const h = l[c];
            s(e.shapes, h);
          }
        else
          s(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          a.push(s(e.materials, this.material[l]));
        r.material = a;
      } else
        r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let a = 0; a < this.children.length; a++)
        r.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        r.animations.push(s(e.animations, l));
      }
    }
    if (t) {
      const a = o(e.geometries), l = o(e.materials), c = o(e.textures), u = o(e.images), h = o(e.shapes), d = o(e.skeletons), f = o(e.animations), g = o(e.nodes);
      a.length > 0 && (i.geometries = a), l.length > 0 && (i.materials = l), c.length > 0 && (i.textures = c), u.length > 0 && (i.images = u), h.length > 0 && (i.shapes = h), d.length > 0 && (i.skeletons = d), f.length > 0 && (i.animations = f), g.length > 0 && (i.nodes = g);
    }
    return i.object = r, i;
    function o(a) {
      const l = [];
      for (const c in a) {
        const u = a[c];
        delete u.metadata, l.push(u);
      }
      return l;
    }
  }
  /**
   * Returns a new 3D object with copied values from this instance.
   *
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
   * @return {Object3D} A clone of this instance.
   */
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  /**
   * Copies the values of the given 3D object to this instance.
   *
   * @param {Object3D} source - The 3D object to copy.
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
   * @return {Object3D} A reference to this instance.
   */
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0)
      for (let i = 0; i < e.children.length; i++) {
        const r = e.children[i];
        this.add(r.clone());
      }
    return this;
  }
}
Ot.DEFAULT_UP = /* @__PURE__ */ new D(0, 1, 0);
Ot.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const pn = /* @__PURE__ */ new D(), Ln = /* @__PURE__ */ new D(), Lo = /* @__PURE__ */ new D(), Dn = /* @__PURE__ */ new D(), Wi = /* @__PURE__ */ new D(), Xi = /* @__PURE__ */ new D(), mc = /* @__PURE__ */ new D(), Do = /* @__PURE__ */ new D(), Io = /* @__PURE__ */ new D(), Uo = /* @__PURE__ */ new D(), No = /* @__PURE__ */ new xt(), Oo = /* @__PURE__ */ new xt(), Fo = /* @__PURE__ */ new xt();
class mn {
  /**
   * Constructs a new triangle.
   *
   * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
   * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
   * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
   */
  constructor(e = new D(), t = new D(), i = new D()) {
    this.a = e, this.b = t, this.c = i;
  }
  /**
   * Computes the normal vector of a triangle.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  static getNormal(e, t, i, r) {
    r.subVectors(i, t), pn.subVectors(e, t), r.cross(pn);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  static getBarycoord(e, t, i, r, s) {
    pn.subVectors(r, t), Ln.subVectors(i, t), Lo.subVectors(e, t);
    const o = pn.dot(pn), a = pn.dot(Ln), l = pn.dot(Lo), c = Ln.dot(Ln), u = Ln.dot(Lo), h = o * c - a * a;
    if (h === 0)
      return s.set(0, 0, 0), null;
    const d = 1 / h, f = (c * l - a * u) * d, g = (o * u - a * l) * d;
    return s.set(1 - f - g, g, f);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  static containsPoint(e, t, i, r) {
    return this.getBarycoord(e, t, i, r, Dn) === null ? !1 : Dn.x >= 0 && Dn.y >= 0 && Dn.x + Dn.y <= 1;
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} p1 - The first corner of the triangle.
   * @param {Vector3} p2 - The second corner of the triangle.
   * @param {Vector3} p3 - The third corner of the triangle.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  static getInterpolation(e, t, i, r, s, o, a, l) {
    return this.getBarycoord(e, t, i, r, Dn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, Dn.x), l.addScaledVector(o, Dn.y), l.addScaledVector(a, Dn.z), l);
  }
  /**
   * Computes the value barycentrically interpolated for the given attribute and indices.
   *
   * @param {BufferAttribute} attr - The attribute to interpolate.
   * @param {number} i1 - Index of first vertex.
   * @param {number} i2 - Index of second vertex.
   * @param {number} i3 - Index of third vertex.
   * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The interpolated attribute value.
   */
  static getInterpolatedAttribute(e, t, i, r, s, o) {
    return No.setScalar(0), Oo.setScalar(0), Fo.setScalar(0), No.fromBufferAttribute(e, t), Oo.fromBufferAttribute(e, i), Fo.fromBufferAttribute(e, r), o.setScalar(0), o.addScaledVector(No, s.x), o.addScaledVector(Oo, s.y), o.addScaledVector(Fo, s.z), o;
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  static isFrontFacing(e, t, i, r) {
    return pn.subVectors(i, t), Ln.subVectors(e, t), pn.cross(Ln).dot(r) < 0;
  }
  /**
   * Sets the triangle's vertices by copying the given values.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  set(e, t, i) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(i), this;
  }
  /**
   * Sets the triangle's vertices by copying the given array values.
   *
   * @param {Array<Vector3>} points - An array with 3D points.
   * @param {number} i0 - The array index representing the first corner of the triangle.
   * @param {number} i1 - The array index representing the second corner of the triangle.
   * @param {number} i2 - The array index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromPointsAndIndices(e, t, i, r) {
    return this.a.copy(e[t]), this.b.copy(e[i]), this.c.copy(e[r]), this;
  }
  /**
   * Sets the triangle's vertices by copying the given attribute values.
   *
   * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
   * @param {number} i0 - The attribute index representing the first corner of the triangle.
   * @param {number} i1 - The attribute index representing the second corner of the triangle.
   * @param {number} i2 - The attribute index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromAttributeAndIndices(e, t, i, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, r), this;
  }
  /**
   * Returns a new triangle with copied values from this instance.
   *
   * @return {Triangle} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given triangle to this instance.
   *
   * @param {Triangle} triangle - The triangle to copy.
   * @return {Triangle} A reference to this triangle.
   */
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  /**
   * Computes the area of the triangle.
   *
   * @return {number} The triangle's area.
   */
  getArea() {
    return pn.subVectors(this.c, this.b), Ln.subVectors(this.a, this.b), pn.cross(Ln).length() * 0.5;
  }
  /**
   * Computes the midpoint of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's midpoint.
   */
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  /**
   * Computes the normal of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  getNormal(e) {
    return mn.getNormal(this.a, this.b, this.c, e);
  }
  /**
   * Computes a plane the triangle lies within.
   *
   * @param {Plane} target - The target vector that is used to store the method's result.
   * @return {Plane} The plane the triangle lies within.
   */
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  getBarycoord(e, t) {
    return mn.getBarycoord(e, this.a, this.b, this.c, t);
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  getInterpolation(e, t, i, r, s) {
    return mn.getInterpolation(e, this.a, this.b, this.c, t, i, r, s);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  containsPoint(e) {
    return mn.containsPoint(e, this.a, this.b, this.c);
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  isFrontFacing(e) {
    return mn.isFrontFacing(this.a, this.b, this.c, e);
  }
  /**
   * Returns `true` if this triangle intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this triangle intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  /**
   * Returns the closest point on the triangle to the given point.
   *
   * @param {Vector3} p - The point to compute the closest point for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on the triangle.
   */
  closestPointToPoint(e, t) {
    const i = this.a, r = this.b, s = this.c;
    let o, a;
    Wi.subVectors(r, i), Xi.subVectors(s, i), Do.subVectors(e, i);
    const l = Wi.dot(Do), c = Xi.dot(Do);
    if (l <= 0 && c <= 0)
      return t.copy(i);
    Io.subVectors(e, r);
    const u = Wi.dot(Io), h = Xi.dot(Io);
    if (u >= 0 && h <= u)
      return t.copy(r);
    const d = l * h - u * c;
    if (d <= 0 && l >= 0 && u <= 0)
      return o = l / (l - u), t.copy(i).addScaledVector(Wi, o);
    Uo.subVectors(e, s);
    const f = Wi.dot(Uo), g = Xi.dot(Uo);
    if (g >= 0 && f <= g)
      return t.copy(s);
    const v = f * c - l * g;
    if (v <= 0 && c >= 0 && g <= 0)
      return a = c / (c - g), t.copy(i).addScaledVector(Xi, a);
    const m = u * g - f * h;
    if (m <= 0 && h - u >= 0 && f - g >= 0)
      return mc.subVectors(s, r), a = (h - u) / (h - u + (f - g)), t.copy(r).addScaledVector(mc, a);
    const p = 1 / (m + v + d);
    return o = v * p, a = d * p, t.copy(i).addScaledVector(Wi, o).addScaledVector(Xi, a);
  }
  /**
   * Returns `true` if this triangle is equal with the given one.
   *
   * @param {Triangle} triangle - The triangle to test for equality.
   * @return {boolean} Whether this triangle is equal with the given one.
   */
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const yh = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Yn = { h: 0, s: 0, l: 0 }, ms = { h: 0, s: 0, l: 0 };
function Bo(n, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? n + (e - n) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? n + (e - n) * 6 * (2 / 3 - t) : n;
}
class je {
  /**
   * Constructs a new color.
   *
   * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
   * and that method is used throughout the rest of the documentation.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   */
  constructor(e, t, i) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, i);
  }
  /**
   * Sets the colors's components from the given values.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   * @return {Color} A reference to this color.
   */
  set(e, t, i) {
    if (t === void 0 && i === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(e, t, i);
    return this;
  }
  /**
   * Sets the colors's components to the given scalar value.
   *
   * @param {number} scalar - The scalar value.
   * @return {Color} A reference to this color.
   */
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  /**
   * Sets this color from a hexadecimal value.
   *
   * @param {number} hex - The hexadecimal value.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHex(e, t = on) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, $e.toWorkingColorSpace(this, t), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} r - Red channel value between `0.0` and `1.0`.
   * @param {number} g - Green channel value between `0.0` and `1.0`.
   * @param {number} b - Blue channel value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setRGB(e, t, i, r = $e.workingColorSpace) {
    return this.r = e, this.g = t, this.b = i, $e.toWorkingColorSpace(this, r), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHSL(e, t, i, r = $e.workingColorSpace) {
    if (e = em(e, 1), t = He(t, 0, 1), i = He(i, 0, 1), t === 0)
      this.r = this.g = this.b = i;
    else {
      const s = i <= 0.5 ? i * (1 + t) : i + t - i * t, o = 2 * i - s;
      this.r = Bo(o, s, e + 1 / 3), this.g = Bo(o, s, e), this.b = Bo(o, s, e - 1 / 3);
    }
    return $e.toWorkingColorSpace(this, r), this;
  }
  /**
   * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
   * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
   * any [X11 color name]{@link https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart} -
   * all 140 color names are supported).
   *
   * @param {string} style - Color as a CSS-style string.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setStyle(e, t = on) {
    function i(s) {
      s !== void 0 && parseFloat(s) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const o = r[1], a = r[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return i(s[4]), this.setRGB(
              Math.min(255, parseInt(s[1], 10)) / 255,
              Math.min(255, parseInt(s[2], 10)) / 255,
              Math.min(255, parseInt(s[3], 10)) / 255,
              t
            );
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return i(s[4]), this.setRGB(
              Math.min(100, parseInt(s[1], 10)) / 100,
              Math.min(100, parseInt(s[2], 10)) / 100,
              Math.min(100, parseInt(s[3], 10)) / 100,
              t
            );
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return i(s[4]), this.setHSL(
              parseFloat(s[1]) / 360,
              parseFloat(s[2]) / 100,
              parseFloat(s[3]) / 100,
              t
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = r[1], o = s.length;
      if (o === 3)
        return this.setRGB(
          parseInt(s.charAt(0), 16) / 15,
          parseInt(s.charAt(1), 16) / 15,
          parseInt(s.charAt(2), 16) / 15,
          t
        );
      if (o === 6)
        return this.setHex(parseInt(s, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  /**
   * Sets this color from a color name. Faster than {@link Color#setStyle} if
   * you don't need the other CSS-style formats.
   *
   * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
   * ```js
   * Color.NAMES.aliceblue // returns 0xF0F8FF
   * ```
   *
   * @param {string} style - The color name.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setColorName(e, t = on) {
    const i = yh[e.toLowerCase()];
    return i !== void 0 ? this.setHex(i, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  /**
   * Returns a new color with copied values from this instance.
   *
   * @return {Color} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  /**
   * Copies the values of the given color to this instance.
   *
   * @param {Color} color - The color to copy.
   * @return {Color} A reference to this color.
   */
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copySRGBToLinear(e) {
    return this.r = Bn(e.r), this.g = Bn(e.g), this.b = Bn(e.b), this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copyLinearToSRGB(e) {
    return this.r = nr(e.r), this.g = nr(e.g), this.b = nr(e.b), this;
  }
  /**
   * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  /**
   * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  /**
   * Returns the hexadecimal value of this color.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {number} The hexadecimal value.
   */
  getHex(e = on) {
    return $e.fromWorkingColorSpace(Dt.copy(this), e), Math.round(He(Dt.r * 255, 0, 255)) * 65536 + Math.round(He(Dt.g * 255, 0, 255)) * 256 + Math.round(He(Dt.b * 255, 0, 255));
  }
  /**
   * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The hexadecimal value as a string.
   */
  getHexString(e = on) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  /**
   * Converts the colors RGB values into the HSL format and stores them into the
   * given target object.
   *
   * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {{h:number,s:number,l:number}} The HSL representation of this color.
   */
  getHSL(e, t = $e.workingColorSpace) {
    $e.fromWorkingColorSpace(Dt.copy(this), t);
    const i = Dt.r, r = Dt.g, s = Dt.b, o = Math.max(i, r, s), a = Math.min(i, r, s);
    let l, c;
    const u = (a + o) / 2;
    if (a === o)
      l = 0, c = 0;
    else {
      const h = o - a;
      switch (c = u <= 0.5 ? h / (o + a) : h / (2 - o - a), o) {
        case i:
          l = (r - s) / h + (r < s ? 6 : 0);
          break;
        case r:
          l = (s - i) / h + 2;
          break;
        case s:
          l = (i - r) / h + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = u, e;
  }
  /**
   * Returns the RGB values of this color and stores them into the given target object.
   *
   * @param {Color} target - The target color that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} The RGB representation of this color.
   */
  getRGB(e, t = $e.workingColorSpace) {
    return $e.fromWorkingColorSpace(Dt.copy(this), t), e.r = Dt.r, e.g = Dt.g, e.b = Dt.b, e;
  }
  /**
   * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The CSS representation of this color.
   */
  getStyle(e = on) {
    $e.fromWorkingColorSpace(Dt.copy(this), e);
    const t = Dt.r, i = Dt.g, r = Dt.b;
    return e !== on ? `color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(i * 255)},${Math.round(r * 255)})`;
  }
  /**
   * Adds the given HSL values to this color's values.
   * Internally, this converts the color's RGB values to HSL, adds HSL
   * and then converts the color back to RGB.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @return {Color} A reference to this color.
   */
  offsetHSL(e, t, i) {
    return this.getHSL(Yn), this.setHSL(Yn.h + e, Yn.s + t, Yn.l + i);
  }
  /**
   * Adds the RGB values of the given color to the RGB values of this color.
   *
   * @param {Color} color - The color to add.
   * @return {Color} A reference to this color.
   */
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  /**
   * Adds the RGB values of the given colors and stores the result in this instance.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @return {Color} A reference to this color.
   */
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  /**
   * Adds the given scalar value to the RGB values of this color.
   *
   * @param {number} s - The scalar to add.
   * @return {Color} A reference to this color.
   */
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  /**
   * Subtracts the RGB values of the given color from the RGB values of this color.
   *
   * @param {Color} color - The color to subtract.
   * @return {Color} A reference to this color.
   */
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  /**
   * Multiplies the RGB values of the given color with the RGB values of this color.
   *
   * @param {Color} color - The color to multiply.
   * @return {Color} A reference to this color.
   */
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  /**
   * Multiplies the given scalar value with the RGB values of this color.
   *
   * @param {number} s - The scalar to multiply.
   * @return {Color} A reference to this color.
   */
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  /**
   * Linearly interpolates this color's RGB values toward the RGB values of the
   * given color. The alpha argument can be thought of as the ratio between
   * the two colors, where `0.0` is this color and `1.0` is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  /**
   * Linearly interpolates between the given colors and stores the result in this instance.
   * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
   * is the first and `1.0` is the second color.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpColors(e, t, i) {
    return this.r = e.r + (t.r - e.r) * i, this.g = e.g + (t.g - e.g) * i, this.b = e.b + (t.b - e.b) * i, this;
  }
  /**
   * Linearly interpolates this color's HSL values toward the HSL values of the
   * given color. It differs from {@link Color#lerp} by not interpolating straight
   * from one color to the other, but instead going through all the hues in between
   * those two colors. The alpha argument can be thought of as the ratio between
   * the two colors, where 0.0 is this color and 1.0 is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpHSL(e, t) {
    this.getHSL(Yn), e.getHSL(ms);
    const i = Mo(Yn.h, ms.h, t), r = Mo(Yn.s, ms.s, t), s = Mo(Yn.l, ms.l, t);
    return this.setHSL(i, r, s), this;
  }
  /**
   * Sets the color's RGB components from the given 3D vector.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Color} A reference to this color.
   */
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  /**
   * Transforms this color with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix.
   * @return {Color} A reference to this color.
   */
  applyMatrix3(e) {
    const t = this.r, i = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * i + s[6] * r, this.g = s[1] * t + s[4] * i + s[7] * r, this.b = s[2] * t + s[5] * i + s[8] * r, this;
  }
  /**
   * Returns `true` if this color is equal with the given one.
   *
   * @param {Color} c - The color to test for equality.
   * @return {boolean} Whether this bounding color is equal with the given one.
   */
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  /**
   * Sets this color's RGB components from the given array.
   *
   * @param {Array<number>} array - An array holding the RGB values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Color} A reference to this color.
   */
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  /**
   * Writes the RGB components of this color to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the color components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The color components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  /**
   * Sets the components of this color from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding color data.
   * @param {number} index - The index into the attribute.
   * @return {Color} A reference to this color.
   */
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the color
   * as a hexadecimal value.
   *
   * @return {number} The hexadecimal value.
   */
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Dt = /* @__PURE__ */ new je();
je.NAMES = yh;
let xm = 0;
class ts extends Ii {
  /**
   * Constructs a new material.
   */
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: xm++ }), this.uuid = pr(), this.name = "", this.type = "Material", this.blending = tr, this.side = ri, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = ua, this.blendDst = ha, this.blendEquation = _i, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new je(0, 0, 0), this.blendAlpha = 0, this.depthFunc = or, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = tc, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Oi, this.stencilZFail = Oi, this.stencilZPass = Oi, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  /**
   * Sets the alpha value to be used when running an alpha test. The material
   * will not be rendered if the opacity is lower than this value.
   *
   * @type {number}
   * @readonly
   * @default 0
   */
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  /**
   * An optional callback that is executed immediately before the material is used to render a 3D object.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Scene} scene - The scene.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Object3D} object - The 3D object.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * An optional callback that is executed immediately before the shader
   * program is compiled. This function is called with the shader source code
   * as a parameter. Useful for the modification of built-in materials.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}. The
   * recommended approach when customizing materials is to use `WebGPURenderer` with the new
   * Node Material system and [TSL]{@link https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language}.
   *
   * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
   * @param {WebGLRenderer} renderer - A reference to the renderer.
   */
  onBeforeCompile() {
  }
  /**
   * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
   * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
   * shader or recompile the shader for this material as needed.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @return {string} The custom program cache key.
   */
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  /**
   * This method can be used to set default values from parameter objects.
   * It is a generic implementation so it can be used with different types
   * of materials.
   *
   * @param {Object} [values] - The material values to set.
   */
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const i = e[t];
        if (i === void 0) {
          console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const r = this[t];
        if (r === void 0) {
          console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(i) : r && r.isVector3 && i && i.isVector3 ? r.copy(i) : this[t] = i;
      }
  }
  /**
   * Serializes the material into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized material.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = {
      textures: {},
      images: {}
    });
    const i = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (i.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(e).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(e).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(e).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(e).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(e).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.shadowSide !== null && (i.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), this.blending !== tr && (i.blending = this.blending), this.side !== ri && (i.side = this.side), this.vertexColors === !0 && (i.vertexColors = !0), this.opacity < 1 && (i.opacity = this.opacity), this.transparent === !0 && (i.transparent = !0), this.blendSrc !== ua && (i.blendSrc = this.blendSrc), this.blendDst !== ha && (i.blendDst = this.blendDst), this.blendEquation !== _i && (i.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (i.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (i.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (i.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (i.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (i.blendAlpha = this.blendAlpha), this.depthFunc !== or && (i.depthFunc = this.depthFunc), this.depthTest === !1 && (i.depthTest = this.depthTest), this.depthWrite === !1 && (i.depthWrite = this.depthWrite), this.colorWrite === !1 && (i.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (i.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== tc && (i.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (i.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (i.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Oi && (i.stencilFail = this.stencilFail), this.stencilZFail !== Oi && (i.stencilZFail = this.stencilZFail), this.stencilZPass !== Oi && (i.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (i.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (i.rotation = this.rotation), this.polygonOffset === !0 && (i.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (i.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (i.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (i.linewidth = this.linewidth), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.dithering === !0 && (i.dithering = !0), this.alphaTest > 0 && (i.alphaTest = this.alphaTest), this.alphaHash === !0 && (i.alphaHash = !0), this.alphaToCoverage === !0 && (i.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (i.premultipliedAlpha = !0), this.forceSinglePass === !0 && (i.forceSinglePass = !0), this.wireframe === !0 && (i.wireframe = !0), this.wireframeLinewidth > 1 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (i.flatShading = !0), this.visible === !1 && (i.visible = !1), this.toneMapped === !1 && (i.toneMapped = !1), this.fog === !1 && (i.fog = !1), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
    function r(s) {
      const o = [];
      for (const a in s) {
        const l = s[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (t) {
      const s = r(e.textures), o = r(e.images);
      s.length > 0 && (i.textures = s), o.length > 0 && (i.images = o);
    }
    return i;
  }
  /**
   * Returns a new material with copied values from this instance.
   *
   * @return {Material} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given material to this instance.
   *
   * @param {Material} source - The material to copy.
   * @return {Material} A reference to this instance.
   */
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let i = null;
    if (t !== null) {
      const r = t.length;
      i = new Array(r);
      for (let s = 0; s !== r; ++s)
        i[s] = t[s].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Material#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Setting this property to `true` indicates the engine the material
   * needs to be recompiled.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Xr extends ts {
  /**
   * Constructs a new mesh basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new je(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Gn(), this.combine = rh, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const St = /* @__PURE__ */ new D(), gs = /* @__PURE__ */ new ce();
let ym = 0;
class vn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, i = !1) {
    if (Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: ym++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = i, this.usage = nc, this.updateRanges = [], this.gpuType = Nn, this.version = 0;
  }
  /**
   * A callback function that is executed after the renderer has transferred the attribute
   * array data to the GPU.
   */
  onUploadCallback() {
  }
  /**
   * Flag to indicate that this attribute has changed and should be re-sent to
   * the GPU. Set this to `true` when you modify the value of the array.
   *
   * @type {number}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Sets the usage of this buffer attribute.
   *
   * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
   * @return {BufferAttribute} A reference to this buffer attribute.
   */
  setUsage(e) {
    return this.usage = e, this;
  }
  /**
   * Adds a range of data in the data array to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Copies the values of the given buffer attribute to this instance.
   *
   * @param {BufferAttribute} source - The buffer attribute to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  /**
   * Copies a vector from the given buffer attribute to this one. The start
   * and destination position in the attribute buffers are represented by the
   * given indices.
   *
   * @param {number} index1 - The destination index into this buffer attribute.
   * @param {BufferAttribute} attribute - The buffer attribute to copy from.
   * @param {number} index2 - The source index into the given buffer attribute.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyAt(e, t, i) {
    e *= this.itemSize, i *= t.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++)
      this.array[e + r] = t.array[i + r];
    return this;
  }
  /**
   * Copies the given array data into this buffer attribute.
   *
   * @param {(TypedArray|Array)} array - The array to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyArray(e) {
    return this.array.set(e), this;
  }
  /**
   * Applies the given 3x3 matrix to the given attribute. Works with
   * item size `2` and `3`.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, i = this.count; t < i; t++)
        gs.fromBufferAttribute(this, t), gs.applyMatrix3(e), this.setXY(t, gs.x, gs.y);
    else if (this.itemSize === 3)
      for (let t = 0, i = this.count; t < i; t++)
        St.fromBufferAttribute(this, t), St.applyMatrix3(e), this.setXYZ(t, St.x, St.y, St.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix4(e) {
    for (let t = 0, i = this.count; t < i; t++)
      St.fromBufferAttribute(this, t), St.applyMatrix4(e), this.setXYZ(t, St.x, St.y, St.z);
    return this;
  }
  /**
   * Applies the given 3x3 normal matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix3} m - The normal matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyNormalMatrix(e) {
    for (let t = 0, i = this.count; t < i; t++)
      St.fromBufferAttribute(this, t), St.applyNormalMatrix(e), this.setXYZ(t, St.x, St.y, St.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3` and with direction vectors.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  transformDirection(e) {
    for (let t = 0, i = this.count; t < i; t++)
      St.fromBufferAttribute(this, t), St.transformDirection(e), this.setXYZ(t, St.x, St.y, St.z);
    return this;
  }
  /**
   * Sets the given array data in the buffer attribute.
   *
   * @param {(TypedArray|Array)} value - The array data to set.
   * @param {number} [offset=0] - The offset in this buffer attribute's array.
   * @return {BufferAttribute} A reference to this instance.
   */
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  /**
   * Returns the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @return {number} The returned value.
   */
  getComponent(e, t) {
    let i = this.array[e * this.itemSize + t];
    return this.normalized && (i = xr(i, this.array)), i;
  }
  /**
   * Sets the given value to the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @param {number} value - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setComponent(e, t, i) {
    return this.normalized && (i = zt(i, this.array)), this.array[e * this.itemSize + t] = i, this;
  }
  /**
   * Returns the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The x component.
   */
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = xr(t, this.array)), t;
  }
  /**
   * Sets the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setX(e, t) {
    return this.normalized && (t = zt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  /**
   * Returns the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The y component.
   */
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = xr(t, this.array)), t;
  }
  /**
   * Sets the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} y - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setY(e, t) {
    return this.normalized && (t = zt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  /**
   * Returns the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The z component.
   */
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = xr(t, this.array)), t;
  }
  /**
   * Sets the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} z - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setZ(e, t) {
    return this.normalized && (t = zt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  /**
   * Returns the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The w component.
   */
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = xr(t, this.array)), t;
  }
  /**
   * Sets the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} w - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setW(e, t) {
    return this.normalized && (t = zt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  /**
   * Sets the x and y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXY(e, t, i) {
    return e *= this.itemSize, this.normalized && (t = zt(t, this.array), i = zt(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this;
  }
  /**
   * Sets the x, y and z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZ(e, t, i, r) {
    return e *= this.itemSize, this.normalized && (t = zt(t, this.array), i = zt(i, this.array), r = zt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this;
  }
  /**
   * Sets the x, y, z and w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @param {number} w - The value for the w component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZW(e, t, i, r, s) {
    return e *= this.itemSize, this.normalized && (t = zt(t, this.array), i = zt(i, this.array), r = zt(r, this.array), s = zt(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this.array[e + 3] = s, this;
  }
  /**
   * Sets the given callback function that is executed after the Renderer has transferred
   * the attribute array data to the GPU. Can be used to perform clean-up operations after
   * the upload when attribute data are not needed anymore on the CPU side.
   *
   * @param {Function} callback - The `onUpload()` callback.
   * @return {BufferAttribute} A reference to this instance.
   */
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  /**
   * Returns a new buffer attribute with copied values from this instance.
   *
   * @return {BufferAttribute} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  /**
   * Serializes the buffer attribute into JSON.
   *
   * @return {Object} A JSON object representing the serialized buffer attribute.
   */
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (e.name = this.name), this.usage !== nc && (e.usage = this.usage), e;
  }
}
class Mh extends vn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, i) {
    super(new Uint16Array(e), t, i);
  }
}
class Sh extends vn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, i) {
    super(new Uint32Array(e), t, i);
  }
}
class It extends vn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, i) {
    super(new Float32Array(e), t, i);
  }
}
let Mm = 0;
const rn = /* @__PURE__ */ new at(), zo = /* @__PURE__ */ new Ot(), qi = /* @__PURE__ */ new D(), jt = /* @__PURE__ */ new es(), Er = /* @__PURE__ */ new es(), wt = /* @__PURE__ */ new D();
class Qt extends Ii {
  /**
   * Constructs a new geometry.
   */
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Mm++ }), this.uuid = pr(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  /**
   * Returns the index of this geometry.
   *
   * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
   */
  getIndex() {
    return this.index;
  }
  /**
   * Sets the given index to this geometry.
   *
   * @param {Array<number>|BufferAttribute} index - The index to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (_h(e) ? Sh : Mh)(e, 1) : this.index = e, this;
  }
  /**
   * Sets the given indirect attribute to this geometry.
   *
   * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndirect(e) {
    return this.indirect = e, this;
  }
  /**
   * Returns the indirect attribute of this geometry.
   *
   * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
   */
  getIndirect() {
    return this.indirect;
  }
  /**
   * Returns the buffer attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
   * Returns `undefined` if not attribute has been found.
   */
  getAttribute(e) {
    return this.attributes[e];
  }
  /**
   * Sets the given attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  /**
   * Deletes the attribute for the given name.
   *
   * @param {string} name - The attribute name to delete.
   * @return {BufferGeometry} A reference to this instance.
   */
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  /**
   * Returns `true` if this geometry has an attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {boolean} Whether this geometry has an attribute for the given name or not.
   */
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  /**
   * Adds a group to this geometry.
   *
   * @param {number} start - The first element in this draw call. That is the first
   * vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - Specifies how many vertices (or indices) are part of this group.
   * @param {number} [materialIndex=0] - The material array index to use.
   */
  addGroup(e, t, i = 0) {
    this.groups.push({
      start: e,
      count: t,
      materialIndex: i
    });
  }
  /**
   * Clears all groups.
   */
  clearGroups() {
    this.groups = [];
  }
  /**
   * Sets the draw range for this geometry.
   *
   * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
   * For indexed BufferGeometry, `count` is the number of indices to render.
   */
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  /**
   * Applies the given 4x4 transformation matrix to the geometry.
   *
   * @param {Matrix4} matrix - The matrix to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
    const i = this.attributes.normal;
    if (i !== void 0) {
      const s = new Fe().getNormalMatrix(e);
      i.applyNormalMatrix(s), i.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  /**
   * Applies the rotation represented by the Quaternion to the geometry.
   *
   * @param {Quaternion} q - The Quaternion to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyQuaternion(e) {
    return rn.makeRotationFromQuaternion(e), this.applyMatrix4(rn), this;
  }
  /**
   * Rotates the geometry about the X axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateX(e) {
    return rn.makeRotationX(e), this.applyMatrix4(rn), this;
  }
  /**
   * Rotates the geometry about the Y axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateY(e) {
    return rn.makeRotationY(e), this.applyMatrix4(rn), this;
  }
  /**
   * Rotates the geometry about the Z axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateZ(e) {
    return rn.makeRotationZ(e), this.applyMatrix4(rn), this;
  }
  /**
   * Translates the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#position} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x offset.
   * @param {number} y - The y offset.
   * @param {number} z - The z offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  translate(e, t, i) {
    return rn.makeTranslation(e, t, i), this.applyMatrix4(rn), this;
  }
  /**
   * Scales the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#scale} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x scale.
   * @param {number} y - The y scale.
   * @param {number} z - The z scale.
   * @return {BufferGeometry} A reference to this instance.
   */
  scale(e, t, i) {
    return rn.makeScale(e, t, i), this.applyMatrix4(rn), this;
  }
  /**
   * Rotates the geometry to face a point in 3D space. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
   * real-time mesh rotation.
   *
   * @param {Vector3} vector - The target point.
   * @return {BufferGeometry} A reference to this instance.
   */
  lookAt(e) {
    return zo.lookAt(e), zo.updateMatrix(), this.applyMatrix4(zo.matrix), this;
  }
  /**
   * Center the geometry based on its bounding box.
   *
   * @return {BufferGeometry} A reference to this instance.
   */
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(qi).negate(), this.translate(qi.x, qi.y, qi.z), this;
  }
  /**
   * Defines a geometry by creating a `position` attribute based on the given array of points. The array
   * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
   * set to `0`.
   *
   * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
   * data from the array. The length of the array must match the vertex count.
   *
   * @param {Array<Vector2>|Array<Vector3>} points - The points.
   * @return {BufferGeometry} A reference to this instance.
   */
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const i = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const o = e[r];
        i.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new It(i, 3));
    } else {
      const i = Math.min(e.length, t.count);
      for (let r = 0; r < i; r++) {
        const s = e[r];
        t.setXYZ(r, s.x, s.y, s.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  /**
   * Computes the bounding box of the geometry, and updates the `boundingBox` member.
   * The bounding box is not computed by the engine; it must be computed by your app.
   * You may need to recompute the bounding box if the geometry vertices are modified.
   */
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new es());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new D(-1 / 0, -1 / 0, -1 / 0),
        new D(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let i = 0, r = t.length; i < r; i++) {
          const s = t[i];
          jt.setFromBufferAttribute(s), this.morphTargetsRelative ? (wt.addVectors(this.boundingBox.min, jt.min), this.boundingBox.expandByPoint(wt), wt.addVectors(this.boundingBox.max, jt.max), this.boundingBox.expandByPoint(wt)) : (this.boundingBox.expandByPoint(jt.min), this.boundingBox.expandByPoint(jt.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  /**
   * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if the geometry vertices are modified.
   */
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new lo());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new D(), 1 / 0);
      return;
    }
    if (e) {
      const i = this.boundingSphere.center;
      if (jt.setFromBufferAttribute(e), t)
        for (let s = 0, o = t.length; s < o; s++) {
          const a = t[s];
          Er.setFromBufferAttribute(a), this.morphTargetsRelative ? (wt.addVectors(jt.min, Er.min), jt.expandByPoint(wt), wt.addVectors(jt.max, Er.max), jt.expandByPoint(wt)) : (jt.expandByPoint(Er.min), jt.expandByPoint(Er.max));
        }
      jt.getCenter(i);
      let r = 0;
      for (let s = 0, o = e.count; s < o; s++)
        wt.fromBufferAttribute(e, s), r = Math.max(r, i.distanceToSquared(wt));
      if (t)
        for (let s = 0, o = t.length; s < o; s++) {
          const a = t[s], l = this.morphTargetsRelative;
          for (let c = 0, u = a.count; c < u; c++)
            wt.fromBufferAttribute(a, c), l && (qi.fromBufferAttribute(e, c), wt.add(qi)), r = Math.max(r, i.distanceToSquared(wt));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  /**
   * Calculates and adds a tangent attribute to this geometry.
   *
   * The computation is only supported for indexed geometries and if position, normal, and uv attributes
   * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
   * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
   */
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const i = t.position, r = t.normal, s = t.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new vn(new Float32Array(4 * i.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let U = 0; U < i.count; U++)
      a[U] = new D(), l[U] = new D();
    const c = new D(), u = new D(), h = new D(), d = new ce(), f = new ce(), g = new ce(), v = new D(), m = new D();
    function p(U, b, y) {
      c.fromBufferAttribute(i, U), u.fromBufferAttribute(i, b), h.fromBufferAttribute(i, y), d.fromBufferAttribute(s, U), f.fromBufferAttribute(s, b), g.fromBufferAttribute(s, y), u.sub(c), h.sub(c), f.sub(d), g.sub(d);
      const x = 1 / (f.x * g.y - g.x * f.y);
      isFinite(x) && (v.copy(u).multiplyScalar(g.y).addScaledVector(h, -f.y).multiplyScalar(x), m.copy(h).multiplyScalar(f.x).addScaledVector(u, -g.x).multiplyScalar(x), a[U].add(v), a[b].add(v), a[y].add(v), l[U].add(m), l[b].add(m), l[y].add(m));
    }
    let A = this.groups;
    A.length === 0 && (A = [{
      start: 0,
      count: e.count
    }]);
    for (let U = 0, b = A.length; U < b; ++U) {
      const y = A[U], x = y.start, C = y.count;
      for (let P = x, N = x + C; P < N; P += 3)
        p(
          e.getX(P + 0),
          e.getX(P + 1),
          e.getX(P + 2)
        );
    }
    const E = new D(), S = new D(), O = new D(), L = new D();
    function w(U) {
      O.fromBufferAttribute(r, U), L.copy(O);
      const b = a[U];
      E.copy(b), E.sub(O.multiplyScalar(O.dot(b))).normalize(), S.crossVectors(L, b);
      const x = S.dot(l[U]) < 0 ? -1 : 1;
      o.setXYZW(U, E.x, E.y, E.z, x);
    }
    for (let U = 0, b = A.length; U < b; ++U) {
      const y = A[U], x = y.start, C = y.count;
      for (let P = x, N = x + C; P < N; P += 3)
        w(e.getX(P + 0)), w(e.getX(P + 1)), w(e.getX(P + 2));
    }
  }
  /**
   * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
   * each vertex normal to be the average of the face normals of the faces that share that vertex.
   * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
   * to be the same as the face normal.
   */
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let i = this.getAttribute("normal");
      if (i === void 0)
        i = new vn(new Float32Array(t.count * 3), 3), this.setAttribute("normal", i);
      else
        for (let d = 0, f = i.count; d < f; d++)
          i.setXYZ(d, 0, 0, 0);
      const r = new D(), s = new D(), o = new D(), a = new D(), l = new D(), c = new D(), u = new D(), h = new D();
      if (e)
        for (let d = 0, f = e.count; d < f; d += 3) {
          const g = e.getX(d + 0), v = e.getX(d + 1), m = e.getX(d + 2);
          r.fromBufferAttribute(t, g), s.fromBufferAttribute(t, v), o.fromBufferAttribute(t, m), u.subVectors(o, s), h.subVectors(r, s), u.cross(h), a.fromBufferAttribute(i, g), l.fromBufferAttribute(i, v), c.fromBufferAttribute(i, m), a.add(u), l.add(u), c.add(u), i.setXYZ(g, a.x, a.y, a.z), i.setXYZ(v, l.x, l.y, l.z), i.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let d = 0, f = t.count; d < f; d += 3)
          r.fromBufferAttribute(t, d + 0), s.fromBufferAttribute(t, d + 1), o.fromBufferAttribute(t, d + 2), u.subVectors(o, s), h.subVectors(r, s), u.cross(h), i.setXYZ(d + 0, u.x, u.y, u.z), i.setXYZ(d + 1, u.x, u.y, u.z), i.setXYZ(d + 2, u.x, u.y, u.z);
      this.normalizeNormals(), i.needsUpdate = !0;
    }
  }
  /**
   * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
   * correct lighting on the geometry surfaces.
   */
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, i = e.count; t < i; t++)
      wt.fromBufferAttribute(e, t), wt.normalize(), e.setXYZ(t, wt.x, wt.y, wt.z);
  }
  /**
   * Return a new non-index version of this indexed geometry. If the geometry
   * is already non-indexed, the method is a NOOP.
   *
   * @return {BufferGeometry} The non-indexed version of this indexed geometry.
   */
  toNonIndexed() {
    function e(a, l) {
      const c = a.array, u = a.itemSize, h = a.normalized, d = new c.constructor(l.length * u);
      let f = 0, g = 0;
      for (let v = 0, m = l.length; v < m; v++) {
        a.isInterleavedBufferAttribute ? f = l[v] * a.data.stride + a.offset : f = l[v] * u;
        for (let p = 0; p < u; p++)
          d[g++] = c[f++];
      }
      return new vn(d, u, h);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new Qt(), i = this.index.array, r = this.attributes;
    for (const a in r) {
      const l = r[a], c = e(l, i);
      t.setAttribute(a, c);
    }
    const s = this.morphAttributes;
    for (const a in s) {
      const l = [], c = s[a];
      for (let u = 0, h = c.length; u < h; u++) {
        const d = c[u], f = e(d, i);
        l.push(f);
      }
      t.morphAttributes[a] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const c = o[a];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  /**
   * Serializes the geometry into JSON.
   *
   * @return {Object} A JSON object representing the serialized geometry.
   */
  toJSON() {
    const e = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l)
        l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = {
      type: t.array.constructor.name,
      array: Array.prototype.slice.call(t.array)
    });
    const i = this.attributes;
    for (const l in i) {
      const c = i[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    const r = {};
    let s = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], u = [];
      for (let h = 0, d = c.length; h < d; h++) {
        const f = c[h];
        u.push(f.toJSON(e.data));
      }
      u.length > 0 && (r[l] = u, s = !0);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
    }), e;
  }
  /**
   * Returns a new geometry with copied values from this instance.
   *
   * @return {BufferGeometry} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given geometry to this instance.
   *
   * @param {BufferGeometry} source - The geometry to copy.
   * @return {BufferGeometry} A reference to this instance.
   */
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const i = e.index;
    i !== null && this.setIndex(i.clone());
    const r = e.attributes;
    for (const c in r) {
      const u = r[c];
      this.setAttribute(c, u.clone(t));
    }
    const s = e.morphAttributes;
    for (const c in s) {
      const u = [], h = s[c];
      for (let d = 0, f = h.length; d < f; d++)
        u.push(h[d].clone(t));
      this.morphAttributes[c] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const o = e.groups;
    for (let c = 0, u = o.length; c < u; c++) {
      const h = o[c];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    const a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires BufferGeometry#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const gc = /* @__PURE__ */ new at(), di = /* @__PURE__ */ new Ml(), _s = /* @__PURE__ */ new lo(), _c = /* @__PURE__ */ new D(), vs = /* @__PURE__ */ new D(), xs = /* @__PURE__ */ new D(), ys = /* @__PURE__ */ new D(), ko = /* @__PURE__ */ new D(), Ms = /* @__PURE__ */ new D(), vc = /* @__PURE__ */ new D(), Ss = /* @__PURE__ */ new D();
class Jt extends Ot {
  /**
   * Constructs a new mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   */
  constructor(e = new Qt(), t = new Xr()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  /**
   * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      const r = t[i[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
  /**
   * Returns the local-space position of the vertex at the given index, taking into
   * account the current animation state of both morph targets and skinning.
   *
   * @param {number} index - The vertex index.
   * @param {Vector3} target - The target object that is used to store the method's result.
   * @return {Vector3} The vertex position in local space.
   */
  getVertexPosition(e, t) {
    const i = this.geometry, r = i.attributes.position, s = i.morphAttributes.position, o = i.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const a = this.morphTargetInfluences;
    if (s && a) {
      Ms.set(0, 0, 0);
      for (let l = 0, c = s.length; l < c; l++) {
        const u = a[l], h = s[l];
        u !== 0 && (ko.fromBufferAttribute(h, e), o ? Ms.addScaledVector(ko, u) : Ms.addScaledVector(ko.sub(t), u));
      }
      t.add(Ms);
    }
    return t;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(e, t) {
    const i = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), _s.copy(i.boundingSphere), _s.applyMatrix4(s), di.copy(e.ray).recast(e.near), !(_s.containsPoint(di.origin) === !1 && (di.intersectSphere(_s, _c) === null || di.origin.distanceToSquared(_c) > (e.far - e.near) ** 2)) && (gc.copy(s).invert(), di.copy(e.ray).applyMatrix4(gc), !(i.boundingBox !== null && di.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(e, t, di)));
  }
  _computeIntersections(e, t, i) {
    let r;
    const s = this.geometry, o = this.material, a = s.index, l = s.attributes.position, c = s.attributes.uv, u = s.attributes.uv1, h = s.attributes.normal, d = s.groups, f = s.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let g = 0, v = d.length; g < v; g++) {
          const m = d[g], p = o[m.materialIndex], A = Math.max(m.start, f.start), E = Math.min(a.count, Math.min(m.start + m.count, f.start + f.count));
          for (let S = A, O = E; S < O; S += 3) {
            const L = a.getX(S), w = a.getX(S + 1), U = a.getX(S + 2);
            r = Es(this, p, e, i, c, u, h, L, w, U), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const g = Math.max(0, f.start), v = Math.min(a.count, f.start + f.count);
        for (let m = g, p = v; m < p; m += 3) {
          const A = a.getX(m), E = a.getX(m + 1), S = a.getX(m + 2);
          r = Es(this, o, e, i, c, u, h, A, E, S), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let g = 0, v = d.length; g < v; g++) {
          const m = d[g], p = o[m.materialIndex], A = Math.max(m.start, f.start), E = Math.min(l.count, Math.min(m.start + m.count, f.start + f.count));
          for (let S = A, O = E; S < O; S += 3) {
            const L = S, w = S + 1, U = S + 2;
            r = Es(this, p, e, i, c, u, h, L, w, U), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const g = Math.max(0, f.start), v = Math.min(l.count, f.start + f.count);
        for (let m = g, p = v; m < p; m += 3) {
          const A = m, E = m + 1, S = m + 2;
          r = Es(this, o, e, i, c, u, h, A, E, S), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
  }
}
function Sm(n, e, t, i, r, s, o, a) {
  let l;
  if (e.side === Ht ? l = i.intersectTriangle(o, s, r, !0, a) : l = i.intersectTriangle(r, s, o, e.side === ri, a), l === null) return null;
  Ss.copy(a), Ss.applyMatrix4(n.matrixWorld);
  const c = t.ray.origin.distanceTo(Ss);
  return c < t.near || c > t.far ? null : {
    distance: c,
    point: Ss.clone(),
    object: n
  };
}
function Es(n, e, t, i, r, s, o, a, l, c) {
  n.getVertexPosition(a, vs), n.getVertexPosition(l, xs), n.getVertexPosition(c, ys);
  const u = Sm(n, e, t, i, vs, xs, ys, vc);
  if (u) {
    const h = new D();
    mn.getBarycoord(vc, vs, xs, ys, h), r && (u.uv = mn.getInterpolatedAttribute(r, a, l, c, h, new ce())), s && (u.uv1 = mn.getInterpolatedAttribute(s, a, l, c, h, new ce())), o && (u.normal = mn.getInterpolatedAttribute(o, a, l, c, h, new D()), u.normal.dot(i.direction) > 0 && u.normal.multiplyScalar(-1));
    const d = {
      a,
      b: l,
      c,
      normal: new D(),
      materialIndex: 0
    };
    mn.getNormal(vs, xs, ys, d.normal), u.face = d, u.barycoord = h;
  }
  return u;
}
class mr extends Qt {
  /**
   * Constructs a new box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [widthSegments=1] - Number of segmented rectangular faces along the width of the sides.
   * @param {number} [heightSegments=1] - Number of segmented rectangular faces along the height of the sides.
   * @param {number} [depthSegments=1] - Number of segmented rectangular faces along the depth of the sides.
   */
  constructor(e = 1, t = 1, i = 1, r = 1, s = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: i,
      widthSegments: r,
      heightSegments: s,
      depthSegments: o
    };
    const a = this;
    r = Math.floor(r), s = Math.floor(s), o = Math.floor(o);
    const l = [], c = [], u = [], h = [];
    let d = 0, f = 0;
    g("z", "y", "x", -1, -1, i, t, e, o, s, 0), g("z", "y", "x", 1, -1, i, t, -e, o, s, 1), g("x", "z", "y", 1, 1, e, i, t, r, o, 2), g("x", "z", "y", 1, -1, e, i, -t, r, o, 3), g("x", "y", "z", 1, -1, e, t, i, r, s, 4), g("x", "y", "z", -1, -1, e, t, -i, r, s, 5), this.setIndex(l), this.setAttribute("position", new It(c, 3)), this.setAttribute("normal", new It(u, 3)), this.setAttribute("uv", new It(h, 2));
    function g(v, m, p, A, E, S, O, L, w, U, b) {
      const y = S / w, x = O / U, C = S / 2, P = O / 2, N = L / 2, G = w + 1, F = U + 1;
      let q = 0, H = 0;
      const ne = new D();
      for (let ee = 0; ee < F; ee++) {
        const he = ee * x - P;
        for (let Pe = 0; Pe < G; Pe++) {
          const Ge = Pe * y - C;
          ne[v] = Ge * A, ne[m] = he * E, ne[p] = N, c.push(ne.x, ne.y, ne.z), ne[v] = 0, ne[m] = 0, ne[p] = L > 0 ? 1 : -1, u.push(ne.x, ne.y, ne.z), h.push(Pe / w), h.push(1 - ee / U), q += 1;
        }
      }
      for (let ee = 0; ee < U; ee++)
        for (let he = 0; he < w; he++) {
          const Pe = d + he + G * ee, Ge = d + he + G * (ee + 1), j = d + (he + 1) + G * (ee + 1), se = d + (he + 1) + G * ee;
          l.push(Pe, Ge, se), l.push(Ge, j, se), H += 6;
        }
      a.addGroup(f, H, b), f += H, d += q;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {BoxGeometry} A new instance.
   */
  static fromJSON(e) {
    return new mr(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
function ur(n) {
  const e = {};
  for (const t in n) {
    e[t] = {};
    for (const i in n[t]) {
      const r = n[t][i];
      r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][i] = null) : e[t][i] = r.clone() : Array.isArray(r) ? e[t][i] = r.slice() : e[t][i] = r;
    }
  }
  return e;
}
function Nt(n) {
  const e = {};
  for (let t = 0; t < n.length; t++) {
    const i = ur(n[t]);
    for (const r in i)
      e[r] = i[r];
  }
  return e;
}
function Em(n) {
  const e = [];
  for (let t = 0; t < n.length; t++)
    e.push(n[t].clone());
  return e;
}
function Eh(n) {
  const e = n.getRenderTarget();
  return e === null ? n.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : $e.workingColorSpace;
}
const Tm = { clone: ur, merge: Nt };
var bm = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Am = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class si extends ts {
  /**
   * Constructs a new shader material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = bm, this.fragmentShader = Am, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = ur(e.uniforms), this.uniformsGroups = Em(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const o = this.uniforms[r].value;
      o && o.isTexture ? t.uniforms[r] = {
        type: "t",
        value: o.toJSON(e).uuid
      } : o && o.isColor ? t.uniforms[r] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? t.uniforms[r] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? t.uniforms[r] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? t.uniforms[r] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? t.uniforms[r] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? t.uniforms[r] = {
        type: "m4",
        value: o.toArray()
      } : t.uniforms[r] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const i = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (i[r] = !0);
    return Object.keys(i).length > 0 && (t.extensions = i), t;
  }
}
class Th extends Ot {
  /**
   * Constructs a new camera.
   */
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new at(), this.projectionMatrix = new at(), this.projectionMatrixInverse = new at(), this.coordinateSystem = On;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * This method is overwritten since cameras have a different forward vector compared to other
   * 3D objects. A camera looks down its local, negative z-axis by default.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(e, t) {
    super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Zn = /* @__PURE__ */ new D(), xc = /* @__PURE__ */ new ce(), yc = /* @__PURE__ */ new ce();
class an extends Th {
  /**
   * Constructs a new perspective camera.
   *
   * @param {number} [fov=50] - The vertical field of view.
   * @param {number} [aspect=1] - The aspect ratio.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = 50, t = 1, i = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = i, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current {@link PerspectiveCamera#filmGauge}.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * @param {number} focalLength - Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = $a * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  /**
   * Returns the focal length from the current {@link PerspectiveCamera#fov} and
   * {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The computed focal length.
   */
  getFocalLength() {
    const e = Math.tan(Hs * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  /**
   * Returns the current vertical field of view angle in degrees considering {@link PerspectiveCamera#zoom}.
   *
   * @return {number} The effective FOV.
   */
  getEffectiveFOV() {
    return $a * 2 * Math.atan(
      Math.tan(Hs * 0.5 * this.fov) / this.zoom
    );
  }
  /**
   * Returns the width of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  /**
   * Returns the height of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets `minTarget` and `maxTarget` to the coordinates of the lower-left and upper-right corners of the view rectangle.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} minTarget - The lower-left corner of the view rectangle is written into this vector.
   * @param {Vector2} maxTarget - The upper-right corner of the view rectangle is written into this vector.
   */
  getViewBounds(e, t, i) {
    Zn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(Zn.x, Zn.y).multiplyScalar(-e / Zn.z), Zn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(Zn.x, Zn.y).multiplyScalar(-e / Zn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} target - The target vector that is used to store result where x is width and y is height.
   * @returns {Vector2} The view size.
   */
  getViewSize(e, t) {
    return this.getViewBounds(e, xc, yc), t.subVectors(yc, xc);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *```
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *```
   * then for each monitor you would call it like this:
   *```js
   * const w = 1920;
   * const h = 1080;
   * const fullWidth = w * 3;
   * const fullHeight = h * 2;
   *
   * // --A--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   * // --B--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   * // --C--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   * // --D--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   * // --E--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   * // --F--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   * ```
   *
   * Note there is no reason monitors have to be the same size or in a grid.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   */
  setViewOffset(e, t, i, r, s, o) {
    this.aspect = e / t, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(Hs * 0.5 * this.fov) / this.zoom, i = 2 * t, r = this.aspect * i, s = -0.5 * r;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, c = o.fullHeight;
      s += o.offsetX * r / l, t -= o.offsetY * i / c, r *= o.width / l, i *= o.height / c;
    }
    const a = this.filmOffset;
    a !== 0 && (s += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - i, e, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
const Yi = -90, Zi = 1;
class wm extends Ot {
  /**
   * Constructs a new cube camera.
   *
   * @param {number} near - The camera's near plane.
   * @param {number} far - The camera's far plane.
   * @param {WebGLCubeRenderTarget} renderTarget - The cube render target.
   */
  constructor(e, t, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new an(Yi, Zi, e, t);
    r.layers = this.layers, this.add(r);
    const s = new an(Yi, Zi, e, t);
    s.layers = this.layers, this.add(s);
    const o = new an(Yi, Zi, e, t);
    o.layers = this.layers, this.add(o);
    const a = new an(Yi, Zi, e, t);
    a.layers = this.layers, this.add(a);
    const l = new an(Yi, Zi, e, t);
    l.layers = this.layers, this.add(l);
    const c = new an(Yi, Zi, e, t);
    c.layers = this.layers, this.add(c);
  }
  /**
   * Must be called when the coordinate system of the cube camera is changed.
   */
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [i, r, s, o, a, l] = t;
    for (const c of t) this.remove(c);
    if (e === On)
      i.up.set(0, 1, 0), i.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === $s)
      i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const c of t)
      this.add(c), c.updateMatrixWorld();
  }
  /**
   * Calling this method will render the given scene with the given renderer
   * into the cube render target of the camera.
   *
   * @param {(Renderer|WebGLRenderer)} renderer - The renderer.
   * @param {Scene} scene - The scene to render.
   */
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: i, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, o, a, l, c, u] = this.children, h = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = !1;
    const v = i.texture.generateMipmaps;
    i.texture.generateMipmaps = !1, e.setRenderTarget(i, 0, r), e.render(t, s), e.setRenderTarget(i, 1, r), e.render(t, o), e.setRenderTarget(i, 2, r), e.render(t, a), e.setRenderTarget(i, 3, r), e.render(t, l), e.setRenderTarget(i, 4, r), e.render(t, c), i.texture.generateMipmaps = v, e.setRenderTarget(i, 5, r), e.render(t, u), e.setRenderTarget(h, d, f), e.xr.enabled = g, i.texture.needsPMREMUpdate = !0;
  }
}
class bh extends Gt {
  /**
   * Constructs a new cube texture.
   *
   * @param {Array<Image>} [images=[]] - An array holding a image for each side of a cube.
   * @param {number} [mapping=CubeReflectionMapping] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space value.
   */
  constructor(e = [], t = ar, i, r, s, o, a, l, c, u) {
    super(e, t, i, r, s, o, a, l, c, u), this.isCubeTexture = !0, this.flipY = !1;
  }
  /**
   * Alias for {@link CubeTexture#image}.
   *
   * @type {Array<Image>}
   */
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Rm extends Ri {
  /**
   * Constructs a new cube render target.
   *
   * @param {number} [size=1] - The size of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const i = { width: e, height: e, depth: 1 }, r = [i, i, i, i, i, i];
    this.texture = new bh(r, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = t.generateMipmaps !== void 0 ? t.generateMipmaps : !1, this.texture.minFilter = t.minFilter !== void 0 ? t.minFilter : Sn;
  }
  /**
   * Converts the given equirectangular texture to a cube map.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Texture} texture - The equirectangular texture.
   * @return {WebGLCubeRenderTarget} A reference to this cube render target.
   */
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const i = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, r = new mr(5, 5, 5), s = new si({
      name: "CubemapFromEquirect",
      uniforms: ur(i.uniforms),
      vertexShader: i.vertexShader,
      fragmentShader: i.fragmentShader,
      side: Ht,
      blending: Qn
    });
    s.uniforms.tEquirect.value = t;
    const o = new Jt(r, s), a = t.minFilter;
    return t.minFilter === Mi && (t.minFilter = Sn), new wm(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  /**
   * Clears this cube render target.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {boolean} [color=true] - Whether the color buffer should be cleared or not.
   * @param {boolean} [depth=true] - Whether the depth buffer should be cleared or not.
   * @param {boolean} [stencil=true] - Whether the stencil buffer should be cleared or not.
   */
  clear(e, t = !0, i = !0, r = !0) {
    const s = e.getRenderTarget();
    for (let o = 0; o < 6; o++)
      e.setRenderTarget(this, o), e.clear(t, i, r);
    e.setRenderTarget(s);
  }
}
class br extends Ot {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Cm = { type: "move" };
class Ho {
  /**
   * Constructs a new XR controller.
   */
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  /**
   * Returns a group representing the hand space of the XR controller.
   *
   * @return {Group} A group representing the hand space of the XR controller.
   */
  getHandSpace() {
    return this._hand === null && (this._hand = new br(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  /**
   * Returns a group representing the target ray space of the XR controller.
   *
   * @return {Group} A group representing the target ray space of the XR controller.
   */
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new br(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new D(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new D()), this._targetRay;
  }
  /**
   * Returns a group representing the grip space of the XR controller.
   *
   * @return {Group} A group representing the grip space of the XR controller.
   */
  getGripSpace() {
    return this._grip === null && (this._grip = new br(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new D(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new D()), this._grip;
  }
  /**
   * Dispatches the given event to the groups representing
   * the different coordinate spaces of the XR controller.
   *
   * @param {Object} event - The event to dispatch.
   * @return {WebXRController} A reference to this instance.
   */
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  /**
   * Connects the controller with the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t)
        for (const i of e.hand.values())
          this._getHandJoint(t, i);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  /**
   * Disconnects the controller from the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  /**
   * Updates the controller with the given input source, XR frame and reference space.
   * This updates the transformations of the groups that represent the different
   * coordinate systems of the controller.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @param {XRFrame} frame - The XR frame.
   * @param {XRReferenceSpace} referenceSpace - The reference space.
   * @return {WebXRController} A reference to this instance.
   */
  update(e, t, i) {
    let r = null, s = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        o = !0;
        for (const v of e.hand.values()) {
          const m = t.getJointPose(v, i), p = this._getHandJoint(c, v);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = !0, p.jointRadius = m.radius), p.visible = m !== null;
        }
        const u = c.joints["index-finger-tip"], h = c.joints["thumb-tip"], d = u.position.distanceTo(h.position), f = 0.02, g = 5e-3;
        c.inputState.pinching && d > f + g ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !c.inputState.pinching && d <= f - g && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else
        l !== null && e.gripSpace && (s = t.getPose(e.gripSpace, i), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (r = t.getPose(e.targetRaySpace, i), r === null && s !== null && (r = s), r !== null && (a.matrix.fromArray(r.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(r.linearVelocity)) : a.hasLinearVelocity = !1, r.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(r.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Cm)));
    }
    return a !== null && (a.visible = r !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = o !== null), this;
  }
  /**
   * Returns a group representing the hand joint for the given input joint.
   *
   * @private
   * @param {Group} hand - The group representing the hand space.
   * @param {XRHandJoint} inputjoint - The XR frame.
   * @return {Group} A group representing the hand joint for the given input joint.
   */
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const i = new br();
      i.matrixAutoUpdate = !1, i.visible = !1, e.joints[t.jointName] = i, e.add(i);
    }
    return e.joints[t.jointName];
  }
}
class Pm extends Ot {
  /**
   * Constructs a new scene.
   */
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Gn(), this.environmentIntensity = 1, this.environmentRotation = new Gn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const Go = /* @__PURE__ */ new D(), Lm = /* @__PURE__ */ new D(), Dm = /* @__PURE__ */ new Fe();
class $n {
  /**
   * Constructs a new plane.
   *
   * @param {Vector3} [normal=(1,0,0)] - A unit length vector defining the normal of the plane.
   * @param {number} [constant=0] - The signed distance from the origin to the plane.
   */
  constructor(e = new D(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  /**
   * Sets the plane components by copying the given values.
   *
   * @param {Vector3} normal - The normal.
   * @param {number} constant - The constant.
   * @return {Plane} A reference to this plane.
   */
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  /**
   * Sets the plane components by defining `x`, `y`, `z` as the
   * plane normal and `w` as the constant.
   *
   * @param {number} x - The value for the normal's x component.
   * @param {number} y - The value for the normal's y component.
   * @param {number} z - The value for the normal's z component.
   * @param {number} w - The constant value.
   * @return {Plane} A reference to this plane.
   */
  setComponents(e, t, i, r) {
    return this.normal.set(e, t, i), this.constant = r, this;
  }
  /**
   * Sets the plane from the given normal and coplanar point (that is a point
   * that lies onto the plane).
   *
   * @param {Vector3} normal - The normal.
   * @param {Vector3} point - A coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  /**
   * Sets the plane from three coplanar points. The winding order is
   * assumed to be counter-clockwise, and determines the direction of
   * the plane normal.
   *
   * @param {Vector3} a - The first coplanar point.
   * @param {Vector3} b - The second coplanar point.
   * @param {Vector3} c - The third coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromCoplanarPoints(e, t, i) {
    const r = Go.subVectors(i, t).cross(Lm.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  /**
   * Copies the values of the given plane to this instance.
   *
   * @param {Plane} plane - The plane to copy.
   * @return {Plane} A reference to this plane.
   */
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  /**
   * Normalizes the plane normal and adjusts the constant accordingly.
   *
   * @return {Plane} A reference to this plane.
   */
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  /**
   * Negates both the plane normal and the constant.
   *
   * @return {Plane} A reference to this plane.
   */
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  /**
   * Returns the signed distance from the given point to this plane.
   *
   * @param {Vector3} point - The point to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  /**
   * Returns the signed distance from the given sphere to this plane.
   *
   * @param {Sphere} sphere - The sphere to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  /**
   * Projects a the given point onto the plane.
   *
   * @param {Vector3} point - The point to project.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The projected point on the plane.
   */
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  /**
   * Returns the intersection point of the passed line and the plane. Returns
   * `null` if the line does not intersect. Returns the line's starting point if
   * the line is coplanar with the plane.
   *
   * @param {Line3} line - The line to compute the intersection for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectLine(e, t) {
    const i = e.delta(Go), r = this.normal.dot(i);
    if (r === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const s = -(e.start.dot(this.normal) + this.constant) / r;
    return s < 0 || s > 1 ? null : t.copy(e.start).addScaledVector(i, s);
  }
  /**
   * Returns `true` if the given line segment intersects with (passes through) the plane.
   *
   * @param {Line3} line - The line to test.
   * @return {boolean} Whether the given line segment intersects with the plane or not.
   */
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), i = this.distanceToPoint(e.end);
    return t < 0 && i > 0 || i < 0 && t > 0;
  }
  /**
   * Returns `true` if the given bounding box intersects with the plane.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with the plane or not.
   */
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns `true` if the given bounding sphere intersects with the plane.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with the plane or not.
   */
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns a coplanar vector to the plane, by calculating the
   * projection of the normal at the origin onto the plane.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The coplanar point.
   */
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  /**
   * Apply a 4x4 matrix to the plane. The matrix must be an affine, homogeneous transform.
   *
   * The optional normal matrix can be pre-computed like so:
   * ```js
   * const optionalNormalMatrix = new THREE.Matrix3().getNormalMatrix( matrix );
   * ```
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @param {Matrix4} [optionalNormalMatrix] - A pre-computed normal matrix.
   * @return {Plane} A reference to this plane.
   */
  applyMatrix4(e, t) {
    const i = t || Dm.getNormalMatrix(e), r = this.coplanarPoint(Go).applyMatrix4(e), s = this.normal.applyMatrix3(i).normalize();
    return this.constant = -r.dot(s), this;
  }
  /**
   * Translates the plane by the distance defined by the given offset vector.
   * Note that this only affects the plane constant and will not affect the normal vector.
   *
   * @param {Vector3} offset - The offset vector.
   * @return {Plane} A reference to this plane.
   */
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  /**
   * Returns `true` if this plane is equal with the given one.
   *
   * @param {Plane} plane - The plane to test for equality.
   * @return {boolean} Whether this plane is equal with the given one.
   */
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  /**
   * Returns a new plane with copied values from this instance.
   *
   * @return {Plane} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
const fi = /* @__PURE__ */ new lo(), Ts = /* @__PURE__ */ new D();
class Ah {
  /**
   * Constructs a new frustum.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   */
  constructor(e = new $n(), t = new $n(), i = new $n(), r = new $n(), s = new $n(), o = new $n()) {
    this.planes = [e, t, i, r, s, o];
  }
  /**
   * Sets the frustum planes by copying the given planes.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   * @return {Frustum} A reference to this frustum.
   */
  set(e, t, i, r, s, o) {
    const a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(i), a[3].copy(r), a[4].copy(s), a[5].copy(o), this;
  }
  /**
   * Copies the values of the given frustum to this instance.
   *
   * @param {Frustum} frustum - The frustum to copy.
   * @return {Frustum} A reference to this frustum.
   */
  copy(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++)
      t[i].copy(e.planes[i]);
    return this;
  }
  /**
   * Sets the frustum planes from the given projection matrix.
   *
   * @param {Matrix4} m - The projection matrix.
   * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} coordinateSystem - The coordinate system.
   * @return {Frustum} A reference to this frustum.
   */
  setFromProjectionMatrix(e, t = On) {
    const i = this.planes, r = e.elements, s = r[0], o = r[1], a = r[2], l = r[3], c = r[4], u = r[5], h = r[6], d = r[7], f = r[8], g = r[9], v = r[10], m = r[11], p = r[12], A = r[13], E = r[14], S = r[15];
    if (i[0].setComponents(l - s, d - c, m - f, S - p).normalize(), i[1].setComponents(l + s, d + c, m + f, S + p).normalize(), i[2].setComponents(l + o, d + u, m + g, S + A).normalize(), i[3].setComponents(l - o, d - u, m - g, S - A).normalize(), i[4].setComponents(l - a, d - h, m - v, S - E).normalize(), t === On)
      i[5].setComponents(l + a, d + h, m + v, S + E).normalize();
    else if (t === $s)
      i[5].setComponents(a, h, v, E).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  /**
   * Returns `true` if the 3D object's bounding sphere is intersecting this frustum.
   *
   * Note that the 3D object must have a geometry so that the bounding sphere can be calculated.
   *
   * @param {Object3D} object - The 3D object to test.
   * @return {boolean} Whether the 3D object's bounding sphere is intersecting this frustum or not.
   */
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(fi);
  }
  /**
   * Returns `true` if the given sprite is intersecting this frustum.
   *
   * @param {Sprite} sprite - The sprite to test.
   * @return {boolean} Whether the sprite is intersecting this frustum or not.
   */
  intersectsSprite(e) {
    return fi.center.set(0, 0, 0), fi.radius = 0.7071067811865476, fi.applyMatrix4(e.matrixWorld), this.intersectsSphere(fi);
  }
  /**
   * Returns `true` if the given bounding sphere is intersecting this frustum.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the bounding sphere is intersecting this frustum or not.
   */
  intersectsSphere(e) {
    const t = this.planes, i = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++)
      if (t[s].distanceToPoint(i) < r)
        return !1;
    return !0;
  }
  /**
   * Returns `true` if the given bounding box is intersecting this frustum.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box is intersecting this frustum or not.
   */
  intersectsBox(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) {
      const r = t[i];
      if (Ts.x = r.normal.x > 0 ? e.max.x : e.min.x, Ts.y = r.normal.y > 0 ? e.max.y : e.min.y, Ts.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Ts) < 0)
        return !1;
    }
    return !0;
  }
  /**
   * Returns `true` if the given point lies within the frustum.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the point lies within this frustum or not.
   */
  containsPoint(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++)
      if (t[i].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  /**
   * Returns a new frustum with copied values from this instance.
   *
   * @return {Frustum} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class wh extends ts {
  /**
   * Constructs a new line basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new je(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
const Ks = /* @__PURE__ */ new D(), Js = /* @__PURE__ */ new D(), Mc = /* @__PURE__ */ new at(), Tr = /* @__PURE__ */ new Ml(), bs = /* @__PURE__ */ new lo(), Vo = /* @__PURE__ */ new D(), Sc = /* @__PURE__ */ new D();
class Im extends Ot {
  /**
   * Constructs a new line.
   *
   * @param {BufferGeometry} [geometry] - The line geometry.
   * @param {Material|Array<Material>} [material] - The line material.
   */
  constructor(e = new Qt(), t = new wh()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  /**
   * Computes an array of distance values which are necessary for rendering dashed lines.
   * For each vertex in the geometry, the method calculates the cumulative length from the
   * current point to the very beginning of the line.
   *
   * @return {Line} A reference to this line.
   */
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, i = [0];
      for (let r = 1, s = t.count; r < s; r++)
        Ks.fromBufferAttribute(t, r - 1), Js.fromBufferAttribute(t, r), i[r] = i[r - 1], i[r] += Ks.distanceTo(Js);
      e.setAttribute("lineDistance", new It(i, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(e, t) {
    const i = this.geometry, r = this.matrixWorld, s = e.params.Line.threshold, o = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), bs.copy(i.boundingSphere), bs.applyMatrix4(r), bs.radius += s, e.ray.intersectsSphere(bs) === !1) return;
    Mc.copy(r).invert(), Tr.copy(e.ray).applyMatrix4(Mc);
    const a = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, u = i.index, d = i.attributes.position;
    if (u !== null) {
      const f = Math.max(0, o.start), g = Math.min(u.count, o.start + o.count);
      for (let v = f, m = g - 1; v < m; v += c) {
        const p = u.getX(v), A = u.getX(v + 1), E = As(this, e, Tr, l, p, A, v);
        E && t.push(E);
      }
      if (this.isLineLoop) {
        const v = u.getX(g - 1), m = u.getX(f), p = As(this, e, Tr, l, v, m, g - 1);
        p && t.push(p);
      }
    } else {
      const f = Math.max(0, o.start), g = Math.min(d.count, o.start + o.count);
      for (let v = f, m = g - 1; v < m; v += c) {
        const p = As(this, e, Tr, l, v, v + 1, v);
        p && t.push(p);
      }
      if (this.isLineLoop) {
        const v = As(this, e, Tr, l, g - 1, f, g - 1);
        v && t.push(v);
      }
    }
  }
  /**
   * Sets the values of {@link Line#morphTargetDictionary} and {@link Line#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      const r = t[i[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
}
function As(n, e, t, i, r, s, o) {
  const a = n.geometry.attributes.position;
  if (Ks.fromBufferAttribute(a, r), Js.fromBufferAttribute(a, s), t.distanceSqToSegment(Ks, Js, Vo, Sc) > i) return;
  Vo.applyMatrix4(n.matrixWorld);
  const c = e.ray.origin.distanceTo(Vo);
  if (!(c < e.near || c > e.far))
    return {
      distance: c,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Sc.clone().applyMatrix4(n.matrixWorld),
      index: o,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: n
    };
}
const Ec = /* @__PURE__ */ new D(), Tc = /* @__PURE__ */ new D();
class Um extends Im {
  /**
   * Constructs a new line segments.
   *
   * @param {BufferGeometry} [geometry] - The line geometry.
   * @param {Material|Array<Material>} [material] - The line material.
   */
  constructor(e, t) {
    super(e, t), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, i = [];
      for (let r = 0, s = t.count; r < s; r += 2)
        Ec.fromBufferAttribute(t, r), Tc.fromBufferAttribute(t, r + 1), i[r] = r === 0 ? 0 : i[r - 1], i[r + 1] = i[r] + Ec.distanceTo(Tc);
      e.setAttribute("lineDistance", new It(i, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Rh extends Gt {
  /**
   * Constructs a new depth texture.
   *
   * @param {number} width - The width of the texture.
   * @param {number} height - The height of the texture.
   * @param {number} [type=UnsignedIntType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {number} [format=DepthFormat] - The texture format.
   */
  constructor(e, t, i = wi, r, s, o, a = _n, l = _n, c, u = Vr) {
    if (u !== Vr && u !== Wr)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    super(null, r, s, o, a, l, u, i, c), this.isDepthTexture = !0, this.image = { width: e, height: t }, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new yl(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
class An {
  /**
   * Constructs a new curve.
   */
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor.
   *
   * @abstract
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor. Unlike {@link Curve#getPoint}, this method honors the length
   * of the curve which equidistant samples.
   *
   * @param {number} u - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPointAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getPoint(i, t);
  }
  /**
   * This method samples the curve via {@link Curve#getPoint} and returns an array of points representing
   * the curve shape.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++)
      t.push(this.getPoint(i / e));
    return t;
  }
  // Get sequence of points using getPointAt( u )
  /**
   * This method samples the curve via {@link Curve#getPointAt} and returns an array of points representing
   * the curve shape. Unlike {@link Curve#getPoints}, this method returns equi-spaced points across the entire
   * curve.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getSpacedPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++)
      t.push(this.getPointAt(i / e));
    return t;
  }
  /**
   * Returns the total arc length of the curve.
   *
   * @return {number} The length of the curve.
   */
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  /**
   * Returns an array of cumulative segment lengths of the curve.
   *
   * @param {number} [divisions=this.arcLengthDivisions] - The number of divisions.
   * @return {Array<number>} An array holding the cumulative segment lengths.
   */
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const t = [];
    let i, r = this.getPoint(0), s = 0;
    t.push(0);
    for (let o = 1; o <= e; o++)
      i = this.getPoint(o / e), s += i.distanceTo(r), t.push(s), r = i;
    return this.cacheArcLengths = t, t;
  }
  /**
   * Update the cumulative segment distance cache. The method must be called
   * every time curve parameters are changed. If an updated curve is part of a
   * composed curve like {@link CurvePath}, this method must be called on the
   * composed curve, too.
   */
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  /**
   * Given an interpolation factor in the range `[0,1]`, this method returns an updated
   * interpolation factor in the same range that can be ued to sample equidistant points
   * from a curve.
   *
   * @param {number} u - The interpolation factor.
   * @param {?number} distance - An optional distance on the curve.
   * @return {number} The updated interpolation factor.
   */
  getUtoTmapping(e, t = null) {
    const i = this.getLengths();
    let r = 0;
    const s = i.length;
    let o;
    t ? o = t : o = e * i[s - 1];
    let a = 0, l = s - 1, c;
    for (; a <= l; )
      if (r = Math.floor(a + (l - a) / 2), c = i[r] - o, c < 0)
        a = r + 1;
      else if (c > 0)
        l = r - 1;
      else {
        l = r;
        break;
      }
    if (r = l, i[r] === o)
      return r / (s - 1);
    const u = i[r], d = i[r + 1] - u, f = (o - u) / d;
    return (r + f) / (s - 1);
  }
  /**
   * Returns a unit vector tangent for the given interpolation factor.
   * If the derived curve does not implement its tangent derivation,
   * two points a small delta apart will be used to find its gradient
   * which seems to give a reasonable approximation.
   *
   * @param {number} t - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   */
  getTangent(e, t) {
    let r = e - 1e-4, s = e + 1e-4;
    r < 0 && (r = 0), s > 1 && (s = 1);
    const o = this.getPoint(r), a = this.getPoint(s), l = t || (o.isVector2 ? new ce() : new D());
    return l.copy(a).sub(o).normalize(), l;
  }
  /**
   * Same as {@link Curve#getTangent} but with equidistant samples.
   *
   * @param {number} u - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   * @see {@link Curve#getPointAt}
   */
  getTangentAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getTangent(i, t);
  }
  /**
   * Generates the Frenet Frames. Requires a curve definition in 3D space. Used
   * in geometries like {@link TubeGeometry} or {@link ExtrudeGeometry}.
   *
   * @param {number} segments - The number of segments.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @return {{tangents: Array<Vector3>, normals: Array<Vector3>, binormals: Array<Vector3>}} The Frenet Frames.
   */
  computeFrenetFrames(e, t = !1) {
    const i = new D(), r = [], s = [], o = [], a = new D(), l = new at();
    for (let f = 0; f <= e; f++) {
      const g = f / e;
      r[f] = this.getTangentAt(g, new D());
    }
    s[0] = new D(), o[0] = new D();
    let c = Number.MAX_VALUE;
    const u = Math.abs(r[0].x), h = Math.abs(r[0].y), d = Math.abs(r[0].z);
    u <= c && (c = u, i.set(1, 0, 0)), h <= c && (c = h, i.set(0, 1, 0)), d <= c && i.set(0, 0, 1), a.crossVectors(r[0], i).normalize(), s[0].crossVectors(r[0], a), o[0].crossVectors(r[0], s[0]);
    for (let f = 1; f <= e; f++) {
      if (s[f] = s[f - 1].clone(), o[f] = o[f - 1].clone(), a.crossVectors(r[f - 1], r[f]), a.length() > Number.EPSILON) {
        a.normalize();
        const g = Math.acos(He(r[f - 1].dot(r[f]), -1, 1));
        s[f].applyMatrix4(l.makeRotationAxis(a, g));
      }
      o[f].crossVectors(r[f], s[f]);
    }
    if (t === !0) {
      let f = Math.acos(He(s[0].dot(s[e]), -1, 1));
      f /= e, r[0].dot(a.crossVectors(s[0], s[e])) > 0 && (f = -f);
      for (let g = 1; g <= e; g++)
        s[g].applyMatrix4(l.makeRotationAxis(r[g], f * g)), o[g].crossVectors(r[g], s[g]);
    }
    return {
      tangents: r,
      normals: s,
      binormals: o
    };
  }
  /**
   * Returns a new curve with copied values from this instance.
   *
   * @return {Curve} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given curve to this instance.
   *
   * @param {Curve} source - The curve to copy.
   * @return {Curve} A reference to this curve.
   */
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
  /**
   * Serializes the curve into JSON.
   *
   * @return {Object} A JSON object representing the serialized curve.
   * @see {@link ObjectLoader#parse}
   */
  toJSON() {
    const e = {
      metadata: {
        version: 4.6,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  /**
   * Deserializes the curve from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized curve.
   * @return {Curve} A reference to this curve.
   */
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
}
class co extends An {
  /**
   * Constructs a new ellipse curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [xRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [yRadius=1] - The radius of the ellipse in the y direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   */
  constructor(e = 0, t = 0, i = 1, r = 1, s = 0, o = Math.PI * 2, a = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = i, this.yRadius = r, this.aStartAngle = s, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new ce()) {
    const i = t, r = Math.PI * 2;
    let s = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(s) < Number.EPSILON;
    for (; s < 0; ) s += r;
    for (; s > r; ) s -= r;
    s < Number.EPSILON && (o ? s = 0 : s = r), this.aClockwise === !0 && !o && (s === r ? s = -r : s = s - r);
    const a = this.aStartAngle + e * s;
    let l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const u = Math.cos(this.aRotation), h = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY;
      l = d * u - f * h + this.aX, c = d * h + f * u + this.aY;
    }
    return i.set(l, c);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}
class Nm extends co {
  /**
   * Constructs a new arc curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [aRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   */
  constructor(e, t, i, r, s, o) {
    super(e, t, i, i, r, s, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Sl() {
  let n = 0, e = 0, t = 0, i = 0;
  function r(s, o, a, l) {
    n = s, e = a, t = -3 * s + 3 * o - 2 * a - l, i = 2 * s - 2 * o + a + l;
  }
  return {
    initCatmullRom: function(s, o, a, l, c) {
      r(o, a, c * (a - s), c * (l - o));
    },
    initNonuniformCatmullRom: function(s, o, a, l, c, u, h) {
      let d = (o - s) / c - (a - s) / (c + u) + (a - o) / u, f = (a - o) / u - (l - o) / (u + h) + (l - a) / h;
      d *= u, f *= u, r(o, a, d, f);
    },
    calc: function(s) {
      const o = s * s, a = o * s;
      return n + e * s + t * o + i * a;
    }
  };
}
const ws = /* @__PURE__ */ new D(), Wo = /* @__PURE__ */ new Sl(), Xo = /* @__PURE__ */ new Sl(), qo = /* @__PURE__ */ new Sl();
class Ch extends An {
  /**
   * Constructs a new Catmull-Rom curve.
   *
   * @param {Array<Vector3>} [points] - An array of 3D points defining the curve.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @param {('centripetal'|'chordal'|'catmullrom')} [curveType='centripetal'] - The curve type.
   * @param {number} [tension=0.5] - Tension of the curve.
   */
  constructor(e = [], t = !1, i = "centripetal", r = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = i, this.tension = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new D()) {
    const i = t, r = this.points, s = r.length, o = (s - (this.closed ? 0 : 1)) * e;
    let a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / s) + 1) * s : l === 0 && a === s - 1 && (a = s - 2, l = 1);
    let c, u;
    this.closed || a > 0 ? c = r[(a - 1) % s] : (ws.subVectors(r[0], r[1]).add(r[0]), c = ws);
    const h = r[a % s], d = r[(a + 1) % s];
    if (this.closed || a + 2 < s ? u = r[(a + 2) % s] : (ws.subVectors(r[s - 1], r[s - 2]).add(r[s - 1]), u = ws), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(h), f), v = Math.pow(h.distanceToSquared(d), f), m = Math.pow(d.distanceToSquared(u), f);
      v < 1e-4 && (v = 1), g < 1e-4 && (g = v), m < 1e-4 && (m = v), Wo.initNonuniformCatmullRom(c.x, h.x, d.x, u.x, g, v, m), Xo.initNonuniformCatmullRom(c.y, h.y, d.y, u.y, g, v, m), qo.initNonuniformCatmullRom(c.z, h.z, d.z, u.z, g, v, m);
    } else this.curveType === "catmullrom" && (Wo.initCatmullRom(c.x, h.x, d.x, u.x, this.tension), Xo.initCatmullRom(c.y, h.y, d.y, u.y, this.tension), qo.initCatmullRom(c.z, h.z, d.z, u.z, this.tension));
    return i.set(
      Wo.calc(l),
      Xo.calc(l),
      qo.calc(l)
    ), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(new D().fromArray(r));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
}
function bc(n, e, t, i, r) {
  const s = (i - e) * 0.5, o = (r - t) * 0.5, a = n * n, l = n * a;
  return (2 * t - 2 * i + s + o) * l + (-3 * t + 3 * i - 2 * s - o) * a + s * n + t;
}
function Om(n, e) {
  const t = 1 - n;
  return t * t * e;
}
function Fm(n, e) {
  return 2 * (1 - n) * n * e;
}
function Bm(n, e) {
  return n * n * e;
}
function Lr(n, e, t, i) {
  return Om(n, e) + Fm(n, t) + Bm(n, i);
}
function zm(n, e) {
  const t = 1 - n;
  return t * t * t * e;
}
function km(n, e) {
  const t = 1 - n;
  return 3 * t * t * n * e;
}
function Hm(n, e) {
  return 3 * (1 - n) * n * n * e;
}
function Gm(n, e) {
  return n * n * n * e;
}
function Dr(n, e, t, i, r) {
  return zm(n, e) + km(n, t) + Hm(n, i) + Gm(n, r);
}
class Ph extends An {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The first control point.
   * @param {Vector2} [v2] - The second control point.
   * @param {Vector2} [v3] - The end point.
   */
  constructor(e = new ce(), t = new ce(), i = new ce(), r = new ce()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new ce()) {
    const i = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return i.set(
      Dr(e, r.x, s.x, o.x, a.x),
      Dr(e, r.y, s.y, o.y, a.y)
    ), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class Vm extends An {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The first control point.
   * @param {Vector3} [v2] - The second control point.
   * @param {Vector3} [v3] - The end point.
   */
  constructor(e = new D(), t = new D(), i = new D(), r = new D()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new D()) {
    const i = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return i.set(
      Dr(e, r.x, s.x, o.x, a.x),
      Dr(e, r.y, s.y, o.y, a.y),
      Dr(e, r.z, s.z, o.z, a.z)
    ), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class El extends An {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector2} [v1] - The start point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(e = new ce(), t = new ce()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the line.
   */
  getPoint(e, t = new ce()) {
    const i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new ce()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Wm extends An {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector3} [v1] - The start point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(e = new D(), t = new D()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the line.
   */
  getPoint(e, t = new D()) {
    const i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new D()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Lh extends An {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The control point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(e = new ce(), t = new ce(), i = new ce()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new ce()) {
    const i = t, r = this.v0, s = this.v1, o = this.v2;
    return i.set(
      Lr(e, r.x, s.x, o.x),
      Lr(e, r.y, s.y, o.y)
    ), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Xm extends An {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The control point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(e = new D(), t = new D(), i = new D()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new D()) {
    const i = t, r = this.v0, s = this.v1, o = this.v2;
    return i.set(
      Lr(e, r.x, s.x, o.x),
      Lr(e, r.y, s.y, o.y),
      Lr(e, r.z, s.z, o.z)
    ), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Dh extends An {
  /**
   * Constructs a new 2D spline curve.
   *
   * @param {Array<Vector2>} [points] -  An array of 2D points defining the curve.
   */
  constructor(e = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new ce()) {
    const i = t, r = this.points, s = (r.length - 1) * e, o = Math.floor(s), a = s - o, l = r[o === 0 ? o : o - 1], c = r[o], u = r[o > r.length - 2 ? r.length - 1 : o + 1], h = r[o > r.length - 3 ? r.length - 1 : o + 2];
    return i.set(
      bc(a, l.x, c.x, u.x, h.x),
      bc(a, l.y, c.y, u.y, h.y)
    ), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(new ce().fromArray(r));
    }
    return this;
  }
}
var ja = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: Nm,
  CatmullRomCurve3: Ch,
  CubicBezierCurve: Ph,
  CubicBezierCurve3: Vm,
  EllipseCurve: co,
  LineCurve: El,
  LineCurve3: Wm,
  QuadraticBezierCurve: Lh,
  QuadraticBezierCurve3: Xm,
  SplineCurve: Dh
});
class qm extends An {
  /**
   * Constructs a new curve path.
   */
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
  }
  /**
   * Adds a curve to this curve path.
   *
   * @param {Curve} curve - The curve to add.
   */
  add(e) {
    this.curves.push(e);
  }
  /**
   * Adds a line curve to close the path.
   *
   * @return {CurvePath} A reference to this curve path.
   */
  closePath() {
    const e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(t)) {
      const i = e.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new ja[i](t, e));
    }
    return this;
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definitions)
   * for the given interpolation factor.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {?(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPoint(e, t) {
    const i = e * this.getLength(), r = this.getCurveLengths();
    let s = 0;
    for (; s < r.length; ) {
      if (r[s] >= i) {
        const o = r[s] - i, a = this.curves[s], l = a.getLength(), c = l === 0 ? 0 : 1 - o / l;
        return a.getPointAt(c, t);
      }
      s++;
    }
    return null;
  }
  getLength() {
    const e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
  }
  /**
   * Returns list of cumulative curve lengths of the defined curves.
   *
   * @return {Array<number>} The curve lengths.
   */
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const e = [];
    let t = 0;
    for (let i = 0, r = this.curves.length; i < r; i++)
      t += this.curves[i].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    const t = [];
    for (let i = 0; i <= e; i++)
      t.push(this.getPoint(i / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    const t = [];
    let i;
    for (let r = 0, s = this.curves; r < s.length; r++) {
      const o = s[r], a = o.isEllipseCurve ? e * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? e * o.points.length : e, l = o.getPoints(a);
      for (let c = 0; c < l.length; c++) {
        const u = l[c];
        i && i.equals(u) || (t.push(u), i = u);
      }
    }
    return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
  }
  copy(e) {
    super.copy(e), this.curves = [];
    for (let t = 0, i = e.curves.length; t < i; t++) {
      const r = e.curves[t];
      this.curves.push(r.clone());
    }
    return this.autoClose = e.autoClose, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, i = this.curves.length; t < i; t++) {
      const r = this.curves[t];
      e.curves.push(r.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, i = e.curves.length; t < i; t++) {
      const r = e.curves[t];
      this.curves.push(new ja[r.type]().fromJSON(r));
    }
    return this;
  }
}
class Ac extends qm {
  /**
   * Constructs a new path.
   *
   * @param {Array<Vector2>} [points] - An array of 2D points defining the path.
   */
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new ce(), e && this.setFromPoints(e);
  }
  /**
   * Creates a path from the given list of points. The points are added
   * to the path as instances of {@link LineCurve}.
   *
   * @param {Array<Vector2>} points - An array of 2D points.
   * @return {Path} A reference to this path.
   */
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let t = 1, i = e.length; t < i; t++)
      this.lineTo(e[t].x, e[t].y);
    return this;
  }
  /**
   * Moves {@link Path#currentPoint} to the given point.
   *
   * @param {number} x - The x coordinate.
   * @param {number} y - The y coordinate.
   * @return {Path} A reference to this path.
   */
  moveTo(e, t) {
    return this.currentPoint.set(e, t), this;
  }
  /**
   * Adds an instance of {@link LineCurve} to the path by connecting
   * the current point with the given one.
   *
   * @param {number} x - The x coordinate of the end point.
   * @param {number} y - The y coordinate of the end point.
   * @return {Path} A reference to this path.
   */
  lineTo(e, t) {
    const i = new El(this.currentPoint.clone(), new ce(e, t));
    return this.curves.push(i), this.currentPoint.set(e, t), this;
  }
  /**
   * Adds an instance of {@link QuadraticBezierCurve} to the path by connecting
   * the current point with the given one.
   *
   * @param {number} aCPx - The x coordinate of the control point.
   * @param {number} aCPy - The y coordinate of the control point.
   * @param {number} aX - The x coordinate of the end point.
   * @param {number} aY - The y coordinate of the end point.
   * @return {Path} A reference to this path.
   */
  quadraticCurveTo(e, t, i, r) {
    const s = new Lh(
      this.currentPoint.clone(),
      new ce(e, t),
      new ce(i, r)
    );
    return this.curves.push(s), this.currentPoint.set(i, r), this;
  }
  /**
   * Adds an instance of {@link CubicBezierCurve} to the path by connecting
   * the current point with the given one.
   *
   * @param {number} aCP1x - The x coordinate of the first control point.
   * @param {number} aCP1y - The y coordinate of the first control point.
   * @param {number} aCP2x - The x coordinate of the second control point.
   * @param {number} aCP2y - The y coordinate of the second control point.
   * @param {number} aX - The x coordinate of the end point.
   * @param {number} aY - The y coordinate of the end point.
   * @return {Path} A reference to this path.
   */
  bezierCurveTo(e, t, i, r, s, o) {
    const a = new Ph(
      this.currentPoint.clone(),
      new ce(e, t),
      new ce(i, r),
      new ce(s, o)
    );
    return this.curves.push(a), this.currentPoint.set(s, o), this;
  }
  /**
   * Adds an instance of {@link SplineCurve} to the path by connecting
   * the current point with the given list of points.
   *
   * @param {Array<Vector2>} pts - An array of points in 2D space.
   * @return {Path} A reference to this path.
   */
  splineThru(e) {
    const t = [this.currentPoint.clone()].concat(e), i = new Dh(t);
    return this.curves.push(i), this.currentPoint.copy(e[e.length - 1]), this;
  }
  /**
   * Adds an arc as an instance of {@link EllipseCurve} to the path, positioned relative
   * to the current point.
   *
   * @param {number} aX - The x coordinate of the center of the arc offsetted from the previous curve.
   * @param {number} aY - The y coordinate of the center of the arc offsetted from the previous curve.
   * @param {number} aRadius - The radius of the arc.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the arc clockwise or not.
   * @return {Path} A reference to this path.
   */
  arc(e, t, i, r, s, o) {
    const a = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(
      e + a,
      t + l,
      i,
      r,
      s,
      o
    ), this;
  }
  /**
   * Adds an absolutely positioned arc as an instance of {@link EllipseCurve} to the path.
   *
   * @param {number} aX - The x coordinate of the center of the arc.
   * @param {number} aY - The y coordinate of the center of the arc.
   * @param {number} aRadius - The radius of the arc.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the arc clockwise or not.
   * @return {Path} A reference to this path.
   */
  absarc(e, t, i, r, s, o) {
    return this.absellipse(e, t, i, i, r, s, o), this;
  }
  /**
   * Adds an ellipse as an instance of {@link EllipseCurve} to the path, positioned relative
   * to the current point
   *
   * @param {number} aX - The x coordinate of the center of the ellipse offsetted from the previous curve.
   * @param {number} aY - The y coordinate of the center of the ellipse offsetted from the previous curve.
   * @param {number} xRadius - The radius of the ellipse in the x axis.
   * @param {number} yRadius - The radius of the ellipse in the y axis.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the ellipse clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   * @return {Path} A reference to this path.
   */
  ellipse(e, t, i, r, s, o, a, l) {
    const c = this.currentPoint.x, u = this.currentPoint.y;
    return this.absellipse(e + c, t + u, i, r, s, o, a, l), this;
  }
  /**
   * Adds an absolutely positioned ellipse as an instance of {@link EllipseCurve} to the path.
   *
   * @param {number} aX - The x coordinate of the absolute center of the ellipse.
   * @param {number} aY - The y coordinate of the absolute center of the ellipse.
   * @param {number} xRadius - The radius of the ellipse in the x axis.
   * @param {number} yRadius - The radius of the ellipse in the y axis.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the ellipse clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   * @return {Path} A reference to this path.
   */
  absellipse(e, t, i, r, s, o, a, l) {
    const c = new co(e, t, i, r, s, o, a, l);
    if (this.curves.length > 0) {
      const h = c.getPoint(0);
      h.equals(this.currentPoint) || this.lineTo(h.x, h.y);
    }
    this.curves.push(c);
    const u = c.getPoint(1);
    return this.currentPoint.copy(u), this;
  }
  copy(e) {
    return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.currentPoint = this.currentPoint.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
  }
}
class uo extends Qt {
  /**
   * Constructs a new cylinder geometry.
   *
   * @param {number} [radiusTop=1] - Radius of the cylinder at the top.
   * @param {number} [radiusBottom=1] - Radius of the cylinder at the bottom.
   * @param {number} [height=1] - Height of the cylinder.
   * @param {number} [radialSegments=32] - Number of segmented faces around the circumference of the cylinder.
   * @param {number} [heightSegments=1] - Number of rows of faces along the height of the cylinder.
   * @param {boolean} [openEnded=false] - Whether the base of the cylinder is open or capped.
   * @param {number} [thetaStart=0] - Start angle for first segment, in radians.
   * @param {number} [thetaLength=Math.PI*2] - The central angle, often called theta, of the circular sector, in radians.
   * The default value results in a complete cylinder.
   */
  constructor(e = 1, t = 1, i = 1, r = 32, s = 1, o = !1, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: e,
      radiusBottom: t,
      height: i,
      radialSegments: r,
      heightSegments: s,
      openEnded: o,
      thetaStart: a,
      thetaLength: l
    };
    const c = this;
    r = Math.floor(r), s = Math.floor(s);
    const u = [], h = [], d = [], f = [];
    let g = 0;
    const v = [], m = i / 2;
    let p = 0;
    A(), o === !1 && (e > 0 && E(!0), t > 0 && E(!1)), this.setIndex(u), this.setAttribute("position", new It(h, 3)), this.setAttribute("normal", new It(d, 3)), this.setAttribute("uv", new It(f, 2));
    function A() {
      const S = new D(), O = new D();
      let L = 0;
      const w = (t - e) / i;
      for (let U = 0; U <= s; U++) {
        const b = [], y = U / s, x = y * (t - e) + e;
        for (let C = 0; C <= r; C++) {
          const P = C / r, N = P * l + a, G = Math.sin(N), F = Math.cos(N);
          O.x = x * G, O.y = -y * i + m, O.z = x * F, h.push(O.x, O.y, O.z), S.set(G, w, F).normalize(), d.push(S.x, S.y, S.z), f.push(P, 1 - y), b.push(g++);
        }
        v.push(b);
      }
      for (let U = 0; U < r; U++)
        for (let b = 0; b < s; b++) {
          const y = v[b][U], x = v[b + 1][U], C = v[b + 1][U + 1], P = v[b][U + 1];
          (e > 0 || b !== 0) && (u.push(y, x, P), L += 3), (t > 0 || b !== s - 1) && (u.push(x, C, P), L += 3);
        }
      c.addGroup(p, L, 0), p += L;
    }
    function E(S) {
      const O = g, L = new ce(), w = new D();
      let U = 0;
      const b = S === !0 ? e : t, y = S === !0 ? 1 : -1;
      for (let C = 1; C <= r; C++)
        h.push(0, m * y, 0), d.push(0, y, 0), f.push(0.5, 0.5), g++;
      const x = g;
      for (let C = 0; C <= r; C++) {
        const N = C / r * l + a, G = Math.cos(N), F = Math.sin(N);
        w.x = b * F, w.y = m * y, w.z = b * G, h.push(w.x, w.y, w.z), d.push(0, y, 0), L.x = G * 0.5 + 0.5, L.y = F * 0.5 * y + 0.5, f.push(L.x, L.y), g++;
      }
      for (let C = 0; C < r; C++) {
        const P = O + C, N = x + C;
        S === !0 ? u.push(N, N + 1, P) : u.push(N + 1, N, P), U += 3;
      }
      c.addGroup(p, U, S === !0 ? 1 : 2), p += U;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {CylinderGeometry} A new instance.
   */
  static fromJSON(e) {
    return new uo(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class gr extends Ac {
  /**
   * Constructs a new shape.
   *
   * @param {Array<Vector2>} [points] - An array of 2D points defining the shape.
   */
  constructor(e) {
    super(e), this.uuid = pr(), this.type = "Shape", this.holes = [];
  }
  /**
   * Returns an array representing each contour of the holes
   * as a list of 2D points.
   *
   * @param {number} divisions - The fineness of the result.
   * @return {Array<Array<Vector2>>} The holes as a series of 2D points.
   */
  getPointsHoles(e) {
    const t = [];
    for (let i = 0, r = this.holes.length; i < r; i++)
      t[i] = this.holes[i].getPoints(e);
    return t;
  }
  // get points of shape and holes (keypoints based on segments parameter)
  /**
   * Returns an object that holds contour data for the shape and its holes as
   * arrays of 2D points.
   *
   * @param {number} divisions - The fineness of the result.
   * @return {{shape:Array<Vector2>,holes:Array<Array<Vector2>>}} An object with contour data.
   */
  extractPoints(e) {
    return {
      shape: this.getPoints(e),
      holes: this.getPointsHoles(e)
    };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, i = e.holes.length; t < i; t++) {
      const r = e.holes[t];
      this.holes.push(r.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, i = this.holes.length; t < i; t++) {
      const r = this.holes[t];
      e.holes.push(r.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, i = e.holes.length; t < i; t++) {
      const r = e.holes[t];
      this.holes.push(new Ac().fromJSON(r));
    }
    return this;
  }
}
function Ym(n, e, t = 2) {
  const i = e && e.length, r = i ? e[0] * t : n.length;
  let s = Ih(n, 0, r, t, !0);
  const o = [];
  if (!s || s.next === s.prev) return o;
  let a, l, c;
  if (i && (s = Jm(n, e, s, t)), n.length > 80 * t) {
    a = 1 / 0, l = 1 / 0;
    let u = -1 / 0, h = -1 / 0;
    for (let d = t; d < r; d += t) {
      const f = n[d], g = n[d + 1];
      f < a && (a = f), g < l && (l = g), f > u && (u = f), g > h && (h = g);
    }
    c = Math.max(u - a, h - l), c = c !== 0 ? 32767 / c : 0;
  }
  return qr(s, o, t, a, l, c, 0), o;
}
function Ih(n, e, t, i, r) {
  let s;
  if (r === cg(n, e, t, i) > 0)
    for (let o = e; o < t; o += i) s = wc(o / i | 0, n[o], n[o + 1], s);
  else
    for (let o = t - i; o >= e; o -= i) s = wc(o / i | 0, n[o], n[o + 1], s);
  return s && hr(s, s.next) && (Zr(s), s = s.next), s;
}
function Pi(n, e) {
  if (!n) return n;
  e || (e = n);
  let t = n, i;
  do
    if (i = !1, !t.steiner && (hr(t, t.next) || ft(t.prev, t, t.next) === 0)) {
      if (Zr(t), t = e = t.prev, t === t.next) break;
      i = !0;
    } else
      t = t.next;
  while (i || t !== e);
  return e;
}
function qr(n, e, t, i, r, s, o) {
  if (!n) return;
  !o && s && ig(n, i, r, s);
  let a = n;
  for (; n.prev !== n.next; ) {
    const l = n.prev, c = n.next;
    if (s ? $m(n, i, r, s) : Zm(n)) {
      e.push(l.i, n.i, c.i), Zr(n), n = c.next, a = c.next;
      continue;
    }
    if (n = c, n === a) {
      o ? o === 1 ? (n = jm(Pi(n), e), qr(n, e, t, i, r, s, 2)) : o === 2 && Km(n, e, t, i, r, s) : qr(Pi(n), e, t, i, r, s, 1);
      break;
    }
  }
}
function Zm(n) {
  const e = n.prev, t = n, i = n.next;
  if (ft(e, t, i) >= 0) return !1;
  const r = e.x, s = t.x, o = i.x, a = e.y, l = t.y, c = i.y, u = Math.min(r, s, o), h = Math.min(a, l, c), d = Math.max(r, s, o), f = Math.max(a, l, c);
  let g = i.next;
  for (; g !== e; ) {
    if (g.x >= u && g.x <= d && g.y >= h && g.y <= f && Ar(r, a, s, l, o, c, g.x, g.y) && ft(g.prev, g, g.next) >= 0) return !1;
    g = g.next;
  }
  return !0;
}
function $m(n, e, t, i) {
  const r = n.prev, s = n, o = n.next;
  if (ft(r, s, o) >= 0) return !1;
  const a = r.x, l = s.x, c = o.x, u = r.y, h = s.y, d = o.y, f = Math.min(a, l, c), g = Math.min(u, h, d), v = Math.max(a, l, c), m = Math.max(u, h, d), p = Ka(f, g, e, t, i), A = Ka(v, m, e, t, i);
  let E = n.prevZ, S = n.nextZ;
  for (; E && E.z >= p && S && S.z <= A; ) {
    if (E.x >= f && E.x <= v && E.y >= g && E.y <= m && E !== r && E !== o && Ar(a, u, l, h, c, d, E.x, E.y) && ft(E.prev, E, E.next) >= 0 || (E = E.prevZ, S.x >= f && S.x <= v && S.y >= g && S.y <= m && S !== r && S !== o && Ar(a, u, l, h, c, d, S.x, S.y) && ft(S.prev, S, S.next) >= 0)) return !1;
    S = S.nextZ;
  }
  for (; E && E.z >= p; ) {
    if (E.x >= f && E.x <= v && E.y >= g && E.y <= m && E !== r && E !== o && Ar(a, u, l, h, c, d, E.x, E.y) && ft(E.prev, E, E.next) >= 0) return !1;
    E = E.prevZ;
  }
  for (; S && S.z <= A; ) {
    if (S.x >= f && S.x <= v && S.y >= g && S.y <= m && S !== r && S !== o && Ar(a, u, l, h, c, d, S.x, S.y) && ft(S.prev, S, S.next) >= 0) return !1;
    S = S.nextZ;
  }
  return !0;
}
function jm(n, e) {
  let t = n;
  do {
    const i = t.prev, r = t.next.next;
    !hr(i, r) && Nh(i, t, t.next, r) && Yr(i, r) && Yr(r, i) && (e.push(i.i, t.i, r.i), Zr(t), Zr(t.next), t = n = r), t = t.next;
  } while (t !== n);
  return Pi(t);
}
function Km(n, e, t, i, r, s) {
  let o = n;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && og(o, a)) {
        let l = Oh(o, a);
        o = Pi(o, o.next), l = Pi(l, l.next), qr(o, e, t, i, r, s, 0), qr(l, e, t, i, r, s, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== n);
}
function Jm(n, e, t, i) {
  const r = [];
  for (let s = 0, o = e.length; s < o; s++) {
    const a = e[s] * i, l = s < o - 1 ? e[s + 1] * i : n.length, c = Ih(n, a, l, i, !1);
    c === c.next && (c.steiner = !0), r.push(sg(c));
  }
  r.sort(Qm);
  for (let s = 0; s < r.length; s++)
    t = eg(r[s], t);
  return t;
}
function Qm(n, e) {
  let t = n.x - e.x;
  if (t === 0 && (t = n.y - e.y, t === 0)) {
    const i = (n.next.y - n.y) / (n.next.x - n.x), r = (e.next.y - e.y) / (e.next.x - e.x);
    t = i - r;
  }
  return t;
}
function eg(n, e) {
  const t = tg(n, e);
  if (!t)
    return e;
  const i = Oh(t, n);
  return Pi(i, i.next), Pi(t, t.next);
}
function tg(n, e) {
  let t = e;
  const i = n.x, r = n.y;
  let s = -1 / 0, o;
  if (hr(n, t)) return t;
  do {
    if (hr(n, t.next)) return t.next;
    if (r <= t.y && r >= t.next.y && t.next.y !== t.y) {
      const h = t.x + (r - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (h <= i && h > s && (s = h, o = t.x < t.next.x ? t : t.next, h === i))
        return o;
    }
    t = t.next;
  } while (t !== e);
  if (!o) return null;
  const a = o, l = o.x, c = o.y;
  let u = 1 / 0;
  t = o;
  do {
    if (i >= t.x && t.x >= l && i !== t.x && Uh(r < c ? i : s, r, l, c, r < c ? s : i, r, t.x, t.y)) {
      const h = Math.abs(r - t.y) / (i - t.x);
      Yr(t, n) && (h < u || h === u && (t.x > o.x || t.x === o.x && ng(o, t))) && (o = t, u = h);
    }
    t = t.next;
  } while (t !== a);
  return o;
}
function ng(n, e) {
  return ft(n.prev, n, e.prev) < 0 && ft(e.next, n, n.next) < 0;
}
function ig(n, e, t, i) {
  let r = n;
  do
    r.z === 0 && (r.z = Ka(r.x, r.y, e, t, i)), r.prevZ = r.prev, r.nextZ = r.next, r = r.next;
  while (r !== n);
  r.prevZ.nextZ = null, r.prevZ = null, rg(r);
}
function rg(n) {
  let e, t = 1;
  do {
    let i = n, r;
    n = null;
    let s = null;
    for (e = 0; i; ) {
      e++;
      let o = i, a = 0;
      for (let c = 0; c < t && (a++, o = o.nextZ, !!o); c++)
        ;
      let l = t;
      for (; a > 0 || l > 0 && o; )
        a !== 0 && (l === 0 || !o || i.z <= o.z) ? (r = i, i = i.nextZ, a--) : (r = o, o = o.nextZ, l--), s ? s.nextZ = r : n = r, r.prevZ = s, s = r;
      i = o;
    }
    s.nextZ = null, t *= 2;
  } while (e > 1);
  return n;
}
function Ka(n, e, t, i, r) {
  return n = (n - t) * r | 0, e = (e - i) * r | 0, n = (n | n << 8) & 16711935, n = (n | n << 4) & 252645135, n = (n | n << 2) & 858993459, n = (n | n << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, n | e << 1;
}
function sg(n) {
  let e = n, t = n;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== n);
  return t;
}
function Uh(n, e, t, i, r, s, o, a) {
  return (r - o) * (e - a) >= (n - o) * (s - a) && (n - o) * (i - a) >= (t - o) * (e - a) && (t - o) * (s - a) >= (r - o) * (i - a);
}
function Ar(n, e, t, i, r, s, o, a) {
  return !(n === o && e === a) && Uh(n, e, t, i, r, s, o, a);
}
function og(n, e) {
  return n.next.i !== e.i && n.prev.i !== e.i && !ag(n, e) && // dones't intersect other edges
  (Yr(n, e) && Yr(e, n) && lg(n, e) && // locally visible
  (ft(n.prev, n, e.prev) || ft(n, e.prev, e)) || // does not create opposite-facing sectors
  hr(n, e) && ft(n.prev, n, n.next) > 0 && ft(e.prev, e, e.next) > 0);
}
function ft(n, e, t) {
  return (e.y - n.y) * (t.x - e.x) - (e.x - n.x) * (t.y - e.y);
}
function hr(n, e) {
  return n.x === e.x && n.y === e.y;
}
function Nh(n, e, t, i) {
  const r = Cs(ft(n, e, t)), s = Cs(ft(n, e, i)), o = Cs(ft(t, i, n)), a = Cs(ft(t, i, e));
  return !!(r !== s && o !== a || r === 0 && Rs(n, t, e) || s === 0 && Rs(n, i, e) || o === 0 && Rs(t, n, i) || a === 0 && Rs(t, e, i));
}
function Rs(n, e, t) {
  return e.x <= Math.max(n.x, t.x) && e.x >= Math.min(n.x, t.x) && e.y <= Math.max(n.y, t.y) && e.y >= Math.min(n.y, t.y);
}
function Cs(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}
function ag(n, e) {
  let t = n;
  do {
    if (t.i !== n.i && t.next.i !== n.i && t.i !== e.i && t.next.i !== e.i && Nh(t, t.next, n, e)) return !0;
    t = t.next;
  } while (t !== n);
  return !1;
}
function Yr(n, e) {
  return ft(n.prev, n, n.next) < 0 ? ft(n, e, n.next) >= 0 && ft(n, n.prev, e) >= 0 : ft(n, e, n.prev) < 0 || ft(n, n.next, e) < 0;
}
function lg(n, e) {
  let t = n, i = !1;
  const r = (n.x + e.x) / 2, s = (n.y + e.y) / 2;
  do
    t.y > s != t.next.y > s && t.next.y !== t.y && r < (t.next.x - t.x) * (s - t.y) / (t.next.y - t.y) + t.x && (i = !i), t = t.next;
  while (t !== n);
  return i;
}
function Oh(n, e) {
  const t = Ja(n.i, n.x, n.y), i = Ja(e.i, e.x, e.y), r = n.next, s = e.prev;
  return n.next = e, e.prev = n, t.next = r, r.prev = t, i.next = t, t.prev = i, s.next = i, i.prev = s, i;
}
function wc(n, e, t, i) {
  const r = Ja(n, e, t);
  return i ? (r.next = i.next, r.prev = i, i.next.prev = r, i.next = r) : (r.prev = r, r.next = r), r;
}
function Zr(n) {
  n.next.prev = n.prev, n.prev.next = n.next, n.prevZ && (n.prevZ.nextZ = n.nextZ), n.nextZ && (n.nextZ.prevZ = n.prevZ);
}
function Ja(n, e, t) {
  return {
    i: n,
    // vertex index in coordinates array
    x: e,
    y: t,
    // vertex coordinates
    prev: null,
    // previous and next vertex nodes in a polygon ring
    next: null,
    z: 0,
    // z-order curve value
    prevZ: null,
    // previous and next nodes in z-order
    nextZ: null,
    steiner: !1
    // indicates whether this is a steiner point
  };
}
function cg(n, e, t, i) {
  let r = 0;
  for (let s = e, o = t - i; s < t; s += i)
    r += (n[o] - n[s]) * (n[s + 1] + n[o + 1]), o = s;
  return r;
}
class ug {
  /**
   * Triangulates the given shape definition by returning an array of triangles.
   *
   * @param {Array<number>} data - An array with 2D points.
   * @param {Array<number>} holeIndices - An array with indices defining holes.
   * @param {number} [dim=2] - The number of coordinates per vertex in the input array.
   * @return {Array<number>} An array representing the triangulated faces. Each face is defined by three consecutive numbers
   * representing vertex indices.
   */
  static triangulate(e, t, i = 2) {
    return Ym(e, t, i);
  }
}
class Ir {
  /**
   * Calculate area of a ( 2D ) contour polygon.
   *
   * @param {Array<Vector2>} contour - An array of 2D points.
   * @return {number} The area.
   */
  static area(e) {
    const t = e.length;
    let i = 0;
    for (let r = t - 1, s = 0; s < t; r = s++)
      i += e[r].x * e[s].y - e[s].x * e[r].y;
    return i * 0.5;
  }
  /**
   * Returns `true` if the given contour uses a clockwise winding order.
   *
   * @param {Array<Vector2>} pts - An array of 2D points defining a polygon.
   * @return {boolean} Whether the given contour uses a clockwise winding order or not.
   */
  static isClockWise(e) {
    return Ir.area(e) < 0;
  }
  /**
   * Triangulates the given shape definition.
   *
   * @param {Array<Vector2>} contour - An array of 2D points defining the contour.
   * @param {Array<Array<Vector2>>} holes - An array that holds arrays of 2D points defining the holes.
   * @return {Array<Array<number>>} An array that holds for each face definition an array with three indices.
   */
  static triangulateShape(e, t) {
    const i = [], r = [], s = [];
    Rc(e), Cc(i, e);
    let o = e.length;
    t.forEach(Rc);
    for (let l = 0; l < t.length; l++)
      r.push(o), o += t[l].length, Cc(i, t[l]);
    const a = ug.triangulate(i, r);
    for (let l = 0; l < a.length; l += 3)
      s.push(a.slice(l, l + 3));
    return s;
  }
}
function Rc(n) {
  const e = n.length;
  e > 2 && n[e - 1].equals(n[0]) && n.pop();
}
function Cc(n, e) {
  for (let t = 0; t < e.length; t++)
    n.push(e[t].x), n.push(e[t].y);
}
class Ui extends Qt {
  /**
   * Constructs a new extrude geometry.
   *
   * @param {Shape|Array<Shape>} [shapes] - A shape or an array of shapes.
   * @param {ExtrudeGeometry~Options} [options] - The extrude settings.
   */
  constructor(e = new gr([new ce(0.5, 0.5), new ce(-0.5, 0.5), new ce(-0.5, -0.5), new ce(0.5, -0.5)]), t = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = {
      shapes: e,
      options: t
    }, e = Array.isArray(e) ? e : [e];
    const i = this, r = [], s = [];
    for (let a = 0, l = e.length; a < l; a++) {
      const c = e[a];
      o(c);
    }
    this.setAttribute("position", new It(r, 3)), this.setAttribute("uv", new It(s, 2)), this.computeVertexNormals();
    function o(a) {
      const l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, u = t.steps !== void 0 ? t.steps : 1, h = t.depth !== void 0 ? t.depth : 1;
      let d = t.bevelEnabled !== void 0 ? t.bevelEnabled : !0, f = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2, g = t.bevelSize !== void 0 ? t.bevelSize : f - 0.1, v = t.bevelOffset !== void 0 ? t.bevelOffset : 0, m = t.bevelSegments !== void 0 ? t.bevelSegments : 3;
      const p = t.extrudePath, A = t.UVGenerator !== void 0 ? t.UVGenerator : hg;
      let E, S = !1, O, L, w, U;
      p && (E = p.getSpacedPoints(u), S = !0, d = !1, O = p.computeFrenetFrames(u, !1), L = new D(), w = new D(), U = new D()), d || (m = 0, f = 0, g = 0, v = 0);
      const b = a.extractPoints(c);
      let y = b.shape;
      const x = b.holes;
      if (!Ir.isClockWise(y)) {
        y = y.reverse();
        for (let te = 0, re = x.length; te < re; te++) {
          const K = x[te];
          Ir.isClockWise(K) && (x[te] = K.reverse());
        }
      }
      function P(te) {
        const K = 10000000000000001e-36;
        let pe = te[0];
        for (let J = 1; J <= te.length; J++) {
          const T = J % te.length, _ = te[T], z = _.x - pe.x, Y = _.y - pe.y, Q = z * z + Y * Y, $ = Math.max(
            Math.abs(_.x),
            Math.abs(_.y),
            Math.abs(pe.x),
            Math.abs(pe.y)
          ), be = K * $ * $;
          if (Q <= be) {
            te.splice(T, 1), J--;
            continue;
          }
          pe = _;
        }
      }
      P(y), x.forEach(P);
      const N = x.length, G = y;
      for (let te = 0; te < N; te++) {
        const re = x[te];
        y = y.concat(re);
      }
      function F(te, re, K) {
        return re || console.error("THREE.ExtrudeGeometry: vec does not exist"), te.clone().addScaledVector(re, K);
      }
      const q = y.length;
      function H(te, re, K) {
        let pe, J, T;
        const _ = te.x - re.x, z = te.y - re.y, Y = K.x - te.x, Q = K.y - te.y, $ = _ * _ + z * z, be = _ * Q - z * Y;
        if (Math.abs(be) > Number.EPSILON) {
          const ue = Math.sqrt($), ye = Math.sqrt(Y * Y + Q * Q), We = re.x - z / ue, le = re.y + _ / ue, Se = K.x - Q / ye, Le = K.y + Y / ye, De = ((Se - We) * Q - (Le - le) * Y) / (_ * Q - z * Y);
          pe = We + _ * De - te.x, J = le + z * De - te.y;
          const Me = pe * pe + J * J;
          if (Me <= 2)
            return new ce(pe, J);
          T = Math.sqrt(Me / 2);
        } else {
          let ue = !1;
          _ > Number.EPSILON ? Y > Number.EPSILON && (ue = !0) : _ < -Number.EPSILON ? Y < -Number.EPSILON && (ue = !0) : Math.sign(z) === Math.sign(Q) && (ue = !0), ue ? (pe = -z, J = _, T = Math.sqrt($)) : (pe = _, J = z, T = Math.sqrt($ / 2));
        }
        return new ce(pe / T, J / T);
      }
      const ne = [];
      for (let te = 0, re = G.length, K = re - 1, pe = te + 1; te < re; te++, K++, pe++)
        K === re && (K = 0), pe === re && (pe = 0), ne[te] = H(G[te], G[K], G[pe]);
      const ee = [];
      let he, Pe = ne.concat();
      for (let te = 0, re = N; te < re; te++) {
        const K = x[te];
        he = [];
        for (let pe = 0, J = K.length, T = J - 1, _ = pe + 1; pe < J; pe++, T++, _++)
          T === J && (T = 0), _ === J && (_ = 0), he[pe] = H(K[pe], K[T], K[_]);
        ee.push(he), Pe = Pe.concat(he);
      }
      const Ge = [], j = [];
      for (let te = 0; te < m; te++) {
        const re = te / m, K = f * Math.cos(re * Math.PI / 2), pe = g * Math.sin(re * Math.PI / 2) + v;
        for (let J = 0, T = G.length; J < T; J++) {
          const _ = F(G[J], ne[J], pe);
          qe(_.x, _.y, -K), re == 0 && Ge.push(_);
        }
        for (let J = 0, T = N; J < T; J++) {
          const _ = x[J];
          he = ee[J];
          const z = [];
          for (let Y = 0, Q = _.length; Y < Q; Y++) {
            const $ = F(_[Y], he[Y], pe);
            qe($.x, $.y, -K), re == 0 && z.push($);
          }
          re == 0 && j.push(z);
        }
      }
      const se = Ir.triangulateShape(Ge, j), fe = se.length, de = g + v;
      for (let te = 0; te < q; te++) {
        const re = d ? F(y[te], Pe[te], de) : y[te];
        S ? (w.copy(O.normals[0]).multiplyScalar(re.x), L.copy(O.binormals[0]).multiplyScalar(re.y), U.copy(E[0]).add(w).add(L), qe(U.x, U.y, U.z)) : qe(re.x, re.y, 0);
      }
      for (let te = 1; te <= u; te++)
        for (let re = 0; re < q; re++) {
          const K = d ? F(y[re], Pe[re], de) : y[re];
          S ? (w.copy(O.normals[te]).multiplyScalar(K.x), L.copy(O.binormals[te]).multiplyScalar(K.y), U.copy(E[te]).add(w).add(L), qe(U.x, U.y, U.z)) : qe(K.x, K.y, h / u * te);
        }
      for (let te = m - 1; te >= 0; te--) {
        const re = te / m, K = f * Math.cos(re * Math.PI / 2), pe = g * Math.sin(re * Math.PI / 2) + v;
        for (let J = 0, T = G.length; J < T; J++) {
          const _ = F(G[J], ne[J], pe);
          qe(_.x, _.y, h + K);
        }
        for (let J = 0, T = x.length; J < T; J++) {
          const _ = x[J];
          he = ee[J];
          for (let z = 0, Y = _.length; z < Y; z++) {
            const Q = F(_[z], he[z], pe);
            S ? qe(Q.x, Q.y + E[u - 1].y, E[u - 1].x + K) : qe(Q.x, Q.y, h + K);
          }
        }
      }
      Ae(), ke();
      function Ae() {
        const te = r.length / 3;
        if (d) {
          let re = 0, K = q * re;
          for (let pe = 0; pe < fe; pe++) {
            const J = se[pe];
            nt(J[2] + K, J[1] + K, J[0] + K);
          }
          re = u + m * 2, K = q * re;
          for (let pe = 0; pe < fe; pe++) {
            const J = se[pe];
            nt(J[0] + K, J[1] + K, J[2] + K);
          }
        } else {
          for (let re = 0; re < fe; re++) {
            const K = se[re];
            nt(K[2], K[1], K[0]);
          }
          for (let re = 0; re < fe; re++) {
            const K = se[re];
            nt(K[0] + q * u, K[1] + q * u, K[2] + q * u);
          }
        }
        i.addGroup(te, r.length / 3 - te, 0);
      }
      function ke() {
        const te = r.length / 3;
        let re = 0;
        we(G, re), re += G.length;
        for (let K = 0, pe = x.length; K < pe; K++) {
          const J = x[K];
          we(J, re), re += J.length;
        }
        i.addGroup(te, r.length / 3 - te, 1);
      }
      function we(te, re) {
        let K = te.length;
        for (; --K >= 0; ) {
          const pe = K;
          let J = K - 1;
          J < 0 && (J = te.length - 1);
          for (let T = 0, _ = u + m * 2; T < _; T++) {
            const z = q * T, Y = q * (T + 1), Q = re + pe + z, $ = re + J + z, be = re + J + Y, ue = re + pe + Y;
            Ve(Q, $, be, ue);
          }
        }
      }
      function qe(te, re, K) {
        l.push(te), l.push(re), l.push(K);
      }
      function nt(te, re, K) {
        R(te), R(re), R(K);
        const pe = r.length / 3, J = A.generateTopUV(i, r, pe - 3, pe - 2, pe - 1);
        pt(J[0]), pt(J[1]), pt(J[2]);
      }
      function Ve(te, re, K, pe) {
        R(te), R(re), R(pe), R(re), R(K), R(pe);
        const J = r.length / 3, T = A.generateSideWallUV(i, r, J - 6, J - 3, J - 2, J - 1);
        pt(T[0]), pt(T[1]), pt(T[3]), pt(T[1]), pt(T[2]), pt(T[3]);
      }
      function R(te) {
        r.push(l[te * 3 + 0]), r.push(l[te * 3 + 1]), r.push(l[te * 3 + 2]);
      }
      function pt(te) {
        s.push(te.x), s.push(te.y);
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    const e = super.toJSON(), t = this.parameters.shapes, i = this.parameters.options;
    return dg(t, i, e);
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @param {Array<Shape>} shapes - An array of shapes.
   * @return {ExtrudeGeometry} A new instance.
   */
  static fromJSON(e, t) {
    const i = [];
    for (let s = 0, o = e.shapes.length; s < o; s++) {
      const a = t[e.shapes[s]];
      i.push(a);
    }
    const r = e.options.extrudePath;
    return r !== void 0 && (e.options.extrudePath = new ja[r.type]().fromJSON(r)), new Ui(i, e.options);
  }
}
const hg = {
  generateTopUV: function(n, e, t, i, r) {
    const s = e[t * 3], o = e[t * 3 + 1], a = e[i * 3], l = e[i * 3 + 1], c = e[r * 3], u = e[r * 3 + 1];
    return [
      new ce(s, o),
      new ce(a, l),
      new ce(c, u)
    ];
  },
  generateSideWallUV: function(n, e, t, i, r, s) {
    const o = e[t * 3], a = e[t * 3 + 1], l = e[t * 3 + 2], c = e[i * 3], u = e[i * 3 + 1], h = e[i * 3 + 2], d = e[r * 3], f = e[r * 3 + 1], g = e[r * 3 + 2], v = e[s * 3], m = e[s * 3 + 1], p = e[s * 3 + 2];
    return Math.abs(a - u) < Math.abs(o - c) ? [
      new ce(o, 1 - l),
      new ce(c, 1 - h),
      new ce(d, 1 - g),
      new ce(v, 1 - p)
    ] : [
      new ce(a, 1 - l),
      new ce(u, 1 - h),
      new ce(f, 1 - g),
      new ce(m, 1 - p)
    ];
  }
};
function dg(n, e, t) {
  if (t.shapes = [], Array.isArray(n))
    for (let i = 0, r = n.length; i < r; i++) {
      const s = n[i];
      t.shapes.push(s.uuid);
    }
  else
    t.shapes.push(n.uuid);
  return t.options = Object.assign({}, e), e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
}
class ho extends Qt {
  /**
   * Constructs a new plane geometry.
   *
   * @param {number} [width=1] - The width along the X axis.
   * @param {number} [height=1] - The height along the Y axis
   * @param {number} [widthSegments=1] - The number of segments along the X axis.
   * @param {number} [heightSegments=1] - The number of segments along the Y axis.
   */
  constructor(e = 1, t = 1, i = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: t,
      widthSegments: i,
      heightSegments: r
    };
    const s = e / 2, o = t / 2, a = Math.floor(i), l = Math.floor(r), c = a + 1, u = l + 1, h = e / a, d = t / l, f = [], g = [], v = [], m = [];
    for (let p = 0; p < u; p++) {
      const A = p * d - o;
      for (let E = 0; E < c; E++) {
        const S = E * h - s;
        g.push(S, -A, 0), v.push(0, 0, 1), m.push(E / a), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++)
      for (let A = 0; A < a; A++) {
        const E = A + c * p, S = A + c * (p + 1), O = A + 1 + c * (p + 1), L = A + 1 + c * p;
        f.push(E, S, L), f.push(S, O, L);
      }
    this.setIndex(f), this.setAttribute("position", new It(g, 3)), this.setAttribute("normal", new It(v, 3)), this.setAttribute("uv", new It(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {PlaneGeometry} A new instance.
   */
  static fromJSON(e) {
    return new ho(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class fg extends ts {
  /**
   * Constructs a new mesh depth material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Vp, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class pg extends ts {
  /**
   * Constructs a new mesh distance material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
class mg extends Ot {
  /**
   * Constructs a new light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity.
   */
  constructor(e, t = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new je(e), this.intensity = t;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   */
  dispose() {
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid), t;
  }
}
class gg extends Th {
  /**
   * Constructs a new orthographic camera.
   *
   * @param {number} [left=-1] - The left plane of the camera's frustum.
   * @param {number} [right=1] - The right plane of the camera's frustum.
   * @param {number} [top=1] - The top plane of the camera's frustum.
   * @param {number} [bottom=-1] - The bottom plane of the camera's frustum.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = -1, t = 1, i = 1, r = -1, s = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = i, this.bottom = r, this.near = s, this.far = o, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   * @see {@link PerspectiveCamera#setViewOffset}
   */
  setViewOffset(e, t, i, r, s, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = i - e, o = i + e, a = r + t, l = r - t;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += c * this.view.offsetX, o = s + c * this.view.width, a -= u * this.view.offsetY, l = a - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, o, a, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
class _g extends mg {
  /**
   * Constructs a new ambient light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity.
   */
  constructor(e, t) {
    super(e, t), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
}
class vg extends an {
  /**
   * Constructs a new array camera.
   *
   * @param {Array<PerspectiveCamera>} [array=[]] - An array of perspective sub cameras.
   */
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.cameras = e, this.index = 0;
  }
}
class Pc {
  /**
   * Constructs a new spherical.
   *
   * @param {number} [radius=1] - The radius, or the Euclidean distance (straight-line distance) from the point to the origin.
   * @param {number} [phi=0] - The polar angle in radians from the y (up) axis.
   * @param {number} [theta=0] - The equator/azimuthal angle in radians around the y (up) axis.
   */
  constructor(e = 1, t = 0, i = 0) {
    this.radius = e, this.phi = t, this.theta = i;
  }
  /**
   * Sets the spherical components by copying the given values.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The polar angle.
   * @param {number} theta - The azimuthal angle.
   * @return {Spherical} A reference to this spherical.
   */
  set(e, t, i) {
    return this.radius = e, this.phi = t, this.theta = i, this;
  }
  /**
   * Copies the values of the given spherical to this instance.
   *
   * @param {Spherical} other - The spherical to copy.
   * @return {Spherical} A reference to this spherical.
   */
  copy(e) {
    return this.radius = e.radius, this.phi = e.phi, this.theta = e.theta, this;
  }
  /**
   * Restricts the polar angle [page:.phi phi] to be between `0.000001` and pi -
   * `0.000001`.
   *
   * @return {Spherical} A reference to this spherical.
   */
  makeSafe() {
    return this.phi = He(this.phi, 1e-6, Math.PI - 1e-6), this;
  }
  /**
   * Sets the spherical components from the given vector which is assumed to hold
   * Cartesian coordinates.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Spherical} A reference to this spherical.
   */
  setFromVector3(e) {
    return this.setFromCartesianCoords(e.x, e.y, e.z);
  }
  /**
   * Sets the spherical components from the given Cartesian coordinates.
   *
   * @param {number} x - The x value.
   * @param {number} y - The x value.
   * @param {number} z - The x value.
   * @return {Spherical} A reference to this spherical.
   */
  setFromCartesianCoords(e, t, i) {
    return this.radius = Math.sqrt(e * e + t * t + i * i), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(e, i), this.phi = Math.acos(He(t / this.radius, -1, 1))), this;
  }
  /**
   * Returns a new spherical with copied values from this instance.
   *
   * @return {Spherical} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class xg extends Um {
  /**
   * Constructs a new axes helper.
   *
   * @param {number} [size=1] - Size of the lines representing the axes.
   */
  constructor(e = 1) {
    const t = [
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      0,
      0,
      e
    ], i = [
      1,
      0,
      0,
      1,
      0.6,
      0,
      0,
      1,
      0,
      0.6,
      1,
      0,
      0,
      0,
      1,
      0,
      0.6,
      1
    ], r = new Qt();
    r.setAttribute("position", new It(t, 3)), r.setAttribute("color", new It(i, 3));
    const s = new wh({ vertexColors: !0, toneMapped: !1 });
    super(r, s), this.type = "AxesHelper";
  }
  /**
   * Defines the colors of the axes helper.
   *
   * @param {number|Color|string} xAxisColor - The color for the x axis.
   * @param {number|Color|string} yAxisColor - The color for the y axis.
   * @param {number|Color|string} zAxisColor - The color for the z axis.
   * @return {AxesHelper} A reference to this axes helper.
   */
  setColors(e, t, i) {
    const r = new je(), s = this.geometry.attributes.color.array;
    return r.set(e), r.toArray(s, 0), r.toArray(s, 3), r.set(t), r.toArray(s, 6), r.toArray(s, 9), r.set(i), r.toArray(s, 12), r.toArray(s, 15), this.geometry.attributes.color.needsUpdate = !0, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   */
  dispose() {
    this.geometry.dispose(), this.material.dispose();
  }
}
class yg extends Ii {
  /**
   * Constructs a new controls instance.
   *
   * @param {Object3D} object - The object that is managed by the controls.
   * @param {?HTMLDOMElement} domElement - The HTML element used for event listeners.
   */
  constructor(e, t = null) {
    super(), this.object = e, this.domElement = t, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  /**
   * Connects the controls to the DOM. This method has so called "side effects" since
   * it adds the module's event listeners to the DOM.
   *
   * @param {HTMLDOMElement} element - The DOM element to connect to.
   */
  connect(e) {
    if (e === void 0) {
      console.warn("THREE.Controls: connect() now requires an element.");
      return;
    }
    this.domElement !== null && this.disconnect(), this.domElement = e;
  }
  /**
   * Disconnects the controls from the DOM.
   */
  disconnect() {
  }
  /**
   * Call this method if you no longer want use to the controls. It frees all internal
   * resources and removes all event listeners.
   */
  dispose() {
  }
  /**
   * Controls should implement this method if they have to update their internal state
   * per simulation step.
   *
   * @param {number} [delta] - The time delta in seconds.
   */
  update() {
  }
}
function Lc(n, e, t, i) {
  const r = Mg(i);
  switch (t) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case ch:
      return n * e;
    case hh:
      return n * e;
    case dh:
      return n * e * 2;
    case fh:
      return n * e / r.components * r.byteLength;
    case _l:
      return n * e / r.components * r.byteLength;
    case ph:
      return n * e * 2 / r.components * r.byteLength;
    case vl:
      return n * e * 2 / r.components * r.byteLength;
    case uh:
      return n * e * 3 / r.components * r.byteLength;
    case gn:
      return n * e * 4 / r.components * r.byteLength;
    case xl:
      return n * e * 4 / r.components * r.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case Os:
    case Fs:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Bs:
    case zs:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case Ta:
    case Aa:
      return Math.max(n, 16) * Math.max(e, 8) / 4;
    case Ea:
    case ba:
      return Math.max(n, 8) * Math.max(e, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case wa:
    case Ra:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Ca:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case Pa:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case La:
      return Math.floor((n + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Da:
      return Math.floor((n + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Ia:
      return Math.floor((n + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Ua:
      return Math.floor((n + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Na:
      return Math.floor((n + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Oa:
      return Math.floor((n + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Fa:
      return Math.floor((n + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Ba:
      return Math.floor((n + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case za:
      return Math.floor((n + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case ka:
      return Math.floor((n + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Ha:
      return Math.floor((n + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Ga:
      return Math.floor((n + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Va:
      return Math.floor((n + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case ks:
    case Wa:
    case Xa:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case mh:
    case qa:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 8;
    case Ya:
    case Za:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${t} format.`
  );
}
function Mg(n) {
  switch (n) {
    case Hn:
    case oh:
      return { byteLength: 1, components: 1 };
    case Hr:
    case ah:
    case Qr:
      return { byteLength: 2, components: 1 };
    case ml:
    case gl:
      return { byteLength: 2, components: 4 };
    case wi:
    case pl:
    case Nn:
      return { byteLength: 4, components: 1 };
    case lh:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${n}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: fl
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = fl);
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function Fh() {
  let n = null, e = !1, t = null, i = null;
  function r(s, o) {
    t(s, o), i = n.requestAnimationFrame(r);
  }
  return {
    start: function() {
      e !== !0 && t !== null && (i = n.requestAnimationFrame(r), e = !0);
    },
    stop: function() {
      n.cancelAnimationFrame(i), e = !1;
    },
    setAnimationLoop: function(s) {
      t = s;
    },
    setContext: function(s) {
      n = s;
    }
  };
}
function Sg(n) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(a, l) {
    const c = a.array, u = a.usage, h = c.byteLength, d = n.createBuffer();
    n.bindBuffer(l, d), n.bufferData(l, c, u), a.onUploadCallback();
    let f;
    if (c instanceof Float32Array)
      f = n.FLOAT;
    else if (c instanceof Uint16Array)
      a.isFloat16BufferAttribute ? f = n.HALF_FLOAT : f = n.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      f = n.SHORT;
    else if (c instanceof Uint32Array)
      f = n.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      f = n.INT;
    else if (c instanceof Int8Array)
      f = n.BYTE;
    else if (c instanceof Uint8Array)
      f = n.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      f = n.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: d,
      type: f,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: a.version,
      size: h
    };
  }
  function i(a, l, c) {
    const u = l.array, h = l.updateRanges;
    if (n.bindBuffer(c, a), h.length === 0)
      n.bufferSubData(c, 0, u);
    else {
      h.sort((f, g) => f.start - g.start);
      let d = 0;
      for (let f = 1; f < h.length; f++) {
        const g = h[d], v = h[f];
        v.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          v.start + v.count - g.start
        ) : (++d, h[d] = v);
      }
      h.length = d + 1;
      for (let f = 0, g = h.length; f < g; f++) {
        const v = h[f];
        n.bufferSubData(
          c,
          v.start * u.BYTES_PER_ELEMENT,
          u,
          v.start,
          v.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function r(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
  }
  function s(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = e.get(a);
    l && (n.deleteBuffer(l.buffer), e.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const u = e.get(a);
      (!u || u.version < a.version) && e.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const c = e.get(a);
    if (c === void 0)
      e.set(a, t(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(c.buffer, a, l), c.version = a.version;
    }
  }
  return {
    get: r,
    remove: s,
    update: o
  };
}
var Eg = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Tg = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, bg = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Ag = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, wg = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Rg = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Cg = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Pg = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Lg = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Dg = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Ig = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Ug = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Ng = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Og = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Fg = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Bg = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, zg = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, kg = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Hg = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Gg = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Vg = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Wg = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Xg = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, qg = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Yg = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Zg = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, $g = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, jg = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Kg = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Jg = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Qg = "gl_FragColor = linearToOutputTexel( gl_FragColor );", e_ = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, t_ = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, n_ = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, i_ = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, r_ = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, s_ = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, o_ = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, a_ = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, l_ = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, c_ = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, u_ = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, h_ = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, d_ = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, f_ = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, p_ = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, m_ = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, g_ = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, __ = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, v_ = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, x_ = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, y_ = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, M_ = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, S_ = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, E_ = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, T_ = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, b_ = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, A_ = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, w_ = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, R_ = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, C_ = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, P_ = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, L_ = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, D_ = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, I_ = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, U_ = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, N_ = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, O_ = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, F_ = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, B_ = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, z_ = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, k_ = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, H_ = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, G_ = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, V_ = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, W_ = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, X_ = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, q_ = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Y_ = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Z_ = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, $_ = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, j_ = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, K_ = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, J_ = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Q_ = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, ev = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, tv = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, nv = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, iv = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, rv = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, sv = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, ov = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, av = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, lv = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, cv = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, uv = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, hv = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, dv = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, fv = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, pv = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, mv = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, gv = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, _v = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, vv = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, xv = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, yv = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Mv = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Sv = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Ev = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Tv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, bv = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Av = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, wv = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Rv = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Cv = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Pv = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Lv = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Dv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Iv = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Uv = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Nv = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Ov = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Fv = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Bv = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, zv = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, kv = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Hv = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Gv = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Vv = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Wv = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Xv = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, qv = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Yv = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Zv = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, $v = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, jv = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Kv = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Jv = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Qv = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, ex = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, tx = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, ze = {
  alphahash_fragment: Eg,
  alphahash_pars_fragment: Tg,
  alphamap_fragment: bg,
  alphamap_pars_fragment: Ag,
  alphatest_fragment: wg,
  alphatest_pars_fragment: Rg,
  aomap_fragment: Cg,
  aomap_pars_fragment: Pg,
  batching_pars_vertex: Lg,
  batching_vertex: Dg,
  begin_vertex: Ig,
  beginnormal_vertex: Ug,
  bsdfs: Ng,
  iridescence_fragment: Og,
  bumpmap_pars_fragment: Fg,
  clipping_planes_fragment: Bg,
  clipping_planes_pars_fragment: zg,
  clipping_planes_pars_vertex: kg,
  clipping_planes_vertex: Hg,
  color_fragment: Gg,
  color_pars_fragment: Vg,
  color_pars_vertex: Wg,
  color_vertex: Xg,
  common: qg,
  cube_uv_reflection_fragment: Yg,
  defaultnormal_vertex: Zg,
  displacementmap_pars_vertex: $g,
  displacementmap_vertex: jg,
  emissivemap_fragment: Kg,
  emissivemap_pars_fragment: Jg,
  colorspace_fragment: Qg,
  colorspace_pars_fragment: e_,
  envmap_fragment: t_,
  envmap_common_pars_fragment: n_,
  envmap_pars_fragment: i_,
  envmap_pars_vertex: r_,
  envmap_physical_pars_fragment: m_,
  envmap_vertex: s_,
  fog_vertex: o_,
  fog_pars_vertex: a_,
  fog_fragment: l_,
  fog_pars_fragment: c_,
  gradientmap_pars_fragment: u_,
  lightmap_pars_fragment: h_,
  lights_lambert_fragment: d_,
  lights_lambert_pars_fragment: f_,
  lights_pars_begin: p_,
  lights_toon_fragment: g_,
  lights_toon_pars_fragment: __,
  lights_phong_fragment: v_,
  lights_phong_pars_fragment: x_,
  lights_physical_fragment: y_,
  lights_physical_pars_fragment: M_,
  lights_fragment_begin: S_,
  lights_fragment_maps: E_,
  lights_fragment_end: T_,
  logdepthbuf_fragment: b_,
  logdepthbuf_pars_fragment: A_,
  logdepthbuf_pars_vertex: w_,
  logdepthbuf_vertex: R_,
  map_fragment: C_,
  map_pars_fragment: P_,
  map_particle_fragment: L_,
  map_particle_pars_fragment: D_,
  metalnessmap_fragment: I_,
  metalnessmap_pars_fragment: U_,
  morphinstance_vertex: N_,
  morphcolor_vertex: O_,
  morphnormal_vertex: F_,
  morphtarget_pars_vertex: B_,
  morphtarget_vertex: z_,
  normal_fragment_begin: k_,
  normal_fragment_maps: H_,
  normal_pars_fragment: G_,
  normal_pars_vertex: V_,
  normal_vertex: W_,
  normalmap_pars_fragment: X_,
  clearcoat_normal_fragment_begin: q_,
  clearcoat_normal_fragment_maps: Y_,
  clearcoat_pars_fragment: Z_,
  iridescence_pars_fragment: $_,
  opaque_fragment: j_,
  packing: K_,
  premultiplied_alpha_fragment: J_,
  project_vertex: Q_,
  dithering_fragment: ev,
  dithering_pars_fragment: tv,
  roughnessmap_fragment: nv,
  roughnessmap_pars_fragment: iv,
  shadowmap_pars_fragment: rv,
  shadowmap_pars_vertex: sv,
  shadowmap_vertex: ov,
  shadowmask_pars_fragment: av,
  skinbase_vertex: lv,
  skinning_pars_vertex: cv,
  skinning_vertex: uv,
  skinnormal_vertex: hv,
  specularmap_fragment: dv,
  specularmap_pars_fragment: fv,
  tonemapping_fragment: pv,
  tonemapping_pars_fragment: mv,
  transmission_fragment: gv,
  transmission_pars_fragment: _v,
  uv_pars_fragment: vv,
  uv_pars_vertex: xv,
  uv_vertex: yv,
  worldpos_vertex: Mv,
  background_vert: Sv,
  background_frag: Ev,
  backgroundCube_vert: Tv,
  backgroundCube_frag: bv,
  cube_vert: Av,
  cube_frag: wv,
  depth_vert: Rv,
  depth_frag: Cv,
  distanceRGBA_vert: Pv,
  distanceRGBA_frag: Lv,
  equirect_vert: Dv,
  equirect_frag: Iv,
  linedashed_vert: Uv,
  linedashed_frag: Nv,
  meshbasic_vert: Ov,
  meshbasic_frag: Fv,
  meshlambert_vert: Bv,
  meshlambert_frag: zv,
  meshmatcap_vert: kv,
  meshmatcap_frag: Hv,
  meshnormal_vert: Gv,
  meshnormal_frag: Vv,
  meshphong_vert: Wv,
  meshphong_frag: Xv,
  meshphysical_vert: qv,
  meshphysical_frag: Yv,
  meshtoon_vert: Zv,
  meshtoon_frag: $v,
  points_vert: jv,
  points_frag: Kv,
  shadow_vert: Jv,
  shadow_frag: Qv,
  sprite_vert: ex,
  sprite_frag: tx
}, me = {
  common: {
    diffuse: { value: /* @__PURE__ */ new je(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Fe() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Fe() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Fe() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Fe() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Fe() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Fe() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Fe() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Fe() },
    normalScale: { value: /* @__PURE__ */ new ce(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Fe() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Fe() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Fe() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Fe() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new je(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new je(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Fe() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Fe() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new je(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new ce(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Fe() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Fe() },
    alphaTest: { value: 0 }
  }
}, yn = {
  basic: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.specularmap,
      me.envmap,
      me.aomap,
      me.lightmap,
      me.fog
    ]),
    vertexShader: ze.meshbasic_vert,
    fragmentShader: ze.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.specularmap,
      me.envmap,
      me.aomap,
      me.lightmap,
      me.emissivemap,
      me.bumpmap,
      me.normalmap,
      me.displacementmap,
      me.fog,
      me.lights,
      {
        emissive: { value: /* @__PURE__ */ new je(0) }
      }
    ]),
    vertexShader: ze.meshlambert_vert,
    fragmentShader: ze.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.specularmap,
      me.envmap,
      me.aomap,
      me.lightmap,
      me.emissivemap,
      me.bumpmap,
      me.normalmap,
      me.displacementmap,
      me.fog,
      me.lights,
      {
        emissive: { value: /* @__PURE__ */ new je(0) },
        specular: { value: /* @__PURE__ */ new je(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: ze.meshphong_vert,
    fragmentShader: ze.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.envmap,
      me.aomap,
      me.lightmap,
      me.emissivemap,
      me.bumpmap,
      me.normalmap,
      me.displacementmap,
      me.roughnessmap,
      me.metalnessmap,
      me.fog,
      me.lights,
      {
        emissive: { value: /* @__PURE__ */ new je(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: ze.meshphysical_vert,
    fragmentShader: ze.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.aomap,
      me.lightmap,
      me.emissivemap,
      me.bumpmap,
      me.normalmap,
      me.displacementmap,
      me.gradientmap,
      me.fog,
      me.lights,
      {
        emissive: { value: /* @__PURE__ */ new je(0) }
      }
    ]),
    vertexShader: ze.meshtoon_vert,
    fragmentShader: ze.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.bumpmap,
      me.normalmap,
      me.displacementmap,
      me.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: ze.meshmatcap_vert,
    fragmentShader: ze.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Nt([
      me.points,
      me.fog
    ]),
    vertexShader: ze.points_vert,
    fragmentShader: ze.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: ze.linedashed_vert,
    fragmentShader: ze.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.displacementmap
    ]),
    vertexShader: ze.depth_vert,
    fragmentShader: ze.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.bumpmap,
      me.normalmap,
      me.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: ze.meshnormal_vert,
    fragmentShader: ze.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Nt([
      me.sprite,
      me.fog
    ]),
    vertexShader: ze.sprite_vert,
    fragmentShader: ze.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Fe() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: ze.background_vert,
    fragmentShader: ze.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Fe() }
    },
    vertexShader: ze.backgroundCube_vert,
    fragmentShader: ze.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: ze.cube_vert,
    fragmentShader: ze.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: ze.equirect_vert,
    fragmentShader: ze.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Nt([
      me.common,
      me.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new D() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: ze.distanceRGBA_vert,
    fragmentShader: ze.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Nt([
      me.lights,
      me.fog,
      {
        color: { value: /* @__PURE__ */ new je(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: ze.shadow_vert,
    fragmentShader: ze.shadow_frag
  }
};
yn.physical = {
  uniforms: /* @__PURE__ */ Nt([
    yn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Fe() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Fe() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new ce(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Fe() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Fe() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Fe() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new je(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Fe() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Fe() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Fe() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new ce() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Fe() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new je(0) },
      specularColor: { value: /* @__PURE__ */ new je(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Fe() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Fe() },
      anisotropyVector: { value: /* @__PURE__ */ new ce() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Fe() }
    }
  ]),
  vertexShader: ze.meshphysical_vert,
  fragmentShader: ze.meshphysical_frag
};
const Ps = { r: 0, b: 0, g: 0 }, pi = /* @__PURE__ */ new Gn(), nx = /* @__PURE__ */ new at();
function ix(n, e, t, i, r, s, o) {
  const a = new je(0);
  let l = s === !0 ? 0 : 1, c, u, h = null, d = 0, f = null;
  function g(E) {
    let S = E.isScene === !0 ? E.background : null;
    return S && S.isTexture && (S = (E.backgroundBlurriness > 0 ? t : e).get(S)), S;
  }
  function v(E) {
    let S = !1;
    const O = g(E);
    O === null ? p(a, l) : O && O.isColor && (p(O, 1), S = !0);
    const L = n.xr.getEnvironmentBlendMode();
    L === "additive" ? i.buffers.color.setClear(0, 0, 0, 1, o) : L === "alpha-blend" && i.buffers.color.setClear(0, 0, 0, 0, o), (n.autoClear || S) && (i.buffers.depth.setTest(!0), i.buffers.depth.setMask(!0), i.buffers.color.setMask(!0), n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil));
  }
  function m(E, S) {
    const O = g(S);
    O && (O.isCubeTexture || O.mapping === ao) ? (u === void 0 && (u = new Jt(
      new mr(1, 1, 1),
      new si({
        name: "BackgroundCubeMaterial",
        uniforms: ur(yn.backgroundCube.uniforms),
        vertexShader: yn.backgroundCube.vertexShader,
        fragmentShader: yn.backgroundCube.fragmentShader,
        side: Ht,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), u.geometry.deleteAttribute("normal"), u.geometry.deleteAttribute("uv"), u.onBeforeRender = function(L, w, U) {
      this.matrixWorld.copyPosition(U.matrixWorld);
    }, Object.defineProperty(u.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), r.update(u)), pi.copy(S.backgroundRotation), pi.x *= -1, pi.y *= -1, pi.z *= -1, O.isCubeTexture && O.isRenderTargetTexture === !1 && (pi.y *= -1, pi.z *= -1), u.material.uniforms.envMap.value = O, u.material.uniforms.flipEnvMap.value = O.isCubeTexture && O.isRenderTargetTexture === !1 ? -1 : 1, u.material.uniforms.backgroundBlurriness.value = S.backgroundBlurriness, u.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, u.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(pi)), u.material.toneMapped = $e.getTransfer(O.colorSpace) !== it, (h !== O || d !== O.version || f !== n.toneMapping) && (u.material.needsUpdate = !0, h = O, d = O.version, f = n.toneMapping), u.layers.enableAll(), E.unshift(u, u.geometry, u.material, 0, 0, null)) : O && O.isTexture && (c === void 0 && (c = new Jt(
      new ho(2, 2),
      new si({
        name: "BackgroundMaterial",
        uniforms: ur(yn.background.uniforms),
        vertexShader: yn.background.vertexShader,
        fragmentShader: yn.background.fragmentShader,
        side: ri,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), r.update(c)), c.material.uniforms.t2D.value = O, c.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, c.material.toneMapped = $e.getTransfer(O.colorSpace) !== it, O.matrixAutoUpdate === !0 && O.updateMatrix(), c.material.uniforms.uvTransform.value.copy(O.matrix), (h !== O || d !== O.version || f !== n.toneMapping) && (c.material.needsUpdate = !0, h = O, d = O.version, f = n.toneMapping), c.layers.enableAll(), E.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(E, S) {
    E.getRGB(Ps, Eh(n)), i.buffers.color.setClear(Ps.r, Ps.g, Ps.b, S, o);
  }
  function A() {
    u !== void 0 && (u.geometry.dispose(), u.material.dispose(), u = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(E, S = 1) {
      a.set(E), l = S, p(a, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(E) {
      l = E, p(a, l);
    },
    render: v,
    addToRenderList: m,
    dispose: A
  };
}
function rx(n, e) {
  const t = n.getParameter(n.MAX_VERTEX_ATTRIBS), i = {}, r = d(null);
  let s = r, o = !1;
  function a(y, x, C, P, N) {
    let G = !1;
    const F = h(P, C, x);
    s !== F && (s = F, c(s.object)), G = f(y, P, C, N), G && g(y, P, C, N), N !== null && e.update(N, n.ELEMENT_ARRAY_BUFFER), (G || o) && (o = !1, S(y, x, C, P), N !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, e.get(N).buffer));
  }
  function l() {
    return n.createVertexArray();
  }
  function c(y) {
    return n.bindVertexArray(y);
  }
  function u(y) {
    return n.deleteVertexArray(y);
  }
  function h(y, x, C) {
    const P = C.wireframe === !0;
    let N = i[y.id];
    N === void 0 && (N = {}, i[y.id] = N);
    let G = N[x.id];
    G === void 0 && (G = {}, N[x.id] = G);
    let F = G[P];
    return F === void 0 && (F = d(l()), G[P] = F), F;
  }
  function d(y) {
    const x = [], C = [], P = [];
    for (let N = 0; N < t; N++)
      x[N] = 0, C[N] = 0, P[N] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: x,
      enabledAttributes: C,
      attributeDivisors: P,
      object: y,
      attributes: {},
      index: null
    };
  }
  function f(y, x, C, P) {
    const N = s.attributes, G = x.attributes;
    let F = 0;
    const q = C.getAttributes();
    for (const H in q)
      if (q[H].location >= 0) {
        const ee = N[H];
        let he = G[H];
        if (he === void 0 && (H === "instanceMatrix" && y.instanceMatrix && (he = y.instanceMatrix), H === "instanceColor" && y.instanceColor && (he = y.instanceColor)), ee === void 0 || ee.attribute !== he || he && ee.data !== he.data) return !0;
        F++;
      }
    return s.attributesNum !== F || s.index !== P;
  }
  function g(y, x, C, P) {
    const N = {}, G = x.attributes;
    let F = 0;
    const q = C.getAttributes();
    for (const H in q)
      if (q[H].location >= 0) {
        let ee = G[H];
        ee === void 0 && (H === "instanceMatrix" && y.instanceMatrix && (ee = y.instanceMatrix), H === "instanceColor" && y.instanceColor && (ee = y.instanceColor));
        const he = {};
        he.attribute = ee, ee && ee.data && (he.data = ee.data), N[H] = he, F++;
      }
    s.attributes = N, s.attributesNum = F, s.index = P;
  }
  function v() {
    const y = s.newAttributes;
    for (let x = 0, C = y.length; x < C; x++)
      y[x] = 0;
  }
  function m(y) {
    p(y, 0);
  }
  function p(y, x) {
    const C = s.newAttributes, P = s.enabledAttributes, N = s.attributeDivisors;
    C[y] = 1, P[y] === 0 && (n.enableVertexAttribArray(y), P[y] = 1), N[y] !== x && (n.vertexAttribDivisor(y, x), N[y] = x);
  }
  function A() {
    const y = s.newAttributes, x = s.enabledAttributes;
    for (let C = 0, P = x.length; C < P; C++)
      x[C] !== y[C] && (n.disableVertexAttribArray(C), x[C] = 0);
  }
  function E(y, x, C, P, N, G, F) {
    F === !0 ? n.vertexAttribIPointer(y, x, C, N, G) : n.vertexAttribPointer(y, x, C, P, N, G);
  }
  function S(y, x, C, P) {
    v();
    const N = P.attributes, G = C.getAttributes(), F = x.defaultAttributeValues;
    for (const q in G) {
      const H = G[q];
      if (H.location >= 0) {
        let ne = N[q];
        if (ne === void 0 && (q === "instanceMatrix" && y.instanceMatrix && (ne = y.instanceMatrix), q === "instanceColor" && y.instanceColor && (ne = y.instanceColor)), ne !== void 0) {
          const ee = ne.normalized, he = ne.itemSize, Pe = e.get(ne);
          if (Pe === void 0) continue;
          const Ge = Pe.buffer, j = Pe.type, se = Pe.bytesPerElement, fe = j === n.INT || j === n.UNSIGNED_INT || ne.gpuType === pl;
          if (ne.isInterleavedBufferAttribute) {
            const de = ne.data, Ae = de.stride, ke = ne.offset;
            if (de.isInstancedInterleavedBuffer) {
              for (let we = 0; we < H.locationSize; we++)
                p(H.location + we, de.meshPerAttribute);
              y.isInstancedMesh !== !0 && P._maxInstanceCount === void 0 && (P._maxInstanceCount = de.meshPerAttribute * de.count);
            } else
              for (let we = 0; we < H.locationSize; we++)
                m(H.location + we);
            n.bindBuffer(n.ARRAY_BUFFER, Ge);
            for (let we = 0; we < H.locationSize; we++)
              E(
                H.location + we,
                he / H.locationSize,
                j,
                ee,
                Ae * se,
                (ke + he / H.locationSize * we) * se,
                fe
              );
          } else {
            if (ne.isInstancedBufferAttribute) {
              for (let de = 0; de < H.locationSize; de++)
                p(H.location + de, ne.meshPerAttribute);
              y.isInstancedMesh !== !0 && P._maxInstanceCount === void 0 && (P._maxInstanceCount = ne.meshPerAttribute * ne.count);
            } else
              for (let de = 0; de < H.locationSize; de++)
                m(H.location + de);
            n.bindBuffer(n.ARRAY_BUFFER, Ge);
            for (let de = 0; de < H.locationSize; de++)
              E(
                H.location + de,
                he / H.locationSize,
                j,
                ee,
                he * se,
                he / H.locationSize * de * se,
                fe
              );
          }
        } else if (F !== void 0) {
          const ee = F[q];
          if (ee !== void 0)
            switch (ee.length) {
              case 2:
                n.vertexAttrib2fv(H.location, ee);
                break;
              case 3:
                n.vertexAttrib3fv(H.location, ee);
                break;
              case 4:
                n.vertexAttrib4fv(H.location, ee);
                break;
              default:
                n.vertexAttrib1fv(H.location, ee);
            }
        }
      }
    }
    A();
  }
  function O() {
    U();
    for (const y in i) {
      const x = i[y];
      for (const C in x) {
        const P = x[C];
        for (const N in P)
          u(P[N].object), delete P[N];
        delete x[C];
      }
      delete i[y];
    }
  }
  function L(y) {
    if (i[y.id] === void 0) return;
    const x = i[y.id];
    for (const C in x) {
      const P = x[C];
      for (const N in P)
        u(P[N].object), delete P[N];
      delete x[C];
    }
    delete i[y.id];
  }
  function w(y) {
    for (const x in i) {
      const C = i[x];
      if (C[y.id] === void 0) continue;
      const P = C[y.id];
      for (const N in P)
        u(P[N].object), delete P[N];
      delete C[y.id];
    }
  }
  function U() {
    b(), o = !0, s !== r && (s = r, c(s.object));
  }
  function b() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return {
    setup: a,
    reset: U,
    resetDefaultState: b,
    dispose: O,
    releaseStatesOfGeometry: L,
    releaseStatesOfProgram: w,
    initAttributes: v,
    enableAttribute: m,
    disableUnusedAttributes: A
  };
}
function sx(n, e, t) {
  let i;
  function r(c) {
    i = c;
  }
  function s(c, u) {
    n.drawArrays(i, c, u), t.update(u, i, 1);
  }
  function o(c, u, h) {
    h !== 0 && (n.drawArraysInstanced(i, c, u, h), t.update(u, i, h));
  }
  function a(c, u, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, c, 0, u, 0, h);
    let f = 0;
    for (let g = 0; g < h; g++)
      f += u[g];
    t.update(f, i, 1);
  }
  function l(c, u, h, d) {
    if (h === 0) return;
    const f = e.get("WEBGL_multi_draw");
    if (f === null)
      for (let g = 0; g < c.length; g++)
        o(c[g], u[g], d[g]);
    else {
      f.multiDrawArraysInstancedWEBGL(i, c, 0, u, 0, d, 0, h);
      let g = 0;
      for (let v = 0; v < h; v++)
        g += u[v] * d[v];
      t.update(g, i, 1);
    }
  }
  this.setMode = r, this.render = s, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function ox(n, e, t, i) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const w = e.get("EXT_texture_filter_anisotropic");
      r = n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function o(w) {
    return !(w !== gn && i.convert(w) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(w) {
    const U = w === Qr && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(w !== Hn && i.convert(w) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    w !== Nn && !U);
  }
  function l(w) {
    if (w === "highp") {
      if (n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.HIGH_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.HIGH_FLOAT).precision > 0)
        return "highp";
      w = "mediump";
    }
    return w === "mediump" && n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.MEDIUM_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp";
  const u = l(c);
  u !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", u, "instead."), c = u);
  const h = t.logarithmicDepthBuffer === !0, d = t.reverseDepthBuffer === !0 && e.has("EXT_clip_control"), f = n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS), g = n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS), v = n.getParameter(n.MAX_TEXTURE_SIZE), m = n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE), p = n.getParameter(n.MAX_VERTEX_ATTRIBS), A = n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS), E = n.getParameter(n.MAX_VARYING_VECTORS), S = n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS), O = g > 0, L = n.getParameter(n.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: s,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: c,
    logarithmicDepthBuffer: h,
    reverseDepthBuffer: d,
    maxTextures: f,
    maxVertexTextures: g,
    maxTextureSize: v,
    maxCubemapSize: m,
    maxAttributes: p,
    maxVertexUniforms: A,
    maxVaryings: E,
    maxFragmentUniforms: S,
    vertexTextures: O,
    maxSamples: L
  };
}
function ax(n) {
  const e = this;
  let t = null, i = 0, r = !1, s = !1;
  const o = new $n(), a = new Fe(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(h, d) {
    const f = h.length !== 0 || d || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    i !== 0 || r;
    return r = d, i = h.length, f;
  }, this.beginShadows = function() {
    s = !0, u(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(h, d) {
    t = u(h, d, 0);
  }, this.setState = function(h, d, f) {
    const g = h.clippingPlanes, v = h.clipIntersection, m = h.clipShadows, p = n.get(h);
    if (!r || g === null || g.length === 0 || s && !m)
      s ? u(null) : c();
    else {
      const A = s ? 0 : i, E = A * 4;
      let S = p.clippingState || null;
      l.value = S, S = u(g, d, E, f);
      for (let O = 0; O !== E; ++O)
        S[O] = t[O];
      p.clippingState = S, this.numIntersection = v ? this.numPlanes : 0, this.numPlanes += A;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = i > 0), e.numPlanes = i, e.numIntersection = 0;
  }
  function u(h, d, f, g) {
    const v = h !== null ? h.length : 0;
    let m = null;
    if (v !== 0) {
      if (m = l.value, g !== !0 || m === null) {
        const p = f + v * 4, A = d.matrixWorldInverse;
        a.getNormalMatrix(A), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let E = 0, S = f; E !== v; ++E, S += 4)
          o.copy(h[E]).applyMatrix4(A, a), o.normal.toArray(m, S), m[S + 3] = o.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return e.numPlanes = v, e.numIntersection = 0, m;
  }
}
function lx(n) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, a) {
    return a === xa ? o.mapping = ar : a === ya && (o.mapping = lr), o;
  }
  function i(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === xa || a === ya)
        if (e.has(o)) {
          const l = e.get(o).texture;
          return t(l, o.mapping);
        } else {
          const l = o.image;
          if (l && l.height > 0) {
            const c = new Rm(l.height);
            return c.fromEquirectangularTexture(n, o), e.set(o, c), o.addEventListener("dispose", r), t(c.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function r(o) {
    const a = o.target;
    a.removeEventListener("dispose", r);
    const l = e.get(a);
    l !== void 0 && (e.delete(a), l.dispose());
  }
  function s() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: i,
    dispose: s
  };
}
const Ji = 4, Dc = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], vi = 20, Yo = /* @__PURE__ */ new gg(), Ic = /* @__PURE__ */ new je();
let Zo = null, $o = 0, jo = 0, Ko = !1;
const gi = (1 + Math.sqrt(5)) / 2, $i = 1 / gi, Uc = [
  /* @__PURE__ */ new D(-gi, $i, 0),
  /* @__PURE__ */ new D(gi, $i, 0),
  /* @__PURE__ */ new D(-$i, 0, gi),
  /* @__PURE__ */ new D($i, 0, gi),
  /* @__PURE__ */ new D(0, gi, -$i),
  /* @__PURE__ */ new D(0, gi, $i),
  /* @__PURE__ */ new D(-1, 1, -1),
  /* @__PURE__ */ new D(1, 1, -1),
  /* @__PURE__ */ new D(-1, 1, 1),
  /* @__PURE__ */ new D(1, 1, 1)
], cx = /* @__PURE__ */ new D();
class Nc {
  /**
   * Constructs a new PMREM generator.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   */
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety.
   *
   * @param {Scene} scene - The scene to be captured.
   * @param {number} [sigma=0] - The blur radius in radians.
   * @param {number} [near=0.1] - The near plane distance.
   * @param {number} [far=100] - The far plane distance.
   * @param {Object} [options={}] - The configuration options.
   * @param {number} [options.size=256] - The texture size of the PMREM.
   * @param {Vector3} [options.renderTarget=origin] - The position of the internal cube camera that renders the scene.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromScene(e, t = 0, i = 0.1, r = 100, s = {}) {
    const {
      size: o = 256,
      position: a = cx
    } = s;
    Zo = this._renderer.getRenderTarget(), $o = this._renderer.getActiveCubeFace(), jo = this._renderer.getActiveMipmapLevel(), Ko = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(o);
    const l = this._allocateTargets();
    return l.depthBuffer = !0, this._sceneToCubeUV(e, i, r, l, a), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l), l;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   *
   * @param {Texture} equirectangular - The equirectangular texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   *
   * @param {Texture} cubemap - The cubemap texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Bc(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Fc(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodPlanes.length; e++)
      this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(Zo, $o, jo), this._renderer.xr.enabled = Ko, e.scissorTest = !1, Ls(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === ar || e.mapping === lr ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Zo = this._renderer.getRenderTarget(), $o = this._renderer.getActiveCubeFace(), jo = this._renderer.getActiveMipmapLevel(), Ko = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const i = t || this._allocateTargets();
    return this._textureToCubeUV(e, i), this._applyPMREM(i), this._cleanup(i), i;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, i = {
      magFilter: Sn,
      minFilter: Sn,
      generateMipmaps: !1,
      type: Qr,
      format: gn,
      colorSpace: cr,
      depthBuffer: !1
    }, r = Oc(e, t, i);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Oc(e, t, i);
      const { _lodMax: s } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = ux(s)), this._blurMaterial = hx(s, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new Jt(this._lodPlanes[0], e);
    this._renderer.compile(t, Yo);
  }
  _sceneToCubeUV(e, t, i, r, s) {
    const l = new an(90, 1, t, i), c = [1, -1, 1, 1, 1, 1], u = [1, 1, 1, -1, -1, -1], h = this._renderer, d = h.autoClear, f = h.toneMapping;
    h.getClearColor(Ic), h.toneMapping = ei, h.autoClear = !1;
    const g = new Xr({
      name: "PMREM.Background",
      side: Ht,
      depthWrite: !1,
      depthTest: !1
    }), v = new Jt(new mr(), g);
    let m = !1;
    const p = e.background;
    p ? p.isColor && (g.color.copy(p), e.background = null, m = !0) : (g.color.copy(Ic), m = !0);
    for (let A = 0; A < 6; A++) {
      const E = A % 3;
      E === 0 ? (l.up.set(0, c[A], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x + u[A], s.y, s.z)) : E === 1 ? (l.up.set(0, 0, c[A]), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y + u[A], s.z)) : (l.up.set(0, c[A], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y, s.z + u[A]));
      const S = this._cubeSize;
      Ls(r, E * S, A > 2 ? S : 0, S, S), h.setRenderTarget(r), m && h.render(v, l), h.render(e, l);
    }
    v.geometry.dispose(), v.material.dispose(), h.toneMapping = f, h.autoClear = d, e.background = p;
  }
  _textureToCubeUV(e, t) {
    const i = this._renderer, r = e.mapping === ar || e.mapping === lr;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = Bc()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Fc());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, o = new Jt(this._lodPlanes[0], s), a = s.uniforms;
    a.envMap.value = e;
    const l = this._cubeSize;
    Ls(t, 0, 0, 3 * l, 2 * l), i.setRenderTarget(t), i.render(o, Yo);
  }
  _applyPMREM(e) {
    const t = this._renderer, i = t.autoClear;
    t.autoClear = !1;
    const r = this._lodPlanes.length;
    for (let s = 1; s < r; s++) {
      const o = Math.sqrt(this._sigmas[s] * this._sigmas[s] - this._sigmas[s - 1] * this._sigmas[s - 1]), a = Uc[(r - s - 1) % Uc.length];
      this._blur(e, s - 1, s, o, a);
    }
    t.autoClear = i;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   *
   * @private
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn
   * @param {number} lodOut
   * @param {number} sigma
   * @param {Vector3} [poleAxis]
   */
  _blur(e, t, i, r, s) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      e,
      o,
      t,
      i,
      r,
      "latitudinal",
      s
    ), this._halfBlur(
      o,
      e,
      i,
      i,
      r,
      "longitudinal",
      s
    );
  }
  _halfBlur(e, t, i, r, s, o, a) {
    const l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const u = 3, h = new Jt(this._lodPlanes[r], c), d = c.uniforms, f = this._sizeLods[i] - 1, g = isFinite(s) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * vi - 1), v = s / g, m = isFinite(s) ? 1 + Math.floor(u * v) : vi;
    m > vi && console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);
    const p = [];
    let A = 0;
    for (let w = 0; w < vi; ++w) {
      const U = w / v, b = Math.exp(-U * U / 2);
      p.push(b), w === 0 ? A += b : w < m && (A += 2 * b);
    }
    for (let w = 0; w < p.length; w++)
      p[w] = p[w] / A;
    d.envMap.value = e.texture, d.samples.value = m, d.weights.value = p, d.latitudinal.value = o === "latitudinal", a && (d.poleAxis.value = a);
    const { _lodMax: E } = this;
    d.dTheta.value = g, d.mipInt.value = E - i;
    const S = this._sizeLods[r], O = 3 * S * (r > E - Ji ? r - E + Ji : 0), L = 4 * (this._cubeSize - S);
    Ls(t, O, L, 3 * S, 2 * S), l.setRenderTarget(t), l.render(h, Yo);
  }
}
function ux(n) {
  const e = [], t = [], i = [];
  let r = n;
  const s = n - Ji + 1 + Dc.length;
  for (let o = 0; o < s; o++) {
    const a = Math.pow(2, r);
    t.push(a);
    let l = 1 / a;
    o > n - Ji ? l = Dc[o - n + Ji - 1] : o === 0 && (l = 0), i.push(l);
    const c = 1 / (a - 2), u = -c, h = 1 + c, d = [u, u, h, u, h, h, u, u, h, h, u, h], f = 6, g = 6, v = 3, m = 2, p = 1, A = new Float32Array(v * g * f), E = new Float32Array(m * g * f), S = new Float32Array(p * g * f);
    for (let L = 0; L < f; L++) {
      const w = L % 3 * 2 / 3 - 1, U = L > 2 ? 0 : -1, b = [
        w,
        U,
        0,
        w + 2 / 3,
        U,
        0,
        w + 2 / 3,
        U + 1,
        0,
        w,
        U,
        0,
        w + 2 / 3,
        U + 1,
        0,
        w,
        U + 1,
        0
      ];
      A.set(b, v * g * L), E.set(d, m * g * L);
      const y = [L, L, L, L, L, L];
      S.set(y, p * g * L);
    }
    const O = new Qt();
    O.setAttribute("position", new vn(A, v)), O.setAttribute("uv", new vn(E, m)), O.setAttribute("faceIndex", new vn(S, p)), e.push(O), r > Ji && r--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: i };
}
function Oc(n, e, t) {
  const i = new Ri(n, e, t);
  return i.texture.mapping = ao, i.texture.name = "PMREM.cubeUv", i.scissorTest = !0, i;
}
function Ls(n, e, t, i, r) {
  n.viewport.set(e, t, i, r), n.scissor.set(e, t, i, r);
}
function hx(n, e, t) {
  const i = new Float32Array(vi), r = new D(0, 1, 0);
  return new si({
    name: "SphericalGaussianBlur",
    defines: {
      n: vi,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${n}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: i },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: r }
    },
    vertexShader: Tl(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: Qn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Fc() {
  return new si({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Tl(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: Qn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Bc() {
  return new si({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Tl(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: Qn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Tl() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function dx(n) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function i(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === xa || l === ya, u = l === ar || l === lr;
      if (c || u) {
        let h = e.get(a);
        const d = h !== void 0 ? h.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== d)
          return t === null && (t = new Nc(n)), h = c ? t.fromEquirectangular(a, h) : t.fromCubemap(a, h), h.texture.pmremVersion = a.pmremVersion, e.set(a, h), h.texture;
        if (h !== void 0)
          return h.texture;
        {
          const f = a.image;
          return c && f && f.height > 0 || u && f && r(f) ? (t === null && (t = new Nc(n)), h = c ? t.fromEquirectangular(a) : t.fromCubemap(a), h.texture.pmremVersion = a.pmremVersion, e.set(a, h), a.addEventListener("dispose", s), h.texture) : null;
        }
      }
    }
    return a;
  }
  function r(a) {
    let l = 0;
    const c = 6;
    for (let u = 0; u < c; u++)
      a[u] !== void 0 && l++;
    return l === c;
  }
  function s(a) {
    const l = a.target;
    l.removeEventListener("dispose", s);
    const c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function o() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return {
    get: i,
    dispose: o
  };
}
function fx(n) {
  const e = {};
  function t(i) {
    if (e[i] !== void 0)
      return e[i];
    let r;
    switch (i) {
      case "WEBGL_depth_texture":
        r = n.getExtension("WEBGL_depth_texture") || n.getExtension("MOZ_WEBGL_depth_texture") || n.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        r = n.getExtension("EXT_texture_filter_anisotropic") || n.getExtension("MOZ_EXT_texture_filter_anisotropic") || n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        r = n.getExtension("WEBGL_compressed_texture_s3tc") || n.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        r = n.getExtension("WEBGL_compressed_texture_pvrtc") || n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        r = n.getExtension(i);
    }
    return e[i] = r, r;
  }
  return {
    has: function(i) {
      return t(i) !== null;
    },
    init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    },
    get: function(i) {
      const r = t(i);
      return r === null && Gs("THREE.WebGLRenderer: " + i + " extension not supported."), r;
    }
  };
}
function px(n, e, t, i) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function o(h) {
    const d = h.target;
    d.index !== null && e.remove(d.index);
    for (const g in d.attributes)
      e.remove(d.attributes[g]);
    d.removeEventListener("dispose", o), delete r[d.id];
    const f = s.get(d);
    f && (e.remove(f), s.delete(d)), i.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, t.memory.geometries--;
  }
  function a(h, d) {
    return r[d.id] === !0 || (d.addEventListener("dispose", o), r[d.id] = !0, t.memory.geometries++), d;
  }
  function l(h) {
    const d = h.attributes;
    for (const f in d)
      e.update(d[f], n.ARRAY_BUFFER);
  }
  function c(h) {
    const d = [], f = h.index, g = h.attributes.position;
    let v = 0;
    if (f !== null) {
      const A = f.array;
      v = f.version;
      for (let E = 0, S = A.length; E < S; E += 3) {
        const O = A[E + 0], L = A[E + 1], w = A[E + 2];
        d.push(O, L, L, w, w, O);
      }
    } else if (g !== void 0) {
      const A = g.array;
      v = g.version;
      for (let E = 0, S = A.length / 3 - 1; E < S; E += 3) {
        const O = E + 0, L = E + 1, w = E + 2;
        d.push(O, L, L, w, w, O);
      }
    } else
      return;
    const m = new (_h(d) ? Sh : Mh)(d, 1);
    m.version = v;
    const p = s.get(h);
    p && e.remove(p), s.set(h, m);
  }
  function u(h) {
    const d = s.get(h);
    if (d) {
      const f = h.index;
      f !== null && d.version < f.version && c(h);
    } else
      c(h);
    return s.get(h);
  }
  return {
    get: a,
    update: l,
    getWireframeAttribute: u
  };
}
function mx(n, e, t) {
  let i;
  function r(d) {
    i = d;
  }
  let s, o;
  function a(d) {
    s = d.type, o = d.bytesPerElement;
  }
  function l(d, f) {
    n.drawElements(i, f, s, d * o), t.update(f, i, 1);
  }
  function c(d, f, g) {
    g !== 0 && (n.drawElementsInstanced(i, f, s, d * o, g), t.update(f, i, g));
  }
  function u(d, f, g) {
    if (g === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, f, 0, s, d, 0, g);
    let m = 0;
    for (let p = 0; p < g; p++)
      m += f[p];
    t.update(m, i, 1);
  }
  function h(d, f, g, v) {
    if (g === 0) return;
    const m = e.get("WEBGL_multi_draw");
    if (m === null)
      for (let p = 0; p < d.length; p++)
        c(d[p] / o, f[p], v[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(i, f, 0, s, d, 0, v, 0, g);
      let p = 0;
      for (let A = 0; A < g; A++)
        p += f[A] * v[A];
      t.update(p, i, 1);
    }
  }
  this.setMode = r, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = u, this.renderMultiDrawInstances = h;
}
function gx(n) {
  const e = {
    geometries: 0,
    textures: 0
  }, t = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function i(s, o, a) {
    switch (t.calls++, o) {
      case n.TRIANGLES:
        t.triangles += a * (s / 3);
        break;
      case n.LINES:
        t.lines += a * (s / 2);
        break;
      case n.LINE_STRIP:
        t.lines += a * (s - 1);
        break;
      case n.LINE_LOOP:
        t.lines += a * s;
        break;
      case n.POINTS:
        t.points += a * s;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return {
    memory: e,
    render: t,
    programs: null,
    autoReset: !0,
    reset: r,
    update: i
  };
}
function _x(n, e, t) {
  const i = /* @__PURE__ */ new WeakMap(), r = new xt();
  function s(o, a, l) {
    const c = o.morphTargetInfluences, u = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, h = u !== void 0 ? u.length : 0;
    let d = i.get(a);
    if (d === void 0 || d.count !== h) {
      let b = function() {
        w.dispose(), i.delete(a), a.removeEventListener("dispose", b);
      };
      d !== void 0 && d.texture.dispose();
      const f = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, v = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [], p = a.morphAttributes.normal || [], A = a.morphAttributes.color || [];
      let E = 0;
      f === !0 && (E = 1), g === !0 && (E = 2), v === !0 && (E = 3);
      let S = a.attributes.position.count * E, O = 1;
      S > e.maxTextureSize && (O = Math.ceil(S / e.maxTextureSize), S = e.maxTextureSize);
      const L = new Float32Array(S * O * 4 * h), w = new vh(L, S, O, h);
      w.type = Nn, w.needsUpdate = !0;
      const U = E * 4;
      for (let y = 0; y < h; y++) {
        const x = m[y], C = p[y], P = A[y], N = S * O * 4 * y;
        for (let G = 0; G < x.count; G++) {
          const F = G * U;
          f === !0 && (r.fromBufferAttribute(x, G), L[N + F + 0] = r.x, L[N + F + 1] = r.y, L[N + F + 2] = r.z, L[N + F + 3] = 0), g === !0 && (r.fromBufferAttribute(C, G), L[N + F + 4] = r.x, L[N + F + 5] = r.y, L[N + F + 6] = r.z, L[N + F + 7] = 0), v === !0 && (r.fromBufferAttribute(P, G), L[N + F + 8] = r.x, L[N + F + 9] = r.y, L[N + F + 10] = r.z, L[N + F + 11] = P.itemSize === 4 ? r.w : 1);
        }
      }
      d = {
        count: h,
        texture: w,
        size: new ce(S, O)
      }, i.set(a, d), a.addEventListener("dispose", b);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(n, "morphTexture", o.morphTexture, t);
    else {
      let f = 0;
      for (let v = 0; v < c.length; v++)
        f += c[v];
      const g = a.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(n, "morphTargetBaseInfluence", g), l.getUniforms().setValue(n, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(n, "morphTargetsTexture", d.texture, t), l.getUniforms().setValue(n, "morphTargetsTextureSize", d.size);
  }
  return {
    update: s
  };
}
function vx(n, e, t, i) {
  let r = /* @__PURE__ */ new WeakMap();
  function s(l) {
    const c = i.render.frame, u = l.geometry, h = e.get(l, u);
    if (r.get(h) !== c && (e.update(h), r.set(h, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), r.get(l) !== c && (t.update(l.instanceMatrix, n.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, n.ARRAY_BUFFER), r.set(l, c))), l.isSkinnedMesh) {
      const d = l.skeleton;
      r.get(d) !== c && (d.update(), r.set(d, c));
    }
    return h;
  }
  function o() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    const c = l.target;
    c.removeEventListener("dispose", a), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return {
    update: s,
    dispose: o
  };
}
const Bh = /* @__PURE__ */ new Gt(), zc = /* @__PURE__ */ new Rh(1, 1), zh = /* @__PURE__ */ new vh(), kh = /* @__PURE__ */ new hm(), Hh = /* @__PURE__ */ new bh(), kc = [], Hc = [], Gc = new Float32Array(16), Vc = new Float32Array(9), Wc = new Float32Array(4);
function _r(n, e, t) {
  const i = n[0];
  if (i <= 0 || i > 0) return n;
  const r = e * t;
  let s = kc[r];
  if (s === void 0 && (s = new Float32Array(r), kc[r] = s), e !== 0) {
    i.toArray(s, 0);
    for (let o = 1, a = 0; o !== e; ++o)
      a += t, n[o].toArray(s, a);
  }
  return s;
}
function bt(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0, i = n.length; t < i; t++)
    if (n[t] !== e[t]) return !1;
  return !0;
}
function At(n, e) {
  for (let t = 0, i = e.length; t < i; t++)
    n[t] = e[t];
}
function fo(n, e) {
  let t = Hc[e];
  t === void 0 && (t = new Int32Array(e), Hc[e] = t);
  for (let i = 0; i !== e; ++i)
    t[i] = n.allocateTextureUnit();
  return t;
}
function xx(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1f(this.addr, e), t[0] = e);
}
function yx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (n.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (bt(t, e)) return;
    n.uniform2fv(this.addr, e), At(t, e);
  }
}
function Mx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (n.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (bt(t, e)) return;
    n.uniform3fv(this.addr, e), At(t, e);
  }
}
function Sx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (bt(t, e)) return;
    n.uniform4fv(this.addr, e), At(t, e);
  }
}
function Ex(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (bt(t, e)) return;
    n.uniformMatrix2fv(this.addr, !1, e), At(t, e);
  } else {
    if (bt(t, i)) return;
    Wc.set(i), n.uniformMatrix2fv(this.addr, !1, Wc), At(t, i);
  }
}
function Tx(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (bt(t, e)) return;
    n.uniformMatrix3fv(this.addr, !1, e), At(t, e);
  } else {
    if (bt(t, i)) return;
    Vc.set(i), n.uniformMatrix3fv(this.addr, !1, Vc), At(t, i);
  }
}
function bx(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (bt(t, e)) return;
    n.uniformMatrix4fv(this.addr, !1, e), At(t, e);
  } else {
    if (bt(t, i)) return;
    Gc.set(i), n.uniformMatrix4fv(this.addr, !1, Gc), At(t, i);
  }
}
function Ax(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1i(this.addr, e), t[0] = e);
}
function wx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (n.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (bt(t, e)) return;
    n.uniform2iv(this.addr, e), At(t, e);
  }
}
function Rx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (bt(t, e)) return;
    n.uniform3iv(this.addr, e), At(t, e);
  }
}
function Cx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (bt(t, e)) return;
    n.uniform4iv(this.addr, e), At(t, e);
  }
}
function Px(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1ui(this.addr, e), t[0] = e);
}
function Lx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (n.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (bt(t, e)) return;
    n.uniform2uiv(this.addr, e), At(t, e);
  }
}
function Dx(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (bt(t, e)) return;
    n.uniform3uiv(this.addr, e), At(t, e);
  }
}
function Ix(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (bt(t, e)) return;
    n.uniform4uiv(this.addr, e), At(t, e);
  }
}
function Ux(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r);
  let s;
  this.type === n.SAMPLER_2D_SHADOW ? (zc.compareFunction = gh, s = zc) : s = Bh, t.setTexture2D(e || s, r);
}
function Nx(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTexture3D(e || kh, r);
}
function Ox(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTextureCube(e || Hh, r);
}
function Fx(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTexture2DArray(e || zh, r);
}
function Bx(n) {
  switch (n) {
    case 5126:
      return xx;
    // FLOAT
    case 35664:
      return yx;
    // _VEC2
    case 35665:
      return Mx;
    // _VEC3
    case 35666:
      return Sx;
    // _VEC4
    case 35674:
      return Ex;
    // _MAT2
    case 35675:
      return Tx;
    // _MAT3
    case 35676:
      return bx;
    // _MAT4
    case 5124:
    case 35670:
      return Ax;
    // INT, BOOL
    case 35667:
    case 35671:
      return wx;
    // _VEC2
    case 35668:
    case 35672:
      return Rx;
    // _VEC3
    case 35669:
    case 35673:
      return Cx;
    // _VEC4
    case 5125:
      return Px;
    // UINT
    case 36294:
      return Lx;
    // _VEC2
    case 36295:
      return Dx;
    // _VEC3
    case 36296:
      return Ix;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Ux;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Nx;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Ox;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Fx;
  }
}
function zx(n, e) {
  n.uniform1fv(this.addr, e);
}
function kx(n, e) {
  const t = _r(e, this.size, 2);
  n.uniform2fv(this.addr, t);
}
function Hx(n, e) {
  const t = _r(e, this.size, 3);
  n.uniform3fv(this.addr, t);
}
function Gx(n, e) {
  const t = _r(e, this.size, 4);
  n.uniform4fv(this.addr, t);
}
function Vx(n, e) {
  const t = _r(e, this.size, 4);
  n.uniformMatrix2fv(this.addr, !1, t);
}
function Wx(n, e) {
  const t = _r(e, this.size, 9);
  n.uniformMatrix3fv(this.addr, !1, t);
}
function Xx(n, e) {
  const t = _r(e, this.size, 16);
  n.uniformMatrix4fv(this.addr, !1, t);
}
function qx(n, e) {
  n.uniform1iv(this.addr, e);
}
function Yx(n, e) {
  n.uniform2iv(this.addr, e);
}
function Zx(n, e) {
  n.uniform3iv(this.addr, e);
}
function $x(n, e) {
  n.uniform4iv(this.addr, e);
}
function jx(n, e) {
  n.uniform1uiv(this.addr, e);
}
function Kx(n, e) {
  n.uniform2uiv(this.addr, e);
}
function Jx(n, e) {
  n.uniform3uiv(this.addr, e);
}
function Qx(n, e) {
  n.uniform4uiv(this.addr, e);
}
function e0(n, e, t) {
  const i = this.cache, r = e.length, s = fo(t, r);
  bt(i, s) || (n.uniform1iv(this.addr, s), At(i, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture2D(e[o] || Bh, s[o]);
}
function t0(n, e, t) {
  const i = this.cache, r = e.length, s = fo(t, r);
  bt(i, s) || (n.uniform1iv(this.addr, s), At(i, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture3D(e[o] || kh, s[o]);
}
function n0(n, e, t) {
  const i = this.cache, r = e.length, s = fo(t, r);
  bt(i, s) || (n.uniform1iv(this.addr, s), At(i, s));
  for (let o = 0; o !== r; ++o)
    t.setTextureCube(e[o] || Hh, s[o]);
}
function i0(n, e, t) {
  const i = this.cache, r = e.length, s = fo(t, r);
  bt(i, s) || (n.uniform1iv(this.addr, s), At(i, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture2DArray(e[o] || zh, s[o]);
}
function r0(n) {
  switch (n) {
    case 5126:
      return zx;
    // FLOAT
    case 35664:
      return kx;
    // _VEC2
    case 35665:
      return Hx;
    // _VEC3
    case 35666:
      return Gx;
    // _VEC4
    case 35674:
      return Vx;
    // _MAT2
    case 35675:
      return Wx;
    // _MAT3
    case 35676:
      return Xx;
    // _MAT4
    case 5124:
    case 35670:
      return qx;
    // INT, BOOL
    case 35667:
    case 35671:
      return Yx;
    // _VEC2
    case 35668:
    case 35672:
      return Zx;
    // _VEC3
    case 35669:
    case 35673:
      return $x;
    // _VEC4
    case 5125:
      return jx;
    // UINT
    case 36294:
      return Kx;
    // _VEC2
    case 36295:
      return Jx;
    // _VEC3
    case 36296:
      return Qx;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return e0;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return t0;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return n0;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return i0;
  }
}
class s0 {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.setValue = Bx(t.type);
  }
}
class o0 {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = r0(t.type);
  }
}
class a0 {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, i) {
    const r = this.seq;
    for (let s = 0, o = r.length; s !== o; ++s) {
      const a = r[s];
      a.setValue(e, t[a.id], i);
    }
  }
}
const Jo = /(\w+)(\])?(\[|\.)?/g;
function Xc(n, e) {
  n.seq.push(e), n.map[e.id] = e;
}
function l0(n, e, t) {
  const i = n.name, r = i.length;
  for (Jo.lastIndex = 0; ; ) {
    const s = Jo.exec(i), o = Jo.lastIndex;
    let a = s[1];
    const l = s[2] === "]", c = s[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === r) {
      Xc(t, c === void 0 ? new s0(a, n, e) : new o0(a, n, e));
      break;
    } else {
      let h = t.map[a];
      h === void 0 && (h = new a0(a), Xc(t, h)), t = h;
    }
  }
}
class Vs {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const i = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let r = 0; r < i; ++r) {
      const s = e.getActiveUniform(t, r), o = e.getUniformLocation(t, s.name);
      l0(s, o, this);
    }
  }
  setValue(e, t, i, r) {
    const s = this.map[t];
    s !== void 0 && s.setValue(e, i, r);
  }
  setOptional(e, t, i) {
    const r = t[i];
    r !== void 0 && this.setValue(e, i, r);
  }
  static upload(e, t, i, r) {
    for (let s = 0, o = t.length; s !== o; ++s) {
      const a = t[s], l = i[a.id];
      l.needsUpdate !== !1 && a.setValue(e, l.value, r);
    }
  }
  static seqWithValue(e, t) {
    const i = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      const o = e[r];
      o.id in t && i.push(o);
    }
    return i;
  }
}
function qc(n, e, t) {
  const i = n.createShader(e);
  return n.shaderSource(i, t), n.compileShader(i), i;
}
const c0 = 37297;
let u0 = 0;
function h0(n, e) {
  const t = n.split(`
`), i = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let o = r; o < s; o++) {
    const a = o + 1;
    i.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
  }
  return i.join(`
`);
}
const Yc = /* @__PURE__ */ new Fe();
function d0(n) {
  $e._getMatrix(Yc, $e.workingColorSpace, n);
  const e = `mat3( ${Yc.elements.map((t) => t.toFixed(4))} )`;
  switch ($e.getTransfer(n)) {
    case Zs:
      return [e, "LinearTransferOETF"];
    case it:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", n), [e, "LinearTransferOETF"];
  }
}
function Zc(n, e, t) {
  const i = n.getShaderParameter(e, n.COMPILE_STATUS), r = n.getShaderInfoLog(e).trim();
  if (i && r === "") return "";
  const s = /ERROR: 0:(\d+)/.exec(r);
  if (s) {
    const o = parseInt(s[1]);
    return t.toUpperCase() + `

` + r + `

` + h0(n.getShaderSource(e), o);
  } else
    return r;
}
function f0(n, e) {
  const t = d0(e);
  return [
    `vec4 ${n}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function p0(n, e) {
  let t;
  switch (e) {
    case Np:
      t = "Linear";
      break;
    case Op:
      t = "Reinhard";
      break;
    case Fp:
      t = "Cineon";
      break;
    case Bp:
      t = "ACESFilmic";
      break;
    case kp:
      t = "AgX";
      break;
    case Hp:
      t = "Neutral";
      break;
    case zp:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + n + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const Ds = /* @__PURE__ */ new D();
function m0() {
  $e.getLuminanceCoefficients(Ds);
  const n = Ds.x.toFixed(4), e = Ds.y.toFixed(4), t = Ds.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function g0(n) {
  return [
    n.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    n.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(wr).join(`
`);
}
function _0(n) {
  const e = [];
  for (const t in n) {
    const i = n[t];
    i !== !1 && e.push("#define " + t + " " + i);
  }
  return e.join(`
`);
}
function v0(n, e) {
  const t = {}, i = n.getProgramParameter(e, n.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < i; r++) {
    const s = n.getActiveAttrib(e, r), o = s.name;
    let a = 1;
    s.type === n.FLOAT_MAT2 && (a = 2), s.type === n.FLOAT_MAT3 && (a = 3), s.type === n.FLOAT_MAT4 && (a = 4), t[o] = {
      type: s.type,
      location: n.getAttribLocation(e, o),
      locationSize: a
    };
  }
  return t;
}
function wr(n) {
  return n !== "";
}
function $c(n, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return n.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function jc(n, e) {
  return n.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const x0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Qa(n) {
  return n.replace(x0, M0);
}
const y0 = /* @__PURE__ */ new Map();
function M0(n, e) {
  let t = ze[e];
  if (t === void 0) {
    const i = y0.get(e);
    if (i !== void 0)
      t = ze[i], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, i);
    else
      throw new Error("Can not resolve #include <" + e + ">");
  }
  return Qa(t);
}
const S0 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Kc(n) {
  return n.replace(S0, E0);
}
function E0(n, e, t, i) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++)
    r += i.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function Jc(n) {
  let e = `precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;
  return n.precision === "highp" ? e += `
#define HIGH_PRECISION` : n.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : n.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function T0(n) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return n.shadowMapType === ih ? e = "SHADOWMAP_TYPE_PCF" : n.shadowMapType === pp ? e = "SHADOWMAP_TYPE_PCF_SOFT" : n.shadowMapType === In && (e = "SHADOWMAP_TYPE_VSM"), e;
}
function b0(n) {
  let e = "ENVMAP_TYPE_CUBE";
  if (n.envMap)
    switch (n.envMapMode) {
      case ar:
      case lr:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case ao:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}
function A0(n) {
  let e = "ENVMAP_MODE_REFLECTION";
  if (n.envMap)
    switch (n.envMapMode) {
      case lr:
        e = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return e;
}
function w0(n) {
  let e = "ENVMAP_BLENDING_NONE";
  if (n.envMap)
    switch (n.combine) {
      case rh:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Ip:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case Up:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}
function R0(n) {
  const e = n.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, i = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 7 * 16)), texelHeight: i, maxMip: t };
}
function C0(n, e, t, i) {
  const r = n.getContext(), s = t.defines;
  let o = t.vertexShader, a = t.fragmentShader;
  const l = T0(t), c = b0(t), u = A0(t), h = w0(t), d = R0(t), f = g0(t), g = _0(s), v = r.createProgram();
  let m, p, A = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g
  ].filter(wr).join(`
`), m.length > 0 && (m += `
`), p = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g
  ].filter(wr).join(`
`), p.length > 0 && (p += `
`)) : (m = [
    Jc(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g,
    t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    t.batching ? "#define USE_BATCHING" : "",
    t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    t.instancing ? "#define USE_INSTANCING" : "",
    t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.map ? "#define USE_MAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + u : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    t.mapUv ? "#define MAP_UV " + t.mapUv : "",
    t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
    t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
    t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
    t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
    t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
    t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
    t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
    t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
    t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
    t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
    t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
    t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
    t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
    t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
    t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
    t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
    t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
    t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
    t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
    t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
    t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
    t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
    //
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.skinning ? "#define USE_SKINNING" : "",
    t.morphTargets ? "#define USE_MORPHTARGETS" : "",
    t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    t.morphColors ? "#define USE_MORPHCOLORS" : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(wr).join(`
`), p = [
    Jc(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g,
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    t.map ? "#define USE_MAP" : "",
    t.matcap ? "#define USE_MATCAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + c : "",
    t.envMap ? "#define " + u : "",
    t.envMap ? "#define " + h : "",
    d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
    d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
    d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoat ? "#define USE_CLEARCOAT" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.dispersion ? "#define USE_DISPERSION" : "",
    t.iridescence ? "#define USE_IRIDESCENCE" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaTest ? "#define USE_ALPHATEST" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.sheen ? "#define USE_SHEEN" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.gradientMap ? "#define USE_GRADIENTMAP" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    t.toneMapping !== ei ? "#define TONE_MAPPING" : "",
    t.toneMapping !== ei ? ze.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    t.toneMapping !== ei ? p0("toneMapping", t.toneMapping) : "",
    t.dithering ? "#define DITHERING" : "",
    t.opaque ? "#define OPAQUE" : "",
    ze.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    f0("linearToOutputTexel", t.outputColorSpace),
    m0(),
    t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
    `
`
  ].filter(wr).join(`
`)), o = Qa(o), o = $c(o, t), o = jc(o, t), a = Qa(a), a = $c(a, t), a = jc(a, t), o = Kc(o), a = Kc(a), t.isRawShaderMaterial !== !0 && (A = `#version 300 es
`, m = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, p = [
    "#define varying in",
    t.glslVersion === ic ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    t.glslVersion === ic ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + p);
  const E = A + m + o, S = A + p + a, O = qc(r, r.VERTEX_SHADER, E), L = qc(r, r.FRAGMENT_SHADER, S);
  r.attachShader(v, O), r.attachShader(v, L), t.index0AttributeName !== void 0 ? r.bindAttribLocation(v, 0, t.index0AttributeName) : t.morphTargets === !0 && r.bindAttribLocation(v, 0, "position"), r.linkProgram(v);
  function w(x) {
    if (n.debug.checkShaderErrors) {
      const C = r.getProgramInfoLog(v).trim(), P = r.getShaderInfoLog(O).trim(), N = r.getShaderInfoLog(L).trim();
      let G = !0, F = !0;
      if (r.getProgramParameter(v, r.LINK_STATUS) === !1)
        if (G = !1, typeof n.debug.onShaderError == "function")
          n.debug.onShaderError(r, v, O, L);
        else {
          const q = Zc(r, O, "vertex"), H = Zc(r, L, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(v, r.VALIDATE_STATUS) + `

Material Name: ` + x.name + `
Material Type: ` + x.type + `

Program Info Log: ` + C + `
` + q + `
` + H
          );
        }
      else C !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", C) : (P === "" || N === "") && (F = !1);
      F && (x.diagnostics = {
        runnable: G,
        programLog: C,
        vertexShader: {
          log: P,
          prefix: m
        },
        fragmentShader: {
          log: N,
          prefix: p
        }
      });
    }
    r.deleteShader(O), r.deleteShader(L), U = new Vs(r, v), b = v0(r, v);
  }
  let U;
  this.getUniforms = function() {
    return U === void 0 && w(this), U;
  };
  let b;
  this.getAttributes = function() {
    return b === void 0 && w(this), b;
  };
  let y = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return y === !1 && (y = r.getProgramParameter(v, c0)), y;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), r.deleteProgram(v), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = u0++, this.cacheKey = e, this.usedTimes = 1, this.program = v, this.vertexShader = O, this.fragmentShader = L, this;
}
let P0 = 0;
class L0 {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    const t = e.vertexShader, i = e.fragmentShader, r = this._getShaderStage(t), s = this._getShaderStage(i), o = this._getShaderCacheForMaterial(e);
    return o.has(r) === !1 && (o.add(r), r.usedTimes++), o.has(s) === !1 && (o.add(s), s.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const i of t)
      i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let i = t.get(e);
    return i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(e, i)), i;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let i = t.get(e);
    return i === void 0 && (i = new D0(e), t.set(e, i)), i;
  }
}
class D0 {
  constructor(e) {
    this.id = P0++, this.code = e, this.usedTimes = 0;
  }
}
function I0(n, e, t, i, r, s, o) {
  const a = new xh(), l = new L0(), c = /* @__PURE__ */ new Set(), u = [], h = r.logarithmicDepthBuffer, d = r.vertexTextures;
  let f = r.precision;
  const g = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function v(b) {
    return c.add(b), b === 0 ? "uv" : `uv${b}`;
  }
  function m(b, y, x, C, P) {
    const N = C.fog, G = P.geometry, F = b.isMeshStandardMaterial ? C.environment : null, q = (b.isMeshStandardMaterial ? t : e).get(b.envMap || F), H = q && q.mapping === ao ? q.image.height : null, ne = g[b.type];
    b.precision !== null && (f = r.getMaxPrecision(b.precision), f !== b.precision && console.warn("THREE.WebGLProgram.getParameters:", b.precision, "not supported, using", f, "instead."));
    const ee = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, he = ee !== void 0 ? ee.length : 0;
    let Pe = 0;
    G.morphAttributes.position !== void 0 && (Pe = 1), G.morphAttributes.normal !== void 0 && (Pe = 2), G.morphAttributes.color !== void 0 && (Pe = 3);
    let Ge, j, se, fe;
    if (ne) {
      const tt = yn[ne];
      Ge = tt.vertexShader, j = tt.fragmentShader;
    } else
      Ge = b.vertexShader, j = b.fragmentShader, l.update(b), se = l.getVertexShaderID(b), fe = l.getFragmentShaderID(b);
    const de = n.getRenderTarget(), Ae = n.state.buffers.depth.getReversed(), ke = P.isInstancedMesh === !0, we = P.isBatchedMesh === !0, qe = !!b.map, nt = !!b.matcap, Ve = !!q, R = !!b.aoMap, pt = !!b.lightMap, te = !!b.bumpMap, re = !!b.normalMap, K = !!b.displacementMap, pe = !!b.emissiveMap, J = !!b.metalnessMap, T = !!b.roughnessMap, _ = b.anisotropy > 0, z = b.clearcoat > 0, Y = b.dispersion > 0, Q = b.iridescence > 0, $ = b.sheen > 0, be = b.transmission > 0, ue = _ && !!b.anisotropyMap, ye = z && !!b.clearcoatMap, We = z && !!b.clearcoatNormalMap, le = z && !!b.clearcoatRoughnessMap, Se = Q && !!b.iridescenceMap, Le = Q && !!b.iridescenceThicknessMap, De = $ && !!b.sheenColorMap, Me = $ && !!b.sheenRoughnessMap, Xe = !!b.specularMap, Be = !!b.specularColorMap, st = !!b.specularIntensityMap, I = be && !!b.transmissionMap, _e = be && !!b.thicknessMap, Z = !!b.gradientMap, ie = !!b.alphaMap, xe = b.alphaTest > 0, ve = !!b.alphaHash, Oe = !!b.extensions;
    let mt = ei;
    b.toneMapped && (de === null || de.isXRRenderTarget === !0) && (mt = n.toneMapping);
    const Pt = {
      shaderID: ne,
      shaderType: b.type,
      shaderName: b.name,
      vertexShader: Ge,
      fragmentShader: j,
      defines: b.defines,
      customVertexShaderID: se,
      customFragmentShaderID: fe,
      isRawShaderMaterial: b.isRawShaderMaterial === !0,
      glslVersion: b.glslVersion,
      precision: f,
      batching: we,
      batchingColor: we && P._colorsTexture !== null,
      instancing: ke,
      instancingColor: ke && P.instanceColor !== null,
      instancingMorph: ke && P.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: de === null ? n.outputColorSpace : de.isXRRenderTarget === !0 ? de.texture.colorSpace : cr,
      alphaToCoverage: !!b.alphaToCoverage,
      map: qe,
      matcap: nt,
      envMap: Ve,
      envMapMode: Ve && q.mapping,
      envMapCubeUVHeight: H,
      aoMap: R,
      lightMap: pt,
      bumpMap: te,
      normalMap: re,
      displacementMap: d && K,
      emissiveMap: pe,
      normalMapObjectSpace: re && b.normalMapType === qp,
      normalMapTangentSpace: re && b.normalMapType === Xp,
      metalnessMap: J,
      roughnessMap: T,
      anisotropy: _,
      anisotropyMap: ue,
      clearcoat: z,
      clearcoatMap: ye,
      clearcoatNormalMap: We,
      clearcoatRoughnessMap: le,
      dispersion: Y,
      iridescence: Q,
      iridescenceMap: Se,
      iridescenceThicknessMap: Le,
      sheen: $,
      sheenColorMap: De,
      sheenRoughnessMap: Me,
      specularMap: Xe,
      specularColorMap: Be,
      specularIntensityMap: st,
      transmission: be,
      transmissionMap: I,
      thicknessMap: _e,
      gradientMap: Z,
      opaque: b.transparent === !1 && b.blending === tr && b.alphaToCoverage === !1,
      alphaMap: ie,
      alphaTest: xe,
      alphaHash: ve,
      combine: b.combine,
      //
      mapUv: qe && v(b.map.channel),
      aoMapUv: R && v(b.aoMap.channel),
      lightMapUv: pt && v(b.lightMap.channel),
      bumpMapUv: te && v(b.bumpMap.channel),
      normalMapUv: re && v(b.normalMap.channel),
      displacementMapUv: K && v(b.displacementMap.channel),
      emissiveMapUv: pe && v(b.emissiveMap.channel),
      metalnessMapUv: J && v(b.metalnessMap.channel),
      roughnessMapUv: T && v(b.roughnessMap.channel),
      anisotropyMapUv: ue && v(b.anisotropyMap.channel),
      clearcoatMapUv: ye && v(b.clearcoatMap.channel),
      clearcoatNormalMapUv: We && v(b.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: le && v(b.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Se && v(b.iridescenceMap.channel),
      iridescenceThicknessMapUv: Le && v(b.iridescenceThicknessMap.channel),
      sheenColorMapUv: De && v(b.sheenColorMap.channel),
      sheenRoughnessMapUv: Me && v(b.sheenRoughnessMap.channel),
      specularMapUv: Xe && v(b.specularMap.channel),
      specularColorMapUv: Be && v(b.specularColorMap.channel),
      specularIntensityMapUv: st && v(b.specularIntensityMap.channel),
      transmissionMapUv: I && v(b.transmissionMap.channel),
      thicknessMapUv: _e && v(b.thicknessMap.channel),
      alphaMapUv: ie && v(b.alphaMap.channel),
      //
      vertexTangents: !!G.attributes.tangent && (re || _),
      vertexColors: b.vertexColors,
      vertexAlphas: b.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4,
      pointsUvs: P.isPoints === !0 && !!G.attributes.uv && (qe || ie),
      fog: !!N,
      useFog: b.fog === !0,
      fogExp2: !!N && N.isFogExp2,
      flatShading: b.flatShading === !0,
      sizeAttenuation: b.sizeAttenuation === !0,
      logarithmicDepthBuffer: h,
      reverseDepthBuffer: Ae,
      skinning: P.isSkinnedMesh === !0,
      morphTargets: G.morphAttributes.position !== void 0,
      morphNormals: G.morphAttributes.normal !== void 0,
      morphColors: G.morphAttributes.color !== void 0,
      morphTargetsCount: he,
      morphTextureStride: Pe,
      numDirLights: y.directional.length,
      numPointLights: y.point.length,
      numSpotLights: y.spot.length,
      numSpotLightMaps: y.spotLightMap.length,
      numRectAreaLights: y.rectArea.length,
      numHemiLights: y.hemi.length,
      numDirLightShadows: y.directionalShadowMap.length,
      numPointLightShadows: y.pointShadowMap.length,
      numSpotLightShadows: y.spotShadowMap.length,
      numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
      numLightProbes: y.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: b.dithering,
      shadowMapEnabled: n.shadowMap.enabled && x.length > 0,
      shadowMapType: n.shadowMap.type,
      toneMapping: mt,
      decodeVideoTexture: qe && b.map.isVideoTexture === !0 && $e.getTransfer(b.map.colorSpace) === it,
      decodeVideoTextureEmissive: pe && b.emissiveMap.isVideoTexture === !0 && $e.getTransfer(b.emissiveMap.colorSpace) === it,
      premultipliedAlpha: b.premultipliedAlpha,
      doubleSided: b.side === Un,
      flipSided: b.side === Ht,
      useDepthPacking: b.depthPacking >= 0,
      depthPacking: b.depthPacking || 0,
      index0AttributeName: b.index0AttributeName,
      extensionClipCullDistance: Oe && b.extensions.clipCullDistance === !0 && i.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Oe && b.extensions.multiDraw === !0 || we) && i.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: i.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: b.customProgramCacheKey()
    };
    return Pt.vertexUv1s = c.has(1), Pt.vertexUv2s = c.has(2), Pt.vertexUv3s = c.has(3), c.clear(), Pt;
  }
  function p(b) {
    const y = [];
    if (b.shaderID ? y.push(b.shaderID) : (y.push(b.customVertexShaderID), y.push(b.customFragmentShaderID)), b.defines !== void 0)
      for (const x in b.defines)
        y.push(x), y.push(b.defines[x]);
    return b.isRawShaderMaterial === !1 && (A(y, b), E(y, b), y.push(n.outputColorSpace)), y.push(b.customProgramCacheKey), y.join();
  }
  function A(b, y) {
    b.push(y.precision), b.push(y.outputColorSpace), b.push(y.envMapMode), b.push(y.envMapCubeUVHeight), b.push(y.mapUv), b.push(y.alphaMapUv), b.push(y.lightMapUv), b.push(y.aoMapUv), b.push(y.bumpMapUv), b.push(y.normalMapUv), b.push(y.displacementMapUv), b.push(y.emissiveMapUv), b.push(y.metalnessMapUv), b.push(y.roughnessMapUv), b.push(y.anisotropyMapUv), b.push(y.clearcoatMapUv), b.push(y.clearcoatNormalMapUv), b.push(y.clearcoatRoughnessMapUv), b.push(y.iridescenceMapUv), b.push(y.iridescenceThicknessMapUv), b.push(y.sheenColorMapUv), b.push(y.sheenRoughnessMapUv), b.push(y.specularMapUv), b.push(y.specularColorMapUv), b.push(y.specularIntensityMapUv), b.push(y.transmissionMapUv), b.push(y.thicknessMapUv), b.push(y.combine), b.push(y.fogExp2), b.push(y.sizeAttenuation), b.push(y.morphTargetsCount), b.push(y.morphAttributeCount), b.push(y.numDirLights), b.push(y.numPointLights), b.push(y.numSpotLights), b.push(y.numSpotLightMaps), b.push(y.numHemiLights), b.push(y.numRectAreaLights), b.push(y.numDirLightShadows), b.push(y.numPointLightShadows), b.push(y.numSpotLightShadows), b.push(y.numSpotLightShadowsWithMaps), b.push(y.numLightProbes), b.push(y.shadowMapType), b.push(y.toneMapping), b.push(y.numClippingPlanes), b.push(y.numClipIntersection), b.push(y.depthPacking);
  }
  function E(b, y) {
    a.disableAll(), y.supportsVertexTextures && a.enable(0), y.instancing && a.enable(1), y.instancingColor && a.enable(2), y.instancingMorph && a.enable(3), y.matcap && a.enable(4), y.envMap && a.enable(5), y.normalMapObjectSpace && a.enable(6), y.normalMapTangentSpace && a.enable(7), y.clearcoat && a.enable(8), y.iridescence && a.enable(9), y.alphaTest && a.enable(10), y.vertexColors && a.enable(11), y.vertexAlphas && a.enable(12), y.vertexUv1s && a.enable(13), y.vertexUv2s && a.enable(14), y.vertexUv3s && a.enable(15), y.vertexTangents && a.enable(16), y.anisotropy && a.enable(17), y.alphaHash && a.enable(18), y.batching && a.enable(19), y.dispersion && a.enable(20), y.batchingColor && a.enable(21), b.push(a.mask), a.disableAll(), y.fog && a.enable(0), y.useFog && a.enable(1), y.flatShading && a.enable(2), y.logarithmicDepthBuffer && a.enable(3), y.reverseDepthBuffer && a.enable(4), y.skinning && a.enable(5), y.morphTargets && a.enable(6), y.morphNormals && a.enable(7), y.morphColors && a.enable(8), y.premultipliedAlpha && a.enable(9), y.shadowMapEnabled && a.enable(10), y.doubleSided && a.enable(11), y.flipSided && a.enable(12), y.useDepthPacking && a.enable(13), y.dithering && a.enable(14), y.transmission && a.enable(15), y.sheen && a.enable(16), y.opaque && a.enable(17), y.pointsUvs && a.enable(18), y.decodeVideoTexture && a.enable(19), y.decodeVideoTextureEmissive && a.enable(20), y.alphaToCoverage && a.enable(21), b.push(a.mask);
  }
  function S(b) {
    const y = g[b.type];
    let x;
    if (y) {
      const C = yn[y];
      x = Tm.clone(C.uniforms);
    } else
      x = b.uniforms;
    return x;
  }
  function O(b, y) {
    let x;
    for (let C = 0, P = u.length; C < P; C++) {
      const N = u[C];
      if (N.cacheKey === y) {
        x = N, ++x.usedTimes;
        break;
      }
    }
    return x === void 0 && (x = new C0(n, y, b, s), u.push(x)), x;
  }
  function L(b) {
    if (--b.usedTimes === 0) {
      const y = u.indexOf(b);
      u[y] = u[u.length - 1], u.pop(), b.destroy();
    }
  }
  function w(b) {
    l.remove(b);
  }
  function U() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: p,
    getUniforms: S,
    acquireProgram: O,
    releaseProgram: L,
    releaseShaderCache: w,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: u,
    dispose: U
  };
}
function U0() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(o) {
    return n.has(o);
  }
  function t(o) {
    let a = n.get(o);
    return a === void 0 && (a = {}, n.set(o, a)), a;
  }
  function i(o) {
    n.delete(o);
  }
  function r(o, a, l) {
    n.get(o)[a] = l;
  }
  function s() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: e,
    get: t,
    remove: i,
    update: r,
    dispose: s
  };
}
function N0(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.material.id !== e.material.id ? n.material.id - e.material.id : n.z !== e.z ? n.z - e.z : n.id - e.id;
}
function Qc(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.z !== e.z ? e.z - n.z : n.id - e.id;
}
function eu() {
  const n = [];
  let e = 0;
  const t = [], i = [], r = [];
  function s() {
    e = 0, t.length = 0, i.length = 0, r.length = 0;
  }
  function o(h, d, f, g, v, m) {
    let p = n[e];
    return p === void 0 ? (p = {
      id: h.id,
      object: h,
      geometry: d,
      material: f,
      groupOrder: g,
      renderOrder: h.renderOrder,
      z: v,
      group: m
    }, n[e] = p) : (p.id = h.id, p.object = h, p.geometry = d, p.material = f, p.groupOrder = g, p.renderOrder = h.renderOrder, p.z = v, p.group = m), e++, p;
  }
  function a(h, d, f, g, v, m) {
    const p = o(h, d, f, g, v, m);
    f.transmission > 0 ? i.push(p) : f.transparent === !0 ? r.push(p) : t.push(p);
  }
  function l(h, d, f, g, v, m) {
    const p = o(h, d, f, g, v, m);
    f.transmission > 0 ? i.unshift(p) : f.transparent === !0 ? r.unshift(p) : t.unshift(p);
  }
  function c(h, d) {
    t.length > 1 && t.sort(h || N0), i.length > 1 && i.sort(d || Qc), r.length > 1 && r.sort(d || Qc);
  }
  function u() {
    for (let h = e, d = n.length; h < d; h++) {
      const f = n[h];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
    }
  }
  return {
    opaque: t,
    transmissive: i,
    transparent: r,
    init: s,
    push: a,
    unshift: l,
    finish: u,
    sort: c
  };
}
function O0() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(i, r) {
    const s = n.get(i);
    let o;
    return s === void 0 ? (o = new eu(), n.set(i, [o])) : r >= s.length ? (o = new eu(), s.push(o)) : o = s[r], o;
  }
  function t() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: t
  };
}
function F0() {
  const n = {};
  return {
    get: function(e) {
      if (n[e.id] !== void 0)
        return n[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            direction: new D(),
            color: new je()
          };
          break;
        case "SpotLight":
          t = {
            position: new D(),
            direction: new D(),
            color: new je(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          t = {
            position: new D(),
            color: new je(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          t = {
            direction: new D(),
            skyColor: new je(),
            groundColor: new je()
          };
          break;
        case "RectAreaLight":
          t = {
            color: new je(),
            position: new D(),
            halfWidth: new D(),
            halfHeight: new D()
          };
          break;
      }
      return n[e.id] = t, t;
    }
  };
}
function B0() {
  const n = {};
  return {
    get: function(e) {
      if (n[e.id] !== void 0)
        return n[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ce()
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ce()
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ce(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return n[e.id] = t, t;
    }
  };
}
let z0 = 0;
function k0(n, e) {
  return (e.castShadow ? 2 : 0) - (n.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (n.map ? 1 : 0);
}
function H0(n) {
  const e = new F0(), t = B0(), i = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let c = 0; c < 9; c++) i.probe.push(new D());
  const r = new D(), s = new at(), o = new at();
  function a(c) {
    let u = 0, h = 0, d = 0;
    for (let b = 0; b < 9; b++) i.probe[b].set(0, 0, 0);
    let f = 0, g = 0, v = 0, m = 0, p = 0, A = 0, E = 0, S = 0, O = 0, L = 0, w = 0;
    c.sort(k0);
    for (let b = 0, y = c.length; b < y; b++) {
      const x = c[b], C = x.color, P = x.intensity, N = x.distance, G = x.shadow && x.shadow.map ? x.shadow.map.texture : null;
      if (x.isAmbientLight)
        u += C.r * P, h += C.g * P, d += C.b * P;
      else if (x.isLightProbe) {
        for (let F = 0; F < 9; F++)
          i.probe[F].addScaledVector(x.sh.coefficients[F], P);
        w++;
      } else if (x.isDirectionalLight) {
        const F = e.get(x);
        if (F.color.copy(x.color).multiplyScalar(x.intensity), x.castShadow) {
          const q = x.shadow, H = t.get(x);
          H.shadowIntensity = q.intensity, H.shadowBias = q.bias, H.shadowNormalBias = q.normalBias, H.shadowRadius = q.radius, H.shadowMapSize = q.mapSize, i.directionalShadow[f] = H, i.directionalShadowMap[f] = G, i.directionalShadowMatrix[f] = x.shadow.matrix, A++;
        }
        i.directional[f] = F, f++;
      } else if (x.isSpotLight) {
        const F = e.get(x);
        F.position.setFromMatrixPosition(x.matrixWorld), F.color.copy(C).multiplyScalar(P), F.distance = N, F.coneCos = Math.cos(x.angle), F.penumbraCos = Math.cos(x.angle * (1 - x.penumbra)), F.decay = x.decay, i.spot[v] = F;
        const q = x.shadow;
        if (x.map && (i.spotLightMap[O] = x.map, O++, q.updateMatrices(x), x.castShadow && L++), i.spotLightMatrix[v] = q.matrix, x.castShadow) {
          const H = t.get(x);
          H.shadowIntensity = q.intensity, H.shadowBias = q.bias, H.shadowNormalBias = q.normalBias, H.shadowRadius = q.radius, H.shadowMapSize = q.mapSize, i.spotShadow[v] = H, i.spotShadowMap[v] = G, S++;
        }
        v++;
      } else if (x.isRectAreaLight) {
        const F = e.get(x);
        F.color.copy(C).multiplyScalar(P), F.halfWidth.set(x.width * 0.5, 0, 0), F.halfHeight.set(0, x.height * 0.5, 0), i.rectArea[m] = F, m++;
      } else if (x.isPointLight) {
        const F = e.get(x);
        if (F.color.copy(x.color).multiplyScalar(x.intensity), F.distance = x.distance, F.decay = x.decay, x.castShadow) {
          const q = x.shadow, H = t.get(x);
          H.shadowIntensity = q.intensity, H.shadowBias = q.bias, H.shadowNormalBias = q.normalBias, H.shadowRadius = q.radius, H.shadowMapSize = q.mapSize, H.shadowCameraNear = q.camera.near, H.shadowCameraFar = q.camera.far, i.pointShadow[g] = H, i.pointShadowMap[g] = G, i.pointShadowMatrix[g] = x.shadow.matrix, E++;
        }
        i.point[g] = F, g++;
      } else if (x.isHemisphereLight) {
        const F = e.get(x);
        F.skyColor.copy(x.color).multiplyScalar(P), F.groundColor.copy(x.groundColor).multiplyScalar(P), i.hemi[p] = F, p++;
      }
    }
    m > 0 && (n.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = me.LTC_FLOAT_1, i.rectAreaLTC2 = me.LTC_FLOAT_2) : (i.rectAreaLTC1 = me.LTC_HALF_1, i.rectAreaLTC2 = me.LTC_HALF_2)), i.ambient[0] = u, i.ambient[1] = h, i.ambient[2] = d;
    const U = i.hash;
    (U.directionalLength !== f || U.pointLength !== g || U.spotLength !== v || U.rectAreaLength !== m || U.hemiLength !== p || U.numDirectionalShadows !== A || U.numPointShadows !== E || U.numSpotShadows !== S || U.numSpotMaps !== O || U.numLightProbes !== w) && (i.directional.length = f, i.spot.length = v, i.rectArea.length = m, i.point.length = g, i.hemi.length = p, i.directionalShadow.length = A, i.directionalShadowMap.length = A, i.pointShadow.length = E, i.pointShadowMap.length = E, i.spotShadow.length = S, i.spotShadowMap.length = S, i.directionalShadowMatrix.length = A, i.pointShadowMatrix.length = E, i.spotLightMatrix.length = S + O - L, i.spotLightMap.length = O, i.numSpotLightShadowsWithMaps = L, i.numLightProbes = w, U.directionalLength = f, U.pointLength = g, U.spotLength = v, U.rectAreaLength = m, U.hemiLength = p, U.numDirectionalShadows = A, U.numPointShadows = E, U.numSpotShadows = S, U.numSpotMaps = O, U.numLightProbes = w, i.version = z0++);
  }
  function l(c, u) {
    let h = 0, d = 0, f = 0, g = 0, v = 0;
    const m = u.matrixWorldInverse;
    for (let p = 0, A = c.length; p < A; p++) {
      const E = c[p];
      if (E.isDirectionalLight) {
        const S = i.directional[h];
        S.direction.setFromMatrixPosition(E.matrixWorld), r.setFromMatrixPosition(E.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(m), h++;
      } else if (E.isSpotLight) {
        const S = i.spot[f];
        S.position.setFromMatrixPosition(E.matrixWorld), S.position.applyMatrix4(m), S.direction.setFromMatrixPosition(E.matrixWorld), r.setFromMatrixPosition(E.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(m), f++;
      } else if (E.isRectAreaLight) {
        const S = i.rectArea[g];
        S.position.setFromMatrixPosition(E.matrixWorld), S.position.applyMatrix4(m), o.identity(), s.copy(E.matrixWorld), s.premultiply(m), o.extractRotation(s), S.halfWidth.set(E.width * 0.5, 0, 0), S.halfHeight.set(0, E.height * 0.5, 0), S.halfWidth.applyMatrix4(o), S.halfHeight.applyMatrix4(o), g++;
      } else if (E.isPointLight) {
        const S = i.point[d];
        S.position.setFromMatrixPosition(E.matrixWorld), S.position.applyMatrix4(m), d++;
      } else if (E.isHemisphereLight) {
        const S = i.hemi[v];
        S.direction.setFromMatrixPosition(E.matrixWorld), S.direction.transformDirection(m), v++;
      }
    }
  }
  return {
    setup: a,
    setupView: l,
    state: i
  };
}
function tu(n) {
  const e = new H0(n), t = [], i = [];
  function r(u) {
    c.camera = u, t.length = 0, i.length = 0;
  }
  function s(u) {
    t.push(u);
  }
  function o(u) {
    i.push(u);
  }
  function a() {
    e.setup(t);
  }
  function l(u) {
    e.setupView(t, u);
  }
  const c = {
    lightsArray: t,
    shadowsArray: i,
    camera: null,
    lights: e,
    transmissionRenderTarget: {}
  };
  return {
    init: r,
    state: c,
    setupLights: a,
    setupLightsView: l,
    pushLight: s,
    pushShadow: o
  };
}
function G0(n) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    const o = e.get(r);
    let a;
    return o === void 0 ? (a = new tu(n), e.set(r, [a])) : s >= o.length ? (a = new tu(n), o.push(a)) : a = o[s], a;
  }
  function i() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: i
  };
}
const V0 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, W0 = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function X0(n, e, t) {
  let i = new Ah();
  const r = new ce(), s = new ce(), o = new xt(), a = new fg({ depthPacking: Wp }), l = new pg(), c = {}, u = t.maxTextureSize, h = { [ri]: Ht, [Ht]: ri, [Un]: Un }, d = new si({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new ce() },
      radius: { value: 4 }
    },
    vertexShader: V0,
    fragmentShader: W0
  }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const g = new Qt();
  g.setAttribute(
    "position",
    new vn(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const v = new Jt(g, d), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = ih;
  let p = this.type;
  this.render = function(L, w, U) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || L.length === 0) return;
    const b = n.getRenderTarget(), y = n.getActiveCubeFace(), x = n.getActiveMipmapLevel(), C = n.state;
    C.setBlending(Qn), C.buffers.color.setClear(1, 1, 1, 1), C.buffers.depth.setTest(!0), C.setScissorTest(!1);
    const P = p !== In && this.type === In, N = p === In && this.type !== In;
    for (let G = 0, F = L.length; G < F; G++) {
      const q = L[G], H = q.shadow;
      if (H === void 0) {
        console.warn("THREE.WebGLShadowMap:", q, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === !1 && H.needsUpdate === !1) continue;
      r.copy(H.mapSize);
      const ne = H.getFrameExtents();
      if (r.multiply(ne), s.copy(H.mapSize), (r.x > u || r.y > u) && (r.x > u && (s.x = Math.floor(u / ne.x), r.x = s.x * ne.x, H.mapSize.x = s.x), r.y > u && (s.y = Math.floor(u / ne.y), r.y = s.y * ne.y, H.mapSize.y = s.y)), H.map === null || P === !0 || N === !0) {
        const he = this.type !== In ? { minFilter: _n, magFilter: _n } : {};
        H.map !== null && H.map.dispose(), H.map = new Ri(r.x, r.y, he), H.map.texture.name = q.name + ".shadowMap", H.camera.updateProjectionMatrix();
      }
      n.setRenderTarget(H.map), n.clear();
      const ee = H.getViewportCount();
      for (let he = 0; he < ee; he++) {
        const Pe = H.getViewport(he);
        o.set(
          s.x * Pe.x,
          s.y * Pe.y,
          s.x * Pe.z,
          s.y * Pe.w
        ), C.viewport(o), H.updateMatrices(q, he), i = H.getFrustum(), S(w, U, H.camera, q, this.type);
      }
      H.isPointLightShadow !== !0 && this.type === In && A(H, U), H.needsUpdate = !1;
    }
    p = this.type, m.needsUpdate = !1, n.setRenderTarget(b, y, x);
  };
  function A(L, w) {
    const U = e.update(v);
    d.defines.VSM_SAMPLES !== L.blurSamples && (d.defines.VSM_SAMPLES = L.blurSamples, f.defines.VSM_SAMPLES = L.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), L.mapPass === null && (L.mapPass = new Ri(r.x, r.y)), d.uniforms.shadow_pass.value = L.map.texture, d.uniforms.resolution.value = L.mapSize, d.uniforms.radius.value = L.radius, n.setRenderTarget(L.mapPass), n.clear(), n.renderBufferDirect(w, null, U, d, v, null), f.uniforms.shadow_pass.value = L.mapPass.texture, f.uniforms.resolution.value = L.mapSize, f.uniforms.radius.value = L.radius, n.setRenderTarget(L.map), n.clear(), n.renderBufferDirect(w, null, U, f, v, null);
  }
  function E(L, w, U, b) {
    let y = null;
    const x = U.isPointLight === !0 ? L.customDistanceMaterial : L.customDepthMaterial;
    if (x !== void 0)
      y = x;
    else if (y = U.isPointLight === !0 ? l : a, n.localClippingEnabled && w.clipShadows === !0 && Array.isArray(w.clippingPlanes) && w.clippingPlanes.length !== 0 || w.displacementMap && w.displacementScale !== 0 || w.alphaMap && w.alphaTest > 0 || w.map && w.alphaTest > 0) {
      const C = y.uuid, P = w.uuid;
      let N = c[C];
      N === void 0 && (N = {}, c[C] = N);
      let G = N[P];
      G === void 0 && (G = y.clone(), N[P] = G, w.addEventListener("dispose", O)), y = G;
    }
    if (y.visible = w.visible, y.wireframe = w.wireframe, b === In ? y.side = w.shadowSide !== null ? w.shadowSide : w.side : y.side = w.shadowSide !== null ? w.shadowSide : h[w.side], y.alphaMap = w.alphaMap, y.alphaTest = w.alphaTest, y.map = w.map, y.clipShadows = w.clipShadows, y.clippingPlanes = w.clippingPlanes, y.clipIntersection = w.clipIntersection, y.displacementMap = w.displacementMap, y.displacementScale = w.displacementScale, y.displacementBias = w.displacementBias, y.wireframeLinewidth = w.wireframeLinewidth, y.linewidth = w.linewidth, U.isPointLight === !0 && y.isMeshDistanceMaterial === !0) {
      const C = n.properties.get(y);
      C.light = U;
    }
    return y;
  }
  function S(L, w, U, b, y) {
    if (L.visible === !1) return;
    if (L.layers.test(w.layers) && (L.isMesh || L.isLine || L.isPoints) && (L.castShadow || L.receiveShadow && y === In) && (!L.frustumCulled || i.intersectsObject(L))) {
      L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse, L.matrixWorld);
      const P = e.update(L), N = L.material;
      if (Array.isArray(N)) {
        const G = P.groups;
        for (let F = 0, q = G.length; F < q; F++) {
          const H = G[F], ne = N[H.materialIndex];
          if (ne && ne.visible) {
            const ee = E(L, ne, b, y);
            L.onBeforeShadow(n, L, w, U, P, ee, H), n.renderBufferDirect(U, null, P, ee, L, H), L.onAfterShadow(n, L, w, U, P, ee, H);
          }
        }
      } else if (N.visible) {
        const G = E(L, N, b, y);
        L.onBeforeShadow(n, L, w, U, P, G, null), n.renderBufferDirect(U, null, P, G, L, null), L.onAfterShadow(n, L, w, U, P, G, null);
      }
    }
    const C = L.children;
    for (let P = 0, N = C.length; P < N; P++)
      S(C[P], w, U, b, y);
  }
  function O(L) {
    L.target.removeEventListener("dispose", O);
    for (const U in c) {
      const b = c[U], y = L.target.uuid;
      y in b && (b[y].dispose(), delete b[y]);
    }
  }
}
const q0 = {
  [da]: fa,
  [pa]: _a,
  [ma]: va,
  [or]: ga,
  [fa]: da,
  [_a]: pa,
  [va]: ma,
  [ga]: or
};
function Y0(n, e) {
  function t() {
    let I = !1;
    const _e = new xt();
    let Z = null;
    const ie = new xt(0, 0, 0, 0);
    return {
      setMask: function(xe) {
        Z !== xe && !I && (n.colorMask(xe, xe, xe, xe), Z = xe);
      },
      setLocked: function(xe) {
        I = xe;
      },
      setClear: function(xe, ve, Oe, mt, Pt) {
        Pt === !0 && (xe *= mt, ve *= mt, Oe *= mt), _e.set(xe, ve, Oe, mt), ie.equals(_e) === !1 && (n.clearColor(xe, ve, Oe, mt), ie.copy(_e));
      },
      reset: function() {
        I = !1, Z = null, ie.set(-1, 0, 0, 0);
      }
    };
  }
  function i() {
    let I = !1, _e = !1, Z = null, ie = null, xe = null;
    return {
      setReversed: function(ve) {
        if (_e !== ve) {
          const Oe = e.get("EXT_clip_control");
          ve ? Oe.clipControlEXT(Oe.LOWER_LEFT_EXT, Oe.ZERO_TO_ONE_EXT) : Oe.clipControlEXT(Oe.LOWER_LEFT_EXT, Oe.NEGATIVE_ONE_TO_ONE_EXT), _e = ve;
          const mt = xe;
          xe = null, this.setClear(mt);
        }
      },
      getReversed: function() {
        return _e;
      },
      setTest: function(ve) {
        ve ? de(n.DEPTH_TEST) : Ae(n.DEPTH_TEST);
      },
      setMask: function(ve) {
        Z !== ve && !I && (n.depthMask(ve), Z = ve);
      },
      setFunc: function(ve) {
        if (_e && (ve = q0[ve]), ie !== ve) {
          switch (ve) {
            case da:
              n.depthFunc(n.NEVER);
              break;
            case fa:
              n.depthFunc(n.ALWAYS);
              break;
            case pa:
              n.depthFunc(n.LESS);
              break;
            case or:
              n.depthFunc(n.LEQUAL);
              break;
            case ma:
              n.depthFunc(n.EQUAL);
              break;
            case ga:
              n.depthFunc(n.GEQUAL);
              break;
            case _a:
              n.depthFunc(n.GREATER);
              break;
            case va:
              n.depthFunc(n.NOTEQUAL);
              break;
            default:
              n.depthFunc(n.LEQUAL);
          }
          ie = ve;
        }
      },
      setLocked: function(ve) {
        I = ve;
      },
      setClear: function(ve) {
        xe !== ve && (_e && (ve = 1 - ve), n.clearDepth(ve), xe = ve);
      },
      reset: function() {
        I = !1, Z = null, ie = null, xe = null, _e = !1;
      }
    };
  }
  function r() {
    let I = !1, _e = null, Z = null, ie = null, xe = null, ve = null, Oe = null, mt = null, Pt = null;
    return {
      setTest: function(tt) {
        I || (tt ? de(n.STENCIL_TEST) : Ae(n.STENCIL_TEST));
      },
      setMask: function(tt) {
        _e !== tt && !I && (n.stencilMask(tt), _e = tt);
      },
      setFunc: function(tt, ln, wn) {
        (Z !== tt || ie !== ln || xe !== wn) && (n.stencilFunc(tt, ln, wn), Z = tt, ie = ln, xe = wn);
      },
      setOp: function(tt, ln, wn) {
        (ve !== tt || Oe !== ln || mt !== wn) && (n.stencilOp(tt, ln, wn), ve = tt, Oe = ln, mt = wn);
      },
      setLocked: function(tt) {
        I = tt;
      },
      setClear: function(tt) {
        Pt !== tt && (n.clearStencil(tt), Pt = tt);
      },
      reset: function() {
        I = !1, _e = null, Z = null, ie = null, xe = null, ve = null, Oe = null, mt = null, Pt = null;
      }
    };
  }
  const s = new t(), o = new i(), a = new r(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let u = {}, h = {}, d = /* @__PURE__ */ new WeakMap(), f = [], g = null, v = !1, m = null, p = null, A = null, E = null, S = null, O = null, L = null, w = new je(0, 0, 0), U = 0, b = !1, y = null, x = null, C = null, P = null, N = null;
  const G = n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let F = !1, q = 0;
  const H = n.getParameter(n.VERSION);
  H.indexOf("WebGL") !== -1 ? (q = parseFloat(/^WebGL (\d)/.exec(H)[1]), F = q >= 1) : H.indexOf("OpenGL ES") !== -1 && (q = parseFloat(/^OpenGL ES (\d)/.exec(H)[1]), F = q >= 2);
  let ne = null, ee = {};
  const he = n.getParameter(n.SCISSOR_BOX), Pe = n.getParameter(n.VIEWPORT), Ge = new xt().fromArray(he), j = new xt().fromArray(Pe);
  function se(I, _e, Z, ie) {
    const xe = new Uint8Array(4), ve = n.createTexture();
    n.bindTexture(I, ve), n.texParameteri(I, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(I, n.TEXTURE_MAG_FILTER, n.NEAREST);
    for (let Oe = 0; Oe < Z; Oe++)
      I === n.TEXTURE_3D || I === n.TEXTURE_2D_ARRAY ? n.texImage3D(_e, 0, n.RGBA, 1, 1, ie, 0, n.RGBA, n.UNSIGNED_BYTE, xe) : n.texImage2D(_e + Oe, 0, n.RGBA, 1, 1, 0, n.RGBA, n.UNSIGNED_BYTE, xe);
    return ve;
  }
  const fe = {};
  fe[n.TEXTURE_2D] = se(n.TEXTURE_2D, n.TEXTURE_2D, 1), fe[n.TEXTURE_CUBE_MAP] = se(n.TEXTURE_CUBE_MAP, n.TEXTURE_CUBE_MAP_POSITIVE_X, 6), fe[n.TEXTURE_2D_ARRAY] = se(n.TEXTURE_2D_ARRAY, n.TEXTURE_2D_ARRAY, 1, 1), fe[n.TEXTURE_3D] = se(n.TEXTURE_3D, n.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), de(n.DEPTH_TEST), o.setFunc(or), te(!1), re(Kl), de(n.CULL_FACE), R(Qn);
  function de(I) {
    u[I] !== !0 && (n.enable(I), u[I] = !0);
  }
  function Ae(I) {
    u[I] !== !1 && (n.disable(I), u[I] = !1);
  }
  function ke(I, _e) {
    return h[I] !== _e ? (n.bindFramebuffer(I, _e), h[I] = _e, I === n.DRAW_FRAMEBUFFER && (h[n.FRAMEBUFFER] = _e), I === n.FRAMEBUFFER && (h[n.DRAW_FRAMEBUFFER] = _e), !0) : !1;
  }
  function we(I, _e) {
    let Z = f, ie = !1;
    if (I) {
      Z = d.get(_e), Z === void 0 && (Z = [], d.set(_e, Z));
      const xe = I.textures;
      if (Z.length !== xe.length || Z[0] !== n.COLOR_ATTACHMENT0) {
        for (let ve = 0, Oe = xe.length; ve < Oe; ve++)
          Z[ve] = n.COLOR_ATTACHMENT0 + ve;
        Z.length = xe.length, ie = !0;
      }
    } else
      Z[0] !== n.BACK && (Z[0] = n.BACK, ie = !0);
    ie && n.drawBuffers(Z);
  }
  function qe(I) {
    return g !== I ? (n.useProgram(I), g = I, !0) : !1;
  }
  const nt = {
    [_i]: n.FUNC_ADD,
    [gp]: n.FUNC_SUBTRACT,
    [_p]: n.FUNC_REVERSE_SUBTRACT
  };
  nt[vp] = n.MIN, nt[xp] = n.MAX;
  const Ve = {
    [yp]: n.ZERO,
    [Mp]: n.ONE,
    [Sp]: n.SRC_COLOR,
    [ua]: n.SRC_ALPHA,
    [Rp]: n.SRC_ALPHA_SATURATE,
    [Ap]: n.DST_COLOR,
    [Tp]: n.DST_ALPHA,
    [Ep]: n.ONE_MINUS_SRC_COLOR,
    [ha]: n.ONE_MINUS_SRC_ALPHA,
    [wp]: n.ONE_MINUS_DST_COLOR,
    [bp]: n.ONE_MINUS_DST_ALPHA,
    [Cp]: n.CONSTANT_COLOR,
    [Pp]: n.ONE_MINUS_CONSTANT_COLOR,
    [Lp]: n.CONSTANT_ALPHA,
    [Dp]: n.ONE_MINUS_CONSTANT_ALPHA
  };
  function R(I, _e, Z, ie, xe, ve, Oe, mt, Pt, tt) {
    if (I === Qn) {
      v === !0 && (Ae(n.BLEND), v = !1);
      return;
    }
    if (v === !1 && (de(n.BLEND), v = !0), I !== mp) {
      if (I !== m || tt !== b) {
        if ((p !== _i || S !== _i) && (n.blendEquation(n.FUNC_ADD), p = _i, S = _i), tt)
          switch (I) {
            case tr:
              n.blendFuncSeparate(n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case Jl:
              n.blendFunc(n.ONE, n.ONE);
              break;
            case Ql:
              n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
              break;
            case ec:
              n.blendFuncSeparate(n.ZERO, n.SRC_COLOR, n.ZERO, n.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", I);
              break;
          }
        else
          switch (I) {
            case tr:
              n.blendFuncSeparate(n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case Jl:
              n.blendFunc(n.SRC_ALPHA, n.ONE);
              break;
            case Ql:
              n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
              break;
            case ec:
              n.blendFunc(n.ZERO, n.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", I);
              break;
          }
        A = null, E = null, O = null, L = null, w.set(0, 0, 0), U = 0, m = I, b = tt;
      }
      return;
    }
    xe = xe || _e, ve = ve || Z, Oe = Oe || ie, (_e !== p || xe !== S) && (n.blendEquationSeparate(nt[_e], nt[xe]), p = _e, S = xe), (Z !== A || ie !== E || ve !== O || Oe !== L) && (n.blendFuncSeparate(Ve[Z], Ve[ie], Ve[ve], Ve[Oe]), A = Z, E = ie, O = ve, L = Oe), (mt.equals(w) === !1 || Pt !== U) && (n.blendColor(mt.r, mt.g, mt.b, Pt), w.copy(mt), U = Pt), m = I, b = !1;
  }
  function pt(I, _e) {
    I.side === Un ? Ae(n.CULL_FACE) : de(n.CULL_FACE);
    let Z = I.side === Ht;
    _e && (Z = !Z), te(Z), I.blending === tr && I.transparent === !1 ? R(Qn) : R(I.blending, I.blendEquation, I.blendSrc, I.blendDst, I.blendEquationAlpha, I.blendSrcAlpha, I.blendDstAlpha, I.blendColor, I.blendAlpha, I.premultipliedAlpha), o.setFunc(I.depthFunc), o.setTest(I.depthTest), o.setMask(I.depthWrite), s.setMask(I.colorWrite);
    const ie = I.stencilWrite;
    a.setTest(ie), ie && (a.setMask(I.stencilWriteMask), a.setFunc(I.stencilFunc, I.stencilRef, I.stencilFuncMask), a.setOp(I.stencilFail, I.stencilZFail, I.stencilZPass)), pe(I.polygonOffset, I.polygonOffsetFactor, I.polygonOffsetUnits), I.alphaToCoverage === !0 ? de(n.SAMPLE_ALPHA_TO_COVERAGE) : Ae(n.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function te(I) {
    y !== I && (I ? n.frontFace(n.CW) : n.frontFace(n.CCW), y = I);
  }
  function re(I) {
    I !== dp ? (de(n.CULL_FACE), I !== x && (I === Kl ? n.cullFace(n.BACK) : I === fp ? n.cullFace(n.FRONT) : n.cullFace(n.FRONT_AND_BACK))) : Ae(n.CULL_FACE), x = I;
  }
  function K(I) {
    I !== C && (F && n.lineWidth(I), C = I);
  }
  function pe(I, _e, Z) {
    I ? (de(n.POLYGON_OFFSET_FILL), (P !== _e || N !== Z) && (n.polygonOffset(_e, Z), P = _e, N = Z)) : Ae(n.POLYGON_OFFSET_FILL);
  }
  function J(I) {
    I ? de(n.SCISSOR_TEST) : Ae(n.SCISSOR_TEST);
  }
  function T(I) {
    I === void 0 && (I = n.TEXTURE0 + G - 1), ne !== I && (n.activeTexture(I), ne = I);
  }
  function _(I, _e, Z) {
    Z === void 0 && (ne === null ? Z = n.TEXTURE0 + G - 1 : Z = ne);
    let ie = ee[Z];
    ie === void 0 && (ie = { type: void 0, texture: void 0 }, ee[Z] = ie), (ie.type !== I || ie.texture !== _e) && (ne !== Z && (n.activeTexture(Z), ne = Z), n.bindTexture(I, _e || fe[I]), ie.type = I, ie.texture = _e);
  }
  function z() {
    const I = ee[ne];
    I !== void 0 && I.type !== void 0 && (n.bindTexture(I.type, null), I.type = void 0, I.texture = void 0);
  }
  function Y() {
    try {
      n.compressedTexImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Q() {
    try {
      n.compressedTexImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function $() {
    try {
      n.texSubImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function be() {
    try {
      n.texSubImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function ue() {
    try {
      n.compressedTexSubImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function ye() {
    try {
      n.compressedTexSubImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function We() {
    try {
      n.texStorage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function le() {
    try {
      n.texStorage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Se() {
    try {
      n.texImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Le() {
    try {
      n.texImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function De(I) {
    Ge.equals(I) === !1 && (n.scissor(I.x, I.y, I.z, I.w), Ge.copy(I));
  }
  function Me(I) {
    j.equals(I) === !1 && (n.viewport(I.x, I.y, I.z, I.w), j.copy(I));
  }
  function Xe(I, _e) {
    let Z = c.get(_e);
    Z === void 0 && (Z = /* @__PURE__ */ new WeakMap(), c.set(_e, Z));
    let ie = Z.get(I);
    ie === void 0 && (ie = n.getUniformBlockIndex(_e, I.name), Z.set(I, ie));
  }
  function Be(I, _e) {
    const ie = c.get(_e).get(I);
    l.get(_e) !== ie && (n.uniformBlockBinding(_e, ie, I.__bindingPointIndex), l.set(_e, ie));
  }
  function st() {
    n.disable(n.BLEND), n.disable(n.CULL_FACE), n.disable(n.DEPTH_TEST), n.disable(n.POLYGON_OFFSET_FILL), n.disable(n.SCISSOR_TEST), n.disable(n.STENCIL_TEST), n.disable(n.SAMPLE_ALPHA_TO_COVERAGE), n.blendEquation(n.FUNC_ADD), n.blendFunc(n.ONE, n.ZERO), n.blendFuncSeparate(n.ONE, n.ZERO, n.ONE, n.ZERO), n.blendColor(0, 0, 0, 0), n.colorMask(!0, !0, !0, !0), n.clearColor(0, 0, 0, 0), n.depthMask(!0), n.depthFunc(n.LESS), o.setReversed(!1), n.clearDepth(1), n.stencilMask(4294967295), n.stencilFunc(n.ALWAYS, 0, 4294967295), n.stencilOp(n.KEEP, n.KEEP, n.KEEP), n.clearStencil(0), n.cullFace(n.BACK), n.frontFace(n.CCW), n.polygonOffset(0, 0), n.activeTexture(n.TEXTURE0), n.bindFramebuffer(n.FRAMEBUFFER, null), n.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), n.bindFramebuffer(n.READ_FRAMEBUFFER, null), n.useProgram(null), n.lineWidth(1), n.scissor(0, 0, n.canvas.width, n.canvas.height), n.viewport(0, 0, n.canvas.width, n.canvas.height), u = {}, ne = null, ee = {}, h = {}, d = /* @__PURE__ */ new WeakMap(), f = [], g = null, v = !1, m = null, p = null, A = null, E = null, S = null, O = null, L = null, w = new je(0, 0, 0), U = 0, b = !1, y = null, x = null, C = null, P = null, N = null, Ge.set(0, 0, n.canvas.width, n.canvas.height), j.set(0, 0, n.canvas.width, n.canvas.height), s.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: s,
      depth: o,
      stencil: a
    },
    enable: de,
    disable: Ae,
    bindFramebuffer: ke,
    drawBuffers: we,
    useProgram: qe,
    setBlending: R,
    setMaterial: pt,
    setFlipSided: te,
    setCullFace: re,
    setLineWidth: K,
    setPolygonOffset: pe,
    setScissorTest: J,
    activeTexture: T,
    bindTexture: _,
    unbindTexture: z,
    compressedTexImage2D: Y,
    compressedTexImage3D: Q,
    texImage2D: Se,
    texImage3D: Le,
    updateUBOMapping: Xe,
    uniformBlockBinding: Be,
    texStorage2D: We,
    texStorage3D: le,
    texSubImage2D: $,
    texSubImage3D: be,
    compressedTexSubImage2D: ue,
    compressedTexSubImage3D: ye,
    scissor: De,
    viewport: Me,
    reset: st
  };
}
function Z0(n, e, t, i, r, s, o) {
  const a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new ce(), u = /* @__PURE__ */ new WeakMap();
  let h;
  const d = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(T, _) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(T, _)
    ) : js("canvas");
  }
  function v(T, _, z) {
    let Y = 1;
    const Q = J(T);
    if ((Q.width > z || Q.height > z) && (Y = z / Math.max(Q.width, Q.height)), Y < 1)
      if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {
        const $ = Math.floor(Y * Q.width), be = Math.floor(Y * Q.height);
        h === void 0 && (h = g($, be));
        const ue = _ ? g($, be) : h;
        return ue.width = $, ue.height = be, ue.getContext("2d").drawImage(T, 0, 0, $, be), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + Q.width + "x" + Q.height + ") to (" + $ + "x" + be + ")."), ue;
      } else
        return "data" in T && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + Q.width + "x" + Q.height + ")."), T;
    return T;
  }
  function m(T) {
    return T.generateMipmaps;
  }
  function p(T) {
    n.generateMipmap(T);
  }
  function A(T) {
    return T.isWebGLCubeRenderTarget ? n.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? n.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? n.TEXTURE_2D_ARRAY : n.TEXTURE_2D;
  }
  function E(T, _, z, Y, Q = !1) {
    if (T !== null) {
      if (n[T] !== void 0) return n[T];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
    }
    let $ = _;
    if (_ === n.RED && (z === n.FLOAT && ($ = n.R32F), z === n.HALF_FLOAT && ($ = n.R16F), z === n.UNSIGNED_BYTE && ($ = n.R8)), _ === n.RED_INTEGER && (z === n.UNSIGNED_BYTE && ($ = n.R8UI), z === n.UNSIGNED_SHORT && ($ = n.R16UI), z === n.UNSIGNED_INT && ($ = n.R32UI), z === n.BYTE && ($ = n.R8I), z === n.SHORT && ($ = n.R16I), z === n.INT && ($ = n.R32I)), _ === n.RG && (z === n.FLOAT && ($ = n.RG32F), z === n.HALF_FLOAT && ($ = n.RG16F), z === n.UNSIGNED_BYTE && ($ = n.RG8)), _ === n.RG_INTEGER && (z === n.UNSIGNED_BYTE && ($ = n.RG8UI), z === n.UNSIGNED_SHORT && ($ = n.RG16UI), z === n.UNSIGNED_INT && ($ = n.RG32UI), z === n.BYTE && ($ = n.RG8I), z === n.SHORT && ($ = n.RG16I), z === n.INT && ($ = n.RG32I)), _ === n.RGB_INTEGER && (z === n.UNSIGNED_BYTE && ($ = n.RGB8UI), z === n.UNSIGNED_SHORT && ($ = n.RGB16UI), z === n.UNSIGNED_INT && ($ = n.RGB32UI), z === n.BYTE && ($ = n.RGB8I), z === n.SHORT && ($ = n.RGB16I), z === n.INT && ($ = n.RGB32I)), _ === n.RGBA_INTEGER && (z === n.UNSIGNED_BYTE && ($ = n.RGBA8UI), z === n.UNSIGNED_SHORT && ($ = n.RGBA16UI), z === n.UNSIGNED_INT && ($ = n.RGBA32UI), z === n.BYTE && ($ = n.RGBA8I), z === n.SHORT && ($ = n.RGBA16I), z === n.INT && ($ = n.RGBA32I)), _ === n.RGB && z === n.UNSIGNED_INT_5_9_9_9_REV && ($ = n.RGB9_E5), _ === n.RGBA) {
      const be = Q ? Zs : $e.getTransfer(Y);
      z === n.FLOAT && ($ = n.RGBA32F), z === n.HALF_FLOAT && ($ = n.RGBA16F), z === n.UNSIGNED_BYTE && ($ = be === it ? n.SRGB8_ALPHA8 : n.RGBA8), z === n.UNSIGNED_SHORT_4_4_4_4 && ($ = n.RGBA4), z === n.UNSIGNED_SHORT_5_5_5_1 && ($ = n.RGB5_A1);
    }
    return ($ === n.R16F || $ === n.R32F || $ === n.RG16F || $ === n.RG32F || $ === n.RGBA16F || $ === n.RGBA32F) && e.get("EXT_color_buffer_float"), $;
  }
  function S(T, _) {
    let z;
    return T ? _ === null || _ === wi || _ === Gr ? z = n.DEPTH24_STENCIL8 : _ === Nn ? z = n.DEPTH32F_STENCIL8 : _ === Hr && (z = n.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : _ === null || _ === wi || _ === Gr ? z = n.DEPTH_COMPONENT24 : _ === Nn ? z = n.DEPTH_COMPONENT32F : _ === Hr && (z = n.DEPTH_COMPONENT16), z;
  }
  function O(T, _) {
    return m(T) === !0 || T.isFramebufferTexture && T.minFilter !== _n && T.minFilter !== Sn ? Math.log2(Math.max(_.width, _.height)) + 1 : T.mipmaps !== void 0 && T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? _.mipmaps.length : 1;
  }
  function L(T) {
    const _ = T.target;
    _.removeEventListener("dispose", L), U(_), _.isVideoTexture && u.delete(_);
  }
  function w(T) {
    const _ = T.target;
    _.removeEventListener("dispose", w), y(_);
  }
  function U(T) {
    const _ = i.get(T);
    if (_.__webglInit === void 0) return;
    const z = T.source, Y = d.get(z);
    if (Y) {
      const Q = Y[_.__cacheKey];
      Q.usedTimes--, Q.usedTimes === 0 && b(T), Object.keys(Y).length === 0 && d.delete(z);
    }
    i.remove(T);
  }
  function b(T) {
    const _ = i.get(T);
    n.deleteTexture(_.__webglTexture);
    const z = T.source, Y = d.get(z);
    delete Y[_.__cacheKey], o.memory.textures--;
  }
  function y(T) {
    const _ = i.get(T);
    if (T.depthTexture && (T.depthTexture.dispose(), i.remove(T.depthTexture)), T.isWebGLCubeRenderTarget)
      for (let Y = 0; Y < 6; Y++) {
        if (Array.isArray(_.__webglFramebuffer[Y]))
          for (let Q = 0; Q < _.__webglFramebuffer[Y].length; Q++) n.deleteFramebuffer(_.__webglFramebuffer[Y][Q]);
        else
          n.deleteFramebuffer(_.__webglFramebuffer[Y]);
        _.__webglDepthbuffer && n.deleteRenderbuffer(_.__webglDepthbuffer[Y]);
      }
    else {
      if (Array.isArray(_.__webglFramebuffer))
        for (let Y = 0; Y < _.__webglFramebuffer.length; Y++) n.deleteFramebuffer(_.__webglFramebuffer[Y]);
      else
        n.deleteFramebuffer(_.__webglFramebuffer);
      if (_.__webglDepthbuffer && n.deleteRenderbuffer(_.__webglDepthbuffer), _.__webglMultisampledFramebuffer && n.deleteFramebuffer(_.__webglMultisampledFramebuffer), _.__webglColorRenderbuffer)
        for (let Y = 0; Y < _.__webglColorRenderbuffer.length; Y++)
          _.__webglColorRenderbuffer[Y] && n.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);
      _.__webglDepthRenderbuffer && n.deleteRenderbuffer(_.__webglDepthRenderbuffer);
    }
    const z = T.textures;
    for (let Y = 0, Q = z.length; Y < Q; Y++) {
      const $ = i.get(z[Y]);
      $.__webglTexture && (n.deleteTexture($.__webglTexture), o.memory.textures--), i.remove(z[Y]);
    }
    i.remove(T);
  }
  let x = 0;
  function C() {
    x = 0;
  }
  function P() {
    const T = x;
    return T >= r.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + T + " texture units while this GPU supports only " + r.maxTextures), x += 1, T;
  }
  function N(T) {
    const _ = [];
    return _.push(T.wrapS), _.push(T.wrapT), _.push(T.wrapR || 0), _.push(T.magFilter), _.push(T.minFilter), _.push(T.anisotropy), _.push(T.internalFormat), _.push(T.format), _.push(T.type), _.push(T.generateMipmaps), _.push(T.premultiplyAlpha), _.push(T.flipY), _.push(T.unpackAlignment), _.push(T.colorSpace), _.join();
  }
  function G(T, _) {
    const z = i.get(T);
    if (T.isVideoTexture && K(T), T.isRenderTargetTexture === !1 && T.version > 0 && z.__version !== T.version) {
      const Y = T.image;
      if (Y === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (Y.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        j(z, T, _);
        return;
      }
    }
    t.bindTexture(n.TEXTURE_2D, z.__webglTexture, n.TEXTURE0 + _);
  }
  function F(T, _) {
    const z = i.get(T);
    if (T.version > 0 && z.__version !== T.version) {
      j(z, T, _);
      return;
    }
    t.bindTexture(n.TEXTURE_2D_ARRAY, z.__webglTexture, n.TEXTURE0 + _);
  }
  function q(T, _) {
    const z = i.get(T);
    if (T.version > 0 && z.__version !== T.version) {
      j(z, T, _);
      return;
    }
    t.bindTexture(n.TEXTURE_3D, z.__webglTexture, n.TEXTURE0 + _);
  }
  function H(T, _) {
    const z = i.get(T);
    if (T.version > 0 && z.__version !== T.version) {
      se(z, T, _);
      return;
    }
    t.bindTexture(n.TEXTURE_CUBE_MAP, z.__webglTexture, n.TEXTURE0 + _);
  }
  const ne = {
    [Ma]: n.REPEAT,
    [yi]: n.CLAMP_TO_EDGE,
    [Sa]: n.MIRRORED_REPEAT
  }, ee = {
    [_n]: n.NEAREST,
    [Gp]: n.NEAREST_MIPMAP_NEAREST,
    [as]: n.NEAREST_MIPMAP_LINEAR,
    [Sn]: n.LINEAR,
    [yo]: n.LINEAR_MIPMAP_NEAREST,
    [Mi]: n.LINEAR_MIPMAP_LINEAR
  }, he = {
    [Yp]: n.NEVER,
    [Qp]: n.ALWAYS,
    [Zp]: n.LESS,
    [gh]: n.LEQUAL,
    [$p]: n.EQUAL,
    [Jp]: n.GEQUAL,
    [jp]: n.GREATER,
    [Kp]: n.NOTEQUAL
  };
  function Pe(T, _) {
    if (_.type === Nn && e.has("OES_texture_float_linear") === !1 && (_.magFilter === Sn || _.magFilter === yo || _.magFilter === as || _.magFilter === Mi || _.minFilter === Sn || _.minFilter === yo || _.minFilter === as || _.minFilter === Mi) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), n.texParameteri(T, n.TEXTURE_WRAP_S, ne[_.wrapS]), n.texParameteri(T, n.TEXTURE_WRAP_T, ne[_.wrapT]), (T === n.TEXTURE_3D || T === n.TEXTURE_2D_ARRAY) && n.texParameteri(T, n.TEXTURE_WRAP_R, ne[_.wrapR]), n.texParameteri(T, n.TEXTURE_MAG_FILTER, ee[_.magFilter]), n.texParameteri(T, n.TEXTURE_MIN_FILTER, ee[_.minFilter]), _.compareFunction && (n.texParameteri(T, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE), n.texParameteri(T, n.TEXTURE_COMPARE_FUNC, he[_.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (_.magFilter === _n || _.minFilter !== as && _.minFilter !== Mi || _.type === Nn && e.has("OES_texture_float_linear") === !1) return;
      if (_.anisotropy > 1 || i.get(_).__currentAnisotropy) {
        const z = e.get("EXT_texture_filter_anisotropic");
        n.texParameterf(T, z.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(_.anisotropy, r.getMaxAnisotropy())), i.get(_).__currentAnisotropy = _.anisotropy;
      }
    }
  }
  function Ge(T, _) {
    let z = !1;
    T.__webglInit === void 0 && (T.__webglInit = !0, _.addEventListener("dispose", L));
    const Y = _.source;
    let Q = d.get(Y);
    Q === void 0 && (Q = {}, d.set(Y, Q));
    const $ = N(_);
    if ($ !== T.__cacheKey) {
      Q[$] === void 0 && (Q[$] = {
        texture: n.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, z = !0), Q[$].usedTimes++;
      const be = Q[T.__cacheKey];
      be !== void 0 && (Q[T.__cacheKey].usedTimes--, be.usedTimes === 0 && b(_)), T.__cacheKey = $, T.__webglTexture = Q[$].texture;
    }
    return z;
  }
  function j(T, _, z) {
    let Y = n.TEXTURE_2D;
    (_.isDataArrayTexture || _.isCompressedArrayTexture) && (Y = n.TEXTURE_2D_ARRAY), _.isData3DTexture && (Y = n.TEXTURE_3D);
    const Q = Ge(T, _), $ = _.source;
    t.bindTexture(Y, T.__webglTexture, n.TEXTURE0 + z);
    const be = i.get($);
    if ($.version !== be.__version || Q === !0) {
      t.activeTexture(n.TEXTURE0 + z);
      const ue = $e.getPrimaries($e.workingColorSpace), ye = _.colorSpace === Kn ? null : $e.getPrimaries(_.colorSpace), We = _.colorSpace === Kn || ue === ye ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, _.flipY), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha), n.pixelStorei(n.UNPACK_ALIGNMENT, _.unpackAlignment), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, We);
      let le = v(_.image, !1, r.maxTextureSize);
      le = pe(_, le);
      const Se = s.convert(_.format, _.colorSpace), Le = s.convert(_.type);
      let De = E(_.internalFormat, Se, Le, _.colorSpace, _.isVideoTexture);
      Pe(Y, _);
      let Me;
      const Xe = _.mipmaps, Be = _.isVideoTexture !== !0, st = be.__version === void 0 || Q === !0, I = $.dataReady, _e = O(_, le);
      if (_.isDepthTexture)
        De = S(_.format === Wr, _.type), st && (Be ? t.texStorage2D(n.TEXTURE_2D, 1, De, le.width, le.height) : t.texImage2D(n.TEXTURE_2D, 0, De, le.width, le.height, 0, Se, Le, null));
      else if (_.isDataTexture)
        if (Xe.length > 0) {
          Be && st && t.texStorage2D(n.TEXTURE_2D, _e, De, Xe[0].width, Xe[0].height);
          for (let Z = 0, ie = Xe.length; Z < ie; Z++)
            Me = Xe[Z], Be ? I && t.texSubImage2D(n.TEXTURE_2D, Z, 0, 0, Me.width, Me.height, Se, Le, Me.data) : t.texImage2D(n.TEXTURE_2D, Z, De, Me.width, Me.height, 0, Se, Le, Me.data);
          _.generateMipmaps = !1;
        } else
          Be ? (st && t.texStorage2D(n.TEXTURE_2D, _e, De, le.width, le.height), I && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, le.width, le.height, Se, Le, le.data)) : t.texImage2D(n.TEXTURE_2D, 0, De, le.width, le.height, 0, Se, Le, le.data);
      else if (_.isCompressedTexture)
        if (_.isCompressedArrayTexture) {
          Be && st && t.texStorage3D(n.TEXTURE_2D_ARRAY, _e, De, Xe[0].width, Xe[0].height, le.depth);
          for (let Z = 0, ie = Xe.length; Z < ie; Z++)
            if (Me = Xe[Z], _.format !== gn)
              if (Se !== null)
                if (Be) {
                  if (I)
                    if (_.layerUpdates.size > 0) {
                      const xe = Lc(Me.width, Me.height, _.format, _.type);
                      for (const ve of _.layerUpdates) {
                        const Oe = Me.data.subarray(
                          ve * xe / Me.data.BYTES_PER_ELEMENT,
                          (ve + 1) * xe / Me.data.BYTES_PER_ELEMENT
                        );
                        t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, Z, 0, 0, ve, Me.width, Me.height, 1, Se, Oe);
                      }
                      _.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, Z, 0, 0, 0, Me.width, Me.height, le.depth, Se, Me.data);
                } else
                  t.compressedTexImage3D(n.TEXTURE_2D_ARRAY, Z, De, Me.width, Me.height, le.depth, 0, Me.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Be ? I && t.texSubImage3D(n.TEXTURE_2D_ARRAY, Z, 0, 0, 0, Me.width, Me.height, le.depth, Se, Le, Me.data) : t.texImage3D(n.TEXTURE_2D_ARRAY, Z, De, Me.width, Me.height, le.depth, 0, Se, Le, Me.data);
        } else {
          Be && st && t.texStorage2D(n.TEXTURE_2D, _e, De, Xe[0].width, Xe[0].height);
          for (let Z = 0, ie = Xe.length; Z < ie; Z++)
            Me = Xe[Z], _.format !== gn ? Se !== null ? Be ? I && t.compressedTexSubImage2D(n.TEXTURE_2D, Z, 0, 0, Me.width, Me.height, Se, Me.data) : t.compressedTexImage2D(n.TEXTURE_2D, Z, De, Me.width, Me.height, 0, Me.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Be ? I && t.texSubImage2D(n.TEXTURE_2D, Z, 0, 0, Me.width, Me.height, Se, Le, Me.data) : t.texImage2D(n.TEXTURE_2D, Z, De, Me.width, Me.height, 0, Se, Le, Me.data);
        }
      else if (_.isDataArrayTexture)
        if (Be) {
          if (st && t.texStorage3D(n.TEXTURE_2D_ARRAY, _e, De, le.width, le.height, le.depth), I)
            if (_.layerUpdates.size > 0) {
              const Z = Lc(le.width, le.height, _.format, _.type);
              for (const ie of _.layerUpdates) {
                const xe = le.data.subarray(
                  ie * Z / le.data.BYTES_PER_ELEMENT,
                  (ie + 1) * Z / le.data.BYTES_PER_ELEMENT
                );
                t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, ie, le.width, le.height, 1, Se, Le, xe);
              }
              _.clearLayerUpdates();
            } else
              t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, le.width, le.height, le.depth, Se, Le, le.data);
        } else
          t.texImage3D(n.TEXTURE_2D_ARRAY, 0, De, le.width, le.height, le.depth, 0, Se, Le, le.data);
      else if (_.isData3DTexture)
        Be ? (st && t.texStorage3D(n.TEXTURE_3D, _e, De, le.width, le.height, le.depth), I && t.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, le.width, le.height, le.depth, Se, Le, le.data)) : t.texImage3D(n.TEXTURE_3D, 0, De, le.width, le.height, le.depth, 0, Se, Le, le.data);
      else if (_.isFramebufferTexture) {
        if (st)
          if (Be)
            t.texStorage2D(n.TEXTURE_2D, _e, De, le.width, le.height);
          else {
            let Z = le.width, ie = le.height;
            for (let xe = 0; xe < _e; xe++)
              t.texImage2D(n.TEXTURE_2D, xe, De, Z, ie, 0, Se, Le, null), Z >>= 1, ie >>= 1;
          }
      } else if (Xe.length > 0) {
        if (Be && st) {
          const Z = J(Xe[0]);
          t.texStorage2D(n.TEXTURE_2D, _e, De, Z.width, Z.height);
        }
        for (let Z = 0, ie = Xe.length; Z < ie; Z++)
          Me = Xe[Z], Be ? I && t.texSubImage2D(n.TEXTURE_2D, Z, 0, 0, Se, Le, Me) : t.texImage2D(n.TEXTURE_2D, Z, De, Se, Le, Me);
        _.generateMipmaps = !1;
      } else if (Be) {
        if (st) {
          const Z = J(le);
          t.texStorage2D(n.TEXTURE_2D, _e, De, Z.width, Z.height);
        }
        I && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, Se, Le, le);
      } else
        t.texImage2D(n.TEXTURE_2D, 0, De, Se, Le, le);
      m(_) && p(Y), be.__version = $.version, _.onUpdate && _.onUpdate(_);
    }
    T.__version = _.version;
  }
  function se(T, _, z) {
    if (_.image.length !== 6) return;
    const Y = Ge(T, _), Q = _.source;
    t.bindTexture(n.TEXTURE_CUBE_MAP, T.__webglTexture, n.TEXTURE0 + z);
    const $ = i.get(Q);
    if (Q.version !== $.__version || Y === !0) {
      t.activeTexture(n.TEXTURE0 + z);
      const be = $e.getPrimaries($e.workingColorSpace), ue = _.colorSpace === Kn ? null : $e.getPrimaries(_.colorSpace), ye = _.colorSpace === Kn || be === ue ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, _.flipY), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha), n.pixelStorei(n.UNPACK_ALIGNMENT, _.unpackAlignment), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, ye);
      const We = _.isCompressedTexture || _.image[0].isCompressedTexture, le = _.image[0] && _.image[0].isDataTexture, Se = [];
      for (let ie = 0; ie < 6; ie++)
        !We && !le ? Se[ie] = v(_.image[ie], !0, r.maxCubemapSize) : Se[ie] = le ? _.image[ie].image : _.image[ie], Se[ie] = pe(_, Se[ie]);
      const Le = Se[0], De = s.convert(_.format, _.colorSpace), Me = s.convert(_.type), Xe = E(_.internalFormat, De, Me, _.colorSpace), Be = _.isVideoTexture !== !0, st = $.__version === void 0 || Y === !0, I = Q.dataReady;
      let _e = O(_, Le);
      Pe(n.TEXTURE_CUBE_MAP, _);
      let Z;
      if (We) {
        Be && st && t.texStorage2D(n.TEXTURE_CUBE_MAP, _e, Xe, Le.width, Le.height);
        for (let ie = 0; ie < 6; ie++) {
          Z = Se[ie].mipmaps;
          for (let xe = 0; xe < Z.length; xe++) {
            const ve = Z[xe];
            _.format !== gn ? De !== null ? Be ? I && t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe, 0, 0, ve.width, ve.height, De, ve.data) : t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe, Xe, ve.width, ve.height, 0, ve.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Be ? I && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe, 0, 0, ve.width, ve.height, De, Me, ve.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe, Xe, ve.width, ve.height, 0, De, Me, ve.data);
          }
        }
      } else {
        if (Z = _.mipmaps, Be && st) {
          Z.length > 0 && _e++;
          const ie = J(Se[0]);
          t.texStorage2D(n.TEXTURE_CUBE_MAP, _e, Xe, ie.width, ie.height);
        }
        for (let ie = 0; ie < 6; ie++)
          if (le) {
            Be ? I && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, 0, 0, Se[ie].width, Se[ie].height, De, Me, Se[ie].data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, Xe, Se[ie].width, Se[ie].height, 0, De, Me, Se[ie].data);
            for (let xe = 0; xe < Z.length; xe++) {
              const Oe = Z[xe].image[ie].image;
              Be ? I && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe + 1, 0, 0, Oe.width, Oe.height, De, Me, Oe.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe + 1, Xe, Oe.width, Oe.height, 0, De, Me, Oe.data);
            }
          } else {
            Be ? I && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, 0, 0, De, Me, Se[ie]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, Xe, De, Me, Se[ie]);
            for (let xe = 0; xe < Z.length; xe++) {
              const ve = Z[xe];
              Be ? I && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe + 1, 0, 0, De, Me, ve.image[ie]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ie, xe + 1, Xe, De, Me, ve.image[ie]);
            }
          }
      }
      m(_) && p(n.TEXTURE_CUBE_MAP), $.__version = Q.version, _.onUpdate && _.onUpdate(_);
    }
    T.__version = _.version;
  }
  function fe(T, _, z, Y, Q, $) {
    const be = s.convert(z.format, z.colorSpace), ue = s.convert(z.type), ye = E(z.internalFormat, be, ue, z.colorSpace), We = i.get(_), le = i.get(z);
    if (le.__renderTarget = _, !We.__hasExternalTextures) {
      const Se = Math.max(1, _.width >> $), Le = Math.max(1, _.height >> $);
      Q === n.TEXTURE_3D || Q === n.TEXTURE_2D_ARRAY ? t.texImage3D(Q, $, ye, Se, Le, _.depth, 0, be, ue, null) : t.texImage2D(Q, $, ye, Se, Le, 0, be, ue, null);
    }
    t.bindFramebuffer(n.FRAMEBUFFER, T), re(_) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, Y, Q, le.__webglTexture, 0, te(_)) : (Q === n.TEXTURE_2D || Q >= n.TEXTURE_CUBE_MAP_POSITIVE_X && Q <= n.TEXTURE_CUBE_MAP_NEGATIVE_Z) && n.framebufferTexture2D(n.FRAMEBUFFER, Y, Q, le.__webglTexture, $), t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function de(T, _, z) {
    if (n.bindRenderbuffer(n.RENDERBUFFER, T), _.depthBuffer) {
      const Y = _.depthTexture, Q = Y && Y.isDepthTexture ? Y.type : null, $ = S(_.stencilBuffer, Q), be = _.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, ue = te(_);
      re(_) ? a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, ue, $, _.width, _.height) : z ? n.renderbufferStorageMultisample(n.RENDERBUFFER, ue, $, _.width, _.height) : n.renderbufferStorage(n.RENDERBUFFER, $, _.width, _.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, be, n.RENDERBUFFER, T);
    } else {
      const Y = _.textures;
      for (let Q = 0; Q < Y.length; Q++) {
        const $ = Y[Q], be = s.convert($.format, $.colorSpace), ue = s.convert($.type), ye = E($.internalFormat, be, ue, $.colorSpace), We = te(_);
        z && re(_) === !1 ? n.renderbufferStorageMultisample(n.RENDERBUFFER, We, ye, _.width, _.height) : re(_) ? a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, We, ye, _.width, _.height) : n.renderbufferStorage(n.RENDERBUFFER, ye, _.width, _.height);
      }
    }
    n.bindRenderbuffer(n.RENDERBUFFER, null);
  }
  function Ae(T, _) {
    if (_ && _.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(n.FRAMEBUFFER, T), !(_.depthTexture && _.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const Y = i.get(_.depthTexture);
    Y.__renderTarget = _, (!Y.__webglTexture || _.depthTexture.image.width !== _.width || _.depthTexture.image.height !== _.height) && (_.depthTexture.image.width = _.width, _.depthTexture.image.height = _.height, _.depthTexture.needsUpdate = !0), G(_.depthTexture, 0);
    const Q = Y.__webglTexture, $ = te(_);
    if (_.depthTexture.format === Vr)
      re(_) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, n.DEPTH_ATTACHMENT, n.TEXTURE_2D, Q, 0, $) : n.framebufferTexture2D(n.FRAMEBUFFER, n.DEPTH_ATTACHMENT, n.TEXTURE_2D, Q, 0);
    else if (_.depthTexture.format === Wr)
      re(_) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, n.DEPTH_STENCIL_ATTACHMENT, n.TEXTURE_2D, Q, 0, $) : n.framebufferTexture2D(n.FRAMEBUFFER, n.DEPTH_STENCIL_ATTACHMENT, n.TEXTURE_2D, Q, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function ke(T) {
    const _ = i.get(T), z = T.isWebGLCubeRenderTarget === !0;
    if (_.__boundDepthTexture !== T.depthTexture) {
      const Y = T.depthTexture;
      if (_.__depthDisposeCallback && _.__depthDisposeCallback(), Y) {
        const Q = () => {
          delete _.__boundDepthTexture, delete _.__depthDisposeCallback, Y.removeEventListener("dispose", Q);
        };
        Y.addEventListener("dispose", Q), _.__depthDisposeCallback = Q;
      }
      _.__boundDepthTexture = Y;
    }
    if (T.depthTexture && !_.__autoAllocateDepthBuffer) {
      if (z) throw new Error("target.depthTexture not supported in Cube render targets");
      Ae(_.__webglFramebuffer, T);
    } else if (z) {
      _.__webglDepthbuffer = [];
      for (let Y = 0; Y < 6; Y++)
        if (t.bindFramebuffer(n.FRAMEBUFFER, _.__webglFramebuffer[Y]), _.__webglDepthbuffer[Y] === void 0)
          _.__webglDepthbuffer[Y] = n.createRenderbuffer(), de(_.__webglDepthbuffer[Y], T, !1);
        else {
          const Q = T.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, $ = _.__webglDepthbuffer[Y];
          n.bindRenderbuffer(n.RENDERBUFFER, $), n.framebufferRenderbuffer(n.FRAMEBUFFER, Q, n.RENDERBUFFER, $);
        }
    } else if (t.bindFramebuffer(n.FRAMEBUFFER, _.__webglFramebuffer), _.__webglDepthbuffer === void 0)
      _.__webglDepthbuffer = n.createRenderbuffer(), de(_.__webglDepthbuffer, T, !1);
    else {
      const Y = T.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, Q = _.__webglDepthbuffer;
      n.bindRenderbuffer(n.RENDERBUFFER, Q), n.framebufferRenderbuffer(n.FRAMEBUFFER, Y, n.RENDERBUFFER, Q);
    }
    t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function we(T, _, z) {
    const Y = i.get(T);
    _ !== void 0 && fe(Y.__webglFramebuffer, T, T.texture, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, 0), z !== void 0 && ke(T);
  }
  function qe(T) {
    const _ = T.texture, z = i.get(T), Y = i.get(_);
    T.addEventListener("dispose", w);
    const Q = T.textures, $ = T.isWebGLCubeRenderTarget === !0, be = Q.length > 1;
    if (be || (Y.__webglTexture === void 0 && (Y.__webglTexture = n.createTexture()), Y.__version = _.version, o.memory.textures++), $) {
      z.__webglFramebuffer = [];
      for (let ue = 0; ue < 6; ue++)
        if (_.mipmaps && _.mipmaps.length > 0) {
          z.__webglFramebuffer[ue] = [];
          for (let ye = 0; ye < _.mipmaps.length; ye++)
            z.__webglFramebuffer[ue][ye] = n.createFramebuffer();
        } else
          z.__webglFramebuffer[ue] = n.createFramebuffer();
    } else {
      if (_.mipmaps && _.mipmaps.length > 0) {
        z.__webglFramebuffer = [];
        for (let ue = 0; ue < _.mipmaps.length; ue++)
          z.__webglFramebuffer[ue] = n.createFramebuffer();
      } else
        z.__webglFramebuffer = n.createFramebuffer();
      if (be)
        for (let ue = 0, ye = Q.length; ue < ye; ue++) {
          const We = i.get(Q[ue]);
          We.__webglTexture === void 0 && (We.__webglTexture = n.createTexture(), o.memory.textures++);
        }
      if (T.samples > 0 && re(T) === !1) {
        z.__webglMultisampledFramebuffer = n.createFramebuffer(), z.__webglColorRenderbuffer = [], t.bindFramebuffer(n.FRAMEBUFFER, z.__webglMultisampledFramebuffer);
        for (let ue = 0; ue < Q.length; ue++) {
          const ye = Q[ue];
          z.__webglColorRenderbuffer[ue] = n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, z.__webglColorRenderbuffer[ue]);
          const We = s.convert(ye.format, ye.colorSpace), le = s.convert(ye.type), Se = E(ye.internalFormat, We, le, ye.colorSpace, T.isXRRenderTarget === !0), Le = te(T);
          n.renderbufferStorageMultisample(n.RENDERBUFFER, Le, Se, T.width, T.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + ue, n.RENDERBUFFER, z.__webglColorRenderbuffer[ue]);
        }
        n.bindRenderbuffer(n.RENDERBUFFER, null), T.depthBuffer && (z.__webglDepthRenderbuffer = n.createRenderbuffer(), de(z.__webglDepthRenderbuffer, T, !0)), t.bindFramebuffer(n.FRAMEBUFFER, null);
      }
    }
    if ($) {
      t.bindTexture(n.TEXTURE_CUBE_MAP, Y.__webglTexture), Pe(n.TEXTURE_CUBE_MAP, _);
      for (let ue = 0; ue < 6; ue++)
        if (_.mipmaps && _.mipmaps.length > 0)
          for (let ye = 0; ye < _.mipmaps.length; ye++)
            fe(z.__webglFramebuffer[ue][ye], T, _, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + ue, ye);
        else
          fe(z.__webglFramebuffer[ue], T, _, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + ue, 0);
      m(_) && p(n.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (be) {
      for (let ue = 0, ye = Q.length; ue < ye; ue++) {
        const We = Q[ue], le = i.get(We);
        t.bindTexture(n.TEXTURE_2D, le.__webglTexture), Pe(n.TEXTURE_2D, We), fe(z.__webglFramebuffer, T, We, n.COLOR_ATTACHMENT0 + ue, n.TEXTURE_2D, 0), m(We) && p(n.TEXTURE_2D);
      }
      t.unbindTexture();
    } else {
      let ue = n.TEXTURE_2D;
      if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (ue = T.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(ue, Y.__webglTexture), Pe(ue, _), _.mipmaps && _.mipmaps.length > 0)
        for (let ye = 0; ye < _.mipmaps.length; ye++)
          fe(z.__webglFramebuffer[ye], T, _, n.COLOR_ATTACHMENT0, ue, ye);
      else
        fe(z.__webglFramebuffer, T, _, n.COLOR_ATTACHMENT0, ue, 0);
      m(_) && p(ue), t.unbindTexture();
    }
    T.depthBuffer && ke(T);
  }
  function nt(T) {
    const _ = T.textures;
    for (let z = 0, Y = _.length; z < Y; z++) {
      const Q = _[z];
      if (m(Q)) {
        const $ = A(T), be = i.get(Q).__webglTexture;
        t.bindTexture($, be), p($), t.unbindTexture();
      }
    }
  }
  const Ve = [], R = [];
  function pt(T) {
    if (T.samples > 0) {
      if (re(T) === !1) {
        const _ = T.textures, z = T.width, Y = T.height;
        let Q = n.COLOR_BUFFER_BIT;
        const $ = T.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, be = i.get(T), ue = _.length > 1;
        if (ue)
          for (let ye = 0; ye < _.length; ye++)
            t.bindFramebuffer(n.FRAMEBUFFER, be.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + ye, n.RENDERBUFFER, null), t.bindFramebuffer(n.FRAMEBUFFER, be.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + ye, n.TEXTURE_2D, null, 0);
        t.bindFramebuffer(n.READ_FRAMEBUFFER, be.__webglMultisampledFramebuffer), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, be.__webglFramebuffer);
        for (let ye = 0; ye < _.length; ye++) {
          if (T.resolveDepthBuffer && (T.depthBuffer && (Q |= n.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (Q |= n.STENCIL_BUFFER_BIT)), ue) {
            n.framebufferRenderbuffer(n.READ_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.RENDERBUFFER, be.__webglColorRenderbuffer[ye]);
            const We = i.get(_[ye]).__webglTexture;
            n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, We, 0);
          }
          n.blitFramebuffer(0, 0, z, Y, 0, 0, z, Y, Q, n.NEAREST), l === !0 && (Ve.length = 0, R.length = 0, Ve.push(n.COLOR_ATTACHMENT0 + ye), T.depthBuffer && T.resolveDepthBuffer === !1 && (Ve.push($), R.push($), n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, R)), n.invalidateFramebuffer(n.READ_FRAMEBUFFER, Ve));
        }
        if (t.bindFramebuffer(n.READ_FRAMEBUFFER, null), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), ue)
          for (let ye = 0; ye < _.length; ye++) {
            t.bindFramebuffer(n.FRAMEBUFFER, be.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + ye, n.RENDERBUFFER, be.__webglColorRenderbuffer[ye]);
            const We = i.get(_[ye]).__webglTexture;
            t.bindFramebuffer(n.FRAMEBUFFER, be.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + ye, n.TEXTURE_2D, We, 0);
          }
        t.bindFramebuffer(n.DRAW_FRAMEBUFFER, be.__webglMultisampledFramebuffer);
      } else if (T.depthBuffer && T.resolveDepthBuffer === !1 && l) {
        const _ = T.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
        n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, [_]);
      }
    }
  }
  function te(T) {
    return Math.min(r.maxSamples, T.samples);
  }
  function re(T) {
    const _ = i.get(T);
    return T.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && _.__useRenderToTexture !== !1;
  }
  function K(T) {
    const _ = o.render.frame;
    u.get(T) !== _ && (u.set(T, _), T.update());
  }
  function pe(T, _) {
    const z = T.colorSpace, Y = T.format, Q = T.type;
    return T.isCompressedTexture === !0 || T.isVideoTexture === !0 || z !== cr && z !== Kn && ($e.getTransfer(z) === it ? (Y !== gn || Q !== Hn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", z)), _;
  }
  function J(T) {
    return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (c.width = T.naturalWidth || T.width, c.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (c.width = T.displayWidth, c.height = T.displayHeight) : (c.width = T.width, c.height = T.height), c;
  }
  this.allocateTextureUnit = P, this.resetTextureUnits = C, this.setTexture2D = G, this.setTexture2DArray = F, this.setTexture3D = q, this.setTextureCube = H, this.rebindTextures = we, this.setupRenderTarget = qe, this.updateRenderTargetMipmap = nt, this.updateMultisampleRenderTarget = pt, this.setupDepthRenderbuffer = ke, this.setupFrameBufferTexture = fe, this.useMultisampledRTT = re;
}
function $0(n, e) {
  function t(i, r = Kn) {
    let s;
    const o = $e.getTransfer(r);
    if (i === Hn) return n.UNSIGNED_BYTE;
    if (i === ml) return n.UNSIGNED_SHORT_4_4_4_4;
    if (i === gl) return n.UNSIGNED_SHORT_5_5_5_1;
    if (i === lh) return n.UNSIGNED_INT_5_9_9_9_REV;
    if (i === oh) return n.BYTE;
    if (i === ah) return n.SHORT;
    if (i === Hr) return n.UNSIGNED_SHORT;
    if (i === pl) return n.INT;
    if (i === wi) return n.UNSIGNED_INT;
    if (i === Nn) return n.FLOAT;
    if (i === Qr) return n.HALF_FLOAT;
    if (i === ch) return n.ALPHA;
    if (i === uh) return n.RGB;
    if (i === gn) return n.RGBA;
    if (i === hh) return n.LUMINANCE;
    if (i === dh) return n.LUMINANCE_ALPHA;
    if (i === Vr) return n.DEPTH_COMPONENT;
    if (i === Wr) return n.DEPTH_STENCIL;
    if (i === fh) return n.RED;
    if (i === _l) return n.RED_INTEGER;
    if (i === ph) return n.RG;
    if (i === vl) return n.RG_INTEGER;
    if (i === xl) return n.RGBA_INTEGER;
    if (i === Os || i === Fs || i === Bs || i === zs)
      if (o === it)
        if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
          if (i === Os) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (i === Fs) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (i === Bs) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (i === zs) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
        if (i === Os) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (i === Fs) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (i === Bs) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (i === zs) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (i === Ea || i === Ta || i === ba || i === Aa)
      if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
        if (i === Ea) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (i === Ta) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (i === ba) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (i === Aa) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (i === wa || i === Ra || i === Ca)
      if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
        if (i === wa || i === Ra) return o === it ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (i === Ca) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (i === Pa || i === La || i === Da || i === Ia || i === Ua || i === Na || i === Oa || i === Fa || i === Ba || i === za || i === ka || i === Ha || i === Ga || i === Va)
      if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
        if (i === Pa) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (i === La) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (i === Da) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (i === Ia) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (i === Ua) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (i === Na) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (i === Oa) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (i === Fa) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (i === Ba) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (i === za) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (i === ka) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (i === Ha) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (i === Ga) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (i === Va) return o === it ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (i === ks || i === Wa || i === Xa)
      if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
        if (i === ks) return o === it ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (i === Wa) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (i === Xa) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (i === mh || i === qa || i === Ya || i === Za)
      if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
        if (i === ks) return s.COMPRESSED_RED_RGTC1_EXT;
        if (i === qa) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (i === Ya) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (i === Za) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return i === Gr ? n.UNSIGNED_INT_24_8 : n[i] !== void 0 ? n[i] : null;
  }
  return { convert: t };
}
const j0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, K0 = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class J0 {
  /**
   * Constructs a new depth sensing module.
   */
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  /**
   * Inits the depth sensing module
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {XRWebGLDepthInformation} depthData - The XR depth data.
   * @param {XRRenderState} renderState - The XR render state.
   */
  init(e, t, i) {
    if (this.texture === null) {
      const r = new Gt(), s = e.properties.get(r);
      s.__webglTexture = t.texture, (t.depthNear !== i.depthNear || t.depthFar !== i.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = r;
    }
  }
  /**
   * Returns a plane mesh that visualizes the depth texture.
   *
   * @param {ArrayCamera} cameraXR - The XR camera.
   * @return {?Mesh} The plane mesh.
   */
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, i = new si({
        vertexShader: j0,
        fragmentShader: K0,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: t.z },
          depthHeight: { value: t.w }
        }
      });
      this.mesh = new Jt(new ho(20, 20), i);
    }
    return this.mesh;
  }
  /**
   * Resets the module
   */
  reset() {
    this.texture = null, this.mesh = null;
  }
  /**
   * Returns a texture representing the depth of the user's environment.
   *
   * @return {?Texture} The depth texture.
   */
  getDepthTexture() {
    return this.texture;
  }
}
class Q0 extends Ii {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {WebGL2RenderingContext} gl - The rendering context.
   */
  constructor(e, t) {
    super();
    const i = this;
    let r = null, s = 1, o = null, a = "local-floor", l = 1, c = null, u = null, h = null, d = null, f = null, g = null;
    const v = new J0(), m = t.getContextAttributes();
    let p = null, A = null;
    const E = [], S = [], O = new ce();
    let L = null;
    const w = new an();
    w.viewport = new xt();
    const U = new an();
    U.viewport = new xt();
    const b = [w, U], y = new vg();
    let x = null, C = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(j) {
      let se = E[j];
      return se === void 0 && (se = new Ho(), E[j] = se), se.getTargetRaySpace();
    }, this.getControllerGrip = function(j) {
      let se = E[j];
      return se === void 0 && (se = new Ho(), E[j] = se), se.getGripSpace();
    }, this.getHand = function(j) {
      let se = E[j];
      return se === void 0 && (se = new Ho(), E[j] = se), se.getHandSpace();
    };
    function P(j) {
      const se = S.indexOf(j.inputSource);
      if (se === -1)
        return;
      const fe = E[se];
      fe !== void 0 && (fe.update(j.inputSource, j.frame, c || o), fe.dispatchEvent({ type: j.type, data: j.inputSource }));
    }
    function N() {
      r.removeEventListener("select", P), r.removeEventListener("selectstart", P), r.removeEventListener("selectend", P), r.removeEventListener("squeeze", P), r.removeEventListener("squeezestart", P), r.removeEventListener("squeezeend", P), r.removeEventListener("end", N), r.removeEventListener("inputsourceschange", G);
      for (let j = 0; j < E.length; j++) {
        const se = S[j];
        se !== null && (S[j] = null, E[j].disconnect(se));
      }
      x = null, C = null, v.reset(), e.setRenderTarget(p), f = null, d = null, h = null, r = null, A = null, Ge.stop(), i.isPresenting = !1, e.setPixelRatio(L), e.setSize(O.width, O.height, !1), i.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(j) {
      s = j, i.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(j) {
      a = j, i.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(j) {
      c = j;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return h;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(j) {
      if (r = j, r !== null) {
        if (p = e.getRenderTarget(), r.addEventListener("select", P), r.addEventListener("selectstart", P), r.addEventListener("selectend", P), r.addEventListener("squeeze", P), r.addEventListener("squeezestart", P), r.addEventListener("squeezeend", P), r.addEventListener("end", N), r.addEventListener("inputsourceschange", G), m.xrCompatible !== !0 && await t.makeXRCompatible(), L = e.getPixelRatio(), e.getSize(O), typeof XRWebGLBinding < "u" && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let fe = null, de = null, Ae = null;
          m.depth && (Ae = m.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, fe = m.stencil ? Wr : Vr, de = m.stencil ? Gr : wi);
          const ke = {
            colorFormat: t.RGBA8,
            depthFormat: Ae,
            scaleFactor: s
          };
          h = new XRWebGLBinding(r, t), d = h.createProjectionLayer(ke), r.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, !1), A = new Ri(
            d.textureWidth,
            d.textureHeight,
            {
              format: gn,
              type: Hn,
              depthTexture: new Rh(d.textureWidth, d.textureHeight, de, void 0, void 0, void 0, void 0, void 0, void 0, fe),
              stencilBuffer: m.stencil,
              colorSpace: e.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1,
              resolveStencilBuffer: d.ignoreDepthValues === !1
            }
          );
        } else {
          const fe = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: s
          };
          f = new XRWebGLLayer(r, t, fe), r.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, !1), A = new Ri(
            f.framebufferWidth,
            f.framebufferHeight,
            {
              format: gn,
              type: Hn,
              colorSpace: e.outputColorSpace,
              stencilBuffer: m.stencil,
              resolveDepthBuffer: f.ignoreDepthValues === !1,
              resolveStencilBuffer: f.ignoreDepthValues === !1
            }
          );
        }
        A.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await r.requestReferenceSpace(a), Ge.setContext(r), Ge.start(), i.isPresenting = !0, i.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return v.getDepthTexture();
    };
    function G(j) {
      for (let se = 0; se < j.removed.length; se++) {
        const fe = j.removed[se], de = S.indexOf(fe);
        de >= 0 && (S[de] = null, E[de].disconnect(fe));
      }
      for (let se = 0; se < j.added.length; se++) {
        const fe = j.added[se];
        let de = S.indexOf(fe);
        if (de === -1) {
          for (let ke = 0; ke < E.length; ke++)
            if (ke >= S.length) {
              S.push(fe), de = ke;
              break;
            } else if (S[ke] === null) {
              S[ke] = fe, de = ke;
              break;
            }
          if (de === -1) break;
        }
        const Ae = E[de];
        Ae && Ae.connect(fe);
      }
    }
    const F = new D(), q = new D();
    function H(j, se, fe) {
      F.setFromMatrixPosition(se.matrixWorld), q.setFromMatrixPosition(fe.matrixWorld);
      const de = F.distanceTo(q), Ae = se.projectionMatrix.elements, ke = fe.projectionMatrix.elements, we = Ae[14] / (Ae[10] - 1), qe = Ae[14] / (Ae[10] + 1), nt = (Ae[9] + 1) / Ae[5], Ve = (Ae[9] - 1) / Ae[5], R = (Ae[8] - 1) / Ae[0], pt = (ke[8] + 1) / ke[0], te = we * R, re = we * pt, K = de / (-R + pt), pe = K * -R;
      if (se.matrixWorld.decompose(j.position, j.quaternion, j.scale), j.translateX(pe), j.translateZ(K), j.matrixWorld.compose(j.position, j.quaternion, j.scale), j.matrixWorldInverse.copy(j.matrixWorld).invert(), Ae[10] === -1)
        j.projectionMatrix.copy(se.projectionMatrix), j.projectionMatrixInverse.copy(se.projectionMatrixInverse);
      else {
        const J = we + K, T = qe + K, _ = te - pe, z = re + (de - pe), Y = nt * qe / T * J, Q = Ve * qe / T * J;
        j.projectionMatrix.makePerspective(_, z, Y, Q, J, T), j.projectionMatrixInverse.copy(j.projectionMatrix).invert();
      }
    }
    function ne(j, se) {
      se === null ? j.matrixWorld.copy(j.matrix) : j.matrixWorld.multiplyMatrices(se.matrixWorld, j.matrix), j.matrixWorldInverse.copy(j.matrixWorld).invert();
    }
    this.updateCamera = function(j) {
      if (r === null) return;
      let se = j.near, fe = j.far;
      v.texture !== null && (v.depthNear > 0 && (se = v.depthNear), v.depthFar > 0 && (fe = v.depthFar)), y.near = U.near = w.near = se, y.far = U.far = w.far = fe, (x !== y.near || C !== y.far) && (r.updateRenderState({
        depthNear: y.near,
        depthFar: y.far
      }), x = y.near, C = y.far), w.layers.mask = j.layers.mask | 2, U.layers.mask = j.layers.mask | 4, y.layers.mask = w.layers.mask | U.layers.mask;
      const de = j.parent, Ae = y.cameras;
      ne(y, de);
      for (let ke = 0; ke < Ae.length; ke++)
        ne(Ae[ke], de);
      Ae.length === 2 ? H(y, w, U) : y.projectionMatrix.copy(w.projectionMatrix), ee(j, y, de);
    };
    function ee(j, se, fe) {
      fe === null ? j.matrix.copy(se.matrixWorld) : (j.matrix.copy(fe.matrixWorld), j.matrix.invert(), j.matrix.multiply(se.matrixWorld)), j.matrix.decompose(j.position, j.quaternion, j.scale), j.updateMatrixWorld(!0), j.projectionMatrix.copy(se.projectionMatrix), j.projectionMatrixInverse.copy(se.projectionMatrixInverse), j.isPerspectiveCamera && (j.fov = $a * 2 * Math.atan(1 / j.projectionMatrix.elements[5]), j.zoom = 1);
    }
    this.getCamera = function() {
      return y;
    }, this.getFoveation = function() {
      if (!(d === null && f === null))
        return l;
    }, this.setFoveation = function(j) {
      l = j, d !== null && (d.fixedFoveation = j), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = j);
    }, this.hasDepthSensing = function() {
      return v.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return v.getMesh(y);
    };
    let he = null;
    function Pe(j, se) {
      if (u = se.getViewerPose(c || o), g = se, u !== null) {
        const fe = u.views;
        f !== null && (e.setRenderTargetFramebuffer(A, f.framebuffer), e.setRenderTarget(A));
        let de = !1;
        fe.length !== y.cameras.length && (y.cameras.length = 0, de = !0);
        for (let we = 0; we < fe.length; we++) {
          const qe = fe[we];
          let nt = null;
          if (f !== null)
            nt = f.getViewport(qe);
          else {
            const R = h.getViewSubImage(d, qe);
            nt = R.viewport, we === 0 && (e.setRenderTargetTextures(
              A,
              R.colorTexture,
              R.depthStencilTexture
            ), e.setRenderTarget(A));
          }
          let Ve = b[we];
          Ve === void 0 && (Ve = new an(), Ve.layers.enable(we), Ve.viewport = new xt(), b[we] = Ve), Ve.matrix.fromArray(qe.transform.matrix), Ve.matrix.decompose(Ve.position, Ve.quaternion, Ve.scale), Ve.projectionMatrix.fromArray(qe.projectionMatrix), Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(), Ve.viewport.set(nt.x, nt.y, nt.width, nt.height), we === 0 && (y.matrix.copy(Ve.matrix), y.matrix.decompose(y.position, y.quaternion, y.scale)), de === !0 && y.cameras.push(Ve);
        }
        const Ae = r.enabledFeatures;
        if (Ae && Ae.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && h) {
          const we = h.getDepthInformation(fe[0]);
          we && we.isValid && we.texture && v.init(e, we, r.renderState);
        }
      }
      for (let fe = 0; fe < E.length; fe++) {
        const de = S[fe], Ae = E[fe];
        de !== null && Ae !== void 0 && Ae.update(de, se, c || o);
      }
      he && he(j, se), se.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: se }), g = null;
    }
    const Ge = new Fh();
    Ge.setAnimationLoop(Pe), this.setAnimationLoop = function(j) {
      he = j;
    }, this.dispose = function() {
    };
  }
}
const mi = /* @__PURE__ */ new Gn(), ey = /* @__PURE__ */ new at();
function ty(n, e) {
  function t(m, p) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function i(m, p) {
    p.color.getRGB(m.fogColor.value, Eh(n)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function r(m, p, A, E, S) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? s(m, p) : p.isMeshToonMaterial ? (s(m, p), h(m, p)) : p.isMeshPhongMaterial ? (s(m, p), u(m, p)) : p.isMeshStandardMaterial ? (s(m, p), d(m, p), p.isMeshPhysicalMaterial && f(m, p, S)) : p.isMeshMatcapMaterial ? (s(m, p), g(m, p)) : p.isMeshDepthMaterial ? s(m, p) : p.isMeshDistanceMaterial ? (s(m, p), v(m, p)) : p.isMeshNormalMaterial ? s(m, p) : p.isLineBasicMaterial ? (o(m, p), p.isLineDashedMaterial && a(m, p)) : p.isPointsMaterial ? l(m, p, A, E) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1);
  }
  function s(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Ht && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Ht && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    const A = e.get(p), E = A.envMap, S = A.envMapRotation;
    E && (m.envMap.value = E, mi.copy(S), mi.x *= -1, mi.y *= -1, mi.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === !1 && (mi.y *= -1, mi.z *= -1), m.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(mi)), m.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, t(p.aoMap, m.aoMapTransform));
  }
  function o(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, t(p.map, m.mapTransform));
  }
  function a(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, A, E) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * A, m.scale.value = E * 0.5, p.map && (m.map.value = p.map, t(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function u(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function h(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function d(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function f(m, p, A) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Ht && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = A.texture, m.transmissionSamplerSize.value.set(A.width, A.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, t(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function v(m, p) {
    const A = e.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(A.matrixWorld), m.nearDistance.value = A.shadow.camera.near, m.farDistance.value = A.shadow.camera.far;
  }
  return {
    refreshFogUniforms: i,
    refreshMaterialUniforms: r
  };
}
function ny(n, e, t, i) {
  let r = {}, s = {}, o = [];
  const a = n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(A, E) {
    const S = E.program;
    i.uniformBlockBinding(A, S);
  }
  function c(A, E) {
    let S = r[A.id];
    S === void 0 && (g(A), S = u(A), r[A.id] = S, A.addEventListener("dispose", m));
    const O = E.program;
    i.updateUBOMapping(A, O);
    const L = e.render.frame;
    s[A.id] !== L && (d(A), s[A.id] = L);
  }
  function u(A) {
    const E = h();
    A.__bindingPointIndex = E;
    const S = n.createBuffer(), O = A.__size, L = A.usage;
    return n.bindBuffer(n.UNIFORM_BUFFER, S), n.bufferData(n.UNIFORM_BUFFER, O, L), n.bindBuffer(n.UNIFORM_BUFFER, null), n.bindBufferBase(n.UNIFORM_BUFFER, E, S), S;
  }
  function h() {
    for (let A = 0; A < a; A++)
      if (o.indexOf(A) === -1)
        return o.push(A), A;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(A) {
    const E = r[A.id], S = A.uniforms, O = A.__cache;
    n.bindBuffer(n.UNIFORM_BUFFER, E);
    for (let L = 0, w = S.length; L < w; L++) {
      const U = Array.isArray(S[L]) ? S[L] : [S[L]];
      for (let b = 0, y = U.length; b < y; b++) {
        const x = U[b];
        if (f(x, L, b, O) === !0) {
          const C = x.__offset, P = Array.isArray(x.value) ? x.value : [x.value];
          let N = 0;
          for (let G = 0; G < P.length; G++) {
            const F = P[G], q = v(F);
            typeof F == "number" || typeof F == "boolean" ? (x.__data[0] = F, n.bufferSubData(n.UNIFORM_BUFFER, C + N, x.__data)) : F.isMatrix3 ? (x.__data[0] = F.elements[0], x.__data[1] = F.elements[1], x.__data[2] = F.elements[2], x.__data[3] = 0, x.__data[4] = F.elements[3], x.__data[5] = F.elements[4], x.__data[6] = F.elements[5], x.__data[7] = 0, x.__data[8] = F.elements[6], x.__data[9] = F.elements[7], x.__data[10] = F.elements[8], x.__data[11] = 0) : (F.toArray(x.__data, N), N += q.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          n.bufferSubData(n.UNIFORM_BUFFER, C, x.__data);
        }
      }
    }
    n.bindBuffer(n.UNIFORM_BUFFER, null);
  }
  function f(A, E, S, O) {
    const L = A.value, w = E + "_" + S;
    if (O[w] === void 0)
      return typeof L == "number" || typeof L == "boolean" ? O[w] = L : O[w] = L.clone(), !0;
    {
      const U = O[w];
      if (typeof L == "number" || typeof L == "boolean") {
        if (U !== L)
          return O[w] = L, !0;
      } else if (U.equals(L) === !1)
        return U.copy(L), !0;
    }
    return !1;
  }
  function g(A) {
    const E = A.uniforms;
    let S = 0;
    const O = 16;
    for (let w = 0, U = E.length; w < U; w++) {
      const b = Array.isArray(E[w]) ? E[w] : [E[w]];
      for (let y = 0, x = b.length; y < x; y++) {
        const C = b[y], P = Array.isArray(C.value) ? C.value : [C.value];
        for (let N = 0, G = P.length; N < G; N++) {
          const F = P[N], q = v(F), H = S % O, ne = H % q.boundary, ee = H + ne;
          S += ne, ee !== 0 && O - ee < q.storage && (S += O - ee), C.__data = new Float32Array(q.storage / Float32Array.BYTES_PER_ELEMENT), C.__offset = S, S += q.storage;
        }
      }
    }
    const L = S % O;
    return L > 0 && (S += O - L), A.__size = S, A.__cache = {}, this;
  }
  function v(A) {
    const E = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof A == "number" || typeof A == "boolean" ? (E.boundary = 4, E.storage = 4) : A.isVector2 ? (E.boundary = 8, E.storage = 8) : A.isVector3 || A.isColor ? (E.boundary = 16, E.storage = 12) : A.isVector4 ? (E.boundary = 16, E.storage = 16) : A.isMatrix3 ? (E.boundary = 48, E.storage = 48) : A.isMatrix4 ? (E.boundary = 64, E.storage = 64) : A.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", A), E;
  }
  function m(A) {
    const E = A.target;
    E.removeEventListener("dispose", m);
    const S = o.indexOf(E.__bindingPointIndex);
    o.splice(S, 1), n.deleteBuffer(r[E.id]), delete r[E.id], delete s[E.id];
  }
  function p() {
    for (const A in r)
      n.deleteBuffer(r[A]);
    o = [], r = {}, s = {};
  }
  return {
    bind: l,
    update: c,
    dispose: p
  };
}
class iy {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer~Options} [parameters] - The configuration parameter.
   */
  constructor(e = {}) {
    const {
      canvas: t = nm(),
      context: i = null,
      depth: r = !0,
      stencil: s = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: u = "default",
      failIfMajorPerformanceCaveat: h = !1,
      reverseDepthBuffer: d = !1
    } = e;
    this.isWebGLRenderer = !0;
    let f;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = i.getContextAttributes().alpha;
    } else
      f = o;
    const g = new Uint32Array(4), v = new Int32Array(4);
    let m = null, p = null;
    const A = [], E = [];
    this.domElement = t, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled.
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = ei, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const S = this;
    let O = !1;
    this._outputColorSpace = on;
    let L = 0, w = 0, U = null, b = -1, y = null;
    const x = new xt(), C = new xt();
    let P = null;
    const N = new je(0);
    let G = 0, F = t.width, q = t.height, H = 1, ne = null, ee = null;
    const he = new xt(0, 0, F, q), Pe = new xt(0, 0, F, q);
    let Ge = !1;
    const j = new Ah();
    let se = !1, fe = !1;
    const de = new at(), Ae = new at(), ke = new D(), we = new xt(), qe = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let nt = !1;
    function Ve() {
      return U === null ? H : 1;
    }
    let R = i;
    function pt(M, B) {
      return t.getContext(M, B);
    }
    try {
      const M = {
        alpha: !0,
        depth: r,
        stencil: s,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: u,
        failIfMajorPerformanceCaveat: h
      };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${fl}`), t.addEventListener("webglcontextlost", ie, !1), t.addEventListener("webglcontextrestored", xe, !1), t.addEventListener("webglcontextcreationerror", ve, !1), R === null) {
        const B = "webgl2";
        if (R = pt(B, M), R === null)
          throw pt(B) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (M) {
      throw console.error("THREE.WebGLRenderer: " + M.message), M;
    }
    let te, re, K, pe, J, T, _, z, Y, Q, $, be, ue, ye, We, le, Se, Le, De, Me, Xe, Be, st, I;
    function _e() {
      te = new fx(R), te.init(), Be = new $0(R, te), re = new ox(R, te, e, Be), K = new Y0(R, te), re.reverseDepthBuffer && d && K.buffers.depth.setReversed(!0), pe = new gx(R), J = new U0(), T = new Z0(R, te, K, J, re, Be, pe), _ = new lx(S), z = new dx(S), Y = new Sg(R), st = new rx(R, Y), Q = new px(R, Y, pe, st), $ = new vx(R, Q, Y, pe), De = new _x(R, re, T), le = new ax(J), be = new I0(S, _, z, te, re, st, le), ue = new ty(S, J), ye = new O0(), We = new G0(te), Le = new ix(S, _, z, K, $, f, l), Se = new X0(S, $, re), I = new ny(R, pe, re, K), Me = new sx(R, te, pe), Xe = new mx(R, te, pe), pe.programs = be.programs, S.capabilities = re, S.extensions = te, S.properties = J, S.renderLists = ye, S.shadowMap = Se, S.state = K, S.info = pe;
    }
    _e();
    const Z = new Q0(S, R);
    this.xr = Z, this.getContext = function() {
      return R;
    }, this.getContextAttributes = function() {
      return R.getContextAttributes();
    }, this.forceContextLoss = function() {
      const M = te.get("WEBGL_lose_context");
      M && M.loseContext();
    }, this.forceContextRestore = function() {
      const M = te.get("WEBGL_lose_context");
      M && M.restoreContext();
    }, this.getPixelRatio = function() {
      return H;
    }, this.setPixelRatio = function(M) {
      M !== void 0 && (H = M, this.setSize(F, q, !1));
    }, this.getSize = function(M) {
      return M.set(F, q);
    }, this.setSize = function(M, B, V = !0) {
      if (Z.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      F = M, q = B, t.width = Math.floor(M * H), t.height = Math.floor(B * H), V === !0 && (t.style.width = M + "px", t.style.height = B + "px"), this.setViewport(0, 0, M, B);
    }, this.getDrawingBufferSize = function(M) {
      return M.set(F * H, q * H).floor();
    }, this.setDrawingBufferSize = function(M, B, V) {
      F = M, q = B, H = V, t.width = Math.floor(M * V), t.height = Math.floor(B * V), this.setViewport(0, 0, M, B);
    }, this.getCurrentViewport = function(M) {
      return M.copy(x);
    }, this.getViewport = function(M) {
      return M.copy(he);
    }, this.setViewport = function(M, B, V, W) {
      M.isVector4 ? he.set(M.x, M.y, M.z, M.w) : he.set(M, B, V, W), K.viewport(x.copy(he).multiplyScalar(H).round());
    }, this.getScissor = function(M) {
      return M.copy(Pe);
    }, this.setScissor = function(M, B, V, W) {
      M.isVector4 ? Pe.set(M.x, M.y, M.z, M.w) : Pe.set(M, B, V, W), K.scissor(C.copy(Pe).multiplyScalar(H).round());
    }, this.getScissorTest = function() {
      return Ge;
    }, this.setScissorTest = function(M) {
      K.setScissorTest(Ge = M);
    }, this.setOpaqueSort = function(M) {
      ne = M;
    }, this.setTransparentSort = function(M) {
      ee = M;
    }, this.getClearColor = function(M) {
      return M.copy(Le.getClearColor());
    }, this.setClearColor = function() {
      Le.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Le.getClearAlpha();
    }, this.setClearAlpha = function() {
      Le.setClearAlpha(...arguments);
    }, this.clear = function(M = !0, B = !0, V = !0) {
      let W = 0;
      if (M) {
        let k = !1;
        if (U !== null) {
          const ae = U.texture.format;
          k = ae === xl || ae === vl || ae === _l;
        }
        if (k) {
          const ae = U.texture.type, ge = ae === Hn || ae === wi || ae === Hr || ae === Gr || ae === ml || ae === gl, Ee = Le.getClearColor(), Te = Le.getClearAlpha(), Ue = Ee.r, Ie = Ee.g, Re = Ee.b;
          ge ? (g[0] = Ue, g[1] = Ie, g[2] = Re, g[3] = Te, R.clearBufferuiv(R.COLOR, 0, g)) : (v[0] = Ue, v[1] = Ie, v[2] = Re, v[3] = Te, R.clearBufferiv(R.COLOR, 0, v));
        } else
          W |= R.COLOR_BUFFER_BIT;
      }
      B && (W |= R.DEPTH_BUFFER_BIT), V && (W |= R.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), R.clear(W);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", ie, !1), t.removeEventListener("webglcontextrestored", xe, !1), t.removeEventListener("webglcontextcreationerror", ve, !1), Le.dispose(), ye.dispose(), We.dispose(), J.dispose(), _.dispose(), z.dispose(), $.dispose(), st.dispose(), I.dispose(), be.dispose(), Z.dispose(), Z.removeEventListener("sessionstart", Al), Z.removeEventListener("sessionend", wl), ai.stop();
    };
    function ie(M) {
      M.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), O = !0;
    }
    function xe() {
      console.log("THREE.WebGLRenderer: Context Restored."), O = !1;
      const M = pe.autoReset, B = Se.enabled, V = Se.autoUpdate, W = Se.needsUpdate, k = Se.type;
      _e(), pe.autoReset = M, Se.enabled = B, Se.autoUpdate = V, Se.needsUpdate = W, Se.type = k;
    }
    function ve(M) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function Oe(M) {
      const B = M.target;
      B.removeEventListener("dispose", Oe), mt(B);
    }
    function mt(M) {
      Pt(M), J.remove(M);
    }
    function Pt(M) {
      const B = J.get(M).programs;
      B !== void 0 && (B.forEach(function(V) {
        be.releaseProgram(V);
      }), M.isShaderMaterial && be.releaseShaderCache(M));
    }
    this.renderBufferDirect = function(M, B, V, W, k, ae) {
      B === null && (B = qe);
      const ge = k.isMesh && k.matrixWorld.determinant() < 0, Ee = Vh(M, B, V, W, k);
      K.setMaterial(W, ge);
      let Te = V.index, Ue = 1;
      if (W.wireframe === !0) {
        if (Te = Q.getWireframeAttribute(V), Te === void 0) return;
        Ue = 2;
      }
      const Ie = V.drawRange, Re = V.attributes.position;
      let Ye = Ie.start * Ue, Ke = (Ie.start + Ie.count) * Ue;
      ae !== null && (Ye = Math.max(Ye, ae.start * Ue), Ke = Math.min(Ke, (ae.start + ae.count) * Ue)), Te !== null ? (Ye = Math.max(Ye, 0), Ke = Math.min(Ke, Te.count)) : Re != null && (Ye = Math.max(Ye, 0), Ke = Math.min(Ke, Re.count));
      const Mt = Ke - Ye;
      if (Mt < 0 || Mt === 1 / 0) return;
      st.setup(k, W, Ee, V, Te);
      let gt, Ze = Me;
      if (Te !== null && (gt = Y.get(Te), Ze = Xe, Ze.setIndex(gt)), k.isMesh)
        W.wireframe === !0 ? (K.setLineWidth(W.wireframeLinewidth * Ve()), Ze.setMode(R.LINES)) : Ze.setMode(R.TRIANGLES);
      else if (k.isLine) {
        let Ce = W.linewidth;
        Ce === void 0 && (Ce = 1), K.setLineWidth(Ce * Ve()), k.isLineSegments ? Ze.setMode(R.LINES) : k.isLineLoop ? Ze.setMode(R.LINE_LOOP) : Ze.setMode(R.LINE_STRIP);
      } else k.isPoints ? Ze.setMode(R.POINTS) : k.isSprite && Ze.setMode(R.TRIANGLES);
      if (k.isBatchedMesh)
        if (k._multiDrawInstances !== null)
          Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), Ze.renderMultiDrawInstances(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount, k._multiDrawInstances);
        else if (te.get("WEBGL_multi_draw"))
          Ze.renderMultiDraw(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount);
        else {
          const Ce = k._multiDrawStarts, Rt = k._multiDrawCounts, Je = k._multiDrawCount, cn = Te ? Y.get(Te).bytesPerElement : 1, Ni = J.get(W).currentProgram.getUniforms();
          for (let Xt = 0; Xt < Je; Xt++)
            Ni.setValue(R, "_gl_DrawID", Xt), Ze.render(Ce[Xt] / cn, Rt[Xt]);
        }
      else if (k.isInstancedMesh)
        Ze.renderInstances(Ye, Mt, k.count);
      else if (V.isInstancedBufferGeometry) {
        const Ce = V._maxInstanceCount !== void 0 ? V._maxInstanceCount : 1 / 0, Rt = Math.min(V.instanceCount, Ce);
        Ze.renderInstances(Ye, Mt, Rt);
      } else
        Ze.render(Ye, Mt);
    };
    function tt(M, B, V) {
      M.transparent === !0 && M.side === Un && M.forceSinglePass === !1 ? (M.side = Ht, M.needsUpdate = !0, is(M, B, V), M.side = ri, M.needsUpdate = !0, is(M, B, V), M.side = Un) : is(M, B, V);
    }
    this.compile = function(M, B, V = null) {
      V === null && (V = M), p = We.get(V), p.init(B), E.push(p), V.traverseVisible(function(k) {
        k.isLight && k.layers.test(B.layers) && (p.pushLight(k), k.castShadow && p.pushShadow(k));
      }), M !== V && M.traverseVisible(function(k) {
        k.isLight && k.layers.test(B.layers) && (p.pushLight(k), k.castShadow && p.pushShadow(k));
      }), p.setupLights();
      const W = /* @__PURE__ */ new Set();
      return M.traverse(function(k) {
        if (!(k.isMesh || k.isPoints || k.isLine || k.isSprite))
          return;
        const ae = k.material;
        if (ae)
          if (Array.isArray(ae))
            for (let ge = 0; ge < ae.length; ge++) {
              const Ee = ae[ge];
              tt(Ee, V, k), W.add(Ee);
            }
          else
            tt(ae, V, k), W.add(ae);
      }), p = E.pop(), W;
    }, this.compileAsync = function(M, B, V = null) {
      const W = this.compile(M, B, V);
      return new Promise((k) => {
        function ae() {
          if (W.forEach(function(ge) {
            J.get(ge).currentProgram.isReady() && W.delete(ge);
          }), W.size === 0) {
            k(M);
            return;
          }
          setTimeout(ae, 10);
        }
        te.get("KHR_parallel_shader_compile") !== null ? ae() : setTimeout(ae, 10);
      });
    };
    let ln = null;
    function wn(M) {
      ln && ln(M);
    }
    function Al() {
      ai.stop();
    }
    function wl() {
      ai.start();
    }
    const ai = new Fh();
    ai.setAnimationLoop(wn), typeof self < "u" && ai.setContext(self), this.setAnimationLoop = function(M) {
      ln = M, Z.setAnimationLoop(M), M === null ? ai.stop() : ai.start();
    }, Z.addEventListener("sessionstart", Al), Z.addEventListener("sessionend", wl), this.render = function(M, B) {
      if (B !== void 0 && B.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (O === !0) return;
      if (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(), B.parent === null && B.matrixWorldAutoUpdate === !0 && B.updateMatrixWorld(), Z.enabled === !0 && Z.isPresenting === !0 && (Z.cameraAutoUpdate === !0 && Z.updateCamera(B), B = Z.getCamera()), M.isScene === !0 && M.onBeforeRender(S, M, B, U), p = We.get(M, E.length), p.init(B), E.push(p), Ae.multiplyMatrices(B.projectionMatrix, B.matrixWorldInverse), j.setFromProjectionMatrix(Ae), fe = this.localClippingEnabled, se = le.init(this.clippingPlanes, fe), m = ye.get(M, A.length), m.init(), A.push(m), Z.enabled === !0 && Z.isPresenting === !0) {
        const ae = S.xr.getDepthSensingMesh();
        ae !== null && po(ae, B, -1 / 0, S.sortObjects);
      }
      po(M, B, 0, S.sortObjects), m.finish(), S.sortObjects === !0 && m.sort(ne, ee), nt = Z.enabled === !1 || Z.isPresenting === !1 || Z.hasDepthSensing() === !1, nt && Le.addToRenderList(m, M), this.info.render.frame++, se === !0 && le.beginShadows();
      const V = p.state.shadowsArray;
      Se.render(V, M, B), se === !0 && le.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const W = m.opaque, k = m.transmissive;
      if (p.setupLights(), B.isArrayCamera) {
        const ae = B.cameras;
        if (k.length > 0)
          for (let ge = 0, Ee = ae.length; ge < Ee; ge++) {
            const Te = ae[ge];
            Cl(W, k, M, Te);
          }
        nt && Le.render(M);
        for (let ge = 0, Ee = ae.length; ge < Ee; ge++) {
          const Te = ae[ge];
          Rl(m, M, Te, Te.viewport);
        }
      } else
        k.length > 0 && Cl(W, k, M, B), nt && Le.render(M), Rl(m, M, B);
      U !== null && w === 0 && (T.updateMultisampleRenderTarget(U), T.updateRenderTargetMipmap(U)), M.isScene === !0 && M.onAfterRender(S, M, B), st.resetDefaultState(), b = -1, y = null, E.pop(), E.length > 0 ? (p = E[E.length - 1], se === !0 && le.setGlobalState(S.clippingPlanes, p.state.camera)) : p = null, A.pop(), A.length > 0 ? m = A[A.length - 1] : m = null;
    };
    function po(M, B, V, W) {
      if (M.visible === !1) return;
      if (M.layers.test(B.layers)) {
        if (M.isGroup)
          V = M.renderOrder;
        else if (M.isLOD)
          M.autoUpdate === !0 && M.update(B);
        else if (M.isLight)
          p.pushLight(M), M.castShadow && p.pushShadow(M);
        else if (M.isSprite) {
          if (!M.frustumCulled || j.intersectsSprite(M)) {
            W && we.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ae);
            const ge = $.update(M), Ee = M.material;
            Ee.visible && m.push(M, ge, Ee, V, we.z, null);
          }
        } else if ((M.isMesh || M.isLine || M.isPoints) && (!M.frustumCulled || j.intersectsObject(M))) {
          const ge = $.update(M), Ee = M.material;
          if (W && (M.boundingSphere !== void 0 ? (M.boundingSphere === null && M.computeBoundingSphere(), we.copy(M.boundingSphere.center)) : (ge.boundingSphere === null && ge.computeBoundingSphere(), we.copy(ge.boundingSphere.center)), we.applyMatrix4(M.matrixWorld).applyMatrix4(Ae)), Array.isArray(Ee)) {
            const Te = ge.groups;
            for (let Ue = 0, Ie = Te.length; Ue < Ie; Ue++) {
              const Re = Te[Ue], Ye = Ee[Re.materialIndex];
              Ye && Ye.visible && m.push(M, ge, Ye, V, we.z, Re);
            }
          } else Ee.visible && m.push(M, ge, Ee, V, we.z, null);
        }
      }
      const ae = M.children;
      for (let ge = 0, Ee = ae.length; ge < Ee; ge++)
        po(ae[ge], B, V, W);
    }
    function Rl(M, B, V, W) {
      const k = M.opaque, ae = M.transmissive, ge = M.transparent;
      p.setupLightsView(V), se === !0 && le.setGlobalState(S.clippingPlanes, V), W && K.viewport(x.copy(W)), k.length > 0 && ns(k, B, V), ae.length > 0 && ns(ae, B, V), ge.length > 0 && ns(ge, B, V), K.buffers.depth.setTest(!0), K.buffers.depth.setMask(!0), K.buffers.color.setMask(!0), K.setPolygonOffset(!1);
    }
    function Cl(M, B, V, W) {
      if ((V.isScene === !0 ? V.overrideMaterial : null) !== null)
        return;
      p.state.transmissionRenderTarget[W.id] === void 0 && (p.state.transmissionRenderTarget[W.id] = new Ri(1, 1, {
        generateMipmaps: !0,
        type: te.has("EXT_color_buffer_half_float") || te.has("EXT_color_buffer_float") ? Qr : Hn,
        minFilter: Mi,
        samples: 4,
        stencilBuffer: s,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: $e.workingColorSpace
      }));
      const ae = p.state.transmissionRenderTarget[W.id], ge = W.viewport || x;
      ae.setSize(ge.z * S.transmissionResolutionScale, ge.w * S.transmissionResolutionScale);
      const Ee = S.getRenderTarget();
      S.setRenderTarget(ae), S.getClearColor(N), G = S.getClearAlpha(), G < 1 && S.setClearColor(16777215, 0.5), S.clear(), nt && Le.render(V);
      const Te = S.toneMapping;
      S.toneMapping = ei;
      const Ue = W.viewport;
      if (W.viewport !== void 0 && (W.viewport = void 0), p.setupLightsView(W), se === !0 && le.setGlobalState(S.clippingPlanes, W), ns(M, V, W), T.updateMultisampleRenderTarget(ae), T.updateRenderTargetMipmap(ae), te.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Ie = !1;
        for (let Re = 0, Ye = B.length; Re < Ye; Re++) {
          const Ke = B[Re], Mt = Ke.object, gt = Ke.geometry, Ze = Ke.material, Ce = Ke.group;
          if (Ze.side === Un && Mt.layers.test(W.layers)) {
            const Rt = Ze.side;
            Ze.side = Ht, Ze.needsUpdate = !0, Pl(Mt, V, W, gt, Ze, Ce), Ze.side = Rt, Ze.needsUpdate = !0, Ie = !0;
          }
        }
        Ie === !0 && (T.updateMultisampleRenderTarget(ae), T.updateRenderTargetMipmap(ae));
      }
      S.setRenderTarget(Ee), S.setClearColor(N, G), Ue !== void 0 && (W.viewport = Ue), S.toneMapping = Te;
    }
    function ns(M, B, V) {
      const W = B.isScene === !0 ? B.overrideMaterial : null;
      for (let k = 0, ae = M.length; k < ae; k++) {
        const ge = M[k], Ee = ge.object, Te = ge.geometry, Ue = ge.group;
        let Ie = ge.material;
        Ie.allowOverride === !0 && W !== null && (Ie = W), Ee.layers.test(V.layers) && Pl(Ee, B, V, Te, Ie, Ue);
      }
    }
    function Pl(M, B, V, W, k, ae) {
      M.onBeforeRender(S, B, V, W, k, ae), M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse, M.matrixWorld), M.normalMatrix.getNormalMatrix(M.modelViewMatrix), k.onBeforeRender(S, B, V, W, M, ae), k.transparent === !0 && k.side === Un && k.forceSinglePass === !1 ? (k.side = Ht, k.needsUpdate = !0, S.renderBufferDirect(V, B, W, k, M, ae), k.side = ri, k.needsUpdate = !0, S.renderBufferDirect(V, B, W, k, M, ae), k.side = Un) : S.renderBufferDirect(V, B, W, k, M, ae), M.onAfterRender(S, B, V, W, k, ae);
    }
    function is(M, B, V) {
      B.isScene !== !0 && (B = qe);
      const W = J.get(M), k = p.state.lights, ae = p.state.shadowsArray, ge = k.state.version, Ee = be.getParameters(M, k.state, ae, B, V), Te = be.getProgramCacheKey(Ee);
      let Ue = W.programs;
      W.environment = M.isMeshStandardMaterial ? B.environment : null, W.fog = B.fog, W.envMap = (M.isMeshStandardMaterial ? z : _).get(M.envMap || W.environment), W.envMapRotation = W.environment !== null && M.envMap === null ? B.environmentRotation : M.envMapRotation, Ue === void 0 && (M.addEventListener("dispose", Oe), Ue = /* @__PURE__ */ new Map(), W.programs = Ue);
      let Ie = Ue.get(Te);
      if (Ie !== void 0) {
        if (W.currentProgram === Ie && W.lightsStateVersion === ge)
          return Dl(M, Ee), Ie;
      } else
        Ee.uniforms = be.getUniforms(M), M.onBeforeCompile(Ee, S), Ie = be.acquireProgram(Ee, Te), Ue.set(Te, Ie), W.uniforms = Ee.uniforms;
      const Re = W.uniforms;
      return (!M.isShaderMaterial && !M.isRawShaderMaterial || M.clipping === !0) && (Re.clippingPlanes = le.uniform), Dl(M, Ee), W.needsLights = Xh(M), W.lightsStateVersion = ge, W.needsLights && (Re.ambientLightColor.value = k.state.ambient, Re.lightProbe.value = k.state.probe, Re.directionalLights.value = k.state.directional, Re.directionalLightShadows.value = k.state.directionalShadow, Re.spotLights.value = k.state.spot, Re.spotLightShadows.value = k.state.spotShadow, Re.rectAreaLights.value = k.state.rectArea, Re.ltc_1.value = k.state.rectAreaLTC1, Re.ltc_2.value = k.state.rectAreaLTC2, Re.pointLights.value = k.state.point, Re.pointLightShadows.value = k.state.pointShadow, Re.hemisphereLights.value = k.state.hemi, Re.directionalShadowMap.value = k.state.directionalShadowMap, Re.directionalShadowMatrix.value = k.state.directionalShadowMatrix, Re.spotShadowMap.value = k.state.spotShadowMap, Re.spotLightMatrix.value = k.state.spotLightMatrix, Re.spotLightMap.value = k.state.spotLightMap, Re.pointShadowMap.value = k.state.pointShadowMap, Re.pointShadowMatrix.value = k.state.pointShadowMatrix), W.currentProgram = Ie, W.uniformsList = null, Ie;
    }
    function Ll(M) {
      if (M.uniformsList === null) {
        const B = M.currentProgram.getUniforms();
        M.uniformsList = Vs.seqWithValue(B.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function Dl(M, B) {
      const V = J.get(M);
      V.outputColorSpace = B.outputColorSpace, V.batching = B.batching, V.batchingColor = B.batchingColor, V.instancing = B.instancing, V.instancingColor = B.instancingColor, V.instancingMorph = B.instancingMorph, V.skinning = B.skinning, V.morphTargets = B.morphTargets, V.morphNormals = B.morphNormals, V.morphColors = B.morphColors, V.morphTargetsCount = B.morphTargetsCount, V.numClippingPlanes = B.numClippingPlanes, V.numIntersection = B.numClipIntersection, V.vertexAlphas = B.vertexAlphas, V.vertexTangents = B.vertexTangents, V.toneMapping = B.toneMapping;
    }
    function Vh(M, B, V, W, k) {
      B.isScene !== !0 && (B = qe), T.resetTextureUnits();
      const ae = B.fog, ge = W.isMeshStandardMaterial ? B.environment : null, Ee = U === null ? S.outputColorSpace : U.isXRRenderTarget === !0 ? U.texture.colorSpace : cr, Te = (W.isMeshStandardMaterial ? z : _).get(W.envMap || ge), Ue = W.vertexColors === !0 && !!V.attributes.color && V.attributes.color.itemSize === 4, Ie = !!V.attributes.tangent && (!!W.normalMap || W.anisotropy > 0), Re = !!V.morphAttributes.position, Ye = !!V.morphAttributes.normal, Ke = !!V.morphAttributes.color;
      let Mt = ei;
      W.toneMapped && (U === null || U.isXRRenderTarget === !0) && (Mt = S.toneMapping);
      const gt = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color, Ze = gt !== void 0 ? gt.length : 0, Ce = J.get(W), Rt = p.state.lights;
      if (se === !0 && (fe === !0 || M !== y)) {
        const Ut = M === y && W.id === b;
        le.setState(W, M, Ut);
      }
      let Je = !1;
      W.version === Ce.__version ? (Ce.needsLights && Ce.lightsStateVersion !== Rt.state.version || Ce.outputColorSpace !== Ee || k.isBatchedMesh && Ce.batching === !1 || !k.isBatchedMesh && Ce.batching === !0 || k.isBatchedMesh && Ce.batchingColor === !0 && k.colorTexture === null || k.isBatchedMesh && Ce.batchingColor === !1 && k.colorTexture !== null || k.isInstancedMesh && Ce.instancing === !1 || !k.isInstancedMesh && Ce.instancing === !0 || k.isSkinnedMesh && Ce.skinning === !1 || !k.isSkinnedMesh && Ce.skinning === !0 || k.isInstancedMesh && Ce.instancingColor === !0 && k.instanceColor === null || k.isInstancedMesh && Ce.instancingColor === !1 && k.instanceColor !== null || k.isInstancedMesh && Ce.instancingMorph === !0 && k.morphTexture === null || k.isInstancedMesh && Ce.instancingMorph === !1 && k.morphTexture !== null || Ce.envMap !== Te || W.fog === !0 && Ce.fog !== ae || Ce.numClippingPlanes !== void 0 && (Ce.numClippingPlanes !== le.numPlanes || Ce.numIntersection !== le.numIntersection) || Ce.vertexAlphas !== Ue || Ce.vertexTangents !== Ie || Ce.morphTargets !== Re || Ce.morphNormals !== Ye || Ce.morphColors !== Ke || Ce.toneMapping !== Mt || Ce.morphTargetsCount !== Ze) && (Je = !0) : (Je = !0, Ce.__version = W.version);
      let cn = Ce.currentProgram;
      Je === !0 && (cn = is(W, B, k));
      let Ni = !1, Xt = !1, vr = !1;
      const ut = cn.getUniforms(), en = Ce.uniforms;
      if (K.useProgram(cn.program) && (Ni = !0, Xt = !0, vr = !0), W.id !== b && (b = W.id, Xt = !0), Ni || y !== M) {
        K.buffers.depth.getReversed() ? (de.copy(M.projectionMatrix), rm(de), sm(de), ut.setValue(R, "projectionMatrix", de)) : ut.setValue(R, "projectionMatrix", M.projectionMatrix), ut.setValue(R, "viewMatrix", M.matrixWorldInverse);
        const Ft = ut.map.cameraPosition;
        Ft !== void 0 && Ft.setValue(R, ke.setFromMatrixPosition(M.matrixWorld)), re.logarithmicDepthBuffer && ut.setValue(
          R,
          "logDepthBufFC",
          2 / (Math.log(M.far + 1) / Math.LN2)
        ), (W.isMeshPhongMaterial || W.isMeshToonMaterial || W.isMeshLambertMaterial || W.isMeshBasicMaterial || W.isMeshStandardMaterial || W.isShaderMaterial) && ut.setValue(R, "isOrthographic", M.isOrthographicCamera === !0), y !== M && (y = M, Xt = !0, vr = !0);
      }
      if (k.isSkinnedMesh) {
        ut.setOptional(R, k, "bindMatrix"), ut.setOptional(R, k, "bindMatrixInverse");
        const Ut = k.skeleton;
        Ut && (Ut.boneTexture === null && Ut.computeBoneTexture(), ut.setValue(R, "boneTexture", Ut.boneTexture, T));
      }
      k.isBatchedMesh && (ut.setOptional(R, k, "batchingTexture"), ut.setValue(R, "batchingTexture", k._matricesTexture, T), ut.setOptional(R, k, "batchingIdTexture"), ut.setValue(R, "batchingIdTexture", k._indirectTexture, T), ut.setOptional(R, k, "batchingColorTexture"), k._colorsTexture !== null && ut.setValue(R, "batchingColorTexture", k._colorsTexture, T));
      const tn = V.morphAttributes;
      if ((tn.position !== void 0 || tn.normal !== void 0 || tn.color !== void 0) && De.update(k, V, cn), (Xt || Ce.receiveShadow !== k.receiveShadow) && (Ce.receiveShadow = k.receiveShadow, ut.setValue(R, "receiveShadow", k.receiveShadow)), W.isMeshGouraudMaterial && W.envMap !== null && (en.envMap.value = Te, en.flipEnvMap.value = Te.isCubeTexture && Te.isRenderTargetTexture === !1 ? -1 : 1), W.isMeshStandardMaterial && W.envMap === null && B.environment !== null && (en.envMapIntensity.value = B.environmentIntensity), Xt && (ut.setValue(R, "toneMappingExposure", S.toneMappingExposure), Ce.needsLights && Wh(en, vr), ae && W.fog === !0 && ue.refreshFogUniforms(en, ae), ue.refreshMaterialUniforms(en, W, H, q, p.state.transmissionRenderTarget[M.id]), Vs.upload(R, Ll(Ce), en, T)), W.isShaderMaterial && W.uniformsNeedUpdate === !0 && (Vs.upload(R, Ll(Ce), en, T), W.uniformsNeedUpdate = !1), W.isSpriteMaterial && ut.setValue(R, "center", k.center), ut.setValue(R, "modelViewMatrix", k.modelViewMatrix), ut.setValue(R, "normalMatrix", k.normalMatrix), ut.setValue(R, "modelMatrix", k.matrixWorld), W.isShaderMaterial || W.isRawShaderMaterial) {
        const Ut = W.uniformsGroups;
        for (let Ft = 0, mo = Ut.length; Ft < mo; Ft++) {
          const li = Ut[Ft];
          I.update(li, cn), I.bind(li, cn);
        }
      }
      return cn;
    }
    function Wh(M, B) {
      M.ambientLightColor.needsUpdate = B, M.lightProbe.needsUpdate = B, M.directionalLights.needsUpdate = B, M.directionalLightShadows.needsUpdate = B, M.pointLights.needsUpdate = B, M.pointLightShadows.needsUpdate = B, M.spotLights.needsUpdate = B, M.spotLightShadows.needsUpdate = B, M.rectAreaLights.needsUpdate = B, M.hemisphereLights.needsUpdate = B;
    }
    function Xh(M) {
      return M.isMeshLambertMaterial || M.isMeshToonMaterial || M.isMeshPhongMaterial || M.isMeshStandardMaterial || M.isShadowMaterial || M.isShaderMaterial && M.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return L;
    }, this.getActiveMipmapLevel = function() {
      return w;
    }, this.getRenderTarget = function() {
      return U;
    }, this.setRenderTargetTextures = function(M, B, V) {
      const W = J.get(M);
      W.__autoAllocateDepthBuffer = M.resolveDepthBuffer === !1, W.__autoAllocateDepthBuffer === !1 && (W.__useRenderToTexture = !1), J.get(M.texture).__webglTexture = B, J.get(M.depthTexture).__webglTexture = W.__autoAllocateDepthBuffer ? void 0 : V, W.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(M, B) {
      const V = J.get(M);
      V.__webglFramebuffer = B, V.__useDefaultFramebuffer = B === void 0;
    };
    const qh = R.createFramebuffer();
    this.setRenderTarget = function(M, B = 0, V = 0) {
      U = M, L = B, w = V;
      let W = !0, k = null, ae = !1, ge = !1;
      if (M) {
        const Te = J.get(M);
        if (Te.__useDefaultFramebuffer !== void 0)
          K.bindFramebuffer(R.FRAMEBUFFER, null), W = !1;
        else if (Te.__webglFramebuffer === void 0)
          T.setupRenderTarget(M);
        else if (Te.__hasExternalTextures)
          T.rebindTextures(M, J.get(M.texture).__webglTexture, J.get(M.depthTexture).__webglTexture);
        else if (M.depthBuffer) {
          const Re = M.depthTexture;
          if (Te.__boundDepthTexture !== Re) {
            if (Re !== null && J.has(Re) && (M.width !== Re.image.width || M.height !== Re.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            T.setupDepthRenderbuffer(M);
          }
        }
        const Ue = M.texture;
        (Ue.isData3DTexture || Ue.isDataArrayTexture || Ue.isCompressedArrayTexture) && (ge = !0);
        const Ie = J.get(M).__webglFramebuffer;
        M.isWebGLCubeRenderTarget ? (Array.isArray(Ie[B]) ? k = Ie[B][V] : k = Ie[B], ae = !0) : M.samples > 0 && T.useMultisampledRTT(M) === !1 ? k = J.get(M).__webglMultisampledFramebuffer : Array.isArray(Ie) ? k = Ie[V] : k = Ie, x.copy(M.viewport), C.copy(M.scissor), P = M.scissorTest;
      } else
        x.copy(he).multiplyScalar(H).floor(), C.copy(Pe).multiplyScalar(H).floor(), P = Ge;
      if (V !== 0 && (k = qh), K.bindFramebuffer(R.FRAMEBUFFER, k) && W && K.drawBuffers(M, k), K.viewport(x), K.scissor(C), K.setScissorTest(P), ae) {
        const Te = J.get(M.texture);
        R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_CUBE_MAP_POSITIVE_X + B, Te.__webglTexture, V);
      } else if (ge) {
        const Te = J.get(M.texture), Ue = B;
        R.framebufferTextureLayer(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, Te.__webglTexture, V, Ue);
      } else if (M !== null && V !== 0) {
        const Te = J.get(M.texture);
        R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, Te.__webglTexture, V);
      }
      b = -1;
    }, this.readRenderTargetPixels = function(M, B, V, W, k, ae, ge) {
      if (!(M && M.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ee = J.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && ge !== void 0 && (Ee = Ee[ge]), Ee) {
        K.bindFramebuffer(R.FRAMEBUFFER, Ee);
        try {
          const Te = M.texture, Ue = Te.format, Ie = Te.type;
          if (!re.textureFormatReadable(Ue)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!re.textureTypeReadable(Ie)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          B >= 0 && B <= M.width - W && V >= 0 && V <= M.height - k && R.readPixels(B, V, W, k, Be.convert(Ue), Be.convert(Ie), ae);
        } finally {
          const Te = U !== null ? J.get(U).__webglFramebuffer : null;
          K.bindFramebuffer(R.FRAMEBUFFER, Te);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(M, B, V, W, k, ae, ge) {
      if (!(M && M.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ee = J.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && ge !== void 0 && (Ee = Ee[ge]), Ee)
        if (B >= 0 && B <= M.width - W && V >= 0 && V <= M.height - k) {
          K.bindFramebuffer(R.FRAMEBUFFER, Ee);
          const Te = M.texture, Ue = Te.format, Ie = Te.type;
          if (!re.textureFormatReadable(Ue))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!re.textureTypeReadable(Ie))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const Re = R.createBuffer();
          R.bindBuffer(R.PIXEL_PACK_BUFFER, Re), R.bufferData(R.PIXEL_PACK_BUFFER, ae.byteLength, R.STREAM_READ), R.readPixels(B, V, W, k, Be.convert(Ue), Be.convert(Ie), 0);
          const Ye = U !== null ? J.get(U).__webglFramebuffer : null;
          K.bindFramebuffer(R.FRAMEBUFFER, Ye);
          const Ke = R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return R.flush(), await im(R, Ke, 4), R.bindBuffer(R.PIXEL_PACK_BUFFER, Re), R.getBufferSubData(R.PIXEL_PACK_BUFFER, 0, ae), R.deleteBuffer(Re), R.deleteSync(Ke), ae;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(M, B = null, V = 0) {
      const W = Math.pow(2, -V), k = Math.floor(M.image.width * W), ae = Math.floor(M.image.height * W), ge = B !== null ? B.x : 0, Ee = B !== null ? B.y : 0;
      T.setTexture2D(M, 0), R.copyTexSubImage2D(R.TEXTURE_2D, V, 0, 0, ge, Ee, k, ae), K.unbindTexture();
    };
    const Yh = R.createFramebuffer(), Zh = R.createFramebuffer();
    this.copyTextureToTexture = function(M, B, V = null, W = null, k = 0, ae = null) {
      ae === null && (k !== 0 ? (Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), ae = k, k = 0) : ae = 0);
      let ge, Ee, Te, Ue, Ie, Re, Ye, Ke, Mt;
      const gt = M.isCompressedTexture ? M.mipmaps[ae] : M.image;
      if (V !== null)
        ge = V.max.x - V.min.x, Ee = V.max.y - V.min.y, Te = V.isBox3 ? V.max.z - V.min.z : 1, Ue = V.min.x, Ie = V.min.y, Re = V.isBox3 ? V.min.z : 0;
      else {
        const tn = Math.pow(2, -k);
        ge = Math.floor(gt.width * tn), Ee = Math.floor(gt.height * tn), M.isDataArrayTexture ? Te = gt.depth : M.isData3DTexture ? Te = Math.floor(gt.depth * tn) : Te = 1, Ue = 0, Ie = 0, Re = 0;
      }
      W !== null ? (Ye = W.x, Ke = W.y, Mt = W.z) : (Ye = 0, Ke = 0, Mt = 0);
      const Ze = Be.convert(B.format), Ce = Be.convert(B.type);
      let Rt;
      B.isData3DTexture ? (T.setTexture3D(B, 0), Rt = R.TEXTURE_3D) : B.isDataArrayTexture || B.isCompressedArrayTexture ? (T.setTexture2DArray(B, 0), Rt = R.TEXTURE_2D_ARRAY) : (T.setTexture2D(B, 0), Rt = R.TEXTURE_2D), R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, B.flipY), R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL, B.premultiplyAlpha), R.pixelStorei(R.UNPACK_ALIGNMENT, B.unpackAlignment);
      const Je = R.getParameter(R.UNPACK_ROW_LENGTH), cn = R.getParameter(R.UNPACK_IMAGE_HEIGHT), Ni = R.getParameter(R.UNPACK_SKIP_PIXELS), Xt = R.getParameter(R.UNPACK_SKIP_ROWS), vr = R.getParameter(R.UNPACK_SKIP_IMAGES);
      R.pixelStorei(R.UNPACK_ROW_LENGTH, gt.width), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, gt.height), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Ue), R.pixelStorei(R.UNPACK_SKIP_ROWS, Ie), R.pixelStorei(R.UNPACK_SKIP_IMAGES, Re);
      const ut = M.isDataArrayTexture || M.isData3DTexture, en = B.isDataArrayTexture || B.isData3DTexture;
      if (M.isDepthTexture) {
        const tn = J.get(M), Ut = J.get(B), Ft = J.get(tn.__renderTarget), mo = J.get(Ut.__renderTarget);
        K.bindFramebuffer(R.READ_FRAMEBUFFER, Ft.__webglFramebuffer), K.bindFramebuffer(R.DRAW_FRAMEBUFFER, mo.__webglFramebuffer);
        for (let li = 0; li < Te; li++)
          ut && (R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, J.get(M).__webglTexture, k, Re + li), R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, J.get(B).__webglTexture, ae, Mt + li)), R.blitFramebuffer(Ue, Ie, ge, Ee, Ye, Ke, ge, Ee, R.DEPTH_BUFFER_BIT, R.NEAREST);
        K.bindFramebuffer(R.READ_FRAMEBUFFER, null), K.bindFramebuffer(R.DRAW_FRAMEBUFFER, null);
      } else if (k !== 0 || M.isRenderTargetTexture || J.has(M)) {
        const tn = J.get(M), Ut = J.get(B);
        K.bindFramebuffer(R.READ_FRAMEBUFFER, Yh), K.bindFramebuffer(R.DRAW_FRAMEBUFFER, Zh);
        for (let Ft = 0; Ft < Te; Ft++)
          ut ? R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, tn.__webglTexture, k, Re + Ft) : R.framebufferTexture2D(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, tn.__webglTexture, k), en ? R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, Ut.__webglTexture, ae, Mt + Ft) : R.framebufferTexture2D(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, Ut.__webglTexture, ae), k !== 0 ? R.blitFramebuffer(Ue, Ie, ge, Ee, Ye, Ke, ge, Ee, R.COLOR_BUFFER_BIT, R.NEAREST) : en ? R.copyTexSubImage3D(Rt, ae, Ye, Ke, Mt + Ft, Ue, Ie, ge, Ee) : R.copyTexSubImage2D(Rt, ae, Ye, Ke, Ue, Ie, ge, Ee);
        K.bindFramebuffer(R.READ_FRAMEBUFFER, null), K.bindFramebuffer(R.DRAW_FRAMEBUFFER, null);
      } else
        en ? M.isDataTexture || M.isData3DTexture ? R.texSubImage3D(Rt, ae, Ye, Ke, Mt, ge, Ee, Te, Ze, Ce, gt.data) : B.isCompressedArrayTexture ? R.compressedTexSubImage3D(Rt, ae, Ye, Ke, Mt, ge, Ee, Te, Ze, gt.data) : R.texSubImage3D(Rt, ae, Ye, Ke, Mt, ge, Ee, Te, Ze, Ce, gt) : M.isDataTexture ? R.texSubImage2D(R.TEXTURE_2D, ae, Ye, Ke, ge, Ee, Ze, Ce, gt.data) : M.isCompressedTexture ? R.compressedTexSubImage2D(R.TEXTURE_2D, ae, Ye, Ke, gt.width, gt.height, Ze, gt.data) : R.texSubImage2D(R.TEXTURE_2D, ae, Ye, Ke, ge, Ee, Ze, Ce, gt);
      R.pixelStorei(R.UNPACK_ROW_LENGTH, Je), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, cn), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Ni), R.pixelStorei(R.UNPACK_SKIP_ROWS, Xt), R.pixelStorei(R.UNPACK_SKIP_IMAGES, vr), ae === 0 && B.generateMipmaps && R.generateMipmap(Rt), K.unbindTexture();
    }, this.copyTextureToTexture3D = function(M, B, V = null, W = null, k = 0) {
      return Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(M, B, V, W, k);
    }, this.initRenderTarget = function(M) {
      J.get(M).__webglFramebuffer === void 0 && T.setupRenderTarget(M);
    }, this.initTexture = function(M) {
      M.isCubeTexture ? T.setTextureCube(M, 0) : M.isData3DTexture ? T.setTexture3D(M, 0) : M.isDataArrayTexture || M.isCompressedArrayTexture ? T.setTexture2DArray(M, 0) : T.setTexture2D(M, 0), K.unbindTexture();
    }, this.resetState = function() {
      L = 0, w = 0, U = null, K.reset(), st.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  /**
   * Defines the coordinate system of the renderer.
   *
   * In `WebGLRenderer`, the value is always `WebGLCoordinateSystem`.
   *
   * @type {WebGLCoordinateSystem|WebGPUCoordinateSystem}
   * @default WebGLCoordinateSystem
   * @readonly
   */
  get coordinateSystem() {
    return On;
  }
  /**
   * Defines the output color space of the renderer.
   *
   * @type {SRGBColorSpace|LinearSRGBColorSpace}
   * @default SRGBColorSpace
   */
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = $e._getDrawingBufferColorSpace(e), t.unpackColorSpace = $e._getUnpackColorSpace();
  }
}
const nu = { type: "change" }, bl = { type: "start" }, Gh = { type: "end" }, Is = new Ml(), iu = new $n(), ry = Math.cos(70 * tm.DEG2RAD), Tt = new D(), kt = 2 * Math.PI, rt = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
}, Qo = 1e-6;
class sy extends yg {
  /**
   * Constructs a new controls instance.
   *
   * @param {Object3D} object - The object that is managed by the controls.
   * @param {?HTMLDOMElement} domElement - The HTML element used for event listeners.
   */
  constructor(e, t = null) {
    super(e, t), this.state = rt.NONE, this.target = new D(), this.cursor = new D(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = 0.05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: er.ROTATE, MIDDLE: er.DOLLY, RIGHT: er.PAN }, this.touches = { ONE: Ki.ROTATE, TWO: Ki.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new D(), this._lastQuaternion = new Ci(), this._lastTargetPosition = new D(), this._quat = new Ci().setFromUnitVectors(e.up, new D(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new Pc(), this._sphericalDelta = new Pc(), this._scale = 1, this._panOffset = new D(), this._rotateStart = new ce(), this._rotateEnd = new ce(), this._rotateDelta = new ce(), this._panStart = new ce(), this._panEnd = new ce(), this._panDelta = new ce(), this._dollyStart = new ce(), this._dollyEnd = new ce(), this._dollyDelta = new ce(), this._dollyDirection = new D(), this._mouse = new ce(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = ay.bind(this), this._onPointerDown = oy.bind(this), this._onPointerUp = ly.bind(this), this._onContextMenu = my.bind(this), this._onMouseWheel = hy.bind(this), this._onKeyDown = dy.bind(this), this._onTouchStart = fy.bind(this), this._onTouchMove = py.bind(this), this._onMouseDown = cy.bind(this), this._onMouseMove = uy.bind(this), this._interceptControlDown = gy.bind(this), this._interceptControlUp = _y.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
  }
  connect(e) {
    super.connect(e), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: !0, capture: !0 }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  /**
   * Get the current vertical rotation, in radians.
   *
   * @return {number} The current vertical rotation, in radians.
   */
  getPolarAngle() {
    return this._spherical.phi;
  }
  /**
   * Get the current horizontal rotation, in radians.
   *
   * @return {number} The current horizontal rotation, in radians.
   */
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  /**
   * Returns the distance from the camera to the target.
   *
   * @return {number} The distance from the camera to the target.
   */
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  /**
   * Adds key event listeners to the given DOM element.
   * `window` is a recommended argument for using this method.
   *
   * @param {HTMLDOMElement} domElement - The DOM element
   */
  listenToKeyEvents(e) {
    e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
  }
  /**
   * Removes the key event listener previously defined with `listenToKeyEvents()`.
   */
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  /**
   * Save the current state of the controls. This can later be recovered with `reset()`.
   */
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  /**
   * Reset the controls to their state from either the last time the `saveState()`
   * was called, or the initial state.
   */
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(nu), this.update(), this.state = rt.NONE;
  }
  update(e = null) {
    const t = this.object.position;
    Tt.copy(t).sub(this.target), Tt.applyQuaternion(this._quat), this._spherical.setFromVector3(Tt), this.autoRotate && this.state === rt.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let i = this.minAzimuthAngle, r = this.maxAzimuthAngle;
    isFinite(i) && isFinite(r) && (i < -Math.PI ? i += kt : i > Math.PI && (i -= kt), r < -Math.PI ? r += kt : r > Math.PI && (r -= kt), i <= r ? this._spherical.theta = Math.max(i, Math.min(r, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (i + r) / 2 ? Math.max(i, this._spherical.theta) : Math.min(r, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let s = !1;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera)
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const o = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), s = o != this._spherical.radius;
    }
    if (Tt.setFromSpherical(this._spherical), Tt.applyQuaternion(this._quatInverse), t.copy(this.target).add(Tt), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let o = null;
      if (this.object.isPerspectiveCamera) {
        const a = Tt.length();
        o = this._clampDistance(a * this._scale);
        const l = a - o;
        this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), s = !!l;
      } else if (this.object.isOrthographicCamera) {
        const a = new D(this._mouse.x, this._mouse.y, 0);
        a.unproject(this.object);
        const l = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), s = l !== this.object.zoom;
        const c = new D(this._mouse.x, this._mouse.y, 0);
        c.unproject(this.object), this.object.position.sub(c).add(a), this.object.updateMatrixWorld(), o = Tt.length();
      } else
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
      o !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position) : (Is.origin.copy(this.object.position), Is.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Is.direction)) < ry ? this.object.lookAt(this.target) : (iu.setFromNormalAndCoplanarPoint(this.object.up, this.target), Is.intersectPlane(iu, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const o = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), o !== this.object.zoom && (this.object.updateProjectionMatrix(), s = !0);
    }
    return this._scale = 1, this._performCursorZoom = !1, s || this._lastPosition.distanceToSquared(this.object.position) > Qo || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Qo || this._lastTargetPosition.distanceToSquared(this.target) > Qo ? (this.dispatchEvent(nu), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
  }
  _getAutoRotationAngle(e) {
    return e !== null ? kt / 60 * this.autoRotateSpeed * e : kt / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(e) {
    const t = Math.abs(e * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(e) {
    this._sphericalDelta.theta -= e;
  }
  _rotateUp(e) {
    this._sphericalDelta.phi -= e;
  }
  _panLeft(e, t) {
    Tt.setFromMatrixColumn(t, 0), Tt.multiplyScalar(-e), this._panOffset.add(Tt);
  }
  _panUp(e, t) {
    this.screenSpacePanning === !0 ? Tt.setFromMatrixColumn(t, 1) : (Tt.setFromMatrixColumn(t, 0), Tt.crossVectors(this.object.up, Tt)), Tt.multiplyScalar(e), this._panOffset.add(Tt);
  }
  // deltaX and deltaY are in pixels; right and down are positive
  _pan(e, t) {
    const i = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const r = this.object.position;
      Tt.copy(r).sub(this.target);
      let s = Tt.length();
      s *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * s / i.clientHeight, this.object.matrix), this._panUp(2 * t * s / i.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / i.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / i.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
  }
  _dollyOut(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _dollyIn(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _updateZoomParameters(e, t) {
    if (!this.zoomToCursor)
      return;
    this._performCursorZoom = !0;
    const i = this.domElement.getBoundingClientRect(), r = e - i.left, s = t - i.top, o = i.width, a = i.height;
    this._mouse.x = r / o * 2 - 1, this._mouse.y = -(s / a) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(e) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, e));
  }
  //
  // event callbacks - update the object state
  //
  _handleMouseDownRotate(e) {
    this._rotateStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownDolly(e) {
    this._updateZoomParameters(e.clientX, e.clientX), this._dollyStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownPan(e) {
    this._panStart.set(e.clientX, e.clientY);
  }
  _handleMouseMoveRotate(e) {
    this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(kt * this._rotateDelta.x / t.clientHeight), this._rotateUp(kt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(e) {
    this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(e) {
    this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(e) {
    this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
  }
  _handleKeyDown(e) {
    let t = !1;
    switch (e.code) {
      case this.keys.UP:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(kt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = !0;
        break;
      case this.keys.BOTTOM:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(-kt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = !0;
        break;
      case this.keys.LEFT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(kt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = !0;
        break;
      case this.keys.RIGHT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(-kt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = !0;
        break;
    }
    t && (e.preventDefault(), this.update());
  }
  _handleTouchStartRotate(e) {
    if (this._pointers.length === 1)
      this._rotateStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), i = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._rotateStart.set(i, r);
    }
  }
  _handleTouchStartPan(e) {
    if (this._pointers.length === 1)
      this._panStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), i = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._panStart.set(i, r);
    }
  }
  _handleTouchStartDolly(e) {
    const t = this._getSecondPointerPosition(e), i = e.pageX - t.x, r = e.pageY - t.y, s = Math.sqrt(i * i + r * r);
    this._dollyStart.set(0, s);
  }
  _handleTouchStartDollyPan(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
  }
  _handleTouchStartDollyRotate(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
  }
  _handleTouchMoveRotate(e) {
    if (this._pointers.length == 1)
      this._rotateEnd.set(e.pageX, e.pageY);
    else {
      const i = this._getSecondPointerPosition(e), r = 0.5 * (e.pageX + i.x), s = 0.5 * (e.pageY + i.y);
      this._rotateEnd.set(r, s);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(kt * this._rotateDelta.x / t.clientHeight), this._rotateUp(kt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(e) {
    if (this._pointers.length === 1)
      this._panEnd.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), i = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._panEnd.set(i, r);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(e) {
    const t = this._getSecondPointerPosition(e), i = e.pageX - t.x, r = e.pageY - t.y, s = Math.sqrt(i * i + r * r);
    this._dollyEnd.set(0, s), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const o = (e.pageX + t.x) * 0.5, a = (e.pageY + t.y) * 0.5;
    this._updateZoomParameters(o, a);
  }
  _handleTouchMoveDollyPan(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
  }
  _handleTouchMoveDollyRotate(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
  }
  // pointers
  _addPointer(e) {
    this._pointers.push(e.pointerId);
  }
  _removePointer(e) {
    delete this._pointerPositions[e.pointerId];
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) {
        this._pointers.splice(t, 1);
        return;
      }
  }
  _isTrackingPointer(e) {
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) return !0;
    return !1;
  }
  _trackPointer(e) {
    let t = this._pointerPositions[e.pointerId];
    t === void 0 && (t = new ce(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
  }
  _getSecondPointerPosition(e) {
    const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  //
  _customWheelEvent(e) {
    const t = e.deltaMode, i = {
      clientX: e.clientX,
      clientY: e.clientY,
      deltaY: e.deltaY
    };
    switch (t) {
      case 1:
        i.deltaY *= 16;
        break;
      case 2:
        i.deltaY *= 100;
        break;
    }
    return e.ctrlKey && !this._controlActive && (i.deltaY *= 10), i;
  }
}
function oy(n) {
  this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(n.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(n) && (this._addPointer(n), n.pointerType === "touch" ? this._onTouchStart(n) : this._onMouseDown(n)));
}
function ay(n) {
  this.enabled !== !1 && (n.pointerType === "touch" ? this._onTouchMove(n) : this._onMouseMove(n));
}
function ly(n) {
  switch (this._removePointer(n), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(n.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(Gh), this.state = rt.NONE;
      break;
    case 1:
      const e = this._pointers[0], t = this._pointerPositions[e];
      this._onTouchStart({ pointerId: e, pageX: t.x, pageY: t.y });
      break;
  }
}
function cy(n) {
  let e;
  switch (n.button) {
    case 0:
      e = this.mouseButtons.LEFT;
      break;
    case 1:
      e = this.mouseButtons.MIDDLE;
      break;
    case 2:
      e = this.mouseButtons.RIGHT;
      break;
    default:
      e = -1;
  }
  switch (e) {
    case er.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseDownDolly(n), this.state = rt.DOLLY;
      break;
    case er.ROTATE:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(n), this.state = rt.PAN;
      } else {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(n), this.state = rt.ROTATE;
      }
      break;
    case er.PAN:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(n), this.state = rt.ROTATE;
      } else {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(n), this.state = rt.PAN;
      }
      break;
    default:
      this.state = rt.NONE;
  }
  this.state !== rt.NONE && this.dispatchEvent(bl);
}
function uy(n) {
  switch (this.state) {
    case rt.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(n);
      break;
    case rt.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(n);
      break;
    case rt.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(n);
      break;
  }
}
function hy(n) {
  this.enabled === !1 || this.enableZoom === !1 || this.state !== rt.NONE || (n.preventDefault(), this.dispatchEvent(bl), this._handleMouseWheel(this._customWheelEvent(n)), this.dispatchEvent(Gh));
}
function dy(n) {
  this.enabled !== !1 && this._handleKeyDown(n);
}
function fy(n) {
  switch (this._trackPointer(n), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case Ki.ROTATE:
          if (this.enableRotate === !1) return;
          this._handleTouchStartRotate(n), this.state = rt.TOUCH_ROTATE;
          break;
        case Ki.PAN:
          if (this.enablePan === !1) return;
          this._handleTouchStartPan(n), this.state = rt.TOUCH_PAN;
          break;
        default:
          this.state = rt.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case Ki.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          this._handleTouchStartDollyPan(n), this.state = rt.TOUCH_DOLLY_PAN;
          break;
        case Ki.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          this._handleTouchStartDollyRotate(n), this.state = rt.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = rt.NONE;
      }
      break;
    default:
      this.state = rt.NONE;
  }
  this.state !== rt.NONE && this.dispatchEvent(bl);
}
function py(n) {
  switch (this._trackPointer(n), this.state) {
    case rt.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      this._handleTouchMoveRotate(n), this.update();
      break;
    case rt.TOUCH_PAN:
      if (this.enablePan === !1) return;
      this._handleTouchMovePan(n), this.update();
      break;
    case rt.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      this._handleTouchMoveDollyPan(n), this.update();
      break;
    case rt.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      this._handleTouchMoveDollyRotate(n), this.update();
      break;
    default:
      this.state = rt.NONE;
  }
}
function my(n) {
  this.enabled !== !1 && n.preventDefault();
}
function gy(n) {
  n.key === "Control" && (this._controlActive = !0, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function _y(n) {
  n.key === "Control" && (this._controlActive = !1, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function Us(n, e = !1) {
  const t = n[0].index !== null, i = new Set(Object.keys(n[0].attributes)), r = new Set(Object.keys(n[0].morphAttributes)), s = {}, o = {}, a = n[0].morphTargetsRelative, l = new Qt();
  let c = 0;
  for (let u = 0; u < n.length; ++u) {
    const h = n[u];
    let d = 0;
    if (t !== (h.index !== null))
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const f in h.attributes) {
      if (!i.has(f))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + '. All geometries must have compatible attributes; make sure "' + f + '" attribute exists among all geometries, or in none of them.'), null;
      s[f] === void 0 && (s[f] = []), s[f].push(h.attributes[f]), d++;
    }
    if (d !== i.size)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of attributes."), null;
    if (a !== h.morphTargetsRelative)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const f in h.morphAttributes) {
      if (!r.has(f))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ".  .morphAttributes must be consistent throughout all geometries."), null;
      o[f] === void 0 && (o[f] = []), o[f].push(h.morphAttributes[f]);
    }
    if (e) {
      let f;
      if (t)
        f = h.index.count;
      else if (h.attributes.position !== void 0)
        f = h.attributes.position.count;
      else
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(c, f, u), c += f;
    }
  }
  if (t) {
    let u = 0;
    const h = [];
    for (let d = 0; d < n.length; ++d) {
      const f = n[d].index;
      for (let g = 0; g < f.count; ++g)
        h.push(f.getX(g) + u);
      u += n[d].attributes.position.count;
    }
    l.setIndex(h);
  }
  for (const u in s) {
    const h = ru(s[u]);
    if (!h)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " attribute."), null;
    l.setAttribute(u, h);
  }
  for (const u in o) {
    const h = o[u][0].length;
    if (h === 0) break;
    l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[u] = [];
    for (let d = 0; d < h; ++d) {
      const f = [];
      for (let v = 0; v < o[u].length; ++v)
        f.push(o[u][v][d]);
      const g = ru(f);
      if (!g)
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " morphAttribute."), null;
      l.morphAttributes[u].push(g);
    }
  }
  return l;
}
function ru(n) {
  let e, t, i, r = -1, s = 0;
  for (let c = 0; c < n.length; ++c) {
    const u = n[c];
    if (e === void 0 && (e = u.array.constructor), e !== u.array.constructor)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (t === void 0 && (t = u.itemSize), t !== u.itemSize)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (i === void 0 && (i = u.normalized), i !== u.normalized)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (r === -1 && (r = u.gpuType), r !== u.gpuType)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    s += u.count * t;
  }
  const o = new e(s), a = new vn(o, t, i);
  let l = 0;
  for (let c = 0; c < n.length; ++c) {
    const u = n[c];
    if (u.isInterleavedBufferAttribute) {
      const h = l / t;
      for (let d = 0, f = u.count; d < f; d++)
        for (let g = 0; g < t; g++) {
          const v = u.getComponent(d, g);
          a.setComponent(d + h, g, v);
        }
    } else
      o.set(u.array, l);
    l += u.count * t;
  }
  return r !== void 0 && (a.gpuType = r), a;
}
const ti = {
  depth: 1,
  bevelEnabled: !0,
  bevelSize: 0,
  bevelSegments: 1,
  bevelThickness: 0,
  steps: 1
}, By = {
  Copper: 1474617,
  SolderMask: 2251059,
  Silkscreen: 14540253,
  BaseBoard: 12560258,
  Drill: 3355443
}, zy = {
  Copper: 0.035,
  SolderMask: 0.04,
  Oil: 0.01,
  Total: 1.6,
  Silkscreen: 0.01
}, vy = (n, e) => {
  if (n.type != "imagePath")
    return console.warn("[WebGerber] Invalid outline type", n), null;
  if (n.segments.length != 1)
    return console.warn("[WebGerber] Invalid outline segments length", n), null;
  const t = n.segments[0];
  if (e.moveTo(t.start[0], t.start[1]), t.type == dt) {
    const i = t;
    e.absarc(
      i.center[0],
      i.center[1],
      i.radius,
      i.start[2],
      i.end[2],
      i.start[2] > i.end[2]
    );
  } else t.type == _t ? e.lineTo(t.end[0], t.end[1]) : console.warn("[WebGerber] Invalid outline type", t);
}, xy = (n) => new El(
  new ce(n.start[0], n.start[1]),
  new ce(n.end[0], n.end[1])
), yy = (n) => new co(
  n.center[0],
  n.center[1],
  n.radius,
  n.radius,
  n.start[2],
  n.end[2],
  n.start[2] > n.end[2]
), My = (n) => {
  let e = [];
  const i = n.width, r = new gr();
  r.moveTo(-1 / 2, -i / 2), r.lineTo(1 / 2, -i / 2), r.lineTo(1 / 2, i / 2), r.lineTo(-1 / 2, i / 2), r.lineTo(-1 / 2, -i / 2);
  for (const s in n.segments)
    if (Object.prototype.hasOwnProperty.call(n.segments, s)) {
      const o = n.segments[s];
      let a = null;
      if (o.type == _t)
        a = xy(o);
      else if (o.type == dt)
        a = yy(o);
      else {
        console.warn("[WebGerber] Invalid segment type:", o);
        continue;
      }
      const l = a.getPoints(50).map((d) => new D(d.x, d.y, 0)), u = {
        steps: 1,
        bevelEnabled: !0,
        extrudePath: new Ch(l, !1, "catmullrom", 2)
      }, h = new Ui(r, u);
      e.push(h);
    }
  return e;
}, Sy = (n) => {
  const e = new gr();
  e.moveTo(n.segments[0].start[0], n.segments[0].start[1]);
  for (let i = 0; i < n.segments.length; i++) {
    const r = n.segments[i];
    if (r.start.length < 2 || r.end.length < 2) {
      console.warn("[WebGerber] Invalid segment data length (need 2):", r);
      continue;
    }
    if (r.type == dt) {
      const s = r;
      e.absarc(
        s.center[0],
        s.center[1],
        s.radius,
        s.start[2],
        s.end[2],
        s.start[2] > s.end[2]
      );
    } else r.type == _t ? e.lineTo(r.end[0], r.end[1]) : console.warn("[WebGerber] invalid region type", r);
  }
  const t = new Ui(e, ti);
  return t.translate(0, 0, -0.5), t;
}, su = (n) => {
  const e = new uo(n.r, n.r, 1);
  e.translate(n.cx, n.cy, 0);
  const t = new at().makeTranslation(-n.cx, -n.cy, 0), i = new at().makeRotationX(Math.PI / 2), r = new at().makeTranslation(n.cx, n.cy, 0), s = new at().multiply(r).multiply(i).multiply(t);
  return e.applyMatrix4(s), e.deleteAttribute("uv"), e;
}, Ey = (n, e, t, i, r) => {
  const s = new gr();
  return s.moveTo(n + r, e), s.lineTo(n + t - r, e), s.quadraticCurveTo(n + t, e, n + t, e + r), s.lineTo(n + t, e + i - r), s.quadraticCurveTo(n + t, e + i, n + t - r, e + i), s.lineTo(n + r, e + i), s.quadraticCurveTo(n, e + i, n, e + i - r), s.lineTo(n, e + r), s.quadraticCurveTo(n, e, n + r, e), s;
}, ou = (n) => {
  let e;
  if (n.r)
    e = new Ui(
      Ey(
        n.x,
        n.y,
        n.xSize,
        n.ySize,
        n.r
      ),
      ti
    ), e.translate(0, 0, ti.depth ? -ti.depth / 2 : -0.5);
  else {
    e = new mr(n.xSize, n.ySize, 1);
    const t = n.x + n.xSize / 2, i = n.y + n.ySize / 2;
    e.translate(t, i, 0);
  }
  return e.deleteAttribute("uv"), e;
}, Ty = (n) => {
  const e = new uo(n[0].radius, n[0].radius, 1);
  return e.translate(n[0].center[0], n[0].center[1], 0), e.deleteAttribute("uv"), e;
}, by = (n) => {
  const e = new gr();
  if (n.length <= 2)
    return console.warn("[WebGerber] Invalid polygon points length (need 3):", n), new Qt();
  e.moveTo(n[0][0], n[0][1]);
  for (let i = 1; i < n.length; i++) {
    const r = n[i];
    if (r.length < 2) {
      console.warn("[WebGerber] Invalid segment data length (need 2):", r);
      continue;
    }
    e.lineTo(r[0], r[1]), e.moveTo(r[0], r[1]);
  }
  e.lineTo(n[0][0], n[0][1]);
  const t = new Ui(e, ti);
  return t.deleteAttribute("uv"), t.translate(0, 0, ti.depth ? -ti.depth / 2 : -0.5), t;
}, Ay = (n) => {
  let e = [];
  switch (n.shape.type) {
    case kn:
      const t = n.shape;
      e.push({
        erase: !1,
        geometry: su(t),
        type: n.shape.type
      });
      break;
    case Jn:
      const i = n.shape, r = ou(i);
      i.r ? e.push({
        erase: !1,
        geometry: r,
        type: Vt
      }) : e.push({
        erase: !1,
        geometry: r,
        type: Jn
      });
      break;
    case Kr:
      n.shape.shapes.forEach((o) => {
        switch (o.erase && console.warn("[WebGerber] Invalid layered shape (erase):", o), o.type) {
          case kn:
            const a = o;
            e.push({
              erase: !1,
              geometry: su(a),
              type: o.type
            });
            break;
          case Jn:
            const l = o;
            e.push({
              erase: !1,
              geometry: ou(l),
              type: o.type
            });
            break;
          case Vt:
            const c = o;
            e.push({
              erase: !1,
              geometry: by(c.points),
              type: o.type
            });
            break;
          case sr:
            const u = o;
            e.push({
              erase: !1,
              geometry: Ty(
                u.segments
              ),
              type: "polygon"
            });
            break;
          default:
            console.warn("[WebGerber] Invalid shape type in layered shapes", o);
            break;
        }
      });
      break;
    default:
      console.warn("[WebGerber] Invalid shape type:", n.shape.type, n);
  }
  return e;
}, ky = (n, e, t, i = 2251059) => {
  var l, c, u, h, d, f, g;
  const r = t.Total - t.Copper * 2 - t.Silkscreen * 2 - t.SolderMask * 2 - t.Oil * 2;
  console.log("mainBoardThickness", r), e.OutLine.scale.setZ(r), (l = e.Top.Copper) == null || l.scale.setZ(t.Copper), (c = e.Btm.Copper) == null || c.scale.setZ(t.Copper), (u = e.Top.SolderMask) == null || u.scale.setZ(t.SolderMask), (h = e.Btm.SolderMask) == null || h.scale.setZ(t.SolderMask), (d = e.Top.Silkscreen) == null || d.scale.setZ(t.Silkscreen), (f = e.Btm.Silkscreen) == null || f.scale.setZ(t.Silkscreen), (g = e.Drill) == null || g.scale.setZ(t.Total - t.Silkscreen);
  const s = r / 2, o = e.OutLine.clone();
  o.scale.setZ(t.Oil), o.position.setZ(s + t.Oil / 2), o.children[0].material = new Xr({
    color: i
  }), e.Top.Copper.position.setZ(
    s + t.Oil + t.Copper / 2
  ), e.Top.SolderMask.position.setZ(
    s + t.Oil + t.Copper + t.SolderMask / 2
  ), e.Top.Silkscreen.position.setZ(
    s + t.Copper + t.Oil + t.SolderMask + t.Silkscreen / 2
  );
  const a = e.OutLine.clone();
  a.scale.setZ(t.Oil), a.position.setZ(-s - t.Oil / 2), a.children[0].material = new Xr({
    color: i
  }), e.Btm.Copper.position.setZ(
    -s - t.Oil - t.Copper / 2
  ), e.Btm.SolderMask.position.setZ(
    -s - t.Oil - t.Copper - t.SolderMask / 2
  ), e.Btm.Silkscreen.position.setZ(
    -s - t.Copper - t.Oil - t.SolderMask - t.Silkscreen / 2
  ), n.add(e.OutLine), n.add(o), n.add(e.Top.Copper), n.add(e.Top.SolderMask), n.add(e.Top.Silkscreen), n.add(a), n.add(e.Btm.Copper), n.add(e.Btm.SolderMask), n.add(e.Btm.Silkscreen), n.add(e.Drill), n.updateMatrix(), n.updateMatrixWorld();
};
class wy {
  constructor(e, t, i) {
    this.Scene = e, this.Camera = t, this.Renderer = i;
  }
}
function Hy(n, e) {
  const t = new Pm();
  t.background = new je(15658734);
  const i = new iy({ logarithmicDepthBuffer: !0, antialias: !0 });
  i.debug.checkShaderErrors = !1, i.setSize(n.clientWidth, n.clientHeight);
  const r = new an(75, n.clientWidth / n.clientHeight, 0.1, 1e3);
  r.position.z = 5, r.position.y = 0, r.position.x = 0, r.lookAt(0, 0, 0), t.add(r), e.AddResizeListener && window.addEventListener("resize", () => {
    r.updateProjectionMatrix(), i.setSize(n.clientWidth, n.clientHeight);
  }), e.AddAxesHelper && t.add(new xg(10));
  let s = null;
  e.AddOrbitControls && (s = new sy(r, i.domElement), s.update()), e.AddAnimationLoop && i.setAnimationLoop(() => {
    i.render(t, r), s && s.update();
  });
  var o = new _g(16777215);
  return t.add(o), n.appendChild(i.domElement), Ry(t, r, i);
}
function Ry(n, e, t) {
  return new wy(n, e, t);
}
const Gy = (n, e, t = () => {
}, i) => {
  let r = [], s = [], o = [], a = [], l = 0;
  t(l);
  const c = i ? new gr() : null;
  for (let d = 0; d < n.children.length; d++) {
    const f = n.children[d];
    if (Math.ceil(d / n.children.length * 100) != l && (l = Math.ceil(d / n.children.length * 100), t(l)), c) {
      vy(f, c);
      continue;
    }
    if (f.type == cl) {
      const g = Sy(f);
      g != null && r.push(g);
      continue;
    }
    if (f.type == so) {
      const g = My(f);
      s.push(...g);
      continue;
    }
    if (f.type == Fr) {
      Ay(f).forEach((v) => {
        v.type == Vt ? a.push(v.geometry) : o.push(v.geometry);
      });
      continue;
    }
  }
  const u = new br();
  if (c) {
    const d = new Ui(c, ti);
    d.translate(0, 0, -0.5), r.push(d);
  }
  const h = new Xr({
    color: e
  });
  if (r.length > 0) {
    const d = Us(r, !1), f = new Jt(d, h);
    d.dispose(), u.add(f);
    for (const g of r)
      g.dispose();
    r = [];
  }
  if (s.length > 0) {
    const d = Us(s, !1), f = new Jt(d, h);
    u.add(f);
    for (const g of s)
      g.dispose();
    s = [], d.dispose();
  }
  if (o.length > 0) {
    const d = Us(o, !1), f = new Jt(d, h);
    u.add(f);
    for (const g of o)
      g.dispose();
    o = [], d.dispose();
  }
  if (a.length > 0) {
    const d = Us(a, !1), f = new Jt(d, h);
    u.add(f);
    for (const g of a)
      g.dispose();
    a = [], d.dispose();
  }
  return h.dispose(), u;
};
export {
  md as ABSOLUTE,
  dt as ARC,
  ct as ASTERISK,
  cp as BASE_IMAGE_PROPS,
  lp as BASE_SVG_PROPS,
  Iy as BoundingBox,
  ed as CAD_ALLEGRO,
  Bt as CAD_ALTIUM,
  hn as CAD_DIPTRACE,
  nn as CAD_EAGLE,
  lt as CAD_EAGLE_LEGACY,
  qt as CAD_EAGLE_OSHPARK,
  Yt as CAD_EAGLE_PCBNG,
  un as CAD_GEDA_PCB,
  ht as CAD_KICAD,
  Zt as CAD_ORCAD,
  ud as CATCHALL,
  to as CCW_ARC,
  $r as CIRCLE,
  wd as CLEAR,
  ir as COMMA,
  rl as COMMENT,
  ol as COORDINATE_FORMAT,
  vt as COORD_CHAR,
  eo as CW_ARC,
  yu as DARK,
  sl as DONE,
  Ei as DRILL,
  Ld as DRILL_HEADER,
  pu as DRILL_UNITS,
  ta as DRILL_ZERO_INCLUSION,
  En as D_CODE,
  zy as DefaultLaminar,
  lu as EQUALS,
  hd as ERROR,
  gu as GERBER,
  ea as GERBER_FORMAT,
  hu as GERBER_LOAD_POLARITY,
  Ur as GERBER_MACRO_VARIABLE,
  du as GERBER_STEP_REPEAT,
  uu as GERBER_TOOL_DEF,
  cu as GERBER_TOOL_MACRO,
  Ws as GERBER_UNITS,
  zn as GRAPHIC,
  Qe as G_CODE,
  gf as IMAGE,
  so as IMAGE_PATH,
  cl as IMAGE_REGION,
  Fr as IMAGE_SHAPE,
  Qs as IN,
  gd as INCREMENTAL,
  Li as INTERPOLATE_MODE,
  Kr as LAYERED_SHAPE,
  Pr as LEADING,
  il as LINE,
  ia as LOAD_POLARITY,
  yd as MACRO_CENTER_LINE,
  _d as MACRO_CIRCLE,
  Ud as MACRO_COMMENT,
  Md as MACRO_LOWER_LEFT_LINE_DEPRECATED,
  Td as MACRO_MOIRE_DEPRECATED,
  Sd as MACRO_OUTLINE,
  Ed as MACRO_POLYGON,
  Cu as MACRO_PRIMITIVE,
  vu as MACRO_SHAPE,
  bd as MACRO_THERMAL,
  Ru as MACRO_VARIABLE,
  xd as MACRO_VECTOR_LINE,
  vd as MACRO_VECTOR_LINE_DEPRECATED,
  el as MM,
  Si as MOVE,
  Ad as MULTI,
  ni as M_CODE,
  xn as NEWLINE,
  yt as NUMBER,
  Hy as NewRenderByElement,
  Ry as NewRenderByThreeInterface,
  na as OBROUND,
  xi as OPERATOR,
  sr as OUTLINE,
  Ct as PERCENT,
  kn as PLOT_CIRCLE,
  _t as PLOT_LINE,
  Vt as PLOT_POLYGON,
  Jn as PLOT_RECTANGLE,
  _u as POLYGON,
  wu as QUADRANT_MODE,
  tl as RECTANGLE,
  ra as REGION_MODE,
  Pd as ROOT,
  wy as Render,
  ji as SEGMENT,
  fu as SEMICOLON,
  jn as SHAPE,
  Ol as SIDE_ALL,
  ss as SIDE_BOTTOM,
  Qh as SIDE_INNER,
  rs as SIDE_TOP,
  xu as SINGLE,
  nl as SLOT,
  Dd as STEP_REPEAT,
  jr as TOOL_CHANGE,
  Or as TOOL_DEFINITION,
  Au as TOOL_MACRO,
  Nr as TRAILING,
  Mn as TWO_PI,
  go as TYPE_COPPER,
  Jh as TYPE_DRAWING,
  jh as TYPE_DRILL,
  Kh as TYPE_OUTLINE,
  Ul as TYPE_SILKSCREEN,
  Il as TYPE_SOLDERMASK,
  Nl as TYPE_SOLDERPASTE,
  Cr as T_CODE,
  Id as UNIMPLEMENTED,
  io as UNITS,
  cd as WHITESPACE,
  ld as WORD,
  ky as assemblyPCBToThreeJS,
  Fy as collectDrillStats,
  pd as createLexer,
  mf as createParser,
  By as defaultColor,
  ti as extrudeSettings,
  Py as getAllLayers,
  Cy as identifyLayers,
  Dy as parse,
  Uy as plot,
  ll as positionsEqual,
  Oy as renderFragment,
  th as renderGraphic,
  My as renderImagePath,
  Sy as renderImageRegion,
  Ay as renderImageShape,
  by as renderImageShapePolygon,
  Ny as renderSVG,
  Gy as renderThree,
  up as sizeToViewBox,
  Ly as validate
};
