/**
 * Le back-office dans un vrai navigateur.
 *
 * POURQUOI CE FICHIER N'EST PAS UN .test.mjs
 * Il demande Chromium, que l'integration continue n'installe pas. Il se
 * lance a la main :
 *
 *   node tests/navigateur.mjs
 *
 * CE QU'IL SERT A TROUVER
 * Ce que la relecture ne voit pas. Un selecteur CSS qui vise trois
 * boutons au lieu d'un, une vignette qui deborde, un gestionnaire qui ne
 * se rebranche pas apres un rechargement : rien de tout cela n'apparait
 * en lisant le code, et tout se voit a l'ecran.
 */
import http from "node:http";
import { PAGE_ADMIN } from "../src/admin-page.js";
import { api } from "../src/admin.js";
import { fauxEnv, JPEG, PNG } from "./faux-env.mjs";

const env = fauxEnv();
const QUI = "rezofabrik@gmail.com";

// Trois publications et deux produits, pour avoir de quoi regarder.
for (let i = 1; i <= 3; i++) {
  await env.DB.prepare(
    "INSERT INTO publications (id,cycle,jour,heure,canal,titre,texte,hashtags,visuel,statut,note,rang,maj)"
    + " VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)"
  ).bind("pub" + i, "test", "2027-01-0" + i, "19 h 00", "Instagram + Facebook",
         "Publication " + i, "Le texte de la publication " + i + ".", "#test", "",
         "valide", "", i, "2026-12-29").run();
}
await env.DB.prepare(
  "INSERT INTO produits (id,nom,reference,description,prix_cents,quantite,unite,seuil,statut,maj)"
  + " VALUES (?,?,?,?,?,?,?,?,?,?)"
).bind("chemise", "Chemise brodée", "CH-01", "Coton, broderie catalane",
       4500, 7, "pièces", 3, "en-vente", "2026-12-29").run();

const serveur = http.createServer(async (req, res) => {
  const url = new URL(req.url, "https://grafycom.fr");
  if (url.pathname.startsWith("/admin/api")) {
    const morceaux = [];
    for await (const c of req) morceaux.push(c);
    const corps = morceaux.length ? Buffer.concat(morceaux) : undefined;
    const r = await api(new Request(url, {
      method: req.method, body: corps,
      headers: req.headers.accept ? { Accept: req.headers.accept } : {},
      duplex: "half",
    }), env, url, QUI);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(PAGE_ADMIN);
});
await new Promise((r) => serveur.listen(8799, r));

const pw = await import("/opt/node-tools/node_modules/playwright/index.js");
const { chromium } = pw.default;
const nav = await chromium.launch();
const page = await nav.newPage({ viewport: { width: 1100, height: 900 } });

const erreurs = [];
page.on("console", (m) => { if (m.type() === "error") erreurs.push(m.text()); });
page.on("pageerror", (e) => erreurs.push("pageerror: " + e.message));

let ok = 0, ko = 0;
const dit = (b, quoi) => { if (b) { ok++; console.log("  ok    " + quoi); }
                           else { ko++; console.log("  ÉCHEC " + quoi); } };

await page.goto("http://127.0.0.1:8799/admin", { waitUntil: "networkidle" });

// --- Publications -------------------------------------------------
await page.click(".ligne[data-id=pub1] .tete");
await page.waitForSelector(".ligne[data-id=pub1] .depot");
dit(await page.isVisible(".ligne[data-id=pub1] .depot"), "la zone de dépôt s'ouvre avec la publication");
dit((await page.textContent(".ligne[data-id=pub1] .depot span")).includes("10 places"),
    "elle annonce les dix places disponibles");

// Deposer par le VRAI chemin : le champ de fichiers, qui declenche le
// gestionnaire, qui appelle l'API, qui recharge la zone. Passer par un
// fetch direct aurait court-circuite tout cela - et c'est exactement ce
// qu'une premiere version de ce test faisait, en echouant pour une
// raison qui n'avait rien a voir avec le produit.
const fichier = (nom, tete, type) => {
  const o = new Uint8Array(4096); o.set(tete);
  return { name: nom, mimeType: type, buffer: Buffer.from(o) };
};
const JPG = (n) => fichier(n, [0xff, 0xd8, 0xff, 0xe0], "image/jpeg");
const PNGF = (n) => fichier(n, [0x89, 0x50, 0x4e, 0x47], "image/png");

await page.setInputFiles(".ligne[data-id=pub1] .depot input",
                         [JPG("planche-1.jpg"), PNGF("planche-2.png")]);
await page.waitForSelector(".ligne[data-id=pub1] .ph", { timeout: 10000 });
const vignettes = await page.$$(".ligne[data-id=pub1] .ph");
dit(vignettes.length === 2, "deux photos deposees s'affichent (" + vignettes.length + ")");
dit((await page.textContent(".ligne[data-id=pub1] .depot span")).includes("8 places"),
    "le compteur de places restantes se met a jour");

// Un fichier refuse doit le DIRE, et ne pas emporter les autres.
await page.setInputFiles(".ligne[data-id=pub1] .depot input",
  [JPG("bonne.jpg"), fichier("menteuse.jpg", [66, 111, 110, 106], "image/jpeg")]);
await page.waitForFunction(() =>
  document.querySelector(".ligne[data-id=pub1] .rapport").textContent.length > 0,
  null, { timeout: 10000 });
const rapport = await page.textContent(".ligne[data-id=pub1] .rapport");
dit(/menteuse\.jpg/.test(rapport), "le refus nomme le fichier fautif");
dit(/1 déposée/.test(rapport), "et dit combien sont passees malgre tout");
dit((await page.$$(".ligne[data-id=pub1] .ph")).length === 3,
    "la bonne photo du meme lot est bien arrivee");

// Le defaut que la relecture a trouve : trois boutons dans le meme coin.
const coins = await page.evaluate(() => {
  const ph = document.querySelector(".ligne[data-id=pub1] .ph");
  return [...ph.querySelectorAll("button")].map((b) => {
    const r = b.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
  });
});
dit(coins.length === 3, "chaque vignette porte trois boutons : retirer, avancer, reculer");
const empiles = coins.some((a, i) => coins.some((b, j) =>
  i !== j && Math.abs(a.x - b.x) < 5 && Math.abs(a.y - b.y) < 5));
dit(!empiles, "aucun bouton n'est empilé sur un autre");
dit(coins.every((c) => c.w >= 24 && c.h >= 24), "tous les boutons font au moins 24 px");

// Les vignettes ne debordent pas de leur colonne.
const deborde = await page.evaluate(() => {
  const z = document.querySelector(".ligne[data-id=pub1] .photos");
  return [...z.querySelectorAll(".ph, .depot")].some(
    (e) => e.getBoundingClientRect().right > z.getBoundingClientRect().right + 1);
});
dit(!deborde, "rien ne déborde de la zone");

// --- L'ordre du carrousel ------------------------------------------
const noms = () => page.$$eval(".ligne[data-id=pub1] .ph a", (a) => a.map((x) => x.title));
const avant = await noms();
await page.click(".ligne[data-id=pub1] .ph:nth-child(2) .rang button[data-sens='-1']");
await page.waitForFunction((n) => {
  const a = [...document.querySelectorAll(".ligne[data-id=pub1] .ph a")].map((x) => x.title);
  return a.length === 3 && a[0] === n;
}, avant[1], { timeout: 10000 });
const apres = await noms();
dit(apres[0] === avant[1] && apres[1] === avant[0], "la flèche échange bien les deux images");
dit(await page.isDisabled(".ligne[data-id=pub1] .ph:first-child .rang button[data-sens='-1']"),
    "la première image ne peut pas remonter");

// L'ordre a-t-il ete ENREGISTRE, ou seulement affiche ?
const enBase = await env.DB.prepare(
  "SELECT nom FROM photos WHERE cible_id = 'pub1' ORDER BY rang").all();
dit(enBase.results[0].nom === apres[0], "l'ordre est enregistré en base, pas seulement à l'écran");

// --- Produits -------------------------------------------------------
await page.click("#o-stock");
await page.waitForSelector(".ligne[data-id=chemise]");
dit(await page.isVisible(".ligne[data-id=chemise] button[data-faire=photos]"),
    "le produit a son bouton Photos");
dit(!(await page.isVisible(".ligne[data-id=chemise] [data-photos]")),
    "sa zone est fermée au départ");
await page.click(".ligne[data-id=chemise] button[data-faire=photos]");
await page.waitForSelector(".ligne[data-id=chemise] .depot");
dit(await page.isVisible(".ligne[data-id=chemise] .depot"), "le bouton ouvre la zone");

// Le geste « Photos » ne doit RIEN modifier du produit.
const q = await env.DB.prepare("SELECT quantite, statut FROM produits WHERE id='chemise'").first();
dit(q.quantite === 7 && q.statut === "en-vente", "ouvrir les photos ne touche pas au produit");

await page.setInputFiles(".ligne[data-id=chemise] .depot input", [JPG("chemise.jpg")]);
await page.waitForSelector(".ligne[data-id=chemise] .ph", { timeout: 10000 });
dit((await page.$$(".ligne[data-id=chemise] .ph")).length === 1, "la photo du produit s'affiche");

// Les quotas sont bien separes.
const cpt = await env.DB.prepare(
  "SELECT cible, COUNT(*) n FROM photos GROUP BY cible ORDER BY cible").all();
dit(cpt.results.length === 2, "publications et produits ont chacun leurs photos");

// --- Telephone -------------------------------------------------------
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(150);
const large = await page.evaluate(() =>
  document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
dit(!large, "pas de défilement horizontal sur un écran de 390 px");

// Le texte de la zone de depot tient-il DANS son cadre ? La capture
// d'ecran a montre le contraire : a 390 px, le compteur de places
// sortait du pointille et le premier mot etait coupe a gauche. Les
// enfants sans dimension - l'input de fichiers est en display:none -
// sont ignores, sinon leur rectangle a zero se lit comme un debordement.
await page.click("#o-pub");
await page.waitForSelector(".ligne[data-id=pub1] .depot");
const debordements = await page.evaluate(() => {
  const d = document.querySelector(".ligne[data-id=pub1] .depot");
  const b = d.getBoundingClientRect();
  const dehors = [...d.children]
    .filter((e) => e.getBoundingClientRect().width > 0)
    .filter((e) => {
      const r = e.getBoundingClientRect();
      return r.left < b.left - 1 || r.right > b.right + 1
          || r.top < b.top - 1 || r.bottom > b.bottom + 1;
    }).map((e) => e.tagName + " « " + e.textContent.trim() + " »");
  return { dehors, coupe: d.scrollWidth > d.clientWidth + 1
                        || d.scrollHeight > d.clientHeight + 1 };
});
dit(!debordements.coupe, "le contenu de la zone de dépôt n'est pas coupé");
dit(debordements.dehors.length === 0,
    "rien ne sort du pointillé" + (debordements.dehors.length
      ? " : " + debordements.dehors.join(", ") : ""));

await page.screenshot({ path: "/tmp/claude-0/s/197666205486/scratchpad/admin-photos.png", fullPage: true });

// Le 415 est provoque expres, par le faux JPEG : c'est le serveur qui
// fait son travail, pas une erreur de la page. Tout le reste compte.
const vraies = erreurs.filter((e) => !/415 \(Unsupported Media Type\)/.test(e));
dit(vraies.length === 0, "aucune erreur inattendue dans la console"
    + (vraies.length ? " : " + vraies.join(" | ") : ""));
dit(erreurs.some((e) => /415/.test(e)), "le refus du faux JPEG est bien remonte");

await nav.close();
serveur.close();
console.log("\n  " + ok + " contrôles passés, " + ko + " échec(s)");
process.exit(ko ? 1 : 0);
