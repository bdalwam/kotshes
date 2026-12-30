/* رَفّ — رسم الأحذية SVG. الأشكال متتبَّعة من صور المنتجات في الفيديو المرجعي، والألوان والإضاءة متولّدة هنا. */
(function (global) {
  'use strict';

  var SHAPES = window.RAFSHAPES;
  var BOX = { x0: 62, w: 436, base: 250 };

  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgb2hex(r) {
    return '#' + r.map(function (v) {
      v = Math.max(0, Math.min(255, Math.round(v)));
      return v.toString(16).padStart(2, '0');
    }).join('');
  }
  function mix(hex, target, amt) {
    var a = hex2rgb(hex), b = hex2rgb(target);
    return rgb2hex(a.map(function (v, i) { return v + (b[i] - v) * amt; }));
  }
  var light = function (h, a) { return mix(h, '#ffffff', a); };
  var dark = function (h, a) { return mix(h, '#000000', a); };
  var seq = 0;
  function n1(v) { return Math.round(v * 10) / 10; }

  function cr(pts, closed) {
    var n = pts.length;
    if (n < 3) return '';
    var out = 'M' + n1(pts[0][0]) + ',' + n1(pts[0][1]);
    function at(i) { return closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]; }
    var last = closed ? n : n - 1;
    for (var i = 0; i < last; i++) {
      var p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      out += ' C' + n1(c1x) + ',' + n1(c1y) + ' ' + n1(c2x) + ',' + n1(c2y) + ' ' + n1(p2[0]) + ',' + n1(p2[1]);
    }
    return out + (closed ? ' Z' : '');
  }


  function sm(arr, k) {
    var out = arr.slice();
    for (var pass = 0; pass < (k || 1); pass++) {
      var src = out.slice();
      for (var i = 1; i < src.length - 1; i++) out[i] = (src[i - 1] + 2 * src[i] + src[i + 1]) / 4;
    }
    return out;
  }

  // ===== تقسيم الحد الخارجي إلى حرف علوي وسفلي =====
  function project(model) {
    var s = SHAPES[model] || SHAPES.court;
    var h = BOX.w * s.ratio;
    var top = BOX.base - h;
    var pts = s.pts.map(function (p) { return [BOX.x0 + p[0] * BOX.w, top + p[1] * h]; });
    var n = pts.length, iMin = 0, iMax = 0, i;
    for (i = 0; i < n; i++) {
      if (pts[i][0] < pts[iMin][0]) iMin = i;
      if (pts[i][0] > pts[iMax][0]) iMax = i;
    }
    var A = [], B = [], k;
    k = iMin;
    while (true) { A.push(pts[k]); if (k === iMax) break; k = (k + 1) % n; }
    k = iMax;
    while (true) { B.push(pts[k]); if (k === iMin) break; k = (k + 1) % n; }
    function meanY(arr) { var t = 0; arr.forEach(function (p) { t += p[1]; }); return t / arr.length; }
    var up = meanY(A) <= meanY(B) ? A : B;
    var dn = up === A ? B : A;
    up.sort(function (a, b) { return a[0] - b[0]; });
    dn.sort(function (a, b) { return a[0] - b[0]; });

    function yAt(edge, X) {
      if (X <= edge[0][0]) return edge[0][1];
      if (X >= edge[edge.length - 1][0]) return edge[edge.length - 1][1];
      var lo = 0, hi = edge.length - 1;
      while (hi - lo > 1) {
        var mid = (lo + hi) >> 1;
        if (edge[mid][0] <= X) lo = mid; else hi = mid;
      }
      var a = edge[lo], b = edge[hi];
      var t = b[0] === a[0] ? 0 : (X - a[0]) / (b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * t;
    }

    return {
      pts: pts, h: h, top: top,
      topY: function (f) { return yAt(up, BOX.x0 + f * BOX.w); },
      botY: function (f) { return yAt(dn, BOX.x0 + f * BOX.w); }
    };
  }

  var CFG = {
    runner: { sole: 0.26, soleToe: 0.16, heelEnd: 0.15, toeStart: 0.80, lace: [0.40, 0.74], collar: [0.09, 0.40], laceDrop: 0.115 },
    court: { sole: 0.22, soleToe: 0.14, heelEnd: 0.14, toeStart: 0.82, lace: [0.42, 0.76], collar: [0.11, 0.42], laceDrop: 0.105 }
  };

  function draw(model, p, u) {
    var cfg = CFG[model] || CFG.court;
    if (p.cfg) { cfg = JSON.parse(JSON.stringify(cfg)); for (var kk in p.cfg) cfg[kk] = p.cfg[kk]; }
    var g = project(model), H = g.h, s = '', i, f;
    var body = cr(g.pts, true);
    var clipOpen = '<g clip-path="url(#cl' + u + ')">', clipClose = '</g>';
    var _rgb = hex2rgb(p.base);
    var kRim = (0.2126 * _rgb[0] + 0.7152 * _rgb[1] + 0.0722 * _rgb[2]) / 255 < 0.2 ? 0.34 : 0.18;
    var top = g.topY, bot = g.botY;

    // 1) الجسم
    s += '<path d="' + body + '" fill="url(#up' + u + ')"/>' + clipOpen;

    // 2) فتحة الرقبة
    var cA = [], cB = [];
    for (i = 0; i <= 10; i++) {
      f = cfg.collar[0] + (cfg.collar[1] - cfg.collar[0]) * i / 10;
      cA.push([BOX.x0 + f * BOX.w, top(f) + H * 0.005]);
      cB.push([BOX.x0 + f * BOX.w, top(f) + H * (0.075 - 0.028 * f)]);
    }
    s += '<path d="' + cr(cA.concat(cB.reverse()), true) + '" fill="' + dark(p.base, 0.62) + '" opacity=".75"/>';

    // 3) كعب بلون الأكسنت
    var hEnd = Math.min(cfg.heelEnd * 0.62, 0.1), hp = [];
    for (i = 0; i <= 8; i++) {
      f = 0.025 + (hEnd - 0.025) * i / 8;
      hp.push([BOX.x0 + f * BOX.w, top(f) + H * 0.012]);
    }
    for (i = 8; i >= 0; i--) {
      f = 0.025 + (hEnd - 0.025) * i / 8;
      hp.push([BOX.x0 + f * BOX.w, bot(f) - H * cfg.sole * (1 - 0.25 * f)]);
    }
    s += '<path d="' + cr(hp, true) + '" fill="' + p.accent + '" opacity=".95"/>';

    // 4) بانل جانبي
    var mp = [];
    for (i = 0; i <= 12; i++) {
      f = 0.18 + 0.44 * i / 12;
      mp.push([BOX.x0 + f * BOX.w, top(f) + H * 0.34]);
    }
    for (i = 12; i >= 0; i--) {
      f = 0.18 + 0.44 * i / 12;
      mp.push([BOX.x0 + f * BOX.w, bot(f) - H * cfg.sole * 0.95]);
    }
    s += '<path d="' + cr(mp, true) + '" fill="' + dark(p.panel, 0.02) + '" opacity=".45"/>';

    // 5) كاب المقدمة
    var tp = [];
    for (i = 0; i <= 8; i++) {
      f = cfg.toeStart + (0.995 - cfg.toeStart) * i / 8;
      tp.push([BOX.x0 + f * BOX.w, top(f) + H * 0.012]);
    }
    for (i = 8; i >= 0; i--) {
      f = cfg.toeStart + (0.995 - cfg.toeStart) * i / 8;
      tp.push([BOX.x0 + f * BOX.w, bot(f) - H * cfg.soleToe * (1 - 0.3 * i / 8)]);
    }
    s += '<path d="' + cr(tp, true) + '" fill="' + dark(p.panel, 0.12) + '" opacity=".85"/>';

    // 6) لوحة الشرايط
    var lp = cfg.lace, lA = [], lB = [];
    for (i = 0; i <= 10; i++) {
      f = lp[0] + (lp[1] - lp[0]) * i / 10;
      lA.push([BOX.x0 + f * BOX.w, top(f) + H * 0.008]);
      lB.push([BOX.x0 + f * BOX.w, top(f) + H * cfg.laceDrop * (1.0 - 0.15 * i / 10)]);
    }
    s += '<path d="' + cr(lA.concat(lB.reverse()), true) + '" fill="' + light(p.panel, 0.1) + '" opacity=".9"/>';

    // 7) عُرى وشرايط
    var eyes = '', laces = '';
    for (i = 0; i < 5; i++) {
      f = lp[0] + (lp[1] - lp[0]) * (i / 4);
      var x = BOX.x0 + f * BOX.w, y = top(f) + H * cfg.laceDrop * 0.5;
      eyes += '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="2.2"/>';
      laces += '<path d="M' + n1(x - 6) + ',' + n1(y - 4) + ' L' + n1(x + 3) + ',' + n1(y + 3) + '"/>';
    }
    s += '<g stroke="' + p.lace + '" stroke-width="2.5" stroke-linecap="round" opacity=".9">' + laces + '</g>';
    s += '<g fill="' + dark(p.panel, 0.6) + '">' + eyes + '</g>';

    // 8) النعل
    var sA = [], sB = [], rawBot = [], rawTop = [];
    for (i = 0; i <= 24; i++) {
      f = i / 24;
      rawBot.push(bot(f));
      rawTop.push(bot(f) - H * (cfg.sole - (cfg.sole - cfg.soleToe) * f));
    }
    rawBot = sm(rawBot, 3); rawTop = sm(rawTop, 3);
    for (i = 0; i <= 24; i++) {
      f = i / 24;
      sA.push([BOX.x0 + f * BOX.w, rawTop[i]]);
      sB.unshift([BOX.x0 + f * BOX.w, rawBot[i]]);
    }
    s += '<path d="' + cr(sA.concat(sB), true) + '" fill="url(#sole' + u + ')"/>';
    s += '<path d="' + cr(sA, false) + '" stroke="' + light(p.sole, 0.55) + '" stroke-width="1.8" fill="none" opacity=".5"/>';

    var stA = [], stB = [];
    for (i = 0; i <= 24; i++) {
      f = i / 24;
      var th = H * (cfg.sole - (cfg.sole - cfg.soleToe) * f);
      stA.push([BOX.x0 + f * BOX.w, rawBot[i] - th * 0.42]);
      stB.unshift([BOX.x0 + f * BOX.w, rawBot[i] - th * 0.2]);
    }
    s += '<path d="' + cr(stA.concat(stB), true) + '" fill="' + p.accent + '" opacity=".72"/>';

    var oA = [], oB = [];
    for (i = 0; i <= 24; i++) {
      f = i / 24;
      oA.push([BOX.x0 + f * BOX.w, rawBot[i] - H * 0.028]);
      oB.unshift([BOX.x0 + f * BOX.w, rawBot[i]]);
    }
    s += '<path d="' + cr(oA.concat(oB), true) + '" fill="' + dark(p.sole, 0.5) + '" opacity=".9"/>';

    // 9) خياطة
    var st = [];
    for (i = 0; i <= 14; i++) {
      f = 0.17 + 0.55 * i / 14;
      st.push([BOX.x0 + f * BOX.w, top(f) + H * 0.17]);
    }
    s += '<path d="' + cr(st, false) + '" stroke="' + light(p.panel, 0.35) + '" stroke-width="1.1" stroke-dasharray="3 5" fill="none" opacity=".32"/>';

    // 10) ضوء
    var rim = [];
    for (i = 0; i <= 24; i++) {
      f = 0.06 + 0.88 * i / 24;
      rim.push([BOX.x0 + f * BOX.w, top(f) + 1.2]);
    }
    s += clipClose + '<path d="' + cr(rim, false) + '" stroke="#fff" stroke-width="1.7" fill="none" opacity="' + kRim + '"/>';
    s += '<ellipse cx="' + n1(BOX.x0 + BOX.w * 0.5) + '" cy="' + n1(g.top + H * 0.46) + '" rx="' + n1(BOX.w * 0.3) + '" ry="' + n1(H * 0.22) + '" fill="url(#hi' + u + ')"/>';

    return s;
  }

  function shoe(model, p, extraClass) {
    var u = 'x' + (++seq);
    var lum = (0.2126 * hex2rgb(p.base)[0] + 0.7152 * hex2rgb(p.base)[1] + 0.0722 * hex2rgb(p.base)[2]) / 255;
    var kTop = lum < 0.2 ? 0.64 : 0.26, kBot = lum < 0.2 ? 0.04 : 0.34, kMid = lum < 0.2 ? 0.34 : 0.07;
    return '<svg class="shoe-svg ' + (extraClass || '') + '" viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="cl' + u + '"><path d="' + cr(project(model).pts, true) + '"/></clipPath>' +
      '<linearGradient id="up' + u + '" x1="0.05" y1="0" x2="0.3" y2="1">' +
      '<stop offset="0" stop-color="' + light(p.base, kTop) + '"/><stop offset=".42" stop-color="' + light(p.base, kTop * 0.28) + '"/><stop offset="1" stop-color="' + dark(p.base, kBot) + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="sole' + u + '" x1="0" y1="0" x2="0.1" y2="1">' +
      '<stop offset="0" stop-color="' + light(p.sole, 0.4) + '"/><stop offset=".4" stop-color="' + p.sole + '"/><stop offset="1" stop-color="' + dark(p.sole, 0.35) + '"/>' +
      '</linearGradient>' +
      '<radialGradient id="hi' + u + '" cx="0.5" cy="0.5" r="0.5">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".26"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>' +
      '</radialGradient>' +
      '</defs>' + draw(model, p, u) + '</svg>';
  }

  global.RAFart = { shoe: shoe, light: light, dark: dark, mix: mix };
})(window);
