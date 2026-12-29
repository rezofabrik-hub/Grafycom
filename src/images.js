/**
 * Reconnaissance des images, partagee par le formulaire de contact et le
 * back-office.
 *
 * POURQUOI UN MODULE A PART
 * Ces fonctions existaient dans index.js, pour les pieces jointes du
 * formulaire. Le depot de photos du back-office en a besoin des memes :
 * les recopier aurait garanti qu'un jour l'une accepte un format que
 * l'autre refuse, sans que personne ne s'en apercoive.
 *
 * ON NE CROIT JAMAIS L'EN-TETE NI L'EXTENSION
 * Content-Type et le nom du fichier viennent du client : tous deux se
 * falsifient en une ligne. Seuls les premiers octets du fichier disent
 * ce qu'il est vraiment. C'est ce que fait signature().
 */

/**
 * Le vrai type d'un fichier, lu dans ses premiers octets.
 * Renvoie { mime, ext } ou null si ce n'est pas un format connu.
 */
export function signature(o) {
  if (o.length < 12) return null;
  const txt = (d, f) => String.fromCharCode.apply(null, o.subarray(d, f));
  if (o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (o[0] === 0x89 && txt(1, 4) === "PNG") return { mime: "image/png", ext: "png" };
  if (txt(0, 3) === "GIF") return { mime: "image/gif", ext: "gif" };
  if (txt(0, 4) === "%PDF") return { mime: "application/pdf", ext: "pdf" };
  if (txt(0, 4) === "RIFF" && txt(8, 12) === "WEBP") return { mime: "image/webp", ext: "webp" };
  // HEIC, HEIF et AVIF : meme conteneur ISO-BMFF, « ftyp » en position 4
  // puis la marque du profil. HEIC est le format par defaut des iPhone ;
  // le refuser reviendrait a refuser les photos d'un visiteur sur deux,
  // et a refuser a Sandra de deposer depuis son telephone.
  if (txt(4, 8) === "ftyp") {
    const marque = txt(8, 12);
    if (/^(heic|heix|hevc|heim|heis|hevm|hevs|mif1|msf1)$/.test(marque)) {
      const heif = marque === "mif1" || marque === "msf1";
      return { mime: heif ? "image/heif" : "image/heic", ext: heif ? "heif" : "heic" };
    }
    if (/^(avif|avis)$/.test(marque)) return { mime: "image/avif", ext: "avif" };
  }
  return null;
}

/**
 * Un nom de fichier presentable - reconstruit, et non nettoye.
 *
 * L'extension vient de la signature, jamais du nom : c'est la seule
 * facon qu'un fichier arrive sous son vrai type. Les accents partent
 * parce que les clients de messagerie les rendent encore de travers, et
 * le chemin eventuel est coupe net.
 */
export function nomPropre(brut, ext, rang) {
  let n = String(brut || "").split(/[\\/]/).pop();
  n = n.replace(/\.[^.]*$/, "");
  n = n.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  n = n.replace(/[^A-Za-z0-9 ._-]+/g, "-").replace(/[-\s]+/g, "-").replace(/^[-.]+|[-.]+$/g, "");
  if (n.length > 48) n = n.slice(0, 48);
  if (!n) n = "photo-" + rang;
  return n + "." + ext;
}

/** 1536000 -> « 1,5 Mo ». Pour etre lu par un humain, pas calcule. */
export function poidsLisible(n) {
  return n >= 1048576
    ? (n / 1048576).toFixed(1).replace(".", ",") + " Mo"
    : Math.max(1, Math.round(n / 1024)) + " ko";
}
