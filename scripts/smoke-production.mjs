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
  ["appel direct disponible", html.includes("tel:+33771598081")],
  ["email direct disponible", html.includes("mailto:orellanatech37@gmail.com")],
  ["CTA des pages service vers le contact", serviceDetailScript.includes("index.html#contact")],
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
  "services/reparation-optimisation-pc-mac.html",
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
