$(function () {
  // ---- Settings you can tweak -------------------------------------------
  var TAGLINE_FOLLOW = .25;   // how long the tagline follows the page before it lets go: higher = it stays in view longer, 0 = no extra follow
  var TYPE_START = 1;   // typewriter paragraph: starts typing when the top of the paragraph is this far down the window (.9 = 90% of the way down)...
  var TYPE_HEAD_START = 90;  // letters: the typing begins this many letters sooner, at the same pace
  var TYPE_SLOWER = 1.15;  // 1 = the old pace, 1.15 = 15% more scrolling for the same text
  var TYPE_END = -.05;   // ...and has finished typing when its top is this far down (-.05 = just above the top of the window; lower = slower)
  var LETTER_SCROLL = 8;  // letter tester: how far you scroll for each letter, in vw, at a normal pace. The page is locked in place for 26 of these (A to Z)
  var FAST_FROM = 100;    // letter tester: scrolling faster than this (vw per second) starts to speed the letters up...
  var FAST_FULL = 400;    // ...and at this speed they are going FAST_GAIN times quicker
  var FAST_GAIN = 4;      // how many times quicker the letters go when someone flies through it (1 = never speeds up)
  var MORPH = 38;       // how far you scroll, in vw (1% of the window width), while the first layout changes into the second. Past this the page is the finished second layout
  var MAX_W = 1440;     // the hero never gets wider than this; it also shrinks on short windows so Pitch can sit in the middle. The top and bottom lines always stretch to the sides
  var PHONE_PAD = 7;    // phones only: extra space (in hero units) between the credits and each dotted line
  var HERO_SHIFT = 100; // moves the whole hero down this many pixels from the middle of the window (negative = up)
  var WEIGHTS = [300, 400, 500, 600, 700];  // light, regular, medium, semibold, bold
  // -----------------------------------------------------------------------

  // The two layouts, in vw (1% of the window width), measured from your two PDFs.
  // A = first layout (Desktop - 17), B = second layout (Desktop - 18). y is the distance from the top of the page.
  var A = { tag: 17.25, tagScale: .5, top: 29, bot: 68.5, ly: 49, size: 23.5, lx: [21, 35.5, 50, 64.5, 79], content: 0 };
  var B = { tag: 18.5, tagScale: 1, top: 43, bot: 73.25, ly: 58.5, size: 18.5, lx: [12, 31, 50, 69, 88], content: 55 };
  var BASE = $.extend({}, A);   // the desktop layout, kept so phones can change A and go back
  var DOT = { diameter: 1, bar: .5, count: 27 };   // big dots at the start, a .5vw thick bar at the end

  var $win = $(window), $content = $('.content'), $tag = $('.tagline'),
      $dots = $('.dots'), $cells = $('.cells'), $vl = $('.vl'), $fly = $('.fly'), $page = $('.page');
  var u = Math.min(document.documentElement.clientWidth, MAX_W) / 100, last = {}, ticking = false, lastW = $win.width() + 'x' + $win.height();
  var $about = $('.about'), chars = [], shown = 0, type = { start: 0, end: 1 };
  var $tester = $('.tester'), $tstage = $('.tester-stage'), $gUpper = $('.g-upper'), $gLower = $('.g-lower'), $gDigit = $('.g-digit');
  var T = { top: 0, D: 1, stageH: 1 };
  var prog = 0, extra = 0, prevS = null, prevT = 0, listMode = false, menuOpen = false;
  var ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', DIGITS = '1234567890';
  var NAMES = ['Light', 'Regular', 'Medium', 'Semibold', 'Bold'], chosen = 0;
  var reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Typewriter paragraph: turn it into one span per letter. Letters are hidden, not removed, so the layout never shifts.
  (function () {
    var text = $about.text().replace(/\s+/g, ' ').trim();
    $about.attr('aria-label', text).empty();
    for (var i = 0; i < text.length; i++) {
      var span = document.createElement('span');
      span.className = 'ch';
      span.textContent = text.charAt(i);
      $about[0].appendChild(span);
      chars.push(span);
    }
  })();

  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function seg(p, a, b) { return clamp((p - a) / (b - a)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // Only touch the page when a value actually changed (less repainting, less jitter)
  function put(key, $el, prop, val) {
    if (last[key] !== val) { last[key] = val; $el.css(prop, val); }
  }

  function update() {
    var s = Math.max(0, $win.scrollTop());           // ordinary scrolling, nothing eased or smoothed

    // The change from the first layout to the second runs in a straight line with the scroll. Everything in the page
    // moves to its final spot over the same stretch, but by different amounts: the content has the furthest to go
    // (it ends up below Pitch), the lines and letters much less. That difference is the parallax.
    var p = clamp(s / (MORPH * u));
    var L = p;                  // positions: tagline, lines, letters and content move to their new places
    var G = seg(p, .1, .8);     // the letters' size and weight
    var m = seg(p, .4, 1);      // the dots close up into bars
    var drop = seg(p, .55, 1);  // the dividers drop

    // Content: moves down the page, from inside the dotted frame to below the finished row
    put('content', $content, 'transform', 'translate3d(0,' + (lerp(A.content, B.content, L) * u).toFixed(2) + 'px,0)');

    // Tagline: grows to double size as it settles into its second position. It also lags behind the page for a
    // while (a bump that starts at nothing and ends at nothing), so it follows the scroll for longer before letting go.
    var tagY = lerp(A.tag, B.tag, L) + TAGLINE_FOLLOW * MORPH * Math.sin(Math.PI * p);
    put('tag', $tag, 'transform',
      'translate3d(-50%,' + (tagY * u).toFixed(2) + 'px,0) translateY(-50%) scale(' + lerp(A.tagScale, B.tagScale, L).toFixed(4) + ')');

    // The two dotted lines: the top one moves down a little, the bottom one drifts to the bottom bar
    var yTop = lerp(A.top, B.top, L) * u, yBot = lerp(A.bot, B.bot, L) * u, hDot = 2 * u;   // the strip is twice the dot size (see .dots in style.css)
    put('dTop', $dots.eq(0), 'transform', 'translate3d(0,' + (yTop - hDot / 2).toFixed(2) + 'px,0)');
    put('dBot', $dots.eq(1), 'transform', 'translate3d(0,' + (yBot - hDot / 2).toFixed(2) + 'px,0)');

    // The dots close up into one solid line (no fading)
    var step = Math.round(m * 60) / 60;               // 60 steps is smooth enough and avoids needless repaints
    if (step >= 1) {
      put('dotbg', $dots, 'background-image', 'linear-gradient(var(--ink),var(--ink))');
      put('dotsize', $dots, 'background-size', '100% ' + (DOT.bar * u).toFixed(2) + 'px');
    } else {
      var r = lerp(DOT.diameter / 2, DOT.bar / 2, step) * u;
      var tile = lerp(100 * u / DOT.count, DOT.bar * u, step);
      put('dotbg', $dots, 'background-image', 'radial-gradient(circle,var(--ink) ' + r.toFixed(2) + 'px,transparent ' + (r + .5).toFixed(2) + 'px)');
      put('dotsize', $dots, 'background-size', tile.toFixed(2) + 'px ' + hDot.toFixed(2) + 'px');
    }

    // Dividers hang between the two lines and drop from the top one
    put('cellsT', $cells, 'transform', 'translate3d(0,' + yTop.toFixed(2) + 'px,0)');
    put('cellsH', $cells, 'height', Math.max(0, yBot - yTop).toFixed(2) + 'px');
    put('vl', $vl, 'transform', 'scaleY(' + drop.toFixed(3) + ')');

    // Letters: spread out from the middle, shrink a little, and step from light up to bold
    var cy = lerp(A.ly, B.ly, L) * u, sc = lerp(1, B.size / A.size, G);
    var stage = Math.min(WEIGHTS.length - 1, Math.floor(G * WEIGHTS.length));
    $fly.each(function (i) {
      var $el = $(this);
      put('f' + i, $el, 'transform', 'translate3d(' + (lerp(A.lx[i], B.lx[i], L) * u + (document.documentElement.clientWidth - 100 * u) / 2).toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')');
      put('w' + i, $el.find('span'), 'font-weight', WEIGHTS[stage]);   // light > regular > medium > semibold > bold
    });

    // Typewriter paragraph: the more you scroll, the more letters have been typed
    var N = chars.length;
    var n = reduced ? N : Math.floor(clamp((s - type.start) / (type.end - type.start)) * N + 1e-6);
    if (n !== shown) {
      var i;
      if (n > shown) { for (i = shown; i < n; i++) chars[i].classList.add('on'); }
      else           { for (i = n; i < shown; i++) chars[i].classList.remove('on'); }
      shown = n;
    }

    // Letter tester: you are locked in place until you have been through the whole alphabet. The letters advance with
    // how far you scroll, a little slower than before, but if you scroll fast they speed up (by FAST_GAIN at most).
    // When they reach Z the lock ends right there, so a fast scroller is not made to wait. The numbers 1 to 9 then 0
    // are spread over the same progress, so each one stays longer and the 0 arrives together with the Z.
    var now = performance.now(), rel = s - T.top;
    if (!listMode) {
      if (rel <= 0) { prog = 0; extra = T.D; }
      else if (rel <= extra + .5) {                                         // pinned
        if (prevS !== null) {
          var from = Math.min(Math.max(prevS - T.top, 0), extra);
          var v = Math.abs(rel - from) / Math.max(1, now - prevT) * 1000 / u;   // scroll speed in vw per second
          var gain = reduced ? 1 : 1 + (FAST_GAIN - 1) * clamp((v - FAST_FROM) / (FAST_FULL - FAST_FROM));
          prog = clamp(prog + (rel - from) / T.D * gain);
        }
        extra = rel + (1 - prog) * T.D;                                     // the lock ends exactly when prog reaches 1
      } else { prog = 1; }                                                  // scrolled on past the lock
      put('track', $tester, 'height', (T.stageH + extra).toFixed(1) + 'px');
    } else {
      put('track', $tester, 'height', T.stageH.toFixed(1) + 'px');          // list view is never locked
    }
    prevS = s; prevT = now;

    var lastLetterAt = 25 / 26;                                             // when the Z arrives
    var li = Math.min(25, Math.floor(prog * 26));
    var di = prog >= lastLetterAt ? 9 : Math.min(8, Math.floor(prog / lastLetterAt * 9));
    if (li !== last.li) { last.li = li; $gUpper.text(ALPHA.charAt(li)); $gLower.text(ALPHA.charAt(li).toLowerCase()); }
    if (di !== last.di) { last.di = di; $gDigit.text(DIGITS.charAt(di)); }
  }

  // Weight picker above the letters. Collapsed by default: it shows the chosen weight, and clicking it lists the others.
  function renderWeights() {
    var $w = $('#weights').empty().toggleClass('open', menuOpen);
    var pts = menuOpen ? '1,5 5,1 9,5' : '1,1 5,5 9,1';
    var $btn = $('<button type="button" class="w-cur" aria-haspopup="listbox"></button>').attr('aria-expanded', menuOpen)
      .append($('<span></span>').text(NAMES[chosen]))
      .append('<svg class="ic" viewBox="0 0 10 6" aria-hidden="true"><polyline points="' + pts + '"/></svg>')
      .on('click', function (e) { e.stopPropagation(); menuOpen = !menuOpen; renderWeights(); });
    $w.append($btn);
    if (menuOpen) {
      var $ul = $('<ul role="listbox"></ul>');
      $.each(NAMES, function (i, name) {
        if (i === chosen) return;
        $ul.append($('<li></li>').append($('<button type="button"></button>').text(name).on('click', function (e) {
          e.stopPropagation(); chosen = i; menuOpen = false; renderWeights();
        })));
      });
      $w.append($ul);
    }
    $('.cells3').css('--w', WEIGHTS[chosen]);
  }
  renderWeights();
  $(document).on('click', function () { if (menuOpen) { menuOpen = false; renderWeights(); } });
  $(document).on('keydown', function (e) { if (e.key === 'Escape' && menuOpen) { menuOpen = false; renderWeights(); } });

  function refresh() {
    // Size: as wide as the window up to MAX_W, but also small enough that Pitch can sit in the middle of the window
    // with the tagline below the top bar and the bottom dotted line still on screen.
    var cw = document.documentElement.clientWidth, vh = window.innerHeight, navH = $('.nav').outerHeight();
    u = Math.min(cw, MAX_W) / 100;
    u = Math.min(u, (vh / 2 - navH) / 38, vh / 2 / 22);
    last = {}; $page.addClass('ready');
    document.documentElement.style.setProperty('--u', u + 'px');   // the CSS uses the same unit, measured without the scrollbar

    // At the start, the credits sit centered between the two dotted lines (the top and bottom of the framed area)
    var visibleH = ($content.outerHeight() - .67 * u) / u;                  // in vw, without the space under the last row
    // Phones: the credits are stacked, so the dotted lines spread out to frame them with room to spare,
    // the tagline sits the same distance above the top line, and the paragraph moves down below the credits.
    var phone = cw <= 640;
    A.top = phone ? A.ly - visibleH / 2 - PHONE_PAD : BASE.top;
    A.bot = phone ? A.ly + visibleH / 2 + PHONE_PAD : BASE.bot;
    A.tag = A.top - (BASE.top - BASE.tag);

    // The tagline grows as you scroll; on narrow windows it stops growing before it reaches the sides,
    // keeping the same side margin as the text below it.
    var lede = $('.lede')[0], side = lede ? lede.getBoundingClientRect().left : 16;
    B.tagScale = Math.min(1, (cw - 2 * side) / $tag[0].offsetWidth);

    // Move the whole hero up or down so the word Pitch starts out in the middle of the window.
    // Phones: instead, the tagline through the bottom dotted line sits in the middle of the space under the top bar.
    var heroY = phone ? (navH + vh) / 2 - (A.tag + A.bot) / 2 * u : vh / 2 - A.ly * u + HERO_SHIFT;
    $page.css('margin-top', Math.round(heroY) + 'px');
    if (phone) {
      var aboutTop = 32 + B.content + visibleH + 14;
      $about.css('top', aboutTop * u + 'px');
      $page.css('height', (aboutTop * u + $about.outerHeight() + 16 * u) + 'px');
    } else {
      $about.css('top', ''); $page.css('height', '');
    }
    A.content = (A.top + A.bot) / 2 - visibleH / 2 - 32;                 // 32 is where the block sits in the page

    // letter tester: the page is locked for 26 letters' worth of scrolling, and the lock ends when you reach Z
    T.D = 26 * LETTER_SCROLL * u;
    T.stageH = $tstage.outerHeight();
    T.top = $tester.offset().top;
    var rel = $win.scrollTop() - T.top;
    extra = T.D; prog = listMode ? prog : (rel <= 0 ? 0 : clamp(rel / T.D)); prevS = null;

    // scroll positions where the paragraph starts and finishes typing
    var vh = $win.height(), top = $about.offset().top;
    var max = Math.max(0, document.documentElement.scrollHeight - vh);
    type.start = top - TYPE_START * vh;
    type.end = Math.min(top - TYPE_END * vh, max);        // always finishes by the bottom of the page
    if (type.end <= type.start + 1) type.end = type.start + 1;
    type.end = type.start + (type.end - type.start) * TYPE_SLOWER;
    var shift = TYPE_HEAD_START * (type.end - type.start) / Math.max(1, chars.length);   // the scroll distance of that many letters
    type.start -= shift; type.end -= shift;
    update();
  }

  // One update per frame, no matter how many scroll events arrive
  $win.on('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; update(); });
  });

  var resizeTimer;
  $win.on('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { var w = $win.width(), hh = $win.height(), prev = String(lastW).split('x');
      if (String(w) !== prev[0] || Math.abs(hh - (+prev[1] || 0)) > 150) { lastW = w + 'x' + hh; refresh(); }   // ignore small height changes from a phone's address bar
    }, 120);
  });
  $win.on('load', refresh);
  refresh();

  // Make sure every weight of the font is ready before it is needed
  if (document.fonts && document.fonts.load) {
    Promise.all($.map(WEIGHTS, function (w) { return document.fonts.load(w + ' 1em "Test Pitch"'); }))
      .then(refresh, refresh);
  }
});

// Serif / Sans switch in the top bar: Sans turns all of the text into Pitch Sans
$(function () {
  var $html = $(document.documentElement);
  function setSans(on) {
    $html.toggleClass('is-sans', on);
    try { localStorage.setItem('pitchSans', on ? '1' : '0'); } catch (e) {}
    $(window).trigger('resize');   // the text changed width, so re-measure
  }
  $('.n-sans').on('click', function (e) { e.preventDefault(); setSans(true); });
  $('.n-serif').on('click', function (e) { e.preventDefault(); setSans(false); });
  try { if (localStorage.getItem('pitchSans') === '1') setSans(true); } catch (e) {}
});

// Typing section: type in the box; the menu sets the weight and the sliders set size, leading and letter spacing.
// Size and leading are in pixels at a 1440px wide window and scale with the window like the rest of the page.
$(function () {
  var $type = $('#type'), $sel = $('#tsel'), $list = $sel.find('.tsel-list');
  var WEIGHTS = [['Light', 300], ['Regular', 400], ['Medium', 500], ['Semibold', 600], ['Bold', 700]];
  var current = 'Medium';

  // the open menu lists every weight except the one already chosen
  function renderList() {
    $list.empty();
    $.each(WEIGHTS, function (i, w) {
      if (w[0] === current) return;
      $('<li><button type="button"></button></li>').find('button').text(w[0]).attr('data-w', w[1]).end().appendTo($list);
    });
  }
  function setOpen(open) {
    $sel.toggleClass('open', open);
    $list.prop('hidden', !open);
    $sel.find('.tsel-btn').attr('aria-expanded', open ? 'true' : 'false');
  }
  $sel.find('.tsel-btn').on('click', function (e) { e.stopPropagation(); setOpen(!$sel.hasClass('open')); });
  $list.on('click', 'button', function (e) {
    e.stopPropagation();
    current = $(this).text();
    $('#tselLabel').text(current);
    $type.css('--w', $(this).attr('data-w'));
    renderList();
    setOpen(false);
  });
  $(document).on('click', function (e) { if (!$(e.target).closest('#tsel').length) setOpen(false); });

  // Sliders, set up the way most foundry type testers work today:
  //   Size     in pixels (at a 1440px wide window), 8 to 300. The slider moves on a curve, so small sizes get fine control.
  //   Leading  as a percentage of the size (120 = 1.2 line height), so lines never crash into each other at big sizes.
  //   Spacing  in thousandths of an em, like tracking in InDesign or Figma (-100 to 300; below 0 it tightens three times as fast).
  // Every number can also be clicked and typed over.
  var SIZE_MIN = 8, SIZE_MAX = 300;
  function sizeFromSlider(t) { return Math.round(SIZE_MIN * Math.pow(SIZE_MAX / SIZE_MIN, t / 1000)); }
  function sliderFromSize(v) { return Math.round(1000 * Math.log(v / SIZE_MIN) / Math.log(SIZE_MAX / SIZE_MIN)); }

  var CTRL = {
    size:  { $r: $('#tSize'),  $n: $('#tSizeNum'),  min: SIZE_MIN, max: SIZE_MAX, apply: function (v) { $type.css('--size', v); },
             toSlider: sliderFromSize, fromSlider: sizeFromSlider },
    lead:  { $r: $('#tLead'),  $n: $('#tLeadNum'),  min: 25,  max: 200, apply: function (v) { $type.css('--lead', v / 100); } },
    // spacing: below 0 each step counts three times, so -100 (the lowest) spaces the letters as tightly as -300 would
    space: { $r: $('#tSpace'), $n: $('#tSpaceNum'), min: -100, max: 300, apply: function (v) { $type.css('--space', v < 0 ? v * 3 : v); } }
  };

  function setValue(c, v, fromSlider) {
    v = Math.max(c.min, Math.min(c.max, Math.round(v)));
    c.$n.val(v).css('width', String(v).length + 'ch');   // the number box is exactly as wide as the number, so the 11px gap holds
    if (!fromSlider) c.$r.val(c.toSlider ? c.toSlider(v) : v);
    c.apply(v);
  }

  $.each(CTRL, function (key, c) {
    c.$r.on('input', function () { setValue(c, c.fromSlider ? c.fromSlider(+this.value) : +this.value, true); });
    c.$n.on('input', function () {                       // live while typing, as long as it is a number in range
      var v = parseInt(this.value, 10);
      this.style.width = Math.max(1, this.value.length) + 'ch';
      if (!isNaN(v) && v >= c.min && v <= c.max) { c.$r.val(c.toSlider ? c.toSlider(v) : v); c.apply(v); }
    });
    c.$n.on('change blur', function () {                 // tidy up when done: out-of-range numbers snap to the nearest limit
      var v = parseInt(this.value, 10);
      setValue(c, isNaN(v) ? +c.$n.attr('value') : v);
    });
    c.$n.on('keydown', function (e) {                    // arrow keys nudge the number, Enter finishes
      if (e.which === 13) { this.blur(); }
      if (e.which === 38 || e.which === 40) {
        e.preventDefault();
        var v = parseInt(this.value, 10) || 0;
        setValue(c, v + (e.which === 38 ? 1 : -1) * (e.shiftKey ? 10 : 1));
      }
    });
    c.$n.on('click', function (e) { e.preventDefault(); this.select(); });
    setValue(c, +c.$n.attr('value'));
  });

  // alignment buttons: left, justified or centred
  $('#tAlign').on('click', 'button', function () {
    $(this).addClass('on').attr('aria-pressed', 'true').siblings().removeClass('on').attr('aria-pressed', 'false');
    $type.css('--align', $(this).data('align'));
  });

  // clicking anywhere in the box puts the cursor at the end of the text
  $type.find('.type-box').on('mousedown', function (e) {
    if (e.target.id === 'typeText') return;
    e.preventDefault();
    var el = document.getElementById('typeText'), r = document.createRange(), sel = window.getSelection();
    el.focus();
    r.selectNodeContents(el); r.collapse(false);
    sel.removeAllRanges(); sel.addRange(r);
  });

  renderList();
});

// Meanings: the photos fill in one at a time in reading order, tied directly to your scroll:
// row 1 left to right, then row 2 left to right, and so on. Scrolling back up takes them away in reverse.
// Each row fills while it passes the middle of the window: it is half full when it sits right in the middle,
// and it finishes just as the next row starts. No timer: how far you've scrolled decides exactly which photos are on.
// Where each row is gets read fresh on every scroll, so it stays right even if the page above changes height
// (fonts loading, switching to Sans, the hero settling).
$(function () {
  var $win = $(window), $sec = $('#meanings');
  if (!$sec.length) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var LOWER = 150;     // the "middle" a row is half full at, in px below the actual middle of the window
  var rows = [];       // each row: its element, and its photos with how far along the row they sit

  // work out the order of the photos (only changes when the window is resized)
  function measure() {
    var $rows = $sec.find('.m-row'), vw = window.innerWidth;
    rows = [];
    $rows.each(function () {
      // the photos in this row, left to right (skipping any hidden at this size)
      var list = $(this).find('.m-item').filter(function () { return this.offsetParent !== null; }).get()
        .sort(function (a, b) { return a.getBoundingClientRect().left - b.getBoundingClientRect().left; });
      var seen = list.filter(function (el) { var b = el.getBoundingClientRect(); return b.right > 0 && b.left < vw; });
      if (!seen.length) return;
      var items = $.map(list, function (el, i) {
        // its place among the photos you can see (ones off the sides go with their neighbour)
        var k = seen.indexOf(el);
        if (k < 0) k = i === 0 ? 0 : seen.length - 1;
        return { el: el, f: (k + .5) / seen.length, on: null };   // f: 0..1 across the row; .5 is halfway
      });
      rows.push({ el: this, frame: $(this).find('.m-frame')[0], items: items });
    });
    update();
  }

  function update() {
    var line = window.innerHeight / 2 + LOWER;
    $.each(rows, function (r, row) {
      var box = row.frame.getBoundingClientRect(), mid = box.top + box.height / 2;     // middle of this row's photos, right now
      // how much scroll each row gets: the distance to the next row (the last row reuses the one before)
      var other = rows[r + 1] || rows[r - 1];
      var span = Math.abs(other.frame.getBoundingClientRect().top - box.top);
      $.each(row.items, function (i, it) {
        var on = mid <= line - span * (it.f - .5);         // on once the row has risen far enough past the line
        if (on !== it.on) { it.on = on; it.el.classList.toggle('on', on); }
      });
    });
  }

  $sec.addClass('m-anim');
  $win.on('scroll', update).on('resize load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
});

// Footer: the credits start in the space above PITCH. That space is as tall as the credits plus the gap above PITCH,
// so it is measured here (the credits' height changes with the window size and the font).
$(function () {
  var $room = $('.foot-room'), $cols = $('.foot-cols');
  if (!$room.length) return;
  function measure() {
    var gap = window.innerWidth * .1825;                 // 18.25vw: the gap between the credits and PITCH
    $room.css('--room', $cols.outerHeight() + gap + 'px');
  }
  $(window).on('resize load', measure);
  $('.n-serif,.n-sans,.m-serif,.m-sans').on('click', function () { setTimeout(measure, 50); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
});

// Footer typewriter: the About, Credits and Try text appears one word at a time as you scroll down to the bottom of the page,
// all three together at the same pace, each column starting OFFSET words after the one before it. Scrolling back up un-types it. Tied directly to the scroll, no timer.
$(function () {
  var TYPE_FROM = .75;    // starts when the top of the credits is 75% of the way down the window
  var OFFSET = 2;         // each column starts this many words after the column to its left (2 words is about 10 letters)
  var TYPE_DONE = .15;    // finished when you're this much of a window height away from the very bottom of the page

  var $win = $(window), $cols = $('.foot-cols'), $room = $('.foot-room'), letters = [], groups = [], longest = 1, shown = -1;
  if (!$cols.length) return;

  // turn each paragraph into one span per word (the link keeps working: its word goes inside it)
  function split(node) {
    $.each($.makeArray(node.childNodes), function (i, child) {
      if (child.nodeType === 3) {
        var parts = child.nodeValue.replace(/\s+/g, ' ').split(/( )/), frag = document.createDocumentFragment();
        $.each(parts, function (k, part) {
          if (!part) return;
          if (part === ' ') { frag.appendChild(document.createTextNode(' ')); return; }   // spaces stay as they are
          var span = document.createElement('span');
          span.className = 'ch';
          span.textContent = part;
          frag.appendChild(span);
          letters.push(span);
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1) {
        split(child);
      }
    });
  }
  $cols.find('p').each(function () {
    this.setAttribute('aria-label', $(this).text().replace(/\s+/g, ' ').trim());
    var first = letters.length;
    split(this);
    groups.push(letters.slice(first));                 // this paragraph's words
    longest = Math.max(longest, letters.length - first + OFFSET * (groups.length - 1));   // steps until this one is done
  });

  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $.each(letters, function (i, el) { el.classList.add('on'); });
    return;
  }

  var STACK_FROM = .7;    // phones (columns stacked): each paragraph starts when its own top is 70% of the way down the screen...
  var STACK_DONE = .3;    // ...and has finished when its top is 30% of the way down (or by the bottom of the page)

  function update() {
    var vh = window.innerHeight, y = $win.scrollTop();
    var ps = $cols.find('p'), stacked = ps.length > 1 && Math.abs(ps[1].getBoundingClientRect().top - ps[0].getBoundingClientRect().top) > 10;

    // Phones: the columns sit one under another, so each one types as it comes into view, on its own
    if (stacked) {
      var maxY = document.documentElement.scrollHeight - vh;
      $.each(groups, function (g, list) {
        var top = ps[g].getBoundingClientRect().top + y;
        var to = Math.min(top - vh * STACK_DONE, maxY - 1), from = Math.min(top - vh * STACK_FROM, to - vh * .25);
        var k = Math.floor(Math.min(1, Math.max(0, (y - from) / (to - from))) * list.length + 1e-6);
        for (var i = 0; i < list.length; i++) list[i].classList.toggle('on', i < k);
      });
      shown = -1;
      return;
    }

    var startEl = ($room.is(':visible') ? $room : $cols)[0];               // where the credits start
    var from = startEl.getBoundingClientRect().top + y - vh * TYPE_FROM;
    var to = document.documentElement.scrollHeight - vh - vh * TYPE_DONE;
    if (to <= from) to = from + 1;
    // how far the typing has got; each column is OFFSET words behind the one to its left
    var n = Math.floor(Math.min(1, Math.max(0, (y - from) / (to - from))) * longest + 1e-6);
    if (n === shown) return;
    $.each(groups, function (g, list) {
      var k = Math.max(0, n - OFFSET * g);                 // words shown in this column
      for (var i = 0; i < list.length; i++) list[i].classList.toggle('on', i < k);
    });
    shown = n;
  }

  $win.on('scroll resize load', update);
  update();
});

// Monotype: the big letters (A B , Z) line up with the text beside them. The top of the A sits level with the top of
// the capitals on the text's first line, and the bottom of the Z sits on the text's last line. Measured from the
// actual letter shapes, so it holds at any window size, and again after the fonts load or Serif/Sans changes.
$(function () {
  var $col = $('.mono-glyphs'), $text = $('.mono-text');
  if (!$col.length || !$text.length) return;
  var ctx = document.createElement('canvas').getContext('2d');

  // the box the browser draws a piece of text in, plus that font's ascent and cap height
  function metrics(el) {
    var cs = getComputedStyle(el);
    ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    var m = ctx.measureText('H');
    return { ascent: m.fontBoundingBoxAscent, cap: m.actualBoundingBoxAscent };
  }
  function charBox(textNode, index) {
    var r = document.createRange();
    r.setStart(textNode, index); r.setEnd(textNode, index + 1);
    return r.getBoundingClientRect();
  }
  function textNodes(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.nodeValue.trim() ? 1 : 3; } });
    var list = [], n; while ((n = walker.nextNode())) list.push(n);
    return list;
  }

  function align() {
    $col.css({ top: '', gap: '' });
    if (getComputedStyle($col[0]).flexDirection !== 'column') return;      // phones: the letters sit in a row, nothing to line up

    // the text: top of the capitals on the first line, and the last line's baseline
    var tn = textNodes($text[0]), first = tn[0], last = tn[tn.length - 1];
    var tm = metrics($text.find('p')[0]);
    var lastText = last.nodeValue.replace(/\s+$/, '');
    var textTop = charBox(first, first.nodeValue.search(/\S/)).top + tm.ascent - tm.cap;
    var textBottom = charBox(last, lastText.length - 1).top + tm.ascent;

    // the big letters as they are now: top of the A and the baseline of the Z
    var spans = $col.children(), gm = metrics(spans[0]);
    var a = spans[0].firstChild, z = spans[spans.length - 1].firstChild;
    var aCap = ctx.measureText(a.nodeValue).actualBoundingBoxAscent;
    var glyphTop = charBox(a, 0).top + gm.ascent - aCap;
    var glyphBottom = charBox(z, 0).top + gm.ascent;

    // move the column so the A starts level with the text, and spread the gaps so the Z ends level with it
    var gap = parseFloat(getComputedStyle($col[0]).rowGap) || 0, gaps = spans.length - 1;
    var top = parseFloat(getComputedStyle($col[0]).top) + (textTop - glyphTop);
    var newGap = gap + ((textBottom - textTop) - (glyphBottom - glyphTop)) / gaps;
    $col.css({ top: top + 'px', gap: Math.max(0, newGap) + 'px' });
  }

  $(window).on('resize load', align);
  $('.n-serif,.n-sans,.m-serif,.m-sans').on('click', function () { setTimeout(align, 50); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);
  align();
});

// Menu: the button in the top right opens it over the page. The section you are on shows in black.
$(function () {
  var $html = $(document.documentElement), $btn = $('.burger'), $menu = $('#menu'), $links = $menu.find('.menu-list a');

  // the section in the middle of the window is the one you are on
  function markCurrent() {
    var mid = $(window).scrollTop() + window.innerHeight / 2, current = $links.first();
    $links.each(function () {
      var $sec = $('#' + $(this).data('sec'));
      if ($sec.length && $sec.offset().top <= mid) current = $(this);
    });
    $links.removeClass('on');
    current.addClass('on');
  }

  function setOpen(open) {
    if (open) markCurrent();
    $html.toggleClass('menu-open', open);
    $menu.attr('aria-hidden', open ? 'false' : 'true');
    $btn.attr('aria-expanded', open ? 'true' : 'false').attr('aria-label', open ? 'Close menu' : 'Menu');
  }

  $btn.on('click', function () { setOpen(!$html.hasClass('menu-open')); });

  // clicking anywhere in the menu that isn't a link (the empty space) closes it
  $menu.on('click', function (e) {
    if (!$(e.target).closest('a').length) setOpen(false);
  });
  $(document).on('keydown', function (e) { if (e.which === 27) setOpen(false); });

  // a section link closes the menu first, then jumps (the page can't scroll while the menu is open)
  $links.on('click', function (e) {
    e.preventDefault();
    var id = $(this).data('sec');
    setOpen(false);
    if (id === 'top') window.scrollTo(0, 0);
    else document.getElementById(id).scrollIntoView();
  });

  // Serif / Sans inside the menu (phones) work like the ones in the top bar
  $menu.find('.m-serif').on('click', function (e) { e.preventDefault(); $('.n-serif').trigger('click'); });
  $menu.find('.m-sans').on('click', function (e) { e.preventDefault(); $('.n-sans').trigger('click'); });
});

// Posters: each line of text holds its place on screen as you scroll (so it travels down the page),
// and stops once its top meets the top of the poster below it. The poster then slides up over it.
// Attention at every corner: the wide line drawing slides from right to left and its lines get thicker.
$(function () {
  var LINE_FROM = 1.5;      // line thickness when the drawing comes on screen (1.5 = 1.5px at 1440 wide)
  var LINE_TO = 10;         // line thickness by the time it has scrolled past

  var $win = $(window), $posters = $('#posters');
  var $frame = $('.corners-frame'), $svg = $('#cornerLines'), frame = {};
  var ticking = false;

  // The quotes move by themselves with CSS (position:sticky, 35% down the window). Here we only set how far each one can go:
  // its track runs from where the quote starts down to the poster that covers it (or near the end of the section).
  function measure() {
    var secTop = $posters.offset().top, secH = $posters.outerHeight(), vw = window.innerWidth / 100;
    $posters.find('.drift-track').each(function () {
      var $track = $(this), textH = $track.children('.drift').outerHeight(), top = $track.offset().top - secTop;
      var target = $track.data('stop'), stop;
      if (target === 'end') stop = secH - textH - 8 * vw;                 // no poster below: stop near the end of the section
      else stop = $('#' + target).offset().top - secTop;                  // the top of the poster that covers it
      $track.css('height', Math.max(0, stop - top) + textH + 'px');
    });
    frame = { h: $frame.outerHeight(), travel: $svg.outerWidth() - $frame.outerWidth() };
    update();
  }

  function update() {
    ticking = false;
    var vh = $win.height();
    // 0 when the drawing's top enters at the bottom of the window, 1 when its bottom leaves at the top
    var fTop = $frame[0].getBoundingClientRect().top;
    var p = Math.max(0, Math.min(1, (vh - fTop) / (vh + frame.h)));
    $svg.css({ transform: 'translate3d(' + (-p * frame.travel).toFixed(1) + 'px,0,0)', 'stroke-width': (LINE_FROM + (LINE_TO - LINE_FROM) * p).toFixed(2) });
  }

  $win.on('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } });
  $win.on('resize load', measure);
  $posters.find('img').on('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
});

// Light / dark switch: the circle icon in the top bar. The choice is remembered for next visit.
$(function () {
  var $html = $(document.documentElement), $btn = $('.n-mode');
  function label() { $btn.attr('aria-label', $html.hasClass('is-dark') ? 'Switch to light mode' : 'Switch to dark mode'); }
  $btn.on('click', function () {
    var on = !$html.hasClass('is-dark');
    $html.addClass('theme-anim').toggleClass('is-dark', on);
    try { localStorage.setItem('pitchTheme', on ? 'dark' : 'light'); } catch (e) {}
    label();
    clearTimeout(this.t);
    this.t = setTimeout(function () { $html.removeClass('theme-anim'); }, 400);
  });
  label();
});

// Languages: an alphabetical list whose names shift down a row on every beat
// Letters: random letters change and the black boxes jump around. A box grows to fit a letter that hangs below
// the line (g, j, p, q, y, and numbers like 3 and 7 in Pitch), and a box like that never shares its row with
// another box, or has a box directly above or below it.
$(function () {
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Languages: the full list in alphabetical order, read left to right, three to a row. The rows stay put:
  // on every beat each name is replaced by the one from the row above, and new names appear in the top row,
  // so the list seems to move down. The dotted lines step down a notch on the same beat.
  var NAMES = window.PITCH_LANGUAGES || [];
  var BEAT = 700;      // milliseconds between changes
  var ROWS = 10;
  var board = document.getElementById('langs'), $track = $('#langTrack');
  var top = 0, notch = 0;   // top = list position of the first row; notch = 0, 1 or 2 thirds of a dot gap

  function onScreen(el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; }
  function rand(n) { return Math.floor(Math.random() * n); }
  function nameAt(i) { var n = NAMES.length; return NAMES[((i % n) + n) % n]; }

  for (var r = 0; r < ROWS; r++) {
    $track.append('<div class="lang-row"><span class="lang"></span><span class="lang"></span><span class="lang"></span></div>');
  }
  var $rows = $track.children();

  function fill() {   // row k shows the names from list position top + k
    $rows.each(function (k) {
      var base = (top + k) * 3;
      $(this).children().each(function (c) { this.textContent = nameAt(base + c); });
    });
  }
  function place() {
    var row = $rows.first().outerHeight(), gap = row / 3;
    $rows.each(function (k) { this.style.transform = 'translate3d(0,' + ((k + .5) * row).toFixed(2) + 'px,0)'; });
    board.style.setProperty('--dots', (gap / 2 + notch * gap / 3).toFixed(2) + 'px');
  }

  top = 0; fill(); place();   // Acheron starts in the top-left corner

  setInterval(function () {
    if (!NAMES.length || !onScreen(board)) return;
    top--;                     // the row above comes in; it wraps round to the end of the alphabet, so it loops
    notch = (notch + 1) % 3;
    fill(); place();
  }, calm ? 2000 : BEAT);
  $(window).on('resize', place);

  // ---- letters ----
  var CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  var COLS = 3;
  var $sets = $('#glyphs .glyph-set'), count = $sets.first().children().length;
  var drop = {};   // how far each character hangs below the bottom of its box, in px (0 if it fits)

  // Measure every character in the real font: where its lowest point sits inside the box
  function measure() {
    var el = $sets.first().children()[0], cs = getComputedStyle(el);
    var size = parseFloat(cs.fontSize), box = el.getBoundingClientRect().height;
    var ctx = document.createElement('canvas').getContext('2d');
    ctx.font = cs.fontWeight + ' ' + size + 'px ' + cs.fontFamily;
    var m = ctx.measureText('x');
    var fa = m.fontBoundingBoxAscent || size * .8, fd = m.fontBoundingBoxDescent || size * .2;
    var baseline = (box - size) / 2 + (size - (fa + fd)) / 2 + fa;   // baseline, measured from the top of the box
    var pad = box - (baseline + Math.max(0, ctx.measureText('H').actualBoundingBoxDescent || 0));  // normal space under a letter
    drop = {};
    for (var i = 0; i < CHARS.length; i++) {
      var c = CHARS.charAt(i), bottom = baseline + (ctx.measureText(c).actualBoundingBoxDescent || 0);
      drop[c] = Math.max(0, Math.round(bottom + pad * .6 - box));
    }
    $sets.children().each(function () { fit(this); });
  }
  function hangs(c) { return (drop[c] || 0) > 1; }
  function fit(el) { el.style.setProperty('--drop', (drop[el.textContent] || 0) + 'px'); }

  // the two sets always match, so the state is read from the first
  function cells() { return $sets.first().children().get(); }
  function cell(i) { return $sets.map(function () { return $(this).children()[i]; }); }
  function boxes() { var out = []; cells().forEach(function (el, i) { if ($(el).hasClass('on')) out.push(i); }); return out; }

  // the rule: a box around a hanging letter is alone on its row, with no box straight above or below it
  function allowed(on, chars) {
    for (var a = 0; a < on.length; a++) {
      if (!hangs(chars[on[a]])) continue;
      for (var b = 0; b < on.length; b++) {
        if (a === b) continue;
        var ra = Math.floor(on[a] / COLS), rb = Math.floor(on[b] / COLS), ca = on[a] % COLS, cb = on[b] % COLS;
        if (ra === rb) return false;
        if (ca === cb && Math.abs(ra - rb) === 1) return false;
      }
    }
    return true;
  }
  function chars() { return cells().map(function (el) { return el.textContent; }); }

  function changeLetter() {
    var i = rand(count), on = boxes(), cs = chars();
    for (var tries = 0; tries < 20; tries++) {
      var c = CHARS.charAt(rand(CHARS.length));
      cs[i] = c;
      if (allowed(on, cs)) { cell(i).text(c).each(function () { fit(this); }); return; }
    }
  }
  function moveBox() {
    var on = boxes(), cs = chars();
    if (!on.length) return;
    var from = on[rand(on.length)];
    var free = []; for (var i = 0; i < count; i++) if (on.indexOf(i) < 0) free.push(i);
    for (var tries = 0; tries < 20 && free.length; tries++) {
      var to = free[rand(free.length)];
      var next = on.filter(function (x) { return x !== from; }).concat(to);
      if (allowed(next, cs)) { cell(from).removeClass('on'); cell(to).addClass('on'); return; }
    }
  }

  // if the starting layout breaks the rule, drop boxes until it doesn't
  function tidy() { var on = boxes(); while (on.length && !allowed(on, chars())) { cell(on.pop()).removeClass('on'); } }

  var turn = 0;
  setInterval(function () {
    if (!onScreen($('#glyphs')[0])) return;
    turn++;
    if (turn % 2) { changeLetter(); if (Math.random() < .5) changeLetter(); } else moveBox();
    if (boxes().length < 4) {   // keep four boxes on screen when the rule allows it
      var on = boxes(), cs = chars();
      for (var t = 0; t < 12; t++) { var i = rand(count); if (on.indexOf(i) < 0 && allowed(on.concat(i), cs)) { cell(i).addClass('on'); break; } }
    }
  }, calm ? 2000 : 450);

  $(window).on('resize', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); tidy(); });
  measure(); tidy();
});
