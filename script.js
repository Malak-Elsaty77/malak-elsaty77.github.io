(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');

  function applyLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.title = dark ? 'Light mode' : 'Dark mode';
  }
  applyLabel();

  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    applyLabel();
  });

  // Mobile menu
  var menuBtn = document.getElementById('menuBtn');
  var links = document.getElementById('navLinks');
  menuBtn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Header border on scroll
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  // Active nav link
  var sections = document.querySelectorAll('main section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a');
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navAnchors.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { so.observe(s); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Typing effect: types "Front-End Developer · React", pauses, erases, repeats
  var typed = document.querySelector('.typed');
  if (typed && !reduceMotion) {
    var parts = [
      { text: 'Front-End Developer ', cls: '' },
      { text: '·', cls: 'dot' },
      { text: ' React', cls: '' }
    ];
    var total = parts.reduce(function (n, p) { return n + p.text.length; }, 0);
    var count = 0, deleting = false;

    function render(n) {
      var html = '', left = n;
      parts.forEach(function (p) {
        if (left <= 0) return;
        var piece = p.text.slice(0, left);
        left -= piece.length;
        html += p.cls ? '<span class="' + p.cls + '">' + piece + '</span>' : piece;
      });
      typed.innerHTML = html;
    }

    function tick() {
      var delay;
      if (!deleting) {
        count++;
        delay = 85 + Math.random() * 60;
        if (count === total) { deleting = true; delay = 1800; }
      } else {
        count--;
        delay = 40;
        if (count === 0) { deleting = false; delay = 500; }
      }
      render(count);
      setTimeout(tick, delay);
    }
    render(0);
    setTimeout(tick, 600);
  }

  // Custom cursor: dot + trailing ring, grows over links/buttons, sparks on click
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !reduceMotion) {
    var dot = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');
    var mx = -100, my = -100, rx = -100, ry = -100;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      root.classList.add('has-cursor');
      root.classList.remove('cursor-hidden');
    });
    document.addEventListener('mouseleave', function () { root.classList.add('cursor-hidden'); });
    document.addEventListener('mouseenter', function () { root.classList.remove('cursor-hidden'); });

    (function follow() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(follow);
    })();

    var hoverSel = 'a, button, .card, .contact-card, .achievement, .chips li';
    document.addEventListener('mouseover', function (e) {
      ring.classList.toggle('hover', !!e.target.closest(hoverSel));
    });
    document.addEventListener('mousedown', function () { ring.classList.add('down'); });
    document.addEventListener('mouseup', function () { ring.classList.remove('down'); });

    document.addEventListener('click', function (e) {
      for (var i = 0; i < 8; i++) {
        var s = document.createElement('span');
        var a = (Math.PI * 2 * i) / 8, d = 22 + Math.random() * 14;
        s.className = 'cursor-spark';
        s.style.left = e.clientX + 'px';
        s.style.top = e.clientY + 'px';
        s.style.setProperty('--dx', Math.cos(a) * d + 'px');
        s.style.setProperty('--dy', Math.sin(a) * d + 'px');
        document.body.appendChild(s);
        setTimeout(function (el) { el.remove(); }.bind(null, s), 650);
      }
    });
  }
})();
