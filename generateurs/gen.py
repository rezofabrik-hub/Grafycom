# -*- coding: utf-8 -*-
"""Assemble les pages du site Grafycom (en-tete/pied communs + contenu par page)."""
import os, io, pathlib

SITE = "https://grafycom.fr"

# Mode chantier : passer à False pour ouvrir le site au public et aux moteurs.
CONSTRUCTION = False

# Le formulaire est traité par le Worker Cloudflare (src/index.js), qui envoie
# le message via Resend. Ni clé ni adresse ici : ce sont des secrets Cloudflare.
#
# True depuis le 31 octobre 2026. Ce drapeau était resté à False bien après
# que Cloudflare ait remplacé GitHub Pages : le point d'envoi existait,
# fonctionnait, et personne ne l'appelait. Le formulaire composait un
# courriel dans le logiciel du visiteur — ce qui marche, mais ne sait pas
# porter de pièce jointe, et laisse partir une demande sur deux dans un
# brouillon jamais envoyé.
#
# À False, le repli par courriel revient et le champ « photos » disparaît :
# promettre un envoi de fichiers sans point d'envoi serait pire que de ne
# rien proposer. Les deux comportements tiennent dans cette seule constante.
FORMULAIRE_ACTIF = True
ENVOI_FORMULAIRE = "/api/contact"

# Jeton de validation de la Google Search Console, methode « balise HTML ».
# Vide = aucune balise emise. Le jeton n'est pas un secret : c'est une chaine
# publique que Google lit dans la page pour confirmer qu'on tient le site. Il
# s'obtient dans la Search Console (voir outils/SEARCH-CONSOLE.md) et se colle
# ici tel quel, sans les chevrons ni le reste de la balise.
GOOGLE_VERIF = ""
# La racine du dépôt : le dossier qui contient celui-ci.
OUT = str(pathlib.Path(__file__).resolve().parent.parent)
# L'ICONE DU SITE — comment elle est fabriquee, et pourquoi pas le logo.
#
# Jusqu'au 29 novembre 2026, l'icone etait le logo carre : un JPEG de
# 2000x2000 pesant 211 ko, telecharge a chaque page pour dessiner un carre
# de 16 pixels dans l'onglet. Un quart du poids de l'accueil pour ca.
# Et /favicon.ico, que les navigateurs demandent d'office, renvoyait la
# page 404 — 4 ko de HTML servis a la place d'une image.
#
# Le logo ne se contente pas d'etre lourd : il ne survit pas a la
# reduction. A 16 px, l'aquarelle et le colibri a l'encre fine se
# melangent en une tache. L'icone est donc un RECADRAGE sur l'oiseau,
# devise exclue, avec l'encre legerement epaissie pour qu'elle tienne en
# petit. A 32 px le colibri se lit encore ; a 16 px il reste une forme
# sombre sur une tache coloree, ce qu'aucun logo ne depasse a cette
# taille.
#
# Refabrication a l'identique, depuis assets/img/logo-grafycom-carre.jpg :
#   convert logo-grafycom-carre.jpg -crop 1160x1160+400+280 +repage \
#           -resize 512x512 -morphology Erode Octagon:1 master.png
#   for n in 16 32 96 180; do
#     convert master.png -resize ${n}x${n} -unsharp 0x1+0.7+0 -strip $n.png
#     pngquant --force --quality 70-95 --output q$n.png $n.png
#   done
#   convert 16.png 32.png -strip favicon.ico
#
# Les adresses ne doivent plus changer : Google demande une URL d'icone
# stable, et met plusieurs semaines a en reprendre une nouvelle.
MAIL = "contact@grafycom.fr"
TEL = "07 82 92 19 81"
TEL_URI = "+33782921981"

# Les coordonnées publiées dans les données structurées.
#
# CE SONT CELLES DU CENTRE DE PERPIGNAN, ET CE N'EST PAS UNE APPROXIMATION
# PARESSEUSE. Sandra travaille à domicile. Une latitude et une longitude à la
# précision d'une maison, c'est son adresse écrite autrement : un clic sur une
# carte et on est devant chez elle. La règle est qu'elle ne sort pas, et elle
# ne sort pas davantage sous forme de nombres.
#
# Ces coordonnées ne disent donc rien de plus que l'adresse déjà publiée juste
# à côté — « Perpignan, 66000 », sans rue. Même précision, même information.
# C'est la seule raison pour laquelle on peut les écrire.
#
# Ce ne sont pas non plus celles de la fiche Google, qui pointe sur le
# barycentre de la zone d'intervention, à 37 km à l'ouest du centre : c'est
# précisément ce qui avait rendu la fiche introuvable dans les mesures
# d'octobre. Recopier cette position ici reviendrait à l'amplifier.
#
# Le nœud s'ajoute partout où un bloc décrit L'ENTREPRISE. Jamais sur le nœud
# Person de la page « à propos » : situer une personne et situer un studio ne
# sont pas le même geste.
# Le point retenu est celui de la mairie, relevé le 22 novembre 2026 sur
# geo.api.gouv.fr (commune 66136) plutôt qu'écrit de mémoire :
#   mairie   42.6994 / 2.8947      <- retenu
#   centroïde de la commune        42.699 / 2.9045
# Les deux conviendraient à cette échelle ; la mairie a l'avantage d'être
# le point que les annuaires et les cartes désignent comme « Perpignan ».
GEO_JSONLD = ('"geo": { "@type": "GeoCoordinates", '
              '"latitude": 42.6994, "longitude": 2.8947 }')

# Pendant les travaux, la racine sert la page de chantier et le vrai site
# vit dans accueil.html. À l'ouverture, la page d'accueil reprend sa place
# à la racine. Une seule constante gouverne les deux cas : la navigation,
# le logo et le lien de la page « merci » suivent sans qu'on y pense.
ACCUEIL = "accueil.html" if CONSTRUCTION else "index.html"

NAV = [
    (ACCUEIL, "Accueil"),
    ("prestations.html", "Prestations"),
    ("realisations.html", "Réalisations"),
    ("blog.html", "Blog"),
    ("actualites.html", "Actualités"),
    ("methode.html", "Méthode"),
    ("a-propos.html", "À propos"),
    # Boutique : page d'attente pour l'instant (p_boutique.py, 18/11/2026).
    ("boutique.html", "Boutique"),
    ("contact.html", "Contact"),
]

# Politique de securite des pages. Elle est repetee dans _headers, en vrai
# en-tete : les deux doivent rester identiques.
CSP = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
       "img-src 'self' data:; font-src 'self'; form-action 'self' mailto:; "
       "frame-ancestors 'none'; base-uri 'self'; object-src 'none'")

# La page Actualites lit les publications de Sandra dans la base Supabase de
# l'Espace Pro de Rezo Fabrik, et affiche leurs photos depuis le meme projet.
# Cette seule page autorise donc cette origine en lecture (connect-src) et
# pour les images (img-src) ; toutes les autres gardent la politique stricte.
# A reporter dans _headers si l'origine change.
SUPABASE = "https://jkydfgfuzhgtqbmuzitt.supabase.co"
CSP_ACTUALITES = CSP.replace(
    "img-src 'self' data:;",
    "img-src 'self' data: %s; connect-src 'self' %s;" % (SUPABASE, SUPABASE))

HEAD = """<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{site}/{slug}">
<meta name="robots" content="{robots}">
<meta name="author" content="Grafycom">
{verif}
<meta property="og:type" content="{ogtype}">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Grafycom">
<meta property="og:title" content="{ogtitle}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{site}/{slug}">
<meta property="og:image" content="{ogimage}">
<meta name="twitter:card" content="summary_large_image">{ogdate}

<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" sizes="96x96" href="assets/img/favicon-96.png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<meta http-equiv="Content-Security-Policy" content="{csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="assets/fa/css/all.min.css">
<link rel="stylesheet" href="assets/style.css">
{jsonld}</head>
<body>

<div class="bandeau">Studio de communication visuelle à Perpignan — <a href="contact.html">premier échange gratuit</a></div>

<header>
  <div class="entete">
    <a class="logo" href="{accueil}" aria-label="Grafycom, accueil">
      <img src="assets/img/logo-grafycom.webp" alt="Grafycom — L'image qui vous ressemble" width="960" height="384">
    </a>
    <nav class="principal" id="menu">
{nav}
    </nav>
    <a href="contact.html" class="btn btn-primaire">Parlons de votre projet</a>
    <button class="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu"><i class="fa-solid fa-bars" aria-hidden="true"></i></button>
  </div>
</header>

<main>
"""

# Les titres de colonnes du pied de page ne sont PAS des titres de
# document : ce sont des libelles de navigation. En h4 ils creaient un
# saut de niveau sur les 37 pages qui portent ce pied, et un plan de
# titres qui saute un niveau est un defaut d'accessibilite autant que de
# referencement. Ils sont donc en <p class="titre-colonne">, dont le
# style reprend exactement l'ancienne regle « footer h4 » de style.css.
#
# Le commentaire lui-meme a d'abord ete ecrit DANS le gabarit HTML : il
# partait alors dans chaque page, et comme il citait la balise, il
# trompait le controle cense la traquer.
FOOT = """</main>

<footer>
  <div class="conteneur">
    <div class="pied-grille">
      <div>
        <div class="pied-logo"><img src="assets/img/logo-grafycom.webp" alt="Grafycom" width="960" height="384"></div>
        <p>Infographiste et chef de projet à Perpignan. Solutions 360° et sur mesure pour les entreprises, commerces et associations des Pyrénées-Orientales.</p>
        <!-- Deux réseaux, les deux qui existent vraiment. On n'ajoute ici
             qu'un compte vérifié : un lien vers une page absente envoie le
             visiteur sur une erreur, ce qui est pire que de ne rien afficher.
             target et rel : le visiteur garde le site ouvert derrière, et
             noopener empêche la page ouverte d'agir sur celle d'origine.
             rel="me" relie la page au compte : les moteurs et les réseaux
             s'en servent pour confirmer que c'est bien le même Grafycom. -->
        <div class="pied-social">
          <a href="https://www.instagram.com/grafycom.graphiste/"
             aria-label="Grafycom sur Instagram" target="_blank"
             rel="noopener me"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
          <a href="https://www.facebook.com/profile.php?id=61586219309517"
             aria-label="Grafycom sur Facebook" target="_blank"
             rel="noopener me"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
        </div>
      </div>
      <div>
        <p class="titre-colonne">Prestations</p>
        <ul>
          <li><a href="prestations.html#logo">Création de logo</a></li>
          <li><a href="prestations.html#charte">Charte graphique</a></li>
          <li><a href="prestations.html#menus">Menus &amp; cartes</a></li>
          <li><a href="prestations.html#print">Supports imprimés</a></li>
          <li><a href="prestations.html#signaletique">Signalétique</a></li>
          <li><a href="prestations.html#digital">Réseaux &amp; web</a></li>
        </ul>
      </div>
      <div>
        <p class="titre-colonne">Le studio</p>
        <ul>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="a-propos.html">À propos</a></li>
          <li><a href="methode.html">Méthode</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <p class="titre-colonne">Par situation</p>
        <ul>
          <li><a href="ouverture-commerce-66.html">J'ouvre un commerce</a></li>
          <li><a href="refaire-son-image.html">Mon image a vieilli</a></li>
          <li><a href="graphiste-restaurant-perpignan.html">Je tiens un restaurant</a></li>
          <li><a href="enseigne-perpignan.html">J'ai une façade à habiller</a></li>
          <li><a href="logo-auto-entrepreneur.html">Je me lance en auto-entrepreneur</a></li>
          <li><a href="prix-logo-identite-visuelle.html">Combien coûte un logo&nbsp;?</a></li>
        </ul>
      </div>
      <div>
        <p class="titre-colonne">Zone d'intervention</p>
        <ul>
          <li><a href="infographiste-perpignan.html">Perpignan</a></li>
          <li><a href="graphiste-canet-en-roussillon.html">Canet-en-Roussillon</a></li>
          <li><a href="graphiste-argeles-sur-mer.html">Argelès-sur-Mer</a></li>
          <li><a href="graphiste-saint-cyprien.html">Saint-Cyprien</a></li>
          <li><a href="graphiste-collioure.html">Collioure</a></li>
          <li><a href="graphiste-conflent.html">Conflent</a></li>
          <li><a href="graphiste-cerdagne.html">Cerdagne</a></li>
          <li><a href="graphiste-capcir.html">Capcir</a></li>
          <li><a href="zone-intervention.html"><strong>Tout le 66 &rarr;</strong></a></li>
        </ul>
      </div>
      <div>
        <p class="titre-colonne">Contact</p>
        <ul>
          <li><a href="tel:{tel_uri}">{tel}</a></li>
          <li><a href="mailto:{mail}">{mail}</a></li>
          <li>Perpignan · Pyrénées-Orientales</li>
          <li><a href="cgv.html">CGV</a></li>
          <li><a href="mentions-legales.html">Mentions légales</a></li>
          <li><a href="confidentialite.html">Confidentialité</a></li>
        </ul>
      </div>
    </div>
    <div class="pied-bas">
      <span>© <span data-annee>2026</span> Grafycom — L'image qui vous ressemble</span>
      <span class="mono">Perpignan · 66</span>
    </div>
  </div>
</footer>

<script src="assets/site.js"></script>
</body>
</html>
"""

APPEL = """<section class="{fond}">
  <div class="conteneur">
    <div class="appel">
      <h2>{titre}</h2>
      <p>{texte}</p>
      <div class="groupe-btn"><a href="contact.html" class="btn btn-clair">Demander un devis <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div>
    </div>
  </div>
</section>

"""

def appel(titre, texte, fond=""):
    return APPEL.format(titre=titre, texte=texte, fond=fond)

# Date du dernier controle des liens et numeros de formulaire ci-dessous.
# Elle est affichee sur le site : un lecteur doit pouvoir juger si
# l'information est fraiche. A remettre a jour en meme temps que les liens.
DEMARCHES_VERIFIE = "6 octobre 2026"

CERFA_ENSEIGNE = "https://www.formulaires.service-public.gouv.fr/gf/cerfa_16308.do"
CERFA_NOTICE = "https://www.formulaires.service-public.gouv.fr/gf/cerfa_52393.do"
CERFA_FICHE = ("https://www.formulaires.service-public.gouv.fr/gf/"
               "showFormulaireSignaletiqueConsulter.do?numCerfaAndExtension=16308*01")


def demarches():
    """L'encart « Vos demarches », avec les liens officiels.

    Les formulaires ne sont pas heberges ici, et c'est deliberé. Un Cerfa
    change de numero : le 14798 a ete remplace par le 16308, et depuis le
    1er juillet 2026 un dossier depose avec l'ancien est incomplet. Une
    copie posee sur ce site serait un jour perimee, et ferait refuser le
    dossier de quelqu'un qui nous a fait confiance. Le lien pointe donc
    vers service-public.gouv.fr, qui sert toujours la version en vigueur.
    """
    return """
  <aside class="encart demarches">
    <h3><i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i> Vos démarches&nbsp;: le formulaire officiel</h3>
    <p>Poser, remplacer ou modifier une enseigne demande une <strong>autorisation préalable</strong> en mairie. Le formulaire en vigueur&nbsp;:</p>
    <ul class="liste-demarches">
      <li><a href="%(form)s" rel="noopener">Cerfa n°&nbsp;16308*01 — demande d'autorisation préalable</a> <span class="pdf">PDF</span></li>
      <li><a href="%(notice)s" rel="noopener">Notice explicative n°&nbsp;52393#01</a></li>
      <li><a href="%(fiche)s" rel="noopener">La fiche officielle du formulaire</a> — pour vérifier qu'il est toujours à jour</li>
    </ul>
    <p class="note-demarches"><strong>Pourquoi ces liens plutôt qu'un fichier à télécharger ici&nbsp;?</strong> Parce qu'un Cerfa change de numéro. Le 14798*01 a été remplacé par le 16308*01, et depuis le 1<sup>er</sup> juillet 2026 un dossier déposé avec l'ancien formulaire est considéré comme incomplet. Une copie hébergée sur ce site finirait périmée&nbsp;; ces liens servent toujours la version en vigueur.</p>
    <p class="note-demarches">Liens et numéros vérifiés le %(date)s. Les règles applicables dépendent de votre commune&nbsp;: vérifiez auprès de votre mairie avant de lancer la fabrication.</p>
  </aside>
""" % {"form": CERFA_ENSEIGNE, "notice": CERFA_NOTICE, "fiche": CERFA_FICHE,
       "date": DEMARCHES_VERIFIE}


# Marqueurs du bloc « A lire aussi », pose par p_blog.maj_liens_retour().
# Ils sont declares ici parce que page() doit les connaitre pour ne pas
# effacer le bloc ; p_blog les importe de son cote.
DEBUT_RETOUR = "<!-- blog : articles liés, bloc généré -->"
FIN_RETOUR = "<!-- fin articles liés -->"


def _garde_liens_retour(chemin, html):
    """Reporte le bloc « A lire aussi » deja present dans la page.

    page() reecrit la page entiere depuis son modele. Sans cette reprise,
    relancer pays.py ou tout autre generateur effacerait silencieusement
    les liens vers les articles parus : la page resterait correcte, mais
    le maillage interne disparaitrait sans que rien ne le signale, jusqu'a
    la prochaine execution de p_blog.py.

    Plutot que d'imposer un ordre d'execution - qu'on oublie un jour -, on
    rend la reprise automatique. p_blog.py recalculera le bloc de toute
    facon a son prochain passage.
    """
    if not os.path.exists(chemin):
        return html
    try:
        with io.open(chemin, encoding="utf-8") as f:
            ancien = f.read()
    except OSError:
        return html
    if DEBUT_RETOUR not in ancien or FIN_RETOUR not in ancien:
        return html
    bloc = (DEBUT_RETOUR
            + ancien.split(DEBUT_RETOUR, 1)[1].split(FIN_RETOUR, 1)[0]
            + FIN_RETOUR)
    neuf = html.replace("\n</main>", "\n" + bloc + "\n</main>", 1)
    if neuf == html:
        print("  %s : pas de </main>, bloc « à lire aussi » perdu"
              % os.path.basename(chemin))
        return html
    return neuf


# Les services reels, repris tels quels du ProfessionalService de
# l'accueil : une page qui en annoncerait d'autres mentirait au balisage.
SERVICES = ["Création de logo", "Charte graphique", "Identité visuelle",
            "Design graphique", "Menus et cartes",
            "Supports de communication", "Direction artistique"]


def page_jsonld(titre, slug, desc, typ="WebPage", offres=False):
    """Le noeud minimal qui rattache une page a l'entreprise.

    Neuf pages n'avaient aucune donnee structuree — dont prestations et
    realisations, les deux plus commerciales. Elles existaient pour
    Google comme du texte sans proprietaire : rien ne disait que cette
    page appartient a la meme entite que l'accueil. Ce noeud le dit, et
    il reprend la forme du WebPage deja produit par faq_jsonld pour que
    les deux se repondent.

    Aucune note, aucun avis, aucun prix : le balisage ne dit que ce qui
    est verifiable sur la page.
    """
    import json as _json
    sansnbsp = lambda t: t.replace("&nbsp;", " ").replace("&amp;", "&")
    noeud = {
        "@type": typ,
        "name": sansnbsp(titre),
        "url": "%s/%s" % (SITE, slug),
        "description": sansnbsp(desc),
        "inLanguage": "fr-FR",
        "isPartOf": {"@type": "WebSite", "name": "Grafycom",
                     "url": "%s/" % SITE},
        "about": {"@type": "ProfessionalService", "name": "Grafycom",
                  "url": "%s/" % SITE,
                  "areaServed": {"@type": "AdministrativeArea",
                                 "name": "Pyrénées-Orientales"}},
    }
    if offres:
        noeud["mainEntity"] = {
            "@type": "OfferCatalog", "name": "Prestations",
            "itemListElement": [
                {"@type": "Offer",
                 "itemOffered": {"@type": "Service", "name": nom,
                                 "provider": {"@type": "ProfessionalService",
                                              "name": "Grafycom"}}}
                for nom in SERVICES],
        }
    return _json.dumps({"@context": "https://schema.org", **noeud},
                       ensure_ascii=False, indent=1)


def page(slug, title, desc, body, ogtitle=None, jsonld="", robots="index, follow",
         ogtype="website", ogimage=None, ogdate=None, csp=CSP):
    """ogtype / ogimage / ogdate servent aux articles du blog.

    Un article partage sur un reseau social avec le logo du studio en
    vignette ne donne aucune envie de cliquer. Avec son illustration, si.
    Les valeurs par defaut laissent toutes les autres pages inchangees.
    """
    if CONSTRUCTION:
        robots = "noindex, nofollow"
    nav = "\n".join(
        '      <a href="%s"%s>%s</a>' % (h, ' class="actif"' if h == slug else "", l)
        for h, l in NAV
    )
    jl = ('<script type="application/ld+json">\n%s\n</script>\n' % jsonld) if jsonld else ""
    verif = ('<meta name="google-site-verification" content="%s">\n' % GOOGLE_VERIF) if GOOGLE_VERIF else ""
    html = HEAD.format(title=title, desc=desc, site=SITE, accueil=ACCUEIL,
                       slug="" if slug in ("accueil.html", "index.html") else slug,
                       ogtitle=ogtitle or title, nav=nav, jsonld=jl, robots=robots,
                       ogtype=ogtype,
                       ogimage=(ogimage if ogimage and ogimage.startswith("http")
                                else "%s/%s" % (SITE, ogimage)) if ogimage
                               else "%s/assets/img/logo-grafycom-carre.jpg" % SITE,
                       ogdate=('\n<meta property="article:published_time" '
                               'content="%s">' % ogdate) if ogdate else "",
                       verif=verif, csp=csp)
    html += body
    html += FOOT.format(mail=MAIL, tel=TEL, tel_uri=TEL_URI)
    chemin = os.path.join(OUT, slug)
    html = _garde_liens_retour(chemin, html)
    with io.open(chemin, "w", encoding="utf-8") as f:
        f.write(html)
    print("%-24s %6d octets" % (slug, len(html.encode("utf-8"))))
