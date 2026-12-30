/* cozy.js — scrapbook motion & artifacts. Defensive, no deps. */
(() => {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const isDark = body.classList.contains('cozy-dark');
  const isCalm = body.classList.contains('cozy-calm');
  const revealTargets = document.querySelectorAll('[data-reveal], .card, .meme, .charge, .evidence .card, .letter-card, .thank-card, .music-card, .chapter-links a, .next-chapter-entry, .hero-copy, .hero-art, .verdict, .report');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealTargets.forEach((el) => { if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', ''); io.observe(el); });
  } else revealTargets.forEach((el) => el.classList.add('is-visible'));

  const light = ['💗', '✨', '♡', '✦', '🌸', '⭐'];
  const calm = ['✨', '✦', '♡'];
  const glyphs = isCalm ? calm : light;
  function spawn(host, count) {
    if (reduceMotion || isDark || !host) return;
    for (let i=0;i<count;i++) {
      const s=document.createElement('span'); s.className='cozy-sprinkle'; s.setAttribute('aria-hidden','true');
      s.textContent=glyphs[Math.floor(Math.random()*glyphs.length)];
      s.style.left=(8+Math.random()*84)+'%'; s.style.bottom=(5+Math.random()*25)+'%';
      s.style.setProperty('--dur',(6+Math.random()*4).toFixed(2)+'s');
      s.style.setProperty('--delay',(Math.random()*3).toFixed(2)+'s');
      s.style.fontSize=(.7+Math.random()*.6).toFixed(2)+'rem'; host.appendChild(s);
    }
  }
  ['.music-card','.letter-card','.thank-card','.hero','.card-container','.charges','.evidence'].forEach(sel=>{
    document.querySelectorAll(sel).forEach(host=>{
      if(getComputedStyle(host).position==='static')host.style.position='relative';
      spawn(host,isCalm?1:2);
    });
  });
  if(body.classList.contains('cozy-romantic'))document.querySelectorAll('.card').forEach(host=>spawn(host,2));

  if(!reduceMotion)document.querySelectorAll('h1,.hero-large,.thank-headline,.page-heading,.card-title,.music-title').forEach(h=>h.classList.add('cozy-twinkle'));
  if(!reduceMotion&&!isDark)document.querySelectorAll('.hello-kitty-img,.apology-art,.chapter-art,.illustration img,.top-img,.stamp-svg').forEach(img=>img.classList.add('cozy-bob'));
  document.querySelectorAll('.card-image-section,.avatar-shell,.letter-card,.card-container').forEach(el=>el.classList.add('cozy-tape'));
  if(!reduceMotion)document.querySelectorAll('.letter-card,.thank-card,.music-card').forEach(card=>{
    const star=document.createElement('span');star.className='cozy-sprinkle';star.setAttribute('aria-hidden','true');star.textContent='✦';
    star.style.top='12%';star.style.right='6%';star.style.setProperty('--dur','4.5s');star.style.setProperty('--delay','.6s');star.style.fontSize='.9rem';card.appendChild(star);
  });
})();