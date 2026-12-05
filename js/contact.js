/* ==========================================================
   AXIOM INFRASTRUCTURE — contact.js
   Front-end demo of the enquiry form (validation, loading state,
   success state, reset), business-hours highlight and the
   interactive office map. NO data is sent anywhere.
   See README.md ("Connecting the form to a backend").
   ========================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ax = window.axiom || {};

  /* ---------------- Form ---------------- */
  var form = $('#contactForm');
  if (form) {
    var success = $('#formSuccess');
    var submitBtn = $('#submitBtn');
    var touched = {};

    var RULES = {
      name: function (v) {
        if (!v) return 'Please enter your full name.';
        if (v.length < 2) return 'Your name must be at least 2 characters.';
        if (!/^[\p{L}][\p{L}\s.'\-]*$/u.test(v)) return 'Names can only contain letters, spaces, apostrophes, dots and hyphens.';
        return '';
      },
      email: function (v) {
        if (!v) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address, e.g. name@company.com.';
        return '';
      },
      phone: function (v) {
        if (!v) return 'Please enter your phone number.';
        if (!/^\+?[\d\s\-()]+$/.test(v)) return 'Phone numbers can only contain digits, spaces, +, - and brackets.';
        var digits = v.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 13) return 'Enter a phone number with 10 to 13 digits.';
        return '';
      },
      company: function (v) { return v.length > 80 ? 'Company name must be 80 characters or fewer.' : ''; },
      subject: function (v) {
        if (!v) return 'Please add a subject.';
        if (v.length < 3) return 'Subject must be at least 3 characters.';
        if (v.length > 120) return 'Subject must be 120 characters or fewer.';
        return '';
      },
      projectType: function (v) { return v ? '' : 'Please choose a project type.'; },
      budget: function () { return ''; },
      message: function (v) {
        if (!v) return 'Please tell us a little about your project.';
        if (v.length < 20) return 'Please write at least 20 characters (' + v.length + '/20).';
        if (v.length > 2000) return 'Message must be 2000 characters or fewer.';
        return '';
      }
    };

    function fieldOf(el) { return el.closest('.field'); }

    function validate(el) {
      var rule = RULES[el.name];
      if (!rule) return true;
      var msg = rule(el.value.trim());
      var wrap = fieldOf(el);
      var err = $('.err', wrap);
      wrap.classList.toggle('has-error', !!msg);
      wrap.classList.toggle('is-valid', !msg && el.value.trim() !== '');
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    }

    function syncSelect(el) { fieldOf(el).classList.toggle('has-value', !!el.value); }

    $$('input, select, textarea', form).forEach(function (el) {
      el.addEventListener('blur', function () { touched[el.name] = true; validate(el); });
      el.addEventListener('input', function () { if (touched[el.name] || fieldOf(el).classList.contains('has-error')) validate(el); });
      el.addEventListener('change', function () { if (el.tagName === 'SELECT') { syncSelect(el); touched[el.name] = true; validate(el); } });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitBtn.classList.contains('loading')) return;
      var firstBad = null;
      $$('input, select, textarea', form).forEach(function (el) {
        touched[el.name] = true;
        if (!validate(el) && !firstBad) firstBad = el;
      });
      if (firstBad) {
        firstBad.focus();
        form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
        return;
      }
      // Demo only: simulate a network round-trip. No data leaves the browser.
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      $('.btn-label', submitBtn).textContent = 'Sending…';
      var first = ($('#name').value.trim().split(/\s+/)[0]) || 'friend';
      window.setTimeout(function () {
        $('#successName').textContent = first;
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        $('.btn-label', submitBtn).textContent = 'Send Enquiry';
        form.hidden = true;
        success.hidden = false;
        success.classList.add('show');
        success.focus();
        if (ax.scrollTo) ax.scrollTo(success.closest('.form-shell'), -120);
      }, 1800);
    });

    form.addEventListener('reset', function () {
      touched = {};
      window.setTimeout(function () {
        $$('.field', form).forEach(function (f) { f.classList.remove('has-error', 'is-valid', 'has-value'); });
        $$('.err', form).forEach(function (e) { e.textContent = ''; });
        $$('input, select, textarea', form).forEach(function (el) { el.setAttribute('aria-invalid', 'false'); });
      }, 0);
    });

    $('#newEnquiry').addEventListener('click', function () {
      form.reset();
      success.hidden = true;
      success.classList.remove('show');
      form.hidden = false;
      $('#name').focus();
    });

    // Preselect project type from ?service=<value> (used by services page CTAs).
    try {
      var svc = new URLSearchParams(window.location.search).get('service');
      var sel = $('#projectType');
      if (svc && sel && $('option[value="' + svc + '"]', sel)) {
        sel.value = svc; syncSelect(sel);
        var subj = $('#subject');
        if (subj && !subj.value) subj.value = 'Enquiry: ' + sel.options[sel.selectedIndex].text;
      }
    } catch (err) { /* ignore */ }
  }

  /* ---------------- Business hours: highlight today ---------------- */
  var list = $('#hoursList');
  if (list) {
    var today = String(new Date().getDay());
    var li = $('[data-day="' + today + '"]', list);
    if (li) li.classList.add('today');
  }

  /* ---------------- Interactive office map ---------------- */
  var svg = $('#mapSvg');
  if (svg) {
    var g = $('#mapG');
    var pins = $$('.pin', svg);
    var card = {
      tag: $('#mcTag'), title: $('#mcTitle'), text: $('#mcText'), link: $('#mcLink')
    };
    var INFO = {
      hq: { tag: 'Head Office (fictional)', title: 'Coimbatore, Tamil Nadu', text: 'Our fictional head office, home to structural, civil and project management teams, and the setting for the Greenway Express Highway concept.', href: 'https://www.google.com/maps/search/?api=1&query=Coimbatore%2C+Tamil+Nadu', label: 'Open in maps', ext: true },
      chennai: { tag: 'Illustrative project city', title: 'Chennai, Tamil Nadu', text: 'Home to three illustrative concepts: Horizon International Bridge, Skyline Residential Development and Titan Industrial Facility.', href: 'projects.html?open=horizon-bridge', label: 'View project' },
      bengaluru: { tag: 'Illustrative project city', title: 'Bengaluru, Karnataka', text: 'Location of the illustrative Vertex Commercial Tower concept.', href: 'projects.html?open=vertex-tower', label: 'View project' },
      kochi: { tag: 'Illustrative project city', title: 'Kochi, Kerala', text: 'Location of the illustrative EcoFlow Water Infrastructure concept.', href: 'projects.html?open=ecoflow-water', label: 'View project' },
      hyderabad: { tag: 'Illustrative project city', title: 'Hyderabad, Telangana', text: 'Location of the illustrative Meridian Industrial Complex concept.', href: 'projects.html?open=meridian-industrial', label: 'View project' },
      pune: { tag: 'Illustrative project city', title: 'Pune, Maharashtra', text: 'Location of the illustrative Nexus Business Park concept.', href: 'projects.html?open=nexus-business-park', label: 'View project' }
    };

    function select(key) {
      var d = INFO[key]; if (!d) return;
      pins.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-key') === key); });
      card.tag.textContent = d.tag;
      card.title.textContent = d.title;
      card.text.textContent = d.text;
      card.link.href = d.href;
      card.link.firstChild.nodeValue = d.label + ' ';
      if (d.ext) { card.link.target = '_blank'; card.link.rel = 'noopener noreferrer'; }
      else { card.link.removeAttribute('target'); card.link.removeAttribute('rel'); }
      card.link.parentNode.classList.remove('swap'); void card.link.parentNode.offsetWidth; card.link.parentNode.classList.add('swap');
    }

    pins.forEach(function (p) {
      var key = p.getAttribute('data-key');
      p.addEventListener('click', function (e) { e.stopPropagation(); select(key); });
      p.addEventListener('mouseenter', function () { if (ax.finePointer) select(key); });
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(key); } });
    });
    select('hq');

    // Zoom & pan
    var st = { s: 1, x: 0, y: 0 }, W = 900, H = 520;
    function clamp() {
      st.s = Math.min(2.6, Math.max(1, st.s));
      st.x = Math.min(0, Math.max(W * (1 - st.s), st.x));
      st.y = Math.min(0, Math.max(H * (1 - st.s), st.y));
    }
    function apply(animate) {
      clamp();
      g.style.transition = animate ? 'transform .5s cubic-bezier(.22,1,.36,1)' : 'none';
      g.style.transform = 'translate(' + st.x + 'px,' + st.y + 'px) scale(' + st.s + ')';
      svg.classList.toggle('zoomed', st.s > 1.05);
    }
    function zoom(f) {
      var s2 = Math.min(2.6, Math.max(1, st.s * f)), cx = W / 2, cy = H / 2;
      st.x = cx - (cx - st.x) * (s2 / st.s);
      st.y = cy - (cy - st.y) * (s2 / st.s);
      st.s = s2; apply(true);
    }
    g.style.transformOrigin = '0 0';
    $('#zoomIn').addEventListener('click', function () { zoom(1.4); });
    $('#zoomOut').addEventListener('click', function () { zoom(1 / 1.4); });
    $('#zoomReset').addEventListener('click', function () { st = { s: 1, x: 0, y: 0 }; apply(true); select('hq'); });

    var drag = null;
    svg.addEventListener('pointerdown', function (e) {
      if (st.s <= 1 || e.target.closest('.pin')) return;
      drag = { x: e.clientX, y: e.clientY, ox: st.x, oy: st.y };
      svg.setPointerCapture(e.pointerId);
      svg.classList.add('dragging');
    });
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var k = W / svg.getBoundingClientRect().width;
      st.x = drag.ox + (e.clientX - drag.x) * k;
      st.y = drag.oy + (e.clientY - drag.y) * k;
      apply(false);
    });
    function end() { drag = null; svg.classList.remove('dragging'); }
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
  }
})();
