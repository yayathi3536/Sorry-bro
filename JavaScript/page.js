// Shared navigation transitions. Decorative motion lives in JavaScript/cozy.js.
window.fadeTo = (url) => {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    window.location.assign(url);
    return;
  }
  document.body.classList.remove('cozy-enter');
  document.body.classList.add('fadeout');
  window.setTimeout(() => window.location.assign(url), 400);
};

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.hasAttribute('download')) return;
  if (link.target && link.target.toLowerCase() !== '_self') return;
  if (link.relList.contains('external')) return;

  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin || !/\.html$/i.test(destination.pathname)) return;
  event.preventDefault();
  window.fadeTo(destination.href);
});

window.addEventListener('pageshow', () => {
  document.body.classList.remove('fadeout');
  document.body.style.opacity = '';
});
