/* AARAMBH: search bar, cart drawer, per-account cart, Instagram link */
(function () {
  var K = 'arambhCart', O = 'arambhCartOwner', IG = 'https://www.instagram.com/aarambh.official__';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function list(k) { try { var a = JSON.parse(get(k)); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  /* The cart follows the customer's account on every device */
  var API = window.AARAMBH_BACKEND_URL || 'https://aarambh-api-plri.onrender.com', S = 'arambhCartSnap', busy = false;
  function call(method, body) {
    return fetch(API + '/api/cart/items', { method: method, keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + get('arambhToken') }, body: body })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function push() { var now = get(K) || '[]'; return call('PUT', '{"items":' + now + '}').then(function () { set(S, now); }); }
  function sync(pull) {
    var user = null; try { user = JSON.parse(get('arambhUser')); } catch (e) {}
    var token = get('arambhToken'), id = token && user && String(user.email || user.phone || ''), owner = get(O);
    if (owner && owner !== (id || '')) { set(K, null); set(O, null); set(S, null); owner = null; }
    if (!id || busy) return;
    var first = !owner, dirty = owner && get(S) !== (get(K) || '[]');
    if (!first && !dirty && !pull) return;
    busy = true;
    var job = dirty ? push() : call('GET').then(function (d) {
      var cart = d.items || [];
      if (first) list(K).forEach(function (g) { if (!cart.some(function (c) { return c.id === g.id; })) cart.push(g); });
      set(S, JSON.stringify(d.items || [])); set(K, JSON.stringify(cart)); set(O, id);
      if (window.axRender) window.axRender();
      if (first) return push();
    });
    job.catch(function () {}).then(function () { busy = false; });
  }
  sync(true);
  setInterval(function () { sync(); if (window.axRender) window.axRender(); }, 2000);

  var css = document.createElement('style');
  css.textContent = '.ax{font-family:"DM Sans",sans-serif;box-sizing:border-box;color:#F5F1E8}'
    + '.ax-bar{position:fixed;left:50%;top:12px;transform:translateX(-50%);width:min(430px,92vw);z-index:10002;display:none}'
    + '.ax-sbtn{position:fixed;right:0;top:calc(45% + 56px);z-index:9001;border:1px solid #ffffff33;border-right:0;border-radius:14px 0 0 14px;padding:12px 14px;background:#080810ee;color:#fff;cursor:pointer}'
    + '.ax-bar input{width:100%;box-sizing:border-box;padding:11px 18px;border-radius:30px;border:1px solid #ffffff33;background:#080810ee;color:#F5F1E8;font-size:16px}'
    + '.ax-res{max-height:55vh;overflow:auto;background:#10101a;border-radius:16px;margin-top:6px}'
    + '.ax-res a,.ax-item{display:flex;gap:10px;align-items:center;padding:9px 12px;color:#F5F1E8;text-decoration:none;font-size:14px;border-bottom:1px solid #ffffff14}'
    + '.ax img{width:46px;height:56px;object-fit:cover;border-radius:6px}'
    + '.ax-btn{position:fixed;right:0;top:45%;z-index:9001;border:0;border-radius:14px 0 0 14px;padding:13px 14px;background:linear-gradient(135deg,#A90E02,#E94E2C);color:#fff;font-weight:700;cursor:pointer}'
    + '.ax-draw{position:fixed;top:0;right:0;bottom:0;width:min(380px,92vw);background:#080810;z-index:10001;overflow:auto;padding:16px;display:none;box-shadow:-10px 0 30px #0009}'
    + '.ax-draw button{background:none;border:1px solid #ffffff44;color:#F5F1E8;border-radius:20px;padding:5px 10px;cursor:pointer}'
    + '.ax-go{display:block;text-align:center;margin-top:14px;padding:13px;border-radius:30px;background:#E94E2C;color:#fff;text-decoration:none;font-weight:700}'
    + '.ax-ig{display:block;text-align:center;padding:18px 0 90px;color:#FFB238;position:relative;z-index:2}';
  document.head.appendChild(css);

  function el(tag, cls, html) { var e = document.createElement(tag); e.className = 'ax ' + cls; e.innerHTML = html || ''; document.body.appendChild(e); return e; }
  var bar = el('div', 'ax-bar', '<input type="search" placeholder="Search tees, polos, hoodies..." aria-label="Search products"><div class="ax-res"></div>');
  var btn = el('button', 'ax-btn'), draw = el('aside', 'ax-draw');
  el('a', 'ax-ig', 'Instagram: @aarambh.official__').href = IG;
  var ig = document.querySelector('.ax-ig'); ig.target = '_blank'; ig.rel = 'noopener';

  /* Search reads the product list inside product.html, so new products appear automatically */
  var input = bar.querySelector('input'), res = bar.querySelector('.ax-res'), items = null;
  function load() {
    if (items) return Promise.resolve(items);
    if (!window.AARAMBH_PRICES && !document.querySelector('script[src="prices.js"]')) { var ps = document.createElement('script'); ps.src = 'prices.js'; document.head.appendChild(ps); }
    return fetch('product.html').then(function (r) { return r.text(); }).then(function (t) {
      items = [];
      t.split('\n').forEach(function (line) {
        line = line.trim().replace(/,$/, '');
        if (line.indexOf('{"product"') === 0) { try { items.push(JSON.parse(line)); } catch (e) {} }
      });
      return items;
    });
  }
  function search() {
    var words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) { res.innerHTML = ''; return; }
    load().then(function (all) {
      var hit = all.filter(function (p) { var s = (p.product + ' ' + p.type + ' ' + p.color).toLowerCase(); return words.every(function (w) { return s.indexOf(w) > -1; }); }).slice(0, 12);
      res.innerHTML = hit.map(function (p) {
        return '<a href="product.html?' + esc(new URLSearchParams(p).toString()) + '"><img src="' + esc(p.image) + '" alt=""><span>' + esc(p.product) + '<br><small>' + esc(p.type) + ' · ₹' + esc((window.AARAMBH_PRICES && window.AARAMBH_PRICES.get(p.type, p.product, p.color)) || p.price) + '</small></span></a>';
      }).join('') || '<a>No products found</a>';
    }).catch(function () { res.innerHTML = '<a>Search could not load. Please try again.</a>'; });
  }
  input.addEventListener('input', search);

  /* Search stays closed until tapped, so it never covers the page */
  var sbtn = el('button', 'ax-sbtn', '🔍');
  sbtn.setAttribute('aria-label', 'Search products');
  function hideSearch() { bar.style.display = 'none'; res.innerHTML = ''; }
  sbtn.onclick = function () {
    if (bar.style.display === 'block') return hideSearch();
    bar.style.display = 'block'; input.focus();
  };
  input.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideSearch(); });
  /* product.html already has its own search and cart */
  if (document.getElementById('siteSearch')) sbtn.style.display = 'none';
  if (document.getElementById('cartLink')) btn.style.display = 'none';

  function render() {
    var cart = list(K), n = 0, sum = 0;
    cart.forEach(function (i) { n += Number(i.qty) || 0; sum += (Number(i.price) || 0) * (Number(i.qty) || 0); });
    btn.textContent = '🛒 ' + n;
    draw.innerHTML = '<button data-x>Close ✕</button><h2>Your Cart</h2>' + (cart.length ? cart.map(function (i, k) {
      return '<div class="ax-item"><img src="' + esc(i.image) + '" alt=""><span style="flex:1">' + esc(i.product) + '<br><small>' + esc(i.color) + ' · ' + esc(i.size) + ' · × ' + esc(i.qty) + ' · ₹' + (Number(i.price) || 0) * (Number(i.qty) || 0) + '</small></span><button data-k="' + k + '">Remove</button></div>';
    }).join('') + '<p>Subtotal: <b>₹' + sum + '</b></p><a class="ax-go" href="order.html?cart=1">Checkout</a>' : '<p>Your cart is empty.</p>');
  }
  window.axRender = function () { if (draw.style.display !== 'block') btn.textContent = '🛒 ' + list(K).reduce(function (n, i) { return n + (Number(i.qty) || 0); }, 0); };
  function open() { sync(true); render(); draw.style.display = 'block'; }
  btn.onclick = open;
  draw.onclick = function (e) {
    if (e.target.hasAttribute('data-x')) draw.style.display = 'none';
    var k = e.target.getAttribute('data-k');
    if (k !== null) { var c = list(K); c.splice(Number(k), 1); set(K, JSON.stringify(c)); render(); }
  };
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-cart]')) { e.preventDefault(); e.stopPropagation(); open(); }
    if (!bar.contains(e.target) && !e.target.closest('.ax-sbtn')) hideSearch();
    setTimeout(function () { sync(); window.axRender(); }, 100);
  }, true);
  window.addEventListener('pageshow', function () { sync(true); render(); });
  window.addEventListener('pagehide', function () { busy = false; sync(); });
  render();
})();
