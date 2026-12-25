(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const offer = location.pathname.split('/').pop().replace(/\.html$/, '');
  const validOffers = ['web-presence', 'assistance-informatique', 'maison-connectee'];
  const images = {
    'web-presence': 'service-web-hd.png',
    'assistance-informatique': 'service-pc-build-hd.png',
    'maison-connectee': 'service-nas-hd.png',
  };
  let returning = false;

  async function prepareHome(destination) {
    const home = new URL(destination.href);
    home.search = '';
    home.hash = '';
    const [pageResponse, cssResponse] = await Promise.all([
      fetch(home.href),
      fetch(new URL('tailwind.css', home).href),
    ]);
    if (!pageResponse.ok || !cssResponse.ok) throw new Error('Home page unavailable');
    const [html, css] = await Promise.all([pageResponse.text(), cssResponse.text()]);
    const page = new DOMParser().parseFromString(html, 'text/html');
    const app = page.querySelector('script[data-home-app]');
    const root = page.querySelector('#root');
    const styles = page.head.querySelector('style');
    if (!app || !root || !styles) throw new Error('Home page is not ready for an in-page transition');
    return { page, app: app.textContent, styles: styles.textContent, css };
  }

  function showHome(destination, home, transition) {
    const overlay = document.createElement('div');
    overlay.className = 'return-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.backgroundImage = `url("${new URL(`../assets/${images[offer]}`, location.href).href}")`;
    const placeholder = document.createElement('div');
    placeholder.className = 'return-preload-header';
    placeholder.setAttribute('aria-hidden', 'true');
    const brand = document.createElement('div');
    const logo = document.createElement('img');
    logo.src = new URL('../assets/logo-sts.png', location.href).href;
    logo.alt = '';
    const name = document.createElement('span');
    name.textContent = 'ORELLANATECH';
    brand.append(logo, name);
    placeholder.append(brand);
    const root = document.createElement('div');
    root.id = 'root';
    const homeStyles = document.createElement('style');
    homeStyles.textContent = `${home.styles}\n${home.css}`;
    const app = document.createElement('script');
    app.textContent = home.app;

    history.pushState({ offerReturn: true }, '', destination.href);
    window.__offerReturn = transition;
    try { sessionStorage.removeItem('offer-return'); } catch { /* No storage is needed after the swap. */ }
    document.documentElement.classList.remove('offer-arrival', 'return-scrolling', 'return-leaving');
    document.documentElement.classList.add('offer-returning');
    document.head.appendChild(homeStyles);
    document.querySelector('link[href="domain.css"]')?.remove();
    document.title = home.page.title;
    document.body.className = home.page.body.className;
    document.body.replaceChildren(overlay, placeholder, root);
    document.body.appendChild(app);
    window.setTimeout(() => {
      overlay.remove();
      placeholder.remove();
      document.documentElement.classList.remove('offer-returning');
    }, 7000);
    window.addEventListener('popstate', () => {
      if (!location.pathname.endsWith('/index.html') && !location.pathname.endsWith('/')) location.reload();
    });
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || returning || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download') || reducedMotion.matches || !validOffers.includes(offer)) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin || !destination.pathname.endsWith('/index.html') || !['#services', '#realisations', '#contact'].includes(destination.hash)) return;
    const transition = { offer, time: Date.now() };
    try {
      sessionStorage.setItem('offer-return', JSON.stringify(transition));
    } catch { return; }
    event.preventDefault();
    returning = true;
    const homeReady = prepareHome(destination);
    // Attach a rejection handler immediately while the hero animation is playing.
    homeReady.catch(() => {});
    document.documentElement.classList.add('return-scrolling');
    const startY = window.scrollY;
    const duration = startY < 3 ? 1 : 300;
    const start = performance.now();
    const moveToHero = now => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo({ top: startY * (1 - eased), behavior: 'instant' });
      if (progress < 1) requestAnimationFrame(moveToHero);
      else {
        document.documentElement.classList.add('return-leaving');
        window.setTimeout(async () => {
          try {
            const home = await homeReady;
            showHome(destination, home, transition);
          } catch {
            location.assign(destination.href);
          }
        }, 500);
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
