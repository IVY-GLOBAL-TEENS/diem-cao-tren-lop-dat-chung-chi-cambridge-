/* Web Ôn chuyên chạy chung địa chỉ với IVY Teen: tách riêng dữ liệu trình duyệt bằng tiền tố "oc:"
   để hai web không ghi đè lên nhau (vd. cùng dùng tên "ivy-auth", "ivy-done"). Phải nạp TRƯỚC mọi script khác. */
(function () {
  try {
    var P = "oc:", S = Storage.prototype, L = window.localStorage;
    var g = S.getItem, s = S.setItem, r = S.removeItem, k = S.key, c = S.clear;
    S.getItem = function (x) { return g.call(this, this === L ? P + x : x); };
    S.setItem = function (x, v) { return s.call(this, this === L ? P + x : x, v); };
    S.removeItem = function (x) { return r.call(this, this === L ? P + x : x); };
    S.key = function (i) {
      if (this !== L) return k.call(this, i);
      var a = [], n = L.length;
      for (var j = 0; j < n; j++) { var y = k.call(L, j); if (y && y.indexOf(P) === 0) a.push(y.slice(P.length)); }
      return i < a.length ? a[i] : null;
    };
    S.clear = function () {
      if (this !== L) return c.call(this);
      for (var j = L.length - 1; j >= 0; j--) { var y = k.call(L, j); if (y && y.indexOf(P) === 0) r.call(L, y); }
    };
  } catch (e) {}
})();
