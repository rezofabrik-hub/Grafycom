#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Sort les publications Instagram prêtes à coller dans Meta Business Suite.

POURQUOI CET OUTIL EXISTE.

Les publications sont écrites et validées depuis octobre, dans
propositions/a-valider/instagram-facebook.md : 3 135 lignes où chaque
publication mêle la direction visuelle, l'accroche, la légende, le texte
alternatif, les hashtags et ce que Sandra doit fournir. C'est le bon
format pour RELIRE et valider. C'est le mauvais format pour PROGRAMMER :
il faut chercher, trier, recopier par morceaux.

Le calendrier s'est arrêté le 27 octobre. Pas par panne — rien ne publie
tout seul sur Instagram, et c'est la règle — mais parce que programmer à
la main depuis ce document demande une heure de fouille à chaque fois.

Ce script produit l'inverse : un bloc par publication, dans l'ordre où
les programmer, avec la date, l'heure, la légende d'un seul tenant et les
hashtags. Rien à chercher, rien à reconstituer.

    python3 reseaux/a-programmer.py                 # à partir de demain
    python3 reseaux/a-programmer.py --debut 2026-12-08

L'ORDRE N'EST PAS CELUI DU CALENDRIER D'ORIGINE, et c'est volontaire.

1. Ce qui périme passe devant. La n° 16 est un compte à rebours jusqu'au
   24 décembre : chaque jour d'attente lui retire de la force, et après la
   mi-décembre elle ne veut plus rien dire.
2. Les réalisations ensuite. Après un mois de silence, du travail réel
   vaut mieux que de la pédagogie : c'est ce qui prouve le métier.
3. Le reste comble, dans son ordre d'origine. Rien n'y est périssable.

DEUX PUBLICATIONS SONT ÉCARTÉES, et le fichier le dit en tête :
la n° 8 (Halloween) et la n° 4 bis (annonce du lancement du site). Les
deux étaient datées d'octobre et ne se rattrapent pas.
"""
import argparse, datetime, hashlib, pathlib, re, sys

ICI = pathlib.Path(__file__).resolve().parent
SOURCE = ICI / "propositions" / "a-valider" / "instagram-facebook.md"
SORTIE = ICI / "A-PROGRAMMER.md"
VISUELS = ICI / "visuels"

# Les creneaux du calendrier d'origine, gardes tels quels : ils ont ete
# choisis sur le rythme de lecture, pas au hasard.
CRENEAUX = [(0, "12 h 30"), (1, "8 h 00"), (2, "18 h 30"), (3, "19 h 00"), (5, "10 h 30")]

ECARTEES = {"8": "Halloween — la date est passée, le propos ne se rattrape pas.",
            "4 bis": "Annonce du lancement du site — annoncé depuis longtemps."}

# Ni programmable en l'etat, ni a jeter : le texte renvoie a une fenetre de
# calendrier qui s'est refermee. Il faut le relire avant, pas le supprimer.
# Ecrites, jamais mises en production : elles portaient « HORS CALENDRIER »
# dans le document source, donc aucune date, donc aucun dossier de planches.
# Le texte est pret, le visuel reste entierement a faire.
SANS_PLANCHE = ["14", "18", "22"]

A_RELIRE = {"21": ("« Votre vitrine de Noël est faite pour celui qui passe. » "
                   "Écrite pour début décembre, jamais programmée, et Noël est "
                   "passé. Le fond — où regarde le passant, à quelle hauteur — "
                   "reste juste toute l'année : il suffit de retirer Noël de "
                   "l'accroche et des planches. À garder, pas à jeter."),
            "16": ("Le compte à rebours de Noël. L'accroche « vous êtes déjà en "
                   "retard » reste vraie, mais la légende donne un calendrier "
                   "« création du 1er au 15 novembre » : programmée aujourd'hui, "
                   "elle conseille d'agir dans une fenêtre déjà fermée. À "
                   "reprendre en deux phrases, ou à garder pour l'an prochain.")}
# Les trois publications qui perissent avec Noel, verifiees une par une :
#   24 — « Non, pas en janvier » : programmee en janvier, elle se contredit
URGENTES = []
TARDIVE = "24"                          # au dernier creneau de decembre
# LES QUATRE REALISATIONS NE SONT PAS PRETES, et c'est la decouverte qui a
# reordonne tout ce fichier. Leurs planches se generent, mais a moitie
# vides : cinq planches sur sept pour BIG FOOD n'ont qu'un titre sur un
# fond nu, parce que le logo du client est un fichier que le depot n'a pas.
# Verifie en les regardant, pas en lisant l'avertissement du generateur.
#
# Elles restent les meilleures publications du lot. Elles passent donc en
# fin de liste, pas a la poubelle : le jour ou les fichiers sont deposes,
# une commande les reconstruit.
REALISATIONS = ["25", "26", "27", "28"] # BIG FOOD, KRUSTY, SWEET DREAM, Solaire 66
EN_ATTENTE = {
    "25": ["clients/big-food.png", "clients/big-food-2lignes.png"],
    "26": ["clients/krusty.png", "clients/krusty-depliant.png"],
    "27": ["clients/sweet-dream.png", "clients/sweet-dream-2lignes.png",
           "clients/sweet-dream-depliant.png"],
    "28": ["clients/solaire-66-logo.png", "clients/solaire-66-logo-mono-bleu.png",
           "clients/solaire-66-logo-mono-blanc.png", "clients/solaire-66-carte-recto.png",
           "clients/solaire-66-carte-verso.png", "clients/solaire-66-panneau.png"],
}

# On ne publie pas en B2B le reveillon ni le jour de l'an. Le creneau n'est
# pas supprime, il glisse au suivant — la regle que decaler.py applique deja.
SILENCIEUX = {(12, 24), (12, 25), (12, 26), (12, 31), (1, 1)}

JOURS = "lundi mardi mercredi jeudi vendredi samedi dimanche".split()
MOIS = ("janvier février mars avril mai juin juillet août septembre "
        "octobre novembre décembre").split()
en_francais = lambda d: "%s %d %s %d" % (JOURS[d.weekday()], d.day,
                                         MOIS[d.month - 1], d.year)
court = lambda d: "%s %02d/%02d" % (JOURS[d.weekday()][:3], d.day, d.month)


def dossier_planches(tete):
    """Relie une publication à son dossier de planches.

    Le lien n'est écrit nulle part : les dossiers portent la DATE D'ORIGINE
    et un intitulé (« 2026-11-30-vitrine-trottoir »), la publication porte un
    numéro. Le seul pont est la date du titre. Sans ça, le programme dit
    « n° 21 » et laisse chercher parmi vingt-huit dossiers — ce qu'il faisait
    dans sa première version.
    """
    m = re.search(r"(\d{1,2})(?:er)?\s+(%s)" % "|".join(MOIS), tete, re.I)
    if not m:
        return None, "hors calendrier d'origine — pas de dossier de planches"
    prefixe = "2026-%02d-%02d" % (MOIS.index(m.group(2).lower()) + 1, int(m.group(1)))
    if VISUELS.is_dir():
        for d in sorted(VISUELS.iterdir()):
            if d.name.startswith(prefixe):
                n = len(list(d.glob("*.png")))
                return d.name, "`reseaux/visuels/%s/` — %d planche%s" % (
                    d.name, n, "s" if n > 1 else "")
    return prefixe, ("`reseaux/visuels/%s-…/` (lancer "
                     "`python3 reseaux/visuels.py --tout`)" % prefixe)


def blocs():
    txt = SOURCE.read_text(encoding="utf-8")
    morceaux = re.split(r"^## (?=\d)", txt, flags=re.M)[1:]
    out = []
    for m in morceaux:
        tete, _, corps = m.partition("\n")
        num = re.match(r"([\d]+(?: bis)?)\s*—", tete)
        if not num:
            continue
        champ = lambda nom: (re.search(r"^### %s[^\n]*\n(.*?)(?=^### |\Z)" % nom,
                                       corps, re.M | re.S) or [None, ""])[1].strip()
        legende = re.sub(r"^> ?", "", champ("Légende"), flags=re.M).strip()
        out.append({
            "num": num.group(1),
            "tete": tete.strip(),
            "format": " · ".join(tete.split("·")[1:]).strip() or "—",
            "accroche": champ("Accroche"),
            "legende": legende,
            "hashtags": champ("Hashtags").strip(" `"),
            "alt": champ("Texte alternatif"),
            "fournir": champ("À fournir par Sandra"),
            "planches": dossier_planches(tete)[1],
        })
    return out


def dates(depart, combien):
    """Les créneaux libres à partir de `depart`, dans l'ordre."""
    jours, d = [], depart
    while len(jours) < combien:
        if (d.month, d.day) not in SILENCIEUX:
            for jsem, heure in CRENEAUX:
                if d.weekday() == jsem:
                    jours.append((d, heure))
        d += datetime.timedelta(days=1)
    return jours[:combien]


def titre_court(b):
    """Un titre qui se lit dans une liste.

    Le gabarit ne donne que « Carrousel · Pilier 4, saisonnalite & valeurs »,
    ce qui ne dit rien du sujet. L'accroche, elle, EST le sujet : c'est la
    phrase qui ouvre la publication. On la prend quand elle existe.
    """
    acc = re.sub(r"\*+", "", b["accroche"] or "")
    m = re.search(r"[«\"]\s*(.+?)\s*[»\"]", acc, re.S)
    sujet = re.sub(r"\s+", " ", (m.group(1) if m else "")).strip(" .")
    if not sujet or len(sujet) < 8:
        sujet = re.sub(r"\s+", " ", b["format"]).strip()
    if len(sujet) > 80:
        sujet = sujet[:77].rstrip() + "…"
    return "n° %s — %s" % (b["num"], sujet)


def sql(retenues, quand, tous):
    """Les lignes du back-office, prêtes à insérer.

    L'identifiant est calculé sur (jour, heure, canal, titre), comme le fait
    outils/importer-cycle.py : rejouer ce SQL met à jour au lieu de créer des
    doublons.

    LE STATUT EST « valide », ET C'EST UN CHOIX. Ces publications ont été
    relues et validées en octobre ; les remettre en « à relire » ferait
    refaire un travail déjà fait. Seule la n° 16 arrive en « propose » :
    sa légende renvoie à une fenêtre de calendrier refermée, et elle doit
    être reprise avant de partir.
    """
    q = lambda t: "'" + str(t or "").replace("'", "''") + "'"
    out = ["-- Reprise du calendrier Instagram + Facebook.",
           "-- Produit par reseaux/a-programmer.py --sql, le %s."
           % datetime.date.today().isoformat(), ""]
    rang = 0
    for (d, h), b in zip(quand, retenues):
        rang += 1
        titre = titre_court(b)
        cle = "%s|%s|%s|%s" % (d.isoformat(), h, "Instagram + Facebook", titre)
        ident = hashlib.sha1(cle.encode("utf-8")).hexdigest()[:16]
        texte = (re.sub(r"\*+", "", b["accroche"]).strip() + "\n\n" + b["legende"]).strip()
        note = ""
        if b["num"] in EN_ATTENTE:
            note = ("Planches incomplètes : déposer %s dans reseaux/visuels/sources/, "
                    "puis relancer python3 reseaux/visuels.py --tout."
                    % ", ".join(EN_ATTENTE[b["num"]]))
        elif b["num"] in SANS_PLANCHE:
            note = "Aucune planche produite : le texte est écrit, le visuel reste à faire."
        out.append(
            "INSERT INTO publications (id,cycle,jour,heure,canal,pilier,titre,texte,"
            "hashtags,visuel,statut,note,rang,maj) VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%d,%s)\n"
            "ON CONFLICT(id) DO UPDATE SET jour=excluded.jour, heure=excluded.heure,\n"
            "  titre=excluded.titre, texte=excluded.texte, hashtags=excluded.hashtags,\n"
            "  visuel=excluded.visuel, note=excluded.note, rang=excluded.rang,\n"
            "  maj=excluded.maj;"
            % (q(ident), q("reprise-2026-12"), q(d.isoformat()), q(h),
               q("Instagram + Facebook"), q(re.sub(r"\s+", " ", b["format"])),
               q(titre), q(texte), q(b["hashtags"]),
               q(b["planches"].split("`")[1] if "`" in b["planches"] else ""),
               q("valide"), q(note), rang, q(datetime.datetime.now().isoformat(timespec="seconds"))))

    # La n 16 n'a pas de date : elle attend une reecriture. Elle entre quand
    # meme, en « a relire », pour que rien ne se perde hors du depot.
    for num, pourquoi in A_RELIRE.items():
        if num not in tous:
            continue
        b = tous[num]
        rang += 1
        jour = (quand[-1][0] + datetime.timedelta(days=1)).isoformat()
        titre = titre_court(b)
        ident = hashlib.sha1(("%s||%s|%s" % (jour, "Instagram + Facebook", titre))
                             .encode("utf-8")).hexdigest()[:16]
        out.append(
            "INSERT INTO publications (id,cycle,jour,heure,canal,pilier,titre,texte,"
            "hashtags,visuel,statut,note,rang,maj) VALUES (%s,%s,%s,'',%s,%s,%s,%s,%s,'',%s,%s,%d,%s)\n"
            "ON CONFLICT(id) DO UPDATE SET note=excluded.note, maj=excluded.maj;"
            % (q(ident), q("reprise-2026-12"), q(jour), q("Instagram + Facebook"),
               q(re.sub(r"\s+", " ", b["format"])), q(titre),
               q((re.sub(r"\*+", "", b["accroche"]).strip() + "\n\n" + b["legende"]).strip()),
               q(b["hashtags"]), q("propose"), q(pourquoi), rang,
               q(datetime.datetime.now().isoformat(timespec="seconds"))))
    return "\n".join(out)


def main():
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--debut", help="première date, au format AAAA-MM-JJ")
    p.add_argument("--sql", action="store_true",
                   help="écrire le SQL pour le back-office au lieu du pense-bête")
    a = p.parse_args()
    depart = (datetime.date.fromisoformat(a.debut) if a.debut
              else datetime.date.today() + datetime.timedelta(days=1))

    tous = {b["num"]: b for b in blocs()}
    pris = (set(URGENTES) | set(REALISATIONS) | set(ECARTEES)
            | set(A_RELIRE) | set(SANS_PLANCHE) | {TARDIVE})
    retenues = ([tous[n] for n in URGENTES if n in tous]
                + [b for n, b in tous.items() if n not in pris]
                + [tous[n] for n in REALISATIONS if n in tous]
                + [tous[n] for n in SANS_PLANCHE if n in tous])
    quand = dates(depart, len(retenues) + 1)

    # « Non, pas en janvier » doit tomber en décembre, et le plus tard
    # possible : c'est un rappel de dernière minute, pas une ouverture.
    if TARDIVE in tous:
        i = max((k for k, (d, _) in enumerate(quand) if d.month == 12),
                default=len(quand) - 1)
        retenues.insert(i, tous[TARDIVE])
    quand = quand[:len(retenues)]

    if a.sql:
        print(sql(retenues, quand, tous))
        return 0

    L = ["# À programmer — Instagram et Facebook", "",
         "Généré par `reseaux/a-programmer.py`. **Ne pas modifier à la main :**",
         "le texte de référence reste `propositions/a-valider/instagram-facebook.md`.",
         "",
         "Tout est déjà écrit et validé. Il ne reste qu'à programmer, depuis Meta",
         "Business Suite. Un bloc = une publication : la légende se copie d'un seul",
         "tenant, les hashtags suivent.", "",
         "> **Vérifie d'abord ce qui est déjà parti.** Le dépôt n'en garde aucune",
         "> trace et la base de publications est vide : la liste ci-dessous suppose",
         "> qu'aucune n'a été publiée depuis fin octobre. Raye celles que tu",
         "> retrouves sur le compte.", "",
         "## Écartées", ""]
    for n, pourquoi in ECARTEES.items():
        L.append("- **n° %s** — %s" % (n, pourquoi))
    L += ["", "## À relire avant de programmer", ""]
    for n, pourquoi in A_RELIRE.items():
        L.append("- **n° %s** — %s" % (n, pourquoi))
    L += ["", "## Ce qu'il manque pour les quatre réalisations", "",
          "Leurs planches se génèrent, mais **à moitié vides** : le titre est là,",
          "le travail du client manque. Ce sont tes propres fichiers — dépose-les",
          "dans `reseaux/visuels/sources/`, puis une seule commande reconstruit",
          "tout :", "", "```", "python3 reseaux/visuels.py --tout", "```", ""]
    for n in REALISATIONS:
        if n in tous and n in EN_ATTENTE:
            L.append("- **n° %s** — %s" % (n, ", ".join("`%s`" % f for f in EN_ATTENTE[n])))
    L += ["", "Tant qu'ils ne sont pas là, ces quatre-là restent en fin de",
          "calendrier. Déposés, elles peuvent remonter où tu veux : ce sont les",
          "meilleures publications du lot.", "",
          "## Trois publications sans visuel", "",
          "Les n° 14, 18 et 22 portaient « hors calendrier » dans le document",
          "source : écrites et validées, jamais mises en production. Elles n'ont",
          "aucune planche. Elles ferment le calendrier, et n'y entrent vraiment",
          "que le jour où leurs visuels existent.", "",
          "## Le calendrier", "",
          "| Date | Heure | N° | Sujet | Planches |", "|---|---|---|---|---|"]
    for (d, h), b in zip(quand, retenues):
        L.append("| %s | %s | %s | %s | %s |"
                 % (court(d), h, b["num"], b["format"][:46],
                    b["planches"].split("`")[1] if "`" in b["planches"] else "—"))
    L += ["", "---", ""]
    for (d, h), b in zip(quand, retenues):
        L += ["## %s · %s — n° %s" % (en_francais(d), h, b["num"]), "",
              "*%s*" % b["format"], "",
              "**Planches** — %s" % b["planches"], ""]
        if b["num"] in SANS_PLANCHE:
            L += ["> ⚠ **Aucune planche produite.** Le texte est écrit et validé, "
                  "le visuel reste entièrement à faire. À programmer seulement "
                  "une fois les planches dessinées.", ""]
        if b["num"] in EN_ATTENTE:
            L += ["> ⚠ **Planches incomplètes.** Déposer %s dans "
                  "`reseaux/visuels/sources/`, puis relancer "
                  "`python3 reseaux/visuels.py --tout`."
                  % ", ".join("`%s`" % f for f in EN_ATTENTE[b["num"]]), ""]
        if b["accroche"]:
            L += ["**Accroche** — %s" % b["accroche"], ""]
        L += ["### Légende, à copier", "", b["legende"], "",
              "### Hashtags", "", "`%s`" % b["hashtags"], ""]
        if b["alt"]:
            L += ["### Texte alternatif", "", b["alt"], ""]
        if b["fournir"]:
            L += ["### À fournir", "", b["fournir"], ""]
        L += ["---", ""]

    SORTIE.write_text("\n".join(L) + "\n", encoding="utf-8")
    print("%s : %d publications, du %s au %s"
          % (SORTIE.name, len(retenues),
             quand[0][0].isoformat(), quand[-1][0].isoformat()))
    print("écartées : %s" % ", ".join("n° " + n for n in ECARTEES))
    print("à relire : %s" % ", ".join("n° " + n for n in A_RELIRE))


if __name__ == "__main__":
    sys.exit(main())
