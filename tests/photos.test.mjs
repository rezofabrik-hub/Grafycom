/**
 * Le depot de photos du back-office — src/admin.js
 *
 * Teste contre le VRAI schema (src/schema.sql, dans un SQLite en
 * memoire) et le vrai code de l'API. Seul le seau R2 est simule, faute
 * d'equivalent local.
 *
 *   node --test        (depuis la racine du depot)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { api } from "../src/admin.js";
import { fauxEnv, image, JPEG, PNG, HEIC } from "./faux-env.mjs";

const QUI = "rezofabrik@gmail.com";

/** Appelle l'API comme le Worker le fait. */
async function appel(env, methode, chemin, { corps, type, longueur } = {}) {
  const url = new URL("https://grafycom.fr/admin/api" + chemin);
  const init = { method: methode };
  if (corps !== undefined) {
    init.body = corps;
    init.headers = {};
    if (type) init.headers["Content-Type"] = type;
    if (longueur !== undefined) init.headers["Content-Length"] = String(longueur);
  }
  const r = await api(new Request(url, init), env, url, QUI);
  const brut = await r.clone().text();
  let donnees = null;
  try { donnees = JSON.parse(brut); } catch { /* une image, pas du JSON */ }
  return { code: r.status, donnees, brut, reponse: r };
}

const depose = (env, octets, nom = "photo.jpg", cible = "publication", id = "abc123") =>
  appel(env, "PUT", `/photo?cible=${cible}&id=${id}&nom=${encodeURIComponent(nom)}`,
        { corps: octets });

test("sans R2, l'API le dit clairement au lieu de planter", async () => {
  const env = fauxEnv({ avecSeau: false });
  const r = await appel(env, "GET", "/photos?id=abc123");
  assert.equal(r.code, 503);
  assert.match(r.donnees.detail, /R2 n'est pas encore branché/);
});

test("une photo deposee arrive dans le seau ET dans l'index", async () => {
  const env = fauxEnv();
  const r = await depose(env, JPEG(5000), "Devanture Été.png");
  assert.equal(r.code, 200);
  // Le nom est reconstruit d'apres les octets, pas d'apres l'extension.
  assert.equal(r.donnees.nom, "Devanture-Ete.jpg");
  assert.equal(r.donnees.type, "image/jpeg");
  assert.equal(r.donnees.octets, 5000);
  assert.equal(env.FICHIERS._objets.size, 1, "l'objet est dans le seau");

  const l = await appel(env, "GET", "/photos?id=abc123");
  assert.equal(l.donnees.photos.length, 1);
  assert.equal(l.donnees.photos[0].nom, "Devanture-Ete.jpg");
  assert.equal(l.donnees.photos[0].publique, 0, "privée par défaut");
});

test("le type vient des octets, jamais de l'en-tete", async () => {
  const env = fauxEnv();
  // Le navigateur annonce du PNG ; les octets disent JPEG.
  const r = await appel(env, "PUT", "/photo?id=abc123&nom=x.png",
                        { corps: JPEG(2000), type: "image/png" });
  assert.equal(r.donnees.type, "image/jpeg");
  assert.equal(r.donnees.nom, "x.jpg");
});

test("une photo d'iPhone (HEIC) est acceptee", async () => {
  const env = fauxEnv();
  const r = await depose(env, HEIC(3000), "IMG_4821.HEIC");
  assert.equal(r.code, 200, r.brut);
  assert.equal(r.donnees.type, "image/heic");
});

test("un PDF est refuse ici, contrairement au formulaire de contact", async () => {
  const env = fauxEnv();
  const r = await depose(env, image("%PDF-1.7", 4000), "cahier.jpg");
  assert.equal(r.code, 415);
  assert.match(r.donnees.detail, /application\/pdf/);
  assert.equal(env.FICHIERS._objets.size, 0, "rien n'a été stocké");
});

test("ce qui n'est pas une image est refuse", async () => {
  const env = fauxEnv();
  for (const [quoi, tete] of [["un zip", "PK\u0003\u0004"], ["un exécutable", "MZ\u0090"],
                              ["du texte", "Bonjour Sandra"]]) {
    const r = await depose(env, image(tete, 2000));
    assert.equal(r.code, 415, quoi);
  }
  assert.equal(env.FICHIERS._objets.size, 0);
});

test("un fichier vide est refuse", async () => {
  const env = fauxEnv();
  const r = await depose(env, new Uint8Array(0));
  assert.equal(r.code, 400);
  assert.match(r.donnees.erreur, /vide/);
});

test("une image trop lourde est refusee, en-tete ou pas", async () => {
  const env = fauxEnv();
  // Annoncee trop lourde : refusee avant meme d'etre lue.
  const a = await appel(env, "PUT", "/photo?id=abc123&nom=g.jpg",
                        { corps: JPEG(1000), longueur: 40 * 1024 * 1024 });
  assert.equal(a.code, 413);
  // En-tete muet, mais les octets depassent : refusee quand meme.
  const b = await depose(env, JPEG(16 * 1024 * 1024));
  assert.equal(b.code, 413);
  assert.equal(env.FICHIERS._objets.size, 0);
});

test("dix photos passent, la onzieme est refusee", async () => {
  const env = fauxEnv();
  for (let i = 1; i <= 10; i++) {
    const r = await depose(env, JPEG(1000 + i), `p${i}.jpg`);
    assert.equal(r.code, 200, `photo ${i}`);
  }
  const onze = await depose(env, JPEG(1111), "p11.jpg");
  assert.equal(onze.code, 409);
  assert.match(onze.donnees.erreur, /10 photos au maximum/);
  assert.equal(env.FICHIERS._objets.size, 10);
});

test("publications et produits ne partagent pas leur quota", async () => {
  const env = fauxEnv();
  for (let i = 1; i <= 10; i++) await depose(env, JPEG(1000 + i), `p${i}.jpg`);
  const p = await depose(env, PNG(2000), "produit.png", "produit", "chemise-1");
  assert.equal(p.code, 200, "le produit a son propre quota");
  assert.ok(p.donnees.cle.startsWith("prod/chemise-1/"), p.donnees.cle);
});

test("une cible inconnue ou un identifiant hostile est refuse", async () => {
  const env = fauxEnv();
  assert.equal((await depose(env, JPEG(), "x.jpg", "client", "abc")).code, 400);
  assert.equal((await depose(env, JPEG(), "x.jpg", "publication", "../../etc")).code, 400);
  assert.equal((await depose(env, JPEG(), "x.jpg", "publication", "")).code, 400);
  assert.equal((await depose(env, JPEG(), "x.jpg", "publication", "a".repeat(65))).code, 400);
});

test("relecture : l'image ressort avec son type et sans indexation", async () => {
  const env = fauxEnv();
  const { donnees } = await depose(env, PNG(3000), "planche.png");
  const r = await appel(env, "GET", "/photo?cle=" + encodeURIComponent(donnees.cle));
  assert.equal(r.code, 200);
  assert.equal(r.reponse.headers.get("Content-Type"), "image/png");
  assert.match(r.reponse.headers.get("Cache-Control"), /private/);
  assert.match(r.reponse.headers.get("X-Robots-Tag"), /noindex/);
});

test("une cle fabriquee ne sort rien du seau", async () => {
  const env = fauxEnv();
  await depose(env, JPEG(2000), "vraie.jpg");
  for (const cle of ["../../secret", "pub/abc123/../../x", "autre/abc/x.jpg",
                     "pub//x.jpg", ""]) {
    const r = await appel(env, "GET", "/photo?cle=" + encodeURIComponent(cle));
    assert.equal(r.code, 400, cle || "(vide)");
  }
});

test("suppression : l'objet et la ligne partent ensemble", async () => {
  const env = fauxEnv();
  const { donnees } = await depose(env, JPEG(2000), "a-jeter.jpg");
  const r = await appel(env, "DELETE", "/photo?cle=" + encodeURIComponent(donnees.cle));
  assert.equal(r.code, 200);
  assert.equal(env.FICHIERS._objets.size, 0, "plus d'objet");
  const l = await appel(env, "GET", "/photos?id=abc123");
  assert.equal(l.donnees.photos.length, 0, "plus de ligne");
});

test("supprimer deux fois renvoie introuvable, sans casser", async () => {
  const env = fauxEnv();
  const { donnees } = await depose(env, JPEG(2000));
  await appel(env, "DELETE", "/photo?cle=" + encodeURIComponent(donnees.cle));
  const r = await appel(env, "DELETE", "/photo?cle=" + encodeURIComponent(donnees.cle));
  assert.equal(r.code, 404);
});

test("l'ordre du carrousel se change, et la premiere image compte", async () => {
  const env = fauxEnv();
  const cles = [];
  for (let i = 1; i <= 3; i++) {
    const { donnees } = await depose(env, JPEG(1000 + i), `p${i}.jpg`);
    cles.push(donnees.cle);
  }
  const inverse = [...cles].reverse();
  const r = await appel(env, "POST", "/photo/ordre",
                        { corps: JSON.stringify({ cles: inverse }) });
  assert.equal(r.code, 200);
  const l = await appel(env, "GET", "/photos?id=abc123");
  assert.deepEqual(l.donnees.photos.map((p) => p.cle), inverse,
                   "l'ordre enregistré est celui demandé");
});

test("un ordre avec une cle hostile est refuse en bloc", async () => {
  const env = fauxEnv();
  const { donnees } = await depose(env, JPEG(2000));
  const r = await appel(env, "POST", "/photo/ordre",
    { corps: JSON.stringify({ cles: [donnees.cle, "../../etc/passwd"] }) });
  assert.equal(r.code, 400);
});

test("chaque geste laisse une trace dans le journal", async () => {
  const env = fauxEnv();
  const { donnees } = await depose(env, JPEG(2000), "tracee.jpg");
  await appel(env, "DELETE", "/photo?cle=" + encodeURIComponent(donnees.cle));
  const { results } = await env.DB.prepare(
    "SELECT qui, quoi FROM journal ORDER BY id").all();
  assert.equal(results.length, 2);
  assert.equal(results[0].qui, QUI);
  assert.match(results[0].quoi, /photo ajoutée \(2 ko\)/);
  assert.match(results[1].quoi, /photo supprimée/);
});

test("une route photo inconnue renvoie 404, pas une erreur serveur", async () => {
  const env = fauxEnv();
  assert.equal((await appel(env, "GET", "/photo/inconnu")).code, 404);
  assert.equal((await appel(env, "PATCH", "/photo?cle=pub/a/b.jpg")).code, 404);
});
