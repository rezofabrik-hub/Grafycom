# À programmer — Instagram et Facebook

Généré par `reseaux/a-programmer.py`. **Ne pas modifier à la main :**
le texte de référence reste `propositions/a-valider/instagram-facebook.md`.

Tout est déjà écrit et validé. Il ne reste qu'à programmer, depuis Meta
Business Suite. Un bloc = une publication : la légende se copie d'un seul
tenant, les hashtags suivent.

> **Vérifie d'abord ce qui est déjà parti.** Le dépôt n'en garde aucune
> trace et la base de publications est vide : la liste ci-dessous suppose
> qu'aucune n'a été publiée depuis fin octobre. Raye celles que tu
> retrouves sur le compte.

## Écartées

- **n° 8** — Halloween — la date est passée, le propos ne se rattrape pas.
- **n° 4 bis** — Annonce du lancement du site — annoncé depuis longtemps.

## À relire avant de programmer

- **n° 16** — Le compte à rebours de Noël. L'accroche « vous êtes déjà en retard » reste vraie, mais la légende donne un calendrier « création du 1er au 15 novembre » : programmée aujourd'hui, elle conseille d'agir dans une fenêtre déjà fermée. À reprendre en deux phrases, ou à garder pour l'an prochain.

## Ce qu'il manque pour les quatre réalisations

Leurs planches se génèrent, mais **à moitié vides** : le titre est là,
le travail du client manque. Ce sont tes propres fichiers — dépose-les
dans `reseaux/visuels/sources/`, puis une seule commande reconstruit
tout :

```
python3 reseaux/visuels.py --tout
```

- **n° 25** — `clients/big-food.png`, `clients/big-food-2lignes.png`
- **n° 26** — `clients/krusty.png`, `clients/krusty-depliant.png`
- **n° 27** — `clients/sweet-dream.png`, `clients/sweet-dream-2lignes.png`, `clients/sweet-dream-depliant.png`
- **n° 28** — `clients/solaire-66-logo.png`, `clients/solaire-66-logo-mono-bleu.png`, `clients/solaire-66-logo-mono-blanc.png`, `clients/solaire-66-carte-recto.png`, `clients/solaire-66-carte-verso.png`, `clients/solaire-66-panneau.png`

Tant qu'ils ne sont pas là, ces quatre-là restent en fin de
calendrier. Déposés, elles peuvent remonter où tu veux : ce sont les
meilleures publications du lot.

## Trois publications sans visuel

Les n° 14, 18 et 22 portaient « hors calendrier » dans le document
source : écrites et validées, jamais mises en production. Elles n'ont
aucune planche. Elles ferment le calendrier, et n'y entrent vraiment
que le jour où leurs visuels existent.

## Le calendrier

| Date | Heure | N° | Sujet | Planches |
|---|---|---|---|---|
| mer 02/12 | 18 h 30 | 21 | Carrousel  ·  Pilier 4, saisonnalité & valeurs | reseaux/visuels/2026-11-30-vitrine-trottoir/ |
| jeu 03/12 | 19 h 00 | 1 | Carrousel  ·  Pédagogie couleur | reseaux/visuels/2026-10-26-couleurs/ |
| sam 05/12 | 10 h 30 | 2 | Carrousel  ·  Réglementation enseigne | reseaux/visuels/2026-11-10-enseigne/ |
| lun 07/12 | 12 h 30 | 3 | Dilemme A/B  ·  Interactivité | reseaux/visuels/2026-10-29-dilemme/ |
| mar 08/12 | 8 h 00 | 4 | REEL 24 s  ·  Matières & impression | reseaux/visuels/2026-11-06-reel-cmjn/ |
| mer 09/12 | 18 h 30 | 5 | Carrousel  ·  Typographie | reseaux/visuels/2026-11-02-typographie/ |
| jeu 10/12 | 19 h 00 | 6 | Carrousel  ·  Droits et propriété | reseaux/visuels/2026-11-03-droits/ |
| sam 12/12 | 10 h 30 | 7 | Quiz vrai/faux  ·  Interactivité | reseaux/visuels/2026-11-05-quiz/ |
| lun 14/12 | 12 h 30 | 9 | Carrousel  ·  Pilier 1, conseils & pédagogie d | reseaux/visuels/2026-11-14-logo-reduction/ |
| mar 15/12 | 8 h 00 | 10 | Carrousel  ·  Pilier 2, réglementation | reseaux/visuels/2026-10-27-enseigne-hiver/ |
| mer 16/12 | 18 h 30 | 11 | Dilemme A/B  ·  Pilier 5, interactivité | reseaux/visuels/2026-11-12-dilemme-carte/ |
| jeu 17/12 | 19 h 00 | 12 | REEL 23 s  ·  Pilier 3, supports & matières | reseaux/visuels/2026-11-13-reel-vitrophanie/ |
| sam 19/12 | 10 h 30 | 13 | Carrousel 7 planches  ·  Pilier 1, conseils &  | reseaux/visuels/2026-11-16-fichier-vectoriel/ |
| lun 21/12 | 12 h 30 | 15 | Quiz 4 choix  ·  Pilier 5, interactivité | reseaux/visuels/2026-11-19-quiz-matieres/ |
| mar 22/12 | 8 h 00 | 15 bis | Carrousel 7 planches  ·  Pilier 1, conseils &  | reseaux/visuels/2026-11-21-quatre-supports/ |
| mer 23/12 | 18 h 30 | 17 | Carrousel  ·  Pilier 1, conseils stratégiques | reseaux/visuels/2026-11-23-retroplanning/ |
| lun 28/12 | 12 h 30 | 19 | Dilemme A/B  ·  Pilier 5, interactivité | reseaux/visuels/2026-11-26-dilemme-voeux/ |
| mar 29/12 | 8 h 00 | 20 | REEL 24 s  ·  Pilier 3, matières & fabrication | reseaux/visuels/2026-11-27-reel-matieres/ |
| mer 30/12 | 18 h 30 | 24 | REEL 30 s  ·  Pilier 7, démarche studio | reseaux/visuels/2026-12-05-reel-bilan/ |
| sam 02/01 | 10 h 30 | 23 | Quiz  ·  Pilier 5, interactivité | reseaux/visuels/2026-12-03-quiz-fin-annee/ |
| lun 04/01 | 12 h 30 | 29 | Carrousel 6 planches  ·  Pilier « preuve » | reseaux/visuels/2026-12-01-avis-clients/ |
| mar 05/01 | 8 h 00 | 25 | Carrousel 7 planches  ·  Pilier « réalisations | reseaux/visuels/2026-11-07-big-food/ |
| mer 06/01 | 18 h 30 | 26 | Carrousel 8 planches  ·  Pilier « réalisations | reseaux/visuels/2026-11-18-krusty/ |
| jeu 07/01 | 19 h 00 | 27 | Carrousel 8 planches  ·  Pilier « réalisations | reseaux/visuels/2026-12-02-sweet-dream/ |
| sam 09/01 | 10 h 30 | 28 | Carrousel 8 planches  ·  Pilier « réalisations | reseaux/visuels/2026-11-25-solaire-66/ |
| lun 11/01 | 12 h 30 | 14 | Carrousel  ·  Pilier 2, réglementation | — |
| mar 12/01 | 8 h 00 | 18 | Carrousel  ·  Pilier 2, conformité | — |
| mer 13/01 | 18 h 30 | 22 | Carrousel  ·  Pilier 2, conformité | — |

---

## mercredi 2 décembre 2026 · 18 h 30 — n° 21

*Carrousel  ·  Pilier 4, saisonnalité & valeurs*

**Planches** — `reseaux/visuels/2026-11-30-vitrine-trottoir/` — 7 planches

**Accroche** — **« Votre vitrine de Noël est faite pour celui qui passe. Pas pour celui qui est dedans. »**

### Légende, à copier

*On a vu quoi poser sur une vitrine — dépoli, microperforé, lettres
découpées. Reste où le poser, et c'est une autre question.*

Décembre est le seul mois de l'année où les gens regardent les vitrines
pour le plaisir. C'est dommage de le passer à décorer de l'intérieur.

Parce que c'est l'erreur de départ, et elle est très humaine : on
installe le décor en étant dans la boutique, on recule de deux mètres, on
trouve ça joli. Le client, lui, est à huit mètres, sur le trottoir d'en
face, et il marche.

Quatre choses qui changent tout, vues d'en face.

La hauteur des yeux. Entre un mètre quarante et un mètre soixante-dix, à
peu près. C'est la seule zone réellement lue ; au-dessus et en dessous,
c'est deviné. Un message important collé en haut de la vitrine ne sera pas
lu, même en grand.

Le verre libre. On entre dans un commerce pour ce qu'on aperçoit à
l'intérieur : du monde, de la lumière, des gens qui sourient. Un décor qui
couvre toute la surface met votre boutique à l'abri des regards. En
décembre, c'est exactement le contraire de ce que vous voulez.

La nuit. À 17 h, il fait noir. Une vitrine dont l'intérieur n'est pas
éclairé devient un miroir : votre client s'y voit lui-même, et il passe.
La lumière doit venir de l'intérieur vers l'extérieur.

Le fond. Un texte collé sur le verre ne se lit pas contre le verre : il se
lit contre ce qu'il y a derrière. Et derrière, il y a des rayonnages, des
clients, des cartons. Ça bouge toute la journée. Un texte important a
besoin d'un fond uni derrière lui.

Une vitrine de fêtes réussie n'est pas la plus chargée. C'est celle qui
donne envie d'être dedans plutôt que dehors. 🎄

**Photographiez votre vitrine depuis le trottoir d'en face et
envoyez-la-moi en message** : je vous dis ce qui se lit et ce qui se perd.

### Hashtags

`#enseigne #signaletique #commercantsPerpignan #restaurateur66 #ouvertureCommerce #vitrine #carteDeRestaurant #graphistePerpignan #CommerceLocal66 #PaysCatalan`

### Texte alternatif

Carrousel de sept visuels sur la lisibilité d'une vitrine de fin d'année vue
depuis le trottoir. Une devanture éclairée est dessinée de nuit, vue depuis
le trottoir d'en face. Un dessin au trait, avec une échelle en mètres,
surligne en corail la bande de hauteur des yeux entre un mètre quarante et un
mètre soixante-dix. Deux vitrines sont comparées, l'une couverte de décor
jusqu'en haut, l'autre avec un bandeau décoré et du verre libre au centre. Un
détail montre un texte blanc illisible devant un rayonnage encombré, puis
lisible devant un panneau uni. Le dernier dessin montre la même devanture à
deux, huit et vingt-cinq mètres : les horaires disparaissent avant le nom.

### À fournir

- **Rien à fournir.** Les sept planches sont dessinées, dans
  `reseaux/visuels/2026-11-30-vitrine-trottoir/`. La vitrine de nuit, les
  deux détails de la S5 et la démonstration des trois distances sortent du
  même gabarit, donc de la même devanture : c'est ce qui rend les
  comparaisons honnêtes.
- La seule chose qui reste de l'ancienne liste : **si** un jour une vraie
  vitrine de nuit est photographiée, elle remplacera la S1 sans toucher au
  reste. Et dans ce cas seulement, l'accord du commerce redevient
  nécessaire.

---

---

## jeudi 3 décembre 2026 · 19 h 00 — n° 1

*Carrousel  ·  Pédagogie couleur*

**Planches** — `reseaux/visuels/2026-10-26-couleurs/` — 7 planches

**Accroche** — **« Votre couleur dit déjà ce que vous vendez. »**

### Légende, à copier

Votre couleur parle avant vous.

Un client qui découvre votre devanture, votre carte ou votre camionnette
s'est déjà fait une impression avant d'avoir lu votre nom. Pas parce
qu'il est superficiel : parce que le cerveau classe plus vite qu'il ne
lit.

Le vert pour le bio et la santé. Le bleu marine pour le conseil. Le rose
poudré pour le soin et l'enfance.

Ce ne sont pas des règles, ce sont des réflexes collectifs. Les suivre
vous rend crédible immédiatement. Les casser volontairement vous rend
mémorable.

Le vrai problème n'est ni l'un ni l'autre : c'est de les casser sans
l'avoir décidé. Un cabinet comptable en rose dragée, ça arrive, et ça
coûte des clients qui n'appellent pas sans savoir dire pourquoi.

Et il y a le piège technique. Une couleur impeccable sur votre écran peut
devenir illisible imprimée sur une bâche ou gravée sur un panneau. Le
contraste, ça se mesure. 🎨

**Votre secteur d'activité en commentaire** : je vous propose trois
couleurs qui vous démarqueraient de vos concurrents directs.

Enregistrez ce post si vous préparez votre identité visuelle.

### Hashtags

`#identitevisuelle #creationlogo #designgraphique #charteGraphique #directionArtistique #printdesign #psychologiedescouleurs #graphistePerpignan #PyreneesOrientales #brandingLocal`

### Texte alternatif

Carrousel de six visuels sur la psychologie des couleurs. Trois pastilles —
vert sapin, bleu marine, rose poudré — associées aux secteurs qu'elles
évoquent. Un visuel compare un prix en blanc sur jaune pâle, illisible, et
le même sur bleu marine, parfaitement lisible.

### À fournir

- Les 6 premières slides. Le contraste de la S5 doit être **réellement**
  vrai à l'œil : la démonstration perd tout si elle est truquée.
- **La S7 est une photographie de toi**, celle au nuancier, recadrée en
  4:5 et validée le 18 octobre. Pilier « la personne » : le carrousel
  ouvre sur une démonstration de couleur et se referme sur qui l'a
  faite. Si tu préfères la retirer, la planche se supprime seule — le
  carrousel retombe à 6 et tient sans elle.
- Rien d'autre. Pas d'accord client.

---

---

## samedi 5 décembre 2026 · 10 h 30 — n° 2

*Carrousel  ·  Réglementation enseigne*

**Planches** — `reseaux/visuels/2026-11-10-enseigne/` — 7 planches

**Accroche** — **« Votre enseigne a besoin d'une autorisation. Pas d'une déclaration. »**

### Légende, à copier

Une enseigne, ce n'est pas qu'un choix esthétique. C'est un dossier.

Et la confusion la plus répandue tient en un mot. On parle partout de
« déclaration préalable ». Pour une enseigne, c'est une **autorisation
préalable** — le formulaire Cerfa n° 16308*01, à déposer en mairie en
trois exemplaires.

La nuance n'est pas un détail de vocabulaire. Une déclaration, on la
dépose et on avance. Une autorisation, on l'attend.

Au-delà de trois dispositifs sur la même façade, il faut remplir le
formulaire une deuxième fois.

Ensuite, tout dépend de votre rue. Le Règlement Local de Publicité et le
PLU fixent les tailles, les matériaux, les règles d'éclairage et
l'extinction nocturne.

**Sur la métropole, ce règlement n'est plus communal.** Le conseil
communautaire de Perpignan Méditerranée Métropole a approuvé un
**Règlement Local de Publicité intercommunal le 28 mars 2022**, qui
s'applique à toutes les communes membres et se substitue aux anciens
règlements communaux. C'est lui qu'il faut consulter, pas celui de votre
commune.

À Perpignan, une bonne partie du centre ancien est en secteur patrimonial
protégé : l'avis des Architectes des Bâtiments de France s'ajoute au
dossier, et il oriente souvent le choix des matières bien avant le choix
du logo.

C'est pour ça qu'une enseigne se pense en amont, pas après le logo.

Partagez à quelqu'un qui ouvre bientôt.

### Hashtags

`#enseigne #signaletique #commercantsPerpignan #ouvertureCommerce #nouvelleEntreprise #reglementation #autorisationprealable #graphistePerpignan #identitevisuelle #PaysCatalan`

### Texte alternatif

Carrousel de sept visuels sur l'autorisation préalable d'enseigne. Il
oppose les termes « déclaration préalable », barré, et « autorisation
préalable », entouré, puis présente le formulaire Cerfa 16308 étoile 01 à
déposer en mairie en trois exemplaires, et les règles qui varient selon la
commune.

### À fournir

- Une photo de devanture avec enseigne pour la S1. Si la façade est
  identifiable, en choisir une neutre : ça évite de demander une
  autorisation pour un post qui ne parle pas d'eux.
- Une capture stylisée du haut du Cerfa (il est public, téléchargeable sur
  service-public.fr).
- ⚠️ **Avant publication :** vérifier si Perpignan dispose d'un RLP en
  vigueur et sous quel nom. J'affirme l'existence du secteur patrimonial
  protégé, pas le détail du règlement local.

---

---

## lundi 7 décembre 2026 · 12 h 30 — n° 3

*Dilemme A/B  ·  Interactivité*

**Planches** — `reseaux/visuels/2026-10-29-dilemme/` — 2 planches

**Accroche** — **« Laquelle se lit depuis le trottoir d'en face ? »**

### Légende, à copier

A ou B ? Répondez avant de lire la suite.

Les deux enseignes portent le même nom, à la même taille, dans la même
couleur. Sur un écran, à trente centimètres, la A est plus jolie. Presque
tout le monde choisit la A.

Sauf que personne ne lit une enseigne à trente centimètres.

On la lit en marchant, de biais, à vingt mètres, parfois en voiture. À
cette distance, une typographie n'est plus une typographie : c'est une
silhouette. Les déliés fins disparaissent les premiers, et il ne reste
qu'une tache.

Une enseigne ne se choisit pas sur un écran. Elle se teste à la distance
réelle de lecture, sur la vraie façade, avec la vraie lumière. Dix
minutes sur le trottoir évitent une enseigne qu'on regrette dix ans.

**Vous avez voté A ou B ?** Dites-le en commentaire — et dites-moi
surtout si votre enseigne actuelle passe le test des vingt mètres.

Partagez à un commerçant qui refait sa façade.

### Hashtags

`#typographie #identitevisuelle #designgraphique #directionArtistique #charteGraphique #graphismeFrance #enseigne #signaletique #graphistePerpignan #CommerceLocal66`

### Texte alternatif

Deux photos de la même façade côte à côte, avec le même nom en typographie
script fine à gauche et en sans-serif épaisse à droite. Une seconde image
montre les deux versions floutées comme vues de loin : le script devient
illisible, la sans-serif reste lisible.

### À fournir

- Une photo de façade neutre, idéalement une devanture de Perpignan sans
  enseigne lisible, ou un mur nu.
- Les deux versions d'enseigne, et les deux mêmes floutées.
- **Publier le sondage en story deux heures avant l'image 2**, sinon la
  réponse tue le vote.

---

---

## mardi 8 décembre 2026 · 8 h 00 — n° 4

*REEL 24 s  ·  Matières & impression*

**Planches** — `reseaux/visuels/2026-11-06-reel-cmjn/` — 5 planches

### Légende, à copier

Votre bleu à l'écran n'existe pas sur le papier.

Ce n'est ni un défaut de l'imprimeur ni une erreur de votre graphiste.
Ce sont deux mondes physiques différents.

Un écran fabrique la couleur avec de la lumière : il additionne du rouge,
du vert et du bleu. Plus il en ajoute, plus c'est lumineux. C'est le RVB.

Une imprimante fait exactement l'inverse. Elle dépose de l'encre sur un
papier blanc, et chaque couche retire de la lumière. C'est le CMJN.

Certains bleus et certains verts fluorescents existent en lumière et
n'existent pas en encre. Point.

Et le papier compte autant que l'encre. Un mat absorbe et adoucit. Un
couché brillant renvoie et sature. Le même fichier donne deux résultats
différents selon le support.

**Vous avez déjà eu une mauvaise surprise à la livraison ?** Racontez en
commentaire.

### Hashtags

`#printdesign #cmjn #impression #designgraphique #identitevisuelle #charteGraphique #graphismeFrance #bonatirer #graphistePerpignan #ArtisanDuRoussillon`

### À fournir

- **Rien à filmer.** Les cinq écrans sont dessinés et prêts.
- Une précision sur l'écran 1, parce qu'elle compte : le bleu « imprimé »
  n'est pas une conversion colorimétrique. Il n'y a ni profil ni moteur ICC
  dans `visuels.py`, et prétendre le contraire serait malhonnête. C'est une
  approximation volontairement simple — on rapproche la teinte de son gris
  et on l'assombrit — qui reproduit ce qu'on constate sur un bleu électrique
  imprimé en quadri : **il perd son éclat avant de perdre sa teinte.** La
  légende ne promet rien de plus que ce constat.

# SEMAINE 2 — du lundi 2 au dimanche 8 novembre

---

## mercredi 9 décembre 2026 · 18 h 30 — n° 5

*Carrousel  ·  Typographie*

**Planches** — `reseaux/visuels/2026-11-02-typographie/` — 6 planches

**Accroche** — **« Cette police est magnifique. Et elle va vous coûter des clients. »**

### Légende, à copier

La plus belle police du monde peut ruiner votre communication.

Pas parce qu'elle est laide — justement parce qu'elle est belle. Une
police fine et élégante séduit sur une maquette, à trente centimètres,
sur un écran rétroéclairé. Et elle s'effondre partout ailleurs.

Trois questions à se poser avant de choisir, dans cet ordre.

**À quelle distance sera-t-elle lue ?** Une carte de visite se lit à bout
de bras. Un menu, à table, parfois le soir. Une enseigne, à vingt mètres.
Ce ne sont pas les mêmes polices.

**Tient-elle en tout petit ?** Vos mentions légales, votre numéro de
téléphone, votre adresse au dos d'un flyer : si ça devient illisible à
six points, le problème n'est pas l'imprimeur.

**Avez-vous le droit de l'utiliser ?** Une police téléchargée gratuitement
n'est pas forcément libre pour un usage commercial. C'est le point que
presque personne ne vérifie, et c'est celui qui pose un vrai problème le
jour où l'entreprise grandit.

Dernière chose : une identité visuelle, c'est **deux polices**. Une pour
les titres, une pour le texte courant. Au-delà, ce n'est plus une
identité, c'est un collage.

**Combien de polices différentes y a-t-il sur vos supports actuels ?**
Comptez, et dites-le en commentaire. 😅

### Hashtags

`#typographie #identitevisuelle #charteGraphique #designgraphique #directionArtistique #printdesign #graphismeFrance #brandingLocal #graphistePerpignan #PyreneesOrientales`

### Texte alternatif

Carrousel de six visuels sur le choix des polices de caractères. Une phrase
écrite dans une police fine apparaît lisible sur une carte de visite et
illisible sur une bâche. Trois questions sont listées : la distance de
lecture, la tenue en petit corps, et les droits d'utilisation commerciale.

### À fournir

- Les 6 slides. La S2 est la plus importante : la dégradation sur bâche doit
  être réelle, pas suggérée.
- Rien d'autre.

---

---

## jeudi 10 décembre 2026 · 19 h 00 — n° 6

*Carrousel  ·  Droits et propriété*

**Planches** — `reseaux/visuels/2026-11-03-droits/` — 5 planches

**Accroche** — **« Qui possède votre logo ? »**

### Légende, à copier

Un commerçant me contacte. Il veut décliner son logo sur un véhicule et
une enseigne. Le logo a été créé il y a quatre ans par quelqu'un qui
n'exerce plus. Il a la facture, il a un fichier JPEG, et c'est tout.

Il croit que le logo lui appartient. Il l'a payé.

En droit français, **payer une création ne transfère pas les droits
d'auteur**. Un logo est une œuvre de l'esprit : son auteur en détient les
droits dès la création, et ces droits ne changent de main que par un
écrit qui le prévoit.

Une cession valable dit **quels** droits sont cédés, **pour quoi faire**,
**où** et **pendant combien de temps**. Une ligne « création de logo »
ne remplit aucune de ces quatre conditions.

Et le droit moral, lui, ne se cède jamais. Il reste à l'auteur, à vie.

Ça ne pose aucun problème pendant des années. Puis arrive le jour où
vous vendez l'entreprise, où vous déposez votre marque, ou simplement où
vous changez de prestataire — et là, ça en pose un.

**Vous avez un contrat de cession pour votre logo ?** Si vous ne savez
pas, c'est déjà une réponse. Dites-le en commentaire, on en parle.

### Hashtags

`#identitevisuelle #designgraphique #charteGraphique #logo #droitdauteur #propriete #graphismeFrance #entrepreneur #graphistePerpignan #CommerceLocal66`

### Texte alternatif

Carrousel de cinq visuels sur la propriété d'un logo. Il explique que le
paiement d'une création ne transfère pas les droits d'auteur, distingue
les droits patrimoniaux — cessibles — du droit moral, qui reste à l'auteur
à vie, et liste les trois précisions qu'une cession doit porter : les
supports, le territoire et la durée.

### À fournir

- Rien. Les 7 planches sont dessinées, la septième photographique, dans
  `reseaux/visuels/2026-11-03-droits/`.
- 🔎 **Partie vérifiée** : l'absence de transfert automatique des droits
  par le paiement, l'exigence d'un écrit, l'incessibilité du droit moral,
  et les mentions qu'une cession doit porter. L'article du 13 novembre
  développe le même sujet et cite ses sources.

---

---

## samedi 12 décembre 2026 · 10 h 30 — n° 7

*Quiz vrai/faux  ·  Interactivité*

**Planches** — `reseaux/visuels/2026-11-05-quiz/` — 5 planches

**Accroche** — **« 4 idées reçues. Combien allez-vous rater ? »**

### Légende, à copier

Quatre affirmations. Comptez vos points avant de swiper.

Ce ne sont pas des pièges : ce sont les quatre confusions que je rencontre
le plus souvent, et elles coûtent cher.

La première est la plus répandue de toutes. On « déclare » une publicité,
on « autorise » une enseigne. Un mot de différence, et une procédure
entièrement différente.

La troisième est celle qui surprend les gens méticuleux : 300 DPI est une
excellente règle pour un document qu'on tient en main, et une règle
absurde pour une bâche de six mètres qu'on regarde à trente mètres. Ce
qui compte, c'est la distance de lecture.

**Votre score en commentaire.** 4 sur 4, je suis impressionnée. 0 sur 4,
c'est exactement pour vous que j'écris ces posts.

Enregistrez pour vérifier avant votre prochaine commande.

### Hashtags

`#enseigne #signaletique #ouvertureCommerce #commercantsPerpignan #nouvelleEntreprise #printdesign #identitevisuelle #quiz #graphistePerpignan #PaysCatalan`

### Texte alternatif

Carrousel quiz de cinq visuels. Quatre affirmations sur l'impression et les
enseignes sont proposées, chacune accompagnée de deux pastilles vrai et
faux, la réponse apparaissant sur le visuel suivant.

### À fournir

- Les 5 slides.
- Rien d'autre. Les quatre réponses sont sûres : l'autorisation est
  vérifiée, les trois autres relèvent du métier et non du droit.

---

---

## lundi 14 décembre 2026 · 12 h 30 — n° 9

*Carrousel  ·  Pilier 1, conseils & pédagogie de marque*

**Planches** — `reseaux/visuels/2026-11-14-logo-reduction/` — 6 planches

**Accroche** — **« Votre logo tient-il sur un stylo ? »**

### Légende, à copier

Voilà un test que vous pouvez faire tout seul, ce midi, en trois secondes.

Prenez votre logo. Réduisez-le à la taille d'un ongle. Regardez ce qui
reste.

Si vous voyez une tache grise, ce n'est pas un défaut de votre écran : le
logo n'est pas terminé. Ce sont toujours les mêmes éléments qui tombent en
premier — les dégradés, les ombres portées, les contours trop fins, et la
ligne de texte sous le symbole.

Le deuxième test est aussi brutal. Passez-le en noir, puis en blanc sur
fond noir. S'il devient illisible, il manque une version : un tampon, une
broderie sur un polo, une gravure, un marquage à chaud ou le fax d'un
comptable n'ont qu'une seule encre.

Un logo n'est pas une image. C'est un système qui doit survivre à une
favicon de 16 pixels et à un panneau de trois mètres, sans qu'on le
redessine entre les deux.

C'est aussi pour ça qu'un fichier vectoriel compte autant que le dessin
lui-même : il se réduit et s'agrandit sans se dégrader, et il se décline
en monochrome proprement. Un JPEG ne fait ni l'un ni l'autre.

**Postez votre logo en commentaire** : je vous dis ce qu'il perd à 1 cm.

Enregistrez ce post si vous préparez votre identité visuelle.

### Hashtags

`#identitevisuelle #creationlogo #designgraphique #charteGraphique #directionArtistique #printdesign #brandingLocal #graphistePerpignan #PyreneesOrientales`

### Texte alternatif

Carrousel de six visuels sur la déclinabilité d'un logo. Un logo détaillé est
montré à côté de sa version réduite à la taille d'un ongle, devenue une tache
illisible. Un autre visuel décline le même logo en couleur, en noir plein et
en blanc sur fond noir. Un dernier le pose sur cinq supports : carte de
visite, polo brodé, flanc de camionnette, panneau de chantier, favicon.

### À fournir

- Les 6 slides. **Le logo de démonstration doit être fictif ou anonymisé** :
  pas de logo de cliente reconnaissable, même à titre d'exemple négatif.
- La S2 doit être honnête : la réduction est une **vraie** réduction du même
  fichier, pas une version redessinée pour rater le test.
- Les cinq supports de la S5 peuvent être des mockups — ils ne montrent aucun
  projet réel, la règle sur les mises en situation ne s'applique donc pas,
  mais n'y mettez pas un nom qui existe.

---

---

## mardi 15 décembre 2026 · 8 h 00 — n° 10

*Carrousel  ·  Pilier 2, réglementation*

**Planches** — `reseaux/visuels/2026-10-27-enseigne-hiver/` — 6 planches

**Accroche** — **« Depuis dimanche, votre enseigne s'allume une heure plus tôt. »**

### Légende, à copier

Le changement d'heure de dimanche a fait une chose pour votre commerce :
il a rallongé de soixante minutes par jour le moment où votre enseigne
travaille toute seule.

À partir de 17 h, et jusqu'en mars, votre devanture est votre seul support
de communication. Les gens ne lisent plus une façade, ils repèrent une
lumière.

D'où trois questions dans cet ordre, et pas un autre.

**Est-elle lisible ?** Un lettrage fin et foncé sur un fond sombre
disparaît la nuit. Ce qui tient, c'est le contraste, pas le détail.

**Est-elle éclairée ?** Et si vous décidez de l'éclairer, attention : du
point de vue de l'administration, éclairer une enseigne, c'est la
modifier. Une nouvelle autorisation serait alors nécessaire. Posez la
question à votre mairie avant de commander le caisson, pas après.

**Est-elle autorisée ?** Une enseigne relève d'une **autorisation
préalable** du maire — le formulaire Cerfa n° 16308*01, à déposer en
mairie. Ce n'est pas une déclaration. Et aux abords d'un monument
historique ou en site patrimonial remarquable, l'accord de l'architecte
des Bâtiments de France s'ajoute au dossier. À Perpignan, une bonne partie
du centre ancien est concernée.

Reste la nuit. Les enseignes lumineuses seraient soumises à des plages
d'extinction nocturne, et le Règlement Local de Publicité de la commune
peut rendre ces règles plus strictes que le régime national. Je préfère
vous dire que ce point se vérifie à la mairie plutôt que de vous donner un
horaire approximatif : c'est exactement le genre de détail qui transforme
un investissement de plusieurs milliers d'euros en mise en conformité.

### Hashtags

`#enseigne #signaletique #commercantsPerpignan #ouvertureCommerce #nouvelleEntreprise #carteDeRestaurant #identitevisuelle #printdesign`

### Texte alternatif

Carrousel de six visuels sur l'enseigne en hiver. Une photo de rue
commerçante à la tombée du jour, enseignes allumées, barrée d'un bandeau
violet. Un visuel affiche l'heure « 17 h » en grand. Un autre montre le
formulaire d'autorisation préalable d'enseigne, Cerfa 16308 étoile 01. Un
dernier, avec une horloge, rappelle que les enseignes lumineuses sont
soumises à des plages d'extinction nocturne fixées par la commune.

### À fournir

- **Trois vérifications obligatoires avant publication**, toutes au même
  endroit — la fiche du formulaire et les pages dédiées sur
  service-public.gouv.fr, pas un PDF de collectivité :
  1. les **horaires exacts d'extinction** des enseignes lumineuses dans le
     régime national ;
  2. le fait qu'une **modification d'enseigne** (passage en lumineux) relève
     d'une nouvelle autorisation ;
  3. le **Règlement Local de Publicité de Perpignan** : existence, date,
     et ce qu'il durcit. À demander au service urbanisme.
  Si l'une des trois n'est pas confirmée, **gardez le conditionnel tel qu'il
  est écrit** : le carrousel fonctionne ainsi.
- ~~Une photo de rue commerçante~~ et ~~une capture du Cerfa~~ : **plus
  rien à fournir**. Les sept planches sont dessinées et prêtes, dans
  `reseaux/visuels/2026-10-27-enseigne-hiver/`.

---

---

## mercredi 16 décembre 2026 · 18 h 30 — n° 11

*Dilemme A/B  ·  Pilier 5, interactivité*

**Planches** — `reseaux/visuels/2026-11-12-dilemme-carte/` — 2 planches

**Accroche** — **« Même carte, mêmes prix. Une seule fait commander le plat le plus cher. »**

### Légende, à copier

Deux cartes de restaurant. Les mêmes six plats, les mêmes prix, la même
typographie. Une seule différence : où sont les prix.

**A** les met au fil du texte, à la fin de la description.
**B** les aligne dans une colonne à droite, avec une ligne de points.

La version qui paraît la plus propre est souvent celle qui travaille
contre vous. Une colonne de prix alignés se lit **verticalement** : le
client la parcourt de haut en bas, compare six chiffres, et choisit un
chiffre — pas un plat. Le plat le moins cher a un avantage qu'il n'a pas
mérité.

Quand le prix est au bout de la description, on le découvre après avoir lu
ce qu'il y a dans l'assiette. Ce n'est pas une ruse : c'est l'ordre normal
d'une décision. On choisit, puis on regarde ce que ça coûte.

Et ça n'empêche pas d'être lisible. Un prix se repère très bien sans être
aligné : il suffit qu'il soit dans le même gris que le texte, et pas en
gras.

Il y a une exception, et elle est réelle : une carte de bar, une ardoise de
plats du jour, une carte de glaces. Quand le client commande vite et compte
de tête, la colonne devient un service. La question n'est donc pas « laquelle
est la bonne », c'est « lequel de ces deux moments vendez-vous ».

**A ou B pour votre établissement ?** Répondez en commentaire, et dites ce
que vous servez : je vous dis laquelle je choisirais.

### Hashtags

`#carteDeRestaurant #menuDesign #restaurateur66 #commercantsPerpignan #signaletique #ouvertureCommerce #graphistePerpignan #PaysCatalan`

### Texte alternatif

Deux versions de la même page de carte de restaurant, côte à côte. Dans la
version A, le prix de chaque plat est écrit au bout de sa description, au fil
du texte. Dans la version B, les prix sont alignés dans une colonne à droite
et reliés au nom du plat par une ligne de points. Les plats, les prix et la
typographie sont identiques.

### À fournir

- Les deux images. **Une carte fictive** : plats inventés, nom
  d'établissement inventé ou absent. Aucun restaurant client, même ancien,
  même avec accord — ce post dit qu'une des deux versions est moins bonne.
- La seule variable doit être la position des prix. Si la version B paraît
  plus jolie, c'est normal et c'est le sujet : ne compensez pas.
- Le sondage A/B part en story le même jour, avec la réponse deux heures
  plus tard : voir `A-stories.md`.

---

---

## jeudi 17 décembre 2026 · 19 h 00 — n° 12

*REEL 23 s  ·  Pilier 3, supports & matières*

**Planches** — `reseaux/visuels/2026-11-13-reel-vitrophanie/` — 5 planches

**Accroche** — **Écran dessiné**, pas de tournage. Une vitrine nue en élévation, avec sa
cote de 6 m² tracée dessous. Texte : **« Vous avez un panneau de 6 m². Il
est vide. »**

### Légende, à copier

*Premier des trois volets sur la vitrine : la matière. Viendront la
composition vue du trottoir, puis le moment où tout cela devient une
enseigne.*

Votre vitrine fait six mètres carrés. C'est le plus grand support que vous
possédez, et vous ne le louez à personne.

Trois familles d'adhésifs, trois usages qu'on confond souvent.

**Le dépoli** imite le verre sablé. Il masque le bas de la vitrine — les
cartons, le dos des présentoirs, le bureau — sans assombrir la boutique. La
lumière passe, les regards non.

**Le microperforé** fait l'inverse : une image pleine vue de la rue, et de
l'intérieur on voit dehors à travers des milliers de perforations d'un
millimètre. C'est ce qu'on utilise pour couvrir une grande surface vitrée
sans enfermer les gens qui travaillent derrière.

**Les lettres découpées**, sans fond, collées une à une : le nom, les
horaires, le site. C'est le plus discret, et c'est ce qui vieillit le
mieux — il n'y a pas de rectangle blanc qui jaunit autour du texte.

Un point que beaucoup ignorent : un adhésif de vitrine **se retire**. Vous
changez d'avis en mars, la vitre est intacte. Ce n'est pas un engagement
comme une enseigne, c'est un vêtement.

Une réserve, en revanche. Selon ce qu'il porte et sa surface, un habillage
de vitrine **pourrait être requalifié en enseigne** par votre commune, avec
les démarches qui vont avec. Avant de couvrir toute une devanture, la
question se pose en mairie. Pour les horaires et le nom à hauteur d'œil,
personne ne vous embêtera.

**Votre vitrine, elle dit quoi en ce moment ?** Décrivez-la en commentaire.

### Hashtags

`#graphistePerpignan #Perpignan #PyreneesOrientales #PaysCatalan #CommerceLocal66 #ArtisanDuRoussillon #vitrophanie #signaletique`

### Texte alternatif

Reel de 23 secondes sur les adhésifs de vitrine. Une main applique un adhésif
dépoli au plioir sur une vitre. Un film microperforé est filmé en contre-jour,
image pleine vu de l'extérieur et transparent vu de l'intérieur. Des lettres
adhésives découpées sont posées une à une. Le dernier plan montre la vitrine
terminée, éclairée de l'intérieur à la nuit tombée.

### À fournir

- **Rien à filmer.** Les cinq écrans sont dessinés et prêts.
- *Si un jour l'occasion se présente* : les échantillons physiques — un
  morceau de dépoli, un de microperforé, un jeu de lettres — restent le
  meilleur contenu possible sur ce sujet, à demander au poseur partenaire.
  C'est un bonus, plus un prérequis.
- **À vérifier avant publication :** à partir de quand un habillage de
  vitrine est requalifié en enseigne par la commune. Tant que ce n'est pas
  confirmé, la légende reste au conditionnel comme elle est écrite.

# SEMAINE 4 — du lundi 16 au dimanche 22 novembre

---

## samedi 19 décembre 2026 · 10 h 30 — n° 13

*Carrousel 7 planches  ·  Pilier 1, conseils & pédagogie de marque*

**Planches** — `reseaux/visuels/2026-11-16-fichier-vectoriel/` — 7 planches

**Accroche** — **« Pourquoi je vous demande un fichier vectoriel. »**

### Légende, à copier

« Vous pouvez m'envoyer votre logo ? » — et ce qui arrive est une
capture d'écran de la page Facebook.

Ce n'est pas une maladresse, c'est que personne ne vous a expliqué la
différence. La voici, et elle vaut de l'argent.

**Une image est une grille de points.** Un JPEG, un PNG, une capture :
chacun a un nombre de points fixé une fois pour toutes. Agrandissez, et
il n'y a rien à ajouter — le logiciel étire les points existants. Les
bords deviennent des escaliers.

**Un vectoriel est une description.** Un cercle de tel rayon, un trait
de telle épaisseur, cette couleur. Il se redessine à chaque affichage,
à n'importe quelle taille. Sur une carte de visite comme sur une bâche
de six mètres.

**Et une image traîne son fond.** Un JPEG ne sait pas être
transparent : posé sur une couleur, il arrive avec son rectangle
blanc. Sur une vitrine ou un textile, ce rectangle se découpe.

**Le test prend dix secondes.** Ouvrez le fichier, zoomez à 800 %. Si
les bords s'escaliers, c'est une image. Si le trait reste franc, c'est
un vectoriel.

Si vous n'avez que des images, ce n'est pas perdu : un logo se
revectorise. Mais c'est du travail qu'on refait, et qui avait déjà été
payé une fois.

**Vous savez où est le fichier vectoriel de votre logo ?** Beaucoup
découvrent que non. Dites-le en commentaire, ça rassure les autres.

### Hashtags

`#identitevisuelle #logodesign #fichiervectoriel #designgraphique #charteGraphique #conseilgraphisme #graphistePerpignan #CommerceLocal66`

### Texte alternatif

Carrousel de sept planches sur les fichiers vectoriels. Une marque
témoin faite d'un cercle, d'une barre et d'un triangle est montrée deux
fois côte à côte : à gauche agrandie depuis une petite image, les bords
en escalier ; à droite tracée directement à la grande taille, les bords
nets. Une autre planche montre la même marque sur un carré blanc à
gauche et sans fond à droite. Une planche liste sept extensions de
fichier avec une pastille bleue pour les vectoriels et corail pour les
images. La dernière planche illustrée répète la comparaison des bords à
petite échelle.

### À fournir

- **Rien.** Les sept planches sont dessinées, la démonstration est
  calculée.

---

## lundi 21 décembre 2026 · 12 h 30 — n° 15

*Quiz 4 choix  ·  Pilier 5, interactivité*

**Planches** — `reseaux/visuels/2026-11-19-quiz-matieres/` — 5 planches

**Accroche** — **« Quatre supports en gros plan. Vous en reconnaissez combien ? »**

### Légende, à copier

Quatre matières dessinées en coupe. Ce sont les quatre que je commande
le plus souvent, et c'est à peu près la seule chose qui sépare un devis
de signalétique d'un autre.

Jouez d'abord, les réponses sont sur la dernière slide. Et surtout, ce qui
compte n'est pas le nom : c'est à quoi chacune sert.

**L'alu composite.** Deux fines tôles d'aluminium collées sur une âme
plastique. C'est le panneau extérieur par défaut : rigide, léger, il ne
gondole pas au soleil et il tient des années. Si vous avez un panneau de
chantier ou une plaque de façade, c'est probablement ça.

**Le plexiglas.** Du plastique transparent qui se découpe, se grave et se
rétroéclaire. Les lettres en relief, les plaques professionnelles, la
signalétique intérieure. Dehors, il raye et il jaunit : à réserver à
l'abri.

**L'adhésif dépoli.** Le film qui imite le verre sablé. On l'applique sur
une vitre pour masquer sans assombrir, et on le retire quand on veut.

**Le papier gaufré.** Un relief estampé dans la fibre. C'est celui qu'on
reconnaît avec les doigts avant les yeux — et c'est la carte de visite qui
ne finit pas à la poubelle.

Pourquoi s'en occuper ? Parce qu'un devis qui dit « panneau » ne dit rien.
Entre un PVC expansé et un alu composite, il y a le même écart qu'entre
deux ans et dix ans de tenue dehors.

**Votre score sur quatre, en commentaire.** Et si vous avez un support dont
vous ignorez la matière, décrivez-le : je vous dis ce que c'est.

### Hashtags

`#signaletique #enseigne #printdesign #commercantsPerpignan #ouvertureCommerce #carteDeRestaurant #ArtisanDuRoussillon #PyreneesOrientales`

### Texte alternatif

Carrousel quiz de cinq visuels. Quatre matériaux dessinés en coupe sont
d'abord présentés en grille sans légende : un panneau en aluminium composite
vu de trois quarts, où l'on voit l'âme noire entre deux peaux de métal, une
plaque de plexiglas dont la tranche polie capte la lumière, un adhésif dépoli
sur une vitre où les formes du fond sont nettes au-dessus de la ligne et
brouillées dessous, et un papier gaufré dont le relief est rendu par une
ombre et une lumière décalées. Chaque matière est ensuite présentée seule avec
quatre réponses possibles, puis le dernier visuel donne les quatre réponses et
leur usage.

### À fournir

- **Rien à photographier.** Les cinq planches sont dessinées, dans
  `reseaux/visuels/2026-11-19-quiz-matieres/`.
- *Le jour où l'occasion se présente* : quatre macros des vrais échantillons,
  à demander à l'enseigniste et à l'imprimeur partenaires, resteraient
  meilleures **sur deux des quatre** — le dépoli et surtout le gaufrage, dont
  le relief ne se voit qu'en lumière rasante. Sur l'alu composite et le
  plexi, la coupe dessinée montre plus que la photo. Le gabarit accepte les
  deux : on remplace une case sans toucher aux autres.
- Aucun accord client nécessaire : ce sont des échantillons, pas des projets.

---

---

## mardi 22 décembre 2026 · 8 h 00 — n° 15 bis

*Carrousel 7 planches  ·  Pilier 1, conseils & pédagogie de marque*

**Planches** — `reseaux/visuels/2026-11-21-quatre-supports/` — 7 planches

**Accroche** — **« Un visuel. Quatre supports. Quatre dessins. »**

### Légende, à copier

Vous avez fait faire un visuel de fin d'année. Très bien. Maintenant
il doit tenir sur une étiquette de 3 cm **et** sur une vitrine de
2 mètres.

Ce n'est pas la même image agrandie quatre fois. C'est quatre
dessins qui partagent une marque.

**L'étiquette, 3 cm.** Un seul élément survit : la marque. Le slogan,
les vœux, l'adresse du site deviennent du gris. On ne les réduit pas,
on les retire. C'est le support qui décide, pas l'envie de tout dire.

**Le sachet, à un mètre.** La distance du comptoir. La marque peut
s'accompagner d'une ligne. Pas de trois.

**La carte, à trente centimètres.** On la tient, on la lit vraiment.
C'est le seul endroit où les vœux ont leur place — et c'est pour ça
qu'ils n'ont rien à faire sur le sachet.

**La vitrine, à huit mètres.** La marque grossit, le reste disparaît.
Et le décor ne doit pas manger la moitié du verre : on regarde **à
travers** une vitrine. Un tiers de la hauteur, c'est déjà beaucoup.

Ce qui fait qu'on reconnaît les quatre ensemble, ce n'est pas qu'ils
sont identiques. C'est qu'ils portent la même marque et qu'aucun
n'est l'agrandissement de l'autre.

**Vous avez un visuel qui ne passe pas sur un de vos supports ?**
Dites-moi lequel en commentaire.

### Hashtags

`#identitevisuelle #charteGraphique #printdesign #designgraphique #declinaison #packagingdesign #graphistePerpignan #CommerceLocal66`

### Texte alternatif

Carrousel de sept planches sur la déclinaison d'un visuel de fin
d'année. Une étiquette ronde est dessinée seule sous une réglette
indiquant trois centimètres. Un sachet cadeau porte un bandeau violet à
flocons et une pastille ronde. Une carte posée à plat montre un
gaufrage rendu par une ombre décalée et la mention manuscrite « Bonne
année ». Une devanture éclairée porte l'enseigne « VOTRE NOM » et un
bandeau de flocons sur le tiers bas du vitrage. La dernière planche
illustrée aligne les quatre objets à leur échelle relative, cotés trois
centimètres, dix-huit centimètres, quinze centimètres et deux mètres.

### À fournir

- **Rien.** Les sept planches sont dessinées et finies.
- *Reste utile si l'occasion se présente* : une photo des quatre
  supports réels côte à côte, une fois imprimés. Elle remplacerait la
  planche S6 par la preuve plutôt que par le schéma. Aucun accord
  client n'est en jeu si ce sont des modèles de démonstration.

---

## mercredi 23 décembre 2026 · 18 h 30 — n° 17

*Carrousel  ·  Pilier 1, conseils stratégiques*

**Planches** — `reseaux/visuels/2026-11-23-retroplanning/` — 6 planches

**Accroche** — **« Pour Noël, c'est passé. Pour janvier, c'est maintenant. »**

### Légende, à copier

Si vous vouliez des cartes de vœux pour Noël, c'est fini. Pas « serré » :
fini. Il fallait lancer la création avant le 15 novembre, parce qu'une
livraison qui traverse la deuxième quinzaine de décembre n'est plus une
livraison, c'est un pari.

Ce n'est pas une mauvaise nouvelle, et voici pourquoi.

L'usage laisse présenter ses vœux jusqu'au 31 janvier. Presque personne ne
s'en sert. Résultat : en décembre, votre carte arrive avec trente autres,
entre un inventaire et deux livraisons en retard. En janvier, elle arrive
seule, sur un bureau qu'on vient de retrouver. La différence ne se mesure
pas en élégance, elle se mesure en temps d'attention.

Une précision, parce qu'elle change le calendrier : le 31 janvier est la
limite, pas la cible. L'usage veut un envoi dès la reprise, et au-delà du
25 janvier une carte commence à ressembler à un oubli rattrapé. **Visez la
première quinzaine** : c'est de là qu'on compte à rebours.

Et le calendrier, lui, devient confortable — à condition de le couper en
deux. La création et le bon à tirer se font maintenant, pendant que le
temps existe. L'impression attend janvier, quand les ateliers se sont
vidés et que les délais sont redevenus normaux. Vous ne faites pas
traverser Noël à votre commande.

**Avec une réserve, et elle est importante : tout le monde ferme.** Entre
Noël et le 2 janvier, les imprimeurs prennent des congés comme les
autres, et beaucoup ferment une semaine entière. Un fichier envoyé le
23 décembre ne part pas en machine le 24 : il attend la reprise. C'est
une raison de plus de boucler le bon à tirer **avant** les fêtes plutôt
que de le repousser à janvier — le fichier doit être prêt à partir le
jour où l'atelier rouvre, pas commencer à ce moment-là.

Reste l'erreur de calcul habituelle : on compte à partir d'aujourd'hui, en
se demandant si on a encore le temps. Il faut compter à l'envers, depuis
le jour où la carte doit être dans la boîte aux lettres. Et en remontant,
on trouve les étapes qu'on n'avait pas comptées. Le texte à écrire —
celui-là bloque plus de projets que l'impression. Le fichier à préparer aux
normes de l'imprimeur. Les adresses à réunir, à vérifier, à mettre en
forme. Le bon à tirer, qui est un aller-retour et parfois deux.

Ce sont elles qui occupent décembre. Ce sont aussi les seules qui ne se
sous-traitent pas.

**Vous visez janvier ? Dites-le-moi en commentaire** : je vous donne la
vraie date limite pour le décider, et ce qu'il reste à écrire avant.

### Hashtags

`#carteDeVoeux #voeux2027 #commercantsPerpignan #restaurateur66 #ouvertureCommerce #nouvelleEntreprise #printdesign #charteGraphique #graphistePerpignan #CommerceLocal66`

### Texte alternatif

Carrousel de six visuels sur les cartes de vœux de janvier. Le premier
visuel montre une table en chêne clair assombrie, avec le titre « Pour Noël,
c'est passé. Pour janvier, c'est maintenant. » Une frise se lit de droite à
gauche, de la boîte aux lettres vers aujourd'hui, avec quatre étapes :
réception en mi-janvier, impression en janvier, bon à tirer en décembre,
création maintenant. Entre l'impression et le bon à tirer, le trait est
en pointillé et porte la mention « les fêtes ». Un autre visuel liste les trois étapes qu'on oublie de
compter : le texte à écrire, le fichier à préparer, les adresses à réunir.

### À fournir

- Les 6 slides, en 1080 × 1350. Produites par
  `GABARITS["retroplanning-voeux"]`.
- **Les délais réels de vos imprimeurs partenaires pour janvier.** Le
  carrousel ne cite volontairement aucun chiffre de jours, parce que je ne
  les ai pas vérifiés. Si vous me donnez les vrais, on peut les afficher :
  un délai précis est beaucoup plus utile qu'un conseil général, et c'est
  exactement ce qu'aucune agence du département n'écrit.
- Aucune photo à fournir, aucun accord client. Le fond de la planche 01 est
  la texture `M-chene-clair.jpg`, déjà en place.

---

---

## lundi 28 décembre 2026 · 12 h 30 — n° 19

*Dilemme A/B  ·  Pilier 5, interactivité*

**Planches** — `reseaux/visuels/2026-11-26-dilemme-voeux/` — 2 planches

**Accroche** — **« Laquelle finit sur le frigo ? »**

### Légende, à copier

Deux cartes de vœux. Même papier, même logo, même budget d'impression.

La A dit « Joyeuses fêtes et bonne année ». La B dit merci d'être venu,
donne la date de réouverture et promet la table du fond.

La A est irréprochable. Elle est aussi interchangeable : changez le logo,
elle marche pour n'importe quelle entreprise de France. C'est précisément
le problème. Une carte qui pourrait venir de n'importe qui ne vient de
personne.

La B prend un risque. Elle est moins centrée, moins propre, et elle dit
quelque chose que vous seul pouvez dire. Elle a une date dedans. Elle
donne une raison de la garder.

Une carte de vœux imprimée coûte plus cher qu'un e-mail groupé. Ce qu'on
achète en payant ce prix, ce n'est pas le papier : c'est le fait qu'elle
reste posée quelque part pendant trois semaines. Un vœu générique ne
reste pas posé. Il est lu une fois, puis jeté.

Alors la question n'est pas « quel visuel ». C'est « qu'est-ce que j'ai à
dire à ces gens-là, que personne d'autre ne peut leur dire ».

Le reste, la mise en page, c'est mon travail.

**A ou B ?** Votez en commentaire, et dites-moi pourquoi : c'est le
pourquoi qui m'intéresse.

### Hashtags

`#identitevisuelle #creationlogo #designgraphique #charteGraphique #directionArtistique #graphismeFrance #printdesign #carteDeVoeux #graphistePerpignan #PaysCatalan`

### Texte alternatif

Deux cartes de vœux comparées côte à côte, même papier et même logo. La
carte A, étiquetée en bleu marine, porte un logo centré et la seule mention
« Joyeuses fêtes et bonne année ». La carte B, étiquetée en violet, place le
logo en pied et consacre le haut de la carte à un message daté et
personnel.

### À fournir

- Les 2 images. Même papier, même logo, même lumière : la comparaison ne
  vaut que si la seule variable est le texte. C'est le piège de ce format.
- Le logo neutre utilisé ne doit ressembler à aucun client. Un pictogramme
  abstrait suffit.
- **Préparez votre réponse aux commentaires.** Ce format fait parler : la
  moitié de son intérêt est dans les réponses sous 24 h.

---

---

## mardi 29 décembre 2026 · 8 h 00 — n° 20

*REEL 24 s  ·  Pilier 3, matières & fabrication*

**Planches** — `reseaux/visuels/2026-11-27-reel-matieres/` — 5 planches

**Accroche** — **Écran dessiné**, pas de tournage. Un gaufrage en plein cadre, rendu par une
ombre et une lumière décalées — comme il se voit quand la lampe est posée
presque à plat. Texte : **« Ce que vos clients sentent avant de lire. »**

### Légende, à copier

Votre client touche votre carte avant de la lire.

C'est la partie du travail qu'on ne voit pas sur un écran, et c'est
souvent celle qui décide si le support est gardé ou jeté.

Le grammage d'abord. C'est le poids du papier. Un cent vingt grammes se
plie entre les doigts. Un trois cent cinquante grammes tient droit, se
pose debout, et fait un petit bruit sec quand on le dépose. L'écart de
prix est faible. L'écart de perception, non.

Le gaufrage ensuite. C'est un relief pressé dans la fibre : pas d'encre,
pas de couleur. Il n'apparaît que lorsque la lumière arrive de côté. Sur
une photo de face, il est invisible — ce qui explique qu'on l'oublie au
moment de choisir, et qu'on le remarque toujours en main.

La dorure à chaud enfin. Ce n'est pas de l'encre jaune : c'est une
feuille métallisée pressée à chaud sur le papier. Elle réfléchit la
lumière, elle change selon l'angle, et elle coûte un passage de plus en
atelier. C'est le genre de détail qui se garde sur un buffet pendant
trois semaines.

Un seul conseil pour vos supports de fin d'année : **choisissez la matière
avant le dessin**, pas après. Un visuel soigné sur un papier triste
déçoit. Un visuel sobre sur un beau papier se garde. ✨

**Lequel des trois vous attire le plus ?** Dites-le en commentaire.

### Hashtags

`#graphistePerpignan #Perpignan #PyreneesOrientales #PaysCatalan #CommerceLocal66 #ArtisanDuRoussillon #Occitanie #IdentiteVisuelle #printdesign #charteGraphique`

### Texte alternatif

Vidéo courte sur les matières d'une carte imprimée. Un motif gaufré est
dessiné en lumière rasante, puis montré deux fois côte à côte, éclairé de
côté puis de face — de face le relief disparaît presque. Deux feuilles vues
sur la tranche montrent qu'un cent vingt grammes s'affaisse là où un trois
cent cinquante grammes reste droit. Un filet de dorure est montré deux fois,
brillant sous un angle et sombre sous un autre.

### À fournir

- **Rien à filmer.** Les cinq écrans sont dessinés et prêts.
- *C'est le reel que je referais en priorité le jour où ce sera possible*,
  et c'est le seul dont je le dise. Les échantillons — un papier léger, un
  papier épais, un gaufrage, une dorure — vos imprimeurs partenaires en ont
  des chutes et ils les donnent. Le seul point technique est **la lumière
  rasante** : une lampe posée presque à plat sur la table, pas au plafond.
  Sans ça le gaufrage ne se voit pas, et le plan ne raconte rien.
- Les écrans se remplacent **un par un** : une vraie macro de gaufrage peut
  prendre la place de l'écran 1 sans toucher aux quatre autres.

# SEMAINE 6 — du lundi 30 novembre au dimanche 6 décembre

---

## mercredi 30 décembre 2026 · 18 h 30 — n° 24

*REEL 30 s  ·  Pilier 7, démarche studio*

**Planches** — `reseaux/visuels/2026-12-05-reel-bilan/` — 6 planches

**Accroche** — **Écran dessiné**, pas de tournage. Deux pages de calendrier mural côte à
côte, décembre 2026 et janvier 2027, rigoureusement identiques sauf le nom
du mois. Texte : **« Non, pas en janvier. »**

### Légende, à copier

Chaque janvier, on me demande de refaire un logo. Et souvent, je réponds
non.

Changer d'image parce que l'année change, ce n'est pas une raison : c'est
une date. Une identité visuelle n'est pas un abonnement à renouveler, et
un logo qu'on remplace tous les trois ans n'a jamais le temps d'être
reconnu. La mémorisation est lente. C'est précisément ce qu'on achète.

Alors avant de redessiner, trois questions. Elles se posent en fin
d'année, quand on a du recul, et elles coûtent dix minutes.

**Est-il lisible partout ?** Pas sur votre écran : sur vos supports
réels. Brodé sur un polo, gravé sur un panneau, imprimé en 15 mm sur une
carte, affiché sur votre vitrine. Un logo qui ne tient que dans un cas
n'est pas fini.

**Avez-vous les fichiers d'origine ?** Les vectoriels, en .AI, .EPS ou
.PDF. Pas un JPEG, pas une capture d'écran. Sans eux, chaque nouveau
support devient une négociation technique.

**Dit-il encore ce que vous vendez aujourd'hui ?** Beaucoup d'entreprises
ont changé de métier sans changer d'enseigne. Si votre logo raconte votre
activité de 2019, l'écart se voit.

Un « non » sur trois, c'est un problème précis, et un problème précis se
répare : on ajuste, on redessine un détail, on prépare les fichiers
manquants. Trois « non », là, on repart de la feuille blanche — et ça se
décide en connaissance de cause, pas par réflexe de nouvelle année.

**Faites le bilan de l'année, pas une résolution.**

Vous en êtes où sur les trois questions ? Dites-le-moi en commentaire.

### Hashtags

`#graphistePerpignan #Perpignan #PyreneesOrientales #PaysCatalan #CommerceLocal66 #ArtisanDuRoussillon #Occitanie #IdentiteVisuelle #creationlogo #refonteLogo`

### Texte alternatif

Vidéo courte sur l'opportunité de refaire son logo en début d'année. Deux
pages de calendrier dessinées, décembre et janvier, sont posées côte à côte.
Un logo neutre est montré en deux versions presque identiques. Trois
questions manuscrites s'affichent : le logo est-il lisible partout, les
fichiers d'origine sont-ils disponibles, dit-il encore ce que l'entreprise
vend aujourd'hui. Le même logo est ensuite décliné sur une carte de visite,
un panneau et un polo brodé, où il devient une tache grossière.

### À fournir

- **Le logo décliné sur trois supports (15-21 s) doit être un logo neutre
  ou le vôtre.** Le reel est écrit avec du matériel neutre, et il ne
  nécessite donc aucun accord.
- **Si vous préférez y mettre un avant/après réel**, c'est plus fort — et
  dans ce cas : **accord client à obtenir avant publication**, écrit noir
  sur blanc, même si le contrat cède les droits. Un client qui se découvre
  sur Instagram est un client perdu.
- **Si vous y mettez un redesign non commandé d'une marque existante**, la
  légende doit porter en toutes lettres « exercice de style, projet non
  commandé ». Dans ce cas, prévenez-moi : la légende se réécrit, cette
  mention ne se glisse pas en pied.
- **Rien à filmer.** Les cinq écrans sont dessinés et prêts.

---

---

---

## samedi 2 janvier 2027 · 10 h 30 — n° 23

*Quiz  ·  Pilier 5, interactivité*

**Planches** — `reseaux/visuels/2026-12-03-quiz-fin-annee/` — 6 planches

**Accroche** — **« 4 idées reçues sur vos impressions de fin d'année. Vous en avez combien de justes ? »**

### Légende, à copier

Quatre affirmations. Trois sont fausses, une est à moitié vraie. Jouez
avant de swiper.

**1. Le doré d'une dorure, c'est de l'encre jaune bien saturée.** Faux.
Une dorure à chaud est une feuille métallisée pressée sur le papier. Elle
réfléchit la lumière ; aucune encre ne fait ça. C'est un passage de plus
en atelier, et c'est ce qu'on paie.

**2. Sur un emballage, la signalétique de tri se place à la fin.** Faux.
Elle a besoin d'un emplacement, d'une taille minimale pour rester
lisible, et d'une zone propre autour. Décidée en dernier, elle finit
collée en travers d'un visuel soigné — ou elle oblige à refaire le
fichier.

**3. Les fonds perdus de 3 mm, on peut s'en passer.** Faux. Ces trois
millimètres débordent volontairement du format fini et partent à la
coupe. Sans eux, un liseré blanc apparaît sur un bord, parce qu'une
massicoteuse ne coupe pas au dixième de millimètre près. C'est le motif de
refus de fichier le plus courant chez les imprimeurs.

**4. Mi-novembre, c'est trop tard pour une carte de vœux imprimée.** Faux
pour l'impression, vrai pour la décision. Il reste du temps pour produire.
Il n'en reste plus pour hésiter — et les ateliers se remplissent à partir
de maintenant.

**Votre score en commentaire.** Et si une des quatre vous a surpris, dites
laquelle : c'est celle-là qui mérite un post entier.

### Hashtags

`#printdesign #designgraphique #identitevisuelle #charteGraphique #directionArtistique #graphismeFrance #brandingLocal #quizdesign #commercantsPerpignan #ouvertureCommerce`

### Texte alternatif

Carrousel de six visuels en forme de quiz. Un visuel violet présente la
question, un deuxième liste quatre affirmations numérotées sur les
impressions de fin d'année, puis quatre visuels donnent les réponses, avec
un grand « Faux » en corail pour les trois premières et un « Vrai mais » en
violet pour la dernière.

### À fournir

- Les 6 slides. C'est le format le plus rapide à produire du cycle, et le
  gabarit `quiz-idees-recues` existe déjà dans `reseaux/visuels.py` : il n'y
  a que les six textes à changer.
- **L'affirmation 2 dépend de la vérification de la publication n° 2.** Si
  la règle de signalétique de tri se révèle différente, la réponse reste
  juste — la place se réserve en amont dans tous les cas — mais relisez-la à
  ce moment-là.
- **Soyez disponible dans l'heure qui suit.** Un quiz posté à 19 h se joue
  entre 19 h et 21 h ; une réponse le lendemain arrive après la fête.

---

---

## lundi 4 janvier 2027 · 12 h 30 — n° 29

*Carrousel 6 planches  ·  Pilier « preuve »*

**Planches** — `reseaux/visuels/2026-12-01-avis-clients/` — 6 planches

**Accroche** — **« Ils parlent d'écoute avant de parler du dessin. Et ça m'a touchée plus que je ne l'aurais cru. »**

### Légende, à copier

On m'appelle rarement en sachant ce qu'on veut. On m'appelle en
sachant ce qui gêne.

« Mon logo fait vieux, mais je ne saurais pas dire pourquoi. »
« J'ai fait faire des cartes, et je ne les donne pas. » « Je
voudrais quelque chose de moderne, mais pas froid. »

Aucune de ces phrases ne décrit un dessin. Elles décrivent une gêne,
et c'est un très bon point de départ — à condition de ne pas se
précipiter sur le crayon.

En relisant les cinq témoignages laissés sur ma page réalisations,
j'ai regardé par quoi chacun commence. Je ne m'attendais pas à ça.

Laurent, de Solaire 66 : « j'avais beaucoup d'idées en tête, mais je
ne savais pas comment les concrétiser. Un immense merci à Sandra qui
a su m'écouter. » Social Miroir : « son écoute, sa créativité. »
Sarah Otman : « l'accueil, l'écoute et le professionnalisme. »
Ludivine Le Blay : « le service client au cœur des prestations. »

**Quatre sur cinq ouvrent sur l'écoute. Aucun n'ouvre sur le
dessin.** Les mots « magnifiques » et « créativité » sont bien là,
mais ils arrivent après.

Pour un métier qui se vend sur des images, c'est déroutant la
première fois qu'on le lit. Puis c'est logique : on retient l'étape
qui était difficile, et la difficulté n'était pas de dessiner. Elle
était de mettre des mots sur une intention.

Alors oui, un logo, ça se dessine à deux. Vous arrivez avec des
idées en vrac, et c'est très bien : c'est là que mon travail
commence. Écouter, trier, poser les questions qui manquent. Le
dessin vient après, et il vient beaucoup plus facilement.

Merci à vous cinq. Les témoignages sont sur
grafycom.fr/realisations, signés.

### Hashtags

`#identitevisuelle #designgraphique #brandingLocal #graphismeFrance #directionArtistique #charteGraphique #avisclients #satisfactionclient #commercantsPerpignan #entreprises66`

### Texte alternatif

Carrousel de six visuels. Le premier annonce « cinq avis, et un mot
qui revient dans quatre ». Les trois suivants citent les témoignages
reçus, signés du prénom et du nom de l'entreprise. Le cinquième
aligne les quatre débuts de phrase qui parlent d'écoute. Le dernier
résume la méthode qui en découle.

### À fournir

- **Rien à dessiner** : les six planches existent.
- ✅ **Les accords sont acquis**, validés par Laurent le 24 octobre.
  Les cinq avis peuvent partir sur Instagram et Facebook, et la
  planche 04 avec eux. La question se posait parce que l'accord des
  trois autrices de la structure précédente portait sur le site, et
  qu'une planche de carrousel est un autre usage — elle est tranchée.
- **Rien n'est reformulé pour autant.** Les cinq textes restent
  recopiés mot pour mot. Un accord porte sur ce qu'on a écrit, pas sur
  une version arrangée.

---

---

## mardi 5 janvier 2027 · 8 h 00 — n° 25

*Carrousel 7 planches  ·  Pilier « réalisations »  ·  **BIG FOOD***

**Planches** — `reseaux/visuels/2026-11-07-big-food/` — 7 planches

> ⚠ **Planches incomplètes.** Déposer `clients/big-food.png`, `clients/big-food-2lignes.png` dans `reseaux/visuels/sources/`, puis relancer `python3 reseaux/visuels.py --tout`.

**Accroche** — **« Pourquoi les deux O sont des burgers. »**

### Légende, à copier

Sur ce logo, les deux O de FOOD ne sont pas des lettres. Ce sont deux
burgers.

Ça peut passer pour une coquetterie. C'en est une si le symbole est
posé **à côté** du nom : dans ce cas il peut s'en détacher — on le
retire pour gagner de la place, il disparaît sur un tampon, il survit
mal à une réduction. On a alors deux objets qui voyagent séparément.

Devenu une lettre, il ne peut plus partir sans emporter le mot. C'est
le même principe que le O de Solaire 66, et c'est ce qui fait la
différence entre un logo et une illustration avec du texte dessous.

Le reste suit la même logique. Une seule lettre en couleur, le B : une
couleur qui touche tout ne désigne plus rien, elle devient le fond.
Deux compositions, une ligne et deux lignes, pour que le même dessin
serve une place large et une place courte — pas deux dessins.

Et la vérification, toujours la même : on réduit, et on regarde ce qui
lâche en premier.

**Logo BIG FOOD, publié avec l'accord du client.**

### Hashtags

`#creationlogo #identitevisuelle #designgraphique #logodesign #restauration #foodtruck #graphistePerpignan #PyreneesOrientales #CommerceLocal66 #ArtisanDuRoussillon`

### Texte alternatif

**S1 et S2** — Logo BIG FOOD : le mot « BIG » puis le mot « FOOD » en
capitales blanches sur fond violet, le B en orange, les deux O de FOOD
remplacés par deux burgers dessinés.

**S3** — Deux lignes de démonstration : le mot FOOD avec un symbole rond
posé à sa droite, légendé « à côté » ; puis le même mot dont les deux O
sont remplacés par ce symbole, légendé « dedans ».

**S4** — Le logo BIG FOOD, avec le B orange isolé parmi les lettres
blanches.

**S5** — Le logo en deux compositions : sur une ligne, puis sur deux.

**S6** — Le même logo à trois tailles décroissantes posées sur une même
ligne, légendées « en grand », « sur une carte », « en favicon ».

**S7** — Fond encre, filet multicolore, texte « Un logo se dessine pour
être lu. »

### À fournir

- **Rien.** Le vectoriel est arrivé le 23 octobre avec les **deux**
  compositions sur le même plan de travail. Le plafond de 356 px de la
  capture est levé : la planche 5 pose la deux lignes à 470 px.
- Une réserve, pas un manque : le vectoriel ne porte que le logo, sur
  fond transparent. Le **violet** de la planche 2 n'y est plus — il est
  conservé dans `reseaux/couleurs-clients.json` et reste **à confirmer
  auprès du client**. L'orange et le blanc, eux, se relèvent toujours
  dans le fichier.

---

## mercredi 6 janvier 2027 · 18 h 30 — n° 26

*Carrousel 8 planches  ·  Pilier « réalisations »  ·  **KRUSTY***

**Planches** — `reseaux/visuels/2026-11-18-krusty/` — 8 planches

> ⚠ **Planches incomplètes.** Déposer `clients/krusty.png`, `clients/krusty-depliant.png` dans `reseaux/visuels/sources/`, puis relancer `python3 reseaux/visuels.py --tout`.

**Accroche** — **« Pourquoi les lettres sont creuses. »**

### Légende, à copier

Regardez n'importe quelle enseigne de restauration rapide : le logo
doit tenir sur une devanture, sur un menu couvert de photos, sur un
gobelet, sur un écran de borne. Jamais deux fois le même fond.

C'est pour ça que les lettres de KRUSTY sont **creuses** : blanches,
cernées de violet.

Un aplat blanc plein disparaît dès que le fond s'éclaircit — une
photo de pain, une assiette, un mur blanc. Un aplat violet plein
disparaît dès que le fond fonce. Le cerné, lui, porte les deux : le
blanc tient sur le foncé, le violet tient sur le clair, et il y en a
toujours un des deux qui travaille.

Ça se voit sur le dépliant du menu : trois volets, une trame
violette, des dizaines de vignettes et de prix. Sur un fond pareil,
un logo plein se noie. Le cerné est ce qui le tient au-dessus.

**Le burger ne remplace aucune lettre.** C'est la solution facile, et
elle coûte cher : un mot amputé se lit moins vite. Ici il se pose sur
le Y, en débordant du bloc. Le nom reste entier, et le burger se voit
en second — ce qui est le bon ordre.

**La ligne du bas n'est pas droite.** « Tellement TASTY !! » court en
arc. Un arc posé sous un bloc de lettres se lit comme une bouche, et
le logo entier devient un visage sans qu'on ait dessiné de visage.

Et la vérification, toujours la même : on réduit. En favicon l'arc se
ferme et le cerné se referme sur les lettres. Il reste le burger et
la masse du mot. C'est assez.

**Vous avez un logo qui ne tient que sur un seul fond ?** C'est le
défaut le plus courant, et il se corrige sans tout redessiner.

### Hashtags

`#creationlogo #identitevisuelle #designgraphique #logodesign #restaurationrapide #burger #graphistePerpignan #CommerceLocal66`

### Texte alternatif

Carrousel de huit planches sur le logo KRUSTY. Le logo montre le mot
KRUSTY en lettres blanches cernées de violet, le K en orange, un
burger posé sur le Y, et la mention « KRUSTY, Tellement TASTY !! » en
arc au-dessous. Une planche de démonstration montre trois bandes
tramées claires à gauche et foncées à droite, traversées chacune par
le même mot : en blanc plein, en violet plein, puis en blanc cerné de
violet. Une planche montre le dépliant du menu, trois volets sur fond
violet tramé couverts de vignettes de plats et de prix, le logo posé
sur le volet de couverture. Une autre planche souligne d'un arc corail
la courbe de la ligne basse. La dernière planche illustrée montre le logo à trois
tailles décroissantes alignées sur leur bas, légendées en grand, sur
une carte, en favicon.

### À fournir

- **Rien.** Les huit planches sont finies. Le logo vient du fichier
  vectoriel, les trois couleurs sont relevées dedans, le mock-up du
  dépliant est posé.
- **Deux vérifications avant publication**, à faire à l'œil sur la
  planche S4 :
  1. **La mention « Réalisation REZOFABRIK »** est imprimée en pied du
     volet de couverture. À l'échelle du mock-up elle est illisible —
     deux pixels de haut — donc elle ne contredit rien visuellement.
     Mais si un jour la pièce est montrée plus grande, il faudra
     trancher : la retirer **du fichier source**, ou l'assumer d'une
     ligne de légende qui dit la sous-traitance. Jamais l'effacer sur
     l'image : maquiller un crédit sur une pièce imprimée est autre
     chose que corriger un fichier.
  2. **Le numéro de téléphone du client** reste lisible sur le volet
     de couverture. C'est son propre tract, le numéro est public, et
     le montrer dans une réalisation est l'usage. À confirmer d'un mot
     avec lui, puisque l'accord porte sur le logo.

---

## jeudi 7 janvier 2027 · 19 h 00 — n° 27

*Carrousel 8 planches  ·  Pilier « réalisations »  ·  **SWEET DREAM***

**Planches** — `reseaux/visuels/2026-12-02-sweet-dream/` — 8 planches

> ⚠ **Planches incomplètes.** Déposer `clients/sweet-dream.png`, `clients/sweet-dream-2lignes.png`, `clients/sweet-dream-depliant.png` dans `reseaux/visuels/sources/`, puis relancer `python3 reseaux/visuels.py --tout`.

**Accroche** — **« L'ombre n'est pas floue. »**

### Légende, à copier

Regardez ce logo de près. Le relief ne vient pas d'un dégradé, ni
d'un biseau, ni d'une ombre portée floue. C'est une **copie du
dessin, décalée**, dans la seconde encre. Rien d'autre.

Ça paraît un détail. C'est en réalité ce qui décide de tout ce qu'on
pourra en faire.

**Une ombre floue demande un dégradé.** Elle passe très bien sur un
écran et en impression quadri. Elle meurt partout ailleurs : en
sérigraphie sur un tablier, en flocage sur un polo, en découpe sur
une vitrine, en broderie sur une casquette. Tous ces procédés
travaillent par aplats, et un aplat ne sait pas faire un dégradé.

**Une ombre décalée est un aplat de plus.** Elle passe partout, pour
le prix d'une seconde couleur.

**La couronne ne flotte pas non plus.** Sa base s'appuie sur les
deux E, dont la barre se prolonge pour l'accueillir. Un objet posé
sur un mot doit le toucher — sinon il a l'air collé dessus, et il
l'est.

Et sur le dépliant, le logo passe en blanc. L'ombre magenta, elle,
reste. C'est elle qu'on reconnaît : **le décalage identifie le logo
mieux que sa couleur.**

**Vous avez un logo qui ne passe qu'en quadri ?** Dites-le en
commentaire, c'est plus courant qu'on ne croit.

### Hashtags

`#creationlogo #identitevisuelle #designgraphique #logodesign #patisserie #dessert #graphistePerpignan #CommerceLocal66`

### Texte alternatif

Carrousel de huit planches sur le logo SWEET DREAM. Le logo montre les
mots SWEET DREAM en lettres roses épaisses, doublées d'une ombre
magenta décalée, surmontées d'une couronne dont la base repose sur les
deux lettres E. Une planche de démonstration montre le mot SWEET deux
fois : d'abord avec une ombre floue, puis avec l'ombre décalée du
logo. Une autre planche présente les deux compositions, sur une ligne
et sur deux lignes. Une autre montre le logo à trois tailles
décroissantes, légendées en grand, sur une carte, en favicon. La
dernière planche illustrée montre le dépliant du menu en volume : plié
en deux, sa couverture de face, et sa face intérieure ouverte à plat au
premier plan.

### À fournir

- **Rien.** Les huit planches sont finies. Le logo et ses deux
  compositions viennent du fichier vectoriel, les deux roses sont
  relevés dedans, et le mock-up du dépliant est calculé à partir des
  faces fournies.
- **Une vérification avant publication** : le dépliant porte en pied
  la mention « Réalisation REZOFABRIK » et les coordonnées du client.
  À l'échelle du mock-up les deux sont illisibles. Si la pièce est un
  jour montrée plus grande, même arbitrage que pour KRUSTY.

---

## samedi 9 janvier 2027 · 10 h 30 — n° 28

*Carrousel 8 planches  ·  Pilier « réalisations »  ·  **Solaire 66***

**Planches** — `reseaux/visuels/2026-11-25-solaire-66/` — 8 planches

> ⚠ **Planches incomplètes.** Déposer `clients/solaire-66-logo.png`, `clients/solaire-66-logo-mono-bleu.png`, `clients/solaire-66-logo-mono-blanc.png`, `clients/solaire-66-carte-recto.png`, `clients/solaire-66-carte-verso.png`, `clients/solaire-66-panneau.png` dans `reseaux/visuels/sources/`, puis relancer `python3 reseaux/visuels.py --tout`.

**Accroche** — « Ces deux couleurs ne sont pas un goût. »

### Légende, à copier

Le bleu et le jaune de ce logo ne sortent pas d'une tendance. Ils viennent
de Canet-en-Roussillon, où l'entreprise est installée : la mer et le
soleil. Une palette qui vient d'un lieu tient plus longtemps qu'une palette
qui vient d'une mode — parce que le lieu, lui, ne change pas de saison.

Regardez maintenant le `O` de SOLAIRE. Ce n'est pas un `O` avec un soleil
posé dessus : c'est le soleil qui tient le rôle du `O`. La différence paraît
minime, elle ne l'est pas. Un symbole posé à côté d'un nom peut toujours
s'en détacher — on finit par l'oublier dans un document, le remplacer par
une icône, le réduire jusqu'à ce qu'il disparaisse. Devenu une lettre, il ne
peut plus partir sans emporter le mot avec lui.

Et puis il y a la contrainte dont on parle le moins. Sur un panneau de
chantier, un logo peut tout se permettre. Sur une carte de visite, il
dispose de 85 millimètres. Dans un avatar, de quelques pixels. Brodé sur un
polo, le fil ne descend pas en dessous d'une certaine finesse.

C'est pour ça qu'une identité livrée ne contient jamais un seul fichier :
une version complète, une version simplifiée pour les petites tailles, une
version en une seule couleur pour la gravure et la broderie, et les fichiers
vectoriels qui permettent de tout agrandir sans perte.

Si votre logo n'existe qu'en une seule version, vous ne le découvrirez pas
aujourd'hui. Vous le découvrirez le jour où un imprimeur vous demandera un
fichier que vous n'avez pas.

### Hashtags

`#creationlogo` `#identitevisuelle` `#designgraphique` `#directionArtistique`
`#brandingLocal` `#logodesign` `#charteGraphique` `#printdesign`
`#graphistePerpignan` `#PyreneesOrientales`

### Texte alternatif

**S1 et S3** — Logo de Solaire 66 : une chaîne de montagnes bleues en
silhouette, un soleil dessiné en spirale jaune qui remplace la lettre O du
mot SOLAIRE, un éclair jaune traversant le relief, et le nombre 66 en jaune.

**S2** — Deux disques côte à côte, l'un bleu profond légendé « la mer »,
l'autre jaune doré légendé « le soleil ».

**S4** — Les deux faces d'une carte de visite Solaire 66 posées en
diagonale sur un fond crème : au recto le logo, au verso un QR code et les
coordonnées du gérant.

**S5** — Un panneau de chantier Solaire 66 de 120 par 80 centimètres, avec
une carte de visite de 8,5 centimètres posée à côté, à l'échelle exacte :
elle occupe à peine un quatorzième de la largeur.

**S6** — Le logo Solaire 66 en une seule couleur : en bleu sur fond crème
au-dessus, en blanc sur un bandeau brun foncé en dessous.

**S7** — Fond crème et bandeau violet, texte « Dessiné en grand. Vérifié en
petit. »

### À fournir

- **Plus rien de bloquant.** Dimensions, vectoriel et monochrome sont
  fournis ou produits.
- Les sept premières planches sont entièrement composées. **La huitième
  est une photographie de toi devant l'écran**, recadrée en 4:5 et
  validée le 18 octobre : un travail livré se raconte mieux avec la
  personne qui l'a livré. Elle se supprime seule si tu la retires.

**Les trois versions monochromes sont livrées** dans
`reseaux/visuels/sources/` : bleu `#10638b`, noir `#1d1d1b`, et blanc pour
les fonds sombres. Elles sont utilisables telles quelles par le client —
gravure, broderie, tampon.

---

---

## lundi 11 janvier 2027 · 12 h 30 — n° 14

*Carrousel  ·  Pilier 2, réglementation*

**Planches** — hors calendrier d'origine — pas de dossier de planches

> ⚠ **Aucune planche produite.** Le texte est écrit et validé, le visuel reste entièrement à faire. À programmer seulement une fois les planches dessinées.

**Accroche** — **« Votre slogan en anglais est-il légal ? »**

### Légende, à copier

La question revient à chaque création d'entreprise, et la réponse
surprend : oui, vous pouvez appeler votre boutique comme vous voulez. Mais
ce que vous **écrivez autour** suit une autre logique.

Le principe tient en une phrase. En France, l'information du consommateur
et la publicité doivent être compréhensibles en français — c'est ce qu'on
appelle couramment la loi Toubon.

La ligne de partage serait celle-ci, et je l'écris au conditionnel parce
que je préfère vous dire ce que je n'ai pas vérifié plutôt que de vous
donner une certitude fausse.

Ce qui vous **nomme** — une dénomination sociale, un nom commercial, une
marque déposée, une enseigne — relèverait de votre identité, et resterait
libre. « Sunset Coffee » ne serait pas en cause.

Ce qui **informe** — un slogan, un descriptif de service, une promotion,
une mention sur un flyer ou un menu — serait attendu en français, ou
accompagné d'une version française. « Best coffee in town, open all day »
sur un store, c'est de l'information.

La parade n'est pas juridique, elle est graphique. On ne retire rien : on
ajoute une ligne. Le nom reste en grand, et la promesse se lit en français
dessous, dans un corps plus petit. Bien fait, ça n'alourdit pas le visuel,
ça le hiérarchise — et ça parle à la moitié des clients qui ne lisent pas
l'anglais.

Pour le catalan, la question ne se pose pas dans les mêmes termes : une
carte bilingue français/catalan contient du français. C'est l'unilingue
étranger qui expose.

**Vous avez un slogan en anglais ?** Postez-le en commentaire : je vous
propose la ligne française qui va dessous sans casser votre mise en page.

### Hashtags

`#graphistePerpignan #Perpignan #PaysCatalan #CommerceLocal66 #ArtisanDuRoussillon #Occitanie #identitevisuelle #charteGraphique`

### Texte alternatif

Carrousel de six visuels sur l'obligation d'emploi du français dans la
publicité. Une devanture portant un slogan en anglais ouvre la série. Un
visuel sépare en deux colonnes ce qui nomme une entreprise — nom, marque,
enseigne — et ce qui informe le client — slogan, descriptif, promotion. Une
mise en situation montre un nom anglais en grand avec la même promesse en
français en plus petit dessous.

### À fournir

- **Trois vérifications à la source, sur Légifrance ou service-public.gouv.fr
  — sans elles, ce carrousel ne part pas :**
  1. le périmètre exact de l'obligation de français (publicité ? information
     du consommateur ? enseigne ?) ;
  2. le **régime des marques déposées et des noms commerciaux** : l'exemption
     existe-t-elle, et jusqu'où ;
  3. si une **traduction** est exigée, et sous quelle forme (même support ?
     lisibilité équivalente ?).
  Chaque point confirmé peut passer de « serait » à « est » dans la légende
  et sur les slides. **Chaque point non confirmé reste au conditionnel.**
- ~~La photo de devanture de la S1~~ : **plus rien à fournir**. Les six
  planches sont dessinées. Leur dossier n'existe plus sur le disque
  depuis la sortie du calendrier — le gabarit `francais-devanture` les
  reproduit à l'identique dès que sa clé est remise.
- Quand les trois points seront confirmés, **ajoutez-les à la liste des faits
  réglementaires vérifiés** du cahier des charges, avec leur date.

---

---

## mardi 12 janvier 2027 · 8 h 00 — n° 18

*Carrousel  ·  Pilier 2, conformité*

**Planches** — hors calendrier d'origine — pas de dossier de planches

> ⚠ **Aucune planche produite.** Le texte est écrit et validé, le visuel reste entièrement à faire. À programmer seulement une fois les planches dessinées.

**Accroche** — **« Votre bel emballage de fête a une mention à porter. »**

### Légende, à copier

Un emballage, ce n'est pas qu'un décor. C'est aussi un support
réglementé — et c'est la mauvaise surprise classique du mois de novembre.

Un emballage destiné au grand public devrait porter une signalétique de
tri : le pictogramme accompagné de la consigne, élément par élément. Le
cadre généralement cité est la loi AGEC de 2020.

Je vous donne ce point au conditionnel, et volontairement. Les règles
précises — ce qui est concerné, les allègements pour les très petites
surfaces, les exclusions — je ne les ai pas confirmées sur une fiche
officielle à jour, et je préfère vous le dire que vous servir un chiffre
faux. Les deux interlocuteurs qui répondent vraiment sont votre
éco-organisme et votre imprimeur.

Mais l'essentiel ne dépend pas du détail de la règle, et c'est ça qui vous
concerne aujourd'hui.

Cette signalétique prend de la place. Un emplacement, une taille minimale
pour rester lisible, une zone propre autour. Si elle n'est pas prévue au
moment du dessin, elle finit collée en travers d'un visuel qu'on avait
soigné — ou elle oblige à refaire le fichier.

Le bon ordre est simple. L'éco-organisme dit ce qu'il faut afficher.
L'imprimeur dit à quelle taille c'est lisible sur le support choisi. Le
dessin se construit avec les deux, pas contre eux.

Un emballage de Noël qui se refait, c'est un emballage qui arrive en
janvier.

**Vous préparez un emballage pour les fêtes ?** Dites-moi en commentaire
ce que vous vendez : je vous dis quelles questions poser, et à qui.

### Hashtags

`#printdesign #designgraphique #identitevisuelle #charteGraphique #directionArtistique #brandingLocal #packaging #commercantsPerpignan #PyreneesOrientales #ArtisanDuRoussillon`

### Texte alternatif

Carrousel de sept visuels sur la place de la signalétique de tri dans le
dessin d'un emballage. Un sachet cadeau est montré de face, puis au trait
avec un rectangle vide cerné de corail réservé au dos. Deux colonnes
opposent une méthode barrée, « on dessine puis on cherche où la mettre », à
une méthode validée, « on réserve la zone puis on dessine autour ».

### À fournir

- **La vérification réglementaire, avant toute publication.** Trois points à
  trancher : (1) la fiche de `entreprendre.service-public.gouv.fr` sur la
  signalétique de tri, qui porte sa date de mise à jour ; (2) la consigne
  écrite de l'éco-organisme concerné — Citeo ou Adelphe selon le cas ; (3)
  la règle applicable à un emballage remis en boutique par un commerçant,
  qui n'est pas forcément celle d'un produit vendu en grande surface. Si la
  vérification contredit le carrousel, la slide 3 et le troisième paragraphe
  de la légende se réécrivent — pas le reste.
- ~~Les 7 slides~~ et ~~un sachet à photographier~~ : **faits**. Le
  gabarit `emballage-tri` dessine les sept planches, sachet kraft
  compris. Il n'est plus appelé par le cycle depuis le 23 octobre —
  donc plus de dossier dans `reseaux/visuels/` — et il reproduira tout
  le jour où sa clé revient dans `GABARITS`.

---

---

## mercredi 13 janvier 2027 · 18 h 30 — n° 22

*Carrousel  ·  Pilier 2, conformité*

**Planches** — hors calendrier d'origine — pas de dossier de planches

> ⚠ **Aucune planche produite.** Le texte est écrit et validé, le visuel reste entièrement à faire. À programmer seulement une fois les planches dessinées.

**Accroche** — **« Un sticker de Noël sur votre vitrine : enseigne, publicité, ou rien du tout ? »**

### Légende, à copier

*Troisième et dernier volet. On a vu la matière, puis la composition
vue du trottoir. Il reste ce que personne ne demande avant de
commander.*

Décembre arrive, et avec lui les adhésifs de vitrine. Flocons, sapins,
« -30 % jusqu'au 24 ». Personne ne se demande si c'est encadré. C'est en
partie le cas.

La distinction de base, d'abord, parce qu'elle est mal connue et qu'elle
est au cœur du sujet. Une **enseigne** dit qui vous êtes et où vous êtes :
elle fait l'objet d'une **autorisation préalable** du maire, au titre de
l'article L.581-18 du code de l'environnement. Une **publicité** ou une
préenseigne dit ce que vous vendez et à quel prix : on la **déclare**.

Ce n'est pas une nuance de vocabulaire. Une déclaration, on la dépose et
on avance. Une autorisation, on l'attend.

Un décor de Noël purement décoratif n'est pas une enseigne. Un adhésif
« -30 % » qui couvre la moitié de votre vitrine, en revanche, relèverait
plutôt de la publicité. Je vous le donne au conditionnel : la réponse
dépend du Règlement Local de Publicité de votre commune, de la surface
concernée et de la durée, et aucun post Instagram ne peut la trancher pour
votre rue.

Ce que je peux vous dire avec certitude, c'est où aller chercher. Le RLP
et le PLU de votre commune fixent les surfaces admises, les durées, les
règles d'éclairage et les horaires d'extinction nocturne. Et à Perpignan,
une partie du centre ancien est en secteur patrimonial protégé :
l'architecte des Bâtiments de France y donne son accord, y compris sur des
choses qu'on n'attend pas, comme la saturation des couleurs.

Un point de vigilance, celui-là vérifié. Si vous touchez à l'enseigne
elle-même pour l'occasion, le formulaire est le **Cerfa n° 16308\*01**,
avec sa notice 52393#01. Pas le 14798\*01 : il est périmé, et depuis le
1er juillet 2026 un dossier déposé avec l'ancien formulaire est considéré
comme incomplet. Il remonte encore massivement dans les recherches, y
compris sur des pages de mairies.

Le réflexe utile tient en un appel. Le service urbanisme de votre mairie
répond, c'est gratuit, et ça prend dix minutes avant de commander
l'adhésif plutôt qu'après.

**Dites-moi votre commune en commentaire** : je vous dis quelle question
poser.

### Hashtags

`#enseigne #signaletique #commercantsPerpignan #restaurateur66 #ouvertureCommerce #nouvelleEntreprise #reglementation #vitrophanie #graphistePerpignan #IdentiteVisuelle`

### Texte alternatif

Carrousel de cinq visuels sur les règles d'affichage d'une vitrine de fin
d'année. Deux blocs opposent l'enseigne, encadrée en violet, qui fait
l'objet d'une autorisation, et la publicité, encadrée en bleu marine, qui
fait l'objet d'une déclaration. Un encadré corail rappelle que le formulaire
en vigueur est le Cerfa 16308\*01 et que le 14798\*01 est périmé.

### À fournir

- **Deux vérifications avant publication**, toutes deux au service urbanisme
  de Perpignan ou de la commune concernée : (1) la qualification d'un
  adhésif promotionnel temporaire de vitrine — publicité ou dispositif
  exempté, et à partir de quelle surface ; (2) les règles d'extinction
  nocturne applicables localement. Ce sont les deux seuls points du
  carrousel au conditionnel ; si la réponse est claire, on peut remplacer le
  conditionnel par du factuel, et la publication gagne beaucoup.
- ~~Une photo de vitrine avec adhésifs de fêtes~~ et ~~les 6 slides~~ :
  **faits**. Gabarit `sticker-enseigne`, six planches. Leur dossier
  n'existe plus sur le disque depuis la sortie du calendrier ; le
  gabarit les reproduit à l'identique dès que sa clé est remise.
  L'astérisque du numéro de Cerfa avait été contrôlée sur l'image :
  `16308*01` sortait entier, sur la S5 et dans le texte de la S5.

---

---

