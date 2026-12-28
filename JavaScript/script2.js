(() => {
  const centerBox = document.querySelector('.box[data-center="true"]');
  const popup = document.getElementById('popupMessage');
  const nextBtn = document.getElementById('nextBtn');
  const backBtn = document.getElementById('backBtn');

  function navigateWithFade(url) {
    document.body.classList.add('fadeout');
    window.setTimeout(() => { window.location.href = url; }, 450);
  }

  if (centerBox && popup) {
    centerBox.addEventListener('click', () => {
      if (centerBox.disabled) return;
      centerBox.disabled = true;
      centerBox.classList.add('filled');
      centerBox.textContent = '💗';
      centerBox.setAttribute('aria-label', 'Heart completed');
      popup.classList.add('active');
      window.setTimeout(() => {
        popup.classList.remove('active');
        navigateWithFade('ThisIsForYou.html');
      }, 1200);
    });
  }

  nextBtn?.addEventListener('click', () => navigateWithFade('ThisIsForYou.html'));
  backBtn?.addEventListener('click', () => navigateWithFade('Sorry.html'));
})();
