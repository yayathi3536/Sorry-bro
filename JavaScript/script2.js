(() => {
  const centerBox = document.querySelector('.box[data-center="true"]');
  const popup = document.getElementById('popupMessage');
  const nextBtn = document.getElementById('nextBtn');
  const backBtn = document.getElementById('backBtn');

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
        window.fadeTo('ThisIsForYou.html');
      }, 1200);
    });
  }

  nextBtn?.addEventListener('click', () => window.fadeTo('ThisIsForYou.html'));
  backBtn?.addEventListener('click', () => window.fadeTo('Sorry.html'));
})();
