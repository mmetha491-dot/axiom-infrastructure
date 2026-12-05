/* ==========================================================
   AXIOM INFRASTRUCTURE — animations.js
   GSAP + ScrollTrigger enhancements. Everything here is progressive:
   if GSAP fails to load or the visitor prefers reduced motion,
   all content simply remains visible and usable.
   ========================================================== */
(function () {
  'use strict';

  var gsap = window.gsap, ST = window.ScrollTrigger;
  var ax = window.axiom || {};
  if (!ax.lenis && ax.initLenis) { ax.initLenis(); }
  if (!gsap || !ST || ax.reduce) return;

  gsap.registerPlugin(ST);
  gsap.defaults({ ease: 'power3.out' });
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Keep ScrollTrigger in sync with Lenis smooth scrolling.
  if (ax.lenis) ax.lenis.on('scroll', ST.update);

  /* ----- Hero: slow zoom-out on entry, subtle scroll parallax ----- */
  var heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    gsap.set(heroImg, { scale: 1.18 });
    var started = false;
    var startHero = function () {
      if (started) return; started = true;
      gsap.to(heroImg, { scale: 1.04, duration: 2.4, ease: 'power2.out' });
    };
    var obs = new MutationObserver(function () {
      if (document.documentElement.classList.contains('hero-go')) { startHero(); obs.disconnect(); }
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    if (document.documentElement.classList.contains('hero-go')) startHero();
    window.setTimeout(startHero, 4000);

    var heroSec = heroImg.closest('.hero, .page-hero');
    gsap.to(heroImg, {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: heroSec, start: 'top top', end: 'bottom top', scrub: true }
    });
    var heroContent = heroSec && heroSec.querySelector('.hero-content, .page-hero-inner');
    if (heroContent) {
      gsap.to(heroContent, {
        yPercent: -8, opacity: 0.2, ease: 'none',
        scrollTrigger: { trigger: heroSec, start: '35% top', end: 'bottom top', scrub: true }
      });
    }
  }

  /* ----- Parallax photography ----- */
  $$('[data-parallax]').forEach(function (img) {
    var amt = parseFloat(img.getAttribute('data-parallax')) || 0.1;
    var wrap = img.parentElement;
    gsap.set(img, { scale: 1 + amt * 2.4, transformOrigin: '50% 50%' });
    gsap.fromTo(img, { yPercent: -amt * 100 }, {
      yPercent: amt * 100, ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* ----- Large service numbers drift ----- */
  $$('.service-no').forEach(function (n) {
    gsap.fromTo(n, { yPercent: 18 }, {
      yPercent: -18, ease: 'none',
      scrollTrigger: { trigger: n.closest('.service'), start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* ----- Horizontal services scroller (home) ----- */
  var hs = document.querySelector('.hs');
  if (hs) {
    var viewport = hs.querySelector('.hs-viewport');
    var track = hs.querySelector('.hs-track');
    var bar = hs.querySelector('.hs-bar i');
    var mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', function () {
      var dist = function () { return Math.max(0, track.scrollWidth - viewport.clientWidth + 2); };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: {
          trigger: hs, start: 'top top', end: function () { return '+=' + dist(); },
          pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: function (self) { if (bar) bar.style.transform = 'scaleX(' + self.progress.toFixed(3) + ')'; }
        }
      });
      $$('.svc-card', track).forEach(function (card) {
        gsap.from(card.querySelector('.svc-img img'), {
          xPercent: -8, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 100%', end: 'right 0%', scrub: true }
        });
      });
      return function () { if (bar) bar.style.transform = 'scaleX(0)'; };
    });

    mm.add('(max-width: 1024px)', function () {
      var update = function () {
        var max = viewport.scrollWidth - viewport.clientWidth;
        if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? (viewport.scrollLeft / max).toFixed(3) : 0) + ')';
      };
      viewport.addEventListener('scroll', update, { passive: true });
      update();
      return function () { viewport.removeEventListener('scroll', update); };
    });
  }

  /* ----- About timeline ----- */
  var tl = document.getElementById('timeline');
  if (tl) {
    var fill = tl.querySelector('.tl-line i');
    if (fill) {
      gsap.fromTo(fill, { scaleY: 0 }, {
        scaleY: 1, ease: 'none', transformOrigin: '50% 0%',
        scrollTrigger: { trigger: tl, start: 'top 65%', end: 'bottom 60%', scrub: true }
      });
    }
    $$('.tl-item', tl).forEach(function (item, i) {
      var fromX = window.innerWidth > 800 ? (i % 2 ? 60 : -60) : 30;
      gsap.from(item.querySelector('.tl-card'), {
        x: fromX, opacity: 0, duration: 0.9,
        scrollTrigger: { trigger: item, start: 'top 85%', once: true }
      });
      ST.create({
        trigger: item, start: 'top 60%', end: 'bottom 60%',
        toggleClass: { targets: item, className: 'in-view' }
      });
    });
  }

  /* ----- Gentle section transitions: dark sections lift over light ones ----- */
  $$('.cta-band .cta-inner').forEach(function (inner) {
    gsap.from(inner, {
      yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: inner.closest('.cta-band'), start: 'top bottom', end: 'center center', scrub: true }
    });
  });

  /* ----- Refresh once everything (fonts, images) has loaded ----- */
  window.addEventListener('load', function () { ST.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
})();
