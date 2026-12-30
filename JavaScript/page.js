// Shared page transition helper. Keep it available to inline and deferred page scripts.
window.fadeTo = (url) => {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    window.location.assign(url);
    return;
  }
  document.body.classList.add('fadeout');
  window.setTimeout(() => window.location.assign(url), 350);
};

// Apply the same transition to ordinary same-page HTML links without breaking
// new tabs, downloads, modified clicks, or links explicitly targeting another frame.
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

// Restore a cached page when browser Back/Forward navigation uses the bfcache.
window.addEventListener('pageshow', () => {
  document.body.classList.remove('fadeout');
  document.body.style.opacity = '';
});
