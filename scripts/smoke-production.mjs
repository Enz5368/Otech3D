import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import { join, resolve } from "node:path";

const productionRoot = resolve(import.meta.dirname, "..", "deploy-dist");
const html = await readFile(join(productionRoot, "index.html"), "utf8");
const serviceDetailScript = await readFile(join(productionRoot, "assets", "service-detail.js"), "utf8");
const domainCss = await readFile(join(productionRoot, "domains", "domain.css"), "utf8");
const deployConfig = await readFile(join(import.meta.dirname, "..", "deploy", "nginx-orellanatech.conf"), "utf8");
const offerCardCount = (html.match(/className:"offer-card"/g) || []).length;

const checks = [
  ["point de montage", html.includes('id="root"')],
  ["application compilée", html.includes("main-navigation") && html.includes("Appeler maintenant")],
  ["Babel absent du build", !html.includes("babel.min.js")],
  ["imports ESM externes absents", !html.includes("https://esm.sh/")],
  ["styles Tailwind locales", html.includes('href="tailwind.css"') && !html.includes("cdn.tailwindcss.com")],
  ["marque complète visible", html.includes("ORELLANATECH")],
  ["trois offres directes", offerCardCount === 3 && html.includes("domains/web-presence.html") && html.includes("domains/assistance-informatique.html") && html.includes("domains/maison-connectee.html") && !html.includes("hero-service-hub")],
  ["bandeau typographique présent", html.includes("hero-wordmark-band") && html.includes("OrellanaTech")],
  ["transition zoom entre les pages", html.includes("@view-transition") && domainCss.includes(".hero.offer-web{view-transition-name:offer-web}") && domainCss.includes(".hero.offer-pc{view-transition-name:offer-pc}") && domainCss.includes(".hero.offer-nas{view-transition-name:offer-nas}")],
  ["ancienne URL redirigée en HTTPS", deployConfig.includes("location = /domains/outils-sur-mesure.html") && deployConfig.includes("return 301 https://orellanatech.fr/domains/web-presence.html")],
  ["appel direct disponible", html.includes("tel:+33771598081")],
  ["email direct disponible", html.includes("mailto:orellanatech37@gmail.com")],
  ["devis service prérempli", serviceDetailScript.includes("index.html?service=")],
  ["détails de service ouverts sans accordéon", !serviceDetailScript.includes("service-viewer-shell") && !serviceDetailScript.includes("service-extra-details")],
];

for (const [label, passed] of checks) {
  if (!passed) throw new Error(`Échec du contrôle de production : ${label}.`);
}

const requiredFiles = [
  "tailwind.css",
  "assets/logo-sts.png",
  "assets/intro-studio-cold.png",
  "assets/cart-basket-ai.png",
  "assets/camille-mathieu-portfolio.jpg",
  "assets/matheo-hemidy-chef.jpg",
  "services/domotique-legere.html",
  "services/logiciels-sur-mesure.html",
  "services/montage-pc-mac.html",
  "services/nas-sauvegarde.html",
  "services/reparation-optimisation-pc-mac.html",
  "services/remplacement-ecran-telephone.html",
  "services/setup-bureau-teletravail-gaming.html",
  "services/site-web-personnalise-formulaire.html",
  "domains/domain.css",
  "domains/assistance-informatique.html",
  "domains/web-presence.html",
  "domains/outils-sur-mesure.html",
  "domains/maison-connectee.html",
  "sitemaps/assistance-informatique.xml",
  "sitemaps/web-presence.xml",
  "sitemaps/outils-sur-mesure.xml",
  "sitemaps/maison-connectee.xml",
];
for (const file of requiredFiles) {
  await access(join(productionRoot, file), constants.R_OK);
}

console.log(`Contrôle de production validé : ${checks.length} vérifications et ${requiredFiles.length} fichiers essentiels.`);
