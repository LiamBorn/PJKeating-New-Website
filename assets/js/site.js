/* ===========================================================================
   P.J. KEATING — site behaviour.
   Progressive: every page is readable and navigable with this file absent.
   =========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- desktop dropdowns ------------------------------------------------- */
  var megaItems = Array.prototype.slice.call(document.querySelectorAll('.nav-item.has-mega'));

  function closeAllMega(except) {
    megaItems.forEach(function (item) {
      if (item === except) return;
      item.classList.remove('is-open');
      var btn = item.querySelector('.nav-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  megaItems.forEach(function (item) {
    var btn = item.querySelector('.nav-toggle');
    if (!btn) return;

    /* Touch devices get a disclosure: first tap opens the panel, second tap
       follows the link. Pointer devices open on hover, so a click just goes to
       the section page. */
    btn.addEventListener('click', function (e) {
      if (!window.matchMedia('(hover: none)').matches) return;
      if (item.classList.contains('is-open')) return;
      e.preventDefault();
      e.stopPropagation();
      closeAllMega(item);
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    });

    var hoverTimer;
    item.addEventListener('mouseenter', function () {
      if (window.matchMedia('(hover: none)').matches) return;
      clearTimeout(hoverTimer);
      closeAllMega(item);
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    });
    item.addEventListener('mouseleave', function () {
      if (window.matchMedia('(hover: none)').matches) return;
      hoverTimer = setTimeout(function () {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }, 120);
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item.has-mega')) closeAllMega(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeAllMega(null);
    if (burger && burger.getAttribute('aria-expanded') === 'true') toggleMobile(false);
  });

  /* --- mobile drawer ----------------------------------------------------- */
  var burger = document.querySelector('.burger');
  var drawer = document.getElementById('mobile-nav');

  function toggleMobile(open) {
    if (!burger || !drawer) return;
    burger.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
    document.documentElement.classList.toggle('is-locked', open);
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () {
      toggleMobile(burger.getAttribute('aria-expanded') !== 'true');
    });
    drawer.querySelectorAll('.m-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.closest('.m-group');
        var open = group.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
    /* a resize back up to desktop must not leave the page scroll-locked */
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1020 && burger.getAttribute('aria-expanded') === 'true') {
        toggleMobile(false);
      }
    });
  }

  /* --- sticky header shadow ---------------------------------------------- */
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- reveal on scroll --------------------------------------------------- */
  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) {
    /* nothing to do */
  } else if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    );
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 5, 4) * 70 + 'ms';
      io.observe(el);
    });
  }

  /* --- stat count-up ------------------------------------------------------ */
  var statEls = document.querySelectorAll('.stat-value[data-count]');
  function runCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target) || reduceMotion) return; /* markup already holds the figure */
    var start = performance.now();
    var dur = 1400;
    function step(now) {
      var t = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (statEls.length) {
    if (!('IntersectionObserver' in window)) {
      statEls.forEach(runCount);
    } else {
      var statIo = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            runCount(entry.target);
            statIo.unobserve(entry.target);
          });
        },
        { threshold: 0.4 }
      );
      statEls.forEach(function (el) { statIo.observe(el); });
    }
  }

  /* --- materials calculators ---------------------------------------------
     tons = area(ft²) × depth(ft) × density(lb/ft³) ÷ 2000
     ----------------------------------------------------------------------- */
  var CUBIC_FT_PER_YARD = 27;

  function num(id) {
    var el = document.getElementById(id);
    if (!el) return NaN;
    return parseFloat(el.value);
  }

  function render(outId, cubicFeet, density) {
    var out = document.getElementById(outId);
    if (!out) return;
    if (!isFinite(cubicFeet) || !isFinite(density) || cubicFeet <= 0 || density <= 0) {
      out.className = 'calc-out is-error';
      out.innerHTML = '<span class="out-small">Enter positive numbers in every field to see an estimate.</span>';
      return;
    }
    var tons = (cubicFeet * density) / 2000;
    var yards = cubicFeet / CUBIC_FT_PER_YARD;
    out.className = 'calc-out';
    out.innerHTML =
      '<span class="out-big">' + tons.toFixed(2) + ' tons</span>' +
      '<span class="out-small">' + yards.toFixed(2) + ' cubic yards &middot; ' +
      Math.round(cubicFeet).toLocaleString() + ' ft&sup3; at ' + density + ' lb/ft&sup3;</span>';
  }

  function densityFrom(selectId, customId, customWrapId) {
    var sel = document.getElementById(selectId);
    if (!sel) return NaN;
    if (sel.value === 'custom') {
      if (customWrapId) {
        var wrap = document.getElementById(customWrapId);
        if (wrap) wrap.classList.remove('is-hidden');
      }
      return num(customId);
    }
    if (customWrapId) {
      var w = document.getElementById(customWrapId);
      if (w) w.classList.add('is-hidden');
    }
    return parseFloat(sel.value);
  }

  var rectForm = document.getElementById('calc-rect');
  if (rectForm) {
    var calcRect = function () {
      var area = num('r-len') * num('r-wid');
      var depthFt = num('r-depth') / 12;
      render('r-out', area * depthFt, densityFrom('r-mat', 'r-custom', 'r-custom-wrap'));
    };
    rectForm.addEventListener('input', calcRect);
    rectForm.addEventListener('change', calcRect);
    rectForm.addEventListener('submit', function (e) { e.preventDefault(); calcRect(); });
    calcRect();
  }

  var circForm = document.getElementById('calc-circ');
  if (circForm) {
    var calcCirc = function () {
      var r = num('c-dia') / 2;
      var area = Math.PI * r * r;
      var depthFt = num('c-depth') / 12;
      render('c-out', area * depthFt, densityFrom('c-mat'));
    };
    circForm.addEventListener('input', calcCirc);
    circForm.addEventListener('change', calcCirc);
    circForm.addEventListener('submit', function (e) { e.preventDefault(); calcCirc(); });
    calcCirc();
  }

  var convForm = document.getElementById('calc-conv');
  if (convForm) {
    var calcConv = function () {
      render('v-out', num('v-yards') * CUBIC_FT_PER_YARD, num('v-dens'));
    };
    convForm.addEventListener('input', calcConv);
    convForm.addEventListener('change', calcConv);
    convForm.addEventListener('submit', function (e) { e.preventDefault(); calcConv(); });
    calcConv();
  }

  /* --- contact form ------------------------------------------------------
     Client-side validation only. Point it at your CRM endpoint before launch.
     ----------------------------------------------------------------------- */
  var quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    var status = document.getElementById('form-status');
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var invalid = null;

      quoteForm.querySelectorAll('[required]').forEach(function (field) {
        var ok = field.value.trim() !== '';
        if (ok && field.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        field.setAttribute('aria-invalid', String(!ok));
        if (!ok && !invalid) invalid = field;
      });

      if (invalid) {
        status.className = 'form-status is-error';
        status.textContent = 'Please complete the highlighted fields.';
        invalid.focus();
        return;
      }

      status.className = 'form-status is-ok';
      status.textContent =
        'Thank you — your enquiry is ready to send. Connect this form to your CRM endpoint to deliver it.';
      quoteForm.querySelectorAll('[aria-invalid]').forEach(function (f) {
        f.removeAttribute('aria-invalid');
      });
    });
  }
})();
