/* AARAMBH — single source of truth for prices (in rupees).
   Change a number below and every page that loads this file follows.
   Add this line before </head> on each page:  <script src="prices.js"></script>

   KEEP IN SYNC WITH server.js (PRODUCTS). The server charges its own prices,
   so any number here that differs from server.js will show customers the wrong price.

   Lookup order for any product:
   1. designColors  ('Design|Colour')   most specific
   2. designs       (design / product name)
   3. colors        (colour name)
   4. base          (fallback for the whole group)
*/
(function () {
  'use strict';

  /* ================= EDIT PRICES HERE ================= */
  var PRICE_TABLE = {
    polo: {
      base: 449,
      colors: { /* 'Black': 449, 'Maroon': 449 */ }
    },
    oversized: {
      base: 449,
      colors: {
        'Royal Blue': 449,
        'Aqua/Sky Blue': 449,
        'Beige': 449,
        'White': 449,
        'Black': 449,
        'Army Green': 449,
        'Lavender': 449,
        'Red': 449,
        'Pink': 449
      }
    },
    shirt: {
      base: 749,
      colors: {
        'Red': 749,
        'Blue': 749,
        'Pink': 749
      }
    },
    /* Raglan tees are priced by design. Short name, full name and the
       original file spelling are all listed so every page finds the price.
       These are sold on fullsleeves.html (and raglan.html). */
    raglan: {
      base: 699,
      designs: {
        'Cross Dragon Raglan': 689,
        'Cross Dragon': 689,
        'Cross Dragon White Raglan': 699,
        'Cross Dragon White': 699,
        'Gods Plan Raglan': 699,
        'Gods Plan': 699,
        'Chaos Raglan': 699,
        'Chaos': 699,
        'Adrenaline Raglan': 649,
        'Adernaline Raglan': 649,
        'Adrenaline': 649,
        'Endless': 799
      }
    },
    /* Waffle knit full sleeves (fullsleeves.html, type "Waffle Knit Tee").
       Priced by design, the same price for every colour of that design.
       NOTE: these are the prices currently shown on fullsleeves.html. */
    dualtone: {
      base: 799,
      designs: { 'Riding It High': 799, 'Koi': 699 }
    },
    waffle: {
      base: 749,
      designs: {
        'Mentality': 749,
        'Dragonfly': 799,
        'Botanical Waffle': 749,
        'Botanical': 749
      },
      designColors: { /* 'Mentality|White': 769 */ }
    },
    hoodie: {
      base: 799,
      /* Printed hoodies are priced by design (the same price for every colour of that design).
         Both the short design name and the full product name are listed, because the hoodie
         page card shows the short name and the product page uses the full name.
         EVERY printed hoodie design must be listed here, otherwise it falls back to its colour price. */
      designs: {
        'Born to Fly': 999,
        'Born to Fly Hoodie': 999,
        'Dr Doom': 999,
        'Dr Doom Hoodie': 999,
        'Lost in Space': 999,
        'Lost in Space Hoodie': 999,
        'Unleash Greatness': 999,
        'Unleash Greatness Hoodie': 999
      },
      /* Plain hoodies are priced by colour */
      colors: {
        'Navy': 799,
        'White': 799,
        'Black': 799,
        'Off White': 799,
        'Gray': 799,
        'Grey': 799,
        'Maroon': 799,
        'Red': 799
      }
    },
    crop: {
      base: 469,
      designs: {
        'Self Love': 469,
        'Bloom and Shine': 469,
        'Glorious Butterfly': 469,
        'Stay Cool': 469,
        'Vintage': 469
      },
      designColors: { /* 'Vintage|Red': 469 */ }
    },
    printed: {
      base: 599,
      designs: {
        'Unseen': 599,
        'Veiled Bloom': 609,
        'Luffy': 599,
        'Justice': 609,
        'Porsche': 619,
        'Grace': 649,
        'Anime': 629,
        'Naruto': 619,
        'One Piece': 629,
        'Tanjiro': 609,
        'Deadpool': 649,
        'Striker 7': 499,
        'Cristiano Ronaldo': 499,
        'Calm Acid Wash': 709,
        'Conquer Acid Wash': 699,
        'Spider Acid Wash': 719,
        'Explore Space Acid Wash': 729,
        'Confidence': 599,
        'Dr Doom': 649,
        /* Regular fit printed tees */
        'Snake Skull': 349,
        'Insane': 349,
        'Fatality': 369,
        'Fly High': 399,
        'It\'s Part of the Process': 399,
        'Seedhe Maut': 399,
        'Make It Real': 429,
        'Snake': 429,
        'Lost Garden': 429,
        'Japan Art': 449,
        'Valley': 499,
        'Cathedral': 499,
        'Let-me-distract-you': 399,
        'Owl-glass-art': 449
      },
      designColors: { /* 'Unseen|Black': 579, 'Grace|White': 619 */ }
    }
  };
  /* ==================================================== */

  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }

  function nmap(obj, pair) {
    var out = {}, k;
    for (k in (obj || {})) {
      out[pair ? k.split('|').map(norm).join('|') : norm(k)] = obj[k];
    }
    return out;
  }

  var CACHE = {};
  function maps(g) {
    if (CACHE[g]) return CACHE[g];
    var r = PRICE_TABLE[g] || {};
    CACHE[g] = { dc: nmap(r.designColors, true), d: nmap(r.designs, false), c: nmap(r.colors, false), base: r.base };
    return CACHE[g];
  }

  /* "Printed Hoodie" contains the word hoodie, so printed hoodies land in the hoodie group.
     "Printed Raglan Tee" contains the word printed, so raglan is checked BEFORE printed.
     "Waffle Knit Tee" is checked right after raglan so it never falls through to another group. */
  function groupOf(type) {
    var t = String(type || '').toLowerCase();
    if (t.indexOf('raglan') > -1) return 'raglan';
    if (t.indexOf('waffle') > -1) return 'waffle';
    if (t.indexOf('dual tone') > -1) return 'dualtone';
    if (t.indexOf('crop') > -1) return 'crop';
    if (t.indexOf('polo') > -1) return 'polo';
    if (t.indexOf('hoodie') > -1) return 'hoodie';
    if (t.indexOf('printed') > -1) return 'printed';
    if (t.indexOf('oversized') > -1) return 'oversized';
    if (t.indexOf('shirt') > -1) return 'shirt';
    return null;
  }

  function get(type, product, color) {
    var g = groupOf(type);
    if (!g || !PRICE_TABLE[g]) return null;
    var m = maps(g), p = norm(product), c = norm(color), v;
    if ((v = m.dc[p + '|' + c]) != null) return v;
    if ((v = m.d[p]) != null) return v;
    if ((v = m.c[c]) != null) return v;
    return m.base != null ? m.base : null;
  }

  /* Short names used by the homepage (data-price="unseen" and formatPrice('polo')) */
  var PRICES = {
    unseen: get('Printed T-Shirt', 'Unseen', 'White'),
    veiled: get('Printed T-Shirt', 'Veiled Bloom', 'Royal Blue'),
    spider: get('Printed Oversized Tee', 'Spider Acid Wash', 'Default'),
    luffy: get('Printed T-Shirt', 'Luffy', 'Default'),
    polo: get('Polo', 'Polo T-Shirt', 'White'),
    oversized_royal_blue: get('Oversized', 'Royal Blue Oversized Tee', 'Royal Blue'),
    shirt_red_boxy: get('Boxy Shirt', 'Red Boxy Shirt', 'Red'),
    crop_self_love: get('Printed Crop Top', 'Self Love', 'Black'),
    waffle_mentality: get('Waffle Knit Tee', 'Mentality', 'Black'),
    waffle_dragonfly: get('Waffle Knit Tee', 'Dragonfly', 'White'),
    waffle_botanical: get('Waffle Knit Tee', 'Botanical Waffle', 'Terracotta')
  };
  window.PRICES = PRICES;
  window.formatPrice = function (key) { return '\u20B9' + PRICES[key]; };
  window.AARAMBH_PRICES = { get: get, table: PRICE_TABLE };

  /* ---- product.html / order.html: correct the price in the URL before the page reads it ---- */
  var nativeReplace = history.replaceState;
  try {
    var q = new URLSearchParams(location.search);
    if (q.has('product') && q.has('type')) {
      var v0 = get(q.get('type'), q.get('product'), q.get('color'));
      if (v0 != null && String(v0) !== q.get('price')) {
        q.set('price', String(v0));
        nativeReplace.call(history, null, '', '?' + q.toString() + location.hash);
      }
    }
  } catch (e) {}

  /* ---- product.html: when the colour swatch changes, keep the price in sync ---- */
  function onPrice(v) {
    try { if (typeof productData !== 'undefined') productData.price = v; } catch (e) {}
    ['productPrice', 'mobileProductPrice'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = '\u20B9' + v;
    });
  }
  history.replaceState = function (state, title, url) {
    var out = url;
    try {
      if (typeof url === 'string' && url.charAt(0) === '?') {
        var p = new URLSearchParams(url);
        if (p.has('product') && p.has('type')) {
          var v = get(p.get('type'), p.get('product'), p.get('color'));
          if (v != null) { p.set('price', String(v)); out = '?' + p.toString(); onPrice(v); }
        }
      }
    } catch (e) {}
    return nativeReplace.call(history, state, title, out);
  };

  /* ---- listing pages and homepage ---- */
  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  onReady(function () {
    /* homepage: <span data-price="unseen"> */
    document.querySelectorAll('[data-price]').forEach(function (el) {
      var key = el.getAttribute('data-price');
      if (PRICES[key] != null) el.textContent = '\u20B9' + PRICES[key];
    });

    var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '').toLowerCase();
    /* fullsleeves.html builds its own cards from its PRODUCTS list, so it is not listed here. */
    var TYPES = { polo: 'Polo', oversized: 'Oversized', shirt: 'Boxy Shirt', hoodie: 'Hoodie', croptop: 'Printed Crop Top', printed: 'Printed T-Shirt' };
    var type = TYPES[page];
    if (!type) return;

    function info(card) {
      var nameEl = card.querySelector('.product-name, h3');
      var colEl = card.querySelector('.selected-color, .spot-colorname');
      var name = nameEl ? nameEl.textContent.trim() : '';
      var color = colEl ? colEl.textContent.trim() : name.replace(/\s+(Hoodie|Boxy Shirt|Oversized Tee)$/i, '');
      return { name: name, color: color };
    }

    function refresh(card) {
      var priceEl = card.querySelector('.price, .product-price, .spot-price');
      if (!priceEl) return;
      var i = info(card), v = get(type, i.name, i.color);
      if (v == null) return;
      priceEl.textContent = '\u20B9' + v;
      card.dataset.price = v;
    }

    function summary() {
      var vals = [];
      document.querySelectorAll('.product-card, .tee-card').forEach(function (c) {
        var n = Number(c.dataset.price);
        if (n) vals.push(n);
      });
      if (!vals.length) return;
      var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
      var lead = min === max ? '' : 'From ';
      document.querySelectorAll('.meta-chip').forEach(function (ch) {
        if (/\u20B9/.test(ch.textContent)) ch.textContent = lead + '\u20B9' + min;
      });
      var lab = document.querySelector('.products-label');
      if (lab && /\u20B9/.test(lab.textContent)) {
        lab.textContent = lab.textContent.replace(/(From\s)?\u20B9\s?\d+/, lead + '\u20B9' + min);
      }
    }

    document.querySelectorAll('.product-card, .tee-card, .spot-slide').forEach(function (card) {
      refresh(card);
      var el = card.querySelector('.selected-color, .spot-colorname');
      if (el && window.MutationObserver) {
        new MutationObserver(function () { refresh(card); summary(); })
          .observe(el, { childList: true, characterData: true, subtree: true });
      }
    });
    summary();

    /* shirt.html sends the price straight to order.html, so correct it at click time */
    if (typeof window.buyNowSized === 'function') {
      var orig = window.buyNowSized;
      window.buyNowSized = function (btn, name, t, color, price, image) {
        var v = get(t, name, color);
        return orig.call(this, btn, name, t, color, v == null ? price : v, image);
      };
    }
  });
})();
