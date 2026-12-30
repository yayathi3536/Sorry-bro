/* cozy.js — scrapbook motion & artifacts.
   Safe, defensive, no dependencies. Respects prefers-reduced-motion. */
(() => {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  /* ----- 1. Scroll reveal ----- */
  const revealTargets = document.querySelectorAll(
    '[data-reveal], .card, .meme, .charge, .evidence .card, .letter-card, ' +
    '.thank-card, .music-card, .chapter-links a, .next-chapter-entry'
  );
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealTargets.forEach((el) => {
      if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
      io.observe(el);
    });
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* ----- 2. Floating sprinkles ----- */
  const SPRINKLES = ['💗', '✨', '♡', '✦', '🌸', '⭐'];
  const HOSTS = ['.music-card', '.letter-card', '.thank-card', '.hero', 'main', '.card-container'];

  function spawnSprinkles(host, count = 2) {
    if (reduceMotion || !host) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'cozy-sprinkle';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = SPRINKLES[Math.floor(Math.random() * SPRINKLES.length)];
      s.style.left = (8 + Math.random() * 84) + '%';
      s.style.bottom = (5 + Math.random() * 25) + '%';
      s.style.setProperty('--dur', (6 + Math.random() * 4).toFixed(2) + 's');
      s.style.setProperty('--delay', (Math.random() * 3).toFixed(2) + 's');
      s.style.fontSize = (0.7 + Math.random() * 0.6).toFixed(2) + 'rem';
      host.appendChild(s);
    }
  }

  HOSTS.forEach((sel) => {
    document.querySelectorAll(sel).forEach((host) => {
      const cs = getComputedStyle(host);
      if (cs.position === 'static') host.style.position = 'relative';
      host.style.overflow = 'visible';
      spawnSprinkles(host, 2);
    });
  });

  /* ----- 3. Heading twinkle ----- */
  if (!reduceMotion) {
    document.querySelectorAll('h1, .hero-large, .thank-headline, .page-heading, .card-title, .music-title')
      .forEach((heading) => heading.classList.add('cozy-twinkle'));
  }

  /* ----- 4. Gentle bob on selected decorative images ----- */
  if (!reduceMotion) {
    document.querySelectorAll(
      '.hello-kitty-img, .apology-art, .chapter-art, .illustration img, .top-img, .stamp-svg'
    ).forEach((img) => img.classList.add('cozy-bob'));
  }

  /* ----- 5. Washi tape on selected existing image cards ----- */
  document.querySelectorAll(
    '.meme-photo, .card-image-section, .avatar-shell, .illustration'
  ).forEach((el) => el.classList.add('cozy-tape'));

  /* ----- 6. Tiny corner twinkles ----- */
  if (!reduceMotion) {
    document.querySelectorAll('.letter-card, .thank-card, .music-card').forEach((card) => {
      const star = document.createElement('span');
      star.className = 'cozy-sprinkle';
      star.setAttribute('aria-hidden', 'true');
      star.textContent = '✦';
      star.style.top = '12%';
      star.style.right = '6%';
      star.style.setProperty('--dur', '4.5s');
      star.style.setProperty('--delay', '0.6s');
      star.style.fontSize = '.9rem';
      card.appendChild(star);
    });
  }
})();
