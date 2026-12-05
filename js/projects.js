/* ==========================================================
   AXIOM INFRASTRUCTURE — projects.js
   Illustrative project data, gallery rendering, category filters
   and the accessible project-detail modal.
   ========================================================== */
(function () {
  'use strict';

  var U = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + w + '&q=70'; };

  var SERVICES = {
    structural: ['Structural Engineering', 'services.html#structural'],
    infrastructure: ['Infrastructure Development', 'services.html#infrastructure'],
    transport: ['Highway & Bridge Construction', 'services.html#highways-bridges'],
    buildings: ['Building Construction', 'services.html#buildings'],
    pm: ['Project Management', 'services.html#project-management'],
    sustainable: ['Sustainable Engineering', 'services.html#sustainable']
  };

  // All projects are fictional, illustrative concepts.
  var PROJECTS = [
    {
      id: 'horizon-bridge', title: 'Horizon International Bridge', category: 'Infrastructure', location: 'Chennai, Tamil Nadu', year: 2024,
      img: '1545558014-8692077e9b5c', alt: 'Long-span bridge crossing a wide stretch of water',
      desc: 'A conceptual long-span bridge development showcasing modern structural engineering, transport connectivity and integrated infrastructure planning.',
      more: 'The concept explores how a slender, high-capacity crossing could ease regional congestion while integrating pedestrian links, drainage and future maintenance access from the outset.',
      highlights: ['Long-span structural concept with efficient deck and tower geometry', 'Integrated approach roads, drainage and utilities planning', 'Durability-led detailing for a long design life', 'Maintenance access planned into the structural layout'],
      services: ['structural', 'transport', 'pm']
    },
    {
      id: 'vertex-tower', title: 'Vertex Commercial Tower', category: 'Commercial', location: 'Bengaluru, Karnataka', year: 2025,
      img: '1554469384-e58fac16e23a', alt: 'Tall glass commercial tower viewed from below',
      desc: 'A conceptual high-rise commercial development focused on efficient structural systems, contemporary architecture and functional business spaces.',
      more: 'Designed as a landmark office address, the concept balances a slender, high-rise form with flexible column-light floor plates and a coordinated services strategy.',
      highlights: ['Efficient core-and-outrigger structural system concept', 'Column-light, flexible office floor plates', 'Coordinated façade, structure and services modelling', 'Energy-conscious envelope strategy'],
      services: ['structural', 'buildings', 'sustainable']
    },
    {
      id: 'greenway-highway', title: 'Greenway Express Highway', category: 'Infrastructure', location: 'Coimbatore, Tamil Nadu', year: 2025,
      img: '1473445730015-841f29a9490b', alt: 'Aerial view of a highway curving through green landscape',
      desc: 'A conceptual highway infrastructure development focused on improved regional connectivity, road planning and integrated drainage systems.',
      more: 'The corridor concept links growing industrial and residential zones, with safety-led geometry and a drainage network designed to protect both the pavement and surrounding land.',
      highlights: ['Safety-led alignment and geometric design', 'Integrated cross-drainage and stormwater strategy', 'Pavement design for long-term performance', 'Landscape-sensitive corridor planning'],
      services: ['transport', 'infrastructure', 'sustainable']
    },
    {
      id: 'meridian-industrial', title: 'Meridian Industrial Complex', category: 'Industrial', location: 'Hyderabad, Telangana', year: 2023,
      img: '1565008447742-97f6f38c985c', alt: 'Large industrial facility with steel structures',
      desc: 'A conceptual industrial facility designed around functional layouts, structural efficiency and coordinated construction planning.',
      more: 'Production, storage and logistics zones are arranged around efficient material flows, with a robust structural frame that allows future expansion.',
      highlights: ['Process-led layout and logistics flow', 'Steel portal frames with crane-ready bays', 'Heavy-duty industrial flooring concept', 'Phased construction and expansion strategy'],
      services: ['buildings', 'structural', 'pm']
    },
    {
      id: 'skyline-residential', title: 'Skyline Residential Development', category: 'Residential', location: 'Chennai, Tamil Nadu', year: 2024,
      img: '1545324418-cc1a3fa10c00', alt: 'Contemporary residential apartment buildings',
      desc: 'A conceptual residential development combining practical planning, structural reliability and contemporary living environments.',
      more: 'The scheme explores community-scale living with shared green space, efficient repeating structural grids and well-planned vertical circulation.',
      highlights: ['Repetitive structural grid for efficient construction', 'Shared podium and landscape planning', 'Natural light and ventilation strategies', 'Quality control plan for repetitive building elements'],
      services: ['buildings', 'structural', 'sustainable']
    },
    {
      id: 'ecoflow-water', title: 'EcoFlow Water Infrastructure', category: 'Infrastructure', location: 'Kochi, Kerala', year: 2025,
      img: '1505118380757-91f5f5632de0', alt: 'Water surface with gentle waves representing water infrastructure',
      desc: 'A conceptual water infrastructure project highlighting drainage planning, resource management and resilient civil engineering.',
      more: 'Set in a monsoon-influenced coastal setting, the concept combines stormwater management, retention and reuse to build resilience against extreme rainfall.',
      highlights: ['Stormwater conveyance and retention strategy', 'Resilience planning for intense rainfall events', 'Reuse and resource-recovery concepts', 'Low-maintenance civil structures'],
      services: ['infrastructure', 'sustainable', 'pm']
    },
    {
      id: 'nexus-business-park', title: 'Nexus Business Park', category: 'Commercial', location: 'Pune, Maharashtra', year: 2024,
      img: '1497366811353-6870744d04b2', alt: 'Bright modern open-plan office interior in a business campus',
      desc: 'A conceptual business campus combining modern commercial architecture, efficient circulation and coordinated engineering systems.',
      more: 'A cluster of low- and mid-rise buildings around a landscaped spine promotes walkability, shared amenities and flexible leasing.',
      highlights: ['Campus masterplan with walkable circulation', 'Modular structural framework for flexible phasing', 'Shared utilities and services corridors', 'Daylight-led workspace design'],
      services: ['buildings', 'infrastructure', 'pm']
    },
    {
      id: 'titan-industrial', title: 'Titan Industrial Facility', category: 'Industrial', location: 'Chennai, Tamil Nadu', year: 2026,
      img: '1565793298595-6a879b1d9492', alt: 'Large-span industrial facility exterior with steel cladding',
      desc: 'A conceptual industrial facility emphasizing large-span structural systems, operational efficiency and coordinated construction.',
      more: 'Large clear-span halls maximise operational flexibility, supported by a streamlined steel structure and a carefully sequenced construction programme.',
      highlights: ['Large clear-span steel structural system', 'Operationally efficient plan and loading areas', 'Sequenced, coordinated erection strategy', 'Rooftop provision for future renewable energy'],
      services: ['structural', 'buildings', 'sustainable']
    }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ax = window.axiom || {};
  var reduce = !!ax.reduce;

  var gallery = $('#gallery');
  var filters = $('#filters');
  var status = $('#filterStatus');
  var modal = $('#projectModal');
  if (!gallery || !modal) return;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- Render gallery ---------- */
  gallery.innerHTML = PROJECTS.map(function (p, i) {
    return '<article class="project-card" data-id="' + p.id + '" data-cat="' + p.category + '">' +
      '<button type="button" class="pc-btn" aria-haspopup="dialog" aria-label="View details: ' + esc(p.title) + '">' +
      '<span class="pc-img"><img src="' + U(p.img, 1200) + '" alt="' + esc(p.alt) + '" width="1200" height="900" loading="lazy" decoding="async"></span>' +
      '<span class="pc-shade"></span>' +
      '<span class="pc-cat">' + esc(p.category) + '</span>' +
      '<span class="pc-no">0' + (i + 1) + '</span>' +
      '<span class="pc-info"><span class="pc-meta">' + esc(p.location) + ' &middot; ' + p.year + '</span>' +
      '<h3 class="display">' + esc(p.title) + '</h3>' +
      '<span class="pc-more">View project <span data-icon="arrow-up-right"></span></span></span>' +
      '</button></article>';
  }).join('');
  if (ax.icons) ax.icons(gallery);

  var cards = $$('.project-card', gallery);

  function assignSlots() {
    var n = 0;
    cards.forEach(function (c) {
      if (!c.hidden) { c.setAttribute('data-slot', n % 5); n++; }
    });
  }
  assignSlots();

  /* ---------- Reveal cards on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    cards.forEach(function (c, i) { c.style.setProperty('--i', i % 3); io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add('in'); });
  }

  /* ---------- Filters ---------- */
  var currentFilter = 'all';
  var filterTimer = null;

  function applyFilter(cat) {
    if (cat === currentFilter) return;
    currentFilter = cat;
    $$('.filter', filters).forEach(function (b) {
      var on = b.getAttribute('data-filter') === cat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    window.clearTimeout(filterTimer);
    gallery.classList.add('filtering');
    cards.forEach(function (c) {
      var match = cat === 'all' || c.getAttribute('data-cat') === cat;
      if (!match) c.classList.add('is-out');
    });
    filterTimer = window.setTimeout(function () {
      var shown = 0;
      cards.forEach(function (c) {
        var match = cat === 'all' || c.getAttribute('data-cat') === cat;
        c.hidden = !match;
        if (match) { shown++; c.classList.add('in'); }
      });
      assignSlots();
      // force reflow so the entrance transition runs
      void gallery.offsetHeight;
      cards.forEach(function (c) { c.classList.remove('is-out'); });
      gallery.classList.remove('filtering');
      if (status) status.textContent = 'Showing ' + shown + ' ' + (cat === 'all' ? 'projects' : cat + ' project' + (shown === 1 ? '' : 's')) + '.';
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, reduce ? 0 : 340);
  }
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('.filter');
    if (b) applyFilter(b.getAttribute('data-filter'));
  });

  /* ---------- Modal ---------- */
  var dlg = $('.modal-dialog', modal);
  var lastFocus = null;
  var currentIndex = -1;

  function fill(i) {
    var p = PROJECTS[i];
    currentIndex = i;
    var img = $('#pm-img');
    img.classList.remove('img-fallback');
    delete img.dataset.fb;
    img.src = U(p.img, 1400);
    img.alt = p.alt;
    $('#pm-cat').textContent = p.category + ' · Illustrative concept';
    $('#pm-title').textContent = p.title;
    $('#pm-loc').textContent = p.location;
    $('#pm-year').textContent = p.year;
    $('#pm-cat2').textContent = p.category;
    $('#pm-desc').textContent = p.desc;
    $('#pm-more').textContent = p.more;
    $('#pm-highlights').innerHTML = p.highlights.map(function (h) {
      return '<li><span data-icon="check"></span><span>' + esc(h) + '</span></li>';
    }).join('');
    $('#pm-services').innerHTML = p.services.map(function (k) {
      var s = SERVICES[k];
      return '<a class="chip" href="' + s[1] + '">' + esc(s[0]) + '</a>';
    }).join('');
    if (ax.icons) ax.icons(modal);
    dlg.scrollTop = 0;
  }

  function openProject(id, trigger) {
    var i = PROJECTS.findIndex(function (p) { return p.id === id; });
    if (i < 0) return;
    lastFocus = trigger || document.activeElement;
    fill(i);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (ax.lockScroll) ax.lockScroll(true); else document.body.classList.add('no-scroll');
    window.setTimeout(function () { var c = $('.modal-close', modal); if (c) c.focus(); }, 60);
  }

  function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (ax.lockScroll) ax.lockScroll(false); else document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(dir) {
    var n = (currentIndex + dir + PROJECTS.length) % PROJECTS.length;
    fill(n);
  }

  gallery.addEventListener('click', function (e) {
    var card = e.target.closest('.project-card');
    if (card) openProject(card.getAttribute('data-id'), card.querySelector('.pc-btn'));
  });
  $$('[data-open-project]').forEach(function (b) {
    b.addEventListener('click', function () { openProject(b.getAttribute('data-open-project'), b); });
  });
  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeModal); });
  $('#pm-prev').addEventListener('click', function () { step(-1); });
  $('#pm-next').addEventListener('click', function () { step(1); });

  // Service chips navigate away; close modal state first so scroll lock is released.
  modal.addEventListener('click', function (e) { if (e.target.closest('a.chip')) { if (ax.lockScroll) ax.lockScroll(false); } });

  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'ArrowRight') { step(1); return; }
    if (e.key === 'ArrowLeft') { step(-1); return; }
    if (e.key === 'Tab') {
      var f = $$('button, a[href], [tabindex]:not([tabindex="-1"])', modal).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Deep link: projects.html?open=<id> ---------- */
  try {
    var open = new URLSearchParams(window.location.search).get('open');
    if (open) window.setTimeout(function () { openProject(open, null); }, 900);
  } catch (err) { /* ignore */ }
})();
