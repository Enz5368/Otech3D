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
    let started = false;
    const depart = () => {
      if (started) return;
      started = true;
      document.documentElement.classList.add('return-leaving');
      window.setTimeout(() => location.assign(destination.href), 380);
    };
    if (window.scrollY < 3) {
      depart();
    } else {
      window.addEventListener('scrollend', depart, { once: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(depart, 1100);
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      returning = false;
      document.documentElement.classList.remove('return-leaving');
    }
  });
})();
