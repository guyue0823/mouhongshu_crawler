const CryptoJS = require('crypto-js')
const { mnsv2 } = require('./search_with_cookie.js')

async function seccore_signv2(e, r) {
    var a = Object.prototype.toString
      , f = concatString(e, r);
    var c = (0, hPu)([f].join(""))
      , s = (0, hPu)(e)
      , keyword = r.keyword || '美女'
      , d = await mnsv2(f, c, s, keyword)
      , l = {
        x0: "4.3.1",
        x1: "xhs-pc-web",
        x2: "Windows" || "PC",
        x3: d,
        x4: "object"
    };
    return "XYS_" + (0, b64Encode)((0, encodeUtf8)(JSON.stringify(l)))
}

function concatString(e, r) {
    const rStr = JSON.stringify(r).replace(/\s/g, '');
    return e + rStr;
}

function hPu(e, a) {
    if (null == e)
        throw Error("Illegal argument " + e);
    var f = wordsToBytes(CryptoJS.MD5(e, a).words);
    return a && a.asBytes ? f : a && a.asString ? s.bytesToString(f) : bytesToHex(f)
}

function wordsToBytes(e) {
    for (var r = [], a = 0; a < 32 * e.length; a += 8)
        r.push(e[a >>> 5] >>> 24 - a % 32 & 255);
    return r
}

function bytesToHex(e) {
    for (var r = [], a = 0; a < e.length; a++)
        r.push((e[a] >>> 4).toString(16)),
        r.push((15 & e[a]).toString(16));
    return r.join("")
}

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

// 异步调用函数
async function main() {
  // 从命令行参数获取API路径和请求数据
  var e = process.argv[2] || '/api/sns/web/v1/search/notes';
  var r = process.argv[3] ? JSON.parse(process.argv[3]) : {
      "keyword": "美女",
      "page": 1,
      "page_size": 20,
      "search_id": "",
      "sort": "general",
      "note_type": 0,
      "ext_flags": [],
      "geo": "",
      "image_formats": [
          "jpg",
          "webp",
          "avif"
      ]
  };
  
  try {
    const result = await seccore_signv2(e, r);
    console.log(result);
  } catch (error) {
    console.error('调用出错:', error);
  }
}

// 运行示例
main();


