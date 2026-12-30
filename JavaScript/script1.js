 document.addEventListener('DOMContentLoaded', function () {
      const btn = document.getElementById('nextBtn');
      btn.addEventListener('click', function () {
        if (!btn.dataset.clicked) {
          btn.dataset.clicked = '1';
          btn.textContent = 'Sending love... ❤️';
          setTimeout(() => {
            btn.textContent = 'Next →';
            delete btn.dataset.clicked;
            window.fadeTo('FillHeart.html');
          }, 1400);
        }
      });
    });