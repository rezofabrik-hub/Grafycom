/**
 * Le formulaire de contact, de bout en bout — src/index.js
 *
 * POURQUOI CE TEST EXISTE
 * signature() et nomPropre() ont quitte index.js pour src/images.js, afin
 * que le back-office depose ses photos par le meme chemin de
 * verification. Ce test prouve que le formulaire, lui, n'a rien perdu
 * au passage : les photos sont toujours lues, verifiees sur leurs
 * octets, renommees d'apres leur vrai type, et jointes au message.
 *
 * Il appelle le vrai gestionnaire HTTP et intercepte l'appel a Resend
 * pour regarder ce qui part vraiment.
 *
 *   node --test        (depuis la racine du depot)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const ENV = {
  RESEND_API_KEY: "cle-de-test",
  CONTACT_FROM: "contact@grafycom.fr",
  CONTACT_TO: "sandra.grafycom@gmail.com",
};
const CTX = { waitUntil() {} };

/** Un fichier image reel, reconnaissable a ses octets. */
function fichier(nom, tete, octets = 2048) {
  const u = new Uint8Array(octets);
  u.set(typeof tete === "string" ? [...tete].map((c) => c.charCodeAt(0)) : tete);
  return new File([u], nom, { type: "application/octet-stream" });
}
const JPEG = (nom, o) => fichier(nom, [0xff, 0xd8, 0xff, 0xe0], o);
const PNG = (nom, o) => fichier(nom, [0x89, 0x50, 0x4e, 0x47], o);

/** Envoie le formulaire et renvoie { reponse, envoye }. */
async function envoie(champs, photos = []) {
  const f = new FormData();
  const base = { nom: "Dupont", email: "d@example.com", projet: "enseigne",
                 message: "Bonjour, je voudrais une enseigne pour ma boutique.",
                 rgpd: "oui", botcheck: "" };
  for (const [k, v] of Object.entries({ ...base, ...champs })) {
    if (v !== undefined) f.append(k, v);
  }
  for (const p of photos) f.append("photos", p);

  let envoye = null;
  const vrai = globalThis.fetch;
  globalThis.fetch = async (u, init) => {
    if (String(u).includes("api.resend.com")) {
      envoye = JSON.parse(init.body);
      return new Response(JSON.stringify({ id: "msg-test" }), { status: 200 });
    }
    return vrai(u, init);
  };
  try {
    const reponse = await worker.fetch(
      new Request("https://grafycom.fr/api/contact", { method: "POST", body: f }),
      ENV, CTX);
    return { reponse, envoye };
  } finally { globalThis.fetch = vrai; }
}

test("un message sans photo part, et redirige vers le merci", async () => {
  const { reponse, envoye } = await envoie({});
  assert.equal(reponse.status, 303);
  assert.match(reponse.headers.get("Location"), /\/merci\.html$/);
  assert.equal(envoye.to[0], "sandra.grafycom@gmail.com");
  assert.equal(envoye.reply_to, "d@example.com");
  assert.equal(envoye.attachments, undefined, "aucune piece jointe vide");
});

test("une photo est jointe, renommee d'apres ses octets", async () => {
  // Le fichier s'annonce .png et porte le type octet-stream ; ses octets
  // disent JPEG. C'est la signature qui doit gagner.
  const { reponse, envoye } = await envoie({}, [JPEG("Devanture Été.png")]);
  assert.equal(reponse.status, 303);
  assert.equal(envoye.attachments.length, 1);
  assert.equal(envoye.attachments[0].filename, "Devanture-Ete.jpg");
  assert.equal(envoye.attachments[0].content_type, "image/jpeg");
  assert.ok(envoye.attachments[0].content.length > 0, "le contenu est encode");
});

test("quatre photos passent, cinq sont refusees", async () => {
  const quatre = [JPEG("a.jpg"), PNG("b.png"), JPEG("c.jpg"), PNG("d.png")];
  const { envoye } = await envoie({}, quatre);
  assert.equal(envoye.attachments.length, 4);

  const { reponse } = await envoie({}, [...quatre, JPEG("e.jpg")]);
  assert.equal(reponse.status, 303);
  assert.match(reponse.headers.get("Location"), /erreur=photos-nombre/);
});

test("un PDF est accepte - c'est voulu, et renomme en .pdf", async () => {
  // Le formulaire de contact accepte les documents : un client qui joint
  // son cahier des charges ou un devis a traiter. Le back-office, lui,
  // les refuse - une photo de publication n'est pas un PDF, et sa table
  // le verifie par contrainte. La difference est deliberee.
  const { reponse, envoye } = await envoie({}, [fichier("facture.jpg", "%PDF-1.7")]);
  assert.equal(reponse.status, 303);
  assert.equal(envoye.attachments[0].filename, "facture.pdf");
  assert.equal(envoye.attachments[0].content_type, "application/pdf");
});

test("un fichier d'un type inconnu est refuse", async () => {
  for (const [quoi, tete] of [["une archive zip", "PK\u0003\u0004"],
                              ["un executable", "MZ\u0090"],
                              ["du texte", "Bonjour"]]) {
    const { reponse } = await envoie({}, [fichier("photo.jpg", tete)]);
    assert.match(reponse.headers.get("Location"), /erreur=photos-type/, quoi);
  }
});

test("une photo trop lourde est refusee", async () => {
  const { reponse } = await envoie({}, [JPEG("enorme.jpg", 6 * 1024 * 1024)]);
  assert.match(reponse.headers.get("Location"), /erreur=photos-poids/);
});

test("le piege a robots arrete l'envoi", async () => {
  const { envoye } = await envoie({ botcheck: "rempli par un robot" });
  assert.equal(envoye, null, "rien n'est parti");
});
