(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const offer = location.pathname.split('/').pop().replace(/\.html$/, '');
  const validOffers = ['web-presence', 'assistance-informatique', 'maison-connectee'];
  let returning = false;

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || returning || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download') || reducedMotion.matches || !validOffers.includes(offer)) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin || !destination.pathname.endsWith('/index.html') || !['#services', '#realisations', '#contact'].includes(destination.hash)) return;
    try {
      sessionStorage.setItem('offer-return', JSON.stringify({ offer, time: Date.now() }));
    } catch { return; }
    event.preventDefault();
    returning = true;
    document.documentElement.classList.add('return-scrolling');
    const startY = window.scrollY;
    const duration = startY < 3 ? 100 : 190;
    const start = performance.now();
    const moveToHero = now => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo({ top: startY * (1 - eased), behavior: 'instant' });
      if (progress < 1) requestAnimationFrame(moveToHero);
      else {
        document.documentElement.classList.add('return-leaving');
        window.setTimeout(() => location.assign(destination.href), 180);
      }
    };
    requestAnimationFrame(moveToHero);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      returning = false;
      document.documentElement.classList.remove('return-scrolling', 'return-leaving');
    }
  });
})();
