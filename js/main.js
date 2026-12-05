/* ==========================================================
   AXIOM INFRASTRUCTURE — main.js
   Shared behaviour: icons, header/footer, smooth scroll, intro,
   page transitions, reveal system, accordion, counters, slider,
   tabs, cursor, magnetic buttons.
   ========================================================== */
(function () {
  'use strict';

  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var finePointer = false;
  try { finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch (e) {}
  var page = doc.getAttribute('data-page') || 'home';
  
  if (reduce) doc.classList.add('reduce-motion');

  /* ---------------- Icons (inline, stroke style) ---------------- */
  var ICONS = {
    'arrow-right': 'M5 12h14M13 6l6 6-6 6',
    'arrow-up-right': 'M7 17L17 7M8 7h9v9',
    'arrow-up': 'M12 19V5M6 11l6-6 6 6',
    'arrow-down': 'M12 5v14M6 13l6 6 6-6',
    'chevron-left': 'M15 6l-6 6 6 6',
    'chevron-right': 'M9 6l6 6-6 6',
    'chevron-down': 'M6 9l6 6 6-6',
    'check': 'M5 12.5l4.5 4.5L19 7.5',
    'plus': 'M12 5v14M5 12h14',
    'minus': 'M5 12h14',
    'x': 'M6 6l12 12M18 6L6 18',
    'mail': 'M3 6h18v12H3zM3 7l9 6 9-6',
    'phone': 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    'map-pin': 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
    'clock': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
    'eye': 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    'ruler': 'M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2',
    'flag': 'M5 21V4M5 4h12l-2 4 2 4H5',
    'shield': 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
    'bulb': 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
    'leaf': 'M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19c3-5 6-8 10-10',
    'drop': 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
    'users': 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M17 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5a6.5 6.5 0 0 1 3.5 5.5',
    'award': 'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM8.5 14.5L7 21l5-3 5 3-1.5-6.5',
    'target': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
    'layers': 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5',
    'compass': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
    'building': 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h2M8 12h2M8 16h2',
    'route': 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
    'clipboard': 'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h6',
    'briefcase': 'M3 8h18v12H3zM9 8V5h6v3M3 13h18',
    'scale-alt': 'M12 4v16M7 20h10M5 8h14M5 8l-3 7a3.5 3.5 0 0 0 7 0zM19 8l-3 7a3.5 3.5 0 0 0 7 0z',
    'globe': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    'linkedin': 'M4 9h4v11H4zM6 4.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM10 9h3.5v1.6c.6-1 1.8-1.9 3.6-1.9 3 0 3.9 2 3.9 4.6V20h-4v-6c0-1.2-.3-2.2-1.6-2.2-1.4 0-1.9 1-1.9 2.3V20h-4z',
    'instagram': 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.5 6.5h.01',
    'youtube': 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z',
    'facebook': 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
    'send': 'M21 3L10 14M21 3l-7 18-4-7-7-4z',
    'refresh': 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
    'alert': 'M12 3l10 18H2zM12 10v5M12 18h.01'
  };

  function hydrateIcons(root) {
    $$('[data-icon]', root).forEach(function (el) {
      if (el.firstElementChild && el.firstElementChild.tagName.toLowerCase() === 'svg') return;
      var d = ICONS[el.getAttribute('data-icon')];
      if (!d) return;
      el.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
    });
  }

  /* ---------------- Header & footer components ---------------- */
  var NAV = [
    ['home', 'index.html', 'Home'],
    ['about', 'about.html', 'About'],
    ['services', 'services.html', 'Services'],
    ['projects', 'projects.html', 'Projects'],
    ['contact', 'contact.html', 'Contact']
  ];

  function logoSVG() {
    return '<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 36 L20 4 L36 36"/><path class="m-accent" d="M11 24 H29"/></svg>';
  }

  function buildHeader() {
    var mount = $('#site-header');
    if (!mount) return;
    var links = NAV.map(function (n) {
      return '<a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + n[2] + '</a>';
    }).join('');
    var mlinks = NAV.map(function (n, i) {
      return '<a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '><small>0' + (i + 1) + '</small>' + n[2] + '</a>';
    }).join('');
    mount.innerHTML =
      '<header class="site-header" id="siteHeader"><div class="container nav">' +
      '<a class="logo" href="index.html" aria-label="AXIOM Infrastructure, home">' + logoSVG() +
      '<span class="logo-text"><strong>AXIOM</strong><small>INFRASTRUCTURE</small></span></a>' +
      '<nav class="nav-links" aria-label="Primary">' + links +
      '<a class="btn nav-cta magnetic" href="contact.html"><span>Let’s Talk</span><span class="arrow" data-icon="arrow-up-right"></span></a></nav>' +
      '<button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><span></span></button>' +
      '</div></header>' +
      '<div class="mobile-menu" id="mobileMenu"><nav aria-label="Mobile">' + mlinks + '</nav>' +
      '<div class="mm-foot"><a class="btn" href="contact.html"><span>Let’s Talk</span><span class="arrow" data-icon="arrow-right"></span></a>' +
      '<p>Building Beyond Boundaries.</p><a href="mailto:hello@axiominfrastructure.example">hello@axiominfrastructure.example</a><span>Demo site – fictional company</span></div></div>';
  }

  function buildFooter() {
    var mount = $('#site-footer');
    if (!mount) return;
    var year = new Date().getFullYear();
    mount.innerHTML =
      '<footer class="site-footer"><div class="container"><div class="footer-top">' +
      '<div class="footer-brand"><a class="logo" href="index.html" aria-label="AXIOM Infrastructure, home">' + logoSVG() +
      '<span class="logo-text"><strong>AXIOM</strong><small>INFRASTRUCTURE</small></span></a>' +
      '<p class="tagline">Building Beyond Boundaries.</p>' +
      '<p>AXIOM Infrastructure is a fictional civil engineering company created for a web development assessment. All content is illustrative.</p>' +
      '<div class="socials">' +
      '<a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span data-icon="linkedin"></span></a>' +
      '<a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><span data-icon="instagram"></span></a>' +
      '<a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><span data-icon="youtube"></span></a>' +
      '<a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><span data-icon="facebook"></span></a></div></div>' +
      '<div><h3>Quick Links</h3><ul>' + NAV.map(function (n) { return '<li><a href="' + n[1] + '">' + n[2] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h3>Services</h3><ul>' +
      '<li><a href="services.html#structural">Structural Engineering</a></li>' +
      '<li><a href="services.html#infrastructure">Infrastructure Development</a></li>' +
      '<li><a href="services.html#highways-bridges">Highway &amp; Bridge</a></li>' +
      '<li><a href="services.html#buildings">Building Construction</a></li>' +
      '<li><a href="services.html#project-management">Project Management</a></li>' +
      '<li><a href="services.html#sustainable">Sustainable Engineering</a></li></ul></div>' +
      '<div><h3>Contact</h3><ul class="footer-contact">' +
      '<li><span data-icon="mail"></span><a href="mailto:hello@axiominfrastructure.example">hello@axiominfrastructure.example</a></li>' +
      '<li><span data-icon="briefcase"></span><a href="mailto:projects@axiominfrastructure.example">projects@axiominfrastructure.example</a></li>' +
      '<li><span data-icon="phone"></span><a href="tel:+919876543210">+91 98765 43210</a></li>' +
      '<li><span data-icon="map-pin"></span><span>Coimbatore, Tamil Nadu, India</span></li>' +
      '<li><span data-icon="clock"></span><span>Mon – Fri: 9:00 AM – 6:00 PM</span></li></ul>' +
      '<p style="margin-top:1rem;font-size:.8rem;opacity:.8">All contact details are fictional demonstration information.</p></div>' +
      '</div></div>' +
      '<div class="footer-giant" aria-hidden="true">AXIOM</div>' +
      '<div class="footer-bottom"><div class="container" style="display:flex;flex-wrap:wrap;gap:1rem 2rem;justify-content:space-between;align-items:center;width:100%">' +
      '<span>© ' + year + ' AXIOM Infrastructure. Fictional company – demonstration website.</span>' +
      '<button class="to-top" type="button" data-top><span>Back to top</span><span class="circ" data-icon="arrow-up"></span></button>' +
      '</div></div></footer>';
  }

  buildHeader();
  buildFooter();
  hydrateIcons(document);

  var header = $('#siteHeader');
  var burger = $('.burger');
  var menu = $('#mobileMenu');

  /* ---------------- Image fallback ---------------- */
  var FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2a41"/><stop offset="1" stop-color="#08111f"/></linearGradient>' +
    '<pattern id="p" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity=".07"/></pattern></defs>' +
    '<rect width="1200" height="800" fill="url(#g)"/><rect width="1200" height="800" fill="url(#p)"/>' +
    '<g fill="none" stroke="#e8693a" stroke-width="3" stroke-opacity=".8"><path d="M200 620V380M360 620V300M840 620V300M1000 620V380"/><path d="M200 380Q600 130 1000 380"/><path d="M200 380H1000"/><path d="M120 620H1080"/></g></svg>');

  function applyFallback(img) {
    if (img.dataset.fb) return;
    img.dataset.fb = '1';
    img.removeAttribute('srcset');
    img.src = FALLBACK;
    img.classList.add('img-fallback');
  }
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') applyFallback(e.target);
  }, true);
  $$('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) applyFallback(img);
  });

  /* ---------------- Smooth scrolling (Lenis) ---------------- */
  var lenis = null;
  function initLenis() {
    if (lenis || reduce || typeof window.Lenis === 'undefined') return;
    try {
      lenis = new window.Lenis({
        duration: 1.1,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true
      });
      var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
      if (window.axiom) window.axiom.lenis = lenis;
    } catch (err) { lenis = null; }
  }
  initLenis(); // if the CDN script is late, animations.js calls axiom.initLenis() once it has loaded

  function scrollToTarget(target, offset) {
    var off = typeof offset === 'number' ? offset : -(header ? header.offsetHeight : 70) - 8;
    if (typeof target === 'string') target = $(target);
    if (!target && target !== 0) return;
    if (lenis) { lenis.scrollTo(target, { offset: off, duration: 1.3 }); return; }
    var y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.pageYOffset + off;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }

  function lockScroll(lock) {
    document.body.classList.toggle('no-scroll', lock);
    if (lenis) { lock ? lenis.stop() : lenis.start(); }
  }

  /* ---------------- Header, progress, back-to-top ---------------- */
  var progress = $('.progress');
  var fab = $('.fab-top');
  var lastY = 0, ticking = false;

  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (progress) progress.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';
    if (header) {
      header.classList.toggle('scrolled', y > 40);
      var menuOpen = menu && menu.classList.contains('open');
      header.classList.toggle('hide', !menuOpen && y > 500 && y > lastY + 6);
      if (y < lastY - 6 || y < 500) header.classList.remove('hide');
    }
    if (fab) fab.classList.toggle('show', y > 900);
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  $$('.fab-top, [data-top]').forEach(function (b) {
    b.addEventListener('click', function () { scrollToTarget(0, 0); });
  });

  /* ---------------- Mobile menu ---------------- */
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    lockScroll(open);
    if (open) header.classList.remove('hide');
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024 && menu.classList.contains('open')) setMenu(false); });
  }

  /* ---------------- Anchor links & page transitions ---------------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || /^(mailto:|tel:|javascript:)/i.test(href)) return;

    var url;
    try { url = new URL(a.href, window.location.href); } catch (err) { return; }
    if (url.origin !== window.location.origin && window.location.protocol !== 'file:') return;
    if (window.location.protocol === 'file:' && url.protocol !== 'file:') return;

    var samePage = url.pathname === window.location.pathname;
    if (samePage && url.hash) {
      var t = $(url.hash);
      if (t) { e.preventDefault(); scrollToTarget(t); history.pushState(null, '', url.hash); }
      return;
    }
    if (samePage && !url.hash && url.search === window.location.search) { e.preventDefault(); scrollToTarget(0, 0); return; }
    if (reduce) return;
    e.preventDefault();
    doc.classList.add('leaving');
    window.setTimeout(function () { window.location.href = a.href; }, 480);
  });

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { doc.classList.remove('leaving'); doc.classList.add('page-ready'); }
  });

  var readyDone = false;
  function pageReady() {
    if (readyDone) return;
    readyDone = true;
    doc.classList.add('page-ready', 'loader-done');
    window.setTimeout(function () { doc.classList.add('hero-go'); }, reduce ? 0 : 250);
    if (window.location.hash) {
      var t = $(window.location.hash);
      if (t) window.setTimeout(function () { scrollToTarget(t); }, 700);
    }
  }

  /* ---------------- Intro (home, once per session) ---------------- */
  function runIntro() {
    var intro = $('#intro');
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      try { sessionStorage.setItem('axiomIntro', '1'); } catch (e) {}
      doc.classList.remove('intro-active');
      doc.classList.add('intro-done');
      lockScroll(false);
      pageReady();
    }
    if (!intro) { finish(); return; }
    lockScroll(true);
    var skip = $('#introSkip');
    var count = $('#introCount');
    var bar = $('.intro-bar i', intro);

    function fallback() {
      doc.classList.add('loader-done');
      if (bar) bar.style.transform = 'scaleX(1)';
      window.setTimeout(finish, 900);
    }
    if (!window.gsap) {
      // Loader stays visible while the animation library loads — but never longer than 1.6s.
      var waited = 0;
      var poll = window.setInterval(function () {
        waited += 50;
        if (window.gsap) { window.clearInterval(poll); playIntro(); }
        else if (waited >= 1600) { window.clearInterval(poll); fallback(); }
      }, 50);
      return;
    }
    playIntro();

    function playIntro() {
    doc.classList.add('loader-done'); // loading screen hands over to the intro
    var gsap = window.gsap;
    var tl = gsap.timeline({ onComplete: finish });
    var paths = $$('.intro-draw .d', intro);
    paths.forEach(function (p) {
      var len = p.getTotalLength ? p.getTotalLength() : 600;
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
    });
    var counter = { v: 0 };
    tl.to(paths, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.08 }, 0)
      .to('.intro-draw .dim', { opacity: 0.8, duration: 0.3 }, 0)
      .to('.intro-name span', { y: 0, duration: 0.7, ease: 'power4.out', stagger: 0.07 }, 0.5)
      .to('.intro-tag', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.0)
      .to(bar, { scaleX: 1, duration: 1.5, ease: 'power1.inOut' }, 0.2)
      .to(counter, { v: 100, duration: 1.5, ease: 'power1.inOut', onUpdate: function () {
        if (count) count.textContent = String(Math.round(counter.v)).padStart(3, '0');
      } }, 0.2)
      .to('.intro-inner', { opacity: 0, y: -20, duration: 0.4, ease: 'power2.in' }, 1.9)
      .to('.intro-panel.top', { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, 2.15)
      .to('.intro-panel.bot', { yPercent: 100, duration: 0.8, ease: 'power4.inOut' }, 2.15)
      .to([count, skip], { opacity: 0, duration: 0.2 }, 2.1)
      .set(intro, { autoAlpha: 0 });
    if (skip) skip.addEventListener('click', function () { tl.progress(1); });
    }
  }

  /* ---------------- Split text ---------------- */
  function splitText() {
    $$('[data-split]').forEach(function (el) {
      if (el.dataset.splitDone) return;
      var text = el.textContent.replace(/\s+/g, ' ').trim();
      el.setAttribute('aria-label', text);
      el.innerHTML = '';
      text.split(' ').forEach(function (word, i, arr) {
        var w = document.createElement('span');
        w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        var inner = document.createElement('span');
        inner.className = 'wi'; inner.style.setProperty('--i', i); inner.textContent = word;
        w.appendChild(inner); el.appendChild(w);
        if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
      });
      el.dataset.splitDone = '1';
    });
  }
  splitText();

  /* ---------------- Reveal on scroll ---------------- */
  function setupReveal() {
    $$('[data-stagger]').forEach(function (p) {
      Array.prototype.forEach.call(p.children, function (c, i) { c.style.setProperty('--i', i); c.setAttribute('data-stg', ''); });
    });
    var targets = $$('[data-reveal], [data-stg], [data-clip], [data-split]').filter(function (el) {
      return !el.closest('.hero, .page-hero');
    });
    if (!('IntersectionObserver' in window) || reduce) {
      targets.forEach(function (t) { t.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }
  setupReveal();

  /* ---------------- Counters ---------------- */
  function setupCounters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;
    function run(el) {
      var end = parseFloat(el.getAttribute('data-count')) || 0;
      if (reduce) { el.textContent = end; return; }
      var dur = 1800, start = null;
      function tick(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * eased);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!('IntersectionObserver' in window)) { nums.forEach(function (n) { n.textContent = n.getAttribute('data-count'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  }
  setupCounters();

  /* ---------------- FAQ accordion ---------------- */
  $$('[data-faq]').forEach(function (list) {
    list.addEventListener('click', function (e) {
      var q = e.target.closest('.faq-q');
      if (!q) return;
      var item = q.closest('.faq-item');
      var open = !item.classList.contains('open');
      $$('.faq-item.open', list).forEach(function (o) {
        o.classList.remove('open');
        $('.faq-q', o).setAttribute('aria-expanded', 'false');
      });
      if (open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------------- Article previews ---------------- */
  $$('[data-expand]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var more = $('.art-more', btn.closest('.art-body'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (more) more.hidden = open;
      var lbl = $('.lbl', btn);
      if (lbl) lbl.textContent = open ? 'Read preview' : 'Show less';
    });
  });

  /* ---------------- Testimonial slider ---------------- */
  (function () {
    var root = $('#testiSlider');
    if (!root) return;
    var track = $('.slider-track', root);
    var slides = $$('.slide', root);
    var dotsWrap = $('.dots', root);
    var idx = 0, timer = null, startX = null, dx = 0, dragging = false;

    slides.forEach(function (s, i) {
      var d = document.createElement('button');
      d.type = 'button'; d.setAttribute('role', 'tab'); d.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
      d.addEventListener('click', function () { go(i, true); });
      dotsWrap.appendChild(d);
    });
    var dots = $$('button', dotsWrap);

    function go(i, user) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      slides.forEach(function (s, n) {
        s.classList.toggle('active', n === idx);
        s.setAttribute('aria-hidden', n === idx ? 'false' : 'true');
      });
      dots.forEach(function (d, n) { d.classList.toggle('active', n === idx); d.setAttribute('aria-selected', n === idx ? 'true' : 'false'); });
      if (user) restart();
    }
    function restart() { stop(); if (!reduce) timer = window.setInterval(function () { go(idx + 1); }, 7000); }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }

    $$('[data-dir]', root).forEach(function (b) {
      b.addEventListener('click', function () { go(idx + parseInt(b.getAttribute('data-dir'), 10), true); });
    });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', restart);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', restart);
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(idx - 1, true);
      if (e.key === 'ArrowRight') go(idx + 1, true);
    });
    var vp = $('.slider-viewport', root);
    vp.addEventListener('pointerdown', function (e) { startX = e.clientX; dx = 0; dragging = true; });
    vp.addEventListener('pointermove', function (e) { if (dragging) dx = e.clientX - startX; });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1), true);
    }
    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);
    vp.addEventListener('pointerleave', endDrag);
    go(0);
    restart();
  })();

  /* ---------------- Engineering approach tabs ---------------- */
  (function () {
    var tabs = $$('.step-tab');
    if (!tabs.length) return;
    var panels = $$('.step-panel');
    var line = $('.steps-line');
    function select(i, focus) {
      tabs.forEach(function (t, n) {
        var on = n === i;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      panels.forEach(function (p, n) {
        var on = n === i;
        p.hidden = !on;
        p.classList.toggle('active', on);
      });
      if (line) line.style.setProperty('--p', ((i + 1) / tabs.length).toFixed(3));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('mouseenter', function () { if (finePointer) select(i); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
    select(0);
  })();

  /* ---------------- Featured project panels (home) ---------------- */
  (function () {
    var wrap = $('#fpanels');
    if (!wrap) return;
    var items = $$('.fp', wrap);
    function activate(el) {
      items.forEach(function (i) { i.classList.toggle('active', i === el); });
    }
    items.forEach(function (it) {
      it.addEventListener('mouseenter', function () { if (finePointer) activate(it); });
      it.addEventListener('focus', function () { activate(it); });
      it.addEventListener('click', function (e) { if (!e.target.closest('a')) activate(it); });
    });
  })();

  /* ---------------- About timeline cards ---------------- */
  $$('.tl-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var item = c.closest('.tl-item');
      var on = !item.classList.contains('is-active');
      $$('.tl-item.is-active').forEach(function (i) { i.classList.remove('is-active'); $('.tl-card', i).setAttribute('aria-expanded', 'false'); });
      if (on) { item.classList.add('is-active'); c.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------------- Service navigation (services page) ---------------- */
  (function () {
    var nav = $('#svcNav');
    if (!nav) return;
    var links = $$('a[data-target]', nav);
    var bar = $('.svc-nav-bar', nav);
    var sections = links.map(function (l) { return document.getElementById(l.getAttribute('data-target')); });
    function setActive(id) {
      links.forEach(function (l) {
        var on = l.getAttribute('data-target') === id;
        l.classList.toggle('active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        if (on && bar) {
          bar.style.width = l.offsetWidth + 'px';
          bar.style.transform = 'translateX(' + l.offsetLeft + 'px)';
          bar.style.opacity = 1;
          if (nav.scrollWidth > nav.clientWidth) { var sc = $('.svc-nav-inner', nav); if (sc) sc.scrollTo({ left: l.offsetLeft - 20, behavior: 'smooth' }); }
        }
      });
    }
    function spy() {
      var probe = window.innerHeight * 0.35, current = null, y = window.pageYOffset;
      var firstTop = sections[0] ? sections[0].getBoundingClientRect().top + y : 0;
      sections.forEach(function (s) {
        if (!s) return;
        var r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) current = s.id;
      });
      if (current) setActive(current);
      else if (y < firstTop - 200) { links.forEach(function (l) { l.classList.remove('active'); }); if (bar) bar.style.opacity = 0; }
    }
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    spy();
  })();

  /* ---------------- Custom cursor ---------------- */
  (function () {
    var c = $('.cursor'), dot = $('.cursor-dot');
    if (!c || !dot || !finePointer || reduce) return;
    doc.classList.add('has-cursor');
    c.style.opacity = 0; dot.style.opacity = 0;
    var x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y;
    window.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      if (c.style.opacity === '0') { cx = x; cy = y; c.style.opacity = 1; dot.style.opacity = 1; }
      dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    }, { passive: true });
    (function loop() {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      c.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      c.classList.toggle('hover', !!(e.target.closest && e.target.closest('a, button, .fp, .person, .value-card, .project-card, [data-open-project]')));
    });
    document.addEventListener('mouseleave', function () { c.style.opacity = 0; dot.style.opacity = 0; });
    document.addEventListener('mouseenter', function () { c.style.opacity = 1; dot.style.opacity = 1; });
  })();

  /* ---------------- Magnetic buttons ---------------- */
  if (finePointer && !reduce) {
    $$('.magnetic').forEach(function (m) {
      m.addEventListener('mousemove', function (e) {
        var r = m.getBoundingClientRect();
        var mx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        var my = (e.clientY - (r.top + r.height / 2)) * 0.35;
        m.style.transform = 'translate(' + mx.toFixed(1) + 'px,' + my.toFixed(1) + 'px)';
      });
      m.addEventListener('mouseleave', function () { m.style.transform = ''; });
    });
  }

  /* ---------------- Background effects: lazy photo backdrops + pause off-screen ---------------- */
  (function () {
    var lazy = $$('[data-bg]');
    var fx = $$('.bg-ink, .bg-ink-2, .bg-paper, .bg-stone, .site-footer, .cta-band');
    var saveData = false;
    try { saveData = !!(navigator.connection && navigator.connection.saveData); } catch (e) {}
    function load(el) {
      var u = el.getAttribute('data-bg');
      el.removeAttribute('data-bg');
      if (!u || saveData) return;
      if (window.innerWidth < 700) u = u.replace('w=1400', 'w=800');
      var im = new Image();
      im.onload = function () { el.style.setProperty('--bg-img', 'url("' + u + '")'); el.classList.add('bg-ready'); };
      im.src = u;
    }
    if (!('IntersectionObserver' in window)) { lazy.forEach(load); return; }
    var lio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { load(e.target); lio.unobserve(e.target); } });
    }, { rootMargin: '700px 0px' });
    lazy.forEach(function (el) { lio.observe(el); });
    var pio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('fx-off', !e.isIntersecting); });
    }, { rootMargin: '120px 0px' });
    fx.forEach(function (el) { pio.observe(el); });
  })();

  /* ---------------- Boot ---------------- */
  window.axiom = { lenis: lenis, scrollTo: scrollToTarget, icons: hydrateIcons, reduce: reduce, finePointer: finePointer, lockScroll: lockScroll, initLenis: initLenis };

  if (doc.classList.contains('intro-active')) {
    runIntro();
  } else {
    // Ready = fonts + hero image (or a 2.2s cap) — never waits for lazy images or slow CDNs.
    var tasks = [];
    if (document.fonts && document.fonts.ready) tasks.push(document.fonts.ready);
    var heroImg = $('.hero-img');
    if (heroImg && !heroImg.complete) {
      tasks.push(new Promise(function (r) { heroImg.addEventListener('load', r); heroImg.addEventListener('error', r); }));
    }
    var go = function () { requestAnimationFrame(pageReady); };
    var start = function () {
      Promise.all(tasks).then(function () {
        var wait = Math.max(0, 350 - performance.now()); // avoids a sub-perceptual flash of the loader
        window.setTimeout(go, wait);
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
    window.setTimeout(pageReady, 2200); // failsafe: slow resources can never trap the loader
  }
  // Failsafe so a slow CDN can never trap the intro.
  if (doc.classList.contains('intro-active')) {
    window.setTimeout(function () {
      if (doc.classList.contains('intro-active')) {
        doc.classList.remove('intro-active'); doc.classList.add('intro-done');
        lockScroll(false); pageReady();
      }
    }, 6000);
  }
})();
