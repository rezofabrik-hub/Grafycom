/**
 * La serrure : identite() et la verification du jeton Cloudflare Access.
 *
 *   node --test        (depuis la racine du depot)
 *
 * POURQUOI CES TESTS COMPTENT PLUS QUE LES AUTRES
 * C'est le seul controle qui separe le back-office du reste d'internet.
 * Une erreur dans un sens et la porte ne s'ouvre jamais ; une erreur
 * dans l'autre et elle s'ouvre a qui passe. Les jetons ci-dessous sont
 * de vrais JWT, signes avec une vraie cle RSA generee pour le test :
 * rien n'est simule, sauf l'adresse d'ou Cloudflare sert ses cles.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { identite } from "../src/admin.js";

const b64url = (buf) => Buffer.from(buf).toString("base64")
  .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

// Deux paires de cles : la bonne, et une autre pour les contrefacons.
const paire = async () => crypto.subtle.generateKey(
  { name: "RSASSA-PKCS1-v1_5", modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
  true, ["sign", "verify"]);

const VRAIE = await paire();
const FAUSSE = await paire();
const KID = "cle-de-test";

const jwkPublique = async (p, kid) => {
  const j = await crypto.subtle.exportKey("jwk", p.publicKey);
  return { ...j, kid, alg: "RS256", use: "sig" };
};
const CERTS = { keys: [await jwkPublique(VRAIE, KID)] };

const EQUIPE = "grafycom";
const AUD = "a".repeat(64);

// « Champ absent du jeton ». En JavaScript, passer undefined a un
// parametre qui a une valeur par defaut declenche cette valeur par
// defaut : impossible, sans marqueur, de distinguer « je ne precise
// rien » de « ce champ ne doit pas exister ». Trois tests ont d'abord
// echoue pour cette raison, en signalant un defaut qui n'existait pas.
const SANS = Symbol("absent");

/** Fabrique un JWT signe. Tout est reglable, pour pouvoir tout casser. */
async function jeton({
  paire: p = VRAIE, kid = KID, aud = AUD, iss = `https://${EQUIPE}.cloudflareaccess.com`,
  exp = Math.floor(Date.now() / 1000) + 3600, nbf, email = "rezofabrik@gmail.com",
  signeAutreChose = false,
} = {}) {
  const tete = b64url(JSON.stringify({ alg: "RS256", kid, typ: "JWT" }));
  const corps = {};
  if (aud !== SANS) corps.aud = aud;
  if (iss !== SANS) corps.iss = iss;
  if (exp !== SANS) corps.exp = exp;
  if (nbf !== undefined) corps.nbf = nbf;
  if (email !== SANS) corps.email = email;
  const charge = b64url(JSON.stringify(corps));
  const aSigner = signeAutreChose ? "autre.chose" : `${tete}.${charge}`;
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", p.privateKey,
                                       new TextEncoder().encode(aSigner));
  return `${tete}.${charge}.${b64url(sig)}`;
}

/** Remplace fetch le temps d'un appel, et compte les passages. */
function avecCerts(reponse = CERTS, statut = 200) {
  const vrai = globalThis.fetch;
  const appels = [];
  globalThis.fetch = async (url) => {
    appels.push(String(url));
    return new Response(statut === 200 ? JSON.stringify(reponse) : "non",
                        { status: statut,
                          headers: { "Content-Type": "application/json" } });
  };
  return { appels, rends: () => { globalThis.fetch = vrai; } };
}

const demande = (jwt) => new Request("https://grafycom.fr/admin", {
  headers: jwt ? { "Cf-Access-Jwt-Assertion": jwt } : {},
});
// Une equipe differente a chaque test : le cache des cles est par
// equipe, donc chaque test repart d'une page blanche sans rien exporter
// qui ne servirait qu'aux tests.
let n = 0;
const env = (sur = {}) => ({
  ADMIN_TEAM: EQUIPE, ADMIN_AUD: AUD, ...sur,
});
const equipeNeuve = () => `${EQUIPE}-${++n}`;

// --- Ce qui doit passer -------------------------------------------

test("un jeton valide donne l'adresse de l'utilisateur", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })),
                 "rezofabrik@gmail.com");
    assert.match(c.appels[0], /cdn-cgi\/access\/certs$/);
  } finally { c.rends(); }
});

test("le nom d'equipe colle en URL complete marche aussi", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ iss: `https://${eq}.cloudflareaccess.com` });
    for (const forme of [`https://${eq}.cloudflareaccess.com`,
                         `https://${eq}.cloudflareaccess.com/`,
                         `  ${eq}  `]) {
      assert.equal(await identite(demande(j), env({ ADMIN_TEAM: forme })),
                   "rezofabrik@gmail.com", `forme refusee : ${forme}`);
    }
  } finally { c.rends(); }
});

test("une audience en tableau est acceptee si la notre y est", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ aud: ["autre-application", AUD],
                            iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })),
                 "rezofabrik@gmail.com");
  } finally { c.rends(); }
});

test("un jeton sans adresse ne bloque pas l'acces mais le signale", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ email: SANS, iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), "inconnu");
  } finally { c.rends(); }
});

// --- Ferme par defaut ----------------------------------------------

test("sans ADMIN_TEAM ni ADMIN_AUD, rien ne passe", async () => {
  const c = avecCerts();
  try {
    const j = await jeton();
    for (const sur of [{ ADMIN_TEAM: "" }, { ADMIN_AUD: "" },
                       { ADMIN_TEAM: "", ADMIN_AUD: "" },
                       { ADMIN_TEAM: "   ", ADMIN_AUD: "  " }]) {
      assert.equal(await identite(demande(j), env(sur)), null,
                   `configuration ouverte a tort : ${JSON.stringify(sur)}`);
    }
    assert.equal(c.appels.length, 0, "aucune cle ne doit meme etre demandee");
  } finally { c.rends(); }
});

// --- Ce qui doit etre refuse ---------------------------------------

test("un jeton absent ou malforme est refuse", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const e = env({ ADMIN_TEAM: eq });
    assert.equal(await identite(demande(null), e), null, "aucun jeton");
    for (const faux of ["", "abc", "a.b", "a.b.c.d", "....", "a..c"]) {
      assert.equal(await identite(demande(faux), e), null, `accepte : ${faux}`);
    }
  } finally { c.rends(); }
});

test("une audience etrangere est refusee", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    for (const aud of ["b".repeat(64), ["x", "y"], SANS, ""]) {
      const j = await jeton({ aud, iss: `https://${eq}.cloudflareaccess.com` });
      assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null,
                   `audience acceptee a tort : ${String(aud)}`);
    }
  } finally { c.rends(); }
});

test("un emetteur etranger est refuse", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    for (const iss of ["https://autre-equipe.cloudflareaccess.com",
                       `http://${eq}.cloudflareaccess.com`,
                       `https://${eq}.cloudflareaccess.com.attaquant.fr`,
                       SANS]) {
      const j = await jeton({ iss });
      assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null,
                   `emetteur accepte a tort : ${String(iss)}`);
    }
  } finally { c.rends(); }
});

test("un jeton expire est refuse", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const maintenant = Math.floor(Date.now() / 1000);
    for (const exp of [maintenant - 1, maintenant - 86400, SANS, "bientot"]) {
      const j = await jeton({ exp, iss: `https://${eq}.cloudflareaccess.com` });
      assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null,
                   `expiration acceptee a tort : ${String(exp)}`);
    }
  } finally { c.rends(); }
});

test("un jeton pas encore valable est refuse", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ nbf: Math.floor(Date.now() / 1000) + 3600,
                            iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null);
  } finally { c.rends(); }
});

test("une signature faite avec une autre cle est refusee", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ paire: FAUSSE, iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null);
  } finally { c.rends(); }
});

test("une signature portant sur autre chose que le jeton est refusee", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ signeAutreChose: true,
                            iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null);
  } finally { c.rends(); }
});

test("un jeton dont la charge a ete modifiee apres signature est refuse", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ iss: `https://${eq}.cloudflareaccess.com` });
    const [tete, charge, sig] = j.split(".");
    const corps = JSON.parse(Buffer.from(charge, "base64url").toString());
    corps.email = "quelquun.dautre@exemple.fr";
    const truque = `${tete}.${b64url(JSON.stringify(corps))}.${sig}`;
    assert.equal(await identite(demande(truque), env({ ADMIN_TEAM: eq })), null);
  } finally { c.rends(); }
});

test("un kid inconnu est refuse", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const j = await jeton({ kid: "cle-inventee", iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null);
  } finally { c.rends(); }
});

test("l'algorithme « none » est refuse", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const tete = b64url(JSON.stringify({ alg: "none", kid: KID, typ: "JWT" }));
    const charge = b64url(JSON.stringify({
      aud: AUD, iss: `https://${eq}.cloudflareaccess.com`,
      exp: Math.floor(Date.now() / 1000) + 3600, email: "intrus@exemple.fr" }));
    for (const j of [`${tete}.${charge}.`, `${tete}.${charge}.AAAA`]) {
      assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null,
                   `« none » accepte : ${j.slice(-8)}`);
    }
  } finally { c.rends(); }
});

// --- Quand Cloudflare ne repond pas --------------------------------

test("si les cles sont injoignables, la porte reste fermee", async () => {
  const eq = equipeNeuve();
  const c = avecCerts(null, 503);
  try {
    const j = await jeton({ iss: `https://${eq}.cloudflareaccess.com` });
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null);
  } finally { c.rends(); }
});

test("une reponse sans cle n'est pas mise en cache", async () => {
  const eq = equipeNeuve();
  const vide = avecCerts({ keys: [] });
  const j = await jeton({ iss: `https://${eq}.cloudflareaccess.com` });
  try {
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })), null,
                 "une reponse vide ne doit pas ouvrir");
  } finally { vide.rends(); }

  // Cloudflare se remet : la connexion suivante doit marcher tout de
  // suite, pas dans une heure.
  const bon = avecCerts();
  try {
    assert.equal(await identite(demande(j), env({ ADMIN_TEAM: eq })),
                 "rezofabrik@gmail.com",
                 "le back-office est reste ferme apres une reponse anormale");
  } finally { bon.rends(); }
});

test("les cles ne sont demandees qu'une fois par equipe", async () => {
  const eq = equipeNeuve();
  const c = avecCerts();
  try {
    const e = env({ ADMIN_TEAM: eq });
    const j = await jeton({ iss: `https://${eq}.cloudflareaccess.com` });
    await identite(demande(j), e);
    await identite(demande(j), e);
    await identite(demande(j), e);
    assert.equal(c.appels.length, 1, "les cles sont redemandees a chaque fois");
  } finally { c.rends(); }
});

test("les cles d'une equipe ne servent pas a une autre", async () => {
  const a = equipeNeuve(), b = equipeNeuve();
  const c = avecCerts();
  try {
    await identite(demande(await jeton({ iss: `https://${a}.cloudflareaccess.com` })),
                   env({ ADMIN_TEAM: a }));
    await identite(demande(await jeton({ iss: `https://${b}.cloudflareaccess.com` })),
                   env({ ADMIN_TEAM: b }));
    assert.equal(c.appels.length, 2, "le cache a confondu deux equipes");
    assert.ok(c.appels[0].includes(a) && c.appels[1].includes(b));
  } finally { c.rends(); }
});
