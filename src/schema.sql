-- Schema de la base grafycom-publications (Cloudflare D1).
--
-- POURQUOI CE FICHIER EXISTE
-- Jusqu'au 29 decembre 2026, le schema n'existait nulle part : les tables
-- avaient ete creees a la main dans la base de production, et le depot n'en
-- gardait aucune trace. Perdre la base, c'etait perdre jusqu'a la forme de
-- ce qu'elle contenait. Ce fichier est desormais la reference ; il se
-- rejoue sans risque sur une base existante (IF NOT EXISTS partout).
--
--   npx wrangler d1 execute grafycom-publications --remote --file=src/schema.sql
--
-- Il ne contient aucune donnee, et ne doit jamais en contenir.

-- ---------------------------------------------------------------------
-- Les publications a relire, valider et publier.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS publications (
  id          TEXT PRIMARY KEY,
  cycle       TEXT NOT NULL,
  jour        TEXT NOT NULL,
  heure       TEXT NOT NULL DEFAULT '',
  canal       TEXT NOT NULL,
  pilier      TEXT NOT NULL DEFAULT '',
  titre       TEXT NOT NULL,
  texte       TEXT NOT NULL DEFAULT '',
  hashtags    TEXT NOT NULL DEFAULT '',
  visuel      TEXT NOT NULL DEFAULT '',
  lien        TEXT NOT NULL DEFAULT '',
  statut      TEXT NOT NULL DEFAULT 'propose',
  note        TEXT NOT NULL DEFAULT '',
  rang        INTEGER NOT NULL DEFAULT 0,
  maj         TEXT NOT NULL DEFAULT '',
  CHECK (statut IN ('propose','valide','refuse','publie'))
);

-- Releves sur la base de production le 29 decembre 2026 : ils y etaient
-- deja, ce fichier ne faisait que les ignorer.
CREATE INDEX IF NOT EXISTS idx_cycle_rang ON publications (cycle, rang);
CREATE INDEX IF NOT EXISTS idx_statut ON publications (statut);

-- ---------------------------------------------------------------------
-- Le stock de la boutique.
--
-- LE PRIX EST EN CENTIMES, et c'est volontaire. Un prix en nombre a
-- virgule accumule des erreurs d'arrondi : 0,1 + 0,2 ne fait pas 0,3 en
-- binaire, et trois lignes de panier suffisent a faire apparaitre un
-- centime qui n'existe pas. Un entier de centimes est exact, toujours.
-- L'affichage divise par 100 au dernier moment, et seulement pour
-- l'affichage.
--
-- QUANTITE ET SEUIL. La quantite seule ne sert a rien : ce qui compte est
-- de savoir quand recommander. Le seuil est le niveau en dessous duquel
-- l'ecran alerte. A zero, il n'alerte jamais - c'est le defaut, pour que
-- rien ne crie avant qu'on l'ait demande.
--
-- STATUT. « brouillon » est le defaut : un produit saisi n'est pas en
-- vente tant que personne ne l'a dit. « retire » n'est pas une
-- suppression : on garde la ligne, parce qu'un produit retire a une
-- histoire dans le journal et que l'effacer la rendrait illisible.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS produits (
  id          TEXT PRIMARY KEY,
  reference   TEXT NOT NULL DEFAULT '',
  nom         TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  prix_cents  INTEGER NOT NULL DEFAULT 0,
  quantite    INTEGER NOT NULL DEFAULT 0,
  seuil       INTEGER NOT NULL DEFAULT 0,
  unite       TEXT NOT NULL DEFAULT 'pièce',
  photo       TEXT NOT NULL DEFAULT '',
  statut      TEXT NOT NULL DEFAULT 'brouillon',
  note        TEXT NOT NULL DEFAULT '',
  maj         TEXT NOT NULL DEFAULT '',
  CHECK (statut IN ('brouillon','en-vente','epuise','retire')),
  CHECK (quantite >= 0),
  CHECK (seuil >= 0),
  CHECK (prix_cents >= 0)
);

CREATE INDEX IF NOT EXISTS produits_statut ON produits (statut, nom);

-- ---------------------------------------------------------------------
-- Le journal. Tout ce qui change passe par la : c'est ce qui permet de
-- repondre a « qui a change ce prix, et quand ».
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS journal (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  quand   TEXT NOT NULL,
  qui     TEXT NOT NULL DEFAULT '',
  quoi    TEXT NOT NULL,
  cible   TEXT NOT NULL DEFAULT ''
);
