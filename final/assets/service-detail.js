const servicePages = {
  "reparation-optimisation-pc-mac.html": { image: "service-repair-hd.png", domain: "Assistance informatique", domainHref: "../domains/assistance-informatique.html" },
  "montage-pc-mac.html": { image: "service-pc-build-hd.png", domain: "Assistance informatique", domainHref: "../domains/assistance-informatique.html" },
  "setup-bureau-teletravail-gaming.html": { image: "service-setup-hd.png", domain: "Assistance informatique", domainHref: "../domains/assistance-informatique.html" },
  "nas-sauvegarde.html": { image: "service-nas-hd.png", domain: "Assistance informatique", domainHref: "../domains/assistance-informatique.html" },
  "remplacement-ecran-telephone.html": { image: "service-phone-hd.png", domain: "Assistance informatique", domainHref: "../domains/assistance-informatique.html" },
  "site-web-personnalise-formulaire.html": { image: "service-web-hd.png", domain: "Web & présence", domainHref: "../domains/web-presence.html" },
  "logiciels-sur-mesure.html": { image: "service-software-hd.png", domain: "Outils sur mesure", domainHref: "../domains/outils-sur-mesure.html" },
  "domotique-legere.html": { image: "service-smart-home-hd.png", domain: "Maison connectée", domainHref: "../domains/maison-connectee.html" },
};

const page = servicePages[window.location.pathname.split("/").pop()];
const heroGrid = document.querySelector(".service-detail-grid");
const intro = heroGrid?.querySelector(":scope > div");
const title = intro?.querySelector("h1")?.textContent.trim();
const quoteHref = `../index.html?service=${encodeURIComponent(title || "")}#contact`;

if (page && heroGrid && intro && title) {
  const breadcrumb = document.createElement("nav");
  breadcrumb.className = "service-breadcrumb";
  breadcrumb.setAttribute("aria-label", "Vous êtes ici");
  breadcrumb.innerHTML = `<a href="../index.html">Accueil</a><span aria-hidden="true">/</span><a href="${page.domainHref}">${page.domain}</a><span aria-hidden="true">/</span><span>${title}</span>`;
  intro.prepend(breadcrumb);

  const visual = document.createElement("figure");
  visual.className = "service-product-visual";
  const image = document.createElement("img");
  image.src = `../assets/${page.image}`;
  image.alt = title;
  image.decoding = "async";
  visual.append(image);
  heroGrid.append(visual);

  const contentGrid = document.querySelector(".service-detail-section .service-content-grid");
  const contentSection = contentGrid?.closest(".service-detail-section");
  if (contentGrid && contentSection) {
    const cards = [...contentGrid.querySelectorAll(":scope > .service-content-card")];
    const examples = cards.find((card) => card.querySelector("h2")?.textContent.includes("Exemples"));
    const caveats = cards.find((card) => card.querySelector("h2")?.textContent.includes("prévoir"));
    if (examples || caveats) {
      const details = document.createElement("details");
      details.className = "service-extra-details";
      const summary = document.createElement("summary");
      summary.textContent = "Voir des exemples et les détails à prévoir";
      const extra = document.createElement("div");
      extra.className = "service-extra-grid";
      details.append(summary, extra);
      for (const card of [examples, caveats]) {
        if (card) extra.append(card);
      }
      contentSection.append(details);
    }
  }

  const domainLink = document.createElement("a");
  domainLink.href = page.domainHref;
  domainLink.textContent = page.domain;
  const phoneLink = document.createElement("a");
  phoneLink.href = "tel:+33771598081";
  phoneLink.textContent = "07 71 59 80 81";
  const quoteLink = document.createElement("a");
  quoteLink.href = quoteHref;
  quoteLink.textContent = "Demander un devis";
  quoteLink.className = "btn btn-small";
  document.querySelector(".nav-links")?.replaceChildren(domainLink, phoneLink, quoteLink);

  for (const link of document.querySelectorAll('a[href*="#configurateur"]')) {
    link.href = quoteHref;
    link.textContent = "Demander un devis gratuit";
  }

  const cta = document.querySelector(".service-cta-inner");
  if (cta) {
    const link = cta.querySelector("a");
    if (link) {
      link.href = quoteHref;
      link.textContent = "Demander un devis gratuit";
    }
  }
}
