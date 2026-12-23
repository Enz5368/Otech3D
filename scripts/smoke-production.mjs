import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import { join, resolve } from "node:path";

const productionRoot = resolve(import.meta.dirname, "..", "deploy-dist");
const html = await readFile(join(productionRoot, "index.html"), "utf8");
const serviceDetailScript = await readFile(join(productionRoot, "assets", "service-detail.js"), "utf8");

const checks = [
  ["point de montage", html.includes('id="root"')],
  ["application compilée", html.includes("main-navigation") && html.includes("Appeler maintenant")],
  ["Babel absent du build", !html.includes("babel.min.js")],
  ["imports ESM externes absents", !html.includes("https://esm.sh/")],
  ["styles Tailwind locales", html.includes('href="tailwind.css"') && !html.includes("cdn.tailwindcss.com")],
  ["marque complète visible", html.includes("ORELLANATECH")],
  ["quatre accès directs aux domaines", html.includes("hero-service-hub") && html.includes("domains/maison-connectee.html")],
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
