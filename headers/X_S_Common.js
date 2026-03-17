const fs = require('fs');
const path = require('path');

// 读取 dsl_data.json 文件
const resultPath = path.join(__dirname, '../dsl_data.json');
let dsl = '';
let b1 = '';
let dsllt = '';
if (fs.existsSync(resultPath)) {
  try {
    const resultData = JSON.parse(fs.readFileSync(resultPath, 'utf8'));
    dsl = resultData._dsl || '';
    b1 = resultData.b1 || '';
    dsllt = resultData.dsllt || '';
  } catch (error) {
    console.error('Error reading dsl_data.json:', error);
  }
}

function htb(e) {
    for (var r = 0xedb88320, a, f, c = 256, s = []; c--; s[c] = a >>> 0)
        for (f = 8,
        a = c; f--; )
            a = 1 & a ? a >>> 1 ^ r : a >>> 1;
    if ("string" == typeof e) {
        for (var a = 0, f = -1; a < e.length; ++a)
            f = s[255 & f ^ e.charCodeAt(a)] ^ f >>> 8;
        return -1 ^ f ^ r
    }
    for (var a = 0, f = -1; a < e.length; ++a)
        f = s[255 & f ^ e[a]] ^ f >>> 8;
    return -1 ^ f ^ r
}

var v = b1,
    m = dsllt + ";" + dsl,
    S = {
        s0: 5,
        s1: "",
        x0: "1",
        x1: "4.3.1",
        x2: "Windows",
        x3: "xhs-pc-web",
        x4: "5.14.2"
    };
    // S.x5 会从cookies中获取，这里留空
    S.x6 = "",
    S.x7 = "",
    S.x8 = v,
    S.x9 = htb("".concat("").concat("").concat(v)),
    S.x10 = 0,
    S.x11 = "normal",
    S.x12 = m;


for (var f = [], c = "ZmserbBoHQtNP+wOcza/LpngG8yJq42KWYj0DSfdikx3VT16IlUAFM97hECvuRX5", s = 0, d = c.length; s < d; ++s)
    f[s] = c[s];
var crc32 = function crc32(e) {
    for (var r, a = [], f = 0; f < 256; f++) {
        r = f;
        for (var c = 0; c < 8; c++)
            r = 1 & r ? 0xedb88320 ^ r >>> 1 : r >>> 1;
        a[f] = r
    }
    for (var s = -1, d = 0; d < e.length; d++)
        s = s >>> 8 ^ a[255 & (s ^ e.charCodeAt(d))];
    return (-1 ^ s) >>> 0
};
function tripletToBase64(e) {
    return f[e >> 18 & 63] + f[e >> 12 & 63] + f[e >> 6 & 63] + f[63 & e]
}
function encodeChunk(e, r, a) {
    for (var f, c = [], s = r; s < a; s += 3)
        f = (e[s] << 16 & 0xff0000) + (e[s + 1] << 8 & 65280) + (255 & e[s + 2]),
        c.push(tripletToBase64(f));
    return c.join("")
}
function encodeUtf8(e) {
    for (var r = encodeURIComponent(e), a = [], f = 0; f < r.length; f++) {
        var c = r.charAt(f);
        if ("%" === c) {
            var s = parseInt(r.charAt(f + 1) + r.charAt(f + 2), 16);
            a.push(s),
            f += 2
        } else
            a.push(c.charCodeAt(0))
    }
    return a
}
function b64Encode(e) {
    for (var r, a = e.length, c = a % 3, s = [], d = 16383, u = 0, l = a - c; u < l; u += d)
        s.push(encodeChunk(e, u, u + d > l ? l : u + d));
    return 1 === c ? (r = e[a - 1],
    s.push(f[r >> 2] + f[r << 4 & 63] + "==")) : 2 === c && (r = (e[a - 2] << 8) + e[a - 1],
    s.push(f[r >> 10] + f[r >> 4 & 63] + f[r << 2 & 63] + "=")),
    s.join("")
}



var X_S_Common=(0,b64Encode)((0,encodeUtf8)(JSON.stringify(S)));
console.log(X_S_Common)



