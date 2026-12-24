/* AARAMBH — Winter Sale effect (10% off, code FIRSTDROP10)
   Drop-in: add <script src="winter.js" defer></script> before </body> on any page.
   Self-contained: injects its own CSS, banner and snowfall. No other files needed. */
(function () {
  'use strict';
  if (window.__aarambhWinter) return;
  window.__aarambhWinter = true;

  var CODE = 'FIRSTDROP10';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ───────── CSS ───────── */
  var css = '\
  .wn-bar{position:relative;z-index:1000;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;\
    padding:9px 44px 9px 16px;text-align:center;font:600 13px/1.4 "DM Sans",sans-serif;letter-spacing:.04em;color:#eaf6ff;\
    background:linear-gradient(90deg,#0b1f38,#16406b 50%,#0b1f38);border-bottom:1px solid rgba(180,225,255,.35);overflow:hidden}\
  .wn-bar:before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.18) 50%,transparent 65%);\
    transform:translateX(-100%);animation:wnShine 5s ease-in-out infinite}\
  @keyframes wnShine{60%,100%{transform:translateX(100%)}}\
  .wn-bar b{color:#fff;font-weight:700}\
  .wn-flake{display:inline-block;animation:wnSpin 8s linear infinite}\
  @keyframes wnSpin{to{transform:rotate(360deg)}}\
  .wn-code{position:relative;cursor:pointer;font:700 12.5px/1 "DM Sans",sans-serif;letter-spacing:.14em;color:#0b1f38;\
    background:#eaf6ff;border:1px dashed #0b1f38;border-radius:3px;padding:6px 10px;box-shadow:0 0 14px rgba(160,215,255,.55)}\
  .wn-code:hover{background:#fff}\
  .wn-close{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;\
    color:#cfe8ff;font-size:18px;line-height:1;opacity:.75}\
  .wn-close:hover{opacity:1;background:rgba(255,255,255,.12)}\
  #wn-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999}\
  .wn-frost{position:fixed;inset:0;pointer-events:none;z-index:998;\
    background:radial-gradient(ellipse at 50% 0%,rgba(170,215,255,.16),transparent 55%),\
    radial-gradient(ellipse at 0% 100%,rgba(170,215,255,.10),transparent 45%),\
    radial-gradient(ellipse at 100% 100%,rgba(170,215,255,.10),transparent 45%);\
    box-shadow:inset 0 0 90px rgba(160,210,255,.12)}\
  .wn-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,20px);opacity:0;z-index:1001;pointer-events:none;\
    background:#eaf6ff;color:#0b1f38;font:600 13px "DM Sans",sans-serif;padding:10px 18px;border-radius:4px;\
    box-shadow:0 8px 30px rgba(0,0,0,.45);transition:.3s}\
  .wn-toast.show{opacity:1;transform:translate(-50%,0)}\
  .site-nav{border-bottom-color:rgba(170,215,255,.28)!important}\
  @media(max-width:600px){.wn-bar{font-size:12px;gap:8px}}\
  @media(prefers-reduced-motion:reduce){.wn-bar:before,.wn-flake{animation:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ───────── Banner ───────── */
  var dismissed = false;
  try { dismissed = sessionStorage.getItem('wn_bar_closed') === '1'; } catch (e) {}

  var toast = document.createElement('div');
  toast.className = 'wn-toast';
  toast.textContent = 'Code ' + CODE + ' copied ❄';
  document.body.appendChild(toast);

  function copyCode() {
    function done() {
      toast.classList.add('show');
      setTimeout(function () { toast.classList.remove('show'); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CODE).then(done, fallback);
    } else fallback();
    function fallback() {
      var t = document.createElement('textarea');
      t.value = CODE; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) {}
      t.remove(); done();
    }
  }

  if (!dismissed) {
    var bar = document.createElement('div');
    bar.className = 'wn-bar';
    bar.innerHTML =
      '<span class="wn-flake">❄</span>' +
      '<span><b>WINTER SALE</b> · FLAT 10% OFF on all products</span>' +
      '<span>Use code</span>' +
      '<button type="button" class="wn-code" title="Tap to copy">' + CODE + '</button>' +
      '<span class="wn-flake">❄</span>' +
      '<button type="button" class="wn-close" aria-label="Close">×</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    /* Keep a fixed menu just below the banner instead of hidden behind it */
    var nav = document.querySelector('nav');
    if (nav && getComputedStyle(nav).position === 'fixed') {
      var base = parseFloat(getComputedStyle(nav).top) || 0;
      var place = function () {
        nav.style.top = bar.isConnected ? Math.max(base, bar.getBoundingClientRect().bottom) + 'px' : '';
      };
      place();
      addEventListener('scroll', place, { passive: true });
      addEventListener('resize', place);
      bar.addEventListener('click', function () { setTimeout(place, 0); });
    }
    bar.querySelector('.wn-code').addEventListener('click', copyCode);
    bar.querySelector('.wn-close').addEventListener('click', function () {
      bar.remove();
      try { sessionStorage.setItem('wn_bar_closed', '1'); } catch (e) {}
    });
  }

  /* ───────── Light snowfall, first 6 seconds only ───────── */
  if (reduce) return;
  var cv = document.createElement('canvas');
  cv.id = 'wn-snow';
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d');
  var W, H, dpr, flakes = [], raf, t = 0;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(W / (W < 700 ? 40 : 45));
    while (flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function make(anywhere) {
    var r = Math.random() * 2.6 + 0.8;
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -10,
      r: r,
      vy: (r * 0.28 + 0.35) * (reduce ? 0.5 : 1),
      sway: Math.random() * 1.2 + 0.3,
      ph: Math.random() * 6.28,
      a: Math.random() * 0.5 + 0.4
    };
  }
  function draw() {
    t += 0.01;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy;
      f.x += Math.sin(t * f.sway + f.ph) * 0.45;
      if (f.y > H + 10) flakes[i] = f = make(false);
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(235,246,255,' + f.a + ')';
      ctx.shadowColor = 'rgba(190,225,255,.9)';
      ctx.shadowBlur = f.r * 2.5;
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  }
  size();
  draw();
  addEventListener('resize', size);
  setTimeout(function () { cancelAnimationFrame(raf); cv.remove(); }, 6000);
  document.addEventListener('visibilitychange', function () {
    cancelAnimationFrame(raf);
    if (!document.hidden && cv.isConnected) draw();
  });
})();
