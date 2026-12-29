/**
 * Reconnaissance des images — src/images.js
 *
 * Ces fonctions decident si un fichier depose par un visiteur ou par
 * Sandra est bien une image, et sous quel nom il repart. Elles vivaient
 * dans index.js sans aucun test ; les voici couvertes, parce qu'un
 * fichier mal reconnu arrive dans une boite mail ou dans Instagram sous
 * un type qui n'est pas le sien.
 *
 *   node --test        (depuis la racine du depot)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { signature, nomPropre, poidsLisible } from "../src/images.js";

/** Un en-tete de fichier, complete a 16 octets pour passer la taille mini. */
const octets = (...o) => {
  const u = new Uint8Array(16);
  u.set(o.flatMap((x) => typeof x === "string"
    ? [...x].map((c) => c.charCodeAt(0)) : [x]));
  return u;
};
const ftyp = (marque) => octets(0, 0, 0, 0x18, "ftyp", marque);

test("signature — les formats reconnus", () => {
  assert.deepEqual(signature(octets(0xff, 0xd8, 0xff)), { mime: "image/jpeg", ext: "jpg" });
  assert.deepEqual(signature(octets(0x89, "PNG")), { mime: "image/png", ext: "png" });
  assert.deepEqual(signature(octets("GIF89a")), { mime: "image/gif", ext: "gif" });
  assert.deepEqual(signature(octets("%PDF-1.7")), { mime: "application/pdf", ext: "pdf" });
  assert.deepEqual(signature(octets("RIFF", 0, 0, 0, 0, "WEBP")), { mime: "image/webp", ext: "webp" });
});

test("signature — les photos d'iPhone (HEIC, HEIF)", () => {
  // Le format par defaut des iPhone depuis iOS 11. Le refuser, c'est
  // refuser une photo sur deux, et interdire a Sandra de deposer depuis
  // son telephone.
  assert.deepEqual(signature(ftyp("heic")), { mime: "image/heic", ext: "heic" });
  assert.deepEqual(signature(ftyp("heix")), { mime: "image/heic", ext: "heic" });
  assert.deepEqual(signature(ftyp("mif1")), { mime: "image/heif", ext: "heif" });
  assert.deepEqual(signature(ftyp("msf1")), { mime: "image/heif", ext: "heif" });
});

test("signature — AVIF, meme conteneur que HEIC", () => {
  assert.deepEqual(signature(ftyp("avif")), { mime: "image/avif", ext: "avif" });
  assert.deepEqual(signature(ftyp("avis")), { mime: "image/avif", ext: "avif" });
});

test("signature — ce qui doit etre refuse", () => {
  assert.equal(signature(new Uint8Array(0)), null, "fichier vide");
  assert.equal(signature(octets(0xff, 0xd8, 0xff).subarray(0, 11)), null, "moins de 12 octets");
  assert.equal(signature(octets("MZ", 0x90, 0)), null, "un executable Windows");
  assert.equal(signature(octets("<?php echo")), null, "du PHP");
  assert.equal(signature(octets("PK", 3, 4)), null, "une archive zip");
  assert.equal(signature(ftyp("qt  ")), null, "une video QuickTime");
  assert.equal(signature(octets("RIFF", 0, 0, 0, 0, "WAVE")), null, "un son WAV, pas un WEBP");
});

test("signature — l'extension vient des octets, jamais du nom", () => {
  // Le cas qui justifie toute la fonction : un JPEG nomme « photo.png ».
  const sig = signature(octets(0xff, 0xd8, 0xff));
  assert.equal(nomPropre("photo.png", sig.ext, 1), "photo.jpg");
});

test("nomPropre — accents, chemins, caracteres hostiles", () => {
  assert.equal(nomPropre("Été à Perpignan.JPG", "jpg", 1), "Ete-a-Perpignan.jpg");
  assert.equal(nomPropre("C:\\Users\\sandra\\devanture.png", "png", 1), "devanture.png");
  assert.equal(nomPropre("/var/www/../../etc/passwd", "jpg", 1), "passwd.jpg");
  assert.equal(nomPropre("mon; rm -rf .jpg", "jpg", 1), "mon-rm-rf.jpg");
  // Avec une barre oblique, seul ce qui suit la derniere est retenu : ici
  // « .jpg », qui ne laisse aucun nom. Le repli prend alors la main.
  assert.equal(nomPropre("mon; rm -rf /.jpg", "jpg", 1), "photo-1.jpg");
  assert.equal(nomPropre("..", "jpg", 3), "photo-3.jpg", "un nom qui ne laisse rien");
  assert.equal(nomPropre("", "jpg", 2), "photo-2.jpg", "pas de nom du tout");
  assert.equal(nomPropre("  ", "jpg", 4), "photo-4.jpg", "que des espaces");
});

test("nomPropre — un nom trop long est coupe, l'extension reste", () => {
  const n = nomPropre("a".repeat(200), "jpg", 1);
  assert.equal(n, "a".repeat(48) + ".jpg");
  assert.ok(n.endsWith(".jpg"), "l'extension survit a la coupe");
});

test("poidsLisible", () => {
  assert.equal(poidsLisible(1536000), "1,5 Mo");
  assert.equal(poidsLisible(1048576), "1,0 Mo");
  assert.equal(poidsLisible(204800), "200 ko");
  assert.equal(poidsLisible(1), "1 ko", "jamais « 0 ko » : un fichier existe");
  assert.equal(poidsLisible(0), "1 ko");
});
