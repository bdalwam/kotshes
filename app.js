/* رَفّ — منطق الموقع: المعرض، صفحة المنتج، والسلة */
(function () {
  'use strict';

  var P = window.PRODUCTS || [];
  var SHOP = window.SHOP || { whatsapp: '201203974941', sizes: [], currency: 'ج.م' };
  var CART_KEY = 'raf.cart.v1';
  var SHIPPING = 50;

  // ---------- أدوات ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function money(n) { return Number(n).toLocaleString('en-US'); }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function shoeHTML(p, cls) {
    if (p.photo) return '<img class="shoe-photo' + (cls ? ' ' + cls : '') + '" src="' + p.photo +
      '" alt="' + p.name + '" draggable="false" loading="lazy">';
    return window.RAFart.shoe(p.model, p.palette, cls);
  }
  function waLink(text) {
    return 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(text);
  }

  // ---------- السلة ----------
  function readCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (l) { return byId(l.id); }) : [];
    } catch (e) { return []; }
  }
  function writeCart(lines) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(lines)); } catch (e) {}
    paintCount();
    if (drawer) renderCart();
  }
  function cartCount() {
    return readCart().reduce(function (n, l) { return n + (l.qty || 1); }, 0);
  }
  function cartSubtotal() {
    return readCart().reduce(function (s, l) {
      var p = byId(l.id);
      return s + (p ? p.price * (l.qty || 1) : 0);
    }, 0);
  }
  function addToCart(id, size) {
    var lines = readCart();
    var found = null;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].id === id && lines[i].size === size) found = lines[i];
    }
    if (found) found.qty = (found.qty || 1) + 1;
    else lines.push({ id: id, size: size, qty: 1 });
    writeCart(lines);
  }
  function setQty(id, size, delta) {
    var lines = readCart();
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].id === id && lines[i].size === size) {
        lines[i].qty = (lines[i].qty || 1) + delta;
        if (lines[i].qty < 1) lines.splice(i, 1);
        break;
      }
    }
    writeCart(lines);
  }
  function removeLine(id, size) {
    writeCart(readCart().filter(function (l) { return !(l.id === id && l.size === size); }));
  }

  // ---------- عدّاد الهيدر ----------
  function paintCount() {
    var n = cartCount();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; });
    $$('.cart-btn').forEach(function (el) { el.classList.toggle('has', n > 0); });
  }

  // ---------- درج السلة ----------
  var drawer = null, overlay = null;

  function buildDrawer() {
    overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.addEventListener('click', closeCart);

    drawer = document.createElement('aside');
    drawer.className = 'drawer';
    drawer.setAttribute('aria-label', 'السلة');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML =
      '<div class="drawer-head">' +
        '<h2>السلة</h2>' +
        '<button class="drawer-close" data-cart-close aria-label="اقفل السلة">' +
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="drawer-body" data-cart-body></div>' +
      '<div class="drawer-foot">' +
        '<div class="row"><span>المجموع</span><b data-subtotal>0 ج.م</b></div>' +
        '<div class="row"><span>الشحن</span><span data-ship>50 ج.م</span></div>' +
        '<div class="row row-total"><span>الإجمالي</span><b data-total>0 ج.م</b></div>' +
        '<a class="btn-wa" data-checkout href="#" target="_blank" rel="noopener">أكمل الطلب على واتساب</a>' +
        '<div class="drawer-note">الدفع عند الاستلام — الشحن لكل المحافظات</div>' +
      '</div>';

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    drawer.addEventListener('click', function (e) {
      var t = e.target.closest('[data-qty]');
      if (t) { setQty(t.dataset.id, t.dataset.size, Number(t.dataset.qty)); return; }
      var x = e.target.closest('[data-remove]');
      if (x) { removeLine(x.dataset.id, x.dataset.size); return; }
      if (e.target.closest('[data-cart-close]')) closeCart();
    });

    $$('[data-cart-open]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); openCart(); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('on')) closeCart();
    });
  }

  function renderCart() {
    if (!drawer) return;
    var body = $('[data-cart-body]', drawer);
    var lines = readCart();
    if (!lines.length) {
      body.innerHTML = '<div class="empty">السلة فاضية.<br>اختار موديل ومقاسك.</div>';
    } else {
      body.innerHTML = lines.map(function (l) {
        var p = byId(l.id);
        return '<div class="ci">' +
          '<div class="ci-thumb">' + shoeHTML(p) + '</div>' +
          '<div>' +
            '<div class="ci-name">' + p.name + '</div>' +
            '<div class="ci-meta">EUR ' + l.size + ' · ' + p.color + '</div>' +
          '</div>' +
          '<div class="ci-right">' +
            '<div class="ci-price">' + money(p.price * l.qty) + ' ج.م</div>' +
            '<div class="qty">' +
              '<button data-qty="-1" data-id="' + p.id + '" data-size="' + l.size + '" aria-label="قلل">−</button>' +
              '<span>' + l.qty + '</span>' +
              '<button data-qty="1" data-id="' + p.id + '" data-size="' + l.size + '" aria-label="زود">+</button>' +
            '</div>' +
            '<button class="ci-x" data-remove data-id="' + p.id + '" data-size="' + l.size + '">شيل</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    var sub = cartSubtotal();
    var has = lines.length > 0;
    $('[data-subtotal]', drawer).textContent = money(sub) + ' ج.م';
    $('[data-ship]', drawer).textContent = has ? SHIPPING + ' ج.م' : '—';
    $('[data-total]', drawer).textContent = money(has ? sub + SHIPPING : 0) + ' ج.م';
    var co = $('[data-checkout]', drawer);
    co.setAttribute('aria-disabled', has ? 'false' : 'true');
    co.href = has ? waLink(orderText(lines, sub)) : '#';
  }

  function orderText(lines, sub) {
    var t = 'طلب من رَفّ:\n';
    lines.forEach(function (l) {
      var p = byId(l.id);
      t += '— ' + p.name + ' · مقاس ' + l.size + ' × ' + l.qty + ' — ' + money(p.price * l.qty) + ' ج.م\n';
    });
    t += '\nالمجموع: ' + money(sub) + ' ج.م\nالشحن: ' + SHIPPING + ' ج.م\nالإجمالي: ' + money(sub + SHIPPING) + ' ج.م';
    return t;
  }

  function openCart() {
    renderCart();
    drawer.classList.add('on');
    overlay.classList.add('on');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    drawer.classList.remove('on');
    overlay.classList.remove('on');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // ---------- روابط واتساب ----------
  function wireWa() {
    $$('[data-wa]').forEach(function (a) {
      a.href = waLink(a.dataset.wa === 'general'
        ? 'مرحبا، عايز أستفسر عن الموديلات المتاحة في رَفّ.'
        : 'مرحبا');
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // ---------- الرئيسية ----------
  function renderGrid() {
    var grid = $('#grid');
    if (!grid) return;
    grid.innerHTML = P.map(function (p) {
      return '<a class="tile" href="product.html?id=' + p.id + '" data-id="' + p.id + '">' +
        '<div class="tile-stage">' +
          '<div class="shelf"></div>' +
          '<div class="tile-shoe">' + shoeHTML(p) + '</div>' +
        '</div>' +
        '<div class="tile-meta"><span class="t-name">' + p.name + '</span>' +
        '<span class="t-price">' + money(p.price) + ' ج.م</span></div>' +
      '</a>';
    }).join('');
  }

  // ---------- صفحة المنتج ----------
  function initProduct() {
    var stage = $('[data-stage]');
    if (!stage) return;

    var qs = new URLSearchParams(location.search);
    var startId = qs.get('id');
    var i = Math.max(0, P.findIndex(function (p) { return p.id === startId; }));
    var size = null;

    var elShoe = $('[data-shoe]'), elReflect = $('[data-reflect]');
    var elPeekPrev = $('[data-peek-prev]'), elPeekNext = $('[data-peek-next]');

    function setText(sel, val) { var el = $(sel); if (el) el.textContent = val; }

    function paint(idx) {
      var p = P[idx];
      document.title = 'رَفّ — ' + p.name;
      setText('[data-code]', p.code);
      setText('[data-name]', p.name);
      setText('[data-desc]', p.desc);
      setText('[data-price]', money(p.price));
      setText('[data-index]', String(idx + 1).padStart(2, '0') + ' / ' + String(P.length).padStart(2, '0'));

      $('[data-specs]').innerHTML = p.specs.map(function (s) {
        return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>';
      }).join('');

      var svg = shoeHTML(p);
      elShoe.innerHTML = svg;
      elReflect.innerHTML = svg;

      elPeekPrev.innerHTML = shoeHTML(P[(idx - 1 + P.length) % P.length]);
      elPeekNext.innerHTML = shoeHTML(P[(idx + 1) % P.length]);

      // المقاسات
      size = null;
      $('[data-sizes]').innerHTML = SHOP.sizes.map(function (s) {
        return '<button class="size" data-size="' + s + '" aria-pressed="false">' + s + '</button>';
      }).join('');
      setHint('شحن 50 ج.م — الدفع عند الاستلام', false);

      var addBtn = $('[data-add]');
      addBtn.classList.remove('done');
      $('span', addBtn).textContent = 'ضيف للسلة';
    }

    function setHint(msg, warn) {
      var h = $('[data-hint]');
      h.textContent = msg;
      h.classList.toggle('warn', !!warn);
    }

    function go(delta) {
      i = (i + delta + P.length) % P.length;
      elShoe.classList.add('swap');
      elReflect.style.opacity = '0';
      setTimeout(function () {
        paint(i);
        elShoe.classList.remove('swap');
        elReflect.style.opacity = '';
        try { history.replaceState(null, '', 'product.html?id=' + P[i].id); } catch (e) {}
      }, 170);
    }

    // أحداث
    $('[data-sizes]').addEventListener('click', function (e) {
      var b = e.target.closest('.size');
      if (!b) return;
      size = b.dataset.size;
      $$('.size', $('[data-sizes]')).forEach(function (el) {
        el.setAttribute('aria-pressed', el === b ? 'true' : 'false');
      });
      setHint('شحن 50 ج.م — الدفع عند الاستلام', false);
    });

    $('[data-add]').addEventListener('click', function () {
      var btn = $('[data-add]');
      if (!size) {
        setHint('اختار المقاس الأول', true);
        $('[data-sizes]').animate(
          [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }],
          { duration: 260, iterations: 1 }
        );
        return;
      }
      addToCart(P[i].id, size);
      btn.classList.add('done');
      $('span', btn).textContent = 'تم — في السلة';
      setTimeout(function () { openCart(); }, 420);
      setTimeout(function () {
        btn.classList.remove('done');
        $('span', btn).textContent = 'ضيف للسلة';
      }, 2400);
    });

    $('[data-prev]').addEventListener('click', function () { go(-1); });
    $('[data-next]').addEventListener('click', function () { go(1); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(1);
      if (e.key === 'ArrowRight') go(-1);
    });

    // سحب
    var tx = 0, ty = 0;
    stage.addEventListener('touchstart', function (e) {
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - tx;
      var dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
    }, { passive: true });

    paint(i);
  }

  // ---------- تشغيل ----------
  document.addEventListener('DOMContentLoaded', function () {
    buildDrawer();
    wireWa();
    paintCount();
    renderCart();
    renderGrid();
    initProduct();
  });
})();
