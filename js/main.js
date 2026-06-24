/* ================================================================
   FREIBERG SCIENCE CITY – Main JavaScript
   ================================================================ */

/* --- Navigation: Scroll-Klasse + Hamburger --- */
(function () {
  const nav      = document.querySelector('.nav');
  const burger   = document.querySelector('.nav-burger');
  const navMenu  = document.querySelector('.nav-menu');

  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        burger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* Aktive Seite im Menü markieren */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* --- Hero-Entrance-Animationen --- */
(function () {
  const targets = [
    { sel: '.hero-eyebrow',  delay: 250 },
    { sel: '.hero-title',    delay: 480 },
    { sel: '.hero-tagline',  delay: 680 },
    { sel: '.hero-cta',      delay: 880 },
  ];

  window.addEventListener('load', () => {
    targets.forEach(({ sel, delay }) => {
      const el = document.querySelector(sel);
      if (!el) return;
      setTimeout(() => {
        el.style.transition = 'opacity 0.85s ease, transform 0.85s ease';
        el.style.opacity    = '1';
        el.style.transform  = 'translateY(0)';
      }, delay);
    });
  });
})();

/* --- Scroll-Reveal mit IntersectionObserver --- */
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

  document.querySelectorAll('.reveal, .reveal-l, .reveal-r, .reveal-s').forEach(el => io.observe(el));
})();

/* --- Counter-Animation --- */
(function () {
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const duration = 1800;
    const start    = performance.now();

    function tick(now) {
      const t       = Math.min((now - start) / duration, 1);
      const current = Math.floor(easeOutCubic(t) * target);
      el.textContent = prefix + current.toLocaleString('de-DE') + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number[data-target]').forEach(el => io.observe(el));
})();

/* --- Gold-Partikel im Hero --- */
(function () {
  const container = document.querySelector('.hero-particles');
  if (!container) return;

  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = [
      `left: ${Math.random() * 100}%`,
      `--dur: ${9 + Math.random() * 12}s`,
      `--delay: ${Math.random() * 10}s`,
      `--drift: ${(Math.random() - 0.5) * 80}px`,
      `width: ${1 + Math.random() * 2.5}px`,
      `height: ${1 + Math.random() * 2.5}px`,
    ].join(';');
    container.appendChild(p);
  }
})();

/* --- Parallax für Förderturm im Hero --- */
(function () {
  const el = document.querySelector('.hero-foerderturm');
  if (!el) return;

  window.addEventListener('scroll', () => {
    el.style.transform = `translateY(${window.scrollY * 0.12}px)`;
  }, { passive: true });
})();

/* --- Scroll zum nächsten Abschnitt --- */
(function () {
  const btn  = document.querySelector('.hero-scroll');
  const hero = document.querySelector('.hero');
  if (!btn || !hero) return;

  btn.addEventListener('click', () => {
    const next = hero.nextElementSibling;
    if (next) next.scrollIntoView({ behavior: 'smooth' });
  });
})();

/* --- Smooth Scroll für Anker-Links --- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
