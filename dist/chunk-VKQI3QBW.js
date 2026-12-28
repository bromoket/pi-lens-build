import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  BoundedFifoMap,
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

// node_modules/minimatch/dist/esm/index.min.js
var e = (e2, r2, i2) => {
  let a2 = e2 instanceof RegExp ? t(e2, i2) : e2, o2 = r2 instanceof RegExp ? t(r2, i2) : r2, s2 = a2 !== null && o2 != null && n(a2, o2, i2);
  return s2 && { start: s2[0], end: s2[1], pre: i2.slice(0, s2[0]), body: i2.slice(s2[0] + a2.length, s2[1]), post: i2.slice(s2[1] + o2.length) };
};
var t = (e2, t2) => {
  let n2 = t2.match(e2);
  return n2 ? n2[0] : null;
};
var n = (e2, t2, n2) => {
  let r2, i2, a2, o2, s2, c2 = n2.indexOf(e2), l2 = n2.indexOf(t2, c2 + 1), u2 = c2;
  if (c2 >= 0 && l2 > 0) {
    if (e2 === t2) return [c2, l2];
    for (r2 = [], a2 = n2.length; u2 >= 0 && !s2; ) {
      if (u2 === c2) r2.push(u2), c2 = n2.indexOf(e2, u2 + 1);
      else if (r2.length === 1) {
        let e3 = r2.pop();
        e3 !== void 0 && (s2 = [e3, l2]);
      } else (i2 = r2.pop()) !== void 0 && i2 < a2 && (a2 = i2, o2 = l2), l2 = n2.indexOf(t2, u2 + 1);
      u2 = c2 < l2 && c2 >= 0 ? c2 : l2;
    }
    r2.length && o2 !== void 0 && (s2 = [a2, o2]);
  }
  return s2;
};
var r = `\0SLASH` + Math.random() + `\0`;
var i = `\0OPEN` + Math.random() + `\0`;
var a = `\0CLOSE` + Math.random() + `\0`;
var o = `\0COMMA` + Math.random() + `\0`;
var s = `\0PERIOD` + Math.random() + `\0`;
var c = new RegExp(r, `g`);
var l = new RegExp(i, `g`);
var u = new RegExp(a, `g`);
var d = new RegExp(o, `g`);
var f = new RegExp(s, `g`);
var p = /\\\\/g;
var m = /\\{/g;
var h = /\\}/g;
var g = /\\,/g;
var _ = /\\\./g;
function v(e2) {
  return isNaN(e2) ? e2.charCodeAt(0) : parseInt(e2, 10);
}
function y(e2) {
  return e2.replace(c, `\\`).replace(l, `{`).replace(u, `}`).replace(d, `,`).replace(f, `.`);
}
function ee(e2, t2) {
  for (let n2 = 0; n2 < t2.length; n2++) e2.push(t2[n2]);
}
function te(t2) {
  let n2 = [], r2 = ``;
  for (; ; ) {
    let i2 = e(`{`, `}`, t2);
    if (!i2) {
      let e2 = t2.split(`,`);
      return e2[0] = r2 + e2[0], ee(n2, e2), n2;
    }
    let { pre: a2, body: o2, post: s2 } = i2, c2 = a2.split(`,`);
    if (c2[0] = r2 + c2[0], c2[c2.length - 1] += `{` + o2 + `}`, !s2.length) return ee(n2, c2), n2;
    r2 = c2.pop(), ee(n2, c2), t2 = s2;
  }
}
function ne(e2, t2 = {}) {
  if (!e2) return [];
  let { max: n2 = 1e5, maxLength: c2 = 4e6, maxDepth: l2 = 1e3, maxRewrites: u2 = 1e3 } = t2;
  return e2.slice(0, 2) === `{}` && (e2 = `\\{\\}` + e2.slice(2)), x(e2.replace(p, r).replace(m, i).replace(h, a).replace(g, o).replace(_, s), n2, c2, l2, 0, u2, true).map(y);
}
function re(e2) {
  return `{` + e2 + `}`;
}
function ie(e2) {
  return /^-?0\d/.test(e2);
}
function ae(e2, t2) {
  return e2 <= t2;
}
function oe(e2, t2) {
  return e2 >= t2;
}
function b(e2, t2, n2, r2, i2, a2) {
  let o2 = [], s2 = 0;
  for (let c2 = 0; c2 < e2.length; c2++) for (let l2 = 0; l2 < n2.length; l2++) {
    if (o2.length >= r2) return o2;
    let u2 = e2[c2] + t2 + n2[l2];
    if (!a2 || u2) {
      if (s2 + u2.length > i2) return o2;
      o2.push(u2), s2 += u2.length;
    }
  }
  return o2;
}
function se(e2, t2, n2, r2) {
  let i2 = e2.split(/\.\./), a2 = [];
  if (i2[0] === void 0 || i2[1] === void 0) return a2;
  let o2 = v(i2[0]), s2 = v(i2[1]), c2 = Math.max(i2[0].length, i2[1].length), l2 = i2.length === 3 && i2[2] !== void 0 ? Math.max(Math.abs(v(i2[2])), 1) : 1, u2 = ae;
  s2 < o2 && (l2 *= -1, u2 = oe);
  let d2 = i2.some(ie), f2 = 0;
  for (let e3 = o2; u2(e3, s2) && a2.length < n2; e3 += l2) {
    let n3;
    if (t2) (n3 = String.fromCharCode(e3)) === `\\` && (n3 = ``);
    else if (n3 = String(e3), d2) {
      let t3 = c2 - n3.length;
      if (t3 > 0) {
        let r3 = Array(t3 + 1).join(`0`);
        n3 = e3 < 0 ? `-` + r3 + n3.slice(1) : r3 + n3;
      }
    }
    if (f2 + n3.length > r2) break;
    a2.push(n3), f2 += n3.length;
  }
  return a2;
}
function x(t2, n2, r2, i2, o2, s2, c2) {
  if (o2 > i2) return [t2];
  let l2 = [``], u2 = 0, d2 = false, f2 = true;
  for (; ; ) {
    let p2 = e(`{`, `}`, t2);
    if (!p2) return b(l2, t2, [``], n2, r2, d2);
    let m2 = p2.pre;
    if (/\$$/.test(m2)) {
      if (l2 = b(l2, m2 + `{` + p2.body + `}`, [``], n2, r2, d2 && !p2.post.length), f2 = false, !p2.post.length) break;
      t2 = p2.post;
      continue;
    }
    let h2 = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(p2.body), g2 = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(p2.body), _2 = h2 || g2, v2 = p2.body.indexOf(`,`) >= 0, y2;
    if (!_2 && !v2) {
      if (u2 < s2 && p2.post.match(/,(?!,).*\}/)) {
        u2++, t2 = p2.pre + `{` + p2.body + a + p2.post, c2 = true;
        continue;
      }
      return b(l2, m2 + `{` + p2.body + `}` + p2.post, [``], n2, r2, d2);
    }
    if (f2 &&= (d2 = c2 && !_2, false), _2) y2 = se(p2.body, g2, n2, r2);
    else {
      let e2 = te(p2.body);
      if (e2.length === 1 && e2[0] !== void 0 && (e2 = x(e2[0], n2, r2, i2, o2 + 1, s2, false).map(re), e2.length === 1)) {
        if (l2 = b(l2, m2 + e2[0], [``], n2, r2, d2 && !p2.post.length), !p2.post.length) break;
        t2 = p2.post;
        continue;
      }
      let a2 = d2 && !p2.post.length && !m2;
      for (let e3 = 0; a2 && e3 < l2.length; e3++) l2[e3] && (a2 = false);
      y2 = [];
      let c3 = 0;
      e: for (let t3 = 0; t3 < e2.length; t3++) {
        let l3 = x(e2[t3], n2, r2, i2, o2 + 1, s2, false);
        for (let e3 = 0; e3 < l3.length; e3++) {
          let t4 = l3[e3];
          if (!a2 || t4) {
            if (y2.length >= n2 || c3 + t4.length > r2) break e;
            y2.push(t4), c3 += t4.length;
          }
        }
      }
    }
    if (l2 = b(l2, m2, y2, n2, r2, d2 && !p2.post.length), !p2.post.length) break;
    t2 = p2.post;
  }
  return l2;
}
var S = (e2, t2) => e2 === t2 ? { t: `lit`, ch: String(e2) } : { t: `class`, re: RegExp(`^[${e2}-${t2}]$`) };
var ce = (e2, t2) => t2.map((t3) => [S(e2, e2), ...t3]);
var C = (e2, t2) => {
  let n2 = 0;
  for (; n2 < e2.length && e2[n2] === t2[n2]; ) n2++;
  if (n2) {
    let r3 = Array.from(e2.slice(0, n2), (e3) => S(+e3, +e3));
    return C(e2.slice(n2), t2.slice(n2)).map((e3) => [...r3, ...e3]);
  }
  if (!e2) return [[]];
  let r2 = +e2[0], i2 = +t2[0], a2 = e2.slice(1), o2 = t2.slice(1), s2 = `0`.repeat(a2.length), c2 = `9`.repeat(a2.length), l2 = [];
  a2 !== s2 && l2.push(...ce(r2++, C(a2, c2)));
  let u2 = o2 === c2 ? [] : ce(i2--, C(s2, o2));
  return r2 <= i2 && l2.push([S(r2, i2), ...Array.from(a2, () => S(0, 9))]), l2.push(...u2), l2;
};
var le = (e2, t2, n2) => {
  if (n2) return C(String(e2).padStart(n2, `0`), String(t2).padStart(n2, `0`));
  let r2 = [];
  for (let n3 = String(e2).length; n3 <= String(t2).length; n3++) {
    let i2 = Math.max(e2, n3 === 1 ? 0 : 10 ** (n3 - 1)), a2 = Math.min(t2, 10 ** n3 - 1);
    r2.push(...C(String(i2), String(a2)));
  }
  return r2;
};
var ue = (e2, t2) => {
  let n2 = Number(e2), r2 = Number(t2);
  if (!Number.isSafeInteger(n2) || !Number.isSafeInteger(r2)) return;
  n2 > r2 && ([n2, r2] = [r2, n2]);
  let i2 = /^-?0\d/.test(e2) || /^-?0\d/.test(t2) ? Math.max(e2.length, t2.length) : 0, a2 = [];
  if (n2 < 0) {
    let e3 = le(Math.max(-r2, 1), -n2, i2 && i2 - 1);
    a2.push(...e3.map((e4) => [{ t: `lit`, ch: `-` }, ...e4]));
  }
  return r2 >= 0 && a2.push(...le(Math.max(n2, 0), r2, i2)), a2;
};
var de = { "[:alnum:]": [`\\p{L}\\p{Nl}\\p{Nd}`], "[:alpha:]": [`\\p{L}\\p{Nl}`], "[:ascii:]": [`\\x00-\\x7f`], "[:blank:]": [`\\p{Zs}\\t`], "[:cntrl:]": [`\\p{Cc}`], "[:digit:]": [`\\p{Nd}`], "[:graph:]": [`\\p{Z}\\p{C}`, true], "[:lower:]": [`\\p{Ll}`], "[:print:]": [`\\p{C}`, true], "[:punct:]": [`\\p{P}\\p{S}`], "[:space:]": [`\\p{Z}\\t\\r\\n\\v\\f`], "[:upper:]": [`\\p{Lu}`], "[:word:]": [`\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}`], "[:xdigit:]": [`A-Fa-f0-9`] };
var w = (e2) => e2.replace(/[[\]\\^-]/g, `\\$&`);
var T = /$./;
var et = (e2, t2, n2 = false, r2) => {
  let i2 = (e3) => {
    let t3 = r2 ? e3.normalize(r2) : e3;
    return [...t3].length === 1 ? t3 : e3;
  }, a2 = t2;
  if (e2.charAt(a2) !== `[`) throw Error(`not in a brace expression`);
  let o2 = [], s2 = [], c2 = a2 + 1, l2 = false, u2 = false, d2 = false, f2 = a2, p2 = ``;
  e: for (; c2 < e2.length; ) {
    let t3 = String.fromCodePoint(e2.codePointAt(c2));
    if ((t3 === `!` || t3 === `^`) && c2 === a2 + 1) {
      d2 = true, c2++;
      continue;
    }
    if (t3 === `]` && l2 && !u2) {
      f2 = c2 + 1;
      break;
    }
    if (l2 = true, t3 === `\\` && !u2) {
      u2 = true, c2++;
      continue;
    }
    if (t3 === `[` && !u2) {
      for (let [t4, [n4, r3]] of Object.entries(de)) if (e2.startsWith(t4, c2)) {
        if (p2) return [T, e2.length - a2];
        c2 += t4.length, r3 ? s2.push(n4) : o2.push(n4);
        continue e;
      }
    }
    u2 = false;
    let n3 = i2(t3);
    p2 ? (n3.codePointAt(0) > p2.codePointAt(0) ? o2.push(w(p2) + `-` + w(n3)) : n3 === p2 && o2.push(w(n3)), p2 = ``, c2 += t3.length) : e2.startsWith(`-]`, c2 + t3.length) ? (o2.push(w(n3 + `-`)), c2 += t3.length + 1) : e2.startsWith(`-`, c2 + t3.length) ? (p2 = n3, c2 += t3.length + 1) : (o2.push(w(n3)), c2 += t3.length);
  }
  if (f2 < c2) return [T, 0];
  if (!o2.length && !s2.length) return [T, e2.length - a2];
  let m2 = `[` + (d2 ? `^` : ``) + o2.join(``) + `]`, h2 = `[` + (d2 ? `` : `^`) + s2.join(``) + `]`, g2 = `^` + (o2.length && s2.length ? `(` + m2 + `|` + h2 + `)` : o2.length ? m2 : h2);
  return [new RegExp(g2, n2 ? `iu` : `u`), f2 - a2];
};
var E = { t: `match`, id: 0 };
var D = (e2) => ({ t: `lit`, ch: e2 });
var tt = (e2) => e2.replace(/[\\^$.*+?()[\]{}|/]/g, `\\$&`);
var nt = (e2) => RegExp(`^${tt(e2)}$`, `iu`);
var O = /* @__PURE__ */ new Map();
var rt = (e2) => {
  let t2 = O.get(e2);
  return t2 || (t2 = nt(e2), O.size >= 1e3 && O.clear(), O.set(e2, t2)), t2;
};
var k = (e2, t2) => {
  if (t2 === e2.ch) return true;
  if (!e2.re) return false;
  let n2 = t2.charCodeAt(0);
  if (n2 >= 128) return e2.re.test(t2);
  let r2 = e2.ascii ??= /* @__PURE__ */ new Uint8Array(128);
  return r2[n2] ||= e2.re.test(t2) ? 1 : 2, r2[n2] === 1;
};
var it = (e2, t2, n2, r2, i2) => {
  let a2 = [];
  for (let o2 = 0; o2 < e2.length; ) {
    let s2 = String.fromCodePoint(e2.codePointAt(o2));
    if (i2) {
      let t3 = s2 === `\\` && e2.startsWith(i2, o2 + 1) ? 1 : 0;
      if (t3 || s2 === i2) {
        let n3 = o2 + t3 + i2.length, r3 = e2.indexOf(i2, n3), s3 = /^(-?\d+)\.\.(-?\d+)$/.exec(e2.slice(n3, r3)), c2 = r3 !== -1 && s3 && ue(s3[1], s3[2]);
        if (c2) {
          a2.push({ t: `ext`, type: `@`, alts: c2 }), o2 = r3 + i2.length;
          continue;
        }
      }
    }
    if (s2 === `\\`) {
      let t3 = e2.codePointAt(o2 + 1), n3 = t3 === void 0 ? s2 : String.fromCodePoint(t3);
      a2.push(D(n3)), o2 += 1 + n3.length;
    } else {
      if (s2 === `[`) {
        let [n3, i3] = et(e2, o2, t2, r2);
        if (i3) {
          a2.push({ t: `class`, re: n3 }), o2 += i3;
          continue;
        }
      }
      !n2 && `!?+*@`.includes(s2) && e2[o2 + 1] === `(` ? (a2.push({ t: `open`, type: s2 }), o2 += 2) : (a2.push(!n2 && s2 === `|` ? { t: `bar` } : !n2 && s2 === `)` ? { t: `close` } : s2 === `*` ? { t: `star` } : s2 === `?` ? { t: `any` } : D(s2)), o2 += s2.length);
    }
  }
  return a2;
};
var at = (e2) => {
  let t2 = /* @__PURE__ */ new Map(), n2 = [];
  return e2.forEach((e3, r2) => {
    e3.t === `open` ? n2.push(r2) : e3.t === `close` && n2.length && t2.set(n2.pop(), r2);
  }), t2;
};
var ot = (e2, t2, n2, r2, i2) => {
  let a2 = [], o2 = [a2];
  for (let s2 = n2; s2 < r2; s2++) {
    let n3 = e2[s2], r3 = t2.get(s2);
    if (n3.t === `open` && r3 !== void 0) {
      let i3 = ot(e2, t2, s2 + 1, r3, false);
      a2.push({ t: `ext`, type: n3.type, alts: i3 }), s2 = r3;
    } else n3.t === `bar` && !i2 ? o2.push(a2 = []) : n3.t === `open` ? a2.push(D(n3.type), D(`(`)) : n3.t === `bar` ? a2.push(D(`|`)) : n3.t === `close` ? a2.push(D(`)`)) : a2.push(n3);
  }
  return o2;
};
var st = (e2, t2) => {
  let n2 = [], r2 = ``, i2 = () => {
    for (let e3 of r2.normalize(t2)) n2.push(D(e3));
    r2 = ``;
  };
  for (let a2 of e2) a2.t === `lit` ? r2 += a2.ch : (i2(), n2.push(a2.t === `ext` ? { ...a2, alts: a2.alts.map((e3) => st(e3, t2)) } : a2));
  return i2(), n2;
};
var ct = (e2, t2) => {
  let n2 = 1, r2 = (e3) => ({ t: `split`, id: n2++, out: e3 }), i2 = (e3, t3) => e3.reduceRight((e4, t4) => a2(t4, e4), t3), a2 = (e3, a3) => {
    switch (e3.t) {
      case `lit`:
        let r3 = t2 ? rt(e3.ch) : void 0;
        return { t: `lit`, id: n2++, ch: e3.ch, re: r3, next: a3 };
      case `any`:
      case `star`:
        return { t: e3.t, id: n2++, next: a3 };
      case `class`:
        return { t: `class`, id: n2++, re: e3.re, next: a3 };
    }
    let o2 = (t3) => e3.alts.map((e4) => i2(e4, t3));
    switch (e3.type) {
      case `@`:
        return r2(o2(a3));
      case `?`:
        return r2([a3, ...o2(a3)]);
      case `!`:
        return { t: `neg`, id: n2++, sub: r2(o2(E)), next: a3 };
    }
    let s2 = r2([]), c2 = r2(o2(s2));
    return s2.out.push(a3, c2), e3.type === `*` ? s2 : c2;
  };
  return [i2(e2, E), n2];
};
var lt = (e2) => {
  let t2 = [], n2 = /* @__PURE__ */ new Set(), r2 = (e3) => e3.t === `match` ? `match` : String(e3.id), i2 = (e3, a2) => {
    if (e3.t === `match` || n2.has(e3)) return;
    n2.add(e3);
    let o2 = (n3) => t2.push(`${a2}${e3.id}: ${n3}`);
    switch (e3.t) {
      case `split`:
        o2(`split -> ${e3.out.map(r2).join(`, `)}`);
        for (let t3 of e3.out) i2(t3, a2);
        return;
      case `neg`:
        return o2(`!(${r2(e3.sub)}) -> ${r2(e3.next)}`), i2(e3.sub, a2 + `  `), i2(e3.next, a2);
      case `lit`:
        o2(`${JSON.stringify(e3.ch)} -> ${r2(e3.next)}`);
        break;
      case `class`:
        o2(`${e3.re} -> ${r2(e3.next)}`);
        break;
      default:
        o2(`${e3.t === `any` ? `?` : `*`} -> ${r2(e3.next)}`);
    }
    i2(e3.next, a2);
  };
  return i2(e2, ``), [`start -> ${r2(e2)}`, ...t2].join(`
`);
};
var ut = class {
  gen;
  threads = [];
  match = false;
  runs = [];
  ids = [];
  constructor(e2) {
    this.gen = e2;
  }
  get dead() {
    return !this.threads.length && !this.match && !this.runs.length;
  }
};
var dt = 0;
var en = 0;
var A = (e2 = 1) => {
  if ((dt += e2) > en) throw RangeError(`pattern is too complex to match`);
};
var tn = (e2, t2) => (A(), e2.ids.length !== t2.ids.length || e2.runs.length !== t2.runs.length || e2.ids.some((e3, n2) => e3 !== t2.ids[n2]) ? false : e2.runs.every((e3) => t2.runs.some((t3) => t3.neg === e3.neg && tn(t3.state, e3.state))));
var nn = (e2) => ({ has: new Float64Array(e2), seen: new Float64Array(e2), gen: 0 });
var j = class {
  dots;
  dotStart;
  #e;
  constructor(e2, t2, n2) {
    this.dots = e2, this.dotStart = t2, this.#e = n2;
  }
  state() {
    return new ut(++this.#e.gen);
  }
  done(e2) {
    return A(e2.threads.length + 1), e2.ids = e2.threads.map((e3) => e3.id).sort((e3, t2) => e3 - t2), e2.match && e2.ids.unshift(E.id), e2;
  }
  #t(e2, t2) {
    let { seen: n2 } = this.#e;
    return n2[t2.id] !== e2.gen && (n2[t2.id] = e2.gen, true);
  }
  #n(e2, t2) {
    let { has: n2 } = this.#e;
    return n2[t2.id] !== e2.gen && (n2[t2.id] = e2.gen, e2.threads.push(t2), true);
  }
  restricted(e2, t2) {
    return t2 && (this.dots || this.dotStart && e2 === 0);
  }
  add(e2, t2, n2, r2) {
    switch (A(), t2.t) {
      case `split`:
        if (!this.#t(e2, t2)) return;
        for (let i3 of t2.out) this.add(e2, i3, n2, r2);
        return;
      case `neg`:
        if (!this.#t(e2, t2)) return;
        let i2 = this.state();
        return this.add(i2, t2.sub, n2, false), this.done(i2), this.addRun(e2, { t: `run`, neg: t2, state: i2 }, n2, r2);
      case `star`:
        if (this.restricted(n2, r2)) return;
        this.#n(e2, t2) && this.add(e2, t2.next, n2, r2);
        return;
      case `match`:
        e2.match = true;
        return;
      default:
        this.#n(e2, t2);
    }
  }
  addRun(e2, t2, n2, r2) {
    for (let n3 of e2.runs) if (n3.neg === t2.neg && tn(n3.state, t2.state)) return;
    e2.runs.push(t2), t2.state.match || this.add(e2, t2.neg.next, n2, r2);
  }
  step(e2, t2, n2, r2) {
    let i2 = this.state();
    for (let a2 of e2.threads) switch (a2.t) {
      case `lit`:
        k(a2, t2) && this.add(i2, a2.next, n2 + 1, r2);
        break;
      case `any`:
        this.restricted(n2, r2) || this.add(i2, a2.next, n2 + 1, r2);
        break;
      case `class`:
        !this.restricted(n2, r2) && a2.re.test(t2) && this.add(i2, a2.next, n2 + 1, r2);
        break;
      case `star`:
        this.restricted(n2, r2) || this.add(i2, a2, n2 + 1, r2);
    }
    if (!this.restricted(n2, r2)) for (let a2 of e2.runs) {
      if (a2.state.dead) {
        this.addRun(i2, a2, n2 + 1, r2);
        continue;
      }
      let e3 = this.step(a2.state, t2, n2, false);
      this.addRun(i2, { t: `run`, neg: a2.neg, state: e3 }, n2 + 1, r2);
    }
    return this.done(i2);
  }
};
var rn = (e2) => {
  A(e2.ids.length + 1);
  let t2 = e2.ids.join();
  return e2.runs.length ? `${t2}|${e2.runs.map((e3) => `${e3.neg.id}(${rn(e3.state)})`).sort().join(`|`)}` : t2;
};
var an = class {
  #e;
  #t = /* @__PURE__ */ new Map();
  #n = 0;
  #r;
  #i;
  #a;
  #o;
  constructor(e2, t2) {
    this.#e = e2, this.#a = new j(false, false, t2), this.#o = new j(false, true, t2);
  }
  #s(e2) {
    return { state: e2, match: e2.match, dead: e2.dead, next: /* @__PURE__ */ new Map() };
  }
  #c(e2) {
    let t2 = rn(e2), n2 = this.#t.get(t2);
    if (n2) return n2;
    this.#n > 262144 && this.#l();
    let r2 = this.#s(e2);
    return this.#t.set(t2, r2), this.#n += t2.length + 1, r2;
  }
  #l() {
    this.#t.clear(), this.#n = 0, this.#r = void 0, this.#i = void 0;
  }
  start(e2) {
    if (e2) {
      if (this.#i) return this.#i;
      let e3 = this.#o.state();
      return this.#o.add(e3, this.#e, 0, true), this.#i = this.#s(this.#o.done(e3));
    }
    if (this.#r) return this.#r;
    let t2 = this.#a.state();
    return this.#a.add(t2, this.#e, 0, true), this.#r = this.#c(this.#a.done(t2));
  }
  next(e2, t2) {
    let n2 = t2.charCodeAt(0), r2 = n2 < 128 ? void 0 : e2.next.get(t2);
    if (r2) return r2;
    let i2 = e2 === this.#i ? this.#c(this.#o.step(e2.state, t2, 0, true)) : this.#c(this.#a.step(e2.state, t2, 1, true));
    return n2 < 128 ? (e2.ascii || (e2.ascii = Array(128), this.#n += 128), e2.ascii[n2] = i2) : e2.next.set(t2, i2), this.#n++, i2;
  }
};
var on = (e2) => {
  let t2 = [];
  for (let n2 = e2; n2.t !== `match`; n2 = n2.next) {
    if (n2.t === `split` || n2.t === `neg`) return;
    t2.push(n2);
  }
  return t2;
};
var sn = (e2, t2, n2, r2) => {
  let i2 = e2.length - 1;
  for (; i2 >= 0 && e2[i2].t !== `star`; ) i2--;
  let a2 = 0, o2 = n2, s2 = -1, c2 = 0;
  for (; o2 < r2; ) {
    let n3 = e2[a2];
    if (n3?.t === `star`) {
      if (a2 === i2) {
        let t3 = r2 - (e2.length - ++a2);
        if (t3 < o2) return false;
        o2 = t3, s2 = -1;
        continue;
      }
      s2 = a2++, c2 = o2;
      continue;
    }
    let l2 = t2[o2];
    if (n3 && (n3.t === `any` || n3.t === `lit` && k(n3, l2) || n3.t === `class` && n3.re.test(l2))) a2++, o2++;
    else {
      if (s2 === -1) return false;
      a2 = s2 + 1, o2 = ++c2;
    }
  }
  for (; e2[a2]?.t === `star`; ) a2++;
  return a2 === e2.length;
};
var cn = (e2) => {
  let t2 = 0, n2 = 0;
  for (let r2 of e2) {
    let [e3, i2] = ln(r2);
    t2 += e3, n2 += i2;
  }
  return [t2, n2];
};
var ln = (e2) => {
  if (e2.t === `star`) return [0, 1 / 0];
  if (e2.t !== `ext`) return [1, 1];
  if (e2.type === `!`) return [0, 1 / 0];
  let t2 = e2.alts.map(cn), n2 = Math.min(...t2.map((e3) => e3[0])), r2 = Math.max(...t2.map((e3) => e3[1])), i2 = r2 === 0 ? 0 : 1 / 0;
  return e2.type === `@` ? [n2, r2] : e2.type === `?` ? [0, r2] : e2.type === `*` ? [0, i2] : [n2, i2];
};
var un = (e2, t2, n2) => {
  for (let r2 = 0; r2 < e2.length; r2++) if (!k(e2[r2], t2[n2 + r2])) return false;
  return true;
};
var dn = /[/\ud800-\udfff]/;
var er = /[\ud800-\udfff]/;
var M = (e2) => er.test(e2) ? [...e2] : e2;
var tr = (e2) => {
  if (e2.includes(`/`)) throw Error(`can only match a single path portion, got: ` + e2);
};
var nr = class {
  pattern;
  options;
  #e;
  #t;
  #n;
  #r;
  #i;
  #a = false;
  #o;
  #s;
  #c = false;
  #l = 0;
  #u = 1 / 0;
  #d = [];
  #f = [];
  #p;
  #m;
  #h = false;
  #g;
  #_;
  constructor(e2, t2 = {}) {
    if (e2.includes(`/`)) throw Error(`can only match a single path portion, got pattern: ` + e2);
    this.pattern = e2, this.options = t2;
    let { nocase: n2 = false, noext: r2 = false, normalize: i2 } = t2;
    this.#_ = i2 === true ? `NFC` : i2 || void 0;
    let a2 = /^[?*+@]\(\)$/.test(e2), o2 = it(e2, n2, r2 || a2, this.#_, t2.rangeMark), [s2] = ot(o2, at(o2), 0, o2.length, true);
    this.#_ && (s2 = st(s2, this.#_));
    let [c2, l2] = ct(s2, n2);
    if (this.#e = c2, this.#t = l2, s2.every((e3) => e3.t === `lit`)) this.#i = s2.map((e3) => e3.ch).join(``), this.#a = n2;
    else {
      let e3 = (e4) => e4.t === `lit` ? n2 ? { ch: e4.ch, re: rt(e4.ch) } : { ch: e4.ch } : void 0;
      for (let t4 of s2) {
        let n3 = e3(t4);
        if (!n3) break;
        this.#d.push(n3);
      }
      for (let t4 = s2.length - 1; t4 >= 0; t4--) {
        let n3 = e3(s2[t4]);
        if (!n3) break;
        this.#f.unshift(n3);
      }
      this.#h = !!(this.#d.length || this.#f.length), n2 || (this.#p = this.#d.map((e4) => e4.ch).join(``), this.#m = this.#f.map((e4) => e4.ch).join(``)), this.#s = on(this.#e)?.slice(this.#d.length, -this.#f.length || void 0), this.#c = !!this.#s?.every((e4) => e4.t === `star` || e4.t === `any`);
      let [t3, r3] = cn(s2);
      this.#l = t3, this.#u = r3;
    }
  }
  test(e2) {
    return this.#_ ? (tr(e2), this.#v(e2.normalize(this.#_))) : dn.test(e2) ? (tr(e2), this.#v(e2, [...e2])) : this.#v(e2, e2);
  }
  testUnchecked(e2) {
    return this.#v(this.#_ ? e2.normalize(this.#_) : e2);
  }
  #v(e2, t2) {
    if (this.#i !== void 0) return this.#a ? (this.#o ??= nt(this.#i)).test(e2) : e2 === this.#i;
    let n2 = this.#l, r2 = this.#u;
    if (t2 === void 0) {
      let i3 = e2.length, a3 = i3 + 1 >> 1;
      if (i3 < n2 || a3 > r2) return false;
      (a3 < n2 || i3 > r2) && (t2 = M(e2));
    }
    if (t2 !== void 0 && (t2.length < n2 || t2.length > r2)) return false;
    let i2 = this.#d.length;
    if (this.#h) {
      if (this.#p !== void 0 && this.#m !== void 0) {
        if (!e2.startsWith(this.#p) || !e2.endsWith(this.#m)) return false;
      } else {
        t2 ??= M(e2);
        let n3 = t2.length - this.#f.length;
        if (!un(this.#d, t2, 0) || !un(this.#f, t2, n3)) return false;
      }
    }
    let a2 = !this.options.dot && e2.startsWith(`.`);
    if (this.#s) {
      if (e2 === `.` || e2 === `..` || a2 && !i2) return false;
      if (this.#c) return true;
      t2 ??= M(e2);
      let n3 = t2.length - this.#f.length;
      return sn(this.#s, t2, i2, n3);
    }
    if (t2 ??= M(e2), dt = 0, en = Math.min(16 * (t2.length + 1) * this.#t, 4194304), e2 === `.` || e2 === `..`) {
      this.#n ??= nn(this.#t);
      let e3 = this.#r ??= new j(true, false, this.#n), n3 = e3.state();
      e3.add(n3, this.#e, 0, true);
      let r3 = e3.done(n3);
      for (let n4 = 0; n4 < t2.length; n4++) r3 = e3.step(r3, t2[n4], n4, true);
      return r3.match;
    }
    this.#n ??= nn(this.#t);
    let o2 = this.#g ??= new an(this.#e, this.#n), s2 = o2.start(a2), c2 = t2 === e2;
    for (let n3 = 0; n3 < t2.length; n3++) {
      if (s2.dead) return false;
      let r3 = c2 ? e2.charCodeAt(n3) : t2[n3].charCodeAt(0);
      s2 = s2.ascii?.[r3] ?? o2.next(s2, t2[n3]);
    }
    return s2.match;
  }
  toString() {
    return lt(this.#e);
  }
};
var N = (e2) => {
  if (typeof e2 != `string`) throw TypeError(`invalid pattern`);
  if (e2.length > 65536) throw TypeError(`pattern is too long`);
};
var rr = (e2, { windowsPathsNoEscape: t2 = false, magicalBraces: n2 = false } = {}) => {
  let r2 = n2 ? t2 ? e2.replace(/[?*()[\]{}]/g, `[$&]`) : e2.replace(/[?*()[\]\\{}]/g, `\\$&`) : t2 ? e2.replace(/[?*()[\]]/g, `[$&]`) : e2.replace(/[?*()[\]\\]/g, `\\$&`), i2 = r2.charAt(0);
  return i2 === `#` ? (t2 ? `[#]` : `\\#`) + r2.slice(1) : i2 === `!` ? (t2 ? `@(!)` : `\\!`) + r2.slice(1) : r2;
};
var P = (e2, { windowsPathsNoEscape: t2 = false, magicalBraces: n2 = true } = {}) => t2 && e2.startsWith(`@(!)`) ? `!` + P(e2.slice(4), { windowsPathsNoEscape: t2, magicalBraces: n2 }) : n2 ? t2 ? e2.replace(/\[([^/\\])\]/g, `$1`) : e2.replace(/\\.|\[([^/\\])\]/g, (e3, t3) => t3 ?? e3).replace(/\\([^/])/g, `$1`) : t2 ? e2.replace(/\[([^/\\{}])\]/g, `$1`) : e2.replace(/\\.|\[([^/\\{}])\]/g, (e3, t3) => t3 ?? e3).replace(/\\([^/{}])/g, `$1`);
var F = 1e5;
var I = (e2) => Number.isFinite(e2) ? e2 : void 0;
var L = `allowWindowsEscape`;
var R = (e2, t2, n2) => (N(t2), !n2?.nocomment && t2.charAt(0) === `#` ? false : dr(t2, n2).match(e2));
var z = /* @__PURE__ */ new Map();
var ir = /* @__PURE__ */ new Map();
var B = 0;
var V = 0;
var H = 4096;
var ar = (e2) => {
  let t2 = 0;
  for (let n3 of e2.globSet) if ((t2 += n3.length + 1) > H) return t2;
  let n2 = 0;
  for (let t3 of e2.globParts) {
    for (let e3 of t3) n2 += e3.length + 1;
    if (n2 > H) return n2;
  }
  return e2.pattern.length + Math.max(t2, n2);
};
var or = (e2) => e2 === void 0 ? 0 : e2 ? 2 : 1;
var sr = new Map(Object.keys({ nobrace: 0, nocomment: 0, nonegate: 0, noglobstar: 0, noext: 0, nonull: 0, partial: 0, dot: 0, nocase: 0, nocaseMagicOnly: 0, magicalBraces: 0, matchBase: 0, flipNegate: 0, preserveMultipleSlashes: 0, windowsNoMagicRoot: 0 }).map((e2, t2) => [e2, 24 * 3 ** t2]));
var U = (e2) => JSON.stringify(lr(e2), (e3, t2) => typeof t2 == `string` ? `s` + t2 : typeof t2 == `number` && !Number.isFinite(t2) ? `n` + t2 : t2);
var cr = (e2) => {
  let t2 = 0, n2 = false;
  for (let r2 in e2) {
    let i2 = e2[r2];
    switch (r2) {
      case `windowsPathsNoEscape`:
        i2 && (n2 = true);
        break;
      case L:
        i2 === false && (n2 = true);
        break;
      case `platform`: {
        let n3 = i2 || W;
        if (n3 === W) break;
        if (n3 === `darwin`) t2 += 3;
        else if (n3 === `win32`) t2 += 6;
        else if (n3 === `linux`) t2 += 9;
        else return U(e2);
        break;
      }
      case `optimizationLevel`:
        if (i2 === void 0) break;
        t2 += i2 >= 2 ? 1 : i2 >= 1 ? 0 : 2;
        break;
      case `braceExpandMax`:
        if ((I(i2) ?? F) !== F) return U(e2);
        break;
      case `maxGlobstarRecursion`:
        if ((I(i2) ?? 200) !== 200) return U(e2);
        break;
      case `normalize`:
        if (i2 !== void 0) return U(e2);
        break;
      default:
        t2 += (sr.get(r2) ?? 0) * or(i2);
    }
  }
  return n2 ? t2 + 12 : t2;
};
var lr = (e2) => {
  let t2 = /* @__PURE__ */ Object.create(null);
  for (let n2 in e2) t2[n2] = e2[n2];
  return t2;
};
var ur = {};
var dr = (e2, t2) => {
  t2 ||= ur;
  let n2 = cr(t2), r2 = z.get(n2)?.get(e2);
  if (r2) return r2;
  r2 = ir.get(n2)?.get(e2) ?? new $(e2, lr(t2));
  let i2 = ar(r2);
  if (i2 > H) return r2;
  (B >= 256 || V + i2 > 32768) && (ir = z, z = /* @__PURE__ */ new Map(), B = 0, V = 0);
  let a2 = z.get(n2);
  return a2 || z.set(n2, a2 = /* @__PURE__ */ new Map()), a2.set(e2, r2), B++, V += i2, r2;
};
var W = typeof process == `object` && process ? process.env?.__MINIMATCH_TESTING_PLATFORM__ || process.platform : `posix`;
var ei = { win32: { sep: `\\` }, posix: { sep: `/` } };
var ti = W === `win32` ? ei.win32.sep : ei.posix.sep;
R.sep = ti;
var G = /* @__PURE__ */ Symbol(`globstar **`);
R.GLOBSTAR = G;
var ni = (e2, t2) => {
  let n2;
  return (r2) => (n2 ??= dr(e2, t2)).match(r2);
};
R.filter = ni;
var K = (e2, t2 = {}) => Object.assign({}, e2, t2);
var ri = (e2) => {
  if (!e2 || typeof e2 != `object` || !Object.keys(e2).length) return R;
  let t2 = R;
  return Object.assign((n2, r2, i2 = {}) => t2(n2, r2, K(e2, i2)), { Minimatch: class extends t2.Minimatch {
    constructor(t3, n2 = {}) {
      super(t3, K(e2, n2));
    }
    static defaults(n2) {
      return t2.defaults(K(e2, n2)).Minimatch;
    }
  }, unescape: (n2, r2 = {}) => t2.unescape(n2, K(e2, r2)), escape: (n2, r2 = {}) => t2.escape(n2, K(e2, r2)), filter: (n2, r2 = {}) => t2.filter(n2, K(e2, r2)), defaults: (n2) => t2.defaults(K(e2, n2)), braceExpand: (n2, r2 = {}) => t2.braceExpand(n2, K(e2, r2)), match: (n2, r2, i2 = {}) => t2.match(n2, r2, K(e2, i2)), sep: t2.sep, GLOBSTAR: G });
};
R.defaults = ri;
var q = (e2, t2 = {}) => {
  if (N(e2), t2.nobrace || !/\{(?:(?!\{).)*\}/.test(e2)) return [e2];
  let n2 = e2.replace(/\\\\/g, `\\\\\\\\`);
  return (t2.windowsPathsNoEscape || t2[L] === false) && (n2 = n2.replace(/\[([{}])\]/g, `[\\$1]`)), ne(n2, { max: I(t2.braceExpandMax) });
};
R.braceExpand = q;
var ii = /(?<![\\$])\{(-?\d+)\.\.(-?\d+)\}/g;
var ai = (e2, t2) => {
  let n2 = [];
  for (let r2 = 0; r2 < e2.length; r2++) {
    let i2 = e2.charAt(r2);
    if (i2 === `\\`) r2++;
    else if (i2 === t2) {
      if (n2.some((e3) => e3 !== `@` && e3 !== `?`)) return true;
    } else e2.charAt(r2 + 1) === `(` && `!?+*@`.includes(i2) ? (n2.push(i2), r2++) : i2 === `)` && n2.pop();
  }
  return false;
};
var oi = (e2, t2, n2 = {}) => {
  let r2 = new $(t2, n2);
  return e2 = e2.filter((e3) => r2.match(e3)), r2.options.nonull && !e2.length && e2.push(t2), e2;
};
R.match = oi;
var si = /[?*]|[+@!]\(.*?\)|\[|\]/;
var ci = (e2, t2) => {
  let n2 = t2 + 1;
  (e2.charAt(n2) === `!` || e2.charAt(n2) === `^`) && n2++;
  let r2 = false;
  for (; n2 < e2.length; n2++) {
    let t3 = e2.charAt(n2);
    if (t3 === `]` && r2) return n2;
    r2 = true, t3 === `\\` && n2++;
  }
  return -1;
};
var li = (e2, t2) => {
  if (!t2 && (e2 === `+()` || e2 === `@()`)) return e2;
  let n2 = ``;
  for (let r2 = 0; r2 < e2.length; r2++) {
    let i2 = e2.charAt(r2);
    if (i2 === `\\`) n2 += e2.charAt(++r2) || i2;
    else if (i2 === `*` || i2 === `?`) return;
    else if (i2 === `[`) {
      let t3 = ci(e2, r2);
      if (t3 === -1) {
        n2 += i2;
        continue;
      }
      let a2 = e2.slice(r2 + 1, t3);
      if (a2.startsWith(`\\`) && (a2 = a2.slice(1)), [...a2].length !== 1 || `!^`.includes(e2.charAt(r2 + 1))) return;
      n2 += a2, r2 = t3;
    } else if (!t2 && `+@!`.includes(i2) && e2.charAt(r2 + 1) === `(` && e2.includes(`)`, r2 + 2)) return;
    else n2 += i2;
  }
  return n2;
};
var ui = (e2) => {
  let t2 = 0;
  for (let n2 = 0; n2 < e2.length - 1; n2++) {
    let r2 = e2.charAt(n2);
    r2 === `\\` ? n2++ : `+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(` && (t2++, n2++);
  }
  return t2;
};
var di = (e2) => {
  if (ui(e2) > 256) throw TypeError(`pattern has too many extglobs`);
};
var ea = (e2) => {
  if (/^[?*+@]\(\)$/.test(e2) || e2.includes(`[:`)) return false;
  let t2 = 0;
  for (let n2 = 0; n2 < e2.length; n2++) {
    let r2 = e2.charAt(n2);
    if (r2 === `\\`) {
      if (++n2 === e2.length) return false;
    } else if (r2 === `[`) {
      let t3 = ci(e2, n2);
      if (t3 === -1) return false;
      n2 = t3;
    } else if (`+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(`) t2++, n2++;
    else if (r2 === `)`) {
      if (!t2--) return false;
    } else if (r2 === `|` && !t2) return false;
  }
  return !t2;
};
var ta;
var na;
var J = (e2, t2) => typeof e2 == `string` ? t2 === e2 : t2 !== `` && e2.testUnchecked(t2);
var ra = (e2, t2, n2, r2, i2) => J(e2, t2) ? n2 : r2 !== void 0 && J(e2, r2) ? i2 : -1;
var ia = (e2) => e2 === `.` || e2 === `..`;
var aa = (e2) => typeof e2 == `string` && /^[a-z]:$/i.test(e2);
var Y = (e2) => typeof e2 == `string` && /^unc$/i.test(e2);
var oa = (e2) => {
  if (e2[0] !== `` || e2[1] !== ``) return -1;
  let t2 = e2[2] === `?` ? Y(e2[3]) ? 4 : -1 : 2, n2 = e2[t2], r2 = e2[t2 + 1];
  return t2 !== -1 && n2 !== void 0 && n2 !== `` && n2 !== G && r2 !== void 0 && r2 !== `` && r2 !== G ? t2 : -1;
};
var X = (e2, t2) => !ia(e2) && (t2 || !e2.startsWith(`.`));
var Z = (e2, t2, n2, r2, i2) => {
  for (let a2 = t2; a2 < n2; ) {
    if (e2.charCodeAt(a2) === 46) {
      if (!r2) return true;
      let t4 = e2.charCodeAt(a2 + 1) === 46 ? a2 + 2 : a2 + 1;
      if (t4 >= n2 || Q(e2.charCodeAt(t4), i2)) return true;
    }
    let t3 = sa(e2, a2, i2);
    if (t3 === -1) return false;
    for (a2 = t3 + 1; a2 < n2 && Q(e2.charCodeAt(a2), i2); ) a2++;
  }
  return false;
};
var Q = (e2, t2) => t2 === `/` ? e2 === 47 : t2 === `\\` ? e2 === 92 : e2 === 47 || e2 === 92;
var sa = (e2, t2, n2) => {
  if (n2 !== `both`) return e2.indexOf(n2, t2);
  let r2 = e2.indexOf(`/`, t2), i2 = e2.indexOf(`\\`, t2);
  return r2 === -1 ? i2 : i2 === -1 ? r2 : Math.min(r2, i2);
};
var ca = (e2, t2, n2) => n2 === `both` ? Math.max(e2.lastIndexOf(`/`, t2), e2.lastIndexOf(`\\`, t2)) : e2.lastIndexOf(n2, t2);
var la = {};
var $ = class {
  options;
  set;
  pattern;
  windowsPathsNoEscape;
  nonegate;
  negate;
  comment;
  empty;
  preserveMultipleSlashes;
  partial;
  globSet;
  globParts;
  nocase;
  isWindows;
  platform;
  windowsNoMagicRoot;
  maxGlobstarRecursion;
  #e;
  #t;
  #n;
  #r;
  #i = [];
  #a = [];
  #o = [];
  #s = /* @__PURE__ */ new Map();
  #c = false;
  #l;
  #u = /* @__PURE__ */ new WeakMap();
  constructor(e2, t2 = {}) {
    N(e2), t2 ||= {}, this.options = t2, this.maxGlobstarRecursion = I(t2.maxGlobstarRecursion) ?? 200, this.pattern = e2, this.platform = t2.platform || W, this.isWindows = this.platform === `win32`, this.windowsPathsNoEscape = !!t2.windowsPathsNoEscape || t2[L] === false, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, `/`)), this.preserveMultipleSlashes = !!t2.preserveMultipleSlashes, this.negate = false, this.nonegate = !!t2.nonegate, this.comment = false, this.empty = false, this.partial = !!t2.partial, this.nocase = !!this.options.nocase, this.windowsNoMagicRoot = t2.windowsNoMagicRoot === void 0 ? !!(this.isWindows && this.nocase) : t2.windowsNoMagicRoot, this.globSet = [], this.globParts = [], this.set = [], this.#e = !this.preserveMultipleSlashes, this.#n = (t2.optimizationLevel ?? 1) >= 2;
    let n2 = t2.normalize;
    this.#r = n2 === true ? `NFC` : n2 || void 0, this.make();
    let r2 = this.set.map((e3) => this.#f(e3));
    this.#o = this.set.map((e3, t3) => this.#e && e3.length - 1 > r2[t3]), this.#i = this.set.map((e3, t3) => {
      let n3 = this.#o[t3] ? e3.length - 1 : e3.length, i2 = e3.slice(r2[t3] + 1, n3).filter((e4) => typeof e4 == `string` && !!e4);
      return [...new Set(i2)];
    }), this.#t = this.#i.some((e3) => e3.length), this.#a = this.set.map((e3, n3) => {
      let [i2, a2, o2] = e3;
      if (this.#o[n3] && e3.length === 2 && i2 === G && a2 !== G) return `tail`;
      if (this.#o[n3] && t2.matchBase && e3.length === 1 && i2 !== G && i2 !== ``) return `base`;
      if (this.#e && r2[n3] === -1) {
        if (e3.length === 3 && i2 === G && o2 === G && a2 !== G && a2 !== `` && this.maxGlobstarRecursion > 0) return `mid`;
        if (e3.length === 2 && a2 === G && i2 !== G && i2 !== ``) return `head`;
      }
    });
  }
  #d(e2) {
    return this.#r ? e2.normalize(this.#r) : e2;
  }
  #f(e2) {
    if (!this.isWindows) return -1;
    if (aa(e2[0])) return 0;
    if (e2[0] === `` && e2[1] === `` && e2[2] === `?` && aa(e2[3])) return 3;
    let t2 = oa(e2);
    return t2 === -1 ? -1 : t2 + 1;
  }
  hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) return true;
    for (let e2 of this.set) for (let t2 of e2) if (typeof t2 != `string`) return true;
    return false;
  }
  make() {
    let e2 = this.pattern, t2 = this.options;
    if (!t2.nocomment && e2.charAt(0) === `#`) {
      this.comment = true;
      return;
    }
    if (!e2) {
      this.empty = true;
      return;
    }
    this.parseNegate(), this.globSet = [...new Set(this.#T())];
    let n2 = this.globSet.map((e3) => this.#E(e3));
    this.globParts = this.preprocess(n2), this.#c = true;
    let r2 = this.globParts.map((e3, t3, n3) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        let t4 = e3[2] === `?` && Y(e3[3]) ? 6 : 4, n4 = e3[0] === `` && e3[1] === `` && (e3[2] === `?` || !si.test(e3[2])) && e3.slice(3, t4).every((e4) => !si.test(e4)), r3 = /^[a-z]:/i.test(e3[0]);
        if (n4) return [...e3.slice(0, t4).map((e4) => this.#d(e4)), ...e3.slice(t4).map((e4) => this.parse(e4))];
        if (r3) return [this.#d(e3[0]), ...e3.slice(1).map((e4) => this.parse(e4))];
      }
      return e3.map((e4) => this.parse(e4));
    });
    if (this.set = r2.filter((e3) => e3.indexOf(false) === -1), this.isWindows) for (let e3 = 0; e3 < this.set.length; e3++) {
      let t3 = this.set[e3];
      t3[0] === `` && t3[1] === `` && this.globParts[e3][2] === `?` && (aa(t3[3]) || Y(this.globParts[e3][3])) && (Y(this.globParts[e3][3]) && (t3[3] = `UNC`), t3[2] = `?`);
    }
    t2.noext || this.mergeRows(), this.#c = false, this.set.forEach((e3, t3) => {
      for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === la && (e3[n3] = this.parse(this.globParts[t3][n3]));
    });
  }
  mergeRows() {
    let e2 = true;
    for (; e2; ) {
      if (e2 = false, this.set.length < 2) return;
      let t2 = this.#p(), n2 = Math.max(0, ...this.set.map((e3) => e3.length));
      for (let r2 = 0; r2 < n2; r2++) {
        let n3 = /* @__PURE__ */ new Map(), i2 = this.set.length + 1;
        this.set.forEach((e3, a3) => {
          if (!(e3[r2] instanceof nr || e3[r2] === la) || !ea(this.globParts[a3][r2])) return;
          let { pre: o2, suf: s2 } = t2[a3], c2 = o2[r2] * i2 + s2[r2 + 1], l2 = n3.get(c2);
          l2 ? l2.push(a3) : n3.set(c2, [a3]);
        });
        let a2 = /* @__PURE__ */ new Set();
        for (let e3 of n3.values()) {
          if (e3.length < 2) continue;
          let [t3, ...n4] = e3, i3 = `@(${e3.map((e4) => this.globParts[e4][r2]).join(`|`)})`;
          if (!(ui(i3) > 256)) {
            this.globParts[t3][r2] = i3, this.set[t3][r2] = this.parse(i3);
            for (let e4 of n4) a2.add(e4);
          }
        }
        if (a2.size) {
          if (e2 = true, this.set = this.set.filter((e3, t3) => !a2.has(t3)), this.globParts = this.globParts.filter((e3, t3) => !a2.has(t3)), this.set.length < 2) return;
          t2 = this.#p();
        }
      }
    }
  }
  #p() {
    let e2 = /* @__PURE__ */ new Map(), t2 = this.globParts.map((t3) => t3.map((t4) => {
      let n3 = e2.get(t4);
      return n3 === void 0 && e2.set(t4, n3 = e2.size), n3;
    })), n2 = e2.size, r2 = Math.max(0, ...t2.map((e3) => e3.length)), i2 = t2.map((e3) => ({ pre: [0], suf: Array(e3.length + 1).fill(0) }));
    for (let e3 = 0; e3 < r2; e3++) {
      let r3 = /* @__PURE__ */ new Map();
      t2.forEach((t3, a2) => {
        if (e3 >= t3.length) return;
        let { pre: o2 } = i2[a2], s2 = o2[e3] * n2 + t3[e3], c2 = r3.get(s2);
        c2 === void 0 && r3.set(s2, c2 = r3.size + 1), o2.push(c2);
      });
    }
    for (let e3 = r2 - 1; e3 >= 0; e3--) {
      let r3 = /* @__PURE__ */ new Map();
      t2.forEach((t3, a2) => {
        if (e3 >= t3.length) return;
        let { suf: o2 } = i2[a2], s2 = o2[e3 + 1] * n2 + t3[e3], c2 = r3.get(s2);
        c2 === void 0 && r3.set(s2, c2 = r3.size + 1), o2[e3] = c2;
      });
    }
    return i2;
  }
  preprocess(e2) {
    if (this.options.noglobstar) for (let t3 of e2) for (let e3 = 0; e3 < t3.length; e3++) t3[e3] === `**` && (t3[e3] = `*`);
    let { optimizationLevel: t2 = 1 } = this.options;
    return t2 >= 2 ? (e2 = this.firstPhasePreProcess(e2), e2 = this.secondPhasePreProcess(e2)) : e2 = t2 >= 1 ? this.levelOneOptimize(e2) : this.adjascentGlobstarOptimize(e2), e2;
  }
  adjascentGlobstarOptimize(e2) {
    return e2.map((e3) => {
      let t2 = -1;
      for (; (t2 = e3.indexOf(`**`, t2 + 1)) !== -1; ) {
        let n2 = t2;
        for (; e3[n2 + 1] === `**`; ) n2++;
        n2 !== t2 && e3.splice(t2, n2 - t2);
      }
      return e3;
    });
  }
  levelOneOptimize(e2) {
    return e2.map((e3) => {
      let t2 = this.#f(e3) + 1;
      return (e3 = e3.reduce((e4, n2) => {
        let r2 = e4[e4.length - 1];
        return n2 === `**` && r2 === `**` ? e4 : n2 === `..` && e4.length > t2 && r2 && r2 !== `..` && r2 !== `.` && r2 !== `**` ? (e4.pop(), e4) : (e4.push(n2), e4);
      }, [])).length === 0 ? [``] : e3;
    });
  }
  #m(e2) {
    let t2 = !this.isWindows || !e2.includes(`\\`) ? `/` : e2.includes(`/`) ? `both` : `\\`, n2 = this.#e ? 0 : -1, r2 = ``, i2 = 0, a2, o2 = 0, s2 = !!this.options.dot;
    e: for (let c2 = 0; c2 < this.set.length; c2++) {
      let l2 = this.set[c2], u2 = l2[l2.length - 1], d2 = n2 !== -1 && this.#o[c2] && u2 !== G;
      if (d2 && n2 === 0) {
        let s3 = ca(e2, e2.length, t2);
        if (i2 = s3 + 1, (r2 = e2.slice(i2)) === `` && s3 >= 0) {
          let n3 = s3;
          for (; n3 > 0 && Q(e2.charCodeAt(n3 - 1), t2); ) n3--;
          o2 = n3 === 0 ? 0 : ca(e2, n3 - 1, t2) + 1, a2 = e2.slice(o2, n3);
        }
        let c3 = this.#n && (ia(r2) || r2 === `` && a2 !== void 0 && ia(a2));
        n2 = c3 ? -1 : 1, d2 = !c3;
      }
      let f2 = -1;
      if (d2 && typeof u2 == `string` && (f2 = ra(u2, r2, i2, a2, o2)) === -1) continue;
      if (this.#t) {
        for (let t3 of this.#i[c2]) if (!e2.includes(t3)) continue e;
      }
      if (d2 && typeof u2 == `object` && (f2 = ra(u2, r2, i2, a2, o2)) === -1) continue;
      let p2 = this.#a[c2];
      if (p2 === `base` && d2) return `yes`;
      if (p2 === `tail` && d2) {
        if (this.#n && Z(e2, 0, f2, true, t2)) return `maybe`;
        if (!Z(e2, 0, f2, s2, t2)) return `yes`;
      } else if (p2 === `mid` || p2 === `head`) {
        let n3 = this.#g(e2, l2, p2 === `head`, s2, t2);
        if (n3 !== `no`) return n3;
      } else return `maybe`;
    }
    return `no`;
  }
  #h(e2, t2, n2) {
    let r2 = !!this.options.dot, i2 = e2.length;
    if (n2 === `head`) {
      if (i2 < 2 || !J(t2[0], e2[0])) return false;
      for (let t3 = 1; t3 < i2; t3++) if (!X(e2[t3], r2)) return false;
      return true;
    }
    let a2 = t2[1];
    if (n2 === `tail`) {
      let t3 = i2 - 1;
      if (!J(a2, e2[t3]) && (e2[t3] !== `` || i2 === 1 || !J(a2, e2[--t3]))) return false;
      for (let n3 = 0; n3 < t3; n3++) if (!X(e2[n3], r2)) return false;
      return true;
    }
    for (let t3 = 0; t3 < i2; t3++) {
      if (J(a2, e2[t3]) && t3 + 1 < i2) {
        let n3 = t3 + 1;
        for (; n3 < i2 && X(e2[n3], r2); ) n3++;
        if (n3 === i2) return true;
      }
      if (!X(e2[t3], r2)) return false;
    }
    return false;
  }
  #g(e2, t2, n2, r2, i2) {
    if (this.#n && Z(e2, 0, e2.length, true, i2)) return `maybe`;
    let a2 = t2[+!n2], o2 = 0;
    for (let t3 = sa(e2, o2, i2); t3 !== -1; t3 = sa(e2, o2, i2)) {
      let s2 = t3 + 1;
      for (; s2 < e2.length && Q(e2.charCodeAt(s2), i2); ) s2++;
      if ((typeof a2 == `string` ? t3 - o2 === a2.length && e2.startsWith(a2, o2) : t3 > o2 && a2.testUnchecked(e2.slice(o2, t3))) && !Z(e2, s2, e2.length, r2, i2)) return `yes`;
      if (n2 || Z(e2, o2, s2, r2, i2)) return `no`;
      o2 = s2;
    }
    return `no`;
  }
  #_(e2) {
    let t2 = ta;
    return t2?.f === e2 && t2.isWindows === this.isWindows && t2.preserveMultipleSlashes === this.preserveMultipleSlashes && t2.normalize === this.#r ? t2 : void 0;
  }
  #v(e2) {
    let { isWindows: t2, preserveMultipleSlashes: n2 } = this, r2 = this.#E(t2 ? e2.split(`\\`).join(`/`) : e2), i2 = this.#r;
    return i2 && (r2 = r2.map((e3) => e3.normalize(i2))), ta = { f: e2, isWindows: t2, preserveMultipleSlashes: n2, normalize: i2, parts: r2 };
  }
  #y(e2) {
    let t2 = [...e2], n2 = false;
    do {
      if (n2 = false, !this.preserveMultipleSlashes) {
        for (let e4 = 1; e4 < t2.length - 1; e4++) {
          let r3 = t2[e4];
          e4 === 1 && r3 === `` && t2[0] === `` || r3 !== `.` && r3 !== `` || (n2 = true, t2.splice(e4, 1), e4--);
        }
        t2[0] === `.` && t2.length === 2 && (t2[1] === `.` || t2[1] === ``) && (n2 = true, t2.pop());
      }
      let e3 = this.#f(t2) + 1, r2 = e3;
      for (; (r2 = t2.indexOf(`..`, r2 + 1)) !== -1; ) {
        let i2 = t2[r2 - 1];
        i2 && i2 !== `.` && i2 !== `..` && i2 !== `**` && (n2 = true, t2.splice(r2 - 1, 2), r2 = Math.max(r2 - 2, e3));
      }
    } while (n2);
    return t2.length === 0 ? [``] : t2;
  }
  firstPhasePreProcess(e2) {
    let t2 = I(this.options.braceExpandMax) ?? F, n2 = 0, r2 = false;
    do {
      r2 = false;
      for (let i2 of e2) {
        let a2 = -1;
        for (; (a2 = i2.indexOf(`**`, a2 + 1)) !== -1; ) {
          let o3 = a2;
          for (; i2[o3 + 1] === `**`; ) o3++;
          o3 > a2 && i2.splice(a2 + 1, o3 - a2);
          let s3 = i2[a2 + 1], c2 = i2[a2 + 2], l2 = i2[a2 + 3];
          if (s3 !== `..` || !c2 || c2 === `.` || c2 === `..` || !l2 || l2 === `.` || l2 === `..`) continue;
          let u2 = i2.length - 1;
          if (e2.length >= t2 || n2 + u2 > 1e6) throw RangeError(`optimizationLevel 2: too many patterns from '**/..'`);
          r2 = true, i2.splice(a2, 1);
          let d2 = i2.slice(0);
          d2[a2] = `**`, n2 += u2, e2.push(d2), a2--;
        }
        if (!this.preserveMultipleSlashes) {
          for (let e3 = 1; e3 < i2.length - 1; e3++) {
            let t3 = i2[e3];
            e3 === 1 && t3 === `` && i2[0] === `` || t3 !== `.` && t3 !== `` || (r2 = true, i2.splice(e3, 1), e3--);
          }
          i2[0] === `.` && i2.length === 2 && (i2[1] === `.` || i2[1] === ``) && (r2 = true, i2.pop());
        }
        let o2 = this.#f(i2) + 1, s2 = o2;
        for (; (s2 = i2.indexOf(`..`, s2 + 1)) !== -1; ) {
          let e3 = i2[s2 - 1];
          if (e3 && e3 !== `.` && e3 !== `..` && e3 !== `**`) {
            r2 = true;
            let e4 = s2 === 1 && i2[s2 + 1] === `**` ? [`.`] : [];
            i2.splice(s2 - 1, 2, ...e4), i2.length === 0 && i2.push(``), s2 = Math.max(s2 - 2, o2);
          }
        }
      }
    } while (r2);
    return e2;
  }
  secondPhasePreProcess(e2) {
    let t2 = /* @__PURE__ */ new Set(), n2 = e2.filter((e3) => {
      let n3 = e3.join(`/`);
      return !t2.has(n3) && (t2.add(n3), true);
    }), r2 = /* @__PURE__ */ new Map();
    for (let e3 of n2) {
      let t3 = [];
      for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === `*` && t3.push(n3);
      t3.length && r2.set(t3.join(`,`), t3);
    }
    if (!r2.size || n2.length * r2.size > 1e5) return n2;
    let { dot: i2 } = this.options;
    return n2.filter((e3) => {
      for (let n3 of r2.values()) {
        if (n3[n3.length - 1] >= e3.length) continue;
        let r3 = [...e3], a2 = true, o2 = false;
        for (let t3 of n3) {
          let n4 = e3[t3];
          if (n4 !== `*`) {
            if (!n4 || n4 === `**` || !i2 && n4.startsWith(`.`)) {
              a2 = false;
              break;
            }
            r3[t3] = `*`, o2 = true;
          }
        }
        if (a2 && o2 && t2.has(r3.join(`/`))) return false;
      }
      return true;
    });
  }
  parseNegate() {
    if (this.nonegate) return;
    let e2 = this.pattern, t2 = false, n2 = 0;
    for (let r2 = 0; r2 < e2.length && e2.charAt(r2) === `!`; r2++) t2 = !t2, n2++;
    n2 && (this.pattern = e2.slice(n2)), this.negate = t2;
  }
  #b(e2, t2, n2, r2) {
    let i2 = 0, a2 = 0, o2 = this.isWindows ? oa(t2) : -1, s2 = o2 === -1 ? -1 : oa(n2);
    if (s2 !== -1) {
      let e3 = n2[s2], r3 = n2[s2 + 1];
      typeof e3 != `string` || typeof r3 != `string` ? (i2 = o2, a2 = s2) : t2[o2].toLowerCase() === e3.toLowerCase() && t2[o2 + 1].toLowerCase() === r3.toLowerCase() && (i2 = o2 + 2, a2 = s2 + 2);
    } else if (this.isWindows) {
      let t3 = typeof e2[0] == `string` && /^[a-z]:$/i.test(e2[0]), r3 = !t3 && e2[0] === `` && e2[1] === `` && e2[2] === `?` && /^[a-z]:$/i.test(e2[3]), o3 = typeof n2[0] == `string` && /^[a-z]:$/i.test(n2[0]), s3 = !o3 && n2[0] === `` && n2[1] === `` && n2[2] === `?` && typeof n2[3] == `string` && /^[a-z]:$/i.test(n2[3]), c2 = r3 ? 3 : t3 ? 0 : void 0, l2 = s3 ? 3 : o3 ? 0 : void 0;
      if (typeof c2 == `number` && typeof l2 == `number`) {
        let [t4, r4] = [e2[c2], n2[l2]];
        t4.toLowerCase() === r4.toLowerCase() && (a2 = l2 + 1, i2 = c2 + 1);
      }
    }
    return e2 = t2, n2.includes(G) ? this.#x(e2, n2, r2, i2, a2) : this.#w(e2, n2, r2, i2, a2);
  }
  #x(e2, t2, n2, r2, i2) {
    let { head: a2, body: o2, tail: s2, segments: c2 } = this.#S(t2, n2, i2);
    if (a2.length) {
      let t3 = r2 + a2.length;
      if (!this.#w(e2, a2, n2, r2, 0, t3)) return false;
      r2 += a2.length, i2 += a2.length;
    }
    let l2 = 0;
    if (s2.length) {
      if (s2.length + r2 > e2.length) return false;
      let t3 = e2.length - s2.length;
      if (this.#w(e2, s2, n2, t3, 0)) l2 = s2.length;
      else {
        if (e2[e2.length - 1] !== `` || r2 + s2.length === e2.length || (t3--, !this.#w(e2, s2, n2, t3, 0))) return false;
        l2 = s2.length + 1;
      }
    }
    if (!o2.length) {
      let t3 = !!l2;
      for (let n3 = r2; n3 < e2.length - l2; n3++) {
        let r3 = String(e2[n3]);
        if (t3 = true, r3 === `.` || r3 === `..` || !this.options.dot && r3.startsWith(`.`)) return false;
      }
      return n2 || t3;
    }
    return !!this.#C(e2, c2, e2.length - l2, r2, 0, n2, 0, !!l2, Array(c2.length).fill(-1));
  }
  #S(e2, t2, n2) {
    let r2 = this.#u.get(e2);
    r2 || (r2 = [], this.#u.set(e2, r2));
    let i2 = n2 * 2 + +!!t2, a2 = r2[i2];
    if (a2) return a2;
    let o2 = e2.indexOf(G, n2), s2 = e2.lastIndexOf(G), c2 = e2.slice(n2, o2), l2 = e2.slice(o2 + 1, t2 ? void 0 : s2), u2 = t2 ? [] : e2.slice(s2 + 1), d2 = [[[], 0]], f2 = d2[0], p2 = 0, m2 = [0];
    for (let e3 of l2) e3 === G ? (m2.push(p2), f2 = [[], 0], d2.push(f2)) : (f2[0].push(e3), p2++);
    d2.forEach((e3, t3) => {
      e3[1] = p2 - m2[t3];
    });
    let h2 = { head: c2, body: l2, tail: u2, segments: d2 };
    return r2[i2] = h2, h2;
  }
  #C(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
    let l2 = t2[i2];
    if (!l2) {
      if (a2) return r2 >= n2 || r2 === n2 - 1 && e2[r2] === ``;
      for (let t3 = r2; t3 < n2; t3++) {
        s2 = true;
        let n3 = e2[t3];
        if (n3 === `.` || n3 === `..` || !this.options.dot && n3.startsWith(`.`)) return false;
      }
      return s2;
    }
    let [u2, d2] = l2, f2 = a2 ? n2 : n2 - d2;
    for (; r2 <= f2; ) {
      if (r2 <= c2[i2]) return false;
      if (c2[i2] = r2, this.#w(e2, u2, a2, r2, 0, r2 + u2.length) && o2 < this.maxGlobstarRecursion) {
        let l4 = this.#C(e2, t2, n2, r2 + u2.length, i2 + 1, a2, o2 + 1, s2, c2);
        if (l4 !== false) return l4;
      }
      if (r2 === f2) break;
      let l3 = e2[r2];
      if (l3 === `.` || l3 === `..` || !this.options.dot && l3.startsWith(`.`)) return false;
      r2++;
    }
    return a2 || null;
  }
  #w(e2, t2, n2, r2, i2, a2 = e2.length) {
    let o2, s2, c2, l2;
    for (o2 = r2, s2 = i2, l2 = Math.min(a2, e2.length), c2 = t2.length; o2 < l2 && s2 < c2; o2++, s2++) {
      let n3 = t2[s2], r3 = e2[o2];
      if (n3 === false || n3 === G || !J(n3, r3)) return false;
    }
    if (o2 === l2 && s2 === c2) return true;
    if (o2 === l2) return n2;
    if (s2 === c2) return o2 === l2 - 1 && e2[o2] === ``;
    throw Error(`wtf?`);
  }
  braceExpand() {
    return q(this.pattern, this.options);
  }
  #T() {
    let { pattern: e2 } = this;
    if (this.options.nobrace) return this.braceExpand();
    let t2 = 57344;
    for (; e2.includes(String.fromCharCode(t2)); ) if (++t2 > 63743) return this.braceExpand();
    let n2 = String.fromCharCode(t2), r2 = false, i2 = e2.replace(ii, (e3, t3, i3) => {
      let a3 = Number(t3), o2 = Number(i3);
      return !Number.isSafeInteger(a3) || !Number.isSafeInteger(o2) || Math.abs(a3 - o2) + 1 < 100 ? e3 : (r2 = true, `${n2}${t3}..${i3}${n2}`);
    });
    if (!r2) return this.braceExpand();
    let a2 = q(i2, this.options);
    for (let e3 of a2) for (let t3 of e3.split(`/`)) {
      let e4 = t3.indexOf(`[`);
      if (e4 !== -1 && e4 < t3.lastIndexOf(n2) || !this.options.noext && ai(t3, n2)) return this.braceExpand();
    }
    return this.#l = n2, a2;
  }
  parse(e2) {
    N(e2);
    let t2 = this.options;
    if (e2 === `**`) return G;
    if (e2 === ``) return ``;
    let { nocase: n2, nocaseMagicOnly: r2, noext: i2 = false, dot: a2, normalize: o2 } = t2, s2 = this.#l, c2 = s2 && e2.includes(s2) ? void 0 : li(e2, i2);
    if (c2 !== void 0 && (!n2 || r2 || e2.toUpperCase() === e2.toLowerCase())) return this.#d(c2);
    if (this.#c) return la;
    let l2 = this.#s.get(e2);
    return l2 || (i2 || di(e2), l2 = new nr(e2, { nocase: n2, noext: i2, dot: a2, normalize: o2, ...s2 && { rangeMark: s2 } }), this.#s.set(e2, l2)), l2;
  }
  #E(e2) {
    return this.preserveMultipleSlashes ? e2.split(`/`) : this.isWindows && /^\/\/[^/]+/.test(e2) ? [``, ...e2.split(/\/+/)] : e2.split(/\/+/);
  }
  match(e2, t2 = this.partial) {
    if (this.comment) return false;
    if (this.empty) return e2 === ``;
    if (e2 === `/` && t2) return true;
    let n2 = this.options, r2 = this.#_(e2);
    if (!r2) {
      if (!t2 && !this.#r && (this.#e || this.#t) && na !== e2) {
        na = e2;
        let t3 = this.#m(e2);
        if (t3 === `no`) return !n2.flipNegate && this.negate;
        if (t3 === `yes`) return n2.flipNegate ? true : !this.negate;
      }
      r2 = this.#v(e2);
    }
    let i2 = r2.parts, a2 = this.#n ? r2.resolved ??= this.#y(i2) : i2, o2 = this.set, s2 = i2[i2.length - 1];
    if (!s2) for (let e3 = i2.length - 2; !s2 && e3 >= 0; e3--) s2 = i2[e3];
    for (let e3 = 0; e3 < o2.length; e3++) {
      let r3 = o2[e3], c2 = t2 ? void 0 : this.#a[e3];
      if (c2 === `base` ? J(r3[0], s2) : c2 ? this.#h(a2, r3, c2) : n2.matchBase && r3.length === 1 ? this.#b([s2], [s2], r3, t2) : this.#b(i2, a2, r3, t2)) return n2.flipNegate ? true : !this.negate;
    }
    return !n2.flipNegate && this.negate;
  }
  static defaults(e2) {
    return R.defaults(e2).Minimatch;
  }
};
R.Minimatch = $, R.escape = rr, R.unescape = P;

// dist/clients/path-utils.js
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { lstat as lstatAsync, realpath as realpathNativeAsync } from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { win32 } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// dist/scripts/lib/display-path.mjs
function toDisplayPath(filePath) {
  return process.platform === "win32" ? filePath.replace(/\//g, "\\") : filePath;
}

// dist/clients/path-utils.js
function isWindowsPath(filePath) {
  return /^[A-Za-z]:/.test(filePath) || filePath.startsWith("\\");
}
function basenameForShape(filePath) {
  return isWindowsPath(filePath) ? win32.basename(filePath) : path.basename(filePath);
}
function toPosix(filePath) {
  return filePath.replace(/\\/g, "/");
}
function isFullyQualifiedWin32(filePath) {
  return win32.isAbsolute(filePath) && win32.parse(filePath).root.length > 1;
}
function isFullyQualifiedPosix(filePath) {
  return path.posix.isAbsolute(filePath) && !isWindowsPath(filePath);
}
function isFullyQualified(filePath) {
  return process.platform === "win32" ? isFullyQualifiedWin32(filePath) : isFullyQualifiedPosix(filePath);
}
function isAbsoluteFilePath(filePath) {
  const p2 = isWindowsPath(filePath) ? win32 : path;
  return p2.isAbsolute(filePath);
}
function adoptCanonicalCasing(held, canonical) {
  const heldParts = held.split("/");
  const realParts = canonical.split("/");
  let i2 = heldParts.length - 1;
  let j2 = realParts.length - 1;
  let changed = false;
  while (i2 >= 0 && j2 >= 0) {
    const a2 = heldParts[i2];
    const b2 = realParts[j2];
    if (a2 !== b2) {
      if (a2.toLowerCase() !== b2.toLowerCase())
        break;
      heldParts[i2] = b2;
      changed = true;
    }
    i2--;
    j2--;
  }
  return changed ? heldParts.join("/") : held;
}
function normalizeFilePath(filePath) {
  return normalizePathForm(filePath, true);
}
function normalizePathSpelling(filePath) {
  return normalizePathForm(filePath, false);
}
function normalizePathForm(filePath, identity) {
  if (process.platform === "win32") {
    if (filePath === "")
      return "";
    if (!isFullyQualifiedWin32(filePath)) {
      return win32.normalize(filePath).replace(/\\/g, "/");
    }
  }
  const normalized = filePath.replace(/\\/g, "/");
  if (process.platform !== "win32" && !isWindowsPath(normalized)) {
    const sentinel = normalized === "" || normalized.startsWith("//");
    if (identity && !sentinel && normalized.startsWith("/"))
      return posixPathIdentity(normalized);
    const folded = sentinel ? normalized : path.posix.normalize(normalized);
    try {
      const canonical = realpathSync.native(folded);
      if (canonical === folded)
        return folded;
      const adopted = adoptCanonicalCasing(folded, canonical);
      if (adopted === folded)
        return folded;
      return realpathSync.native(adopted) === canonical ? adopted : folded;
    } catch {
      return folded;
    }
  }
  try {
    const canonical = toPosix(realpathSync.native(filePath));
    rememberRealSpelling(canonical);
    return canonical;
  } catch {
    try {
      return resolveNonExisting(filePath);
    } catch {
      const resolved = win32.normalize(win32.resolve(filePath));
      return resolved.replace(/\\/g, "/").toLowerCase();
    }
  }
}
var pathIdentityFallbacks = new BoundedFifoMap(16);
function recordPathIdentityFallback(code, spelled) {
  const existing = pathIdentityFallbacks.get(code);
  if (existing)
    existing.count += 1;
  else
    pathIdentityFallbacks.set(code, { code, count: 1, firstPath: spelled });
}
function getPathIdentityFallbacks() {
  return [...pathIdentityFallbacks.values()].map((row) => ({ ...row }));
}
function resetPathIdentityFallbacks() {
  pathIdentityFallbacks.clear();
}
function* identityCandidates(spelled, p2) {
  let current = spelled;
  const missing = [];
  for (; ; ) {
    yield { candidate: current, missing };
    const parent = p2.dirname(current);
    if (parent === current)
      return;
    missing.push(p2.basename(current));
    current = parent;
  }
}
function recordIdentityRefusal(refusal, candidate) {
  if (isAbsenceRefusal(refusal))
    return;
  recordPathIdentityFallback(refusal?.code ?? "unknown", candidate);
}
function isAbsenceRefusal(refusal) {
  const code = refusal?.code;
  return code === "ENOENT" || code === "ENOTDIR";
}
function foldMissingTail(real, missing, p2) {
  return missing.length === 0 ? real : p2.join(real, ...missing.reverse());
}
function tailHasDotSegment(missing) {
  return missing.some((segment) => segment === "." || segment === "..");
}
function kernelAttempt(spelled, p2) {
  for (const { candidate, missing } of identityCandidates(spelled, p2)) {
    try {
      const real = realpathSync.native(candidate);
      return {
        answer: foldMissingTail(real, missing, p2),
        foldedTail: tailHasDotSegment(missing)
      };
    } catch (refusal) {
      recordIdentityRefusal(refusal, candidate);
    }
  }
  return void 0;
}
function kernelRealPath(spelled, p2) {
  const first = kernelAttempt(spelled, p2);
  if (!first)
    return void 0;
  if (!first.foldedTail)
    return first.answer;
  return kernelAttempt(first.answer, p2)?.answer ?? first.answer;
}
function posixPathIdentity(spelled) {
  return kernelRealPath(spelled, path.posix) ?? path.posix.normalize(spelled);
}
function realpathOrResolve(filePath) {
  return kernelRealPath(filePath, path) ?? path.resolve(filePath);
}
async function realpathOrResolveAsync(filePath) {
  return (await kernelPathIdentityAsync(filePath))?.identity ?? path.resolve(filePath);
}
async function kernelAttemptAsync(spelled) {
  let kernelConfirmed = true;
  for (const { candidate, missing } of identityCandidates(spelled, path)) {
    try {
      const real = await realpathNativeAsync(candidate);
      return {
        answer: foldMissingTail(real, missing, path),
        foldedTail: tailHasDotSegment(missing),
        kernelConfirmed
      };
    } catch (refusal) {
      recordIdentityRefusal(refusal, candidate);
      if (!isAbsenceRefusal(refusal))
        kernelConfirmed = false;
      else if (!await lstatAsync(candidate).then(() => false, (lstatRefusal) => {
        return isAbsenceRefusal(lstatRefusal);
      })) {
        recordPathIdentityFallback("ENOENT-DANGLING", candidate);
        kernelConfirmed = false;
      }
    }
  }
  return void 0;
}
async function kernelPathIdentityAsync(filePath) {
  const first = await kernelAttemptAsync(filePath);
  if (!first)
    return void 0;
  const settled = first.foldedTail ? await kernelAttemptAsync(first.answer) : void 0;
  return {
    identity: settled?.answer ?? first.answer,
    kernelConfirmed: first.kernelConfirmed && (settled?.kernelConfirmed ?? true)
  };
}
function normalizeLoggedPath(value) {
  return isFullyQualifiedWin32(value) || isFullyQualifiedPosix(value) ? normalizeFilePath(value) : value;
}
var realSpellings = new BoundedLruCache(16384);
function rememberRealSpelling(canonical) {
  let current = canonical;
  while (true) {
    const folded = current.toLowerCase();
    if (realSpellings.get(folded) === current)
      return;
    realSpellings.set(folded, current);
    const parent = win32.dirname(current);
    if (parent === current)
      return;
    current = parent;
  }
}
function resolveNonExisting(filePath) {
  const resolved = win32.resolve(filePath);
  let current = resolved;
  const nonExistentParts = [];
  while (true) {
    if (existsSync(current)) {
      const canonical = realpathSync.native(current);
      if (nonExistentParts.length === 0) {
        return canonical.replace(/\\/g, "/");
      }
      return nonExistentParts.reduceRight((base, part) => {
        const missing = toPosix(win32.join(base, part.toLowerCase()));
        const held = realSpellings.get(missing.toLowerCase());
        return held === void 0 ? missing : toPosix(win32.join(base, win32.basename(held)));
      }, toPosix(canonical));
    }
    const parent = win32.dirname(current);
    if (parent === current) {
      throw new Error("No existing parent found");
    }
    nonExistentParts.push(win32.basename(current));
    current = parent;
  }
}
function isWindowsFileUri(url) {
  return url.hostname !== "" && url.hostname !== "localhost" || /^\/[A-Za-z](?::|%3A)(?:\/|$)/i.test(url.pathname);
}
function decodeFileUri(uri) {
  const url = URL.parse(uri);
  if (url === null || url.protocol !== "file:")
    return void 0;
  try {
    return isWindowsFileUri(url) ? fileURLToPath(url, { windows: true }) : fileURLToPath(url);
  } catch {
    return void 0;
  }
}
function uriToPath(uri) {
  return normalizeFilePath(decodeFileUri(uri) ?? uri);
}
function uriToDiskPath(uri) {
  return decodeFileUri(uri) ?? uri;
}
function uriKey(uri) {
  const filePath = decodeFileUri(uri);
  return filePath === void 0 ? uri : normalizeFilePath(filePath);
}
function pathToUri(filePath) {
  return isWindowsPath(filePath) ? pathToFileURL(filePath, { windows: true }).href : pathToFileURL(filePath).href;
}
function normalizeMapKey(filePath) {
  return normalizeFilePath(filePath);
}
function deletedMapKey(filePath) {
  const key = normalizeMapKey(filePath);
  if (process.platform !== "win32")
    return key;
  const name = win32.basename(filePath);
  const onDisk = win32.basename(key);
  return name !== onDisk && name.toLowerCase() === onDisk.toLowerCase() && existsSync(filePath) ? key.slice(0, -onDisk.length) + name : key;
}
function relativeInside(root, file, pathImpl = path) {
  const relative = pathImpl.relative(pathImpl.resolve(root), file);
  return relative !== ".." && !relative.startsWith(`..${pathImpl.sep}`) && !pathImpl.isAbsolute(relative) ? relative.replace(/\\/g, "/") : void 0;
}
function toProjectRelativePath(filePath, projectRoot) {
  return relativeToProjectRoot(filePath, projectRoot, () => normalizeFilePath(projectRoot));
}
function createProjectRelativePathResolver(projectRoot) {
  let canonicalRoot;
  return (filePath) => relativeToProjectRoot(filePath, projectRoot, () => canonicalRoot ??= normalizeFilePath(projectRoot));
}
function relativeToProjectRoot(filePath, projectRoot, canonicalRoot) {
  const p2 = isWindowsPath(filePath) ? win32 : path;
  if (!p2.isAbsolute(filePath))
    return filePath.replace(/\\/g, "/");
  const direct = relativeInside(projectRoot, filePath, p2);
  if (direct)
    return direct;
  const canonical = relativeInside(canonicalRoot(), normalizeFilePath(filePath), p2);
  if (canonical)
    return canonical;
  return filePath.replace(/\\/g, "/");
}
function normalizeEphemeralMapKey(filePath) {
  if (process.platform !== "win32" && !filePath.includes("\\"))
    return filePath;
  const slashed = filePath.replace(/\\/g, "/");
  return process.platform === "win32" ? slashed.toLowerCase() : slashed;
}
function pathsEqual(a2, b2) {
  return a2 === b2 || normalizeFilePath(a2) === normalizeFilePath(b2);
}
function* walkUpDirs(startDir, options = {}) {
  const axis = options.spelling ? path.resolve : realpathOrResolve;
  let current = axis(startDir);
  const home = options.homeDir === void 0 ? void 0 : axis(options.homeDir);
  for (let yielded = 0; yielded < (options.maxDepth ?? Infinity); yielded++) {
    if (home !== void 0 && isAtOrAboveHomeDir(current, home))
      return;
    yield current;
    const parent = path.dirname(current);
    if (parent === current)
      return;
    current = parent;
  }
}
function findNearestContaining(startDir, candidates) {
  for (const dir of walkUpDirs(startDir)) {
    for (const name of candidates) {
      if (existsSync(path.join(dir, name)))
        return dir;
    }
  }
  return void 0;
}
function findLocalToolConfig(startDir, names, options = {}) {
  for (const dir of walkUpDirs(startDir || process.cwd(), options)) {
    for (const name of names) {
      const candidate = path.join(dir, name);
      if (existsSync(candidate))
        return candidate;
    }
  }
  return void 0;
}
function isRealGitMarker(markerPath, details) {
  const detailed = details === true;
  try {
    const marker = statSync(markerPath);
    let valid = false;
    if (marker.isDirectory()) {
      statSync(path.join(markerPath, "HEAD"));
      valid = true;
    } else if (marker.isFile()) {
      valid = readFileSync(markerPath, "utf8").split(/\r?\n/, 1)[0].startsWith("gitdir:");
    }
    if (!detailed)
      return valid;
    return { kind: valid ? "valid" : "absent" };
  } catch (cause) {
    if (!detailed)
      return false;
    if (typeof cause === "object" && cause !== null && "code" in cause && (cause.code === "ENOENT" || cause.code === "ENOTDIR")) {
      return { kind: "absent" };
    }
    return { kind: "unavailable", cause };
  }
}
function findNearestMarkerRoot(startDir, markers, options = {}) {
  const boundaries = options.boundaries ?? [];
  const markerPredicate = options.markerPredicate ?? (() => true);
  for (const current of walkUpDirs(startDir, {
    homeDir: options.homeDir ?? os.homedir(),
    maxDepth: 64
  })) {
    if (markers.some((m2) => existsSync(path.join(current, m2)) && markerPredicate(path.join(current, m2))))
      return current;
    if (boundaries.some((m2) => existsSync(path.join(current, m2))))
      return null;
  }
  return null;
}
function findNearestMarkerRootDetailed(startDir, markers, options) {
  let climbed = 0;
  let last;
  for (const current of walkUpDirs(startDir, {
    homeDir: options.homeDir ?? os.homedir(),
    maxDepth: 64
  })) {
    climbed += 1;
    last = current;
    for (const marker of markers) {
      const markerPath = path.join(current, marker);
      const checked = options.markerPredicate(markerPath);
      if (checked.kind === "unavailable")
        return { kind: "unavailable", markerPath, cause: checked.cause };
      if (checked.kind === "valid")
        return { kind: "found", root: current };
    }
  }
  if (last === void 0)
    return { kind: "not-found", reason: "home-ceiling" };
  if (path.dirname(last) === last)
    return { kind: "not-found", reason: "root" };
  return {
    kind: "not-found",
    reason: climbed >= 64 ? "depth-limit" : "home-ceiling"
  };
}
function isAtOrAboveHomeDir(dir, homeDir = os.homedir(), pathImpl = path) {
  return relativeInside(dir, pathImpl.resolve(homeDir), pathImpl) !== void 0;
}
function homeRelativePath(filePath, homeDir = os.homedir()) {
  if (filePath.length === 0)
    return filePath;
  const candidate = toPosix(filePath);
  const home = toPosix(homeDir).replace(/\/+$/, "");
  if (home.length === 0)
    return filePath;
  const fold = (text) => process.platform === "win32" ? text.toLowerCase() : text;
  const foldedHome = fold(home);
  const foldedCandidate = fold(candidate);
  if (foldedCandidate === foldedHome)
    return "~";
  if (!foldedCandidate.startsWith(`${foldedHome}/`))
    return filePath;
  return `~${candidate.slice(home.length)}`;
}
function isUnderDir(child, parent) {
  if (backslashIsNameChar(child, parent)) {
    return isWithinForm(path.resolve(child), path.resolve(parent)) || isWithinIdentity(child, parent);
  }
  if (isWithinForm(normalizePathSpelling(child), normalizePathSpelling(parent)))
    return true;
  if (process.platform === "win32")
    return false;
  return isWithinIdentity(child, parent);
}
function backslashIsNameChar(child, parent) {
  return process.platform !== "win32" && (child.includes("\\") || parent.includes("\\")) && !isWindowsPath(child) && !isWindowsPath(parent);
}
function isWithinIdentity(child, parent) {
  if (backslashIsNameChar(child, parent)) {
    return isWithinForm(realpathOrResolve(child), realpathOrResolve(parent));
  }
  return isWithinForm(normalizeFilePath(child), normalizeFilePath(parent));
}
function isWithinForm(child, parent) {
  const parentPrefix = parent.endsWith("/") ? parent : `${parent}/`;
  return child === parent || child.startsWith(parentPrefix);
}
function containmentForm(value) {
  return isWindowsPath(value) ? toPosix(value).toLowerCase() : value;
}
function isWithinPathForm(child, parent) {
  return isWithinForm(containmentForm(child), containmentForm(parent));
}
function rootsOverlap(a2, b2) {
  return isWithinForm(a2, b2) || isWithinForm(b2, a2);
}
function isOutsideProjectRoot(filePath, projectRoot) {
  return !isUnderDir(filePath, projectRoot);
}
var VENDORED_SOURCE_DIR_NAMES = /* @__PURE__ */ new Set([
  "vendor",
  "vendors",
  "third_party",
  "third-party"
]);
var INSTALLED_VENDOR_DIR_NAMES = /* @__PURE__ */ new Set([
  "node_modules",
  ".venv",
  "site-packages",
  "bower_components"
]);
var VENDOR_DIR_NAMES = /* @__PURE__ */ new Set([
  ...VENDORED_SOURCE_DIR_NAMES,
  ...INSTALLED_VENDOR_DIR_NAMES
]);
function isVendoredSourceDirName(dirName) {
  return VENDORED_SOURCE_DIR_NAMES.has(dirName.toLowerCase());
}
function isVendoredSourcePath(filePath, projectRoot) {
  const pathImpl = isWindowsPath(filePath) || isWindowsPath(projectRoot) ? win32 : path;
  const below = relativeInside(projectRoot, filePath, pathImpl) ?? relativeInside(normalizePathSpelling(projectRoot), normalizePathSpelling(filePath), pathImpl) ?? relativeInside(normalizeFilePath(projectRoot), normalizeFilePath(filePath), pathImpl);
  if (below === void 0 || below === "")
    return false;
  return below.split("/").some((segment) => VENDORED_SOURCE_DIR_NAMES.has(segment.toLowerCase()));
}
function isVendorPath(filePath) {
  return normalizePathSpelling(filePath).split("/").some((segment) => VENDOR_DIR_NAMES.has(segment.toLowerCase()));
}
function isExternalOrVendorFile(filePath, projectRoot) {
  if (isOutsideProjectRoot(filePath, projectRoot))
    return true;
  return isVendorPath(filePath);
}
function nameMatchesMarkerGlob(name, pattern) {
  return R(name, pattern, {
    dot: true,
    nocase: process.platform === "win32"
  });
}
function direntsHaveMarkerGlobMatch(entries, pattern) {
  return entries.some((entry) => (entry.isFile() || entry.isSymbolicLink()) && nameMatchesMarkerGlob(entry.name, pattern));
}
var CARGO_WORKSPACE_MEMBER_DIALECT = {
  name: "cargo",
  globstar: "pattern-never-matches",
  wildcardCrossesSeparator: false,
  characterClasses: false,
  normalizePattern: (pattern) => pattern.replace(/\/+$/, "")
  // NOSONAR S8786: a Cargo workspace member glob, bounded only by the Cargo.toml file size; quadratic on a long slash run (#6253)
};
var UV_WORKSPACE_MEMBERS_DIALECT = {
  name: "uv-members",
  globstar: "crosses-components",
  wildcardCrossesSeparator: false,
  characterClasses: true,
  normalizePattern: (pattern) => path.posix.normalize(toPosix(pattern))
};
var UV_WORKSPACE_EXCLUDE_DIALECT = {
  name: "uv-exclude",
  globstar: "crosses-components",
  wildcardCrossesSeparator: true,
  characterClasses: true,
  normalizePattern: (pattern) => path.posix.normalize(toPosix(pattern))
};
function findCharacterClassEnd(segment, open) {
  let i2 = open + 1;
  if (segment[i2] === "!" || segment[i2] === "^")
    i2 += 1;
  if (segment[i2] === "]")
    i2 += 1;
  for (; i2 < segment.length; i2 += 1)
    if (segment[i2] === "]")
      return i2;
  return -1;
}
function stepAcceptsChar(crossesSeparator, ch) {
  return crossesSeparator ? ch !== "\n" && ch !== "\r" && ch !== "\u2028" && ch !== "\u2029" : ch !== "/";
}
function compileWorkspaceMemberPattern(pattern, dialect) {
  const isGlobstar = (component) => component === "**" && dialect.globstar === "crosses-components";
  const components = pattern.split("/");
  const steps = [];
  let needSeparator = false;
  for (let c2 = 0; c2 < components.length; c2 += 1) {
    if (needSeparator)
      steps.push({ kind: "literal", char: "/" });
    needSeparator = false;
    const component = components[c2];
    if (isGlobstar(component)) {
      if (c2 === components.length - 1) {
        steps.push({ kind: "one", crossesSeparator: true });
        steps.push({ kind: "star", crossesSeparator: true });
        continue;
      }
      const split = { kind: "split", alternative: -1 };
      steps.push(split);
      steps.push({ kind: "one", crossesSeparator: true });
      steps.push({ kind: "star", crossesSeparator: true });
      steps.push({ kind: "literal", char: "/" });
      split.alternative = steps.length;
      continue;
    }
    for (let i2 = 0; i2 < component.length; i2 += 1) {
      const ch = component[i2];
      if (ch === "*") {
        steps.push({
          kind: "star",
          crossesSeparator: dialect.wildcardCrossesSeparator
        });
        continue;
      }
      if (ch === "?") {
        steps.push({
          kind: "one",
          crossesSeparator: dialect.wildcardCrossesSeparator
        });
        continue;
      }
      if (ch === "[" && dialect.characterClasses) {
        const close = findCharacterClassEnd(component, i2);
        if (close !== -1) {
          const body = component.slice(i2 + 1, close).replace(/[\\\]]/g, "\\$&");
          const source = body.startsWith("!") ? `[^${body.slice(1)}]` : `[${body}]`;
          let match;
          try {
            match = new RegExp(`^${source}$`);
          } catch {
            return void 0;
          }
          steps.push({ kind: "class", match });
          i2 = close;
          continue;
        }
      }
      steps.push({ kind: "literal", char: ch });
    }
    needSeparator = true;
  }
  return steps;
}
var WORKSPACE_GLOB_MEMO_CELL_CAP = 2e6;
function matchesWorkspaceMemberSteps(steps, subject, onCap) {
  const stepCount = steps.length;
  const width = subject.length + 1;
  if ((stepCount + 1) * width > WORKSPACE_GLOB_MEMO_CELL_CAP) {
    onCap?.();
    return false;
  }
  const table = new Uint8Array((stepCount + 1) * width);
  for (let p2 = subject.length; p2 >= 0; p2 -= 1) {
    const atEnd = p2 === subject.length;
    table[stepCount * width + p2] = atEnd ? 1 : 0;
    for (let s2 = stepCount - 1; s2 >= 0; s2 -= 1) {
      const step = steps[s2];
      const next = (s2 + 1) * width;
      let matched = 0;
      switch (step.kind) {
        case "literal":
          matched = !atEnd && subject[p2] === step.char ? table[next + p2 + 1] : 0;
          break;
        case "one":
          matched = !atEnd && stepAcceptsChar(step.crossesSeparator, subject[p2]) ? table[next + p2 + 1] : 0;
          break;
        case "class":
          matched = !atEnd && step.match.test(subject[p2]) ? table[next + p2 + 1] : 0;
          break;
        case "star":
          matched = table[next + p2] === 1 || !atEnd && stepAcceptsChar(step.crossesSeparator, subject[p2]) && table[s2 * width + p2 + 1] === 1 ? 1 : 0;
          break;
        case "split":
          matched = table[step.alternative * width + p2] === 1 || table[next + p2] === 1 ? 1 : 0;
          break;
      }
      table[s2 * width + p2] = matched;
    }
  }
  return table[0] === 1;
}
function matchesWorkspaceMemberPattern(pattern, relativePath, dialect, onCap) {
  const normalized = dialect.normalizePattern(pattern);
  if (dialect.globstar === "pattern-never-matches" && normalized.includes("**")) {
    return false;
  }
  const steps = compileWorkspaceMemberPattern(normalized, dialect);
  return steps !== void 0 && matchesWorkspaceMemberSteps(steps, relativePath, onCap);
}
var HOST_UNICODE_SPACES = /[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g;
function hostNormalizeWindowsShellPath(filePath) {
  if (!filePath.startsWith("/") || filePath.startsWith("//") || filePath.includes("\\")) {
    return filePath;
  }
  const match = filePath.match(/^\/(?:mnt\/|cygdrive\/)?([a-z])(?:\/(.*))?$/i);
  if (!match)
    return filePath;
  const suffix = match[2]?.replaceAll("/", "\\");
  return `${match[1].toUpperCase()}:\\${suffix ?? ""}`;
}
function shellDriveToNativePath(filePath) {
  if (process.platform !== "win32")
    return void 0;
  const native = hostNormalizeWindowsShellPath(filePath);
  return native === filePath ? void 0 : native;
}
function normalizeHostToolPath(input, options = {}) {
  let normalized = input;
  if (options.normalizeUnicodeSpaces) {
    normalized = normalized.replace(HOST_UNICODE_SPACES, " ");
  }
  if (options.stripAtPrefix && normalized.startsWith("@")) {
    normalized = normalized.slice(1);
  }
  normalized = shellDriveToNativePath(normalized) ?? normalized;
  if (normalized === "~")
    return os.homedir();
  if (normalized.startsWith("~/") || process.platform === "win32" && normalized.startsWith("~\\")) {
    return path.join(os.homedir(), normalized.slice(2));
  }
  if (normalized.startsWith("file://")) {
    try {
      return fileURLToPath(normalized);
    } catch {
      return normalized;
    }
  }
  return normalized;
}

export {
  R,
  $,
  toDisplayPath,
  isWindowsPath,
  basenameForShape,
  toPosix,
  isFullyQualifiedWin32,
  isFullyQualified,
  isAbsoluteFilePath,
  normalizeFilePath,
  normalizePathSpelling,
  getPathIdentityFallbacks,
  resetPathIdentityFallbacks,
  realpathOrResolve,
  realpathOrResolveAsync,
  kernelPathIdentityAsync,
  normalizeLoggedPath,
  decodeFileUri,
  uriToPath,
  uriToDiskPath,
  uriKey,
  pathToUri,
  normalizeMapKey,
  deletedMapKey,
  relativeInside,
  toProjectRelativePath,
  createProjectRelativePathResolver,
  normalizeEphemeralMapKey,
  pathsEqual,
  walkUpDirs,
  findNearestContaining,
  findLocalToolConfig,
  isRealGitMarker,
  findNearestMarkerRoot,
  findNearestMarkerRootDetailed,
  isAtOrAboveHomeDir,
  homeRelativePath,
  isUnderDir,
  isWithinIdentity,
  isWithinForm,
  isWithinPathForm,
  rootsOverlap,
  isVendoredSourceDirName,
  isVendoredSourcePath,
  isVendorPath,
  isExternalOrVendorFile,
  nameMatchesMarkerGlob,
  direntsHaveMarkerGlobMatch,
  CARGO_WORKSPACE_MEMBER_DIALECT,
  UV_WORKSPACE_MEMBERS_DIALECT,
  UV_WORKSPACE_EXCLUDE_DIALECT,
  matchesWorkspaceMemberPattern,
  shellDriveToNativePath,
  normalizeHostToolPath
};
