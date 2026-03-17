function createSearchId() {
    var r = BigInt(Date.now())
      , i = BigInt(Math.ceil(0x7ffffffe * Math.random()));
    return r <<= BigInt(64),
    (r += i).toString(36)
}

// 输出搜索ID
console.log(createSearchId());
