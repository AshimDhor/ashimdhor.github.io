// ===== MOMENTS: a scattered polaroid board =====
// Edit captions and dates here. w/h are the image's width and height (used to keep the shape).
var MOMENTS = [
  { src: '01.jpg', w: 1280, h: 1600, caption: "Team IISM'24", date: '2025' },
  { src: '02.jpg', w: 1600, h: 1200, caption: 'AAAI 2026, Singapore', date: 'Jan 2026' },
  { src: '03.jpg', w: 1600, h: 1200, caption: 'The main hall at AAAI', date: 'Jan 2026' },
  { src: '04.jpg', w: 1200, h: 1600, caption: 'Singapore after dark', date: 'Jan 2026' },
  { src: '05.jpg', w: 1200, h: 1600, caption: 'Year of the Horse', date: 'Jan 2026' },
  { video: 'singapore.mp4', poster: 'singapore-poster.jpg', w: 720, h: 1280, caption: 'A ceiling full of fish, Singapore', date: 'Jan 2026' },
  { src: '06.jpg', w: 1177, h: 1600, caption: 'Match day', date: 'Apr 2026' },
  { src: '07.jpg', w: 1600, h: 1200, caption: 'Office hours', date: 'Apr 2026' },
  { src: '08.jpg', w: 1200, h: 1600, caption: 'Get-together. Left: Dr. Tanmay Basu, IISER Bhopal. Right: Prof. Abhirup Banerjee, IBME, University of Oxford', date: 'Apr 2026' },
  { src: '09.jpg', w: 1200, h: 1600, caption: 'Hallway catch-up', date: 'Apr 2026' },
  { src: '10.jpg', w: 1600, h: 1200, caption: 'Three of us', date: 'Apr 2026' },
  { src: '11.jpg', w: 1600, h: 1200, caption: 'Team dinner', date: 'Jul 2026' },
  { src: '12.jpg', w: 1600, h: 1200, caption: 'An August evening', date: 'Aug 2026' },
  { src: '13.jpg', w: 1067, h: 1600, caption: 'Google DeepMind APAC Research Symposium', date: '2026' },
  { src: '14.jpg', w: 1200, h: 1600, caption: 'The spread', date: 'Oct 2026' },
  { src: '15.jpg', w: 1200, h: 1600, caption: 'Round two', date: 'Oct 2026' },
  { src: '16.jpg', w: 1200, h: 1600, caption: 'Good food, always', date: 'Oct 2026' },
  { src: '17.jpg', w: 1600, h: 1067, caption: 'ASDP 2026, Singapore', date: '2026' },
  { src: '18.jpg', w: 1600, h: 1067, caption: 'A proud handshake', date: '2026' },
  { src: '19.jpg', w: 1536, h: 1024, caption: 'At the podium', date: '2026' },
  { src: '20.jpg', w: 935, h: 1600, caption: '3 eras, 3 champions', date: '' }
];
var DIR = 'assets/img/moments/';

// NeurIPS 2026, Sydney, in the order the photos were taken
var NEURIPS_DIR = 'assets/img/moments/neurips26/';
var NEURIPS = [
  { video: 'icc.mp4', poster: 'icc-poster.jpg', w: 720, h: 406, caption: 'ICC Sydney at night', date: 'Arrival · 05 Dec' },
  { src: 'n02.jpg', w: 1600, h: 1200, caption: 'Waiting for the sun, Coogee', date: 'Day 1 · 06 Dec, 5:44 am' },
  { src: 'n01.jpg', w: 1600, h: 1200, caption: 'And there it is', date: 'Day 1 · 06 Dec, 6:11 am' },
  { video: 'coogee.mp4', poster: 'coogee-poster.jpg', w: 720, h: 406, caption: 'Waves on the Coogee rocks', date: 'Day 1 · 06 Dec' },
  { src: 'n03.jpg', w: 1600, h: 1067, caption: 'Coogee beach trip with friends', date: 'Day 1 · 06 Dec' },
  { src: 'n04.jpg', w: 1600, h: 1200, caption: 'Sydney Opera House', date: 'Day 1 · 06 Dec, 5:18 pm' },
  { src: 'n05.jpg', w: 1600, h: 1200, caption: 'Exploring Sydney: the Opera House', date: 'Day 1 · 06 Dec' },
  { src: 'n13.jpg', w: 1344, h: 756, caption: 'Me at the harbour', date: 'Dec 2026' },
  { src: 'n06.jpg', w: 1600, h: 1200, caption: 'Meeting with Dr. Pin-Yu Chen, IBM Research Scientist', date: 'Day 2 · 07 Dec' },
  { src: 'n07.jpg', w: 1600, h: 1156, caption: 'Poster session: the ITNet paper', date: 'Day 3 · 08 Dec' },
  { src: 'n08.jpg', w: 1200, h: 1600, caption: 'NeurIPS snacks', date: 'Day 3 · 08 Dec' },
  { src: 'n10.jpg', w: 1200, h: 1600, caption: 'Exploring Sydney: a tower of lights', date: 'Day 4 · 09 Dec' },
  { src: 'n09.jpg', w: 1600, h: 1200, caption: 'Exploring Sydney at night', date: 'Day 4 · 09 Dec' },
  { video: 'streets.mp4', poster: 'streets-poster.jpg', w: 720, h: 406, caption: 'Sydney streets, all lit up', date: 'Day 4 · 09 Dec' },
  { src: 'n11.jpg', w: 1600, h: 1200, caption: 'Sydney kangaroos from the NeurIPS exhibition', date: 'Day 5 · 10 Dec' },
  { src: 'n12.jpg', w: 1200, h: 1600, caption: 'Poster session: the Koopman paper', date: 'Day 7 · 12 Dec' }
];

var TAPES = ['rgba(250,220,120,.55)', 'rgba(150,210,230,.55)', 'rgba(240,160,170,.5)', 'rgba(170,220,160,.55)'];
var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
var topZ = 100;
var rand = function (a, b) { return a + Math.random() * (b - a); };

// A scattered polaroid board: drag the photos around, shuffle, tidy, click to open
var mode = 'scatter'; // shared by every board, so one Shuffle/Tidy pair drives them all
var makeBoard = function (board, list, dir) {
  list.forEach(function (m) { m.dir = dir; });

  // Build the cards
  var cards = list.map(function (m, i) {
    var el = document.createElement('figure');
    el.className = 'polaroid';
    el.style.setProperty('--tape', TAPES[i % TAPES.length]);
    el.style.setProperty('--tape-rot', rand(-6, 6).toFixed(1) + 'deg');
    var media = m.video
      ? '<video src="' + dir + m.video + '" poster="' + dir + m.poster + '" muted loop playsinline autoplay preload="metadata"></video><span class="play-badge">&#9654; tap for sound</span>'
      : '<img src="' + dir + m.src + '" alt="' + m.caption.replace(/"/g, '&quot;') + '" loading="lazy" draggable="false">';
    el.innerHTML = '<div class="photo" style="aspect-ratio:' + m.w + '/' + m.h + '">' + media + '</div>' +
      '<figcaption class="caption">' + m.caption + '</figcaption>' +
      '<div class="date">' + (m.date || '&nbsp;') + '</div>';
    el.tabIndex = 0;
    el._i = i;
    el._x = 0; el._y = 0; el._r = 0;
    board.appendChild(el);
    return el;
  });

  var place = function (el) {
    el.style.transform = 'translate(' + el._x + 'px,' + el._y + 'px) rotate(' + el._r + 'deg)';
  };

  // Masonry columns, then (in scatter mode) jitter position and angle
  var layout = function (order) {
    var W = board.clientWidth;
    var gap = W < 600 ? 14 : 26;
    var cols = Math.max(2, Math.floor((W + gap) / 250));
    var cardW = Math.min(240, (W - gap * (cols - 1)) / cols);
    var colW = (W - cardW) / Math.max(1, cols - 1);
    var heights = [];
    for (var c = 0; c < cols; c++) heights.push(20);
    board.style.setProperty('--card-w', cardW + 'px');
    var jitter = mode === 'scatter';
    (order || cards).forEach(function (el) {
      var col = heights.indexOf(Math.min.apply(null, heights));
      var h = el.offsetHeight;
      var x = col * colW;
      var y = heights[col];
      if (jitter) {
        x += rand(-0.3, 0.3) * Math.min(colW, cardW);
        y += rand(-18, 18);
        el._r = rand(-9, 9);
      } else {
        el._r = 0;
      }
      el._x = Math.max(0, Math.min(W - cardW, x));
      el._y = Math.max(8, y);
      heights[col] += h + (jitter ? gap * 0.4 : gap);
      place(el);
    });
    board.style.height = Math.max.apply(null, heights) + 60 + 'px';
  };

  // Intro: deal the cards out from a pile in the middle
  var deal = function () {
    var W = board.clientWidth;
    cards.forEach(function (el) {
      el.style.transition = 'none';
      el._x = W / 2 - el.offsetWidth / 2;
      el._y = 40;
      el._r = rand(-25, 25);
      el.style.opacity = '0';
      place(el);
    });
    board.offsetHeight; // apply the pile before animating out
    cards.forEach(function (el, i) {
      el.style.transition = '';
      el.style.transitionDelay = (still ? 0 : i * 55) + 'ms';
      el.style.opacity = '1';
    });
    layout();
    setTimeout(function () { cards.forEach(function (el) { el.style.transitionDelay = ''; }); }, 2200);
  };

  var shuffle = function () {
    var order = cards.slice().sort(function () { return Math.random() - 0.5; });
    order.forEach(function (el, i) { el.style.zIndex = i + 1; });
    layout(order);
  };
  var relayout = function () {
    cards.forEach(function (el) { el.style.zIndex = ''; });
    layout();
  };

  // Drag with a mouse; tap or click opens the photo
  var drag = null;
  cards.forEach(function (el) {
    el.addEventListener('pointerdown', function (e) {
      drag = { el: el, sx: e.clientX, sy: e.clientY, ox: el._x, oy: el._y, moved: false, mouse: e.pointerType === 'mouse' };
      if (drag.mouse) {
        el.setPointerCapture(e.pointerId);
        el.style.zIndex = ++topZ;
      }
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag || drag.el !== el) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
      if (!drag.mouse || !drag.moved) return;
      el.classList.add('dragging');
      el._x = drag.ox + dx;
      el._y = drag.oy + dy;
      place(el);
    });
    el.addEventListener('pointerup', function () {
      if (!drag || drag.el !== el) return;
      el.classList.remove('dragging');
      if (!drag.moved) openBox(list, el._i);
      drag = null;
    });
    el.addEventListener('pointercancel', function () { el.classList.remove('dragging'); drag = null; });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBox(list, el._i); }
    });
  });

  var resizeTimer;
  addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { layout(); }, 150);
  });

  deal();
  return { shuffle: shuffle, relayout: relayout };
};

// Lightbox
var box = document.getElementById('lightbox');
var boxMedia = document.getElementById('lb-media');
var boxCap = document.getElementById('lb-caption');
var boxDate = document.getElementById('lb-date');
var boxCount = document.getElementById('lb-count');
var current = 0;
var list = MOMENTS; // the group being viewed: NeurIPS or everything else

var show = function (i) {
  current = (i + list.length) % list.length;
  var m = list[current];
  boxMedia.innerHTML = m.video
    ? '<video src="' + m.dir + m.video + '" poster="' + m.dir + m.poster + '" controls autoplay playsinline></video>'
    : '<img src="' + m.dir + m.src + '" alt="">';
  boxMedia.querySelector('img, video').setAttribute('alt', m.caption);
  boxCap.textContent = m.caption;
  boxDate.textContent = m.date;
  boxCount.textContent = (current + 1) + ' / ' + list.length;
  var card = box.querySelector('.lb-card');
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = '';
};
var openBox = function (group, i) {
  list = group;
  show(i);
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
};
var closeBox = function () {
  box.classList.remove('open');
  boxMedia.innerHTML = '';
  document.body.style.overflow = '';
};
document.getElementById('lb-prev').addEventListener('click', function () { show(current - 1); });
document.getElementById('lb-next').addEventListener('click', function () { show(current + 1); });
document.getElementById('lb-close').addEventListener('click', closeBox);
box.addEventListener('click', function (e) { if (e.target === box) closeBox(); });
document.addEventListener('keydown', function (e) {
  if (!box.classList.contains('open')) return;
  if (e.key === 'Escape') closeBox();
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});

// Swipe between photos on touch screens
var touchX = null;
box.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
box.addEventListener('touchend', function (e) {
  if (touchX === null) return;
  var dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  touchX = null;
});

var boards = [
  makeBoard(document.getElementById('board-neurips'), NEURIPS, NEURIPS_DIR),
  makeBoard(document.getElementById('board'), MOMENTS, DIR)
];

// One Shuffle / Tidy up pair for every board
var btnTidy = document.getElementById('tidy');
document.getElementById('shuffle').addEventListener('click', function () {
  mode = 'scatter';
  btnTidy.classList.remove('on');
  boards.forEach(function (b) { b.shuffle(); });
});
btnTidy.addEventListener('click', function () {
  mode = mode === 'tidy' ? 'scatter' : 'tidy';
  btnTidy.classList.toggle('on', mode === 'tidy');
  boards.forEach(function (b) { b.relayout(); });
});
