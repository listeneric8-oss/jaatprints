/* =========================================================
   JaatPrints — site behaviour
   ========================================================= */
(function () {
  'use strict';

  /* ---- CONFIG: change these two lines when you go live ---- */
  var WA_NUMBER = '919355993877';        // WhatsApp number, country code, no '+'
  var SHOP_NAME = 'JaatPrints';

  var INR = function (n) {
    return '₹' + Math.round(n).toLocaleString('en-IN');
  };
  /* unit rates can be under a rupee (₹0.80 a pamphlet), so keep the paise */
  var RATE = function (n) {
    return n < 10 ? '₹' + n.toFixed(2) : INR(n);
  };
  var wa = function (text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  };

  /* =======================================================
     1. PRODUCT CATALOGUE
     mode 'area' -> priced per sq.ft   |  mode 'qty' -> per piece / per set
     ======================================================= */
  var PRODUCTS = [
    {
      id: 'flex', cat: 'outdoor', span: 8,
      name: 'Flex Banner & Hoarding',
      img: 'assets/img/p-flex.jpg',
      alt: 'Printed fabric banners hanging outdoors',
      desc: 'Star-grade 440 GSM flex for shop fronts, highway hoardings and event backdrops. Eyelets and rope included free.',
      specs: ['440 GSM star flex', '1440 DPI', 'Free eyelets', 'Any size'],
      mode: 'area', rate: 12, unit: 'sq.ft', min: 350,
      price: 'from ₹12 / sq.ft'
    },
    {
      id: 'led', cat: 'outdoor', span: 4,
      name: 'LED Boards & Signage',
      img: 'assets/img/p-led.jpg',
      alt: 'Glowing neon style sign board on a wall',
      desc: 'Acrylic glow-sign boards, 3D LED letters and backlit ACP signage — fabricated, wired and installed by our crew.',
      specs: ['Acrylic + ACP', '3D letters', '2 yr warranty', 'Installation'],
      mode: 'area', rate: 450, unit: 'sq.ft', min: 4500,
      price: 'from ₹450 / sq.ft'
    },
    {
      id: 'cards', cat: 'office', span: 4,
      name: 'Visiting Cards',
      img: 'assets/img/p-cards.jpg',
      alt: 'Two blank visiting cards on a pastel background',
      desc: 'Thick 300 GSM card with matte, gloss or velvet lamination. Spot UV and foiling available on request.',
      specs: ['300 GSM', 'Matte / Gloss', 'Spot UV', '24 hr'],
      mode: 'qty', rate: 0.42, unit: 'card', min: 299, step: 500,
      price: 'from ₹299 / 1000'
    },
    {
      id: 'letterhead', cat: 'office', span: 4,
      name: 'Letterheads & Envelopes',
      img: 'assets/img/p-letterhead.jpg',
      alt: 'Embossed logo printed on premium paper',
      desc: 'A4 bond-paper letterheads, bill books and branded envelopes. Single colour to full CMYK.',
      specs: ['100 GSM bond', 'A4 / A5', 'Offset', 'Bulk rate'],
      mode: 'qty', rate: 1.49, unit: 'sheet', min: 745, step: 500,
      price: 'from ₹1.49 / sheet'
    },
    {
      id: 'stickers', cat: 'promo', span: 4,
      name: 'Stickers & Labels',
      img: 'assets/img/p-stickers.jpg',
      alt: 'Pile of printed stickers on a yellow surface',
      desc: 'Die-cut vinyl and chromo labels — waterproof, sun-resistant and cut to any shape you draw.',
      specs: ['Vinyl / Chromo', 'Die-cut', 'Waterproof', 'Any shape'],
      mode: 'qty', rate: 3, unit: 'sticker', min: 300, step: 100,
      price: 'from ₹3 / piece'
    },
    {
      id: 'vinyl', cat: 'outdoor', span: 4,
      name: 'Vinyl Printing',
      img: 'assets/img/p-vinyl.jpg',
      alt: 'Vehicle finished in a printed vinyl wrap',
      desc: 'Cast vinyl for vehicle wraps, glass frosting, wall graphics and floor decals. Laminated against UV.',
      specs: ['Cast vinyl', 'UV laminate', 'Vehicle wrap', 'Glass film'],
      mode: 'area', rate: 35, unit: 'sq.ft', min: 700,
      price: 'from ₹35 / sq.ft'
    },
    {
      id: 'poster', cat: 'promo', span: 4,
      name: 'Posters & Pamphlets',
      img: 'assets/img/p-poster.jpg',
      alt: 'Wall covered with printed posters',
      desc: 'Art-paper posters and bulk pamphlets for admissions, offers and campaigns. Rates drop hard above 5,000.',
      specs: ['130 GSM art', 'A3 / A4', 'CMYK offset', 'Bulk slab'],
      mode: 'qty', rate: 0.8, unit: 'piece', min: 400, step: 500,
      price: 'from ₹0.80 / piece'
    },
    {
      id: 'standee', cat: 'promo', span: 4,
      name: 'Standee & Canopy',
      img: 'assets/img/p-standee.jpg',
      alt: 'Exhibition hall with branded stalls and banners',
      desc: 'Roll-up standees with carry bag, plus 10 × 10 ft printed canopies and promo tables for events.',
      specs: ['6 × 3 ft roll-up', 'Carry bag', '10 × 10 canopy', 'Same week'],
      mode: 'qty', rate: 1100, unit: 'standee', min: 1100, step: 1,
      price: 'from ₹1,100 each'
    },
    {
      id: 'stamp', cat: 'office', span: 6,
      name: 'Rubber Stamps',
      img: 'assets/img/p-stamp.jpg',
      alt: 'Hand holding a notebook marked with a custom stamp',
      desc: 'Self-inking and pre-inked stamps, round seals and date stamps. Most are ready the same day.',
      specs: ['Self-ink', 'Pre-ink', 'Round seal', 'Same day'],
      mode: 'qty', rate: 149, unit: 'stamp', min: 149, step: 1,
      price: 'from ₹149 each'
    },
    {
      id: 'frame', cat: 'promo', span: 6,
      name: 'Photo Frames',
      img: 'assets/img/p-frame.jpg',
      alt: 'Gallery wall of framed pictures',
      desc: 'Printed and mounted photo frames in acrylic, wood and synthetic moulding — any size, cut in-house.',
      specs: ['Acrylic / Wood', 'Custom size', 'Mounted', 'Gift packing'],
      mode: 'qty', rate: 399, unit: 'frame', min: 399, step: 1,
      price: 'from ₹399 each'
    }
  ];

  /* bulk discount slabs for per-piece items */
  function slab(qty) {
    if (qty >= 10000) return 0.72;
    if (qty >= 5000) return 0.8;
    if (qty >= 2000) return 0.88;
    if (qty >= 1000) return 0.94;
    return 1;
  }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* =======================================================
     2. PRODUCT GRID
     ======================================================= */
  var grid = $('#grid');
  if (grid) {
    grid.innerHTML = PRODUCTS.map(function (p) {
      var cls = 'card card--s' + (p.span || 4);
      var catLabel = p.cat === 'outdoor' ? 'Outdoor' : p.cat === 'office' ? 'Stationery' : 'Promo';
      return '' +
        '<article class="' + cls + ' reveal" data-cat="' + p.cat + '">' +
          '<div class="card__img"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"></div>' +
          '<span class="card__tag">' + catLabel + '</span>' +
          '<span class="card__price">' + p.price + '</span>' +
          '<div class="card__body">' +
            '<h3>' + p.name + '</h3>' +
            '<p class="card__d">' + p.desc + '</p>' +
            '<ul class="card__specs">' + p.specs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
            '<a class="card__go" href="#quote" data-prod="' + p.id + '">Estimate this &rarr;</a>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  /* filters */
  $$('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      $$('.chip').forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      $$('.card').forEach(function (card) {
        card.classList.toggle('is-out', f !== 'all' && card.dataset.cat !== f);
      });
    });
  });

  /* clicking "Estimate this" preloads the calculator */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-prod]');
    if (!a) return;
    var sel = $('#cProd');
    if (sel) { sel.value = a.dataset.prod; sel.dispatchEvent(new Event('change')); }
  });

  /* =======================================================
     3. ESTIMATE CALCULATOR
     ======================================================= */
  var cProd = $('#cProd'), cW = $('#cW'), cH = $('#cH'), cQ = $('#cQ'),
      areaRow = $('#areaRow'), qtyRow = $('#qtyRow'),
      cOut = $('#cOut'), cSub = $('#cSub'), cWa = $('#cWa');

  if (cProd) {
    cProd.innerHTML = PRODUCTS.map(function (p) {
      return '<option value="' + p.id + '">' + p.name + '</option>';
    }).join('');

    var fProd = $('#fProd');
    if (fProd) {
      fProd.innerHTML = PRODUCTS.map(function (p) {
        return '<option value="' + p.name + '">' + p.name + '</option>';
      }).join('') + '<option value="Something else">Something else</option>';
    }

    var current = function () {
      return PRODUCTS.filter(function (p) { return p.id === cProd.value; })[0] || PRODUCTS[0];
    };

    var compute = function () {
      var p = current();
      var isArea = p.mode === 'area';
      areaRow.hidden = !isArea;
      qtyRow.hidden = isArea;

      var total, detail, waLine;

      if (isArea) {
        var w = Math.max(1, parseFloat(cW.value) || 0);
        var h = Math.max(1, parseFloat(cH.value) || 0);
        var area = w * h;
        total = Math.max(p.min, area * p.rate);
        detail = area.toFixed(1) + ' sq.ft × ' + RATE(p.rate) + '/sq.ft';
        if (area * p.rate < p.min) detail += '  ·  minimum ' + INR(p.min);
        waLine = p.name + ' — ' + w + ' × ' + h + ' ft (' + area.toFixed(1) + ' sq.ft)';
      } else {
        var q = Math.max(1, parseInt(cQ.value, 10) || 0);
        var d = slab(q);
        total = Math.max(p.min, q * p.rate * d);
        detail = q.toLocaleString('en-IN') + ' × ' + RATE(p.rate) + '/' + p.unit;
        if (d < 1) detail += '  ·  ' + Math.round((1 - d) * 100) + '% bulk off';
        if (q * p.rate * d < p.min) detail += '  ·  minimum ' + INR(p.min);
        waLine = p.name + ' — ' + q.toLocaleString('en-IN') + ' ' + p.unit + 's';
      }

      cOut.textContent = INR(total);
      cSub.textContent = detail + '  ·  + 18% GST';
      cWa.href = wa(
        'Hi ' + SHOP_NAME + ', I would like a quote.\n\n' +
        waLine + '\nYour site estimate: ' + INR(total) + ' (before GST)\n\n' +
        'Please confirm the final rate and delivery time.'
      );
    };

    ['change', 'input'].forEach(function (ev) {
      cProd.addEventListener(ev, compute);
      cW.addEventListener(ev, compute);
      cH.addEventListener(ev, compute);
      cQ.addEventListener(ev, compute);
    });
    compute();
  }

  /* =======================================================
     4. CONTACT FORM -> WHATSAPP
     ======================================================= */
  var form = $('#form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fine = $('#formFine');
      var name = $('#fName'), phone = $('#fPhone');
      var bad = false;

      [name, phone].forEach(function (el) {
        var empty = !el.value.trim();
        el.classList.toggle('err', empty);
        if (empty) bad = true;
      });
      var digits = phone.value.replace(/\D/g, '');
      if (!bad && digits.length < 10) { phone.classList.add('err'); bad = true; }

      if (bad) {
        fine.textContent = 'Please add your name and a 10-digit phone number.';
        fine.className = 'form__fine bad';
        return;
      }

      fine.textContent = 'Opening WhatsApp…';
      fine.className = 'form__fine ok';

      var msg = 'Hi ' + SHOP_NAME + ', I need a quote.\n\n' +
        'Name: ' + name.value.trim() + '\n' +
        'Phone: ' + phone.value.trim() + '\n' +
        'Product: ' + $('#fProd').value + '\n' +
        'Details: ' + ($('#fMsg').value.trim() || '—');

      window.open(wa(msg), '_blank', 'noopener');
    });
  }

  /* generic WhatsApp links */
  var hello = wa('Hi ' + SHOP_NAME + ', I would like to ask about printing.');
  ['#waFab', '#waFoot'].forEach(function (s) {
    var el = $(s);
    if (el) { el.href = hello; el.target = '_blank'; el.rel = 'noopener'; }
  });

  /* =======================================================
     5. ACCORDION
     ======================================================= */
  $$('.acc__i button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var open = item.classList.contains('is-open');
      $$('.acc__i').forEach(function (i) {
        i.classList.remove('is-open');
        $('button', i).setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* =======================================================
     6. TESTIMONIAL SLIDER
     ======================================================= */
  var qs = $$('.q'), dots = $('#qDots'), qi = 0, qTimer;
  if (qs.length && dots) {
    dots.innerHTML = qs.map(function (_, i) {
      return '<b class="' + (i === 0 ? 'is-on' : '') + '" data-i="' + i + '"></b>';
    }).join('');

    var show = function (n) {
      qi = (n + qs.length) % qs.length;
      qs.forEach(function (q, i) { q.classList.toggle('is-on', i === qi); });
      $$('b', dots).forEach(function (d, i) { d.classList.toggle('is-on', i === qi); });
    };
    var auto = function () { clearInterval(qTimer); qTimer = setInterval(function () { show(qi + 1); }, 6500); };

    $('#qNext').addEventListener('click', function () { show(qi + 1); auto(); });
    $('#qPrev').addEventListener('click', function () { show(qi - 1); auto(); });
    dots.addEventListener('click', function (e) {
      if (e.target.dataset.i) { show(+e.target.dataset.i); auto(); }
    });
    auto();
  }

  /* =======================================================
     7. LIGHTBOX
     ======================================================= */
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  if (lb) {
    $$('.gal__i').forEach(function (fig) {
      fig.addEventListener('click', function () {
        var img = $('img', fig), cap = $('figcaption', fig);
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCap.textContent = cap ? cap.textContent : '';
        lb.classList.add('is-on');
        lb.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });
    var close = function () {
      lb.classList.remove('is-on');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    $('#lbX').addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* =======================================================
     8. NAV, SCROLL BAR, REVEALS, COUNTERS, MARQUEES
     ======================================================= */
  var burger = $('#burger'), links = $('#navLinks'), nav = $('#nav');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', links).forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var bar = $('#scrollBar');
  var onScroll = function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* duplicate marquee content so the loop is seamless */
  ['#ticker', '#marq'].forEach(function (s) {
    var t = $(s);
    if (t) t.innerHTML += t.innerHTML;
  });

  /* counters */
  var runCount = function (el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = null;
    var tick = function (ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1400, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* reveal on scroll */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        $$('[data-count]', en.target).forEach(runCount);
        if (en.target.hasAttribute('data-count')) runCount(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    $$('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = ((i % 5) * 60) + 'ms';
      io.observe(el);
    });

    /* safety net: if the observer never fires (hidden tab, background render,
       restored scroll position), reveal anything already on screen */
    var sweep = function () {
      $$('.reveal:not(.is-in)').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add('is-in');
          $$('[data-count]', el).forEach(runCount);
          io.unobserve(el);
        }
      });
    };
    window.addEventListener('load', function () { setTimeout(sweep, 400); });
    window.addEventListener('scroll', sweep, { passive: true });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    $$('[data-count]').forEach(runCount);
  }

  var yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
