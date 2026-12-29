#!/usr/bin/env bash
# Construit dist/ : le site public, et rien d'autre.
#
# Cloudflare Pages publie le contenu du dossier de sortie. Comme le depot
# contient aussi des fichiers de travail (documentation, scripts, outils),
# on ne deploie pas la racine telle quelle.
#
# Le principe est volontairement inverse d'une liste blanche : on recopie
# tout, puis on retire ce qui n'a rien a faire en ligne. Une liste blanche
# finit toujours par oublier un fichier public ; ici, un nouveau fichier
# public part tout seul, et un nouveau fichier interne est arrete par le
# garde-fou en fin de script.
#
# Reglages Cloudflare Pages correspondants :
#   Build command      : bash build.sh
#   Build output       : dist
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist
mkdir -p dist

tar --exclude=./.git --exclude=./dist -cf - . | tar -xf - -C dist

# Outils, sources et automatisations : pas du site.
rm -rf dist/.github

# Definitions d'agents. Leur unique fichier est un .md, que la ligne plus
# bas supprime deja, mais le dossier vide restait dans dist/.
rm -rf dist/.claude

# Le code du Worker n'est pas un fichier statique : il ne doit pas etre servi.
rm -rf dist/src

# Les tests du Worker. Ils portent l'extension .mjs, qui est legitime pour
# un site statique : le garde-fou de fin de script les laissait donc
# passer, et ils sont effectivement partis dans dist/ le 29 decembre 2026,
# le jour ou le dossier a ete cree. Rien de confidentiel dedans, mais le
# site aurait servi grafycom.fr/tests/photos.test.mjs, et « node --test »
# les executait en double depuis dist/, ou leurs imports ne resolvent pas.
# C'est le meme constat que pour generateurs/ : une liste blanche
# d'extensions ne remplace pas l'exclusion d'un dossier entier.
rm -rf dist/tests

# Dependances et cache de wrangler. Deployer le site depuis le depot cree
# node_modules/ ; sans cette ligne, le garde-fou de fin de script refuse la
# publication a cause des milliers de .d.ts et de LICENSE qu'il contient.
# Il avait raison de refuser - mais le bon endroit pour le dire est ici.
rm -rf dist/node_modules dist/.wrangler
rm -f dist/package.json dist/package-lock.json

# Les outils internes et, surtout, les listes de prospects qu'ils produisent :
# des noms et des adresses de personnes physiques. Jamais en ligne.
rm -rf dist/outils

# Calendriers editoriaux et ligne editoriale : documents de travail.
rm -rf dist/reseaux

# Les generateurs du site. Leurs .py sont deja retires plus bas, mais pas
# communes66.json : le garde-fou le laisse passer, .json etant une
# extension legitime pour un site. Une liste blanche d'extensions ne
# remplace pas l'exclusion d'un dossier entier.
rm -rf dist/generateurs

# Artefacts propres a GitHub Pages, inutiles chez Cloudflare.
rm -f dist/CNAME dist/.nojekyll dist/.gitignore dist/wrangler.toml

# Documentation, scripts, pages enregistrees : jamais en ligne.
find dist \( -name '*.md' -o -name '*.sh' -o -name '*.py' -o -name '*.mhtml' -o -name '*.toml' \) -delete
find dist -type d \( -name '_*' -o -name '__pycache__' \) -prune -exec rm -rf {} +

# Garde-fou. Il ne repete pas la liste noire ci-dessus : il verifie
# l'inverse. Tout ce qui part en ligne doit porter une extension connue
# d'un site statique, ou etre un fichier de configuration attendu. Une
# liste noire oublie toujours un cas — elle a deja laisse passer des
# fichiers .csv de prospection. Une liste blanche de verification, elle,
# refuse ce qu'elle ne connait pas, et c'est exactement ce qu'on veut
# d'un dernier controle.
autorises='html|css|js|mjs|json|webmanifest|xml|txt|svg|ico|png|jpg|jpeg|webp|avif|gif|woff2|woff|ttf|eot|pdf|map'
attendus='_headers|_redirects|_routes.json|.nojekyll'

inconnus=$(find dist -type f -printf '%P\n' | while read -r f; do
  base=${f##*/}
  if printf '%s\n' "$attendus" | tr '|' '\n' | grep -qxF "$base"; then
    continue
  fi
  ext=${base##*.}
  if [ "$ext" = "$base" ] || ! printf '%s\n' "$autorises" | tr '|' '\n' | grep -qxF "$ext"; then
    echo "$f"
  fi
done)

if [ -n "$inconnus" ]; then
  echo "ERREUR : fichier non publiable dans dist/, publication annulee." >&2
  echo "Ajoutez son extension a la liste si elle est legitime :" >&2
  echo "$inconnus" >&2
  exit 1
fi

# Deuxieme garde-fou : un dossier inconnu a la racine de dist/.
#
# POURQUOI CELUI-CI S'AJOUTE AUX DEUX AUTRES
# Le 29 decembre 2026, la creation de tests/ a envoye quatre fichiers .mjs
# dans dist/. Le garde-fou ci-dessus ne les a pas vus, et il avait raison
# a sa facon : .mjs est une extension parfaitement legitime pour un site
# statique. Le probleme n'etait pas le fichier, c'etait le DOSSIER - et
# aucun controle ne regardait les dossiers.
#
# Le defaut se repetera : chaque nouveau dossier a la racine du depot part
# en ligne en silence, et il suffit qu'il contienne du .json, du .js ou du
# .mjs pour passer entre les mailles. Celui-ci coupe la classe entiere.
# Ajouter un dossier au site demande donc une ligne ici, consciemment.
publiables='assets'

intrus=$(find dist -mindepth 1 -maxdepth 1 -type d -printf '%P\n' | while read -r d; do
  printf '%s\n' "$publiables" | tr '|' '\n' | grep -qxF "$d" || echo "$d"
done)

if [ -n "$intrus" ]; then
  echo "ERREUR : dossier inconnu dans dist/, publication annulee." >&2
  echo "Soit il ne doit pas partir en ligne - ajoutez un rm -rf plus haut -," >&2
  echo "soit il est legitime : ajoutez-le a la liste 'publiables'." >&2
  printf '  %s\n' $intrus >&2
  exit 1
fi

# Troisieme garde-fou : une page indexable absente du sitemap.
#
# Il est arrive. actualites.html est restee des semaines hors du sitemap
# alors qu'elle etait en « index, follow » et liee depuis 48 pages : le
# sitemap se tient a la main, sauf le bloc du blog, et personne n'y a
# pense. Google ne refuse pas ces pages, il met simplement beaucoup plus
# longtemps a les trouver.
#
# Le controle porte sur dist/, donc sur ce qui part vraiment en ligne, et
# il ignore ce qui n'a rien a y faire : les pages en noindex (mentions,
# CGV, confidentialite, merci, boutique, signature), la page 404 qui n'est
# servie que sur erreur, et le fichier de verification Google, une ligne
# de texte sans en-tete.
oubliees=$(cd dist && for f in *.html; do
  case "$f" in 404.html|google*.html) continue ;; esac
  grep -q 'name="robots" content="noindex' "$f" && continue
  if [ "$f" = "index.html" ]; then a="https://grafycom.fr/"; else a="https://grafycom.fr/$f"; fi
  grep -qF "<loc>$a</loc>" sitemap.xml || echo "$f"
done)

if [ -n "$oubliees" ]; then
  echo "ERREUR : page indexable absente de sitemap.xml, publication annulee." >&2
  echo "Ajoutez-la au sitemap, ou passez-la en noindex si c'est voulu :" >&2
  echo "$oubliees" >&2
  exit 1
fi

echo "dist/ construit : $(find dist -type f | wc -l | tr -d ' ') fichiers."
