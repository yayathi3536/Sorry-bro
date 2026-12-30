// Restore pages when the browser Back button reuses a cached page.
window.addEventListener('pageshow', () => {
  document.body.classList.remove('fadeout');
  document.body.style.opacity = '';
});
