var ee = null;
try {
    ee = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])),{}).exports
} catch (B) {}
function Long(B, ee, et) {
    this.low = 0 | B,
    this.high = 0 | ee,
    this.unsigned = !!et
}
function isLong(B) {
    return !0 === (B && B.__isLong__)
}
function ctz32(B) {
    var ee = Math.clz32(B & -B);
    return B ? 31 - ee : ee
}
Long.prototype.__isLong__,
Object.defineProperty(Long.prototype, "__isLong__", {
    value: !0
}),
Long.isLong = isLong;
var et = {}
  , en = {};
function fromInt(B, ee) {
    var er, ei, eo;
    if (ee)
        return (B >>>= 0,
        (eo = 0 <= B && B < 256) && (ei = en[B])) ? ei : (er = fromBits(B, 0, !0),
        eo && (en[B] = er),
        er);
    return (B |= 0,
    (eo = -128 <= B && B < 128) && (ei = et[B])) ? ei : (er = fromBits(B, B < 0 ? -1 : 0, !1),
    eo && (et[B] = er),
    er)
}
function fromNumber(B, ee) {
    if (isNaN(B))
        return ee ? ef : ec;
    if (ee) {
        if (B < 0)
            return ef;
        if (B >= es)
            return em
    } else {
        if (B <= -eu)
            return ey;
        if (B + 1 >= eu)
            return eg
    }
    return B < 0 ? fromNumber(-B, ee).neg() : fromBits(B % ea | 0, B / ea | 0, ee)
}
function fromBits(B, ee, et) {
    return new Long(B,ee,et)
}
Long.fromInt = fromInt,
Long.fromNumber = fromNumber,
Long.fromBits = fromBits;
var ei = Math.pow;
function fromString(B, ee, et) {
    if (0 === B.length)
        throw Error("empty string");
    if ("number" == typeof ee ? (et = ee,
    ee = !1) : ee = !!ee,
    "NaN" === B || "Infinity" === B || "+Infinity" === B || "-Infinity" === B)
        return ee ? ef : ec;
    if ((et = et || 10) < 2 || 36 < et)
        throw RangeError("radix");
    if ((er = B.indexOf("-")) > 0)
        throw Error("interior hyphen");
    if (0 === er)
        return fromString(B.substring(1), ee, et).neg();
    for (var er, en = fromNumber(ei(et, 8)), eo = ec, ea = 0; ea < B.length; ea += 8) {
        var es = Math.min(8, B.length - ea)
          , eu = parseInt(B.substring(ea, ea + es), et);
        if (es < 8) {
            var el = fromNumber(ei(et, es));
            eo = eo.mul(el).add(fromNumber(eu))
        } else
            eo = (eo = eo.mul(en)).add(fromNumber(eu))
    }
    return eo.unsigned = ee,
    eo
}
function fromValue(B, ee) {
    return "number" == typeof B ? fromNumber(B, ee) : "string" == typeof B ? fromString(B, ee) : fromBits(B.low, B.high, "boolean" == typeof ee ? ee : B.unsigned)
}
Long.fromString = fromString,
Long.fromValue = fromValue;
var eo = 65536
  , ea = 0x100000000
  , es = 0xffffffffffffffff
  , eu = 0x8000000000000000
  , el = fromInt(0x1000000)
  , ec = fromInt(0);
Long.ZERO = ec;
var ef = fromInt(0, !0);
Long.UZERO = ef;
var ed = fromInt(1);
Long.ONE = ed;
var eh = fromInt(1, !0);
Long.UONE = eh;
var ep = fromInt(-1);
Long.NEG_ONE = ep;
var eg = fromBits(-1, 0x7fffffff, !1);
Long.MAX_VALUE = eg;
var em = fromBits(-1, -1, !0);
Long.MAX_UNSIGNED_VALUE = em;
var ey = fromBits(0, -0x80000000, !1);
Long.MIN_VALUE = ey;
var e_ = Long.prototype;
e_.toInt = function toInt() {
    return this.unsigned ? this.low >>> 0 : this.low
}
,
e_.toNumber = function toNumber() {
    return this.unsigned ? (this.high >>> 0) * ea + (this.low >>> 0) : this.high * ea + (this.low >>> 0)
}
,
e_.toString = function toString(B) {
    if ((B = B || 10) < 2 || 36 < B)
        throw RangeError("radix");
    if (this.isZero())
        return "0";
    if (this.isNegative()) {
        if (!this.eq(ey))
            return "-" + this.neg().toString(B);
        var ee = fromNumber(B)
          , et = this.div(ee)
          , er = et.mul(ee).sub(this);
        return et.toString(B) + er.toInt().toString(B)
    }
    for (var en = fromNumber(ei(B, 6), this.unsigned), eo = this, ea = ""; ; ) {
        var es = eo.div(en)
          , eu = (eo.sub(es.mul(en)).toInt() >>> 0).toString(B);
        if ((eo = es).isZero())
            return eu + ea;
        for (; eu.length < 6; )
            eu = "0" + eu;
        ea = "" + eu + ea
    }
}
,
e_.getHighBits = function getHighBits() {
    return this.high
}
,
e_.getHighBitsUnsigned = function getHighBitsUnsigned() {
    return this.high >>> 0
}
,
e_.getLowBits = function getLowBits() {
    return this.low
}
,
e_.getLowBitsUnsigned = function getLowBitsUnsigned() {
    return this.low >>> 0
}
,
e_.getNumBitsAbs = function getNumBitsAbs() {
    if (this.isNegative())
        return this.eq(ey) ? 64 : this.neg().getNumBitsAbs();
    for (var B = 0 != this.high ? this.high : this.low, ee = 31; ee > 0 && (B & 1 << ee) == 0; ee--)
        ;
    return 0 != this.high ? ee + 33 : ee + 1
}
,
e_.isSafeInteger = function isSafeInteger() {
    var B = this.high >> 21;
    return !B || !this.unsigned && -1 === B && (0 !== this.low || -2097152 !== this.high)
}
,
e_.isZero = function isZero() {
    return 0 === this.high && 0 === this.low
}
,
e_.eqz = e_.isZero,
e_.isNegative = function isNegative() {
    return !this.unsigned && this.high < 0
}
,
e_.isPositive = function isPositive() {
    return this.unsigned || this.high >= 0
}
,
e_.isOdd = function isOdd() {
    return (1 & this.low) == 1
}
,
e_.isEven = function isEven() {
    return (1 & this.low) == 0
}
,
e_.equals = function equals(B) {
    return !isLong(B) && (B = fromValue(B)),
    (this.unsigned === B.unsigned || this.high >>> 31 != 1 || B.high >>> 31 != 1) && this.high === B.high && this.low === B.low
}
,
e_.eq = e_.equals,
e_.notEquals = function notEquals(B) {
    return !this.eq(B)
}
,
e_.neq = e_.notEquals,
e_.ne = e_.notEquals,
e_.lessThan = function lessThan(B) {
    return 0 > this.comp(B)
}
,
e_.lt = e_.lessThan,
e_.lessThanOrEqual = function lessThanOrEqual(B) {
    return 0 >= this.comp(B)
}
,
e_.lte = e_.lessThanOrEqual,
e_.le = e_.lessThanOrEqual,
e_.greaterThan = function greaterThan(B) {
    return this.comp(B) > 0
}
,
e_.gt = e_.greaterThan,
e_.greaterThanOrEqual = function greaterThanOrEqual(B) {
    return this.comp(B) >= 0
}
,
e_.gte = e_.greaterThanOrEqual,
e_.ge = e_.greaterThanOrEqual,
e_.compare = function compare(B) {
    if (!isLong(B) && (B = fromValue(B)),
    this.eq(B))
        return 0;
    var ee = this.isNegative()
      , et = B.isNegative();
    return ee && !et ? -1 : !ee && et ? 1 : this.unsigned ? B.high >>> 0 > this.high >>> 0 || B.high === this.high && B.low >>> 0 > this.low >>> 0 ? -1 : 1 : this.sub(B).isNegative() ? -1 : 1
}
,
e_.comp = e_.compare,
e_.negate = function negate() {
    return !this.unsigned && this.eq(ey) ? ey : this.not().add(ed)
}
,
e_.neg = e_.negate,
e_.add = function add(B) {
    !isLong(B) && (B = fromValue(B));
    var ee = this.high >>> 16, et = 65535 & this.high, er = this.low >>> 16, en = 65535 & this.low, ei = B.high >>> 16, eo = 65535 & B.high, ea = B.low >>> 16, es = 65535 & B.low, eu, el, ec = 0, ef = 0;
    return eu = 0 + ((el = 0 + (en + es)) >>> 16),
    el &= 65535,
    eu += er + ea,
    ef += eu >>> 16,
    eu &= 65535,
    ef += et + eo,
    ec += ef >>> 16,
    ef &= 65535,
    ec += ee + ei,
    fromBits(eu << 16 | el, (ec &= 65535) << 16 | ef, this.unsigned)
}
,
e_.subtract = function subtract(B) {
    return !isLong(B) && (B = fromValue(B)),
    this.add(B.neg())
}
,
e_.sub = e_.subtract,
e_.multiply = function multiply(B) {
    if (this.isZero())
        return this;
    if (!isLong(B) && (B = fromValue(B)),
    ee)
        return fromBits(ee.mul(this.low, this.high, B.low, B.high), ee.get_high(), this.unsigned);
    if (B.isZero())
        return this.unsigned ? ef : ec;
    if (this.eq(ey))
        return B.isOdd() ? ey : ec;
    if (B.eq(ey))
        return this.isOdd() ? ey : ec;
    if (this.isNegative())
        return B.isNegative() ? this.neg().mul(B.neg()) : this.neg().mul(B).neg();
    if (B.isNegative())
        return this.mul(B.neg()).neg();
    if (this.lt(el) && B.lt(el))
        return fromNumber(this.toNumber() * B.toNumber(), this.unsigned);
    var et = this.high >>> 16, er = 65535 & this.high, en = this.low >>> 16, ei = 65535 & this.low, eo = B.high >>> 16, ea = 65535 & B.high, es = B.low >>> 16, eu = 65535 & B.low, ed, eh, ep = 0, eg = 0;
    return ed = 0 + ((eh = 0 + ei * eu) >>> 16),
    eh &= 65535,
    ed += en * eu,
    eg += ed >>> 16,
    ed &= 65535,
    ed += ei * es,
    eg += ed >>> 16,
    ed &= 65535,
    eg += er * eu,
    ep += eg >>> 16,
    eg &= 65535,
    eg += en * es,
    ep += eg >>> 16,
    eg &= 65535,
    eg += ei * ea,
    ep += eg >>> 16,
    eg &= 65535,
    ep += et * eu + er * es + en * ea + ei * eo,
    fromBits(ed << 16 | eh, (ep &= 65535) << 16 | eg, this.unsigned)
}
,
e_.mul = e_.multiply,
e_.divide = function divide(B) {
    if (!isLong(B) && (B = fromValue(B)),
    B.isZero())
        throw Error("division by zero");
    if (ee) {
        var et, er, en;
        if (!this.unsigned && -0x80000000 === this.high && -1 === B.low && -1 === B.high)
            return this;
        return fromBits((this.unsigned ? ee.div_u : ee.div_s)(this.low, this.high, B.low, B.high), ee.get_high(), this.unsigned)
    }
    if (this.isZero())
        return this.unsigned ? ef : ec;
    if (this.unsigned) {
        if (!B.unsigned && (B = B.toUnsigned()),
        B.gt(this))
            return ef;
        if (B.gt(this.shru(1)))
            return eh;
        en = ef
    } else {
        if (this.eq(ey))
            return B.eq(ed) || B.eq(ep) ? ey : B.eq(ey) ? ed : (et = this.shr(1).div(B).shl(1)).eq(ec) ? B.isNegative() ? ed : ep : (er = this.sub(B.mul(et)),
            en = et.add(er.div(B)));
        if (B.eq(ey))
            return this.unsigned ? ef : ec;
        if (this.isNegative())
            return B.isNegative() ? this.neg().div(B.neg()) : this.neg().div(B).neg();
        if (B.isNegative())
            return this.div(B.neg()).neg();
        en = ec
    }
    for (er = this; er.gte(B); ) {
        for (var eo = Math.ceil(Math.log(et = Math.max(1, Math.floor(er.toNumber() / B.toNumber()))) / Math.LN2), ea = eo <= 48 ? 1 : ei(2, eo - 48), es = fromNumber(et), eu = es.mul(B); eu.isNegative() || eu.gt(er); )
            et -= ea,
            eu = (es = fromNumber(et, this.unsigned)).mul(B);
        es.isZero() && (es = ed),
        en = en.add(es),
        er = er.sub(eu)
    }
    return en
}
,
e_.div = e_.divide,
e_.modulo = function modulo(B) {
    return (!isLong(B) && (B = fromValue(B)),
    ee) ? fromBits((this.unsigned ? ee.rem_u : ee.rem_s)(this.low, this.high, B.low, B.high), ee.get_high(), this.unsigned) : this.sub(this.div(B).mul(B))
}
,
e_.mod = e_.modulo,
e_.rem = e_.modulo,
e_.not = function not() {
    return fromBits(~this.low, ~this.high, this.unsigned)
}
,
e_.countLeadingZeros = function countLeadingZeros() {
    return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32
}
,
e_.clz = e_.countLeadingZeros,
e_.countTrailingZeros = function countTrailingZeros() {
    return this.low ? ctz32(this.low) : ctz32(this.high) + 32
}
,
e_.ctz = e_.countTrailingZeros,
e_.and = function and(B) {
    return !isLong(B) && (B = fromValue(B)),
    fromBits(this.low & B.low, this.high & B.high, this.unsigned)
}
,
e_.or = function or(B) {
    return !isLong(B) && (B = fromValue(B)),
    fromBits(this.low | B.low, this.high | B.high, this.unsigned)
}
,
e_.xor = function xor(B) {
    return !isLong(B) && (B = fromValue(B)),
    fromBits(this.low ^ B.low, this.high ^ B.high, this.unsigned)
}
,
e_.shiftLeft = function shiftLeft(B) {
    return (isLong(B) && (B = B.toInt()),
    0 == (B &= 63)) ? this : B < 32 ? fromBits(this.low << B, this.high << B | this.low >>> 32 - B, this.unsigned) : fromBits(0, this.low << B - 32, this.unsigned)
}
,
e_.shl = e_.shiftLeft,
e_.shiftRight = function shiftRight(B) {
    return (isLong(B) && (B = B.toInt()),
    0 == (B &= 63)) ? this : B < 32 ? fromBits(this.low >>> B | this.high << 32 - B, this.high >> B, this.unsigned) : fromBits(this.high >> B - 32, this.high >= 0 ? 0 : -1, this.unsigned)
}
,
e_.shr = e_.shiftRight,
e_.shiftRightUnsigned = function shiftRightUnsigned(B) {
    return (isLong(B) && (B = B.toInt()),
    0 == (B &= 63)) ? this : B < 32 ? fromBits(this.low >>> B | this.high << 32 - B, this.high >>> B, this.unsigned) : 32 === B ? fromBits(this.high, 0, this.unsigned) : fromBits(this.high >>> B - 32, 0, this.unsigned)
}
,
e_.shru = e_.shiftRightUnsigned,
e_.shr_u = e_.shiftRightUnsigned,
e_.rotateLeft = function rotateLeft(B) {
    var ee;
    return (isLong(B) && (B = B.toInt()),
    0 == (B &= 63)) ? this : 32 === B ? fromBits(this.high, this.low, this.unsigned) : B < 32 ? (ee = 32 - B,
    fromBits(this.low << B | this.high >>> ee, this.high << B | this.low >>> ee, this.unsigned)) : (B -= 32,
    ee = 32 - B,
    fromBits(this.high << B | this.low >>> ee, this.low << B | this.high >>> ee, this.unsigned))
}
,
e_.rotl = e_.rotateLeft,
e_.rotateRight = function rotateRight(B) {
    var ee;
    return (isLong(B) && (B = B.toInt()),
    0 == (B &= 63)) ? this : 32 === B ? fromBits(this.high, this.low, this.unsigned) : B < 32 ? (ee = 32 - B,
    fromBits(this.high << ee | this.low >>> B, this.low << ee | this.high >>> B, this.unsigned)) : (B -= 32,
    ee = 32 - B,
    fromBits(this.low << ee | this.high >>> B, this.high << ee | this.low >>> B, this.unsigned))
}
,
e_.rotr = e_.rotateRight,
e_.toSigned = function toSigned() {
    return this.unsigned ? fromBits(this.low, this.high, !1) : this
}
,
e_.toUnsigned = function toUnsigned() {
    return this.unsigned ? this : fromBits(this.low, this.high, !0)
}
,
e_.toBytes = function toBytes(B) {
    return B ? this.toBytesLE() : this.toBytesBE()
}
,
e_.toBytesLE = function toBytesLE() {
    var B = this.high
      , ee = this.low;
    return [255 & ee, ee >>> 8 & 255, ee >>> 16 & 255, ee >>> 24, 255 & B, B >>> 8 & 255, B >>> 16 & 255, B >>> 24]
}
,
e_.toBytesBE = function toBytesBE() {
    var B = this.high
      , ee = this.low;
    return [B >>> 24, B >>> 16 & 255, B >>> 8 & 255, 255 & B, ee >>> 24, ee >>> 16 & 255, ee >>> 8 & 255, 255 & ee]
}
,
Long.fromBytes = function fromBytes(B, ee, et) {
    return et ? Long.fromBytesLE(B, ee) : Long.fromBytesBE(B, ee)
}
,
Long.fromBytesLE = function fromBytesLE(B, ee) {
    return new Long(B[0] | B[1] << 8 | B[2] << 16 | B[3] << 24,B[4] | B[5] << 8 | B[6] << 16 | B[7] << 24,ee)
}
,
Long.fromBytesBE = function fromBytesBE(B, ee) {
    return new Long(B[4] << 24 | B[5] << 16 | B[6] << 8 | B[7],B[0] << 24 | B[1] << 16 | B[2] << 8 | B[3],ee)
}
,
"function" == typeof BigInt && (Long.fromBigInt = function fromBigInt(B, ee) {
    return fromBits(Number(BigInt.asIntN(32, B)), Number(BigInt.asIntN(32, B >> BigInt(32))), ee)
}
,
Long.fromValue = function fromValueWithBigInt(B, ee) {
    return (void 0 === B ? "undefined" : er._(B)) === "bigint" ? Long.fromBigInt(B, ee) : fromValue(B, ee)
}
,
e_.toBigInt = function toBigInt() {
    var B = BigInt(this.low >>> 0);
    return BigInt(this.unsigned ? this.high >>> 0 : this.high) << BigInt(32) | B
}
)
var T = "abcdef0123456789"
    , k = 16;

function generateTraceId() {
    for (var e = "", r = 0; r < 16; r++)
        e += T.charAt(Math.floor(Math.random() * k));
    return e
}

function traceId() {
    var e = Date.now();
    return "".concat(fromNumber(e, !0).shiftLeft(23).or(f_Int_seq()).toString(16).padStart(16, "0")).concat(new Long(random(32),random(32),!0).toString(16).padStart(16, "0"))
}

function random(e) {
    return Math.floor(Math.random() * Math.pow(2, e))
}
var Int_SEQ=Math.floor(Math.random() * Math.pow(2, 23));
function f_Int_seq() {
    return Int_SEQ > 8388607 && (Int_SEQ = 0),
    Int_SEQ++
}


x_b3_traceid=generateTraceId();
console.log(x_b3_traceid)

x_xray_traceid=traceId()
console.log(x_xray_traceid)
