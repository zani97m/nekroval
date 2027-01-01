import {summon as summonNekrovahl} from "../piazza/bestiario.mjs"
import {relic3D} from "./reliquia.js"
function basic(c){
  return c && c.atk!=null && ['NORMALE','EFFETTO','MAGO','SPOGLIA'].includes(c.categoria) && c.occhi<=4;
}
// Keep the exact deck composition, even if a custom deck has no low-cost monster.
function dealLesson(deck){
  const hand=deck.splice(0,5);
  if(!hand.some(basic)){
    const eligible=deck.flatMap((card,j)=>basic(card)?[j]:[])
    const index=eligible[Math.floor(Math.random()*eligible.length)]??-1;
    if(index>=0)[hand[0],deck[index]]=[deck[index],hand[0]];
  }
  return hand;
}
import { S as Oe, M as Fr, C as zd, a as Bd, r as kd, l as Gd, m as Vd } from "./carte_extra-DoSOxt6U.js";
/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const Wc = "170", Hd = 0, Nh = 1, Wd = 2, xu = 1, Xd = 2, _i = 3, Yi = 0, yn = 1, xe = 2, Wi = 0, Jn = 1, kt = 2, Fh = 3, zh = 4, qd = 5, rs = 100, Yd = 101, $d = 102, jd = 103, Zd = 104, Jd = 200, Kd = 201, Qd = 202, tp = 203, Fl = 204, zl = 205, ep = 206, np = 207, ip = 208, sp = 209, rp = 210, ap = 211, op = 212, lp = 213, cp = 214, Bl = 0, kl = 1, Gl = 2, tr = 3, Vl = 4, Hl = 5, Wl = 6, Xl = 7, _u = 0, hp = 1, fp = 2, Xi = 0, up = 1, dp = 2, pp = 3, mp = 4, gp = 5, vp = 6, xp = 7, yu = 300, er = 301, nr = 302, ql = 303, Yl = 304, Co = 306, Ri = 1e3, ls = 1001, $l = 1002, Dn = 1003, _p = 1004, xa = 1005, ni = 1006, Xo = 1007, cs = 1008, Pi = 1009, Mu = 1010, Su = 1011, Wr = 1012, Xc = 1013, ms = 1014, ii = 1015, sa = 1016, qc = 1017, Yc = 1018, ir = 1020, bu = 35902, wu = 1021, Eu = 1022, jn = 1023, Tu = 1024, Au = 1025, $s = 1026, sr = 1027, $c = 1028, jc = 1029, Cu = 1030, Zc = 1031, Jc = 1033, no = 33776, io = 33777, so = 33778, ro = 33779, jl = 35840, Zl = 35841, Jl = 35842, Kl = 35843, Ql = 36196, tc = 37492, ec = 37496, nc = 37808, ic = 37809, sc = 37810, rc = 37811, ac = 37812, oc = 37813, lc = 37814, cc = 37815, hc = 37816, fc = 37817, uc = 37818, dc = 37819, pc = 37820, mc = 37821, ao = 36492, gc = 36494, vc = 36495, Ru = 36283, xc = 36284, _c = 36285, yc = 36286, yp = 3200, Mp = 3201, Pu = 0, Sp = 1, Yn = "", Ie = "srgb", ur = "srgb-linear", Ro = "linear", Te = "srgb", Es = 7680, Bh = 519, bp = 512, wp = 513, Ep = 514, Iu = 515, Tp = 516, Ap = 517, Cp = 518, Rp = 519, Mc = 35044, Ur = 35048, kh = "300 es", wi = 2e3, uo = 2001;
class dr {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const i = this._listeners;
    i[t] === void 0 && (i[t] = []), i[t].indexOf(e) === -1 && i[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return false;
    const i = this._listeners;
    return i[t] !== void 0 && i[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const s = this._listeners[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const i = this._listeners[t.type];
    if (i !== void 0) {
      t.target = this;
      const s = i.slice(0);
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, t);
      t.target = null;
    }
  }
}
const ln = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let Gh = 1234567;
const zr = Math.PI / 180, Xr = 180 / Math.PI;
function ai() {
  const n = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0;
  return (ln[n & 255] + ln[n >> 8 & 255] + ln[n >> 16 & 255] + ln[n >> 24 & 255] + "-" + ln[t & 255] + ln[t >> 8 & 255] + "-" + ln[t >> 16 & 15 | 64] + ln[t >> 24 & 255] + "-" + ln[e & 63 | 128] + ln[e >> 8 & 255] + "-" + ln[e >> 16 & 255] + ln[e >> 24 & 255] + ln[i & 255] + ln[i >> 8 & 255] + ln[i >> 16 & 255] + ln[i >> 24 & 255]).toLowerCase();
}
function tn(n, t, e) {
  return Math.max(t, Math.min(e, n));
}
function Kc(n, t) {
  return (n % t + t) % t;
}
function Pp(n, t, e, i, s) {
  return i + (n - t) * (s - i) / (e - t);
}
function Ip(n, t, e) {
  return n !== t ? (e - n) / (t - n) : 0;
}
function Br(n, t, e) {
  return (1 - e) * n + e * t;
}
function Lp(n, t, e, i) {
  return Br(n, t, 1 - Math.exp(-e * i));
}
function Up(n, t = 1) {
  return t - Math.abs(Kc(n, t * 2) - t);
}
function Dp(n, t, e) {
  return n <= t ? 0 : n >= e ? 1 : (n = (n - t) / (e - t), n * n * (3 - 2 * n));
}
function Op(n, t, e) {
  return n <= t ? 0 : n >= e ? 1 : (n = (n - t) / (e - t), n * n * n * (n * (n * 6 - 15) + 10));
}
function Np(n, t) {
  return n + Math.floor(Math.random() * (t - n + 1));
}
function Fp(n, t) {
  return n + Math.random() * (t - n);
}
function zp(n) {
  return n * (0.5 - Math.random());
}
function Bp(n) {
  n !== void 0 && (Gh = n);
  let t = Gh += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function kp(n) {
  return n * zr;
}
function Gp(n) {
  return n * Xr;
}
function Vp(n) {
  return (n & n - 1) === 0 && n !== 0;
}
function Hp(n) {
  return Math.pow(2, Math.ceil(Math.log(n) / Math.LN2));
}
function Wp(n) {
  return Math.pow(2, Math.floor(Math.log(n) / Math.LN2));
}
function Xp(n, t, e, i, s) {
  const r = Math.cos, a = Math.sin, o = r(e / 2), l = a(e / 2), c = r((t + i) / 2), h = a((t + i) / 2), f = r((t - i) / 2), u = a((t - i) / 2), p = r((i - t) / 2), g = a((i - t) / 2);
  switch (s) {
    case "XYX":
      n.set(o * h, l * f, l * u, o * c);
      break;
    case "YZY":
      n.set(l * u, o * h, l * f, o * c);
      break;
    case "ZXZ":
      n.set(l * f, l * u, o * h, o * c);
      break;
    case "XZX":
      n.set(o * h, l * g, l * p, o * c);
      break;
    case "YXY":
      n.set(l * p, o * h, l * g, o * c);
      break;
    case "ZYZ":
      n.set(l * g, l * p, o * h, o * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function $n(n, t) {
  switch (t.constructor) {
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
function Ee(n, t) {
  switch (t.constructor) {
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
const as = { DEG2RAD: zr, RAD2DEG: Xr, generateUUID: ai, clamp: tn, euclideanModulo: Kc, mapLinear: Pp, inverseLerp: Ip, lerp: Br, damp: Lp, pingpong: Up, smoothstep: Dp, smootherstep: Op, randInt: Np, randFloat: Fp, randFloatSpread: zp, seededRandom: Bp, degToRad: kp, radToDeg: Gp, isPowerOfTwo: Vp, ceilPowerOfTwo: Hp, floorPowerOfTwo: Wp, setQuaternionFromProperEuler: Xp, normalize: Ee, denormalize: $n };
class ht {
  constructor(t = 0, e = 0) {
    ht.prototype.isVector2 = true, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, i = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * i + s[6], this.y = s[1] * e + s[4] * i + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Math.max(t, Math.min(e, i)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const i = this.dot(t) / e;
    return Math.acos(tn(i, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, i = this.y - t.y;
    return e * e + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const i = Math.cos(e), s = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * i - a * s + t.x, this.y = r * s + a * i + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class re {
  constructor(t, e, i, s, r, a, o, l, c) {
    re.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, s, r, a, o, l, c);
  }
  set(t, e, i, s, r, a, o, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = o, h[3] = e, h[4] = r, h[5] = l, h[6] = i, h[7] = a, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(t) {
    const e = this.elements, i = t.elements;
    return e[0] = i[0], e[1] = i[1], e[2] = i[2], e[3] = i[3], e[4] = i[4], e[5] = i[5], e[6] = i[6], e[7] = i[7], e[8] = i[8], this;
  }
  extractBasis(t, e, i) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const i = t.elements, s = e.elements, r = this.elements, a = i[0], o = i[3], l = i[6], c = i[1], h = i[4], f = i[7], u = i[2], p = i[5], g = i[8], x = s[0], m = s[3], d = s[6], S = s[1], M = s[4], y = s[7], I = s[2], A = s[5], R = s[8];
    return r[0] = a * x + o * S + l * I, r[3] = a * m + o * M + l * A, r[6] = a * d + o * y + l * R, r[1] = c * x + h * S + f * I, r[4] = c * m + h * M + f * A, r[7] = c * d + h * y + f * R, r[2] = u * x + p * S + g * I, r[5] = u * m + p * M + g * A, r[8] = u * d + p * y + g * R, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], i = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8];
    return e * a * h - e * o * c - i * r * h + i * o * l + s * r * c - s * a * l;
  }
  invert() {
    const t = this.elements, e = t[0], i = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], f = h * a - o * c, u = o * l - h * r, p = c * r - a * l, g = e * f + i * u + s * p;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const x = 1 / g;
    return t[0] = f * x, t[1] = (s * c - h * i) * x, t[2] = (o * i - s * a) * x, t[3] = u * x, t[4] = (h * e - s * l) * x, t[5] = (s * r - o * e) * x, t[6] = p * x, t[7] = (i * l - c * e) * x, t[8] = (a * e - i * r) * x, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, i, s, r, a, o) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(i * l, i * c, -i * (l * a + c * o) + a + t, -s * c, s * l, -s * (-c * a + l * o) + o + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return this.premultiply(qo.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(qo.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(qo.makeTranslation(t, e)), this;
  }
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), i = Math.sin(t);
    return this.set(e, -i, 0, i, e, 0, 0, 0, 1), this;
  }
  makeScale(t, e) {
    return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(t) {
    const e = this.elements, i = t.elements;
    for (let s = 0; s < 9; s++) if (e[s] !== i[s]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let i = 0; i < 9; i++) this.elements[i] = t[i + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const i = this.elements;
    return t[e] = i[0], t[e + 1] = i[1], t[e + 2] = i[2], t[e + 3] = i[3], t[e + 4] = i[4], t[e + 5] = i[5], t[e + 6] = i[6], t[e + 7] = i[7], t[e + 8] = i[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const qo = new re();
function Lu(n) {
  for (let t = n.length - 1; t >= 0; --t) if (n[t] >= 65535) return true;
  return false;
}
function qr(n) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", n);
}
function qp() {
  const n = qr("canvas");
  return n.style.display = "block", n;
}
const Vh = {};
function Dr(n) {
  n in Vh || (Vh[n] = true, console.warn(n));
}
function Yp(n, t, e) {
  return new Promise(function(i, s) {
    function r() {
      switch (n.clientWaitSync(t, n.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case n.WAIT_FAILED:
          s();
          break;
        case n.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          i();
      }
    }
    setTimeout(r, e);
  });
}
function $p(n) {
  const t = n.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function jp(n) {
  const t = n.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const pe = { enabled: true, workingColorSpace: ur, spaces: {}, convert: function(n, t, e) {
  return this.enabled === false || t === e || !t || !e || (this.spaces[t].transfer === Te && (n.r = Ti(n.r), n.g = Ti(n.g), n.b = Ti(n.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (n.applyMatrix3(this.spaces[t].toXYZ), n.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === Te && (n.r = js(n.r), n.g = js(n.g), n.b = js(n.b))), n;
}, fromWorkingColorSpace: function(n, t) {
  return this.convert(n, this.workingColorSpace, t);
}, toWorkingColorSpace: function(n, t) {
  return this.convert(n, t, this.workingColorSpace);
}, getPrimaries: function(n) {
  return this.spaces[n].primaries;
}, getTransfer: function(n) {
  return n === Yn ? Ro : this.spaces[n].transfer;
}, getLuminanceCoefficients: function(n, t = this.workingColorSpace) {
  return n.fromArray(this.spaces[t].luminanceCoefficients);
}, define: function(n) {
  Object.assign(this.spaces, n);
}, _getMatrix: function(n, t, e) {
  return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
}, _getDrawingBufferColorSpace: function(n) {
  return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace;
}, _getUnpackColorSpace: function(n = this.workingColorSpace) {
  return this.spaces[n].workingColorSpaceConfig.unpackColorSpace;
} };
function Ti(n) {
  return n < 0.04045 ? n * 0.0773993808 : Math.pow(n * 0.9478672986 + 0.0521327014, 2.4);
}
function js(n) {
  return n < 31308e-7 ? n * 12.92 : 1.055 * Math.pow(n, 0.41666) - 0.055;
}
const Hh = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Wh = [0.2126, 0.7152, 0.0722], Xh = [0.3127, 0.329], qh = new re().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), Yh = new re().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
pe.define({ [ur]: { primaries: Hh, whitePoint: Xh, transfer: Ro, toXYZ: qh, fromXYZ: Yh, luminanceCoefficients: Wh, workingColorSpaceConfig: { unpackColorSpace: Ie }, outputColorSpaceConfig: { drawingBufferColorSpace: Ie } }, [Ie]: { primaries: Hh, whitePoint: Xh, transfer: Te, toXYZ: qh, fromXYZ: Yh, luminanceCoefficients: Wh, outputColorSpaceConfig: { drawingBufferColorSpace: Ie } } });
let Ts;
class Zp {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let e;
    if (t instanceof HTMLCanvasElement) e = t;
    else {
      Ts === void 0 && (Ts = qr("canvas")), Ts.width = t.width, Ts.height = t.height;
      const i = Ts.getContext("2d");
      t instanceof ImageData ? i.putImageData(t, 0, 0) : i.drawImage(t, 0, 0, t.width, t.height), e = Ts;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = qr("canvas");
      e.width = t.width, e.height = t.height;
      const i = e.getContext("2d");
      i.drawImage(t, 0, 0, t.width, t.height);
      const s = i.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = Ti(r[a] / 255) * 255;
      return i.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let i = 0; i < e.length; i++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[i] = Math.floor(Ti(e[i] / 255) * 255) : e[i] = Ti(e[i]);
      return { data: e, width: t.width, height: t.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Jp = 0;
class Uu {
  constructor(t = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: Jp++ }), this.uuid = ai(), this.data = t, this.dataReady = true, this.version = 0;
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    const i = { uuid: this.uuid, url: "" }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(Yo(s[a].image)) : r.push(Yo(s[a]));
      } else r = Yo(s);
      i.url = r;
    }
    return e || (t.images[this.uuid] = i), i;
  }
}
function Yo(n) {
  return typeof HTMLImageElement < "u" && n instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && n instanceof ImageBitmap ? Zp.getDataURL(n) : n.data ? { data: Array.from(n.data), width: n.width, height: n.height, type: n.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Kp = 0;
class an extends dr {
  constructor(t = an.DEFAULT_IMAGE, e = an.DEFAULT_MAPPING, i = ls, s = ls, r = ni, a = cs, o = jn, l = Pi, c = an.DEFAULT_ANISOTROPY, h = Yn) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: Kp++ }), this.uuid = ai(), this.name = "", this.source = new Uu(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = i, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new ht(0, 0), this.repeat = new ht(1, 1), this.center = new ht(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new re(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = false, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = true, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
    const i = { metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (i.userData = this.userData), e || (t.textures[this.uuid] = i), i;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== yu) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
      case Ri:
        t.x = t.x - Math.floor(t.x);
        break;
      case ls:
        t.x = t.x < 0 ? 0 : 1;
        break;
      case $l:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
    }
    if (t.y < 0 || t.y > 1) switch (this.wrapT) {
      case Ri:
        t.y = t.y - Math.floor(t.y);
        break;
      case ls:
        t.y = t.y < 0 ? 0 : 1;
        break;
      case $l:
        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
        break;
    }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(t) {
    t === true && this.pmremVersion++;
  }
}
an.DEFAULT_IMAGE = null;
an.DEFAULT_MAPPING = yu;
an.DEFAULT_ANISOTROPY = 1;
class Ae {
  constructor(t = 0, e = 0, i = 0, s = 1) {
    Ae.prototype.isVector4 = true, this.x = t, this.y = e, this.z = i, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, i, s) {
    return this.x = t, this.y = e, this.z = i, this.w = s, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, i = this.y, s = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * i + a[8] * s + a[12] * r, this.y = a[1] * e + a[5] * i + a[9] * s + a[13] * r, this.z = a[2] * e + a[6] * i + a[10] * s + a[14] * r, this.w = a[3] * e + a[7] * i + a[11] * s + a[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, i, s, r;
    const l = t.elements, c = l[0], h = l[4], f = l[8], u = l[1], p = l[5], g = l[9], x = l[2], m = l[6], d = l[10];
    if (Math.abs(h - u) < 0.01 && Math.abs(f - x) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + u) < 0.1 && Math.abs(f + x) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + p + d - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const M = (c + 1) / 2, y = (p + 1) / 2, I = (d + 1) / 2, A = (h + u) / 4, R = (f + x) / 4, L = (g + m) / 4;
      return M > y && M > I ? M < 0.01 ? (i = 0, s = 0.707106781, r = 0.707106781) : (i = Math.sqrt(M), s = A / i, r = R / i) : y > I ? y < 0.01 ? (i = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(y), i = A / s, r = L / s) : I < 0.01 ? (i = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(I), i = R / r, s = L / r), this.set(i, s, r, e), this;
    }
    let S = Math.sqrt((m - g) * (m - g) + (f - x) * (f - x) + (u - h) * (u - h));
    return Math.abs(S) < 1e-3 && (S = 1), this.x = (m - g) / S, this.y = (f - x) / S, this.z = (u - h) / S, this.w = Math.acos((c + p + d - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Math.max(t, Math.min(e, i)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this.w = t.w + (e.w - t.w) * i, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Qp extends dr {
  constructor(t = 1, e = 1, i = {}) {
    super(), this.isRenderTarget = true, this.width = t, this.height = e, this.depth = 1, this.scissor = new Ae(0, 0, t, e), this.scissorTest = false, this.viewport = new Ae(0, 0, t, e);
    const s = { width: t, height: e, depth: 1 };
    i = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: ni, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1 }, i);
    const r = new an(s, i.mapping, i.wrapS, i.wrapT, i.magFilter, i.minFilter, i.format, i.type, i.anisotropy, i.colorSpace);
    r.flipY = false, r.generateMipmaps = i.generateMipmaps, r.internalFormat = i.internalFormat, this.textures = [];
    const a = i.count;
    for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true;
    this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this.depthTexture = i.depthTexture, this.samples = i.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  setSize(t, e, i = 1) {
    if (this.width !== t || this.height !== e || this.depth !== i) {
      this.width = t, this.height = e, this.depth = i;
      for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = i;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let i = 0, s = t.textures.length; i < s; i++) this.textures[i] = t.textures[i].clone(), this.textures[i].isRenderTargetTexture = true;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new Uu(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class gs extends Qp {
  constructor(t = 1, e = 1, i = {}) {
    super(t, e, i), this.isWebGLRenderTarget = true;
  }
}
class Du extends an {
  constructor(t = null, e = 1, i = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: t, width: e, height: i, depth: s }, this.magFilter = Dn, this.minFilter = Dn, this.wrapR = ls, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class tm extends an {
  constructor(t = null, e = 1, i = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: t, width: e, height: i, depth: s }, this.magFilter = Dn, this.minFilter = Dn, this.wrapR = ls, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
}
class Tn {
  constructor(t = 0, e = 0, i = 0, s = 1) {
    this.isQuaternion = true, this._x = t, this._y = e, this._z = i, this._w = s;
  }
  static slerpFlat(t, e, i, s, r, a, o) {
    let l = i[s + 0], c = i[s + 1], h = i[s + 2], f = i[s + 3];
    const u = r[a + 0], p = r[a + 1], g = r[a + 2], x = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = f;
      return;
    }
    if (o === 1) {
      t[e + 0] = u, t[e + 1] = p, t[e + 2] = g, t[e + 3] = x;
      return;
    }
    if (f !== x || l !== u || c !== p || h !== g) {
      let m = 1 - o;
      const d = l * u + c * p + h * g + f * x, S = d >= 0 ? 1 : -1, M = 1 - d * d;
      if (M > Number.EPSILON) {
        const I = Math.sqrt(M), A = Math.atan2(I, d * S);
        m = Math.sin(m * A) / I, o = Math.sin(o * A) / I;
      }
      const y = o * S;
      if (l = l * m + u * y, c = c * m + p * y, h = h * m + g * y, f = f * m + x * y, m === 1 - o) {
        const I = 1 / Math.sqrt(l * l + c * c + h * h + f * f);
        l *= I, c *= I, h *= I, f *= I;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = f;
  }
  static multiplyQuaternionsFlat(t, e, i, s, r, a) {
    const o = i[s], l = i[s + 1], c = i[s + 2], h = i[s + 3], f = r[a], u = r[a + 1], p = r[a + 2], g = r[a + 3];
    return t[e] = o * g + h * f + l * p - c * u, t[e + 1] = l * g + h * u + c * f - o * p, t[e + 2] = c * g + h * p + o * u - l * f, t[e + 3] = h * g - o * f - l * u - c * p, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, i, s) {
    return this._x = t, this._y = e, this._z = i, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = true) {
    const i = t._x, s = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(i / 2), h = o(s / 2), f = o(r / 2), u = l(i / 2), p = l(s / 2), g = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = u * h * f + c * p * g, this._y = c * p * f - u * h * g, this._z = c * h * g + u * p * f, this._w = c * h * f - u * p * g;
        break;
      case "YXZ":
        this._x = u * h * f + c * p * g, this._y = c * p * f - u * h * g, this._z = c * h * g - u * p * f, this._w = c * h * f + u * p * g;
        break;
      case "ZXY":
        this._x = u * h * f - c * p * g, this._y = c * p * f + u * h * g, this._z = c * h * g + u * p * f, this._w = c * h * f - u * p * g;
        break;
      case "ZYX":
        this._x = u * h * f - c * p * g, this._y = c * p * f + u * h * g, this._z = c * h * g - u * p * f, this._w = c * h * f + u * p * g;
        break;
      case "YZX":
        this._x = u * h * f + c * p * g, this._y = c * p * f + u * h * g, this._z = c * h * g - u * p * f, this._w = c * h * f - u * p * g;
        break;
      case "XZY":
        this._x = u * h * f - c * p * g, this._y = c * p * f - u * h * g, this._z = c * h * g + u * p * f, this._w = c * h * f + u * p * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const i = e / 2, s = Math.sin(i);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, i = e[0], s = e[4], r = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], f = e[10], u = i + o + f;
    if (u > 0) {
      const p = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / p, this._x = (h - l) * p, this._y = (r - c) * p, this._z = (a - s) * p;
    } else if (i > o && i > f) {
      const p = 2 * Math.sqrt(1 + i - o - f);
      this._w = (h - l) / p, this._x = 0.25 * p, this._y = (s + a) / p, this._z = (r + c) / p;
    } else if (o > f) {
      const p = 2 * Math.sqrt(1 + o - i - f);
      this._w = (r - c) / p, this._x = (s + a) / p, this._y = 0.25 * p, this._z = (l + h) / p;
    } else {
      const p = 2 * Math.sqrt(1 + f - i - o);
      this._w = (a - s) / p, this._x = (r + c) / p, this._y = (l + h) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let i = t.dot(e) + 1;
    return i < Number.EPSILON ? (i = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = i)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = i), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(tn(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const i = this.angleTo(t);
    if (i === 0) return this;
    const s = Math.min(1, e / i);
    return this.slerp(t, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const i = t._x, s = t._y, r = t._z, a = t._w, o = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = i * h + a * o + s * c - r * l, this._y = s * h + a * l + r * o - i * c, this._z = r * h + a * c + i * l - s * o, this._w = a * h - i * o - s * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const i = this._x, s = this._y, r = this._z, a = this._w;
    let o = a * t._w + i * t._x + s * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1) return this._w = a, this._x = i, this._y = s, this._z = r, this;
    const l = 1 - o * o;
    if (l <= Number.EPSILON) {
      const p = 1 - e;
      return this._w = p * a + e * this._w, this._x = p * i + e * this._x, this._y = p * s + e * this._y, this._z = p * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, o), f = Math.sin((1 - e) * h) / c, u = Math.sin(e * h) / c;
    return this._w = a * f + this._w * u, this._x = i * f + this._x * u, this._y = s * f + this._y * u, this._z = r * f + this._z * u, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, i) {
    return this.copy(t).slerp(e, i);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), i = Math.random(), s = Math.sqrt(1 - i), r = Math.sqrt(i);
    return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class P {
  constructor(t = 0, e = 0, i = 0) {
    P.prototype.isVector3 = true, this.x = t, this.y = e, this.z = i;
  }
  set(t, e, i) {
    return i === void 0 && (i = this.z), this.x = t, this.y = e, this.z = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion($h.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion($h.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, i = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * i + r[6] * s, this.y = r[1] * e + r[4] * i + r[7] * s, this.z = r[2] * e + r[5] * i + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, i = this.y, s = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * i + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * i + r[8] * s + r[12]) * a, this.y = (r[1] * e + r[5] * i + r[9] * s + r[13]) * a, this.z = (r[2] * e + r[6] * i + r[10] * s + r[14]) * a, this;
  }
  applyQuaternion(t) {
    const e = this.x, i = this.y, s = this.z, r = t.x, a = t.y, o = t.z, l = t.w, c = 2 * (a * s - o * i), h = 2 * (o * e - r * s), f = 2 * (r * i - a * e);
    return this.x = e + l * c + a * f - o * h, this.y = i + l * h + o * c - r * f, this.z = s + l * f + r * h - a * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, i = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * i + r[8] * s, this.y = r[1] * e + r[5] * i + r[9] * s, this.z = r[2] * e + r[6] * i + r[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Math.max(t, Math.min(e, i)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const i = t.x, s = t.y, r = t.z, a = e.x, o = e.y, l = e.z;
    return this.x = s * l - r * o, this.y = r * a - i * l, this.z = i * o - s * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const i = t.dot(this) / e;
    return this.copy(t).multiplyScalar(i);
  }
  projectOnPlane(t) {
    return $o.copy(this).projectOnVector(t), this.sub($o);
  }
  reflect(t) {
    return this.sub($o.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const i = this.dot(t) / e;
    return Math.acos(tn(i, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, i = this.y - t.y, s = this.z - t.z;
    return e * e + i * i + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, i) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(i), this.y = Math.cos(e) * t, this.z = s * Math.cos(i), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, i) {
    return this.x = t * Math.sin(e), this.y = i, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), i = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = i, this.z = s, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, i = Math.sqrt(1 - e * e);
    return this.x = i * Math.cos(t), this.y = e, this.z = i * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const $o = new P(), $h = new Tn();
class Ms {
  constructor(t = new P(1 / 0, 1 / 0, 1 / 0), e = new P(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, i = t.length; e < i; e += 3) this.expandByPoint(Vn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, i = t.count; e < i; e++) this.expandByPoint(Vn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, i = t.length; e < i; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const i = Vn.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(i), this.max.copy(t).add(i), this;
  }
  setFromObject(t, e = false) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = false) {
    t.updateWorldMatrix(false, false);
    const i = t.geometry;
    if (i !== void 0) {
      const r = i.getAttribute("position");
      if (e === true && r !== void 0 && t.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) t.isMesh === true ? t.getVertexPosition(a, Vn) : Vn.fromBufferAttribute(r, a), Vn.applyMatrix4(t.matrixWorld), this.expandByPoint(Vn);
      else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), _a.copy(t.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), _a.copy(i.boundingBox)), _a.applyMatrix4(t.matrixWorld), this.union(_a);
    }
    const s = t.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Vn), Vn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, i;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, i = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, i = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, i += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, i += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, i += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, i += t.normal.z * this.min.z), e <= -t.constant && i >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty()) return false;
    this.getCenter(vr), ya.subVectors(this.max, vr), As.subVectors(t.a, vr), Cs.subVectors(t.b, vr), Rs.subVectors(t.c, vr), Oi.subVectors(Cs, As), Ni.subVectors(Rs, Cs), Ji.subVectors(As, Rs);
    let e = [0, -Oi.z, Oi.y, 0, -Ni.z, Ni.y, 0, -Ji.z, Ji.y, Oi.z, 0, -Oi.x, Ni.z, 0, -Ni.x, Ji.z, 0, -Ji.x, -Oi.y, Oi.x, 0, -Ni.y, Ni.x, 0, -Ji.y, Ji.x, 0];
    return !jo(e, As, Cs, Rs, ya) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !jo(e, As, Cs, Rs, ya)) ? false : (Ma.crossVectors(Oi, Ni), e = [Ma.x, Ma.y, Ma.z], jo(e, As, Cs, Rs, ya));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Vn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Vn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (fi[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), fi[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), fi[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), fi[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), fi[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), fi[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), fi[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), fi[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(fi), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const fi = [new P(), new P(), new P(), new P(), new P(), new P(), new P(), new P()], Vn = new P(), _a = new Ms(), As = new P(), Cs = new P(), Rs = new P(), Oi = new P(), Ni = new P(), Ji = new P(), vr = new P(), ya = new P(), Ma = new P(), Ki = new P();
function jo(n, t, e, i, s) {
  for (let r = 0, a = n.length - 3; r <= a; r += 3) {
    Ki.fromArray(n, r);
    const o = s.x * Math.abs(Ki.x) + s.y * Math.abs(Ki.y) + s.z * Math.abs(Ki.z), l = t.dot(Ki), c = e.dot(Ki), h = i.dot(Ki);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return false;
  }
  return true;
}
const em = new Ms(), xr = new P(), Zo = new P();
class Ss {
  constructor(t = new P(), e = -1) {
    this.isSphere = true, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const i = this.center;
    e !== void 0 ? i.copy(e) : em.setFromPoints(t).getCenter(i);
    let s = 0;
    for (let r = 0, a = t.length; r < a; r++) s = Math.max(s, i.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const i = this.center.distanceToSquared(t);
    return e.copy(t), i > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
    xr.subVectors(t, this.center);
    const e = xr.lengthSq();
    if (e > this.radius * this.radius) {
      const i = Math.sqrt(e), s = (i - this.radius) * 0.5;
      this.center.addScaledVector(xr, s / i), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === true ? this.radius = Math.max(this.radius, t.radius) : (Zo.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(xr.copy(t.center).add(Zo)), this.expandByPoint(xr.copy(t.center).sub(Zo))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ui = new P(), Jo = new P(), Sa = new P(), Fi = new P(), Ko = new P(), ba = new P(), Qo = new P();
class Po {
  constructor(t = new P(), e = new P(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, ui)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const i = e.dot(this.direction);
    return i < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = ui.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (ui.copy(this.origin).addScaledVector(this.direction, e), ui.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, i, s) {
    Jo.copy(t).add(e).multiplyScalar(0.5), Sa.copy(e).sub(t).normalize(), Fi.copy(this.origin).sub(Jo);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(Sa), o = Fi.dot(this.direction), l = -Fi.dot(Sa), c = Fi.lengthSq(), h = Math.abs(1 - a * a);
    let f, u, p, g;
    if (h > 0) if (f = a * l - o, u = a * o - l, g = r * h, f >= 0) if (u >= -g) if (u <= g) {
      const x = 1 / h;
      f *= x, u *= x, p = f * (f + a * u + 2 * o) + u * (a * f + u + 2 * l) + c;
    } else u = r, f = Math.max(0, -(a * u + o)), p = -f * f + u * (u + 2 * l) + c;
    else u = -r, f = Math.max(0, -(a * u + o)), p = -f * f + u * (u + 2 * l) + c;
    else u <= -g ? (f = Math.max(0, -(-a * r + o)), u = f > 0 ? -r : Math.min(Math.max(-r, -l), r), p = -f * f + u * (u + 2 * l) + c) : u <= g ? (f = 0, u = Math.min(Math.max(-r, -l), r), p = u * (u + 2 * l) + c) : (f = Math.max(0, -(a * r + o)), u = f > 0 ? r : Math.min(Math.max(-r, -l), r), p = -f * f + u * (u + 2 * l) + c);
    else u = a > 0 ? -r : r, f = Math.max(0, -(a * u + o)), p = -f * f + u * (u + 2 * l) + c;
    return i && i.copy(this.origin).addScaledVector(this.direction, f), s && s.copy(Jo).addScaledVector(Sa, u), p;
  }
  intersectSphere(t, e) {
    ui.subVectors(t.center, this.origin);
    const i = ui.dot(this.direction), s = ui.dot(ui) - i * i, r = t.radius * t.radius;
    if (s > r) return null;
    const a = Math.sqrt(r - s), o = i - a, l = i + a;
    return l < 0 ? null : o < 0 ? this.at(l, e) : this.at(o, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const i = -(this.origin.dot(t.normal) + t.constant) / e;
    return i >= 0 ? i : null;
  }
  intersectPlane(t, e) {
    const i = this.distanceToPlane(t);
    return i === null ? null : this.at(i, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let i, s, r, a, o, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, f = 1 / this.direction.z, u = this.origin;
    return c >= 0 ? (i = (t.min.x - u.x) * c, s = (t.max.x - u.x) * c) : (i = (t.max.x - u.x) * c, s = (t.min.x - u.x) * c), h >= 0 ? (r = (t.min.y - u.y) * h, a = (t.max.y - u.y) * h) : (r = (t.max.y - u.y) * h, a = (t.min.y - u.y) * h), i > a || r > s || ((r > i || isNaN(i)) && (i = r), (a < s || isNaN(s)) && (s = a), f >= 0 ? (o = (t.min.z - u.z) * f, l = (t.max.z - u.z) * f) : (o = (t.max.z - u.z) * f, l = (t.min.z - u.z) * f), i > l || o > s) || ((o > i || i !== i) && (i = o), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(i >= 0 ? i : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, ui) !== null;
  }
  intersectTriangle(t, e, i, s, r) {
    Ko.subVectors(e, t), ba.subVectors(i, t), Qo.crossVectors(Ko, ba);
    let a = this.direction.dot(Qo), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0) o = -1, a = -a;
    else return null;
    Fi.subVectors(this.origin, t);
    const l = o * this.direction.dot(ba.crossVectors(Fi, ba));
    if (l < 0) return null;
    const c = o * this.direction.dot(Ko.cross(Fi));
    if (c < 0 || l + c > a) return null;
    const h = -o * Fi.dot(Qo);
    return h < 0 ? null : this.at(h / a, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class le {
  constructor(t, e, i, s, r, a, o, l, c, h, f, u, p, g, x, m) {
    le.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, s, r, a, o, l, c, h, f, u, p, g, x, m);
  }
  set(t, e, i, s, r, a, o, l, c, h, f, u, p, g, x, m) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = i, d[12] = s, d[1] = r, d[5] = a, d[9] = o, d[13] = l, d[2] = c, d[6] = h, d[10] = f, d[14] = u, d[3] = p, d[7] = g, d[11] = x, d[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new le().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, i = t.elements;
    return e[0] = i[0], e[1] = i[1], e[2] = i[2], e[3] = i[3], e[4] = i[4], e[5] = i[5], e[6] = i[6], e[7] = i[7], e[8] = i[8], e[9] = i[9], e[10] = i[10], e[11] = i[11], e[12] = i[12], e[13] = i[13], e[14] = i[14], e[15] = i[15], this;
  }
  copyPosition(t) {
    const e = this.elements, i = t.elements;
    return e[12] = i[12], e[13] = i[13], e[14] = i[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(t, e, i) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, i) {
    return this.set(t.x, e.x, i.x, 0, t.y, e.y, i.y, 0, t.z, e.z, i.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(t) {
    const e = this.elements, i = t.elements, s = 1 / Ps.setFromMatrixColumn(t, 0).length(), r = 1 / Ps.setFromMatrixColumn(t, 1).length(), a = 1 / Ps.setFromMatrixColumn(t, 2).length();
    return e[0] = i[0] * s, e[1] = i[1] * s, e[2] = i[2] * s, e[3] = 0, e[4] = i[4] * r, e[5] = i[5] * r, e[6] = i[6] * r, e[7] = 0, e[8] = i[8] * a, e[9] = i[9] * a, e[10] = i[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, i = t.x, s = t.y, r = t.z, a = Math.cos(i), o = Math.sin(i), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), f = Math.sin(r);
    if (t.order === "XYZ") {
      const u = a * h, p = a * f, g = o * h, x = o * f;
      e[0] = l * h, e[4] = -l * f, e[8] = c, e[1] = p + g * c, e[5] = u - x * c, e[9] = -o * l, e[2] = x - u * c, e[6] = g + p * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const u = l * h, p = l * f, g = c * h, x = c * f;
      e[0] = u + x * o, e[4] = g * o - p, e[8] = a * c, e[1] = a * f, e[5] = a * h, e[9] = -o, e[2] = p * o - g, e[6] = x + u * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const u = l * h, p = l * f, g = c * h, x = c * f;
      e[0] = u - x * o, e[4] = -a * f, e[8] = g + p * o, e[1] = p + g * o, e[5] = a * h, e[9] = x - u * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const u = a * h, p = a * f, g = o * h, x = o * f;
      e[0] = l * h, e[4] = g * c - p, e[8] = u * c + x, e[1] = l * f, e[5] = x * c + u, e[9] = p * c - g, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const u = a * l, p = a * c, g = o * l, x = o * c;
      e[0] = l * h, e[4] = x - u * f, e[8] = g * f + p, e[1] = f, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = p * f + g, e[10] = u - x * f;
    } else if (t.order === "XZY") {
      const u = a * l, p = a * c, g = o * l, x = o * c;
      e[0] = l * h, e[4] = -f, e[8] = c * h, e[1] = u * f + x, e[5] = a * h, e[9] = p * f - g, e[2] = g * f - p, e[6] = o * h, e[10] = x * f + u;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(nm, t, im);
  }
  lookAt(t, e, i) {
    const s = this.elements;
    return Rn.subVectors(t, e), Rn.lengthSq() === 0 && (Rn.z = 1), Rn.normalize(), zi.crossVectors(i, Rn), zi.lengthSq() === 0 && (Math.abs(i.z) === 1 ? Rn.x += 1e-4 : Rn.z += 1e-4, Rn.normalize(), zi.crossVectors(i, Rn)), zi.normalize(), wa.crossVectors(Rn, zi), s[0] = zi.x, s[4] = wa.x, s[8] = Rn.x, s[1] = zi.y, s[5] = wa.y, s[9] = Rn.y, s[2] = zi.z, s[6] = wa.z, s[10] = Rn.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const i = t.elements, s = e.elements, r = this.elements, a = i[0], o = i[4], l = i[8], c = i[12], h = i[1], f = i[5], u = i[9], p = i[13], g = i[2], x = i[6], m = i[10], d = i[14], S = i[3], M = i[7], y = i[11], I = i[15], A = s[0], R = s[4], L = s[8], E = s[12], w = s[1], D = s[5], H = s[9], W = s[13], $ = s[2], st = s[6], Z = s[10], ft = s[14], K = s[3], St = s[7], Ct = s[11], Ut = s[15];
    return r[0] = a * A + o * w + l * $ + c * K, r[4] = a * R + o * D + l * st + c * St, r[8] = a * L + o * H + l * Z + c * Ct, r[12] = a * E + o * W + l * ft + c * Ut, r[1] = h * A + f * w + u * $ + p * K, r[5] = h * R + f * D + u * st + p * St, r[9] = h * L + f * H + u * Z + p * Ct, r[13] = h * E + f * W + u * ft + p * Ut, r[2] = g * A + x * w + m * $ + d * K, r[6] = g * R + x * D + m * st + d * St, r[10] = g * L + x * H + m * Z + d * Ct, r[14] = g * E + x * W + m * ft + d * Ut, r[3] = S * A + M * w + y * $ + I * K, r[7] = S * R + M * D + y * st + I * St, r[11] = S * L + M * H + y * Z + I * Ct, r[15] = S * E + M * W + y * ft + I * Ut, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], i = t[4], s = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], f = t[6], u = t[10], p = t[14], g = t[3], x = t[7], m = t[11], d = t[15];
    return g * (+r * l * f - s * c * f - r * o * u + i * c * u + s * o * p - i * l * p) + x * (+e * l * p - e * c * u + r * a * u - s * a * p + s * c * h - r * l * h) + m * (+e * c * f - e * o * p - r * a * f + i * a * p + r * o * h - i * c * h) + d * (-s * o * h - e * l * f + e * o * u + s * a * f - i * a * u + i * l * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, i) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = i), this;
  }
  invert() {
    const t = this.elements, e = t[0], i = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], f = t[9], u = t[10], p = t[11], g = t[12], x = t[13], m = t[14], d = t[15], S = f * m * c - x * u * c + x * l * p - o * m * p - f * l * d + o * u * d, M = g * u * c - h * m * c - g * l * p + a * m * p + h * l * d - a * u * d, y = h * x * c - g * f * c + g * o * p - a * x * p - h * o * d + a * f * d, I = g * f * l - h * x * l - g * o * u + a * x * u + h * o * m - a * f * m, A = e * S + i * M + s * y + r * I;
    if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / A;
    return t[0] = S * R, t[1] = (x * u * r - f * m * r - x * s * p + i * m * p + f * s * d - i * u * d) * R, t[2] = (o * m * r - x * l * r + x * s * c - i * m * c - o * s * d + i * l * d) * R, t[3] = (f * l * r - o * u * r - f * s * c + i * u * c + o * s * p - i * l * p) * R, t[4] = M * R, t[5] = (h * m * r - g * u * r + g * s * p - e * m * p - h * s * d + e * u * d) * R, t[6] = (g * l * r - a * m * r - g * s * c + e * m * c + a * s * d - e * l * d) * R, t[7] = (a * u * r - h * l * r + h * s * c - e * u * c - a * s * p + e * l * p) * R, t[8] = y * R, t[9] = (g * f * r - h * x * r - g * i * p + e * x * p + h * i * d - e * f * d) * R, t[10] = (a * x * r - g * o * r + g * i * c - e * x * c - a * i * d + e * o * d) * R, t[11] = (h * o * r - a * f * r - h * i * c + e * f * c + a * i * p - e * o * p) * R, t[12] = I * R, t[13] = (h * x * s - g * f * s + g * i * u - e * x * u - h * i * m + e * f * m) * R, t[14] = (g * o * s - a * x * s - g * i * l + e * x * l + a * i * m - e * o * m) * R, t[15] = (a * f * s - h * o * s + h * i * l - e * f * l - a * i * u + e * o * u) * R, this;
  }
  scale(t) {
    const e = this.elements, i = t.x, s = t.y, r = t.z;
    return e[0] *= i, e[4] *= s, e[8] *= r, e[1] *= i, e[5] *= s, e[9] *= r, e[2] *= i, e[6] *= s, e[10] *= r, e[3] *= i, e[7] *= s, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], i = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, i, s));
  }
  makeTranslation(t, e, i) {
    return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, i, 0, 0, 0, 1), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), i = Math.sin(t);
    return this.set(1, 0, 0, 0, 0, e, -i, 0, 0, i, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), i = Math.sin(t);
    return this.set(e, 0, i, 0, 0, 1, 0, 0, -i, 0, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), i = Math.sin(t);
    return this.set(e, -i, 0, 0, i, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(t, e) {
    const i = Math.cos(e), s = Math.sin(e), r = 1 - i, a = t.x, o = t.y, l = t.z, c = r * a, h = r * o;
    return this.set(c * a + i, c * o - s * l, c * l + s * o, 0, c * o + s * l, h * o + i, h * l - s * a, 0, c * l - s * o, h * l + s * a, r * l * l + i, 0, 0, 0, 0, 1), this;
  }
  makeScale(t, e, i) {
    return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
  }
  makeShear(t, e, i, s, r, a) {
    return this.set(1, i, r, 0, t, 1, a, 0, e, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(t, e, i) {
    const s = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, f = o + o, u = r * c, p = r * h, g = r * f, x = a * h, m = a * f, d = o * f, S = l * c, M = l * h, y = l * f, I = i.x, A = i.y, R = i.z;
    return s[0] = (1 - (x + d)) * I, s[1] = (p + y) * I, s[2] = (g - M) * I, s[3] = 0, s[4] = (p - y) * A, s[5] = (1 - (u + d)) * A, s[6] = (m + S) * A, s[7] = 0, s[8] = (g + M) * R, s[9] = (m - S) * R, s[10] = (1 - (u + x)) * R, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, i) {
    const s = this.elements;
    let r = Ps.set(s[0], s[1], s[2]).length();
    const a = Ps.set(s[4], s[5], s[6]).length(), o = Ps.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], Hn.copy(this);
    const c = 1 / r, h = 1 / a, f = 1 / o;
    return Hn.elements[0] *= c, Hn.elements[1] *= c, Hn.elements[2] *= c, Hn.elements[4] *= h, Hn.elements[5] *= h, Hn.elements[6] *= h, Hn.elements[8] *= f, Hn.elements[9] *= f, Hn.elements[10] *= f, e.setFromRotationMatrix(Hn), i.x = r, i.y = a, i.z = o, this;
  }
  makePerspective(t, e, i, s, r, a, o = wi) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (i - s), f = (e + t) / (e - t), u = (i + s) / (i - s);
    let p, g;
    if (o === wi) p = -(a + r) / (a - r), g = -2 * a * r / (a - r);
    else if (o === uo) p = -a / (a - r), g = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = f, l[12] = 0, l[1] = 0, l[5] = h, l[9] = u, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = p, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, i, s, r, a, o = wi) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (i - s), f = 1 / (a - r), u = (e + t) * c, p = (i + s) * h;
    let g, x;
    if (o === wi) g = (a + r) * f, x = -2 * f;
    else if (o === uo) g = r * f, x = -1 * f;
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -u, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -p, l[2] = 0, l[6] = 0, l[10] = x, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, i = t.elements;
    for (let s = 0; s < 16; s++) if (e[s] !== i[s]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let i = 0; i < 16; i++) this.elements[i] = t[i + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const i = this.elements;
    return t[e] = i[0], t[e + 1] = i[1], t[e + 2] = i[2], t[e + 3] = i[3], t[e + 4] = i[4], t[e + 5] = i[5], t[e + 6] = i[6], t[e + 7] = i[7], t[e + 8] = i[8], t[e + 9] = i[9], t[e + 10] = i[10], t[e + 11] = i[11], t[e + 12] = i[12], t[e + 13] = i[13], t[e + 14] = i[14], t[e + 15] = i[15], t;
  }
}
const Ps = new P(), Hn = new le(), nm = new P(0, 0, 0), im = new P(1, 1, 1), zi = new P(), wa = new P(), Rn = new P(), jh = new le(), Zh = new Tn();
class _n {
  constructor(t = 0, e = 0, i = 0, s = _n.DEFAULT_ORDER) {
    this.isEuler = true, this._x = t, this._y = e, this._z = i, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, i, s = this._order) {
    return this._x = t, this._y = e, this._z = i, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, i = true) {
    const s = t.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], h = s[9], f = s[2], u = s[6], p = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(tn(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(u, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-tn(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-f, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(tn(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-f, p), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-tn(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._x = Math.atan2(u, p), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(tn(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-f, r)) : (this._x = 0, this._y = Math.atan2(o, p));
        break;
      case "XZY":
        this._z = Math.asin(-tn(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(u, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, p), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, i === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, i) {
    return jh.makeRotationFromQuaternion(t), this.setFromRotationMatrix(jh, e, i);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Zh.setFromEuler(this), this.setFromQuaternion(Zh, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
_n.DEFAULT_ORDER = "XYZ";
class Qc {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let sm = 0;
const Jh = new P(), Is = new Tn(), di = new le(), Ea = new P(), _r = new P(), rm = new P(), am = new Tn(), Kh = new P(1, 0, 0), Qh = new P(0, 1, 0), tf = new P(0, 0, 1), ef = { type: "added" }, om = { type: "removed" }, Ls = { type: "childadded", child: null }, tl = { type: "childremoved", child: null };
class je extends dr {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: sm++ }), this.uuid = ai(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = je.DEFAULT_UP.clone();
    const t = new P(), e = new _n(), i = new Tn(), s = new P(1, 1, 1);
    function r() {
      i.setFromEuler(e, false);
    }
    function a() {
      e.setFromQuaternion(i, void 0, false);
    }
    e._onChange(r), i._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t }, rotation: { configurable: true, enumerable: true, value: e }, quaternion: { configurable: true, enumerable: true, value: i }, scale: { configurable: true, enumerable: true, value: s }, modelViewMatrix: { value: new le() }, normalMatrix: { value: new re() } }), this.matrix = new le(), this.matrixWorld = new le(), this.matrixAutoUpdate = je.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new Qc(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, true);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return Is.setFromAxisAngle(t, e), this.quaternion.multiply(Is), this;
  }
  rotateOnWorldAxis(t, e) {
    return Is.setFromAxisAngle(t, e), this.quaternion.premultiply(Is), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Kh, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Qh, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(tf, t);
  }
  translateOnAxis(t, e) {
    return Jh.copy(t).applyQuaternion(this.quaternion), this.position.add(Jh.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Kh, t);
  }
  translateY(t) {
    return this.translateOnAxis(Qh, t);
  }
  translateZ(t) {
    return this.translateOnAxis(tf, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(di.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, i) {
    t.isVector3 ? Ea.copy(t) : Ea.set(t, e, i);
    const s = this.parent;
    this.updateWorldMatrix(true, false), _r.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? di.lookAt(_r, Ea, this.up) : di.lookAt(Ea, _r, this.up), this.quaternion.setFromRotationMatrix(di), s && (di.extractRotation(s.matrixWorld), Is.setFromRotationMatrix(di), this.quaternion.premultiply(Is.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(ef), Ls.child = t, this.dispatchEvent(Ls), Ls.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(om), tl.child = t, this.dispatchEvent(tl), tl.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(true, false), di.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(true, false), di.multiply(t.parent.matrixWorld)), t.applyMatrix4(di), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(false, true), t.dispatchEvent(ef), Ls.child = t, this.dispatchEvent(Ls), Ls.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let i = 0, s = this.children.length; i < s; i++) {
      const a = this.children[i].getObjectByProperty(t, e);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(t, e, i = []) {
    this[t] === e && i.push(this);
    const s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(t, e, i);
    return i;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(true, false), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(_r, t, rm), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(_r, am, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(true, false);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let i = 0, s = e.length; i < s; i++) e[i].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === false) return;
    t(this);
    const e = this.children;
    for (let i = 0, s = e.length; i < s; i++) e[i].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, t = true);
    const e = this.children;
    for (let i = 0, s = e.length; i < s; i++) e[i].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const i = this.parent;
    if (t === true && i !== null && i.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === true) {
      const s = this.children;
      for (let r = 0, a = s.length; r < a; r++) s[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", i = {};
    e && (t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, i.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === true && (s.castShadow = true), this.receiveShadow === true && (s.receiveShadow = true), this.visible === false && (s.visible = false), this.frustumCulled === false && (s.frustumCulled = false), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === false && (s.matrixAutoUpdate = false), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((o) => ({ boxInitialized: o.boxInitialized, boxMin: o.box.min.toArray(), boxMax: o.box.max.toArray(), sphereInitialized: o.sphereInitialized, sphereRadius: o.sphere.radius, sphereCenter: o.sphere.center.toArray() })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = { center: s.boundingSphere.center.toArray(), radius: s.boundingSphere.radius }), this.boundingBox !== null && (s.boundingBox = { min: s.boundingBox.min.toArray(), max: s.boundingBox.max.toArray() }));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const l = o.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          const f = l[c];
          r(t.shapes, f);
        }
        else r(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      const o = [];
      for (let l = 0, c = this.material.length; l < c; l++) o.push(r(t.materials, this.material[l]));
      s.material = o;
    } else s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        s.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), f = a(t.shapes), u = a(t.skeletons), p = a(t.animations), g = a(t.nodes);
      o.length > 0 && (i.geometries = o), l.length > 0 && (i.materials = l), c.length > 0 && (i.textures = c), h.length > 0 && (i.images = h), f.length > 0 && (i.shapes = f), u.length > 0 && (i.skeletons = u), p.length > 0 && (i.animations = p), g.length > 0 && (i.nodes = g);
    }
    return i.object = s, i;
    function a(o) {
      const l = [];
      for (const c in o) {
        const h = o[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = true) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === true) for (let i = 0; i < t.children.length; i++) {
      const s = t.children[i];
      this.add(s.clone());
    }
    return this;
  }
}
je.DEFAULT_UP = new P(0, 1, 0);
je.DEFAULT_MATRIX_AUTO_UPDATE = true;
je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
const Wn = new P(), pi = new P(), el = new P(), mi = new P(), Us = new P(), Ds = new P(), nf = new P(), nl = new P(), il = new P(), sl = new P(), rl = new Ae(), al = new Ae(), ol = new Ae();
class zn {
  constructor(t = new P(), e = new P(), i = new P()) {
    this.a = t, this.b = e, this.c = i;
  }
  static getNormal(t, e, i, s) {
    s.subVectors(i, e), Wn.subVectors(t, e), s.cross(Wn);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(t, e, i, s, r) {
    Wn.subVectors(s, e), pi.subVectors(i, e), el.subVectors(t, e);
    const a = Wn.dot(Wn), o = Wn.dot(pi), l = Wn.dot(el), c = pi.dot(pi), h = pi.dot(el), f = a * c - o * o;
    if (f === 0) return r.set(0, 0, 0), null;
    const u = 1 / f, p = (c * l - o * h) * u, g = (a * h - o * l) * u;
    return r.set(1 - p - g, g, p);
  }
  static containsPoint(t, e, i, s) {
    return this.getBarycoord(t, e, i, s, mi) === null ? false : mi.x >= 0 && mi.y >= 0 && mi.x + mi.y <= 1;
  }
  static getInterpolation(t, e, i, s, r, a, o, l) {
    return this.getBarycoord(t, e, i, s, mi) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, mi.x), l.addScaledVector(a, mi.y), l.addScaledVector(o, mi.z), l);
  }
  static getInterpolatedAttribute(t, e, i, s, r, a) {
    return rl.setScalar(0), al.setScalar(0), ol.setScalar(0), rl.fromBufferAttribute(t, e), al.fromBufferAttribute(t, i), ol.fromBufferAttribute(t, s), a.setScalar(0), a.addScaledVector(rl, r.x), a.addScaledVector(al, r.y), a.addScaledVector(ol, r.z), a;
  }
  static isFrontFacing(t, e, i, s) {
    return Wn.subVectors(i, e), pi.subVectors(t, e), Wn.cross(pi).dot(s) < 0;
  }
  set(t, e, i) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(i), this;
  }
  setFromPointsAndIndices(t, e, i, s) {
    return this.a.copy(t[e]), this.b.copy(t[i]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, i, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, i), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return Wn.subVectors(this.c, this.b), pi.subVectors(this.a, this.b), Wn.cross(pi).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return zn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return zn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, i, s, r) {
    return zn.getInterpolation(t, this.a, this.b, this.c, e, i, s, r);
  }
  containsPoint(t) {
    return zn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return zn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const i = this.a, s = this.b, r = this.c;
    let a, o;
    Us.subVectors(s, i), Ds.subVectors(r, i), nl.subVectors(t, i);
    const l = Us.dot(nl), c = Ds.dot(nl);
    if (l <= 0 && c <= 0) return e.copy(i);
    il.subVectors(t, s);
    const h = Us.dot(il), f = Ds.dot(il);
    if (h >= 0 && f <= h) return e.copy(s);
    const u = l * f - h * c;
    if (u <= 0 && l >= 0 && h <= 0) return a = l / (l - h), e.copy(i).addScaledVector(Us, a);
    sl.subVectors(t, r);
    const p = Us.dot(sl), g = Ds.dot(sl);
    if (g >= 0 && p <= g) return e.copy(r);
    const x = p * c - l * g;
    if (x <= 0 && c >= 0 && g <= 0) return o = c / (c - g), e.copy(i).addScaledVector(Ds, o);
    const m = h * g - p * f;
    if (m <= 0 && f - h >= 0 && p - g >= 0) return nf.subVectors(r, s), o = (f - h) / (f - h + (p - g)), e.copy(s).addScaledVector(nf, o);
    const d = 1 / (m + x + u);
    return a = x * d, o = u * d, e.copy(i).addScaledVector(Us, a).addScaledVector(Ds, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const Ou = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Bi = { h: 0, s: 0, l: 0 }, Ta = { h: 0, s: 0, l: 0 };
function ll(n, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? n + (t - n) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? n + (t - n) * 6 * (2 / 3 - e) : n;
}
class Lt {
  constructor(t, e, i) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, i);
  }
  set(t, e, i) {
    if (e === void 0 && i === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(t, e, i);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Ie) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, pe.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, i, s = pe.workingColorSpace) {
    return this.r = t, this.g = e, this.b = i, pe.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, i, s = pe.workingColorSpace) {
    if (t = Kc(t, 1), e = tn(e, 0, 1), i = tn(i, 0, 1), e === 0) this.r = this.g = this.b = i;
    else {
      const r = i <= 0.5 ? i * (1 + e) : i + e - i * e, a = 2 * i - r;
      this.r = ll(a, r, t + 1 / 3), this.g = ll(a, r, t), this.b = ll(a, r, t - 1 / 3);
    }
    return pe.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = Ie) {
    function i(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const a = s[1], o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return i(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return i(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return i(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
      if (a === 6) return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Ie) {
    const i = Ou[t.toLowerCase()];
    return i !== void 0 ? this.setHex(i, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Ti(t.r), this.g = Ti(t.g), this.b = Ti(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = js(t.r), this.g = js(t.g), this.b = js(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Ie) {
    return pe.fromWorkingColorSpace(cn.copy(this), t), Math.round(tn(cn.r * 255, 0, 255)) * 65536 + Math.round(tn(cn.g * 255, 0, 255)) * 256 + Math.round(tn(cn.b * 255, 0, 255));
  }
  getHexString(t = Ie) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = pe.workingColorSpace) {
    pe.fromWorkingColorSpace(cn.copy(this), e);
    const i = cn.r, s = cn.g, r = cn.b, a = Math.max(i, s, r), o = Math.min(i, s, r);
    let l, c;
    const h = (o + a) / 2;
    if (o === a) l = 0, c = 0;
    else {
      const f = a - o;
      switch (c = h <= 0.5 ? f / (a + o) : f / (2 - a - o), a) {
        case i:
          l = (s - r) / f + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - i) / f + 2;
          break;
        case r:
          l = (i - s) / f + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = pe.workingColorSpace) {
    return pe.fromWorkingColorSpace(cn.copy(this), e), t.r = cn.r, t.g = cn.g, t.b = cn.b, t;
  }
  getStyle(t = Ie) {
    pe.fromWorkingColorSpace(cn.copy(this), t);
    const e = cn.r, i = cn.g, s = cn.b;
    return t !== Ie ? `color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(i * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, i) {
    return this.getHSL(Bi), this.setHSL(Bi.h + t, Bi.s + e, Bi.l + i);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, i) {
    return this.r = t.r + (e.r - t.r) * i, this.g = t.g + (e.g - t.g) * i, this.b = t.b + (e.b - t.b) * i, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Bi), t.getHSL(Ta);
    const i = Br(Bi.h, Ta.h, e), s = Br(Bi.s, Ta.s, e), r = Br(Bi.l, Ta.l, e);
    return this.setHSL(i, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, i = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * i + r[6] * s, this.g = r[1] * e + r[4] * i + r[7] * s, this.b = r[2] * e + r[5] * i + r[8] * s, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const cn = new Lt();
Lt.NAMES = Ou;
let lm = 0;
class ji extends dr {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: lm++ }), this.uuid = ai(), this.name = "", this.blending = Jn, this.side = Yi, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Fl, this.blendDst = zl, this.blendEquation = rs, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Lt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = tr, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = Bh, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Es, this.stencilZFail = Es, this.stencilZPass = Es, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0) for (const e in t) {
      const i = t[e];
      if (i === void 0) {
        console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
        continue;
      }
      const s = this[e];
      if (s === void 0) {
        console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
        continue;
      }
      s && s.isColor ? s.set(i) : s && s.isVector3 && i && i.isVector3 ? s.copy(i) : this[e] = i;
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = { textures: {}, images: {} });
    const i = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (i.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(t).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(t).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(t).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(t).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(t).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.shadowSide !== null && (i.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), this.blending !== Jn && (i.blending = this.blending), this.side !== Yi && (i.side = this.side), this.vertexColors === true && (i.vertexColors = true), this.opacity < 1 && (i.opacity = this.opacity), this.transparent === true && (i.transparent = true), this.blendSrc !== Fl && (i.blendSrc = this.blendSrc), this.blendDst !== zl && (i.blendDst = this.blendDst), this.blendEquation !== rs && (i.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (i.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (i.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (i.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (i.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (i.blendAlpha = this.blendAlpha), this.depthFunc !== tr && (i.depthFunc = this.depthFunc), this.depthTest === false && (i.depthTest = this.depthTest), this.depthWrite === false && (i.depthWrite = this.depthWrite), this.colorWrite === false && (i.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (i.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Bh && (i.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (i.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (i.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Es && (i.stencilFail = this.stencilFail), this.stencilZFail !== Es && (i.stencilZFail = this.stencilZFail), this.stencilZPass !== Es && (i.stencilZPass = this.stencilZPass), this.stencilWrite === true && (i.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (i.rotation = this.rotation), this.polygonOffset === true && (i.polygonOffset = true), this.polygonOffsetFactor !== 0 && (i.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (i.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (i.linewidth = this.linewidth), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.dithering === true && (i.dithering = true), this.alphaTest > 0 && (i.alphaTest = this.alphaTest), this.alphaHash === true && (i.alphaHash = true), this.alphaToCoverage === true && (i.alphaToCoverage = true), this.premultipliedAlpha === true && (i.premultipliedAlpha = true), this.forceSinglePass === true && (i.forceSinglePass = true), this.wireframe === true && (i.wireframe = true), this.wireframeLinewidth > 1 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (i.flatShading = true), this.visible === false && (i.visible = false), this.toneMapped === false && (i.toneMapped = false), this.fog === false && (i.fog = false), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
    function s(r) {
      const a = [];
      for (const o in r) {
        const l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (e) {
      const r = s(t.textures), a = s(t.images);
      r.length > 0 && (i.textures = r), a.length > 0 && (i.images = a);
    }
    return i;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let i = null;
    if (e !== null) {
      const s = e.length;
      i = new Array(s);
      for (let r = 0; r !== s; ++r) i[r] = e[r].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Gt extends ji {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = true, this.color = new Lt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new _n(), this.combine = _u, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const $e = new P(), Aa = new ht();
class qe {
  constructor(t, e, i = false) {
    if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = i, this.usage = Mc, this.updateRanges = [], this.gpuType = ii, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, i) {
    t *= this.itemSize, i *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[t + s] = e.array[i + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2) for (let e = 0, i = this.count; e < i; e++) Aa.fromBufferAttribute(this, e), Aa.applyMatrix3(t), this.setXY(e, Aa.x, Aa.y);
    else if (this.itemSize === 3) for (let e = 0, i = this.count; e < i; e++) $e.fromBufferAttribute(this, e), $e.applyMatrix3(t), this.setXYZ(e, $e.x, $e.y, $e.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, i = this.count; e < i; e++) $e.fromBufferAttribute(this, e), $e.applyMatrix4(t), this.setXYZ(e, $e.x, $e.y, $e.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, i = this.count; e < i; e++) $e.fromBufferAttribute(this, e), $e.applyNormalMatrix(t), this.setXYZ(e, $e.x, $e.y, $e.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, i = this.count; e < i; e++) $e.fromBufferAttribute(this, e), $e.transformDirection(t), this.setXYZ(e, $e.x, $e.y, $e.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let i = this.array[t * this.itemSize + e];
    return this.normalized && (i = $n(i, this.array)), i;
  }
  setComponent(t, e, i) {
    return this.normalized && (i = Ee(i, this.array)), this.array[t * this.itemSize + e] = i, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, i) {
    return t *= this.itemSize, this.normalized && (e = Ee(e, this.array), i = Ee(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this;
  }
  setXYZ(t, e, i, s) {
    return t *= this.itemSize, this.normalized && (e = Ee(e, this.array), i = Ee(i, this.array), s = Ee(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, i, s, r) {
    return t *= this.itemSize, this.normalized && (e = Ee(e, this.array), i = Ee(i, this.array), s = Ee(s, this.array), r = Ee(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (t.name = this.name), this.usage !== Mc && (t.usage = this.usage), t;
  }
}
class Nu extends qe {
  constructor(t, e, i) {
    super(new Uint16Array(t), e, i);
  }
}
class Fu extends qe {
  constructor(t, e, i) {
    super(new Uint32Array(t), e, i);
  }
}
class fe extends qe {
  constructor(t, e, i) {
    super(new Float32Array(t), e, i);
  }
}
let cm = 0;
const Fn = new le(), cl = new je(), Os = new P(), Pn = new Ms(), yr = new Ms(), Qe = new P();
class Re extends dr {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: cm++ }), this.uuid = ai(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Lu(t) ? Fu : Nu)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, i = 0) {
    this.groups.push({ start: t, count: e, materialIndex: i });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = true);
    const i = this.attributes.normal;
    if (i !== void 0) {
      const r = new re().getNormalMatrix(t);
      i.applyNormalMatrix(r), i.needsUpdate = true;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Fn.makeRotationFromQuaternion(t), this.applyMatrix4(Fn), this;
  }
  rotateX(t) {
    return Fn.makeRotationX(t), this.applyMatrix4(Fn), this;
  }
  rotateY(t) {
    return Fn.makeRotationY(t), this.applyMatrix4(Fn), this;
  }
  rotateZ(t) {
    return Fn.makeRotationZ(t), this.applyMatrix4(Fn), this;
  }
  translate(t, e, i) {
    return Fn.makeTranslation(t, e, i), this.applyMatrix4(Fn), this;
  }
  scale(t, e, i) {
    return Fn.makeScale(t, e, i), this.applyMatrix4(Fn), this;
  }
  lookAt(t) {
    return cl.lookAt(t), cl.updateMatrix(), this.applyMatrix4(cl.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Os).negate(), this.translate(Os.x, Os.y, Os.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const i = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const a = t[s];
        i.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new fe(i, 3));
    } else {
      for (let i = 0, s = e.count; i < s; i++) {
        const r = t[i];
        e.setXYZ(i, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ms());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new P(-1 / 0, -1 / 0, -1 / 0), new P(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e) for (let i = 0, s = e.length; i < s; i++) {
        const r = e[i];
        Pn.setFromBufferAttribute(r), this.morphTargetsRelative ? (Qe.addVectors(this.boundingBox.min, Pn.min), this.boundingBox.expandByPoint(Qe), Qe.addVectors(this.boundingBox.max, Pn.max), this.boundingBox.expandByPoint(Qe)) : (this.boundingBox.expandByPoint(Pn.min), this.boundingBox.expandByPoint(Pn.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ss());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new P(), 1 / 0);
      return;
    }
    if (t) {
      const i = this.boundingSphere.center;
      if (Pn.setFromBufferAttribute(t), e) for (let r = 0, a = e.length; r < a; r++) {
        const o = e[r];
        yr.setFromBufferAttribute(o), this.morphTargetsRelative ? (Qe.addVectors(Pn.min, yr.min), Pn.expandByPoint(Qe), Qe.addVectors(Pn.max, yr.max), Pn.expandByPoint(Qe)) : (Pn.expandByPoint(yr.min), Pn.expandByPoint(yr.max));
      }
      Pn.getCenter(i);
      let s = 0;
      for (let r = 0, a = t.count; r < a; r++) Qe.fromBufferAttribute(t, r), s = Math.max(s, i.distanceToSquared(Qe));
      if (e) for (let r = 0, a = e.length; r < a; r++) {
        const o = e[r], l = this.morphTargetsRelative;
        for (let c = 0, h = o.count; c < h; c++) Qe.fromBufferAttribute(o, c), l && (Os.fromBufferAttribute(t, c), Qe.add(Os)), s = Math.max(s, i.distanceToSquared(Qe));
      }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const i = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new qe(new Float32Array(4 * i.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let L = 0; L < i.count; L++) o[L] = new P(), l[L] = new P();
    const c = new P(), h = new P(), f = new P(), u = new ht(), p = new ht(), g = new ht(), x = new P(), m = new P();
    function d(L, E, w) {
      c.fromBufferAttribute(i, L), h.fromBufferAttribute(i, E), f.fromBufferAttribute(i, w), u.fromBufferAttribute(r, L), p.fromBufferAttribute(r, E), g.fromBufferAttribute(r, w), h.sub(c), f.sub(c), p.sub(u), g.sub(u);
      const D = 1 / (p.x * g.y - g.x * p.y);
      isFinite(D) && (x.copy(h).multiplyScalar(g.y).addScaledVector(f, -p.y).multiplyScalar(D), m.copy(f).multiplyScalar(p.x).addScaledVector(h, -g.x).multiplyScalar(D), o[L].add(x), o[E].add(x), o[w].add(x), l[L].add(m), l[E].add(m), l[w].add(m));
    }
    let S = this.groups;
    S.length === 0 && (S = [{ start: 0, count: t.count }]);
    for (let L = 0, E = S.length; L < E; ++L) {
      const w = S[L], D = w.start, H = w.count;
      for (let W = D, $ = D + H; W < $; W += 3) d(t.getX(W + 0), t.getX(W + 1), t.getX(W + 2));
    }
    const M = new P(), y = new P(), I = new P(), A = new P();
    function R(L) {
      I.fromBufferAttribute(s, L), A.copy(I);
      const E = o[L];
      M.copy(E), M.sub(I.multiplyScalar(I.dot(E))).normalize(), y.crossVectors(A, E);
      const D = y.dot(l[L]) < 0 ? -1 : 1;
      a.setXYZW(L, M.x, M.y, M.z, D);
    }
    for (let L = 0, E = S.length; L < E; ++L) {
      const w = S[L], D = w.start, H = w.count;
      for (let W = D, $ = D + H; W < $; W += 3) R(t.getX(W + 0)), R(t.getX(W + 1)), R(t.getX(W + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let i = this.getAttribute("normal");
      if (i === void 0) i = new qe(new Float32Array(e.count * 3), 3), this.setAttribute("normal", i);
      else for (let u = 0, p = i.count; u < p; u++) i.setXYZ(u, 0, 0, 0);
      const s = new P(), r = new P(), a = new P(), o = new P(), l = new P(), c = new P(), h = new P(), f = new P();
      if (t) for (let u = 0, p = t.count; u < p; u += 3) {
        const g = t.getX(u + 0), x = t.getX(u + 1), m = t.getX(u + 2);
        s.fromBufferAttribute(e, g), r.fromBufferAttribute(e, x), a.fromBufferAttribute(e, m), h.subVectors(a, r), f.subVectors(s, r), h.cross(f), o.fromBufferAttribute(i, g), l.fromBufferAttribute(i, x), c.fromBufferAttribute(i, m), o.add(h), l.add(h), c.add(h), i.setXYZ(g, o.x, o.y, o.z), i.setXYZ(x, l.x, l.y, l.z), i.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let u = 0, p = e.count; u < p; u += 3) s.fromBufferAttribute(e, u + 0), r.fromBufferAttribute(e, u + 1), a.fromBufferAttribute(e, u + 2), h.subVectors(a, r), f.subVectors(s, r), h.cross(f), i.setXYZ(u + 0, h.x, h.y, h.z), i.setXYZ(u + 1, h.x, h.y, h.z), i.setXYZ(u + 2, h.x, h.y, h.z);
      this.normalizeNormals(), i.needsUpdate = true;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, i = t.count; e < i; e++) Qe.fromBufferAttribute(t, e), Qe.normalize(), t.setXYZ(e, Qe.x, Qe.y, Qe.z);
  }
  toNonIndexed() {
    function t(o, l) {
      const c = o.array, h = o.itemSize, f = o.normalized, u = new c.constructor(l.length * h);
      let p = 0, g = 0;
      for (let x = 0, m = l.length; x < m; x++) {
        o.isInterleavedBufferAttribute ? p = l[x] * o.data.stride + o.offset : p = l[x] * h;
        for (let d = 0; d < h; d++) u[g++] = c[p++];
      }
      return new qe(u, h, f);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Re(), i = this.index.array, s = this.attributes;
    for (const o in s) {
      const l = s[o], c = t(l, i);
      e.setAttribute(o, c);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const l = [], c = r[o];
      for (let h = 0, f = c.length; h < f; h++) {
        const u = c[h], p = t(u, i);
        l.push(p);
      }
      e.morphAttributes[o] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      const c = a[o];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l) l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
    const i = this.attributes;
    for (const l in i) {
      const c = i[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    const s = {};
    let r = false;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let f = 0, u = c.length; f < u; f++) {
        const p = c[f];
        h.push(p.toJSON(t.data));
      }
      h.length > 0 && (s[l] = h, r = true);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = { center: o.center.toArray(), radius: o.radius }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const i = t.index;
    i !== null && this.setIndex(i.clone(e));
    const s = t.attributes;
    for (const c in s) {
      const h = s[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [], f = r[c];
      for (let u = 0, p = f.length; u < p; u++) h.push(f[u].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const a = t.groups;
    for (let c = 0, h = a.length; c < h; c++) {
      const f = a[c];
      this.addGroup(f.start, f.count, f.materialIndex);
    }
    const o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const sf = new le(), Qi = new Po(), Ca = new Ss(), rf = new P(), Ra = new P(), Pa = new P(), Ia = new P(), hl = new P(), La = new P(), af = new P(), Ua = new P();
class tt extends je {
  constructor(t = new Re(), e = new Gt()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, i = Object.keys(e);
    if (i.length > 0) {
      const s = e[i[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const i = this.geometry, s = i.attributes.position, r = i.morphAttributes.position, a = i.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const o = this.morphTargetInfluences;
    if (r && o) {
      La.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], f = r[l];
        h !== 0 && (hl.fromBufferAttribute(f, t), a ? La.addScaledVector(hl, h) : La.addScaledVector(hl.sub(e), h));
      }
      e.add(La);
    }
    return e;
  }
  raycast(t, e) {
    const i = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), Ca.copy(i.boundingSphere), Ca.applyMatrix4(r), Qi.copy(t.ray).recast(t.near), !(Ca.containsPoint(Qi.origin) === false && (Qi.intersectSphere(Ca, rf) === null || Qi.origin.distanceToSquared(rf) > (t.far - t.near) ** 2)) && (sf.copy(r).invert(), Qi.copy(t.ray).applyMatrix4(sf), !(i.boundingBox !== null && Qi.intersectsBox(i.boundingBox) === false) && this._computeIntersections(t, e, Qi)));
  }
  _computeIntersections(t, e, i) {
    let s;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, f = r.attributes.normal, u = r.groups, p = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let g = 0, x = u.length; g < x; g++) {
      const m = u[g], d = a[m.materialIndex], S = Math.max(m.start, p.start), M = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
      for (let y = S, I = M; y < I; y += 3) {
        const A = o.getX(y), R = o.getX(y + 1), L = o.getX(y + 2);
        s = Da(this, d, t, i, c, h, f, A, R, L), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, e.push(s));
      }
    }
    else {
      const g = Math.max(0, p.start), x = Math.min(o.count, p.start + p.count);
      for (let m = g, d = x; m < d; m += 3) {
        const S = o.getX(m), M = o.getX(m + 1), y = o.getX(m + 2);
        s = Da(this, a, t, i, c, h, f, S, M, y), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
      }
    }
    else if (l !== void 0) if (Array.isArray(a)) for (let g = 0, x = u.length; g < x; g++) {
      const m = u[g], d = a[m.materialIndex], S = Math.max(m.start, p.start), M = Math.min(l.count, Math.min(m.start + m.count, p.start + p.count));
      for (let y = S, I = M; y < I; y += 3) {
        const A = y, R = y + 1, L = y + 2;
        s = Da(this, d, t, i, c, h, f, A, R, L), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, e.push(s));
      }
    }
    else {
      const g = Math.max(0, p.start), x = Math.min(l.count, p.start + p.count);
      for (let m = g, d = x; m < d; m += 3) {
        const S = m, M = m + 1, y = m + 2;
        s = Da(this, a, t, i, c, h, f, S, M, y), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
      }
    }
  }
}
function hm(n, t, e, i, s, r, a, o) {
  let l;
  if (t.side === yn ? l = i.intersectTriangle(a, r, s, true, o) : l = i.intersectTriangle(s, r, a, t.side === Yi, o), l === null) return null;
  Ua.copy(o), Ua.applyMatrix4(n.matrixWorld);
  const c = e.ray.origin.distanceTo(Ua);
  return c < e.near || c > e.far ? null : { distance: c, point: Ua.clone(), object: n };
}
function Da(n, t, e, i, s, r, a, o, l, c) {
  n.getVertexPosition(o, Ra), n.getVertexPosition(l, Pa), n.getVertexPosition(c, Ia);
  const h = hm(n, t, e, i, Ra, Pa, Ia, af);
  if (h) {
    const f = new P();
    zn.getBarycoord(af, Ra, Pa, Ia, f), s && (h.uv = zn.getInterpolatedAttribute(s, o, l, c, f, new ht())), r && (h.uv1 = zn.getInterpolatedAttribute(r, o, l, c, f, new ht())), a && (h.normal = zn.getInterpolatedAttribute(a, o, l, c, f, new P()), h.normal.dot(i.direction) > 0 && h.normal.multiplyScalar(-1));
    const u = { a: o, b: l, c, normal: new P(), materialIndex: 0 };
    zn.getNormal(Ra, Pa, Ia, u.normal), h.face = u, h.barycoord = f;
  }
  return h;
}
class We extends Re {
  constructor(t = 1, e = 1, i = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: i, widthSegments: s, heightSegments: r, depthSegments: a };
    const o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    const l = [], c = [], h = [], f = [];
    let u = 0, p = 0;
    g("z", "y", "x", -1, -1, i, e, t, a, r, 0), g("z", "y", "x", 1, -1, i, e, -t, a, r, 1), g("x", "z", "y", 1, 1, t, i, e, s, a, 2), g("x", "z", "y", 1, -1, t, i, -e, s, a, 3), g("x", "y", "z", 1, -1, t, e, i, s, r, 4), g("x", "y", "z", -1, -1, t, e, -i, s, r, 5), this.setIndex(l), this.setAttribute("position", new fe(c, 3)), this.setAttribute("normal", new fe(h, 3)), this.setAttribute("uv", new fe(f, 2));
    function g(x, m, d, S, M, y, I, A, R, L, E) {
      const w = y / R, D = I / L, H = y / 2, W = I / 2, $ = A / 2, st = R + 1, Z = L + 1;
      let ft = 0, K = 0;
      const St = new P();
      for (let Ct = 0; Ct < Z; Ct++) {
        const Ut = Ct * D - W;
        for (let Jt = 0; Jt < st; Jt++) {
          const ue = Jt * w - H;
          St[x] = ue * S, St[m] = Ut * M, St[d] = $, c.push(St.x, St.y, St.z), St[x] = 0, St[m] = 0, St[d] = A > 0 ? 1 : -1, h.push(St.x, St.y, St.z), f.push(Jt / R), f.push(1 - Ct / L), ft += 1;
        }
      }
      for (let Ct = 0; Ct < L; Ct++) for (let Ut = 0; Ut < R; Ut++) {
        const Jt = u + Ut + st * Ct, ue = u + Ut + st * (Ct + 1), it = u + (Ut + 1) + st * (Ct + 1), gt = u + (Ut + 1) + st * Ct;
        l.push(Jt, ue, gt), l.push(ue, it, gt), K += 6;
      }
      o.addGroup(p, K, E), p += K, u += ft;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new We(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function rr(n) {
  const t = {};
  for (const e in n) {
    t[e] = {};
    for (const i in n[e]) {
      const s = n[e][i];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][i] = null) : t[e][i] = s.clone() : Array.isArray(s) ? t[e][i] = s.slice() : t[e][i] = s;
    }
  }
  return t;
}
function pn(n) {
  const t = {};
  for (let e = 0; e < n.length; e++) {
    const i = rr(n[e]);
    for (const s in i) t[s] = i[s];
  }
  return t;
}
function fm(n) {
  const t = [];
  for (let e = 0; e < n.length; e++) t.push(n[e].clone());
  return t;
}
function zu(n) {
  const t = n.getRenderTarget();
  return t === null ? n.outputColorSpace : t.isXRRenderTarget === true ? t.texture.colorSpace : pe.workingColorSpace;
}
const um = { clone: rr, merge: pn };
var dm = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, pm = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class ze extends ji {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = true, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = dm, this.fragmentShader = pm, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = rr(t.uniforms), this.uniformsGroups = fm(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const a = this.uniforms[s].value;
      a && a.isTexture ? e.uniforms[s] = { type: "t", value: a.toJSON(t).uuid } : a && a.isColor ? e.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? e.uniforms[s] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? e.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? e.uniforms[s] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? e.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? e.uniforms[s] = { type: "m4", value: a.toArray() } : e.uniforms[s] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const i = {};
    for (const s in this.extensions) this.extensions[s] === true && (i[s] = true);
    return Object.keys(i).length > 0 && (e.extensions = i), e;
  }
}
class Bu extends je {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new le(), this.projectionMatrix = new le(), this.projectionMatrixInverse = new le(), this.coordinateSystem = wi;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ki = new P(), of = new ht(), lf = new ht();
class In extends Bu {
  constructor(t = 50, e = 1, i = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = i, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = Xr * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const t = Math.tan(zr * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Xr * 2 * Math.atan(Math.tan(zr * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, i) {
    ki.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(ki.x, ki.y).multiplyScalar(-t / ki.z), ki.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(ki.x, ki.y).multiplyScalar(-t / ki.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, of, lf), e.subVectors(lf, of);
  }
  setViewOffset(t, e, i, s, r, a) {
    this.aspect = t / e, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(zr * 0.5 * this.fov) / this.zoom, i = 2 * e, s = this.aspect * i, r = -0.5 * s;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * s / l, e -= a.offsetY * i / c, s *= a.width / l, i *= a.height / c;
    }
    const o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - i, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const Ns = -90, Fs = 1;
class mm extends je {
  constructor(t, e, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new In(Ns, Fs, t, e);
    s.layers = this.layers, this.add(s);
    const r = new In(Ns, Fs, t, e);
    r.layers = this.layers, this.add(r);
    const a = new In(Ns, Fs, t, e);
    a.layers = this.layers, this.add(a);
    const o = new In(Ns, Fs, t, e);
    o.layers = this.layers, this.add(o);
    const l = new In(Ns, Fs, t, e);
    l.layers = this.layers, this.add(l);
    const c = new In(Ns, Fs, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [i, s, r, a, o, l] = e;
    for (const c of e) this.remove(c);
    if (t === wi) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === uo) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e) this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: i, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, l, c, h] = this.children, f = t.getRenderTarget(), u = t.getActiveCubeFace(), p = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = false;
    const x = i.texture.generateMipmaps;
    i.texture.generateMipmaps = false, t.setRenderTarget(i, 0, s), t.render(e, r), t.setRenderTarget(i, 1, s), t.render(e, a), t.setRenderTarget(i, 2, s), t.render(e, o), t.setRenderTarget(i, 3, s), t.render(e, l), t.setRenderTarget(i, 4, s), t.render(e, c), i.texture.generateMipmaps = x, t.setRenderTarget(i, 5, s), t.render(e, h), t.setRenderTarget(f, u, p), t.xr.enabled = g, i.texture.needsPMREMUpdate = true;
  }
}
class ku extends an {
  constructor(t, e, i, s, r, a, o, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : er, super(t, e, i, s, r, a, o, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class gm extends gs {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = true;
    const i = { width: t, height: t, depth: 1 }, s = [i, i, i, i, i, i];
    this.texture = new ku(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = true, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : false, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : ni;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const i = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, s = new We(5, 5, 5), r = new ze({ name: "CubemapFromEquirect", uniforms: rr(i.uniforms), vertexShader: i.vertexShader, fragmentShader: i.fragmentShader, side: yn, blending: Wi });
    r.uniforms.tEquirect.value = e;
    const a = new tt(s, r), o = e.minFilter;
    return e.minFilter === cs && (e.minFilter = ni), new mm(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, i, s) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++) t.setRenderTarget(this, a), t.clear(e, i, s);
    t.setRenderTarget(r);
  }
}
const fl = new P(), vm = new P(), xm = new re();
class bi {
  constructor(t = new P(1, 0, 0), e = 0) {
    this.isPlane = true, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, i, s) {
    return this.normal.set(t, e, i), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, i) {
    const s = fl.subVectors(i, e).cross(vm.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const i = t.delta(fl), s = this.normal.dot(i);
    if (s === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(i, r);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), i = this.distanceToPoint(t.end);
    return e < 0 && i > 0 || i < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const i = e || xm.getNormalMatrix(t), s = this.coplanarPoint(fl).applyMatrix4(t), r = this.normal.applyMatrix3(i).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ts = new Ss(), Oa = new P();
class th {
  constructor(t = new bi(), e = new bi(), i = new bi(), s = new bi(), r = new bi(), a = new bi()) {
    this.planes = [t, e, i, s, r, a];
  }
  set(t, e, i, s, r, a) {
    const o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(i), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    const e = this.planes;
    for (let i = 0; i < 6; i++) e[i].copy(t.planes[i]);
    return this;
  }
  setFromProjectionMatrix(t, e = wi) {
    const i = this.planes, s = t.elements, r = s[0], a = s[1], o = s[2], l = s[3], c = s[4], h = s[5], f = s[6], u = s[7], p = s[8], g = s[9], x = s[10], m = s[11], d = s[12], S = s[13], M = s[14], y = s[15];
    if (i[0].setComponents(l - r, u - c, m - p, y - d).normalize(), i[1].setComponents(l + r, u + c, m + p, y + d).normalize(), i[2].setComponents(l + a, u + h, m + g, y + S).normalize(), i[3].setComponents(l - a, u - h, m - g, y - S).normalize(), i[4].setComponents(l - o, u - f, m - x, y - M).normalize(), e === wi) i[5].setComponents(l + o, u + f, m + x, y + M).normalize();
    else if (e === uo) i[5].setComponents(o, f, x, M).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(ts);
  }
  intersectsSprite(t) {
    return ts.center.set(0, 0, 0), ts.radius = 0.7071067811865476, ts.applyMatrix4(t.matrixWorld), this.intersectsSphere(ts);
  }
  intersectsSphere(t) {
    const e = this.planes, i = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(i) < s) return false;
    return true;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let i = 0; i < 6; i++) {
      const s = e[i];
      if (Oa.x = s.normal.x > 0 ? t.max.x : t.min.x, Oa.y = s.normal.y > 0 ? t.max.y : t.min.y, Oa.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Oa) < 0) return false;
    }
    return true;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let i = 0; i < 6; i++) if (e[i].distanceToPoint(t) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function Gu() {
  let n = null, t = false, e = null, i = null;
  function s(r, a) {
    e(r, a), i = n.requestAnimationFrame(s);
  }
  return { start: function() {
    t !== true && e !== null && (i = n.requestAnimationFrame(s), t = true);
  }, stop: function() {
    n.cancelAnimationFrame(i), t = false;
  }, setAnimationLoop: function(r) {
    e = r;
  }, setContext: function(r) {
    n = r;
  } };
}
function _m(n) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, f = c.byteLength, u = n.createBuffer();
    n.bindBuffer(l, u), n.bufferData(l, c, h), o.onUploadCallback();
    let p;
    if (c instanceof Float32Array) p = n.FLOAT;
    else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? p = n.HALF_FLOAT : p = n.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) p = n.SHORT;
    else if (c instanceof Uint32Array) p = n.UNSIGNED_INT;
    else if (c instanceof Int32Array) p = n.INT;
    else if (c instanceof Int8Array) p = n.BYTE;
    else if (c instanceof Uint8Array) p = n.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) p = n.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: u, type: p, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: f };
  }
  function i(o, l, c) {
    const h = l.array, f = l.updateRanges;
    if (n.bindBuffer(c, o), f.length === 0) n.bufferSubData(c, 0, h);
    else {
      f.sort((p, g) => p.start - g.start);
      let u = 0;
      for (let p = 1; p < f.length; p++) {
        const g = f[u], x = f[p];
        x.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, x.start + x.count - g.start) : (++u, f[u] = x);
      }
      f.length = u + 1;
      for (let p = 0, g = f.length; p < g; p++) {
        const x = f[p];
        n.bufferSubData(c, x.start * h.BYTES_PER_ELEMENT, h, x.start, x.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = t.get(o);
    l && (n.deleteBuffer(l.buffer), t.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      const h = t.get(o);
      (!h || h.version < o.version) && t.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    const c = t.get(o);
    if (c === void 0) t.set(o, e(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(c.buffer, o, l), c.version = o.version;
    }
  }
  return { get: s, remove: r, update: a };
}
class Qt extends Re {
  constructor(t = 1, e = 1, i = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: i, heightSegments: s };
    const r = t / 2, a = e / 2, o = Math.floor(i), l = Math.floor(s), c = o + 1, h = l + 1, f = t / o, u = e / l, p = [], g = [], x = [], m = [];
    for (let d = 0; d < h; d++) {
      const S = d * u - a;
      for (let M = 0; M < c; M++) {
        const y = M * f - r;
        g.push(y, -S, 0), x.push(0, 0, 1), m.push(M / o), m.push(1 - d / l);
      }
    }
    for (let d = 0; d < l; d++) for (let S = 0; S < o; S++) {
      const M = S + c * d, y = S + c * (d + 1), I = S + 1 + c * (d + 1), A = S + 1 + c * d;
      p.push(M, y, A), p.push(y, I, A);
    }
    this.setIndex(p), this.setAttribute("position", new fe(g, 3)), this.setAttribute("normal", new fe(x, 3)), this.setAttribute("uv", new fe(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Qt(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var ym = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Mm = `#ifdef USE_ALPHAHASH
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
#endif`, Sm = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, bm = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, wm = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Em = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Tm = `#ifdef USE_AOMAP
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
#endif`, Am = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Cm = `#ifdef USE_BATCHING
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
#endif`, Rm = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Pm = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Im = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Lm = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Um = `#ifdef USE_IRIDESCENCE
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
#endif`, Dm = `#ifdef USE_BUMPMAP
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
#endif`, Om = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Nm = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Fm = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, zm = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Bm = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, km = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Gm = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Vm = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Hm = `#define PI 3.141592653589793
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
} // validated`, Wm = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Xm = `vec3 transformedNormal = objectNormal;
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
#endif`, qm = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Ym = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, $m = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, jm = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Zm = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Jm = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Km = `#ifdef USE_ENVMAP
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
#endif`, Qm = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, t0 = `#ifdef USE_ENVMAP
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
#endif`, e0 = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, n0 = `#ifdef USE_ENVMAP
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
#endif`, i0 = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, s0 = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, r0 = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, a0 = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, o0 = `#ifdef USE_GRADIENTMAP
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
}`, l0 = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, c0 = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, h0 = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, f0 = `uniform bool receiveShadow;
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
#endif`, u0 = `#ifdef USE_ENVMAP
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
#endif`, d0 = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, p0 = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, m0 = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, g0 = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, v0 = `PhysicalMaterial material;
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
#endif`, x0 = `struct PhysicalMaterial {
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
}`, _0 = `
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
#endif`, y0 = `#if defined( RE_IndirectDiffuse )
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
#endif`, M0 = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, S0 = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, b0 = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, w0 = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, E0 = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, T0 = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, A0 = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, C0 = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, R0 = `#if defined( USE_POINTS_UV )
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
#endif`, P0 = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, I0 = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, L0 = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, U0 = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, D0 = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, O0 = `#ifdef USE_MORPHTARGETS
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
#endif`, N0 = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, F0 = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, z0 = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, B0 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, k0 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, G0 = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, V0 = `#ifdef USE_NORMALMAP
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
#endif`, H0 = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, W0 = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, X0 = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, q0 = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Y0 = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, $0 = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, j0 = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Z0 = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, J0 = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, K0 = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Q0 = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, tg = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, eg = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, ng = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, ig = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, sg = `float getShadowMask() {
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
}`, rg = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, ag = `#ifdef USE_SKINNING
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
#endif`, og = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, lg = `#ifdef USE_SKINNING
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
#endif`, cg = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, hg = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, fg = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, ug = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, dg = `#ifdef USE_TRANSMISSION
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
#endif`, pg = `#ifdef USE_TRANSMISSION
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
#endif`, mg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, gg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, vg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, xg = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const _g = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, yg = `uniform sampler2D t2D;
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
}`, Mg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Sg = `#ifdef ENVMAP_TYPE_CUBE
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
}`, bg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, wg = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Eg = `#include <common>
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
}`, Tg = `#if DEPTH_PACKING == 3200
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
}`, Ag = `#define DISTANCE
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
}`, Cg = `#define DISTANCE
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
}`, Rg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Pg = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Ig = `uniform float scale;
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
}`, Lg = `uniform vec3 diffuse;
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
}`, Ug = `#include <common>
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
}`, Dg = `uniform vec3 diffuse;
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
}`, Og = `#define LAMBERT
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
}`, Ng = `#define LAMBERT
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
}`, Fg = `#define MATCAP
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
}`, zg = `#define MATCAP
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
}`, Bg = `#define NORMAL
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
}`, kg = `#define NORMAL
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
}`, Gg = `#define PHONG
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
}`, Vg = `#define PHONG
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
}`, Hg = `#define STANDARD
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
}`, Wg = `#define STANDARD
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
}`, Xg = `#define TOON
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
}`, qg = `#define TOON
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
}`, Yg = `uniform float size;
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
}`, $g = `uniform vec3 diffuse;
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
}`, jg = `#include <common>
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
}`, Zg = `uniform vec3 color;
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
}`, Jg = `uniform float rotation;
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
}`, Kg = `uniform vec3 diffuse;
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
}`, oe = { alphahash_fragment: ym, alphahash_pars_fragment: Mm, alphamap_fragment: Sm, alphamap_pars_fragment: bm, alphatest_fragment: wm, alphatest_pars_fragment: Em, aomap_fragment: Tm, aomap_pars_fragment: Am, batching_pars_vertex: Cm, batching_vertex: Rm, begin_vertex: Pm, beginnormal_vertex: Im, bsdfs: Lm, iridescence_fragment: Um, bumpmap_pars_fragment: Dm, clipping_planes_fragment: Om, clipping_planes_pars_fragment: Nm, clipping_planes_pars_vertex: Fm, clipping_planes_vertex: zm, color_fragment: Bm, color_pars_fragment: km, color_pars_vertex: Gm, color_vertex: Vm, common: Hm, cube_uv_reflection_fragment: Wm, defaultnormal_vertex: Xm, displacementmap_pars_vertex: qm, displacementmap_vertex: Ym, emissivemap_fragment: $m, emissivemap_pars_fragment: jm, colorspace_fragment: Zm, colorspace_pars_fragment: Jm, envmap_fragment: Km, envmap_common_pars_fragment: Qm, envmap_pars_fragment: t0, envmap_pars_vertex: e0, envmap_physical_pars_fragment: u0, envmap_vertex: n0, fog_vertex: i0, fog_pars_vertex: s0, fog_fragment: r0, fog_pars_fragment: a0, gradientmap_pars_fragment: o0, lightmap_pars_fragment: l0, lights_lambert_fragment: c0, lights_lambert_pars_fragment: h0, lights_pars_begin: f0, lights_toon_fragment: d0, lights_toon_pars_fragment: p0, lights_phong_fragment: m0, lights_phong_pars_fragment: g0, lights_physical_fragment: v0, lights_physical_pars_fragment: x0, lights_fragment_begin: _0, lights_fragment_maps: y0, lights_fragment_end: M0, logdepthbuf_fragment: S0, logdepthbuf_pars_fragment: b0, logdepthbuf_pars_vertex: w0, logdepthbuf_vertex: E0, map_fragment: T0, map_pars_fragment: A0, map_particle_fragment: C0, map_particle_pars_fragment: R0, metalnessmap_fragment: P0, metalnessmap_pars_fragment: I0, morphinstance_vertex: L0, morphcolor_vertex: U0, morphnormal_vertex: D0, morphtarget_pars_vertex: O0, morphtarget_vertex: N0, normal_fragment_begin: F0, normal_fragment_maps: z0, normal_pars_fragment: B0, normal_pars_vertex: k0, normal_vertex: G0, normalmap_pars_fragment: V0, clearcoat_normal_fragment_begin: H0, clearcoat_normal_fragment_maps: W0, clearcoat_pars_fragment: X0, iridescence_pars_fragment: q0, opaque_fragment: Y0, packing: $0, premultiplied_alpha_fragment: j0, project_vertex: Z0, dithering_fragment: J0, dithering_pars_fragment: K0, roughnessmap_fragment: Q0, roughnessmap_pars_fragment: tg, shadowmap_pars_fragment: eg, shadowmap_pars_vertex: ng, shadowmap_vertex: ig, shadowmask_pars_fragment: sg, skinbase_vertex: rg, skinning_pars_vertex: ag, skinning_vertex: og, skinnormal_vertex: lg, specularmap_fragment: cg, specularmap_pars_fragment: hg, tonemapping_fragment: fg, tonemapping_pars_fragment: ug, transmission_fragment: dg, transmission_pars_fragment: pg, uv_pars_fragment: mg, uv_pars_vertex: gg, uv_vertex: vg, worldpos_vertex: xg, background_vert: _g, background_frag: yg, backgroundCube_vert: Mg, backgroundCube_frag: Sg, cube_vert: bg, cube_frag: wg, depth_vert: Eg, depth_frag: Tg, distanceRGBA_vert: Ag, distanceRGBA_frag: Cg, equirect_vert: Rg, equirect_frag: Pg, linedashed_vert: Ig, linedashed_frag: Lg, meshbasic_vert: Ug, meshbasic_frag: Dg, meshlambert_vert: Og, meshlambert_frag: Ng, meshmatcap_vert: Fg, meshmatcap_frag: zg, meshnormal_vert: Bg, meshnormal_frag: kg, meshphong_vert: Gg, meshphong_frag: Vg, meshphysical_vert: Hg, meshphysical_frag: Wg, meshtoon_vert: Xg, meshtoon_frag: qg, points_vert: Yg, points_frag: $g, shadow_vert: jg, shadow_frag: Zg, sprite_vert: Jg, sprite_frag: Kg }, At = { common: { diffuse: { value: new Lt(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new re() }, alphaMap: { value: null }, alphaMapTransform: { value: new re() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new re() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new re() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new re() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new re() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new re() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new re() }, normalScale: { value: new ht(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new re() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new re() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new re() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new re() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Lt(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Lt(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new re() }, alphaTest: { value: 0 }, uvTransform: { value: new re() } }, sprite: { diffuse: { value: new Lt(16777215) }, opacity: { value: 1 }, center: { value: new ht(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new re() }, alphaMap: { value: null }, alphaMapTransform: { value: new re() }, alphaTest: { value: 0 } } }, ei = { basic: { uniforms: pn([At.common, At.specularmap, At.envmap, At.aomap, At.lightmap, At.fog]), vertexShader: oe.meshbasic_vert, fragmentShader: oe.meshbasic_frag }, lambert: { uniforms: pn([At.common, At.specularmap, At.envmap, At.aomap, At.lightmap, At.emissivemap, At.bumpmap, At.normalmap, At.displacementmap, At.fog, At.lights, { emissive: { value: new Lt(0) } }]), vertexShader: oe.meshlambert_vert, fragmentShader: oe.meshlambert_frag }, phong: { uniforms: pn([At.common, At.specularmap, At.envmap, At.aomap, At.lightmap, At.emissivemap, At.bumpmap, At.normalmap, At.displacementmap, At.fog, At.lights, { emissive: { value: new Lt(0) }, specular: { value: new Lt(1118481) }, shininess: { value: 30 } }]), vertexShader: oe.meshphong_vert, fragmentShader: oe.meshphong_frag }, standard: { uniforms: pn([At.common, At.envmap, At.aomap, At.lightmap, At.emissivemap, At.bumpmap, At.normalmap, At.displacementmap, At.roughnessmap, At.metalnessmap, At.fog, At.lights, { emissive: { value: new Lt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: oe.meshphysical_vert, fragmentShader: oe.meshphysical_frag }, toon: { uniforms: pn([At.common, At.aomap, At.lightmap, At.emissivemap, At.bumpmap, At.normalmap, At.displacementmap, At.gradientmap, At.fog, At.lights, { emissive: { value: new Lt(0) } }]), vertexShader: oe.meshtoon_vert, fragmentShader: oe.meshtoon_frag }, matcap: { uniforms: pn([At.common, At.bumpmap, At.normalmap, At.displacementmap, At.fog, { matcap: { value: null } }]), vertexShader: oe.meshmatcap_vert, fragmentShader: oe.meshmatcap_frag }, points: { uniforms: pn([At.points, At.fog]), vertexShader: oe.points_vert, fragmentShader: oe.points_frag }, dashed: { uniforms: pn([At.common, At.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: oe.linedashed_vert, fragmentShader: oe.linedashed_frag }, depth: { uniforms: pn([At.common, At.displacementmap]), vertexShader: oe.depth_vert, fragmentShader: oe.depth_frag }, normal: { uniforms: pn([At.common, At.bumpmap, At.normalmap, At.displacementmap, { opacity: { value: 1 } }]), vertexShader: oe.meshnormal_vert, fragmentShader: oe.meshnormal_frag }, sprite: { uniforms: pn([At.sprite, At.fog]), vertexShader: oe.sprite_vert, fragmentShader: oe.sprite_frag }, background: { uniforms: { uvTransform: { value: new re() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: oe.background_vert, fragmentShader: oe.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new re() } }, vertexShader: oe.backgroundCube_vert, fragmentShader: oe.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: oe.cube_vert, fragmentShader: oe.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: oe.equirect_vert, fragmentShader: oe.equirect_frag }, distanceRGBA: { uniforms: pn([At.common, At.displacementmap, { referencePosition: { value: new P() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: oe.distanceRGBA_vert, fragmentShader: oe.distanceRGBA_frag }, shadow: { uniforms: pn([At.lights, At.fog, { color: { value: new Lt(0) }, opacity: { value: 1 } }]), vertexShader: oe.shadow_vert, fragmentShader: oe.shadow_frag } };
ei.physical = { uniforms: pn([ei.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new re() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new re() }, clearcoatNormalScale: { value: new ht(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new re() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new re() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new re() }, sheen: { value: 0 }, sheenColor: { value: new Lt(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new re() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new re() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new re() }, transmissionSamplerSize: { value: new ht() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new re() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Lt(0) }, specularColor: { value: new Lt(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new re() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new re() }, anisotropyVector: { value: new ht() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new re() } }]), vertexShader: oe.meshphysical_vert, fragmentShader: oe.meshphysical_frag };
const Na = { r: 0, b: 0, g: 0 }, es = new _n(), Qg = new le();
function tv(n, t, e, i, s, r, a) {
  const o = new Lt(0);
  let l = r === true ? 0 : 1, c, h, f = null, u = 0, p = null;
  function g(S) {
    let M = S.isScene === true ? S.background : null;
    return M && M.isTexture && (M = (S.backgroundBlurriness > 0 ? e : t).get(M)), M;
  }
  function x(S) {
    let M = false;
    const y = g(S);
    y === null ? d(o, l) : y && y.isColor && (d(y, 1), M = true);
    const I = n.xr.getEnvironmentBlendMode();
    I === "additive" ? i.buffers.color.setClear(0, 0, 0, 1, a) : I === "alpha-blend" && i.buffers.color.setClear(0, 0, 0, 0, a), (n.autoClear || M) && (i.buffers.depth.setTest(true), i.buffers.depth.setMask(true), i.buffers.color.setMask(true), n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil));
  }
  function m(S, M) {
    const y = g(M);
    y && (y.isCubeTexture || y.mapping === Co) ? (h === void 0 && (h = new tt(new We(1, 1, 1), new ze({ name: "BackgroundCubeMaterial", uniforms: rr(ei.backgroundCube.uniforms), vertexShader: ei.backgroundCube.vertexShader, fragmentShader: ei.backgroundCube.fragmentShader, side: yn, depthTest: false, depthWrite: false, fog: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(I, A, R) {
      this.matrixWorld.copyPosition(R.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), s.update(h)), es.copy(M.backgroundRotation), es.x *= -1, es.y *= -1, es.z *= -1, y.isCubeTexture && y.isRenderTargetTexture === false && (es.y *= -1, es.z *= -1), h.material.uniforms.envMap.value = y, h.material.uniforms.flipEnvMap.value = y.isCubeTexture && y.isRenderTargetTexture === false ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = M.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(es)), h.material.toneMapped = pe.getTransfer(y.colorSpace) !== Te, (f !== y || u !== y.version || p !== n.toneMapping) && (h.material.needsUpdate = true, f = y, u = y.version, p = n.toneMapping), h.layers.enableAll(), S.unshift(h, h.geometry, h.material, 0, 0, null)) : y && y.isTexture && (c === void 0 && (c = new tt(new Qt(2, 2), new ze({ name: "BackgroundMaterial", uniforms: rr(ei.background.uniforms), vertexShader: ei.background.vertexShader, fragmentShader: ei.background.fragmentShader, side: Yi, depthTest: false, depthWrite: false, fog: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), s.update(c)), c.material.uniforms.t2D.value = y, c.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, c.material.toneMapped = pe.getTransfer(y.colorSpace) !== Te, y.matrixAutoUpdate === true && y.updateMatrix(), c.material.uniforms.uvTransform.value.copy(y.matrix), (f !== y || u !== y.version || p !== n.toneMapping) && (c.material.needsUpdate = true, f = y, u = y.version, p = n.toneMapping), c.layers.enableAll(), S.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function d(S, M) {
    S.getRGB(Na, zu(n)), i.buffers.color.setClear(Na.r, Na.g, Na.b, M, a);
  }
  return { getClearColor: function() {
    return o;
  }, setClearColor: function(S, M = 1) {
    o.set(S), l = M, d(o, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(S) {
    l = S, d(o, l);
  }, render: x, addToRenderList: m };
}
function ev(n, t) {
  const e = n.getParameter(n.MAX_VERTEX_ATTRIBS), i = {}, s = u(null);
  let r = s, a = false;
  function o(w, D, H, W, $) {
    let st = false;
    const Z = f(W, H, D);
    r !== Z && (r = Z, c(r.object)), st = p(w, W, H, $), st && g(w, W, H, $), $ !== null && t.update($, n.ELEMENT_ARRAY_BUFFER), (st || a) && (a = false, y(w, D, H, W), $ !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, t.get($).buffer));
  }
  function l() {
    return n.createVertexArray();
  }
  function c(w) {
    return n.bindVertexArray(w);
  }
  function h(w) {
    return n.deleteVertexArray(w);
  }
  function f(w, D, H) {
    const W = H.wireframe === true;
    let $ = i[w.id];
    $ === void 0 && ($ = {}, i[w.id] = $);
    let st = $[D.id];
    st === void 0 && (st = {}, $[D.id] = st);
    let Z = st[W];
    return Z === void 0 && (Z = u(l()), st[W] = Z), Z;
  }
  function u(w) {
    const D = [], H = [], W = [];
    for (let $ = 0; $ < e; $++) D[$] = 0, H[$] = 0, W[$] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: D, enabledAttributes: H, attributeDivisors: W, object: w, attributes: {}, index: null };
  }
  function p(w, D, H, W) {
    const $ = r.attributes, st = D.attributes;
    let Z = 0;
    const ft = H.getAttributes();
    for (const K in ft) if (ft[K].location >= 0) {
      const Ct = $[K];
      let Ut = st[K];
      if (Ut === void 0 && (K === "instanceMatrix" && w.instanceMatrix && (Ut = w.instanceMatrix), K === "instanceColor" && w.instanceColor && (Ut = w.instanceColor)), Ct === void 0 || Ct.attribute !== Ut || Ut && Ct.data !== Ut.data) return true;
      Z++;
    }
    return r.attributesNum !== Z || r.index !== W;
  }
  function g(w, D, H, W) {
    const $ = {}, st = D.attributes;
    let Z = 0;
    const ft = H.getAttributes();
    for (const K in ft) if (ft[K].location >= 0) {
      let Ct = st[K];
      Ct === void 0 && (K === "instanceMatrix" && w.instanceMatrix && (Ct = w.instanceMatrix), K === "instanceColor" && w.instanceColor && (Ct = w.instanceColor));
      const Ut = {};
      Ut.attribute = Ct, Ct && Ct.data && (Ut.data = Ct.data), $[K] = Ut, Z++;
    }
    r.attributes = $, r.attributesNum = Z, r.index = W;
  }
  function x() {
    const w = r.newAttributes;
    for (let D = 0, H = w.length; D < H; D++) w[D] = 0;
  }
  function m(w) {
    d(w, 0);
  }
  function d(w, D) {
    const H = r.newAttributes, W = r.enabledAttributes, $ = r.attributeDivisors;
    H[w] = 1, W[w] === 0 && (n.enableVertexAttribArray(w), W[w] = 1), $[w] !== D && (n.vertexAttribDivisor(w, D), $[w] = D);
  }
  function S() {
    const w = r.newAttributes, D = r.enabledAttributes;
    for (let H = 0, W = D.length; H < W; H++) D[H] !== w[H] && (n.disableVertexAttribArray(H), D[H] = 0);
  }
  function M(w, D, H, W, $, st, Z) {
    Z === true ? n.vertexAttribIPointer(w, D, H, $, st) : n.vertexAttribPointer(w, D, H, W, $, st);
  }
  function y(w, D, H, W) {
    x();
    const $ = W.attributes, st = H.getAttributes(), Z = D.defaultAttributeValues;
    for (const ft in st) {
      const K = st[ft];
      if (K.location >= 0) {
        let St = $[ft];
        if (St === void 0 && (ft === "instanceMatrix" && w.instanceMatrix && (St = w.instanceMatrix), ft === "instanceColor" && w.instanceColor && (St = w.instanceColor)), St !== void 0) {
          const Ct = St.normalized, Ut = St.itemSize, Jt = t.get(St);
          if (Jt === void 0) continue;
          const ue = Jt.buffer, it = Jt.type, gt = Jt.bytesPerElement, Ft = it === n.INT || it === n.UNSIGNED_INT || St.gpuType === Xc;
          if (St.isInterleavedBufferAttribute) {
            const xt = St.data, qt = xt.stride, Kt = St.offset;
            if (xt.isInstancedInterleavedBuffer) {
              for (let Zt = 0; Zt < K.locationSize; Zt++) d(K.location + Zt, xt.meshPerAttribute);
              w.isInstancedMesh !== true && W._maxInstanceCount === void 0 && (W._maxInstanceCount = xt.meshPerAttribute * xt.count);
            } else for (let Zt = 0; Zt < K.locationSize; Zt++) m(K.location + Zt);
            n.bindBuffer(n.ARRAY_BUFFER, ue);
            for (let Zt = 0; Zt < K.locationSize; Zt++) M(K.location + Zt, Ut / K.locationSize, it, Ct, qt * gt, (Kt + Ut / K.locationSize * Zt) * gt, Ft);
          } else {
            if (St.isInstancedBufferAttribute) {
              for (let xt = 0; xt < K.locationSize; xt++) d(K.location + xt, St.meshPerAttribute);
              w.isInstancedMesh !== true && W._maxInstanceCount === void 0 && (W._maxInstanceCount = St.meshPerAttribute * St.count);
            } else for (let xt = 0; xt < K.locationSize; xt++) m(K.location + xt);
            n.bindBuffer(n.ARRAY_BUFFER, ue);
            for (let xt = 0; xt < K.locationSize; xt++) M(K.location + xt, Ut / K.locationSize, it, Ct, Ut * gt, Ut / K.locationSize * xt * gt, Ft);
          }
        } else if (Z !== void 0) {
          const Ct = Z[ft];
          if (Ct !== void 0) switch (Ct.length) {
            case 2:
              n.vertexAttrib2fv(K.location, Ct);
              break;
            case 3:
              n.vertexAttrib3fv(K.location, Ct);
              break;
            case 4:
              n.vertexAttrib4fv(K.location, Ct);
              break;
            default:
              n.vertexAttrib1fv(K.location, Ct);
          }
        }
      }
    }
    S();
  }
  function I() {
    L();
    for (const w in i) {
      const D = i[w];
      for (const H in D) {
        const W = D[H];
        for (const $ in W) h(W[$].object), delete W[$];
        delete D[H];
      }
      delete i[w];
    }
  }
  function A(w) {
    if (i[w.id] === void 0) return;
    const D = i[w.id];
    for (const H in D) {
      const W = D[H];
      for (const $ in W) h(W[$].object), delete W[$];
      delete D[H];
    }
    delete i[w.id];
  }
  function R(w) {
    for (const D in i) {
      const H = i[D];
      if (H[w.id] === void 0) continue;
      const W = H[w.id];
      for (const $ in W) h(W[$].object), delete W[$];
      delete H[w.id];
    }
  }
  function L() {
    E(), a = true, r !== s && (r = s, c(r.object));
  }
  function E() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: o, reset: L, resetDefaultState: E, dispose: I, releaseStatesOfGeometry: A, releaseStatesOfProgram: R, initAttributes: x, enableAttribute: m, disableUnusedAttributes: S };
}
function nv(n, t, e) {
  let i;
  function s(c) {
    i = c;
  }
  function r(c, h) {
    n.drawArrays(i, c, h), e.update(h, i, 1);
  }
  function a(c, h, f) {
    f !== 0 && (n.drawArraysInstanced(i, c, h, f), e.update(h, i, f));
  }
  function o(c, h, f) {
    if (f === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, c, 0, h, 0, f);
    let p = 0;
    for (let g = 0; g < f; g++) p += h[g];
    e.update(p, i, 1);
  }
  function l(c, h, f, u) {
    if (f === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null) for (let g = 0; g < c.length; g++) a(c[g], h[g], u[g]);
    else {
      p.multiDrawArraysInstancedWEBGL(i, c, 0, h, 0, u, 0, f);
      let g = 0;
      for (let x = 0; x < f; x++) g += h[x] * u[x];
      e.update(g, i, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function iv(n, t, e, i) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === true) {
      const R = t.get("EXT_texture_filter_anisotropic");
      s = n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(R) {
    return !(R !== jn && i.convert(R) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    const L = R === sa && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(R !== Pi && i.convert(R) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE) && R !== ii && !L);
  }
  function l(R) {
    if (R === "highp") {
      if (n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.HIGH_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.HIGH_FLOAT).precision > 0) return "highp";
      R = "mediump";
    }
    return R === "mediump" && n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.MEDIUM_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const f = e.logarithmicDepthBuffer === true, u = e.reverseDepthBuffer === true && t.has("EXT_clip_control"), p = n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS), g = n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS), x = n.getParameter(n.MAX_TEXTURE_SIZE), m = n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE), d = n.getParameter(n.MAX_VERTEX_ATTRIBS), S = n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS), M = n.getParameter(n.MAX_VARYING_VECTORS), y = n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS), I = g > 0, A = n.getParameter(n.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: f, reverseDepthBuffer: u, maxTextures: p, maxVertexTextures: g, maxTextureSize: x, maxCubemapSize: m, maxAttributes: d, maxVertexUniforms: S, maxVaryings: M, maxFragmentUniforms: y, vertexTextures: I, maxSamples: A };
}
function sv(n) {
  const t = this;
  let e = null, i = 0, s = false, r = false;
  const a = new bi(), o = new re(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(f, u) {
    const p = f.length !== 0 || u || i !== 0 || s;
    return s = u, i = f.length, p;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(f, u) {
    e = h(f, u, 0);
  }, this.setState = function(f, u, p) {
    const g = f.clippingPlanes, x = f.clipIntersection, m = f.clipShadows, d = n.get(f);
    if (!s || g === null || g.length === 0 || r && !m) r ? h(null) : c();
    else {
      const S = r ? 0 : i, M = S * 4;
      let y = d.clippingState || null;
      l.value = y, y = h(g, u, M, p);
      for (let I = 0; I !== M; ++I) y[I] = e[I];
      d.clippingState = y, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += S;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = i > 0), t.numPlanes = i, t.numIntersection = 0;
  }
  function h(f, u, p, g) {
    const x = f !== null ? f.length : 0;
    let m = null;
    if (x !== 0) {
      if (m = l.value, g !== true || m === null) {
        const d = p + x * 4, S = u.matrixWorldInverse;
        o.getNormalMatrix(S), (m === null || m.length < d) && (m = new Float32Array(d));
        for (let M = 0, y = p; M !== x; ++M, y += 4) a.copy(f[M]).applyMatrix4(S, o), a.normal.toArray(m, y), m[y + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = true;
    }
    return t.numPlanes = x, t.numIntersection = 0, m;
  }
}
function rv(n) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === ql ? a.mapping = er : o === Yl && (a.mapping = nr), a;
  }
  function i(a) {
    if (a && a.isTexture) {
      const o = a.mapping;
      if (o === ql || o === Yl) if (t.has(a)) {
        const l = t.get(a).texture;
        return e(l, a.mapping);
      } else {
        const l = a.image;
        if (l && l.height > 0) {
          const c = new gm(l.height);
          return c.fromEquirectangularTexture(n, a), t.set(a, c), a.addEventListener("dispose", s), e(c.texture, a.mapping);
        } else return null;
      }
    }
    return a;
  }
  function s(a) {
    const o = a.target;
    o.removeEventListener("dispose", s);
    const l = t.get(o);
    l !== void 0 && (t.delete(o), l.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: i, dispose: r };
}
class Vu extends Bu {
  constructor(t = -1, e = 1, i = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = i, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, i, s, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = i - t, a = i + t, o = s + e, l = s - e;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
const qs = 4, cf = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], os = 20, ul = new Vu(), hf = new Lt();
let dl = null, pl = 0, ml = 0, gl = false;
const is = (1 + Math.sqrt(5)) / 2, zs = 1 / is, ff = [new P(-is, zs, 0), new P(is, zs, 0), new P(-zs, 0, is), new P(zs, 0, is), new P(0, is, -zs), new P(0, is, zs), new P(-1, 1, -1), new P(1, 1, -1), new P(-1, 1, 1), new P(1, 1, 1)];
class uf {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(t, e = 0, i = 0.1, s = 100) {
    dl = this._renderer.getRenderTarget(), pl = this._renderer.getActiveCubeFace(), ml = this._renderer.getActiveMipmapLevel(), gl = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = true, this._sceneToCubeUV(t, i, s, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = mf(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = pf(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(dl, pl, ml), this._renderer.xr.enabled = gl, t.scissorTest = false, Fa(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === er || t.mapping === nr ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), dl = this._renderer.getRenderTarget(), pl = this._renderer.getActiveCubeFace(), ml = this._renderer.getActiveMipmapLevel(), gl = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
    const i = e || this._allocateTargets();
    return this._textureToCubeUV(t, i), this._applyPMREM(i), this._cleanup(i), i;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, i = { magFilter: ni, minFilter: ni, generateMipmaps: false, type: sa, format: jn, colorSpace: ur, depthBuffer: false }, s = df(t, e, i);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = df(t, e, i);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = av(r)), this._blurMaterial = ov(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new tt(this._lodPlanes[0], t);
    this._renderer.compile(e, ul);
  }
  _sceneToCubeUV(t, e, i, s) {
    const o = new In(90, 1, e, i), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, f = h.autoClear, u = h.toneMapping;
    h.getClearColor(hf), h.toneMapping = Xi, h.autoClear = false;
    const p = new Gt({ name: "PMREM.Background", side: yn, depthWrite: false, depthTest: false }), g = new tt(new We(), p);
    let x = false;
    const m = t.background;
    m ? m.isColor && (p.color.copy(m), t.background = null, x = true) : (p.color.copy(hf), x = true);
    for (let d = 0; d < 6; d++) {
      const S = d % 3;
      S === 0 ? (o.up.set(0, l[d], 0), o.lookAt(c[d], 0, 0)) : S === 1 ? (o.up.set(0, 0, l[d]), o.lookAt(0, c[d], 0)) : (o.up.set(0, l[d], 0), o.lookAt(0, 0, c[d]));
      const M = this._cubeSize;
      Fa(s, S * M, d > 2 ? M : 0, M, M), h.setRenderTarget(s), x && h.render(g, o), h.render(t, o);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = u, h.autoClear = f, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const i = this._renderer, s = t.mapping === er || t.mapping === nr;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = mf()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = pf());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, a = new tt(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    Fa(e, 0, 0, 3 * l, 2 * l), i.setRenderTarget(e), i.render(a, ul);
  }
  _applyPMREM(t) {
    const e = this._renderer, i = e.autoClear;
    e.autoClear = false;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = ff[(s - r - 1) % ff.length];
      this._blur(t, r - 1, r, a, o);
    }
    e.autoClear = i;
  }
  _blur(t, e, i, s, r) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(t, a, e, i, s, "latitudinal", r), this._halfBlur(a, t, i, i, s, "longitudinal", r);
  }
  _halfBlur(t, e, i, s, r, a, o) {
    const l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    const h = 3, f = new tt(this._lodPlanes[s], c), u = c.uniforms, p = this._sizeLods[i] - 1, g = isFinite(r) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * os - 1), x = r / g, m = isFinite(r) ? 1 + Math.floor(h * x) : os;
    m > os && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);
    const d = [];
    let S = 0;
    for (let R = 0; R < os; ++R) {
      const L = R / x, E = Math.exp(-L * L / 2);
      d.push(E), R === 0 ? S += E : R < m && (S += 2 * E);
    }
    for (let R = 0; R < d.length; R++) d[R] = d[R] / S;
    u.envMap.value = t.texture, u.samples.value = m, u.weights.value = d, u.latitudinal.value = a === "latitudinal", o && (u.poleAxis.value = o);
    const { _lodMax: M } = this;
    u.dTheta.value = g, u.mipInt.value = M - i;
    const y = this._sizeLods[s], I = 3 * y * (s > M - qs ? s - M + qs : 0), A = 4 * (this._cubeSize - y);
    Fa(e, I, A, 3 * y, 2 * y), l.setRenderTarget(e), l.render(f, ul);
  }
}
function av(n) {
  const t = [], e = [], i = [];
  let s = n;
  const r = n - qs + 1 + cf.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, s);
    e.push(o);
    let l = 1 / o;
    a > n - qs ? l = cf[a - n + qs - 1] : a === 0 && (l = 0), i.push(l);
    const c = 1 / (o - 2), h = -c, f = 1 + c, u = [h, h, f, h, f, f, h, h, f, f, h, f], p = 6, g = 6, x = 3, m = 2, d = 1, S = new Float32Array(x * g * p), M = new Float32Array(m * g * p), y = new Float32Array(d * g * p);
    for (let A = 0; A < p; A++) {
      const R = A % 3 * 2 / 3 - 1, L = A > 2 ? 0 : -1, E = [R, L, 0, R + 2 / 3, L, 0, R + 2 / 3, L + 1, 0, R, L, 0, R + 2 / 3, L + 1, 0, R, L + 1, 0];
      S.set(E, x * g * A), M.set(u, m * g * A);
      const w = [A, A, A, A, A, A];
      y.set(w, d * g * A);
    }
    const I = new Re();
    I.setAttribute("position", new qe(S, x)), I.setAttribute("uv", new qe(M, m)), I.setAttribute("faceIndex", new qe(y, d)), t.push(I), s > qs && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: i };
}
function df(n, t, e) {
  const i = new gs(n, t, e);
  return i.texture.mapping = Co, i.texture.name = "PMREM.cubeUv", i.scissorTest = true, i;
}
function Fa(n, t, e, i, s) {
  n.viewport.set(t, e, i, s), n.scissor.set(t, e, i, s);
}
function ov(n, t, e) {
  const i = new Float32Array(os), s = new P(0, 1, 0);
  return new ze({ name: "SphericalGaussianBlur", defines: { n: os, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${n}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: i }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: s } }, vertexShader: eh(), fragmentShader: `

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
		`, blending: Wi, depthTest: false, depthWrite: false });
}
function pf() {
  return new ze({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: eh(), fragmentShader: `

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
		`, blending: Wi, depthTest: false, depthWrite: false });
}
function mf() {
  return new ze({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: eh(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: Wi, depthTest: false, depthWrite: false });
}
function eh() {
  return `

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
	`;
}
function lv(n) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function i(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === ql || l === Yl, h = l === er || l === nr;
      if (c || h) {
        let f = t.get(o);
        const u = f !== void 0 ? f.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== u) return e === null && (e = new uf(n)), f = c ? e.fromEquirectangular(o, f) : e.fromCubemap(o, f), f.texture.pmremVersion = o.pmremVersion, t.set(o, f), f.texture;
        if (f !== void 0) return f.texture;
        {
          const p = o.image;
          return c && p && p.height > 0 || h && p && s(p) ? (e === null && (e = new uf(n)), f = c ? e.fromEquirectangular(o) : e.fromCubemap(o), f.texture.pmremVersion = o.pmremVersion, t.set(o, f), o.addEventListener("dispose", r), f.texture) : null;
        }
      }
    }
    return o;
  }
  function s(o) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++) o[h] !== void 0 && l++;
    return l === c;
  }
  function r(o) {
    const l = o.target;
    l.removeEventListener("dispose", r);
    const c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function a() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return { get: i, dispose: a };
}
function cv(n) {
  const t = {};
  function e(i) {
    if (t[i] !== void 0) return t[i];
    let s;
    switch (i) {
      case "WEBGL_depth_texture":
        s = n.getExtension("WEBGL_depth_texture") || n.getExtension("MOZ_WEBGL_depth_texture") || n.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = n.getExtension("EXT_texture_filter_anisotropic") || n.getExtension("MOZ_EXT_texture_filter_anisotropic") || n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = n.getExtension("WEBGL_compressed_texture_s3tc") || n.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = n.getExtension("WEBGL_compressed_texture_pvrtc") || n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = n.getExtension(i);
    }
    return t[i] = s, s;
  }
  return { has: function(i) {
    return e(i) !== null;
  }, init: function() {
    e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
  }, get: function(i) {
    const s = e(i);
    return s === null && Dr("THREE.WebGLRenderer: " + i + " extension not supported."), s;
  } };
}
function hv(n, t, e, i) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(f) {
    const u = f.target;
    u.index !== null && t.remove(u.index);
    for (const g in u.attributes) t.remove(u.attributes[g]);
    for (const g in u.morphAttributes) {
      const x = u.morphAttributes[g];
      for (let m = 0, d = x.length; m < d; m++) t.remove(x[m]);
    }
    u.removeEventListener("dispose", a), delete s[u.id];
    const p = r.get(u);
    p && (t.remove(p), r.delete(u)), i.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === true && delete u._maxInstanceCount, e.memory.geometries--;
  }
  function o(f, u) {
    return s[u.id] === true || (u.addEventListener("dispose", a), s[u.id] = true, e.memory.geometries++), u;
  }
  function l(f) {
    const u = f.attributes;
    for (const g in u) t.update(u[g], n.ARRAY_BUFFER);
    const p = f.morphAttributes;
    for (const g in p) {
      const x = p[g];
      for (let m = 0, d = x.length; m < d; m++) t.update(x[m], n.ARRAY_BUFFER);
    }
  }
  function c(f) {
    const u = [], p = f.index, g = f.attributes.position;
    let x = 0;
    if (p !== null) {
      const S = p.array;
      x = p.version;
      for (let M = 0, y = S.length; M < y; M += 3) {
        const I = S[M + 0], A = S[M + 1], R = S[M + 2];
        u.push(I, A, A, R, R, I);
      }
    } else if (g !== void 0) {
      const S = g.array;
      x = g.version;
      for (let M = 0, y = S.length / 3 - 1; M < y; M += 3) {
        const I = M + 0, A = M + 1, R = M + 2;
        u.push(I, A, A, R, R, I);
      }
    } else return;
    const m = new (Lu(u) ? Fu : Nu)(u, 1);
    m.version = x;
    const d = r.get(f);
    d && t.remove(d), r.set(f, m);
  }
  function h(f) {
    const u = r.get(f);
    if (u) {
      const p = f.index;
      p !== null && u.version < p.version && c(f);
    } else c(f);
    return r.get(f);
  }
  return { get: o, update: l, getWireframeAttribute: h };
}
function fv(n, t, e) {
  let i;
  function s(u) {
    i = u;
  }
  let r, a;
  function o(u) {
    r = u.type, a = u.bytesPerElement;
  }
  function l(u, p) {
    n.drawElements(i, p, r, u * a), e.update(p, i, 1);
  }
  function c(u, p, g) {
    g !== 0 && (n.drawElementsInstanced(i, p, r, u * a, g), e.update(p, i, g));
  }
  function h(u, p, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, p, 0, r, u, 0, g);
    let m = 0;
    for (let d = 0; d < g; d++) m += p[d];
    e.update(m, i, 1);
  }
  function f(u, p, g, x) {
    if (g === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null) for (let d = 0; d < u.length; d++) c(u[d] / a, p[d], x[d]);
    else {
      m.multiDrawElementsInstancedWEBGL(i, p, 0, r, u, 0, x, 0, g);
      let d = 0;
      for (let S = 0; S < g; S++) d += p[S] * x[S];
      e.update(d, i, 1);
    }
  }
  this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = f;
}
function uv(n) {
  const t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(r, a, o) {
    switch (e.calls++, a) {
      case n.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case n.LINES:
        e.lines += o * (r / 2);
        break;
      case n.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case n.LINE_LOOP:
        e.lines += o * r;
        break;
      case n.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return { memory: t, render: e, programs: null, autoReset: true, reset: s, update: i };
}
function dv(n, t, e) {
  const i = /* @__PURE__ */ new WeakMap(), s = new Ae();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, f = h !== void 0 ? h.length : 0;
    let u = i.get(o);
    if (u === void 0 || u.count !== f) {
      let E = function() {
        R.dispose(), i.delete(o), o.removeEventListener("dispose", E);
      };
      u !== void 0 && u.texture.dispose();
      const p = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, x = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], d = o.morphAttributes.normal || [], S = o.morphAttributes.color || [];
      let M = 0;
      p === true && (M = 1), g === true && (M = 2), x === true && (M = 3);
      let y = o.attributes.position.count * M, I = 1;
      y > t.maxTextureSize && (I = Math.ceil(y / t.maxTextureSize), y = t.maxTextureSize);
      const A = new Float32Array(y * I * 4 * f), R = new Du(A, y, I, f);
      R.type = ii, R.needsUpdate = true;
      const L = M * 4;
      for (let w = 0; w < f; w++) {
        const D = m[w], H = d[w], W = S[w], $ = y * I * 4 * w;
        for (let st = 0; st < D.count; st++) {
          const Z = st * L;
          p === true && (s.fromBufferAttribute(D, st), A[$ + Z + 0] = s.x, A[$ + Z + 1] = s.y, A[$ + Z + 2] = s.z, A[$ + Z + 3] = 0), g === true && (s.fromBufferAttribute(H, st), A[$ + Z + 4] = s.x, A[$ + Z + 5] = s.y, A[$ + Z + 6] = s.z, A[$ + Z + 7] = 0), x === true && (s.fromBufferAttribute(W, st), A[$ + Z + 8] = s.x, A[$ + Z + 9] = s.y, A[$ + Z + 10] = s.z, A[$ + Z + 11] = W.itemSize === 4 ? s.w : 1);
        }
      }
      u = { count: f, texture: R, size: new ht(y, I) }, i.set(o, u), o.addEventListener("dispose", E);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(n, "morphTexture", a.morphTexture, e);
    else {
      let p = 0;
      for (let x = 0; x < c.length; x++) p += c[x];
      const g = o.morphTargetsRelative ? 1 : 1 - p;
      l.getUniforms().setValue(n, "morphTargetBaseInfluence", g), l.getUniforms().setValue(n, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(n, "morphTargetsTexture", u.texture, e), l.getUniforms().setValue(n, "morphTargetsTextureSize", u.size);
  }
  return { update: r };
}
function pv(n, t, e, i) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = i.render.frame, h = l.geometry, f = t.get(l, h);
    if (s.get(f) !== c && (t.update(f), s.set(f, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === false && l.addEventListener("dispose", o), s.get(l) !== c && (e.update(l.instanceMatrix, n.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, n.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
      const u = l.skeleton;
      s.get(u) !== c && (u.update(), s.set(u, c));
    }
    return f;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function o(l) {
    const c = l.target;
    c.removeEventListener("dispose", o), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
  }
  return { update: r, dispose: a };
}
class Hu extends an {
  constructor(t, e, i, s, r, a, o, l, c, h = $s) {
    if (h !== $s && h !== sr) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    i === void 0 && h === $s && (i = ms), i === void 0 && h === sr && (i = ir), super(null, s, r, a, o, l, h, i, c), this.isDepthTexture = true, this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : Dn, this.minFilter = l !== void 0 ? l : Dn, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const Wu = new an(), gf = new Hu(1, 1), Xu = new Du(), qu = new tm(), Yu = new ku(), vf = [], xf = [], _f = new Float32Array(16), yf = new Float32Array(9), Mf = new Float32Array(4);
function pr(n, t, e) {
  const i = n[0];
  if (i <= 0 || i > 0) return n;
  const s = t * e;
  let r = vf[s];
  if (r === void 0 && (r = new Float32Array(s), vf[s] = r), t !== 0) {
    i.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a) o += e, n[a].toArray(r, o);
  }
  return r;
}
function Je(n, t) {
  if (n.length !== t.length) return false;
  for (let e = 0, i = n.length; e < i; e++) if (n[e] !== t[e]) return false;
  return true;
}
function Ke(n, t) {
  for (let e = 0, i = t.length; e < i; e++) n[e] = t[e];
}
function Io(n, t) {
  let e = xf[t];
  e === void 0 && (e = new Int32Array(t), xf[t] = e);
  for (let i = 0; i !== t; ++i) e[i] = n.allocateTextureUnit();
  return e;
}
function mv(n, t) {
  const e = this.cache;
  e[0] !== t && (n.uniform1f(this.addr, t), e[0] = t);
}
function gv(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (n.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Je(e, t)) return;
    n.uniform2fv(this.addr, t), Ke(e, t);
  }
}
function vv(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (n.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (n.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Je(e, t)) return;
    n.uniform3fv(this.addr, t), Ke(e, t);
  }
}
function xv(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (n.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Je(e, t)) return;
    n.uniform4fv(this.addr, t), Ke(e, t);
  }
}
function _v(n, t) {
  const e = this.cache, i = t.elements;
  if (i === void 0) {
    if (Je(e, t)) return;
    n.uniformMatrix2fv(this.addr, false, t), Ke(e, t);
  } else {
    if (Je(e, i)) return;
    Mf.set(i), n.uniformMatrix2fv(this.addr, false, Mf), Ke(e, i);
  }
}
function yv(n, t) {
  const e = this.cache, i = t.elements;
  if (i === void 0) {
    if (Je(e, t)) return;
    n.uniformMatrix3fv(this.addr, false, t), Ke(e, t);
  } else {
    if (Je(e, i)) return;
    yf.set(i), n.uniformMatrix3fv(this.addr, false, yf), Ke(e, i);
  }
}
function Mv(n, t) {
  const e = this.cache, i = t.elements;
  if (i === void 0) {
    if (Je(e, t)) return;
    n.uniformMatrix4fv(this.addr, false, t), Ke(e, t);
  } else {
    if (Je(e, i)) return;
    _f.set(i), n.uniformMatrix4fv(this.addr, false, _f), Ke(e, i);
  }
}
function Sv(n, t) {
  const e = this.cache;
  e[0] !== t && (n.uniform1i(this.addr, t), e[0] = t);
}
function bv(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (n.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Je(e, t)) return;
    n.uniform2iv(this.addr, t), Ke(e, t);
  }
}
function wv(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (n.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Je(e, t)) return;
    n.uniform3iv(this.addr, t), Ke(e, t);
  }
}
function Ev(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (n.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Je(e, t)) return;
    n.uniform4iv(this.addr, t), Ke(e, t);
  }
}
function Tv(n, t) {
  const e = this.cache;
  e[0] !== t && (n.uniform1ui(this.addr, t), e[0] = t);
}
function Av(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (n.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Je(e, t)) return;
    n.uniform2uiv(this.addr, t), Ke(e, t);
  }
}
function Cv(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (n.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Je(e, t)) return;
    n.uniform3uiv(this.addr, t), Ke(e, t);
  }
}
function Rv(n, t) {
  const e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (n.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Je(e, t)) return;
    n.uniform4uiv(this.addr, t), Ke(e, t);
  }
}
function Pv(n, t, e) {
  const i = this.cache, s = e.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s);
  let r;
  this.type === n.SAMPLER_2D_SHADOW ? (gf.compareFunction = Iu, r = gf) : r = Wu, e.setTexture2D(t || r, s);
}
function Iv(n, t, e) {
  const i = this.cache, s = e.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), e.setTexture3D(t || qu, s);
}
function Lv(n, t, e) {
  const i = this.cache, s = e.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), e.setTextureCube(t || Yu, s);
}
function Uv(n, t, e) {
  const i = this.cache, s = e.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), e.setTexture2DArray(t || Xu, s);
}
function Dv(n) {
  switch (n) {
    case 5126:
      return mv;
    case 35664:
      return gv;
    case 35665:
      return vv;
    case 35666:
      return xv;
    case 35674:
      return _v;
    case 35675:
      return yv;
    case 35676:
      return Mv;
    case 5124:
    case 35670:
      return Sv;
    case 35667:
    case 35671:
      return bv;
    case 35668:
    case 35672:
      return wv;
    case 35669:
    case 35673:
      return Ev;
    case 5125:
      return Tv;
    case 36294:
      return Av;
    case 36295:
      return Cv;
    case 36296:
      return Rv;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Pv;
    case 35679:
    case 36299:
    case 36307:
      return Iv;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Lv;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Uv;
  }
}
function Ov(n, t) {
  n.uniform1fv(this.addr, t);
}
function Nv(n, t) {
  const e = pr(t, this.size, 2);
  n.uniform2fv(this.addr, e);
}
function Fv(n, t) {
  const e = pr(t, this.size, 3);
  n.uniform3fv(this.addr, e);
}
function zv(n, t) {
  const e = pr(t, this.size, 4);
  n.uniform4fv(this.addr, e);
}
function Bv(n, t) {
  const e = pr(t, this.size, 4);
  n.uniformMatrix2fv(this.addr, false, e);
}
function kv(n, t) {
  const e = pr(t, this.size, 9);
  n.uniformMatrix3fv(this.addr, false, e);
}
function Gv(n, t) {
  const e = pr(t, this.size, 16);
  n.uniformMatrix4fv(this.addr, false, e);
}
function Vv(n, t) {
  n.uniform1iv(this.addr, t);
}
function Hv(n, t) {
  n.uniform2iv(this.addr, t);
}
function Wv(n, t) {
  n.uniform3iv(this.addr, t);
}
function Xv(n, t) {
  n.uniform4iv(this.addr, t);
}
function qv(n, t) {
  n.uniform1uiv(this.addr, t);
}
function Yv(n, t) {
  n.uniform2uiv(this.addr, t);
}
function $v(n, t) {
  n.uniform3uiv(this.addr, t);
}
function jv(n, t) {
  n.uniform4uiv(this.addr, t);
}
function Zv(n, t, e) {
  const i = this.cache, s = t.length, r = Io(e, s);
  Je(i, r) || (n.uniform1iv(this.addr, r), Ke(i, r));
  for (let a = 0; a !== s; ++a) e.setTexture2D(t[a] || Wu, r[a]);
}
function Jv(n, t, e) {
  const i = this.cache, s = t.length, r = Io(e, s);
  Je(i, r) || (n.uniform1iv(this.addr, r), Ke(i, r));
  for (let a = 0; a !== s; ++a) e.setTexture3D(t[a] || qu, r[a]);
}
function Kv(n, t, e) {
  const i = this.cache, s = t.length, r = Io(e, s);
  Je(i, r) || (n.uniform1iv(this.addr, r), Ke(i, r));
  for (let a = 0; a !== s; ++a) e.setTextureCube(t[a] || Yu, r[a]);
}
function Qv(n, t, e) {
  const i = this.cache, s = t.length, r = Io(e, s);
  Je(i, r) || (n.uniform1iv(this.addr, r), Ke(i, r));
  for (let a = 0; a !== s; ++a) e.setTexture2DArray(t[a] || Xu, r[a]);
}
function tx(n) {
  switch (n) {
    case 5126:
      return Ov;
    case 35664:
      return Nv;
    case 35665:
      return Fv;
    case 35666:
      return zv;
    case 35674:
      return Bv;
    case 35675:
      return kv;
    case 35676:
      return Gv;
    case 5124:
    case 35670:
      return Vv;
    case 35667:
    case 35671:
      return Hv;
    case 35668:
    case 35672:
      return Wv;
    case 35669:
    case 35673:
      return Xv;
    case 5125:
      return qv;
    case 36294:
      return Yv;
    case 36295:
      return $v;
    case 36296:
      return jv;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Zv;
    case 35679:
    case 36299:
    case 36307:
      return Jv;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Kv;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Qv;
  }
}
class ex {
  constructor(t, e, i) {
    this.id = t, this.addr = i, this.cache = [], this.type = e.type, this.setValue = Dv(e.type);
  }
}
class nx {
  constructor(t, e, i) {
    this.id = t, this.addr = i, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = tx(e.type);
  }
}
class ix {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, i) {
    const s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      const o = s[r];
      o.setValue(t, e[o.id], i);
    }
  }
}
const vl = /(\w+)(\])?(\[|\.)?/g;
function Sf(n, t) {
  n.seq.push(t), n.map[t.id] = t;
}
function sx(n, t, e) {
  const i = n.name, s = i.length;
  for (vl.lastIndex = 0; ; ) {
    const r = vl.exec(i), a = vl.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
      Sf(e, c === void 0 ? new ex(o, n, t) : new nx(o, n, t));
      break;
    } else {
      let f = e.map[o];
      f === void 0 && (f = new ix(o), Sf(e, f)), e = f;
    }
  }
}
class oo {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const i = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < i; ++s) {
      const r = t.getActiveUniform(e, s), a = t.getUniformLocation(e, r.name);
      sx(r, a, this);
    }
  }
  setValue(t, e, i, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, i, s);
  }
  setOptional(t, e, i) {
    const s = e[i];
    s !== void 0 && this.setValue(t, i, s);
  }
  static upload(t, e, i, s) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      const o = e[r], l = i[o.id];
      l.needsUpdate !== false && o.setValue(t, l.value, s);
    }
  }
  static seqWithValue(t, e) {
    const i = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const a = t[s];
      a.id in e && i.push(a);
    }
    return i;
  }
}
function bf(n, t, e) {
  const i = n.createShader(t);
  return n.shaderSource(i, e), n.compileShader(i), i;
}
const rx = 37297;
let ax = 0;
function ox(n, t) {
  const e = n.split(`
`), i = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    const o = a + 1;
    i.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return i.join(`
`);
}
const wf = new re();
function lx(n) {
  pe._getMatrix(wf, pe.workingColorSpace, n);
  const t = `mat3( ${wf.elements.map((e) => e.toFixed(4))} )`;
  switch (pe.getTransfer(n)) {
    case Ro:
      return [t, "LinearTransferOETF"];
    case Te:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", n), [t, "LinearTransferOETF"];
  }
}
function Ef(n, t, e) {
  const i = n.getShaderParameter(t, n.COMPILE_STATUS), s = n.getShaderInfoLog(t).trim();
  if (i && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + ox(n.getShaderSource(t), a);
  } else return s;
}
function cx(n, t) {
  const e = lx(t);
  return [`vec4 ${n}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
function hx(n, t) {
  let e;
  switch (t) {
    case up:
      e = "Linear";
      break;
    case dp:
      e = "Reinhard";
      break;
    case pp:
      e = "Cineon";
      break;
    case mp:
      e = "ACESFilmic";
      break;
    case vp:
      e = "AgX";
      break;
    case xp:
      e = "Neutral";
      break;
    case gp:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + n + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const za = new P();
function fx() {
  pe.getLuminanceCoefficients(za);
  const n = za.x.toFixed(4), t = za.y.toFixed(4), e = za.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${n}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function ux(n) {
  return [n.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", n.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Or).join(`
`);
}
function dx(n) {
  const t = [];
  for (const e in n) {
    const i = n[e];
    i !== false && t.push("#define " + e + " " + i);
  }
  return t.join(`
`);
}
function px(n, t) {
  const e = {}, i = n.getProgramParameter(t, n.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < i; s++) {
    const r = n.getActiveAttrib(t, s), a = r.name;
    let o = 1;
    r.type === n.FLOAT_MAT2 && (o = 2), r.type === n.FLOAT_MAT3 && (o = 3), r.type === n.FLOAT_MAT4 && (o = 4), e[a] = { type: r.type, location: n.getAttribLocation(t, a), locationSize: o };
  }
  return e;
}
function Or(n) {
  return n !== "";
}
function Tf(n, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return n.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Af(n, t) {
  return n.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const mx = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Sc(n) {
  return n.replace(mx, vx);
}
const gx = /* @__PURE__ */ new Map();
function vx(n, t) {
  let e = oe[t];
  if (e === void 0) {
    const i = gx.get(t);
    if (i !== void 0) e = oe[i], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, i);
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return Sc(e);
}
const xx = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Cf(n) {
  return n.replace(xx, _x);
}
function _x(n, t, e, i) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++) s += i.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Rf(n) {
  let t = `precision ${n.precision} float;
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
  return n.precision === "highp" ? t += `
#define HIGH_PRECISION` : n.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : n.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function yx(n) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return n.shadowMapType === xu ? t = "SHADOWMAP_TYPE_PCF" : n.shadowMapType === Xd ? t = "SHADOWMAP_TYPE_PCF_SOFT" : n.shadowMapType === _i && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Mx(n) {
  let t = "ENVMAP_TYPE_CUBE";
  if (n.envMap) switch (n.envMapMode) {
    case er:
    case nr:
      t = "ENVMAP_TYPE_CUBE";
      break;
    case Co:
      t = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return t;
}
function Sx(n) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (n.envMap) switch (n.envMapMode) {
    case nr:
      t = "ENVMAP_MODE_REFRACTION";
      break;
  }
  return t;
}
function bx(n) {
  let t = "ENVMAP_BLENDING_NONE";
  if (n.envMap) switch (n.combine) {
    case _u:
      t = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case hp:
      t = "ENVMAP_BLENDING_MIX";
      break;
    case fp:
      t = "ENVMAP_BLENDING_ADD";
      break;
  }
  return t;
}
function wx(n) {
  const t = n.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, i = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 7 * 16)), texelHeight: i, maxMip: e };
}
function Ex(n, t, e, i) {
  const s = n.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = yx(e), c = Mx(e), h = Sx(e), f = bx(e), u = wx(e), p = ux(e), g = dx(r), x = s.createProgram();
  let m, d, S = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g].filter(Or).join(`
`), m.length > 0 && (m += `
`), d = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g].filter(Or).join(`
`), d.length > 0 && (d += `
`)) : (m = [Rf(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "", e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "", e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "", e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "", e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "", e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "", e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "", e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "", e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "", e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "", e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "", e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "", e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === false ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Or).join(`
`), d = [Rf(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g, e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + c : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + f : "", u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "", u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "", u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "", e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== Xi ? "#define TONE_MAPPING" : "", e.toneMapping !== Xi ? oe.tonemapping_pars_fragment : "", e.toneMapping !== Xi ? hx("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", oe.colorspace_pars_fragment, cx("linearToOutputTexel", e.outputColorSpace), fx(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(Or).join(`
`)), a = Sc(a), a = Tf(a, e), a = Af(a, e), o = Sc(o), o = Tf(o, e), o = Af(o, e), a = Cf(a), o = Cf(o), e.isRawShaderMaterial !== true && (S = `#version 300 es
`, m = [p, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, d = ["#define varying in", e.glslVersion === kh ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === kh ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + d);
  const M = S + m + a, y = S + d + o, I = bf(s, s.VERTEX_SHADER, M), A = bf(s, s.FRAGMENT_SHADER, y);
  s.attachShader(x, I), s.attachShader(x, A), e.index0AttributeName !== void 0 ? s.bindAttribLocation(x, 0, e.index0AttributeName) : e.morphTargets === true && s.bindAttribLocation(x, 0, "position"), s.linkProgram(x);
  function R(D) {
    if (n.debug.checkShaderErrors) {
      const H = s.getProgramInfoLog(x).trim(), W = s.getShaderInfoLog(I).trim(), $ = s.getShaderInfoLog(A).trim();
      let st = true, Z = true;
      if (s.getProgramParameter(x, s.LINK_STATUS) === false) if (st = false, typeof n.debug.onShaderError == "function") n.debug.onShaderError(s, x, I, A);
      else {
        const ft = Ef(s, I, "vertex"), K = Ef(s, A, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(x, s.VALIDATE_STATUS) + `

Material Name: ` + D.name + `
Material Type: ` + D.type + `

Program Info Log: ` + H + `
` + ft + `
` + K);
      }
      else H !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", H) : (W === "" || $ === "") && (Z = false);
      Z && (D.diagnostics = { runnable: st, programLog: H, vertexShader: { log: W, prefix: m }, fragmentShader: { log: $, prefix: d } });
    }
    s.deleteShader(I), s.deleteShader(A), L = new oo(s, x), E = px(s, x);
  }
  let L;
  this.getUniforms = function() {
    return L === void 0 && R(this), L;
  };
  let E;
  this.getAttributes = function() {
    return E === void 0 && R(this), E;
  };
  let w = e.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return w === false && (w = s.getProgramParameter(x, rx)), w;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), s.deleteProgram(x), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = ax++, this.cacheKey = t, this.usedTimes = 1, this.program = x, this.vertexShader = I, this.fragmentShader = A, this;
}
let Tx = 0;
class Ax {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, i = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(i), a = this._getShaderCacheForMaterial(t);
    return a.has(s) === false && (a.add(s), s.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const i of e) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let i = e.get(t);
    return i === void 0 && (i = /* @__PURE__ */ new Set(), e.set(t, i)), i;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let i = e.get(t);
    return i === void 0 && (i = new Cx(t), e.set(t, i)), i;
  }
}
class Cx {
  constructor(t) {
    this.id = Tx++, this.code = t, this.usedTimes = 0;
  }
}
function Rx(n, t, e, i, s, r, a) {
  const o = new Qc(), l = new Ax(), c = /* @__PURE__ */ new Set(), h = [], f = s.logarithmicDepthBuffer, u = s.vertexTextures;
  let p = s.precision;
  const g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function x(E) {
    return c.add(E), E === 0 ? "uv" : `uv${E}`;
  }
  function m(E, w, D, H, W) {
    const $ = H.fog, st = W.geometry, Z = E.isMeshStandardMaterial ? H.environment : null, ft = (E.isMeshStandardMaterial ? e : t).get(E.envMap || Z), K = ft && ft.mapping === Co ? ft.image.height : null, St = g[E.type];
    E.precision !== null && (p = s.getMaxPrecision(E.precision), p !== E.precision && console.warn("THREE.WebGLProgram.getParameters:", E.precision, "not supported, using", p, "instead."));
    const Ct = st.morphAttributes.position || st.morphAttributes.normal || st.morphAttributes.color, Ut = Ct !== void 0 ? Ct.length : 0;
    let Jt = 0;
    st.morphAttributes.position !== void 0 && (Jt = 1), st.morphAttributes.normal !== void 0 && (Jt = 2), st.morphAttributes.color !== void 0 && (Jt = 3);
    let ue, it, gt, Ft;
    if (St) {
      const be = ei[St];
      ue = be.vertexShader, it = be.fragmentShader;
    } else ue = E.vertexShader, it = E.fragmentShader, l.update(E), gt = l.getVertexShaderID(E), Ft = l.getFragmentShaderID(E);
    const xt = n.getRenderTarget(), qt = n.state.buffers.depth.getReversed(), Kt = W.isInstancedMesh === true, Zt = W.isBatchedMesh === true, ce = !!E.map, rt = !!E.matcap, ut = !!ft, U = !!E.aoMap, zt = !!E.lightMap, ct = !!E.bumpMap, Dt = !!E.normalMap, yt = !!E.displacementMap, $t = !!E.emissiveMap, Rt = !!E.metalnessMap, C = !!E.roughnessMap, b = E.anisotropy > 0, V = E.clearcoat > 0, et = E.dispersion > 0, at = E.iridescence > 0, Q = E.sheen > 0, Nt = E.transmission > 0, wt = b && !!E.anisotropyMap, Ot = V && !!E.clearcoatMap, O = V && !!E.clearcoatNormalMap, N = V && !!E.clearcoatRoughnessMap, B = at && !!E.iridescenceMap, X = at && !!E.iridescenceThicknessMap, ot = Q && !!E.sheenColorMap, lt = Q && !!E.sheenRoughnessMap, Et = !!E.specularMap, It = !!E.specularColorMap, ne = !!E.specularIntensityMap, F = Nt && !!E.transmissionMap, Mt = Nt && !!E.thicknessMap, J = !!E.gradientMap, nt = !!E.alphaMap, bt = E.alphaTest > 0, Tt = !!E.alphaHash, te = !!E.extensions;
    let Le = Xi;
    E.toneMapped && (xt === null || xt.isXRRenderTarget === true) && (Le = n.toneMapping);
    const He = { shaderID: St, shaderType: E.type, shaderName: E.name, vertexShader: ue, fragmentShader: it, defines: E.defines, customVertexShaderID: gt, customFragmentShaderID: Ft, isRawShaderMaterial: E.isRawShaderMaterial === true, glslVersion: E.glslVersion, precision: p, batching: Zt, batchingColor: Zt && W._colorsTexture !== null, instancing: Kt, instancingColor: Kt && W.instanceColor !== null, instancingMorph: Kt && W.morphTexture !== null, supportsVertexTextures: u, outputColorSpace: xt === null ? n.outputColorSpace : xt.isXRRenderTarget === true ? xt.texture.colorSpace : ur, alphaToCoverage: !!E.alphaToCoverage, map: ce, matcap: rt, envMap: ut, envMapMode: ut && ft.mapping, envMapCubeUVHeight: K, aoMap: U, lightMap: zt, bumpMap: ct, normalMap: Dt, displacementMap: u && yt, emissiveMap: $t, normalMapObjectSpace: Dt && E.normalMapType === Sp, normalMapTangentSpace: Dt && E.normalMapType === Pu, metalnessMap: Rt, roughnessMap: C, anisotropy: b, anisotropyMap: wt, clearcoat: V, clearcoatMap: Ot, clearcoatNormalMap: O, clearcoatRoughnessMap: N, dispersion: et, iridescence: at, iridescenceMap: B, iridescenceThicknessMap: X, sheen: Q, sheenColorMap: ot, sheenRoughnessMap: lt, specularMap: Et, specularColorMap: It, specularIntensityMap: ne, transmission: Nt, transmissionMap: F, thicknessMap: Mt, gradientMap: J, opaque: E.transparent === false && E.blending === Jn && E.alphaToCoverage === false, alphaMap: nt, alphaTest: bt, alphaHash: Tt, combine: E.combine, mapUv: ce && x(E.map.channel), aoMapUv: U && x(E.aoMap.channel), lightMapUv: zt && x(E.lightMap.channel), bumpMapUv: ct && x(E.bumpMap.channel), normalMapUv: Dt && x(E.normalMap.channel), displacementMapUv: yt && x(E.displacementMap.channel), emissiveMapUv: $t && x(E.emissiveMap.channel), metalnessMapUv: Rt && x(E.metalnessMap.channel), roughnessMapUv: C && x(E.roughnessMap.channel), anisotropyMapUv: wt && x(E.anisotropyMap.channel), clearcoatMapUv: Ot && x(E.clearcoatMap.channel), clearcoatNormalMapUv: O && x(E.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: N && x(E.clearcoatRoughnessMap.channel), iridescenceMapUv: B && x(E.iridescenceMap.channel), iridescenceThicknessMapUv: X && x(E.iridescenceThicknessMap.channel), sheenColorMapUv: ot && x(E.sheenColorMap.channel), sheenRoughnessMapUv: lt && x(E.sheenRoughnessMap.channel), specularMapUv: Et && x(E.specularMap.channel), specularColorMapUv: It && x(E.specularColorMap.channel), specularIntensityMapUv: ne && x(E.specularIntensityMap.channel), transmissionMapUv: F && x(E.transmissionMap.channel), thicknessMapUv: Mt && x(E.thicknessMap.channel), alphaMapUv: nt && x(E.alphaMap.channel), vertexTangents: !!st.attributes.tangent && (Dt || b), vertexColors: E.vertexColors, vertexAlphas: E.vertexColors === true && !!st.attributes.color && st.attributes.color.itemSize === 4, pointsUvs: W.isPoints === true && !!st.attributes.uv && (ce || nt), fog: !!$, useFog: E.fog === true, fogExp2: !!$ && $.isFogExp2, flatShading: E.flatShading === true, sizeAttenuation: E.sizeAttenuation === true, logarithmicDepthBuffer: f, reverseDepthBuffer: qt, skinning: W.isSkinnedMesh === true, morphTargets: st.morphAttributes.position !== void 0, morphNormals: st.morphAttributes.normal !== void 0, morphColors: st.morphAttributes.color !== void 0, morphTargetsCount: Ut, morphTextureStride: Jt, numDirLights: w.directional.length, numPointLights: w.point.length, numSpotLights: w.spot.length, numSpotLightMaps: w.spotLightMap.length, numRectAreaLights: w.rectArea.length, numHemiLights: w.hemi.length, numDirLightShadows: w.directionalShadowMap.length, numPointLightShadows: w.pointShadowMap.length, numSpotLightShadows: w.spotShadowMap.length, numSpotLightShadowsWithMaps: w.numSpotLightShadowsWithMaps, numLightProbes: w.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection, dithering: E.dithering, shadowMapEnabled: n.shadowMap.enabled && D.length > 0, shadowMapType: n.shadowMap.type, toneMapping: Le, decodeVideoTexture: ce && E.map.isVideoTexture === true && pe.getTransfer(E.map.colorSpace) === Te, decodeVideoTextureEmissive: $t && E.emissiveMap.isVideoTexture === true && pe.getTransfer(E.emissiveMap.colorSpace) === Te, premultipliedAlpha: E.premultipliedAlpha, doubleSided: E.side === xe, flipSided: E.side === yn, useDepthPacking: E.depthPacking >= 0, depthPacking: E.depthPacking || 0, index0AttributeName: E.index0AttributeName, extensionClipCullDistance: te && E.extensions.clipCullDistance === true && i.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (te && E.extensions.multiDraw === true || Zt) && i.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: i.has("KHR_parallel_shader_compile"), customProgramCacheKey: E.customProgramCacheKey() };
    return He.vertexUv1s = c.has(1), He.vertexUv2s = c.has(2), He.vertexUv3s = c.has(3), c.clear(), He;
  }
  function d(E) {
    const w = [];
    if (E.shaderID ? w.push(E.shaderID) : (w.push(E.customVertexShaderID), w.push(E.customFragmentShaderID)), E.defines !== void 0) for (const D in E.defines) w.push(D), w.push(E.defines[D]);
    return E.isRawShaderMaterial === false && (S(w, E), M(w, E), w.push(n.outputColorSpace)), w.push(E.customProgramCacheKey), w.join();
  }
  function S(E, w) {
    E.push(w.precision), E.push(w.outputColorSpace), E.push(w.envMapMode), E.push(w.envMapCubeUVHeight), E.push(w.mapUv), E.push(w.alphaMapUv), E.push(w.lightMapUv), E.push(w.aoMapUv), E.push(w.bumpMapUv), E.push(w.normalMapUv), E.push(w.displacementMapUv), E.push(w.emissiveMapUv), E.push(w.metalnessMapUv), E.push(w.roughnessMapUv), E.push(w.anisotropyMapUv), E.push(w.clearcoatMapUv), E.push(w.clearcoatNormalMapUv), E.push(w.clearcoatRoughnessMapUv), E.push(w.iridescenceMapUv), E.push(w.iridescenceThicknessMapUv), E.push(w.sheenColorMapUv), E.push(w.sheenRoughnessMapUv), E.push(w.specularMapUv), E.push(w.specularColorMapUv), E.push(w.specularIntensityMapUv), E.push(w.transmissionMapUv), E.push(w.thicknessMapUv), E.push(w.combine), E.push(w.fogExp2), E.push(w.sizeAttenuation), E.push(w.morphTargetsCount), E.push(w.morphAttributeCount), E.push(w.numDirLights), E.push(w.numPointLights), E.push(w.numSpotLights), E.push(w.numSpotLightMaps), E.push(w.numHemiLights), E.push(w.numRectAreaLights), E.push(w.numDirLightShadows), E.push(w.numPointLightShadows), E.push(w.numSpotLightShadows), E.push(w.numSpotLightShadowsWithMaps), E.push(w.numLightProbes), E.push(w.shadowMapType), E.push(w.toneMapping), E.push(w.numClippingPlanes), E.push(w.numClipIntersection), E.push(w.depthPacking);
  }
  function M(E, w) {
    o.disableAll(), w.supportsVertexTextures && o.enable(0), w.instancing && o.enable(1), w.instancingColor && o.enable(2), w.instancingMorph && o.enable(3), w.matcap && o.enable(4), w.envMap && o.enable(5), w.normalMapObjectSpace && o.enable(6), w.normalMapTangentSpace && o.enable(7), w.clearcoat && o.enable(8), w.iridescence && o.enable(9), w.alphaTest && o.enable(10), w.vertexColors && o.enable(11), w.vertexAlphas && o.enable(12), w.vertexUv1s && o.enable(13), w.vertexUv2s && o.enable(14), w.vertexUv3s && o.enable(15), w.vertexTangents && o.enable(16), w.anisotropy && o.enable(17), w.alphaHash && o.enable(18), w.batching && o.enable(19), w.dispersion && o.enable(20), w.batchingColor && o.enable(21), E.push(o.mask), o.disableAll(), w.fog && o.enable(0), w.useFog && o.enable(1), w.flatShading && o.enable(2), w.logarithmicDepthBuffer && o.enable(3), w.reverseDepthBuffer && o.enable(4), w.skinning && o.enable(5), w.morphTargets && o.enable(6), w.morphNormals && o.enable(7), w.morphColors && o.enable(8), w.premultipliedAlpha && o.enable(9), w.shadowMapEnabled && o.enable(10), w.doubleSided && o.enable(11), w.flipSided && o.enable(12), w.useDepthPacking && o.enable(13), w.dithering && o.enable(14), w.transmission && o.enable(15), w.sheen && o.enable(16), w.opaque && o.enable(17), w.pointsUvs && o.enable(18), w.decodeVideoTexture && o.enable(19), w.decodeVideoTextureEmissive && o.enable(20), w.alphaToCoverage && o.enable(21), E.push(o.mask);
  }
  function y(E) {
    const w = g[E.type];
    let D;
    if (w) {
      const H = ei[w];
      D = um.clone(H.uniforms);
    } else D = E.uniforms;
    return D;
  }
  function I(E, w) {
    let D;
    for (let H = 0, W = h.length; H < W; H++) {
      const $ = h[H];
      if ($.cacheKey === w) {
        D = $, ++D.usedTimes;
        break;
      }
    }
    return D === void 0 && (D = new Ex(n, w, E, r), h.push(D)), D;
  }
  function A(E) {
    if (--E.usedTimes === 0) {
      const w = h.indexOf(E);
      h[w] = h[h.length - 1], h.pop(), E.destroy();
    }
  }
  function R(E) {
    l.remove(E);
  }
  function L() {
    l.dispose();
  }
  return { getParameters: m, getProgramCacheKey: d, getUniforms: y, acquireProgram: I, releaseProgram: A, releaseShaderCache: R, programs: h, dispose: L };
}
function Px() {
  let n = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return n.has(a);
  }
  function e(a) {
    let o = n.get(a);
    return o === void 0 && (o = {}, n.set(a, o)), o;
  }
  function i(a) {
    n.delete(a);
  }
  function s(a, o, l) {
    n.get(a)[o] = l;
  }
  function r() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { has: t, get: e, remove: i, update: s, dispose: r };
}
function Ix(n, t) {
  return n.groupOrder !== t.groupOrder ? n.groupOrder - t.groupOrder : n.renderOrder !== t.renderOrder ? n.renderOrder - t.renderOrder : n.material.id !== t.material.id ? n.material.id - t.material.id : n.z !== t.z ? n.z - t.z : n.id - t.id;
}
function Pf(n, t) {
  return n.groupOrder !== t.groupOrder ? n.groupOrder - t.groupOrder : n.renderOrder !== t.renderOrder ? n.renderOrder - t.renderOrder : n.z !== t.z ? t.z - n.z : n.id - t.id;
}
function If() {
  const n = [];
  let t = 0;
  const e = [], i = [], s = [];
  function r() {
    t = 0, e.length = 0, i.length = 0, s.length = 0;
  }
  function a(f, u, p, g, x, m) {
    let d = n[t];
    return d === void 0 ? (d = { id: f.id, object: f, geometry: u, material: p, groupOrder: g, renderOrder: f.renderOrder, z: x, group: m }, n[t] = d) : (d.id = f.id, d.object = f, d.geometry = u, d.material = p, d.groupOrder = g, d.renderOrder = f.renderOrder, d.z = x, d.group = m), t++, d;
  }
  function o(f, u, p, g, x, m) {
    const d = a(f, u, p, g, x, m);
    p.transmission > 0 ? i.push(d) : p.transparent === true ? s.push(d) : e.push(d);
  }
  function l(f, u, p, g, x, m) {
    const d = a(f, u, p, g, x, m);
    p.transmission > 0 ? i.unshift(d) : p.transparent === true ? s.unshift(d) : e.unshift(d);
  }
  function c(f, u) {
    e.length > 1 && e.sort(f || Ix), i.length > 1 && i.sort(u || Pf), s.length > 1 && s.sort(u || Pf);
  }
  function h() {
    for (let f = t, u = n.length; f < u; f++) {
      const p = n[f];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
    }
  }
  return { opaque: e, transmissive: i, transparent: s, init: r, push: o, unshift: l, finish: h, sort: c };
}
function Lx() {
  let n = /* @__PURE__ */ new WeakMap();
  function t(i, s) {
    const r = n.get(i);
    let a;
    return r === void 0 ? (a = new If(), n.set(i, [a])) : s >= r.length ? (a = new If(), r.push(a)) : a = r[s], a;
  }
  function e() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: e };
}
function Ux() {
  const n = {};
  return { get: function(t) {
    if (n[t.id] !== void 0) return n[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { direction: new P(), color: new Lt() };
        break;
      case "SpotLight":
        e = { position: new P(), direction: new P(), color: new Lt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        e = { position: new P(), color: new Lt(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        e = { direction: new P(), skyColor: new Lt(), groundColor: new Lt() };
        break;
      case "RectAreaLight":
        e = { color: new Lt(), position: new P(), halfWidth: new P(), halfHeight: new P() };
        break;
    }
    return n[t.id] = e, e;
  } };
}
function Dx() {
  const n = {};
  return { get: function(t) {
    if (n[t.id] !== void 0) return n[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ht() };
        break;
      case "SpotLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ht() };
        break;
      case "PointLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ht(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return n[t.id] = e, e;
  } };
}
let Ox = 0;
function Nx(n, t) {
  return (t.castShadow ? 2 : 0) - (n.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (n.map ? 1 : 0);
}
function Fx(n) {
  const t = new Ux(), e = Dx(), i = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) i.probe.push(new P());
  const s = new P(), r = new le(), a = new le();
  function o(c) {
    let h = 0, f = 0, u = 0;
    for (let E = 0; E < 9; E++) i.probe[E].set(0, 0, 0);
    let p = 0, g = 0, x = 0, m = 0, d = 0, S = 0, M = 0, y = 0, I = 0, A = 0, R = 0;
    c.sort(Nx);
    for (let E = 0, w = c.length; E < w; E++) {
      const D = c[E], H = D.color, W = D.intensity, $ = D.distance, st = D.shadow && D.shadow.map ? D.shadow.map.texture : null;
      if (D.isAmbientLight) h += H.r * W, f += H.g * W, u += H.b * W;
      else if (D.isLightProbe) {
        for (let Z = 0; Z < 9; Z++) i.probe[Z].addScaledVector(D.sh.coefficients[Z], W);
        R++;
      } else if (D.isDirectionalLight) {
        const Z = t.get(D);
        if (Z.color.copy(D.color).multiplyScalar(D.intensity), D.castShadow) {
          const ft = D.shadow, K = e.get(D);
          K.shadowIntensity = ft.intensity, K.shadowBias = ft.bias, K.shadowNormalBias = ft.normalBias, K.shadowRadius = ft.radius, K.shadowMapSize = ft.mapSize, i.directionalShadow[p] = K, i.directionalShadowMap[p] = st, i.directionalShadowMatrix[p] = D.shadow.matrix, S++;
        }
        i.directional[p] = Z, p++;
      } else if (D.isSpotLight) {
        const Z = t.get(D);
        Z.position.setFromMatrixPosition(D.matrixWorld), Z.color.copy(H).multiplyScalar(W), Z.distance = $, Z.coneCos = Math.cos(D.angle), Z.penumbraCos = Math.cos(D.angle * (1 - D.penumbra)), Z.decay = D.decay, i.spot[x] = Z;
        const ft = D.shadow;
        if (D.map && (i.spotLightMap[I] = D.map, I++, ft.updateMatrices(D), D.castShadow && A++), i.spotLightMatrix[x] = ft.matrix, D.castShadow) {
          const K = e.get(D);
          K.shadowIntensity = ft.intensity, K.shadowBias = ft.bias, K.shadowNormalBias = ft.normalBias, K.shadowRadius = ft.radius, K.shadowMapSize = ft.mapSize, i.spotShadow[x] = K, i.spotShadowMap[x] = st, y++;
        }
        x++;
      } else if (D.isRectAreaLight) {
        const Z = t.get(D);
        Z.color.copy(H).multiplyScalar(W), Z.halfWidth.set(D.width * 0.5, 0, 0), Z.halfHeight.set(0, D.height * 0.5, 0), i.rectArea[m] = Z, m++;
      } else if (D.isPointLight) {
        const Z = t.get(D);
        if (Z.color.copy(D.color).multiplyScalar(D.intensity), Z.distance = D.distance, Z.decay = D.decay, D.castShadow) {
          const ft = D.shadow, K = e.get(D);
          K.shadowIntensity = ft.intensity, K.shadowBias = ft.bias, K.shadowNormalBias = ft.normalBias, K.shadowRadius = ft.radius, K.shadowMapSize = ft.mapSize, K.shadowCameraNear = ft.camera.near, K.shadowCameraFar = ft.camera.far, i.pointShadow[g] = K, i.pointShadowMap[g] = st, i.pointShadowMatrix[g] = D.shadow.matrix, M++;
        }
        i.point[g] = Z, g++;
      } else if (D.isHemisphereLight) {
        const Z = t.get(D);
        Z.skyColor.copy(D.color).multiplyScalar(W), Z.groundColor.copy(D.groundColor).multiplyScalar(W), i.hemi[d] = Z, d++;
      }
    }
    m > 0 && (n.has("OES_texture_float_linear") === true ? (i.rectAreaLTC1 = At.LTC_FLOAT_1, i.rectAreaLTC2 = At.LTC_FLOAT_2) : (i.rectAreaLTC1 = At.LTC_HALF_1, i.rectAreaLTC2 = At.LTC_HALF_2)), i.ambient[0] = h, i.ambient[1] = f, i.ambient[2] = u;
    const L = i.hash;
    (L.directionalLength !== p || L.pointLength !== g || L.spotLength !== x || L.rectAreaLength !== m || L.hemiLength !== d || L.numDirectionalShadows !== S || L.numPointShadows !== M || L.numSpotShadows !== y || L.numSpotMaps !== I || L.numLightProbes !== R) && (i.directional.length = p, i.spot.length = x, i.rectArea.length = m, i.point.length = g, i.hemi.length = d, i.directionalShadow.length = S, i.directionalShadowMap.length = S, i.pointShadow.length = M, i.pointShadowMap.length = M, i.spotShadow.length = y, i.spotShadowMap.length = y, i.directionalShadowMatrix.length = S, i.pointShadowMatrix.length = M, i.spotLightMatrix.length = y + I - A, i.spotLightMap.length = I, i.numSpotLightShadowsWithMaps = A, i.numLightProbes = R, L.directionalLength = p, L.pointLength = g, L.spotLength = x, L.rectAreaLength = m, L.hemiLength = d, L.numDirectionalShadows = S, L.numPointShadows = M, L.numSpotShadows = y, L.numSpotMaps = I, L.numLightProbes = R, i.version = Ox++);
  }
  function l(c, h) {
    let f = 0, u = 0, p = 0, g = 0, x = 0;
    const m = h.matrixWorldInverse;
    for (let d = 0, S = c.length; d < S; d++) {
      const M = c[d];
      if (M.isDirectionalLight) {
        const y = i.directional[f];
        y.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(m), f++;
      } else if (M.isSpotLight) {
        const y = i.spot[p];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), y.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(m), p++;
      } else if (M.isRectAreaLight) {
        const y = i.rectArea[g];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), a.identity(), r.copy(M.matrixWorld), r.premultiply(m), a.extractRotation(r), y.halfWidth.set(M.width * 0.5, 0, 0), y.halfHeight.set(0, M.height * 0.5, 0), y.halfWidth.applyMatrix4(a), y.halfHeight.applyMatrix4(a), g++;
      } else if (M.isPointLight) {
        const y = i.point[u];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), u++;
      } else if (M.isHemisphereLight) {
        const y = i.hemi[x];
        y.direction.setFromMatrixPosition(M.matrixWorld), y.direction.transformDirection(m), x++;
      }
    }
  }
  return { setup: o, setupView: l, state: i };
}
function Lf(n) {
  const t = new Fx(n), e = [], i = [];
  function s(h) {
    c.camera = h, e.length = 0, i.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function a(h) {
    i.push(h);
  }
  function o() {
    t.setup(e);
  }
  function l(h) {
    t.setupView(e, h);
  }
  const c = { lightsArray: e, shadowsArray: i, camera: null, lights: t, transmissionRenderTarget: {} };
  return { init: s, state: c, setupLights: o, setupLightsView: l, pushLight: r, pushShadow: a };
}
function zx(n) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const a = t.get(s);
    let o;
    return a === void 0 ? (o = new Lf(n), t.set(s, [o])) : r >= a.length ? (o = new Lf(n), a.push(o)) : o = a[r], o;
  }
  function i() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: i };
}
class Bx extends ji {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(t) {
    super(), this.isMeshDepthMaterial = true, this.depthPacking = yp, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class kx extends ji {
  static get type() {
    return "MeshDistanceMaterial";
  }
  constructor(t) {
    super(), this.isMeshDistanceMaterial = true, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
const Gx = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Vx = `uniform sampler2D shadow_pass;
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
function Hx(n, t, e) {
  let i = new th();
  const s = new ht(), r = new ht(), a = new Ae(), o = new Bx({ depthPacking: Mp }), l = new kx(), c = {}, h = e.maxTextureSize, f = { [Yi]: yn, [yn]: Yi, [xe]: xe }, u = new ze({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new ht() }, radius: { value: 4 } }, vertexShader: Gx, fragmentShader: Vx }), p = u.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const g = new Re();
  g.setAttribute("position", new qe(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const x = new tt(g, u), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = xu;
  let d = this.type;
  this.render = function(A, R, L) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || A.length === 0) return;
    const E = n.getRenderTarget(), w = n.getActiveCubeFace(), D = n.getActiveMipmapLevel(), H = n.state;
    H.setBlending(Wi), H.buffers.color.setClear(1, 1, 1, 1), H.buffers.depth.setTest(true), H.setScissorTest(false);
    const W = d !== _i && this.type === _i, $ = d === _i && this.type !== _i;
    for (let st = 0, Z = A.length; st < Z; st++) {
      const ft = A[st], K = ft.shadow;
      if (K === void 0) {
        console.warn("THREE.WebGLShadowMap:", ft, "has no shadow.");
        continue;
      }
      if (K.autoUpdate === false && K.needsUpdate === false) continue;
      s.copy(K.mapSize);
      const St = K.getFrameExtents();
      if (s.multiply(St), r.copy(K.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / St.x), s.x = r.x * St.x, K.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / St.y), s.y = r.y * St.y, K.mapSize.y = r.y)), K.map === null || W === true || $ === true) {
        const Ut = this.type !== _i ? { minFilter: Dn, magFilter: Dn } : {};
        K.map !== null && K.map.dispose(), K.map = new gs(s.x, s.y, Ut), K.map.texture.name = ft.name + ".shadowMap", K.camera.updateProjectionMatrix();
      }
      n.setRenderTarget(K.map), n.clear();
      const Ct = K.getViewportCount();
      for (let Ut = 0; Ut < Ct; Ut++) {
        const Jt = K.getViewport(Ut);
        a.set(r.x * Jt.x, r.y * Jt.y, r.x * Jt.z, r.y * Jt.w), H.viewport(a), K.updateMatrices(ft, Ut), i = K.getFrustum(), y(R, L, K.camera, ft, this.type);
      }
      K.isPointLightShadow !== true && this.type === _i && S(K, L), K.needsUpdate = false;
    }
    d = this.type, m.needsUpdate = false, n.setRenderTarget(E, w, D);
  };
  function S(A, R) {
    const L = t.update(x);
    u.defines.VSM_SAMPLES !== A.blurSamples && (u.defines.VSM_SAMPLES = A.blurSamples, p.defines.VSM_SAMPLES = A.blurSamples, u.needsUpdate = true, p.needsUpdate = true), A.mapPass === null && (A.mapPass = new gs(s.x, s.y)), u.uniforms.shadow_pass.value = A.map.texture, u.uniforms.resolution.value = A.mapSize, u.uniforms.radius.value = A.radius, n.setRenderTarget(A.mapPass), n.clear(), n.renderBufferDirect(R, null, L, u, x, null), p.uniforms.shadow_pass.value = A.mapPass.texture, p.uniforms.resolution.value = A.mapSize, p.uniforms.radius.value = A.radius, n.setRenderTarget(A.map), n.clear(), n.renderBufferDirect(R, null, L, p, x, null);
  }
  function M(A, R, L, E) {
    let w = null;
    const D = L.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
    if (D !== void 0) w = D;
    else if (w = L.isPointLight === true ? l : o, n.localClippingEnabled && R.clipShadows === true && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const H = w.uuid, W = R.uuid;
      let $ = c[H];
      $ === void 0 && ($ = {}, c[H] = $);
      let st = $[W];
      st === void 0 && (st = w.clone(), $[W] = st, R.addEventListener("dispose", I)), w = st;
    }
    if (w.visible = R.visible, w.wireframe = R.wireframe, E === _i ? w.side = R.shadowSide !== null ? R.shadowSide : R.side : w.side = R.shadowSide !== null ? R.shadowSide : f[R.side], w.alphaMap = R.alphaMap, w.alphaTest = R.alphaTest, w.map = R.map, w.clipShadows = R.clipShadows, w.clippingPlanes = R.clippingPlanes, w.clipIntersection = R.clipIntersection, w.displacementMap = R.displacementMap, w.displacementScale = R.displacementScale, w.displacementBias = R.displacementBias, w.wireframeLinewidth = R.wireframeLinewidth, w.linewidth = R.linewidth, L.isPointLight === true && w.isMeshDistanceMaterial === true) {
      const H = n.properties.get(w);
      H.light = L;
    }
    return w;
  }
  function y(A, R, L, E, w) {
    if (A.visible === false) return;
    if (A.layers.test(R.layers) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && w === _i) && (!A.frustumCulled || i.intersectsObject(A))) {
      A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, A.matrixWorld);
      const W = t.update(A), $ = A.material;
      if (Array.isArray($)) {
        const st = W.groups;
        for (let Z = 0, ft = st.length; Z < ft; Z++) {
          const K = st[Z], St = $[K.materialIndex];
          if (St && St.visible) {
            const Ct = M(A, St, E, w);
            A.onBeforeShadow(n, A, R, L, W, Ct, K), n.renderBufferDirect(L, null, W, Ct, A, K), A.onAfterShadow(n, A, R, L, W, Ct, K);
          }
        }
      } else if ($.visible) {
        const st = M(A, $, E, w);
        A.onBeforeShadow(n, A, R, L, W, st, null), n.renderBufferDirect(L, null, W, st, A, null), A.onAfterShadow(n, A, R, L, W, st, null);
      }
    }
    const H = A.children;
    for (let W = 0, $ = H.length; W < $; W++) y(H[W], R, L, E, w);
  }
  function I(A) {
    A.target.removeEventListener("dispose", I);
    for (const L in c) {
      const E = c[L], w = A.target.uuid;
      w in E && (E[w].dispose(), delete E[w]);
    }
  }
}
const Wx = { [Bl]: kl, [Gl]: Wl, [Vl]: Xl, [tr]: Hl, [kl]: Bl, [Wl]: Gl, [Xl]: Vl, [Hl]: tr };
function Xx(n, t) {
  function e() {
    let F = false;
    const Mt = new Ae();
    let J = null;
    const nt = new Ae(0, 0, 0, 0);
    return { setMask: function(bt) {
      J !== bt && !F && (n.colorMask(bt, bt, bt, bt), J = bt);
    }, setLocked: function(bt) {
      F = bt;
    }, setClear: function(bt, Tt, te, Le, He) {
      He === true && (bt *= Le, Tt *= Le, te *= Le), Mt.set(bt, Tt, te, Le), nt.equals(Mt) === false && (n.clearColor(bt, Tt, te, Le), nt.copy(Mt));
    }, reset: function() {
      F = false, J = null, nt.set(-1, 0, 0, 0);
    } };
  }
  function i() {
    let F = false, Mt = false, J = null, nt = null, bt = null;
    return { setReversed: function(Tt) {
      if (Mt !== Tt) {
        const te = t.get("EXT_clip_control");
        Mt ? te.clipControlEXT(te.LOWER_LEFT_EXT, te.ZERO_TO_ONE_EXT) : te.clipControlEXT(te.LOWER_LEFT_EXT, te.NEGATIVE_ONE_TO_ONE_EXT);
        const Le = bt;
        bt = null, this.setClear(Le);
      }
      Mt = Tt;
    }, getReversed: function() {
      return Mt;
    }, setTest: function(Tt) {
      Tt ? xt(n.DEPTH_TEST) : qt(n.DEPTH_TEST);
    }, setMask: function(Tt) {
      J !== Tt && !F && (n.depthMask(Tt), J = Tt);
    }, setFunc: function(Tt) {
      if (Mt && (Tt = Wx[Tt]), nt !== Tt) {
        switch (Tt) {
          case Bl:
            n.depthFunc(n.NEVER);
            break;
          case kl:
            n.depthFunc(n.ALWAYS);
            break;
          case Gl:
            n.depthFunc(n.LESS);
            break;
          case tr:
            n.depthFunc(n.LEQUAL);
            break;
          case Vl:
            n.depthFunc(n.EQUAL);
            break;
          case Hl:
            n.depthFunc(n.GEQUAL);
            break;
          case Wl:
            n.depthFunc(n.GREATER);
            break;
          case Xl:
            n.depthFunc(n.NOTEQUAL);
            break;
          default:
            n.depthFunc(n.LEQUAL);
        }
        nt = Tt;
      }
    }, setLocked: function(Tt) {
      F = Tt;
    }, setClear: function(Tt) {
      bt !== Tt && (Mt && (Tt = 1 - Tt), n.clearDepth(Tt), bt = Tt);
    }, reset: function() {
      F = false, J = null, nt = null, bt = null, Mt = false;
    } };
  }
  function s() {
    let F = false, Mt = null, J = null, nt = null, bt = null, Tt = null, te = null, Le = null, He = null;
    return { setTest: function(be) {
      F || (be ? xt(n.STENCIL_TEST) : qt(n.STENCIL_TEST));
    }, setMask: function(be) {
      Mt !== be && !F && (n.stencilMask(be), Mt = be);
    }, setFunc: function(be, kn, ci) {
      (J !== be || nt !== kn || bt !== ci) && (n.stencilFunc(be, kn, ci), J = be, nt = kn, bt = ci);
    }, setOp: function(be, kn, ci) {
      (Tt !== be || te !== kn || Le !== ci) && (n.stencilOp(be, kn, ci), Tt = be, te = kn, Le = ci);
    }, setLocked: function(be) {
      F = be;
    }, setClear: function(be) {
      He !== be && (n.clearStencil(be), He = be);
    }, reset: function() {
      F = false, Mt = null, J = null, nt = null, bt = null, Tt = null, te = null, Le = null, He = null;
    } };
  }
  const r = new e(), a = new i(), o = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, f = {}, u = /* @__PURE__ */ new WeakMap(), p = [], g = null, x = false, m = null, d = null, S = null, M = null, y = null, I = null, A = null, R = new Lt(0, 0, 0), L = 0, E = false, w = null, D = null, H = null, W = null, $ = null;
  const st = n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let Z = false, ft = 0;
  const K = n.getParameter(n.VERSION);
  K.indexOf("WebGL") !== -1 ? (ft = parseFloat(/^WebGL (\d)/.exec(K)[1]), Z = ft >= 1) : K.indexOf("OpenGL ES") !== -1 && (ft = parseFloat(/^OpenGL ES (\d)/.exec(K)[1]), Z = ft >= 2);
  let St = null, Ct = {};
  const Ut = n.getParameter(n.SCISSOR_BOX), Jt = n.getParameter(n.VIEWPORT), ue = new Ae().fromArray(Ut), it = new Ae().fromArray(Jt);
  function gt(F, Mt, J, nt) {
    const bt = new Uint8Array(4), Tt = n.createTexture();
    n.bindTexture(F, Tt), n.texParameteri(F, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(F, n.TEXTURE_MAG_FILTER, n.NEAREST);
    for (let te = 0; te < J; te++) F === n.TEXTURE_3D || F === n.TEXTURE_2D_ARRAY ? n.texImage3D(Mt, 0, n.RGBA, 1, 1, nt, 0, n.RGBA, n.UNSIGNED_BYTE, bt) : n.texImage2D(Mt + te, 0, n.RGBA, 1, 1, 0, n.RGBA, n.UNSIGNED_BYTE, bt);
    return Tt;
  }
  const Ft = {};
  Ft[n.TEXTURE_2D] = gt(n.TEXTURE_2D, n.TEXTURE_2D, 1), Ft[n.TEXTURE_CUBE_MAP] = gt(n.TEXTURE_CUBE_MAP, n.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Ft[n.TEXTURE_2D_ARRAY] = gt(n.TEXTURE_2D_ARRAY, n.TEXTURE_2D_ARRAY, 1, 1), Ft[n.TEXTURE_3D] = gt(n.TEXTURE_3D, n.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), xt(n.DEPTH_TEST), a.setFunc(tr), ct(false), Dt(Nh), xt(n.CULL_FACE), U(Wi);
  function xt(F) {
    h[F] !== true && (n.enable(F), h[F] = true);
  }
  function qt(F) {
    h[F] !== false && (n.disable(F), h[F] = false);
  }
  function Kt(F, Mt) {
    return f[F] !== Mt ? (n.bindFramebuffer(F, Mt), f[F] = Mt, F === n.DRAW_FRAMEBUFFER && (f[n.FRAMEBUFFER] = Mt), F === n.FRAMEBUFFER && (f[n.DRAW_FRAMEBUFFER] = Mt), true) : false;
  }
  function Zt(F, Mt) {
    let J = p, nt = false;
    if (F) {
      J = u.get(Mt), J === void 0 && (J = [], u.set(Mt, J));
      const bt = F.textures;
      if (J.length !== bt.length || J[0] !== n.COLOR_ATTACHMENT0) {
        for (let Tt = 0, te = bt.length; Tt < te; Tt++) J[Tt] = n.COLOR_ATTACHMENT0 + Tt;
        J.length = bt.length, nt = true;
      }
    } else J[0] !== n.BACK && (J[0] = n.BACK, nt = true);
    nt && n.drawBuffers(J);
  }
  function ce(F) {
    return g !== F ? (n.useProgram(F), g = F, true) : false;
  }
  const rt = { [rs]: n.FUNC_ADD, [Yd]: n.FUNC_SUBTRACT, [$d]: n.FUNC_REVERSE_SUBTRACT };
  rt[jd] = n.MIN, rt[Zd] = n.MAX;
  const ut = { [Jd]: n.ZERO, [Kd]: n.ONE, [Qd]: n.SRC_COLOR, [Fl]: n.SRC_ALPHA, [rp]: n.SRC_ALPHA_SATURATE, [ip]: n.DST_COLOR, [ep]: n.DST_ALPHA, [tp]: n.ONE_MINUS_SRC_COLOR, [zl]: n.ONE_MINUS_SRC_ALPHA, [sp]: n.ONE_MINUS_DST_COLOR, [np]: n.ONE_MINUS_DST_ALPHA, [ap]: n.CONSTANT_COLOR, [op]: n.ONE_MINUS_CONSTANT_COLOR, [lp]: n.CONSTANT_ALPHA, [cp]: n.ONE_MINUS_CONSTANT_ALPHA };
  function U(F, Mt, J, nt, bt, Tt, te, Le, He, be) {
    if (F === Wi) {
      x === true && (qt(n.BLEND), x = false);
      return;
    }
    if (x === false && (xt(n.BLEND), x = true), F !== qd) {
      if (F !== m || be !== E) {
        if ((d !== rs || y !== rs) && (n.blendEquation(n.FUNC_ADD), d = rs, y = rs), be) switch (F) {
          case Jn:
            n.blendFuncSeparate(n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case kt:
            n.blendFunc(n.ONE, n.ONE);
            break;
          case Fh:
            n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
            break;
          case zh:
            n.blendFuncSeparate(n.ZERO, n.SRC_COLOR, n.ZERO, n.SRC_ALPHA);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", F);
            break;
        }
        else switch (F) {
          case Jn:
            n.blendFuncSeparate(n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case kt:
            n.blendFunc(n.SRC_ALPHA, n.ONE);
            break;
          case Fh:
            n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
            break;
          case zh:
            n.blendFunc(n.ZERO, n.SRC_COLOR);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", F);
            break;
        }
        S = null, M = null, I = null, A = null, R.set(0, 0, 0), L = 0, m = F, E = be;
      }
      return;
    }
    bt = bt || Mt, Tt = Tt || J, te = te || nt, (Mt !== d || bt !== y) && (n.blendEquationSeparate(rt[Mt], rt[bt]), d = Mt, y = bt), (J !== S || nt !== M || Tt !== I || te !== A) && (n.blendFuncSeparate(ut[J], ut[nt], ut[Tt], ut[te]), S = J, M = nt, I = Tt, A = te), (Le.equals(R) === false || He !== L) && (n.blendColor(Le.r, Le.g, Le.b, He), R.copy(Le), L = He), m = F, E = false;
  }
  function zt(F, Mt) {
    F.side === xe ? qt(n.CULL_FACE) : xt(n.CULL_FACE);
    let J = F.side === yn;
    Mt && (J = !J), ct(J), F.blending === Jn && F.transparent === false ? U(Wi) : U(F.blending, F.blendEquation, F.blendSrc, F.blendDst, F.blendEquationAlpha, F.blendSrcAlpha, F.blendDstAlpha, F.blendColor, F.blendAlpha, F.premultipliedAlpha), a.setFunc(F.depthFunc), a.setTest(F.depthTest), a.setMask(F.depthWrite), r.setMask(F.colorWrite);
    const nt = F.stencilWrite;
    o.setTest(nt), nt && (o.setMask(F.stencilWriteMask), o.setFunc(F.stencilFunc, F.stencilRef, F.stencilFuncMask), o.setOp(F.stencilFail, F.stencilZFail, F.stencilZPass)), $t(F.polygonOffset, F.polygonOffsetFactor, F.polygonOffsetUnits), F.alphaToCoverage === true ? xt(n.SAMPLE_ALPHA_TO_COVERAGE) : qt(n.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function ct(F) {
    w !== F && (F ? n.frontFace(n.CW) : n.frontFace(n.CCW), w = F);
  }
  function Dt(F) {
    F !== Hd ? (xt(n.CULL_FACE), F !== D && (F === Nh ? n.cullFace(n.BACK) : F === Wd ? n.cullFace(n.FRONT) : n.cullFace(n.FRONT_AND_BACK))) : qt(n.CULL_FACE), D = F;
  }
  function yt(F) {
    F !== H && (Z && n.lineWidth(F), H = F);
  }
  function $t(F, Mt, J) {
    F ? (xt(n.POLYGON_OFFSET_FILL), (W !== Mt || $ !== J) && (n.polygonOffset(Mt, J), W = Mt, $ = J)) : qt(n.POLYGON_OFFSET_FILL);
  }
  function Rt(F) {
    F ? xt(n.SCISSOR_TEST) : qt(n.SCISSOR_TEST);
  }
  function C(F) {
    F === void 0 && (F = n.TEXTURE0 + st - 1), St !== F && (n.activeTexture(F), St = F);
  }
  function b(F, Mt, J) {
    J === void 0 && (St === null ? J = n.TEXTURE0 + st - 1 : J = St);
    let nt = Ct[J];
    nt === void 0 && (nt = { type: void 0, texture: void 0 }, Ct[J] = nt), (nt.type !== F || nt.texture !== Mt) && (St !== J && (n.activeTexture(J), St = J), n.bindTexture(F, Mt || Ft[F]), nt.type = F, nt.texture = Mt);
  }
  function V() {
    const F = Ct[St];
    F !== void 0 && F.type !== void 0 && (n.bindTexture(F.type, null), F.type = void 0, F.texture = void 0);
  }
  function et() {
    try {
      n.compressedTexImage2D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function at() {
    try {
      n.compressedTexImage3D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Q() {
    try {
      n.texSubImage2D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Nt() {
    try {
      n.texSubImage3D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function wt() {
    try {
      n.compressedTexSubImage2D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Ot() {
    try {
      n.compressedTexSubImage3D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function O() {
    try {
      n.texStorage2D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function N() {
    try {
      n.texStorage3D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function B() {
    try {
      n.texImage2D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function X() {
    try {
      n.texImage3D.apply(n, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function ot(F) {
    ue.equals(F) === false && (n.scissor(F.x, F.y, F.z, F.w), ue.copy(F));
  }
  function lt(F) {
    it.equals(F) === false && (n.viewport(F.x, F.y, F.z, F.w), it.copy(F));
  }
  function Et(F, Mt) {
    let J = c.get(Mt);
    J === void 0 && (J = /* @__PURE__ */ new WeakMap(), c.set(Mt, J));
    let nt = J.get(F);
    nt === void 0 && (nt = n.getUniformBlockIndex(Mt, F.name), J.set(F, nt));
  }
  function It(F, Mt) {
    const nt = c.get(Mt).get(F);
    l.get(Mt) !== nt && (n.uniformBlockBinding(Mt, nt, F.__bindingPointIndex), l.set(Mt, nt));
  }
  function ne() {
    n.disable(n.BLEND), n.disable(n.CULL_FACE), n.disable(n.DEPTH_TEST), n.disable(n.POLYGON_OFFSET_FILL), n.disable(n.SCISSOR_TEST), n.disable(n.STENCIL_TEST), n.disable(n.SAMPLE_ALPHA_TO_COVERAGE), n.blendEquation(n.FUNC_ADD), n.blendFunc(n.ONE, n.ZERO), n.blendFuncSeparate(n.ONE, n.ZERO, n.ONE, n.ZERO), n.blendColor(0, 0, 0, 0), n.colorMask(true, true, true, true), n.clearColor(0, 0, 0, 0), n.depthMask(true), n.depthFunc(n.LESS), a.setReversed(false), n.clearDepth(1), n.stencilMask(4294967295), n.stencilFunc(n.ALWAYS, 0, 4294967295), n.stencilOp(n.KEEP, n.KEEP, n.KEEP), n.clearStencil(0), n.cullFace(n.BACK), n.frontFace(n.CCW), n.polygonOffset(0, 0), n.activeTexture(n.TEXTURE0), n.bindFramebuffer(n.FRAMEBUFFER, null), n.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), n.bindFramebuffer(n.READ_FRAMEBUFFER, null), n.useProgram(null), n.lineWidth(1), n.scissor(0, 0, n.canvas.width, n.canvas.height), n.viewport(0, 0, n.canvas.width, n.canvas.height), h = {}, St = null, Ct = {}, f = {}, u = /* @__PURE__ */ new WeakMap(), p = [], g = null, x = false, m = null, d = null, S = null, M = null, y = null, I = null, A = null, R = new Lt(0, 0, 0), L = 0, E = false, w = null, D = null, H = null, W = null, $ = null, ue.set(0, 0, n.canvas.width, n.canvas.height), it.set(0, 0, n.canvas.width, n.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: xt, disable: qt, bindFramebuffer: Kt, drawBuffers: Zt, useProgram: ce, setBlending: U, setMaterial: zt, setFlipSided: ct, setCullFace: Dt, setLineWidth: yt, setPolygonOffset: $t, setScissorTest: Rt, activeTexture: C, bindTexture: b, unbindTexture: V, compressedTexImage2D: et, compressedTexImage3D: at, texImage2D: B, texImage3D: X, updateUBOMapping: Et, uniformBlockBinding: It, texStorage2D: O, texStorage3D: N, texSubImage2D: Q, texSubImage3D: Nt, compressedTexSubImage2D: wt, compressedTexSubImage3D: Ot, scissor: ot, viewport: lt, reset: ne };
}
function Uf(n, t, e, i) {
  const s = qx(i);
  switch (e) {
    case wu:
      return n * t;
    case Tu:
      return n * t;
    case Au:
      return n * t * 2;
    case $c:
      return n * t / s.components * s.byteLength;
    case jc:
      return n * t / s.components * s.byteLength;
    case Cu:
      return n * t * 2 / s.components * s.byteLength;
    case Zc:
      return n * t * 2 / s.components * s.byteLength;
    case Eu:
      return n * t * 3 / s.components * s.byteLength;
    case jn:
      return n * t * 4 / s.components * s.byteLength;
    case Jc:
      return n * t * 4 / s.components * s.byteLength;
    case no:
    case io:
      return Math.floor((n + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case so:
    case ro:
      return Math.floor((n + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Zl:
    case Kl:
      return Math.max(n, 16) * Math.max(t, 8) / 4;
    case jl:
    case Jl:
      return Math.max(n, 8) * Math.max(t, 8) / 2;
    case Ql:
    case tc:
      return Math.floor((n + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case ec:
      return Math.floor((n + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case nc:
      return Math.floor((n + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ic:
      return Math.floor((n + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case sc:
      return Math.floor((n + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case rc:
      return Math.floor((n + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case ac:
      return Math.floor((n + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case oc:
      return Math.floor((n + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case lc:
      return Math.floor((n + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case cc:
      return Math.floor((n + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case hc:
      return Math.floor((n + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case fc:
      return Math.floor((n + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case uc:
      return Math.floor((n + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case dc:
      return Math.floor((n + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case pc:
      return Math.floor((n + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case mc:
      return Math.floor((n + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case ao:
    case gc:
    case vc:
      return Math.ceil(n / 4) * Math.ceil(t / 4) * 16;
    case Ru:
    case xc:
      return Math.ceil(n / 4) * Math.ceil(t / 4) * 8;
    case _c:
    case yc:
      return Math.ceil(n / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function qx(n) {
  switch (n) {
    case Pi:
    case Mu:
      return { byteLength: 1, components: 1 };
    case Wr:
    case Su:
    case sa:
      return { byteLength: 2, components: 1 };
    case qc:
    case Yc:
      return { byteLength: 2, components: 4 };
    case ms:
    case Xc:
    case ii:
      return { byteLength: 4, components: 1 };
    case bu:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${n}.`);
}
function Yx(n, t, e, i, s, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new ht(), h = /* @__PURE__ */ new WeakMap();
  let f;
  const u = /* @__PURE__ */ new WeakMap();
  let p = false;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(C, b) {
    return p ? new OffscreenCanvas(C, b) : qr("canvas");
  }
  function x(C, b, V) {
    let et = 1;
    const at = Rt(C);
    if ((at.width > V || at.height > V) && (et = V / Math.max(at.width, at.height)), et < 1) if (typeof HTMLImageElement < "u" && C instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && C instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && C instanceof ImageBitmap || typeof VideoFrame < "u" && C instanceof VideoFrame) {
      const Q = Math.floor(et * at.width), Nt = Math.floor(et * at.height);
      f === void 0 && (f = g(Q, Nt));
      const wt = b ? g(Q, Nt) : f;
      return wt.width = Q, wt.height = Nt, wt.getContext("2d").drawImage(C, 0, 0, Q, Nt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + at.width + "x" + at.height + ") to (" + Q + "x" + Nt + ")."), wt;
    } else return "data" in C && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + at.width + "x" + at.height + ")."), C;
    return C;
  }
  function m(C) {
    return C.generateMipmaps;
  }
  function d(C) {
    n.generateMipmap(C);
  }
  function S(C) {
    return C.isWebGLCubeRenderTarget ? n.TEXTURE_CUBE_MAP : C.isWebGL3DRenderTarget ? n.TEXTURE_3D : C.isWebGLArrayRenderTarget || C.isCompressedArrayTexture ? n.TEXTURE_2D_ARRAY : n.TEXTURE_2D;
  }
  function M(C, b, V, et, at = false) {
    if (C !== null) {
      if (n[C] !== void 0) return n[C];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + C + "'");
    }
    let Q = b;
    if (b === n.RED && (V === n.FLOAT && (Q = n.R32F), V === n.HALF_FLOAT && (Q = n.R16F), V === n.UNSIGNED_BYTE && (Q = n.R8)), b === n.RED_INTEGER && (V === n.UNSIGNED_BYTE && (Q = n.R8UI), V === n.UNSIGNED_SHORT && (Q = n.R16UI), V === n.UNSIGNED_INT && (Q = n.R32UI), V === n.BYTE && (Q = n.R8I), V === n.SHORT && (Q = n.R16I), V === n.INT && (Q = n.R32I)), b === n.RG && (V === n.FLOAT && (Q = n.RG32F), V === n.HALF_FLOAT && (Q = n.RG16F), V === n.UNSIGNED_BYTE && (Q = n.RG8)), b === n.RG_INTEGER && (V === n.UNSIGNED_BYTE && (Q = n.RG8UI), V === n.UNSIGNED_SHORT && (Q = n.RG16UI), V === n.UNSIGNED_INT && (Q = n.RG32UI), V === n.BYTE && (Q = n.RG8I), V === n.SHORT && (Q = n.RG16I), V === n.INT && (Q = n.RG32I)), b === n.RGB_INTEGER && (V === n.UNSIGNED_BYTE && (Q = n.RGB8UI), V === n.UNSIGNED_SHORT && (Q = n.RGB16UI), V === n.UNSIGNED_INT && (Q = n.RGB32UI), V === n.BYTE && (Q = n.RGB8I), V === n.SHORT && (Q = n.RGB16I), V === n.INT && (Q = n.RGB32I)), b === n.RGBA_INTEGER && (V === n.UNSIGNED_BYTE && (Q = n.RGBA8UI), V === n.UNSIGNED_SHORT && (Q = n.RGBA16UI), V === n.UNSIGNED_INT && (Q = n.RGBA32UI), V === n.BYTE && (Q = n.RGBA8I), V === n.SHORT && (Q = n.RGBA16I), V === n.INT && (Q = n.RGBA32I)), b === n.RGB && V === n.UNSIGNED_INT_5_9_9_9_REV && (Q = n.RGB9_E5), b === n.RGBA) {
      const Nt = at ? Ro : pe.getTransfer(et);
      V === n.FLOAT && (Q = n.RGBA32F), V === n.HALF_FLOAT && (Q = n.RGBA16F), V === n.UNSIGNED_BYTE && (Q = Nt === Te ? n.SRGB8_ALPHA8 : n.RGBA8), V === n.UNSIGNED_SHORT_4_4_4_4 && (Q = n.RGBA4), V === n.UNSIGNED_SHORT_5_5_5_1 && (Q = n.RGB5_A1);
    }
    return (Q === n.R16F || Q === n.R32F || Q === n.RG16F || Q === n.RG32F || Q === n.RGBA16F || Q === n.RGBA32F) && t.get("EXT_color_buffer_float"), Q;
  }
  function y(C, b) {
    let V;
    return C ? b === null || b === ms || b === ir ? V = n.DEPTH24_STENCIL8 : b === ii ? V = n.DEPTH32F_STENCIL8 : b === Wr && (V = n.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : b === null || b === ms || b === ir ? V = n.DEPTH_COMPONENT24 : b === ii ? V = n.DEPTH_COMPONENT32F : b === Wr && (V = n.DEPTH_COMPONENT16), V;
  }
  function I(C, b) {
    return m(C) === true || C.isFramebufferTexture && C.minFilter !== Dn && C.minFilter !== ni ? Math.log2(Math.max(b.width, b.height)) + 1 : C.mipmaps !== void 0 && C.mipmaps.length > 0 ? C.mipmaps.length : C.isCompressedTexture && Array.isArray(C.image) ? b.mipmaps.length : 1;
  }
  function A(C) {
    const b = C.target;
    b.removeEventListener("dispose", A), L(b), b.isVideoTexture && h.delete(b);
  }
  function R(C) {
    const b = C.target;
    b.removeEventListener("dispose", R), w(b);
  }
  function L(C) {
    const b = i.get(C);
    if (b.__webglInit === void 0) return;
    const V = C.source, et = u.get(V);
    if (et) {
      const at = et[b.__cacheKey];
      at.usedTimes--, at.usedTimes === 0 && E(C), Object.keys(et).length === 0 && u.delete(V);
    }
    i.remove(C);
  }
  function E(C) {
    const b = i.get(C);
    n.deleteTexture(b.__webglTexture);
    const V = C.source, et = u.get(V);
    delete et[b.__cacheKey], a.memory.textures--;
  }
  function w(C) {
    const b = i.get(C);
    if (C.depthTexture && (C.depthTexture.dispose(), i.remove(C.depthTexture)), C.isWebGLCubeRenderTarget) for (let et = 0; et < 6; et++) {
      if (Array.isArray(b.__webglFramebuffer[et])) for (let at = 0; at < b.__webglFramebuffer[et].length; at++) n.deleteFramebuffer(b.__webglFramebuffer[et][at]);
      else n.deleteFramebuffer(b.__webglFramebuffer[et]);
      b.__webglDepthbuffer && n.deleteRenderbuffer(b.__webglDepthbuffer[et]);
    }
    else {
      if (Array.isArray(b.__webglFramebuffer)) for (let et = 0; et < b.__webglFramebuffer.length; et++) n.deleteFramebuffer(b.__webglFramebuffer[et]);
      else n.deleteFramebuffer(b.__webglFramebuffer);
      if (b.__webglDepthbuffer && n.deleteRenderbuffer(b.__webglDepthbuffer), b.__webglMultisampledFramebuffer && n.deleteFramebuffer(b.__webglMultisampledFramebuffer), b.__webglColorRenderbuffer) for (let et = 0; et < b.__webglColorRenderbuffer.length; et++) b.__webglColorRenderbuffer[et] && n.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);
      b.__webglDepthRenderbuffer && n.deleteRenderbuffer(b.__webglDepthRenderbuffer);
    }
    const V = C.textures;
    for (let et = 0, at = V.length; et < at; et++) {
      const Q = i.get(V[et]);
      Q.__webglTexture && (n.deleteTexture(Q.__webglTexture), a.memory.textures--), i.remove(V[et]);
    }
    i.remove(C);
  }
  let D = 0;
  function H() {
    D = 0;
  }
  function W() {
    const C = D;
    return C >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + C + " texture units while this GPU supports only " + s.maxTextures), D += 1, C;
  }
  function $(C) {
    const b = [];
    return b.push(C.wrapS), b.push(C.wrapT), b.push(C.wrapR || 0), b.push(C.magFilter), b.push(C.minFilter), b.push(C.anisotropy), b.push(C.internalFormat), b.push(C.format), b.push(C.type), b.push(C.generateMipmaps), b.push(C.premultiplyAlpha), b.push(C.flipY), b.push(C.unpackAlignment), b.push(C.colorSpace), b.join();
  }
  function st(C, b) {
    const V = i.get(C);
    if (C.isVideoTexture && yt(C), C.isRenderTargetTexture === false && C.version > 0 && V.__version !== C.version) {
      const et = C.image;
      if (et === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (et.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        it(V, C, b);
        return;
      }
    }
    e.bindTexture(n.TEXTURE_2D, V.__webglTexture, n.TEXTURE0 + b);
  }
  function Z(C, b) {
    const V = i.get(C);
    if (C.version > 0 && V.__version !== C.version) {
      it(V, C, b);
      return;
    }
    e.bindTexture(n.TEXTURE_2D_ARRAY, V.__webglTexture, n.TEXTURE0 + b);
  }
  function ft(C, b) {
    const V = i.get(C);
    if (C.version > 0 && V.__version !== C.version) {
      it(V, C, b);
      return;
    }
    e.bindTexture(n.TEXTURE_3D, V.__webglTexture, n.TEXTURE0 + b);
  }
  function K(C, b) {
    const V = i.get(C);
    if (C.version > 0 && V.__version !== C.version) {
      gt(V, C, b);
      return;
    }
    e.bindTexture(n.TEXTURE_CUBE_MAP, V.__webglTexture, n.TEXTURE0 + b);
  }
  const St = { [Ri]: n.REPEAT, [ls]: n.CLAMP_TO_EDGE, [$l]: n.MIRRORED_REPEAT }, Ct = { [Dn]: n.NEAREST, [_p]: n.NEAREST_MIPMAP_NEAREST, [xa]: n.NEAREST_MIPMAP_LINEAR, [ni]: n.LINEAR, [Xo]: n.LINEAR_MIPMAP_NEAREST, [cs]: n.LINEAR_MIPMAP_LINEAR }, Ut = { [bp]: n.NEVER, [Rp]: n.ALWAYS, [wp]: n.LESS, [Iu]: n.LEQUAL, [Ep]: n.EQUAL, [Cp]: n.GEQUAL, [Tp]: n.GREATER, [Ap]: n.NOTEQUAL };
  function Jt(C, b) {
    if (b.type === ii && t.has("OES_texture_float_linear") === false && (b.magFilter === ni || b.magFilter === Xo || b.magFilter === xa || b.magFilter === cs || b.minFilter === ni || b.minFilter === Xo || b.minFilter === xa || b.minFilter === cs) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), n.texParameteri(C, n.TEXTURE_WRAP_S, St[b.wrapS]), n.texParameteri(C, n.TEXTURE_WRAP_T, St[b.wrapT]), (C === n.TEXTURE_3D || C === n.TEXTURE_2D_ARRAY) && n.texParameteri(C, n.TEXTURE_WRAP_R, St[b.wrapR]), n.texParameteri(C, n.TEXTURE_MAG_FILTER, Ct[b.magFilter]), n.texParameteri(C, n.TEXTURE_MIN_FILTER, Ct[b.minFilter]), b.compareFunction && (n.texParameteri(C, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE), n.texParameteri(C, n.TEXTURE_COMPARE_FUNC, Ut[b.compareFunction])), t.has("EXT_texture_filter_anisotropic") === true) {
      if (b.magFilter === Dn || b.minFilter !== xa && b.minFilter !== cs || b.type === ii && t.has("OES_texture_float_linear") === false) return;
      if (b.anisotropy > 1 || i.get(b).__currentAnisotropy) {
        const V = t.get("EXT_texture_filter_anisotropic");
        n.texParameterf(C, V.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(b.anisotropy, s.getMaxAnisotropy())), i.get(b).__currentAnisotropy = b.anisotropy;
      }
    }
  }
  function ue(C, b) {
    let V = false;
    C.__webglInit === void 0 && (C.__webglInit = true, b.addEventListener("dispose", A));
    const et = b.source;
    let at = u.get(et);
    at === void 0 && (at = {}, u.set(et, at));
    const Q = $(b);
    if (Q !== C.__cacheKey) {
      at[Q] === void 0 && (at[Q] = { texture: n.createTexture(), usedTimes: 0 }, a.memory.textures++, V = true), at[Q].usedTimes++;
      const Nt = at[C.__cacheKey];
      Nt !== void 0 && (at[C.__cacheKey].usedTimes--, Nt.usedTimes === 0 && E(b)), C.__cacheKey = Q, C.__webglTexture = at[Q].texture;
    }
    return V;
  }
  function it(C, b, V) {
    let et = n.TEXTURE_2D;
    (b.isDataArrayTexture || b.isCompressedArrayTexture) && (et = n.TEXTURE_2D_ARRAY), b.isData3DTexture && (et = n.TEXTURE_3D);
    const at = ue(C, b), Q = b.source;
    e.bindTexture(et, C.__webglTexture, n.TEXTURE0 + V);
    const Nt = i.get(Q);
    if (Q.version !== Nt.__version || at === true) {
      e.activeTexture(n.TEXTURE0 + V);
      const wt = pe.getPrimaries(pe.workingColorSpace), Ot = b.colorSpace === Yn ? null : pe.getPrimaries(b.colorSpace), O = b.colorSpace === Yn || wt === Ot ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, b.flipY), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, b.premultiplyAlpha), n.pixelStorei(n.UNPACK_ALIGNMENT, b.unpackAlignment), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, O);
      let N = x(b.image, false, s.maxTextureSize);
      N = $t(b, N);
      const B = r.convert(b.format, b.colorSpace), X = r.convert(b.type);
      let ot = M(b.internalFormat, B, X, b.colorSpace, b.isVideoTexture);
      Jt(et, b);
      let lt;
      const Et = b.mipmaps, It = b.isVideoTexture !== true, ne = Nt.__version === void 0 || at === true, F = Q.dataReady, Mt = I(b, N);
      if (b.isDepthTexture) ot = y(b.format === sr, b.type), ne && (It ? e.texStorage2D(n.TEXTURE_2D, 1, ot, N.width, N.height) : e.texImage2D(n.TEXTURE_2D, 0, ot, N.width, N.height, 0, B, X, null));
      else if (b.isDataTexture) if (Et.length > 0) {
        It && ne && e.texStorage2D(n.TEXTURE_2D, Mt, ot, Et[0].width, Et[0].height);
        for (let J = 0, nt = Et.length; J < nt; J++) lt = Et[J], It ? F && e.texSubImage2D(n.TEXTURE_2D, J, 0, 0, lt.width, lt.height, B, X, lt.data) : e.texImage2D(n.TEXTURE_2D, J, ot, lt.width, lt.height, 0, B, X, lt.data);
        b.generateMipmaps = false;
      } else It ? (ne && e.texStorage2D(n.TEXTURE_2D, Mt, ot, N.width, N.height), F && e.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, N.width, N.height, B, X, N.data)) : e.texImage2D(n.TEXTURE_2D, 0, ot, N.width, N.height, 0, B, X, N.data);
      else if (b.isCompressedTexture) if (b.isCompressedArrayTexture) {
        It && ne && e.texStorage3D(n.TEXTURE_2D_ARRAY, Mt, ot, Et[0].width, Et[0].height, N.depth);
        for (let J = 0, nt = Et.length; J < nt; J++) if (lt = Et[J], b.format !== jn) if (B !== null) if (It) {
          if (F) if (b.layerUpdates.size > 0) {
            const bt = Uf(lt.width, lt.height, b.format, b.type);
            for (const Tt of b.layerUpdates) {
              const te = lt.data.subarray(Tt * bt / lt.data.BYTES_PER_ELEMENT, (Tt + 1) * bt / lt.data.BYTES_PER_ELEMENT);
              e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, J, 0, 0, Tt, lt.width, lt.height, 1, B, te);
            }
            b.clearLayerUpdates();
          } else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, J, 0, 0, 0, lt.width, lt.height, N.depth, B, lt.data);
        } else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY, J, ot, lt.width, lt.height, N.depth, 0, lt.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else It ? F && e.texSubImage3D(n.TEXTURE_2D_ARRAY, J, 0, 0, 0, lt.width, lt.height, N.depth, B, X, lt.data) : e.texImage3D(n.TEXTURE_2D_ARRAY, J, ot, lt.width, lt.height, N.depth, 0, B, X, lt.data);
      } else {
        It && ne && e.texStorage2D(n.TEXTURE_2D, Mt, ot, Et[0].width, Et[0].height);
        for (let J = 0, nt = Et.length; J < nt; J++) lt = Et[J], b.format !== jn ? B !== null ? It ? F && e.compressedTexSubImage2D(n.TEXTURE_2D, J, 0, 0, lt.width, lt.height, B, lt.data) : e.compressedTexImage2D(n.TEXTURE_2D, J, ot, lt.width, lt.height, 0, lt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : It ? F && e.texSubImage2D(n.TEXTURE_2D, J, 0, 0, lt.width, lt.height, B, X, lt.data) : e.texImage2D(n.TEXTURE_2D, J, ot, lt.width, lt.height, 0, B, X, lt.data);
      }
      else if (b.isDataArrayTexture) if (It) {
        if (ne && e.texStorage3D(n.TEXTURE_2D_ARRAY, Mt, ot, N.width, N.height, N.depth), F) if (b.layerUpdates.size > 0) {
          const J = Uf(N.width, N.height, b.format, b.type);
          for (const nt of b.layerUpdates) {
            const bt = N.data.subarray(nt * J / N.data.BYTES_PER_ELEMENT, (nt + 1) * J / N.data.BYTES_PER_ELEMENT);
            e.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, nt, N.width, N.height, 1, B, X, bt);
          }
          b.clearLayerUpdates();
        } else e.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, N.width, N.height, N.depth, B, X, N.data);
      } else e.texImage3D(n.TEXTURE_2D_ARRAY, 0, ot, N.width, N.height, N.depth, 0, B, X, N.data);
      else if (b.isData3DTexture) It ? (ne && e.texStorage3D(n.TEXTURE_3D, Mt, ot, N.width, N.height, N.depth), F && e.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, N.width, N.height, N.depth, B, X, N.data)) : e.texImage3D(n.TEXTURE_3D, 0, ot, N.width, N.height, N.depth, 0, B, X, N.data);
      else if (b.isFramebufferTexture) {
        if (ne) if (It) e.texStorage2D(n.TEXTURE_2D, Mt, ot, N.width, N.height);
        else {
          let J = N.width, nt = N.height;
          for (let bt = 0; bt < Mt; bt++) e.texImage2D(n.TEXTURE_2D, bt, ot, J, nt, 0, B, X, null), J >>= 1, nt >>= 1;
        }
      } else if (Et.length > 0) {
        if (It && ne) {
          const J = Rt(Et[0]);
          e.texStorage2D(n.TEXTURE_2D, Mt, ot, J.width, J.height);
        }
        for (let J = 0, nt = Et.length; J < nt; J++) lt = Et[J], It ? F && e.texSubImage2D(n.TEXTURE_2D, J, 0, 0, B, X, lt) : e.texImage2D(n.TEXTURE_2D, J, ot, B, X, lt);
        b.generateMipmaps = false;
      } else if (It) {
        if (ne) {
          const J = Rt(N);
          e.texStorage2D(n.TEXTURE_2D, Mt, ot, J.width, J.height);
        }
        F && e.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, B, X, N);
      } else e.texImage2D(n.TEXTURE_2D, 0, ot, B, X, N);
      m(b) && d(et), Nt.__version = Q.version, b.onUpdate && b.onUpdate(b);
    }
    C.__version = b.version;
  }
  function gt(C, b, V) {
    if (b.image.length !== 6) return;
    const et = ue(C, b), at = b.source;
    e.bindTexture(n.TEXTURE_CUBE_MAP, C.__webglTexture, n.TEXTURE0 + V);
    const Q = i.get(at);
    if (at.version !== Q.__version || et === true) {
      e.activeTexture(n.TEXTURE0 + V);
      const Nt = pe.getPrimaries(pe.workingColorSpace), wt = b.colorSpace === Yn ? null : pe.getPrimaries(b.colorSpace), Ot = b.colorSpace === Yn || Nt === wt ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, b.flipY), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, b.premultiplyAlpha), n.pixelStorei(n.UNPACK_ALIGNMENT, b.unpackAlignment), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ot);
      const O = b.isCompressedTexture || b.image[0].isCompressedTexture, N = b.image[0] && b.image[0].isDataTexture, B = [];
      for (let nt = 0; nt < 6; nt++) !O && !N ? B[nt] = x(b.image[nt], true, s.maxCubemapSize) : B[nt] = N ? b.image[nt].image : b.image[nt], B[nt] = $t(b, B[nt]);
      const X = B[0], ot = r.convert(b.format, b.colorSpace), lt = r.convert(b.type), Et = M(b.internalFormat, ot, lt, b.colorSpace), It = b.isVideoTexture !== true, ne = Q.__version === void 0 || et === true, F = at.dataReady;
      let Mt = I(b, X);
      Jt(n.TEXTURE_CUBE_MAP, b);
      let J;
      if (O) {
        It && ne && e.texStorage2D(n.TEXTURE_CUBE_MAP, Mt, Et, X.width, X.height);
        for (let nt = 0; nt < 6; nt++) {
          J = B[nt].mipmaps;
          for (let bt = 0; bt < J.length; bt++) {
            const Tt = J[bt];
            b.format !== jn ? ot !== null ? It ? F && e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt, 0, 0, Tt.width, Tt.height, ot, Tt.data) : e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt, Et, Tt.width, Tt.height, 0, Tt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : It ? F && e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt, 0, 0, Tt.width, Tt.height, ot, lt, Tt.data) : e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt, Et, Tt.width, Tt.height, 0, ot, lt, Tt.data);
          }
        }
      } else {
        if (J = b.mipmaps, It && ne) {
          J.length > 0 && Mt++;
          const nt = Rt(B[0]);
          e.texStorage2D(n.TEXTURE_CUBE_MAP, Mt, Et, nt.width, nt.height);
        }
        for (let nt = 0; nt < 6; nt++) if (N) {
          It ? F && e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, 0, 0, 0, B[nt].width, B[nt].height, ot, lt, B[nt].data) : e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, 0, Et, B[nt].width, B[nt].height, 0, ot, lt, B[nt].data);
          for (let bt = 0; bt < J.length; bt++) {
            const te = J[bt].image[nt].image;
            It ? F && e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt + 1, 0, 0, te.width, te.height, ot, lt, te.data) : e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt + 1, Et, te.width, te.height, 0, ot, lt, te.data);
          }
        } else {
          It ? F && e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, 0, 0, 0, ot, lt, B[nt]) : e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, 0, Et, ot, lt, B[nt]);
          for (let bt = 0; bt < J.length; bt++) {
            const Tt = J[bt];
            It ? F && e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt + 1, 0, 0, ot, lt, Tt.image[nt]) : e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + nt, bt + 1, Et, ot, lt, Tt.image[nt]);
          }
        }
      }
      m(b) && d(n.TEXTURE_CUBE_MAP), Q.__version = at.version, b.onUpdate && b.onUpdate(b);
    }
    C.__version = b.version;
  }
  function Ft(C, b, V, et, at, Q) {
    const Nt = r.convert(V.format, V.colorSpace), wt = r.convert(V.type), Ot = M(V.internalFormat, Nt, wt, V.colorSpace), O = i.get(b), N = i.get(V);
    if (N.__renderTarget = b, !O.__hasExternalTextures) {
      const B = Math.max(1, b.width >> Q), X = Math.max(1, b.height >> Q);
      at === n.TEXTURE_3D || at === n.TEXTURE_2D_ARRAY ? e.texImage3D(at, Q, Ot, B, X, b.depth, 0, Nt, wt, null) : e.texImage2D(at, Q, Ot, B, X, 0, Nt, wt, null);
    }
    e.bindFramebuffer(n.FRAMEBUFFER, C), Dt(b) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, et, at, N.__webglTexture, 0, ct(b)) : (at === n.TEXTURE_2D || at >= n.TEXTURE_CUBE_MAP_POSITIVE_X && at <= n.TEXTURE_CUBE_MAP_NEGATIVE_Z) && n.framebufferTexture2D(n.FRAMEBUFFER, et, at, N.__webglTexture, Q), e.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function xt(C, b, V) {
    if (n.bindRenderbuffer(n.RENDERBUFFER, C), b.depthBuffer) {
      const et = b.depthTexture, at = et && et.isDepthTexture ? et.type : null, Q = y(b.stencilBuffer, at), Nt = b.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, wt = ct(b);
      Dt(b) ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, wt, Q, b.width, b.height) : V ? n.renderbufferStorageMultisample(n.RENDERBUFFER, wt, Q, b.width, b.height) : n.renderbufferStorage(n.RENDERBUFFER, Q, b.width, b.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, Nt, n.RENDERBUFFER, C);
    } else {
      const et = b.textures;
      for (let at = 0; at < et.length; at++) {
        const Q = et[at], Nt = r.convert(Q.format, Q.colorSpace), wt = r.convert(Q.type), Ot = M(Q.internalFormat, Nt, wt, Q.colorSpace), O = ct(b);
        V && Dt(b) === false ? n.renderbufferStorageMultisample(n.RENDERBUFFER, O, Ot, b.width, b.height) : Dt(b) ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, O, Ot, b.width, b.height) : n.renderbufferStorage(n.RENDERBUFFER, Ot, b.width, b.height);
      }
    }
    n.bindRenderbuffer(n.RENDERBUFFER, null);
  }
  function qt(C, b) {
    if (b && b.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(n.FRAMEBUFFER, C), !(b.depthTexture && b.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const et = i.get(b.depthTexture);
    et.__renderTarget = b, (!et.__webglTexture || b.depthTexture.image.width !== b.width || b.depthTexture.image.height !== b.height) && (b.depthTexture.image.width = b.width, b.depthTexture.image.height = b.height, b.depthTexture.needsUpdate = true), st(b.depthTexture, 0);
    const at = et.__webglTexture, Q = ct(b);
    if (b.depthTexture.format === $s) Dt(b) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, n.DEPTH_ATTACHMENT, n.TEXTURE_2D, at, 0, Q) : n.framebufferTexture2D(n.FRAMEBUFFER, n.DEPTH_ATTACHMENT, n.TEXTURE_2D, at, 0);
    else if (b.depthTexture.format === sr) Dt(b) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, n.DEPTH_STENCIL_ATTACHMENT, n.TEXTURE_2D, at, 0, Q) : n.framebufferTexture2D(n.FRAMEBUFFER, n.DEPTH_STENCIL_ATTACHMENT, n.TEXTURE_2D, at, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function Kt(C) {
    const b = i.get(C), V = C.isWebGLCubeRenderTarget === true;
    if (b.__boundDepthTexture !== C.depthTexture) {
      const et = C.depthTexture;
      if (b.__depthDisposeCallback && b.__depthDisposeCallback(), et) {
        const at = () => {
          delete b.__boundDepthTexture, delete b.__depthDisposeCallback, et.removeEventListener("dispose", at);
        };
        et.addEventListener("dispose", at), b.__depthDisposeCallback = at;
      }
      b.__boundDepthTexture = et;
    }
    if (C.depthTexture && !b.__autoAllocateDepthBuffer) {
      if (V) throw new Error("target.depthTexture not supported in Cube render targets");
      qt(b.__webglFramebuffer, C);
    } else if (V) {
      b.__webglDepthbuffer = [];
      for (let et = 0; et < 6; et++) if (e.bindFramebuffer(n.FRAMEBUFFER, b.__webglFramebuffer[et]), b.__webglDepthbuffer[et] === void 0) b.__webglDepthbuffer[et] = n.createRenderbuffer(), xt(b.__webglDepthbuffer[et], C, false);
      else {
        const at = C.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, Q = b.__webglDepthbuffer[et];
        n.bindRenderbuffer(n.RENDERBUFFER, Q), n.framebufferRenderbuffer(n.FRAMEBUFFER, at, n.RENDERBUFFER, Q);
      }
    } else if (e.bindFramebuffer(n.FRAMEBUFFER, b.__webglFramebuffer), b.__webglDepthbuffer === void 0) b.__webglDepthbuffer = n.createRenderbuffer(), xt(b.__webglDepthbuffer, C, false);
    else {
      const et = C.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, at = b.__webglDepthbuffer;
      n.bindRenderbuffer(n.RENDERBUFFER, at), n.framebufferRenderbuffer(n.FRAMEBUFFER, et, n.RENDERBUFFER, at);
    }
    e.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function Zt(C, b, V) {
    const et = i.get(C);
    b !== void 0 && Ft(et.__webglFramebuffer, C, C.texture, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, 0), V !== void 0 && Kt(C);
  }
  function ce(C) {
    const b = C.texture, V = i.get(C), et = i.get(b);
    C.addEventListener("dispose", R);
    const at = C.textures, Q = C.isWebGLCubeRenderTarget === true, Nt = at.length > 1;
    if (Nt || (et.__webglTexture === void 0 && (et.__webglTexture = n.createTexture()), et.__version = b.version, a.memory.textures++), Q) {
      V.__webglFramebuffer = [];
      for (let wt = 0; wt < 6; wt++) if (b.mipmaps && b.mipmaps.length > 0) {
        V.__webglFramebuffer[wt] = [];
        for (let Ot = 0; Ot < b.mipmaps.length; Ot++) V.__webglFramebuffer[wt][Ot] = n.createFramebuffer();
      } else V.__webglFramebuffer[wt] = n.createFramebuffer();
    } else {
      if (b.mipmaps && b.mipmaps.length > 0) {
        V.__webglFramebuffer = [];
        for (let wt = 0; wt < b.mipmaps.length; wt++) V.__webglFramebuffer[wt] = n.createFramebuffer();
      } else V.__webglFramebuffer = n.createFramebuffer();
      if (Nt) for (let wt = 0, Ot = at.length; wt < Ot; wt++) {
        const O = i.get(at[wt]);
        O.__webglTexture === void 0 && (O.__webglTexture = n.createTexture(), a.memory.textures++);
      }
      if (C.samples > 0 && Dt(C) === false) {
        V.__webglMultisampledFramebuffer = n.createFramebuffer(), V.__webglColorRenderbuffer = [], e.bindFramebuffer(n.FRAMEBUFFER, V.__webglMultisampledFramebuffer);
        for (let wt = 0; wt < at.length; wt++) {
          const Ot = at[wt];
          V.__webglColorRenderbuffer[wt] = n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, V.__webglColorRenderbuffer[wt]);
          const O = r.convert(Ot.format, Ot.colorSpace), N = r.convert(Ot.type), B = M(Ot.internalFormat, O, N, Ot.colorSpace, C.isXRRenderTarget === true), X = ct(C);
          n.renderbufferStorageMultisample(n.RENDERBUFFER, X, B, C.width, C.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + wt, n.RENDERBUFFER, V.__webglColorRenderbuffer[wt]);
        }
        n.bindRenderbuffer(n.RENDERBUFFER, null), C.depthBuffer && (V.__webglDepthRenderbuffer = n.createRenderbuffer(), xt(V.__webglDepthRenderbuffer, C, true)), e.bindFramebuffer(n.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      e.bindTexture(n.TEXTURE_CUBE_MAP, et.__webglTexture), Jt(n.TEXTURE_CUBE_MAP, b);
      for (let wt = 0; wt < 6; wt++) if (b.mipmaps && b.mipmaps.length > 0) for (let Ot = 0; Ot < b.mipmaps.length; Ot++) Ft(V.__webglFramebuffer[wt][Ot], C, b, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + wt, Ot);
      else Ft(V.__webglFramebuffer[wt], C, b, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + wt, 0);
      m(b) && d(n.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Nt) {
      for (let wt = 0, Ot = at.length; wt < Ot; wt++) {
        const O = at[wt], N = i.get(O);
        e.bindTexture(n.TEXTURE_2D, N.__webglTexture), Jt(n.TEXTURE_2D, O), Ft(V.__webglFramebuffer, C, O, n.COLOR_ATTACHMENT0 + wt, n.TEXTURE_2D, 0), m(O) && d(n.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let wt = n.TEXTURE_2D;
      if ((C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (wt = C.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), e.bindTexture(wt, et.__webglTexture), Jt(wt, b), b.mipmaps && b.mipmaps.length > 0) for (let Ot = 0; Ot < b.mipmaps.length; Ot++) Ft(V.__webglFramebuffer[Ot], C, b, n.COLOR_ATTACHMENT0, wt, Ot);
      else Ft(V.__webglFramebuffer, C, b, n.COLOR_ATTACHMENT0, wt, 0);
      m(b) && d(wt), e.unbindTexture();
    }
    C.depthBuffer && Kt(C);
  }
  function rt(C) {
    const b = C.textures;
    for (let V = 0, et = b.length; V < et; V++) {
      const at = b[V];
      if (m(at)) {
        const Q = S(C), Nt = i.get(at).__webglTexture;
        e.bindTexture(Q, Nt), d(Q), e.unbindTexture();
      }
    }
  }
  const ut = [], U = [];
  function zt(C) {
    if (C.samples > 0) {
      if (Dt(C) === false) {
        const b = C.textures, V = C.width, et = C.height;
        let at = n.COLOR_BUFFER_BIT;
        const Q = C.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, Nt = i.get(C), wt = b.length > 1;
        if (wt) for (let Ot = 0; Ot < b.length; Ot++) e.bindFramebuffer(n.FRAMEBUFFER, Nt.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Ot, n.RENDERBUFFER, null), e.bindFramebuffer(n.FRAMEBUFFER, Nt.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Ot, n.TEXTURE_2D, null, 0);
        e.bindFramebuffer(n.READ_FRAMEBUFFER, Nt.__webglMultisampledFramebuffer), e.bindFramebuffer(n.DRAW_FRAMEBUFFER, Nt.__webglFramebuffer);
        for (let Ot = 0; Ot < b.length; Ot++) {
          if (C.resolveDepthBuffer && (C.depthBuffer && (at |= n.DEPTH_BUFFER_BIT), C.stencilBuffer && C.resolveStencilBuffer && (at |= n.STENCIL_BUFFER_BIT)), wt) {
            n.framebufferRenderbuffer(n.READ_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.RENDERBUFFER, Nt.__webglColorRenderbuffer[Ot]);
            const O = i.get(b[Ot]).__webglTexture;
            n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, O, 0);
          }
          n.blitFramebuffer(0, 0, V, et, 0, 0, V, et, at, n.NEAREST), l === true && (ut.length = 0, U.length = 0, ut.push(n.COLOR_ATTACHMENT0 + Ot), C.depthBuffer && C.resolveDepthBuffer === false && (ut.push(Q), U.push(Q), n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, U)), n.invalidateFramebuffer(n.READ_FRAMEBUFFER, ut));
        }
        if (e.bindFramebuffer(n.READ_FRAMEBUFFER, null), e.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), wt) for (let Ot = 0; Ot < b.length; Ot++) {
          e.bindFramebuffer(n.FRAMEBUFFER, Nt.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Ot, n.RENDERBUFFER, Nt.__webglColorRenderbuffer[Ot]);
          const O = i.get(b[Ot]).__webglTexture;
          e.bindFramebuffer(n.FRAMEBUFFER, Nt.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Ot, n.TEXTURE_2D, O, 0);
        }
        e.bindFramebuffer(n.DRAW_FRAMEBUFFER, Nt.__webglMultisampledFramebuffer);
      } else if (C.depthBuffer && C.resolveDepthBuffer === false && l) {
        const b = C.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
        n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, [b]);
      }
    }
  }
  function ct(C) {
    return Math.min(s.maxSamples, C.samples);
  }
  function Dt(C) {
    const b = i.get(C);
    return C.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === true && b.__useRenderToTexture !== false;
  }
  function yt(C) {
    const b = a.render.frame;
    h.get(C) !== b && (h.set(C, b), C.update());
  }
  function $t(C, b) {
    const V = C.colorSpace, et = C.format, at = C.type;
    return C.isCompressedTexture === true || C.isVideoTexture === true || V !== ur && V !== Yn && (pe.getTransfer(V) === Te ? (et !== jn || at !== Pi) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", V)), b;
  }
  function Rt(C) {
    return typeof HTMLImageElement < "u" && C instanceof HTMLImageElement ? (c.width = C.naturalWidth || C.width, c.height = C.naturalHeight || C.height) : typeof VideoFrame < "u" && C instanceof VideoFrame ? (c.width = C.displayWidth, c.height = C.displayHeight) : (c.width = C.width, c.height = C.height), c;
  }
  this.allocateTextureUnit = W, this.resetTextureUnits = H, this.setTexture2D = st, this.setTexture2DArray = Z, this.setTexture3D = ft, this.setTextureCube = K, this.rebindTextures = Zt, this.setupRenderTarget = ce, this.updateRenderTargetMipmap = rt, this.updateMultisampleRenderTarget = zt, this.setupDepthRenderbuffer = Kt, this.setupFrameBufferTexture = Ft, this.useMultisampledRTT = Dt;
}
function $x(n, t) {
  function e(i, s = Yn) {
    let r;
    const a = pe.getTransfer(s);
    if (i === Pi) return n.UNSIGNED_BYTE;
    if (i === qc) return n.UNSIGNED_SHORT_4_4_4_4;
    if (i === Yc) return n.UNSIGNED_SHORT_5_5_5_1;
    if (i === bu) return n.UNSIGNED_INT_5_9_9_9_REV;
    if (i === Mu) return n.BYTE;
    if (i === Su) return n.SHORT;
    if (i === Wr) return n.UNSIGNED_SHORT;
    if (i === Xc) return n.INT;
    if (i === ms) return n.UNSIGNED_INT;
    if (i === ii) return n.FLOAT;
    if (i === sa) return n.HALF_FLOAT;
    if (i === wu) return n.ALPHA;
    if (i === Eu) return n.RGB;
    if (i === jn) return n.RGBA;
    if (i === Tu) return n.LUMINANCE;
    if (i === Au) return n.LUMINANCE_ALPHA;
    if (i === $s) return n.DEPTH_COMPONENT;
    if (i === sr) return n.DEPTH_STENCIL;
    if (i === $c) return n.RED;
    if (i === jc) return n.RED_INTEGER;
    if (i === Cu) return n.RG;
    if (i === Zc) return n.RG_INTEGER;
    if (i === Jc) return n.RGBA_INTEGER;
    if (i === no || i === io || i === so || i === ro) if (a === Te) if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (i === no) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (i === io) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (i === so) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (i === ro) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (i === no) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (i === io) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (i === so) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (i === ro) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (i === jl || i === Zl || i === Jl || i === Kl) if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (i === jl) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (i === Zl) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (i === Jl) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (i === Kl) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (i === Ql || i === tc || i === ec) if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (i === Ql || i === tc) return a === Te ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (i === ec) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (i === nc || i === ic || i === sc || i === rc || i === ac || i === oc || i === lc || i === cc || i === hc || i === fc || i === uc || i === dc || i === pc || i === mc) if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
      if (i === nc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (i === ic) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (i === sc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (i === rc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (i === ac) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (i === oc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (i === lc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (i === cc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (i === hc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (i === fc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (i === uc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (i === dc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (i === pc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (i === mc) return a === Te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (i === ao || i === gc || i === vc) if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
      if (i === ao) return a === Te ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (i === gc) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (i === vc) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (i === Ru || i === xc || i === _c || i === yc) if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
      if (i === ao) return r.COMPRESSED_RED_RGTC1_EXT;
      if (i === xc) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (i === _c) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (i === yc) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return i === ir ? n.UNSIGNED_INT_24_8 : n[i] !== void 0 ? n[i] : null;
  }
  return { convert: e };
}
class jx extends In {
  constructor(t = []) {
    super(), this.isArrayCamera = true, this.cameras = t;
  }
}
class Ei extends je {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}
const Zx = { type: "move" };
class xl {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Ei(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Ei(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new P(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new P()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Ei(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new P(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new P()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e) for (const i of t.hand.values()) this._getHandJoint(e, i);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(t, e, i) {
    let s = null, r = null, a = null;
    const o = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        a = true;
        for (const x of t.hand.values()) {
          const m = e.getJointPose(x, i), d = this._getHandJoint(c, x);
          m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = true, d.jointRadius = m.radius), d.visible = m !== null;
        }
        const h = c.joints["index-finger-tip"], f = c.joints["thumb-tip"], u = h.position.distanceTo(f.position), p = 0.02, g = 5e-3;
        c.inputState.pinching && u > p + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t.handedness, target: this })) : !c.inputState.pinching && u <= p - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness, target: this }));
      } else l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, i), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false, r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false));
      o !== null && (s = e.getPose(t.targetRaySpace, i), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false, s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(Zx)));
    }
    return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const i = new Ei();
      i.matrixAutoUpdate = false, i.visible = false, t.joints[e.jointName] = i, t.add(i);
    }
    return t.joints[e.jointName];
  }
}
const Jx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Kx = `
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
class Qx {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, i) {
    if (this.texture === null) {
      const s = new an(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear != i.depthNear || e.depthFar != i.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, i = new ze({ vertexShader: Jx, fragmentShader: Kx, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e.z }, depthHeight: { value: e.w } } });
      this.mesh = new tt(new Qt(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class t1 extends dr {
  constructor(t, e) {
    super();
    const i = this;
    let s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, f = null, u = null, p = null, g = null;
    const x = new Qx(), m = e.getContextAttributes();
    let d = null, S = null;
    const M = [], y = [], I = new ht();
    let A = null;
    const R = new In();
    R.viewport = new Ae();
    const L = new In();
    L.viewport = new Ae();
    const E = [R, L], w = new jx();
    let D = null, H = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(it) {
      let gt = M[it];
      return gt === void 0 && (gt = new xl(), M[it] = gt), gt.getTargetRaySpace();
    }, this.getControllerGrip = function(it) {
      let gt = M[it];
      return gt === void 0 && (gt = new xl(), M[it] = gt), gt.getGripSpace();
    }, this.getHand = function(it) {
      let gt = M[it];
      return gt === void 0 && (gt = new xl(), M[it] = gt), gt.getHandSpace();
    };
    function W(it) {
      const gt = y.indexOf(it.inputSource);
      if (gt === -1) return;
      const Ft = M[gt];
      Ft !== void 0 && (Ft.update(it.inputSource, it.frame, c || a), Ft.dispatchEvent({ type: it.type, data: it.inputSource }));
    }
    function $() {
      s.removeEventListener("select", W), s.removeEventListener("selectstart", W), s.removeEventListener("selectend", W), s.removeEventListener("squeeze", W), s.removeEventListener("squeezestart", W), s.removeEventListener("squeezeend", W), s.removeEventListener("end", $), s.removeEventListener("inputsourceschange", st);
      for (let it = 0; it < M.length; it++) {
        const gt = y[it];
        gt !== null && (y[it] = null, M[it].disconnect(gt));
      }
      D = null, H = null, x.reset(), t.setRenderTarget(d), p = null, u = null, f = null, s = null, S = null, ue.stop(), i.isPresenting = false, t.setPixelRatio(A), t.setSize(I.width, I.height, false), i.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(it) {
      r = it, i.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(it) {
      o = it, i.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(it) {
      c = it;
    }, this.getBaseLayer = function() {
      return u !== null ? u : p;
    }, this.getBinding = function() {
      return f;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(it) {
      if (s = it, s !== null) {
        if (d = t.getRenderTarget(), s.addEventListener("select", W), s.addEventListener("selectstart", W), s.addEventListener("selectend", W), s.addEventListener("squeeze", W), s.addEventListener("squeezestart", W), s.addEventListener("squeezeend", W), s.addEventListener("end", $), s.addEventListener("inputsourceschange", st), m.xrCompatible !== true && await e.makeXRCompatible(), A = t.getPixelRatio(), t.getSize(I), s.renderState.layers === void 0) {
          const gt = { antialias: m.antialias, alpha: true, depth: m.depth, stencil: m.stencil, framebufferScaleFactor: r };
          p = new XRWebGLLayer(s, e, gt), s.updateRenderState({ baseLayer: p }), t.setPixelRatio(1), t.setSize(p.framebufferWidth, p.framebufferHeight, false), S = new gs(p.framebufferWidth, p.framebufferHeight, { format: jn, type: Pi, colorSpace: t.outputColorSpace, stencilBuffer: m.stencil });
        } else {
          let gt = null, Ft = null, xt = null;
          m.depth && (xt = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, gt = m.stencil ? sr : $s, Ft = m.stencil ? ir : ms);
          const qt = { colorFormat: e.RGBA8, depthFormat: xt, scaleFactor: r };
          f = new XRWebGLBinding(s, e), u = f.createProjectionLayer(qt), s.updateRenderState({ layers: [u] }), t.setPixelRatio(1), t.setSize(u.textureWidth, u.textureHeight, false), S = new gs(u.textureWidth, u.textureHeight, { format: jn, type: Pi, depthTexture: new Hu(u.textureWidth, u.textureHeight, Ft, void 0, void 0, void 0, void 0, void 0, void 0, gt), stencilBuffer: m.stencil, colorSpace: t.outputColorSpace, samples: m.antialias ? 4 : 0, resolveDepthBuffer: u.ignoreDepthValues === false });
        }
        S.isXRRenderTarget = true, this.setFoveation(l), c = null, a = await s.requestReferenceSpace(o), ue.setContext(s), ue.start(), i.isPresenting = true, i.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return x.getDepthTexture();
    };
    function st(it) {
      for (let gt = 0; gt < it.removed.length; gt++) {
        const Ft = it.removed[gt], xt = y.indexOf(Ft);
        xt >= 0 && (y[xt] = null, M[xt].disconnect(Ft));
      }
      for (let gt = 0; gt < it.added.length; gt++) {
        const Ft = it.added[gt];
        let xt = y.indexOf(Ft);
        if (xt === -1) {
          for (let Kt = 0; Kt < M.length; Kt++) if (Kt >= y.length) {
            y.push(Ft), xt = Kt;
            break;
          } else if (y[Kt] === null) {
            y[Kt] = Ft, xt = Kt;
            break;
          }
          if (xt === -1) break;
        }
        const qt = M[xt];
        qt && qt.connect(Ft);
      }
    }
    const Z = new P(), ft = new P();
    function K(it, gt, Ft) {
      Z.setFromMatrixPosition(gt.matrixWorld), ft.setFromMatrixPosition(Ft.matrixWorld);
      const xt = Z.distanceTo(ft), qt = gt.projectionMatrix.elements, Kt = Ft.projectionMatrix.elements, Zt = qt[14] / (qt[10] - 1), ce = qt[14] / (qt[10] + 1), rt = (qt[9] + 1) / qt[5], ut = (qt[9] - 1) / qt[5], U = (qt[8] - 1) / qt[0], zt = (Kt[8] + 1) / Kt[0], ct = Zt * U, Dt = Zt * zt, yt = xt / (-U + zt), $t = yt * -U;
      if (gt.matrixWorld.decompose(it.position, it.quaternion, it.scale), it.translateX($t), it.translateZ(yt), it.matrixWorld.compose(it.position, it.quaternion, it.scale), it.matrixWorldInverse.copy(it.matrixWorld).invert(), qt[10] === -1) it.projectionMatrix.copy(gt.projectionMatrix), it.projectionMatrixInverse.copy(gt.projectionMatrixInverse);
      else {
        const Rt = Zt + yt, C = ce + yt, b = ct - $t, V = Dt + (xt - $t), et = rt * ce / C * Rt, at = ut * ce / C * Rt;
        it.projectionMatrix.makePerspective(b, V, et, at, Rt, C), it.projectionMatrixInverse.copy(it.projectionMatrix).invert();
      }
    }
    function St(it, gt) {
      gt === null ? it.matrixWorld.copy(it.matrix) : it.matrixWorld.multiplyMatrices(gt.matrixWorld, it.matrix), it.matrixWorldInverse.copy(it.matrixWorld).invert();
    }
    this.updateCamera = function(it) {
      if (s === null) return;
      let gt = it.near, Ft = it.far;
      x.texture !== null && (x.depthNear > 0 && (gt = x.depthNear), x.depthFar > 0 && (Ft = x.depthFar)), w.near = L.near = R.near = gt, w.far = L.far = R.far = Ft, (D !== w.near || H !== w.far) && (s.updateRenderState({ depthNear: w.near, depthFar: w.far }), D = w.near, H = w.far), R.layers.mask = it.layers.mask | 2, L.layers.mask = it.layers.mask | 4, w.layers.mask = R.layers.mask | L.layers.mask;
      const xt = it.parent, qt = w.cameras;
      St(w, xt);
      for (let Kt = 0; Kt < qt.length; Kt++) St(qt[Kt], xt);
      qt.length === 2 ? K(w, R, L) : w.projectionMatrix.copy(R.projectionMatrix), Ct(it, w, xt);
    };
    function Ct(it, gt, Ft) {
      Ft === null ? it.matrix.copy(gt.matrixWorld) : (it.matrix.copy(Ft.matrixWorld), it.matrix.invert(), it.matrix.multiply(gt.matrixWorld)), it.matrix.decompose(it.position, it.quaternion, it.scale), it.updateMatrixWorld(true), it.projectionMatrix.copy(gt.projectionMatrix), it.projectionMatrixInverse.copy(gt.projectionMatrixInverse), it.isPerspectiveCamera && (it.fov = Xr * 2 * Math.atan(1 / it.projectionMatrix.elements[5]), it.zoom = 1);
    }
    this.getCamera = function() {
      return w;
    }, this.getFoveation = function() {
      if (!(u === null && p === null)) return l;
    }, this.setFoveation = function(it) {
      l = it, u !== null && (u.fixedFoveation = it), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = it);
    }, this.hasDepthSensing = function() {
      return x.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return x.getMesh(w);
    };
    let Ut = null;
    function Jt(it, gt) {
      if (h = gt.getViewerPose(c || a), g = gt, h !== null) {
        const Ft = h.views;
        p !== null && (t.setRenderTargetFramebuffer(S, p.framebuffer), t.setRenderTarget(S));
        let xt = false;
        Ft.length !== w.cameras.length && (w.cameras.length = 0, xt = true);
        for (let Kt = 0; Kt < Ft.length; Kt++) {
          const Zt = Ft[Kt];
          let ce = null;
          if (p !== null) ce = p.getViewport(Zt);
          else {
            const ut = f.getViewSubImage(u, Zt);
            ce = ut.viewport, Kt === 0 && (t.setRenderTargetTextures(S, ut.colorTexture, u.ignoreDepthValues ? void 0 : ut.depthStencilTexture), t.setRenderTarget(S));
          }
          let rt = E[Kt];
          rt === void 0 && (rt = new In(), rt.layers.enable(Kt), rt.viewport = new Ae(), E[Kt] = rt), rt.matrix.fromArray(Zt.transform.matrix), rt.matrix.decompose(rt.position, rt.quaternion, rt.scale), rt.projectionMatrix.fromArray(Zt.projectionMatrix), rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(), rt.viewport.set(ce.x, ce.y, ce.width, ce.height), Kt === 0 && (w.matrix.copy(rt.matrix), w.matrix.decompose(w.position, w.quaternion, w.scale)), xt === true && w.cameras.push(rt);
        }
        const qt = s.enabledFeatures;
        if (qt && qt.includes("depth-sensing")) {
          const Kt = f.getDepthInformation(Ft[0]);
          Kt && Kt.isValid && Kt.texture && x.init(t, Kt, s.renderState);
        }
      }
      for (let Ft = 0; Ft < M.length; Ft++) {
        const xt = y[Ft], qt = M[Ft];
        xt !== null && qt !== void 0 && qt.update(xt, gt, c || a);
      }
      Ut && Ut(it, gt), gt.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: gt }), g = null;
    }
    const ue = new Gu();
    ue.setAnimationLoop(Jt), this.setAnimationLoop = function(it) {
      Ut = it;
    }, this.dispose = function() {
    };
  }
}
const ns = new _n(), e1 = new le();
function n1(n, t) {
  function e(m, d) {
    m.matrixAutoUpdate === true && m.updateMatrix(), d.value.copy(m.matrix);
  }
  function i(m, d) {
    d.color.getRGB(m.fogColor.value, zu(n)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
  }
  function s(m, d, S, M, y) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), f(m, d)) : d.isMeshPhongMaterial ? (r(m, d), h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), u(m, d), d.isMeshPhysicalMaterial && p(m, d, y)) : d.isMeshMatcapMaterial ? (r(m, d), g(m, d)) : d.isMeshDepthMaterial ? r(m, d) : d.isMeshDistanceMaterial ? (r(m, d), x(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (a(m, d), d.isLineDashedMaterial && o(m, d)) : d.isPointsMaterial ? l(m, d, S, M) : d.isSpriteMaterial ? c(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = false);
  }
  function r(m, d) {
    m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.bumpMap && (m.bumpMap.value = d.bumpMap, e(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === yn && (m.bumpScale.value *= -1)), d.normalMap && (m.normalMap.value = d.normalMap, e(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === yn && m.normalScale.value.negate()), d.displacementMap && (m.displacementMap.value = d.displacementMap, e(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale, m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, m.emissiveMapTransform)), d.specularMap && (m.specularMap.value = d.specularMap, e(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    const S = t.get(d), M = S.envMap, y = S.envMapRotation;
    M && (m.envMap.value = M, ns.copy(y), ns.x *= -1, ns.y *= -1, ns.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === false && (ns.y *= -1, ns.z *= -1), m.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(ns)), m.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === false ? -1 : 1, m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap && (m.lightMap.value = d.lightMap, m.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, m.lightMapTransform)), d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, m.aoMapTransform));
  }
  function a(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, e(d.map, m.mapTransform));
  }
  function o(m, d) {
    m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
  }
  function l(m, d, S, M) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * S, m.scale.value = M * 0.5, d.map && (m.map.value = d.map, e(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function c(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function h(m, d) {
    m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function f(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function u(m, d) {
    m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness, d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, m.roughnessMapTransform)), d.envMap && (m.envMapIntensity.value = d.envMapIntensity);
  }
  function p(m, d, S) {
    m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === yn && m.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (m.dispersion.value = d.dispersion), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR, m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = S.texture, m.transmissionSamplerSize.value.set(S.width, S.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function x(m, d) {
    const S = t.get(d).light;
    m.referencePosition.value.setFromMatrixPosition(S.matrixWorld), m.nearDistance.value = S.shadow.camera.near, m.farDistance.value = S.shadow.camera.far;
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: s };
}
function i1(n, t, e, i) {
  let s = {}, r = {}, a = [];
  const o = n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(S, M) {
    const y = M.program;
    i.uniformBlockBinding(S, y);
  }
  function c(S, M) {
    let y = s[S.id];
    y === void 0 && (g(S), y = h(S), s[S.id] = y, S.addEventListener("dispose", m));
    const I = M.program;
    i.updateUBOMapping(S, I);
    const A = t.render.frame;
    r[S.id] !== A && (u(S), r[S.id] = A);
  }
  function h(S) {
    const M = f();
    S.__bindingPointIndex = M;
    const y = n.createBuffer(), I = S.__size, A = S.usage;
    return n.bindBuffer(n.UNIFORM_BUFFER, y), n.bufferData(n.UNIFORM_BUFFER, I, A), n.bindBuffer(n.UNIFORM_BUFFER, null), n.bindBufferBase(n.UNIFORM_BUFFER, M, y), y;
  }
  function f() {
    for (let S = 0; S < o; S++) if (a.indexOf(S) === -1) return a.push(S), S;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function u(S) {
    const M = s[S.id], y = S.uniforms, I = S.__cache;
    n.bindBuffer(n.UNIFORM_BUFFER, M);
    for (let A = 0, R = y.length; A < R; A++) {
      const L = Array.isArray(y[A]) ? y[A] : [y[A]];
      for (let E = 0, w = L.length; E < w; E++) {
        const D = L[E];
        if (p(D, A, E, I) === true) {
          const H = D.__offset, W = Array.isArray(D.value) ? D.value : [D.value];
          let $ = 0;
          for (let st = 0; st < W.length; st++) {
            const Z = W[st], ft = x(Z);
            typeof Z == "number" || typeof Z == "boolean" ? (D.__data[0] = Z, n.bufferSubData(n.UNIFORM_BUFFER, H + $, D.__data)) : Z.isMatrix3 ? (D.__data[0] = Z.elements[0], D.__data[1] = Z.elements[1], D.__data[2] = Z.elements[2], D.__data[3] = 0, D.__data[4] = Z.elements[3], D.__data[5] = Z.elements[4], D.__data[6] = Z.elements[5], D.__data[7] = 0, D.__data[8] = Z.elements[6], D.__data[9] = Z.elements[7], D.__data[10] = Z.elements[8], D.__data[11] = 0) : (Z.toArray(D.__data, $), $ += ft.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          n.bufferSubData(n.UNIFORM_BUFFER, H, D.__data);
        }
      }
    }
    n.bindBuffer(n.UNIFORM_BUFFER, null);
  }
  function p(S, M, y, I) {
    const A = S.value, R = M + "_" + y;
    if (I[R] === void 0) return typeof A == "number" || typeof A == "boolean" ? I[R] = A : I[R] = A.clone(), true;
    {
      const L = I[R];
      if (typeof A == "number" || typeof A == "boolean") {
        if (L !== A) return I[R] = A, true;
      } else if (L.equals(A) === false) return L.copy(A), true;
    }
    return false;
  }
  function g(S) {
    const M = S.uniforms;
    let y = 0;
    const I = 16;
    for (let R = 0, L = M.length; R < L; R++) {
      const E = Array.isArray(M[R]) ? M[R] : [M[R]];
      for (let w = 0, D = E.length; w < D; w++) {
        const H = E[w], W = Array.isArray(H.value) ? H.value : [H.value];
        for (let $ = 0, st = W.length; $ < st; $++) {
          const Z = W[$], ft = x(Z), K = y % I, St = K % ft.boundary, Ct = K + St;
          y += St, Ct !== 0 && I - Ct < ft.storage && (y += I - Ct), H.__data = new Float32Array(ft.storage / Float32Array.BYTES_PER_ELEMENT), H.__offset = y, y += ft.storage;
        }
      }
    }
    const A = y % I;
    return A > 0 && (y += I - A), S.__size = y, S.__cache = {}, this;
  }
  function x(S) {
    const M = { boundary: 0, storage: 0 };
    return typeof S == "number" || typeof S == "boolean" ? (M.boundary = 4, M.storage = 4) : S.isVector2 ? (M.boundary = 8, M.storage = 8) : S.isVector3 || S.isColor ? (M.boundary = 16, M.storage = 12) : S.isVector4 ? (M.boundary = 16, M.storage = 16) : S.isMatrix3 ? (M.boundary = 48, M.storage = 48) : S.isMatrix4 ? (M.boundary = 64, M.storage = 64) : S.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", S), M;
  }
  function m(S) {
    const M = S.target;
    M.removeEventListener("dispose", m);
    const y = a.indexOf(M.__bindingPointIndex);
    a.splice(y, 1), n.deleteBuffer(s[M.id]), delete s[M.id], delete r[M.id];
  }
  function d() {
    for (const S in s) n.deleteBuffer(s[S]);
    a = [], s = {}, r = {};
  }
  return { bind: l, update: c, dispose: d };
}
class s1 {
  constructor(t = {}) {
    const { canvas: e = qp(), context: i = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: f = false, reverseDepthBuffer: u = false } = t;
    this.isWebGLRenderer = true;
    let p;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      p = i.getContextAttributes().alpha;
    } else p = a;
    const g = new Uint32Array(4), x = new Int32Array(4);
    let m = null, d = null;
    const S = [], M = [];
    this.domElement = e, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this._outputColorSpace = Ie, this.toneMapping = Xi, this.toneMappingExposure = 1;
    const y = this;
    let I = false, A = 0, R = 0, L = null, E = -1, w = null;
    const D = new Ae(), H = new Ae();
    let W = null;
    const $ = new Lt(0);
    let st = 0, Z = e.width, ft = e.height, K = 1, St = null, Ct = null;
    const Ut = new Ae(0, 0, Z, ft), Jt = new Ae(0, 0, Z, ft);
    let ue = false;
    const it = new th();
    let gt = false, Ft = false;
    const xt = new le(), qt = new le(), Kt = new P(), Zt = new Ae(), ce = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
    let rt = false;
    function ut() {
      return L === null ? K : 1;
    }
    let U = i;
    function zt(T, k) {
      return e.getContext(T, k);
    }
    try {
      const T = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: f };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${Wc}`), e.addEventListener("webglcontextlost", nt, false), e.addEventListener("webglcontextrestored", bt, false), e.addEventListener("webglcontextcreationerror", Tt, false), U === null) {
        const k = "webgl2";
        if (U = zt(k, T), U === null) throw zt(k) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (T) {
      throw console.error("THREE.WebGLRenderer: " + T.message), T;
    }
    let ct, Dt, yt, $t, Rt, C, b, V, et, at, Q, Nt, wt, Ot, O, N, B, X, ot, lt, Et, It, ne, F;
    function Mt() {
      ct = new cv(U), ct.init(), It = new $x(U, ct), Dt = new iv(U, ct, t, It), yt = new Xx(U, ct), Dt.reverseDepthBuffer && u && yt.buffers.depth.setReversed(true), $t = new uv(U), Rt = new Px(), C = new Yx(U, ct, yt, Rt, Dt, It, $t), b = new rv(y), V = new lv(y), et = new _m(U), ne = new ev(U, et), at = new hv(U, et, $t, ne), Q = new pv(U, at, et, $t), ot = new dv(U, Dt, C), N = new sv(Rt), Nt = new Rx(y, b, V, ct, Dt, ne, N), wt = new n1(y, Rt), Ot = new Lx(), O = new zx(ct), X = new tv(y, b, V, yt, Q, p, l), B = new Hx(y, Q, Dt), F = new i1(U, $t, Dt, yt), lt = new nv(U, ct, $t), Et = new fv(U, ct, $t), $t.programs = Nt.programs, y.capabilities = Dt, y.extensions = ct, y.properties = Rt, y.renderLists = Ot, y.shadowMap = B, y.state = yt, y.info = $t;
    }
    Mt();
    const J = new t1(y, U);
    this.xr = J, this.getContext = function() {
      return U;
    }, this.getContextAttributes = function() {
      return U.getContextAttributes();
    }, this.forceContextLoss = function() {
      const T = ct.get("WEBGL_lose_context");
      T && T.loseContext();
    }, this.forceContextRestore = function() {
      const T = ct.get("WEBGL_lose_context");
      T && T.restoreContext();
    }, this.getPixelRatio = function() {
      return K;
    }, this.setPixelRatio = function(T) {
      T !== void 0 && (K = T, this.setSize(Z, ft, false));
    }, this.getSize = function(T) {
      return T.set(Z, ft);
    }, this.setSize = function(T, k, q = true) {
      if (J.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Z = T, ft = k, e.width = Math.floor(T * K), e.height = Math.floor(k * K), q === true && (e.style.width = T + "px", e.style.height = k + "px"), this.setViewport(0, 0, T, k);
    }, this.getDrawingBufferSize = function(T) {
      return T.set(Z * K, ft * K).floor();
    }, this.setDrawingBufferSize = function(T, k, q) {
      Z = T, ft = k, K = q, e.width = Math.floor(T * q), e.height = Math.floor(k * q), this.setViewport(0, 0, T, k);
    }, this.getCurrentViewport = function(T) {
      return T.copy(D);
    }, this.getViewport = function(T) {
      return T.copy(Ut);
    }, this.setViewport = function(T, k, q, Y) {
      T.isVector4 ? Ut.set(T.x, T.y, T.z, T.w) : Ut.set(T, k, q, Y), yt.viewport(D.copy(Ut).multiplyScalar(K).round());
    }, this.getScissor = function(T) {
      return T.copy(Jt);
    }, this.setScissor = function(T, k, q, Y) {
      T.isVector4 ? Jt.set(T.x, T.y, T.z, T.w) : Jt.set(T, k, q, Y), yt.scissor(H.copy(Jt).multiplyScalar(K).round());
    }, this.getScissorTest = function() {
      return ue;
    }, this.setScissorTest = function(T) {
      yt.setScissorTest(ue = T);
    }, this.setOpaqueSort = function(T) {
      St = T;
    }, this.setTransparentSort = function(T) {
      Ct = T;
    }, this.getClearColor = function(T) {
      return T.copy(X.getClearColor());
    }, this.setClearColor = function() {
      X.setClearColor.apply(X, arguments);
    }, this.getClearAlpha = function() {
      return X.getClearAlpha();
    }, this.setClearAlpha = function() {
      X.setClearAlpha.apply(X, arguments);
    }, this.clear = function(T = true, k = true, q = true) {
      let Y = 0;
      if (T) {
        let G = false;
        if (L !== null) {
          const vt = L.texture.format;
          G = vt === Jc || vt === Zc || vt === jc;
        }
        if (G) {
          const vt = L.texture.type, Pt = vt === Pi || vt === ms || vt === Wr || vt === ir || vt === qc || vt === Yc, Vt = X.getClearColor(), Ht = X.getClearAlpha(), ee = Vt.r, ie = Vt.g, Wt = Vt.b;
          Pt ? (g[0] = ee, g[1] = ie, g[2] = Wt, g[3] = Ht, U.clearBufferuiv(U.COLOR, 0, g)) : (x[0] = ee, x[1] = ie, x[2] = Wt, x[3] = Ht, U.clearBufferiv(U.COLOR, 0, x));
        } else Y |= U.COLOR_BUFFER_BIT;
      }
      k && (Y |= U.DEPTH_BUFFER_BIT), q && (Y |= U.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), U.clear(Y);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", nt, false), e.removeEventListener("webglcontextrestored", bt, false), e.removeEventListener("webglcontextcreationerror", Tt, false), Ot.dispose(), O.dispose(), Rt.dispose(), b.dispose(), V.dispose(), Q.dispose(), ne.dispose(), F.dispose(), Nt.dispose(), J.dispose(), J.removeEventListener("sessionstart", Ch), J.removeEventListener("sessionend", Rh), Zi.stop();
    };
    function nt(T) {
      T.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), I = true;
    }
    function bt() {
      console.log("THREE.WebGLRenderer: Context Restored."), I = false;
      const T = $t.autoReset, k = B.enabled, q = B.autoUpdate, Y = B.needsUpdate, G = B.type;
      Mt(), $t.autoReset = T, B.enabled = k, B.autoUpdate = q, B.needsUpdate = Y, B.type = G;
    }
    function Tt(T) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", T.statusMessage);
    }
    function te(T) {
      const k = T.target;
      k.removeEventListener("dispose", te), Le(k);
    }
    function Le(T) {
      He(T), Rt.remove(T);
    }
    function He(T) {
      const k = Rt.get(T).programs;
      k !== void 0 && (k.forEach(function(q) {
        Nt.releaseProgram(q);
      }), T.isShaderMaterial && Nt.releaseShaderCache(T));
    }
    this.renderBufferDirect = function(T, k, q, Y, G, vt) {
      k === null && (k = ce);
      const Pt = G.isMesh && G.matrixWorld.determinant() < 0, Vt = Od(T, k, q, Y, G);
      yt.setMaterial(Y, Pt);
      let Ht = q.index, ee = 1;
      if (Y.wireframe === true) {
        if (Ht = at.getWireframeAttribute(q), Ht === void 0) return;
        ee = 2;
      }
      const ie = q.drawRange, Wt = q.attributes.position;
      let me = ie.start * ee, Pe = (ie.start + ie.count) * ee;
      vt !== null && (me = Math.max(me, vt.start * ee), Pe = Math.min(Pe, (vt.start + vt.count) * ee)), Ht !== null ? (me = Math.max(me, 0), Pe = Math.min(Pe, Ht.count)) : Wt != null && (me = Math.max(me, 0), Pe = Math.min(Pe, Wt.count));
      const Ue = Pe - me;
      if (Ue < 0 || Ue === 1 / 0) return;
      ne.setup(G, Y, Vt, q, Ht);
      let wn, Me = lt;
      if (Ht !== null && (wn = et.get(Ht), Me = Et, Me.setIndex(wn)), G.isMesh) Y.wireframe === true ? (yt.setLineWidth(Y.wireframeLinewidth * ut()), Me.setMode(U.LINES)) : Me.setMode(U.TRIANGLES);
      else if (G.isLine) {
        let Xt = Y.linewidth;
        Xt === void 0 && (Xt = 1), yt.setLineWidth(Xt * ut()), G.isLineSegments ? Me.setMode(U.LINES) : G.isLineLoop ? Me.setMode(U.LINE_LOOP) : Me.setMode(U.LINE_STRIP);
      } else G.isPoints ? Me.setMode(U.POINTS) : G.isSprite && Me.setMode(U.TRIANGLES);
      if (G.isBatchedMesh) if (G._multiDrawInstances !== null) Me.renderMultiDrawInstances(G._multiDrawStarts, G._multiDrawCounts, G._multiDrawCount, G._multiDrawInstances);
      else if (ct.get("WEBGL_multi_draw")) Me.renderMultiDraw(G._multiDrawStarts, G._multiDrawCounts, G._multiDrawCount);
      else {
        const Xt = G._multiDrawStarts, hi = G._multiDrawCounts, Se = G._multiDrawCount, Gn = Ht ? et.get(Ht).bytesPerElement : 1, ws = Rt.get(Y).currentProgram.getUniforms();
        for (let Cn = 0; Cn < Se; Cn++) ws.setValue(U, "_gl_DrawID", Cn), Me.render(Xt[Cn] / Gn, hi[Cn]);
      }
      else if (G.isInstancedMesh) Me.renderInstances(me, Ue, G.count);
      else if (q.isInstancedBufferGeometry) {
        const Xt = q._maxInstanceCount !== void 0 ? q._maxInstanceCount : 1 / 0, hi = Math.min(q.instanceCount, Xt);
        Me.renderInstances(me, Ue, hi);
      } else Me.render(me, Ue);
    };
    function be(T, k, q) {
      T.transparent === true && T.side === xe && T.forceSinglePass === false ? (T.side = yn, T.needsUpdate = true, va(T, k, q), T.side = Yi, T.needsUpdate = true, va(T, k, q), T.side = xe) : va(T, k, q);
    }
    this.compile = function(T, k, q = null) {
      q === null && (q = T), d = O.get(q), d.init(k), M.push(d), q.traverseVisible(function(G) {
        G.isLight && G.layers.test(k.layers) && (d.pushLight(G), G.castShadow && d.pushShadow(G));
      }), T !== q && T.traverseVisible(function(G) {
        G.isLight && G.layers.test(k.layers) && (d.pushLight(G), G.castShadow && d.pushShadow(G));
      }), d.setupLights();
      const Y = /* @__PURE__ */ new Set();
      return T.traverse(function(G) {
        if (!(G.isMesh || G.isPoints || G.isLine || G.isSprite)) return;
        const vt = G.material;
        if (vt) if (Array.isArray(vt)) for (let Pt = 0; Pt < vt.length; Pt++) {
          const Vt = vt[Pt];
          be(Vt, q, G), Y.add(Vt);
        }
        else be(vt, q, G), Y.add(vt);
      }), M.pop(), d = null, Y;
    }, this.compileAsync = function(T, k, q = null) {
      const Y = this.compile(T, k, q);
      return new Promise((G) => {
        function vt() {
          if (Y.forEach(function(Pt) {
            Rt.get(Pt).currentProgram.isReady() && Y.delete(Pt);
          }), Y.size === 0) {
            G(T);
            return;
          }
          setTimeout(vt, 10);
        }
        ct.get("KHR_parallel_shader_compile") !== null ? vt() : setTimeout(vt, 10);
      });
    };
    let kn = null;
    function ci(T) {
      kn && kn(T);
    }
    function Ch() {
      Zi.stop();
    }
    function Rh() {
      Zi.start();
    }
    const Zi = new Gu();
    Zi.setAnimationLoop(ci), typeof self < "u" && Zi.setContext(self), this.setAnimationLoop = function(T) {
      kn = T, J.setAnimationLoop(T), T === null ? Zi.stop() : Zi.start();
    }, J.addEventListener("sessionstart", Ch), J.addEventListener("sessionend", Rh), this.render = function(T, k) {
      if (k !== void 0 && k.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (I === true) return;
      if (T.matrixWorldAutoUpdate === true && T.updateMatrixWorld(), k.parent === null && k.matrixWorldAutoUpdate === true && k.updateMatrixWorld(), J.enabled === true && J.isPresenting === true && (J.cameraAutoUpdate === true && J.updateCamera(k), k = J.getCamera()), T.isScene === true && T.onBeforeRender(y, T, k, L), d = O.get(T, M.length), d.init(k), M.push(d), qt.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse), it.setFromProjectionMatrix(qt), Ft = this.localClippingEnabled, gt = N.init(this.clippingPlanes, Ft), m = Ot.get(T, S.length), m.init(), S.push(m), J.enabled === true && J.isPresenting === true) {
        const vt = y.xr.getDepthSensingMesh();
        vt !== null && Wo(vt, k, -1 / 0, y.sortObjects);
      }
      Wo(T, k, 0, y.sortObjects), m.finish(), y.sortObjects === true && m.sort(St, Ct), rt = J.enabled === false || J.isPresenting === false || J.hasDepthSensing() === false, rt && X.addToRenderList(m, T), this.info.render.frame++, gt === true && N.beginShadows();
      const q = d.state.shadowsArray;
      B.render(q, T, k), gt === true && N.endShadows(), this.info.autoReset === true && this.info.reset();
      const Y = m.opaque, G = m.transmissive;
      if (d.setupLights(), k.isArrayCamera) {
        const vt = k.cameras;
        if (G.length > 0) for (let Pt = 0, Vt = vt.length; Pt < Vt; Pt++) {
          const Ht = vt[Pt];
          Ih(Y, G, T, Ht);
        }
        rt && X.render(T);
        for (let Pt = 0, Vt = vt.length; Pt < Vt; Pt++) {
          const Ht = vt[Pt];
          Ph(m, T, Ht, Ht.viewport);
        }
      } else G.length > 0 && Ih(Y, G, T, k), rt && X.render(T), Ph(m, T, k);
      L !== null && (C.updateMultisampleRenderTarget(L), C.updateRenderTargetMipmap(L)), T.isScene === true && T.onAfterRender(y, T, k), ne.resetDefaultState(), E = -1, w = null, M.pop(), M.length > 0 ? (d = M[M.length - 1], gt === true && N.setGlobalState(y.clippingPlanes, d.state.camera)) : d = null, S.pop(), S.length > 0 ? m = S[S.length - 1] : m = null;
    };
    function Wo(T, k, q, Y) {
      if (T.visible === false) return;
      if (T.layers.test(k.layers)) {
        if (T.isGroup) q = T.renderOrder;
        else if (T.isLOD) T.autoUpdate === true && T.update(k);
        else if (T.isLight) d.pushLight(T), T.castShadow && d.pushShadow(T);
        else if (T.isSprite) {
          if (!T.frustumCulled || it.intersectsSprite(T)) {
            Y && Zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qt);
            const Pt = Q.update(T), Vt = T.material;
            Vt.visible && m.push(T, Pt, Vt, q, Zt.z, null);
          }
        } else if ((T.isMesh || T.isLine || T.isPoints) && (!T.frustumCulled || it.intersectsObject(T))) {
          const Pt = Q.update(T), Vt = T.material;
          if (Y && (T.boundingSphere !== void 0 ? (T.boundingSphere === null && T.computeBoundingSphere(), Zt.copy(T.boundingSphere.center)) : (Pt.boundingSphere === null && Pt.computeBoundingSphere(), Zt.copy(Pt.boundingSphere.center)), Zt.applyMatrix4(T.matrixWorld).applyMatrix4(qt)), Array.isArray(Vt)) {
            const Ht = Pt.groups;
            for (let ee = 0, ie = Ht.length; ee < ie; ee++) {
              const Wt = Ht[ee], me = Vt[Wt.materialIndex];
              me && me.visible && m.push(T, Pt, me, q, Zt.z, Wt);
            }
          } else Vt.visible && m.push(T, Pt, Vt, q, Zt.z, null);
        }
      }
      const vt = T.children;
      for (let Pt = 0, Vt = vt.length; Pt < Vt; Pt++) Wo(vt[Pt], k, q, Y);
    }
    function Ph(T, k, q, Y) {
      const G = T.opaque, vt = T.transmissive, Pt = T.transparent;
      d.setupLightsView(q), gt === true && N.setGlobalState(y.clippingPlanes, q), Y && yt.viewport(D.copy(Y)), G.length > 0 && ga(G, k, q), vt.length > 0 && ga(vt, k, q), Pt.length > 0 && ga(Pt, k, q), yt.buffers.depth.setTest(true), yt.buffers.depth.setMask(true), yt.buffers.color.setMask(true), yt.setPolygonOffset(false);
    }
    function Ih(T, k, q, Y) {
      if ((q.isScene === true ? q.overrideMaterial : null) !== null) return;
      d.state.transmissionRenderTarget[Y.id] === void 0 && (d.state.transmissionRenderTarget[Y.id] = new gs(1, 1, { generateMipmaps: true, type: ct.has("EXT_color_buffer_half_float") || ct.has("EXT_color_buffer_float") ? sa : Pi, minFilter: cs, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: pe.workingColorSpace }));
      const vt = d.state.transmissionRenderTarget[Y.id], Pt = Y.viewport || D;
      vt.setSize(Pt.z, Pt.w);
      const Vt = y.getRenderTarget();
      y.setRenderTarget(vt), y.getClearColor($), st = y.getClearAlpha(), st < 1 && y.setClearColor(16777215, 0.5), y.clear(), rt && X.render(q);
      const Ht = y.toneMapping;
      y.toneMapping = Xi;
      const ee = Y.viewport;
      if (Y.viewport !== void 0 && (Y.viewport = void 0), d.setupLightsView(Y), gt === true && N.setGlobalState(y.clippingPlanes, Y), ga(T, q, Y), C.updateMultisampleRenderTarget(vt), C.updateRenderTargetMipmap(vt), ct.has("WEBGL_multisampled_render_to_texture") === false) {
        let ie = false;
        for (let Wt = 0, me = k.length; Wt < me; Wt++) {
          const Pe = k[Wt], Ue = Pe.object, wn = Pe.geometry, Me = Pe.material, Xt = Pe.group;
          if (Me.side === xe && Ue.layers.test(Y.layers)) {
            const hi = Me.side;
            Me.side = yn, Me.needsUpdate = true, Lh(Ue, q, Y, wn, Me, Xt), Me.side = hi, Me.needsUpdate = true, ie = true;
          }
        }
        ie === true && (C.updateMultisampleRenderTarget(vt), C.updateRenderTargetMipmap(vt));
      }
      y.setRenderTarget(Vt), y.setClearColor($, st), ee !== void 0 && (Y.viewport = ee), y.toneMapping = Ht;
    }
    function ga(T, k, q) {
      const Y = k.isScene === true ? k.overrideMaterial : null;
      for (let G = 0, vt = T.length; G < vt; G++) {
        const Pt = T[G], Vt = Pt.object, Ht = Pt.geometry, ee = Y === null ? Pt.material : Y, ie = Pt.group;
        Vt.layers.test(q.layers) && Lh(Vt, k, q, Ht, ee, ie);
      }
    }
    function Lh(T, k, q, Y, G, vt) {
      T.onBeforeRender(y, k, q, Y, G, vt), T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse, T.matrixWorld), T.normalMatrix.getNormalMatrix(T.modelViewMatrix), G.onBeforeRender(y, k, q, Y, T, vt), G.transparent === true && G.side === xe && G.forceSinglePass === false ? (G.side = yn, G.needsUpdate = true, y.renderBufferDirect(q, k, Y, G, T, vt), G.side = Yi, G.needsUpdate = true, y.renderBufferDirect(q, k, Y, G, T, vt), G.side = xe) : y.renderBufferDirect(q, k, Y, G, T, vt), T.onAfterRender(y, k, q, Y, G, vt);
    }
    function va(T, k, q) {
      k.isScene !== true && (k = ce);
      const Y = Rt.get(T), G = d.state.lights, vt = d.state.shadowsArray, Pt = G.state.version, Vt = Nt.getParameters(T, G.state, vt, k, q), Ht = Nt.getProgramCacheKey(Vt);
      let ee = Y.programs;
      Y.environment = T.isMeshStandardMaterial ? k.environment : null, Y.fog = k.fog, Y.envMap = (T.isMeshStandardMaterial ? V : b).get(T.envMap || Y.environment), Y.envMapRotation = Y.environment !== null && T.envMap === null ? k.environmentRotation : T.envMapRotation, ee === void 0 && (T.addEventListener("dispose", te), ee = /* @__PURE__ */ new Map(), Y.programs = ee);
      let ie = ee.get(Ht);
      if (ie !== void 0) {
        if (Y.currentProgram === ie && Y.lightsStateVersion === Pt) return Dh(T, Vt), ie;
      } else Vt.uniforms = Nt.getUniforms(T), T.onBeforeCompile(Vt, y), ie = Nt.acquireProgram(Vt, Ht), ee.set(Ht, ie), Y.uniforms = Vt.uniforms;
      const Wt = Y.uniforms;
      return (!T.isShaderMaterial && !T.isRawShaderMaterial || T.clipping === true) && (Wt.clippingPlanes = N.uniform), Dh(T, Vt), Y.needsLights = Fd(T), Y.lightsStateVersion = Pt, Y.needsLights && (Wt.ambientLightColor.value = G.state.ambient, Wt.lightProbe.value = G.state.probe, Wt.directionalLights.value = G.state.directional, Wt.directionalLightShadows.value = G.state.directionalShadow, Wt.spotLights.value = G.state.spot, Wt.spotLightShadows.value = G.state.spotShadow, Wt.rectAreaLights.value = G.state.rectArea, Wt.ltc_1.value = G.state.rectAreaLTC1, Wt.ltc_2.value = G.state.rectAreaLTC2, Wt.pointLights.value = G.state.point, Wt.pointLightShadows.value = G.state.pointShadow, Wt.hemisphereLights.value = G.state.hemi, Wt.directionalShadowMap.value = G.state.directionalShadowMap, Wt.directionalShadowMatrix.value = G.state.directionalShadowMatrix, Wt.spotShadowMap.value = G.state.spotShadowMap, Wt.spotLightMatrix.value = G.state.spotLightMatrix, Wt.spotLightMap.value = G.state.spotLightMap, Wt.pointShadowMap.value = G.state.pointShadowMap, Wt.pointShadowMatrix.value = G.state.pointShadowMatrix), Y.currentProgram = ie, Y.uniformsList = null, ie;
    }
    function Uh(T) {
      if (T.uniformsList === null) {
        const k = T.currentProgram.getUniforms();
        T.uniformsList = oo.seqWithValue(k.seq, T.uniforms);
      }
      return T.uniformsList;
    }
    function Dh(T, k) {
      const q = Rt.get(T);
      q.outputColorSpace = k.outputColorSpace, q.batching = k.batching, q.batchingColor = k.batchingColor, q.instancing = k.instancing, q.instancingColor = k.instancingColor, q.instancingMorph = k.instancingMorph, q.skinning = k.skinning, q.morphTargets = k.morphTargets, q.morphNormals = k.morphNormals, q.morphColors = k.morphColors, q.morphTargetsCount = k.morphTargetsCount, q.numClippingPlanes = k.numClippingPlanes, q.numIntersection = k.numClipIntersection, q.vertexAlphas = k.vertexAlphas, q.vertexTangents = k.vertexTangents, q.toneMapping = k.toneMapping;
    }
    function Od(T, k, q, Y, G) {
      k.isScene !== true && (k = ce), C.resetTextureUnits();
      const vt = k.fog, Pt = Y.isMeshStandardMaterial ? k.environment : null, Vt = L === null ? y.outputColorSpace : L.isXRRenderTarget === true ? L.texture.colorSpace : ur, Ht = (Y.isMeshStandardMaterial ? V : b).get(Y.envMap || Pt), ee = Y.vertexColors === true && !!q.attributes.color && q.attributes.color.itemSize === 4, ie = !!q.attributes.tangent && (!!Y.normalMap || Y.anisotropy > 0), Wt = !!q.morphAttributes.position, me = !!q.morphAttributes.normal, Pe = !!q.morphAttributes.color;
      let Ue = Xi;
      Y.toneMapped && (L === null || L.isXRRenderTarget === true) && (Ue = y.toneMapping);
      const wn = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color, Me = wn !== void 0 ? wn.length : 0, Xt = Rt.get(Y), hi = d.state.lights;
      if (gt === true && (Ft === true || T !== w)) {
        const Nn = T === w && Y.id === E;
        N.setState(Y, T, Nn);
      }
      let Se = false;
      Y.version === Xt.__version ? (Xt.needsLights && Xt.lightsStateVersion !== hi.state.version || Xt.outputColorSpace !== Vt || G.isBatchedMesh && Xt.batching === false || !G.isBatchedMesh && Xt.batching === true || G.isBatchedMesh && Xt.batchingColor === true && G.colorTexture === null || G.isBatchedMesh && Xt.batchingColor === false && G.colorTexture !== null || G.isInstancedMesh && Xt.instancing === false || !G.isInstancedMesh && Xt.instancing === true || G.isSkinnedMesh && Xt.skinning === false || !G.isSkinnedMesh && Xt.skinning === true || G.isInstancedMesh && Xt.instancingColor === true && G.instanceColor === null || G.isInstancedMesh && Xt.instancingColor === false && G.instanceColor !== null || G.isInstancedMesh && Xt.instancingMorph === true && G.morphTexture === null || G.isInstancedMesh && Xt.instancingMorph === false && G.morphTexture !== null || Xt.envMap !== Ht || Y.fog === true && Xt.fog !== vt || Xt.numClippingPlanes !== void 0 && (Xt.numClippingPlanes !== N.numPlanes || Xt.numIntersection !== N.numIntersection) || Xt.vertexAlphas !== ee || Xt.vertexTangents !== ie || Xt.morphTargets !== Wt || Xt.morphNormals !== me || Xt.morphColors !== Pe || Xt.toneMapping !== Ue || Xt.morphTargetsCount !== Me) && (Se = true) : (Se = true, Xt.__version = Y.version);
      let Gn = Xt.currentProgram;
      Se === true && (Gn = va(Y, k, G));
      let ws = false, Cn = false, mr = false;
      const De = Gn.getUniforms(), ti = Xt.uniforms;
      if (yt.useProgram(Gn.program) && (ws = true, Cn = true, mr = true), Y.id !== E && (E = Y.id, Cn = true), ws || w !== T) {
        yt.buffers.depth.getReversed() ? (xt.copy(T.projectionMatrix), $p(xt), jp(xt), De.setValue(U, "projectionMatrix", xt)) : De.setValue(U, "projectionMatrix", T.projectionMatrix), De.setValue(U, "viewMatrix", T.matrixWorldInverse);
        const Ui = De.map.cameraPosition;
        Ui !== void 0 && Ui.setValue(U, Kt.setFromMatrixPosition(T.matrixWorld)), Dt.logarithmicDepthBuffer && De.setValue(U, "logDepthBufFC", 2 / (Math.log(T.far + 1) / Math.LN2)), (Y.isMeshPhongMaterial || Y.isMeshToonMaterial || Y.isMeshLambertMaterial || Y.isMeshBasicMaterial || Y.isMeshStandardMaterial || Y.isShaderMaterial) && De.setValue(U, "isOrthographic", T.isOrthographicCamera === true), w !== T && (w = T, Cn = true, mr = true);
      }
      if (G.isSkinnedMesh) {
        De.setOptional(U, G, "bindMatrix"), De.setOptional(U, G, "bindMatrixInverse");
        const Nn = G.skeleton;
        Nn && (Nn.boneTexture === null && Nn.computeBoneTexture(), De.setValue(U, "boneTexture", Nn.boneTexture, C));
      }
      G.isBatchedMesh && (De.setOptional(U, G, "batchingTexture"), De.setValue(U, "batchingTexture", G._matricesTexture, C), De.setOptional(U, G, "batchingIdTexture"), De.setValue(U, "batchingIdTexture", G._indirectTexture, C), De.setOptional(U, G, "batchingColorTexture"), G._colorsTexture !== null && De.setValue(U, "batchingColorTexture", G._colorsTexture, C));
      const gr = q.morphAttributes;
      if ((gr.position !== void 0 || gr.normal !== void 0 || gr.color !== void 0) && ot.update(G, q, Gn), (Cn || Xt.receiveShadow !== G.receiveShadow) && (Xt.receiveShadow = G.receiveShadow, De.setValue(U, "receiveShadow", G.receiveShadow)), Y.isMeshGouraudMaterial && Y.envMap !== null && (ti.envMap.value = Ht, ti.flipEnvMap.value = Ht.isCubeTexture && Ht.isRenderTargetTexture === false ? -1 : 1), Y.isMeshStandardMaterial && Y.envMap === null && k.environment !== null && (ti.envMapIntensity.value = k.environmentIntensity), Cn && (De.setValue(U, "toneMappingExposure", y.toneMappingExposure), Xt.needsLights && Nd(ti, mr), vt && Y.fog === true && wt.refreshFogUniforms(ti, vt), wt.refreshMaterialUniforms(ti, Y, K, ft, d.state.transmissionRenderTarget[T.id]), oo.upload(U, Uh(Xt), ti, C)), Y.isShaderMaterial && Y.uniformsNeedUpdate === true && (oo.upload(U, Uh(Xt), ti, C), Y.uniformsNeedUpdate = false), Y.isSpriteMaterial && De.setValue(U, "center", G.center), De.setValue(U, "modelViewMatrix", G.modelViewMatrix), De.setValue(U, "normalMatrix", G.normalMatrix), De.setValue(U, "modelMatrix", G.matrixWorld), Y.isShaderMaterial || Y.isRawShaderMaterial) {
        const Nn = Y.uniformsGroups;
        for (let Ui = 0, Di = Nn.length; Ui < Di; Ui++) {
          const Oh = Nn[Ui];
          F.update(Oh, Gn), F.bind(Oh, Gn);
        }
      }
      return Gn;
    }
    function Nd(T, k) {
      T.ambientLightColor.needsUpdate = k, T.lightProbe.needsUpdate = k, T.directionalLights.needsUpdate = k, T.directionalLightShadows.needsUpdate = k, T.pointLights.needsUpdate = k, T.pointLightShadows.needsUpdate = k, T.spotLights.needsUpdate = k, T.spotLightShadows.needsUpdate = k, T.rectAreaLights.needsUpdate = k, T.hemisphereLights.needsUpdate = k;
    }
    function Fd(T) {
      return T.isMeshLambertMaterial || T.isMeshToonMaterial || T.isMeshPhongMaterial || T.isMeshStandardMaterial || T.isShadowMaterial || T.isShaderMaterial && T.lights === true;
    }
    this.getActiveCubeFace = function() {
      return A;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return L;
    }, this.setRenderTargetTextures = function(T, k, q) {
      Rt.get(T.texture).__webglTexture = k, Rt.get(T.depthTexture).__webglTexture = q;
      const Y = Rt.get(T);
      Y.__hasExternalTextures = true, Y.__autoAllocateDepthBuffer = q === void 0, Y.__autoAllocateDepthBuffer || ct.has("WEBGL_multisampled_render_to_texture") === true && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), Y.__useRenderToTexture = false);
    }, this.setRenderTargetFramebuffer = function(T, k) {
      const q = Rt.get(T);
      q.__webglFramebuffer = k, q.__useDefaultFramebuffer = k === void 0;
    }, this.setRenderTarget = function(T, k = 0, q = 0) {
      L = T, A = k, R = q;
      let Y = true, G = null, vt = false, Pt = false;
      if (T) {
        const Ht = Rt.get(T);
        if (Ht.__useDefaultFramebuffer !== void 0) yt.bindFramebuffer(U.FRAMEBUFFER, null), Y = false;
        else if (Ht.__webglFramebuffer === void 0) C.setupRenderTarget(T);
        else if (Ht.__hasExternalTextures) C.rebindTextures(T, Rt.get(T.texture).__webglTexture, Rt.get(T.depthTexture).__webglTexture);
        else if (T.depthBuffer) {
          const Wt = T.depthTexture;
          if (Ht.__boundDepthTexture !== Wt) {
            if (Wt !== null && Rt.has(Wt) && (T.width !== Wt.image.width || T.height !== Wt.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            C.setupDepthRenderbuffer(T);
          }
        }
        const ee = T.texture;
        (ee.isData3DTexture || ee.isDataArrayTexture || ee.isCompressedArrayTexture) && (Pt = true);
        const ie = Rt.get(T).__webglFramebuffer;
        T.isWebGLCubeRenderTarget ? (Array.isArray(ie[k]) ? G = ie[k][q] : G = ie[k], vt = true) : T.samples > 0 && C.useMultisampledRTT(T) === false ? G = Rt.get(T).__webglMultisampledFramebuffer : Array.isArray(ie) ? G = ie[q] : G = ie, D.copy(T.viewport), H.copy(T.scissor), W = T.scissorTest;
      } else D.copy(Ut).multiplyScalar(K).floor(), H.copy(Jt).multiplyScalar(K).floor(), W = ue;
      if (yt.bindFramebuffer(U.FRAMEBUFFER, G) && Y && yt.drawBuffers(T, G), yt.viewport(D), yt.scissor(H), yt.setScissorTest(W), vt) {
        const Ht = Rt.get(T.texture);
        U.framebufferTexture2D(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_CUBE_MAP_POSITIVE_X + k, Ht.__webglTexture, q);
      } else if (Pt) {
        const Ht = Rt.get(T.texture), ee = k || 0;
        U.framebufferTextureLayer(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, Ht.__webglTexture, q || 0, ee);
      }
      E = -1;
    }, this.readRenderTargetPixels = function(T, k, q, Y, G, vt, Pt) {
      if (!(T && T.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Vt = Rt.get(T).__webglFramebuffer;
      if (T.isWebGLCubeRenderTarget && Pt !== void 0 && (Vt = Vt[Pt]), Vt) {
        yt.bindFramebuffer(U.FRAMEBUFFER, Vt);
        try {
          const Ht = T.texture, ee = Ht.format, ie = Ht.type;
          if (!Dt.textureFormatReadable(ee)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Dt.textureTypeReadable(ie)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          k >= 0 && k <= T.width - Y && q >= 0 && q <= T.height - G && U.readPixels(k, q, Y, G, It.convert(ee), It.convert(ie), vt);
        } finally {
          const Ht = L !== null ? Rt.get(L).__webglFramebuffer : null;
          yt.bindFramebuffer(U.FRAMEBUFFER, Ht);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(T, k, q, Y, G, vt, Pt) {
      if (!(T && T.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Vt = Rt.get(T).__webglFramebuffer;
      if (T.isWebGLCubeRenderTarget && Pt !== void 0 && (Vt = Vt[Pt]), Vt) {
        const Ht = T.texture, ee = Ht.format, ie = Ht.type;
        if (!Dt.textureFormatReadable(ee)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Dt.textureTypeReadable(ie)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (k >= 0 && k <= T.width - Y && q >= 0 && q <= T.height - G) {
          yt.bindFramebuffer(U.FRAMEBUFFER, Vt);
          const Wt = U.createBuffer();
          U.bindBuffer(U.PIXEL_PACK_BUFFER, Wt), U.bufferData(U.PIXEL_PACK_BUFFER, vt.byteLength, U.STREAM_READ), U.readPixels(k, q, Y, G, It.convert(ee), It.convert(ie), 0);
          const me = L !== null ? Rt.get(L).__webglFramebuffer : null;
          yt.bindFramebuffer(U.FRAMEBUFFER, me);
          const Pe = U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return U.flush(), await Yp(U, Pe, 4), U.bindBuffer(U.PIXEL_PACK_BUFFER, Wt), U.getBufferSubData(U.PIXEL_PACK_BUFFER, 0, vt), U.deleteBuffer(Wt), U.deleteSync(Pe), vt;
        } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(T, k = null, q = 0) {
      T.isTexture !== true && (Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."), k = arguments[0] || null, T = arguments[1]);
      const Y = Math.pow(2, -q), G = Math.floor(T.image.width * Y), vt = Math.floor(T.image.height * Y), Pt = k !== null ? k.x : 0, Vt = k !== null ? k.y : 0;
      C.setTexture2D(T, 0), U.copyTexSubImage2D(U.TEXTURE_2D, q, 0, 0, Pt, Vt, G, vt), yt.unbindTexture();
    }, this.copyTextureToTexture = function(T, k, q = null, Y = null, G = 0) {
      T.isTexture !== true && (Dr("WebGLRenderer: copyTextureToTexture function signature has changed."), Y = arguments[0] || null, T = arguments[1], k = arguments[2], G = arguments[3] || 0, q = null);
      let vt, Pt, Vt, Ht, ee, ie, Wt, me, Pe;
      const Ue = T.isCompressedTexture ? T.mipmaps[G] : T.image;
      q !== null ? (vt = q.max.x - q.min.x, Pt = q.max.y - q.min.y, Vt = q.isBox3 ? q.max.z - q.min.z : 1, Ht = q.min.x, ee = q.min.y, ie = q.isBox3 ? q.min.z : 0) : (vt = Ue.width, Pt = Ue.height, Vt = Ue.depth || 1, Ht = 0, ee = 0, ie = 0), Y !== null ? (Wt = Y.x, me = Y.y, Pe = Y.z) : (Wt = 0, me = 0, Pe = 0);
      const wn = It.convert(k.format), Me = It.convert(k.type);
      let Xt;
      k.isData3DTexture ? (C.setTexture3D(k, 0), Xt = U.TEXTURE_3D) : k.isDataArrayTexture || k.isCompressedArrayTexture ? (C.setTexture2DArray(k, 0), Xt = U.TEXTURE_2D_ARRAY) : (C.setTexture2D(k, 0), Xt = U.TEXTURE_2D), U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL, k.flipY), U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL, k.premultiplyAlpha), U.pixelStorei(U.UNPACK_ALIGNMENT, k.unpackAlignment);
      const hi = U.getParameter(U.UNPACK_ROW_LENGTH), Se = U.getParameter(U.UNPACK_IMAGE_HEIGHT), Gn = U.getParameter(U.UNPACK_SKIP_PIXELS), ws = U.getParameter(U.UNPACK_SKIP_ROWS), Cn = U.getParameter(U.UNPACK_SKIP_IMAGES);
      U.pixelStorei(U.UNPACK_ROW_LENGTH, Ue.width), U.pixelStorei(U.UNPACK_IMAGE_HEIGHT, Ue.height), U.pixelStorei(U.UNPACK_SKIP_PIXELS, Ht), U.pixelStorei(U.UNPACK_SKIP_ROWS, ee), U.pixelStorei(U.UNPACK_SKIP_IMAGES, ie);
      const mr = T.isDataArrayTexture || T.isData3DTexture, De = k.isDataArrayTexture || k.isData3DTexture;
      if (T.isRenderTargetTexture || T.isDepthTexture) {
        const ti = Rt.get(T), gr = Rt.get(k), Nn = Rt.get(ti.__renderTarget), Ui = Rt.get(gr.__renderTarget);
        yt.bindFramebuffer(U.READ_FRAMEBUFFER, Nn.__webglFramebuffer), yt.bindFramebuffer(U.DRAW_FRAMEBUFFER, Ui.__webglFramebuffer);
        for (let Di = 0; Di < Vt; Di++) mr && U.framebufferTextureLayer(U.READ_FRAMEBUFFER, U.COLOR_ATTACHMENT0, Rt.get(T).__webglTexture, G, ie + Di), T.isDepthTexture ? (De && U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER, U.COLOR_ATTACHMENT0, Rt.get(k).__webglTexture, G, Pe + Di), U.blitFramebuffer(Ht, ee, vt, Pt, Wt, me, vt, Pt, U.DEPTH_BUFFER_BIT, U.NEAREST)) : De ? U.copyTexSubImage3D(Xt, G, Wt, me, Pe + Di, Ht, ee, vt, Pt) : U.copyTexSubImage2D(Xt, G, Wt, me, Pe + Di, Ht, ee, vt, Pt);
        yt.bindFramebuffer(U.READ_FRAMEBUFFER, null), yt.bindFramebuffer(U.DRAW_FRAMEBUFFER, null);
      } else De ? T.isDataTexture || T.isData3DTexture ? U.texSubImage3D(Xt, G, Wt, me, Pe, vt, Pt, Vt, wn, Me, Ue.data) : k.isCompressedArrayTexture ? U.compressedTexSubImage3D(Xt, G, Wt, me, Pe, vt, Pt, Vt, wn, Ue.data) : U.texSubImage3D(Xt, G, Wt, me, Pe, vt, Pt, Vt, wn, Me, Ue) : T.isDataTexture ? U.texSubImage2D(U.TEXTURE_2D, G, Wt, me, vt, Pt, wn, Me, Ue.data) : T.isCompressedTexture ? U.compressedTexSubImage2D(U.TEXTURE_2D, G, Wt, me, Ue.width, Ue.height, wn, Ue.data) : U.texSubImage2D(U.TEXTURE_2D, G, Wt, me, vt, Pt, wn, Me, Ue);
      U.pixelStorei(U.UNPACK_ROW_LENGTH, hi), U.pixelStorei(U.UNPACK_IMAGE_HEIGHT, Se), U.pixelStorei(U.UNPACK_SKIP_PIXELS, Gn), U.pixelStorei(U.UNPACK_SKIP_ROWS, ws), U.pixelStorei(U.UNPACK_SKIP_IMAGES, Cn), G === 0 && k.generateMipmaps && U.generateMipmap(Xt), yt.unbindTexture();
    }, this.copyTextureToTexture3D = function(T, k, q = null, Y = null, G = 0) {
      return T.isTexture !== true && (Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."), q = arguments[0] || null, Y = arguments[1] || null, T = arguments[2], k = arguments[3], G = arguments[4] || 0), Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(T, k, q, Y, G);
    }, this.initRenderTarget = function(T) {
      Rt.get(T).__webglFramebuffer === void 0 && C.setupRenderTarget(T);
    }, this.initTexture = function(T) {
      T.isCubeTexture ? C.setTextureCube(T, 0) : T.isData3DTexture ? C.setTexture3D(T, 0) : T.isDataArrayTexture || T.isCompressedArrayTexture ? C.setTexture2DArray(T, 0) : C.setTexture2D(T, 0), yt.unbindTexture();
    }, this.resetState = function() {
      A = 0, R = 0, L = null, yt.reset(), ne.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return wi;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorspace = pe._getDrawingBufferColorSpace(t), e.unpackColorSpace = pe._getUnpackColorSpace();
  }
}
class ra {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new Lt(t), this.density = e;
  }
  clone() {
    return new ra(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
}
class nh {
  constructor(t, e = 1, i = 1e3) {
    this.isFog = true, this.name = "", this.color = new Lt(t), this.near = e, this.far = i;
  }
  clone() {
    return new nh(this.color, this.near, this.far);
  }
  toJSON() {
    return { type: "Fog", name: this.name, color: this.color.getHex(), near: this.near, far: this.far };
  }
}
class r1 extends je {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new _n(), this.environmentIntensity = 1, this.environmentRotation = new _n(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class a1 {
  constructor(t, e) {
    this.isInterleavedBuffer = true, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = Mc, this.updateRanges = [], this.version = 0, this.uuid = ai();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, i) {
    t *= this.stride, i *= e.stride;
    for (let s = 0, r = this.stride; s < r; s++) this.array[t + s] = e.array[i + s];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ai()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), i = new this.constructor(e, this.stride);
    return i.setUsage(this.usage), i;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ai()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
}
const un = new P();
class po {
  constructor(t, e, i, s = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = t, this.itemSize = e, this.offset = i, this.normalized = s;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, i = this.data.count; e < i; e++) un.fromBufferAttribute(this, e), un.applyMatrix4(t), this.setXYZ(e, un.x, un.y, un.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, i = this.count; e < i; e++) un.fromBufferAttribute(this, e), un.applyNormalMatrix(t), this.setXYZ(e, un.x, un.y, un.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, i = this.count; e < i; e++) un.fromBufferAttribute(this, e), un.transformDirection(t), this.setXYZ(e, un.x, un.y, un.z);
    return this;
  }
  getComponent(t, e) {
    let i = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (i = $n(i, this.array)), i;
  }
  setComponent(t, e, i) {
    return this.normalized && (i = Ee(i, this.array)), this.data.array[t * this.data.stride + this.offset + e] = i, this;
  }
  setX(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = Ee(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = $n(e, this.array)), e;
  }
  setXY(t, e, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Ee(e, this.array), i = Ee(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = i, this;
  }
  setXYZ(t, e, i, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Ee(e, this.array), i = Ee(i, this.array), s = Ee(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = i, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, i, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Ee(e, this.array), i = Ee(i, this.array), s = Ee(s, this.array), r = Ee(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = i, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let i = 0; i < this.count; i++) {
        const s = i * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
      }
      return new qe(new this.array.constructor(e), this.itemSize, this.normalized);
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new po(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let i = 0; i < this.count; i++) {
        const s = i * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: e, normalized: this.normalized };
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
}
class mo extends ji {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = true, this.color = new Lt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Bs;
const Mr = new P(), ks = new P(), Gs = new P(), Vs = new ht(), Sr = new ht(), $u = new le(), Ba = new P(), br = new P(), ka = new P(), Df = new ht(), _l = new ht(), Of = new ht();
class bc extends je {
  constructor(t = new mo()) {
    if (super(), this.isSprite = true, this.type = "Sprite", Bs === void 0) {
      Bs = new Re();
      const e = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), i = new a1(e, 5);
      Bs.setIndex([0, 1, 2, 0, 2, 3]), Bs.setAttribute("position", new po(i, 3, 0, false)), Bs.setAttribute("uv", new po(i, 2, 3, false));
    }
    this.geometry = Bs, this.material = t, this.center = new ht(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), ks.setFromMatrixScale(this.matrixWorld), $u.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Gs.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && ks.multiplyScalar(-Gs.z);
    const i = this.material.rotation;
    let s, r;
    i !== 0 && (r = Math.cos(i), s = Math.sin(i));
    const a = this.center;
    Ga(Ba.set(-0.5, -0.5, 0), Gs, a, ks, s, r), Ga(br.set(0.5, -0.5, 0), Gs, a, ks, s, r), Ga(ka.set(0.5, 0.5, 0), Gs, a, ks, s, r), Df.set(0, 0), _l.set(1, 0), Of.set(1, 1);
    let o = t.ray.intersectTriangle(Ba, br, ka, false, Mr);
    if (o === null && (Ga(br.set(-0.5, 0.5, 0), Gs, a, ks, s, r), _l.set(0, 1), o = t.ray.intersectTriangle(Ba, ka, br, false, Mr), o === null)) return;
    const l = t.ray.origin.distanceTo(Mr);
    l < t.near || l > t.far || e.push({ distance: l, point: Mr.clone(), uv: zn.getInterpolation(Mr, Ba, br, ka, Df, _l, Of, new ht()), face: null, object: this });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Ga(n, t, e, i, s, r) {
  Vs.subVectors(n, e).addScalar(0.5).multiply(i), s !== void 0 ? (Sr.x = r * Vs.x - s * Vs.y, Sr.y = s * Vs.x + r * Vs.y) : Sr.copy(Vs), n.copy(t), n.x += Sr.x, n.y += Sr.y, n.applyMatrix4($u);
}
class o1 extends an {
  constructor(t = null, e = 1, i = 1, s, r, a, o, l, c = Dn, h = Dn, f, u) {
    super(null, a, o, l, c, h, s, r, f, u), this.isDataTexture = true, this.image = { data: t, width: e, height: i }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
}
class Nf extends qe {
  constructor(t, e, i, s = 1) {
    super(t, e, i), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = true, t;
  }
}
const Hs = new le(), Ff = new le(), Va = [], zf = new Ms(), l1 = new le(), wr = new tt(), Er = new Ss();
class Gi extends tt {
  constructor(t, e, i) {
    super(t, e), this.isInstancedMesh = true, this.instanceMatrix = new Nf(new Float32Array(i * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = i, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < i; s++) this.setMatrixAt(s, l1);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Ms()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let i = 0; i < e; i++) this.getMatrixAt(i, Hs), zf.copy(t.boundingBox).applyMatrix4(Hs), this.boundingBox.union(zf);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ss()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let i = 0; i < e; i++) this.getMatrixAt(i, Hs), Er.copy(t.boundingSphere).applyMatrix4(Hs), this.boundingSphere.union(Er);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    const i = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = i.length + 1, a = t * r + 1;
    for (let o = 0; o < i.length; o++) i[o] = s[a + o];
  }
  raycast(t, e) {
    const i = this.matrixWorld, s = this.count;
    if (wr.geometry = this.geometry, wr.material = this.material, wr.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Er.copy(this.boundingSphere), Er.applyMatrix4(i), t.ray.intersectsSphere(Er) !== false)) for (let r = 0; r < s; r++) {
      this.getMatrixAt(r, Hs), Ff.multiplyMatrices(i, Hs), wr.matrixWorld = Ff, wr.raycast(t, Va);
      for (let a = 0, o = Va.length; a < o; a++) {
        const l = Va[a];
        l.instanceId = r, l.object = this, e.push(l);
      }
      Va.length = 0;
    }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Nf(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const i = e.morphTargetInfluences, s = i.length + 1;
    this.morphTexture === null && (this.morphTexture = new o1(new Float32Array(s * this.count), s, this.count, $c, ii));
    const r = this.morphTexture.source.data.data;
    let a = 0;
    for (let c = 0; c < i.length; c++) a += i[c];
    const o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = s * t;
    r[l] = o, r.set(i, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class ju extends ji {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = true, this.color = new Lt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const go = new P(), vo = new P(), Bf = new le(), Tr = new Po(), Ha = new Ss(), yl = new P(), kf = new P();
class c1 extends je {
  constructor(t = new Re(), e = new ju()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, i = [0];
      for (let s = 1, r = e.count; s < r; s++) go.fromBufferAttribute(e, s - 1), vo.fromBufferAttribute(e, s), i[s] = i[s - 1], i[s] += go.distanceTo(vo);
      t.setAttribute("lineDistance", new fe(i, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const i = this.geometry, s = this.matrixWorld, r = t.params.Line.threshold, a = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), Ha.copy(i.boundingSphere), Ha.applyMatrix4(s), Ha.radius += r, t.ray.intersectsSphere(Ha) === false) return;
    Bf.copy(s).invert(), Tr.copy(t.ray).applyMatrix4(Bf);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = i.index, u = i.attributes.position;
    if (h !== null) {
      const p = Math.max(0, a.start), g = Math.min(h.count, a.start + a.count);
      for (let x = p, m = g - 1; x < m; x += c) {
        const d = h.getX(x), S = h.getX(x + 1), M = Wa(this, t, Tr, l, d, S);
        M && e.push(M);
      }
      if (this.isLineLoop) {
        const x = h.getX(g - 1), m = h.getX(p), d = Wa(this, t, Tr, l, x, m);
        d && e.push(d);
      }
    } else {
      const p = Math.max(0, a.start), g = Math.min(u.count, a.start + a.count);
      for (let x = p, m = g - 1; x < m; x += c) {
        const d = Wa(this, t, Tr, l, x, x + 1);
        d && e.push(d);
      }
      if (this.isLineLoop) {
        const x = Wa(this, t, Tr, l, g - 1, p);
        x && e.push(x);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, i = Object.keys(e);
    if (i.length > 0) {
      const s = e[i[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function Wa(n, t, e, i, s, r) {
  const a = n.geometry.attributes.position;
  if (go.fromBufferAttribute(a, s), vo.fromBufferAttribute(a, r), e.distanceSqToSegment(go, vo, yl, kf) > i) return;
  yl.applyMatrix4(n.matrixWorld);
  const l = t.ray.origin.distanceTo(yl);
  if (!(l < t.near || l > t.far)) return { distance: l, point: kf.clone().applyMatrix4(n.matrixWorld), index: s, face: null, faceIndex: null, barycoord: null, object: n };
}
class Yr extends ji {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = true, this.color = new Lt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const Gf = new le(), wc = new Po(), Xa = new Ss(), qa = new P();
class $r extends je {
  constructor(t = new Re(), e = new Yr()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const i = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, a = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), Xa.copy(i.boundingSphere), Xa.applyMatrix4(s), Xa.radius += r, t.ray.intersectsSphere(Xa) === false) return;
    Gf.copy(s).invert(), wc.copy(t.ray).applyMatrix4(Gf);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = i.index, f = i.attributes.position;
    if (c !== null) {
      const u = Math.max(0, a.start), p = Math.min(c.count, a.start + a.count);
      for (let g = u, x = p; g < x; g++) {
        const m = c.getX(g);
        qa.fromBufferAttribute(f, m), Vf(qa, m, l, s, t, e, this);
      }
    } else {
      const u = Math.max(0, a.start), p = Math.min(f.count, a.start + a.count);
      for (let g = u, x = p; g < x; g++) qa.fromBufferAttribute(f, g), Vf(qa, g, l, s, t, e, this);
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, i = Object.keys(e);
    if (i.length > 0) {
      const s = e[i[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function Vf(n, t, e, i, s, r, a) {
  const o = wc.distanceSqToPoint(n);
  if (o < e) {
    const l = new P();
    wc.closestPointToPoint(n, l), l.applyMatrix4(i);
    const c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
    r.push({ distance: c, distanceToRay: Math.sqrt(o), point: l, index: t, face: null, faceIndex: null, barycoord: null, object: a });
  }
}
class on extends an {
  constructor(t, e, i, s, r, a, o, l, c) {
    super(t, e, i, s, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}
class li {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200;
  }
  getPoint() {
    return console.warn("THREE.Curve: .getPoint() not implemented."), null;
  }
  getPointAt(t, e) {
    const i = this.getUtoTmapping(t);
    return this.getPoint(i, e);
  }
  getPoints(t = 5) {
    const e = [];
    for (let i = 0; i <= t; i++) e.push(this.getPoint(i / t));
    return e;
  }
  getSpacedPoints(t = 5) {
    const e = [];
    for (let i = 0; i <= t; i++) e.push(this.getPointAt(i / t));
    return e;
  }
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    const e = [];
    let i, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let a = 1; a <= t; a++) i = this.getPoint(a / t), r += i.distanceTo(s), e.push(r), s = i;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(t, e) {
    const i = this.getLengths();
    let s = 0;
    const r = i.length;
    let a;
    e ? a = e : a = t * i[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; ) if (s = Math.floor(o + (l - o) / 2), c = i[s] - a, c < 0) o = s + 1;
    else if (c > 0) l = s - 1;
    else {
      l = s;
      break;
    }
    if (s = l, i[s] === a) return s / (r - 1);
    const h = i[s], u = i[s + 1] - h, p = (a - h) / u;
    return (s + p) / (r - 1);
  }
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const a = this.getPoint(s), o = this.getPoint(r), l = e || (a.isVector2 ? new ht() : new P());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const i = this.getUtoTmapping(t);
    return this.getTangent(i, e);
  }
  computeFrenetFrames(t, e) {
    const i = new P(), s = [], r = [], a = [], o = new P(), l = new le();
    for (let p = 0; p <= t; p++) {
      const g = p / t;
      s[p] = this.getTangentAt(g, new P());
    }
    r[0] = new P(), a[0] = new P();
    let c = Number.MAX_VALUE;
    const h = Math.abs(s[0].x), f = Math.abs(s[0].y), u = Math.abs(s[0].z);
    h <= c && (c = h, i.set(1, 0, 0)), f <= c && (c = f, i.set(0, 1, 0)), u <= c && i.set(0, 0, 1), o.crossVectors(s[0], i).normalize(), r[0].crossVectors(s[0], o), a[0].crossVectors(s[0], r[0]);
    for (let p = 1; p <= t; p++) {
      if (r[p] = r[p - 1].clone(), a[p] = a[p - 1].clone(), o.crossVectors(s[p - 1], s[p]), o.length() > Number.EPSILON) {
        o.normalize();
        const g = Math.acos(tn(s[p - 1].dot(s[p]), -1, 1));
        r[p].applyMatrix4(l.makeRotationAxis(o, g));
      }
      a[p].crossVectors(s[p], r[p]);
    }
    if (e === true) {
      let p = Math.acos(tn(r[0].dot(r[t]), -1, 1));
      p /= t, s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (p = -p);
      for (let g = 1; g <= t; g++) r[g].applyMatrix4(l.makeRotationAxis(s[g], p * g)), a[g].crossVectors(s[g], r[g]);
    }
    return { tangents: s, normals: r, binormals: a };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    const t = { metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" } };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}
class ih extends li {
  constructor(t = 0, e = 0, i = 1, s = 1, r = 0, a = Math.PI * 2, o = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = i, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new ht()) {
    const i = e, s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === true && !a && (r === s ? r = -s : r = r - s);
    const o = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), f = Math.sin(this.aRotation), u = l - this.aX, p = c - this.aY;
      l = u * h - p * f + this.aX, c = u * f + p * h + this.aY;
    }
    return i.set(l, c);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}
class h1 extends ih {
  constructor(t, e, i, s, r, a) {
    super(t, e, i, i, s, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
}
function sh() {
  let n = 0, t = 0, e = 0, i = 0;
  function s(r, a, o, l) {
    n = r, t = o, e = -3 * r + 3 * a - 2 * o - l, i = 2 * r - 2 * a + o + l;
  }
  return { initCatmullRom: function(r, a, o, l, c) {
    s(a, o, c * (o - r), c * (l - a));
  }, initNonuniformCatmullRom: function(r, a, o, l, c, h, f) {
    let u = (a - r) / c - (o - r) / (c + h) + (o - a) / h, p = (o - a) / h - (l - a) / (h + f) + (l - o) / f;
    u *= h, p *= h, s(a, o, u, p);
  }, calc: function(r) {
    const a = r * r, o = a * r;
    return n + t * r + e * a + i * o;
  } };
}
const Ya = new P(), Ml = new sh(), Sl = new sh(), bl = new sh();
class jr extends li {
  constructor(t = [], e = false, i = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = i, this.tension = s;
  }
  getPoint(t, e = new P()) {
    const i = e, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = s[(o - 1) % r] : (Ya.subVectors(s[0], s[1]).add(s[0]), c = Ya);
    const f = s[o % r], u = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = s[(o + 2) % r] : (Ya.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Ya), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(f), p), x = Math.pow(f.distanceToSquared(u), p), m = Math.pow(u.distanceToSquared(h), p);
      x < 1e-4 && (x = 1), g < 1e-4 && (g = x), m < 1e-4 && (m = x), Ml.initNonuniformCatmullRom(c.x, f.x, u.x, h.x, g, x, m), Sl.initNonuniformCatmullRom(c.y, f.y, u.y, h.y, g, x, m), bl.initNonuniformCatmullRom(c.z, f.z, u.z, h.z, g, x, m);
    } else this.curveType === "catmullrom" && (Ml.initCatmullRom(c.x, f.x, u.x, h.x, this.tension), Sl.initCatmullRom(c.y, f.y, u.y, h.y, this.tension), bl.initCatmullRom(c.z, f.z, u.z, h.z, this.tension));
    return i.set(Ml.calc(l), Sl.calc(l), bl.calc(l)), i;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, i = t.points.length; e < i; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, i = this.points.length; e < i; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, i = t.points.length; e < i; e++) {
      const s = t.points[e];
      this.points.push(new P().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function Hf(n, t, e, i, s) {
  const r = (i - t) * 0.5, a = (s - e) * 0.5, o = n * n, l = n * o;
  return (2 * e - 2 * i + r + a) * l + (-3 * e + 3 * i - 2 * r - a) * o + r * n + e;
}
function f1(n, t) {
  const e = 1 - n;
  return e * e * t;
}
function u1(n, t) {
  return 2 * (1 - n) * n * t;
}
function d1(n, t) {
  return n * n * t;
}
function kr(n, t, e, i) {
  return f1(n, t) + u1(n, e) + d1(n, i);
}
function p1(n, t) {
  const e = 1 - n;
  return e * e * e * t;
}
function m1(n, t) {
  const e = 1 - n;
  return 3 * e * e * n * t;
}
function g1(n, t) {
  return 3 * (1 - n) * n * n * t;
}
function v1(n, t) {
  return n * n * n * t;
}
function Gr(n, t, e, i, s) {
  return p1(n, t) + m1(n, e) + g1(n, i) + v1(n, s);
}
class Zu extends li {
  constructor(t = new ht(), e = new ht(), i = new ht(), s = new ht()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = i, this.v3 = s;
  }
  getPoint(t, e = new ht()) {
    const i = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return i.set(Gr(t, s.x, r.x, a.x, o.x), Gr(t, s.y, r.y, a.y, o.y)), i;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class x1 extends li {
  constructor(t = new P(), e = new P(), i = new P(), s = new P()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = i, this.v3 = s;
  }
  getPoint(t, e = new P()) {
    const i = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return i.set(Gr(t, s.x, r.x, a.x, o.x), Gr(t, s.y, r.y, a.y, o.y), Gr(t, s.z, r.z, a.z, o.z)), i;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class Ju extends li {
  constructor(t = new ht(), e = new ht()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new ht()) {
    const i = e;
    return t === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(t).add(this.v1)), i;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new ht()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class _1 extends li {
  constructor(t = new P(), e = new P()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new P()) {
    const i = e;
    return t === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(t).add(this.v1)), i;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new P()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Ku extends li {
  constructor(t = new ht(), e = new ht(), i = new ht()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = i;
  }
  getPoint(t, e = new ht()) {
    const i = e, s = this.v0, r = this.v1, a = this.v2;
    return i.set(kr(t, s.x, r.x, a.x), kr(t, s.y, r.y, a.y)), i;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Lo extends li {
  constructor(t = new P(), e = new P(), i = new P()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = i;
  }
  getPoint(t, e = new P()) {
    const i = e, s = this.v0, r = this.v1, a = this.v2;
    return i.set(kr(t, s.x, r.x, a.x), kr(t, s.y, r.y, a.y), kr(t, s.z, r.z, a.z)), i;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Qu extends li {
  constructor(t = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new ht()) {
    const i = e, s = this.points, r = (s.length - 1) * t, a = Math.floor(r), o = r - a, l = s[a === 0 ? a : a - 1], c = s[a], h = s[a > s.length - 2 ? s.length - 1 : a + 1], f = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return i.set(Hf(o, l.x, c.x, h.x, f.x), Hf(o, l.y, c.y, h.y, f.y)), i;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, i = t.points.length; e < i; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, i = this.points.length; e < i; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, i = t.points.length; e < i; e++) {
      const s = t.points[e];
      this.points.push(new ht().fromArray(s));
    }
    return this;
  }
}
var xo = Object.freeze({ __proto__: null, ArcCurve: h1, CatmullRomCurve3: jr, CubicBezierCurve: Zu, CubicBezierCurve3: x1, EllipseCurve: ih, LineCurve: Ju, LineCurve3: _1, QuadraticBezierCurve: Ku, QuadraticBezierCurve3: Lo, SplineCurve: Qu });
class y1 extends li {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    const t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      const i = t.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new xo[i](e, t));
    }
    return this;
  }
  getPoint(t, e) {
    const i = t * this.getLength(), s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length; ) {
      if (s[r] >= i) {
        const a = s[r] - i, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
        return o.getPointAt(c, e);
      }
      r++;
    }
    return null;
  }
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let i = 0, s = this.curves.length; i < s; i++) e += this.curves[i].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let i = 0; i <= t; i++) e.push(this.getPoint(i / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    const e = [];
    let i;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      const a = r[s], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, l = a.getPoints(o);
      for (let c = 0; c < l.length; c++) {
        const h = l[c];
        i && i.equals(h) || (e.push(h), i = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, i = t.curves.length; e < i; e++) {
      const s = t.curves[e];
      this.curves.push(s.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, i = this.curves.length; e < i; e++) {
      const s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, i = t.curves.length; e < i; e++) {
      const s = t.curves[e];
      this.curves.push(new xo[s.type]().fromJSON(s));
    }
    return this;
  }
}
class _o extends y1 {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new ht(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, i = t.length; e < i; e++) this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    const i = new Ju(this.currentPoint.clone(), new ht(t, e));
    return this.curves.push(i), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, i, s) {
    const r = new Ku(this.currentPoint.clone(), new ht(t, e), new ht(i, s));
    return this.curves.push(r), this.currentPoint.set(i, s), this;
  }
  bezierCurveTo(t, e, i, s, r, a) {
    const o = new Zu(this.currentPoint.clone(), new ht(t, e), new ht(i, s), new ht(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), i = new Qu(e);
    return this.curves.push(i), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, i, s, r, a) {
    const o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(t + o, e + l, i, s, r, a), this;
  }
  absarc(t, e, i, s, r, a) {
    return this.absellipse(t, e, i, i, s, r, a), this;
  }
  ellipse(t, e, i, s, r, a, o, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, i, s, r, a, o, l), this;
  }
  absellipse(t, e, i, s, r, a, o, l) {
    const c = new ih(t, e, i, s, r, a, o, l);
    if (this.curves.length > 0) {
      const f = c.getPoint(0);
      f.equals(this.currentPoint) || this.lineTo(f.x, f.y);
    }
    this.curves.push(c);
    const h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}
class rh extends Re {
  constructor(t = [new ht(0, -0.5), new ht(0.5, 0), new ht(0, 0.5)], e = 12, i = 0, s = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = { points: t, segments: e, phiStart: i, phiLength: s }, e = Math.floor(e), s = tn(s, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, f = new P(), u = new ht(), p = new P(), g = new P(), x = new P();
    let m = 0, d = 0;
    for (let S = 0; S <= t.length - 1; S++) switch (S) {
      case 0:
        m = t[S + 1].x - t[S].x, d = t[S + 1].y - t[S].y, p.x = d * 1, p.y = -m, p.z = d * 0, x.copy(p), p.normalize(), l.push(p.x, p.y, p.z);
        break;
      case t.length - 1:
        l.push(x.x, x.y, x.z);
        break;
      default:
        m = t[S + 1].x - t[S].x, d = t[S + 1].y - t[S].y, p.x = d * 1, p.y = -m, p.z = d * 0, g.copy(p), p.x += x.x, p.y += x.y, p.z += x.z, p.normalize(), l.push(p.x, p.y, p.z), x.copy(g);
    }
    for (let S = 0; S <= e; S++) {
      const M = i + S * h * s, y = Math.sin(M), I = Math.cos(M);
      for (let A = 0; A <= t.length - 1; A++) {
        f.x = t[A].x * y, f.y = t[A].y, f.z = t[A].x * I, a.push(f.x, f.y, f.z), u.x = S / e, u.y = A / (t.length - 1), o.push(u.x, u.y);
        const R = l[3 * A + 0] * y, L = l[3 * A + 1], E = l[3 * A + 0] * I;
        c.push(R, L, E);
      }
    }
    for (let S = 0; S < e; S++) for (let M = 0; M < t.length - 1; M++) {
      const y = M + S * t.length, I = y, A = y + t.length, R = y + t.length + 1, L = y + 1;
      r.push(I, A, L), r.push(R, L, A);
    }
    this.setIndex(r), this.setAttribute("position", new fe(a, 3)), this.setAttribute("uv", new fe(o, 2)), this.setAttribute("normal", new fe(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new rh(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class ah extends rh {
  constructor(t = 1, e = 1, i = 4, s = 8) {
    const r = new _o();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(i), s), this.type = "CapsuleGeometry", this.parameters = { radius: t, length: e, capSegments: i, radialSegments: s };
  }
  static fromJSON(t) {
    return new ah(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class us extends Re {
  constructor(t = 1, e = 32, i = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: t, segments: e, thetaStart: i, thetaLength: s }, e = Math.max(3, e);
    const r = [], a = [], o = [], l = [], c = new P(), h = new ht();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let f = 0, u = 3; f <= e; f++, u += 3) {
      const p = i + f / e * s;
      c.x = t * Math.cos(p), c.y = t * Math.sin(p), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[u] / t + 1) / 2, h.y = (a[u + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let f = 1; f <= e; f++) r.push(f, f + 1, 0);
    this.setIndex(r), this.setAttribute("position", new fe(a, 3)), this.setAttribute("normal", new fe(o, 3)), this.setAttribute("uv", new fe(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new us(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class sn extends Re {
  constructor(t = 1, e = 1, i = 1, s = 32, r = 1, a = false, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: i, radialSegments: s, heightSegments: r, openEnded: a, thetaStart: o, thetaLength: l };
    const c = this;
    s = Math.floor(s), r = Math.floor(r);
    const h = [], f = [], u = [], p = [];
    let g = 0;
    const x = [], m = i / 2;
    let d = 0;
    S(), a === false && (t > 0 && M(true), e > 0 && M(false)), this.setIndex(h), this.setAttribute("position", new fe(f, 3)), this.setAttribute("normal", new fe(u, 3)), this.setAttribute("uv", new fe(p, 2));
    function S() {
      const y = new P(), I = new P();
      let A = 0;
      const R = (e - t) / i;
      for (let L = 0; L <= r; L++) {
        const E = [], w = L / r, D = w * (e - t) + t;
        for (let H = 0; H <= s; H++) {
          const W = H / s, $ = W * l + o, st = Math.sin($), Z = Math.cos($);
          I.x = D * st, I.y = -w * i + m, I.z = D * Z, f.push(I.x, I.y, I.z), y.set(st, R, Z).normalize(), u.push(y.x, y.y, y.z), p.push(W, 1 - w), E.push(g++);
        }
        x.push(E);
      }
      for (let L = 0; L < s; L++) for (let E = 0; E < r; E++) {
        const w = x[E][L], D = x[E + 1][L], H = x[E + 1][L + 1], W = x[E][L + 1];
        (t > 0 || E !== 0) && (h.push(w, D, W), A += 3), (e > 0 || E !== r - 1) && (h.push(D, H, W), A += 3);
      }
      c.addGroup(d, A, 0), d += A;
    }
    function M(y) {
      const I = g, A = new ht(), R = new P();
      let L = 0;
      const E = y === true ? t : e, w = y === true ? 1 : -1;
      for (let H = 1; H <= s; H++) f.push(0, m * w, 0), u.push(0, w, 0), p.push(0.5, 0.5), g++;
      const D = g;
      for (let H = 0; H <= s; H++) {
        const $ = H / s * l + o, st = Math.cos($), Z = Math.sin($);
        R.x = E * Z, R.y = m * w, R.z = E * st, f.push(R.x, R.y, R.z), u.push(0, w, 0), A.x = st * 0.5 + 0.5, A.y = Z * 0.5 * w + 0.5, p.push(A.x, A.y), g++;
      }
      for (let H = 0; H < s; H++) {
        const W = I + H, $ = D + H;
        y === true ? h.push($, $ + 1, W) : h.push($ + 1, $, W), L += 3;
      }
      c.addGroup(d, L, y === true ? 1 : 2), d += L;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new sn(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class An extends sn {
  constructor(t = 1, e = 1, i = 32, s = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, t, e, i, s, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: t, height: e, radialSegments: i, heightSegments: s, openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(t) {
    return new An(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Uo extends Re {
  constructor(t = [], e = [], i = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t, indices: e, radius: i, detail: s };
    const r = [], a = [];
    o(s), c(i), h(), this.setAttribute("position", new fe(r, 3)), this.setAttribute("normal", new fe(r.slice(), 3)), this.setAttribute("uv", new fe(a, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(S) {
      const M = new P(), y = new P(), I = new P();
      for (let A = 0; A < e.length; A += 3) p(e[A + 0], M), p(e[A + 1], y), p(e[A + 2], I), l(M, y, I, S);
    }
    function l(S, M, y, I) {
      const A = I + 1, R = [];
      for (let L = 0; L <= A; L++) {
        R[L] = [];
        const E = S.clone().lerp(y, L / A), w = M.clone().lerp(y, L / A), D = A - L;
        for (let H = 0; H <= D; H++) H === 0 && L === A ? R[L][H] = E : R[L][H] = E.clone().lerp(w, H / D);
      }
      for (let L = 0; L < A; L++) for (let E = 0; E < 2 * (A - L) - 1; E++) {
        const w = Math.floor(E / 2);
        E % 2 === 0 ? (u(R[L][w + 1]), u(R[L + 1][w]), u(R[L][w])) : (u(R[L][w + 1]), u(R[L + 1][w + 1]), u(R[L + 1][w]));
      }
    }
    function c(S) {
      const M = new P();
      for (let y = 0; y < r.length; y += 3) M.x = r[y + 0], M.y = r[y + 1], M.z = r[y + 2], M.normalize().multiplyScalar(S), r[y + 0] = M.x, r[y + 1] = M.y, r[y + 2] = M.z;
    }
    function h() {
      const S = new P();
      for (let M = 0; M < r.length; M += 3) {
        S.x = r[M + 0], S.y = r[M + 1], S.z = r[M + 2];
        const y = m(S) / 2 / Math.PI + 0.5, I = d(S) / Math.PI + 0.5;
        a.push(y, 1 - I);
      }
      g(), f();
    }
    function f() {
      for (let S = 0; S < a.length; S += 6) {
        const M = a[S + 0], y = a[S + 2], I = a[S + 4], A = Math.max(M, y, I), R = Math.min(M, y, I);
        A > 0.9 && R < 0.1 && (M < 0.2 && (a[S + 0] += 1), y < 0.2 && (a[S + 2] += 1), I < 0.2 && (a[S + 4] += 1));
      }
    }
    function u(S) {
      r.push(S.x, S.y, S.z);
    }
    function p(S, M) {
      const y = S * 3;
      M.x = t[y + 0], M.y = t[y + 1], M.z = t[y + 2];
    }
    function g() {
      const S = new P(), M = new P(), y = new P(), I = new P(), A = new ht(), R = new ht(), L = new ht();
      for (let E = 0, w = 0; E < r.length; E += 9, w += 6) {
        S.set(r[E + 0], r[E + 1], r[E + 2]), M.set(r[E + 3], r[E + 4], r[E + 5]), y.set(r[E + 6], r[E + 7], r[E + 8]), A.set(a[w + 0], a[w + 1]), R.set(a[w + 2], a[w + 3]), L.set(a[w + 4], a[w + 5]), I.copy(S).add(M).add(y).divideScalar(3);
        const D = m(I);
        x(A, w + 0, S, D), x(R, w + 2, M, D), x(L, w + 4, y, D);
      }
    }
    function x(S, M, y, I) {
      I < 0 && S.x === 1 && (a[M] = S.x - 1), y.x === 0 && y.z === 0 && (a[M] = I / 2 / Math.PI + 0.5);
    }
    function m(S) {
      return Math.atan2(S.z, -S.x);
    }
    function d(S) {
      return Math.atan2(-S.y, Math.sqrt(S.x * S.x + S.z * S.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Uo(t.vertices, t.indices, t.radius, t.details);
  }
}
class Zr extends _o {
  constructor(t) {
    super(t), this.uuid = ai(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    const e = [];
    for (let i = 0, s = this.holes.length; i < s; i++) e[i] = this.holes[i].getPoints(t);
    return e;
  }
  extractPoints(t) {
    return { shape: this.getPoints(t), holes: this.getPointsHoles(t) };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, i = t.holes.length; e < i; e++) {
      const s = t.holes[e];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, i = this.holes.length; e < i; e++) {
      const s = this.holes[e];
      t.holes.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, i = t.holes.length; e < i; e++) {
      const s = t.holes[e];
      this.holes.push(new _o().fromJSON(s));
    }
    return this;
  }
}
const M1 = { triangulate: function(n, t, e = 2) {
  const i = t && t.length, s = i ? t[0] * e : n.length;
  let r = td(n, 0, s, e, true);
  const a = [];
  if (!r || r.next === r.prev) return a;
  let o, l, c, h, f, u, p;
  if (i && (r = T1(n, t, r, e)), n.length > 80 * e) {
    o = c = n[0], l = h = n[1];
    for (let g = e; g < s; g += e) f = n[g], u = n[g + 1], f < o && (o = f), u < l && (l = u), f > c && (c = f), u > h && (h = u);
    p = Math.max(c - o, h - l), p = p !== 0 ? 32767 / p : 0;
  }
  return Jr(r, a, e, o, l, p, 0), a;
} };
function td(n, t, e, i, s) {
  let r, a;
  if (s === F1(n, t, e, i) > 0) for (r = t; r < e; r += i) a = Wf(r, n[r], n[r + 1], a);
  else for (r = e - i; r >= t; r -= i) a = Wf(r, n[r], n[r + 1], a);
  return a && Do(a, a.next) && (Qr(a), a = a.next), a;
}
function vs(n, t) {
  if (!n) return n;
  t || (t = n);
  let e = n, i;
  do
    if (i = false, !e.steiner && (Do(e, e.next) || Fe(e.prev, e, e.next) === 0)) {
      if (Qr(e), e = t = e.prev, e === e.next) break;
      i = true;
    } else e = e.next;
  while (i || e !== t);
  return t;
}
function Jr(n, t, e, i, s, r, a) {
  if (!n) return;
  !a && r && I1(n, i, s, r);
  let o = n, l, c;
  for (; n.prev !== n.next; ) {
    if (l = n.prev, c = n.next, r ? b1(n, i, s, r) : S1(n)) {
      t.push(l.i / e | 0), t.push(n.i / e | 0), t.push(c.i / e | 0), Qr(n), n = c.next, o = c.next;
      continue;
    }
    if (n = c, n === o) {
      a ? a === 1 ? (n = w1(vs(n), t, e), Jr(n, t, e, i, s, r, 2)) : a === 2 && E1(n, t, e, i, s, r) : Jr(vs(n), t, e, i, s, r, 1);
      break;
    }
  }
}
function S1(n) {
  const t = n.prev, e = n, i = n.next;
  if (Fe(t, e, i) >= 0) return false;
  const s = t.x, r = e.x, a = i.x, o = t.y, l = e.y, c = i.y, h = s < r ? s < a ? s : a : r < a ? r : a, f = o < l ? o < c ? o : c : l < c ? l : c, u = s > r ? s > a ? s : a : r > a ? r : a, p = o > l ? o > c ? o : c : l > c ? l : c;
  let g = i.next;
  for (; g !== t; ) {
    if (g.x >= h && g.x <= u && g.y >= f && g.y <= p && Ys(s, o, r, l, a, c, g.x, g.y) && Fe(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function b1(n, t, e, i) {
  const s = n.prev, r = n, a = n.next;
  if (Fe(s, r, a) >= 0) return false;
  const o = s.x, l = r.x, c = a.x, h = s.y, f = r.y, u = a.y, p = o < l ? o < c ? o : c : l < c ? l : c, g = h < f ? h < u ? h : u : f < u ? f : u, x = o > l ? o > c ? o : c : l > c ? l : c, m = h > f ? h > u ? h : u : f > u ? f : u, d = Ec(p, g, t, e, i), S = Ec(x, m, t, e, i);
  let M = n.prevZ, y = n.nextZ;
  for (; M && M.z >= d && y && y.z <= S; ) {
    if (M.x >= p && M.x <= x && M.y >= g && M.y <= m && M !== s && M !== a && Ys(o, h, l, f, c, u, M.x, M.y) && Fe(M.prev, M, M.next) >= 0 || (M = M.prevZ, y.x >= p && y.x <= x && y.y >= g && y.y <= m && y !== s && y !== a && Ys(o, h, l, f, c, u, y.x, y.y) && Fe(y.prev, y, y.next) >= 0)) return false;
    y = y.nextZ;
  }
  for (; M && M.z >= d; ) {
    if (M.x >= p && M.x <= x && M.y >= g && M.y <= m && M !== s && M !== a && Ys(o, h, l, f, c, u, M.x, M.y) && Fe(M.prev, M, M.next) >= 0) return false;
    M = M.prevZ;
  }
  for (; y && y.z <= S; ) {
    if (y.x >= p && y.x <= x && y.y >= g && y.y <= m && y !== s && y !== a && Ys(o, h, l, f, c, u, y.x, y.y) && Fe(y.prev, y, y.next) >= 0) return false;
    y = y.nextZ;
  }
  return true;
}
function w1(n, t, e) {
  let i = n;
  do {
    const s = i.prev, r = i.next.next;
    !Do(s, r) && ed(s, i, i.next, r) && Kr(s, r) && Kr(r, s) && (t.push(s.i / e | 0), t.push(i.i / e | 0), t.push(r.i / e | 0), Qr(i), Qr(i.next), i = n = r), i = i.next;
  } while (i !== n);
  return vs(i);
}
function E1(n, t, e, i, s, r) {
  let a = n;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && D1(a, o)) {
        let l = nd(a, o);
        a = vs(a, a.next), l = vs(l, l.next), Jr(a, t, e, i, s, r, 0), Jr(l, t, e, i, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== n);
}
function T1(n, t, e, i) {
  const s = [];
  let r, a, o, l, c;
  for (r = 0, a = t.length; r < a; r++) o = t[r] * i, l = r < a - 1 ? t[r + 1] * i : n.length, c = td(n, o, l, i, false), c === c.next && (c.steiner = true), s.push(U1(c));
  for (s.sort(A1), r = 0; r < s.length; r++) e = C1(s[r], e);
  return e;
}
function A1(n, t) {
  return n.x - t.x;
}
function C1(n, t) {
  const e = R1(n, t);
  if (!e) return t;
  const i = nd(e, n);
  return vs(i, i.next), vs(e, e.next);
}
function R1(n, t) {
  let e = t, i = -1 / 0, s;
  const r = n.x, a = n.y;
  do {
    if (a <= e.y && a >= e.next.y && e.next.y !== e.y) {
      const u = e.x + (a - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (u <= r && u > i && (i = u, s = e.x < e.next.x ? e : e.next, u === r)) return s;
    }
    e = e.next;
  } while (e !== t);
  if (!s) return null;
  const o = s, l = s.x, c = s.y;
  let h = 1 / 0, f;
  e = s;
  do
    r >= e.x && e.x >= l && r !== e.x && Ys(a < c ? r : i, a, l, c, a < c ? i : r, a, e.x, e.y) && (f = Math.abs(a - e.y) / (r - e.x), Kr(e, n) && (f < h || f === h && (e.x > s.x || e.x === s.x && P1(s, e))) && (s = e, h = f)), e = e.next;
  while (e !== o);
  return s;
}
function P1(n, t) {
  return Fe(n.prev, n, t.prev) < 0 && Fe(t.next, n, n.next) < 0;
}
function I1(n, t, e, i) {
  let s = n;
  do
    s.z === 0 && (s.z = Ec(s.x, s.y, t, e, i)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== n);
  s.prevZ.nextZ = null, s.prevZ = null, L1(s);
}
function L1(n) {
  let t, e, i, s, r, a, o, l, c = 1;
  do {
    for (e = n, n = null, r = null, a = 0; e; ) {
      for (a++, i = e, o = 0, t = 0; t < c && (o++, i = i.nextZ, !!i); t++) ;
      for (l = c; o > 0 || l > 0 && i; ) o !== 0 && (l === 0 || !i || e.z <= i.z) ? (s = e, e = e.nextZ, o--) : (s = i, i = i.nextZ, l--), r ? r.nextZ = s : n = s, s.prevZ = r, r = s;
      e = i;
    }
    r.nextZ = null, c *= 2;
  } while (a > 1);
  return n;
}
function Ec(n, t, e, i, s) {
  return n = (n - e) * s | 0, t = (t - i) * s | 0, n = (n | n << 8) & 16711935, n = (n | n << 4) & 252645135, n = (n | n << 2) & 858993459, n = (n | n << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, n | t << 1;
}
function U1(n) {
  let t = n, e = n;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== n);
  return e;
}
function Ys(n, t, e, i, s, r, a, o) {
  return (s - a) * (t - o) >= (n - a) * (r - o) && (n - a) * (i - o) >= (e - a) * (t - o) && (e - a) * (r - o) >= (s - a) * (i - o);
}
function D1(n, t) {
  return n.next.i !== t.i && n.prev.i !== t.i && !O1(n, t) && (Kr(n, t) && Kr(t, n) && N1(n, t) && (Fe(n.prev, n, t.prev) || Fe(n, t.prev, t)) || Do(n, t) && Fe(n.prev, n, n.next) > 0 && Fe(t.prev, t, t.next) > 0);
}
function Fe(n, t, e) {
  return (t.y - n.y) * (e.x - t.x) - (t.x - n.x) * (e.y - t.y);
}
function Do(n, t) {
  return n.x === t.x && n.y === t.y;
}
function ed(n, t, e, i) {
  const s = ja(Fe(n, t, e)), r = ja(Fe(n, t, i)), a = ja(Fe(e, i, n)), o = ja(Fe(e, i, t));
  return !!(s !== r && a !== o || s === 0 && $a(n, e, t) || r === 0 && $a(n, i, t) || a === 0 && $a(e, n, i) || o === 0 && $a(e, t, i));
}
function $a(n, t, e) {
  return t.x <= Math.max(n.x, e.x) && t.x >= Math.min(n.x, e.x) && t.y <= Math.max(n.y, e.y) && t.y >= Math.min(n.y, e.y);
}
function ja(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}
function O1(n, t) {
  let e = n;
  do {
    if (e.i !== n.i && e.next.i !== n.i && e.i !== t.i && e.next.i !== t.i && ed(e, e.next, n, t)) return true;
    e = e.next;
  } while (e !== n);
  return false;
}
function Kr(n, t) {
  return Fe(n.prev, n, n.next) < 0 ? Fe(n, t, n.next) >= 0 && Fe(n, n.prev, t) >= 0 : Fe(n, t, n.prev) < 0 || Fe(n, n.next, t) < 0;
}
function N1(n, t) {
  let e = n, i = false;
  const s = (n.x + t.x) / 2, r = (n.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (i = !i), e = e.next;
  while (e !== n);
  return i;
}
function nd(n, t) {
  const e = new Tc(n.i, n.x, n.y), i = new Tc(t.i, t.x, t.y), s = n.next, r = t.prev;
  return n.next = t, t.prev = n, e.next = s, s.prev = e, i.next = e, e.prev = i, r.next = i, i.prev = r, i;
}
function Wf(n, t, e, i) {
  const s = new Tc(n, t, e);
  return i ? (s.next = i.next, s.prev = i, i.next.prev = s, i.next = s) : (s.prev = s, s.next = s), s;
}
function Qr(n) {
  n.next.prev = n.prev, n.prev.next = n.next, n.prevZ && (n.prevZ.nextZ = n.nextZ), n.nextZ && (n.nextZ.prevZ = n.prevZ);
}
function Tc(n, t, e) {
  this.i = n, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = false;
}
function F1(n, t, e, i) {
  let s = 0;
  for (let r = t, a = e - i; r < e; r += i) s += (n[a] - n[r]) * (n[r + 1] + n[a + 1]), a = r;
  return s;
}
class qi {
  static area(t) {
    const e = t.length;
    let i = 0;
    for (let s = e - 1, r = 0; r < e; s = r++) i += t[s].x * t[r].y - t[r].x * t[s].y;
    return i * 0.5;
  }
  static isClockWise(t) {
    return qi.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const i = [], s = [], r = [];
    Xf(t), qf(i, t);
    let a = t.length;
    e.forEach(Xf);
    for (let l = 0; l < e.length; l++) s.push(a), a += e[l].length, qf(i, e[l]);
    const o = M1.triangulate(i, s);
    for (let l = 0; l < o.length; l += 3) r.push(o.slice(l, l + 3));
    return r;
  }
}
function Xf(n) {
  const t = n.length;
  t > 2 && n[t - 1].equals(n[0]) && n.pop();
}
function qf(n, t) {
  for (let e = 0; e < t.length; e++) n.push(t[e].x), n.push(t[e].y);
}
class Oo extends Re {
  constructor(t = new Zr([new ht(0.5, 0.5), new ht(-0.5, 0.5), new ht(-0.5, -0.5), new ht(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t, options: e }, t = Array.isArray(t) ? t : [t];
    const i = this, s = [], r = [];
    for (let o = 0, l = t.length; o < l; o++) {
      const c = t[o];
      a(c);
    }
    this.setAttribute("position", new fe(s, 3)), this.setAttribute("uv", new fe(r, 2)), this.computeVertexNormals();
    function a(o) {
      const l = [], c = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, f = e.depth !== void 0 ? e.depth : 1;
      let u = e.bevelEnabled !== void 0 ? e.bevelEnabled : true, p = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, g = e.bevelSize !== void 0 ? e.bevelSize : p - 0.1, x = e.bevelOffset !== void 0 ? e.bevelOffset : 0, m = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const d = e.extrudePath, S = e.UVGenerator !== void 0 ? e.UVGenerator : z1;
      let M, y = false, I, A, R, L;
      d && (M = d.getSpacedPoints(h), y = true, u = false, I = d.computeFrenetFrames(h, false), A = new P(), R = new P(), L = new P()), u || (m = 0, p = 0, g = 0, x = 0);
      const E = o.extractPoints(c);
      let w = E.shape;
      const D = E.holes;
      if (!qi.isClockWise(w)) {
        w = w.reverse();
        for (let rt = 0, ut = D.length; rt < ut; rt++) {
          const U = D[rt];
          qi.isClockWise(U) && (D[rt] = U.reverse());
        }
      }
      const W = qi.triangulateShape(w, D), $ = w;
      for (let rt = 0, ut = D.length; rt < ut; rt++) {
        const U = D[rt];
        w = w.concat(U);
      }
      function st(rt, ut, U) {
        return ut || console.error("THREE.ExtrudeGeometry: vec does not exist"), rt.clone().addScaledVector(ut, U);
      }
      const Z = w.length, ft = W.length;
      function K(rt, ut, U) {
        let zt, ct, Dt;
        const yt = rt.x - ut.x, $t = rt.y - ut.y, Rt = U.x - rt.x, C = U.y - rt.y, b = yt * yt + $t * $t, V = yt * C - $t * Rt;
        if (Math.abs(V) > Number.EPSILON) {
          const et = Math.sqrt(b), at = Math.sqrt(Rt * Rt + C * C), Q = ut.x - $t / et, Nt = ut.y + yt / et, wt = U.x - C / at, Ot = U.y + Rt / at, O = ((wt - Q) * C - (Ot - Nt) * Rt) / (yt * C - $t * Rt);
          zt = Q + yt * O - rt.x, ct = Nt + $t * O - rt.y;
          const N = zt * zt + ct * ct;
          if (N <= 2) return new ht(zt, ct);
          Dt = Math.sqrt(N / 2);
        } else {
          let et = false;
          yt > Number.EPSILON ? Rt > Number.EPSILON && (et = true) : yt < -Number.EPSILON ? Rt < -Number.EPSILON && (et = true) : Math.sign($t) === Math.sign(C) && (et = true), et ? (zt = -$t, ct = yt, Dt = Math.sqrt(b)) : (zt = yt, ct = $t, Dt = Math.sqrt(b / 2));
        }
        return new ht(zt / Dt, ct / Dt);
      }
      const St = [];
      for (let rt = 0, ut = $.length, U = ut - 1, zt = rt + 1; rt < ut; rt++, U++, zt++) U === ut && (U = 0), zt === ut && (zt = 0), St[rt] = K($[rt], $[U], $[zt]);
      const Ct = [];
      let Ut, Jt = St.concat();
      for (let rt = 0, ut = D.length; rt < ut; rt++) {
        const U = D[rt];
        Ut = [];
        for (let zt = 0, ct = U.length, Dt = ct - 1, yt = zt + 1; zt < ct; zt++, Dt++, yt++) Dt === ct && (Dt = 0), yt === ct && (yt = 0), Ut[zt] = K(U[zt], U[Dt], U[yt]);
        Ct.push(Ut), Jt = Jt.concat(Ut);
      }
      for (let rt = 0; rt < m; rt++) {
        const ut = rt / m, U = p * Math.cos(ut * Math.PI / 2), zt = g * Math.sin(ut * Math.PI / 2) + x;
        for (let ct = 0, Dt = $.length; ct < Dt; ct++) {
          const yt = st($[ct], St[ct], zt);
          xt(yt.x, yt.y, -U);
        }
        for (let ct = 0, Dt = D.length; ct < Dt; ct++) {
          const yt = D[ct];
          Ut = Ct[ct];
          for (let $t = 0, Rt = yt.length; $t < Rt; $t++) {
            const C = st(yt[$t], Ut[$t], zt);
            xt(C.x, C.y, -U);
          }
        }
      }
      const ue = g + x;
      for (let rt = 0; rt < Z; rt++) {
        const ut = u ? st(w[rt], Jt[rt], ue) : w[rt];
        y ? (R.copy(I.normals[0]).multiplyScalar(ut.x), A.copy(I.binormals[0]).multiplyScalar(ut.y), L.copy(M[0]).add(R).add(A), xt(L.x, L.y, L.z)) : xt(ut.x, ut.y, 0);
      }
      for (let rt = 1; rt <= h; rt++) for (let ut = 0; ut < Z; ut++) {
        const U = u ? st(w[ut], Jt[ut], ue) : w[ut];
        y ? (R.copy(I.normals[rt]).multiplyScalar(U.x), A.copy(I.binormals[rt]).multiplyScalar(U.y), L.copy(M[rt]).add(R).add(A), xt(L.x, L.y, L.z)) : xt(U.x, U.y, f / h * rt);
      }
      for (let rt = m - 1; rt >= 0; rt--) {
        const ut = rt / m, U = p * Math.cos(ut * Math.PI / 2), zt = g * Math.sin(ut * Math.PI / 2) + x;
        for (let ct = 0, Dt = $.length; ct < Dt; ct++) {
          const yt = st($[ct], St[ct], zt);
          xt(yt.x, yt.y, f + U);
        }
        for (let ct = 0, Dt = D.length; ct < Dt; ct++) {
          const yt = D[ct];
          Ut = Ct[ct];
          for (let $t = 0, Rt = yt.length; $t < Rt; $t++) {
            const C = st(yt[$t], Ut[$t], zt);
            y ? xt(C.x, C.y + M[h - 1].y, M[h - 1].x + U) : xt(C.x, C.y, f + U);
          }
        }
      }
      it(), gt();
      function it() {
        const rt = s.length / 3;
        if (u) {
          let ut = 0, U = Z * ut;
          for (let zt = 0; zt < ft; zt++) {
            const ct = W[zt];
            qt(ct[2] + U, ct[1] + U, ct[0] + U);
          }
          ut = h + m * 2, U = Z * ut;
          for (let zt = 0; zt < ft; zt++) {
            const ct = W[zt];
            qt(ct[0] + U, ct[1] + U, ct[2] + U);
          }
        } else {
          for (let ut = 0; ut < ft; ut++) {
            const U = W[ut];
            qt(U[2], U[1], U[0]);
          }
          for (let ut = 0; ut < ft; ut++) {
            const U = W[ut];
            qt(U[0] + Z * h, U[1] + Z * h, U[2] + Z * h);
          }
        }
        i.addGroup(rt, s.length / 3 - rt, 0);
      }
      function gt() {
        const rt = s.length / 3;
        let ut = 0;
        Ft($, ut), ut += $.length;
        for (let U = 0, zt = D.length; U < zt; U++) {
          const ct = D[U];
          Ft(ct, ut), ut += ct.length;
        }
        i.addGroup(rt, s.length / 3 - rt, 1);
      }
      function Ft(rt, ut) {
        let U = rt.length;
        for (; --U >= 0; ) {
          const zt = U;
          let ct = U - 1;
          ct < 0 && (ct = rt.length - 1);
          for (let Dt = 0, yt = h + m * 2; Dt < yt; Dt++) {
            const $t = Z * Dt, Rt = Z * (Dt + 1), C = ut + zt + $t, b = ut + ct + $t, V = ut + ct + Rt, et = ut + zt + Rt;
            Kt(C, b, V, et);
          }
        }
      }
      function xt(rt, ut, U) {
        l.push(rt), l.push(ut), l.push(U);
      }
      function qt(rt, ut, U) {
        Zt(rt), Zt(ut), Zt(U);
        const zt = s.length / 3, ct = S.generateTopUV(i, s, zt - 3, zt - 2, zt - 1);
        ce(ct[0]), ce(ct[1]), ce(ct[2]);
      }
      function Kt(rt, ut, U, zt) {
        Zt(rt), Zt(ut), Zt(zt), Zt(ut), Zt(U), Zt(zt);
        const ct = s.length / 3, Dt = S.generateSideWallUV(i, s, ct - 6, ct - 3, ct - 2, ct - 1);
        ce(Dt[0]), ce(Dt[1]), ce(Dt[3]), ce(Dt[1]), ce(Dt[2]), ce(Dt[3]);
      }
      function Zt(rt) {
        s.push(l[rt * 3 + 0]), s.push(l[rt * 3 + 1]), s.push(l[rt * 3 + 2]);
      }
      function ce(rt) {
        r.push(rt.x), r.push(rt.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes, i = this.parameters.options;
    return B1(e, i, t);
  }
  static fromJSON(t, e) {
    const i = [];
    for (let r = 0, a = t.shapes.length; r < a; r++) {
      const o = e[t.shapes[r]];
      i.push(o);
    }
    const s = t.options.extrudePath;
    return s !== void 0 && (t.options.extrudePath = new xo[s.type]().fromJSON(s)), new Oo(i, t.options);
  }
}
const z1 = { generateTopUV: function(n, t, e, i, s) {
  const r = t[e * 3], a = t[e * 3 + 1], o = t[i * 3], l = t[i * 3 + 1], c = t[s * 3], h = t[s * 3 + 1];
  return [new ht(r, a), new ht(o, l), new ht(c, h)];
}, generateSideWallUV: function(n, t, e, i, s, r) {
  const a = t[e * 3], o = t[e * 3 + 1], l = t[e * 3 + 2], c = t[i * 3], h = t[i * 3 + 1], f = t[i * 3 + 2], u = t[s * 3], p = t[s * 3 + 1], g = t[s * 3 + 2], x = t[r * 3], m = t[r * 3 + 1], d = t[r * 3 + 2];
  return Math.abs(o - h) < Math.abs(a - c) ? [new ht(a, 1 - l), new ht(c, 1 - f), new ht(u, 1 - g), new ht(x, 1 - d)] : [new ht(o, 1 - l), new ht(h, 1 - f), new ht(p, 1 - g), new ht(m, 1 - d)];
} };
function B1(n, t, e) {
  if (e.shapes = [], Array.isArray(n)) for (let i = 0, s = n.length; i < s; i++) {
    const r = n[i];
    e.shapes.push(r.uuid);
  }
  else e.shapes.push(n.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
class oh extends Uo {
  constructor(t = 1, e = 0) {
    const i = (1 + Math.sqrt(5)) / 2, s = [-1, i, 0, 1, i, 0, -1, -i, 0, 1, -i, 0, 0, -1, i, 0, 1, i, 0, -1, -i, 0, 1, -i, i, 0, -1, i, 0, 1, -i, 0, -1, -i, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(s, r, t, e), this.type = "IcosahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new oh(t.radius, t.detail);
  }
}
class No extends Uo {
  constructor(t = 1, e = 0) {
    const i = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], s = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2];
    super(i, s, t, e), this.type = "OctahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new No(t.radius, t.detail);
  }
}
class Ii extends Re {
  constructor(t = 0.5, e = 1, i = 32, s = 1, r = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: t, outerRadius: e, thetaSegments: i, phiSegments: s, thetaStart: r, thetaLength: a }, i = Math.max(3, i), s = Math.max(1, s);
    const o = [], l = [], c = [], h = [];
    let f = t;
    const u = (e - t) / s, p = new P(), g = new ht();
    for (let x = 0; x <= s; x++) {
      for (let m = 0; m <= i; m++) {
        const d = r + m / i * a;
        p.x = f * Math.cos(d), p.y = f * Math.sin(d), l.push(p.x, p.y, p.z), c.push(0, 0, 1), g.x = (p.x / e + 1) / 2, g.y = (p.y / e + 1) / 2, h.push(g.x, g.y);
      }
      f += u;
    }
    for (let x = 0; x < s; x++) {
      const m = x * (i + 1);
      for (let d = 0; d < i; d++) {
        const S = d + m, M = S, y = S + i + 1, I = S + i + 2, A = S + 1;
        o.push(M, y, A), o.push(y, I, A);
      }
    }
    this.setIndex(o), this.setAttribute("position", new fe(l, 3)), this.setAttribute("normal", new fe(c, 3)), this.setAttribute("uv", new fe(h, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ii(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
  }
}
class lh extends Re {
  constructor(t = new Zr([new ht(0, 0.5), new ht(-0.5, -0.5), new ht(0.5, -0.5)]), e = 12) {
    super(), this.type = "ShapeGeometry", this.parameters = { shapes: t, curveSegments: e };
    const i = [], s = [], r = [], a = [];
    let o = 0, l = 0;
    if (Array.isArray(t) === false) c(t);
    else for (let h = 0; h < t.length; h++) c(t[h]), this.addGroup(o, l, h), o += l, l = 0;
    this.setIndex(i), this.setAttribute("position", new fe(s, 3)), this.setAttribute("normal", new fe(r, 3)), this.setAttribute("uv", new fe(a, 2));
    function c(h) {
      const f = s.length / 3, u = h.extractPoints(e);
      let p = u.shape;
      const g = u.holes;
      qi.isClockWise(p) === false && (p = p.reverse());
      for (let m = 0, d = g.length; m < d; m++) {
        const S = g[m];
        qi.isClockWise(S) === true && (g[m] = S.reverse());
      }
      const x = qi.triangulateShape(p, g);
      for (let m = 0, d = g.length; m < d; m++) {
        const S = g[m];
        p = p.concat(S);
      }
      for (let m = 0, d = p.length; m < d; m++) {
        const S = p[m];
        s.push(S.x, S.y, 0), r.push(0, 0, 1), a.push(S.x, S.y);
      }
      for (let m = 0, d = x.length; m < d; m++) {
        const S = x[m], M = S[0] + f, y = S[1] + f, I = S[2] + f;
        i.push(M, y, I), l += 3;
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes;
    return k1(e, t);
  }
  static fromJSON(t, e) {
    const i = [];
    for (let s = 0, r = t.shapes.length; s < r; s++) {
      const a = e[t.shapes[s]];
      i.push(a);
    }
    return new lh(i, t.curveSegments);
  }
}
function k1(n, t) {
  if (t.shapes = [], Array.isArray(n)) for (let e = 0, i = n.length; e < i; e++) {
    const s = n[e];
    t.shapes.push(s.uuid);
  }
  else t.shapes.push(n.uuid);
  return t;
}
class Un extends Re {
  constructor(t = 1, e = 32, i = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: i, phiStart: s, phiLength: r, thetaStart: a, thetaLength: o }, e = Math.max(3, Math.floor(e)), i = Math.max(2, Math.floor(i));
    const l = Math.min(a + o, Math.PI);
    let c = 0;
    const h = [], f = new P(), u = new P(), p = [], g = [], x = [], m = [];
    for (let d = 0; d <= i; d++) {
      const S = [], M = d / i;
      let y = 0;
      d === 0 && a === 0 ? y = 0.5 / e : d === i && l === Math.PI && (y = -0.5 / e);
      for (let I = 0; I <= e; I++) {
        const A = I / e;
        f.x = -t * Math.cos(s + A * r) * Math.sin(a + M * o), f.y = t * Math.cos(a + M * o), f.z = t * Math.sin(s + A * r) * Math.sin(a + M * o), g.push(f.x, f.y, f.z), u.copy(f).normalize(), x.push(u.x, u.y, u.z), m.push(A + y, 1 - M), S.push(c++);
      }
      h.push(S);
    }
    for (let d = 0; d < i; d++) for (let S = 0; S < e; S++) {
      const M = h[d][S + 1], y = h[d][S], I = h[d + 1][S], A = h[d + 1][S + 1];
      (d !== 0 || a > 0) && p.push(M, y, A), (d !== i - 1 || l < Math.PI) && p.push(y, I, A);
    }
    this.setIndex(p), this.setAttribute("position", new fe(g, 3)), this.setAttribute("normal", new fe(x, 3)), this.setAttribute("uv", new fe(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Un(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class aa extends Re {
  constructor(t = 1, e = 0.4, i = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: t, tube: e, radialSegments: i, tubularSegments: s, arc: r }, i = Math.floor(i), s = Math.floor(s);
    const a = [], o = [], l = [], c = [], h = new P(), f = new P(), u = new P();
    for (let p = 0; p <= i; p++) for (let g = 0; g <= s; g++) {
      const x = g / s * r, m = p / i * Math.PI * 2;
      f.x = (t + e * Math.cos(m)) * Math.cos(x), f.y = (t + e * Math.cos(m)) * Math.sin(x), f.z = e * Math.sin(m), o.push(f.x, f.y, f.z), h.x = t * Math.cos(x), h.y = t * Math.sin(x), u.subVectors(f, h).normalize(), l.push(u.x, u.y, u.z), c.push(g / s), c.push(p / i);
    }
    for (let p = 1; p <= i; p++) for (let g = 1; g <= s; g++) {
      const x = (s + 1) * p + g - 1, m = (s + 1) * (p - 1) + g - 1, d = (s + 1) * (p - 1) + g, S = (s + 1) * p + g;
      a.push(x, m, S), a.push(m, d, S);
    }
    this.setIndex(a), this.setAttribute("position", new fe(o, 3)), this.setAttribute("normal", new fe(l, 3)), this.setAttribute("uv", new fe(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new aa(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class si extends Re {
  constructor(t = new Lo(new P(-1, -1, 0), new P(-1, 1, 0), new P(1, 1, 0)), e = 64, i = 1, s = 8, r = false) {
    super(), this.type = "TubeGeometry", this.parameters = { path: t, tubularSegments: e, radius: i, radialSegments: s, closed: r };
    const a = t.computeFrenetFrames(e, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    const o = new P(), l = new P(), c = new ht();
    let h = new P();
    const f = [], u = [], p = [], g = [];
    x(), this.setIndex(g), this.setAttribute("position", new fe(f, 3)), this.setAttribute("normal", new fe(u, 3)), this.setAttribute("uv", new fe(p, 2));
    function x() {
      for (let M = 0; M < e; M++) m(M);
      m(r === false ? e : 0), S(), d();
    }
    function m(M) {
      h = t.getPointAt(M / e, h);
      const y = a.normals[M], I = a.binormals[M];
      for (let A = 0; A <= s; A++) {
        const R = A / s * Math.PI * 2, L = Math.sin(R), E = -Math.cos(R);
        l.x = E * y.x + L * I.x, l.y = E * y.y + L * I.y, l.z = E * y.z + L * I.z, l.normalize(), u.push(l.x, l.y, l.z), o.x = h.x + i * l.x, o.y = h.y + i * l.y, o.z = h.z + i * l.z, f.push(o.x, o.y, o.z);
      }
    }
    function d() {
      for (let M = 1; M <= e; M++) for (let y = 1; y <= s; y++) {
        const I = (s + 1) * (M - 1) + (y - 1), A = (s + 1) * M + (y - 1), R = (s + 1) * M + y, L = (s + 1) * (M - 1) + y;
        g.push(I, A, L), g.push(A, R, L);
      }
    }
    function S() {
      for (let M = 0; M <= e; M++) for (let y = 0; y <= s; y++) c.x = M / e, c.y = y / s, p.push(c.x, c.y);
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.path = this.parameters.path.toJSON(), t;
  }
  static fromJSON(t) {
    return new si(new xo[t.path.type]().fromJSON(t.path), t.tubularSegments, t.radius, t.radialSegments, t.closed);
  }
}
class en extends ji {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = true, this.defines = { STANDARD: "" }, this.color = new Lt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Lt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Pu, this.normalScale = new ht(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new _n(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
const Yf = { enabled: false, files: {}, add: function(n, t) {
  this.enabled !== false && (this.files[n] = t);
}, get: function(n) {
  if (this.enabled !== false) return this.files[n];
}, remove: function(n) {
  delete this.files[n];
}, clear: function() {
  this.files = {};
} };
class G1 {
  constructor(t, e, i) {
    const s = this;
    let r = false, a = 0, o = 0, l;
    const c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = i, this.itemStart = function(h) {
      o++, r === false && s.onStart !== void 0 && s.onStart(h, a, o), r = true;
    }, this.itemEnd = function(h) {
      a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
    }, this.resolveURL = function(h) {
      return l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, f) {
      return c.push(h, f), this;
    }, this.removeHandler = function(h) {
      const f = c.indexOf(h);
      return f !== -1 && c.splice(f, 2), this;
    }, this.getHandler = function(h) {
      for (let f = 0, u = c.length; f < u; f += 2) {
        const p = c[f], g = c[f + 1];
        if (p.global && (p.lastIndex = 0), p.test(h)) return g;
      }
      return null;
    };
  }
}
const V1 = new G1();
class ch {
  constructor(t) {
    this.manager = t !== void 0 ? t : V1, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    const i = this;
    return new Promise(function(s, r) {
      i.load(t, s, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
}
ch.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class H1 extends ch {
  constructor(t) {
    super(t);
  }
  load(t, e, i, s) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, a = Yf.get(t);
    if (a !== void 0) return r.manager.itemStart(t), setTimeout(function() {
      e && e(a), r.manager.itemEnd(t);
    }, 0), a;
    const o = qr("img");
    function l() {
      h(), Yf.add(t, this), e && e(this), r.manager.itemEnd(t);
    }
    function c(f) {
      h(), s && s(f), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function h() {
      o.removeEventListener("load", l, false), o.removeEventListener("error", c, false);
    }
    return o.addEventListener("load", l, false), o.addEventListener("error", c, false), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), r.manager.itemStart(t), o.src = t, o;
  }
}
class W1 extends ch {
  constructor(t) {
    super(t);
  }
  load(t, e, i, s) {
    const r = new an(), a = new H1(this.manager);
    return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
      r.image = o, r.needsUpdate = true, e !== void 0 && e(r);
    }, i, s), r;
  }
}
class hh extends je {
  constructor(t, e = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Lt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}
class X1 extends hh {
  constructor(t, e, i) {
    super(t, i), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(je.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Lt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const wl = new le(), $f = new P(), jf = new P();
class id {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ht(512, 512), this.map = null, this.mapPass = null, this.matrix = new le(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new th(), this._frameExtents = new ht(1, 1), this._viewportCount = 1, this._viewports = [new Ae(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, i = this.matrix;
    $f.setFromMatrixPosition(t.matrixWorld), e.position.copy($f), jf.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(jf), e.updateMatrixWorld(), wl.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(wl), i.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), i.multiply(wl);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(false).object, delete t.camera.matrix, t;
  }
}
const Zf = new le(), Ar = new P(), El = new P();
class q1 extends id {
  constructor() {
    super(new In(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new ht(4, 2), this._viewportCount = 6, this._viewports = [new Ae(2, 1, 1, 1), new Ae(0, 1, 1, 1), new Ae(3, 1, 1, 1), new Ae(1, 1, 1, 1), new Ae(3, 0, 1, 1), new Ae(1, 0, 1, 1)], this._cubeDirections = [new P(1, 0, 0), new P(-1, 0, 0), new P(0, 0, 1), new P(0, 0, -1), new P(0, 1, 0), new P(0, -1, 0)], this._cubeUps = [new P(0, 1, 0), new P(0, 1, 0), new P(0, 1, 0), new P(0, 1, 0), new P(0, 0, 1), new P(0, 0, -1)];
  }
  updateMatrices(t, e = 0) {
    const i = this.camera, s = this.matrix, r = t.distance || i.far;
    r !== i.far && (i.far = r, i.updateProjectionMatrix()), Ar.setFromMatrixPosition(t.matrixWorld), i.position.copy(Ar), El.copy(i.position), El.add(this._cubeDirections[e]), i.up.copy(this._cubeUps[e]), i.lookAt(El), i.updateMatrixWorld(), s.makeTranslation(-Ar.x, -Ar.y, -Ar.z), Zf.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Zf);
  }
}
class ar extends hh {
  constructor(t, e, i = 0, s = 2) {
    super(t, e), this.isPointLight = true, this.type = "PointLight", this.distance = i, this.decay = s, this.shadow = new q1();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}
class Y1 extends id {
  constructor() {
    super(new Vu(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}
class fh extends hh {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(je.DEFAULT_UP), this.updateMatrix(), this.target = new je(), this.shadow = new Y1();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class $1 {
  constructor(t = true) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false;
  }
  start() {
    this.startTime = Jf(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = true;
  }
  stop() {
    this.getElapsedTime(), this.running = false, this.autoStart = false;
  }
  getElapsedTime() {
    return this.getDelta(), this.elapsedTime;
  }
  getDelta() {
    let t = 0;
    if (this.autoStart && !this.running) return this.start(), 0;
    if (this.running) {
      const e = Jf();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function Jf() {
  return performance.now();
}
const Kf = new le();
class j1 {
  constructor(t, e, i = 0, s = 1 / 0) {
    this.ray = new Po(t, e), this.near = i, this.far = s, this.camera = null, this.layers = new Qc(), this.params = { Mesh: {}, Line: { threshold: 1 }, LOD: {}, Points: { threshold: 1 }, Sprite: {} };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  setFromXRController(t) {
    return Kf.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Kf), this;
  }
  intersectObject(t, e = true, i = []) {
    return Ac(t, this, i, e), i.sort(Qf), i;
  }
  intersectObjects(t, e = true, i = []) {
    for (let s = 0, r = t.length; s < r; s++) Ac(t[s], this, i, e);
    return i.sort(Qf), i;
  }
}
function Qf(n, t) {
  return n.distance - t.distance;
}
function Ac(n, t, e, i) {
  let s = true;
  if (n.layers.test(t.layers) && n.raycast(t, e) === false && (s = false), s === true && i === true) {
    const r = n.children;
    for (let a = 0, o = r.length; a < o; a++) Ac(r[a], t, e, true);
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: Wc } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Wc);
const hs = (n, t, e) => {
  const i = document.createElement("canvas");
  i.width = n, i.height = t, e(i.getContext("2d"), n, t);
  const s = new on(i);
  return s.colorSpace = Ie, s;
}, Ce = /* @__PURE__ */ (() => {
  let n = 7;
  return () => (n = n * 16807 % 2147483647) / 2147483647;
})();
function Cr(n, t, e, i, s, r) {
  n.strokeStyle = i;
  for (let a = 0; a < s; a++) {
    let o = Ce() * t, l = Ce() * e, c = Ce() * 6.3;
    n.lineWidth = r * (0.4 + Ce()), n.beginPath(), n.moveTo(o, l);
    for (let h = 0; h < 40; h++) c += (Ce() - 0.5) * 0.9, o += Math.cos(c) * 12, l += Math.sin(c) * 12, n.lineTo(o, l), Ce() < 0.05 && (n.lineWidth *= 0.7);
    n.stroke();
  }
}
function sd(n, t, e, i, s = 22) {
  const r = "\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C";
  n.fillStyle = e, n.font = `bold ${s}px serif`, n.textAlign = "center", n.textBaseline = "middle";
  for (let a = 0; a < i; a++) n.save(), n.rotate(a / i * 6.283), n.fillText(r[a % r.length], 0, -t), n.restore();
}
function Tl(n, t, e, i) {
  const s = new Re(), r = new Float32Array(t * 3);
  for (let l = 0; l < t; l++) r[l * 3] = (Ce() - 0.5) * e, r[l * 3 + 1] = Ce() * 4, r[l * 3 + 2] = (Ce() - 0.5) * e * 0.8;
  s.setAttribute("position", new qe(r, 3));
  const a = hs(64, 64, (l, c) => {
    const h = l.createRadialGradient(32, 32, 0, 32, 32, 30);
    h.addColorStop(0, "rgba(255,255,255,1)"), h.addColorStop(0.3, "rgba(255,255,255,.5)"), h.addColorStop(1, "rgba(255,255,255,0)"), l.fillStyle = h, l.fillRect(0, 0, c, c);
  }), o = new $r(s, new Yr({ map: a, color: i, size: 0.12, transparent: true, opacity: 0.8, blending: kt, depthWrite: false }));
  return n.add(o), (l) => {
    for (let c = 0; c < t; c++) r[c * 3 + 1] += l * (0.25 + c % 5 * 0.08), r[c * 3] += Math.sin(r[c * 3 + 1] * 2 + c) * l * 0.05, r[c * 3 + 1] > 4 && (r[c * 3 + 1] = 0);
    s.attributes.position.needsUpdate = true;
  };
}
function Al(n, t, e, i) {
  const s = hs(256, 256, (a, o, l) => {
    for (let c = 0; c < 40; c++) {
      const h = Ce() * o, f = Ce() * l, u = 30 + Ce() * 60, p = a.createRadialGradient(h, f, 0, h, f, u);
      p.addColorStop(0, "rgba(255,255,255,.25)"), p.addColorStop(1, "rgba(255,255,255,0)"), a.fillStyle = p, a.fillRect(0, 0, o, l);
    }
  });
  s.wrapS = s.wrapT = Ri;
  const r = new tt(new Qt(26, 20), new Gt({ map: s, color: t, transparent: true, opacity: i, depthWrite: false }));
  return r.rotation.x = -Math.PI / 2, r.position.y = e, r.renderOrder = 8, n.add(r), (a) => {
    s.offset.set(a * 0.01, a * 6e-3);
  };
}
function Cl(n, t, e, i, s, r, a = 0.015, o = 20) {
  const l = hs(256, 256, (h) => {
    h.translate(128, 128), h.strokeStyle = "#fff", h.shadowColor = "#fff", h.shadowBlur = 8, h.lineWidth = 3, h.beginPath(), h.arc(0, 0, 120, 0, 7), h.stroke(), h.lineWidth = 1.5, h.beginPath(), h.arc(0, 0, 96, 0, 7), h.stroke(), sd(h, 108, "#fff", o, 16);
  }), c = new tt(new Qt(i * 2, i * 2), new Gt({ map: l, color: s, transparent: true, opacity: r, blending: kt, depthWrite: false }));
  return c.rotation.x = -Math.PI / 2, c.position.set(t, a, e), c.renderOrder = 3, n.add(c), c;
}
function Z1(n, t, e) {
  const i = [], s = [];
  for (const r of ["me", "opp"]) for (let a = 0; a < 5; a++) s.push(e(r, a));
  if (t.fog = new ra(n === 2 ? 395796 : 525578, 0.035), n === 1) {
    t.background = new Lt(459783);
    const r = hs(1024, 1024, (u, p, g) => {
      u.fillStyle = "#211a18", u.fillRect(0, 0, p, g);
      for (let x = 0; x < 3e3; x++) u.fillStyle = `rgba(${60 + Ce() * 40},${50 + Ce() * 30},${45 + Ce() * 25},${Ce() * 0.25})`, u.fillRect(Ce() * p, Ce() * g, 2 + Ce() * 8, 2 + Ce() * 8);
      Cr(u, p, g, "rgba(0,0,0,.6)", 40, 3), Cr(u, p, g, "rgba(255,80,30,.35)", 10, 2), u.translate(p / 2, g / 2), u.strokeStyle = "rgba(160,40,30,.55)", u.lineWidth = 4, u.beginPath(), u.ellipse(0, 0, 470, 400, 0, 0, 7), u.stroke(), sd(u, 440, "rgba(200,70,40,.55)", 36, 26);
    }), a = new Zr();
    for (let u = 0; u <= 11; u++) {
      const p = u / 11 * 6.283, g = 1 + (u % 2 ? -0.04 : 0.03), x = Math.cos(p) * 6.2 * g, m = Math.sin(p) * 5 * g;
      u ? a.lineTo(x, m) : a.moveTo(x, m);
    }
    const o = new tt(new Oo(a, { depth: 0.5, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.1, bevelSegments: 2 }), new en({ map: r, roughness: 0.85, metalness: 0.15 }));
    r.repeat.set(1 / 12.4, 1 / 10), r.offset.set(0.5, 0.5), o.rotation.x = -Math.PI / 2, o.position.y = -0.5, t.add(o);
    const l = new en({ color: 14207144, roughness: 0.7 }), c = new en({ color: 2762276, roughness: 0.4, metalness: 0.9 });
    for (let u = 0; u < 14; u++) {
      const p = u / 14 * 6.283 + 0.1, g = new tt(new aa(1.1, 0.07, 6, 14, 2.2), l);
      g.position.set(Math.cos(p) * 6.6, -0.1, Math.sin(p) * 5.4), g.rotation.y = -p, g.rotation.z = 0.3, t.add(g);
      const x = new tt(new An(0.08, 0.9, 5), c);
      x.position.set(Math.cos(p + 0.22) * 6.1, 0.35, Math.sin(p + 0.22) * 4.9), t.add(x);
    }
    for (const u of s) {
      const p = new tt(new Ii(0.52, 0.7, 24), new Gt({ color: 16732192, transparent: true, opacity: 0.55, blending: kt, depthWrite: false }));
      p.rotation.x = -Math.PI / 2, p.scale.set(1, 1.35, 1), p.position.set(u.x, 0.011, u.z), t.add(p);
      const g = new tt(new us(0.62, 24), new Gt({ color: 328195, transparent: true, opacity: 0.55, depthWrite: false }));
      g.rotation.x = -Math.PI / 2, g.scale.set(1, 1.35, 1), g.position.set(u.x, 8e-3, u.z), t.add(g), i.push((x) => p.material.opacity = 0.4 + 0.2 * Math.sin(x * 2 + u.x));
    }
    for (const [u, p] of [[-5.6, 3.2], [5.6, 3.2], [-5.6, -3.2], [5.6, -3.2], [0, 4.6], [0, -4.6]]) {
      const g = new tt(new sn(0.09, 0.11, 0.5, 8), l);
      g.position.set(u, 0.25, p), t.add(g);
      const x = new tt(new Un(0.07, 8, 8), new Gt({ color: 16752704 }));
      x.position.set(u, 0.58, p), t.add(x);
      const m = new ar(16740400, 2.2, 5, 1.6);
      m.position.set(u, 0.8, p), t.add(m), i.push((d) => {
        m.intensity = 1.8 + Math.sin(d * 13 + u) * 0.3 + Math.sin(d * 7.3 + p) * 0.3, x.scale.y = 1.2 + Math.sin(d * 11 + u) * 0.3;
      });
    }
    const h = Tl(t, 160, 14, 16738858), f = Al(t, 6955056, 0.25, 0.35);
    i.push((u, p) => {
      h(p), f(u);
    });
  }
  if (n === 2) {
    t.background = new Lt(198157);
    const r = new Qt(40, 30, 120, 90), a = new tt(r, new en({ color: 661030, roughness: 0.15, metalness: 0.9 }));
    a.rotation.x = -Math.PI / 2, a.position.y = -0.35, t.add(a);
    const o = r.attributes.position, l = o.array.slice();
    i.push((m) => {
      for (let d = 0; d < o.count; d++) {
        const S = l[d * 3], M = l[d * 3 + 1];
        o.array[d * 3 + 2] = Math.sin(S * 0.6 + m * 0.8) * 0.06 + Math.cos(M * 0.7 + m * 0.6) * 0.05;
      }
      o.needsUpdate = true, r.computeVertexNormals();
    });
    const c = new en({ color: 1843760, roughness: 0.8, metalness: 0.2 });
    for (const m of s) {
      const d = new tt(new sn(0.85, 0.55, 0.4, 9), c);
      d.position.set(m.x, -0.21, m.z), d.scale.z = 1.25, t.add(d);
      const S = Cl(t, m.x, m.z, 0.95, m.z > 0 ? 8376575 : 11563263, 0.55, 6e-3);
      i.push((M) => {
        S.rotation.z += 3e-3, d.position.y = -0.21 + Math.sin(M * 1.2 + m.x) * 0.01;
      });
    }
    const h = Cl(t, 0, 0, 3.2, 6267135, 0.35, -0.2, 36), f = Cl(t, 0, 0, 5.2, 9068799, 0.22, -0.25, 48);
    i.push(() => {
      h.rotation.z -= 15e-4, f.rotation.z += 1e-3;
    });
    const u = new tt(new us(2.2, 48), new Gt({ color: 13623551, fog: false }));
    u.position.set(-6, 7, -16), t.add(u);
    const p = new fh(10139903, 1.2);
    p.position.set(-6, 8, -10), t.add(p);
    const g = Tl(t, 120, 14, 9425151), x = Al(t, 10137824, 0.15, 0.3);
    i.push((m, d) => {
      g(d), x(m);
    });
  }
  if (n === 3) {
    t.background = new Lt(656389);
    const r = hs(1024, 1024, (d, S, M) => {
      const y = d.createRadialGradient(S / 2, M / 2, 50, S / 2, M / 2, 620);
      y.addColorStop(0, "#3a1a1c"), y.addColorStop(1, "#120808"), d.fillStyle = y, d.fillRect(0, 0, S, M);
      for (let I = 0; I < 2500; I++) d.fillStyle = `rgba(${90 + Ce() * 60},${30 + Ce() * 20},${30 + Ce() * 20},${Ce() * 0.15})`, d.beginPath(), d.arc(Ce() * S, Ce() * M, 2 + Ce() * 10, 0, 7), d.fill();
      Cr(d, S, M, "rgba(20,0,0,.7)", 50, 4);
    }), a = hs(1024, 1024, (d, S, M) => {
      d.fillStyle = "#000", d.fillRect(0, 0, S, M), d.shadowColor = "#f30", d.shadowBlur = 6, Cr(d, S, M, "rgba(255,60,30,.9)", 26, 2.5);
    }), o = new tt(new us(9, 64), new en({ map: r, emissiveMap: a, emissive: 16724e3, emissiveIntensity: 0.6, roughness: 0.6 }));
    o.rotation.x = -Math.PI / 2, o.scale.y = 0.8, t.add(o), i.push((d) => o.material.emissiveIntensity = 0.35 + 0.35 * Math.max(0, Math.sin(d * 1.6)) ** 3);
    const l = hs(512, 256, (d, S, M) => {
      d.translate(S / 2, M / 2), d.fillStyle = "#d8c8b0", d.beginPath(), d.ellipse(0, 0, 250, 100, 0, 0, 7), d.fill();
      const y = d.createRadialGradient(0, 0, 10, 0, 0, 90);
      y.addColorStop(0, "#000"), y.addColorStop(0.25, "#300"), y.addColorStop(0.6, "#c02010"), y.addColorStop(1, "#ff8040"), d.fillStyle = y, d.beginPath(), d.arc(0, 0, 90, 0, 7), d.fill(), d.fillStyle = "#000", d.beginPath(), d.ellipse(0, 0, 14, 70, 0, 0, 7), d.fill(), d.strokeStyle = "#2a0808", d.lineWidth = 14, d.beginPath(), d.ellipse(0, 0, 250, 100, 0, 0, 7), d.stroke(), Cr(d, 0, 0, "rgba(180,20,20,.5)", 0, 1);
    }), c = new tt(new Qt(3.4, 1.7), new Gt({ map: l, transparent: true, depthWrite: false }));
    c.rotation.x = -Math.PI / 2, c.position.y = 0.01, c.renderOrder = 2, t.add(c);
    const h = new en({ color: 3806744, roughness: 0.7 }), f = new tt(new Un(1, 24, 12, 0, 6.283, 0, 1.2), h), u = f.clone();
    for (const [d, S] of [[f, 1], [u, -1]]) d.scale.set(1.8, 0.25, 0.5), d.position.set(0, -0.05, S * 0.75), t.add(d);
    i.push((d) => {
      const S = 0.62 + 0.12 * Math.sin(d * 0.5);
      f.position.z = S + 0.1, u.position.z = -S - 0.1;
    });
    for (const d of s) {
      const S = new tt(new Ii(0.55, 0.66, 7), new Gt({ color: 16726560, transparent: true, opacity: 0.5, blending: kt, depthWrite: false }));
      S.rotation.x = -Math.PI / 2, S.scale.set(1, 1.35, 1), S.position.set(d.x, 0.012, d.z), t.add(S), i.push((M) => S.material.opacity = 0.3 + 0.3 * Math.max(0, Math.sin(M * 1.6)) ** 2);
    }
    const p = new en({ color: 16734752, emissive: 16726544, emissiveIntensity: 1.2, roughness: 0.3, metalness: 0.2 });
    for (let d = 0; d < 10; d++) {
      const S = d / 10 * 6.283, M = new tt(new No(0.18), p);
      t.add(M), i.push((y) => {
        const I = S + y * 0.15;
        M.position.set(Math.cos(I) * 6.4, 1.2 + Math.sin(y * 1.3 + d) * 0.25, Math.sin(I) * 4.6), M.rotation.y = y * 1.5 + d;
      });
    }
    const g = new ar(16728096, 3, 8);
    g.position.set(0, 1.5, 0), t.add(g);
    const x = Tl(t, 140, 14, 16728096), m = Al(t, 6295576, 0.3, 0.3);
    i.push((d, S) => {
      x(S), m(d);
    });
  }
  return (r, a) => i.forEach((o) => o(r, a));
}
function Ws(n, t = false) {
  const e = n[0].index !== null, i = new Set(Object.keys(n[0].attributes)), s = new Set(Object.keys(n[0].morphAttributes)), r = {}, a = {}, o = n[0].morphTargetsRelative, l = new Re();
  let c = 0;
  for (let h = 0; h < n.length; ++h) {
    const f = n[h];
    let u = 0;
    if (e !== (f.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const p in f.attributes) {
      if (!i.has(p)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + '. All geometries must have compatible attributes; make sure "' + p + '" attribute exists among all geometries, or in none of them.'), null;
      r[p] === void 0 && (r[p] = []), r[p].push(f.attributes[p]), u++;
    }
    if (u !== i.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". Make sure all geometries have the same number of attributes."), null;
    if (o !== f.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const p in f.morphAttributes) {
      if (!s.has(p)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ".  .morphAttributes must be consistent throughout all geometries."), null;
      a[p] === void 0 && (a[p] = []), a[p].push(f.morphAttributes[p]);
    }
    if (t) {
      let p;
      if (e) p = f.index.count;
      else if (f.attributes.position !== void 0) p = f.attributes.position.count;
      else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(c, p, h), c += p;
    }
  }
  if (e) {
    let h = 0;
    const f = [];
    for (let u = 0; u < n.length; ++u) {
      const p = n[u].index;
      for (let g = 0; g < p.count; ++g) f.push(p.getX(g) + h);
      h += n[u].attributes.position.count;
    }
    l.setIndex(f);
  }
  for (const h in r) {
    const f = tu(r[h]);
    if (!f) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " attribute."), null;
    l.setAttribute(h, f);
  }
  for (const h in a) {
    const f = a[h][0].length;
    if (f === 0) break;
    l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[h] = [];
    for (let u = 0; u < f; ++u) {
      const p = [];
      for (let x = 0; x < a[h].length; ++x) p.push(a[h][x][u]);
      const g = tu(p);
      if (!g) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " morphAttribute."), null;
      l.morphAttributes[h].push(g);
    }
  }
  return l;
}
function tu(n) {
  let t, e, i, s = -1, r = 0;
  for (let c = 0; c < n.length; ++c) {
    const h = n[c];
    if (t === void 0 && (t = h.array.constructor), t !== h.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (e === void 0 && (e = h.itemSize), e !== h.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (i === void 0 && (i = h.normalized), i !== h.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (s === -1 && (s = h.gpuType), s !== h.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    r += h.count * e;
  }
  const a = new t(r), o = new qe(a, e, i);
  let l = 0;
  for (let c = 0; c < n.length; ++c) {
    const h = n[c];
    if (h.isInterleavedBufferAttribute) {
      const f = l / e;
      for (let u = 0, p = h.count; u < p; u++) for (let g = 0; g < e; g++) {
        const x = h.getComponent(u, g);
        o.setComponent(u + f, g, x);
      }
    } else a.set(h.array, l);
    l += h.count * e;
  }
  return s !== void 0 && (o.gpuType = s), o;
}
let Cc = 11;
const ye = () => (Cc = Cc * 16807 % 2147483647) / 2147483647, se = (n, t) => n + (t - n) * ye(), ri = (n, t, e, i = true) => {
  const s = document.createElement("canvas");
  s.width = n, s.height = t, e(s.getContext("2d"), n, t);
  const r = new on(s);
  return i && (r.colorSpace = Ie), r.anisotropy = 4, r;
}, Rc = "#d8ccb0";
function ds(n, t, e, i, s, r, a) {
  for (let o = 0; o < i; o++) n.fillStyle = s(), n.globalAlpha = ye() * r, n.beginPath(), n.arc(ye() * t, ye() * e, 1 + ye() * a, 0, 7), n.fill();
  n.globalAlpha = 1;
}
function yo(n, t, e, i, s, r, a) {
  n.strokeStyle = s, n.shadowColor = a || "transparent", n.shadowBlur = a ? 8 : 0;
  for (let o = 0; o < i; o++) {
    let l = ye() * t, c = ye() * e, h = ye() * 6.3;
    n.lineWidth = r * (0.5 + ye()), n.beginPath(), n.moveTo(l, c);
    for (let f = 0; f < 14; f++) h += (ye() - 0.5) * 1.1, l += Math.cos(h) * se(8, 22), c += Math.sin(h) * se(8, 22), n.lineTo(l, c);
    n.stroke();
  }
  n.shadowBlur = 0;
}
const J1 = () => {
  const n = ri(1024, 1024, (t, e, i) => {
    paving(t,e), ds(t, e, i, 5e3, () => `rgb(${40 + ye() * 40},${30 + ye() * 25},${26 + ye() * 20})`, 0.16, 5), ds(t, e, i, 900, () => "#050303", 0.23, 8), ds(t, e, i, 160, () => Rc, 0.5, 2.5), yo(t, e, i, 22, "#050202", 3), yo(t, e, i, 9, "rgba(255,60,30,.55)", 1.6, "#f33");
  });
  return n.wrapS = n.wrapT = Ri, n.repeat.set(1/9.6, 1/9.6), n;
}, eu = (n = 1) => {
  const t = ri(256, 256, (e, i, s) => {
    e.fillStyle = `rgb(${52 * n},${48 * n},${50 * n})`, e.fillRect(0, 0, i, s), ds(e, i, s, 1800, () => `rgb(${70 * n + ye() * 40},${66 * n + ye() * 36},${68 * n + ye() * 36})`, 0.3, 4), ds(e, i, s, 140, () => "#26402c", 0.35, 6), yo(e, i, s, 7, "#0a090c", 1.6);
  });
  return t.wrapS = t.wrapT = Ri, t;
}, Za = (n, t = "rgba(0,0,0,0)") => ri(128, 128, (e) => {
  const i = e.createRadialGradient(64, 64, 0, 64, 64, 64);
  i.addColorStop(0, n), i.addColorStop(1, t), e.fillStyle = i, e.fillRect(0, 0, 128, 128);
}), K1 = () => ri(256, 330, (n, t, e) => {
  n.fillStyle = "#222126", n.fillRect(0, 0, t, e), ds(n, t, e, 1500, () => `rgb(${60 + ye() * 40},${56 + ye() * 36},${62 + ye() * 36})`, 0.25, 3), yo(n, t, e, 4, "#07060a", 1.5), n.strokeStyle = "rgba(216,204,176,.75)", n.lineWidth = 4, n.strokeRect(12, 12, t - 24, e - 24), n.lineWidth = 2, n.strokeRect(22, 22, t - 44, e - 44);
  for (const [i, s, r, a] of [[22, 22, 1, 1], [t - 22, 22, -1, 1], [22, e - 22, 1, -1], [t - 22, e - 22, -1, -1]]) n.beginPath(), n.moveTo(i, s + a * 46), n.quadraticCurveTo(i, s, i + r * 46, s), n.stroke(), n.beginPath(), n.arc(i + r * 20, s + a * 20, 6, 0, 7), n.stroke();
  n.save(), n.translate(t / 2, e / 2), n.strokeStyle = "rgba(176,24,40,.8)", n.shadowColor = "#f33", n.shadowBlur = 8, n.lineWidth = 4, n.beginPath(), n.moveTo(-62, 0), n.quadraticCurveTo(0, -48, 62, 0), n.quadraticCurveTo(0, 48, -62, 0), n.stroke(), n.beginPath(), n.arc(0, 0, 20, 0, 7), n.stroke(), n.fillStyle = "#b01828", n.beginPath(), n.arc(0, 0, 8, 0, 7), n.fill(), n.lineWidth = 2, n.beginPath();
  for (let i = 0; i < 12; i += 0.2) n.lineTo(Math.cos(i) * (60 + i * 2.2), Math.sin(i) * (60 + i * 2.2) * 0 + 0);
  n.stroke(), n.restore(), n.fillStyle = "rgba(216,204,176,.6)", n.font = "20px serif", n.textAlign = "center";
  for (let i = 0; i < 7; i++) n.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7"[i], 34 + i * ((t - 68) / 6), e - 38), n.fillText("\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16C7"[i], 34 + i * ((t - 68) / 6), 50);
}), nu = () => ri(512, 512, (n, t, e) => {
  n.fillStyle = "#17090c", n.fillRect(0, 0, t, e), ds(n, t, e, 2500, () => `rgb(${60 + ye() * 40},${28 + ye() * 20},${30 + ye() * 20})`, 0.25, 4), n.save(), n.translate(256, 256), n.strokeStyle = Rc, n.lineWidth = 6;
  for (const s of [236, 212, 160]) n.beginPath(), n.arc(0, 0, s, 0, 7), n.stroke(), n.lineWidth = 3;
  n.font = "bold 22px serif", n.fillStyle = Rc, n.textAlign = "center";
  for (let s = 0; s < 28; s++) n.save(), n.rotate(s / 28 * 6.283), n.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C"[s % 24], 0, -186), n.restore();
  n.fillStyle = "#220608", n.beginPath(), n.moveTo(-150, 0), n.quadraticCurveTo(0, -150, 150, 0), n.quadraticCurveTo(0, 150, -150, 0), n.fill(), n.lineWidth = 8, n.strokeStyle = "#c8bca0", n.stroke();
  const i = n.createRadialGradient(0, 0, 10, 0, 0, 92);
  i.addColorStop(0, "#ff9a60"), i.addColorStop(0.45, "#e02a1c"), i.addColorStop(1, "#5a0510"), n.fillStyle = i, n.beginPath(), n.arc(0, 0, 92, 0, 7), n.fill(), n.strokeStyle = "#ff6a40", n.lineWidth = 2;
  for (let s = 0; s < 36; s++) {
    const r = s / 36 * 6.283;
    n.beginPath(), n.moveTo(Math.cos(r) * 30, Math.sin(r) * 30), n.lineTo(Math.cos(r) * 90, Math.sin(r) * 90), n.stroke();
  }
  n.restore();
}), Q1 = () => ri(128, 256, (n) => {
  n.fillStyle = "#000", n.beginPath(), n.moveTo(64, 6), n.quadraticCurveTo(112, 128, 64, 250), n.quadraticCurveTo(16, 128, 64, 6), n.fill();
}), gi = (n) => new en(Object.assign({ roughness: 0.9, metalness: 0.05 }, n)), t_ = (n, t = 0.03) => (n.rotation.y += (ye() - 0.5) * t * 2, n.position.y += (ye() - 0.5) * 0.02, n);
function e_({ scene: n, camera: t, COLS: e, ROW: i, padTex: s, CARD_W: r, CARD_H: a }) {
  const o = [], l = new Ei();
  n.add(l);
  const c = (O) => (l.add(O), O);
  n.background = new Lt(459786), n.fog = new ra(656648, 0.034), n.traverse((O) => {
    O.isHemisphereLight && (O.color.set(6056594), O.groundColor.set(2363919), O.intensity = 1.05), O.isDirectionalLight && (O.color.set(11056344), O.intensity = 0.95);
  });
  const h = gi({ map: eu(), color: 13157580 }), f = gi({ map: eu(0.7), color: 11578036 }), u = gi({ color: 1709592, roughness: 0.55, metalness: 0.85 }), p = gi({ color: 13615780, roughness: 0.8 }), g = new Zr();
  g.moveTo(-20, -15), g.lineTo(20, -15), g.lineTo(20, 14), g.lineTo(-20, 14), g.closePath();
  const x = 0.52, m = 0.72, d = [];
  for (const O of ["me", "opp"]) e.forEach((N) => {
    const B = i[O].tana;
    d.push({ x: N, z: B, side: O });
    const X = new _o();
    X.moveTo(N - x, -(B - m)), X.lineTo(N + x, -(B - m)), X.lineTo(N + x, -(B + m)), X.lineTo(N - x, -(B + m)), X.closePath(), g.holes.push(X);
  });
  const S = J1(), M = c(new tt(new lh(g), gi({map:S,roughness:.82,emissiveMap:S,emissive:0x9ec8ff,emissiveIntensity:.42})));
  M.rotation.x = -Math.PI / 2, M.position.y = -2e-3;
  const y = gi({ color: 1904396, side: yn, roughness: 1 }), I = Za("rgba(255,255,255,.55)"), A = ri(128, 160, (O, N, B) => {
    const X = O.createRadialGradient(64, 90, 4, 64, 90, 80);
    X.addColorStop(0, "rgba(255,245,225,.9)"), X.addColorStop(0.25, "rgba(230,210,210,.6)"), X.addColorStop(0.7, "rgba(110,10,8,.12)"), X.addColorStop(1, "rgba(0,0,0,0)"), O.fillStyle = X, O.fillRect(0, 0, N, B);
  });
  d.forEach((O, N) => {
    const B = O.side === "me" ? 0x45dafa : 0xff5436;
    c(new tt(new We(x * 2, 0.55, m * 2), y)).position.set(O.x, -0.275, O.z);
    const ot = c(new tt(new Qt(x * 2, m * 2), new Gt({ map: A, color: B, transparent: true, blending: kt, depthWrite: false })));
    ot.rotation.x = -Math.PI / 2, ot.position.set(O.x, -0.5, O.z);
    const lt = c(new tt(new Qt(1.7, 2.2), new Gt({ map: I, color: B, transparent: true, opacity: 0.15, blending: kt, depthWrite: false })));
    lt.rotation.x = -Math.PI / 2, lt.position.set(O.x, 6e-3, O.z);
    const Et = 0.11, It = 0.15;
    for (const [ne, F, Mt, J] of [[-x - Et / 2, 0, Et, m * 2 + Et * 2], [x + Et / 2, 0, Et, m * 2 + Et * 2], [0, -m - Et / 2, x * 2, Et], [0, m + Et / 2, x * 2, Et]]) {
      const nt = t_(c(new tt(new We(Mt, It, J), h)), 0.035);
      nt.position.x += O.x + ne, nt.position.y += It / 2 - 0.01, nt.position.z += O.z + F;
    }
    o.push((ne) => {
      const F = 0.75 + 0.25 * Math.sin(ne * 2.1 + N * 1.7) + 0.08 * Math.sin(ne * 9 + N);
      ot.material.opacity = F * 0.67, lt.material.opacity = 0.035 + 0.02 * F;
    });
  });
  const R = K1();
  for (const O of ["me", "opp"]) e.forEach((N, B) => {
    const X = i[O].occ, ot = c(new tt(new Qt(0.96, 1.26), new en({ map: R, roughness: 0.8, emissive: 2098184, emissiveMap: R, emissiveIntensity: 0.5 })));
    ot.rotation.x = -Math.PI / 2, ot.position.set(N, 4e-3, X), O === "opp" && (ot.rotation.z = Math.PI);
    for (const [lt, Et, It, ne] of [[-0.455, 0, 0.05, 1.26], [0.455, 0, 0.05, 1.26], [0, -0.605, 0.96, 0.05], [0, 0.605, 0.96, 0.05]]) c(new tt(new We(It, 0.04, ne), f)).position.set(N + lt, 0.02, X + Et);
  });
  const L = [[4.3, i.me.tana, "MAZZO"], [4.3, i.me.occ, "OSSARIO"], [-4.3, i.me.tana, "TERRENO"], [-4.3, i.me.occ, "ABISSALE"], [-4.3, i.opp.tana, "MAZZO"], [-4.3, i.opp.occ, "OSSARIO"], [4.3, i.opp.tana, "TERRENO"], [4.3, i.opp.occ, "ABISSALE"]], E = (() => {
    const O = new Un(0.1, 8, 6);
    O.scale(1, 0.95, 1.05);
    const N = new We(0.11, 0.05, 0.09);
    return N.translate(0, -0.1, 0.04), Ws([O, N]);
  })();
  for (const [O, N, B] of L) {
    const X = c(new tt(new sn(0.62, 0.68, 0.07, 8), f));
    X.position.set(O, 0.03, N), X.rotation.y = 0.39;
    const ot = c(new tt(new Qt(0.8, 1), new Gt({ map: s(B), transparent: true, opacity: 0.95, depthWrite: false })));
    if (ot.rotation.x = -Math.PI / 2, ot.position.set(O, 0.072, N), N < 0 && (ot.rotation.z = Math.PI), B === "OSSARIO") for (let lt = 0; lt < 7; lt++) {
      const Et = lt / 7 * 6.283, It = c(new tt(E, p));
      It.position.set(O + Math.cos(Et) * 0.66, 0.1, N + Math.sin(Et) * 0.66), It.rotation.y = -Et + 1.5;
    }
  }
  const w = ri(512, 512, (O) => {
    O.translate(256, 256), O.strokeStyle = "#fff", O.shadowColor = "#fff", O.shadowBlur = 8, O.lineWidth = 5, O.beginPath(), O.arc(0, 0, 240, 0, 7), O.stroke(), O.lineWidth = 2.5, O.beginPath(), O.arc(0, 0, 214, 0, 7), O.stroke(), O.font = "bold 28px serif", O.fillStyle = "#fff", O.textAlign = "center";
    for (let N = 0; N < 24; N++) O.save(), O.rotate(N / 24 * 6.283), O.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C"[N], 0, -222), O.restore();
    O.lineWidth = 4, O.beginPath(), O.moveTo(-170, 0), O.quadraticCurveTo(0, -110, 170, 0), O.quadraticCurveTo(0, 110, -170, 0), O.stroke(), O.beginPath(), O.arc(0, 0, 44, 0, 7), O.stroke(), O.fillStyle = "#fff", O.beginPath(), O.ellipse(0, 0, 10, 36, 0, 0, 7), O.fill();
  }), D = c(new tt(new Qt(3.4, 3.4), new Gt({ map: w, color: 16722480, transparent: true, opacity: 0.5, blending: kt, depthWrite: false })));
  D.rotation.x = -Math.PI / 2, D.position.y = 0.01, D.scale.y = 1, o.push((O, N, B) => {
    D.rotation.z += N * (0.12 + B * 3), D.material.opacity = 0.12 + 0.06 * Math.sin(O * 1.8) + B * 0.5, D.scale.setScalar(1 + B * 0.35);
  });
  const crest=c(new tt(new Qt(10,10),new Gt({map:ri(1536,1536,altar),transparent:true,depthWrite:false})));
  crest.rotation.x=-Math.PI/2; crest.position.y=.158; crest.renderOrder=2;
  const H = c(new Ei());
  H.position.set(0, 0, -7.2), H.scale.setScalar(0.74);
  for (let O = 0; O < 3; O++) {
    const N = new tt(new We(6.6 - O * 0.5, 0.22, 1.6 - O * 0.35), f);
    N.position.set(0, 0.11 + O * 0.22, 1.9 - O * 0.1 + O * 0.1), H.add(N);
  }
  const W = new tt(new We(5.6, 3.3, 3), h);
  W.position.y = 0.66 + 1.65, H.add(W);
  const $ = new Zr();
  $.moveTo(-3.1, 0), $.lineTo(0, 1.9), $.lineTo(3.1, 0), $.closePath();
  const st = new tt(new Oo($, { depth: 3.4, bevelEnabled: false }), gi({ color: 1710112, roughness: 0.7, metalness: 0.2 }));
  st.position.set(0, 3.96, -1.7), H.add(st);
  for (const O of [-2.7, -1.35, 1.35, 2.7]) {
    const N = new tt(new sn(0.2, 0.26, 3.2, 10), f);
    N.position.set(O, 2.26, 1.7), H.add(N);
    const B = new tt(new We(0.6, 0.18, 0.6), f);
    B.position.set(O, 3.9, 1.7), H.add(B);
  }
  for (const O of [-3, 3]) {
    const N = new tt(new An(0.2, 1.1, 6), u);
    N.position.set(O, 4.3, 1), H.add(N);
  }
  const Z = new en({ map: nu(), emissive: 16722464, emissiveMap: nu(), emissiveIntensity: 1.1, roughness: 0.5 }), ft = new tt(new us(1.2, 48), Z);
  ft.position.set(0, 2.55, 1.53), H.add(ft);
  const K = new tt(new Qt(0.5, 1), new Gt({ map: Q1(), transparent: true }));
  K.position.set(0, 2.55, 1.56), H.add(K);
  const St = new tt(new Qt(1.2, 1), new Gt({ color: 328196 }));
  St.position.set(0, 1.16, 1.52), H.add(St);
  const Ct = new tt(new Qt(1.5, 1.2), new Gt({ map: Za("rgba(255,50,30,.8)"), transparent: true, blending: kt, depthWrite: false }));
  Ct.position.set(0, 0.9, 1.6), H.add(Ct);
  const Ut = new bc(new mo({ map: Za("rgba(255,40,30,.9)"), transparent: true, blending: kt, depthWrite: false, fog: false }));
  Ut.scale.set(7, 7, 1), Ut.position.set(0, 2.55, 1.9), H.add(Ut);
  const Jt = new ar(16722466, 14, 16, 1.7);
  Jt.position.set(0, 3.2, -5.2), n.add(Jt), o.push((O, N, B) => {
    const X = 1 + 0.18 * Math.sin(O * 1.7) + B * 1.2;
    Z.emissiveIntensity = 0.85 * X, Ut.material.opacity = 0.55 + 0.2 * Math.sin(O * 1.7) + B * 0.4, Jt.intensity = 10 * X, K.scale.set(1 + B * 1.6 + 0.08 * Math.sin(O * 1.3), 1 + B * 0.2, 1), Ct.material.opacity = 0.6 + 0.3 * Math.sin(O * 3.1);
  });
  const ue = (O, N, B, X) => {
    const ot = Math.hypot(B - O, X - N), lt = Math.floor(ot / 0.3), Et = Math.atan2(X - N, B - O), It = new Gi(new sn(0.025, 0.03, 1.15, 5), u, lt), ne = new Gi(new An(0.055, 0.2, 4), u, lt), F = new le(), Mt = new Tn(), J = new _n();
    for (let nt = 0; nt < lt; nt++) {
      const bt = (nt + 0.5) / lt, Tt = O + (B - O) * bt, te = N + (X - N) * bt, Le = ye() < 0.18 ? se(-0.35, 0.35) : se(-0.04, 0.04), He = ye() < 0.1 ? 0.55 : 1;
      J.set(0, -Et, Le), Mt.setFromEuler(J), F.compose(new P(Tt, 0.5 * He, te), Mt, new P(1, He, 1)), It.setMatrixAt(nt, F), F.compose(new P(Tt + Math.sin(Le) * -0.57 * He, 1.1 * He, te), Mt, new P(1, 1, 1)), ne.setMatrixAt(nt, F);
    }
    c(It), c(ne);
    for (const nt of [0.25, 0.8]) {
      const bt = c(new tt(new We(ot, 0.04, 0.04), u));
      bt.position.set((O + B) / 2, nt, (N + X) / 2), bt.rotation.y = -Et;
    }
  };
  ue(-7.2, -6.2, -1.4, -6.2), ue(1.4, -6.2, 7.2, -6.2), ue(-7.2, -6.2, -7.2, 5.4), ue(7.2, -6.2, 7.2, 5.4);
  for (const O of [-7.2, 7.2, -1.4, 1.4]) {
    c(new tt(new We(0.28, 1.9, 0.28), f)).position.set(O, 0.95, -6.2);
    const B = c(new tt(new An(0.2, 0.4, 4), f));
    B.position.set(O, 2.1, -6.2), B.rotation.y = 0.78;
  }
  cloister(c,h,o);eclipseCourt(c,o);
  import('../piazza/chiostro.mjs').then(({court})=>court(l,M.material,h,o,t)).catch(err=>console.warn('Chiostro',err));
  const qt = (O) => {
    Cc = O;
    const N = [], B = (X, ot, lt, Et, It) => {
      const ne = new sn(Et * 0.65, Et, lt, 5);
      ne.translate(0, lt / 2, 0);
      const F = new le(), Mt = new Tn().setFromUnitVectors(new P(0, 1, 0), ot);
      if (F.compose(X, Mt, new P(1, 1, 1)), ne.applyMatrix4(F), N.push(ne), It <= 0) return;
      const J = X.clone().addScaledVector(ot, lt), nt = It > 2 ? 2 : 2 + Math.floor(ye() * 2);
      for (let bt = 0; bt < nt; bt++) {
        const Tt = ot.clone().add(new P(se(-0.8, 0.8), se(-0.1, 0.55), se(-0.8, 0.8))).normalize();
        B(J, Tt, lt * se(0.62, 0.8), Et * 0.66, It - 1);
      }
    };
    return B(new P(0, 0, 0), new P(se(-0.1, 0.1), 1, se(-0.1, 0.1)), 1.5, 0.17, 4), Ws(N);
  }, Kt = gi({ color: 1182988, roughness: 1 });
  [[-7.8, -5, 11], [7.9, -4.6, 22], [-8.4, 1.5, 33], [8.5, 2, 44], [-6.8, 5.6, 55], [-3.4, -9.5, 66], [4.5, -9.8, 77], [7.4, 5.8, 88]].forEach(([O, N, B]) => {
    const X = c(new tt(qt(B), Kt));
    X.position.set(O, -0.1, N), X.rotation.y = se(0, 6), X.scale.setScalar(se(1.2, 1.6));
  });
  const rt = new mo({ map: Za("rgba(255,210,120,1)", "rgba(255,100,20,0)"), transparent: true, blending: kt, depthWrite: false }), ut = [];
  [[-4.9, -2.2], [-4.9, 2.4], [4.9, -2.2], [4.9, 2.4], [-3.7, -0.1], [3.7, 0.1], [-5.7, 0.4], [5.6, -0.4], [-2.2, -4.7], [2.3, -4.7], [-2.2, 4.8], [2.2, 4.8], [-6.3, -4.5], [6.2, -4.3], [0, -5.6]].forEach(([O, N], B) => {
    const X = se(0.18, 0.42);
    c(new tt(new sn(0.045, 0.055, X, 7), p)).position.set(O, X / 2, N), c(new tt(new sn(0.09, 0.11, 0.05, 7), p)).position.set(O, 0.025, N);
    const Et = c(new bc(rt.clone()));
    Et.position.set(O, X + 0.1, N), Et.scale.set(0.32, 0.4, 1), ut.push([Et, B]);
    const It = c(new tt(new Qt(1.1, 1.1), new Gt({ map: I, color: 16748592, transparent: true, opacity: 0.25, blending: kt, depthWrite: false })));
    It.rotation.x = -Math.PI / 2, It.position.set(O, 8e-3, N), ut[ut.length - 1].push(It);
  }), o.push((O) => ut.forEach(([N, B, X]) => {
    const ot = 1 + 0.22 * Math.sin(O * 11 + B * 2.3) + 0.12 * Math.sin(O * 23 + B);
    N.scale.set(0.3 * ot, 0.4 * ot, 1), N.position.x += Math.sin(O * 7 + B) * 6e-4, X.material.opacity = 0.18 + 0.1 * ot;
  }));
  const zt = new ar(16747072, 2.2, 7, 1.8);
  zt.position.set(-4.6, 1, 0), n.add(zt);
  const ct = zt.clone();
  ct.position.set(4.6, 1, 0), n.add(ct), o.push((O) => {
    zt.intensity = 1.8 + 0.5 * Math.sin(O * 9), ct.intensity = 1.8 + 0.5 * Math.sin(O * 8 + 2);
  });
  const Dt = (() => {
    const O = new Un(0.17, 8, 6);
    O.scale(1, 0.75, 1.7);
    const N = new Un(0.09, 6, 5);
    N.translate(0, 0.1, 0.24);
    const B = new An(0.035, 0.14, 4);
    B.rotateX(Math.PI / 2), B.translate(0, 0.09, 0.38);
    const X = new We(0.12, 0.02, 0.26);
    return X.translate(0, 0, -0.38), Ws([O, N, B, X].map((ot) => ot.index ? ot.toNonIndexed() : ot));
  })(), yt = gi({ color: 526090, roughness: 0.35, metalness: 0.3 }), $t = [[-7.2, 2.1, -3.2, 1.2], [7.2, 1.2, 1.4, -1.7], [-1.4, 2.25, -6.2, 0.2], [-7.8, 3.6, -5, 2.4]].map(([O, N, B, X]) => {
    const ot = c(new tt(Dt, yt));
    return ot.position.set(O, N > 1.5 ? N - 0.15 : N, B), ot.rotation.y = X, ot.userData.a = X, ot;
  });
  o.push((O) => $t.forEach((N, B) => {
    N.rotation.y = N.userData.a + Math.sin(O * 0.6 + B * 2) * 0.5 * (Math.sin(O * 0.3 + B) > 0.6 ? 1 : 0.1), N.position.y += Math.sin(O * 5 + B) * 3e-4;
  }));
  const Rt = ri(256, 256, (O, N, B) => {
    for (let X = 0; X < 46; X++) {
      const ot = ye() * N, lt = ye() * B, Et = 30 + ye() * 70, It = O.createRadialGradient(ot, lt, 0, ot, lt, Et);
      It.addColorStop(0, "rgba(255,255,255,.3)"), It.addColorStop(1, "rgba(255,255,255,0)"), O.fillStyle = It, O.fillRect(0, 0, N, B);
    }
  }, false);
  Rt.wrapS = Rt.wrapT = Ri;
  for (const [O, N, B, X] of [[0.16, 0.2, 3811888, 1], [0.7, 0.08, 3158086, -0.7], [1.5, 0.05, 2434362, 0.5]]) {
    const ot = Rt.clone();
    ot.needsUpdate = true, ot.wrapS = ot.wrapT = Ri, ot.repeat.set(3, 2.4);
    const lt = c(new tt(new Qt(34, 26), new Gt({ map: ot, color: B, transparent: true, opacity: N, depthWrite: false, fog: false })));
    lt.rotation.x = -Math.PI / 2, lt.position.set(0, O, -2), lt.renderOrder = 8, o.push((Et) => ot.offset.set(Et * 6e-3 * X, Et * 4e-3 * X));
  }
  const C = ri(64, 64, (O, N) => {
    const B = O.createRadialGradient(32, 32, 0, 32, 32, 30);
    B.addColorStop(0, "rgba(255,255,255,1)"), B.addColorStop(0.3, "rgba(255,255,255,.55)"), B.addColorStop(1, "rgba(255,255,255,0)"), O.fillStyle = B, O.fillRect(0, 0, N, N);
  }, false), b = 130, V = new Float32Array(b * 3), et = new Re();
  for (let O = 0; O < b; O++) {
    const N = d[O % 10];
    V[O * 3] = N.x + se(-0.45, 0.45), V[O * 3 + 1] = se(0, 2.6), V[O * 3 + 2] = N.z + se(-0.6, 0.6);
  }
  et.setAttribute("position", new qe(V, 3)), c(new $r(et, new Yr({ map: C, color: 16746552, size: 0.13, transparent: true, opacity: 0.85, blending: kt, depthWrite: false }))), o.push((O, N) => {
    for (let B = 0; B < b; B++) if (V[B * 3 + 1] += N * (0.3 + B % 5 * 0.1), V[B * 3] += Math.sin(O * 1.5 + B) * N * 0.06, V[B * 3 + 1] > 2.8) {
      const X = d[B % 10];
      V[B * 3] = X.x + se(-0.45, 0.45), V[B * 3 + 1] = 0, V[B * 3 + 2] = X.z + se(-0.6, 0.6);
    }
    et.attributes.position.needsUpdate = true;
  });
  const at = 40, Q = new Float32Array(at * 3), Nt = new Re();
  for (let O = 0; O < at; O++) Q[O * 3] = se(-8, 8), Q[O * 3 + 1] = se(0.3, 3), Q[O * 3 + 2] = se(-8, 6);
  Nt.setAttribute("position", new qe(Q, 3)), c(new $r(Nt, new Yr({ map: C, color: 9427176, size: 0.1, transparent: true, opacity: 0.55, blending: kt, depthWrite: false }))), o.push((O) => {
    for (let N = 0; N < at; N++) Q[N * 3] += Math.sin(O * 0.4 + N) * 2e-3, Q[N * 3 + 1] += Math.cos(O * 0.5 + N * 1.3) * 15e-4;
    Nt.attributes.position.needsUpdate = true;
  });
  const wt = { t: 0 };
  return l.children.slice().forEach((O) => O.userData.y0 = O.position.y), o.push((O, N) => {
    if (wt.t >= 3) return;
    wt.t += N;
    const B = Math.min(1, wt.t / 2.6);
    l.children.forEach((X, ot) => {
      if (!X.userData || X.userData.y0 == null || X.isInstancedMesh) return;
      const lt = Math.max(0, Math.min(1, B * 1.6 - (X.position.z + 10) / 28));
      X.userData.y0 > 0.2 && (X.position.y = X.userData.y0 - (1 - lt) * 3.2);
    });
  }), (O, N, B = 0) => o.forEach((X) => X(O, N, B));
}
const ve = { TERRA: 14260808, ACQUA: 4172031, BUIO: 10178047, LUCE: 16770720, FUOCO: 16734750, BESTIA: 7328330, ELETTRO: 16056154, VENTO: 10481880, VUOTO: 12103880 }, Xs = { keywords: [{ k: ["brina", "gelo", "ghiaccio", "glaciale", "congel", "brinalupo", "sarcofago di brina", "veskara", "sentinella di brina", "veggente di brina"], variant: "frost", label: "Schegge di Brina", fx: "frost_shards", color: 7396607 }, { k: ["fiamma", "fuoco", "brace", "fornace", "zolfo", "cinderak", "favillo", "caldera", "cinerion", "ignismor", "pira", "vulkragor", "crogiolo", "ignis", "ignea"], variant: "fire", label: "Vampata Infernale", fx: "flames", color: 16734750 }, { k: ["fulmine", "tuono", "lampo", "kerzath", "elettro", "vaelstrom", "tempesta", "folgore", "scintilla", "parafulmine"], variant: "storm", label: "Folgore Spezzata", fx: "lightning", color: 8448255 }, { k: ["spore", "veleno", "muffa", "palude", "rovi", "radice", "radici", "corteccia", "felci", "giungla", "spine", "acido"], variant: "spores", label: "Nube Tossica", fx: "toxic_cloud", color: 7923768 }, { k: ["acciaio", "ferro", "fabbro", "lama", "spada", "boia", "ariete", "cavaliere", "corsaro"], variant: "steel", label: "Fendente d'Acciaio", fx: "steel_slash", color: 14214384 }, { k: ["ossa", "osso", "catacombe", "tomba", "tombe", "sepolcro", "ossario", "sfinge", "suonatore"], variant: "bone", label: "Sisma d'Ossa", fx: "bone_quake", color: 14865588 }, { k: ["alba", "raggio", "solvyr", "velsyr", "velsyra", "velsyrion", "aurakar", "nitidra", "solythra", "serafino", "aureola", "aegis", "lanterna", "cherubino", "benedizione"], variant: "dawn", label: "Lance dell'Alba", fx: "light_rays", color: 16770712 }, { k: ["eclisse", "eclissi", "ombra", "ombre", "umbrask", "lacrimora", "lacrimo", "ostrakhel", "nyxara", "velkharis", "incubi", "incubo", "spettrale", "scriba", "mietitore", "nebbia", "abissale", "dannati", "manticora", "divoratore"], variant: "eclipse", label: "Corona d'Eclisse", fx: "shadow_tendrils", color: 10178047 }, { k: ["marea", "leviatano", "thalassor", "abyssarc", "annegato", "nostromo", "bruma", "maroso"], variant: "tide", label: "Maroso Abissale", fx: "tidal_wave", color: 4172031 }, { k: ["vento", "brezzolo", "brezza", "aria", "aliante", "spirale", "khorseth", "sylphera", "aruspice", "campana", "piume", "corvo", "myrveil"], variant: "gale", label: "Turbine Tagliente", fx: "whirlwind", color: 10481880 }, { k: ["vuoto", "spoglia", "oblio"], variant: "void", label: "Frattura del Vuoto", fx: "void_strike", color: 12099839 }], types: { TERRA: { fx: "rock_eruption", label: "Eruzione di Roccia" }, ACQUA: { fx: "tidal_wave", label: "Maroso Abissale" }, BUIO: { fx: "shadow_tendrils", label: "Tentacoli d'Ombra" }, LUCE: { fx: "light_rays", label: "Raggi Sacri" }, FUOCO: { fx: "flames", label: "Lingua di Fiamma" }, BESTIA: { fx: "feral_claws", label: "Artigli Ferini" }, ELETTRO: { fx: "lightning", label: "Fulmine Spezzato" }, VENTO: { fx: "whirlwind", label: "Turbine" }, VUOTO: { fx: "void_strike", label: "Colpo Vuoto" } }, categories: { MAGO: { fx: "arcane_bolt", label: "Dardo Arcano" }, default: { fx: "strike", label: "Assalto" } }, formulaShapes: { Dardo: "dardo", Onda: "onda", Velo: "velo" } };
function Ai(n) {
  const t = /Formula\s*·\s*(Dardo|Onda|Velo)/.exec(n.effetto || "");
  return t ? t[1] : "Dardo";
}
function Rl(n) {
  if (!n) return null;
  const t = n.toLowerCase();
  for (const e of Xs.keywords) for (const i of e.k) {
    const s = i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp("(^|[^a-z\xE0\xE8\xE9\xEC\xF2\xF9])" + s + (i.length <= 5 ? "($|[^a-z\xE0\xE8\xE9\xEC\xF2\xF9])" : ""), "i").test(t)) return e;
  }
  return null;
}
function rd(n, t, e) {
  if (t) {
    const o = Ai(t), l = t.tipo && t.tipo[0] || "LUCE", c = Rl(t.nome);
    return { fx: Xs.formulaShapes[o], shape: o, variant: c ? c.variant : null, type: l, color: ve[l] || 16770720, label: t.nome.toUpperCase() + " \xB7 " + o.toUpperCase() + " " + l, source: "Formula" };
  }
  if (e) {
    const o = e.tipo && e.tipo[0] || n.tipo && n.tipo[0] || "LUCE", l = Rl(e.nome), c = Xs.types[o];
    return { fx: l ? l.fx : c ? c.fx : "arcane_bolt", variant: l ? l.variant : null, type: o, color: l && l.color || ve[o] || 16770720, label: e.nome.toUpperCase() + " \xB7 " + o, source: "Equipaggiamento" };
  }
  const i = n.tipo && n.tipo[0] || "VUOTO", s = Rl(n.nome);
  if (s) return i === "FUOCO" && s.fx !== "flames" ? { fx: "flames", variant: "fire", type: i, color: ve.FUOCO, label: "VAMPATA INFERNALE \xB7 FUOCO", source: "tipo" } : { fx: s.fx, variant: s.variant, type: i, color: s.color || ve[i] || 16777215, label: s.label.toUpperCase() + " \xB7 " + i, source: "parola chiave" };
  const r = Xs.types[i];
  if (r) return { fx: r.fx, type: i, color: ve[i] || 16777215, label: r.label.toUpperCase() + " \xB7 " + i, source: "tipo" };
  const a = Xs.categories[n.categoria] || Xs.categories.default;
  return { fx: a.fx, type: i, color: ve[i] || 16777215, label: a.label.toUpperCase(), source: "categoria" };
}
function vi(n, t, e) {
  const i = document.createElement("canvas");
  i.width = n, i.height = t, e(i.getContext("2d"), n, t);
  const s = new on(i);
  return s.colorSpace = Ie, s;
}
const we = {};
function n_() {
  we.glowDot || (we.glowDot = vi(128, 128, (n, t) => {
    const e = n.createRadialGradient(64, 64, 0, 64, 64, 62);
    e.addColorStop(0, "rgba(255,255,255,1)"), e.addColorStop(0.18, "rgba(255,255,255,0.88)"), e.addColorStop(0.45, "rgba(255,255,255,0.34)"), e.addColorStop(0.78, "rgba(255,255,255,0.06)"), e.addColorStop(1, "rgba(255,255,255,0)"), n.fillStyle = e, n.fillRect(0, 0, t, t);
  }), we.glow = we.glowDot, we.emberStreak = vi(128, 128, (n, t) => {
    n.save(), n.translate(64, 64), n.rotate(-Math.PI / 5), n.scale(0.32, 1);
    const e = n.createRadialGradient(0, 0, 0, 0, 0, 60);
    e.addColorStop(0, "rgba(255,255,255,1)"), e.addColorStop(0.22, "rgba(255,255,255,0.9)"), e.addColorStop(0.55, "rgba(255,255,255,0.32)"), e.addColorStop(1, "rgba(255,255,255,0)"), n.fillStyle = e, n.beginPath(), n.arc(0, 0, 60, 0, Math.PI * 2), n.fill(), n.restore();
  }), we.smokePuff = vi(128, 128, (n, t) => {
    const e = [[64, 64, 46, 0.36], [46, 56, 34, 0.28], [82, 58, 32, 0.26], [58, 80, 32, 0.25], [74, 44, 28, 0.24], [48, 74, 26, 0.22], [78, 76, 26, 0.2], [64, 46, 24, 0.22]];
    for (const [i, s, r, a] of e) {
      const o = n.createRadialGradient(i, s, 2, i, s, r);
      o.addColorStop(0, `rgba(255,255,255,${a})`), o.addColorStop(0.55, `rgba(255,255,255,${a * 0.45})`), o.addColorStop(1, "rgba(255,255,255,0)"), n.fillStyle = o, n.beginPath(), n.arc(i, s, r, 0, Math.PI * 2), n.fill();
    }
  }), we.snowCrystal = vi(128, 128, (n, t) => {
    const e = n.createRadialGradient(64, 64, 0, 64, 64, 58);
    e.addColorStop(0, "rgba(255,255,255,0.85)"), e.addColorStop(0.35, "rgba(220,248,255,0.28)"), e.addColorStop(1, "rgba(200,240,255,0)"), n.fillStyle = e, n.fillRect(0, 0, t, t), n.save(), n.translate(64, 64), n.strokeStyle = "rgba(255,255,255,0.95)", n.lineCap = "round";
    for (let i = 0; i < 6; i++) n.rotate(Math.PI / 3), n.lineWidth = 3.2, n.beginPath(), n.moveTo(0, 0), n.lineTo(0, -46), n.stroke(), n.lineWidth = 2, n.beginPath(), n.moveTo(0, -24), n.lineTo(-10, -34), n.moveTo(0, -24), n.lineTo(10, -34), n.stroke(), n.beginPath(), n.moveTo(0, -36), n.lineTo(-7, -43), n.moveTo(0, -36), n.lineTo(7, -43), n.stroke();
    n.restore();
  }), we.sparkStar = vi(128, 128, (n, t) => {
    const e = n.createRadialGradient(64, 64, 0, 64, 64, 42);
    e.addColorStop(0, "rgba(255,255,255,1)"), e.addColorStop(0.28, "rgba(255,255,255,0.55)"), e.addColorStop(1, "rgba(255,255,255,0)"), n.fillStyle = e, n.fillRect(0, 0, t, t);
    for (const [i, s] of [[1, 0.14], [0.14, 1], [0.65, 0.08], [0.08, 0.65]]) {
      n.save(), n.translate(64, 64), i < 0.7 && s < 0.7 && n.rotate(Math.PI / 4), n.scale(i, s);
      const r = n.createRadialGradient(0, 0, 0, 0, 0, 60);
      r.addColorStop(0, "rgba(255,255,255,0.95)"), r.addColorStop(0.5, "rgba(255,255,255,0.35)"), r.addColorStop(1, "rgba(255,255,255,0)"), n.fillStyle = r, n.beginPath(), n.arc(0, 0, 60, 0, Math.PI * 2), n.fill(), n.restore();
    }
  }), we.sigil = vi(512, 512, (n) => {
    n.translate(256, 256), n.strokeStyle = "#fff", n.fillStyle = "#fff", n.shadowColor = "#fff", n.shadowBlur = 8;
    for (const [e, i] of [[246, 6], [228, 2], [180, 4], [166, 2], [96, 3]]) n.lineWidth = i, n.beginPath(), n.arc(0, 0, e, 0, 7), n.stroke();
    n.lineWidth = 3;
    for (let e = 0; e < 2; e++) {
      n.beginPath();
      for (let i = 0; i <= 3; i++) {
        const s = e * Math.PI / 3 + i * 2 * Math.PI / 3 - Math.PI / 2;
        n.lineTo(Math.cos(s) * 180, Math.sin(s) * 180);
      }
      n.stroke();
    }
    n.font = "22px serif", n.textAlign = "center", n.textBaseline = "middle";
    const t = "\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";
    for (let e = 0; e < 36; e++) {
      const i = e / 36 * Math.PI * 2;
      n.save(), n.rotate(i), n.fillText(t[e % t.length], 0, -205), n.restore();
    }
    for (let e = 0; e < 24; e++) {
      const i = e / 24 * Math.PI * 2;
      n.beginPath(), n.moveTo(Math.cos(i) * 166, Math.sin(i) * 166), n.lineTo(Math.cos(i) * (e % 2 ? 180 : 228), Math.sin(i) * (e % 2 ? 180 : 228)), n.stroke();
    }
    n.lineWidth = 4, n.beginPath(), n.ellipse(0, 0, 60, 28, 0, 0, 7), n.stroke(), n.beginPath(), n.arc(0, 0, 16, 0, 7), n.fill();
  }), we.beam = vi(64, 256, (n, t, e) => {
    const i = n.createLinearGradient(0, 0, 0, e);
    i.addColorStop(0, "rgba(255,255,255,0)"), i.addColorStop(0.6, "rgba(255,255,255,.5)"), i.addColorStop(1, "rgba(255,255,255,1)"), n.fillStyle = i, n.fillRect(0, 0, t, e);
    const s = n.createLinearGradient(0, 0, t, 0);
    s.addColorStop(0, "rgba(0,0,0,1)"), s.addColorStop(0.5, "rgba(0,0,0,0)"), s.addColorStop(1, "rgba(0,0,0,1)"), n.globalCompositeOperation = "destination-out", n.fillStyle = s, n.fillRect(0, 0, t, e);
  }), we.ring = vi(256, 256, (n) => {
    const t = n.createRadialGradient(128, 128, 80, 128, 128, 128);
    t.addColorStop(0, "rgba(255,255,255,0)"), t.addColorStop(0.7, "rgba(255,255,255,.9)"), t.addColorStop(0.85, "rgba(255,255,255,.4)"), t.addColorStop(1, "rgba(255,255,255,0)"), n.fillStyle = t, n.fillRect(0, 0, 256, 256);
  }), we.claw = vi(256, 256, (n) => {
    n.strokeStyle = "#fff", n.lineCap = "round", n.shadowColor = "#fff", n.shadowBlur = 12;
    for (let t = 0; t < 3; t++) n.lineWidth = 10 - t * 2, n.beginPath(), n.moveTo(40 + t * 40, 20), n.quadraticCurveTo(150 + t * 25, 110, 120 + t * 45, 236), n.stroke();
  }));
}
class Rr {
  constructor(t, e, i, s, r) {
    this.n = e, this.i = 0;
    const a = new Re();
    this.pos = new Float32Array(e * 3), this.col = new Float32Array(e * 3), this.sz = new Float32Array(e), this.al = new Float32Array(e), this.vel = new Float32Array(e * 3), this.life = new Float32Array(e), this.max = new Float32Array(e), this.grav = new Float32Array(e), this.drag = new Float32Array(e), this.s0 = new Float32Array(e), this.s1 = new Float32Array(e), a.setAttribute("position", new qe(this.pos, 3).setUsage(Ur)), a.setAttribute("color", new qe(this.col, 3).setUsage(Ur)), a.setAttribute("size", new qe(this.sz, 1).setUsage(Ur)), a.setAttribute("alpha", new qe(this.al, 1).setUsage(Ur)), this.geo = a;
    const o = new ze({ uniforms: { map: { value: s || we.glowDot }, scale: { value: 400 } }, transparent: true, depthWrite: false, blending: i ? kt : Jn, vertexColors: true, vertexShader: `attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale;
        void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(size*scale/-mv.z, 1.0, 220.0); gl_Position=projectionMatrix*mv; }`, fragmentShader: i ? "uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.008)discard; gl_FragColor=vec4(vC*a, a); }" : "uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.01)discard; gl_FragColor=vec4(vC, a); }" });
    this.mat = o, this.pts = new $r(a, o), this.pts.frustumCulled = false, this.pts.renderOrder = r ?? (i ? 22 : 16), t.add(this.pts);
  }
  emit(t, e, i, s, r, a = {}) {
    const o = this.i;
    this.i = (this.i + 1) % this.n;
    const l = new Lt(i);
    this.pos.set([t.x, t.y, t.z], o * 3), this.vel.set([e.x, e.y, e.z], o * 3), this.col.set([l.r, l.g, l.b], o * 3), this.life[o] = r, this.max[o] = r, this.grav[o] = a.g ?? 0, this.drag[o] = a.drag ?? 1.2, this.s0[o] = s, this.s1[o] = a.s1 ?? s * 0.35;
  }
  update(t) {
    for (let e = 0; e < this.n; e++) {
      if (this.life[e] <= 0) {
        this.al[e] = 0;
        continue;
      }
      this.life[e] -= t;
      const i = 1 - Math.max(this.life[e], 0) / this.max[e], s = Math.exp(-this.drag[e] * t);
      this.vel[e * 3] *= s, this.vel[e * 3 + 1] = this.vel[e * 3 + 1] * s - this.grav[e] * t, this.vel[e * 3 + 2] *= s, this.pos[e * 3] += this.vel[e * 3] * t, this.pos[e * 3 + 1] += this.vel[e * 3 + 1] * t, this.pos[e * 3 + 2] += this.vel[e * 3 + 2] * t, this.pos[e * 3 + 1] < 0.01 && this.grav[e] > 0 && (this.pos[e * 3 + 1] = 0.01, this.vel[e * 3 + 1] *= -0.3), this.sz[e] = this.s0[e] + (this.s1[e] - this.s0[e]) * i, this.al[e] = i < 0.12 ? i / 0.12 : Math.pow(1 - (i - 0.12) / 0.88, 1.25);
    }
    for (const e of ["position", "color", "size", "alpha"]) this.geo.attributes[e].needsUpdate = true;
  }
}
const j = (n, t) => n + Math.random() * (t - n), Yt = (n, t, e) => new P(n, t, e), dn = (n) => 1 - Math.pow(1 - n, 3);
class i_ {
  constructor(t, e) {
    n_(), this.scene = t, this.camera = e, this.jobs = [], this.shake = 0, this.add = new Rr(t, 3e3, true, we.glowDot, 22), this.norm = new Rr(t, 1400, false, we.smokePuff, 16), this.sparks = new Rr(t, 1200, true, we.emberStreak, 24), this.snow = new Rr(t, 900, true, we.snowCrystal, 23), this.stars = new Rr(t, 800, true, we.sparkStar, 25), this._pools = [this.add, this.norm, this.sparks, this.snow, this.stars];
  }
  setScale(t) {
    for (const e of this._pools) e.mat.uniforms.scale.value = t * 0.55;
  }
  job(t, e, i) {
    return new Promise((s) => this.jobs.push({ t: 0, dur: t, fn: e, end: i, res: s }));
  }
  wait(t) {
    return this.job(t, () => {
    });
  }
  update(t) {
    for (const e of this._pools) e.update(t);
    for (const e of [...this.jobs]) {
      e.t += t;
      const i = Math.min(e.t / e.dur, 1);
      e.fn(i, t), i >= 1 && (this.jobs.splice(this.jobs.indexOf(e), 1), e.end && e.end(), e.res());
    }
    this.shake *= Math.exp(-6 * t);
  }
  sprite(t, e, i, s = 1) {
    const r = new mo({ map: we.glow, color: t, blending: kt, depthWrite: false, transparent: true, opacity: s }), a = new bc(r);
    return a.scale.setScalar(e), a.position.copy(i), a.renderOrder = 22, this.scene.add(a), a;
  }
  kill(t) {
    this.scene.remove(t), t.geometry && t.geometry.dispose(), t.material && t.material.dispose();
  }
  groundDisc(t, e, i, s, r = 1) {
    const a = new Gt({ map: t, color: e, transparent: true, blending: kt, depthWrite: false, opacity: r }), o = new tt(new Qt(1, 1), a);
    return o.rotation.x = -Math.PI / 2, o.position.copy(s), o.position.y = 0.02, o.scale.setScalar(i), o.renderOrder = 5, this.scene.add(o), o;
  }
  flash(t, e, i = 2.2) {
    if(ecoLuce&&Number.isFinite(t?.x)){ecoLuce.position.copy(t);ecoLuce.position.y+=.8;ecoLuce.color.set(e);ecoTempo=performance.now()}
    const s = this.sprite(16777215, i * 0.6, t), r = this.sprite(e, i, t);
    this.job(0.45, (a) => {
      s.material.opacity = 1 - a, r.material.opacity = 1 - a, r.scale.setScalar(i * (1 + a));
    }, () => {
      this.kill(s), this.kill(r);
    });
  }
  shockwave(t, e, i = 3, s = 0.6) {
    const r = this.groundDisc(we.ring, e, 0.2, t);
    this.job(s, (a) => {
      r.scale.setScalar(0.2 + i * dn(a)), r.material.opacity = 1 - a;
    }, () => this.kill(r));
  }
  burst(t, e, i = 40, s = 3, r = 0.25, a = {}) {
    for (let o = 0; o < i; o++) {
      const l = Yt(j(-1, 1), j(-0.2, 1), j(-1, 1)).normalize().multiplyScalar(j(0.3, 1) * s);
      (a.norm ? this.norm : this.add).emit(t, l, a.col2 && Math.random() < 0.5 ? a.col2 : e, r * j(0.6, 1.3), j(0.4, 0.9) * (a.life || 1), { g: a.g ?? 2, drag: 2 });
    }
  }
  impact(t, e) {
    this.flash(t, e), this.burst(t, e, 50, 4, 0.3, { col2: 16777215 }), this.shockwave(Yt(t.x, 0, t.z), e, 2.6), this.shake = Math.max(this.shake, 0.25);
  }
  later(t, e) {
    this.job(t, () => {
    }, e);
  }
  summon(t, e, i = 2.6) {
    const s = this.groundDisc(we.sigil, e, 0.1, t), r = new tt(new sn(0.55, 0.7, 8, 32, 1, true), new Gt({ map: we.beam, color: e, transparent: true, blending: kt, depthWrite: false, side: xe, opacity: 0 }));
    r.position.set(t.x, 4, t.z), r.renderOrder = 21, this.scene.add(r);
    const a = this.sprite(e, 0.1, Yt(t.x, 0.3, t.z));
    this.job(i, (o, l) => {
      if (s.scale.setScalar(o < 0.25 ? 3.6 * dn(o / 0.25) : 3.6), s.rotation.z += l * 1.4, s.material.opacity = o < 0.8 ? 1 : (1 - o) / 0.2, r.material.opacity = o < 0.2 ? 0 : o < 0.35 ? (o - 0.2) / 0.15 : o < 0.7 ? 1 : Math.max(0, 1 - (o - 0.7) / 0.25), r.scale.set(1 + 0.3 * Math.sin(o * 40), 1, 1 + 0.3 * Math.sin(o * 40)), a.scale.setScalar(o < 0.3 ? 4 * o / 0.3 : 4 * (1 - o) + 0.5), a.material.opacity = 1 - o * 0.8, o > 0.15 && o < 0.7) for (let c = 0; c < 6; c++) {
        const h = j(0, 6.28), f = j(1.2, 2.2), u = Yt(t.x + Math.cos(h) * f, j(0, 0.4), t.z + Math.sin(h) * f), p = Yt(-Math.cos(h) * f * 1.6, j(2, 5), -Math.sin(h) * f * 1.6);
        this.add.emit(u, p, Math.random() < 0.3 ? 16777215 : e, j(0.12, 0.3), j(0.5, 1), { drag: 1.5 });
      }
    }, () => {
      this.kill(s), this.kill(r), this.kill(a);
    });
  }
  shatter(t, e, i) {
    for (let s = 0; s < 160; s++) {
      const r = Yt(t.x + j(-0.6, 0.6), j(0.1, e), t.z + j(-0.1, 0.1));
      this.add.emit(r, Yt(j(-3, 3), j(0, 4), j(-2, 2)), Math.random() < 0.5 ? i : 16777215, j(0.1, 0.3), j(0.6, 1.3), { g: 4, drag: 1 }), s % 2 && this.norm.emit(r, Yt(j(-2.5, 2.5), j(0, 3), j(-2, 2)), 2761760, j(0.12, 0.25), j(0.8, 1.4), { g: 6, drag: 0.8 });
    }
    this.flash(Yt(t.x, e * 0.5, t.z), i, 3), this.shockwave(Yt(t.x, 0, t.z), i, 3.5, 0.8), this.shake = 0.35;
  }
  play(t, e) {
    return (this["fx_" + t] || this.fx_strike).call(this, e);
  }
  ground(t) {
    return Yt(t.x, 0, t.z);
  }
  mat(t, e = {}) {
    return new Gt({ color: t, transparent: true, blending: kt, depthWrite: false, side: xe, ...e });
  }
  smoke(t, e, i, s = 0.5, r = 1.5) {
    for (let a = 0; a < e; a++) this.norm.emit(t, Yt(j(-r, r), j(0, r * 1.2), j(-r, r)), i, s * j(0.6, 1.2), j(0.7, 1.4), { drag: 2, s1: s * 2 });
  }
  async fx_strike(t) {
    await this.wait(0.15), this.impact(t.to, t.color);
    for (let e = 0; e < 4; e++) this.burst(t.to, 16777215, 8, 5, 0.2);
  }
  async fx_rock_eruption(t) {
    const e = this.ground(t.from).addScaledVector(t.dir, 1), i = this.ground(t.to), s = e.distanceTo(i), r = 9, a = new tt(new Qt(0.55, s), this.mat(16751146, { opacity: 0 }));
    a.rotation.x = -Math.PI / 2, a.rotation.z = Math.atan2(i.x - e.x, i.z - e.z), a.position.copy(e.clone().add(i).multiplyScalar(0.5)).setY(0.03), a.renderOrder = 6, this.scene.add(a), this.job(1.3, (h) => {
      a.material.opacity = h < 0.2 ? h * 4 : (1 - h) * 1;
    }, () => this.kill(a));
    const o = new An(1, 1, 5), l = () => new en({ color: 8020810, emissive: 16738832, emissiveIntensity: 0.12, roughness: 1, flatShading: true }), c = (h, f, u, p) => this.later(p, () => {
      const g = l(), x = new Ei();
      for (let m = 0; m < 4; m++) {
        const d = new tt(o, g), S = f * j(0.55, 1.1);
        d.scale.set(u * j(0.7, 1.2), S, u * j(0.7, 1.2)), d.position.set(j(-0.35, 0.35), S / 2 - 0.1, j(-0.3, 0.3)), d.rotation.set(j(-0.35, 0.35), j(0, 6), j(-0.35, 0.35)), d.userData.h = S, x.add(d);
      }
      x.position.copy(h), this.scene.add(x), this.burst(Yt(h.x, 0.15, h.z), 10123858, 22, 3.5, 0.28, { norm: true, g: 8 }), this.burst(Yt(h.x, 0.15, h.z), 16751146, 18, 3, 0.22), this.smoke(Yt(h.x, 0.2, h.z), 6, 6969928, 0.6, 1), this.shake = Math.max(this.shake, 0.22), this.job(1.3, (m) => {
        for (const d of x.children) {
          const S = m < 0.2 ? dn(m / 0.2) : m > 0.72 ? 1 - (m - 0.72) / 0.28 : 1;
          d.scale.y = Math.max(0.01, S * d.userData.h), d.position.y = S * d.userData.h / 2 - 0.1;
        }
      }, () => {
        this.scene.remove(x), g.dispose();
      });
    });
    for (let h = 0; h < r; h++) {
      const f = (h + 1) / (r + 1), u = e.clone().lerp(i, f).add(Yt(j(-0.25, 0.25), 0, j(-0.25, 0.25)));
      c(u, 1.1 + f * 1.2, 0.26 + f * 0.12, h * 0.06);
    }
    await this.wait(r * 0.06 + 0.1);
    for (let h = 0; h < 7; h++) {
      const f = h / 7 * 6.28;
      c(i.clone().add(Yt(Math.cos(f) * 1, 0, Math.sin(f) * 0.8)), 2.4, 0.42, h * 0.02);
    }
    this.impact(t.to, t.color), this.flash(t.to, 16756810, 4.2), this.shake = 0.55, await this.wait(0.2);
  }
  async fx_tidal_wave(t, e = t.color, i = false) {
    const s = i ? 5 : 3, r = 2.6, a = new Qt(s, r, 28, 14), o = a.attributes.position;
    for (let g = 0; g < o.count; g++) {
      const x = o.getY(g) + r / 2;
      o.setZ(g, -Math.pow(x / r, 2) * 1.5), o.setY(g, x);
    }
    const l = new ze({ transparent: true, depthWrite: false, side: xe, blending: kt, uniforms: { t: { value: 0 }, c: { value: new Lt(e) }, o: { value: 1 } }, vertexShader: "varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `varying vec2 vU; uniform float t; uniform vec3 c; uniform float o;
        void main(){ float s=sin(vU.y*22.-t*16.+sin(vU.x*11.+t*4.)*2.)*.5+.5; float edge=smoothstep(.0,.15,vU.x)*smoothstep(1.,.85,vU.x);
        float foam=smoothstep(.72,1.,vU.y); vec3 col=mix(c*.7,vec3(.9,1.,1.),foam*.9+s*.35); float a=(.55+.5*s+foam*1.2)*edge*smoothstep(0.,.1,vU.y)*o; gl_FragColor=vec4(col*a,1.); }` }), c = new tt(a, l);
    c.renderOrder = 21, this.scene.add(c);
    const h = this.ground(t.from).addScaledVector(t.dir, 0.8), f = this.ground(t.to);
    c.rotation.y = Math.atan2(t.dir.x, t.dir.z) + Math.PI;
    const u = this.groundDisc(we.ring, e, 1, h);
    let p = false;
    await this.job(0.85, (g) => {
      l.uniforms.t.value = g * 3;
      const x = Math.min(dn(g) * 1.12, 1.12), m = h.clone().lerp(f, x);
      c.position.copy(m), c.scale.set(1, 0.35 + g * 0.9, 1), l.uniforms.o.value = g > 0.8 ? (1 - g) / 0.2 : 1, u.position.copy(m).setY(0.03), u.scale.setScalar(3 + 3 * g), u.material.opacity = 0.8 * (1 - g * 0.5);
      for (let d = 0; d < 9; d++) this.add.emit(Yt(m.x + j(-s / 2, s / 2), j(0.2, 2.2), m.z), Yt(j(-1, 1), j(1.5, 4), j(-1, 1)), Math.random() < 0.5 ? 16777215 : e, j(0.1, 0.26), j(0.5, 0.9), { g: 7 });
      if (!p && g > 0.66) {
        p = true;
        for (const d of t.targets) this.impact(d, e), this.burst(d, 16777215, 70, 5.5, 0.22, { g: 8 }), this.flash(d, 12576511, 3.6);
        this.shake = 0.5;
      }
    }, () => {
      this.kill(c), this.kill(u);
    });
  }
  async fx_shadow_tendrils(t, e = t.color) {
    const i = [], s = t.targets.length ? t.targets : [t.to];
    for (const r of s) {
      const a = this.ground(r);
      for (let f = 0; f < 7; f++) {
        const u = f / 7 * 6.28 + j(-0.2, 0.2), p = j(1, 1.5), g = a.clone().add(Yt(Math.cos(u) * p, 0, Math.sin(u) * p)), x = [g, g.clone().add(Yt(-Math.cos(u) * 0.3, j(0.8, 1.5), -Math.sin(u) * 0.3)), r.clone().add(Yt(Math.cos(u + 1.2) * 0.7, j(0.4, 1.1), Math.sin(u + 1.2) * 0.7)), r.clone().add(Yt(j(-0.2, 0.2), j(-0.1, 0.5), j(-0.2, 0.2)))], m = new jr(x), d = new tt(new si(m, 40, 0.12, 7, false), new Gt({ color: 524816, transparent: true, depthWrite: false }));
        d.renderOrder = 18;
        const S = new tt(new si(m, 40, 0.2, 7, false), this.mat(e, { opacity: 0.5 }));
        S.renderOrder = 19, this.scene.add(d, S), i.push([d, S, m, f * 0.03]);
      }
      const o = new jr([t.from.clone(), t.from.clone().lerp(r, 0.4).add(Yt(0, 1.4, 0)), r.clone()]), l = new tt(new si(o, 40, 0.1, 7, false), new Gt({ color: 524816, transparent: true, depthWrite: false })), c = new tt(new si(o, 40, 0.17, 7, false), this.mat(e, { opacity: 0.5 }));
      this.scene.add(l, c), i.push([l, c, o, 0]);
      const h = this.groundDisc(we.sigil, e, 3.2, a, 0);
      this.job(1.4, (f) => {
        h.material.opacity = f < 0.3 ? f * 2.6 : 1 - f, h.rotation.z += 0.05;
      }, () => this.kill(h));
    }
    if (t.variant === "eclipse") {
      const r = this.sprite(e, 3, t.from.clone().add(Yt(0, 1.1, 0)));
      this.job(1.2, (a) => {
        r.material.opacity = 1 - a;
      }, () => this.kill(r));
    }
    await this.job(0.7, (r) => {
      for (const [a, o, l, c] of i) {
        const h = Math.min(1, Math.max(0, (r - c) / 0.8)), f = Math.floor(dn(h) * a.geometry.index.count / 6) * 6;
        a.geometry.setDrawRange(0, f), o.geometry.setDrawRange(0, f);
        const u = l.getPoint(dn(h));
        this.norm.emit(u, Yt(j(-0.4, 0.4), j(0, 0.8), j(-0.4, 0.4)), 1312798, j(0.25, 0.5), j(0.5, 1), { drag: 2, s1: 0.9 }), this.add.emit(u, Yt(0, 0.5, 0), e, 0.26, 0.4);
      }
    });
    for (const r of s) {
      this.impact(r, e), this.flash(r, e, 3.4), this.smoke(r, 26, 1050648, 0.8, 2);
      for (let a = 0; a < 40; a++) this.add.emit(r, Yt(j(-1.5, 1.5), j(0, 3), j(-1.5, 1.5)), e, j(0.1, 0.22), j(0.6, 1.2), { g: -1 });
    }
    this.job(0.7, (r) => {
      for (const [a, o] of i) a.material.opacity = 1 - r, o.material.opacity = 0.5 * (1 - r);
    }, () => i.forEach(([r, a]) => {
      this.kill(r), this.kill(a);
    })), await this.wait(0.15);
  }
  async fx_light_rays(t, e = t.color) {
    const i = [], s = this.ground(t.to);
    for (let o = 0; o < 7; o++) {
      const l = o === 0 ? 0.55 : j(0.14, 0.3), c = new tt(new sn(l * 0.7, l, 14, 14, 1, true), new Gt({ map: we.beam, color: o ? e : 16777215, transparent: true, blending: kt, depthWrite: false, opacity: 0, side: xe }));
      c.position.set(s.x + (o ? j(-1.4, 1.4) : 0), 7, s.z + (o ? j(-0.8, 0.8) : 0)), c.renderOrder = 21, c.userData.d = o * 0.05, this.scene.add(c), i.push(c);
    }
    const r = this.sprite(e, 0.2, s.clone().setY(0.5)), a = this.groundDisc(we.ring, e, 0.5, s);
    await this.job(0.5, (o) => {
      i.forEach((l) => l.material.opacity = Math.min(1, Math.max(0, (o - l.userData.d) * 5))), r.scale.setScalar(0.3 + 5 * o), a.scale.setScalar(0.5 + 2 * o);
    }), this.impact(t.to, e), this.flash(t.to, 16777215, 5), this.shake = 0.5;
    for (let o = 0; o < 70; o++) this.add.emit(s.clone().add(Yt(j(-1.3, 1.3), 0, j(-0.8, 0.8))), Yt(j(-0.4, 0.4), j(2, 6), j(-0.4, 0.4)), Math.random() < 0.5 ? 16777215 : e, j(0.1, 0.22), j(0.7, 1.3), { drag: 1 });
    this.job(0.7, (o) => {
      i.forEach((l) => l.material.opacity = 1 - o), r.material.opacity = 1 - o, a.scale.setScalar(2.5 + 6 * o), a.material.opacity = 1 - o;
    }, () => {
      i.forEach((o) => this.kill(o)), this.kill(r), this.kill(a);
    }), await this.wait(0.25);
  }
  async fx_flames(t, e = t.color) {
    await this.job(0.7, () => {
      for (let i = 0; i < 22; i++) {
        const s = t.to.clone().sub(t.from).multiplyScalar(j(1.4, 2.2));
        s.add(Yt(j(-0.5, 0.5), j(0, 1), j(-0.4, 0.4))), this.add.emit(t.from, s, Math.random() < 0.3 ? 16765056 : e, j(0.4, 0.8), j(0.4, 0.7), { g: -1.5, drag: 0.6, s1: 1.2 });
      }
    }), this.impact(t.to, e), this.flash(t.to, 16747050, 4);
  }
  async fx_feral_claws(t, e = t.color) {
    await this.wait(0.1);
    for (let i = 0; i < 3; i++) this.later(i * 0.13, () => {
      const s = new tt(new Qt(3.8, 3.8), this.mat(i === 1 ? 16777215 : e, { map: we.claw }));
      s.position.copy(t.to).add(Yt(j(-0.2, 0.2), j(-0.1, 0.3), 0)), s.quaternion.copy(this.camera.quaternion), s.rotateZ(-0.7 + i * 0.55), s.renderOrder = 23, this.scene.add(s), this.impact(t.to.clone().add(Yt(j(-0.5, 0.5), j(-0.3, 0.5), 0)), e);
      for (let r = 0; r < 20; r++) this.add.emit(t.to, Yt(j(-4, 4), j(-1, 4), j(-2, 2)), r % 3 ? e : 16777215, j(0.08, 0.2), j(0.5, 1), { g: 4 });
      this.job(0.55, (r) => {
        s.scale.set(1, Math.min(1, r * 5), 1), s.material.opacity = r < 0.5 ? 1 : (1 - r) / 0.5;
      }, () => this.kill(s));
    });
    await this.wait(0.55);
  }
  async fx_lightning(t, e = t.color) {
    const i = new ju({ color: e, transparent: true, blending: kt }), s = new c1(new Re(), i);
    s.renderOrder = 22, this.scene.add(s), await this.job(0.5, () => {
      const r = [];
      for (let a = 0; a <= 16; a++) r.push(t.from.clone().lerp(t.to, a / 16).add(a && a < 16 ? Yt(j(-0.5, 0.5), j(-0.5, 0.5), j(-0.2, 0.2)) : Yt(0, 0, 0)));
      s.geometry.setFromPoints(r), i.opacity = Math.random() < 0.3 ? 0.3 : 1;
    }, () => this.kill(s)), this.impact(t.to, e), this.flash(t.to, e, 4);
  }
  async fx_whirlwind(t, e = t.color) {
    await this.job(0.8, (i) => {
      for (let s = 0; s < 12; s++) {
        const r = i * 25 + s * 0.55, a = 1.4 * (1 - i * 0.4);
        this.add.emit(Yt(t.to.x + Math.cos(r) * a, i * 2.6, t.to.z + Math.sin(r) * a), Yt(-Math.sin(r) * 4, 1.5, Math.cos(r) * 4), e, 0.22, 0.45);
      }
    }), this.impact(t.to, e);
  }
  async fx_frost_shards(t, e = t.color) {
    const i = new An(0.14, 1.7, 5);
    i.rotateX(Math.PI / 2);
    const s = [];
    for (let o = 0; o < 8; o++) {
      const l = new tt(i, new Gt({ color: 15137023, transparent: true }));
      l.userData.o = t.from.clone().add(Yt(j(-0.4, 0.4), j(-0.2, 1.1), 0)), l.userData.d = o * 0.04, l.userData.arc = Yt(j(-1, 1), j(0.6, 1.8), 0), this.scene.add(l), s.push(l);
    }
    await this.job(0.5, (o) => {
      for (const l of s) {
        const c = Math.min(1, Math.max(0, (o - l.userData.d) / 0.6)), h = l.userData.o.clone().lerp(t.to, dn(c)).addScaledVector(l.userData.arc, Math.sin(c * Math.PI));
        l.lookAt(t.to), l.position.copy(h), this.add.emit(h, Yt(0, 0, 0), 11462399, 0.3, 0.35, { s1: 0.05 });
      }
    }, () => s.forEach((o) => this.kill(o)));
    const r = this.ground(t.to), a = new An(1, 1, 6);
    for (let o = 0; o < 9; o++) {
      const l = o / 9 * 6.28, c = new Gt({ color: o % 2 ? 12577535 : 16777215, transparent: true, opacity: 0.85 }), h = new tt(a, c), f = j(1.2, 2.4);
      h.position.set(r.x + Math.cos(l) * j(0.6, 1.1), 0, r.z + Math.sin(l) * j(0.4, 0.8)), h.rotation.set(j(-0.4, 0.4), 0, j(-0.4, 0.4)), h.scale.set(0.18, 0.01, 0.18), this.scene.add(h), h.userData.h = f, this.job(1.1, (u) => {
        const p = u < 0.15 ? dn(u / 0.15) : u > 0.8 ? 1 - (u - 0.8) / 0.2 : 1;
        h.scale.y = Math.max(0.01, p * f), h.position.y = h.scale.y / 2, c.opacity = 0.85 * (u > 0.8 ? (1 - u) / 0.2 : 1);
      }, () => {
        this.kill(h);
      });
    }
    this.impact(t.to, e), this.flash(t.to, 14677247, 4.6), this.burst(t.to, 15268095, 80, 5, 0.16, { g: 5 }), this.smoke(t.to, 18, 13625599, 0.7, 1.6), await this.wait(0.25);
  }
  async fx_arcane_bolt(t) {
    return this.fx_dardo(t);
  }
  async fx_dardo(t, e = t.color) {
    const i = this.sprite(e, 1.8, t.from), s = this.sprite(16777215, 0.7, t.from);
    let r = null;
    if (t.variant === "frost" || t.variant === "dawn") {
      const c = new An(0.18, 2.8, 6);
      c.rotateX(Math.PI / 2), r = new tt(c, new Gt({ color: t.variant === "frost" ? 15136511 : 16773296 })), this.scene.add(r);
    }
    const a = new Lo(t.from.clone(), t.from.clone().lerp(t.to, 0.5).add(Yt(0, 1, 0)), t.to.clone());
    await this.job(0.5, (c) => {
      const h = a.getPoint(dn(c));
      i.position.copy(h), s.position.copy(h), r && (r.position.copy(h), r.lookAt(a.getPoint(Math.min(1, dn(c) + 0.05))));
      for (let f = 0; f < 14; f++) this.add.emit(h.clone().add(Yt(j(-0.15, 0.15), j(-0.15, 0.15), j(-0.15, 0.15))), Yt(j(-0.4, 0.4), j(-0.4, 0.4), j(-0.4, 0.4)), f % 3 ? e : 16777215, j(0.25, 0.5), j(0.4, 0.8), { drag: 2.5, s1: 0.04 });
    }, () => {
      this.kill(i), this.kill(s), r && this.kill(r);
    }), this.impact(t.to, e), this.flash(t.to, e, 4.4);
    const o = t.to.clone().sub(t.from).normalize(), l = new tt(new Qt(0.45, 7), this.mat(e, { opacity: 0.8 }));
    l.rotation.x = -Math.PI / 2, l.rotation.z = Math.atan2(o.x, o.z), l.position.copy(this.ground(t.to)).addScaledVector(Yt(o.x, 0, o.z).normalize(), 3).setY(0.05), this.scene.add(l), this.job(0.6, (c) => {
      l.material.opacity = 0.8 * (1 - c);
    }, () => this.kill(l));
    for (let c = 0; c < 50; c++) this.add.emit(t.to, o.clone().multiplyScalar(j(4, 9)).add(Yt(j(-0.7, 0.7), j(-0.5, 0.7), j(-0.7, 0.7))), c % 2 ? e : 16777215, j(0.14, 0.3), j(0.4, 0.8), { drag: 2 });
    t.variant === "frost" && (this.burst(t.to, 15268095, 60, 4.5, 0.16, { g: 5 }), this.smoke(t.to, 14, 13625599, 0.6, 1.4)), t.variant === "dawn" ? await this.fx_light_rays({ ...t, targets: [t.to] }, e) : await this.wait(0.2);
  }
  async fx_onda(t, e = t.color) {
    const i = t.variant === "eclipse", s = this.ground(t.from);
    if (i) {
      const u = this.sprite(e, 0.2, t.from.clone().add(Yt(0, 1.3, 0))), p = new tt(new us(0.6, 40), new Gt({ color: 0, transparent: true }));
      p.renderOrder = 24, this.scene.add(p), await this.job(0.55, (g) => {
        u.scale.setScalar(0.2 + 4.2 * dn(g)), p.position.copy(u.position), p.quaternion.copy(this.camera.quaternion), p.scale.setScalar(0.2 + 1.8 * dn(g));
      }), this.job(0.8, (g) => {
        u.material.opacity = 1 - g, p.material.opacity = 1 - g;
      }, () => {
        this.kill(u), this.kill(p);
      });
    }
    const r = (u, p, g) => new ze({ transparent: true, depthWrite: false, side: xe, blending: u ? kt : Jn, uniforms: { c: { value: new Lt(p) }, o: { value: g }, t: { value: 0 } }, vertexShader: "varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `varying vec2 vU; uniform vec3 c; uniform float o; uniform float t; void main(){ float band=sin(vU.x*60.+t*8.)*.5+.5; float a=pow(vU.y,2.2)*(.7+.5*band)*o; ${u ? "gl_FragColor=vec4(c*a*1.6,1.);" : "gl_FragColor=vec4(c,a*.9);"} }` }), a = new sn(1, 1, 1, 64, 1, true);
    a.translate(0, 0.5, 0);
    const o = new tt(a, r(true, e, 1)), l = new tt(a, r(false, i ? 393484 : 2109520, 1));
    [l, o].forEach((u, p) => {
      u.position.copy(s), u.renderOrder = 20 + p, this.scene.add(u);
    });
    const c = this.groundDisc(we.ring, e, 1, s), h = s.distanceTo(this.ground(t.to)) + 2.6, f = /* @__PURE__ */ new Set();
    await this.job(0.9, (u, p) => {
      const g = 0.6 + h * dn(u);
      o.scale.set(g, 2.4 * (1 - u * 0.35), g), l.scale.set(g * 0.985, 2.4 * (1 - u * 0.35), g * 0.985), o.material.uniforms.t.value += p, c.scale.setScalar(g * 2.3), c.material.opacity = 1 - u;
      const x = u > 0.75 ? (1 - u) / 0.25 : 1;
      o.material.uniforms.o.value = x, l.material.uniforms.o.value = x;
      for (let m = 0; m < 10; m++) {
        const d = j(0, 6.28);
        this.add.emit(Yt(s.x + Math.cos(d) * g, j(0, 2), s.z + Math.sin(d) * g), Yt(Math.cos(d) * 2, j(0.5, 2), Math.sin(d) * 2), e, j(0.15, 0.3), j(0.4, 0.8));
      }
      for (const m of t.targets) !f.has(m) && s.distanceTo(this.ground(m)) < g && (f.add(m), this.impact(m, e), this.flash(m, e, 4), this.smoke(m, 14, i ? 1050648 : 13625599, 0.7, 1.8), this.shake = 0.5);
    }, () => {
      this.kill(o), this.kill(l), this.kill(c);
    });
    for (const u of t.targets) f.has(u) || this.impact(u, e);
    await this.wait(0.2);
  }
  async fx_velo(t, e = t.color) {
    const i = new Un(1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), s = new ze({ transparent: true, depthWrite: false, blending: kt, side: xe, uniforms: { c: { value: new Lt(e) }, o: { value: 0 }, t: { value: 0 } }, vertexShader: "varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }", fragmentShader: `uniform vec3 c; uniform float o; uniform float t; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float f=pow(1.-abs(dot(vN,vV)),1.6); float hex=step(.82,fract((vP.y*7.+atan(vP.z,vP.x)*3.)-t)); gl_FragColor=vec4(c*(f*1.6+hex*.6+.16)*o,1.); }` }), r = this.ground(t.to), a = new tt(i, s);
    a.position.copy(r), a.renderOrder = 21, this.scene.add(a);
    const o = this.groundDisc(we.ring, e, 1, r);
    await this.job(0.7, (l) => {
      const c = t.from.clone().lerp(t.to, dn(l)).add(Yt(0, Math.sin(l * Math.PI) * 0.8, 0));
      for (let h = 0; h < 16; h++) this.add.emit(c.clone().add(Yt(j(-0.4, 0.4), j(-0.4, 0.4), j(-0.3, 0.3))), Yt(j(-0.5, 0.5), j(0, 0.8), j(-0.4, 0.4)), e, j(0.4, 0.8), j(0.6, 1.1), { drag: 2, s1: 1.2 });
    }), this.flash(t.to, e, 3), await this.job(1.3, (l, c) => {
      s.uniforms.o.value = l < 0.2 ? l / 0.2 : l > 0.8 ? (1 - l) / 0.2 : 1, s.uniforms.t.value += c * 2;
      const h = dn(Math.min(1, l * 3));
      a.scale.set(2.1 * h + 0.1, 2.4 * h + 0.1, 2.1 * h + 0.1), o.scale.setScalar(4.4 * h), o.material.opacity = l > 0.8 ? (1 - l) / 0.2 : 1;
      for (let f = 0; f < 6; f++) this.add.emit(Yt(r.x + j(-1.5, 1.5), j(0, 2), r.z + j(-1, 1)), Yt(j(-0.3, 0.3), j(0.3, 1), j(-0.3, 0.3)), Math.random() < 0.5 ? e : t.variant === "spores" ? 13172592 : 16777215, j(0.14, 0.3), j(0.7, 1.3), { drag: 1 });
    }, () => {
      this.kill(a), this.kill(o);
    });
  }
}
const v = (n, t) => n + Math.random() * (t - n), z = (n, t, e) => new P(n, t, e), jt = (n) => 1 - Math.pow(1 - n, 3), Pr = (n) => n * n * n, ss = `float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}`;
function Xn(n, t, e, i = true) {
  const s = document.createElement("canvas");
  s.width = n, s.height = t, e(s.getContext("2d"), n, t);
  const r = new on(s);
  return i && (r.colorSpace = Ie), r;
}
function s_(n, t, e, i, s, r = 6e3) {
  n.fillStyle = i, n.fillRect(0, 0, t, e);
  for (let a = 0; a < r; a++) {
    const o = v(-s, s);
    n.fillStyle = `rgba(${o > 0 ? 255 : 0},${o > 0 ? 240 : 0},${o > 0 ? 220 : 0},${Math.abs(o) * 0.08})`;
    const l = v(1, 5);
    n.fillRect(v(0, t), v(0, e), l, l);
  }
}
const dt = {};
function r_() {
  dt.rock = Xn(256, 256, (t, e, i) => {
    s_(t, e, i, "#6b5338", 1, 9e3), t.strokeStyle = "rgba(20,12,6,.7)", t.lineWidth = 2;
    for (let s = 0; s < 28; s++) {
      t.beginPath();
      let r = v(0, e), a = v(0, i);
      t.moveTo(r, a);
      for (let o = 0; o < 6; o++) r += v(-30, 30), a += v(-30, 30), t.lineTo(r, a);
      t.stroke();
    }
    for (let s = 0; s < 60; s++) t.fillStyle = `rgba(${v(150, 210)},${v(110, 150)},${v(60, 90)},.25)`, t.beginPath(), t.arc(v(0, e), v(0, i), v(2, 9), 0, 7), t.fill();
  }), dt.rock.wrapS = dt.rock.wrapT = Ri, dt.ice = Xn(128, 128, (t, e, i) => {
    const s = t.createLinearGradient(0, 0, e, i);
    s.addColorStop(0, "#e8fbff"), s.addColorStop(0.5, "#7cc8f0"), s.addColorStop(1, "#2a6aa0"), t.fillStyle = s, t.fillRect(0, 0, e, i), t.strokeStyle = "rgba(255,255,255,.7)";
    for (let r = 0; r < 20; r++) t.lineWidth = v(0.5, 2), t.beginPath(), t.moveTo(v(0, e), v(0, i)), t.lineTo(v(0, e), v(0, i)), t.stroke();
  });
  const n = (t) => Xn(256, 256, (e, i) => {
    e.translate(i / 2, i / 2), t(e, i / 2);
  });
  dt.crack = n((t, e) => {
    t.strokeStyle = "#fff", t.shadowColor = "#fff", t.shadowBlur = 6, t.lineCap = "round";
    for (let i = 0; i < 11; i++) {
      let s = i / 11 * 6.28 + v(-0.2, 0.2), r = 0, a = 0;
      t.lineWidth = 5, t.beginPath(), t.moveTo(0, 0);
      for (let o = 0; o < 7; o++) {
        s += v(-0.5, 0.5);
        const l = v(10, 20);
        r += Math.cos(s) * l, a += Math.sin(s) * l, t.lineTo(r, a), t.lineWidth = Math.max(1, 5 - o * 0.7), Math.random() < 0.3 && (t.moveTo(r, a), t.lineTo(r + v(-20, 20), a + v(-20, 20)), t.moveTo(r, a));
      }
      t.stroke();
    }
  }), dt.scorch = n((t, e) => {
    const i = t.createRadialGradient(0, 0, 0, 0, 0, e);
    i.addColorStop(0, "rgba(255,255,255,1)"), i.addColorStop(0.5, "rgba(255,255,255,.6)"), i.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = i, t.beginPath();
    for (let s = 0; s <= 40; s++) {
      const r = s / 40 * 6.28, a = e * v(0.7, 1);
      t.lineTo(Math.cos(r) * a, Math.sin(r) * a);
    }
    t.fill();
  }), dt.frost = n((t, e) => {
    t.strokeStyle = "#fff", t.shadowColor = "#bff", t.shadowBlur = 5;
    for (let i = 0; i < 16; i++) {
      const s = i / 16 * 6.28;
      t.save(), t.rotate(s), t.lineWidth = 3, t.beginPath(), t.moveTo(0, 0), t.lineTo(e * 0.95, 0), t.stroke();
      for (let r = 1; r < 5; r++) {
        const a = e * r / 5;
        t.lineWidth = 1.5, t.beginPath(), t.moveTo(a, 0), t.lineTo(a + 14, 12), t.moveTo(a, 0), t.lineTo(a + 14, -12), t.stroke();
      }
      t.restore();
    }
  }), dt.claws = n((t, e) => {
    t.strokeStyle = "#fff", t.lineCap = "round", t.shadowColor = "#fff", t.shadowBlur = 8;
    for (let i = -1; i <= 1; i++) t.lineWidth = 9, t.beginPath(), t.moveTo(-e * 0.8, i * 34 - 40), t.quadraticCurveTo(0, i * 34 + 10, e * 0.8, i * 34 + 40), t.stroke();
  }), dt.runes = n((t, e) => {
    t.strokeStyle = "#fff", t.fillStyle = "#fff", t.shadowColor = "#fff", t.shadowBlur = 10;
    for (const [s, r] of [[e * 0.96, 5], [e * 0.86, 2], [e * 0.6, 3], [e * 0.3, 2]]) t.lineWidth = r, t.beginPath(), t.arc(0, 0, s, 0, 7), t.stroke();
    t.lineWidth = 2;
    for (let s = 0; s < 2; s++) {
      t.beginPath();
      for (let r = 0; r <= 5; r++) {
        const a = r * 4 * Math.PI / 5 + s * 0.63 - Math.PI / 2;
        t.lineTo(Math.cos(a) * e * 0.6, Math.sin(a) * e * 0.6);
      }
      t.stroke();
    }
    t.font = `bold ${e * 0.13}px serif`, t.textAlign = "center", t.textBaseline = "middle";
    const i = "\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";
    for (let s = 0; s < 24; s++) t.save(), t.rotate(s / 24 * 6.28), t.fillText(i[s], 0, -e * 0.73), t.restore();
  }), dt.ring = n((t, e) => {
    const i = t.createRadialGradient(0, 0, e * 0.6, 0, 0, e);
    i.addColorStop(0, "rgba(255,255,255,0)"), i.addColorStop(0.75, "rgba(255,255,255,1)"), i.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = i, t.fillRect(-e, -e, 2 * e, 2 * e);
  }), dt.wing = Xn(512, 256, (t, e, i) => {
    t.translate(0, i * 0.85);
    for (let s = 0; s < 10; s++) {
      const r = -0.1 - s * 0.15, a = 470 - s * 26;
      t.save(), t.rotate(r);
      const o = t.createLinearGradient(0, 0, a, 0);
      o.addColorStop(0, "rgba(255,255,255,.95)"), o.addColorStop(0.7, "rgba(255,255,255,.55)"), o.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = o, t.beginPath(), t.moveTo(0, 0), t.quadraticCurveTo(a * 0.5, -24 - s * 2, a, -3), t.quadraticCurveTo(a * 0.5, 15, 0, 6), t.fill(), t.restore();
    }
  }), dt.star = Xn(256, 256, (t, e) => {
    t.translate(e / 2, e / 2);
    for (let i = 0; i < 16; i++) {
      t.save(), t.rotate(i / 16 * 6.283);
      const s = e / 2 * (i % 2 ? 0.62 : 1), r = t.createLinearGradient(0, 0, s, 0);
      r.addColorStop(0, "rgba(255,255,255,1)"), r.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = r, t.beginPath(), t.moveTo(0, -6), t.lineTo(s, 0), t.lineTo(0, 6), t.fill(), t.restore();
    }
  }), dt.slash = Xn(512, 128, (t, e, i) => {
    const s = t.createLinearGradient(0, 0, e, 0);
    s.addColorStop(0, "rgba(255,255,255,0)"), s.addColorStop(0.7, "rgba(255,255,255,.9)"), s.addColorStop(1, "rgba(255,255,255,1)"), t.fillStyle = s, t.beginPath(), t.moveTo(0, i / 2), t.quadraticCurveTo(e / 2, i * 0.1, e, i * 0.45), t.lineTo(e, i * 0.55), t.quadraticCurveTo(e / 2, i * 0.32, 0, i / 2), t.fill();
  }), dt.softGlow = Xn(256, 256, (t, e) => {
    const i = t.createRadialGradient(128, 128, 0, 128, 128, 128);
    i.addColorStop(0, "rgba(255,255,255,1)"), i.addColorStop(0.22, "rgba(255,250,235,0.75)"), i.addColorStop(0.55, "rgba(255,235,200,0.22)"), i.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = i, t.fillRect(0, 0, e, e);
  }), dt.smoke = Xn(256, 256, (t) => {
    for (let e = 0; e < 22; e++) {
      const i = e / 22 * 6.28 + v(-0.3, 0.3), s = v(0, 58), r = 128 + Math.cos(i) * s, a = 128 + Math.sin(i) * s, o = v(36, 72), l = t.createRadialGradient(r, a, 4, r, a, o);
      l.addColorStop(0, "rgba(255,255,255,0.28)"), l.addColorStop(0.55, "rgba(240,240,240,0.12)"), l.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = l, t.beginPath(), t.arc(r, a, o, 0, 7), t.fill();
    }
  }), dt.shard = Xn(128, 128, (t) => {
    t.translate(64, 64);
    const e = t.createLinearGradient(-16, -56, 18, 56);
    e.addColorStop(0, "#ffffff"), e.addColorStop(0.35, "#bff4ff"), e.addColorStop(1, "#3aa0e8"), t.fillStyle = e, t.beginPath(), t.moveTo(0, -58), t.lineTo(18, -8), t.lineTo(8, 56), t.lineTo(-14, 18), t.lineTo(-18, -22), t.closePath(), t.fill(), t.strokeStyle = "rgba(255,255,255,0.9)", t.lineWidth = 2, t.stroke();
  }), dt.plasma = Xn(256, 64, (t, e, i) => {
    const s = t.createLinearGradient(0, 0, e, 0);
    s.addColorStop(0, "rgba(255,255,255,0)"), s.addColorStop(0.25, "rgba(255,255,255,0.95)"), s.addColorStop(0.75, "rgba(255,255,255,0.95)"), s.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = s, t.fillRect(0, 26, e, 12);
    const r = t.createLinearGradient(0, 0, 0, i);
    r.addColorStop(0, "rgba(255,255,255,0)"), r.addColorStop(0.5, "rgba(255,255,255,0.55)"), r.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = r, t.fillRect(16, 4, e - 32, i - 8);
  }), dt.shockwave = Xn(256, 256, (t) => {
    const e = t.createRadialGradient(128, 128, 52, 128, 128, 128);
    e.addColorStop(0, "rgba(255,255,255,0)"), e.addColorStop(0.58, "rgba(255,255,255,0.18)"), e.addColorStop(0.78, "rgba(255,255,255,0.98)"), e.addColorStop(0.88, "rgba(255,255,255,0.42)"), e.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = e, t.fillRect(0, 0, 256, 256);
  }), dt.voidDecal = n((t, e) => {
    const i = t.createRadialGradient(0, 0, 6, 0, 0, e);
    i.addColorStop(0, "rgba(255,255,255,0.95)"), i.addColorStop(0.45, "rgba(200,140,255,0.55)"), i.addColorStop(1, "rgba(0,0,0,0)"), t.fillStyle = i, t.beginPath(), t.arc(0, 0, e, 0, 7), t.fill(), t.strokeStyle = "rgba(255,255,255,0.85)", t.lineWidth = 3;
    for (let s = 0; s < 8; s++) {
      const r = s / 8 * 6.28;
      t.beginPath();
      for (let a = 0; a <= 18; a++) {
        const o = a / 18, l = o * e * 0.92, c = r + o * 2.1;
        a === 0 ? t.moveTo(Math.cos(c) * l, Math.sin(c) * l) : t.lineTo(Math.cos(c) * l, Math.sin(c) * l);
      }
      t.stroke();
    }
  });
}
function Pl(n, t, e = 1) {
  const i = n.attributes.position, s = new P();
  for (let r = 0; r < i.count; r++) {
    s.fromBufferAttribute(i, r);
    const a = Math.sin(s.x * 12.9898 * e + s.y * 78.233 + s.z * 37.719) * 43758.5453, o = a - Math.floor(a) - 0.5;
    s.multiplyScalar(1 + o * t), i.setXYZ(r, s.x, s.y, s.z);
  }
  return n.computeVertexNormals(), n;
}
const a_ = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", o_ = `uniform vec3 c1,c2; uniform float t,o,seed,mode,dist; varying vec2 vUv; ${ss}
void main(){ vec2 p=vUv-.5; float r=length(p)*2.;
  vec2 q=p*3.+vec2(seed); float w=fbm(q+vec2(0.,-t*1.3)); float d=fbm(q*1.7+w*dist+vec2(t*.4,-t*.9));
  float m=smoothstep(1.,.15,r+ (d-.5)*.9);
  if(mode<.5){ float a=m*o*.85; if(a<.01)discard; gl_FragColor=vec4(mix(c2,c1,d),a); }
  else { float core=smoothstep(.55,0.,r+(d-.5)*.6); vec3 col=mix(c1,c2,core)*(m*1.4+core*1.6); gl_FragColor=vec4(col*o,1.); } }`;
class l_ extends i_ {
  constructor(t, e) {
    super(t, e), r_(), this.light = new ar(16777215, 0, 9, 1.6), this.light.position.set(0, 1.5, 0), t.add(this.light), this.light2 = new ar(16777215, 0, 7, 1.6), t.add(this.light2), this.hit = null;
    const i = new en({ map: dt.rock, bumpMap: dt.rock, bumpScale: 2.5, roughness: 0.95, metalness: 0.05, flatShading: true, color: 15257512, emissive: 5909e3, emissiveIntensity: 0.35 });
    this.spikes = new Gi(Pl(new An(0.32, 1.6, 7, 5).translate(0, 0.8, 0), 0.28, 1.3), i, 24), this.debris = new Gi(Pl(new oh(0.11, 1), 0.45, 2.1), i, 70);
    const s = new ze({ transparent: true, depthWrite: false, side: xe, uniforms: { uTime: { value: 0 } }, vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){
          vP = position;
          vec4 wp = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
            mat3 nm = mat3(instanceMatrix);
            vec3 nWorld = normalize(nm * normal);
          #else
            vec3 nWorld = normal;
          #endif
          vec4 mv = modelViewMatrix * wp;
          vN = normalize(normalMatrix * nWorld);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`, fragmentShader: `uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){
          float ndv = abs(dot(normalize(vN), normalize(vV)));
          float fresnel = pow(1.0 - ndv, 2.35);
          // Internal crystalline facet shimmer & frozen veins
          float vein = pow(abs(sin(vP.y * 16.0 + vP.x * 24.0 + uTime * 2.5) * cos(vP.z * 20.0 - vP.y * 10.0)), 4.0);
          float glint = pow(max(0.0, dot(reflect(-normalize(vV), normalize(vN)), normalize(vec3(0.4, 0.85, 0.35)))), 14.0);
          vec3 deepCore = vec3(0.04, 0.24, 0.42);
          vec3 glacial  = vec3(0.22, 0.74, 0.98);
          vec3 iceRim   = vec3(0.92, 0.98, 1.0);
          vec3 col = mix(deepCore, glacial, smoothstep(0.15, 0.75, 1.0 - ndv) + vein * 0.45);
          col = mix(col, iceRim, clamp(fresnel * 1.15 + glint * 0.9 + vein * 0.3, 0.0, 1.0));
          float alpha = clamp(0.26 + fresnel * 0.68 + vein * 0.22 + glint * 0.35, 0.0, 0.94);
          gl_FragColor = vec4(col, alpha);
        }` });
    this._iceMat = s, this.shards = new Gi(Pl(new No(0.11, 1).scale(0.42, 2.25, 0.42), 0.16, 3.3), s, 96);
    for (const r of [this.spikes, this.debris, this.shards]) r.count = 0, r.frustumCulled = false, r.renderOrder = 18, t.add(r), r.instanceMatrix.setUsage(Ur);
    this._m = new le(), this._q = new Tn(), this._s = new P(), this._e = new _n();
  }
  cam() {
    return this.camera;
  }
  bill(t, e, i, s, r = 1, a = 1, o = 1.4) {
    const l = new ze({ uniforms: { c1: { value: new Lt(i) }, c2: { value: new Lt(s) }, t: { value: v(0, 9) }, o: { value: a }, seed: { value: v(0, 50) }, mode: { value: r }, dist: { value: o } }, vertexShader: a_, fragmentShader: o_, transparent: true, depthWrite: false, blending: r > 0.5 ? kt : Jn }), c = new tt(new Qt(1, 1), l);
    return c.position.copy(t), c.scale.setScalar(e), c.renderOrder = r > 0.5 ? 24 : 19, c.userData.bill = true, this.scene.add(c), c;
  }
  face(t) {
    t.quaternion.copy(this.camera.quaternion);
  }
  decal(t, e, i, s, r = 1, a = 0, o = true) {
    const l = new Gt({ map: t, color: e, transparent: true, opacity: r, depthWrite: false, blending: o ? kt : Jn }), c = new tt(new Qt(1, 1), l);
    return c.rotation.set(-Math.PI / 2, 0, a), c.position.set(i.x, 0.025, i.z), c.scale.setScalar(s), c.renderOrder = 6, this.scene.add(c), c;
  }
  fadeKill(t, e, i = 1, s = 0) {
    const r = t.scale.x;
    this.job(e, (a, o) => {
      t.material.uniforms ? (t.material.uniforms.o.value = i * (1 - a), t.material.uniforms.t.value += o) : t.material.opacity = i * (1 - a), s && t.scale.setScalar(r * (1 + s * a)), t.userData.bill && this.face(t);
    }, () => this.kill(t));
  }
  smoke(t, e, i = 2761760, s = 1.2, r = 1.6, a = 0.6) {
    for (let o = 0; o < e; o++) {
      const l = this.bill(t.clone().add(z(v(-0.5, 0.5), v(0, 0.4), v(-0.4, 0.4))), s * v(0.7, 1.2), i, 0, 0, 0, 2.2), c = z(v(-0.4, 0.4), v(0.3, 1) * a, v(-0.3, 0.3)), h = l.scale.x;
      this.job(r * v(0.8, 1.2), (f, u) => {
        l.position.addScaledVector(c, u), l.scale.setScalar(h * (1 + f * 1.2)), l.material.uniforms.o.value = (f < 0.15 ? f / 0.15 : 1 - (f - 0.15) / 0.85) * 0.8, l.material.uniforms.t.value += u * 0.6, this.face(l);
      }, () => this.kill(l));
    }
  }
  lightPulse(t, e, i = 40, s = 0.5, r = 0) {
    const a = r ? this.light2 : this.light;
    a.position.copy(t).setY(Math.max(0.8, t.y)), a.color.set(e), this.job(s, (o) => {
      a.intensity = i * (o < 0.1 ? o / 0.1 : Math.pow(1 - (o - 0.1) / 0.9, 2));
    }, () => a.intensity = 0);
  }
  setInst(t, e, i, s, r) {
    this._e.set(s.x, s.y, s.z), this._q.setFromEuler(this._e), this._s.set(r.x ?? r, r.y ?? r, r.z ?? r), this._m.compose(i, this._q, this._s), t.setMatrixAt(e, this._m);
  }
  debrisBurst(t, e, i = 4, s = 1.3, r = this.debris) {
    const a = [];
    for (let l = 0; l < e; l++) a.push({ p: t.clone().add(z(v(-0.2, 0.2), v(0, 0.3), v(-0.2, 0.2))), v: z(v(-1, 1), v(0.6, 1.6), v(-1, 1)).multiplyScalar(i * v(0.4, 1)), r: z(v(0, 6), v(0, 6), v(0, 6)), w: z(v(-9, 9), v(-9, 9), v(-9, 9)), s: v(0.6, 1.8) });
    const o = r.count;
    r.count = Math.min(r.instanceMatrix.count, o + e), this.job(s, (l, c) => {
      a.forEach((h, f) => {
        o + f >= r.instanceMatrix.count || (h.v.y -= 9.8 * c, h.p.addScaledVector(h.v, c), h.p.y < 0.05 && (h.p.y = 0.05, h.v.multiplyScalar(0.4), h.v.y = Math.abs(h.v.y) * 0.5), h.r.addScaledVector(h.w, c), this.setInst(r, o + f, h.p, h.r, h.s * (l > 0.8 ? (1 - l) / 0.2 : 1)));
      }), r.instanceMatrix.needsUpdate = true;
    }, () => {
      r.count = Math.max(0, r.count - e);
    });
  }
  converge(t, e, i = 60, s = 1.6, r = 0.5, a = 16777215) {
    return this.job(r, () => {
      for (let o = 0; o < i * 0.1; o++) {
        const l = z(v(-1, 1), v(-0.6, 1), v(-1, 1)).normalize().multiplyScalar(s * v(0.7, 1));
        this.add.emit(t.clone().add(l), l.clone().multiplyScalar(-2.2), Math.random() < 0.3 ? a : e, v(0.08, 0.18), 0.45, { drag: 0, s1: 0.02 });
      }
    });
  }
  impactCore(t, e, i = 1, s = 0.5, r = false) {
    if (r) {
      this.flash(t, e, 1.5 * i);
      const o = this.decal(dt.ring, e, t, 0.3, 0.8);
      this.job(0.55, (l) => {
        o.scale.setScalar(0.3 + 3.6 * i * jt(l)), o.material.opacity = 0.8 * (1 - l);
      }, () => this.kill(o)), this.burst(t, e, 22 * i, 4 * i, 0.16, { g: 3 }), this.lightPulse(t, e, 22 * i, 0.5), this.shake = Math.max(this.shake, s), this.hit && this.hit(t, e, i * 0.3);
      return;
    }
    this.flash(t, e, 2.2 * i);
    const a = this.bill(t, 1.5 * i, e, 16777215, 1, 0.8, 1.8);
    this.fadeKill(a, 0.45, 0.8, 1.3), this.doubleShockwave(t, e, 4.1 * i), this.burst(t, e, 50 * i, 5 * i, 0.22, { col2: 16777215, g: 3 }), this.lightPulse(t, e, 55 * i, 0.6), this.shake = Math.max(this.shake, s), this.hit && this.hit(t, e, i * 0.7);
  }
  async windup(t, e, i = "VUOTO", s = 0.14) {
    Oe.windup(i);
    const r = new tt(new Qt(1, 1), new Gt({ map: dt.softGlow, color: e, transparent: true, opacity: 0, blending: kt, depthWrite: false }));
    r.position.copy(t), r.renderOrder = 22, this.scene.add(r), this.lightPulse(t, e, 38, s + 0.18, 1), await this.job(s, (a) => {
      r.scale.setScalar(0.7 + jt(a) * 2.1), r.material.opacity = Math.sin(a * Math.PI) * 0.92, this.face(r);
      for (let o = 0; o < 4; o++) {
        const l = v(0, 6.28), c = v(0.9, 1.8) * (1 - a * 0.55), h = t.clone().add(z(Math.cos(l) * c, v(-0.4, 0.7), Math.sin(l) * c));
        this.add.emit(h, t.clone().sub(h).multiplyScalar(3.2), Math.random() < 0.35 ? 16777215 : e, v(0.08, 0.17), 0.24, { drag: 0, s1: 0.02 });
      }
    }, () => this.kill(r));
  }
  puff(t, e, i, s = 0.6, r = 1.9, a = 0.9, o = false, l = 0.65) {
    const c = new Gt({ map: dt.smoke, color: i, transparent: true, opacity: 0, depthWrite: false, blending: o ? kt : Jn }), h = new tt(new Qt(1, 1), c);
    h.position.copy(t), h.scale.setScalar(s), h.renderOrder = o ? 21 : 14;
    const f = v(-2.2, 2.2);
    this.scene.add(h), this.job(a, (u, p) => {
      h.position.addScaledVector(e, p), e.multiplyScalar(1 - p * 1.1), h.scale.setScalar(s + (r - s) * jt(u)), c.opacity = (u < 0.15 ? u / 0.15 : 1 - (u - 0.15) / 0.85) * l, this.face(h), h.rotation.z += f * p;
    }, () => this.kill(h));
  }
  doubleShockwave(t, e, i = 3.8) {
    const s = this.ground(t), r = this.decal(dt.shockwave, 16777215, s, 0.35, 0.95, v(0, 6), true);
    this.job(0.42, (a) => {
      r.scale.setScalar(0.35 + i * 0.72 * jt(a)), r.material.opacity = 0.95 * (1 - a);
    }, () => this.kill(r)), this.later(0.06, () => {
      const a = this.decal(dt.shockwave, e, s, 0.45, 0.92, v(0, 6), true);
      this.job(0.62, (o) => {
        a.scale.setScalar(0.45 + i * 1.15 * jt(o)), a.material.opacity = 0.92 * (1 - o);
      }, () => this.kill(a));
    });
  }
  persistentDecal(t, e, i, s = 3, r = 2.2, a = true, o = 0.85) {
    const l = this.ground(i), c = this.decal(t, e, l, s * 0.25, o, v(0, 6), a);
    return this.job(r, (h) => {
      const f = Math.min(1, h / 0.12);
      c.scale.setScalar(s * (0.25 + 0.75 * jt(f))), c.material.opacity = h < 0.45 ? o : o * (1 - (h - 0.45) / 0.55);
    }, () => this.kill(c)), c;
  }
  aftermath(t, e, i, s = 1.55) {
    const r = this.ground(t), a = String(e || "").toUpperCase();
    this.job(s, (o) => {
      const l = 1 - o;
      if (!(Math.random() > 0.65 * l + 0.15)) if (a === "FUOCO") this.add.emit(z(r.x + v(-1.1, 1.1), v(0.08, 0.4), r.z + v(-0.9, 0.9)), z(v(-0.4, 0.4), v(1, 2.5), v(-0.4, 0.4)), Math.random() < 0.45 ? 16765024 : 16734750, v(0.06, 0.15), v(0.5, 1), { drag: 0.7 }), Math.random() < 0.28 && this.puff(z(r.x + v(-0.7, 0.7), v(0.15, 0.5), r.z + v(-0.6, 0.6)), z(v(-0.3, 0.3), v(0.7, 1.4), v(-0.3, 0.3)), 2498074, 0.45, 1.5, 1, false, 0.48 * l);
      else if (a === "ACQUA" || a === "GHIACCIO" || a === "FROST") this.norm.emit(z(r.x + v(-1.2, 1.2), v(0.05, 0.4), r.z + v(-1, 1)), z(v(-0.4, 0.4), v(0.25, 0.75), v(-0.4, 0.4)), 10283263, v(0.18, 0.36), v(0.6, 1.1), { drag: 1.5 }), this.add.emit(z(r.x + v(-1, 1), v(0.1, 0.9), r.z + v(-0.9, 0.9)), z(v(-0.3, 0.3), v(-0.4, 0.3), v(-0.3, 0.3)), 15268863, v(0.05, 0.12), v(0.4, 0.8));
      else if (a === "ELETTRO") Math.random() < 0.55 && this.add.emit(z(r.x + v(-1.2, 1.2), v(0.05, 0.5), r.z + v(-1, 1)), z(v(-1.6, 1.6), v(0.8, 2.8), v(-1.6, 1.6)), Math.random() < 0.5 ? 16318328 : 5626111, v(0.05, 0.13), v(0.18, 0.4), { g: 4 });
      else if (a === "LUCE") this.add.emit(z(r.x + v(-1.1, 1.1), v(0.1, 0.8), r.z + v(-0.9, 0.9)), z(v(-0.2, 0.2), v(0.6, 1.5), v(-0.2, 0.2)), Math.random() < 0.5 ? 16774864 : 16765544, v(0.06, 0.14), v(0.6, 1.1));
      else if (a === "VENTO") {
        const c = o * 14 + v(0, 6.28), h = v(0.5, 1.5);
        this.norm.emit(z(r.x + Math.cos(c) * h, v(0.1, 0.9), r.z + Math.sin(c) * h), z(-Math.sin(c) * 2.2, v(0.3, 0.9), Math.cos(c) * 2.2), Math.random() < 0.5 ? 9132587 : 6187834, v(0.09, 0.16), v(0.45, 0.85));
      } else a === "TERRA" || a === "BESTIA" ? Math.random() < 0.35 && this.puff(z(r.x + v(-0.9, 0.9), v(0.1, 0.4), r.z + v(-0.8, 0.8)), z(v(-0.4, 0.4), v(0.35, 0.9), v(-0.4, 0.4)), 6179382, 0.5, 1.5, 0.95, false, 0.42 * l) : (this.norm.emit(z(r.x + v(-1.1, 1.1), v(0.1, 0.6), r.z + v(-0.9, 0.9)), z(v(-0.3, 0.3), v(0.5, 1.3), v(-0.3, 0.3)), 1970216, v(0.14, 0.28), v(0.6, 1.1), { drag: 0.9 }), this.add.emit(z(r.x + v(-1, 1), v(0.1, 0.7), r.z + v(-0.9, 0.9)), z(v(-0.3, 0.3), v(0.6, 1.6), v(-0.3, 0.3)), i, v(0.05, 0.12), v(0.5, 0.9)));
    });
  }
  firePlume(t, e, i, s = 5.5) {
    const r = new Qt(e, i, 1, 1);
    r.translate(0, i * 0.42, 0);
    const a = new ze({ transparent: true, depthWrite: false, blending: kt, side: xe, uniforms: { t: { value: v(0, 12) }, o: { value: 0 }, spd: { value: s }, seed: { value: v(0, 50) } }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `${ss}
        uniform float t; uniform float o; uniform float spd; uniform float seed; varying vec2 vUv;
        void main(){
          // Center x in [-1, 1], y in [0, 1]
          float x = (vUv.x - 0.5) * 2.0;
          float y = vUv.y;
          // Rising turbulent UV distortion
          vec2 uv1 = vec2(vUv.x * 3.0 + seed, y * 2.8 - t * spd * 0.48);
          vec2 uv2 = vec2(vUv.x * 6.2 - seed * 0.5, y * 5.2 - t * spd * 0.82);
          float n1 = fbm(uv1);
          float n2 = fbm(uv2);
          float turb = n1 * 0.65 + n2 * 0.35;
          // Organic swaying teardrop/tongue profile \u2014 wider at base, flickering jagged licks at top
          float sway = (turb - 0.5) * (0.45 + y * 0.75);
          float halfW = mix(0.68, 0.08, pow(y, 0.85)) + (n2 - 0.5) * 0.28;
          float distX = abs(x + sway) / max(0.06, halfW);
          float shape = (1.0 - smoothstep(0.22, 1.05, distX)) * smoothstep(0.0, 0.26, y) * (1.0 - smoothstep(0.42, 1.0, y + (0.5 - turb) * 0.58));
          float density = clamp(shape * (0.55 + turb * 1.15), 0.0, 1.0);
          float alpha = smoothstep(0.08, 0.72, density) * o;
          if (alpha < 0.015) discard;
          // Blackbody thermal gradient: deep crimson licks -> vivid orange-gold body -> tight warm-gold core (zero whiteout!)
          vec3 crimson = vec3(0.72, 0.08, 0.02);
          vec3 orange  = vec3(0.98, 0.38, 0.03);
          vec3 core    = vec3(1.00, 0.84, 0.36);
          float heat = clamp(density * (1.12 - y * 0.68) + (1.0 - distX) * 0.20, 0.0, 1.0);
          vec3 col = mix(crimson, orange, smoothstep(0.18, 0.58, heat));
          col = mix(col, core, smoothstep(0.70, 0.96, heat));
          gl_FragColor = vec4(col * alpha * 0.78, alpha);
        }` }), o = new tt(r, a);
    return o.position.copy(t), o.renderOrder = 25, o.userData.bill = true, this.scene.add(o), o;
  }
  slashRibbon(t, e, i, s, r, a, o) {
    const l = new Ii(e * 0.52, e, 28, 1, -Math.PI * 0.62, Math.PI * 1.24), c = new ze({ transparent: true, depthWrite: false, blending: kt, side: xe, uniforms: { c1: { value: new Lt(i) }, c2: { value: new Lt(s) }, p: { value: 0 }, o: { value: 1 } }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `uniform vec3 c1; uniform vec3 c2; uniform float p; uniform float o; varying vec2 vUv;
        void main(){
          float r = length(vUv - vec2(0.5)) * 2.0;
          float ang = atan(vUv.y - 0.5, vUv.x - 0.5);
          float edge = smoothstep(0.48, 0.85, r) * (1.0 - smoothstep(0.88, 1.0, r));
          float sweep = smoothstep(p - 0.55, p, (ang + 2.0) / 4.0) * (1.0 - smoothstep(p, p + 0.25, (ang + 2.0) / 4.0));
          float a = edge * sweep * o;
          if (a < 0.01) discard;
          vec3 col = mix(c1, c2, smoothstep(0.72, 0.92, r));
          gl_FragColor = vec4(col * 1.8 * a, a);
        }` }), h = new tt(l, c);
    return h.position.copy(t), h.rotation.set(r, a, o), h.renderOrder = 25, this.scene.add(h), h;
  }
  ground(t) {
    return z(t.x, 0, t.z);
  }
  async fx_rock_eruption(t) {
    await this.windup(t.from, 14721104, "TERRA", 0.14), Oe.attack("TERRA", (t.atk || 1200) / 1100), this.later(0.32, () => {
      this.persistentDecal(dt.crack, 14260808, t.to, 3.4, 2.25, true, 0.85), this.persistentDecal(dt.scorch, 1708554, t.to, 3.2, 2.25, false, 0.78), this.aftermath(t.to, "TERRA", 14721104, 1.55);
    });
    const e = this.ground(t.from), i = this.ground(t.to), s = i.clone().sub(e), r = s.length();
    s.normalize();
    const a = 14721104, o = this.decal(dt.crack, 16747056, e, 0.5, 1, v(0, 6));
    this.lightPulse(e.clone().setY(0.4), 16744496, 18, 0.5, 1), this.smoke(e, 4, 5916210, 1, 1.1, 0.5), this.shake = 0.25, await this.job(0.32, (x) => {
      o.scale.setScalar(0.5 + 2.2 * jt(x));
      for (let m = 0; m < 4; m++) this.norm.emit(e.clone().add(z(v(-0.8, 0.8), 0.05, v(-0.8, 0.8))), z(v(-0.3, 0.3), v(0.5, 1.5), v(-0.3, 0.3)), 9072720, v(0.1, 0.2), 0.7, { g: 2 });
    });
    const l = 8, c = this.spikes, h = [];
    c.count = 0;
    for (let x = 0; x < l; x++) {
      const m = (x + 1) / (l + 1), d = e.clone().addScaledVector(s, r * m).add(z(v(-0.25, 0.25), 0, v(-0.25, 0.25)));
      h.push({ p: d, t: m, h: 0.45 + m * 0.5, r: z(v(-0.35, 0.35), v(0, 6), v(-0.35, 0.35)) });
    }
    const f = [];
    await this.job(0.42, (x) => {
      c.count = h.length, h.forEach((m, d) => {
        const S = Math.max(0, Math.min(1, (x - m.t * 0.8) / 0.25));
        S > 0 && !m.done && (m.done = 1, this.debrisBurst(m.p, 3, 2.2, 0.8), f.push(this.decal(dt.crack, 9067056, m.p, 0.9, 0.8, v(0, 6), false)), this.shake = Math.max(this.shake, 0.18));
        const M = m.h * (S < 1 ? jt(S) * 1.15 : 1);
        this.setInst(c, d, m.p, m.r, { x: 0.8, y: Math.max(1e-3, M), z: 0.8 });
      }), c.instanceMatrix.needsUpdate = true;
    });
    const u = [];
    for (let x = 0; x < 9; x++) {
      const m = x / 9 * 6.28, d = x === 0 ? 0 : v(0.35, 0.7);
      u.push({ p: i.clone().add(z(Math.cos(m) * d, 0, Math.sin(m) * d)), r: z(Math.sin(m) * 0.45 * (x ? 1 : 0), v(0, 6), -Math.cos(m) * 0.45 * (x ? 1 : 0)), h: x ? v(0.9, 1.4) : 1.9 });
    }
    c.count = l + u.length;
    const p = this.decal(dt.crack, 16742944, i, 3.4, 1, v(0, 6)), g = this.decal(dt.scorch, 1707784, i, 3, 0.85, 0, false);
    this.impactCore(t.to, a, 1.1, 0.85), this.debrisBurst(t.to.clone().setY(0.3), 40, 5, 1.5), this.smoke(i, 7, 6179382, 1.6, 1.8, 0.7);
    for (let x = 0; x < 40; x++) this.add.emit(i.clone().add(z(v(-0.6, 0.6), v(0, 1), v(-0.6, 0.6))), z(v(-2, 2), v(2, 5), v(-2, 2)), Math.random() < 0.5 ? 16752704 : 16769184, v(0.05, 0.1), v(0.5, 1), { g: 6, drag: 0.5 });
    await this.job(0.16, (x) => {
      u.forEach((m, d) => this.setInst(c, l + d, m.p, m.r, { x: 1.05, y: m.h * jt(x), z: 1.05 })), c.instanceMatrix.needsUpdate = true;
    }), this.job(1.5, (x) => {
      const m = x < 0.55 ? 1 : 1 - jt((x - 0.55) / 0.45);
      h.forEach((d, S) => this.setInst(c, S, d.p.clone().setY(-(1 - m) * 0.6), d.r, { x: 0.8, y: Math.max(1e-3, d.h * m), z: 0.8 })), u.forEach((d, S) => this.setInst(c, l + S, d.p.clone().setY(-(1 - m) * 0.9), d.r, { x: 1.05, y: Math.max(1e-3, d.h * m), z: 1.05 })), c.instanceMatrix.needsUpdate = true, p.material.color.setRGB(1 - x * 0.6, 0.48 * (1 - x), 0.12 * (1 - x)), o.material.opacity = 1 - x, p.material.opacity = 1 - x * x, f.forEach((d) => d.material.opacity = 0.8 * (1 - x));
    }, () => {
      c.count = 0, [o, p, g, ...f].forEach((x) => this.kill(x));
    }), this.later(1.2, () => this.fadeKill(g, 0.8, 0.85));
  }
  async fx_tidal_wave(t) {
    await this.windup(t.from, 4172031, "ACQUA", 0.14), Oe.attack("ACQUA", (t.atk || 1200) / 1100), this.later(0.32, () => {
      this.persistentDecal(dt.frost, 6080767, t.to, 3.4, 2.2, true, 0.72), this.aftermath(t.to, "ACQUA", 4172031, 1.5);
    });
    const e = this.ground(t.from), i = this.ground(t.to), s = i.clone().sub(e).normalize(), r = z(s.z, 0, -s.x), a = 4172031;
    await this.job(0.35, (x, m) => {
      for (let d = 0; d < 10; d++) {
        const S = x * 18 + d * 0.63, M = 1.1 - x * 0.5;
        this.add.emit(e.clone().add(z(Math.cos(S) * M, x * 2 + v(0, 0.4), Math.sin(S) * M)), z(0, 1.2, 0), d % 3 ? a : 14677759, v(0.08, 0.16), 0.5, { drag: 1 });
      }
    });
    const o = new Qt(2.8, 1.8, 40, 20), l = o.attributes.position;
    for (let x = 0; x < l.count; x++) {
      const m = l.getY(x) / 1.8 + 0.5;
      l.setZ(x, Math.sin(m * Math.PI * 0.9) * 0.9 * m - m * m * 0.4), l.setY(x, (m - 0.5) * 1.8 + 0.9);
    }
    o.computeVertexNormals();
    const c = new ze({ uniforms: { t: { value: 0 }, o: { value: 0 }, c: { value: new Lt(a) } }, transparent: true, depthWrite: false, side: xe, vertexShader: "varying vec2 vUv; uniform float t; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uv.x*9.+t*6.)*.08*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }", fragmentShader: `uniform float t,o; uniform vec3 c; varying vec2 vUv; ${ss}
        void main(){ float n=fbm(vec2(vUv.x*5.,vUv.y*3.-t*2.)); float foam=smoothstep(.62,.9,n+vUv.y*.45); float edge=smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x);
          float a=(.55+.45*n)*edge*smoothstep(1.02,.7,vUv.y+ (n-.5)*.3)*o; vec3 col=mix(c*.55,c*1.2,vUv.y)+vec3(foam)*1.1; gl_FragColor=vec4(col,a); }` }), h = new tt(o, c);
    h.renderOrder = 23, this.scene.add(h), h.lookAt(h.position.clone().sub(s));
    const f = e.clone().addScaledVector(s, 0.3), u = e.distanceTo(i);
    await this.job(0.5, (x, m) => {
      const d = Pr(Math.min(1, x * 1.15));
      h.position.copy(f).addScaledVector(s, (u - 0.2) * d), h.scale.set(0.7 + 0.6 * x, 0.6 + 0.9 * x, 1), c.uniforms.o.value = Math.min(1, x * 3), c.uniforms.t.value += m;
      for (let S = 0; S < 6; S++) this.add.emit(h.position.clone().addScaledVector(r, v(-1.3, 1.3)).add(z(0, v(1.2, 2.4) * h.scale.y * 0.9, 0)), s.clone().multiplyScalar(v(1, 3)).add(z(0, v(0, 1.5), 0)), 15268863, v(0.05, 0.12), 0.6, { g: 4 });
    }), this.impactCore(t.to, a, 1.1, 0.7);
    for (let x = 0; x < 90; x++) {
      const m = z(v(-1.6, 1.6), v(2.5, 6.5), v(-1.6, 1.6));
      this.norm.emit(t.to.clone().add(z(v(-0.3, 0.3), -0.3, v(-0.3, 0.3))), m, Math.random() < 0.4 ? 16777215 : 8177919, v(0.06, 0.14), v(0.8, 1.3), { g: 9, drag: 0.3 });
    }
    const p = this.bill(t.to.clone().add(z(0, 0.6, 0)), 2.6, 12577023, 2783952, 1, 1, 2.4);
    p.scale.y = 3.4, this.job(0.7, (x, m) => {
      p.material.uniforms.o.value = 1 - x, p.material.uniforms.t.value += m * 2, p.scale.set(2.6 * (1 + x * 0.5), 3.4 * (1 + x), 1), this.face(p);
    }, () => this.kill(p));
    for (let x = 0; x < 3; x++) this.later(x * 0.15, () => {
      const m = this.decal(dt.ring, 10476799, i, 0.3, 0.9);
      this.job(0.9, (d) => {
        m.scale.setScalar(0.3 + 4 * jt(d)), m.material.opacity = 0.9 * (1 - d);
      }, () => this.kill(m));
    });
    const g = this.decal(dt.scorch, 866918, i, 3.2, 0.8, 0, false);
    this.later(0.9, () => this.fadeKill(g, 1, 0.8)), this.job(0.45, (x, m) => {
      c.uniforms.o.value = 1 - x, c.uniforms.t.value += m, h.scale.y *= 0.97, h.position.addScaledVector(s, m * 1.2);
    }, () => this.kill(h)), this.later(0.15, () => this.smoke(i, 4, 10139856, 1.4, 1.4, 0.5)), await this.wait(0.1);
  }
  tendril(t, e, i, s = 0.07) {
    const r = t.clone().lerp(e, 0.5).add(z(v(-1, 1), v(1, 2), v(-1, 1))), a = new jr([t, t.clone().lerp(r, 0.5).add(z(v(-0.4, 0.4), 0.3, v(-0.4, 0.4))), r, e]), o = new si(a, 40, s, 6, false);
    o.attributes.position;
    const l = new ze({ uniforms: { k: { value: 0 }, c: { value: new Lt(i) }, t: { value: 0 }, o: { value: 1 } }, transparent: true, depthWrite: false, blending: kt, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `uniform float k,t,o; uniform vec3 c; varying vec2 vUv; ${ss} void main(){ if(vUv.x>k) discard; float n=fbm(vec2(vUv.x*12.-t*3.,vUv.y*3.)); float tip=smoothstep(k-.08,k,vUv.x);
        vec3 col=c*(.5+n*1.4)+vec3(.9,.7,1.)*tip*1.5; gl_FragColor=vec4(col*o*(.6+.4*sin(vUv.y*6.28*2.)),1.); }` }), c = new tt(o, l);
    return c.renderOrder = 23, this.scene.add(c), c;
  }
  async fx_shadow_tendrils(t) {
    await this.windup(t.from, 10178047, "BUIO", 0.14), Oe.attack("BUIO", (t.atk || 1200) / 1100), this.later(0.34, () => {
      this.persistentDecal(dt.voidDecal, 9976063, t.to, 3.8, 2.4, true, 0.9), this.aftermath(t.to, "BUIO", 10178047, 1.7);
    });
    const e = this.ground(t.from), i = this.ground(t.to), s = t.variant === "eclipse" ? 12593256 : 10178047, r = this.decal(dt.voidDecal, 2492482, e, 0.2, 0.95, v(0, 6), false), a = this.decal(dt.ring, s, e, 0.3, 0.95);
    this.converge(t.from, 8005848, 55, 1.7, 0.32, 16728200), await this.job(0.32, (p) => {
      r.scale.setScalar(0.2 + 2.6 * jt(p)), r.rotation.z += 0.06, a.scale.setScalar(0.3 + 2.4 * jt(p)), a.material.opacity = 1 - p * 0.4;
      for (let g = 0; g < 4; g++) this.norm.emit(e.clone().add(z(v(-1, 1), v(0, 0.5), v(-1, 1))), z(v(-0.4, 0.4), v(0.4, 1.4), v(-0.4, 0.4)), 1049630, v(0.28, 0.55), 0.85);
    });
    const o = [];
    for (let p = 0; p < 7; p++) {
      const g = p % 3 === 0 ? 16724080 : p % 2 ? 10178047 : 2754634, x = this.tendril(t.from.clone().add(z(v(-0.5, 0.5), v(-0.35, 0.45), v(-0.3, 0.3))), t.to.clone().add(z(v(-0.5, 0.5), v(-0.4, 0.5), v(-0.3, 0.3))), g, v(0.055, 0.105));
      o.push({ m: x, d: p * 0.038 });
    }
    const l = new tt(new Un(0.62, 20, 16), new Gt({ color: 393486 }));
    l.position.copy(t.to), l.scale.setScalar(0.01), l.renderOrder = 23, this.scene.add(l);
    const c = new tt(new aa(0.95, 0.065, 10, 36), new Gt({ color: s, transparent: true, opacity: 0, blending: kt, depthWrite: false }));
    c.position.copy(t.to), c.rotation.x = Math.PI * 0.42, c.renderOrder = 24, this.scene.add(c), await this.job(0.48, (p, g) => {
      o.forEach((m) => {
        const d = Math.max(0, Math.min(1, (p - m.d) / 0.55));
        m.m.material.uniforms.p.value = jt(d);
      });
      const x = Math.max(0, (p - 0.35) / 0.65);
      l.scale.setScalar(0.01 + jt(x) * 1.15), c.scale.setScalar(1.8 - jt(x) * 0.95), c.material.opacity = x * 0.95, c.rotation.z += g * 5;
      for (let m = 0; m < 4; m++) {
        const d = v(0, 6.28), S = v(0.8, 2);
        this.add.emit(t.to.clone().add(z(Math.cos(d) * S, v(-0.4, 0.9), Math.sin(d) * S)), z(-Math.cos(d) * 2.2, v(0.3, 1.1), -Math.sin(d) * 2.2), Math.random() < 0.35 ? 16730248 : 12087551, v(0.07, 0.14), 0.55);
      }
    });
    const h = this.decal(dt.voidDecal, 1442600, i, 3.6, 0.95, v(0, 6), false), f = this.decal(dt.crack, 14170367, i, 3.4, 1, v(0, 6)), u = this.bill(t.to, 2.9, 13648127, 1180452, 1, 0.95, 2.2);
    this.impactCore(t.to, s, 1.25, 0.68), this.smoke(i, 7, 1180704, 1.5, 1.7, 0.75);
    for (let p = 0; p < 80; p++) {
      const g = v(0, 6.28), x = v(1.5, 5.2);
      this.add.emit(t.to.clone().add(z(v(-0.3, 0.3), v(-0.3, 0.4), v(-0.3, 0.3))), z(Math.cos(g) * x, v(0.6, 3.2), Math.sin(g) * x), p % 3 === 0 ? 16728200 : 12085503, v(0.07, 0.15), v(0.55, 1.1), { drag: 1.6 });
    }
    this.job(1.15, (p, g) => {
      l.scale.setScalar(Math.max(1e-3, (1 - p * 1.4) * 1.15)), c.scale.setScalar(0.85 + jt(p) * 3.2), c.material.opacity = (1 - p) * 0.9, c.rotation.z += g * 7, u.material.uniforms.o.value = (1 - p) * 0.95, u.material.uniforms.t.value += g * 2.4, u.scale.setScalar(2.9 + p * 1.4), this.face(u), o.forEach((x) => x.m.material.uniforms.o.value = Math.max(0, 1 - p * 1.6)), r.material.opacity = 0.95 * (1 - p), h.material.opacity = 0.95 * (1 - p), a.material.opacity = (1 - p) * 0.6, f.material.opacity = 1 - p;
    }, () => {
      o.forEach((p) => this.kill(p.m)), [l, c, u, r, h, a, f].forEach((p) => this.kill(p));
    }), await this.wait(0.14);
  }
  async fx_feral_claws(t) {
    await this.windup(t.from, 7328330, "BESTIA", 0.14), Oe.attack("BESTIA", (t.atk || 1200) / 1100), this.later(0.28, () => {
      this.persistentDecal(dt.crack, 7328330, t.to, 3, 2.1, true, 0.78), this.aftermath(t.to, "BESTIA", 7328330, 1.5);
    });
    const e = 8257354, i = t.from, s = this.ground(t.to), r = this.bill(i.clone().add(z(0, -0.1, 0)), 2.6, 4173344, 14221200, 1, 0, 2.5);
    r.scale.y = 3.4, await this.job(0.34, (c, h) => {
      r.material.uniforms.o.value = c * 0.8, r.material.uniforms.t.value += h * 3, this.face(r);
      for (let f = 0; f < 5; f++) this.add.emit(i.clone().add(z(v(-0.6, 0.6), v(-0.8, 0.6), v(-0.3, 0.3))), z(0, v(1.5, 3), 0), e, v(0.06, 0.14), 0.5, { drag: 0.5 });
    }), this.fadeKill(r, 0.5, 0.8);
    const a = [-0.6, 0.05, 0.7];
    for (let c = 0; c < 3; c++) this.later(c * 0.07, () => {
      const h = new Gt({ map: dt.slash, color: c === 1 ? 16777215 : e, transparent: true, blending: kt, depthWrite: false, side: xe }), f = new tt(new Qt(3.4, 0.85), h);
      f.position.copy(t.to).add(z(0, 0.1, 0)), f.renderOrder = 25, this.face(f), f.rotateZ(a[c] + Math.PI * 0.1), this.scene.add(f), this.shake = Math.max(this.shake, 0.45 + c * 0.1), this.lightPulse(t.to, e, 30, 0.25, c % 2);
      for (let u = 0; u < 24; u++) {
        const p = z(v(-1, 1), v(-0.3, 1), v(-1, 1)).multiplyScalar(4);
        this.add.emit(t.to.clone(), p, u % 2 ? 16777215 : e, v(0.05, 0.1), v(0.3, 0.6), { g: 5, drag: 1 });
      }
      this.job(0.35, (u) => {
        h.opacity = 1 - u * u, f.scale.set(0.4 + 0.9 * jt(Math.min(1, u * 3)), 1 - u * 0.6, 1);
      }, () => this.kill(f));
    });
    await this.wait(0.2), this.impactCore(t.to, e, 0.9, 0.8);
    const o = this.decal(dt.claws, 2759178, s, 2.4, 0.9, v(-0.4, 0.4), false), l = this.decal(dt.claws, e, s, 2.4, 0.8, o.rotation.z);
    this.job(1.2, (c) => {
      l.material.opacity = 0.8 * (1 - c);
    }, () => this.kill(l)), this.later(1, () => this.fadeKill(o, 0.9, 0.9));
    for (let c = 0; c < 26; c++) this.norm.emit(t.to.clone().add(z(v(-0.4, 0.4), v(-0.2, 0.4), v(-0.3, 0.3))), z(v(-2, 2), v(0.5, 3), v(-2, 2)), Math.random() < 0.5 ? 3828256 : 10157920, v(0.05, 0.1), v(0.8, 1.3), { g: 4, drag: 0.8 });
    await this.wait(0.08);
  }
  async shardVolley(t, e, i, s, r = 0.32) {
    const a = this.shards, o = a.count;
    a.count = Math.min(96, o + i);
    const l = [];
    for (let p = 0; p < i; p++) l.push({ s: t.clone().add(z(v(-0.6, 0.6), v(-0.3, 0.7), v(-0.4, 0.4))), e: e.clone().add(z(v(-0.35, 0.35), v(-0.4, 0.4), v(-0.25, 0.25))), d: v(0, 0.35), sc: v(0.8, 1.6) });
    const c = new Tn(), h = z(0, 1, 0), f = new le(), u = new P();
    return await this.job(r + 0.35, (p) => {
      const g = p * (r + 0.35);
      l.forEach((x, m) => {
        const d = Math.max(0, Math.min(1, (g - x.d) / r)), S = x.s.clone().lerp(x.e, Pr(d) * 0.6 + d * 0.4).add(z(0, Math.sin(d * Math.PI) * 0.3, 0));
        c.setFromUnitVectors(h, x.e.clone().sub(x.s).normalize()), u.setScalar(d > 0 ? x.sc : 1e-3), f.compose(S, c, u), a.setMatrixAt(o + m, f), d > 0 && d < 1 && this.add.emit(S, z(0, 0, 0), s, 0.12, 0.25, { s1: 0.01 });
      }), a.instanceMatrix.needsUpdate = true;
    }), () => {
      a.count = o;
    };
  }
  async fx_frost_shards(t) {
    await this.windup(t.from, 8448255, "GHIACCIO", 0.13), Oe.attack("GHIACCIO", (t.atk || 1200) / 1100);
    const e = this.ground(t.from), i = this.ground(t.to), s = i.clone().sub(e), r = s.length();
    s.normalize();
    const a = this.bill(t.from, 2.4, 15269119, 2787544, 1, 0, 2.2), o = this.decal(dt.frost, 11072767, e, 0.35, 0.85, v(0, 6));
    this.smoke(e, 5, 13167871, 1.35, 1.1, 0.32), await this.job(0.26, (A, R) => {
      this._iceMat && (this._iceMat.uniforms.uTime.value += R), a.material.uniforms.o.value = A * 0.75, a.material.uniforms.t.value += R * 2, this.face(a), o.scale.setScalar(0.35 + jt(A) * 2);
      for (let L = 0; L < 4; L++) this.snow.emit(t.from.clone().add(z(v(-1, 1), v(-0.5, 0.9), v(-0.6, 0.6))), z(v(-0.4, 0.4), v(0.1, 0.6), v(-0.4, 0.4)), L % 2 ? 16777215 : 9496831, v(0.16, 0.3), 0.75, { drag: 1.4 });
      Math.random() < 0.6 && this.stars.emit(t.from.clone().add(z(v(-0.8, 0.8), v(-0.3, 0.8), v(-0.5, 0.5))), z(0, 0.3, 0), 15268863, v(0.18, 0.32), 0.45);
    }), this.fadeKill(a, 0.4, 0.75), this.fadeKill(o, 0.4, 0.85);
    const l = this.shards, c = l.count, h = 6, f = [];
    for (let A = 0; A < h; A++) {
      const R = (A + 1) / (h + 1), L = e.clone().addScaledVector(s, r * R).add(z(v(-0.28, 0.28), 0, v(-0.28, 0.28)));
      f.push({ p: L, t: R, s: v(0.55, 0.95), r: z(v(-0.25, 0.25), v(0, 6), v(-0.25, 0.25)) });
    }
    l.count = Math.min(96, c + h), this.job(0.34, (A, R) => {
      this._iceMat && (this._iceMat.uniforms.uTime.value += R), f.forEach((E, w) => {
        if (c + w >= 96) return;
        const D = Math.max(0, Math.min(1, (A - E.t * 0.62) / 0.32));
        this.setInst(l, c + w, E.p, E.r, { x: E.s * 0.75, y: Math.max(1e-3, E.s * 1.15 * jt(D)), z: E.s * 0.75 });
      }), l.instanceMatrix.needsUpdate = true;
      const L = t.from.clone().lerp(t.to, jt(A));
      this.norm.emit(L.clone().add(z(v(-0.4, 0.4), v(-0.2, 0.4), v(-0.3, 0.3))), z(v(-0.4, 0.4), v(0.1, 0.5), v(-0.4, 0.4)), 14218495, v(0.55, 1.05), 0.85, { s1: 1.4, drag: 1.5 }), this.snow.emit(L.clone().add(z(v(-0.5, 0.5), v(-0.3, 0.5), v(-0.4, 0.4))), s.clone().multiplyScalar(1.8).add(z(v(-0.6, 0.6), v(-0.2, 0.5), v(-0.6, 0.6))), 14219519, v(0.16, 0.28), 0.65);
    });
    const u = 24, p = Math.min(96 - u, c + h);
    l.count = Math.min(96, p + u);
    const g = [];
    for (let A = 0; A < u; A++) g.push({ s: t.from.clone().add(z(v(-0.7, 0.7), v(-0.3, 0.8), v(-0.4, 0.4))), e: t.to.clone().add(z(v(-0.45, 0.45), v(-0.4, 0.5), v(-0.3, 0.3))), d: v(0, 0.22), sc: v(0.85, 1.48) });
    const x = new Tn(), m = z(0, 1, 0), d = new le(), S = new P();
    await this.job(0.56, (A, R) => {
      this._iceMat && (this._iceMat.uniforms.uTime.value += R);
      const L = A * 0.56;
      g.forEach((E, w) => {
        if (p + w >= 96) return;
        const D = Math.max(0, Math.min(1, (L - E.d) / 0.28)), H = E.s.clone().lerp(E.e, Pr(D) * 0.6 + D * 0.4).add(z(0, Math.sin(D * Math.PI) * 0.25, 0));
        x.setFromUnitVectors(m, E.e.clone().sub(E.s).normalize()), S.setScalar(D > 0 && D < 1 ? E.sc : 1e-3), d.compose(H, x, S), l.setMatrixAt(p + w, d), D > 0.05 && D < 0.95 && Math.random() < 0.45 && this.stars.emit(H, z(v(-0.2, 0.2), v(-0.1, 0.2), v(-0.2, 0.2)), 15268863, v(0.12, 0.24), 0.32);
      }), l.instanceMatrix.needsUpdate = true;
    }), this.impactCore(t.to, 4769023, 0.78, 0.58, true), this.lightPulse(t.to, 6347007, 42, 0.6, 0), this.persistentDecal(dt.frost, 12121343, t.to, 3.8, 2.5, true, 0.92), this.persistentDecal(dt.crack, 7396607, t.to, 3.4, 2.2, true, 0.85), this.aftermath(t.to, "GHIACCIO", 7396607, 1.7);
    const M = [];
    for (let A = 0; A < 16; A++) {
      const R = A / 16 * 6.28 + v(-0.1, 0.1), L = A < 4 ? v(0.22, 0.42) : v(0.5, 1.05);
      M.push({ p: i.clone().add(z(Math.cos(R) * L, 0, Math.sin(R) * L)), r: z(Math.sin(R) * 0.42, R, -Math.cos(R) * 0.42), s: A < 4 ? v(1.35, 1.85) : v(0.95, 1.45) });
    }
    const y = Math.min(96 - M.length, c + h);
    l.count = Math.min(96, y + M.length);
    const I = this.bill(t.to.clone().setY(0.85), 2.5, 4770047, 1067152, 1, 0.34, 2.1);
    this.smoke(i, 7, 13955839, 1.65, 1.6, 0.35);
    for (let A = 0; A < 55; A++) {
      const R = v(0, 6.28), L = v(0.9, 4.2);
      this.snow.emit(t.to.clone().add(z(v(-0.6, 0.6), v(-0.4, 0.8), v(-0.5, 0.5))), z(Math.cos(R) * L, v(0.4, 2.6), Math.sin(R) * L), A % 3 === 0 ? 16777215 : 8447743, v(0.24, 0.46), v(0.85, 1.45), { g: 0.8, drag: 1.4 });
    }
    for (let A = 0; A < 36; A++) {
      const R = v(0, 6.28), L = v(1.5, 5.2);
      this.stars.emit(t.to.clone().add(z(v(-0.4, 0.4), v(-0.3, 0.6), v(-0.4, 0.4))), z(Math.cos(R) * L, v(0.8, 3.4), Math.sin(R) * L), 16777215, v(0.18, 0.36), v(0.45, 0.95), { g: 2.2, drag: 1.2 });
    }
    await this.job(0.32, (A, R) => {
      this._iceMat && (this._iceMat.uniforms.uTime.value += R), M.forEach((L, E) => {
        y + E < 96 && this.setInst(l, y + E, L.p, L.r, { x: L.s * 0.8, y: L.s * 1.25 * jt(A), z: L.s * 0.8 });
      }), l.instanceMatrix.needsUpdate = true, I.material.uniforms.t.value += R * 1.8, this.face(I);
    }), this.later(0.65, () => {
      l.count = c, this.debrisBurst(t.to.clone().setY(0.5), 24, 4.8, 1.2, this.shards), this.shake = Math.max(this.shake, 0.28);
      for (let A = 0; A < 40; A++) {
        const R = v(0, 6.28), L = v(1.2, 4.6);
        this.stars.emit(t.to.clone().add(z(v(-0.6, 0.6), v(-0.5, 0.7), v(-0.4, 0.4))), z(Math.cos(R) * L, v(0.6, 3.2), Math.sin(R) * L), A % 2 ? 16777215 : 8448255, v(0.14, 0.28), v(0.5, 0.9), { g: 4.5, drag: 0.8 });
      }
    }), this.job(1.4, (A, R) => {
      this._iceMat && (this._iceMat.uniforms.uTime.value += R), I.material.uniforms.o.value = 0.82 * (1 - A), I.material.uniforms.t.value += R * 1.2, this.face(I);
    }, () => this.kill(I)), await this.wait(0.08);
  }
  async fx_dardo(t) {
    await this.windup(t.from, t.color || 10186239, t.variant === "frost" ? "GHIACCIO" : t.variant === "dawn" ? "LUCE" : "BUIO", 0.14), Oe.attack(t.variant === "frost" ? "GHIACCIO" : t.variant === "dawn" ? "LUCE" : "BUIO", (t.atk || 1200) / 1100), this.later(0.28, () => this.aftermath(t.to, t.variant === "frost" ? "GHIACCIO" : t.variant === "dawn" ? "LUCE" : "BUIO", t.color || 10186239, 1.45));
    const e = t.color, i = t.variant === "dawn", s = t.variant === "frost", r = t.to.clone().sub(t.from).normalize(), a = new tt(new Qt(1, 1), new Gt({ map: dt.runes, color: e, transparent: true, blending: kt, depthWrite: false, side: xe }));
    if (a.position.copy(t.from).addScaledVector(r, 0.55), a.lookAt(a.position.clone().add(r)), a.renderOrder = 24, this.scene.add(a), this.lightPulse(t.from, e, 20, 0.7, 1), await Promise.all([this.converge(a.position, e, 70, 1.4, 0.45), this.job(0.45, (f, u) => {
      a.scale.setScalar(1.6 * jt(f)), a.rotateZ(u * 3);
    })]), i) return this.kill(a), this.fx_alba(t);
    const o = this.bill(t.from, s ? 0.9 : 1.1, e, 16777215, 1, 1.3, 1.5);
    let l = null;
    if (s) {
      const f = this.shards;
      l = f.count, f.count = l + 1;
    }
    const c = new Tn().setFromUnitVectors(z(0, 1, 0), r), h = new le();
    await this.job(0.24, (f, u) => {
      const p = t.from.clone().lerp(t.to, Pr(f) * 0.5 + f * 0.5);
      o.position.copy(p), this.face(o), o.material.uniforms.t.value += u * 4, l != null && (h.compose(p, c, z(3, 3.4, 3)), this.shards.setMatrixAt(l, h), this.shards.instanceMatrix.needsUpdate = true);
      for (let g = 0; g < 14; g++) this.add.emit(p.clone().addScaledVector(r, -v(0, 0.4)).add(z(v(-0.06, 0.06), v(-0.06, 0.06), v(-0.06, 0.06))), r.clone().multiplyScalar(-v(0.3, 1)), g % 3 ? e : 16777215, v(0.1, 0.22), v(0.2, 0.45), { drag: 2, s1: 0.01 });
      a.material.opacity = 1 - f * 0.5;
    }), this.kill(o), l != null && (this.shards.count = l), this.fadeKill(a, 0.3), this.impactCore(t.to, e, 1.1, 0.6);
    for (let f = 0; f < 40; f++) this.add.emit(t.to.clone(), r.clone().multiplyScalar(v(2, 6)).add(z(v(-1.5, 1.5), v(-1, 1.5), v(-1.5, 1.5))), f % 2 ? e : 16777215, v(0.05, 0.11), v(0.3, 0.6), { drag: 1.5 });
    if (s) {
      const f = this.decal(dt.frost, 12579071, this.ground(t.to), 2.6, 1);
      this.job(1.3, (u) => f.material.opacity = 1 - u, () => this.kill(f)), this.debrisBurst(t.to, 0, 0, 0), this.shardVolley(t.to.clone().add(z(0, 0.3, 0)), t.to.clone().addScaledVector(r, 1.2).add(z(0, -0.6, 0)), 8, e, 0.2).then((u) => u());
    }
    await this.wait(0.08);
  }
  shaft(t, e, i, s, r, a) {
    const o = new sn(i, s, 1, 10, 1, true), l = new ze({ uniforms: { t: { value: v(0, 9) }, o: { value: 0 }, c1: { value: new Lt(r) }, c2: { value: new Lt(a) } }, transparent: true, depthWrite: false, blending: kt, side: xe, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${ss} void main(){ float n=fbm(vec2(vUv.x*6.,vUv.y*2.5-t*1.6)); float e=pow(abs(sin(vUv.x*6.2832)),.6); float f=smoothstep(0.,.25,vUv.y)*.9+.1;
        gl_FragColor=vec4(mix(c1,c2,n)*(.3+n*.9)*e*f*o,1.); }` }), c = new tt(o, l);
    return c.renderOrder = 23, this.scene.add(c), this.placeShaft(c, t, e), c;
  }
  placeShaft(t, e, i) {
    const s = e.clone().add(i).multiplyScalar(0.5);
    t.position.copy(s), t.scale.set(1, e.distanceTo(i), 1), t.quaternion.setFromUnitVectors(z(0, 1, 0), e.clone().sub(i).normalize());
  }
  async fx_alba(t) {
    await this.windup(t.from, 16770720, "LUCE", 0.14), Oe.attack("LUCE", (t.atk || 1200) / 1100), this.later(0.3, () => {
      this.persistentDecal(dt.runes, 16769168, t.to, 3.6, 2.2, true, 0.82), this.aftermath(t.to, "LUCE", 16770720, 1.6);
    });
    const e = 16761402, i = 16747040, s = 16773304, r = this.ground(t.to), a = r.clone().add(z(-0.5, 7, -0.6)), o = this.decal(dt.runes, e, r, 0.3, 0), l = this.decal(dt.ring, i, r, 0.3, 0), c = [];
    for (let d = 0; d < 7; d++) {
      const S = d / 7 * 6.283, M = r.clone().add(z(Math.cos(S) * 1.5, 0, Math.sin(S) * 1.1)), y = this.shaft(a.clone().add(z(v(-0.5, 0.5), 0, v(-0.5, 0.5))), M, 0.06, 0.3 + v(0, 0.15), i, s);
      c.push({ sh: y, a: S });
    }
    const h = this.bill(a.clone().add(z(0, -0.3, 0)), 0.1, e, i, 1, 0, 2);
    this.lightPulse(r.clone().setY(2.5), e, 14, 1.4, 1), await this.job(0.55, (d, S) => {
      const M = jt(d);
      o.scale.setScalar(0.3 + 3.6 * M), o.rotation.z += S * 1.6, o.material.opacity = M * 0.9, l.scale.setScalar(0.3 + 4.2 * M), l.material.opacity = M * 0.5, c.forEach((y) => {
        y.sh.material.uniforms.o.value = M * 0.6, y.sh.material.uniforms.t.value += S;
      }), h.scale.setScalar(2.2 * M), h.material.uniforms.o.value = M * 0.8, this.face(h);
      for (let y = 0; y < 3; y++) this.add.emit(r.clone().add(z(v(-1.6, 1.6), 0.05, v(-1.2, 1.2))), z(v(-0.1, 0.1), v(0.6, 1.6), v(-0.1, 0.1)), Math.random() < 0.4 ? s : e, v(0.05, 0.1), 1.1, { drag: 0.4 });
    });
    const f = this.shaft(a, a.clone().lerp(r, 0.02), 0.1, 0.3, i, s);
    f.material.uniforms.o.value = 1, this.shake = 0.2, await this.job(0.16, (d, S) => {
      const M = a.clone().lerp(r, Pr(d));
      this.placeShaft(f, a, M), f.material.uniforms.t.value += S * 3, c.forEach((y) => y.sh.material.uniforms.o.value = 0.6 + d * 0.5);
      for (let y = 0; y < 8; y++) this.add.emit(M.clone().add(z(v(-0.15, 0.15), v(0, 1.2), v(-0.15, 0.15))), z(0, v(-1, 1), 0), y % 2 ? e : s, v(0.08, 0.16), 0.35, { drag: 2 });
    }), this.impactCore(t.to, e, 0.95, 0.8), this.lightPulse(t.to, 16765024, 48, 0.8, 1);
    const u = this.decal(dt.star, e, r, 0.5, 1), p = this.decal(dt.scorch, 16752688, r, 2.6, 0.95), g = this.decal(dt.crack, 16765040, r, 2.8, 0.9, v(0, 6)), x = [0, 1, 2].map(() => this.decal(dt.ring, i, r, 0.3, 0.9)), m = [];
    for (const d of [1, -1]) {
      const S = new Qt(1, 0.5).translate(0.5, 0.12, 0), M = new Gt({ map: dt.wing, color: s, transparent: true, opacity: 0, blending: kt, depthWrite: false, side: xe }), y = new tt(S, M);
      y.position.copy(t.to).add(z(0, 0.15, 0)), y.renderOrder = 26, this.scene.add(y), m.push({ w: y, sgn: d });
    }
    for (let d = 0; d < 46; d++) this.norm.emit(t.to.clone().add(z(v(-0.4, 0.4), v(-0.2, 0.6), v(-0.4, 0.4))), z(v(-2.5, 2.5), v(0.8, 3.6), v(-2.5, 2.5)), Math.random() < 0.5 ? 16771488 : 16756784, v(0.07, 0.13), v(1, 1.7), { g: 1.2, drag: 1.1 });
    this.smoke(r, 4, 6965784, 1.3, 1.6, 0.6), this.job(0.75, (d, S) => {
      const M = jt(d);
      u.scale.setScalar(0.5 + 6 * M), u.rotation.z += S * 0.8, u.material.opacity = (1 - d) * 0.9, x.forEach((y, I) => {
        const A = Math.max(0, d * 1.3 - I * 0.15);
        y.scale.setScalar(0.3 + (3 + I * 1.4) * jt(Math.min(1, A))), y.material.opacity = 0.9 * Math.max(0, 1 - A);
      }), m.forEach(({ w: y, sgn: I }) => {
        this.face(y), y.scale.set(I * (0.6 + 2.8 * M), 0.6 + 2.8 * M, 1), y.material.opacity = (d < 0.15 ? d / 0.15 : 1 - (d - 0.15) / 0.85) * 0.85;
      });
      for (let y = 0; y < 3; y++) this.add.emit(t.to.clone().add(z(v(-0.6, 0.6), v(-0.5, 1), v(-0.4, 0.4))), z(v(-0.6, 0.6), v(1, 3), v(-0.3, 0.3)), e, v(0.05, 0.1), 0.8, { drag: 0.6 });
    }, () => {
      [u, ...x].forEach((d) => this.kill(d)), m.forEach(({ w: d }) => this.kill(d));
    }), this.job(1.5, (d, S) => {
      const M = 1 - jt(d);
      f.material.uniforms.o.value = 1 * M * M, f.scale.x = f.scale.z = 1 + d * 2, c.forEach((y) => {
        y.sh.material.uniforms.o.value = 1.1 * M, y.sh.material.uniforms.t.value += S;
      }), o.material.opacity = 0.9 * M, o.rotation.z += S, l.material.opacity = 0.5 * M, h.material.uniforms.o.value = 0.8 * M, this.face(h), p.material.color.setRGB(1 - d * 0.75, 0.63 - d * 0.5, 0.19 - d * 0.15), p.material.opacity = 0.95 * (1 - d * d), g.material.opacity = 0.9 * M, Math.random() < 0.7 && this.add.emit(r.clone().add(z(v(-1.2, 1.2), 0.05, v(-1, 1))), z(v(-0.2, 0.2), v(0.5, 1.3), v(-0.2, 0.2)), Math.random() < 0.5 ? i : e, v(0.04, 0.08), 1.2, { drag: 0.3 });
    }, () => {
      [o, l, p, g].forEach((d) => this.kill(d)), this.kill(f), c.forEach((d) => this.kill(d.sh)), this.kill(h);
    }), await this.wait(0.3);
  }
  async fx_onda(t) {
    await this.windup(t.from, t.color || 10178047, "BUIO", 0.14), Oe.attack("BUIO", (t.atk || 1300) / 1100), this.later(0.3, () => {
      this.persistentDecal(dt.voidDecal, t.color || 10178047, t.to, 3.8, 2.2, true, 0.85), this.aftermath(t.to, "BUIO", t.color || 10178047, 1.55);
    });
    const e = t.color, i = t.targets || [t.to], s = i.reduce((f, u) => f.add(u), z(0, 0, 0)).multiplyScalar(1 / i.length), r = t.from.clone().lerp(s, 0.35).add(z(0, 2.4, 0)), a = new tt(new Un(0.45, 24, 16), new Gt({ color: 0 }));
    a.position.copy(r), a.renderOrder = 22, this.scene.add(a);
    const o = this.bill(r, 0.1, e, 9064672, 1, 0.65, 2.5);
    this.lightPulse(r, e, 14, 1.2, 1), await this.job(0.5, (f, u) => {
      a.scale.setScalar(jt(f)), o.scale.setScalar(1.8 * jt(f)), o.material.uniforms.t.value += u * 2, o.position.copy(r).addScaledVector(this.camera.position.clone().sub(r).normalize(), -0.05), this.face(o);
      for (let p = 0; p < 6; p++) {
        const g = v(0, 6.28);
        this.add.emit(r.clone().add(z(Math.cos(g) * 0.5, Math.sin(g) * 0.5, 0)), z(Math.cos(g), Math.sin(g), 0).multiplyScalar(v(0.5, 1.5)), e, v(0.06, 0.14), 0.6, { drag: 1 });
      }
    });
    const l = new tt(new Ii(0.1, 1, 64, 1, 0, Math.PI * 1.15), new ze({ uniforms: { t: { value: 0 }, o: { value: 1 }, c: { value: new Lt(e) } }, transparent: true, depthWrite: false, blending: kt, side: xe, vertexShader: "varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `uniform float t,o; uniform vec3 c; varying vec3 vP; ${ss} void main(){ float r=length(vP.xy); float band=smoothstep(.55,.92,r)*smoothstep(1.,.93,r); float n=fbm(vec2(atan(vP.y,vP.x)*4.-t*5.,r*6.));
        gl_FragColor=vec4((c*(.35+n*.95)+vec3(.8,.6,1.)*pow(band,4.)*.18)*band*o*.8,1.); }` }));
    l.rotation.x = -Math.PI / 2, l.position.copy(this.ground(r)).setY(0.5), l.rotation.z = Math.atan2(s.x - r.x, -(s.z - r.z)) - Math.PI * 0.075 - Math.PI / 2, l.renderOrder = 24, this.scene.add(l);
    const c = this.ground(r).distanceTo(this.ground(s)) + 1.2, h = /* @__PURE__ */ new Set();
    await this.job(0.42, (f, u) => {
      const p = 0.3 + c * jt(f);
      l.scale.set(p, p, 1), l.material.uniforms.t.value += u, l.position.y = 0.4 + 0.4 * Math.sin(f * 3.14), i.forEach((g, x) => {
        !h.has(x) && this.ground(g).distanceTo(l.position.clone().setY(0)) < p && (h.add(x), this.impactCore(g, e, x ? 0.8 : 1, 0.45, true), this.smoke(this.ground(g), 3, 656400, 1.3, 1.4, 0.7));
      });
    }), i.forEach((f, u) => {
      h.has(u) || this.impactCore(f, e, 0.9, 0.45, true);
    }), this.fadeKill(l, 0.4), this.job(0.6, (f) => {
      a.scale.setScalar(1 - f), o.material.uniforms.o.value = 0.65 * (1 - f);
    }, () => {
      this.kill(a), this.kill(o);
    }), await this.wait(0.1);
  }
  async fx_velo(t) {
    await this.windup(t.from, t.color || 8448096, "BESTIA", 0.14), Oe.attack("BESTIA", (t.atk || 1100) / 1100), this.later(0.28, () => this.aftermath(t.to, "BESTIA", t.color || 8448096, 1.5));
    const e = t.color, i = this.ground(t.to), s = [];
    for (let o = 0; o < 5; o++) {
      const l = o / 5 * 6.28;
      s.push(i.clone().add(z(Math.cos(l) * 1.2, 0.1, Math.sin(l) * 0.9)));
    }
    this.converge(t.from, e, 40, 1.1, 0.35), await this.job(0.35, (o) => {
      s.forEach((l) => {
        for (let c = 0; c < 2; c++) this.add.emit(l.clone().add(z(0, o * 0.4, 0)), z(v(-0.2, 0.2), v(0.2, 0.6), v(-0.2, 0.2)), e, v(0.08, 0.16), 0.4);
      });
    }), this.shake = 0.3, this.lightPulse(i.clone().setY(1.2), 10157888, 30, 1.4, 1);
    const r = [];
    for (let o = 0; o < 9; o++) {
      const l = this.bill(t.to.clone().add(z(v(-0.7, 0.7), v(-0.6, 0.7), v(-0.4, 0.4))), v(1.4, 2.2), 9109296, 1722888, o % 3 ? 1 : 0, 0, 2.6);
      r.push({ b: l, s: l.scale.x, v: z(v(-0.2, 0.2), v(0.05, 0.25), v(-0.1, 0.1)) });
    }
    const a = this.decal(dt.scorch, 2775568, i, 3.2, 0, 0, false);
    this.impactCore(t.to, e, 0.8, 0.35), this.job(1.9, (o, l) => {
      r.forEach((c, h) => {
        const f = c.b.material.uniforms;
        f.o.value = (o < 0.15 ? o / 0.15 : 1 - Math.max(0, o - 0.55) / 0.45) * (c.b.material.blending === kt ? 0.7 : 0.55), f.t.value += l * 0.8, c.b.position.addScaledVector(c.v, l), c.b.scale.setScalar(c.s * (1 + o * 0.6)), this.face(c.b);
      }), a.material.opacity = Math.min(0.8, o * 3) * (1 - Math.max(0, o - 0.7) / 0.3);
      for (let c = 0; c < 4; c++) this.add.emit(t.to.clone().add(z(v(-1, 1), v(-0.8, 1), v(-0.6, 0.6))), z(v(-0.3, 0.3), v(-0.1, 0.4), v(-0.3, 0.3)), Math.random() < 0.5 ? 13172592 : 7328330, v(0.04, 0.09), v(0.6, 1.1), { drag: 1 });
      Math.random() < 0.3 && this.norm.emit(t.to.clone().add(z(v(-0.4, 0.4), v(-0.2, 0.4), v(-0.2, 0.2))), z(0, -0.5, 0), 4885008, 0.07, 0.9, { g: 3 });
    }, () => {
      r.forEach((o) => this.kill(o.b)), this.kill(a);
    }), await this.wait(0.35);
  }
  async fx_light_rays(t) {
    return this.fx_alba(t);
  }
  async fx_flames(t) {
    await this.windup(t.from, 16738846, "FUOCO", 0.13), Oe.attack("FUOCO", (t.atk || 1200) / 1100);
    const e = this.ground(t.to), i = this.light;
    i.color.set(16740896);
    const s = [];
    for (let o = 0; o < 4; o++) s.push({ m: this.firePlume(t.from, v(1.3, 1.9), v(1.6, 2.3), v(6.5, 9)), lag: o * 0.08, off: z(v(-0.25, 0.25), v(-0.15, 0.25), v(-0.25, 0.25)) });
    await this.job(0.4, (o, l) => {
      s.forEach((h) => {
        const f = Math.max(0, Math.min(1, (o - h.lag) / (1 - h.lag))), u = t.from.clone().lerp(t.to, jt(f)).add(h.off);
        u.y += Math.sin(f * Math.PI) * 0.35 - 0.55, h.m.position.copy(u), h.m.material.uniforms.t.value += l, h.m.material.uniforms.o.value = Math.sin(f * Math.PI) * 1.1, h.m.scale.setScalar(0.7 + Math.sin(f * Math.PI) * 0.65), this.face(h.m);
      });
      const c = t.from.clone().lerp(t.to, jt(o));
      c.y += Math.sin(o * Math.PI) * 0.35, i.position.set(c.x, Math.max(1, c.y), c.z), i.intensity = 75 * (1 - o * 0.15), this.norm.emit(c.clone().add(z(v(-0.3, 0.3), 0.35, v(-0.3, 0.3))), z(v(-0.4, 0.4), v(1.1, 2.2), v(-0.4, 0.4)), 1971472, v(0.65, 1.2), 0.95, { s1: 1.85, drag: 1.2 });
      for (let h = 0; h < 4; h++) this.sparks.emit(c.clone().add(z(v(-0.4, 0.4), v(-0.2, 0.4), v(-0.4, 0.4))), z(v(-1.4, 1.4), v(1.5, 4), v(-1.4, 1.4)), h % 2 ? 16773280 : 16742424, v(0.16, 0.3), v(0.45, 0.95), { g: -0.8, drag: 0.9 });
    }, () => s.forEach((o) => this.kill(o.m))), this.impactCore(t.to, 16734738, 0.88, 0.75, true), this.lightPulse(t.to, 16747568, 58, 0.75, 0), this.persistentDecal(dt.scorch, 1313285, t.to, 3.8, 2.6, false, 0.88), this.persistentDecal(dt.crack, 16738328, t.to, 3.5, 2.4, true, 0.92), this.aftermath(t.to, "FUOCO", 16738846, 1.85);
    const r = [{ m: this.firePlume(e.clone().add(z(0, -0.15, 0)), 2.2, 3.3, 6.2), s: 0.95 }, { m: this.firePlume(e.clone().add(z(-0.78, -0.1, 0.3)), 1.6, 2.5, 7.4), s: 0.85 }, { m: this.firePlume(e.clone().add(z(0.78, -0.1, -0.22)), 1.6, 2.6, 7.8), s: 0.86 }, { m: this.firePlume(e.clone().add(z(0.18, -0.15, 0.62)), 1.4, 2.1, 8.6), s: 0.8 }], a = this.decal(dt.ring, 16750640, e, 0.55, 0.95);
    this.smoke(e.clone().add(z(0, 1.4, 0)), 8, 1971214, 1.9, 2.1, 1.15);
    for (let o = 0; o < 60; o++) {
      const l = v(0, 6.28), c = v(1, 5.2);
      this.sparks.emit(e.clone().add(z(v(-0.7, 0.7), v(0.1, 1.3), v(-0.7, 0.7))), z(Math.cos(l) * c, v(1.6, 5.2), Math.sin(l) * c), o % 3 === 0 ? 16775368 : o % 2 ? 16750624 : 16728584, v(0.18, 0.34), v(0.55, 1.25), { g: 2.2, drag: 1.1 });
    }
    for (let o = 0; o < 40; o++) {
      const l = v(0, 6.28), c = v(0.6, 3.2);
      this.add.emit(e.clone().add(z(v(-0.9, 0.9), v(0.1, 1.6), v(-0.9, 0.9))), z(Math.cos(l) * c, v(2, 4.8), Math.sin(l) * c), o % 2 ? 16770184 : 16736784, v(0.12, 0.24), v(0.8, 1.55), { g: -1.3, drag: 1 });
    }
    await this.job(0.62, (o, l) => {
      const c = o < 0.16 ? jt(o / 0.16) : Math.pow(1 - (o - 0.16) / 0.84, 1.35);
      r.forEach((h) => {
        h.m.material.uniforms.t.value += l, h.m.material.uniforms.o.value = c * 0.68, h.m.scale.set(h.s * (1 + o * 0.28), h.s * (0.6 + c * 0.55), 1), this.face(h.m);
      }), a.scale.setScalar(0.55 + jt(o) * 4.8), a.material.opacity = (1 - o) * 0.9, Math.random() < 0.9 && this.sparks.emit(e.clone().add(z(v(-0.9, 0.9), v(0.2, 2.2), v(-0.9, 0.9))), z(v(-0.7, 0.7), v(2, 4.6), v(-0.7, 0.7)), Math.random() < 0.45 ? 16774840 : 16740376, v(0.15, 0.28), v(0.45, 0.95), { g: -1.1, drag: 0.9 }), Math.random() < 0.6 && this.norm.emit(e.clone().add(z(v(-0.9, 0.9), v(1.5, 2.8), v(-0.9, 0.9))), z(v(-0.5, 0.5), v(1.2, 2.4), v(-0.5, 0.5)), 1708557, v(0.7, 1.3), 1.3, { s1: 2.2 });
    }, () => {
      r.forEach((o) => this.kill(o.m)), this.kill(a);
    }), await this.wait(0.08);
  }
  _boltMesh(t, e, i, s = 0.07, r = 12, a = 0.42) {
    const o = [];
    for (let f = 0; f <= r; f++) {
      const u = f / r, p = t.clone().lerp(e, u);
      if (f > 0 && f < r) {
        const g = a * Math.sin(u * Math.PI);
        p.add(z(v(-g, g), v(-g * 0.7, g * 0.7), v(-g, g)));
      }
      o.push(p);
    }
    const l = new jr(o, false, "centripetal", 0.08), c = new tt(new si(l, r * 2, s, 8, false), new Gt({ color: 16777215, transparent: true, blending: kt, depthWrite: false })), h = new tt(new si(l, r * 2, s * 2.6, 8, false), new Gt({ color: i, transparent: true, blending: kt, depthWrite: false, opacity: 0.35 }));
    return c.renderOrder = 24, h.renderOrder = 23, this.scene.add(c, h), [c, h];
  }
  async fx_lightning(t) {
    await this.windup(t.from, 8448255, "ELETTRO", 0.12), Oe.attack("ELETTRO", (t.atk || 1200) / 1100);
    const e = this.ground(t.to), i = t.to.clone().add(z(v(-0.3, 0.3), 7.8, v(-0.3, 0.3))), s = 5822719, r = 3700991, a = () => {
      const h = [];
      h.push(...this._boltMesh(i, t.to, s, 0.036, 20, 0.52)), h.push(...this._boltMesh(i.clone().add(z(v(-0.5, 0.5), 0, v(-0.5, 0.5))), t.to, r, 0.024, 16, 0.62)), h.push(...this._boltMesh(t.from, t.to, s, 0.028, 16, 0.42));
      for (let f = 0; f < 6; f++) {
        const u = v(0.18, 0.82), p = i.clone().lerp(t.to, u), g = p.clone().add(z(v(-2.4, 2.4), v(-2, -0.3), v(-2, 2)));
        h.push(...this._boltMesh(p, g, s, 0.018, 10, 0.38));
      }
      for (let f = 0; f < 4; f++) {
        const u = f / 4 * 6.28 + v(-0.45, 0.45), p = e.clone().add(z(Math.cos(u) * v(1.8, 3.2), 0.14, Math.sin(u) * v(1.8, 3.2)));
        h.push(...this._boltMesh(e.clone().setY(0.18), p, s, 0.02, 10, 0.28));
      }
      return h;
    };
    let o = a();
    this.impactCore(t.to, s, 0.85, 0.82, true), this.lightPulse(t.to, 15268863, 115, 0.32, 0), this.lightPulse(i.clone().setY(3.5), r, 80, 0.35, 1), this.persistentDecal(dt.crack, 8450303, t.to, 3.7, 2.2, true, 0.92), this.persistentDecal(dt.scorch, 790556, t.to, 3.2, 2.3, false, 0.85), this.aftermath(t.to, "ELETTRO", s, 1.65);
    const l = this.decal(dt.ring, s, e, 0.6, 1);
    for (let h = 0; h < 65; h++) {
      const f = v(0, 6.28), u = v(2.2, 7.2);
      this.sparks.emit(t.to.clone().add(z(v(-0.3, 0.3), v(-0.2, 0.5), v(-0.3, 0.3))), z(Math.cos(f) * u, v(1.2, 5), Math.sin(f) * u), h % 3 === 0 ? 16777215 : s, v(0.16, 0.3), v(0.35, 0.85), { g: 7.2, drag: 0.5 });
    }
    for (let h = 0; h < 28; h++) this.stars.emit(t.to.clone().add(z(v(-0.9, 0.9), v(0, 2), v(-0.9, 0.9))), z(v(-1, 1), v(0.5, 2.2), v(-1, 1)), 15268863, v(0.2, 0.38), v(0.3, 0.65));
    this.smoke(e, 5, 1580076, 1.35, 1.3, 0.8);
    let c = 0;
    await this.job(0.48, (h, f) => {
      c += f, c >= 0.075 && h < 0.82 && (c = 0, o.forEach((p) => this.kill(p)), o = a(), h > 0.32 && h < 0.52 && (this.shake = Math.max(this.shake, 0.55), this.lightPulse(t.to, 16777215, 95, 0.2, 0)));
      const u = h < 0.55 ? 0.85 + Math.sin(h * 45) * 0.15 : Math.pow(1 - (h - 0.55) / 0.45, 1.5);
      o.forEach((p, g) => p.material.opacity = u * (g % 2 === 0 ? 1 : 0.35)), l.scale.setScalar(0.6 + jt(h) * 4.8), l.material.opacity = (1 - h) * 0.9;
    }, () => {
      o.forEach((h) => this.kill(h)), this.kill(l);
    }), await this.wait(0.08);
  }
  async fx_whirlwind(t) {
    await this.windup(t.from, 10481880, "VENTO", 0.14), Oe.attack("VENTO", (t.atk || 1200) / 1100), this.later(0.28, () => {
      this.persistentDecal(dt.shockwave, 10481880, t.to, 3.4, 2.1, true, 0.7), this.aftermath(t.to, "VENTO", 10481880, 1.6);
    });
    const e = 10481880, i = 15269880, s = this.ground(t.to);
    this.converge(t.from, e, 45, 1.6, 0.3, i);
    const r = new tt(new sn(1.5, 0.28, 3.6, 28, 1, true), new ze({ uniforms: { t: { value: 0 }, o: { value: 0 }, c1: { value: new Lt(e) }, c2: { value: new Lt(i) } }, transparent: true, depthWrite: false, blending: kt, side: xe, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${ss}
          void main(){ float sw=fbm(vec2(vUv.x*8.+vUv.y*5.-t*6., vUv.y*4.-t*2.));
            float band=smoothstep(.35,.85,sw)*smoothstep(0.,.18,vUv.y)*smoothstep(1.,.78,vUv.y);
            gl_FragColor=vec4(mix(c1,c2,band)*band*o*1.35, 1.); }` }));
    r.position.copy(this.ground(t.from)).setY(1.7), r.renderOrder = 23, this.scene.add(r);
    const a = [];
    for (let l = 0; l < 3; l++) {
      const c = new tt(new Qt(2.6, 0.42), new Gt({ map: dt.slash, color: l === 1 ? i : e, transparent: true, blending: kt, depthWrite: false, side: xe, opacity: 0 }));
      c.position.copy(t.to), c.rotation.set(v(-0.3, 0.3), v(0, 3), (l - 1) * 0.55), c.renderOrder = 24, this.scene.add(c), a.push(c);
    }
    await this.job(0.48, (l, c) => {
      const h = this.ground(t.from).lerp(s, jt(l));
      r.position.set(h.x, 1.7, h.z), r.rotation.y += c * 11, r.material.uniforms.t.value += c * 2.5, r.material.uniforms.o.value = Math.sin(l * 3.14) * 1.1;
      for (let f = 0; f < 6; f++) {
        const u = l * 16 + f * 1.05, p = 0.4 + f % 3 * 0.35;
        this.add.emit(z(h.x + Math.cos(u) * p, v(0.2, 2.6), h.z + Math.sin(u) * p), z(-Math.sin(u) * 2.5, v(1, 2.5), Math.cos(u) * 2.5), Math.random() < 0.4 ? i : e, v(0.07, 0.15), 0.45);
      }
    }), this.impactCore(t.to, e, 1.2, 0.5), this.lightPulse(t.to, e, 45, 0.5, 1);
    const o = this.decal(dt.ring, e, s, 0.7, 1);
    await this.job(0.45, (l, c) => {
      r.position.set(s.x, 1.7 + l * 0.8, s.z), r.scale.set(1 + l * 0.7, 1 + l * 0.3, 1 + l * 0.7), r.rotation.y += c * 14, r.material.uniforms.o.value = (1 - l) * 1, r.material.uniforms.t.value += c * 3, o.scale.setScalar(0.7 + jt(l) * 4.2), o.material.opacity = 1 - l, a.forEach((h, f) => {
        h.material.opacity = Math.sin(l * 3.14), h.scale.setScalar(0.7 + l * 0.9), h.rotation.z += c * (f % 2 ? 4 : -4);
      });
    }, () => {
      this.kill(r), this.kill(o), a.forEach((l) => this.kill(l));
    }), await this.wait(0.12);
  }
  async fx_void_strike(t) {
    await this.windup(t.from, 12091647, "BUIO", 0.14), Oe.attack("BUIO", (t.atk || 1200) / 1100), this.later(0.28, () => {
      this.persistentDecal(dt.voidDecal, 11563263, t.to, 3.3, 2.2, true, 0.82), this.aftermath(t.to, "BUIO", 12091647, 1.55);
    });
    const e = t.color || 12103880, i = 5781672, s = this.ground(t.to);
    this.converge(t.to, i, 65, 2.2, 0.35, 16777215);
    const r = new tt(new Un(0.55, 20, 16), new Gt({ color: 328202 }));
    r.position.copy(t.to), r.scale.setScalar(0.01), r.renderOrder = 23, this.scene.add(r);
    const a = this.bill(t.to, 0.1, 14735615, i, 1, 0.9, 2.2), o = this.decal(dt.runes, e, s, 2.6, 0);
    await this.job(0.38, (h, f) => {
      const u = jt(h);
      r.scale.setScalar(u), a.scale.setScalar(2 * u), a.material.uniforms.t.value += f * 3, this.face(a), o.material.opacity = u * 0.85, o.rotation.z -= f * 2.4;
    });
    const l = new tt(new Qt(3.4, 0.6), new Gt({ map: dt.slash, color: 15788287, transparent: true, blending: kt, depthWrite: false, side: xe }));
    l.position.copy(t.to), l.rotation.z = 0.55, l.renderOrder = 25, this.scene.add(l), this.impactCore(t.to, e, 1.25, 0.6), this.lightPulse(t.to, i, 50, 0.55, 1);
    const c = this.decal(dt.crack, i, s, 3.2, 1);
    await this.job(0.5, (h, f) => {
      r.scale.setScalar(Math.max(0.01, 1 - h * 1.6)), a.scale.setScalar(2 + h * 2.4), a.material.uniforms.o.value = 0.9 * (1 - h), this.face(a), l.scale.set(1 + h * 0.6, Math.max(0.05, 1 - h * 0.9), 1), l.material.opacity = 1 - h, o.material.opacity = 0.85 * (1 - h), o.rotation.z += f * 3, c.material.opacity = 1 - h;
    }, () => {
      this.kill(r), this.kill(a), this.kill(l), this.kill(o), this.kill(c);
    }), await this.wait(0.12);
  }
  async fx_strike(t) {
    return this.fx_void_strike(t);
  }
  async fx_toxic_cloud(t) {
    await this.windup(t.from, 7923768, "BESTIA", 0.14), Oe.attack("BESTIA", (t.atk || 1200) / 1100);
    const e = 7923768, i = this.ground(t.to), s = [];
    for (let l = 0; l < 6; l++) {
      const c = l / 6 * 6.28;
      s.push(i.clone().add(z(Math.cos(c) * 1.25, 0.1, Math.sin(c) * 1)));
    }
    await this.job(0.3, (l) => {
      const c = t.from.clone().lerp(t.to, jt(l));
      c.y += Math.sin(l * Math.PI) * 0.65, this.puff(c, z(v(-0.4, 0.4), v(0.2, 0.8), v(-0.4, 0.4)), Math.random() < 0.5 ? 10420016 : 3708952, 0.35, 1.15, 0.45, true, 0.75);
      for (let h = 0; h < 3; h++) this.add.emit(c.clone().add(z(v(-0.2, 0.2), v(-0.2, 0.2), v(-0.2, 0.2))), z(v(-1, 1), v(0.2, 1.5), v(-1, 1)), 13172560, v(0.06, 0.12), 0.45, { g: 3.5 });
    }), this.impactCore(t.to, e, 1.05, 0.45), this.lightPulse(i.clone().setY(1.1), 9109296, 50, 1.2, 0), this.persistentDecal(dt.scorch, 2381836, t.to, 3.6, 2.5, false, 0.85), this.persistentDecal(dt.ring, 10420024, t.to, 3.2, 2.2, true, 0.78);
    const r = [];
    for (let l = 0; l < 11; l++) {
      const c = this.bill(t.to.clone().add(z(v(-0.9, 0.9), v(-0.5, 0.9), v(-0.6, 0.6))), v(1.5, 2.4), 10420024, 1458696, l % 3 ? 1 : 0, 0, 2.6);
      r.push({ b: c, s: c.scale.x, v: z(v(-0.25, 0.25), v(0.1, 0.35), v(-0.2, 0.2)) });
    }
    const a = [], o = new Un(0.14, 10, 8);
    for (let l = 0; l < 12; l++) {
      const c = new Gt({ color: l % 2 ? 13172576 : 6477864, transparent: true, opacity: 0.88 }), h = new tt(o, c);
      h.position.set(i.x + v(-1.4, 1.4), 0.08, i.z + v(-1.2, 1.2)), h.renderOrder = 22, this.scene.add(h), a.push({ m: h, vy: v(0.6, 1.6), phase: v(0, 1), sc: v(0.6, 1.5) });
    }
    this.job(1.65, (l, c) => {
      r.forEach((h) => {
        const f = h.b.material.uniforms;
        f.o.value = (l < 0.16 ? l / 0.16 : 1 - Math.max(0, l - 0.55) / 0.45) * (h.b.material.blending === kt ? 0.72 : 0.6), f.t.value += c * 1.1, h.b.position.addScaledVector(h.v, c), h.b.scale.setScalar(h.s * (1 + l * 0.55)), this.face(h.b);
      }), a.forEach((h) => {
        const f = (l * 2.2 + h.phase) % 1;
        h.m.position.y = 0.08 + f * 1.4, h.m.scale.setScalar(h.sc * (f < 0.85 ? 0.5 + f * 0.9 : Math.max(0.01, (1 - f) * 6))), h.m.material.opacity = (1 - l) * 0.85;
      }), Math.random() < 0.8 && this.add.emit(t.to.clone().add(z(v(-1.2, 1.2), v(-0.5, 1.1), v(-0.8, 0.8))), z(v(-0.4, 0.4), v(0.2, 0.9), v(-0.4, 0.4)), Math.random() < 0.5 ? 13696864 : 6346784, v(0.05, 0.11), 0.8);
    }, () => {
      r.forEach((l) => this.kill(l.b)), a.forEach((l) => this.kill(l.m));
    }), await this.wait(0.25);
  }
  async fx_steel_slash(t) {
    await this.windup(t.from, 14215423, "TERRA", 0.12), Oe.attack("TERRA", (t.atk || 1200) / 1100);
    const e = 14216447, i = 16758856;
    this.ground(t.to);
    const s = [this.slashRibbon(t.to, 2.1, 8960255, 16777215, 0.35, 0.2, 0.65), this.slashRibbon(t.to, 2.2, 13165823, 16777215, -0.35, -0.2, -0.75), this.slashRibbon(t.to, 2.4, 16765040, 16777215, 0.1, 0, 0.05)];
    await this.job(0.36, (r) => {
      s.forEach((a, o) => {
        const l = Math.max(0, Math.min(1, (r - o * 0.16) / 0.52));
        a.material.uniforms.p.value = l * 1.15, a.material.uniforms.o.value = l > 0 && l < 1 ? Math.sin(l * Math.PI) * 1.15 : 0, a.scale.setScalar(0.85 + l * 0.4);
      });
    }), this.impactCore(t.to, e, 1.15, 0.62), this.lightPulse(t.to, 16777215, 75, 0.35, 0), this.persistentDecal(dt.crack, 12638448, t.to, 3, 2, true, 0.85);
    for (let r = 0; r < 70; r++) {
      const a = v(0, 6.28), o = v(2.5, 7.5);
      this.add.emit(t.to.clone().add(z(v(-0.3, 0.3), v(-0.2, 0.4), v(-0.3, 0.3))), z(Math.cos(a) * o, v(0.8, 4.5), Math.sin(a) * o), r % 3 === 0 ? 16777215 : r % 2 ? i : 16740384, v(0.045, 0.1), v(0.4, 0.9), { g: 8.5, drag: 0.4 });
    }
    this.job(0.35, (r) => s.forEach((a) => a.material.uniforms.o.value = (1 - r) * 0.5), () => s.forEach((r) => this.kill(r))), await this.wait(0.1);
  }
  async fx_bone_quake(t) {
    await this.windup(t.from, 15259824, "TERRA", 0.14), Oe.attack("TERRA", (t.atk || 1200) / 1100);
    const e = this.ground(t.from), i = this.ground(t.to), s = i.clone().sub(e), r = s.length();
    s.normalize();
    const a = 15259832, o = this.spikes, l = [];
    for (let h = 0; h < 7; h++) {
      const f = (h + 1) / 8;
      l.push({ p: e.clone().addScaledVector(s, r * f).add(z(v(-0.25, 0.25), 0, v(-0.25, 0.25))), t: f, h: 0.5 + f * 0.65, r: z(v(-0.3, 0.3), v(0, 6), v(-0.3, 0.3)) });
    }
    o.count = l.length, await this.job(0.36, (h) => {
      l.forEach((f, u) => {
        const p = Math.max(0, Math.min(1, (h - f.t * 0.7) / 0.28));
        this.setInst(o, u, f.p, f.r, { x: 0.7, y: Math.max(1e-3, f.h * jt(p)), z: 0.7 }), p > 0.2 && p < 0.9 && Math.random() < 0.4 && this.norm.emit(f.p.clone().setY(0.2), z(v(-0.5, 0.5), v(0.5, 1.5), v(-0.5, 0.5)), 14208180, 0.22, 0.6);
      }), o.instanceMatrix.needsUpdate = true;
    });
    const c = [];
    for (let h = 0; h < 10; h++) {
      const f = h / 10 * 6.28;
      c.push({ p: i.clone().add(z(Math.cos(f) * v(0.35, 0.85), 0, Math.sin(f) * v(0.35, 0.85))), r: z(Math.sin(f) * 0.5, f, -Math.cos(f) * 0.5), h: v(1, 1.8) });
    }
    o.count = Math.min(24, l.length + c.length), this.impactCore(t.to, a, 1.2, 0.75), this.debrisBurst(t.to.clone().setY(0.35), 42, 5.5, 1.45), this.smoke(i, 7, 4735032, 1.6, 1.7, 0.75), this.persistentDecal(dt.crack, 15259824, t.to, 3.6, 2.3, true, 0.88), this.persistentDecal(dt.scorch, 1709586, t.to, 3.2, 2.3, false, 0.8);
    for (let h = 0; h < 45; h++) this.add.emit(i.clone().add(z(v(-0.7, 0.7), v(0, 1.1), v(-0.7, 0.7))), z(v(-2.2, 2.2), v(1.6, 4.4), v(-2.2, 2.2)), h % 2 ? 16774360 : 10186984, v(0.06, 0.12), v(0.5, 1), { g: 4.5 });
    await this.job(0.18, (h) => {
      c.forEach((f, u) => {
        l.length + u < 24 && this.setInst(o, l.length + u, f.p, f.r, { x: 0.95, y: f.h * jt(h), z: 0.95 });
      }), o.instanceMatrix.needsUpdate = true;
    }), this.job(1.3, (h) => {
      const f = h < 0.5 ? 1 : 1 - jt((h - 0.5) / 0.5);
      l.forEach((u, p) => this.setInst(o, p, u.p.clone().setY(-(1 - f) * 0.5), u.r, { x: 0.7, y: Math.max(1e-3, u.h * f), z: 0.7 })), c.forEach((u, p) => {
        l.length + p < 24 && this.setInst(o, l.length + p, u.p.clone().setY(-(1 - f) * 0.8), u.r, { x: 0.95, y: Math.max(1e-3, u.h * f), z: 0.95 });
      }), o.instanceMatrix.needsUpdate = true;
    }, () => {
      o.count = 0;
    });
  }
  async fx_mutation(t, e = 10178047) {
    const i = this.ground(t), s = this.decal(dt.runes, e, i, 3.6, 0), r = this.decal(dt.ring, 16777215, i, 2.2, 0);
    this.lightPulse(t, e, 55, 1.2, 0), this.converge(t, e, 70, 2.2, 0.45, 16777215), await this.job(0.55, (a, o) => {
      s.material.opacity = Math.min(1, a * 2.4), s.rotation.z += o * 3.2, s.scale.setScalar(0.8 + jt(a) * 2.8), r.material.opacity = Math.sin(a * 3.14), r.rotation.z -= o * 4, r.scale.setScalar(3.2 * (1 - a * 0.5));
      for (let l = 0; l < 6; l++) {
        const c = a * 14 + l * 1.05, h = 1.2 * (1 - a * 0.5);
        this.add.emit(z(i.x + Math.cos(c) * h, a * 2.4, i.z + Math.sin(c) * h), z(-Math.cos(c) * 0.6, 1.8, -Math.sin(c) * 0.6), l % 2 ? 16777215 : e, v(0.09, 0.18), 0.55);
      }
    }), this.impactCore(t, e, 1.4, 0.55), this.shockwave(i, e, 4.6, 0.8), this.shockwave(i, 16777215, 3.2, 0.55), this.fadeKill(s, 0.65), this.fadeKill(r, 0.35);
  }
  async fx_arcano(t, e, i = 11567359) {
    const s = this.ground(t), r = this.decal(dt.runes, i, s.clone().setY(0.35), 2.4, 0);
    this.lightPulse(t, i, 42, 0.8, 0);
    const a = e && e.distanceTo(t) > 0.3, o = a ? this.tendril(t.clone().setY(0.8), e.clone(), i, 0.085) : null;
    await this.job(0.48, (c, h) => {
      r.material.opacity = Math.sin(c * 3.14) * 1.1, r.rotation.z += h * 3.5, r.scale.setScalar(0.8 + jt(c) * 1.8), o && (o.material.uniforms.k.value = Math.min(1, c * 1.5), o.material.uniforms.t.value += h * 3);
      for (let f = 0; f < 4; f++) {
        const u = a ? t.clone().lerp(e, c) : t.clone();
        this.add.emit(u.add(z(v(-0.4, 0.4), v(0, 0.6), v(-0.4, 0.4))), z(v(-0.5, 0.5), v(1, 2.5), v(-0.5, 0.5)), Math.random() < 0.4 ? 16777215 : i, v(0.07, 0.16), 0.55);
      }
    });
    const l = e || t;
    this.flash(l, i, 2.8), this.shockwave(this.ground(l), i, 3.4, 0.65), this.fadeKill(r, 0.4), o && this.fadeKill(o, 0.35);
  }
  async fx_insidia(t, e = 12591176) {
    const i = this.ground(t), s = this.decal(dt.runes, e, i, 2.8, 1), r = this.decal(dt.ring, 16732272, i, 0.5, 1);
    this.lightPulse(t, e, 55, 0.75, 1), this.shake = Math.max(this.shake, 0.4);
    const a = [];
    for (let o = 0; o < 6; o++) {
      const l = o / 6 * 6.283, c = new tt(new An(0.14, 1.3, 4), new Gt({ color: o % 2 ? e : 16736384, transparent: true, blending: kt, depthWrite: false }));
      c.position.set(i.x + Math.cos(l) * 0.9, 0.6, i.z + Math.sin(l) * 0.9), c.rotation.z = Math.cos(l) * 0.45, c.rotation.x = -Math.sin(l) * 0.45, c.renderOrder = 23, this.scene.add(c), a.push({ m: c, a: l });
    }
    for (let o = 0; o < 60; o++) {
      const l = v(0, 6.28), c = v(1.5, 4.5);
      this.add.emit(i.clone().setY(0.3), z(Math.cos(l) * c, v(1, 4), Math.sin(l) * c), Math.random() < 0.4 ? 16777215 : e, v(0.07, 0.16), 0.6);
    }
    await this.job(0.55, (o, l) => {
      s.rotation.z -= l * 4, s.scale.setScalar(1 + jt(o) * 2.2), s.material.opacity = 1 - o, r.scale.setScalar(0.5 + jt(o) * 3.8), r.material.opacity = 1 - o, a.forEach((c) => {
        const h = 0.9 - o * 0.65;
        c.m.position.set(i.x + Math.cos(c.a) * h, 0.5 + o * 0.6, i.z + Math.sin(c.a) * h), c.m.material.opacity = 1 - o;
      });
    }, () => {
      this.kill(s), this.kill(r), a.forEach((o) => this.kill(o.m));
    });
  }
  async fx_reliquia(t, e, i = 7393535) {
    const s = this.ground(e), r = this.tendril(t.clone().setY(0.25), e.clone(), i, 0.06), a = this.decal(dt.runes, i, s.clone().setY(0.05), 2.2, 0);
    this.lightPulse(e, i, 38, 0.7, 0), await this.job(0.55, (o, l) => {
      r.material.uniforms.k.value = Math.min(1, o * 1.6), r.material.uniforms.t.value += l * 3, a.material.opacity = Math.sin(o * 3.14), a.rotation.z += l * 4.5, a.scale.setScalar(0.6 + jt(o) * 1.8);
      for (let c = 0; c < 4; c++) {
        const h = o * 12 + c * 1.57;
        this.add.emit(z(s.x + Math.cos(h) * 0.9, 0.5 + o * 1.2, s.z + Math.sin(h) * 0.9), z(0, 1, 0), c % 2 ? 16777215 : i, v(0.07, 0.14), 0.5);
      }
    }), this.flash(e, i, 2.5), this.shockwave(s, i, 2.6, 0.55), this.fadeKill(r, 0.35), this.fadeKill(a, 0.35);
  }
  async fx_formula_load(t, e, i = 10186239) {
    const s = this.ground(t), r = this.ground(e), a = this.decal(dt.runes, i, s, 2.6, 0), o = this.decal(dt.runes, i, r, 1.8, 0), l = this.tendril(r.clone().setY(0.3), t.clone(), i, 0.07);
    this.lightPulse(t, i, 40, 0.8, 0), await this.job(0.55, (c, h) => {
      a.material.opacity = Math.sin(c * 3.14), a.rotation.z += h * 3.5, o.material.opacity = Math.sin(c * 3.14), o.rotation.z -= h * 3.5, l.material.uniforms.k.value = Math.min(1, c * 1.5), l.material.uniforms.t.value += h * 3;
      for (let f = 0; f < 4; f++) {
        const u = r.clone().lerp(t, Math.min(1, c * 1.2));
        this.add.emit(u.add(z(v(-0.3, 0.3), v(0.1, 0.5), v(-0.3, 0.3))), z(0, 1.2, 0), Math.random() < 0.4 ? 16777215 : i, v(0.06, 0.13), 0.5);
      }
    }), this.flash(t, i, 2.6), this.fadeKill(a, 0.4), this.fadeKill(o, 0.4), this.fadeKill(l, 0.4);
  }
  async fx_terreno(t = 7328330, e = z(0, 0, 0)) {
    const i = this.decal(dt.ring, t, z(0, 0.04, 0), 0.8, 1), s = this.decal(dt.runes, t, z(0, 0.03, 0), 5.5, 0);
    this.lightPulse(z(0, 3.2, 0), t, 55, 1.1, 0), this.shake = Math.max(this.shake, 0.28), await this.job(0.75, (r, a) => {
      i.scale.setScalar(0.8 + jt(r) * 11.5), i.material.opacity = (1 - r) * 0.9, s.material.opacity = Math.sin(r * 3.14) * 0.55, s.rotation.z += a * 1.2;
      for (let o = 0; o < 8; o++) this.add.emit(z(v(-3.8, 3.8), 0.1, v(-2.8, 2.8)), z(v(-0.2, 0.2), v(1.2, 2.8), v(-0.2, 0.2)), Math.random() < 0.35 ? 16777215 : t, v(0.08, 0.18), 0.9);
    }, () => {
      this.kill(i), this.kill(s);
    });
  }
  fx_heal(t) {
    const e = this.ground(t), i = this.decal(dt.ring, 7405464, e, 0.7, 0.9);
    this.lightPulse(t, 9502634, 30, 0.6, 1);
    for (let s = 0; s < 42; s++) {
      const r = v(0, 6.28), a = v(0.15, 1);
      this.add.emit(z(e.x + Math.cos(r) * a, v(0.1, 0.8), e.z + Math.sin(r) * a), z(v(-0.2, 0.2), v(1.4, 3.2), v(-0.2, 0.2)), s % 3 === 0 ? 16774320 : 7405464, v(0.07, 0.16), v(0.6, 1.1));
    }
    this.job(0.75, (s) => {
      i.scale.setScalar(0.7 + jt(s) * 2.6), i.material.opacity = 0.9 * (1 - s);
    }, () => this.kill(i));
  }
  fx_damage(t, e = 16721976) {
    this.flash(t, e, 2.6), this.shockwave(this.ground(t), e, 2.4, 0.45), this.shake = Math.max(this.shake, 0.32);
    for (let i = 0; i < 36; i++) {
      const s = v(0, 6.28), r = v(1.5, 4.5);
      this.add.emit(t.clone(), z(Math.cos(s) * r, v(0.5, 3.5), Math.sin(s) * r), i % 3 === 0 ? 16777215 : e, v(0.07, 0.16), 0.5, { g: 3 });
    }
  }
  async fx_ritual(t, e = 14262527) {
    const i = this.ground(t), s = this.decal(dt.runes, 16769680, i, 3.2, 0), r = this.decal(dt.ring, e, i, 1.2, 0);
    this.lightPulse(t.clone().setY(1.4), 16769680, 70, 1.1, 0), this.shake = Math.max(this.shake, 0.38), Oe && Oe.playSummon && Oe.playSummon("LUCE"), await this.job(0.82, (a, o) => {
      s.material.opacity = Math.sin(a * 3.14) * 0.95, s.rotation.z += o * 3.2, r.scale.setScalar(1.2 + jt(a) * 3.6), r.material.opacity = (1 - a) * 0.95;
      for (let l = 0; l < 10; l++) {
        const c = v(0, 6.28), h = v(0.25, 1.35 * (1 - a * 0.5));
        this.add.emit(z(i.x + Math.cos(c) * h, 0.1 + a * 0.5, i.z + Math.sin(c) * h), z(0, v(2.4, 5.2), 0), l % 2 ? 16769680 : e, v(0.08, 0.2), 0.75);
      }
    }), this.flash(t.clone().setY(1.1), 16773296, 3.2), this.shockwave(i, e, 3.4, 0.55), this.fadeKill(s, 0.35), this.fadeKill(r, 0.3);
  }
  async fx_fusion(t, e, i, s = 11555071) {
    const r = this.ground(t || i), a = this.ground(e || i), o = this.ground(i), l = this.decal(dt.runes, s, o, 3.6, 0), c = this.tendril(r.clone().setY(0.7), o.clone().setY(0.9), 16738864, 0.11), h = this.tendril(a.clone().setY(0.7), o.clone().setY(0.9), s, 0.11);
    this.lightPulse(o.clone().setY(1.2), s, 75, 1, 0), this.shake = Math.max(this.shake, 0.42), Oe && Oe.playSummon && Oe.playSummon("BUIO"), await this.job(0.85, (f, u) => {
      l.material.opacity = Math.sin(f * 3.14) * 0.95, l.rotation.z -= u * 5.2, c.material.uniforms.k.value = Math.min(1, f * 1.4), c.material.uniforms.t.value += u * 4, h.material.uniforms.k.value = Math.min(1, f * 1.4), h.material.uniforms.t.value += u * 4;
      for (let p = 0; p < 12; p++) {
        const g = f * 12 + p * 0.52, x = Math.max(0.08, (1 - f) * 1.8);
        this.add.emit(z(o.x + Math.cos(g) * x, 0.25 + f * 1.4, o.z + Math.sin(g) * x), z(-Math.sin(g) * 1.8, 1.8, Math.cos(g) * 1.8), p % 2 ? 16740416 : s, v(0.09, 0.22), 0.65);
      }
    }), this.flash(o.clone().setY(1), 16777215, 3.4), this.shockwave(o, s, 3.8, 0.6), this.fadeKill(l, 0.35), this.fadeKill(c, 0.3), this.fadeKill(h, 0.3);
  }
}
const iu = { radura_alba: { name: "Radura dell'Alba", bg: 1708814, fog: 2497041, fogDensity: 0.022, hemiSky: 16766880, hemiGnd: 2759182, hemiInt: 1.5, sunCol: 16762480, sunInt: 1.85, rimCol: 16770216, rimInt: 1.1, trimCol: 15120476, style: "dawn", particle: { col: 16768922, mode: "drift", speed: 0.35 } }, via_pellegrino: { name: "Via del Pellegrino", bg: 724250, fog: 1185322, fogDensity: 0.026, hemiSky: 9348312, hemiGnd: 1315362, hemiInt: 1.35, sunCol: 12768511, sunInt: 1.45, rimCol: 14411519, rimInt: 1.35, trimCol: 10138344, style: "twilight", particle: { col: 13162751, mode: "drift", speed: 0.28 } }, cripta_scribi: { name: "Cripta degli Scribi", bg: 591626, fog: 1314314, fogDensity: 0.032, hemiSky: 12094032, hemiGnd: 1182214, hemiInt: 1.15, sunCol: 16757591, sunInt: 1.55, rimCol: 16764792, rimInt: 1.25, trimCol: 13933128, style: "crypt", particle: { col: 16764016, mode: "rise", speed: 0.25 } }, valbruma: { name: "Valbruma", bg: 1117722, fog: 1840936, fogDensity: 0.028, hemiSky: 10917064, hemiGnd: 1906196, hemiInt: 1.35, sunCol: 16760171, sunInt: 1.55, rimCol: 12886271, rimInt: 1.15, trimCol: 13212760, style: "gothic", particle: { col: 16765064, mode: "drift", speed: 0.26 } }, ossario_campane: { name: "Ossario delle Campane", bg: 1446930, fog: 2367515, fogDensity: 0.029, hemiSky: 14076600, hemiGnd: 2235156, hemiInt: 1.3, sunCol: 15119480, sunInt: 1.5, rimCol: 16764816, rimInt: 1.1, trimCol: 13149298, style: "bone", particle: { col: 15063750, mode: "fall", speed: 0.25 } }, sagrato_occhio: { name: "Sagrato dell'Occhio", bg: 919580, fog: 1576494, fogDensity: 0.025, hemiSky: 11041023, hemiGnd: 923688, hemiInt: 1.4, sunCol: 13213951, sunInt: 1.5, rimCol: 5828863, rimInt: 1.5, trimCol: 7006463, style: "arcane", particle: { col: 7402239, mode: "rise", speed: 0.42 } }, porto_brina: { name: "Porto di Brina", bg: 529182, fog: 1057332, fogDensity: 0.027, hemiSky: 10410239, hemiGnd: 793126, hemiInt: 1.45, sunCol: 13430527, sunInt: 1.65, rimCol: 7919871, rimInt: 1.4, trimCol: 8312063, style: "frost", particle: { col: 14218495, mode: "fall", speed: 0.65 } }, bosco_forche: { name: "Bosco delle Forche", bg: 331788, fog: 728341, fogDensity: 0.03, hemiSky: 6600842, hemiGnd: 529420, hemiInt: 1.3, sunCol: 9627312, sunInt: 1.4, rimCol: 5963672, rimInt: 1.35, trimCol: 5822600, style: "forest", particle: { col: 8257438, mode: "firefly", speed: 0.5 } }, cittadella_cenere: { name: "Cittadella di Cenere", bg: 1575176, fog: 2756620, fogDensity: 0.026, hemiSky: 16747104, hemiGnd: 2362118, hemiInt: 1.4, sunCol: 16739898, sunInt: 1.75, rimCol: 16752712, rimInt: 1.45, trimCol: 16738360, style: "magma", particle: { col: 16743480, mode: "rise", speed: 0.85 } }, altare_eclissi: { name: "Altare dell'Eclissi", bg: 1180938, fog: 2230288, fogDensity: 0.024, hemiSky: 16734824, hemiGnd: 1311754, hemiInt: 1.35, sunCol: 16762980, sunInt: 1.75, rimCol: 16723012, rimInt: 1.65, trimCol: 16726868, style: "eclipse", particle: { col: 16732776, mode: "rise", speed: 0.7 } } };
function c_(n) {
  if (!n) return null;
  const t = ((n.nome || "") + " " + (n.tipo || []).join(" ") + " " + (n.effetto || "")).toUpperCase();
  return /ECLISSI|SANGUE/.test(t) ? { bg: 1836304, fog: 3016728, fogDensity: 0.026, hemiSky: 16738440, hemiGnd: 2229264, hemiInt: 1.5, sunCol: 16732776, sunInt: 1.9, rimCol: 13658367, rimInt: 1.65, trimCol: 16726868, style: "eclipse", particle: { col: 16732776, mode: "rise", speed: 0.78 } } : /NEBBIA|VALBRUMA|BRUMA/.test(t) ? { bg: 660508, fog: 1320498, fogDensity: 0.029, hemiSky: 9492712, hemiGnd: 793124, hemiInt: 1.48, sunCol: 11593972, sunInt: 1.65, rimCol: 7395528, rimInt: 1.5, trimCol: 7915220, style: "mist", particle: { col: 11464438, mode: "firefly", speed: 0.52 } } : /FUOCO|CALDERA|BRACE|VULC|CENERE|FIAMM|FORNACE|CITTADELLA/.test(t) ? { bg: 1968390, fog: 3280906, fogDensity: 0.027, hemiSky: 16744520, hemiGnd: 2820612, hemiInt: 1.5, sunCol: 16738352, sunInt: 1.9, rimCol: 16758856, rimInt: 1.6, trimCol: 16734248, style: "magma", particle: { col: 16740392, mode: "rise", speed: 1.05 } } : /ACQUA|GHIACCIO|BRINA|BANCHISA|GELO|MARE|ABISSO MARIN|ARTIC/.test(t) ? { bg: 398886, fog: 862270, fogDensity: 0.027, hemiSky: 10020095, hemiGnd: 532016, hemiInt: 1.55, sunCol: 13694207, sunInt: 1.75, rimCol: 5823743, rimInt: 1.55, trimCol: 6479103, style: "frost", particle: { col: 14350079, mode: "fall", speed: 0.85 } } : /TERRA|VENTO|SELVA|BOSCO|FORCHE|ROVI|BESTIA|SPORE|RADIC|FORESTA/.test(t) ? { bg: 398348, fog: 861206, fogDensity: 0.028, hemiSky: 7657624, hemiGnd: 595981, hemiInt: 1.45, sunCol: 10809528, sunInt: 1.6, rimCol: 5570450, rimInt: 1.45, trimCol: 5826180, style: "forest", particle: { col: 8847260, mode: "firefly", speed: 0.6 } } : /ELETTRO|TEMPESTA|FULMIN|TUON|SAETT|OCCHIO|ASTRAL/.test(t) ? { bg: 527388, fog: 1054774, fogDensity: 0.025, hemiSky: 8960255, hemiGnd: 856614, hemiInt: 1.5, sunCol: 12116223, sunInt: 1.85, rimCol: 16770152, rimInt: 1.65, trimCol: 7915775, style: "storm", particle: { col: 16771192, mode: "rise", speed: 1.15 } } : /LUCE|ALBA|SANTUARIO|CATTEDRALE|SOLAR|SACR/.test(t) ? { bg: 1906188, fog: 3023634, fogDensity: 0.021, hemiSky: 16770736, hemiGnd: 2957328, hemiInt: 1.65, sunCol: 16768912, sunInt: 2, rimCol: 16773312, rimInt: 1.5, trimCol: 16174962, style: "dawn", particle: { col: 16771744, mode: "rise", speed: 0.42 } } : { bg: 1050394, fog: 1838126, fogDensity: 0.027, hemiSky: 11827455, hemiGnd: 1181212, hemiInt: 1.4, sunCol: 13671679, sunInt: 1.65, rimCol: 16729720, rimInt: 1.55, trimCol: 12086527, style: "void", particle: { col: 13140223, mode: "rise", speed: 0.55 } };
}
function su(n, t) {
  const e = document.createElement("canvas");
  e.width = 1024, e.height = 512;
  const i = e.getContext("2d"), s = "#" + new Lt(t).getHexString();
  i.clearRect(0, 0, 1024, 512);
  const r = i.createRadialGradient(512, 256, 30, 512, 256, 510);
  r.addColorStop(0, s + "36"), r.addColorStop(0.65, s + "18"), r.addColorStop(1, "rgba(0,0,0,0)"), i.fillStyle = r, i.fillRect(0, 0, 1024, 512), i.strokeStyle = s, i.shadowColor = s, i.shadowBlur = 14, i.lineWidth = 5, i.strokeRect(22, 22, 980, 468), i.lineWidth = 2, i.strokeRect(34, 34, 956, 444), i.beginPath(), i.moveTo(34, 256), i.lineTo(430, 256), i.moveTo(594, 256), i.lineTo(990, 256), i.stroke(), i.beginPath(), i.arc(512, 256, 78, 0, Math.PI * 2), i.stroke(), i.beginPath(), i.arc(512, 256, 56, 0, Math.PI * 2), i.stroke();
  let a = 42;
  const o = () => (a = a * 16807 % 2147483647) / 2147483647;
  if (i.lineWidth = n === "storm" ? 2.5 : 3, n === "magma" || n === "eclipse" || n === "storm") for (let c = 0; c < 16; c++) {
    let h = 80 + o() * 860, f = 60 + o() * 390, u = o() * Math.PI * 2;
    i.beginPath(), i.moveTo(h, f);
    for (let p = 0; p < 8; p++) u += (o() - 0.5) * 1.4, h += Math.cos(u) * (18 + o() * 28), f += Math.sin(u) * (18 + o() * 28), i.lineTo(h, f);
    i.stroke();
  }
  else if (n === "frost") for (let c = 0; c < 12; c++) {
    const h = 100 + o() * 824, f = 80 + o() * 352, u = 24 + o() * 36;
    for (let p = 0; p < 6; p++) {
      const g = p * Math.PI / 3;
      i.beginPath(), i.moveTo(h, f), i.lineTo(h + Math.cos(g) * u, f + Math.sin(g) * u), i.stroke();
    }
  }
  else if (n === "forest") for (let c = 0; c < 20; c++) {
    const h = 80 + o() * 860, f = 60 + o() * 390;
    i.beginPath(), i.arc(h, f, 10 + o() * 22, 0, Math.PI * 1.4), i.stroke();
  }
  else for (let c = 140; c <= 884; c += 186) for (const h of [136, 376]) i.beginPath(), i.moveTo(c, h - 22), i.lineTo(c + 22, h), i.lineTo(c, h + 22), i.lineTo(c - 22, h), i.closePath(), i.stroke();
  i.shadowBlur = 0;
  const l = new on(e);
  return l.colorSpace = Ie, l;
}
class h_ {
  constructor(t, e, i) {
    this.scene = t, this.hemi = e, this.sun = i, this.rim = new fh(16769192, 1.2), this.rim.position.set(4.5, 6.5, -5.5), t.add(this.rim), this.fog = new ra(1051928, 0.024), t.fog = this.fog, this.target = { bg: new Lt(854804), fog: new Lt(1314848), fogDensity: 0.024, hemiSky: new Lt(10137816), hemiGnd: new Lt(1708040), hemiInt: 1.4, sunCol: new Lt(16769728), sunInt: 1.6, rimCol: new Lt(16769192), rimInt: 1.2 }, this.overlayMat = new Gt({ transparent: true, opacity: 0, blending: kt, depthWrite: false }), this.overlay = new tt(new Qt(10.6, 5.8), this.overlayMat), this.overlay.rotation.x = -Math.PI / 2, this.overlay.position.set(0, 0.025, 0), this.overlay.renderOrder = 3, t.add(this.overlay), this.overlayTargetOpacity = 0, this.waveMat = new Gt({ color: 16765040, transparent: true, opacity: 0, blending: kt, depthWrite: false, side: xe }), this.wave = new tt(new Ii(0.6, 0.95, 48), this.waveMat), this.wave.rotation.x = -Math.PI / 2, this.wave.position.set(0, 0.08, 0), this.wave.renderOrder = 9, t.add(this.wave), this.waveT = -1, this.pCount = 90;
    const s = new Float32Array(this.pCount * 3);
    this.pSeeds = new Float32Array(this.pCount);
    for (let c = 0; c < this.pCount; c++) s[c * 3] = (Math.random() - 0.5) * 14, s[c * 3 + 1] = Math.random() * 5.2, s[c * 3 + 2] = (Math.random() - 0.5) * 9, this.pSeeds[c] = Math.random() * Math.PI * 2;
    this.pGeo = new Re(), this.pGeo.setAttribute("position", new qe(s, 3));
    const r = document.createElement("canvas");
    r.width = 64, r.height = 64;
    const a = r.getContext("2d"), o = a.createRadialGradient(32, 32, 0, 32, 32, 30);
    o.addColorStop(0, "rgba(255,255,255,1)"), o.addColorStop(0.28, "rgba(255,255,255,0.55)"), o.addColorStop(1, "rgba(255,255,255,0)"), a.fillStyle = o, a.fillRect(0, 0, 64, 64);
    const l = new on(r);
    l.colorSpace = Ie, this.pMat = new Yr({ map: l, color: 16767120, size: 0.22, transparent: true, opacity: 0.72, blending: kt, depthWrite: false }), this.particles = new $r(this.pGeo, this.pMat), this.particles.renderOrder = 8, t.add(this.particles), this.pMode = "drift", this.pSpeed = 0.3, this.beamGroup = new Ei(), this.beamGroup.renderOrder = 10, t.add(this.beamGroup), this.beamKey = "";
  }
  applyTheme(t, { immediate: e = false, showOverlay: i = false, shockwave: s = false } = {}) {
    t && (this.target.bg.setHex(t.bg), this.target.fog.setHex(t.fog), this.target.fogDensity = t.fogDensity || 0.024, this.target.hemiSky.setHex(t.hemiSky), this.target.hemiGnd.setHex(t.hemiGnd), this.target.hemiInt = t.hemiInt || 1.4, this.target.sunCol.setHex(t.sunCol), this.target.sunInt = t.sunInt || 1.6, this.target.rimCol.setHex(t.rimCol), this.target.rimInt = t.rimInt || 1.2, t.particle && (this.pMat.color.setHex(t.particle.col), this.pMode = t.particle.mode || "drift", this.pSpeed = t.particle.speed || 0.35), i ? (this.overlayMat.map && this.overlayMat.map.dispose(), this.overlayMat.map = su(t.style || "gothic", t.trimCol || 15120476), this.overlayMat.needsUpdate = true, this.overlayTargetOpacity = 0.72) : (this.overlayTargetOpacity = 0.22, this.overlayMat.map || (this.overlayMat.map = su(t.style || "gothic", t.trimCol || 15120476), this.overlayMat.needsUpdate = true)), s && (this.waveMat.color.setHex(t.trimCol || 16765040), this.waveT = 0), e && (this.scene.background.copy(this.target.bg), this.fog.color.copy(this.target.fog), this.fog.density = this.target.fogDensity, this.hemi.color.copy(this.target.hemiSky), this.hemi.groundColor.copy(this.target.hemiGnd), this.hemi.intensity = this.target.hemiInt, this.sun.color.copy(this.target.sunCol), this.sun.intensity = this.target.sunInt, this.rim.color.copy(this.target.rimCol), this.rim.intensity = this.target.rimInt, this.overlayMat.opacity = this.overlayTargetOpacity));
  }
  applyZone(t, e = true) {
    const i = iu[t] || iu.radura_alba;
    this.baseZoneTheme = i, this.applyTheme(i, { immediate: e, showOverlay: false, shockwave: false });
  }
  applyTerrainCard(t) {
    if (!t) {
      this.baseZoneTheme && this.applyTheme(this.baseZoneTheme, { immediate: false, showOverlay: false, shockwave: false });
      return;
    }
    const e = c_(t);
    this.applyTheme(e, { immediate: false, showOverlay: true, shockwave: true });
  }
  updateAttackBeams(t, e, i = false) {
    const s = t ? t.x.toFixed(1) + "," + t.z.toFixed(1) + "|" + e.map((a) => a.x.toFixed(1)).join(",") + "|" + (i ? "D" : "") : "";
    if (s === this.beamKey) return;
    for (this.beamKey = s; this.beamGroup.children.length; ) {
      const a = this.beamGroup.children.pop();
      a.geometry && a.geometry.dispose(), a.material && a.material.dispose();
    }
    if (!t) return;
    const r = (a, o, l) => {
      const c = a.clone().lerp(o, 0.5);
      c.y += 1.35;
      const h = new Lo(a.clone().setY(0.55), c, o.clone().setY(0.55)), f = new si(h, 22, 0.045, 6, false), u = new Gt({ color: l, transparent: true, opacity: 0.85, blending: kt, depthWrite: false });
      this.beamGroup.add(new tt(f, u));
      const p = new Ii(0.42, 0.56, 28), g = new Gt({ color: l, transparent: true, opacity: 0.9, blending: kt, depthWrite: false, side: xe }), x = new tt(p, g);
      x.rotation.x = -Math.PI / 2, x.position.set(o.x, 0.09, o.z), x.userData.isReticle = true, this.beamGroup.add(x);
    };
    if (i) r(t, new P(0, 0.2, -3.25), 16765016);
    else for (const a of e) r(t, a, 16733256);
  }
  tick(t, e) {
    const i = Math.min(1, e * 2.4);
    this.scene.background.lerp(this.target.bg, i), this.fog.color.lerp(this.target.fog, i), this.fog.density += (this.target.fogDensity - this.fog.density) * i, this.hemi.color.lerp(this.target.hemiSky, i), this.hemi.groundColor.lerp(this.target.hemiGnd, i), this.hemi.intensity += (this.target.hemiInt - this.hemi.intensity) * i, this.sun.color.lerp(this.target.sunCol, i), this.sun.intensity += (this.target.sunInt - this.sun.intensity) * i, this.rim.color.lerp(this.target.rimCol, i), this.rim.intensity += (this.target.rimInt - this.rim.intensity) * i;
    const s = 0.9 + 0.1 * Math.sin(t * 2.2);
    if (this.overlayMat.opacity += (this.overlayTargetOpacity * s - this.overlayMat.opacity) * Math.min(1, e * 3), this.waveT >= 0) if (this.waveT += e * 1.45, this.waveT >= 1) this.waveT = -1, this.waveMat.opacity = 0;
    else {
      const a = 0.5 + this.waveT * 8.5;
      this.wave.scale.set(a, a, 1), this.waveMat.opacity = (1 - this.waveT) * 0.85;
    }
    const r = this.pGeo.attributes.position;
    for (let a = 0; a < this.pCount; a++) {
      let o = r.getX(a), l = r.getY(a), c = r.getZ(a);
      const h = this.pSeeds[a];
      this.pMode === "rise" ? (l += e * this.pSpeed * (0.7 + 0.5 * Math.sin(h)), o += Math.sin(t * 1.4 + h) * e * 0.25, l > 5.4 && (l = 0.1, o = (Math.random() - 0.5) * 14, c = (Math.random() - 0.5) * 9)) : this.pMode === "fall" ? (l -= e * this.pSpeed * (0.8 + 0.4 * Math.cos(h)), o += Math.cos(t * 1.2 + h) * e * 0.35, l < 0.05 && (l = 5.4, o = (Math.random() - 0.5) * 14, c = (Math.random() - 0.5) * 9)) : this.pMode === "firefly" ? (o += Math.sin(t * 0.9 + h) * e * 0.45, l += Math.cos(t * 1.3 + h * 2) * e * 0.25, c += Math.cos(t * 0.8 + h) * e * 0.35, l < 0.2 && (l = 0.4), l > 4.6 && (l = 4.4)) : (o += e * this.pSpeed * 0.45, l += Math.sin(t * 0.8 + h) * e * 0.12, o > 7.2 && (o = -7.2)), r.setXYZ(a, o, l, c);
    }
    r.needsUpdate = true;
    for (const a of this.beamGroup.children) if (a.userData.isReticle) {
      const o = 0.92 + 0.14 * Math.sin(t * 7.5);
      a.scale.set(o, o, 1), a.rotation.z = t * 1.8;
    } else a.material && (a.material.opacity = 0.62 + 0.28 * Math.sin(t * 8));
  }
}
const _t = (n) => document.getElementById(n), Ve = (n) => pt.wait(n), Vi = (n) => 1 - Math.pow(1 - n, 3), yi = "./", nn = new URLSearchParams(location.search), ad = nn.has("debug"), Mn = nn.get("da") === "mappa";
if (nn.get("safe")) {
  const [n, t, e, i] = nn.get("safe").split(",").map(Number), s = document.documentElement.style;
  s.setProperty("--sal", n + "px"), s.setProperty("--sar", t + "px"), s.setProperty("--sat", e + "px"), s.setProperty("--sab", i + "px");
}
if (!ad) for (const n of ["btn-fx", "fxmenu"]) {
  const t = document.getElementById(n);
  t && t.remove();
}
const oa = _t("gl"), or = (()=>{
 const context=oa.getContext('webgl2',{antialias:true,powerPreference:'high-performance'})||oa.getContext('webgl2',{antialias:false,powerPreference:'default',failIfMajorPerformanceCaveat:false});
 if(!context){window.startupIssue('WebGL 2 non disponibile. Riapri il gioco in Safari o Chrome con accelerazione grafica attiva.');throw Error('WebGL2 unavailable')}
 return new s1({canvas:oa,context,antialias:context.getContextAttributes()?.antialias});
})();
or.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
or.outputColorSpace = Ie;
const ae = new r1();
ae.background = new Lt(395277);
ae.fog = new nh(395277, 18, 40);
const Xe = new In(40, 2, 0.1, 60), xs = new P(0, 9.9, 7.2), lr = new P(0, 0, 0.45), Pc = new URLSearchParams(location.search).get("campo"), od = !(Pc && /^[0-9]$/.test(Pc));
od && (xs.set(0, 8.7, 9), lr.set(0, 0, -0.8));
const hn = { pos: xs.clone(), look: lr.clone(), tpos: xs.clone(), tlook: lr.clone() };
let Kn = 1, Ic = 0;
const ld = new X1(9085128, 1708040, 1.4);
ae.add(ld);
const uh = new fh(16769728, 1.6);
uh.position.set(-3, 8, 4);
ae.add(uh);
const _s = new h_(ae, ld, uh), Fo = nn.get("zona") || "radura_alba", f_ = nn.get("boss") === "1" || Fo === "altare_eclissi" || /boss|eclissi/i.test(nn.get("sfida") || "");
_s.applyZone(Fo, true);
Fr.setTheme(f_ ? "boss" : "duello");
const pt = new l_(ae, Xe);
pt.hit = (n, t, e) => {
  for (const i of cr) i.alphaT > 0.5 && i.chest().distanceTo(n) < 1.3 && (i.u.flash.value = Math.min(1, 0.7 * e), i.u.tcol.value.set(t));
};
function la() {
  const n = window.innerWidth, t = window.innerHeight;
  or.setSize(n, t, false), Xe.aspect = n / t;
  const e = (S) => {
    const M = document.getElementById(S);
    return M ? M.getBoundingClientRect() : null;
  }, i = e("plate-me"), s = e("plate-opp"), r = e("btn-end"), a = Math.max(i ? i.right : 0, s ? s.right : 0) + 6, o = r && r.width ? n - r.left + 6 : 90, l = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat")) || 0, c = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sab")) || 0, h = 28 + l, f = 36 + c, u = Math.max(300, n - a - o), p = Math.max(200, t - h - f), g = xs.distanceTo(lr), x = 3.7 * n / u, m = 2 * Math.atan(x / g), d = as.radToDeg(2 * Math.atan(Math.tan(as.degToRad(35) / 2) * t / p));
  Xe.fov = Math.max(d, as.radToDeg(2 * Math.atan(Math.tan(m / 2) / Xe.aspect))), Xe.setViewOffset(n, t, -(a - o) / 2, -(h - f) / 2, n, t), Xe.updateProjectionMatrix(), pt.setScale(t * or.getPixelRatio() * Math.tan(as.degToRad(19)) / Math.tan(as.degToRad(Xe.fov / 2)));
}
window.addEventListener("resize", la);
const ca = [-2.8, -1.4, 0, 1.4, 2.8], vn = { me: { tana: 1.6, occ: 3.5 }, opp: { tana: -1.6, occ: -3.5 } }, Zs = 0.88, Js = 1.23, Ze = (n, t) => new P(ca[t], 0, vn[n].tana), On = (n, t) => new P(ca[t], 0, vn[n].occ);
function u_() {
  const e = document.createElement("canvas");
  e.width = 2048, e.height = 1755;
  const i = e.getContext("2d"), s = (g) => (g + 4.9) / 9.8 * 2048, r = (g) => (g + 4.2) / 8.4 * 1755, a = 2048 / 9.8, o = i.createRadialGradient(2048 / 2, 1755 / 2, 100, 2048 / 2, 1755 / 2, 2048 * 0.7);
  o.addColorStop(0, "#1d1c26"), o.addColorStop(1, "#08080c"), i.fillStyle = o, i.fillRect(0, 0, 2048, 1755);
  for (let g = 0; g < 9e3; g++) {
    i.fillStyle = `rgba(${150 + Math.random() * 60},${150 + Math.random() * 60},${190 + Math.random() * 60},${Math.random() * 0.035})`;
    const x = Math.random() * 6;
    i.fillRect(Math.random() * 2048, Math.random() * 1755, x, x);
  }
  i.strokeStyle = "rgba(120,90,160,.10)", i.lineWidth = 2;
  for (let g = 0; g < 40; g++) {
    i.beginPath();
    let x = Math.random() * 2048, m = Math.random() * 1755;
    i.moveTo(x, m);
    for (let d = 0; d < 8; d++) x += (Math.random() - 0.5) * 160, m += (Math.random() - 0.5) * 160, i.lineTo(x, m);
    i.stroke();
  }
  const l = r(0), c = i.createLinearGradient(0, l - 20, 0, l + 20);
  c.addColorStop(0, "rgba(160,20,30,0)"), c.addColorStop(0.5, "rgba(200,30,40,.55)"), c.addColorStop(1, "rgba(160,20,30,0)"), i.fillStyle = c, i.fillRect(s(-4.4), l - 20, s(4.4) - s(-4.4), 40), i.strokeStyle = "rgba(210,60,60,.7)", i.lineWidth = 4, i.beginPath(), i.ellipse(2048 / 2, l, 120, 46, 0, 0, 7), i.stroke(), i.fillStyle = "rgba(230,40,40,.8)", i.beginPath(), i.arc(2048 / 2, l, 20, 0, 7), i.fill(), i.fillStyle = "#000", i.beginPath(), i.ellipse(2048 / 2, l, 5, 16, 0, 0, 7), i.fill();
  const h = (g, x, m) => {
    const d = (Zs + 0.14) * a, S = (Js + 0.14) * a, M = s(g), y = r(x), I = 34;
    for (const [A, R] of [[14, 0.15], [5, 0.9]]) i.strokeStyle = m.replace("A", R), i.lineWidth = A, i.beginPath(), i.moveTo(M - d / 2 + I, y - S / 2), i.lineTo(M - 20, y - S / 2), i.lineTo(M, y - S / 2 - 16), i.lineTo(M + 20, y - S / 2), i.lineTo(M + d / 2 - I, y - S / 2), i.lineTo(M + d / 2, y - S / 2 + I), i.lineTo(M + d / 2, y + S / 2 - I), i.lineTo(M + d / 2 - I, y + S / 2), i.lineTo(M + 20, y + S / 2), i.lineTo(M, y + S / 2 + 16), i.lineTo(M - 20, y + S / 2), i.lineTo(M - d / 2 + I, y + S / 2), i.lineTo(M - d / 2, y + S / 2 - I), i.lineTo(M - d / 2, y - S / 2 + I), i.closePath(), i.stroke();
    i.fillStyle = m.replace("A", 0.06), i.fill(), i.strokeStyle = m.replace("A", 0.28), i.lineWidth = 3, i.beginPath(), i.arc(M, y, d * 0.36, 0, 7), i.stroke(), i.beginPath(), i.arc(M, y, d * 0.3, 0, 7), i.stroke();
    for (let A = 0; A < 6; A++) {
      const R = A * Math.PI / 3;
      i.beginPath(), i.moveTo(M + Math.cos(R) * d * 0.3, y + Math.sin(R) * d * 0.3), i.lineTo(M + Math.cos(R + 2.1) * d * 0.3, y + Math.sin(R + 2.1) * d * 0.3), i.stroke();
    }
  }, f = (g, x, m) => {
    const d = 0.8 * a, S = 1.05 * a, M = s(g), y = r(x), I = 22;
    i.strokeStyle = m, i.lineWidth = 4, i.beginPath(), i.moveTo(M - d / 2 + I, y - S / 2), i.lineTo(M + d / 2 - I, y - S / 2), i.lineTo(M + d / 2, y - S / 2 + I), i.lineTo(M + d / 2, y + S / 2 - I), i.lineTo(M + d / 2 - I, y + S / 2), i.lineTo(M - d / 2 + I, y + S / 2), i.lineTo(M - d / 2, y + S / 2 - I), i.lineTo(M - d / 2, y - S / 2 + I), i.closePath(), i.stroke(), i.fillStyle = "rgba(90,50,140,.10)", i.fill(), i.beginPath(), i.moveTo(M, y - 26), i.lineTo(M + 16, y), i.lineTo(M, y + 26), i.lineTo(M - 16, y), i.closePath(), i.stroke();
  };
  for (const g of ["me", "opp"]) {
    const x = g === "me" ? "rgba(222,160,80,A)" : "rgba(210,60,70,A)";
    ca.forEach((m) => {
      h(m, vn[g].tana, x), f(m, vn[g].occ, "rgba(150,100,220,.75)");
    });
  }
  i.font = "38px CinzelDec", i.textAlign = "center", i.fillStyle = "rgba(232,206,160,.9)", i.shadowColor = "rgba(255,160,80,.6)";
  const u = (g, x, m) => {
    const d = s(g), S = r(x), M = 0.8 * a, y = 1.1 * a;
    i.strokeStyle = "rgba(200,150,90,.6)", i.lineWidth = 3, i.beginPath(), i.moveTo(d - M / 2, S - y / 2 + 18), i.lineTo(d - M / 2 + 18, S - y / 2), i.lineTo(d + M / 2 - 18, S - y / 2), i.lineTo(d + M / 2, S - y / 2 + 18), i.lineTo(d + M / 2, S + y / 2 - 18), i.lineTo(d + M / 2 - 18, S + y / 2), i.lineTo(d - M / 2 + 18, S + y / 2), i.lineTo(d - M / 2, S + y / 2 - 18), i.closePath(), i.stroke(), i.save(), i.translate(d, S), i.strokeStyle = "rgba(230,180,110,.55)", i.lineWidth = 3, cd(i, m, M * 0.3), i.restore(), i.shadowBlur = 10, i.fillText(m, d, S + y / 2 + 40), i.shadowBlur = 0;
  };
  u(4.3, vn.me.tana, "MAZZO"), u(4.3, vn.me.occ, "OSSARIO"), u(-4.3, vn.me.tana, "TERRENO"), u(-4.3, vn.me.occ, "ABISSALE"), u(-4.3, vn.opp.tana, "MAZZO"), u(-4.3, vn.opp.occ, "OSSARIO"), u(4.3, vn.opp.tana, "TERRENO"), u(4.3, vn.opp.occ, "ABISSALE");
  const p = new on(e);
  return p.colorSpace = Ie, p.anisotropy = 4, p;
}
function cd(n, t, e) {
  if (n.beginPath(), t === "MAZZO") for (let i = 0; i < 3; i++) n.moveTo(0, -e + i * 10), n.lineTo(e * 0.7, i * 10), n.lineTo(0, e + i * 10 - 10), n.lineTo(-e * 0.7, i * 10), n.closePath();
  else if (t === "OSSARIO") n.arc(0, -e * 0.15, e * 0.7, Math.PI * 0.85, Math.PI * 2.15), n.lineTo(e * 0.4, e * 0.8), n.lineTo(-e * 0.4, e * 0.8), n.closePath(), n.moveTo(-e * 0.15, -e * 0.1), n.arc(-e * 0.3, -e * 0.1, e * 0.15, 0, 7), n.moveTo(e * 0.45, -e * 0.1), n.arc(e * 0.3, -e * 0.1, e * 0.15, 0, 7);
  else if (t === "TERRENO") n.moveTo(-e, e * 0.6), n.lineTo(-e * 0.3, -e * 0.5), n.lineTo(0, 0), n.lineTo(e * 0.35, -e * 0.8), n.lineTo(e, e * 0.6), n.closePath(), n.moveTo(-e * 1.1, e * 0.85), n.lineTo(e * 1.1, e * 0.85);
  else for (let i = 0; i < 14; i += 0.2) {
    const s = e * i / 14;
    n.lineTo(Math.cos(i) * s, Math.sin(i) * s);
  }
  n.stroke();
}
const Lc = [];
let Mo = null;
const Ja = od ? "cimitero" : +Pc, d_ = (n) => {
  const t = document.createElement("canvas");
  t.width = 256, t.height = 320;
  const e = t.getContext("2d");
  e.translate(128, 120), e.strokeStyle = "rgba(224,190,140,.9)", e.lineWidth = 7, e.shadowColor = "rgba(255,120,50,.8)", e.shadowBlur = 10, cd(e, n, 60), e.setTransform(1, 0, 0, 1, 0, 0), e.font = "34px CinzelDec", e.textAlign = "center", e.fillStyle = "rgba(236,212,170,.95)", e.fillText(n, 128, 285);
  const i = new on(t);
  return i.colorSpace = Ie, i;
};
function p_() {
  if (Ja === "cimitero" ? Mo = e_({ scene: ae, camera: Xe, COLS: ca, ROW: vn, padTex: d_, CARD_W: Zs, CARD_H: Js }) : Ja && (Mo = Z1(Ja, ae, Ze)), !Ja) {
    const e = new tt(new Qt(9.8, 8.4), new en({ map: u_(), roughness: 0.55, metalness: 0.25 }));
    e.rotation.x = -Math.PI / 2, ae.add(e);
    const i = new tt(new We(10.1, 0.3, 8.7), new en({ color: 1775380, roughness: 0.6, metalness: 0.6 }));
    i.position.y = -0.2, ae.add(i);
    const s = new tt(new We(10.16, 0.04, 8.76), new en({ color: 9071164, roughness: 0.4, metalness: 0.9 }));
    s.position.y = -0.06, ae.add(s);
  }
  const n = (() => {
    const e = document.createElement("canvas");
    e.width = e.height = 256;
    const i = e.getContext("2d");
    i.translate(128, 128), i.strokeStyle = "#fff", i.fillStyle = "#fff", i.shadowColor = "#fff", i.shadowBlur = 6, i.lineWidth = 3, i.beginPath(), i.arc(0, 0, 118, 0, 7), i.stroke(), i.lineWidth = 1.5, i.beginPath(), i.arc(0, 0, 100, 0, 7), i.stroke(), i.font = "bold 15px serif", i.textAlign = "center", i.textBaseline = "middle";
    const s = "\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7";
    for (let a = 0; a < 20; a++) i.save(), i.rotate(a / 20 * 6.28), i.fillText(s[a], 0, -109), i.restore();
    for (let a = 0; a < 3; a++) {
      i.beginPath();
      for (let o = 0; o <= 3; o++) {
        const l = o * 2.094 + a * 0.35;
        i.lineTo(Math.cos(l) * 92, Math.sin(l) * 92);
      }
      i.stroke();
    }
    return new on(e);
  })();
  for (const e of ["me", "opp"]) for (let i = 0; i < 5; i++) {
    const s = new tt(new Qt(0.95, 0.95), new Gt({ map: n, color: e === "me" ? 0x5de6ff : 0xff754f, transparent: true, opacity: 0.25, blending: kt, depthWrite: false }));
    s.rotation.x = -Math.PI / 2, s.position.copy(Ze(e, i)), s.position.y = 0.02, s.renderOrder = 4, s.userData.ph = i * 0.7 + (e === "me" ? 0 : 3), ae.add(s), Lc.push(s);
  }
  const t = new tt(new Qt(1.5, 1.5), new Gt({ map: n, color: 16724032, transparent: true, opacity: 0.5, blending: kt, depthWrite: false }));
  t.rotation.x = -Math.PI / 2, t.visible=!od,t.position.y = 0.022, t.userData.eye = 1, ae.add(t), Lc.push(t);
}
const m_ = new W1(), ha = { Vornakil: "vornakil", Abyssarc: "abyssarc", Serakoth: "serakoth", Corazzon: "corazzon", Lacrimora: "lacrimora", Myrmorax: "myrmorax", "Veskara, Tessitrice di Brina": "veskara", "Lancia di Brina": "lancia_di_brina", "Nube di Spore": "nube_di_spore", "Onda d'Eclisse": "onda_declisse", "Raggio dell'Alba": "raggio_dellalba", Solvyr: "solvyr", "Velsyra, Crisalide dell'Alba": "velsyra", Umbrask: "umbrask" }, So = Bd.mazzi, ru = { sevrin: { nome: "SEVRIN", mazzo: "sevrin" }, via: { nome: "TRASCRITTORE", mazzo: "via" }, selvatico: { nome: "SOGNATO SELVATICO", mazzo: "selvatici" }, becchino: { nome: "BECCHINO ULFO", mazzo: "brace" }, lapide: { nome: "SPETTRO DELLA LAPIDE", mazzo: "via" } };
function Uc(n) {
  const t = [];
  for (const [e, i] of Object.entries(n || {})) for (let s = 0; s < i; s++) _e[e] && t.push(_e[e]);
  return t;
}
function hd(n) {
  for (let t = n.length - 1; t > 0; t--) {
    const e = Math.floor(Math.random() * (t + 1));
    [n[t], n[e]] = [n[e], n[t]];
  }
  return n;
}
function g_() {
  try {
    const n = JSON.parse(localStorage.getItem("nekrovahl_save_v1"));
    if (n && n.mazzoCarte && Object.keys(n.mazzoCarte).length) return { mazzo: n.mazzoCarte, abissale: n.abissale || {} };
  } catch {
  }
  return So[nn.get("mazzo")] || So.alba;
}
function au(n) {
  const t = n === "player" ? g_() : So[n] || So.alba;
  return { deck: hd(Uc(t.mazzo)), abiss: Uc(t.abissale) };
}
const xn = {};
let Dc = {}, _e = {}, ps = {};
const Il = (n) => new Promise((t) => m_.load(n, (e) => {
  e.colorSpace = Ie, t(e);
}, void 0, () => t(null))), v_ = (() => {
  const n = document.createElement("canvas");
  n.width = n.height = 4;
  const t = n.getContext("2d");
  t.fillStyle = "#666", t.fillRect(0, 0, 4, 4);
  const e = new on(n);
  return e.colorSpace = Yn, e;
})();
let opening=null;
function prepareDecks(n){
    const t = ru[nn.get("sfida")] || ru.sevrin, e = au("player"), i = n && n.mazzo ? { deck: hd(Uc(n.mazzo)), abiss: [] } : au(n && n.mazzoKey || t.mazzo);
  for(const side of [e,i]){
    const hand=dealLesson(side.deck)
    side.deck.unshift(...hand)
  }
  return [e,i]
}
async function x_() {
  const [n, t, e, i] = await Promise.all([fetch(yi + "assets/carte_demo.json").then((a) => a.json()).catch(() => []), fetch(yi + "assets/mostri/meta.json").then((a) => a.json()).catch(() => ({})), fetch(yi + "assets/carte_db.json").then((a) => a.json()).catch(() => ({ carte: [] })), fetch(yi + "assets/carte/indice.json").then((a) => a.json()).catch(() => ({}))]);
  n.forEach((a) => _e[a.nome] = a), Dc = t, ps = { ...i };
  for (const a of e.carte || []) _e[a.nome] = Object.assign(_e[a.nome] || {}, a);
  for (const a of zd) _e[a.nome] = Object.assign(_e[a.nome] || {}, a), ps[a.nome] = a.slug;
  if(!Object.keys(e.carte||{}).length)throw Error('Database carte non disponibile');
  let cfg=null;
  try{cfg=JSON.parse(localStorage.getItem('nekrovahl_duel_cfg'))}catch{}
  const now=new Map(),later=new Map();
  function add(slug,bag){
    if(!slug)return;
    bag.set('c_'+slug,'carte/'+slug+'.webp');
    if(t[slug]){
      bag.set('m_'+slug,'mostri/'+slug+'.webp');
      bag.set('d_'+slug,'mostri/'+slug+'_depth.png');
    }
  }
  if(Mn){
    opening=prepareDecks(cfg);
    for(const d of opening){
      for(const c of d.deck.slice(0,5))add(ha[c.nome]||ps[c.nome],now);
      for(const c of [...d.deck,...d.abiss])add(ha[c.nome]||ps[c.nome],later);
    }
    const leader=nn.get('leader')||cfg?.leader||'Brezzolo';add(ha[leader]||ps[leader],now);
  }else for(const key of Object.values(ha))add(key,now);
  add('retro',now);
  for(const key of [...Object.values(ha),...Object.values(ps)])add(key,later);
  for(const key of now.keys())later.delete(key);
  async function load([key,url]){
    const image=await Il(yi+'assets/'+url);
    if(image){if(key.startsWith("c_"))image.anisotropy=4;if(key.startsWith('d_'))image.colorSpace=Yn;xn[key]=image}
  }
  await Promise.race([Promise.all([...now].map(load)),new Promise(r=>setTimeout(r,4500))]);
  const queue=later.entries();
  async function worker(){for(const item of queue)await load(item)}
  setTimeout(()=>{for(let k=0;k<5;k++)worker()},100);

}
function __(n) {
  const t = document.createElement("canvas");
  t.width = 300, t.height = 419;
  const e = t.getContext("2d"), i = "#" + new Lt(ve[n.tipo[0]]).getHexString(), s = e.createLinearGradient(0, 0, 0, 419);
  return s.addColorStop(0, "#2a2238"), s.addColorStop(1, "#0d0a14"), e.fillStyle = s, e.fillRect(0, 0, 300, 419), e.strokeStyle = i, e.lineWidth = 6, e.strokeRect(8, 8, 284, 403), e.fillStyle = "#f2e6ff", e.textAlign = "center", e.font = "bold 26px serif", e.fillText(n.nome, 150, 52), n.atk != null ? (e.font = "17px serif", e.fillStyle = i, e.fillText(n.categoria + " \xB7 " + n.tipo.join("/") + " \xB7 " + "\u25C9".repeat(n.occhi || 0), 150, 82), e.save(), e.translate(150, 190), e.strokeStyle = i, e.lineWidth = 4, e.beginPath(), e.ellipse(0, 0, 80, 40, 0, 0, 7), e.stroke(), e.fillStyle = "#8a0f18", e.beginPath(), e.arc(0, 0, 22, 0, 7), e.fill(), e.fillStyle = "#000", e.beginPath(), e.ellipse(0, 0, 5, 18, 0, 0, 7), e.fill(), e.restore(), e.fillStyle = "#ddd", e.font = "14px serif", ou(e, n.effetto || "", 150, 268, 260, 18), e.fillStyle = "#f2e6ff", e.font = "bold 22px serif", e.fillText("ASS " + n.atk + "  \xB7  GUA " + n.def, 150, 396), e.font = "italic 12px serif", e.fillStyle = "#9a8fb0", e.fillText("illustrazione in arrivo", 150, 120), t) : (e.font = "18px serif", e.fillStyle = i, e.fillText("FORMULA \xB7 " + Ai(n).toUpperCase() + " \xB7 " + n.tipo[0], 150, 82), e.beginPath(), e.arc(150, 190, 70, 0, 7), e.strokeStyle = i, e.lineWidth = 4, e.stroke(), e.font = "70px serif", e.fillText(Ai(n) === "Onda" ? "\u224B" : Ai(n) === "Velo" ? "\u25CC" : "\u27B6", 150, 214), e.fillStyle = "#ddd", e.font = "15px serif", ou(e, n.effetto, 150, 296, 260, 19), t);
}
function ou(n, t, e, i, s, r) {
  let a = "";
  for (const o of t.split(" ")) {
    const l = a + o + " ";
    n.measureText(l).width > s ? (n.fillText(a, e, i), a = o + " ", i += r) : a = l;
  }
  n.fillText(a, e, i);
}
function ta(n) {
  const t = ha[n.nome] || ps[n.nome];
  if (t && xn["c_" + t]) return gildCard(xn["c_"+t],n);
  if (!xn["g_" + n.nome]) {
    const e = new on(__(n));
    e.colorSpace = Ie, xn["g_" + n.nome] = e;
  }
  return xn["g_" + n.nome];
}
const y_ = `uniform sampler2D dmap; uniform float depthAmt, time, phase, breath, guard, lunge; varying vec2 vUv; varying float vD;
void main(){ vUv=uv; vec3 p=position; float d=texture2D(dmap,uv).r; vD=d;
  p.z += (d-.25)*depthAmt;                                   // volume from the depth map
  float anchor = smoothstep(0.0, 0.85, uv.y);                // feet stay anchored at uv.y = 0
  float chest = sin(clamp(uv.y, 0.0, 1.0) * 3.14159);        // torso breathing mask
  float b = sin(time * 1.9 + phase) * breath;
  p.y *= 1.0 + b * .018 * anchor;                            // subtle vertical rise on inhale
  p.x *= 1.0 + b * .015 * chest;                             // organic chest expansion
  p.z += b * .032 * chest * (0.4 + 0.6 * d);                 // subtle forward chest swell
  float swayMask = smoothstep(0.28, 1.0, uv.y);              // gentle upper-body sway (y > 0.35)
  p.x += (sin(time * 1.15 + phase) * .026 + sin(time * 2.3 + phase * 1.7) * .007) * swayMask;
  p.z += cos(time * 0.95 + phase) * .016 * swayMask;
  p.y *= 1.0 - guard * .12;                                  // crouch in Guardia
  p.x += lunge * uv.y * uv.y * .16;                          // predators lean forward (posa protesa)
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`, M_ = `uniform sampler2D map; uniform float dissolve, flash, guard, time, alpha, flip; uniform vec3 tcol; uniform vec2 px; varying vec2 vUv; varying float vD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){
  vec4 c = texture2D(map, vUv);
  float a = smoothstep(0.16, 0.56, c.a);                     // clean feathered alpha cutout
  if (a < 0.01) discard;

  // De-fringing semi-transparent cutout edge pixels toward dark arena tones
  float fringe = 1.0 - smoothstep(0.20, 0.78, c.a);
  vec3 baseCol = mix(c.rgb, mix(vec3(lum(c.rgb)), vec3(0.055, 0.045, 0.075), 0.74), fringe * 0.88);

  // Soft pseudo-normal from 4-tap local luminance gradient (micro-relief bump)
  vec2 st = px * 2.4;
  float lL = lum(texture2D(map, vUv - vec2(st.x, 0.0)).rgb);
  float lR = lum(texture2D(map, vUv + vec2(st.x, 0.0)).rgb);
  float lD = lum(texture2D(map, vUv - vec2(0.0, st.y)).rgb);
  float lU = lum(texture2D(map, vUv + vec2(0.0, st.y)).rgb);
  vec3 N = normalize(vec3((lL - lR) * 2.1 * flip, (lD - lU) * 2.1, 0.74));

  // Arena directional lights: warm amber-gold torch (right/top) + cool slate-blue fill (left)
  vec3 Lwarm = normalize(vec3(0.62, 0.58, 0.52));
  vec3 Lcool = normalize(vec3(-0.68, 0.36, 0.63));
  float nWarm = max(dot(N, Lwarm), 0.0);
  float nCool = max(dot(N, Lcool), 0.0);

  // Sculpted lighting + depth shading + dark-gothic atmospheric cohesion
  vec3 arenaLight = vec3(0.44, 0.41, 0.48)
                  + vec3(0.74, 0.57, 0.39) * nWarm
                  + vec3(0.22, 0.29, 0.44) * nCool;
  vec3 col = baseCol * arenaLight * (0.80 + 0.34 * vD);

  // Subtle internal relief specular & fresnel (strictly inside solid interior, never on alpha edge)
  float inner = smoothstep(0.76, 0.96, c.a);
  vec3 H = normalize(Lwarm + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(N, H), 0.0), 14.0) * inner * (0.35 + 0.65 * vD);
  float reliefFres = pow(1.0 - max(N.z, 0.0), 2.2) * inner * smoothstep(0.25, 0.80, vD);
  col += vec3(1.0, 0.82, 0.56) * spec * 0.22 + vec3(0.86, 0.68, 0.48) * reliefFres * 0.14;

  // Grounding contact AO at the feet + very soft base bounce from the card below
  float footAO = mix(0.40, 1.0, smoothstep(0.0, 0.25, vUv.y));
  col *= footAO;
  col += tcol * 0.08 * (1.0 - smoothstep(0.0, 0.26, vUv.y)) * inner;
  float footBlend = mix(0.72, 1.0, smoothstep(0.0, 0.05, vUv.y));

  // Guard defensive tint
  col = mix(col, col * vec3(0.74, 0.89, 1.24), guard * 0.5);

  // Summon / destroy dissolve effect
  float v = (1.0 - vUv.y) * 0.55 + n(vUv * vec2(14.0, 18.0)) * 0.45;
  float e = dissolve * 1.08;
  if (dissolve > 0.0) {
    if (v < e && dissolve >= 0.999) discard;
    float edge = smoothstep(0.07, 0.0, abs(v - e));
    if (v < e - 0.02) discard;
    col += tcol * edge * 3.0 + vec3(edge);
  }
  float scan = dissolve > 0.0 ? 0.85 + 0.15 * step(0.5, fract(vUv.y * 90.0 - time * 4.0)) : 1.0;
  col = mix(col, vec3(1.0), flash) * scan;
  gl_FragColor = vec4(col, a * footBlend * alpha);
  #include <colorspace_fragment>
}`;
function S_(n) {
  const t = n.atk || 0, e = n.def || 0;
  return e >= t * 1.3 ? "low" : t >= e * 1.3 ? "tall" : "mid";
}
let Ir, Lr;
function b_() {
  if (Ir) return Ir;
  const n = document.createElement("canvas");
  n.width = n.height = 128;
  const t = n.getContext("2d"), e = t.createRadialGradient(64, 64, 6, 64, 64, 62);
  return e.addColorStop(0, "rgba(4,2,8,0.92)"), e.addColorStop(0.38, "rgba(6,4,12,0.68)"), e.addColorStop(0.72, "rgba(6,4,12,0.22)"), e.addColorStop(1, "rgba(6,4,12,0)"), t.fillStyle = e, t.fillRect(0, 0, 128, 128), Ir = new on(n), Ir.colorSpace = Ie, Ir;
}
function w_() {
  if (Lr) return Lr;
  const n = document.createElement("canvas");
  n.width = n.height = 128;
  const t = n.getContext("2d"), e = t.createRadialGradient(64, 64, 4, 64, 64, 62);
  return e.addColorStop(0, "rgba(255,255,255,0.85)"), e.addColorStop(0.42, "rgba(255,255,255,0.34)"), e.addColorStop(0.76, "rgba(255,255,255,0.08)"), e.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = e, t.fillRect(0, 0, 128, 128), Lr = new on(n), Lr.colorSpace = Ie, Lr;
}
const cr = /* @__PURE__ */ new Set();
function E_(n) {
  const t = "p_" + n.nome;
  if (xn[t]) return xn[t];
  const e = 256, i = 320, s = document.createElement("canvas");
  s.width = e, s.height = i;
  const r = s.getContext("2d"), a = "#" + new Lt(ve[n.tipo[0]]).getHexString();
  let o = 0;
  for (const I of n.nome) o = o * 31 + I.charCodeAt(0) & 65535;
  const l = () => (o = o * 16807 % 2147483647) / 2147483647, c = e / 2, h = i - 14, f = i * (0.68 + l() * 0.16), u = e * (0.42 + l() * 0.16), p = 3 + Math.floor(l() * 3), g = r.createLinearGradient(0, h - f, 0, h);
  g.addColorStop(0, a), g.addColorStop(0.55, "#181422"), g.addColorStop(1, "#09070e"), r.fillStyle = g, r.beginPath(), r.moveTo(c, h - f), r.bezierCurveTo(c + u * 0.45, h - f * 0.95, c + u * 0.5, h - f * 0.55, c + u * 0.5, h - f * 0.3);
  for (let I = 0; I <= p; I++) r.lineTo(c + u * 0.5 - u / p * I, h - (I % 2 ? 18 : 0));
  r.lineTo(c - u * 0.5, h - f * 0.3), r.bezierCurveTo(c - u * 0.5, h - f * 0.55, c - u * 0.45, h - f * 0.95, c, h - f), r.fill(), r.strokeStyle = a, r.globalAlpha = 0.55, r.lineWidth = 3, r.stroke(), r.globalAlpha = 1, r.fillStyle = "#050407", r.beginPath(), r.ellipse(c, h - f * 0.72, u * 0.22, f * 0.12, 0, 0, 7), r.fill(), r.shadowColor = a, r.shadowBlur = 14, r.fillStyle = a;
  const x = h - f * 0.73, m = n.occhi >= 4 ? 3 : 2;
  for (let I = 0; I < m; I++) {
    const A = c + (I - (m - 1) / 2) * u * 0.13;
    r.beginPath(), r.ellipse(A, x + (I === 1 && m === 3 ? -8 : 0), 5, 3, 0, 0, 7), r.fill();
  }
  r.shadowBlur = 0, r.globalAlpha = 0.35, r.strokeStyle = a, r.lineWidth = 2;
  for (let I = 0; I < 4; I++) {
    r.beginPath();
    const A = h - f * (0.15 + l() * 0.35);
    r.moveTo(c - u * 0.3, A), r.lineTo(c + u * 0.3, A + (l() - 0.5) * 20), r.stroke();
  }
  r.globalAlpha = 1;
  const d = document.createElement("canvas");
  d.width = d.height = 4;
  const S = d.getContext("2d");
  S.fillStyle = "#555", S.fillRect(0, 0, 4, 4);
  const M = new on(s);
  M.colorSpace = Ie;
  const y = new on(d);
  return y.colorSpace = Yn, xn[t] = { t: M, d: y, w: e, h: i };
}
class dh {
  constructor(t, e) {
    let i = ha[t.nome];
    Dc[i] || (i = ps[t.nome]);
    let s = Dc[i], r = xn["m_" + i], a = xn["d_" + i] || v_;
    if (!s || !r) {
      const h = E_(t);
      s = { w: h.w, h: h.h }, r = h.t, a = h.d;
    }
    this.baseCol = ve[t.tipo && t.tipo[0] || "VUOTO"] || 12103880, this.stance = S_(t), this.sx = 1, this.sy = 1, this.lean = 0, this.stance === "low" ? (this.h = Math.min(1.95, 2.05 * s.h / s.w), this.sx = 1.1) : this.stance === "tall" ? (this.h = Math.min(2.9, 3.05 * s.h / s.w), this.sy = 1.04, this.lean = e === "opp" ? -1 : 1) : this.h = Math.min(2.5, 2.6 * s.h / s.w), this.w = this.h * s.w / s.h;
    const o = this.stance === "low" ? 2.05 : 1.8;
    this.w > o && (this.w = o, this.h = this.w * s.h / s.w);
    const l = new Qt(this.w, this.h, 40, 40);
    l.translate(0, this.h / 2, 0);
    const c = r.image || {};
    this.u = { map: { value: r }, dmap: { value: a }, depthAmt: { value: this.h * 0.35 }, time: { value: 0 }, phase: { value: Math.random() * 6 }, breath: { value: 1 }, lunge: { value: this.lean }, alpha: { value: 1 }, guard: { value: 0 }, dissolve: { value: 0 }, flash: { value: 0 }, flip: { value: e === "opp" ? -1 : 1 }, px: { value: new ht(1 / (c.width || 512), 1 / (c.height || 512)) }, tcol: { value: new Lt(ve[t.tipo[0]]) } }, this.mat = new ze({ uniforms: this.u, vertexShader: y_, fragmentShader: M_, transparent: true, depthWrite: false, side: xe }), this.mesh = new tt(l, this.mat), this.root = new Ei(), this.root.add(this.mesh), e === "opp" && (this.mesh.scale.x = -1), this.shadow = new tt(new Qt(1.75, 1.15), new Gt({ map: b_(), transparent: true, opacity: 0.88, depthWrite: false })), this.shadow.rotation.x = -Math.PI / 2, this.shadow.position.set(-0.08, 0.018, -0.06), this.shadow.scale.set(Math.min(1.45, Math.max(0.85, this.w / 1.35)), 0.82, 1), this.root.add(this.shadow), this.glow = new tt(new Qt(1.65, 1.35), new Gt({ map: w_(), color: ve[t.tipo[0]], transparent: true, opacity: 0.18, blending: kt, depthWrite: false })), this.glow.rotation.x = -Math.PI / 2, this.glow.position.y = 0.024, this.root.add(this.glow), this.eqAura = new tt(new Ii(0.58, 0.82, 40), new Gt({ color: 15777888, transparent: true, opacity: 0, blending: kt, depthWrite: false, side: xe })), this.eqAura.rotation.x = -Math.PI / 2, this.eqAura.position.y = 0.045, this.root.add(this.eqAura), this.eqAuraOn = false, ae.add(this.root), this.scale = 1, this.offset = new P(), this.stage = new P(), this.base = new P(), this.alphaT = 1, cr.add(this);
    this.beast=summonNekrovahl(this.root,t.nome,e)
    if(this.beast){this.mesh.visible=false;this.h=t.nome==="Cervo dell'Alba"?1.94:1.26}
  }
  tick(t) {
    this.u.time.value = t, this.u.flash.value *= 0.9, this.u.alpha.value += (this.alphaT - this.u.alpha.value) * 0.2;
    const i = this.u.alpha.value * (1 - this.u.dissolve.value);
    this.shadow.scale.set(Math.min(1.45,Math.max(.85,this.w/1.35))*this.scale,.82*this.scale,1);this.shadow.position.y=.17-this.offset.y;this.glow.position.y=.175-this.offset.y;this.glow.scale.setScalar(this.scale);this.shadow.material.opacity=.96*i, this.glow.material.opacity = (this.eqAuraOn ? 0.42 : 0.18) * i, this.eqAuraOn && (this.eqAura.rotation.z = t * 1.4, this.eqAura.material.opacity = (0.58 + 0.24 * Math.sin(t * 4)) * i), this.root.position.copy(this.base).add(this.offset).add(this.stage), this.root.position.z += 0.3, this.mesh.quaternion.copy(Xe.quaternion), this.mesh.scale.y = this.scale * this.sy * (1+(this.spring||0)), this.mesh.scale.x = (this.mesh.scale.x < 0 ? -1 : 1) * this.scale * this.sx * (1-(this.spring||0)*.52), this.mesh.renderOrder = this.inFocus ? 80-Math.round(this.root.position.distanceTo(Xe.position)*2) : 10+Math.round((this.root.position.z+5)*2);
    this.beast?.tick(t,this.scale,Math.max(0,Math.min(1,i)),this.u.guard.value,(this.u.lunge.value-this.lean)*.5,this.u.flash.value)
  }
  chest() {
    return this.root.position.clone().add(new P(0, this.h * 0.5 * this.scale, 0));
  }
  setEquipAura(t) {
    if (!t) {
      this.eqAuraOn = false, this.eqAura.material.opacity = 0, this.glow.material.color.set(this.baseCol), this.glow.material.opacity = 0.18;
      return;
    }
    this.eqAuraOn = true, this.eqAura.material.color.set(t), this.eqAura.material.opacity = 0.8, this.glow.material.color.set(t), this.glow.material.opacity = 0.42;
  }
  dispose() {
    this.beast?.dispose();cr.delete(this), ae.remove(this.root), this.mat.dispose(), this.mesh.geometry.dispose(), this.shadow.geometry.dispose(), this.shadow.material.dispose(), this.glow.geometry.dispose(), this.glow.material.dispose(), this.eqAura.geometry.dispose(), this.eqAura.material.dispose();
  }
}
// Keep the upper mesh as the material target for trap reveals and spell effects.
const cardShells=new Map(),entering=new Map()
function dealIntoScene(mesh){
 const end=mesh.position.y
 entering.set(mesh,{end,age:0})
 mesh.position.y=end+.74
}
function animateDeal(dt){
 for(const [mesh,state] of entering){
  if(!mesh.parent){entering.delete(mesh);continue}
  const u=Math.min(1,(state.age+=dt)/.34),tail=(1-u)**3
  mesh.position.y=state.end+tail*.74
  mesh.rotation.x=-Math.PI*.5+tail*.36
  if(u===1)entering.delete(mesh)
 }
}
function embossedFace(g,w,h,depth){
 if(!depth?.image?.width)return g.front
 g.reliefs??=new WeakMap()
 if(g.reliefs.has(depth))return g.reliefs.get(depth)
 const c=document.createElement('canvas');c.width=48;c.height=42
 const ctx=c.getContext('2d');ctx.drawImage(depth.image,0,0,48,42)
 const data=ctx.getImageData(0,0,48,42).data
 const surface=new Qt(w-.019,h-.019,40,52)
 const {position,uv}=surface.attributes
 for(let j=0;j<position.count;j++){
  const u=(uv.getX(j)-.07)/.86,v=(1-uv.getY(j)-.14)/.43
  if(u<=0||u>=1||v<=0||v>=1)continue
  const p=4*(Math.floor(u*48)+48*Math.floor(v*42))
  const taper=Math.min(1,10*Math.min(u,1-u,v,1-v))
  position.setZ(j,.058*taper*data[p]/255)
 }
 surface.computeVertexNormals()
 g.reliefs.set(depth,surface)
 return surface
}
function physicalCard(w,h,mat,depth){
 const key=w+'x'+h
 if(!cardShells.has(key)){
  const body=new We(w,h,.058),front=new Qt(w-.019,h-.019),back=new Qt(w-.015,h-.015)
  const frame=[]
  for(const sign of [-1,1]){
   frame.push(new We(.016,h,.013).translate(sign*(w-.016)/2,0,.033))
   frame.push(new We(w,.016,.013).translate(0,sign*(h-.016)/2,.033))
   for(const v of [-1,1])frame.push(new We(.043,.043,.018).rotateZ(.785).translate(sign*(w*.5-.041),v*(h*.5-.041),.037))
  }
  cardShells.set(key,{body,front,back,border:Ws(frame),
   brass:new en({color:0xe9b467,metalness:.52,roughness:.36,emissive:0x52310f}),
   edge:new en({color:0x986237,metalness:.37,roughness:.6}),
   reverse:new Gt({map:xn.c_retro})})
 }
 const g=cardShells.get(key),mesh=new tt(embossedFace(g,w,h,depth),mat),core=new tt(g.body,g.edge),rim=new tt(g.border,g.brass),rear=new tt(g.back,g.reverse)
 core.position.z=rim.position.z=-.03;rear.rotation.y=Math.PI;rear.position.z=-.06
 mesh.add(core,rim,rear)
 return mesh
}
var ecoLuce,ecoTempo
function eclipseCourt(add,updates){
 ecoLuce=add(new ar(0xffcb89,0,4.8,2))
 updates.push(()=>{ecoLuce.intensity=8*Math.max(0,1-(performance.now()-ecoTempo)/360)**2})
 const glow=new Gt({color:0xffbd70}),glass=new Gt({color:0x75edff}),masonry=gi({color:0x514761,roughness:.85}),bronze=gi({color:0xc4914a,metalness:.46,roughness:.41})
 const pieces=new Map()
 function block(mat,x,y,z,w,h,d,angle=0){
  if(!pieces.has(mat))pieces.set(mat,[])
  pieces.get(mat).push(new le().makeRotationZ(angle).scale(new P(w,h,d)).setPosition(x,y,z))
 }
 for(const s of [-1,1]){
  for(let i=0;i<5;i++){
   const x=s*(4+i*1.16),z=-6.93-i*.43,h=3.95+1.25*Math.sin(i*2.7)+i*.6
   block(masonry,x,h/2,z,1.08,h,.94)
   for(let j=0;j<3;j++)block(bronze,x,h-j*.37,z,1.25,.079,1.13)
   for(let j=0;j<3;j++)block(j===1?glass:glow,x+.28*(j-1),h-1.6,z+.487,.113,1.18,.047)
   const tip=add(new tt(new An(.92,2.4,6),masonry));tip.position.set(x,h+1.2,z)
  }
  for(const z of [-4.6,-1.7,1.2]){
   const x=5.84*s
   block(masonry,x,.86,z,.55,1.72,.55)
   for(const y of [.12,.4,1.61,1.79])block(bronze,x,y,z,.71,.12,.71)
   const jewel=add(new tt(new Un(.32,5,3),z<0?glow:glass))
   jewel.position.set(x,2.28,z);jewel.scale.set(.73,1.9,.73)
   updates.push(time=>{jewel.rotation.y=time*1.4;jewel.position.y=2.28+.09*Math.sin(time*2.2+z)})
  }
  for(let i=0;i<8;i++){
   const a=i/8*1.04
   block(masonry,s*(2.49-1.94*(1-Math.cos(a))),2.1+2.35*Math.sin(a),-6.57,.36,.38,.53,s*a)
  }
 }
 for(const [mat,list] of pieces){
  const row=add(new Gi(new We(1,1,1),mat,list.length))
  list.forEach((m,i)=>row.setMatrixAt(i,m))
 }
 const wheel=add(new Ei())
 wheel.position.set(0,2.61,-5.64)
 const teeth=new Gi(new We(1,1,1),glow,36)
 for(let i=0;i<36;i++){
  const a=i*Math.PI/18
  teeth.setMatrixAt(i,new le().makeRotationZ(-a).scale(new P(.069,i%3?.14:.29,.07)).setPosition(1.17*Math.sin(a),1.17*Math.cos(a),0))
 }
 wheel.add(teeth);updates.push(t=>wheel.rotation.z=t*.18)
}

function oi(n, t, e = false, i = false, s = false) {
  const r = s ? 0.68 : Zs, a = s ? 0.95 : Js, o = physicalCard(r,a,new en({ map: e ? xn.c_retro : ta(n), roughness:.42, metalness:.1, emissive:16777215, emissiveIntensity:.3, emissiveMap: e ? xn.c_retro : ta(n) }),e?null:xn["d_"+(ha[n.nome]||ps[n.nome])]);
  return o.rotation.x = -Math.PI / 2, i && (o.rotation.z = Math.PI / 2), o.position.copy(t), o.position.y = s?.15:.102, ae.add(o),dealIntoScene(o),o;
}
const T_ = { FUOCO: ["BESTIA"], BESTIA: ["TERRA"], TERRA: ["ELETTRO"], ELETTRO: ["ACQUA"], ACQUA: ["FUOCO"], VENTO: ["TERRA"], LUCE: ["BUIO"], BUIO: ["LUCE"] }, A_ = { 4: 2900, 5: 3200, 6: 3900 };
let _;
const lu = { nome: "Insidia coperta", categoria: "INSIDIA", tipo: ["VUOTO"], effetto: "Carta coperta dell'avversario in una Zona Occulta. Si attiva dal suo turno successivo." }, C_ = ["PESCA", "RISVEGLIO", "SCRITTURA", "SCONTRO", "SCRITTURA 2", "SONNO"];
function ph() {
  if (_d = 0, _) for (const n of ["me", "opp"]) _.field[n].forEach((t) => t && fa(t, true)), _.occ[n].forEach((t) => t && ae.remove(t.mesh)), _.trap[n].forEach((t) => t && ae.remove(t.mesh));
  if (_ = { turn: 1, active: "me", phase: "SCRITTURA", presagi: { me: [], opp: [] }, an: { me: 6e3, opp: 6e3 }, field: { me: Array(5).fill(null), opp: Array(5).fill(null) }, occ: { me: Array(5).fill(null), opp: Array(5).fill(null) }, hand: ["Myrmorax", "Vornakil", "Lancia di Brina", "Nube di Spore", "Onda d'Eclisse"].map((n) => _e[n]), deck: ["Abyssarc", "Raggio dell'Alba", "Corazzon", "Serakoth", "Lancia di Brina"].map((n) => _e[n]), oppHand: ["Lacrimora", "Myrmorax", "Corazzon", "Myrmorax", "Serakoth"].map((n) => _e[n]), oppDeck: ["Myrmorax", "Vornakil", "Corazzon"].map((n) => _e[n]), cr: { me: ["ACQUA", "ACQUA", "BESTIA", "BUIO", "BUIO"], opp: ["BUIO", "BUIO", "ACQUA"] }, trap: { me: [], opp: [] }, oss: { me: [], opp: [] }, oblio: { me: [], opp: [] }, summoned: false, busy: false, sel: null, over: false }, Mn) {
    let n = null;
    try {
      n = JSON.parse(localStorage.getItem("nekrovahl_duel_cfg") || "null");
    } catch {
    }
    const t=ru[nn.get('sfida')]||ru.sevrin,[e,i]=opening||prepareDecks(n);
    opening=null;
    _.deck = e.deck, _.hand = _.deck.splice(0,5), _.oppDeck = i.deck, _.oppHand = _.oppDeck.splice(0, 5), _.abiss = { me: e.abiss, opp: i.abiss }, _.terr = { me: null, opp: null }, _.cr = { me: [], opp: [] }, n && n.lp && (_.an.opp = n.lp), co.me = _.an.me, co.opp = _.an.opp, qn.me = _.an.me, qn.opp = _.an.opp, qn._tme = void 0, qn._topp = void 0;
    const s = document.querySelector("#plate-opp .who");
    s && (s.textContent = n && n.nome || t.nome);
    const r = nn.get("leader") || n && n.leader;
    if (r && _e[r]) {
      const a = _e[r];
      _.leader = a.nome, Ln("opp", 2, a, "A"), s && (nn.get("sfida") === "selvatico" || nn.get("sfida") === "lapide") && (s.textContent = a.nome.split(",")[0].toUpperCase());
    } else if (nn.get("sfida") === "selvatico" || nn.get("sfida") === "lapide") {
      const a = _e.Brezzolo;
      _.leader = a.nome, _.an.opp = nn.get("sfida") === "lapide" ? 4500 : 3e3, co.opp = _.an.opp, qn.opp = _.an.opp, qn._topp = void 0, Ln("opp", 2, a, "A"), s && (s.textContent = a.nome.split(",")[0].toUpperCase());
    }
    f2(), nn.get("tutorial") === "1" && !document.getElementById("tut-bar") && u2(), _t("banner").classList.add("hidden"), Bt(), Vc("me"), Ne("Turno 1: Richiamo gratis (1-4 Occhi) \xB7 niente attacchi");
    return;
  }
  Ln("me", 2, _e["Veskara, Tessitrice di Brina"], "A");
  for (const n of [1, 3]) {
    const t = oi(lu, On("opp", n), true, false, true);
    t.rotation.z = Math.PI, _.trap.opp[n] = { card: lu, mesh: t };
  }
  Ln("opp", 1, _e.Corazzon, "D"), Ln("opp", 2, _e.Abyssarc, "A"), Ln("opp", 3, _e.Serakoth, "D"), _t("banner").classList.add("hidden"), Bt(), Vc("me"), Ne("Turno 1: Richiamo (1-4 Occhi gratis) e Formula \xB7 non si attacca");
}
function Ln(n, t, e, i) {
  const s = { card: e, side: n, idx: t, pos: i, atkMod: 0, atkTemp: 0, frozen: false, poison: 0, attacked: false, posChanged: false, formula: null, relics: [], born: _.turn, kills: 0 };
  return s.cardMesh = oi(e, Ze(n, t), false, i === "D"), n === "opp" && (s.cardMesh.rotation.z += Math.PI), s.fig = new dh(e, n), s.fig.base.copy(Ze(n, t)), s.fig.u.guard.value = i === "D" ? 1 : 0, _.field[n][t] = s, s;
}
function fa(n, t) {
  _.field[n.side][n.idx] = null, ae.remove(n.cardMesh), n.fig.dispose(), n.relics && [...n.relics].forEach((e) => Ed(n, e)), n.base && !t && Qn(n.side, n.base), n.formula && (ae.remove(n.formula.mesh), ae.remove(n.formula.link), _.occ[n.side][n.formula.slot] = null, t || (_.oss[n.side].push(n.formula.card), bo(n.side, n.formula.card.tipo[0]))), t || (_.oss[n.side].push(n.card), bo(n.side, n.card.tipo[0]));
}
function bo(n, t) {
  _.cr[n].length < 5 && (_.cr[n].push(t), Ah());
}
function mh(n, t, e, i) {
  const s = [..._.cr[n]];
  for (let r = 0; r < e; r++) {
    const a = s.indexOf(t);
    if (a < 0) return false;
    s.splice(a, 1);
  }
  for (let r = 0; r < i; r++) {
    if (!s.length) return false;
    let a = s.findIndex((o) => o !== t);
    a < 0 && (a = 0), s.splice(a, 1);
  }
  return _.cr[n] = s, Ah(), true;
}
function gh(n, t, e, i) {
  const s = [..._.cr[n]];
  for (let r = 0; r < e; r++) {
    const a = s.indexOf(t);
    if (a < 0) return false;
    s.splice(a, 1);
  }
  return s.length >= i;
}
function zo(n, t) {
  const e = t.occhi || 0;
  if (e <= 4) return [{ offer: [], cr: 0, label: "Gratis" }];
  const types=[...new Set(t.tipo||[])].filter(type=>_.cr[n].filter(x=>x===type).length>=2), s=_.field[n].filter(Boolean), a = [], o = (l) => l.card.nome.split(",")[0];
  if (e <= 6) types.forEach(r=>a.push({offer:[],cr:2,type:r,label:`2 Cristalli ${r}`})), s.forEach((l) => a.push({ offer: [l], cr: 0, label: `Offri ${o(l)}` }));
  else if (e <= 8) {
    for(const r of types) s.forEach((l) => a.push({ offer: [l], cr: 2,type:r, label: `Offri ${o(l)} + 2 Cristalli ${r}` }));
    for (let l = 0; l < s.length; l++) for (let c = l + 1; c < s.length; c++) a.push({ offer: [s[l], s[c]], cr: 0, label: `Offri ${o(s[l])} + ${o(s[c])}` });
  } else for (let l = 0; l < s.length && a.length < 6; l++) for (let c = l + 1; c < s.length && a.length < 6; c++) for (let h = c + 1; h < s.length && a.length < 6; h++) a.push({ offer: [s[l], s[c], s[h]], cr: 0, label: `3 Offerte: ${o(s[l])} + ${o(s[c])} + ${o(s[h])}` });
  return a;
}
const cu = (n) => n.offer.reduce((t, e) => t + e.card.atk + 1, 0);
function fd(n, t) {
  const e = zo(n, t);
  return e.length ? e.sort((i, s) => cu(i) - cu(s))[0] : null;
}
function R_(n, t) {
  return new Promise((e) => {
    const i = _t("pay");
    i.innerHTML = `<div class="ph">RICHIAMO</div><div class="pn">${n.nome.split(",")[0]}</div><div class="pc">${"\u25C9".repeat(n.occhi)} \xB7 scegli come pagare</div>` + t.map((s, r) => `<button data-i="${r}">${s.label}</button>`).join("") + '<button class="no" data-i="-1">Annulla</button>', i.classList.remove("hidden"), i.onpointerdown = (s) => {
      s.stopPropagation();
      const r = s.target.closest("button");
      r && (i.classList.add("hidden"), e(+r.dataset.i < 0 ? null : t[+r.dataset.i]));
    };
  });
}
function Bo(n) {
  const t = n.occhi || 0, e = n.tipo && n.tipo[0] || "";
  return t <= 4 ? "gratis" : t <= 6 ? "1 Offerta o 2 Cristalli " + e : t <= 8 ? "2 Offerte o 1 Offerta + 2 Cristalli " + e : "3 Offerte (o Altare del Triplice Sacrificio)";
}
function ko(n, t) {
  const e = /Costo (\d)/.exec(n.effetto), i = e ? +e[1] : 1, s = (/Scuola ([A-Z/]+)/.exec(t.card.effetto) || [0, ""])[1].split("/");
  return { type: n.tipo[0], n: i, extra: s.includes(n.tipo[0]) ? 0 : 1 };
}
function hu(n, t) {
  const e = n.effetto || "", i = [], s = [];
  for (const r of e.split(new RegExp("(?<=[.!])\\s+"))) {
    const a = /^(Se [^:]{3,90}):\s*(.+?)\.?$/.exec(r.trim());
    if (!a) continue;
    const o = a[1];
    if (t === "D" ? /Guardia/.test(o) && !/in Assalto/.test(o) : /Assalto/.test(o) && !/in Guardia/.test(o)) {
      let l = a[2].replace(/^l'attaccante resta Congelato/i, "Congela chi lo attacca").replace(/^il mostro attaccante resta Congelato/i, "Congela chi lo attacca");
      s.push(l.charAt(0).toUpperCase() + l.slice(1));
    }
  }
  return t === "A" ? (i.push(`Assalto \xB7 ${n.atk} ATK`, "attacca"), /quando attacca|se attacca|ogni volta che attacca/i.test(e) && !s.length && s.push("ha un effetto quando attacca")) : i.push(`Guardia \xB7 ${n.def} DEF`, "non attacca, regge con la DEF"), i.join(" \xB7 ") + (s.length ? " \xB7 " + s.join(" \xB7 ") : "");
}
function P_(n, t) {
  return new Promise((e) => {
    let i = _t("pospick");
    i || (i = document.createElement("div"), i.id = "pospick", _t("hud").appendChild(i)), _.pendPos = t, _h(), i.innerHTML = `<div class="ph">${n.nome.split(",")[0]} \xB7 scegli la posizione</div><div class="pb"><button data-p="A"><b>\u2694 ASSALTO</b><span>${hu(n, "A")}</span></button><button data-p="D"><b>\u26E8 GUARDIA</b><span>${hu(n, "D")}</span></button></div><button class="px" data-p="X">Annulla</button>`, i.classList.remove("hidden"), Ne("Scegli Assalto o Guardia");
    const s = (r) => {
      i.classList.add("hidden"), i.onpointerdown = null, _.pendPos = null, e(r);
    };
    i.onpointerdown = (r) => {
      r.stopPropagation();
      const a = r.target.closest("[data-p]");
      if (!a) return;
      const o = a.dataset.p;
      s(o === "X" ? null : o);
    };
  });
}
async function vh(n, t, e, i = "A", s = fd(n, e)) {
  if (!s) return null;
  if(s.cr && !mh(n,s.type||e.tipo[0],s.cr,0))return null;
  for (const a of s.offer) mt(a.fig.chest(), "OFFERTA", "small"), await Zn(a);
  if (_.field[n][t] && (t = _.field[n].findIndex((a) => !a)), t < 0) return null;
  const r = Ln(n, t, e, i);
  return r.offered = (s.offer || []).length, pa((n === "me" ? "Evocato: " : "Avv evoca: ") + e.nome.split(",")[0] + " (" + (i === "A" ? "Assalto" : "Guardia") + ")", n === "me" ? "good" : "warn"), await Nr(r), !_.over && (e.occhi || 0) >= 5 && (n === "me" ? Nc("Un'evocazione possente\u2026 vediamo se regge il mio gioco!", "info") : Nc("Ammira il vero cuore del mio mazzo: " + e.nome.split(",")[0] + "!", "boss")), await resolveSummon(r,true), r;
}
async function xh(n) {
  const t = _.trap[n].findIndex(Boolean);
  if (t < 0) return false;
  const e = _.trap[n][t];
  _.trap[n][t] = null, pt.flash(e.mesh.position.clone().setY(0.3), 4172031, 2.2), pt.shockwave(e.mesh.position, 4172031, 2.5, 0.6), mt(e.mesh.position.clone().setY(0.4), "INSIDIA DISTRUTTA", "small good");
  const i = e.mesh;entering.delete(i);
  return await fn(0.5, (s) => {
    i.material.opacity = 1 - s, i.material.transparent = true, i.position.y = .15 + s * 0.5, i.rotation.x = -Math.PI / 2 + s * 0.8;
  }), ae.remove(i), Qn(n,e.card), true;
}
async function lo(n) {
  const first=(n.card.effetto||"").split(".")[0];
  if(first.startsWith("Se Evocato:")){
    const enemies=_.field[Ye(n.side)].filter(Boolean).sort((a,b)=>he(b)-he(a));
    const foe=enemies[0], friends=_.field[n.side].filter(Boolean);
    const heal=/guadagni (\d+) Anima/.exec(first);
    if(heal){_.an[n.side]+=Number(heal[1]);mt(n.fig.chest(),"+"+heal[1]);pt.fx_heal(n.fig.chest())}
    if(first.includes("pesca 1 carta") && hr(n.side).length){rn(n.side).push(hr(n.side).shift());mt(n.fig.chest(),"+1 CARTA")}
    if(first.includes("Avvelena 1 mostro avversario")&&foe){
      foe.poison=Math.max(foe.poison||0,3)
      if(first.includes("-200 Assalto e -200 Anima"))foe.wolfVenom=3
      Ge(foe,"VELENO","p")
    }
    if(n.card.nome==="Cervo dell'Alba"&&n.pos==="D"&&!n.shield){
      n.shield=true;n.dawnShield=true;Ge(n,"SCUDO","sh")
    }
    if(first.includes("Brucia 1 mostro")&&foe){foe.burn=Math.max(foe.burn||0,2);Ge(foe,"BRUCIATO","bn")}
    if(first.includes("questo mostro guadagna 300 Assalto"))n.atkTemp=(n.atkTemp||0)+300;
    if(first.includes("tutti i tuoi mostri FUOCO"))for(const u of friends)if(u.card.tipo.includes("FUOCO"))u.atkTemp=(u.atkTemp||0)+300;
    if(first.includes("tutti i mostri avversari perdono 300 Assalto"))for(const u of enemies)u.atkTemp=(u.atkTemp||0)-300;
    if(first.includes("dona Scudo")){
      const target=first.includes("questo mostro")?n:friends.filter(u=>!u.shield).sort((a,b)=>he(b)-he(a))[0];
      if(target){target.shield=true;Ge(target,"SCUDO","sh")}
    }
    if(first.includes("Congela")){
      const targets=first.includes("tutti")?enemies.filter(u=>he(u)<=1800):enemies.filter(u=>!first.includes("in Guardia")||u.pos==="D").slice(0,1);
      for(const u of targets){u.frozen=true;u.keepFrozen=true;Ge(u,"CONGELATO","fz")}
    }
    if(first.includes("distruggi 1 mostro avversario con 1500")){const victim=enemies.find(u=>he(u)<=1500);if(victim)await Zn(victim)}
  }
  const t = /^Se Evocato: [^.]*?infliggi (\d+) danni all'Anima avversaria/.exec(n.card.effetto || "");
  if (t) {
    const e = Ye(n.side);
    if (_.an[e] -= +t[1], pt.fx_damage(n.fig.chest(), 16732192), mt(n.fig.chest(), "-" + t[1]), Bt(), Bn()) return;
  }
  const text=n.card.effetto||""
  if(/^Se Evocato: [^.]*?distruggi 1 Arcano o Insidia avversaria/.test(text)){
    if(await xh(Ye(n.side))){
      if(text.includes("Se ci riesci, guadagna 300 Assalto"))n.atkMod=(n.atkMod||0)+300
    }else mt(n.fig.chest(),"NESSUN BERSAGLIO","small")
    await Ve(.25)
  }
  if(text.includes("Se Evocato: metti 1 mostro avversario in Guardia")){
    const foe=_.field[Ye(n.side)].filter(u=>u?.pos==="A").sort((a,b)=>he(b)-he(a))[0]
    if(foe){
      foe.pos="D"
      await fn(.3,q=>{
        foe.fig.u.guard.value=q
        foe.cardMesh.rotation.z=(foe.side==="opp"?Math.PI:0)+q*Math.PI/2
      })
      if(text.includes("resta Congelato")){
        foe.frozen=true
        Ge(foe,"CONGELATO","fz")
      }
      if(text.includes("distruggi 1 Reliquia")){
        const relic=foe.relics?.find(item=>item.card.categoria==="RELIQUIA")
        if(relic)Ed(foe,relic)
      }
    }
  }
  Bt();
}
const he = (n) => Math.max(0, n.card.atk + n.atkMod + (n.atkTemp || 0) + $_(n)), Li = (n) => Math.max(0, n.card.def + (n.defTemp || 0) + j_(n));
function I_(n) {
  const t = /\+(\d+) Assalto/.exec(n.effetto);
  return t ? +t[1] : 0;
}
function L_(n) {
  var t;
  return ((t = (n && n.relics || []).find((e) => e.card.categoria === "EQUIPAGGIAMENTO")) == null ? void 0 : t.card) || null;
}
function Hi(n, t) {
  return (n && n.relics || []).some((e) => typeof t == "string" ? e.card.slug === t : t.test(e.card.effetto || ""));
}
function ua(n) {
  const t = n.formula && n.formula.card, e = L_(n), i = t ? t.tipo : e && e.tipo && e.tipo.length ? e.tipo : n.card.tipo;
  let s = he(n), r = false, a = null;
  return t ? (s = Math.min(s + I_(t), A_[n.card.occhi] || 99999), a = Ai(t), r = /perforant/.test(t.effetto)) : /danni perforanti/i.test(n.card.effetto || "") && (r = "guardia"), { atk: s, types: i, pierce: r, shape: a, formula: t, equip: e, vfx: rd(n.card, t, e) };
}
function ud(n, t) {
  return n.some((e) => (T_[e] || []).some((i) => t.card.tipo.includes(i))) ? 200 : 0;
}
function da(n, t, e, i = true) {
  const s = e.atk + ud(e.types, t), r = { a: s, d: 0, destroyDef: false, destroyAtt: false, dmgDefOwner: 0, dmgAttOwner: 0, bonus: s - e.atk };
  if (e.shape === "Velo") return { ...r, veil: true };
  if (t.pos === "A") {
    const a = he(t);
    r.d = a, s > a ? (r.destroyDef = true, r.dmgDefOwner = s - a) : s < a ? (r.destroyAtt = i, r.dmgAttOwner = i ? a - s : 0) : (r.destroyDef = true, r.destroyAtt = i);
  } else {
    const a = Li(t);
    r.d = a, s > a ? (r.destroyDef = true, e.pierce && (r.dmgDefOwner = s - a)) : s < a && (r.dmgAttOwner = i ? a - s : 0);
  }
  return t.protect && (r.destroyDef = false), n.protect && (r.destroyAtt = false), r.destroyDef && t.shield && (r.destroyDef = false, r.shieldAbsorbDef = true), r.destroyAtt && n.shield && (r.destroyAtt = false, r.shieldAbsorbAtt = true), r;
}
window.__battleTest = { battle: da, attackProfile: ua, cycleBonus: ud, runDemo: (n) => Sd(n), getDemos: () => Md };
const Ye = (n) => n === "me" ? "opp" : "me";
function Ne(n) {
  _t("hint").textContent = n;
}
function Go(n) {
  const t = n.clone().project(Xe);
  return [(t.x * 0.5 + 0.5) * window.innerWidth, (-t.y * 0.5 + 0.5) * window.innerHeight];
}
const fs = [];
let Oc = false;
const Mi = [];
function pa(n, t = "") {
  if (!n) return;
  const e = typeof _ < "u" && _ && _.turn ? _.turn : 1;
  if (Mi.length && Mi[0].text === n && Mi[0].turn === e) return;
  Mi.unshift({ turn: e, text: n, cls: t }), Mi.length > 20 && (Mi.length = 20);
  const i = _t("log-list");
  i && (i.innerHTML = Mi.map((s) => `<div class="log-row ${s.cls}"><small>T${s.turn}</small>${s.text}</div>`).join(""));
}
function dd(n, t) {
  pa(n, t || ""), _t("feed") && (fs.length && fs[fs.length - 1].text === n || (fs.push({ text: n, cls: t }), Oc || U_()));
}
async function U_() {
  Oc = true;
  const n = _t("feed");
  for (; fs.length; ) {
    const t = fs.shift(), e = document.createElement("div");
    for (e.className = "fe " + (t.cls || ""), e.textContent = t.text, n.appendChild(e), e.offsetWidth, e.classList.add("in"); n.children.length > 3; ) n.firstChild.remove();
    setTimeout(() => {
      e.classList.add("out"), setTimeout(() => e.remove(), 400);
    }, 3400), await new Promise((i) => setTimeout(i, fs.length > 2 ? 350 : 700));
  }
  Oc = false;
}
let fu = 0;
function mt(n, t, e = "") {
  if (e.includes("small")) {
    dd(t, e);
    return;
  }
  let [i, s] = Go(n);
  s -= fu++ % 3 * 26, setTimeout(() => fu--, 1200);
  const r = document.createElement("div");
  r.className = "dmg " + e, r.textContent = t, r.style.left = i + "px", r.style.top = s + "px", _t("floaters").appendChild(r), setTimeout(() => r.remove(), 1500);
}
function ys(n) {
  return "#" + new Lt(n).getHexString();
}
function D_(n, t) {
  const e = _t("title");
  e.style.setProperty("--c", ys(ve[n.tipo[0]])), e.innerHTML = `<div class="k">${n.categoria === "MAGO" ? "MAGO" : "RICHIAMO"} \xB7 ${n.rarita || ""} \xB7 ${n.tipo.join("/")}</div><div class="n">${n.nome.split(",")[0].toUpperCase()}</div>
   <div class="s">${"\u25C9".repeat(n.occhi)} &nbsp;<span class="a">ASSALTO ${n.atk}</span><span class="g">GUARDIA ${n.def}</span></div>`, e.classList.remove("hidden"), e.style.animation = "none", e.offsetWidth, e.style.animation = "";
}
function O_() {
  const n = _.sel;
  n && n.kind === "hand" && _.hand[n.i] ? ke(_.hand[n.i]) : n && n.kind === "unit" && n.u ? ke(n.u.card, n.u) : ke(null);
}
function ke(n, t, e) {
  const i = _t("info");
  if (clearTimeout(i._t), !n) {
    i.classList.add("hidden");
    return;
  }
  e && (i._t = setTimeout(O_, 3500));
  const s = n.atk != null;
  let r = "";
  if (s) {
    const c = t ? he(t) : n.atk, h = t ? Li(t) : n.def;
    r = `<div class="st"><span class="a">ASSALTO ${c}</span> \xB7 <span class="g">GUARDIA ${h}</span>${t && t.poison ? " \xB7 \u2620 Veleno " + t.poison : ""}</div>`;
  }
  let a = "";
  s && (a = `<div class="fx">${t ? "" : "RICHIAMO: " + Bo(n)}${t && t.formula ? "FORMULA CARICATA: " + t.formula.card.nome + " \xB7 cariche " + t.formula.charges : ""}${t && t.frozen ? " \xB7 CONGELATO" : ""}</div>`);
  const o = t && t.relics && t.relics.length ? '<div class="fxl" style="color:#ffd878">' + t.relics.map((c) => "\u2726 " + c.card.nome + ": " + c.card.effetto).join("<br>") + "</div>" : "", l = n.effetto || (n.categoria === "MAGO" ? "<i>Mago \xB7 Nessun effetto innato: il potere nasce dall'Equipaggiamento.</i>" : n.lore || "");
  i.innerHTML = `<h3>${n.nome}</h3><div class="meta">${n.categoria} \xB7 ${(n.tipo || []).join("/")}${n.occhi ? " \xB7 " + n.occhi + " OCCHI" : ""}</div>${r}<div>${l}</div>${o}${a}`, i.classList.remove("hidden");
  const art=ha[n.nome]||ps[n.nome];
  if(art)inspect(i,yi+"assets/carte/"+art+".webp",n.nome,s?(t?"In campo · ":"")+"Assalto "+(t?he(t):n.atk)+" · Guardia "+(t?Li(t):n.def):"",n.effetto||n.lore||i.querySelector(".meta").nextElementSibling.textContent,i.querySelector(".meta").textContent)
}
function pd() {
  const n = _t("hand");
  n.innerHTML = "";
  const t = _.hand.length, e = Math.min(innerWidth*.083,innerHeight*.224,85)
  const stride=Math.min(e+3,(innerWidth*.60-e)/Math.max(1,t-1))
  _.hand.forEach((i, s) => {
    const r = document.createElement("div");
    r.className = "card";r.style.setProperty("--aura",ys(ve[i.tipo?.[0]]??0xffbd66));r.ariaLabel=i.nome;
    const a = ha[i.nome] || ps[i.nome];
    a ? r.style.backgroundImage = `url(${yi}assets/carte/${a}.webp)` : (r.classList.add("gen"), r.innerHTML = i.atk != null ? `<div class="nm">${i.nome.split(",")[0]}</div><div class="sym" style="color:${ys(ve[i.tipo[0]])}">\u25C9</div><div class="ty">${"\u25C9".repeat(i.occhi || 0)} ${i.tipo[0]}<br>${i.atk} / ${i.def}</div>` : `<div class="nm">${i.nome}</div><div class="sym">${Ai(i) === "Onda" ? "\u224B" : Ai(i) === "Velo" ? "\u25CC" : "\u27B6"}</div><div class="ty">FORMULA \xB7 ${Ai(i).toUpperCase()}<br>${i.tipo[0]}</div>`, r.style.borderColor = ys(ve[i.tipo[0]]));
    if(a&&i.atk!=null){
      const stats=document.createElement("span"),guard=document.createElement("b")
      stats.className="duelStats";guard.textContent=i.def;stats.append(String(i.atk),guard);r.append(stats)
    }
    const o = s - (t - 1) / 2, l = _.sel && _.sel.kind === "hand" && _.sel.i === s;
    if (r.style.left = o * stride - e / 2 + "px", r.style.transform = l ? "perspective(460px) translateY(-54%) scale(1.38) rotateY(-9deg)" : `perspective(600px) translateY(${Math.min(11,o*o*1.5)}%) rotateZ(${Math.max(-10,Math.min(10,o*3.6))}deg) rotateX(6deg)`, r.style.zIndex = l ? 60 : 10 + s, l && r.classList.add("sel"), Mn && _.active === "me" && !_.busy) {
      const c = $i(i);
      c && (r.classList.add("off"), r.title = c);
    }
    r.style.transformStyle="preserve-3d"
    for(let depth=1;depth<=3;depth++){
      const side=document.createElement("i")
      side.style.cssText="position:absolute;inset:0;border-radius:inherit;border:1px solid "+(depth===2?"#674832":"#c89e54")+";pointer-events:none;transform:translateZ(-"+depth+"px)"
      r.append(side)
    }
    r.addEventListener("pointerdown", (c) => {
      c.stopPropagation(), Bc(s);
    }), n.appendChild(r);
  });
}
const qn = { me: 6e3, opp: 6e3 }, co = { me: 6e3, opp: 6e3 };
let Ll = null;
function Nc(n, t = "info") {
  if (!n) return;
  let e = document.getElementById("opp-react");
  e || (e = document.createElement("div"), e.id = "opp-react", (document.getElementById("ui") || document.body).appendChild(e));
  const i = document.querySelector("#plate-opp .who"), s = i ? i.textContent : "SFIDANTE";
  e.className = "opp-react " + t, e.innerHTML = "<b>" + s + "</b><span>\xAB" + n + "\xBB</span>", e.offsetWidth, e.classList.add("show"), Ll && clearTimeout(Ll), Ll = setTimeout(() => e.classList.remove("show"), 2700);
}
function N_() {
  pt.shake = Math.max(pt.shake || 0, 0.92);
  const n = document.getElementById("ui") || document.body;
  n.classList.remove("arena-shake"), n.offsetWidth, n.classList.add("arena-shake"), setTimeout(() => n.classList.remove("arena-shake"), 320);
}
function F_(n, t) {
  if (qn["_t" + n] === t) return;
  const e = qn[n];
  qn["_t" + n] = t;
  const i = _t("plate-" + n), s = t < e, r = Math.max(1e3, co[n] || 6e3), a = Math.min(100, Math.max(0, t / r * 100));
  if (_t("bar-" + n).style.width = a + "%", setTimeout(() => _t("chip-" + n).style.width = a + "%", 450), s) {
    const c = e - t, h = c >= 1e3;
    i.classList.remove("hit"), i.offsetWidth, i.classList.add("hit");
    const f = document.createElement("div");
    f.className = "lpd" + (h ? " heavy" : ""), f.textContent = "-" + c, i.appendChild(f), setTimeout(() => f.remove(), 1450), h && N_(), n === "opp" && _ && !_.over && t > 0 && t <= r * 0.35 && !_.oppLowReacted && (_.oppLowReacted = true, Nc("Non \xE8 ancora finita\u2026 il mio mazzo arde ancora!", "warn"));
  } else if (t > e) {
    i.classList.remove("heal"), i.offsetWidth, i.classList.add("heal");
    const c = document.createElement("div");
    c.className = "lph", c.textContent = "+" + (t - e), i.appendChild(c), setTimeout(() => c.remove(), 1400);
  }
  const o = performance.now(), l = () => {
    const c = Math.min(1, (performance.now() - o) / 800);
    qn[n] = Math.round(e + (t - e) * (1 - Math.pow(1 - c, 3))), _t("an-" + n).textContent = qn[n], c < 1 && requestAnimationFrame(l);
  };
  l();
}
function Bt() {
  for (const o of ["me", "opp"]) F_(o, Math.max(0, _.an[o]));
  Id(), Ah();
  const n = !o2() && _.active === "me" && !_.busy && !_.over;
  _t("btn-end").classList.toggle("ready", n), _t("btn-end").innerHTML = _.active === "me" ? "FINE<br>TURNO" : "<small>TURNO</small><br>AVVERSARIO", _t("deck-me").textContent = _.deck.length, _t("oss-me").textContent = _.oss.me.length, _t("deck-opp").textContent = _.oppDeck.length, _t("hand-opp").textContent = _.oppHand.length, _t("turn").textContent = "TURNO " + _.turn, _t("btn-end").disabled = _.busy || _.active !== "me" || _.over, pd(), _h();
  const t = _.sel && _.sel.kind === "unit" ? _.sel.u : null;
  _t("btn-direct").classList.toggle("hidden", !(t && t.pos === "A" && !t.attacked && !t.frozen && _.phase !== "SCRITTURA 2" && _.turn > 1 && _.field.opp.every((o) => !o) && !_.busy)), _t("btn-pos").classList.toggle("hidden", !(t && (!t.posChanged || Mn && /cambiare la posizione di questo mostro anche dopo/.test(t.card.effetto || "") && !t.aliante) && !t.formula && !t.frozen && !t.locked && !_.busy && _.active === "me"));
  const e = _t("btn-mut");
  e && e.classList.toggle("hidden", !(Mn && t && fr(t) && !_.busy && _.active === "me"));
  const i = _.sel && _.sel.kind === "hand" ? _.hand[_.sel.i] : null, s = _t("btn-play");
  if (s) {
    const o = !!(i && Vo.includes(i.categoria) && !_.busy && _.active === "me" && !_.over);
    if (s.classList.toggle("hidden", !o), o) {
      const l = $i(i);
      s.classList.toggle("off", !!l), s.textContent = "GIOCA " + i.nome.split(",")[0].toUpperCase();
    }
  }
  const r = _t("btn-set");
  if (r) {
    const o = !!(i && i.categoria === "ARCANO" && i.sottotipo === "LAMPO" && Sn("me") >= 0 && !_.busy && _.active === "me" && !_.over);
    r.classList.toggle("hidden", !o);
  }
  const a = _t("btn-abil");
  if (a) {
    const o = !!(Mn && t && /1 volta per turno: fai tornare in mano 1 mostro avversario/.test(t.card.effetto || "") && !t.velUsed && _.field.opp.some(Boolean) && _.phase !== "SCONTRO" && !_.busy && _.active === "me" && !_.over), l = !!(t && Hi(t, "bastone_ossa_vive") && !t.abilUsed && _.field.opp.some((h) => h && h.pos === "D") && !_.busy && _.active === "me" && !_.over), c = o || l;
    a.classList.toggle("hidden", !c), l ? a.textContent = "DISTRUGGI GUARDIA (1/T)" : o && (a.textContent = "RIMBALZA (1/T)");
  }
  (_.busy || _.active !== "me" || !t) && _.pend && (_.pend = null, _t("atkc").classList.add("hidden"));
}
const de = { me: [], opp: [], occ: [], terr: null };
function z_() {
  for (const t of ["me", "opp"]) for (let e = 0; e < 5; e++) {
    const i = new tt(new Qt(Zs + 0.36, Js + 0.36), new Gt({ color: 16760944, transparent: true, opacity: 0, blending: kt, depthWrite: false, map: Ul() }));
    i.rotation.x = -Math.PI / 2, i.position.copy(Ze(t, e)), i.position.y = 0.04, i.renderOrder = 6, ae.add(i), de[t].push(i);
  }
  for (let t = 0; t < 5; t++) {
    const e = new tt(new Qt(Zs * 0.82 + 0.24, Js * 0.82 + 0.24), new Gt({ color: 11895039, transparent: true, opacity: 0, blending: kt, depthWrite: false, map: Ul() }));
    e.rotation.x = -Math.PI / 2, e.position.copy(On("me", t)), e.position.y = 0.04, e.renderOrder = 6, ae.add(e), de.occ.push(e);
  }
  const n = new tt(new Qt(Zs * 0.85 + 0.26, Js * 0.85 + 0.26), new Gt({ color: 7405464, transparent: true, opacity: 0, blending: kt, depthWrite: false, map: Ul() }));
  n.rotation.x = -Math.PI / 2, n.position.set(-4.05, 0.04, 1), n.renderOrder = 6, ae.add(n), de.terr = n;
}
let Ka;
function Ul() {
  if (Ka) return Ka;
  const n = document.createElement("canvas");
  n.width = 128, n.height = 160;
  const t = n.getContext("2d");
  return t.fillStyle = "rgba(255,255,255,.16)", t.fillRect(10, 10, 108, 140), t.strokeStyle = "#fff", t.lineWidth = 10, t.shadowColor = "#fff", t.shadowBlur = 14, t.strokeRect(10, 10, 108, 140), Ka = new on(n), Ka;
}
function _h() {
  for (const t of ["me", "opp"]) de[t].forEach((e) => e.userData.on = 0);
  if (de.occ.forEach((t) => t.userData.on = 0), de.terr && (de.terr.userData.on = 0), _.busy || _.active !== "me") return;
  const n = _.sel;
  if (n && n.kind === "hand") {
    const t = _.hand[n.i];
    if (t.categoria === "FORMULA") _.field.me.forEach((e, i) => {
      if (e && e.card.categoria === "MAGO" && !e.formula) {
        const s = ko(t, e);
        gh("me", s.type, s.n, s.extra) && (de.me[i].userData.on = 1, de.me[i].material.color.set(10186239));
      }
    });
    else if ((t.categoria === "RELIQUIA" || t.categoria === "EQUIPAGGIAMENTO") && Sn("me") >= 0) {
      const e = t.equip && t.equip.slot || (/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(t.effetto || "") || [])[1], i = t.categoria === "EQUIPAGGIAMENTO" || t.solo_maghi || t.equip && t.equip.bersaglio === "MAGO";
      _.field.me.forEach((s, r) => {
        s && (!i || s.card.categoria === "MAGO") && (!e || !s.relics.some((a) => (a.card.equip && a.card.equip.slot || "") === e || (a.card.effetto || "").startsWith(e))) && (de.me[r].userData.on = 1, de.me[r].material.color.set(i ? 16765024 : 7393535));
      });
    } else if (t.categoria === "ARCANO") {
      if (/Scegli 1 tuo mostro LUCE/.test(t.effetto || "") && _.field.me.forEach((e, i) => {
        e && bn(e).includes("LUCE") && (de.me[i].userData.on = 1, de.me[i].material.color.set(16770720));
      }), t.sottotipo === "LAMPO") {
        const e = Sn("me");
        e >= 0 && (de.occ[e].userData.on = 1, de.occ[e].material.color.set(11895039));
      }
    } else if (t.categoria === "INSIDIA" && !$i(t)) {
      const e = Sn("me");
      e >= 0 && (de.occ[e].userData.on = 1, de.occ[e].material.color.set(13648127));
    } else t.categoria === "TERRENO" && de.terr ? (de.terr.userData.on = 1, de.terr.material.color.set(ve[t.tipo[0]] || 7405464)) : Be(t) && !$i(t) && _.field.me.forEach((e, i) => {
      e || (de.me[i].userData.on = 1, de.me[i].material.color.set(16762976));
    });
  }
  if (n && n.kind === "unit" && !ia(n.u) && _.field.opp.forEach((t, e) => {
    t && (de.opp[e].userData.on = 1, de.opp[e].material.color.set(16728128));
  }), n && n.kind === "unit" && (de.me[n.u.idx].userData.on = 1, de.me[n.u.idx].material.color.set(16777215)), _.pendPos != null && de.me[_.pendPos] && (de.me[_.pendPos].userData.on = 1, de.me[_.pendPos].material.color.set(16769168)), n && n.kind === "unit" && n.u && !ia(n.u)) {
    const t = _.field.opp.filter(Boolean).map((i) => i.fig.base), e = _.turn > 1 && t.length === 0;
    _s.updateAttackBeams(n.u.fig.base, t, e);
  } else _s.updateAttackBeams(null, [], false);
}
const Qa = /* @__PURE__ */ new Map();
function B_(n) {
  const t = [];
  return n.frozen && t.push(["fz", "\u2744 CONGELATO"]), n.poison && t.push(["p", "\u2620 AVVELENATO" + (n.poison > 1 ? " " + n.poison : "")]), n.locked && t.push(["lk", "\u{1F512} SIGILLATO"]), n.shield && t.push(["sh", "\u2726 SCUDO"]), n.burn && t.push(["bn", "\u{1F525} BRUCIATO"]), t;
}
const wo = /* @__PURE__ */ new Map();
function Ge(n, t, e = "") {
  if (!n || !n.fig) return;
  let i = wo.get(n);
  i || (i = document.createElement("div"), _t("floaters").appendChild(i), wo.set(n, i)), i.className = "scall " + e, i.textContent = t, i.style.animation = "none", i.offsetWidth, i.style.animation = "", i._until = performance.now() + 1900;
}
function k_() {
  const n = performance.now();
  for (const [t, e] of wo) {
    if (!_.field.me.includes(t) && !_.field.opp.includes(t) || n > e._until) {
      e.remove(), wo.delete(t);
      continue;
    }
    const i = t.fig.chest();
    i.y += 0.55;
    const [s, r] = Go(i);
    e.style.transform = `translate(${s}px,${r}px) translate(-50%,-100%)`;
  }
}
function G_() {
  const n = /* @__PURE__ */ new Set();
  for (const t of ["me", "opp"]) for (const e of _.field[t]) {
    if (!e) continue;
    n.add(e);
    let i = Qa.get(e);
    i || (i = document.createElement("div"), i.className = "badge", _t("floaters").appendChild(i), Qa.set(e, i));
    const s = e.fig.base.clone();
    s.z += t==="me"?.53:.84;
    const [r, a] = Go(s), o = he(e), l = Li(e), c = o > e.card.atk ? " buff" : o < e.card.atk ? " debuff" : "", h = l > e.card.def ? " buff" : l < e.card.def ? " debuff" : "";
    let f = `<span class="${e.pos === "A" ? "on" : ""} a${c}">\u2694 ${o}</span><span class="${e.pos === "D" ? "on" : ""} g${h}">\u{1F6E1} ${l}</span>${e.formula ? '<span class="f">\u25C8</span>' : ""}`;
    const u = (e.relics || []).filter((x) => x.card.categoria === "EQUIPAGGIAMENTO");
    u.length && (f += u.map((x) => `<span class="eq">\u2726 ${x.card.nome.split(" ").slice(0, 2).join(" ")}</span>`).join(""));
    const p = B_(e), g = p.length ? `<div class="sts">${p.map(([x, m]) => `<span class="st ${x}">${m}</span>`).join("")}</div>` : "";
    f += g, i._h !== f && (i.innerHTML = f, i._h = f), i.classList.toggle("hasst", p.length > 0), i.style.transformOrigin="top center",i.style.transform = `translate(${r}px,${a}px) translate(-50%,0) scale(${Math.min(1,window.innerHeight/(t==="opp"?475:395),window.innerWidth/680)})`, i.style.opacity = e.fig.u.dissolve.value > 0.5 ? 0 : 1, i.style.setProperty("--c", ys(ve[e.card.tipo[0]]));
  }
  for (const [t, e] of Qa) n.has(t) || (e.remove(), Qa.delete(t));
}
const fn = (n, t) => pt.job(n, t), ge = (n, t, e) => new P(n, t, e), md = () => Math.tan(as.degToRad(Xe.fov) / 2);
function gd(n) {
  for(const t of cr){
    t.alphaT=!n||n.has(t)?1:0
    t.inFocus=!!n&&n.has(t)
    t.mat.depthTest=!t.inFocus
    t.mesh.frustumCulled=!t.inFocus
  }
}
function vd(n) {
  Kn = 1, _t("hud").classList.add("action"), _t("skip").classList.remove("hidden"), gd(n), _.focus = [...n], ke(null);
}
async function Eo() {
  const n = (_.focus || []).filter((e) => cr.has(e));
  hn.tpos.copy(xs), hn.tlook.copy(lr), gd(null), _t("fx-label").classList.add("hidden");
  const t = n.map((e) => [e.scale, e.stage.clone()]);
  await fn(0.45, (e) => {
    const i = Vi(e);
    n.forEach((s, r) => {
      s.scale = t[r][0] + (1 - t[r][0]) * i, s.stage.copy(t[r][1]).multiplyScalar(1 - i);
    });
  }), n.forEach((e) => {
    e.scale = 1, e.stage.set(0, 0, 0), e.offset.set(0, 0, 0);
  }), _t("hud").classList.remove("action"), _t("skip").classList.add("hidden"), Kn = 1, _.focus = [];
}
_t("skip").addEventListener("pointerdown", (n) => {
  n.stopPropagation(), Kn = Math.max(Kn, 5);
});
oa.addEventListener("pointerdown", () => {
  _ && _.focus && _.focus.length && (Kn = Math.max(Kn, 5));
}, true);
function V_(n) {
  const t = md() * Xe.aspect, e = Math.max(4.8, 2.6 / (t * 2) * 1.1);
  hn.tpos.set(n.x*.72+(n.x>0?-.75:.75),1.62,n.z+e),hn.tlook.set(n.x,1.19,n.z);
}
function H_(n, t, e) {
  const i = t.clone().sub(n).setY(0), s = i.length();
  i.normalize();
  const a = ge(i.z, 0, -i.x).clone().negate(), o = i.clone().negate(), l = as.degToRad(e === "Onda" ? 58 : 28), c = n.clone().add(t).multiplyScalar(0.5), h = md() * Xe.aspect, f = s * Math.cos(l) + 3.4, u = Math.max(4.8, f / (2 * h) * 1.04 + s * Math.sin(l) * 0.45), p = a.multiplyScalar(Math.cos(l)).add(o.multiplyScalar(Math.sin(l))).normalize();
  hn.tpos.copy(c).addScaledVector(p, u), hn.tpos.y = 3.65, hn.tlook.copy(c).setY(1.05);hn.tpos.addScaledVector(p,1.35);
}
function yh(n) {
  Hc = Math.max(Hc, performance.now() + n * 1e3);
}
function Fc(n = "#c01020", t = 1) {
  const e = _t("vig");
  e && (e.style.setProperty("--c", n), e.style.opacity = String(0.55 * t), e.classList.remove("go"), e.offsetWidth, e.classList.add("go"));
}
let to;
function W_() {
  if (to) return to;
  const n = document.createElement("canvas");
  n.width = n.height = 256;
  const t = n.getContext("2d");
  t.translate(128, 128);
  const e = t.createRadialGradient(0, 0, 4, 0, 0, 90);
  e.addColorStop(0, "rgba(255,255,255,.9)"), e.addColorStop(0.35, "rgba(255,255,255,.25)"), e.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = e, t.beginPath(), t.ellipse(0, 0, 60, 26, 0, 0, 7), t.fill(), t.strokeStyle = "#fff", t.shadowColor = "#fff", t.shadowBlur = 10;
  for (let i = 0; i < 9; i++) {
    let s = i / 9 * 6.283 + Math.random() * 0.4, r = 10, a = 0, o = 0;
    for (t.lineWidth = 4, t.beginPath(), t.moveTo(0, 0); r < 120; ) r += 12 + Math.random() * 10, s += (Math.random() - 0.5) * 0.6, a = Math.cos(s) * r, o = Math.sin(s) * r * 0.55, t.lineTo(a, o), t.lineWidth = Math.max(1, t.lineWidth - 0.5);
    t.stroke();
  }
  return to = new on(n), to;
}
function xd(n, t, e, i) {
  const s = pt.groundDisc(W_(), t, 0.1, n.clone().setY(0.03), 1);
  return s.renderOrder = 7, pt.job(i, (r) => {
    const a = Math.min(1, r * 4);
    s.scale.setScalar(0.1 + e * Vi(a)), s.material.opacity = r < 0.7 ? 1 : (1 - r) / 0.3;
  }, () => pt.kill(s)), s;
}
let _d = 0;
async function Nr(n) {
  const t = _d++ > 0;
  _.busy = true, Bt();
  const e = n.fig, i = ve[n.card.tipo[0]], s = Ze(n.side, n.idx);
  e.u.dissolve.value = 1, e.scale = 1, n.cardMesh.material.emissiveIntensity = 1, vd(/* @__PURE__ */ new Set([e])), V_(s.clone().setZ(s.z + 0.3)), t && (Kn = 1 / 0.55), xd(s, i, 3.4, 2.6), pt.flash(s.clone().setY(0.1), i, 1.6), pt.shake = 0.25;
  for (let a = 0; a < 26; a++) pt.add.emit(s.clone().add(ge((Math.random() - 0.5) * 1.4, 0.05, (Math.random() - 0.5) * 0.6)), ge((Math.random() - 0.5) * 0.8, 1.5 + Math.random() * 2, 0), Math.random() < 0.5 ? 16752704 : i, 0.12, 0.9);
  battleSeal(s,i,3.6,1.35);await Ve(0.35), pt.summon(s, i, 2), D_(n.card, n.pos);
  const r = (e.h || 2) * 1.05;
  await fn(1, (a) => {
    const o = Vi(a);
    e.u.dissolve.value = Math.max(0, 1 - a * 1.6), e.offset.y = -r * (1 - o), e.scale = 1 + 0.85 * o;
    for (let l = 0; l < 3; l++) pt.norm.emit(s.clone().add(ge((Math.random() - 0.5) * 1.6, 0.05, (Math.random() - 0.5) * 0.5)), ge((Math.random() - 0.5) * 1.2, Math.random() * 1.4, (Math.random() - 0.5) * 0.4), 3813416, 0.35, 0.9);
    Math.random() < 0.6 && pt.add.emit(s.clone().add(ge((Math.random() - 0.5) * 1.2, Math.random() * r * o, 0)), ge(0, 1.2, 0), Math.random() < 0.5 ? 16760944 : i, 0.1, 0.7);
  }), e.offset.y = 0, e.u.dissolve.value = 0, yh(0.07), pt.shockwave(s, i, 4.2, 0.7), pt.shake = 0.5, pt.flash(e.chest(), i, 2.4), pt.burst(s.clone().add(ge(0, 0.1, 0)), 6969928, 50, 3, 0.35, { norm: true, g: 1 }), await Ve(0.55), n.cardMesh.material.emissiveIntensity = 0.08, _t("title").classList.add("hidden"), await Eo(), pt.shockwave(s, i, 3.2, 0.5), _.busy = false, Bt();
}
async function Zn(n) {
  const t = n.fig;
  if (/Se viene distrutta: l'avversario scarta 1 carta a caso/.test(n.card.effetto)) {
    const r = n.side === "me" ? _.oppHand : _.hand;
    if (r.length) {
      const a = r.splice(Math.floor(Math.random() * r.length), 1)[0];
      _.oss[Ye(n.side)].push(a), mt(t.chest(), "SCARTO: " + a.nome.split(",")[0], "small");
    }
  }
  const e = ve[n.card.tipo[0]], i = t.base.clone(), s = (t.h || 2) * t.scale;
  await fn(0.16, (r) => {
    t.u.flash.value = r, t.offset.x = (Math.random() - 0.5) * 0.08;
  }), yh(0.06), pt.shatter(t.root.position, s, e), xd(i, 16719904, 2.6, 1.4), await fn(0.95, (r) => {
    t.u.dissolve.value = Math.max(1e-3, r), t.u.flash.value = 0.8 * (1 - r), t.offset.set(0, -r * r * s * 0.6, 0);
    for (let a = 0; a < 3; a++) pt.norm.emit(i.clone().add(ge((Math.random() - 0.5) * 1, Math.random() * s * (1 - r), (Math.random() - 0.5) * 0.4)), ge((Math.random() - 0.5) * 0.5, 0.8 + Math.random(), 0), 2762274, 0.3, 1.2);
    Math.random() < 0.7 && pt.add.emit(i.clone().add(ge((Math.random() - 0.5) * 0.9, 0.3 + Math.random() * s * 0.8, 0)), ge(0, -2.2 - Math.random() * 1.5, 0), Math.random() < 0.5 ? 13691135 : 16724032, 0.16, 0.5);
  }), fa(n);
}
let sealTexture
function battleSeal(origin,hue,size,duration,collapse=false){
  sealTexture??=ri(384,384,(ctx)=>{
    ctx.translate(192,192);ctx.strokeStyle="#fff";ctx.shadowColor="#fff";ctx.shadowBlur=5
    for(const radius of [108,147,156]){
      ctx.lineWidth=radius===147?4:1.6
      ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.stroke()
    }
    for(let k=0;k<24;k++){
      ctx.rotate(Math.PI/12);ctx.beginPath()
      ctx.moveTo(-12,126);ctx.lineTo(0,k%3?141:176);ctx.lineTo(12,126)
      ctx.lineTo(0,k%3?110:74);ctx.closePath();ctx.stroke()
    }
  })
  const seal=pt.groundDisc(sealTexture,hue,size,origin)
  seal.position.y=.18
  pt.job(duration,q=>{
    const v=collapse?1-q:q
    seal.scale.setScalar(size*(.22+.78*Vi(v)))
    seal.rotation.z=q*1.35
    seal.material.opacity=Math.sin(Math.PI*q)*.93
  },()=>pt.kill(seal))
}
async function yd(n, t, e, i = []) {
  const s = e.vfx, r = Ye(n.side), a = n.fig.base.clone(), o = t[0] ? t[0].fig.base.clone() : ge(a.x, 0, r === "me" ? vn.me.tana : vn.opp.tana), l = o.clone().sub(a).setY(0).normalize(), c = /* @__PURE__ */ new Set([n.fig, ...t.map((M) => M.fig), ...i]);
  vd(c);
  const h = 0.8, f = a.clone().addScaledVector(l, -h), u = o.clone().addScaledVector(l, h);
  H_(f, u, e.shape);
  const p = t.map((M) => M.fig), g = 1.32;
  await fn(0.42, (M) => {
    const y = Vi(M);
    n.fig.stage.copy(l).multiplyScalar(-h * y), n.fig.scale = 1 + (g - 1) * y, p.forEach((I) => {
      I.stage.copy(l).multiplyScalar(h * y), I.scale = 1 + (g - 1) * y;
    });
  });
  const x = (t[0] ? t[0].fig : { chest: () => u.clone().setY(0.9) }).chest(), m = !e.formula && ["rock_eruption", "feral_claws", "steel_slash", "bone_quake", "strike"].includes(s.fx), d = m ? Math.min(f.distanceTo(u) * 0.42, 2.3) : 0.3;
  if (n.formula && n.formula.mesh) {
    const M = n.formula.mesh;
    M.material.map = ta(n.formula.card), M.material.emissiveMap = M.material.map, M.material.emissiveIntensity = 0.6, M.material.needsUpdate = true;
  }
  battleSeal(f,s.color,3.3,.46,true)
  const side=l.dot(new P(1,0,0).applyQuaternion(Xe.quaternion))*(n.fig.mesh.scale.x<0?-1:1)
  const reach=m?.34:.17
  await fn(0.22, (M) => {
    const y = M*M*(3-2*M);
    n.fig.spring=-.115*y
    n.fig.u.lunge.value=n.fig.lean-side*1.5*y
    n.fig.offset.copy(l).multiplyScalar(-0.35 * y), n.fig.offset.y = m ? 0 : 0.2 * y;
  });
  const S = pt.play(s.fx, { from: n.fig.chest(), to: x, color: s.color, variant: s.variant, atk: e.atk, targets: t.length ? t.map((M) => M.fig.chest()) : [x], dir: l });
  const dash=fn(.28, (M) => {
    const step=Vi(M)
    n.fig.spring=-.115*(1-step)+.065*Math.sin(Math.PI*M)
    n.fig.u.lunge.value=n.fig.lean+side*(-1.5+3.4*step)
    n.fig.offset.copy(l).multiplyScalar(-.35+(d+.35)*step)
    n.fig.offset.y=(m?0:.2)*(1-step)+reach*Math.sin(Math.PI*M);
    for (let y = 0; y < 3; y++) pt.add.emit(n.fig.chest().add(ge((Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4)), l.clone().multiplyScalar(-1.5), s.color, 0.16, 0.35);
  })
  await S
  for(const pos of t.length?t.map(unit=>unit.fig.chest()):[x]){
    battleSeal(pos,s.color,e.atk>=1500?3.9:2.7,.58)
    for(let j=0;j<16;j++){
      const angle=Math.PI*j/8
      pt.add.emit(pos.clone(),ge(Math.sin(angle)*3,1+2*(j%3),Math.cos(angle)*3),j%4?s.color:0xffe6b5,.095,.35)
    }
  }
  {
    const M = e.atk >= 1500, y = Math.min(1.6, Math.max(0.65, (e.atk || 900) / 1100));
    if (yh(Math.min(0.11, 0.045 + (e.atk || 800) / 3400 * 0.065)), pt.shake = Math.min(0.95, 0.38 + (e.atk || 800) / 2600 * 0.52), Oe.impact(y, !t.length), pt.doubleShockwave(x.clone().setY(0), s.color, M ? 4.8 : 3.5), pt.flash(x, 16777215, M ? 2.6 : 1.8), t.length) M && (Fc(ys(s.color), 0.6), Si = 0.7);
    else {
      Fc("#d01020", 1), Si = 1;
      const I = _t("plate-" + r);
      I && (I.classList.remove("direct"), I.offsetWidth, I.classList.add("direct"));
    }
  }
  for (const M of t) {
    M.fig.u.flash.value = Math.max(M.fig.u.flash.value, 0.6);
    const guarded=M.pos==="D"||M.shield
    const y=l.clone().multiplyScalar(guarded?.18:.55)
    fn(.4,q=>{
      const recoil=Math.sin(Math.PI*Math.sqrt(q))*(1-q)*1.6
      M.fig.offset.copy(y).multiplyScalar(recoil)
      M.fig.spring=-(guarded?.07:.15)*recoil
      M.fig.offset.y=guarded?0:.18*recoil
    });
  }
  await Promise.all([dash,Ve(.4)])
  await fn(.25,q=>{
    const k=q*q*(3-2*q)
    n.fig.offset.copy(l).multiplyScalar(d*(1-k))
    n.fig.u.lunge.value=n.fig.lean+side*1.9*(1-k)
    n.fig.spring=-.055*Math.sin(q*Math.PI)
  })
  n.fig.spring=0;n.fig.offset.set(0,0,0);n.fig.u.lunge.value=n.fig.lean
}
async function To(n,t){
  try{await executeAttack(n,t)}
  finally{
    if(_.focus?.length)await Eo()
    _.busy=false
    Bt()
  }
}
async function executeAttack(n, t) {
  if (pa((n.side === "me" ? "Tu: " : "Avv: ") + n.card.nome.split(",")[0] + (t ? " attacca " + t.card.nome.split(",")[0] : " ATTACCO DIRETTO!"), t ? "warn" : "dmg"), !t || he(n) >= 1800) {
    const o = xs.clone().lerp(lr, 0.14);
    hn.tpos.copy(o), setTimeout(() => {
      (!_.focus || !_.focus.length) && hn.tpos.copy(xs);
    }, 520);
  }
  _.busy = true, _.sel = null, Bt(), ke(null);
  const e = ua(n), i = Ye(n.side);
  let s = t ? [t] : [];
  if (t && e.shape === "Onda" && (s = [t, _.field[i][t.idx - 1], _.field[i][t.idx + 1]].filter(Boolean)), await Q_(n, t)) {
    n.attacked = true, await Eo(), _.busy = false, Bt(), Bn();
    return;
  }
  Object.assign(e,ua(n));
  if (await yd(n, s, e), !t) {
    const o = n.fig.chest().add(ge(0, 0, i === "me" ? 2.5 : -2.5));
    _.an[i] -= e.atk, pt.fx_damage(o, 16721976), mt(o, "-" + e.atk);
  }
  const r = /* @__PURE__ */ new Set();
  let a = 0;
  if (s.forEach((o, l) => {
    const c = da(n, o, e, l === 0);
    if (c.veil) {
      o.poison = 3, mt(o.fig.chest(), "VELENO", "small good");
      return;
    }
    c.bonus && mt(n.fig.chest(), "+" + c.bonus + " CICLO", "small good"), c.destroyDef && r.add(o), c.destroyAtt && r.add(n), c.dmgDefOwner && (_.an[o.side] -= c.dmgDefOwner, pt.fx_damage(o.fig.chest(), 16721976), mt(o.fig.chest(), "-" + c.dmgDefOwner)), c.dmgAttOwner && (_.an[n.side] -= c.dmgAttOwner, pt.fx_damage(n.fig.chest(), 16721976), mt(n.fig.chest(), "-" + c.dmgAttOwner)), c.shieldAbsorbDef && (o.shield = false, o.dawnShield=false, pt.flash(o.fig.chest(), 16769136, 2.6), Ge(o, "\u2726 SCUDO ASSORBE", "sh")), c.shieldAbsorbAtt && (n.shield = false, n.dawnShield=false, pt.flash(n.fig.chest(), 16769136, 2.6), Ge(n, "\u2726 SCUDO ASSORBE", "sh")), !c.dmgDefOwner && !c.dmgAttOwner && !c.destroyDef && !c.shieldAbsorbDef && mt(o.fig.chest(), "RESPINTO", "small"), c.destroyDef && e.formula && /guadagni 500 Anima/.test(e.formula.effetto) && (a += 500);
  }), await t2(n, s, r), a && (_.an[n.side] += a, pt.fx_heal(n.fig.chest()), mt(n.fig.chest(), "+" + a, "good")), n.extraAtk ? (n.extraAtk = false, n.attacked = false, mt(n.fig.chest(), "2\xB0 ATTACCO \xB7 FOLGORE", "small good")) : n.attacked = true, n.atkTemp = n.atkTemp || 0, n.formula && (n.formula.charges--, n.formula.charges <= 0)) {
    const o = n.formula;
    n.formula = null, _.occ[n.side][o.slot] = null, _.oss[n.side].push(o.card), bo(n.side, o.card.tipo[0]), pt.flash(o.mesh.position, 10186239, 1), ae.remove(o.mesh), ae.remove(o.link);
  }
  Bt(), await Ve(0.35), await Promise.all([...r].map((o) => Zn(o))), await Eo(), _.busy = false, Bt(), Bn();
}
const Md = [{ label: "FUOCO \xB7 Vampata", att: "Cinerion, Titano di Brace", as: "me", tgt: "Serakoth" }, { label: "GHIACCIO \xB7 Brina", att: "Veskara, Tessitrice di Brina", as: "me", tgt: "Abyssarc" }, { label: "FULMINE \xB7 Folgore", att: "Kerzath, Pilastro del Fulmine", as: "me", tgt: "Vornakil" }, { label: "ROCCIA \xB7 Terra", att: "Vornakil", as: "me", tgt: "Serakoth" }, { label: "MAROSO \xB7 Acqua", att: "Abyssarc", as: "opp", tgt: "Vornakil" }, { label: "OMBRE \xB7 Buio", att: "Lacrimora", as: "opp", tgt: "Vornakil" }, { label: "ARTIGLI \xB7 Bestia", att: "Myrmorax", as: "me", tgt: "Serakoth" }, { label: "BRINA \xB7 Congelato", att: "Serakoth", as: "opp", tgt: "Vornakil" }, { label: "DARDO \xB7 Lancia Brina", att: "Veskara, Tessitrice di Brina", as: "me", f: "Lancia di Brina", tgt: "Abyssarc" }, { label: "DARDO \xB7 Raggio Alba", att: "Veskara, Tessitrice di Brina", as: "me", f: "Raggio dell'Alba", tgt: "Abyssarc" }, { label: "ONDA \xB7 Eclisse", att: "Veskara, Tessitrice di Brina", as: "me", f: "Onda d'Eclisse", tgt: "Abyssarc", multi: ["Corazzon", "Serakoth"] }, { label: "VELO \xB7 Spore", att: "Veskara, Tessitrice di Brina", as: "me", f: "Nube di Spore", tgt: "Abyssarc" }];
async function Sd(n) {
  var l;
  if (_.busy || _.over) return;
  _.busy = true, _.sel = null, Bt(), (l = _t("fxmenu")) == null || l.classList.add("hidden");
  const t = [], e = (c, h, f) => {
    const u = new dh(_e[c], h);
    return u.base.copy(Ze(h, f)), t.push(u), { fig: u, side: h, card: _e[c] };
  }, i = Ye(n.as), s = e(n.att, n.as, 2), r = [e(n.tgt, i, 2)];
  n.multi && (r.push(e(n.multi[0], i, 1)), r.push(e(n.multi[1], i, 3)));
  const a = n.f ? _e[n.f] : null;
  s.formula = a ? { card: a, mesh: null } : null;
  const o = { vfx: rd(_e[n.att], a), formula: a, shape: a ? Ai(a) : null };
  await Ve(0.1), await yd(s, r, o), await Ve(0.2), await Eo(), t.forEach((c) => c.dispose()), _.busy = false, Bt();
}
function X_() {
  if (!ad) return;
  const n = _t("fxmenu");
  Md.forEach((t) => {
    const e = document.createElement("button");
    e.textContent = t.label, e.addEventListener("pointerdown", (i) => {
      i.stopPropagation(), Sd(t);
    }), n.appendChild(e);
  }), _t("btn-fx").addEventListener("pointerdown", (t) => {
    t.stopPropagation(), _.busy || n.classList.toggle("hidden");
  });
}
function Bn() {
  if (_.over) return true; // One result receipt per duel.
  if (_.an.me > 0 && _.an.opp > 0) return false;
  _.over = true;
  const n = _t("banner"), t = _.an.opp <= 0 && _.an.me > 0;
  if (Mn) {
    try {
      localStorage.setItem("nekrovahl_esito", JSON.stringify({ sfida: nn.get("sfida") || "sevrin", leader: _.leader || null, esito: t ? "vittoria" : "sconfitta", turni: _.turn, t: Date.now() }));
    } catch {
    }
    return n.innerHTML = (t ? "VITTORIA" : "SONNO") + (t && _.leader ? `<small>Hai trascritto ${_.leader.split(",")[0]}</small>` : "") + "<small>Tocca per tornare alla mappa</small>", n.classList.remove("hidden"), n.onpointerdown = () => {
      location.href = "./?ritorno=1";
    }, Bt(), true;
  }
  return n.innerHTML = (_.an.opp <= 0 ? "VITTORIA" : "SCONFITTA") + "<small>Tocca per ricominciare</small>", n.classList.remove("hidden"), n.onpointerdown = () => ph(), Bt(), true;
}
const q_ = ["NORMALE", "EFFETTO", "MAGO", "SPOGLIA", "RITO", "AMALGAMA", "MUTAZIONE"];
function Be(n) {
  return !!n && n.atk != null && q_.includes(n.categoria);
}
const Ks = { me: ge(-4.15, 0, 1.6), opp: ge(4.15, 0, -1.6) }, Qn = (n, t) => _.oss[n].push(t), rn = (n) => n === "me" ? _.hand : _.oppHand, hr = (n) => n === "me" ? _.deck : _.oppDeck;
function bn(n) {
  const t = [...n.card.tipo];
  if (n.card.categoria === "SPOGLIA") for (const e of n.relics || []) t.push(e.card.tipo[0]);
  return t;
}
function Mh(n) {
  const t = _.terr && _.terr[n.side];
  if (!t) return 0;
  const e = /guadagnano (\d+) Assalto/.exec(t.card.effetto), i = e ? +e[1] : 300;
  return t.card.tipo[0] === "VUOTO" ? n.card.categoria === "SPOGLIA" ? i : 0 : bn(n).some((s) => t.card.tipo.includes(s)) ? i : 0;
}
function bd(n, t, e) {
  let i = 0;
  if (n.card.equip) i = e === "a" ? n.card.equip.atk || 0 : n.card.equip.def || 0;
  else {
    const r = /\+(\d+) Assalto/.exec(n.card.effetto || ""), a = /\+(\d+) Guardia/.exec(n.card.effetto || "");
    i = e === "a" ? r ? +r[1] : 0 : a ? +a[1] : 0;
  }
  const s = /Affinità (\w+): bonus ×1,5/.exec(n.card.effetto || "");
  return s && bn(t).includes(s[1]) && (i = Math.round(i * 1.5)), i;
}
function Dl(n) {
  if (!n) return [];
  const t = [...bn(n)];
  return n.card.archetipo && n.card.archetipo !== "Generica" && t.push("A:" + n.card.archetipo), t.filter((e) => e !== "VUOTO");
}
function zc(n) {
  const t = _.field[n.side];
  let e = [n];
  for (const i of Dl(n)) {
    const s = [n];
    for (let r = n.idx - 1; r >= 0 && Dl(t[r]).includes(i); r--) s.unshift(t[r]);
    for (let r = n.idx + 1; r < 5 && Dl(t[r]).includes(i); r++) s.push(t[r]);
    s.length > e.length && (e = s);
  }
  return e;
}
function Y_(n) {
  const t = zc(n).length;
  return t >= 3 ? 400 : t === 2 ? 200 : 0;
}
function $_(n) {
  let t = Mh(n) + Y_(n);
  if(n.poison&&_.field[Ye(n.side)].some(u=>u&&!u.locked&&u.card.nome==="Strega dei Rovi"))t-=300;
  for (const e of n.relics || []) t += bd(e, n, "a");
  return /Se ha 2 o più Impronte diverse: \+300 Assalto/.test(n.card.effetto || "") && new Set((n.relics || []).map((e) => e.card.tipo[0])).size >= 2 && (t += 300), t;
}
function j_(n) {
  let t = Mh(n);
  if(bn(n).includes("LUCE")&&_.field[n.side].some(u=>u&&!u.locked&&u.card.nome==="Cavaliere della Lanterna"))t+=200;
  for (const e of n.relics || []) t += bd(e, n, "d");
  return _ && _.field && bn(n).includes("BUIO") && _.field[n.side].some((e) => e && e !== n && e.pos === "D" && e.card.slug === "ostrakhel") && (t += 300), t;
}
function Sn(n) {
  for (let t = 0; t < 5; t++) if (!_.occ[n][t] && !_.trap[n][t]) return t;
  return -1;
}
function wd(n) {
  const t = _t("terrain-pill");
  if (!t) return;
  if (!n) {
    t.classList.add("hidden"), t.textContent = "";
    return;
  }
  const e = (n.tipo || []).join("/");
  t.textContent = "\u2726 TERRENO ATTIVO: " + n.nome + (e ? " (" + e + " +300)" : ""), t.classList.remove("hidden");
}
async function ho(n, t) {
  const e = _.terr[n];
  e && (ae.remove(e.mesh), Qn(n, e.card)), _.terreno = t, wd(t), _s.applyTerrainCard(t), pa("TERRENO ATTIVATO: " + t.nome + " (" + (t.tipo || []).join("/") + ")", "good");
  const i = oi(t, Ks[n].clone(), false, false, true);
  n === "opp" && (i.rotation.z = Math.PI), _.terr[n] = { card: t, mesh: i };
  const s = ve[t.tipo[0]] || 16777215;
  mt(Ks[n].clone().setY(0.6).setX(n === "me" ? -3.2 : 3.2), "TERRENO \xB7 " + t.nome.toUpperCase(), "small good"), await pt.fx_terreno(s, Ks[n]);
}
async function Vr(n, t) {
  const e = rn(n), i = e[t];
  if (!i || _.over) return false;
  const s = (r) => n === "me" && Ne(r);
  if (n === "opp" && i.categoria !== "INSIDIA" && await Ho(i, "opp"), i.categoria === "TERRENO") {
    const r = _.terr[n] && _.terr[n].card.nome;
    return e.splice(t, 1), _.sel = null, r && mt(Ks[n].clone().setY(0.9).setX(n === "me" ? -3.2 : 3.2), "SOSTITUISCE " + r.toUpperCase() + " \u2192 OSSARIO", "small"), await ho(n, i), Bt(), s(`${r ? `1 Terreno per lato: ${r} va all'Ossario. ` : ""}${i.nome}: mostri ${i.tipo.join("/")} +${Mh({ side: n, card: { tipo: i.tipo, categoria: "" }, relics: [] }) || 300} Assalto e Guardia`), true;
  }
  if (i.categoria === "INSIDIA") {
    const r = Sn(n);
    if (r < 0) return s("Zone Occulte piene"), false;
    if (!_.cr[n].length) return s("Un'Insidia costa 1 Cristallo qualsiasi: non ne hai"), false;
    mh(n, "-", 0, 1), e.splice(t, 1), _.sel = null;
    const a = oi(i, On(n, r), true, false, true);
    return n === "opp" && (a.rotation.z = Math.PI), _.trap[n][r] = { card: i, mesh: a, turn: _.turn }, pt.flash(On(n, r).setY(0.2), 9055202, 1.4), Bt(), s(i.nome + " occultata (1 Cristallo): si attiva dal turno avversario"), true;
  }
  return i.categoria === "ARCANO" ? (e.splice(t, 1), await bh(n, i) ? (Qn(n, i), _.sel = null, Bt(), true) : (e.splice(t, 0, i), Bt(), false)) : false;
}
async function Sh(n, t) {
  const e = rn(n), i = e[t];
  if (!i || i.categoria !== "ARCANO" || i.sottotipo !== "LAMPO") return false;
  const s = Sn(n);
  if (s < 0) return n === "me" && Ne("Zone Occulte piene"), false;
  e.splice(t, 1), n === "me" && (_.sel = null);
  const r = oi(i, On(n, s), true, false, true);
  return n === "opp" && (r.rotation.z = Math.PI), _.trap[n][s] = { card: i, mesh: r, turn: _.turn, lampo: true }, pt.flash(On(n, s).setY(0.25), ve[i.tipo[0]] || 16770720, 1.6), Bt(), n === "me" && Ne(i.nome + " occultato (Lampo): si attiva anche nel turno avversario"), true;
}
function Z_(n, t) {
  return window.__autoLampo ? Promise.resolve(true) : new Promise((e) => {
    const i = _t("pay");
    i.innerHTML = `<div class="ph">REPLICA LAMPO</div><div class="pn">${n.nome}</div><div class="pc">Proteggi ${t.card.nome.split(",")[0]} e guadagna +500 Anima?</div><button data-k="1">ATTIVA LAMPO</button><button class="no" data-k="0">Non ora</button>`, i.classList.remove("hidden"), i.onpointerdown = (s) => {
      s.stopPropagation();
      const r = s.target.closest("button");
      r && (i.classList.add("hidden"), e(r.dataset.k === "1"));
    };
  });
}
async function bh(n, t, e = null) {
  const i = t.effetto, s = (l) => n === "me" && Ne(l), r = ge(0, 0.5, n === "me" ? 1.2 : -1.2), a = ve[t.tipo[0]] || 11567359, o = async (l) => {
    ke(t), mt(r, "ARCANO \xB7 " + t.nome.toUpperCase(), "small good"), await pt.fx_arcano(r, l || r, a);
  };
  if (/pesca 2 carte/i.test(i)) {
    const l = hr(n);
    if (!l.length) return s("Mazzo vuoto"), false;
    await o(r);
    for (let c = 0; c < 2 && l.length; c++) rn(n).push(l.shift());
    return /guadagni anche 200 Anima/i.test(i) && _.oss[n].some(Be) && (_.an[n] += 200, pt.fx_heal(r), mt(r, "+200", "good")), s(t.nome + ": peschi 2 carte"), true;
  }
  if (/Scegli 1 tuo mostro LUCE/.test(i)) {
    if(e&&(!_.field[n].includes(e)||!bn(e).includes("LUCE")))return false;
    const l = e || _.field[n].filter((c) => c && bn(c).includes("LUCE")).sort((c, h) => he(h) - he(c))[0];
    return l ? (await o(l.fig.chest()), l.protect = true, _.an[n] += 500, pt.fx_heal(l.fig.chest()), mt(l.fig.chest(), "+500", "good"), mt(l.fig.chest(), "INDISTRUTTIBILE \xB7 +500 ANIMA", "small good"), Bt(), await Ve(0.3), true) : (s("Serve un tuo mostro LUCE sul Terreno"), false);
  }
  if (/evocalo (in una tua Tana libera, |sul Terreno )in Guardia/i.test(i)) {
    const l = _.field[n].findIndex((u) => !u), c = /4 o meno Occhi/i.test(i) ? 4 : 99, h = _.oss[n].map((u, p) => [u, p]).filter(([u]) => Be(u) && u.categoria !== "MUTAZIONE" && (u.occhi || 0) <= c).sort((u, p) => p[0].atk - u[0].atk)[0];
    if (l < 0 || !h) return s(l < 0 ? "Nessuna Tana libera" : "Nessun mostro valido nel tuo Ossario"), false;
    await o(Ze(n, l)), _.oss[n].splice(h[1], 1);
    const f = Ln(n, l, h[0], "D");
    return await Nr(f), await resolveSummon(f), true;
  }
  if (t.slug === "altare_triplice_sacrificio" || /Offri 3 mostri che controlli/.test(i)) {
    if (_.altareUsed) return s("Puoi attivare 1 solo Altare del Triplice Sacrificio per turno"), false;
    const l = _.field[n].filter(Boolean);
    if (l.length < 3) return s("Servono 3 mostri sul Terreno da offrire"), false;
    const c = rn(n), h = hr(n), f = c.findIndex((m) => Be(m) && (m.occhi || 0) >= 9), u = f < 0 ? h.findIndex((m) => Be(m) && (m.occhi || 0) >= 9) : -1;
    if (f < 0 && u < 0) return s("Nessun mostro con 9+ Occhi in mano o nel Mazzo"), false;
    const p = f >= 0 ? c.splice(f, 1)[0] : h.splice(u, 1)[0];
    _.altareUsed = true, await o(r);
    for (const m of l.slice(0, 3)) mt(m.fig.chest(), "TRIPLICE OFFERTA", "small"), await Zn(m);
    const g = _.field[n].findIndex((m) => !m);
    if (g < 0) return false;
    await pt.fx_ritual(Ze(n, g), ve[p.tipo[0]] || 16769680);
    const x = Ln(n, g, p, "A");
    return x.offered = 3, await Nr(x), await resolveSummon(x), s(p.nome.split(",")[0] + " evocato tramite Altare del Triplice Sacrificio!"), true;
  }
  if (t.sottotipo === "RITUALE" || t.slug === "patto_sangue_rituale") {
    const l = rn(n), c = l.findIndex((S) => Be(S) && (S.categoria === "RITO" || (S.occhi || 0) >= 7));
    if (c < 0) return s("Serve un mostro RITO (o 7+ Occhi) in mano"), false;
    const h = l[c], f = h.occhi || 7, u = [..._.field[n].filter(Boolean).map((S) => ({ kind: "field", u: S, lv: S.card.occhi || 1 })), ...l.map((S, M) => ({ kind: "hand", x: S, idx: M, lv: S.occhi || 1 })).filter((S) => S.idx !== c && Be(S.x))];
    if (u.reduce((S, M) => S + M.lv, 0) < f) return s(`Servono mostri con almeno ${f} Occhi totali da offrire`), false;
    const g = [];
    let x = 0;
    for (const S of u.sort((M, y) => M.lv - y.lv)) if (g.push(S), x += S.lv, x >= f) break;
    l.splice(c, 1), await o(r);
    for (const S of g) if (S.kind === "field") mt(S.u.fig.chest(), "OFFERTA RITUALE", "small"), await Zn(S.u);
    else {
      const M = l.indexOf(S.x);
      M >= 0 && (l.splice(M, 1), Qn(n, S.x));
    }
    const m = _.field[n].findIndex((S) => !S);
    if (m < 0) return false;
    await pt.fx_ritual(Ze(n, m), ve[h.tipo[0]] || 14262527);
    const d = Ln(n, m, h, "A");
    return d.offered = g.length, await Nr(d), await resolveSummon(d), s(h.nome.split(",")[0] + " evocato tramite RITO!"), true;
  }
  if (t.sottotipo === "AMALGAMA" || t.slug === "amalgama_anime") {
    const l = rn(n), c = _.field[n].filter(Boolean), h = l.filter((m) => Be(m));
    if (c.length + h.length < 2) return s("Servono 2 mostri da fondere (Terreno o mano)"), false;
    const f = _.abiss && _.abiss[n] || [];
    let u = f.find((m) => m.categoria === "AMALGAMA");
    if (u ? f.splice(f.indexOf(u), 1) : u = Object.values(_e).find((m) => m.categoria === "AMALGAMA") || Object.values(_e).find((m) => m.slug === "ostrakhel"), !u) return s("Nessun mostro Amalgama disponibile"), false;
    const p = [];
    for (const m of c) p.length < 2 && p.push({ kind: "field", u: m, pos: m.fig.base.clone() });
    for (const m of h) p.length < 2 && p.push({ kind: "hand", x: m, pos: r.clone() });
    await o(r);
    for (const m of p) if (m.kind === "field") mt(m.u.fig.chest(), "AMALGAMA", "small"), await Zn(m.u);
    else {
      const d = l.indexOf(m.x);
      d >= 0 && (l.splice(d, 1), Qn(n, m.x));
    }
    const g = _.field[n].findIndex((m) => !m);
    if (g < 0) return false;
    await pt.fx_fusion(p[0].pos, p[1].pos, Ze(n, g), ve[u.tipo[0]] || 11555071);
    const x = Ln(n, g, u, "A");
    return await Nr(x), await resolveSummon(x), s(u.nome.split(",")[0] + " fuso tramite AMALGAMA!"), true;
  }
  if (t.slug === "campana_vespro" || /Rintocco del Vespro/.test(i)) {
    const l = Ye(n);
    await o(r);
    const c = _.trap[l].findIndex(Boolean);
    if (c >= 0) {
      const h = _.trap[l][c];
      _.trap[l][c] = null, ae.remove(h.mesh), rn(l).push(h.card), mt(h.mesh.position.clone().setY(0.5), "RINTOCCO \xB7 IN MANO", "small good");
    } else if (_.terr[l]) {
      const h = _.terr[l];
      _.terr[l] = null, ae.remove(h.mesh), rn(l).push(h.card), mt(h.mesh.position.clone().setY(0.5), "TERRENO IN MANO", "small good");
    }
    for (const h of _.field[l]) h && (h.atkTemp = (h.atkTemp || 0) - 300, pt.flash(h.fig.chest(), 10481880, 1.8), mt(h.fig.chest(), "-300 VENTO", "small"));
    return s("Campana del Vespro: tutti i mostri avversari perdono 300 Assalto!"), true;
  }
  if (t.slug === "tempesta_cenere" || /Infliggi 500 danni all'Anima avversaria/.test(i)) {
    const l = Ye(n);
    await o(r), _.an[l] -= 500, pt.fx_damage(ge(0, 0.7, l === "me" ? 1.5 : -1.5), 16734750), mt(ge(0, 0.9, l === "me" ? 1.5 : -1.5), "-500");
    const c = _.field[l].filter(Boolean).sort((h, f) => he(f) - he(h))[0];
    return c && (c.atkTemp = (c.atkTemp || 0) - 300, c.burn = Math.max(c.burn || 0, 2), pt.flash(c.fig.chest(), 16734750, 2.2), Ge(c, "\u{1F525} BRUCIATO \xB7 -300", "bn")), Bt(), Bn(), s("Tempesta di Cenere: -500 Anima e Bruciatura!"), true;
  }
  if (t.slug === "benedizione_alba" || /Guadagni 700 Anima/i.test(i)) {
    await o(r), _.an[n] += 700, pt.fx_heal(r), mt(r, "+700", "good");
    const l = _.field[n].filter(Boolean).sort((c, h) => he(h) - he(c))[0];
    return l && (l.shield = true, Ge(l, "\u2726 SCUDO ATTIVO", "sh"), pt.flash(l.fig.chest(), 16770720, 2.2)), Bt(), s("Benedizione dell'Alba: +700 Anima e Scudo!"), true;
  }
  if (t.slug === "folgore_sagrato" || /Distruggi 1 Arcano o Insidia avversaria/i.test(i)) {
    const l = Ye(n);
    return await o(r), await xh(l), _.an[l] -= 300, pt.fx_damage(ge(0, 0.7, l === "me" ? 1.5 : -1.5), 8448255), mt(ge(0, 0.9, l === "me" ? 1.5 : -1.5), "-300"), Bt(), Bn(), s("Folgore del Sagrato: -300 Anima!"), true;
  }
  if (t.slug === "marea_glaciale" || /Congela 1 mostro avversario fino al prossimo turno/i.test(i)) {
    const l = Ye(n);
    await o(r);
    const c = _.field[l].filter(Boolean).sort((h, f) => he(f) - he(h))[0];
    c && (c.frozen = true, c.keepFrozen = true, pt.flash(c.fig.chest(), 7396607, 2.4), Ge(c, "\u2744 CONGELATO", "fz"));
    for (const h of _.field[n]) h && bn(h).includes("ACQUA") && (h.atkTemp = (h.atkTemp || 0) + 300, pt.flash(h.fig.chest(), 7396607, 1.8), mt(h.fig.chest(), "+300 ACQUA", "small good"));
    return Bt(), s("Marea Glaciale attivata!"), true;
  }
  if (t.slug === "eclissi_delle_tane" || /distruggi tutti i mostri sul Terreno/i.test(i)) {
    await o(r);
    const l = [..._.field.me.filter(Boolean), ..._.field.opp.filter(Boolean)];
    return await Promise.all(l.map((c) => Zn(c))), Bt(), s("Eclissi delle Tane: tutti i mostri distrutti!"), true;
  }
  if (t.slug === "riflusso_dell_anima" || /fai tornare in mano tutti i mostri sul Terreno/i.test(i)) {
    await o(r);
    for (const l of ["me", "opp"]) for (const c of [..._.field[l]]) c && (rn(l).push(c.card), fa(c, true));
    return Bt(), s("Riflusso dell'Anima: tutti i mostri tornano in mano!"), true;
  }
  return s("Questo Arcano non \xE8 ancora disponibile nel duello 3D"), false;
}
async function ea(n, t, e) {
  const i = rn(n), s = i[t];
  if (!s || !e) return false;
  const r = s.categoria === "EQUIPAGGIAMENTO" || s.solo_maghi || s.equip && s.equip.bersaglio === "MAGO", a = (u) => n === "me" && Ne(u);
  if (r && e.card.categoria !== "MAGO") return a(s.nome.split(",")[0] + " si equipaggia solo su un MAGO"), false;
  n === "opp" && s && await Ho(s, "opp");
  const o = Sn(n);
  if (o < 0) return a("Zone Occulte piene"), false;
  const l = s.equip && s.equip.slot || (/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(s.effetto || "") || [])[1];
  if (l && e.relics.some((u) => (u.card.equip && u.card.equip.slot || "") === l || (u.card.effetto || "").startsWith(l))) return a(e.card.nome.split(",")[0] + " ha gi\xE0 un equipaggiamento " + l), false;
  i.splice(t, 1), n === "me" && (_.sel = null);
  const c = oi(s, On(n, o), false, false, true);
  n === "opp" && (c.rotation.z = Math.PI);
  const h = { card: s, mesh: c, slot: o, dur: s.categoria === "EQUIPAGGIAMENTO" ? 99 : +(/Durabilità (\d)/.exec(s.effetto || "") || [0, 3])[1], relic: true };
  e.relics.push(h), _.occ[n][o] = h;
  const f = ve[s.tipo && s.tipo[0] || "LUCE"] || 15777888;
  return s.categoria === "EQUIPAGGIAMENTO" && e.fig && e.fig.setEquipAura && e.fig.setEquipAura(f), (s.slug === "aegis_reliquiario" || /non può essere distrutto/.test(s.effetto || "")) && (e.shield = true, Ge(e, "\u2726 SCUDO ATTIVO", "sh")), mt(e.fig.chest(), (s.categoria === "EQUIPAGGIAMENTO" ? "EQUIP \xB7 " : "RELIQUIA \xB7 ") + s.nome.toUpperCase(), "small good"), await pt.fx_reliquia(On(n, o), e.fig.chest(), f), Bt(), a(`${s.nome} su ${e.card.nome.split(",")[0]}: Assalto ${he(e)} \xB7 Guardia ${Li(e)}`), true;
}
function Ed(n, t) {
  if (ae.remove(t.mesh), _.occ[n.side][t.slot] = null, n.relics = n.relics.filter((e) => e !== t), Qn(n.side, t.card), n.fig && n.fig.setEquipAura) {
    const e = n.relics.find((i) => i.card.categoria === "EQUIPAGGIAMENTO");
    n.fig.setEquipAura(e ? ve[e.card.tipo && e.card.tipo[0] || "LUCE"] || 15777888 : 0);
  }
}
function fr(n) {
  return !n || !_.abiss || _.active !== n.side || _.phase === "SCONTRO" || n.born >= _.turn ? null : _.abiss[n.side].find((t) => (t.effetto || "").includes("Muta da \xAB" + n.card.nome + "\xBB")) || null;
}
async function wh(n) {
  const t = fr(n);
  if (!t) return;
  const e = _.busy;
  _.busy = true;
  const i = n.side;
  _.abiss[i].splice(_.abiss[i].indexOf(t), 1);
  const s = n.card, r = ve[t.tipo[0]], a = pt.fx_mutation(n.fig.chest(), r);
  await fn(0.38, (o) => {
    n.fig.scale = 1 - o * 0.75, n.fig.u.flash.value = o;
  }), n.fig.dispose(), ae.remove(n.cardMesh), n.card = t, n.base = s, n.velUsed = false, n.cardMesh = oi(t, Ze(i, n.idx), false, n.pos === "D"), i === "opp" && (n.cardMesh.rotation.z += Math.PI), n.fig = new dh(t, i), n.fig.base.copy(Ze(i, n.idx)), n.fig.u.guard.value = n.pos === "D" ? 1 : 0, n.fig.scale = 0.25, await fn(0.48, (o) => {
    n.fig.scale = 0.25 + 0.75 * Vi(o), n.fig.u.flash.value = 1 - o;
  }), await a, mt(n.fig.chest(), "MUTAZIONE \xB7 " + t.nome.split(",")[0].toUpperCase(), "small good"), /i tuoi mostri LUCE guadagnano 200 Assalto fino alla fine del turno/.test(t.effetto) && _.field[i].forEach((o) => o && bn(o).includes("LUCE") && (o.atkTemp += 200, mt(o.fig.chest(), "+200", "small good"))), /1 volta per turno: fai tornare in mano 1 mostro avversario/.test(t.effetto) && (n.velUsed = true, await ma(i, () => true)), _.busy = e, i === "me" && (_.sel = null), Bt();
}
async function ma(n, t) {
  const e = Ye(n), i = _.field[e].filter((r) => r && t(r)).sort((r, a) => he(a) - he(r))[0];
  if (!i) return false;
  pt.flash(i.fig.chest(), 9429184, 2.6), mt(i.fig.chest(), "TORNA IN MANO", "small"), await fn(0.4, (r) => {
    i.fig.offset.y = r * 1.6, i.fig.alphaT = 1 - r;
  });
  const s = i.base || i.card;
  return i.base && _.abiss[e].push(i.card), fa(i, true), rn(e).push(s), Bt(), true;
}
function mn(n, t, e = null) {
  if (e && (e.card.slug === "aurelion_vahl" || /Non può essere bersaglio di Insidie/.test(e.card.effetto || "") || Hi(e, "mantello_eclissi")) || _.field[Ye(n)].some((r) => r && /I tuoi mostri LUCE non possono essere bersaglio di Insidie/.test(r.card.effetto || "")) && e && bn(e).includes("LUCE")) return -1;
  const s = _.trap[n] || [];
  for (let r = 0; r < 5; r++) {
    const a = s[r];
    if (a && !a.lampo && a.card.effetto && t.test(a.card.effetto) && a.turn < _.turn) return r;
  }
  return -1;
}
function J_(n, t) {
  const e = _.trap[n] || [];
  for (let i = 0; i < 5; i++) {
    const s = e[i];
    if (s && s.lampo && s.card.effetto && t.test(s.card.effetto) && s.turn < _.turn) return i;
  }
  return -1;
}
async function gn(n, t, e = 12591176) {
  const i = _.trap[n][t], s = i.mesh;
  if (!i.open) {
    const r = ta(i.card);
    s.material.map = r, s.material.emissiveMap = r, s.material.needsUpdate = true;
  }
  Fc("#901030", 0.65), mt(s.position.clone().setY(0.5), (i.lampo ? "LAMPO \xB7 " : "INSIDIA \xB7 ") + i.card.nome.toUpperCase(), "small"), ke(i.card), await pt.fx_insidia(s.position, e), await Ve(0.25), (i.card.sottotipo || "") !== "PERSISTENTE" ? (_.trap[n][t] = null, ae.remove(s), Qn(n, i.card)) : i.open = true;
}
async function K_(n, t) {
  const e = mn(n, /richiudi 1 Occhio aperto/);
  return e < 0 || !t || t.occhiAperti <= 0 ? false : (await gn(n, e, 6955184), t.occhiAperti = Math.max(0, t.occhiAperti - 1), mt(t.mesh.position.clone().setY(0.6), "SIGILLO DEL SONNO \xB7 -1 OCCHIO", "small"), pt.flash(t.mesh.position.clone().setY(0.3), 6955184, 2.2), Bt(), true);
}
async function resolveSummon(unit, normal=false){
  if(_.over||!_.field[unit.side].includes(unit))return
  const other=Ye(unit.side)
  const seal=mn(other,/Sigilla quel mostro/i,unit)
  if(seal>=0){
    await gn(other,seal,10178047)
    unit.locked=true
    _.an[unit.side]-=300
    Ge(unit,"SIGILLATO","lk")
    mt(unit.fig.chest(),"-300")
    Bt();Bn()
    return
  }
  await lo(unit)
  if(!_.over&&_.field[unit.side].includes(unit))await fo(unit,normal)
}
async function fo(n,normal) {
  const t = n.side, e = Ye(t), i = n.card.effetto || "", s = hr(t), r = rn(t);
  if (normal && /^Se Richiamat[oa]: (guarda|rivelate) le prime (\d) carte/.test(i)) {
    const l = +/prime (\d)/.exec(i)[1], c = s.splice(0, l), h = c.findIndex((f) => Be(f) && f.tipo.includes("LUCE") || /Arcano/.test(i) && f.categoria === "ARCANO");
    if (pt.flash(n.fig.chest(), 16773280, 2.2), h >= 0) {
      const f = c.splice(h, 1)[0];
      r.push(f), mt(n.fig.chest(), t === "me" ? "+ " + f.nome.split(",")[0].toUpperCase() : "+1 CARTA", "small good");
    } else mt(n.fig.chest(), "NESSUNA CARTA ADATTA", "small");
    s.push(...c), await Ve(0.4);
  }
  if (/Se Evocato: fai tornare in mano 1 mostro avversario con 3 o meno Occhi/.test(i) && (await ma(t, (l) => (l.card.occhi || 0) <= 3) || mt(n.fig.chest(), "NESSUN BERSAGLIO", "small")), n.card.slug === "ostrakhel" && (n.offered || 0) > 0) {
    const l = _.field[e].filter(Boolean).sort((c, h) => he(h) - he(c))[0];
    l && (mt(l.fig.chest(), "OSTRAKHEL \u2192 OSSARIO", "small"), await Zn(l));
  }
  if (n.card.slug === "solythra") {
    const l = _.oss[t].findIndex((c) => Be(c) && (c.tipo || []).includes("LUCE"));
    if (l >= 0) {
      const c = _.oss[t].splice(l, 1)[0];
      r.push(c), pt.fx_heal(n.fig.chest()), mt(n.fig.chest(), "+ " + c.nome.split(",")[0].toUpperCase(), "small good");
    }
  }
  if (n.card.slug === "vaelstrom") {
    let l = 0;
    for (; l < 2 && await xh(e); ) l++;
  }
  if (n.card.slug === "aurelion_vahl") for (const l of _.field[e]) l && (l.atkTemp = (l.atkTemp || 0) - 500, pt.flash(l.fig.chest(), 16770720, 2.2), mt(l.fig.chest(), "-500 ECLISSI", "small"));
  if (n.card.slug === "vorthun") {
    const l = _.field[e].filter((c) => c && (c.card.occhi || 0) <= 3).sort((c, h) => he(h) - he(c))[0];
    l && (mt(l.fig.chest(), "VORTHUN DIVORA", "small"), await Zn(l));
  }
  const a = mn(e, /Se un mostro avversario viene Evocato/, n);
  a >= 0 && !_.over && _.field[t].includes(n) && (await gn(e, a), n.pos = "D", n.locked = true, n.fig.u.guard.value = 1, n.cardMesh.rotation.z = (t === "opp" ? Math.PI : 0) + Math.PI / 2, mt(n.fig.chest(), "GUARDIA \xB7 BLOCCATO", "small"));
  Bt();
}
function returnArcane(side){
  const slot=_.trap[side].findIndex(x=>x?.card.categoria==="ARCANO")
  if(slot<0)return false
  const item=_.trap[side][slot]
  _.trap[side][slot]=null
  ae.remove(item.mesh)
  rn(side).push(item.card)
  return true
}
async function Q_(n, t) {
  const e = Ye(n.side);
  if (t && bn(t).includes("LUCE")) {
    const s = J_(e, /Scegli 1 tuo mostro LUCE/);
    if (s >= 0) {
      const r = _.trap[e][s], a = da(n, t, ua(n), true).destroyDef;
      if (e === "opp" ? a : await Z_(r.card, t)) {
        const l = r.mesh, c = ta(r.card);
        l.material.map = c, l.material.emissiveMap = c, l.material.needsUpdate = true, _.trap[e][s] = null, ae.remove(l), Qn(e, r.card), await bh(e, r.card, t);
      }
    }
  }
  {
    const s = mn(e, /^Quando un mostro avversario dichiara un attacco: Congela l'attaccante/, n);
    if (s >= 0) return await gn(e, s, 4172031), n.frozen = true, n.keepFrozen = true, Ge(n, "\u2744 CONGELATO", "fz"), t && (t.shield = true, Ge(t, "\u2726 SCUDO", "sh")), true;
    const r = mn(e, /nega l'attacco e quel mostro perde 500/, n);
    if (r >= 0) return await gn(e, r, 16056154), n.atkTemp = (n.atkTemp || 0) - 500, pt.flash(n.fig.chest(), 16056154, 2.4), mt(n.fig.chest(), "-500 FOLGORE", "small"), true;
    const a = mn(e, /metà dell'Assalto dell'attaccante/, n);
    if (a >= 0) {
      await gn(e, a, 10178047);
      const u = Math.floor(he(n) / 2);
      return _.an[n.side] -= u, pt.fx_damage(n.fig.chest(), 10178047), mt(n.fig.chest(), "-" + u), Bt(), Bn(), true;
    }
    const o = mn(e, /effetti sono annullati e non può attaccare/, n);
    if (o >= 0) return await gn(e, o, 9055202), n.locked = true, Ge(n, "\u{1F512} SIGILLATO", "lk"), true;
    const l = mn(e, /annulla l'attacco e il mostro attaccante perde/i, n);
    if (l >= 0) return await gn(e, l, 14260808), n.atkTemp = (n.atkTemp || 0) - 400, pt.flash(n.fig.chest(), 14260808, 2.2), mt(n.fig.chest(), "-400 AGGUATO", "small"), true;
    const c = t ? mn(e, /dona Scudo al tuo mostro/i, n) : -1;
    if (c >= 0) return await gn(e, c, 9429247), t.shield = true, Ge(t, "\u2726 SCUDO", "sh"), returnArcane(n.side), false;
    const h = mn(e, /Avvelena l'attaccante e infliggi 350/i, n);
    if (h >= 0) return await gn(e, h, 7923768), n.poison = Math.max(n.poison || 0, 3), _.an[n.side] -= 350, pt.fx_damage(n.fig.chest(), 7923768), mt(n.fig.chest(), "-350"), Ge(n, "\u2620 AVVELENATO", "p"), Bt(), Bn(), false;
    const f = (n.card.occhi || 0) >= 5 ? mn(e, /5 o più Occhi dichiara un attacco/i, n) : -1;
    if (f >= 0) return await gn(e, f, 10178047), n.frozen = true, n.keepFrozen = true, Ge(n, "\u2744 SENTENZA", "fz"), _.an[n.side]-=500, mt(n.fig.chest(),"-500"), Bt(), Bn(), true;
  }
  let i = mn(e, /Quando uno o più mostri avversari attaccano: annulla/, n);
  if (i >= 0) return await gn(e, i), mt(n.fig.chest(), "ATTACCO ANNULLATO", "small"), await Zn(n), Bt(), true;
  if (i = mn(e, /Quando l'avversario attiva una Catena di Risonanza/, n), i >= 0 && zc(n).length >= 2) {
    const s = zc(n), r = s[Math.floor(s.length / 2)];
    if (await gn(e, i), mt(r.fig.chest(), "CATENA SPEZZATA", "small"), await Zn(r), Bt(), r === n) return true;
  }
  if (i = mn(e, /Quando un mostro avversario attacca, perde 400 Assalto/, n), i >= 0) {
    const s = _.trap[e][i];
    _.field[e].some((r) => r && bn(r).includes("BUIO")) ? (await gn(e, i), n.atkMod -= 400, mt(n.fig.chest(), "-400 ASSALTO", "small"), pt.flash(n.fig.chest(), 5251200, 2.2)) : (ae.remove(s.mesh), _.trap[e][i] = null, Qn(e, s.card));
  }
  return false;
}
async function t2(n, t, e, i) {
  const s = Ye(n.side);
  if (Hi(n, "mantello_eclissi")) {
    _.an[s] -= 300, pt.fx_damage(ge(0, 0.7, s === "me" ? 1.5 : -1.5), 10178047), mt(ge(0, 0.9, s === "me" ? 1.5 : -1.5), "-300 MANTELLO");
    for (const r of t) r && !e.has(r) && (r.burn = Math.max(r.burn || 0, 2), Ge(r, "\u{1F525} BRUCIATO", "bn"));
  }
  if (t.some((r) => e.has(r))) {
    if (!e.has(n) && Hi(n, "tomo_eclissi_proibita")) {
      const r = hr(n.side);
      r.length && (rn(n.side).push(r.shift()), mt(n.fig.chest(), "+1 CARTA \xB7 TOMO", "small good"));
    }
    if (!e.has(n) && Hi(n, "scettro_folgore_astrale") && !n.usedExtraAtk && (n.extraAtk = true, n.usedExtraAtk = true), !e.has(n) && he(n) <= 2e3) {
      const r = mn(s, /Quando un tuo mostro viene distrutto in battaglia/i, n);
      r >= 0 && (await gn(s, r, 16734750), _.an[n.side]-=400, mt(n.fig.chest(),"-400"), e.add(n), mt(n.fig.chest(), "CENERE VENDETTA", "small"));
    }
    if (n.card.slug === "ignismor" && (_.an[s] -= 500, pt.fx_damage(ge(0, 0.7, s === "me" ? 1.5 : -1.5), 16734750), mt(ge(0, 0.9, s === "me" ? 1.5 : -1.5), "-500 PIRA")), n.card.slug === "gravemorn" && (n.atkMod += 200, mt(n.fig.chest(), "+200 TOMBA", "small good")), n.card.slug === "nostromo_annegato") {
      const r = _.oss[n.side].findIndex((a) => Be(a) && (a.tipo || []).includes("ACQUA") && (a.occhi || 0) <= 4);
      r >= 0 && (rn(n.side).push(_.oss[n.side].splice(r, 1)[0]), mt(n.fig.chest(), "+1 ACQUA", "small good"));
    }
    for (const r of _.field[n.side]) if (r && r.card.slug === "nyxara" && !r.nyxUsed) {
      r.nyxUsed = true;
      const a = hr(n.side);
      a.length && (rn(n.side).push(a.shift()), mt(r.fig.chest(), "+1 CARTA \xB7 NYXARA", "small good"));
    }
  }
  if (n.card.slug === "cinerion") {
    _.an[s] -= 400, pt.fx_damage(ge(0, 0.7, s === "me" ? 1.5 : -1.5), 16734750), mt(ge(0, 0.9, s === "me" ? 1.5 : -1.5), "-400 BRACE");
    for (const r of t) r && !e.has(r) && (r.burn = Math.max(r.burn || 0, 2), Ge(r, "\u{1F525} BRUCIATO", "bn"));
  }
  for(const defender of t)if(!defender.locked&&defender.card.nome==="Fabbro di Cenere"&&!e.has(n)){
    n.burn=Math.max(n.burn||0,2);Ge(n,"BRUCIATO","bn")
  }
  for (const r of t) if ((Hi(r, "corona_brina_eterna") || (r.card.slug === "thalassor" || r.card.slug === "sentinella_brina") && r.pos === "D") && (n.frozen = true, n.keepFrozen = true, Ge(n, "\u2744 CONGELATO", "fz")), r.card.slug === "carapace_ossidiana" && r.pos === "D" && (n.atkTemp = (n.atkTemp || 0) - 400, mt(n.fig.chest(), "-400 OSSIDIANA", "small")), r.card.slug === "sfinge_ossa" && r.pos === "D" && (n.locked = true, Ge(n, "\u{1F512} SEPOLTO", "lk")), e.has(r) && r.card.slug === "statua_velata" && r.pos === "D" && (n.atkTemp = (n.atkTemp || 0) - 300), e.has(r) && r.card.slug === "brace_sopita" && (_.an[n.side] -= 300, mt(n.fig.chest(), "-300 BRACE")), e.has(r) && r.card.slug === "divoratore_incubi" && r.pos === "D") {
    const a = rn(n.side);
    a.length && (Qn(n.side, a.pop()), mt(r.fig.chest(), "SCARTA 1", "small"));
  }
  for (const r of t) {
    if (e.has(r) && !e.has(n)) {
      const a = /Quando distrugge un mostro in battaglia[:,] infliggi (\d+) danni/.exec(n.card.effetto || "");
      a && (_.an[s] -= +a[1], mt(n.fig.chest().add(ge(0, 0.5, 0)), "-" + a[1] + " ANIMA", "small"), pt.flash(n.fig.chest(), 16736288, 2)), (n.relics || []).some((o) => /guadagni 1 Cristallo BUIO/.test(o.card.effetto)) && (bo(n.side, "BUIO"), mt(n.fig.chest(), "+1 CRISTALLO BUIO", "small good"));
    }
    !e.has(r) && r.pos === "D" && /Se viene attaccato mentre è in Guardia: l'attaccante resta Congelato/.test(r.card.effetto || "") && !e.has(n) && (n.frozen = true, mt(n.fig.chest(), "CONGELATO", "small"), Ge(n, "\u2744 CONGELATO", "fz"), pt.flash(n.fig.chest(), 9429247, 2.2)), !e.has(r) && (n.relics || []).some((a) => /il mostro che subisce danni da questo mostro resta Congelato/.test(a.card.effetto)) && (r.frozen = true, r.keepFrozen = true, mt(r.fig.chest(), "CONGELATO", "small"), Ge(r, "\u2744 CONGELATO", "fz"));
  }
  for (const r of e) _.field[Ye(r.side)].forEach((a) => a && !e.has(a) && /Ogni volta che un mostro avversario viene distrutto: \+200 Assalto \(massimo \+600\)/.test(a.card.effetto || "") && (a.sdo || 0) < 3 && (a.sdo = (a.sdo || 0) + 1, a.atkMod += 200, mt(a.fig.chest(), "+200 ASSALTO (" + a.sdo + "/3)", "small good"), pt.flash(a.fig.chest(), 6957744, 2)));
  for (const r of [n, ...t]) for (const a of r.relics || []) a.card.categoria !== "EQUIPAGGIAMENTO" && a.dur--;
}
function e2(n) {
  const t = Ye(n);
  _.field[n].forEach((a) => {
    if (a) {
      a.locked = false;
      for (const o of [...a.relics]) o.dur <= 0 && (Ed(a, o), mt(a.fig.chest(), o.card.nome + " consumata", "small"));
    }
  });
  const e = _.terr && _.terr[n];
  if (!e) return;
  const i = e.card.effetto, s = (a) => _.field[n].some((o) => o && bn(o).includes(a)), r = Ks[n].clone().setY(0.5).setX(n === "me" ? -3.2 : 3.2);
  if (pt.flash(Ks[n].clone().setY(0.3), ve[e.card.tipo[0]] || 16777215, 1.6), /1 tuo mostro BUIO non può essere bersaglio degli Arcani/.test(i)) {
    const a = _.field[n].find((o) => o && bn(o).includes("BUIO"));
    a && (_.field[n].forEach((o) => o && (o.arcProt = false)), a.arcProt = true, mt(a.fig.chest(), "VELATO \xB7 BOSCO", "small good"));
  }
  if (/se controlli un mostro LUCE: guadagni 300 Anima/.test(i) && s("LUCE") && (_.an[n] += 300, pt.fx_heal(r), mt(r, "+300", "good"), mt(r, "+300 ANIMA \xB7 RADURA", "small good")), /se controlli un mostro FUOCO: infliggi 300 danni/.test(i) && s("FUOCO") && (_.an[t] -= 300, pt.fx_damage(r, 16734750), mt(r, "-300"), mt(r, "-300 ANIMA \xB7 CALDERA", "small"), Bn()), /se controlli un mostro ACQUA: Congela 1 mostro avversario in Guardia/.test(i) && s("ACQUA")) {
    const a = _.field[t].find((o) => o && o.pos === "D");
    a && (a.frozen = true, a.keepFrozen = true, mt(a.fig.chest(), "CONGELATO \xB7 FIORDI", "small"));
  }
  if (/guarda la prima carta del Mazzo; se è un mostro BESTIA/.test(i) && s("BESTIA")) {
    const a = hr(n);
    a[0] && Be(a[0]) && a[0].tipo.includes("BESTIA") && a[0].occhi <= 3 && (rn(n).push(a.shift()), mt(r, "+1 CARTA \xB7 GIUNGLA", "small good"));
  }
  const enemies=_.field[t].filter(Boolean)
  switch(e.card.nome){
    case "Mercato delle Reliquie":
      if(_.field[n].some(u=>u?.card.categoria==="SPOGLIA"))_.an[n]+=300
      break
    case "Cattedrale di San Lacrimo":
      if(_.oss[n].filter(Be).length>=3)bo(n,"BUIO")
      break
    case "Nebbia di Valbruma":
      if(s("VENTO"))for(const u of enemies)u.atkTemp=(u.atkTemp||0)-200
      break
    case "Radura delle Forche":
      if(s("BESTIA")&&enemies.length)enemies[0].poison=Math.max(3,enemies[0].poison||0)
      break
    case "Eclissi di Sangue":
      if(s("BUIO")){_.an[t]-=300;Bn()}
      break
    case "Passo delle Fortezze":{
      const target=_.field[n].flatMap(u=>u?.relics||[]).find(x=>x.card.categoria==="RELIQUIA"&&x.dur<Number(/Durabilità (\d+)/.exec(x.card.effetto)?.[1]))
      if(target)target.dur++
      break
    }
  }
  Bt();
}
async function n2() {
  const n = _.oppHand, t = () => Ve(0.45);
  let e;
  e = n.findIndex((a) => a.categoria === "TERRENO"), e >= 0 && !_.terr.opp && (_t("think").classList.add("hidden"), await Vr("opp", e), await t());
  for (const a of [..._.field.opp]) a && fr(a) && (await wh(a), await t());
  const i = n.findIndex((a) => a.categoria === "ARCANO" && a.sottotipo === "LAMPO");
  i >= 0 && Sn("opp") >= 0 && _.field.opp.some((a) => a && bn(a).includes("LUCE")) && (await Sh("opp", i), await t());
  for (const a of [..._.field.opp]) a && /1 volta per turno: fai tornare in mano 1 mostro avversario/.test(a.card.effetto || "") && !a.velUsed && _.field.me.some((o) => o && he(o) >= 1500) && (a.velUsed = true, await ma("opp", (o) => he(o) >= 1500), await t());
  for (let a = 0; a < 2 && (e = n.findIndex((o) => o.categoria === "ARCANO" && o.sottotipo !== "LAMPO" && (/pesca 2/.test(o.effetto) ? n.length <= 5 && _.oppDeck.length > 4 : /evocalo/.test(o.effetto) ? _.oss.opp.some(Be) && _.field.opp.some((l) => !l) : false)), !(e < 0 || !await Vr("opp", e))); a++) await t();
  e = n.findIndex((a) => a.categoria === "EQUIPAGGIAMENTO");
  const s = _.field.opp.filter((a) => a && a.card.categoria === "MAGO").sort((a, o) => he(o) - he(a))[0];
  e >= 0 && s && await ea("opp", e, s) && await t(), e = n.findIndex((a) => a.categoria === "RELIQUIA");
  const r = _.field.opp.filter(Boolean).sort((a, o) => he(o) - he(a))[0];
  e >= 0 && r && await ea("opp", e, r) && await t(), e = n.findIndex((a) => a.categoria === "INSIDIA"), e >= 0 && _.cr.opp.length && Sn("opp") >= 0 && (await Vr("opp", e), await t());
}
{
  const n = document.getElementById("btn-mut");
  n && n.addEventListener("pointerdown", async (t) => {
    t.stopPropagation();
    const e = _.sel && _.sel.u;
    e && fr(e) && !_.busy && await wh(e);
  });
}
let uu = "", du = 0;
function bs(n) {
  const t = performance.now();
  return n === uu && t - du < 380 ? true : (uu = n, du = t, false);
}
function En(n) {
  Ne(n), dd(n, "small warn");
}
async function na(n) {
  if (!(_.busy || _.over)) {
    _.busy = true, Bt();
    try {
      await n();
    } catch (t) {
      console.error(t), En("Azione annullata (errore)");
    } finally {
      _.busy = false, Bt();
    }
  }
}
function $i(n) {
  if (!n) return " ";
  const t = _.field.me.some((i) => !i), e = _.field.me.filter(Boolean);
  if (Be(n)) return n.categoria === "MUTAZIONE" ? "Si ottiene solo per Mutazione" : _.summoned ? "Hai gi\xE0 fatto il Richiamo di questo turno" : zo("me", n).length ? !t && !(n.occhi > 4) ? "Tane piene" : "" : `${n.occhi} Occhi: serve ${Bo(n)}`;
  if (n.categoria === "FORMULA") return _.field.me.some((i) => i && i.card.categoria === "MAGO") ? "" : "Serve un Mago sul Terreno";
  if (n.categoria === "EQUIPAGGIAMENTO") return _.field.me.some((i) => i && i.card.categoria === "MAGO") ? Sn("me") < 0 ? "Zone Occulte piene" : "" : "Serve un tuo Mago sul Terreno";
  if (n.categoria === "RELIQUIA") return e.length ? Sn("me") < 0 ? "Zone Occulte piene" : "" : "Serve un tuo mostro da equipaggiare";
  if (n.categoria === "INSIDIA") return Sn("me") < 0 ? "Zone Occulte piene" : _.cr.me.length ? "" : "Costa 1 Cristallo: non ne hai";
  if (n.categoria === "TERRENO") return "";
  if (n.categoria === "ARCANO") {
    const i = n.effetto || "";
    if (n.slug === "altare_triplice_sacrificio" || /Offri 3 mostri che controlli/.test(i)) return _.altareUsed ? "Gi\xE0 usato questo turno" : e.length < 3 ? "Servono 3 mostri sul Terreno" : _.hand.some((s) => Be(s) && (s.occhi || 0) >= 9) || _.deck.some((s) => Be(s) && (s.occhi || 0) >= 9) ? "" : "Nessun mostro 9+ Occhi";
    if (n.sottotipo === "RITUALE" || n.slug === "patto_sangue_rituale") return _.hand.some((s) => Be(s) && (s.categoria === "RITO" || (s.occhi || 0) >= 7)) ? "" : "Serve un mostro RITO (7+ Occhi) in mano";
    if (n.sottotipo === "AMALGAMA" || n.slug === "amalgama_anime") return e.length + _.hand.filter((s) => Be(s)).length >= 2 ? "" : "Servono 2 mostri da fondere";
    if (n.slug === "campana_vespro" || /Rintocco del Vespro/.test(i) || n.slug === "tempesta_cenere" || /Infliggi 500 danni/.test(i)) return "";
    if (/pesca 2 carte/i.test(i)) return _.deck.length ? "" : "Mazzo vuoto";
    if (/Scegli 1 tuo mostro LUCE/.test(i)) return e.some((s) => bn(s).includes("LUCE")) ? "" : "Serve un tuo mostro LUCE sul campo";
    if (/evocalo (in una tua Tana libera|sul Terreno)/i.test(i)) {
      const s = /4 o meno Occhi/i.test(i) ? 4 : 99;
      return t ? _.oss.me.some((r) => Be(r) && r.categoria !== "MUTAZIONE" && (r.occhi || 0) <= s) ? "" : "Nessun mostro valido nel tuo Ossario" : "Nessuna Tana libera";
    }
    return n.slug === "benedizione_alba" || /Guadagni 700 Anima/i.test(i) || n.slug === "folgore_sagrato" || /Distruggi 1 Arcano o Insidia avversaria/i.test(i) || n.slug === "marea_glaciale" || /Congela 1 mostro avversario/i.test(i) || n.slug === "eclissi_delle_tane" || /distruggi tutti i mostri sul Terreno/i.test(i) || n.slug === "riflusso_dell_anima" || /fai tornare in mano tutti i mostri sul Terreno/i.test(i) ? "" : "Arcano non ancora disponibile";
  }
  return "Carta non giocabile qui";
}
const Vo = ["ARCANO", "INSIDIA", "TERRENO"];
function Bc(n) {
  if (_.busy || _.active !== "me" || _.over || bs("h" + n + ":" + (_.hand[n] && _.hand[n].nome))) return;
  _.sel = _.sel && _.sel.kind === "hand" && _.sel.i === n ? null : { kind: "hand", i: n };
  const t = _.hand[n];
  if (ke(_.sel ? t : null), _.pend = null, _.sel) {
    const e = $i(t);
    e ? En(t.nome.split(",")[0] + ": " + e) : Ne(t.categoria === "FORMULA" ? (() => {
      const i = _.field.me.find((r) => r && r.card.categoria === "MAGO"), s = ko(t, i);
      return `Costo ${s.n} Cristalli ${s.type}${s.extra ? " +1 qualsiasi (fuori Scuola)" : ""} \xB7 tocca il Mago`;
    })() : t.categoria === "EQUIPAGGIAMENTO" ? "Tocca un tuo Mago da equipaggiare" : t.categoria === "RELIQUIA" ? "Tocca un tuo mostro da equipaggiare" : t.categoria === "TERRENO" && _.terr.me ? `Tocca GIOCA: sostituisce ${_.terr.me.card.nome} (1 Terreno per lato, il vecchio va all'Ossario)` : Vo.includes(t.categoria) ? "Tocca GIOCA per usare " + t.nome.split(",")[0] : `Richiamo (${t.occhi} Occhi: ${Bo(t)}) \xB7 tocca una Tana illuminata`);
  }
  Bt();
}
async function i2() {
  const n = _.sel;
  if (!n || n.kind !== "hand" || _.busy || _.active !== "me") return;
  const t = _.hand[n.i];
  if (!t || !Vo.includes(t.categoria)) return;
  const e = $i(t);
  if (e) {
    En(t.nome.split(",")[0] + ": " + e);
    return;
  }
  await na(async () => {
    await Ho(t, "me"), await Vr("me", n.i) || En(t.nome.split(",")[0] + ": non giocata"), _.sel = null, ke(null);
  });
}
async function Ho(n, t) {
  const e = _t("reveal");
  if (!e) return;
  const i = ha[n.nome] || ps[n.nome];
  e.style.setProperty("--c", ys(ve[n.tipo[0]] || 11567359)), e.innerHTML = `<div class="rc" style="${i ? `background-image:url(${yi}assets/carte/${i}.webp)` : ""}"></div><div class="rt"><b>${t === "me" ? "GIOCHI" : "L'AVVERSARIO GIOCA"} \xB7 ${n.categoria}</b><span>${n.nome}</span><i>${n.effetto || ""}</i></div>`, e.classList.remove("hidden", "out"), e.offsetWidth, e.classList.add("in"), await Ve(t === "me" ? 1 : 1.3), e.classList.add("out"), await Ve(0.3), e.classList.add("hidden"), e.classList.remove("in", "out");
}
function Td(n, t) {
  const e = _t("atkc");
  _.pend = { att: n, t };
  const i = ua(n);
  let s = "";
  if (t) {
    const r = da(n, t, i, true);
    s = r.destroyDef && r.destroyAtt ? "Si distruggono a vicenda" : r.destroyDef ? t.card.nome.split(",")[0] + " viene distrutto" : r.destroyAtt ? "Il tuo mostro viene distrutto" : "Respinto", r.dmgDefOwner && (s += ` \xB7 -${r.dmgDefOwner} Anima avversaria`), r.dmgAttOwner && (s += ` \xB7 -${r.dmgAttOwner} tua Anima`);
  } else s = `-${i.atk} Anima avversaria`;
  e.innerHTML = `<div class="ah">ATTACCO</div><div class="an">${n.card.nome.split(",")[0]} <em>\u2694 ${i.atk}</em> \u2192 ${t ? t.card.nome.split(",")[0] + (t.pos === "D" ? ` <em class="g">\u{1F6E1} ${Li(t)}</em>` : ` <em>\u2694 ${he(t)}</em>`) : "ANIMA"}</div><div class="ao">${s}${Mn && _.trap.opp.some(Boolean) ? "<br><small>Attenzione: ci sono carte coperte</small>" : ""}</div><button data-k="1">ATTACCA</button><button class="no" data-k="0">Annulla</button>`, e.classList.remove("hidden"), Bt();
}
async function kc(n) {
  const t = _.pend;
  if (_t("atkc").classList.add("hidden"), _.pend = null, !n || !t) {
    Bt();
    return;
  }
  const { att: e, t: i } = t;
  if (_.busy || _.over || e.attacked || !_.field.me.includes(e) || i && !_.field.opp.includes(i)) {
    Bt();
    return;
  }
  _.phase === "SCRITTURA" && Ci("SCONTRO"), _.sel = null;
  try {
    await To(e, i);
  } catch (s) {
    console.error(s), _.busy = false, En("Attacco annullato (errore)");
  }
  Bt(), _.over || Ne(_.field.me.some((s) => s && !s.attacked && s.pos === "A" && !s.frozen) ? "Scegli un altro attaccante o FINE TURNO" : "Tocca FINE TURNO");
}
function ia(n) {
  return _.turn === 1 ? "Primo turno: chi inizia non attacca" : n.pos === "D" ? "In Guardia non attacca: usa CAMBIA POSIZIONE" : n.attacked ? "Ha gi\xE0 attaccato in questo turno" : n.frozen ? "Congelato: non pu\xF2 attaccare" : _.phase === "SCRITTURA 2" ? "Scrittura 2: lo Scontro di questo turno \xE8 finito (hai giocato una carta dopo aver attaccato)" : "";
}
async function Ad(n, t) {
  if (_.busy || _.over) return;
  const e = _.field[n][t], i = _.sel;
  if (_.active !== "me") {
    e && ke(e.card, e, true);
    return;
  }
  if (i && i.kind === "hand") {
    const s = _.hand[i.i];
    if (s.categoria === "EQUIPAGGIAMENTO" || s.categoria === "RELIQUIA") {
      if (n === "me" && e) {
        const r = i.i;
        await na(async () => {
          await Ho(s, "me"), await ea("me", r, e);
        });
      } else En(s.categoria === "EQUIPAGGIAMENTO" ? "Tocca un tuo Mago da equipaggiare" : "Tocca un tuo mostro da equipaggiare");
      return;
    }
    if (Vo.includes(s.categoria)) {
      En("Tocca GIOCA per usare " + s.nome.split(",")[0]);
      return;
    }
    if (s.categoria !== "FORMULA" && n === "me" && !e) {
      const r = $i(s);
      if (r) {
        En(s.nome.split(",")[0] + ": " + r);
        return;
      }
      const a = zo("me", s);
      if (!a.length) {
        En(`${s.nome}: ${s.occhi} Occhi \xB7 serve ${Bo(s)}`);
        return;
      }
      let o = a[0];
      if ((a.length > 1 || o.offer.length) && (_.busy = true, o = await R_(s, a), _.busy = false, !o)) {
        Ne("Richiamo annullato"), Bt();
        return;
      }
      _.phase === "SCONTRO" && Ci("SCRITTURA 2");
      const l = await P_(s, t);
      if (!l) {
        Ne("Richiamo annullato"), Bt();
        return;
      }
      _.hand.splice(i.i, 1), _.sel = null, _.summoned = true, ke(null), _.busy = true;
      try {
        await vh("me", t, s, l, o) || (_.hand.push(s), _.summoned = false, En(s.nome.split(",")[0] + ": Richiamo non riuscito (nessuna Tana libera)"));
      } catch (c) {
        console.error(c), En("Richiamo annullato (errore)");
      }
      _.busy = false, Bt(), Ne(_.turn === 1 ? Mn ? "Tocca FINE TURNO" : "Carica una Formula su Veskara o tocca FINE TURNO" : "Tocca un tuo mostro in Assalto, poi un bersaglio");
      return;
    }
    if (s.categoria === "FORMULA" && n === "me" && e && e.card.categoria === "MAGO") {
      if (e.formula) {
        Ne("Canali pieni: Veskara ha 1 solo Canale");
        return;
      }
      const r = ko(s, e);
      if (!gh("me", r.type, r.n, r.extra)) {
        Ne(`${s.nome}: servono ${r.n} Cristalli ${r.type}${r.extra ? " +1 qualsiasi (fuori Scuola)" : ""}`);
        return;
      }
      mh("me", r.type, r.n, r.extra), _.phase === "SCONTRO" && Ci("SCRITTURA 2"), _.hand.splice(i.i, 1), _.sel = null, s2(e, s), ke(e.card, e), Bt(), Ne(`${s.nome} caricata: ora fai attaccare ${e.card.nome.split(",")[0]}`);
      return;
    }
  }
  if (i && i.kind === "unit" && n === "opp" && e) {
    const s = ia(i.u);
    if (s) {
      En(s);
      return;
    }
    if (_.pend && _.pend.t === e && _.pend.att === i.u) {
      await kc(true);
      return;
    }
    Td(i.u, e);
    return;
  }
  if (e && n === "me") {
    if (_.pend && kc(false), i && i.kind === "unit" && i.u === e && bs("u" + t)) return;
    _.sel = { kind: "unit", u: e }, ke(e.card, e);
    const s = ia(e);
    s ? En(e.card.nome.split(",")[0] + ": " + s) : Ne(_.field.opp.some(Boolean) ? "Tocca un bersaglio rosso, poi ATTACCA" : "Campo avversario vuoto: tocca ATTACCO DIRETTO"), Bt();
    return;
  }
  if (e) {
    ke(e.card, e, true);
    return;
  }
  _.sel = null, ke(null), Bt();
}
function s2(n, t) {
  if (n.formula) {
    const l = n.formula;
    ae.remove(l.mesh), ae.remove(l.link), _.occ[n.side][l.slot] = null, mt(On(n.side, l.slot), l.card.nome + " \u2192 Ossario", "small");
  }
  let e = Mn ? Sn(n.side) : _.occ[n.side][n.idx] ? _.occ[n.side].findIndex((l) => !l) : n.idx;
  if (e < 0) return;
  const i = oi(t, On(n.side, e), true, false, true), s = (/Cariche (\d)/.exec(t.effetto) || [0, 1])[1] * 1, r = Ze(n.side, n.idx), a = On(n.side, e), o = new tt(new Qt(0.06, r.distanceTo(a) - 1), new Gt({ color: ve[t.tipo[0]], transparent: true, opacity: 0.9, blending: kt, depthWrite: false }));
  o.rotation.x = -Math.PI / 2, o.rotation.z = Math.atan2(a.x - r.x, a.z - r.z), o.position.set((r.x + a.x) / 2, 0.03, (r.z + a.z) / 2 + 0.02), ae.add(o), n.formula = { card: t, mesh: i, link: o, slot: e, charges: s }, _.occ[n.side][e] = n.formula, pt.fx_formula_load(n.fig.chest(), a, ve[t.tipo[0]] || 10186239);
}
_t("btn-direct").addEventListener("pointerdown", (n) => {
  if (n.stopPropagation(), !(_.busy || bs("direct")) && _.sel && _.sel.kind === "unit") {
    const t = ia(_.sel.u);
    if (t) {
      En(t);
      return;
    }
    Td(_.sel.u, null);
  }
});
_t("atkc").addEventListener("pointerdown", (n) => {
  n.stopPropagation();
  const t = n.target.closest("button");
  !t || bs("atkc") || kc(t.dataset.k === "1");
});
_t("btn-play").addEventListener("pointerdown", (n) => {
  n.stopPropagation(), !bs("play") && i2();
});
{
  const n = _t("btn-set");
  n && n.addEventListener("pointerdown", (t) => {
    t.stopPropagation(), !(bs("set") || !_.sel || _.sel.kind !== "hand") && na(async () => {
      await Sh("me", _.sel.i), ke(null);
    });
  });
}
{
  const n = _t("btn-abil");
  n && n.addEventListener("pointerdown", (t) => {
    if (t.stopPropagation(), bs("abil") || !_.sel || _.sel.kind !== "unit") return;
    const e = _.sel.u;
    if (e) {
      if (Hi(e, "bastone_ossa_vive") && !e.abilUsed) {
        const i = _.field.opp.filter((s) => s && s.pos === "D").sort((s, r) => Li(r) - Li(s))[0];
        if (!i) return;
        na(async () => {
          e.abilUsed = true, mt(i.fig.chest(), "BASTONE OSSA VIVE", "small"), await Zn(i), _.sel = null, ke(null);
        });
        return;
      }
      !e.velUsed && _.field.opp.some(Boolean) && na(async () => {
        e.velUsed = true, await ma("me", () => true), _.sel = null, ke(null);
      });
    }
  });
}
document.addEventListener("gesturestart", (n) => n.preventDefault(), { passive: false });
document.addEventListener("gesturechange", (n) => n.preventDefault(), { passive: false });
document.addEventListener("touchmove", (n) => {
  n.touches.length > 1 && n.preventDefault();
}, { passive: false });
{
  let n = 0;
  document.addEventListener("touchend", (t) => {
    const e = Date.now();
    e - n < 350 && t.preventDefault(), n = e;
  }, { passive: false });
}
document.addEventListener("dblclick", (n) => n.preventDefault(), { passive: false });
function Cd() {
  const n = window.visualViewport;
  if (!n || n.scale <= 1.01) return;
  const t = document.querySelector("meta[name=viewport]"), e = t.content;
  t.content = e + ", minimum-scale=1", setTimeout(() => {
    t.content = e, la();
  }, 60);
}
window.visualViewport && window.visualViewport.addEventListener("resize", () => {
  Cd(), clearTimeout(window._rz), window._rz = setTimeout(la, 120);
});
setInterval(Cd, 1500);
_t("btn-pos").addEventListener("pointerdown", (n) => {
  n.stopPropagation();
  const t = _.sel && _.sel.u;
  if (!(!t || t.frozen || t.formula || t.locked)) {
    if (t.posChanged) {
      if (!(Mn && /anche dopo che ha attaccato/.test(t.card.effetto || "") && !t.aliante)) return;
      t.aliante = true;
    }
    t.pos = t.pos === "A" ? "D" : "A", t.posChanged = true, fn(0.3, (e) => {
      t.fig.u.guard.value = t.pos === "D" ? e : 1 - e, t.cardMesh.rotation.z = (t.side === "opp" ? Math.PI : 0) + (t.pos === "D" ? e : 1 - e) * Math.PI / 2;
    }), pt.flash(t.fig.chest(), t.pos === "D" ? 7315711 : 16740432, 1.4), _.sel = null, ke(null), Bt();
  }
});
_t("btn-end").addEventListener("pointerdown", (n) => {
  n.stopPropagation(), !_.busy && _.active === "me" && !_.over && Th("me");
});
_t("btn-reset").addEventListener("pointerdown", (n) => {
  if (n.stopPropagation(), !_.busy) {
    _s.applyZone(Fo, false), wd(null), Mi.length = 0;
    const t = _t("log-list");
    t && (t.innerHTML = ""), ph();
  }
});
const Ol = _t("btn-audio-duel");
if (Ol) {
  const n = () => {
    Ol.textContent = Fr.isMuted() ? "\u{1F507}" : "\u{1F50A}";
  };
  n(), Fr.onChange(n), Ol.addEventListener("pointerdown", (t) => {
    t.stopPropagation(), Fr.toggleMute(), n();
  });
}
const Hr = _t("btn-log"), Ao = _t("log-drawer"), pu = _t("btn-log-close");
Hr && Ao && Hr.addEventListener("pointerdown", (n) => {
  n.stopPropagation();
  const t = Ao.classList.toggle("hidden");
  Hr.classList.toggle("on", !t);
});
pu && Ao && pu.addEventListener("pointerdown", (n) => {
  n.stopPropagation(), Ao.classList.add("hidden"), Hr && Hr.classList.remove("on");
});
const Qs = new j1(), Eh = [];
function r2() {
  for (const n of ["me", "opp"]) for (let t = 0; t < 5; t++) {
    const e = new tt(new We(1.3, 2, 1.5), new Gt({ visible: false }));
    e.position.copy(Ze(n, t)), e.position.y = 1.1, e.userData = { side: n, i: t }, ae.add(e), Eh.push(e);
  }
}
function a2(n, t) {
  const e = new ht(n / window.innerWidth * 2 - 1, -(t / window.innerHeight) * 2 + 1);
  Qs.setFromCamera(e, Xe);
  const i = new P();
  Qs.ray.intersectPlane(new bi(new P(0, 1, 0), 0), i);
  for (const r of ["me", "opp"]) for (let a = 0; a < 5; a++) {
    const o = Ze(r, a);
    if (Math.abs(i.x - o.x) < 0.68 && Math.abs(i.z - o.z) < 0.85) return { side: r, i: a };
  }
  const s = Qs.intersectObjects(Eh)[0];
  return s ? s.object.userData : null;
}
function Rd(n, t) {
  const e = oa.getBoundingClientRect(), i = new ht((n - e.left) / e.width * 2 - 1, -((t - e.top) / e.height) * 2 + 1);
  Qs.setFromCamera(i, Xe);
  const s = Eh.filter((c) => _.field[c.userData.side][c.userData.i]), r = Qs.intersectObjects(s)[0];
  if (r) return r.object.userData;
  const a = new P();
  if (!Qs.ray.intersectPlane(new bi(new P(0, 1, 0), 0), a)) return null;
  let o = null, l = 1e9;
  for (const c of ["me", "opp"]) for (let h = 0; h < 5; h++) {
    const f = Ze(c, h), u = Math.abs(a.x - f.x), p = Math.abs(a.z - f.z);
    if (u < 0.68 && p < 0.85) return { side: c, i: h };
    const g = u / 0.68 + p / 0.85;
    g < l && (l = g, o = { side: c, i: h });
  }
  return l < 1.6 ? o : null;
}
let mu = 0;
oa.addEventListener("pointerdown", (n) => {
  if (n.isPrimary === false) return;
  const t = performance.now();
  if (t - mu < 120) return;
  mu = t;
  const e = Rd(n.clientX, n.clientY);
  if (e) return Ad(e.side, e.i);
  _.busy || (_.sel = null, ke(null), Bt());
});
window.__pick = (n, t) => Rd(n, t);
window.__pickOld = (n, t) => a2(n, t);
window.__proj = (n, t, e) => {
  const i = Ze(n, t).clone();
  i.y = e, i.project(Xe);
  const s = oa.getBoundingClientRect();
  return [s.left + (i.x + 1) / 2 * s.width, s.top + (1 - i.y) / 2 * s.height];
};
async function Pd(n) {
  for(const t of _.field[Ye(n)])if(t&&t.poison>0){
    const wolf=t.wolfVenom>0,loss=wolf?200:300
    t.atkMod-=loss;t.poison--
    if(wolf){t.wolfVenom--;_.an[Ye(n)]-=200}
    mt(t.fig.chest(),wolf?"-200 ASSALTO / ANIMA":"-300 VELENO","small")
    pt.flash(t.fig.chest(),9109296,1.6);Bt();if(Bn())return
  }
  for (const t of _.field[n]) t && (t.keepFrozen ? t.keepFrozen = false : t.frozen = false, t.velUsed = false);
  if (_.presagi && _.presagi[n]) {
    for (const t of [..._.presagi[n]]) if (t.occhiAperti++, mt(t.mesh.position.clone().setY(0.5), `PRESAGIO \xB7 ${t.occhiAperti}/${t.occhiMax} OCCHI`, "small good"), await K_(Ye(n), t), t.occhiAperti >= t.occhiMax) {
      _.presagi[n] = _.presagi[n].filter((i) => i !== t), _.occ[n][t.slot] = null, ae.remove(t.mesh), Qn(n, t.card);
      const e = Ye(n);
      _.an[e] -= 800, pt.fx_damage(ge(0, 0.6, e === "me" ? 1.5 : -1.5), 10178047), mt(ge(0, 0.8, e === "me" ? 1.5 : -1.5), "-800"), mt(ge(0, 0.5, 0), "PRESAGIO COMPIUTO \xB7 " + t.card.nome.toUpperCase(), "small"), Bt(), Bn();
    }
  }
  Mn && e2(n);
}
function Ci(n) {
  _.phase = n, Id(), Bt();
}
async function Gc(n) {
  _.active = n, _.summoned = false, _.altareUsed = false, _.sel = null, ke(null);
  for (const i of ["me", "opp"]) _.field[i].forEach((s) => {
    if(s?.dawnShield&&s.side===n){s.shield=false;s.dawnShield=false}
    s && (s.protect = false, s.aliante = false, s.attacked = false, s.posChanged = false, s.atkTemp = 0, s.defTemp = 0, s.usedExtraAtk = false, s.nyxUsed = false, s.abilUsed = false, Hi(s, "aegis_reliquiario") && (s.shield = true));
  });
  Vc(n), Ci("PESCA"), await Ve(0.9);
  const t = n === "me" ? _.deck : _.oppDeck, e = n === "me" ? _.hand : _.oppHand;
  if (t.length) e.push(t.shift()), n === "me" && Ne("Pesca: " + e[e.length - 1].nome);
  else if (Mn) {
    if (_.an[n] -= 500, Bt(), Ne((n === "me" ? "Il tuo" : "Il suo") + " Mazzo \xE8 vuoto: niente pesca, -500 Anima"), Bn()) return;
  } else n === "me" && Ne("Mazzo vuoto: niente pesca");
  Bt(), await Ve(0.45), Ci("RISVEGLIO"), await Pd(n); if(!_.over){await Ve(.5);Ci("SCRITTURA")}
}
async function Th(n) {
  for (const e of _.field[n]) if (e && e.burn > 0 && (_.an[n] -= 300, e.burn--, pt.fx_damage(e.fig.chest(), 16734750), mt(e.fig.chest(), "-300"), Ge(e, "\u{1F525} BRUCIATO -300", "bn"), Bt(), Bn())) return;
  _.busy = true, Ci("SONNO");
  const t = n === "me" ? _.hand : _.oppHand;
  for (; t.length > 7; ) {
    const e = t.pop();
    _.oss[n].push(e);
  }
  if (Bt(), await Ve(0.4), _.turn++, n === "me") {
    if (await Gc("opp"), _.over) return;
    await Ld();
  } else await Gc("me"), _.busy = false, Bt(), Ne("Tocca a te: Richiamo, Formula o attacco");
}
function Vc(n) {
  pa("\u2014 TURNO " + _.turn + " \xB7 " + (n === "me" ? "TUO TURNO" : "TURNO AVVERSARIO") + " \u2014", n === "me" ? "good" : "warn");
  const t = _t("turnbanner");
  t.className = n, t.innerHTML = `<div class="sig"></div><div class="t">${n === "me" ? "TUO TURNO" : "TURNO AVVERSARIO"}</div><div class="tb-div">\u2694</div><div class="n">TURNO ${_.turn}</div>`, t.offsetWidth, t.classList.add("show");
}
function Id() {
  _t("phasebar").innerHTML = C_.map((t) => `<i class="${t === _.phase ? "on" : ""}${t === "SCONTRO" && _.turn === 1 ? " off" : ""}">${t}</i>`).join(""), _t("phasebar").className = _.active;
  const n = _t("phase-strip");
  if (n) {
    n.className = _.active;
    const e = /* @__PURE__ */ ((i) => i === "PESCA" || i === "RISVEGLIO" ? "PESCA" : i === "SCRITTURA" || i === "SCRITTURA 2" ? "PRINCIPALE" : i === "SCONTRO" ? "BATTAGLIA" : "FINE")(_.phase);
    n.querySelectorAll("i").forEach((i) => {
      i.classList.toggle("on", i.dataset.p === e), i.classList.toggle("off", i.dataset.p === "BATTAGLIA" && _.turn === 1);
    });
  }
}
function Ah() {
  for (const n of ["me", "opp"]) {
    const t = _t("cr-" + n);
    t && (t.innerHTML = _.cr[n].map((e) => `<b style="--c:${ys(ve[e])}" title="${e}"></b>`).join("") + "<i></i>".repeat(5 - _.cr[n].length));
  }
}
function o2() {
  if (_.active !== "me" || _.busy || _.over) return false;
  const n = _.field.me.some((e) => !e);
  if (!_.summoned && n && _.hand.some((e) => Be(e) && fd("me", e))) return true;
  const t = _.field.me.find((e) => e && e.card.categoria === "MAGO" && !e.formula);
  return !!(t && _.hand.some((e) => e.categoria === "FORMULA" && (() => {
    const i = ko(e, t);
    return gh("me", i.type, i.n, i.extra);
  })()) || _.turn > 1 && _.phase !== "SCRITTURA 2" && _.field.me.some((e) => e && e.pos === "A" && !e.attacked && !e.frozen));
}
const gu = (n) => Math.max(0, ..._.field[n].filter((t) => t && t.pos === "A").map((t) => he(t)));
async function vu(n, t) {
  n.pos = t, n.posChanged = true, pt.flash(n.fig.chest(), t === "D" ? 7315711 : 16740432, 1.5), mt(n.fig.chest(), t === "D" ? "GUARDIA" : "ASSALTO", "small"), await fn(0.3, (e) => {
    n.fig.u.guard.value = t === "D" ? e : 1 - e, n.cardMesh.rotation.z = Math.PI + (t === "D" ? e : 1 - e) * Math.PI / 2;
  });
}
async function Ld() {
  _.busy = true, _t("think").classList.remove("hidden"), Ne("Turno avversario\u2026");
  try {
    if (await Ve(0.55), _.over) return;
    for (const i of _.field.opp) if (i && /bandisci 1 mostro dall'Ossario avversario/.test(i.card.effetto)) {
      const s = _.oss.me.findIndex((r) => r.atk != null);
      s >= 0 && (_.oblio.me.push(_.oss.me.splice(s, 1)[0]), i.atkTemp = 300, mt(i.fig.chest(), "+300 \xB7 OBLIO", "small good"), pt.flash(i.fig.chest(), 10178047, 2), await Ve(0.45));
    }
    const n = gu("me");
    for (const i of [..._.field.opp]) !i || i.posChanged || i.frozen || _.over || (i.pos === "A" && n >= he(i) + 200 && Li(i) > he(i) && Li(i) >= n - 300 ? (_t("think").classList.add("hidden"), await vu(i, "D"), _t("think").classList.remove("hidden")) : i.pos === "D" && _.turn > 1 && he(i) > n + 300 && Math.random() < 0.8 && (_t("think").classList.add("hidden"), await vu(i, "A"), _t("think").classList.remove("hidden")));
    if (_.over || (Mn && await n2(), _.over)) return;
    const t = _.field.opp.findIndex((i) => !i), e = _.oppHand.filter((i) => Be(i)).map((i) => ({ c: i, plan: zo("opp", i).find((s) => !s.offer.length) })).filter((i) => i.plan).sort((i, s) => s.c.atk - i.c.atk);
    if (e.length && t >= 0) {
      const { c: i, plan: s } = e[0];
      _.oppHand.splice(_.oppHand.indexOf(i), 1);
      const r = n >= i.atk + 200 && i.def > i.atk ? "D" : "A";
      _t("think").classList.add("hidden");
      const a = await vh("opp", t, i, r, s);
      _.busy = true, a && (a.posChanged = true), _t("think").classList.remove("hidden");
    }
    if (_.over) return;
    if (await Ve(0.35), _.turn > 1 && !_.over) {
      Ci("SCONTRO");
      let i = 0;
      const s = _.turn <= 2 ? 1 : 2;
      for (const r of [..._.field.opp]) {
        if (!r || r.pos !== "A" || r.frozen || _.over || !_.field.opp.includes(r)) continue;
        const a = ua(r), o = _.field.me.filter(Boolean);
        if (!o.length) {
          if (_t("think").classList.add("hidden"), await To(r, null), _.busy = true, _.over) return;
          await Ve(0.35);
          continue;
        }
        const l = o.map((u) => ({ t: u, r: da(r, u, a) })).filter((u) => u.r.destroyDef && !u.r.destroyAtt).map((u) => ({ ...u, v: he(u.t) + u.t.card.def * 0.5 + u.r.dmgDefOwner }));
        if (!l.length) continue;
        l.sort((u, p) => p.v - u.v);
        const c = l[0], h = o.length === 1 && _.turn <= 4, f = gu("me") > he(r) && c.v < 1800;
        if (!(i >= s || h || f && Math.random() < 0.6 || c.v < 1400 && Math.random() < 0.35)) {
          if (_t("think").classList.add("hidden"), await To(r, c.t), _.busy = true, i++, _.over) return;
          await Ve(0.35), _t("think").classList.remove("hidden");
        }
      }
    }
  } catch (n) {
    console.error("[aiTurn]", n);
  } finally {
    _t("think").classList.add("hidden");
  }
  !_.over && _.active === "opp" && await Th("opp");
}
let eo = Math.min(window.devicePixelRatio || 1, 2), Nl = 0.016, l2 = 0;
function c2(n) {
  navigator.webdriver || (Nl += (n - Nl) * 0.05, ++l2 % 120 === 0 && Nl > 0.036 && eo > 1 && (eo = Math.max(1, eo - 0.25), or.setPixelRatio(eo), la()));
}
let Hc = 0, Si = 0;
const h2 = new $1();
let xi = 0, Ud = 1;
window.__G = (n) => Ud = n;
window.__ts = () => Kn;
function Dd() {
  const n = h2.getDelta();
  c2(n);
  const t = Math.min(n, 0.05) * Ud;
  animateDeal(t);xi += t, pt.update(t * (performance.now() < Hc ? 0.04 : Kn)), Si > 0 && (Si = Math.max(0, Si - t * 1.2)), _ && _.focus && _.focus.length ? Ic += t * Kn : Ic = 0;
  const e = 1 - Math.exp(-(_ && _.focus && _.focus.length ? 6 : 5) * t * Kn);
  hn.pos.lerp(hn.tpos, e), hn.look.lerp(hn.tlook, e), Xe.position.copy(hn.pos), pt.shake > 0.01 && (Xe.position.x += (Math.random() - 0.5) * pt.shake * 0.3, Xe.position.y += (Math.random() - 0.5) * pt.shake * 0.3), Xe.lookAt(hn.look);
  for (const i of cr) i.tick(xi);
  for (const i of Lc) {
    if (i.userData.eye) {
      i.rotation.z += t * (0.4 + Si * 6), i.material.opacity = 0.35 + 0.25 * Math.sin(xi * 2.2) + Si * 0.6, i.scale.setScalar(1 + Si * 0.5), i.material.color.set(_ && _.active === "opp" ? 16719920 : 16752704);
      continue;
    }
    const s = _ && _.field[i.position.z > 0 ? "me" : "opp"][ca.indexOf(i.position.x)];
    i.rotation.z += t * (s ? 0.6 : 0.15), i.material.opacity = (s ? 0.45 : 0.14) + 0.1 * Math.sin(xi * 2 + i.userData.ph);
  }
  for (const i of ["me", "opp"]) de[i].forEach((s) => {
    s.material.opacity += ((s.userData.on ? 0.65 + 0.28 * Math.sin(xi * 5) : 0) - s.material.opacity) * 0.22;
  });
  de.occ.forEach((i) => {
    i.material.opacity += ((i.userData.on ? 0.65 + 0.28 * Math.sin(xi * 5) : 0) - i.material.opacity) * 0.22;
  }), de.terr && (de.terr.material.opacity += ((de.terr.userData.on ? 0.65 + 0.28 * Math.sin(xi * 5) : 0) - de.terr.material.opacity) * 0.22), Mo && Mo(xi, t, Si), _s.tick(xi, t), or.render(ae, Xe), G_(), k_(), requestAnimationFrame(Dd);
}
(async () => {
  duelStyle(); const ready=x_();
  la(), p_(), z_(), r2(), X_(), await ready, ph(), Dd(), _t("loading").remove(), window.__S = () => _, window.__info = (n) => ke(typeof n == "string" && _e[n] || n), window.__stage = async () => {
    const n = _e, t = (i, s, r, a) => Ln(i, s, n[r], a);
    t("me", 0, "Favillo", "A"), t("me", 1, "Cinderak", "A");
    const e = t("me", 2, "Fornace Mormorante", "A");
    t("me", 3, "Zolfaro", "D"), t("me", 4, "Corazzon", "A"), t("opp", 0, "Nykris", "A"), t("opp", 1, "Brinalupo", "D"), t("opp", 2, "Umbrask", "A"), t("opp", 3, "Granchio di Brina", "A"), t("opp", 4, "Serakoth", "D"), _.hand = ["Solvyr", "Calice delle Due Ombre", "Elmo di Merlatura", "Valanga", "Brezzolo", "Kerzath, Pilastro del Fulmine", "Radura dell'Alba"].map((i) => n[i]), _.turn = 3, _.phase = "SCRITTURA", _.terr.me = null, await ho("me", n["Caldera di Vulkragor"]), await ea("me", 2, e), Bt(), mt(e.fig.chest(), "RELIQUIA \xB7 ELMO DI MERLATURA", "small good"), mt(e.fig.chest(), "GUARDIA \xB7 BLOCCATO", "small"), mt(e.fig.chest(), "INSIDIA \xB7 VALANGA", "small"), mt(e.fig.chest(), "+200 CICLO", "small good"), mt(e.fig.chest(), "-700");
  }, window.__duel = { arenaTheme: _s, music: Fr, log: () => Mi, state: () => _, zona: Fo, playTerreno: ho }, window.__mut = (n) => fr(n), window.__dbg = { onHand: Bc, onZone: Ad, statusCallout: Ge, DB: () => _e, summon: (n, t, e) => vh(n, t, _e[e], "A", { offer: [], cr: 0 }), attack: (n, t) => To(n, t), placeUnit: Ln, removeUnit: fa, refreshUI: Bt, whyNot: $i, isMon: Be, setPhase: Ci, setLampo: Sh, castArcano: bh, playTerreno: ho, equipRelic: ea, doMutation: wh, mutFor: fr, renderHand: pd, updateHighlights: _h, fx: pt, placePresagio: (n, t, e = 2) => {
    const i = _e[t] || { nome: t, categoria: "PRESAGIO", tipo: ["BUIO"], effetto: "Presagio di prova" }, s = Sn(n);
    if (s < 0) return null;
    const r = oi(i, On(n, s), false, false, true);
    n === "opp" && (r.rotation.z = Math.PI);
    const a = { card: i, mesh: r, slot: s, occhiMax: e, occhiAperti: 0 };
    return _.occ[n][s] = a, _.presagi[n].push(a), a;
  }, setTrap: (n, t) => {
    const e = _e[t], i = Sn(n);
    if (!e || i < 0) return false;
    const s = oi(e, On(n, i), true, false, true);
    return n === "opp" && (s.rotation.z = Math.PI), _.trap[n][i] = { card: e, mesh: s, turn: Math.max(0, _.turn - 1) }, true;
  }, risveglio: Pd, endTurn: Th, startTurn: Gc, aiTurn: Ld }, window.__play = (n) => Vr("me", n), window.__DB = () => _e, window.__refresh = () => Bt(), window.__cam = hn, window.__actT = () => Ic, window.__zoneXY = (n, t) => Go(Ze(n, t).setY(0.4)), window.__ready = true;
})();
async function f2() {
  try {
    const n = kd(), t = await Gd("./"), e = document.getElementById("plate-me");
    if (!e) return;
    const i = e.querySelector(".who");
    i && (i.textContent = (n.nome || "TU").toUpperCase());
    const s = e.querySelector(".eye");
    if (s) {
      const r = Vd(t, n, 24);
      r.style.cssText = "width:100%;height:100%;display:block", s.innerHTML = "", s.appendChild(r), s.style.cssText += ";background:none!important;border:0!important;box-shadow:none!important;animation:none!important;border-radius:0!important";
    }
  } catch (n) {
    console.warn("plate", n);
  }
}
function u2() {
  const n = document.createElement("div");
  n.id = "tut-bar", n.style.cssText = "position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:85;display:flex;align-items:center;gap:10px;padding:5px 12px;border-radius:99px;background:rgba(16,10,22,0.94);border:1.5px solid #e6be6c;color:#fff2d4;font-family:Marcellus,Georgia,serif;font-size:12px;box-shadow:0 6px 20px rgba(0,0,0,0.8);max-width:92vw;";
  const t = document.createElement("span");
  t.id = "tut-txt", t.textContent = "Tutorial 1/4: Tocca una carta mostro nella tua mano";
  const e = document.createElement("button");
  e.type = "button", e.textContent = "Salta Tutorial", e.style.cssText = "min-height:34px;padding:6px 14px;border-radius:99px;border:1px solid #d4b06a;background:#5a1422;color:#fff2d4;font-size:12px;cursor:pointer;white-space:nowrap;", e.addEventListener("pointerdown", (s) => {
    s.preventDefault(), s.stopPropagation(), n.remove();
    try {
      const r = JSON.parse(localStorage.getItem("nekrovahl_save_v1") || "null");
      r && (r.tutorialDone = true, localStorage.setItem("nekrovahl_save_v1", JSON.stringify(r)));
    } catch {
    }
  }), n.append(t, e), document.body.appendChild(n);
  const i = setInterval(() => {
    if (!document.getElementById("tut-bar") || !_) {
      clearInterval(i);
      return;
    }
    const s = _.field.me.some(Boolean), r = _.field.me.some((a) => a && a.pos === "A" && !a.attacked);
    !s && (!_.sel || _.sel.kind !== "hand" || !basic(_.hand[_.sel.i])) ? t.textContent = "Tutorial 1/4: Tocca una carta mostro nella tua mano" : !s && _.sel && _.sel.kind === "hand" ? t.textContent = "Tutorial 2/4: Tocca una Tana illuminata e scegli Assalto o Guardia" : _.turn > 1 && r ? t.textContent = "Tutorial 3/4: Tocca il mostro in Assalto, poi tocca il bersaglio o Attacco Diretto" : t.textContent = "Tutorial 4/4: Premi \xABFINE TURNO\xBB per passare la mano all'avversario";
  }, 350);
}

// Painted once at startup. Coordinates are in the same units as the arena.
function paving(c,w){
 const u=w/9.6
 c.scale(u,u)
 let seed=812
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 c.fillStyle='#0c101b'; c.fillRect(0,0,9.6,9.6)
 for(let row=0;row<12;row++)for(let col=-1;col<8;col++){
  const x=1.2*col+(row%2)*.6,y=row*.8,b=19+rand()*9
  const stone=c.createLinearGradient(x,y,x+.38,y+.9)
  stone.addColorStop(0,'hsl(216 18% '+(b+10)+'%)')
  stone.addColorStop(.14,'hsl(222 20% '+b+'%)')
  stone.addColorStop(1,'hsl(232 18% '+(b-8)+'%)')
  c.fillStyle=stone;c.beginPath();c.roundRect(x+.009,y+.009,1.18,.78,.045);c.fill()
  c.lineWidth=.009;c.strokeStyle='#c1d9ff40';c.stroke()
 }
}
// Winged eclipse, inlaid brass compass and heraldic niches
function altar(c,w){
 c.translate(w/2,w/2);c.scale(w/10,w/10)
 const gold='#d3a463', light='#ffe2a3',dark='#131324'
 function line(points,color,width=.015,fill){
  c.beginPath();for(const p of points)c.lineTo(...p)
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 function ring(r,color,width=.015,fill){
  c.beginPath();c.arc(0,0,r,0,Math.PI*2)
  if(fill){c.fillStyle=fill;c.fill()}
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 function gem(x,y,r,col){
  line([[x-r,y],[x,y-r*1.55],[x+r,y],[x,y+r*1.55]],light,.012,col)
 }
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1)
  for(const k of [-1,1]){
   c.save();c.scale(1,k)
   line([[.6,.68],[3.55,.68],[3.75,.48],[4.83,.48],[4.83,2.51],[3.64,2.51],[3.43,2.72],[0,2.72]],'#b78d59',.022)
   line([[.6,.62],[3.52,.62],[3.73,.41],[4.88,.41],[4.88,2.57],[3.69,2.57],[3.48,2.78],[0,2.78]],'#795c47')
   for(let j=0;j<5;j++){
    const x=.72+j*.49
    line([[x,0],[x+.34,.23],[x+.97,.32],[x+.52,.07]],gold,.017,'#513a2b95')
    line([[x+.27,.1],[x+.77,.255]],light,.009)
   }
   c.restore()
  }
  line([[.72,0],[4.78,0]],gold,.032)
  for(let j=0;j<4;j++)gem(3.55+j*.32,0,j===1?.13:.055,'#b74529')
  c.restore()
 }
 for(let r of [.88,.79,.64,.59])ring(r,gold,.018,r===.88?dark:null)
 for(let j=0;j<48;j++){
  c.rotate(Math.PI/24)
  line([[0,.66],[0,j%3?.72:.78]],gold,.016)
  if(j%6===0)gem(0,.82,.055,'#9b2516')
  if(j%3===0)line([[0,.56],[.056,.292],[0,.35],[-.056,.292]],gold,.012,'#aa602f')
 }
 const halo=c.createRadialGradient(0,0,.19,0,0,.61)
 halo.addColorStop(0,'#ffb335');halo.addColorStop(.3,'#da361188');halo.addColorStop(1,'#c71a0000')
 ring(.59,light,.012,halo);ring(.239,light,.028,'#090815')
 for(const sign of [-1,1]){
  const hue=sign===1?'#68dce9':'#ff7450'
  for(let j=-2;j<=2;j++){
   c.save();c.translate(j*1.4,1.6*sign)
   for(const k of [-1,1]){
    c.save();c.scale(k,k)
    line([[-.605,.45],[-.605,.79],[.605,.79],[.605,-.45]],gold,.026)
    line([[-.548,.25],[-.548,.74],[.548,.74],[.548,-.25]],hue,.018)
    line([[-.61,.56],[-.61,.8],[-.37,.8]],light,.012,'#89643a')
    gem(0,.77,.067,hue)
    c.restore()
   }
   c.restore()
  }
 }
}
function duelStyle(){
 const style=document.createElement('style')
 style.textContent=`
 #hud #hand .card{width:min(8.3vw,22.4vh,85px)!important;bottom:calc(6px + var(--sab,0px))!important}
 #hud #hand .card.off:not(.sel){filter:saturate(.88) brightness(.93)!important}
 #hud.action #hand{opacity:1!important;transform:scale(.62);transform-origin:center bottom}
 #hud.action #hand .card{pointer-events:none!important}
 #hud .plate{background:linear-gradient(110deg,#100e12eb,#211d22cf)!important;border:1px solid #a68a60!important;border-radius:4px!important;color:#f5e1bc!important}
 #hud #hand .card{transition:transform .23s ease,border-color .2s;transform-origin:50% 88%;border-radius:6px}
 #hud #btn-end,#hud #btn-abil,#hud #btn-fx{color:#f3dfb7;background:linear-gradient(#342a22,#130f10);border:1px solid #b49763;border-radius:6px}
 #hand .card{border:1px solid #d5ac71;box-shadow:0 4px 9px #000,0 0 0 2px #1a1011,inset 0 0 0 1px #fff3;isolation:isolate;overflow:hidden}
 #hand .card.sel{border-color:#ffedc1;box-shadow:0 6px 12px #000,0 0 0 2px #d3974c,0 0 21px var(--aura)}
 #hand .card.sel::after{content:"";position:absolute;inset:0;background:linear-gradient(112deg,transparent 30%,#fffff569 44%,#ffdfa650 48%,transparent 62%);animation:glint .7s ease-out both;pointer-events:none}
 @keyframes glint{from{transform:translateX(-110%)}to{transform:translateX(110%)}}
 #hand .card.off:not(.sel){filter:saturate(.6) brightness(.76)}
 #hand .card.sel.off{filter:brightness(.95)!important}
 #hud #info .inspect{position:static!important;float:right;font-size:12px!important;padding:0;margin:0 0 4px 6px;background:#120d16;color:#ffdfa9;font:11px serif;border:1px solid #b78a51;border-radius:4px;overflow:hidden}
 .inspect img{width:clamp(42px,6vw,72px);display:block}
 #hud .plate .an b{font-size:clamp(14px,1.9vw,19px)!important}
 #info h3{line-height:1.15;overflow-wrap:anywhere}
 dialog.relicView{padding:0;background:#100c15;color:#ffe1a3;border:1px solid #deb577;border-radius:9px;box-shadow:0 0 36px #000;max-height:96dvh}
 .relicView::backdrop{background:#05040bed}
 .relicView img{display:block;width:auto;height:min(81dvh,118vw);margin:auto}
 .relicFace{position:relative;display:flex;align-items:center;gap:12px;padding:12px 20px}.relicFace img{height:min(73dvh,53vw)}.relicFace .relicRules{position:relative;inset:auto;width:min(34vw,310px);max-height:68dvh;box-sizing:border-box;padding:12px;gap:12px}.relicRules:after{content:"Trascina per girare la carta";color:#cfb480;font:italic 13px Georgia}
 .relicRules{position:absolute;inset:59% 5% 4%;display:flex;flex-direction:column;gap:3px;padding:2% 3%;background:linear-gradient(130deg,#27181e,#0b0810 75%);box-shadow:inset 0 0 0 1px #b08459,0 0 5px #140b0b;color:#fcefd7;text-align:left}
 .relicRules strong,.relicRules b{font:600 clamp(10px,2.4dvh,15px) Marcellus,serif;color:#ffda99;text-align:center}
 .relicRules section{min-height:0;flex:1;overflow:auto;touch-action:pan-y;font:clamp(13px,3.3dvh,17px)/1.16 Cardo,serif}
 #hand .card .duelStats{position:absolute;bottom:5%;left:5%;width:90%;display:flex;justify-content:space-evenly;align-items:center;height:11%;border:1px solid #ae885b;background:#130d13;color:#ffbd8b;font:bold clamp(8px,1vw,10px) Georgia,serif}
 .duelStats b{color:#afe4ff}
 .relicView button{background:#221927;color:inherit;width:100%;height:38px;border:none;font:14px Marcellus,serif}
 @media(prefers-reduced-motion:reduce){#hand .card.sel::after{animation:none;display:none}}
 `
 document.head.append(style)
}
function inspect(panel,src,name,stats,description,meta){
 const link=document.createElement('button'),pic=new Image()
 link.className='inspect';link.type='button';link.ariaLabel='Ingrandisci '+name
 pic.alt='';pic.src=src;link.append(pic,'3D');panel.prepend(link)
 link.onpointerdown=e=>e.stopPropagation()
 link.onclick=()=>{
  const dialog=document.createElement('dialog'),exit=document.createElement('button')
  dialog.className='relicView';dialog.ariaLabel=name;exit.textContent='Chiudi'
  const frame=document.createElement('div')
  frame.className='relicFace'
  frame.append(pic.cloneNode())
  const box=document.createElement('div')
  box.className='relicRules'
  for(const [tag,text] of [['strong',meta],['section',description],['b',stats]]){
    if(!text)continue
    const node=document.createElement(tag);node.textContent=text;box.append(node)
  }
  frame.append(box)
  dialog.append(frame,exit);document.body.append(dialog)
  dialog.onpointerdown=e=>e.stopPropagation()
  dialog.onclick=e=>{if(e.target===exit||e.target===dialog||e.target.tagName==='IMG')dialog.close()}
  dialog.onclose=()=>dialog.remove()
  dialog.showModal();relic3D(frame,frame.querySelector("img"))
 }
}
// Three groups of shared meshes: stained glass, buttresses, carved bronze.
function cloister(add,stone,updates){
 const windowMap=ri(384,640,(ctx,w,h)=>{
   const arch=(x,y,r,height)=>{
     ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x-r,y-height+r*1.35)
     ctx.quadraticCurveTo(x-r,y-height+r*.63,x,y-height)
     ctx.quadraticCurveTo(x+r,y-height+r*.63,x+r,y-height+r*1.35)
     ctx.lineTo(x+r,y);ctx.closePath()
   }
   function stroke(color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
   arch(192,633,177,605);ctx.fillStyle='#161522';ctx.fill()
   stroke('#070810',25);stroke('#67616a',14);stroke('#b48451',4)
   const panes=ctx.createLinearGradient(0,240,0,615)
   panes.addColorStop(0,'#742e48');panes.addColorStop(.55,'#1d334c');panes.addColorStop(1,'#0e1223')
   for(const x of [115,269]){
     arch(x,585,65,344);ctx.fillStyle=panes;ctx.fill();stroke('#b4834f',6)
     ctx.save();ctx.clip()
     for(let k=0;k<8;k++){
       ctx.beginPath();ctx.moveTo(x,264+k*52);ctx.lineTo(x-65,318+k*52);ctx.lineTo(x,372+k*52);ctx.lineTo(x+65,318+k*52);ctx.closePath();stroke('#121422',6);stroke('#b58259',1.8)
     }
     ctx.restore()
   }
   ctx.translate(192,182);ctx.fillStyle='#ffae52';ctx.shadowColor='#ff4221';ctx.shadowBlur=19
   for(let j=0;j<12;j++){ctx.rotate(Math.PI/6);ctx.beginPath();ctx.ellipse(0,-48,8,23,0,0,7);ctx.fill();stroke('#e49155',2)}
   for(const r of [78,84,21]){ctx.beginPath();ctx.arc(0,0,r,0,7);stroke('#f3c585',5)}
 })
 const entries=[],blocks=[],bands=[]
 for(const side of [-1,1]){
   for(let j=0;j<5;j++)entries.push([side*6.92,1.66,-4.95+j*2.15,Math.PI/2,1.98,3.32,1])
   for(let j=0;j<2;j++)entries.push([side*(3.74+2.13*j),1.66,-6.55,0,1.98,3.32,1])
   for(let j=0;j<8;j++){
    const x=side*(j<6?6.92:2.68+(j-6)*2.13),z=j<6?-6.025+j*2.15:-6.55
    blocks.push([x,1.39,z,0,.32,2.78,.32],[x,.25,z,0,.6,.5,.6],[x,2.87,z,0,.51,.28,.51])
    for(const y of [.53,2.65,3.05])bands.push([x,y,z,0,.5,.06,.5])
   }
 }
 function batch(geom,material,list){
   const mesh=add(new Gi(geom,material,list.length)),pose=new le()
   list.forEach(([x,y,z,yaw,w,h,d],j)=>{
     pose.makeRotationY(yaw).scale(new P(w,h,d)).setPosition(x,y,z);mesh.setMatrixAt(j,pose)
   })
   return mesh
 }
 const glass=new Gt({map:windowMap,side:xe,alphaTest:.3})
 batch(new Qt(1,1),glass,entries)
 batch(new sn(.46,.51,1,12),stone,blocks)
 const vaults=new Gi(new We(1,1,1),stone,entries.length*16),matrix=new le()
 entries.forEach(([x,y,z,yaw],index)=>{
 for(let j=0;j<16;j++){
 const a=(j+.5)*Math.PI/16,u=1.07*Math.cos(a)
 matrix.makeRotationY(yaw).multiply(new le().makeRotationZ(a)).scale(new P(.26,.22,.38)).setPosition(x+Math.cos(yaw)*u,2.52+1.07*Math.sin(a),z-Math.sin(yaw)*u)
 vaults.setMatrixAt(index*16+j,matrix)
 }})
 add(vaults)
 batch(new We(1,1,1),gi({color:0xb58552,emissive:0x482414,roughness:.43}),bands)
 updates.push(time=>glass.color.setScalar(.85+.12*Math.sin(time*1.8)))
}
function gildCard(tex,card){
 if(tex.userData.framed)return tex
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=300;canvas.height=418
 ctx.drawImage(tex.image,0,0,300,418)
 const foil=ctx.createLinearGradient(0,0,300,418)
 const tone=({'RARA':'#86d2ed','SUPER RARA':'#bd91ef','ULTRA RARA':'#ffd072','PREMIUM':'#ffb260'})[card.rarita]||'#b18b67'
 for(const [at,color] of [[0,tone],[.22,'#fff6db'],[.47,'#473038'],[.68,tone],[.85,'#fff5cf'],[1,tone]])foil.addColorStop(at,color)
 ctx.strokeStyle=foil;ctx.lineWidth=6;ctx.strokeRect(4,4,292,410)
 if(card.atk!=null){
   ctx.fillStyle='#160f17';ctx.fillRect(15,355,270,42);ctx.lineWidth=2;ctx.strokeRect(15,355,270,42)
   ctx.textAlign='center';ctx.font='bold 27px Georgia';ctx.fillStyle='#ffc38d';ctx.fillText(card.atk,82,385);ctx.fillStyle='#abe6ff';ctx.fillText(card.def,218,385)
 }
 tex.image=canvas;tex.userData.framed=true;tex.needsUpdate=true
 return tex
}
