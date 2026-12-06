/* ==========================================================
   Jack Comstock — Portfolio
   Edit the PROJECTS list to add text and images.
   Both pages (index.html and the project pages) are built from it.
   ========================================================== */

// Folder your images live in, relative to the HTML files.
const IMAGE_PATH = 'images/';

/* Contact/About panel */
const INFO = {
  // Email address in pieces, written backwards, so bots reading the code
  // don't find it. It's only put together when someone clicks "Email".
  email: ['ngised.kcotsmocj', 'liamg', 'moc'],
  linkedin: 'https://www.linkedin.com/in/jack-comstock/',
  about: [
    "I'm a graphic designer. My work centers on type and layout, and I'm " +
    'interested in systems that hold up across formats, from the printed page ' +
    'to the screen.',
    'I especially enjoy building complete brand systems, along with editorial ' +
    'design and typographic web experiences.'
  ],
  experience:
    'I have worked as a contract video editor for Love Communications, a design ' +
    'intern for RxBenefits, and most recently a design intern for Playfight.',
  education:
    'I am a graphic design student attending Utah State University on track to ' +
    'graduate in Spring 2028'
};

/*
  images: list file names in the order they should appear.
    Each one is placed automatically:
      - wide images (spreads) span columns 3–8
      - tall images (single pages) take half (cols 3–5 or 6–8),
        and two tall images in a row sit side by side.
    To force a placement, use an object instead of a string:
      { src: 'chapter9.jpg', layout: 'full' }   // or 'left' / 'right'
    A Vimeo (or YouTube) video works too:
      { video: 'https://player.vimeo.com/video/…', ratio: '16 / 9', layout: 'full' }

  previews: the two images that pop up when you hover the project
            on the home page.

  color / ink / muted (optional): a project's own background, text color,
            and the color of the other names in the side list. Without
            them a project is black on white.
*/
/* Each project has its own address: jackcomstock.work/palma, /pitch …
   (palma.html etc. are small copies of work.html; the server serves
   palma.html at /palma). Opened straight from your computer, the
   links use the .html file names instead. */
const ON_SERVER = /^https?:$/.test(location.protocol);
const projectURL = (slug) => (ON_SERVER ? slug : slug + '.html');
// old addresses (work.html#textbook-redesign) still land on the right project
const OLD_SLUGS = {
  'sarofsky-website-redesign': 'sarofsky',
  'textbook-redesign': 'textbook',
  'aesthetica-magazine': 'aesthetica',
  'uot-2026': 'uot'
};

const PROJECTS = [
  {
    slug: 'sarofsky',
    title: 'Sarofsky Website Redesign',
    sidebar: 'Sarofsky Website Redesign',
    category: 'Web Design',
    year: '2026',
    note: 'Live Site Releasing Early 2027',   // small line under the title
    description:
      'Playfight brought me on as a design intern to help refresh the website for ' +
      'Sarofsky, the studio behind title sequences for blockbuster films like Superman. ' +
      "Following the creative director's lead, I shaped the site to reflect Erin " +
      "Sarofsky's personality.",
    color: '#12211b',
    ink: '#fff7e5',
    muted: '#8a9e96',
    images: [
      { src: 'sarofsky1.jpg',  layout: 'full' },
      { src: 'sarofsky2.jpg',  layout: 'left' },
      { src: 'sarofsky3.jpg',  layout: 'right' },
      { src: 'sarofsky4.jpg',  layout: 'full' },
      { src: 'sarofsky5.jpg',  layout: 'full' },
      { src: 'sarofsky6.jpg',  layout: 'full' },
      { src: 'sarofsky7.jpg',  layout: 'left' },
      { src: 'sarofsky8.jpg',  layout: 'right' },
      { src: 'sarofsky9.jpg',  layout: 'full' },
      { src: 'sarofsky10.jpg', layout: 'full' }
    ],
    previews: ['sarofsky1.jpg', 'sarofsky5.jpg']
  },
  {
    slug: 'textbook',
    title: 'Textbook Redesign',
    sidebar: 'Textbook Redesign',
    category: 'Editorial',
    year: '2025',
    description:
      'This is a textbook redesign for Graphic Design Solutions by Robin Landa. ' +
      'For this project, I wanted to push myself to design a textbook that is ' +
      'simultaneously interesting to look at, as well as having a clear system ' +
      'that is easy to follow.',
    // Widths follow the layout: 'left' / 'right' = half (side by side),
    // 'full' = columns 3–8.
    images: [
      { src: 'chapter7.jpg',  layout: 'left' },    // cover
      { src: 'chapter8.jpg',  layout: 'full' },    // Chapter 7 opener
      { src: 'chapter9.jpg',  layout: 'left' },
      { src: 'chapter10.jpg', layout: 'right' },
      { src: 'chapter11.jpg', layout: 'left' },
      { src: 'chapter12.jpg', layout: 'right' },
      { src: 'chapter13.jpg', layout: 'full' },
      { src: 'chapter14.jpg', layout: 'full' },
      { src: 'chapter15.jpg', layout: 'left' },
      { src: 'chapter16.jpg', layout: 'right' }
    ],
    previews: ['chapter7.jpg', 'chapter16.jpg']
  },
  {
    slug: 'palma',
    title: 'Palma',
    sidebar: 'Palma',
    category: 'Branding',
    year: '2026',
    description:
      'Palma is a caffeinated sparkling water brand. For this project, I wanted to ' +
      'build an identity that balances calm and energy, the same way the drink does. ' +
      'Each flavor has its own color pairing, held together by a simple system that ' +
      'keeps the whole line consistent.',
    color: '#a0cff9',     // page background
    ink: '#0d3961',       // text, header and active project in the list
    muted: '#eaf5ff',     // the other projects in the list
    images: [
      { src: 'palma1.jpg', layout: 'full' },   // cans
      { src: 'palma2.png', layout: 'left' },   // logo
      { src: 'palma3.png', layout: 'full' }    // flavors
    ],
    previews: ['palma1.jpg', 'palma2.png']
  },
  {
    slug: 'aesthetica',
    title: 'Aesthetica Magazine',
    sidebar: 'Aesthetica Magazine',
    category: 'Editorial',
    year: '2025',
    description:
      'Aesthetica is an art and photography magazine. I wanted to create a ' +
      'sophisticated identity that enhanced the magazine and showcased each ' +
      "artist's work in an elevated environment.",
    color: '#ffdadc',
    ink: '#410202',
    muted: '#e09c9f',
    images: [
      { src: 'aesthetica1.jpg', layout: 'left' },   // cover
      { src: 'aesthetica2.jpg', layout: 'full' },
      { src: 'aesthetica3.jpg', layout: 'full' },
      { src: 'aesthetica4.jpg', layout: 'full' }
    ],
    previews: ['aesthetica1.jpg', 'aesthetica2.jpg']
  },
  {
    slug: 'pitch',
    title: 'Pitch',
    sidebar: 'Pitch',
    category: 'Web Design',
    year: '2026',
    description:
      'Inspired by Emigre, I asked what an entire website built around one ' +
      'font could look like. I chose Pitch, a monospaced typeface by Klim ' +
      'Type Foundry, and designed a site that showcases it through motion, ' +
      'scroll and play instead of the usual specimen grid.',
    // Link under the title. Put the live site's address in url.
    link: { text: 'Visit Live Site Here', url: '' },
    color: '#242424',
    ink: '#f0f0f0',
    muted: '#8e8e8e',
    images: [
      { src: 'pitch1.jpg', layout: 'full' },
      { src: 'pitch2.jpg', layout: 'left' },
      { src: 'pitch3.jpg', layout: 'right' },
      { src: 'pitch4.jpg', layout: 'full' },
      { src: 'pitch5.jpg', layout: 'full' },
      { src: 'pitch6.jpg', layout: 'full' }
    ],
    previews: ['pitch1.jpg', 'pitch3.jpg']
  },
  {
    slug: 'mmuseumm',
    title: 'Mmuseumm',
    sidebar: 'Mmuseumm',
    category: 'Branding',
    year: '',
    description: '',
    images: [],
    previews: []
  },
  {
    slug: 'uot',
    title: 'UOT 2026',
    sidebar: 'UOT 2026',
    category: 'Video Editing',
    year: '2025',
    description:
      'I worked as a junior video editor for Love Communications on their Utah ' +
      'Office of Tourism campaign. I helped with rough cut exploration, style ' +
      'direction including match cuts, and music and sound selection that carried ' +
      'over across the winter and summer campaigns.',
    color: '#f7f6f1',
    ink: '#403f37',
    muted: '#96958c',
    images: [
      // a Vimeo video, full width (ratio is its width / height)
      { video: 'https://player.vimeo.com/video/1252992016', ratio: '16 / 9', layout: 'full' }
    ],
    previews: ['uot1.jpg']
  }
];


/* ---------- Shared ---------- */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

const clamp01 = (t) => Math.max(0, Math.min(1, t));
const easeInOut = (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 4);

// Window size without scrollbars, so the CSS grid math is exact.
function setPageSize() {
  const root = document.documentElement;
  root.style.setProperty('--W', root.clientWidth + 'px');
  root.style.setProperty('--H', window.innerHeight + 'px');
  root.style.setProperty('--rows', PROJECTS.length);   // home page rows share the height
}
setPageSize();
window.addEventListener('resize', setPageSize);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Grid overlay: press G
(function setupGridOverlay() {
  const overlay = document.querySelector('.grid-overlay');
  if (!overlay) return;
  for (let i = 0; i < 8; i++) overlay.appendChild(document.createElement('span'));
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'g' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      document.body.classList.toggle('show-grid');
    }
  });
})();

/* Text splitting. Titles become letters inside word masks; longer
   text becomes words inside masks. Each piece gets --i for staggering. */
function splitLetters(target, text) {
  target.textContent = '';
  let i = 0;
  text.split(' ').forEach((word, w, words) => {
    const mask = el('span', 'mask');
    [...word].forEach((ch) => {
      const r = el('span', 'rise', ch);
      r.style.setProperty('--i', i++);
      mask.appendChild(r);
    });
    target.appendChild(mask);
    if (w < words.length - 1) target.appendChild(document.createTextNode(' '));
  });
}
function splitWords(target, text) {
  target.textContent = '';
  text.split(' ').forEach((word, i, words) => {
    const mask = el('span', 'mask');
    const r = el('span', 'rise', word);
    r.style.setProperty('--i', i);
    mask.appendChild(r);
    target.appendChild(mask);
    if (i < words.length - 1) target.appendChild(document.createTextNode(' '));
  });
}
function maskOne(target, text) {
  target.textContent = '';
  if (!text) return;
  const mask = el('span', 'mask');
  mask.appendChild(el('span', 'rise', text));
  target.appendChild(mask);
}


/* ---------- Moving between pages: the curtain ----------
   A black sheet with soft curved edges. Leaving a page, it sweeps up
   from the bottom (its top edge bowing upward) until the screen is
   covered; the next page opens covered and the curtain lifts off it
   (its bottom edge following). It only plays when moving between the
   home page and a project, never on a direct visit or refresh. */

const PAGE_TIME = { cover: 650, uncover: 700 };   // milliseconds
const CURVE = 0.16;                               // depth of the curve (share of screen height)

// c: 0 = nothing covered, 0.5 = fully covered, 1 = uncovered again
function curtainPath(c, W, vh) {
  const le = easeInOut(clamp01(c / 0.5));
  const te = easeInOut(clamp01((c - 0.5) / 0.5));
  const leadY = vh * (1 - le), tailY = vh * (1 - te);
  const bL = vh * CURVE * Math.sin(Math.PI * le), bT = vh * CURVE * Math.sin(Math.PI * te);
  return `path('M0 ${leadY.toFixed(1)} Q${W / 2} ${(leadY - bL * 2).toFixed(1)} ${W} ${leadY.toFixed(1)} ` +
         `L${W} ${tailY.toFixed(1)} Q${W / 2} ${(tailY - bT * 2).toFixed(1)} 0 ${tailY.toFixed(1)} Z')`;
}

const PageCurtain = (() => {
  const node = document.getElementById('page-curtain');
  function animate(from, to, ms, done) {
    const start = performance.now();
    (function frame(now) {
      const t = clamp01((now - start) / ms);
      node.style.clipPath = curtainPath(from + (to - from) * t, window.innerWidth, window.innerHeight);
      if (t < 1) requestAnimationFrame(frame);
      else if (done) done();
    })(start);
  }
  return {
    drop(done) {
      if (!node || reduceMotion) { done(); return; }
      node.style.display = 'block';
      animate(0, 0.5, PAGE_TIME.cover, done);
    },
    lift() {
      if (!node) return;
      if (reduceMotion) { node.style.display = 'none'; return; }
      node.style.display = 'block';
      animate(0.5, 1, PAGE_TIME.uncover, () => { node.style.display = 'none'; });
    },
    hide() { if (node) node.style.display = 'none'; }
  };
})();

function leaveTo(href) {
  sessionStorage.setItem('curtain', '1');
  PageCurtain.drop(() => { location.href = href; });
}
// Arrived through the curtain? Lift it. Otherwise there's nothing to lift.
(function arrive() {
  const viaCurtain = sessionStorage.getItem('curtain') === '1';
  sessionStorage.removeItem('curtain');
  document.documentElement.classList.remove('arriving');
  if (viaCurtain) PageCurtain.lift(); else PageCurtain.hide();
})();
// Coming back with the browser's Back / Forward buttons, the page is
// restored exactly as it was left: clear the curtain, the clicked link's
// focus (so its row isn't stuck looking hovered) and the cursor's state.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  PageCurtain.hide();
  sessionStorage.removeItem('curtain');
  document.documentElement.classList.remove('arriving');
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  const dot = document.querySelector('.cursor');
  if (dot) dot.classList.remove('is-link', 'is-down');
});


/* ---------- Cursor ----------
   A small dot that trails the pointer and opens into a ring over links. */

(function setupCursor() {
  if (!finePointer || reduceMotion) return;
  const dot = el('div', 'cursor');
  document.body.appendChild(dot);
  document.body.classList.add('has-cursor');

  let x = -100, y = -100, cx = -100, cy = -100;
  window.addEventListener('mousemove', (e) => {
    x = e.clientX; y = e.clientY;
    dot.classList.add('is-visible');
  }, { passive: true });
  document.addEventListener('mouseleave', () => dot.classList.remove('is-visible'));
  window.addEventListener('mousedown', () => dot.classList.add('is-down'));
  window.addEventListener('mouseup', () => dot.classList.remove('is-down'));
  document.addEventListener('mouseover', (e) => {
    dot.classList.toggle('is-link', !!e.target.closest('a, button, .media img'));
  });

  (function follow() {
    cx += (x - cx) * 0.2;
    cy += (y - cy) * 0.2;
    dot.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`;
    requestAnimationFrame(follow);
  })();
})();


/* ---------- Smooth scroll ----------
   Mouse-wheel and trackpad scrolling glide to a stop instead of jumping.
   Keyboard, scrollbar dragging and touch scrolling stay native.

   On the project page, scrolling is kept inside the current project,
   and both directions follow one rule:
   - a scroll that reaches the end (or the start) of a project stops
     there first, however hard it was;
   - after a short moment at the edge (or as soon as you start a new
     scroll), keeping on scrolling in that direction moves on to the
     next (or previous) project. Trackpads never pause between scroll
     events, so the moment at the edge is measured in time.
   While that transition plays, scrolling is ignored, and leftover
   trackpad momentum is swallowed afterwards. */

const SmoothScroll = (() => {
  const EASE = 0.1;           // lower = smoother/longer glide
  const EDGE_PUSH = 30;       // a little scrolling past the edge starts the transition (px)
  const DWELL = 450;          // ms at the edge before continued scrolling counts
  const REST = 180;           // ...or a pause this long (ms) starts a fresh scroll
  let target = window.scrollY;
  let current = window.scrollY;
  let running = false;
  let enabled = false;
  let direction = 0;

  let bounds = null;          // { min, max } scroll range of the current project
  let edgeHandler = null;     // called with +1 / -1 when you push past an edge
  let push = 0;
  let capture = null;         // while set, wheel input drives the transition instead
  let armed = 0;              // +1 / −1 once pushing past the end / start counts
  let edgeSince = 0;          // when we arrived at the current edge
  let edgeSide = 0;           // which edge that was (+1 end, −1 start)
  let locked = false;
  let swallowing = false, swallowUntil = 0, lastWheel = 0, lastAbs = 0;

  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
  const clampPage = (y) => Math.max(0, Math.min(maxScroll(), y));
  const clampBounds = (y) => (bounds ? Math.max(bounds.min, Math.min(bounds.max, y)) : y);

  function frame() {
    current += (target - current) * EASE;
    if (Math.abs(target - current) < 0.5) {
      current = target;
      running = false;
    }
    window.scrollTo(0, current);
    if (running) requestAnimationFrame(frame);
  }
  function start() {
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  function sync() {
    running = false;
    target = current = window.scrollY;
  }

  function onWheel(e) {
    if (e.ctrlKey) return;                                 // pinch-zoom
    e.preventDefault();
    const now = performance.now();
    const gap = now - lastWheel;
    lastWheel = now;
    if (locked) return;
    let d = e.deltaY;
    if (e.deltaMode === 1) d *= 40;                        // lines
    else if (e.deltaMode === 2) d *= window.innerHeight;   // pages
    if (!d) return;

    if (swallowing) {
      // Ignore trackpad momentum left over from the last push. Momentum
      // only ever fades, so a scroll that gets stronger (or comes after a
      // pause) is you scrolling again, and goes straight through.
      const a = Math.abs(d);
      const fading = gap < 180 && a <= lastAbs * 1.15 + 1 && now < swallowUntil;
      lastAbs = a;
      if (fading) return;
      swallowing = false;
    }
    lastAbs = Math.abs(d);
    if (capture) { capture(d); return; }
    if (!running) target = current = window.scrollY;   // always start from where the page really is
    if (Math.sign(d) !== direction) push = 0;
    direction = Math.sign(d);

    const wanted = clampPage(target + d);
    if (bounds && edgeHandler) {
      const atBottom = target >= bounds.max - 1;
      const atTop = target <= bounds.min + 1;
      // Note when we arrive at an edge; pushing on counts after a moment
      // there, or straight away if this is a fresh scroll.
      const side = atBottom ? 1 : atTop ? -1 : 0;
      if (side !== edgeSide) { edgeSide = side; edgeSince = now; armed = 0; push = 0; }
      if (side && (gap > REST || now - edgeSince > DWELL)) armed = side;
      if (d > 0 && atBottom && armed === 1) push += d;
      else if (d < 0 && atTop && armed === -1) push -= d;
      else push = 0;
      if (push > EDGE_PUSH) {
        const extra = push - EDGE_PUSH;
        push = 0; armed = 0;
        edgeHandler(direction, extra);
        return;
      }
    }
    target = clampBounds(wanted);
    start();
  }

  function enable() {
    if (enabled || reduceMotion) return;
    enabled = true;
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', () => { if (!running) sync(); }, { passive: true });
    ['keydown', 'mousedown', 'touchstart'].forEach((evt) =>
      window.addEventListener(evt, sync, { passive: true })
    );
    window.addEventListener('resize', () => { target = clampBounds(clampPage(target)); });
  }

  function to(y, immediate) {
    y = clampPage(y);
    if (immediate || reduceMotion || !enabled) {
      running = false;
      target = current = y;
      window.scrollTo(0, y);
      return;
    }
    if (!running) current = window.scrollY;
    target = clampBounds(y);
    start();
  }

  return {
    enable,
    to,
    setBounds(b) { bounds = b; push = 0; armed = 0; edgeSide = 0; },
    capture(fn) { capture = fn; running = false; if (!fn) sync(); },
    onEdge(fn) { edgeHandler = fn; },
    lock() { locked = true; running = false; push = 0; },
    // After a timed jump (sidebar click): ignore just the tail of the
    // gesture that triggered it, briefly.
    unlock() {
      locked = false;
      swallowing = true;
      swallowUntil = performance.now() + 500;
      sync();
    },
    // Ignore the tail end of a scroll gesture for at most `ms`.
    settleMomentum(ms) {
      swallowing = true;
      swallowUntil = performance.now() + ms;
    },
    // Move the whole scroll (and any glide in progress) by dy, instantly.
    shift(dy) {
      target += dy;
      current += dy;
      window.scrollTo(0, window.scrollY + dy);
    },
    // Back to normal scrolling straight away.
    release() {
      locked = false;
      swallowing = false;
      sync();
    },
    get direction() { return direction; }
  };
})();


/* ---------- Home page ---------- */

/* Hover previews: each row arranges its two pictures differently.
   [left edge, width, lift] — left edge and width in % of the page width,
   on the 8-column grid (column 5 starts at 51.1%, 6 at 63.4%, 7 at 75.6%,
   8 at 87.9%; one column is 10.2% wide, two are 22.4%). Lift is 0 so
   every picture sits on the row's bottom line; it could raise one off the
   line, as a share of the row's height. Pictures never reach past the
   middle of the title above. */
const PREVIEW_LAYOUTS = [
  [[63.4, 22.4, 0], [87.9, 10.2, 0]],   // row 1
  [[57.2, 16.3, 0], [75.6, 22.4, 0]],   // row 2
  [[63.4, 10.2, 0], [75.6, 16.3, 0]],   // row 3
  [[69.5, 16.3, 0], [87.9, 10.2, 0]],   // row 4
  [[57.2, 10.2, 0], [69.5, 22.4, 0]],   // row 5
  [[75.6, 22.4, 0], [63.4, 10.2, 0]]    // row 6
];

function buildIndex() {
  const list = document.getElementById('project-list');
  if (!list) return;

  PROJECTS.forEach((p, i) => {
    const row = el('li', 'project-row');
    row.style.setProperty('--r', i);

    const link = el('a', 'row-link');
    link.href = projectURL(p.slug);
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // new tab etc.
      e.preventDefault();
      link.blur();
      leaveTo(link.href);
    });

    // Title letters, each with a copy beneath for the hover roll
    const title = el('span', 'row-title');
    const line = el('span', 'row-line');
    [...p.title].forEach((ch, n) => {
      const c = el('span', 'ch', ch === ' ' ? ' ' : ch);
      c.style.setProperty('--i', n);
      line.appendChild(c);
    });
    title.appendChild(line);
    title.setAttribute('aria-label', p.title);

    const inner = el('span', 'row-inner');
    inner.append(el('span', 'row-num', String(i + 1)), title, el('span', 'row-cat', p.category));
    link.appendChild(inner);
    row.appendChild(link);

    if (p.previews.length) {
      const previews = el('div', 'row-previews');
      const layout = PREVIEW_LAYOUTS[i % PREVIEW_LAYOUTS.length];
      p.previews.slice(0, 2).forEach((src, n) => {
        const img = el('img');
        img.src = IMAGE_PATH + src;
        img.alt = '';
        img.onerror = () => img.remove();
        const [x, w, lift] = layout[n];
        img.style.setProperty('--x', x + '%');
        img.style.setProperty('--w', w + '%');
        img.style.setProperty('--lift', lift);
        // Same crop as on the project page, if the picture has one
        const match = p.images.find((e) => typeof e === 'object' && e.src === src && e.crop);
        if (match) ['--ct', '--cr', '--cb', '--cl'].forEach((v, k) => img.style.setProperty(v, match.crop[k] + '%'));
        previews.appendChild(img);
      });
      row.appendChild(previews);
    }

    list.appendChild(row);
  });

  // Hover images may reach up, but never past the halfway point
  // of the project title in the row above.
  function capPreviews() {
    const rows = [...list.querySelectorAll('.project-row')];
    rows.forEach((row, i) => {
      const rowBox = row.getBoundingClientRect();
      let limit;
      if (i > 0) {
        const above = rows[i - 1].querySelector('.row-line').getBoundingClientRect();
        limit = above.top + above.height * 0.5;
      } else {
        limit = rowBox.top - rowBox.height * 0.5;
      }
      row.style.setProperty('--pmax', Math.max(0, rowBox.bottom - limit) + 'px');
    });
  }
  capPreviews();
  window.addEventListener('resize', capPreviews);
  if (document.fonts) document.fonts.ready.then(capPreviews);

  document.body.classList.add('is-ready');   // the list is simply there
}


/* ---------- Work page (continuous scroll) ----------
   Projects simply follow one another down the page, with normal
   scrolling and generous white space between them. Text sits still;
   images fade up as they arrive while scrolling down.

   The projects loop: a copy of UOT 2026 sits before Sarofsky and a
   copy of Sarofsky after UOT 2026. Reaching a copy quietly swaps you
   to the real page (they look identical), so the list never ends. */

function buildWork() {
  const main = document.getElementById('projects');
  const sidebar = document.getElementById('sidebar');
  const folio = document.getElementById('folio');
  if (!main || !sidebar) return;

  document.querySelectorAll('.site-header .name').forEach((a) =>
    a.addEventListener('click', (e) => { e.preventDefault(); leaveTo(a.href); })
  );

  const N = PROJECTS.length;
  const pad = (n) => String(n).padStart(2, '0');
  const navLinks = [];
  const mediaReady = [];

  // Folio: "01 / 07", the first number rolls as pages change.
  // The strip reads 06, 01 … 06, 01 so the loop (06 → 01 and back)
  // rolls by one number like every other page change, instead of
  // spinning back through all of them.
  const strip = el('span', 'folio-strip');
  strip.appendChild(el('span', '', pad(N)));
  PROJECTS.forEach((_, i) => strip.appendChild(el('span', '', pad(i + 1))));
  strip.appendChild(el('span', '', pad(1)));
  let snapTimer = 0;
  function setFolio(real, prev, animate) {
    clearTimeout(snapTimer);
    const place = (pos) => { strip.style.transform = 'translateY(' + (-pos) + 'em)'; };
    const snap = (pos) => {                       // jump without the roll
      strip.classList.add('no-anim');
      place(pos);
      void strip.offsetWidth;
      strip.classList.remove('no-anim');
    };
    if (!animate) { snap(real + 1); return; }
    let pos = real + 1;
    if (prev === N - 1 && real === 0) pos = N + 1;        // 06 → the 01 after it
    else if (prev === 0 && real === N - 1) pos = 0;       // 01 → the 06 before it
    place(pos);
    if (pos !== real + 1) snapTimer = setTimeout(() => snap(real + 1), 1150);
  }
  const win = el('span', 'folio-window');
  win.appendChild(strip);
  folio.append(win, el('span', 'folio-total', '/ ' + pad(N)));

  PROJECTS.forEach((p, i) => {
    const a = el('a', '', p.sidebar);
    a.href = projectURL(p.slug);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      SmoothScroll.to(sections[FIRST + i].offsetTop);
    });
    sidebar.appendChild(a);
    navLinks.push(a);
  });

  function buildPage(i, isCopy) {
    const p = PROJECTS[i];
    const section = el('section', 'project');
    if (!isCopy) section.id = p.slug;
    else section.setAttribute('aria-hidden', 'true');
    section.dataset.real = i;
    if (p.ink) { section.style.color = p.ink; section.style.setProperty('--ink', p.ink); }

    section.appendChild(el('div', 'project-rule'));   // hairline above each project
    const head = el('div', 'project-head');
    const titleCell = el('div', 'project-title-cell');
    titleCell.appendChild(el('h1', 'project-title', p.title));
    // The note / link is its own grid item, so it can sit on the
    // description's last line while the title stays on the top baseline
    const notes = [];
    if (p.note) notes.push(el('p', 'project-note', p.note));
    if (p.link) {
      const a = el('a', 'project-note project-link', p.link.text);
      a.href = p.link.url || '#';
      if (p.link.url) { a.target = '_blank'; a.rel = 'noopener'; }
      else a.addEventListener('click', (e) => e.preventDefault());   // no address yet
      if (isCopy) a.tabIndex = -1;
      notes.push(a);
    }
    head.append(
      titleCell,
      el('span', 'project-cat', p.category),
      el('span', 'project-year', p.year),
      ...notes
    );
    if (notes.length) titleCell.classList.add('has-note');
    if (p.description) head.appendChild(el('p', 'project-desc', p.description));
    section.appendChild(head);

    const media = el('div', 'project-media');
    section.appendChild(media);
    if (p.images.length) {
      mediaReady.push(buildMedia(media, p.images));
    } else {
      media.appendChild(el('div', 'placeholder reveal'));
      media.classList.add('is-ready');
    }
    main.appendChild(section);
    return section;
  }

  // [copy of last] [all projects] [copy of first]
  const sections = [buildPage(N - 1, true)];
  PROJECTS.forEach((_, i) => sections.push(buildPage(i, false)));
  sections.push(buildPage(0, true));
  const FIRST = 1, COPY_FIRST = N + 1;
  const realOf = (k) => Number(sections[k].dataset.real);

  // ----- Arrivals: hairline + title + details, and images; replay on return -----
  let reveals = [];
  const collectReveals = () => { reveals = [...document.querySelectorAll('.reveal')]; };
  collectReveals();
  // Things animate in only while you're scrolling down. Scrolling up,
  // anything coming into view is simply there. Each resets once it has
  // gone back below the screen, so it plays again next time you scroll down.
  function show(node, cls, animate) {
    if (node.classList.contains(cls)) return;
    if (!animate) {
      node.classList.add('no-anim');
      node.classList.add(cls);
      void node.offsetWidth;
      requestAnimationFrame(() => node.classList.remove('no-anim'));
    } else {
      node.classList.add(cls);
    }
  }
  function checkArrivals(vh, goingDown) {
    reveals.forEach((n) => {
      const r = n.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) show(n, 'is-in', goingDown);
      else if (r.top > vh) n.classList.remove('is-in');
    });
  }

  // ----- The loop -----
  // Copies look exactly like the real pages, so swapping is invisible.
  function matchState(from, to) {
    to.classList.add('no-anim');
    const a = from.querySelectorAll('.reveal'), b = to.querySelectorAll('.reveal');
    b.forEach((n, i) => n.classList.toggle('is-in', !!a[i] && a[i].classList.contains('is-in')));
    void to.offsetWidth;
    requestAnimationFrame(() => to.classList.remove('no-anim'));
  }
  function wrap() {
    const y = window.scrollY;
    const period = sections[COPY_FIRST].offsetTop - sections[FIRST].offsetTop;
    if (y >= sections[COPY_FIRST].offsetTop) {               // reached the copy of Sarofsky
      matchState(sections[COPY_FIRST], sections[FIRST]);
      matchState(sections[COPY_FIRST - 1], sections[0]);
      SmoothScroll.shift(-period);
      return true;
    } else if (y < sections[FIRST].offsetTop * 0.5) {        // up into the copy of UOT 2026
      matchState(sections[0], sections[COPY_FIRST - 1]);
      matchState(sections[FIRST], sections[COPY_FIRST]);
      SmoothScroll.shift(period);
      return true;
    }
    return false;
  }

  // ----- Which project you're on (sidebar, folio, address bar) -----
  let current = -1;
  // ----- Colors: the page blends from one project's colors to the next -----
  // As a project's top rises from near the bottom of the screen to near
  // the top, the background (and the header, list, page number and
  // cursor colors) blend from the previous project's colors to its own.
  const BLEND = { start: 0.95, end: 0.3 };   // where the blend begins / ends (share of screen height)
  const rgb = (hex) => {
    const n = parseInt(hex.replace('#', ''), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mixRgb = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const css = (c) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  const palette = sections.map((s) => {
    const p = PROJECTS[realOf(sections.indexOf(s))];
    return { bg: rgb(p.color || '#ffffff'), ink: rgb(p.ink || '#000000'), muted: rgb(p.muted || '#a3a3a3') };
  });
  let lastColors = '';
  function updateTheme(vh) {
    // the project whose top has passed the start line most recently
    let k = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= vh * BLEND.start) k = i; });
    let from = palette[k], to = palette[k], t = 0;
    if (k > 0) {
      const top = sections[k].getBoundingClientRect().top;
      t = clamp01((vh * BLEND.start - top) / (vh * (BLEND.start - BLEND.end)));
      t = t * t * (3 - 2 * t);                     // ease in and out
      from = palette[k - 1];
    }
    const bg = css(mixRgb(from.bg, to.bg, t));
    const ink = css(mixRgb(from.ink, to.ink, t));
    const muted = css(mixRgb(from.muted, to.muted, t));
    const key = bg + ink + muted;
    if (key === lastColors) return;
    lastColors = key;
    document.body.style.background = bg;
    document.body.style.setProperty('--ui-ink', ink);
    document.body.style.setProperty('--ui-muted', muted);
  }

  let settled = false;   // until images are placed, stay on the project asked for
  function updateCurrent(vh) {
    updateTheme(vh);
    let k = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= vh * 0.5) k = i; });
    // Before the images are placed the page is still changing height, so
    // trust the project asked for, and leave the address bar alone (the
    // browser uses it to jump to the right project once loading finishes).
    const real = settled ? realOf(k) : startIndex;
    if (real === current) return;
    const firstTime = current === -1;              // on load: no animation, just in place
    if (firstTime) sidebar.classList.add('no-anim');
    const prev = current;
    current = real;
    navLinks.forEach((link, n) => link.classList.toggle('is-active', n === real));
    setFolio(real, prev, !firstTime);
    if (firstTime) {
      void sidebar.offsetWidth;
      requestAnimationFrame(() => sidebar.classList.remove('no-anim'));
    }
    if (settled) {
      const slug = PROJECTS[real].slug;
      try { history.replaceState(null, '', projectURL(slug)); }
      catch (_) { history.replaceState(null, '', '#' + slug); }   // some browsers refuse this for files opened from disk
    }
    document.title = PROJECTS[real].title + ' — Jack Comstock';
  }

  let ready = false;
  let lastY = window.scrollY, goingDown = true;
  function tick() {
    const vh = window.innerHeight;
    const y = window.scrollY;
    if (y !== lastY) goingDown = y > lastY;
    lastY = y;
    if (ready) {
      if (wrap()) lastY = window.scrollY;   // the loop's swap isn't a change of direction
      checkArrivals(vh, goingDown);
    }
    updateCurrent(vh);
    requestAnimationFrame(tick);
  }

  // ----- Land on the project picked on the home page -----
  // from the address: /palma, palma.html, or a #palma at the end (old links, or files opened from disk)
  const fromPath = location.pathname.split('/').pop().replace(/\.html$/, '');
  const fromHash = location.hash.slice(1);
  const known = (slug) => PROJECTS.some((p) => p.slug === slug);
  const startSlug = known(fromHash) ? fromHash
    : OLD_SLUGS[fromHash] ? OLD_SLUGS[fromHash]
    : known(fromPath) ? fromPath : '';
  const startIndex = Math.max(0, PROJECTS.findIndex((p) => p.slug === startSlug));
  let userScrolled = false;
  ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach((evt) =>
    window.addEventListener(evt, () => { userScrolled = true; }, { once: true, passive: true })
  );

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  SmoothScroll.enable();
  const startAt = () => sections[FIRST + startIndex].offsetTop;
  SmoothScroll.to(startAt(), true);
  tick();

  // Typing a project into the address bar (or Back / Forward) goes there
  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    const i = PROJECTS.findIndex((p) => p.slug === (OLD_SLUGS[h] || h));
    if (i >= 0 && i !== current) SmoothScroll.to(sections[FIRST + i].offsetTop, true);
  });

  // No loading animation: the project you opened is already in place.
  // (Images still fade up as you scroll down to the next projects.)
  const first = sections[FIRST + startIndex];
  first.classList.add('no-anim');
  first.querySelectorAll('.reveal').forEach((n) => {
    if (n.getBoundingClientRect().top < window.innerHeight) n.classList.add('is-in');
  });
  void first.offsetWidth;
  requestAnimationFrame(() => { first.classList.remove('no-anim'); ready = true; });

  // Images change page heights once loaded; stay on the chosen project.
  Promise.all(mediaReady).then(() => {
    if (!userScrolled) SmoothScroll.to(startAt(), true);
    collectReveals();
    settled = true;
  });
  // The browser jumps to the address's project once everything has loaded;
  // make sure it's the one asked for.
  window.addEventListener('load', () => {
    if (!userScrolled) SmoothScroll.to(startAt(), true);
  });
}

// Trims the edges off a picture (e.g. browser bars around a screenshot).
// crop is [top, right, bottom, left], each a % of the picture's own size.
function applyCrop(box, img, crop) {
  const [t, r, b, l] = crop;
  const keepW = 1 - (l + r) / 100, keepH = 1 - (t + b) / 100;
  box.classList.add('is-cropped');
  box.style.aspectRatio = (img.naturalWidth * keepW) + ' / ' + (img.naturalHeight * keepH);
  img.style.width = (100 / keepW) + '%';
  img.style.transform = 'translate(' + (-l) + '%, ' + (-t) + '%)';
}

// Loads a project's images, then places each one on the grid.
function buildMedia(container, list) {
  const items = list.map((entry) => {
    if (entry.video) {
      // Embedded video: sized by its ratio, no waiting for it to load
      const fig = el('figure', 'media video reveal ' + (entry.layout || 'full'));
      const frame = el('iframe');
      frame.src = entry.video + (entry.video.includes('?') ? '&' : '?') + 'title=0&byline=0&portrait=0&dnt=1';
      frame.title = 'Video';
      frame.loading = 'lazy';
      frame.allow = 'autoplay; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      fig.style.aspectRatio = entry.ratio || '16 / 9';
      // A see-through layer over the video. A video frame swallows the
      // scroll wheel, so without it scrolling stalls while the pointer
      // crosses the video. One click on it plays or pauses the video.
      // It leaves the player's control bar along the bottom uncovered,
      // so scrubbing, volume and full screen still work directly.
      const shield = el('button', 'video-shield');
      shield.type = 'button';
      shield.setAttribute('aria-label', 'Play or pause video');
      let playing = false;
      const send = (method, value) => {
        try {
          frame.contentWindow.postMessage(JSON.stringify(value === undefined ? { method } : { method, value }), '*');
        } catch (_) {}
      };
      window.addEventListener('message', (e) => {
        if (e.source !== frame.contentWindow) return;
        let data = e.data;
        try { if (typeof data === 'string') data = JSON.parse(data); } catch (_) { return; }
        if (!data || !data.event) return;
        if (data.event === 'ready') ['play', 'pause', 'ended'].forEach((ev) => send('addEventListener', ev));
        else if (data.event === 'play') playing = true;
        else if (data.event === 'pause' || data.event === 'ended') playing = false;
      });
      shield.addEventListener('click', () => {
        send(playing ? 'pause' : 'play');
        playing = !playing;            // the player confirms with its own event
      });
      fig.append(frame, shield);
      container.appendChild(fig);
      return { fig, video: true, layout: entry.layout || 'full', loaded: Promise.resolve(true) };
    }
    const src = typeof entry === 'string' ? entry : entry.src;
    const layout = typeof entry === 'string' ? 'auto' : (entry.layout || 'auto');
    const fig = el('figure', 'media full');
    const inner = el('div', 'media-inner');
    const img = el('img');
    img.src = IMAGE_PATH + src;
    img.alt = '';
    inner.appendChild(img);
    fig.appendChild(inner);
    container.appendChild(fig);
    const crop = typeof entry === 'object' && entry.crop;   // [top, right, bottom, left] in % of the image

    const loaded = new Promise((resolve) => {
      if (img.complete && img.naturalWidth) return resolve(true);
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
    }).then((ok) => {
      if (ok && crop) applyCrop(inner, img, crop);
      return ok;
    });
    return { fig, img, src, layout, loaded };
  });

  return Promise.all(items.map((it) => it.loaded)).then((results) => {
    let waitingForPair = false;

    items.forEach((it, i) => {
      if (it.video) { waitingForPair = it.layout === 'left'; return; }
      if (!results[i]) {
        it.fig.className = 'media full missing reveal';
        it.fig.textContent = IMAGE_PATH + it.src + ' not found';
        waitingForPair = false;
        return;
      }

      let layout = it.layout;
      if (layout === 'auto') {
        layout = it.img.naturalHeight > it.img.naturalWidth ? 'half' : 'full';
      }
      if (layout === 'half') {
        layout = waitingForPair ? 'right' : 'left';
      }

      it.fig.className = 'media reveal ' + layout;
      waitingForPair = layout === 'left';
    });

    container.classList.add('is-ready');
  });
}


/* ---------- Enlarging images ----------
   Click an image: it grows smoothly from where it sits to a large,
   centred view on a dark backdrop. Click the X (or anywhere), press Esc
   or scroll to put it back. */

const Lightbox = (() => {
  let open = null;   // { img, clone, backdrop }
  const DURATION = 550;

  function fitRect(ratio) {
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const pad = Math.min(vw, vh) * 0.05;
    let w = vw - pad * 2, h = w / ratio;
    if (h > vh - pad * 2) { h = vh - pad * 2; w = h * ratio; }
    return { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };
  }

  function show(img) {
    if (open) return;
    // A cropped picture grows from (and shows) only its visible part
    const box = img.closest('.media-inner');
    const source = box && box.classList.contains('is-cropped') ? box : img;
    const from = source.getBoundingClientRect();
    const to = fitRect(from.width / from.height || 1);

    const backdrop = el('div', 'lightbox');
    let clone;
    if (source === box) {
      clone = el('div', 'lightbox-img is-cropped');
      const pic = el('img');
      pic.src = img.currentSrc || img.src;
      pic.alt = img.alt;
      pic.style.width = img.style.width;
      pic.style.transform = img.style.transform;
      clone.appendChild(pic);
    } else {
      clone = el('img', 'lightbox-img');
      clone.src = img.currentSrc || img.src;
      clone.alt = img.alt;
    }
    Object.assign(clone.style, {
      left: to.left + 'px', top: to.top + 'px', width: to.width + 'px', height: to.height + 'px'
    });
    // start exactly over the original, then grow into place
    const sx = from.width / to.width, sy = from.height / to.height;
    clone.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${sx}, ${sy})`;
    const close = el('button', 'lightbox-close');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    backdrop.append(clone, close);
    document.body.appendChild(backdrop);
    document.body.classList.add('lightbox-open');
    source.style.visibility = 'hidden';
    void clone.offsetWidth;
    backdrop.classList.add('is-open');
    clone.style.transform = 'none';

    open = { img: source, clone, backdrop };
    backdrop.addEventListener('click', hide);
  }

  function hide() {
    if (!open) return;
    const { img, clone, backdrop } = open;
    open = null;
    const to = clone.getBoundingClientRect();
    const from = img.getBoundingClientRect();
    clone.style.transform =
      `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    backdrop.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    setTimeout(() => { img.style.visibility = ''; backdrop.remove(); }, DURATION);
  }

  document.addEventListener('click', (e) => {
    const img = e.target.closest('.media img');
    if (img && !open) show(img);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  // Scrolling while enlarged puts it back (and doesn't scroll the page)
  window.addEventListener('wheel', (e) => {
    if (!open) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    hide();
  }, { capture: true, passive: false });
  window.addEventListener('touchmove', () => hide(), { passive: true });
  window.addEventListener('resize', () => hide());

  return { show, hide };
})();


/* ---------- Contact/About panel ----------
   Opens over the page (white at 93%) from "Contact/About" in the header.
   Closes with the same link, Esc, or a click on empty space. */
const InfoPanel = (() => {
  const toggles = [...document.querySelectorAll('.info-toggle')];
  if (!toggles.length) return null;

  const section = (cls, heading, ...content) => {
    const s = el('section', 'info-block ' + cls);
    s.appendChild(el('h2', 'info-heading', heading));
    content.forEach((c) => s.appendChild(c));
    return s;
  };
  const link = (text, href, external) => {
    const a = el('a', 'info-link', text);
    a.href = href || '#';
    if (!href) a.addEventListener('click', (e) => e.preventDefault());   // address not filled in yet
    else if (external) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  };

  const emailLink = () => {
    const a = el('a', 'info-link', 'Email');
    a.href = '#';
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const [user, site, end] = INFO.email.map((p) => p.split('').reverse().join(''));
      window.location.href = 'mailto:' + user + String.fromCharCode(64) + site + '.' + end;
    });
    return a;
  };

  const panel = el('div', 'info-panel');
  panel.id = 'info-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'Contact and About');
  const grid = el('div', 'info-grid');
  const contact = el('div', 'info-links');
  contact.append(
    emailLink(),
    link('LinkedIn', INFO.linkedin, true)
  );
  grid.append(
    section('info-about', 'About', ...INFO.about.map((t) => el('p', '', t))),
    section('info-contact', 'Contact', contact),
    section('info-experience', 'Experience', el('p', '', INFO.experience)),
    section('info-education', 'Education', el('p', '', INFO.education))
  );
  panel.appendChild(grid);
  document.body.appendChild(panel);

  let isOpen = false;
  function open() {
    if (isOpen) return;
    isOpen = true;
    document.body.classList.add('info-open');
    toggles.forEach((t) => { t.setAttribute('aria-expanded', 'true'); t.textContent = 'Close'; });
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    document.body.classList.remove('info-open');
    toggles.forEach((t) => { t.setAttribute('aria-expanded', 'false'); t.textContent = 'Contact/About'; t.blur(); });
  }
  toggles.forEach((t) => {
    t.setAttribute('aria-controls', 'info-panel');
    t.setAttribute('aria-expanded', 'false');
    t.addEventListener('click', (e) => { e.preventDefault(); isOpen ? close() : open(); });
  });
  // a click anywhere that isn't the text or a link closes it
  panel.addEventListener('click', (e) => { if (!e.target.closest('.info-block p, .info-heading, a')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  // the page underneath doesn't scroll while it's open
  panel.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
  window.addEventListener('pageshow', (e) => { if (e.persisted) close(); });

  return { open, close, get isOpen() { return isOpen; } };
})();

/* ---------- Start ---------- */

// On the live site, "Jack Comstock" links to jackcomstock.work/ rather than /index.html
if (ON_SERVER) document.querySelectorAll('a[href="index.html"]').forEach((a) => a.setAttribute('href', './'));

buildIndex();
buildWork();
