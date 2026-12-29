/**
 * Back-office Grafycom — porte d'entree et API.
 *
 * QUI PEUT ENTRER
 * Cloudflare Access garde /admin/*. Laurent s'y connecte avec son compte
 * Cloudflare : aucun mot de passe a inventer ni a retenir.
 *
 * Il ne suffit PAS de verifier la presence de l'en-tete Cf-Access-Jwt-
 * Assertion : si l'application Access n'etait pas configuree, n'importe
 * qui pourrait envoyer cet en-tete a la main. On verifie donc la
 * signature du jeton contre les cles publiques de l'equipe, et son
 * champ aud contre celui de l'application.
 *
 * FERME PAR DEFAUT
 * Tant que ADMIN_TEAM et ADMIN_AUD ne sont pas renseignes, tout /admin/*
 * repond 403. Il n'existe donc aucun instant, meme entre le deploiement
 * et la configuration d'Access, ou le back-office serait ouvert.
 */

// Reconnaissance des images : la meme que pour les pieces jointes du
// formulaire de contact. Une seule fonction, pour qu'un format accepte
// d'un cote ne soit jamais refuse de l'autre. Voir src/images.js.
import { signature, nomPropre, poidsLisible } from "./images.js";

// Les cles publiques d'Access, par equipe.
//
// Un seul emplacement partage posait deux problemes. D'abord il ne
// gardait pas trace de l'equipe : un changement de nom d'equipe aurait
// servi les cles de l'ancienne pendant une heure. Ensuite il mettait en
// cache la reponse meme vide : une seule reponse anormale de Cloudflare
// aurait ferme le back-office pendant une heure, sans erreur visible et
// sans moyen de le relancer autrement qu'en redeployant.
const CLES = new Map();

function b64url(s) {
  const base = s.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(base + "=".repeat((4 - base.length % 4) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function clesPubliques(team) {
  const maintenant = Date.now();
  const garde = CLES.get(team);
  if (garde && garde.expire > maintenant) return garde.valeur;

  const r = await fetch(`https://${team}.cloudflareaccess.com/cdn-cgi/access/certs`);
  if (!r.ok) throw new Error(`cles Access injoignables (${r.status})`);
  const { keys } = await r.json();

  // Une reponse sans cle n'est pas une reponse : on la laisse passer
  // comme erreur plutot que de la garder une heure.
  if (!Array.isArray(keys) || keys.length === 0) {
    throw new Error("aucune cle publique dans la reponse d'Access");
  }
  CLES.set(team, { valeur: keys, expire: maintenant + 3600_000 });
  return keys;
}

/** Verifie le jeton Access. Renvoie l'adresse de l'utilisateur, ou null. */
/**
 * Le nom d'equipe, quelle que soit la facon dont il a ete colle.
 *
 * Cloudflare l'affiche tantot en nom nu (« grafycom »), tantot en domaine
 * complet (« https://grafycom.cloudflareaccess.com »). Les deux se
 * recopient, et seul le premier marchait : le second donnait un 403 muet,
 * impossible a diagnostiquer depuis la page. On normalise plutot que de
 * laisser une heure se perdre sur une difference d'affichage.
 */
function nomEquipe(brut) {
  return String(brut || "").trim()
    .replace(/^https?:\/\//, "")
    .replace(/\.cloudflareaccess\.com\/?$/, "")
    .replace(/\/+$/, "");
}

export async function identite(request, env) {
  const team = nomEquipe(env.ADMIN_TEAM);
  const aud = (env.ADMIN_AUD || "").trim();
  if (!team || !aud) return null;             // ferme par defaut

  const jeton = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!jeton) return null;
  const [tete, charge, signature] = jeton.split(".");
  if (!tete || !charge || !signature) return null;

  let entete, corps;
  try {
    entete = JSON.parse(new TextDecoder().decode(b64url(tete)));
    corps = JSON.parse(new TextDecoder().decode(b64url(charge)));
  } catch { return null; }

  // L'audience doit etre celle de CETTE application, sinon un jeton
  // valable pour une autre application du compte ouvrirait celle-ci.
  const auds = Array.isArray(corps.aud) ? corps.aud : [corps.aud];
  if (!auds.includes(aud)) return null;

  // L'emetteur doit etre NOTRE equipe. Les cles publiques viennent deja
  // de la, donc un jeton d'une autre equipe ne passerait pas la
  // signature ; ce controle est une ceinture de plus, et c'est celui que
  // la documentation de Cloudflare met dans tous ses exemples.
  if (corps.iss !== `https://${team}.cloudflareaccess.com`) return null;

  const now = Math.floor(Date.now() / 1000);
  if (typeof corps.exp !== "number" || corps.exp < now) return null;
  if (typeof corps.nbf === "number" && corps.nbf > now + 60) return null;

  let cles;
  try { cles = await clesPubliques(team); } catch { return null; }
  const jwk = cles.find((k) => k.kid === entete.kid);
  if (!jwk) return null;

  let cle;
  try {
    cle = await crypto.subtle.importKey(
      "jwk", jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false, ["verify"],
    );
  } catch { return null; }

  const ok = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5", cle, b64url(signature),
    new TextEncoder().encode(`${tete}.${charge}`),
  );
  if (!ok) return null;
  return corps.email || "inconnu";
}

const CANAUX = ["Instagram + Facebook", "Stories", "Fiche Google", "Blog", "DM"];
const STATUTS = ["propose", "valide", "refuse", "publie"];
const STATUTS_PRODUIT = ["brouillon", "en-vente", "epuise", "retire"];

function json(donnees, code = 200) {
  return new Response(JSON.stringify(donnees), {
    status: code,
    headers: { "Content-Type": "application/json; charset=utf-8",
               "Cache-Control": "no-store" },
  });
}

async function journalise(env, qui, quoi, cible) {
  await env.DB.prepare(
    "INSERT INTO journal (quand, qui, quoi, cible) VALUES (?, ?, ?, ?)"
  ).bind(new Date().toISOString(), qui, quoi, cible).run();
}

export async function api(request, env, url, qui) {
  const chemin = url.pathname.replace(/^\/admin\/api/, "") || "/";

  if (chemin === "/publications" && request.method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT * FROM publications ORDER BY jour, heure, rang"
    ).all();
    return json({ qui, canaux: CANAUX, publications: results || [] });
  }

  // Creer une publication a soi. L'agent propose un cycle ; Laurent
  // ajoute ce qu'il veut, quand il veut, sans passer par un cycle.
  if (chemin === "/publication" && request.method === "PUT") {
    let d;
    try { d = await request.json(); } catch { return json({ erreur: "format" }, 400); }
    const jour = String(d.jour || "").trim();
    const titre = String(d.titre || "").trim();
    const canal = String(d.canal || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(jour)) return json({ erreur: "date attendue au format AAAA-MM-JJ" }, 400);
    if (!titre) return json({ erreur: "il faut un titre" }, 400);
    if (!CANAUX.includes(canal)) return json({ erreur: "canal inconnu" }, 400);

    // Un identifiant tire du hasard, et non du contenu : deux
    // publications du meme jour sur le meme canal sont legitimes, et un
    // identifiant calcule sur le titre les ferait se recouvrir.
    const id = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
    await env.DB.prepare(
      "INSERT INTO publications (id,cycle,jour,heure,canal,titre,texte,hashtags,"
      + "visuel,note,statut,rang,maj) VALUES (?,?,?,?,?,?,?,?,?,?,'propose',999,?)"
    ).bind(id, String(d.cycle || "ajouts"), jour, String(d.heure || ""), canal, titre,
           String(d.texte || ""), String(d.hashtags || ""), String(d.visuel || ""),
           String(d.note || ""), new Date().toISOString()).run();
    await journalise(env, qui, "publication créée", id);
    const ligne = await env.DB.prepare(
      "SELECT * FROM publications WHERE id = ?").bind(id).first();
    return json({ publication: ligne });
  }

  if (chemin === "/publication" && request.method === "DELETE") {
    let d;
    try { d = await request.json(); } catch { return json({ erreur: "format" }, 400); }
    const id = String(d.id || "").trim();
    if (!id) return json({ erreur: "id manquant" }, 400);
    // Les photos attachees partent avec : sans cela elles resteraient
    // dans le stockage sans que rien ne les montre ni ne les efface.
    if (env.FICHIERS) {
      const l = await env.FICHIERS.list({ prefix: `pub/${id}/` });
      for (const o of l.objects || []) await env.FICHIERS.delete(o.key);
    }
    const r = await env.DB.prepare(
      "DELETE FROM publications WHERE id = ?").bind(id).run();
    if (!r.meta.changes) return json({ erreur: "publication introuvable" }, 404);
    await journalise(env, qui, "publication supprimée", id);
    return json({ supprime: id });
  }

  if (chemin === "/publication" && request.method === "POST") {
    let d;
    try { d = await request.json(); } catch { return json({ erreur: "format" }, 400); }
    const id = String(d.id || "").trim();
    if (!id) return json({ erreur: "id manquant" }, 400);

    const champs = [];
    const valeurs = [];
    if (d.statut !== undefined) {
      if (!STATUTS.includes(d.statut)) return json({ erreur: "statut inconnu" }, 400);
      champs.push("statut = ?"); valeurs.push(d.statut);
    }
    for (const c of ["texte", "hashtags", "note", "titre", "heure", "visuel", "lien"]) {
      if (d[c] !== undefined) { champs.push(`${c} = ?`); valeurs.push(String(d[c])); }
    }
    if (!champs.length) return json({ erreur: "rien a changer" }, 400);
    champs.push("maj = ?"); valeurs.push(new Date().toISOString());
    valeurs.push(id);

    const r = await env.DB.prepare(
      `UPDATE publications SET ${champs.join(", ")} WHERE id = ?`
    ).bind(...valeurs).run();
    if (!r.meta.changes) return json({ erreur: "publication introuvable" }, 404);

    await journalise(env, qui, d.statut ? `statut → ${d.statut}` : "texte modifié", id);
    const ligne = await env.DB.prepare(
      "SELECT * FROM publications WHERE id = ?").bind(id).first();
    return json({ publication: ligne });
  }

  // --- Photos -------------------------------------------------------
  //
  // OU VIVENT LES OCTETS, ET OU VIT LE RESTE
  // Les octets vont dans R2 : une photo de 3 Mo n'a rien a faire dans un
  // historique git, qui ne l'oublierait jamais. Tout le reste - le nom
  // d'origine, l'ordre dans un carrousel, le droit d'etre vue
  // publiquement - vit dans la table photos. list() de R2 ne sait rien
  // de tout cela, et facture une operation de classe A a chaque appel.
  //
  // ON NE CROIT PAS L'EN-TETE
  // Content-Type vient du navigateur et se falsifie en une ligne. Le
  // type retenu est celui qu'on lit dans les premiers octets du fichier,
  // par la meme fonction que le formulaire de contact (src/images.js).
  //
  // ET ON REFUSE LE PDF, que cette fonction reconnait pourtant. Le
  // formulaire de contact l'accepte - un client qui joint son cahier des
  // charges. Ici, non : une photo de publication n'est pas un document,
  // et Instagram n'en voudrait pas. La table le verifie aussi, par
  // contrainte : les deux gardes disent la meme chose, a deux endroits.
  //
  // PRIVEES PAR DEFAUT
  // Une photo n'est servie que derriere /admin, donc derriere Access.
  // Elle ne recoit d'adresse publique qu'au moment de publier, parce que
  // Meta va chercher l'image depuis ses propres serveurs et ne peut pas
  // s'authentifier. Ce jeton n'existe pas encore : il viendra avec la
  // publication directe. La colonne l'attend.
  if (chemin.startsWith("/photo")) {
    if (!env.FICHIERS) {
      return json({ erreur: "stockage non activé",
                    detail: "R2 n'est pas encore branché sur ce Worker." }, 503);
    }

    // Dix, parce qu'un carrousel Instagram n'accepte pas plus de dix
    // images. Au-dela, le surplus ne partirait jamais.
    const PHOTOS_PAR_CIBLE = 10;
    const PHOTO_OCTETS_MAX = 15 * 1024 * 1024;
    const PREFIXE = { publication: "pub", produit: "prod" };
    // Les types qu'on accepte reellement : des images, et pas de PDF.
    const TYPES = ["image/jpeg", "image/png", "image/webp",
                   "image/avif", "image/gif", "image/heic", "image/heif"];

    /** { cible, id, prefixe } d'apres l'URL, ou null. */
    function cibleDe(url) {
      const cible = url.searchParams.get("cible") || "publication";
      const id = url.searchParams.get("id") || url.searchParams.get("pub") || "";
      const prefixe = PREFIXE[cible];
      if (!prefixe || !/^[A-Za-z0-9_-]{1,64}$/.test(id)) return null;
      return { cible, id, prefixe };
    }

    /** Une cle appartient-elle bien a un prefixe connu ? */
    function cleValide(cle) {
      return /^(pub|prod)\/[A-Za-z0-9_-]{1,64}\/[A-Za-z0-9._-]{1,80}$/.test(cle);
    }

    if (chemin === "/photos" && request.method === "GET") {
      const c = cibleDe(url);
      if (!c) return json({ erreur: "cible ou identifiant invalide" }, 400);
      const { results } = await env.DB.prepare(
        "SELECT cle, nom, type, octets, rang, maj, jeton IS NOT NULL AS publique"
        + " FROM photos WHERE cible = ? AND cible_id = ? ORDER BY rang, maj"
      ).bind(c.cible, c.id).all();
      return json({ photos: results || [], max: PHOTOS_PAR_CIBLE });
    }

    if (chemin === "/photo" && request.method === "PUT") {
      const c = cibleDe(url);
      if (!c) return json({ erreur: "cible ou identifiant invalide" }, 400);

      const deja = await env.DB.prepare(
        "SELECT COUNT(*) AS n FROM photos WHERE cible = ? AND cible_id = ?"
      ).bind(c.cible, c.id).first();
      if ((deja?.n || 0) >= PHOTOS_PAR_CIBLE) {
        return json({ erreur: `${PHOTOS_PAR_CIBLE} photos au maximum` }, 409);
      }

      // Refus avant lecture quand la taille est annoncee : inutile de
      // faire monter 40 Mo pour les jeter ensuite.
      const annonce = Number(request.headers.get("Content-Length") || 0);
      if (annonce > PHOTO_OCTETS_MAX) {
        return json({ erreur: "image trop lourde (15 Mo maximum)" }, 413);
      }

      const octets = new Uint8Array(await request.arrayBuffer());
      // Et re-controle sur la taille reelle : l'en-tete peut mentir, ou
      // manquer tout a fait quand le corps arrive en flux.
      if (octets.length > PHOTO_OCTETS_MAX) {
        return json({ erreur: "image trop lourde (15 Mo maximum)" }, 413);
      }
      if (!octets.length) return json({ erreur: "fichier vide" }, 400);

      const sig = signature(octets);
      if (!sig || !TYPES.includes(sig.mime)) {
        return json({ erreur: "ce n'est pas une image",
                      detail: sig ? `type reconnu : ${sig.mime}` : undefined }, 415);
      }

      const nom = nomPropre(url.searchParams.get("nom"), sig.ext, (deja?.n || 0) + 1);
      const cle = `${c.prefixe}/${c.id}/${Date.now()}-${nom}`;

      // Les octets d'abord, la ligne ensuite. Si l'insertion echoue, on
      // retire l'objet : un objet orphelin dans R2 est invisible et
      // facture, une ligne sans objet casse l'affichage.
      await env.FICHIERS.put(cle, octets, { httpMetadata: { contentType: sig.mime } });
      try {
        await env.DB.prepare(
          "INSERT INTO photos (cle, cible, cible_id, nom, type, octets, rang, maj)"
          + " VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        ).bind(cle, c.cible, c.id, nom, sig.mime, octets.length,
               (deja?.n || 0) + 1, new Date().toISOString()).run();
      } catch (e) {
        await env.FICHIERS.delete(cle);
        return json({ erreur: "enregistrement impossible", detail: String(e) }, 500);
      }

      await journalise(env, qui, `photo ajoutée (${poidsLisible(octets.length)})`, cle);
      return json({ cle, nom, type: sig.mime, octets: octets.length });
    }

    if (chemin === "/photo" && request.method === "GET") {
      const cle = url.searchParams.get("cle") || "";
      if (!cleValide(cle)) return json({ erreur: "clé invalide" }, 400);
      const o = await env.FICHIERS.get(cle);
      if (!o) return json({ erreur: "introuvable" }, 404);
      return new Response(o.body, {
        headers: {
          "Content-Type": o.httpMetadata?.contentType || "application/octet-stream",
          // private : jamais mise en cache par un intermediaire. Ces
          // images sont derriere Access, elles ne doivent pas ressortir
          // d'un cache partage.
          "Cache-Control": "private, max-age=300",
          "X-Robots-Tag": "noindex, noimageindex",
          "Content-Disposition": `inline; filename="${cle.split("/").pop()}"`,
        },
      });
    }

    if (chemin === "/photo" && request.method === "DELETE") {
      const cle = url.searchParams.get("cle") || "";
      if (!cleValide(cle)) return json({ erreur: "clé invalide" }, 400);
      const r = await env.DB.prepare("DELETE FROM photos WHERE cle = ?").bind(cle).run();
      // On retire l'objet meme si aucune ligne ne le decrivait : c'est
      // le seul moyen de rattraper un orphelin.
      await env.FICHIERS.delete(cle);
      if (!r.meta.changes) return json({ erreur: "introuvable" }, 404);
      await journalise(env, qui, "photo supprimée", cle);
      return json({ supprime: cle });
    }

    // L'ordre du carrousel. La premiere image est celle qu'on voit dans
    // le fil ; ce n'est pas un detail d'affichage.
    if (chemin === "/photo/ordre" && request.method === "POST") {
      const d = await request.json().catch(() => null);
      if (!d || !Array.isArray(d.cles)) return json({ erreur: "liste manquante" }, 400);
      if (d.cles.length > PHOTOS_PAR_CIBLE) return json({ erreur: "liste trop longue" }, 400);
      if (!d.cles.every(cleValide)) return json({ erreur: "clé invalide" }, 400);
      const maj = new Date().toISOString();
      await env.DB.batch(d.cles.map((cle, i) => env.DB.prepare(
        "UPDATE photos SET rang = ?, maj = ? WHERE cle = ?"
      ).bind(i + 1, maj, cle)));
      await journalise(env, qui, "ordre des photos modifié", d.cles[0] || "");
      return json({ ordre: d.cles });
    }

    return json({ erreur: "route photo inconnue" }, 404);
  }

  // --- Le stock de la boutique --------------------------------------
  //
  // Les prix passent par l'API en EUROS, tels que Sandra les tape
  // (« 12,50 »), et sont convertis ici, une seule fois, en centimes.
  // Faire la conversion dans la page aurait mis l'arithmetique de
  // l'argent du cote qui n'est pas verifie.

  /** « 12,50 » -> 1250. Renvoie null si ce n'est pas un prix. */
  function centimes(brut) {
    const s = String(brut == null ? "" : brut).trim()
      .replace(/\s/g, "").replace(",", ".").replace(/^€|€$/g, "");
    if (s === "") return 0;
    if (!/^\d{1,7}(\.\d{1,2})?$/.test(s)) return null;
    const [entier, dec = ""] = s.split(".");
    // Jamais de multiplication flottante : on assemble les deux moities.
    return Number(entier) * 100 + Number((dec + "00").slice(0, 2));
  }

  /** Un entier positif, ou null. */
  function entier(brut) {
    const s = String(brut == null ? "" : brut).trim();
    if (s === "") return 0;
    if (!/^\d{1,7}$/.test(s)) return null;
    return Number(s);
  }

  if (chemin === "/produits" && request.method === "GET") {
    const { results } = await env.DB.prepare(
      // Les retires en dernier : ils restent consultables sans encombrer.
      "SELECT * FROM produits ORDER BY (statut = 'retire'), nom"
    ).all();
    return json({ qui, statuts: STATUTS_PRODUIT, produits: results || [] });
  }

  if (chemin === "/produit" && request.method === "PUT") {
    let d;
    try { d = await request.json(); } catch { return json({ erreur: "format" }, 400); }
    const nom = String(d.nom || "").trim();
    if (!nom) return json({ erreur: "il faut un nom de produit" }, 400);
    if (nom.length > 200) return json({ erreur: "nom trop long (200 caractères)" }, 400);

    const prix = centimes(d.prix);
    if (prix === null) return json({ erreur: "prix attendu, par exemple 12,50" }, 400);
    const quantite = entier(d.quantite);
    if (quantite === null) return json({ erreur: "quantité attendue, nombre entier" }, 400);
    const seuil = entier(d.seuil);
    if (seuil === null) return json({ erreur: "seuil attendu, nombre entier" }, 400);

    const id = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
    await env.DB.prepare(
      "INSERT INTO produits (id,reference,nom,description,prix_cents,quantite,"
      + "seuil,unite,photo,statut,note,maj) VALUES (?,?,?,?,?,?,?,?,'','brouillon',?,?)"
    ).bind(id, String(d.reference || "").trim().slice(0, 60), nom,
           String(d.description || ""), prix, quantite, seuil,
           String(d.unite || "pièce").trim().slice(0, 30) || "pièce",
           String(d.note || ""), new Date().toISOString()).run();
    await journalise(env, qui, `produit créé — ${nom}`, id);
    const ligne = await env.DB.prepare(
      "SELECT * FROM produits WHERE id = ?").bind(id).first();
    return json({ produit: ligne });
  }

  if (chemin === "/produit" && request.method === "POST") {
    let d;
    try { d = await request.json(); } catch { return json({ erreur: "format" }, 400); }
    const id = String(d.id || "").trim();
    if (!id) return json({ erreur: "id manquant" }, 400);

    const champs = [], valeurs = [], dit = [];
    if (d.statut !== undefined) {
      if (!STATUTS_PRODUIT.includes(d.statut)) return json({ erreur: "statut inconnu" }, 400);
      champs.push("statut = ?"); valeurs.push(d.statut); dit.push(`statut → ${d.statut}`);
    }
    if (d.prix !== undefined) {
      const c = centimes(d.prix);
      if (c === null) return json({ erreur: "prix attendu, par exemple 12,50" }, 400);
      champs.push("prix_cents = ?"); valeurs.push(c);
      dit.push(`prix → ${(c / 100).toFixed(2).replace(".", ",")} €`);
    }
    for (const nombre of ["quantite", "seuil"]) {
      if (d[nombre] === undefined) continue;
      const n = entier(d[nombre]);
      if (n === null) return json({ erreur: `${nombre} attendu, nombre entier` }, 400);
      champs.push(`${nombre} = ?`); valeurs.push(n); dit.push(`${nombre} → ${n}`);
    }
    for (const texte of ["reference", "nom", "description", "unite", "note"]) {
      if (d[texte] === undefined) continue;
      const v = String(d[texte]);
      if (texte === "nom" && !v.trim()) return json({ erreur: "le nom ne peut pas être vide" }, 400);
      champs.push(`${texte} = ?`); valeurs.push(v);
    }
    if (!champs.length) return json({ erreur: "rien à changer" }, 400);
    champs.push("maj = ?"); valeurs.push(new Date().toISOString());
    valeurs.push(id);

    const r = await env.DB.prepare(
      `UPDATE produits SET ${champs.join(", ")} WHERE id = ?`).bind(...valeurs).run();
    if (!r.meta.changes) return json({ erreur: "produit introuvable" }, 404);
    await journalise(env, qui, dit.length ? dit.join(", ") : "fiche produit modifiée", id);
    const ligne = await env.DB.prepare(
      "SELECT * FROM produits WHERE id = ?").bind(id).first();
    return json({ produit: ligne });
  }

  // Une entree ou une sortie, et non une quantite ecrite par-dessus.
  // « +12 » et « -3 » laissent une trace lisible dans le journal ; une
  // quantite remplacee n'en laisse aucune, et on ne sait plus ce qui est
  // sorti ni quand.
  if (chemin === "/produit/mouvement" && request.method === "POST") {
    let d;
    try { d = await request.json(); } catch { return json({ erreur: "format" }, 400); }
    const id = String(d.id || "").trim();
    if (!id) return json({ erreur: "id manquant" }, 400);
    const brut = String(d.delta == null ? "" : d.delta).trim().replace(/\s/g, "");
    if (!/^[+-]?\d{1,7}$/.test(brut)) return json({ erreur: "mouvement attendu, par exemple +12 ou -3" }, 400);
    const delta = Number(brut);
    if (delta === 0) return json({ erreur: "un mouvement de zéro ne change rien" }, 400);

    const avant = await env.DB.prepare(
      "SELECT quantite, nom FROM produits WHERE id = ?").bind(id).first();
    if (!avant) return json({ erreur: "produit introuvable" }, 404);
    const apres = avant.quantite + delta;
    if (apres < 0) {
      return json({ erreur: `il n'y en a que ${avant.quantite} en stock` }, 400);
    }

    await env.DB.prepare(
      "UPDATE produits SET quantite = ?, maj = ? WHERE id = ?"
    ).bind(apres, new Date().toISOString(), id).run();
    await journalise(env, qui,
      `stock ${delta > 0 ? "+" : ""}${delta} — ${avant.nom} : ${avant.quantite} → ${apres}`, id);
    const ligne = await env.DB.prepare(
      "SELECT * FROM produits WHERE id = ?").bind(id).first();
    return json({ produit: ligne });
  }

  if (chemin === "/produit" && request.method === "DELETE") {
    let d;
    try { d = await request.json(); } catch { return json({ erreur: "format" }, 400); }
    const id = String(d.id || "").trim();
    if (!id) return json({ erreur: "id manquant" }, 400);
    if (env.FICHIERS) {
      const l = await env.FICHIERS.list({ prefix: `prod/${id}/` });
      for (const o of l.objects || []) await env.FICHIERS.delete(o.key);
    }
    const r = await env.DB.prepare(
      "DELETE FROM produits WHERE id = ?").bind(id).run();
    if (!r.meta.changes) return json({ erreur: "produit introuvable" }, 404);
    await journalise(env, qui, "produit supprimé", id);
    return json({ supprime: id });
  }

  if (chemin === "/journal" && request.method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT * FROM journal ORDER BY id DESC LIMIT 100").all();
    return json({ journal: results || [] });
  }

  return json({ erreur: "route inconnue" }, 404);
}
