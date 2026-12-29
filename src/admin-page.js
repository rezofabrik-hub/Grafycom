// Page du back-office. Elle vit dans le code du Worker, pas dans dist/ :
// un fichier du site serait servi a tout le monde, garde ou pas.
export const PAGE_ADMIN = String.raw`<!doctype html>
<html lang="fr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Publications — Grafycom</title>
<link rel="icon" href="/assets/img/logo-grafycom-carre.jpg">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<style>
:root{
 --bleu:#2f7fc4;--turquoise:#3ec2b3;--violet:#a86cd0;--magenta:#e33d82;
 --corail:#f2585c;--orange:#f5883c;--jaune:#f9c33f;
 --creme:#f7f1ef;--sable:#efe4dd;--sable-fonce:#e4d5cc;
 --taupe:#a2897c;--brun:#6d5a50;--encre:#2f2723;--blanc:#fff;
 --fond:var(--creme);--texte:var(--brun);--titre:var(--encre);
 --carte:var(--blanc);--filet:var(--sable-fonce);
 --degrade:linear-gradient(120deg,#2f7fc4 0%,#35a9dd 18%,#3ec2b3 33%,
   #a86cd0 52%,#e33d82 70%,#f2585c 84%,#f5883c 94%,#f9c33f 100%);
}
@media(prefers-color-scheme:dark){:root{
 --fond:#221c19;--texte:#d6c8c0;--titre:#f3ece8;--carte:#2c2420;
 --filet:#473b34;--taupe:#b39b8e;color-scheme:dark;}}
*{box-sizing:border-box}
body{margin:0;background:var(--fond);color:var(--texte);
 font-family:'Inter',system-ui,sans-serif;font-size:15px;line-height:1.6}
.filet{height:6px;background:var(--degrade)}
header{padding:22px 16px 0;max-width:1180px;margin:0 auto}
h1{font-family:'Playfair Display',Georgia,serif;color:var(--titre);
 font-size:clamp(24px,4vw,34px);margin:0 0 4px;font-weight:700}
.oeil{font-size:11.5px;letter-spacing:2.2px;text-transform:uppercase;
 color:var(--taupe);font-weight:600}
main{max-width:1180px;margin:0 auto;padding:18px 16px 80px}
.barre{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:18px 0 6px}
button{font:inherit;cursor:pointer;border-radius:999px;border:1px solid var(--filet);
 background:var(--carte);color:var(--texte);padding:7px 15px;font-size:13.5px}
button:hover{border-color:var(--taupe)}
button.on{background:var(--encre);color:#fff;border-color:var(--encre)}
@media(prefers-color-scheme:dark){button.on{background:var(--violet);border-color:var(--violet)}}
.compte{margin-left:auto;font-size:13px;color:var(--taupe);font-variant-numeric:tabular-nums}
.jour{margin:26px 0 8px;font-family:'Playfair Display',Georgia,serif;
 color:var(--titre);font-size:18px;font-weight:700}
.ligne{background:var(--carte);border:1px solid var(--filet);border-radius:14px;
 margin-bottom:10px;overflow:hidden}
.tete{display:grid;grid-template-columns:62px 1fr auto;gap:12px;align-items:center;
 padding:13px 16px;cursor:pointer}
.tete:hover{background:rgba(162,137,124,.07)}
.h{font-variant-numeric:tabular-nums;font-size:13px;color:var(--taupe);font-weight:600}
.t{min-width:0}
.t b{display:block;color:var(--titre);font-weight:600;font-size:14.5px;
 overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.t span{font-size:12.5px;color:var(--taupe)}
.p{font-size:11px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;
 padding:4px 10px;border-radius:999px;white-space:nowrap}
.p-propose{background:var(--sable);color:var(--brun)}
.p-valide{background:#d9f2ec;color:#15655a}
.p-refuse{background:#fadcdc;color:#8d2626}
.p-publie{background:#dcebf8;color:#1d4e75}
@media(prefers-color-scheme:dark){
 .p-propose{background:#3a302a;color:#d6c8c0}.p-valide{background:#14433b;color:#8fe0d0}
 .p-refuse{background:#4a2020;color:#f3b3b3}.p-publie{background:#17384f;color:#a8d3f0}}
.corps{display:none;padding:0 16px 18px;border-top:1px solid var(--filet)}
.ligne.ouvert .corps{display:block}
label{display:block;font-size:11.5px;letter-spacing:1.1px;text-transform:uppercase;
 color:var(--taupe);font-weight:600;margin:14px 0 5px}
textarea,input[type=text]{width:100%;font:inherit;font-size:14px;color:var(--texte);
 background:var(--fond);border:1px solid var(--filet);border-radius:10px;padding:10px 12px}
textarea{resize:vertical;min-height:120px;line-height:1.6}
.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;align-items:center}
.ok{background:var(--turquoise);border-color:var(--turquoise);color:#08342d;font-weight:600}
.non{background:var(--corail);border-color:var(--corail);color:#fff;font-weight:600}
.fait{background:var(--bleu);border-color:var(--bleu);color:#fff;font-weight:600}
.etat{font-size:12.5px;color:var(--taupe);margin-left:auto}
.vide{text-align:center;padding:60px 20px;color:var(--taupe)}
.avis{border-left:4px solid var(--bleu);background:var(--carte);border-radius:0 10px 10px 0;
 padding:12px 16px;font-size:13.5px;margin:16px 0}
.photos{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}
.ph{position:relative;width:104px}
.ph img{width:104px;height:104px;object-fit:cover;border-radius:10px;
 border:1px solid var(--filet);display:block;background:var(--fond)}
.ph button.x{position:absolute;top:-7px;right:-7px;width:24px;height:24px;padding:0;
 border-radius:50%;line-height:1;font-size:14px;background:var(--corail);
 border-color:var(--corail);color:#fff}
/* L'ordre du carrousel. Deux fleches plutot qu'un glisser-deposer : au
   doigt, sur un telephone, le glisser rate une fois sur deux. Les cibles
   font 28 px de haut, ce qui reste cliquable sans ecraser la vignette. */
.ph .rang{position:absolute;left:0;right:0;bottom:26px;display:flex;
 align-items:center;justify-content:space-between;gap:2px;padding:0 3px}
.ph .rang button{width:28px;height:28px;padding:0;border-radius:8px;
 line-height:1;font-size:11px;background:rgba(255,255,255,.92);
 border-color:var(--filet);color:var(--brun)}
.ph .rang button:disabled{opacity:.3;cursor:default}
.ph .rang span{font-size:11px;font-weight:600;color:#fff;
 background:rgba(0,0,0,.55);border-radius:6px;padding:1px 6px;line-height:1.5}
/* Les phrases d'attente et les comptes rendus de depot. Ils prennent
   toute la largeur pour ne pas couper une rangee de vignettes en deux. */
.photos .attente,.photos .rapport{flex-basis:100%;font-size:13px;
 color:var(--taupe);line-height:1.5}
.photos .rapport:empty{display:none}
.photos .rapport b{color:var(--brun)}
.depot span{font-size:10.5px;margin-top:5px;opacity:.75}
.ph a{display:block;font-size:11.5px;color:var(--taupe);text-align:center;
 margin-top:3px;text-decoration:none}
.ph a:hover{text-decoration:underline}
.depot{width:104px;height:104px;border:2px dashed var(--filet);border-radius:10px;
 /* En colonne, et non en ligne. Le compteur de places restantes est un
    second element flex : en direction « row », il se mettait a cote du
    texte et les deux debordaient du cadre, le « D » de Deposer coupe a
    gauche. Vu a la capture d'ecran, pas a la relecture. */
 display:flex;flex-direction:column;align-items:center;justify-content:center;
 cursor:pointer;font-size:12px;line-height:1.3;color:var(--taupe);
 text-align:center;padding:8px;overflow:hidden}
.depot:hover{border-color:var(--taupe)}
.depot input{display:none}
.neuve{background:var(--carte);border:1px solid var(--filet);border-radius:14px;
 padding:18px 20px;margin:14px 0 4px;display:none}
.neuve.ouvert{display:block}
.rang{display:grid;grid-template-columns:150px 110px 1fr;gap:12px}
@media(max-width:620px){.rang{grid-template-columns:1fr}}
select,input[type=date]{width:100%;font:inherit;font-size:14px;color:var(--texte);
 background:var(--fond);border:1px solid var(--filet);border-radius:10px;padding:10px 12px}
.creer{background:var(--encre);color:#fff;border-color:var(--encre);font-weight:600}
@media(prefers-color-scheme:dark){.creer{background:var(--violet);border-color:var(--violet)}}
.sup{margin-left:6px;color:var(--corail);border-color:transparent;background:none;
 font-size:13px;text-decoration:underline}
/* Onglets. Deux ecrans, un seul back-office : les publications et le stock
   n'ont rien a voir, mais ils ont la meme porte et le meme garde. */
.onglets{display:flex;gap:6px;margin:0 0 18px;border-bottom:1px solid var(--filet)}
.onglets button{border:none;background:none;border-radius:0;padding:10px 16px;
 font-size:15px;color:var(--gris);border-bottom:2px solid transparent;margin-bottom:-1px}
.onglets button.actif{color:var(--texte);border-bottom-color:var(--violet);font-weight:600}
.prix{font-variant-numeric:tabular-nums;white-space:nowrap}
.qte{font-variant-numeric:tabular-nums;font-weight:600}
/* L'alerte de seuil. Elle ne crie pas : elle se voit. */
.bas{color:var(--corail)}
.pastille{display:inline-block;font-size:12px;padding:2px 9px;border-radius:999px;
 border:1px solid var(--filet);color:var(--gris)}
.pastille.vente{border-color:var(--turquoise);color:var(--turquoise)}
.pastille.alerte{border-color:var(--corail);color:var(--corail)}
.mouvement{display:flex;gap:6px;align-items:center}
.mouvement input{width:84px;text-align:center}
.grille-prod{display:grid;grid-template-columns:1fr 120px 150px 120px;gap:12px;align-items:center}
@media(max-width:720px){.grille-prod{grid-template-columns:1fr}}
</style></head><body>
<div class="filet"></div>
<header><span class="oeil">Grafycom · back-office</span><h1 id="titre">Publications à relire</h1></header>
<main>
<nav class="onglets">
  <button id="o-pub" class="actif">Publications</button>
  <button id="o-stock">Stock</button>
</nav>
<section id="vue-pub">
<div class="avis">Rien ne part sans ton clic. Pour Instagram, Facebook et la
fiche Google, le texte est à recopier dans Meta Business Suite — marque
ensuite « publié » pour garder le fil. Le blog, lui, sort tout seul à sa date
une fois validé.</div>
<div class="barre" id="barre"></div>
<div style="margin:14px 0 0"><button class="creer" id="btn-neuve">+ Nouvelle publication</button></div>
<div class="neuve" id="neuve">
  <div class="rang">
    <div><label>Date</label><input type=date id=n-jour></div>
    <div><label>Heure</label><input type=text id=n-heure placeholder="12 h 30"></div>
    <div><label>Canal</label><select id=n-canal></select></div>
  </div>
  <label>Titre</label><input type=text id=n-titre placeholder="Carrousel — les trois erreurs de logo">
  <label>Texte</label><textarea id=n-texte></textarea>
  <label>Hashtags</label><input type=text id=n-hashtags>
  <div class="actions"><button class="ok" id="n-ok">Créer</button>
    <button id="n-annuler">Annuler</button><span class="etat" id="n-etat"></span></div>
</div>
<div id="liste"><div class="vide">Chargement…</div></div>
</section>

<section id="vue-stock" hidden>
<div class="avis">Le stock de la boutique. Un produit créé reste en
<strong>brouillon</strong> : il n'est en vente que le jour où tu le dis. Les
entrées et les sorties se notent en mouvement (« +12 », « -3 »), jamais en
réécrivant la quantité — c'est ce qui laisse une trace dans le journal.</div>
<div style="margin:14px 0 0"><button class="creer" id="btn-np">+ Nouveau produit</button></div>
<div class="neuve" id="np">
  <div class="rang">
    <div><label>Nom</label><input type=text id=np-nom placeholder="Carte de vœux A6"></div>
    <div><label>Référence</label><input type=text id=np-reference placeholder="CV-A6"></div>
    <div><label>Unité</label><input type=text id=np-unite placeholder="pièce"></div>
  </div>
  <div class="rang">
    <div><label>Prix</label><input type=text id=np-prix placeholder="12,50" inputmode="decimal"></div>
    <div><label>Quantité</label><input type=text id=np-quantite placeholder="40" inputmode="numeric"></div>
    <div><label>Alerte sous</label><input type=text id=np-seuil placeholder="10" inputmode="numeric"></div>
  </div>
  <label>Description</label><textarea id=np-description></textarea>
  <div class="actions"><button class="ok" id="np-ok">Créer</button>
    <button id="np-annuler">Annuler</button><span class="etat" id="np-etat"></span></div>
</div>
<div id="stock"><div class="vide">Chargement…</div></div>
</section>
</main>
<script>
const E = (s) => String(s==null?"":s).replace(/[&<>"']/g,
  c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LIB = {propose:"à relire", valide:"validé", refuse:"refusé", publie:"publié"};
let TOUT = [], filtre = "tous";

function jourFr(d){
  const [a,m,j] = d.split("-");
  const mois = ["janvier","février","mars","avril","mai","juin","juillet",
    "août","septembre","octobre","novembre","décembre"][+m-1];
  return j.replace(/^0/,"") + " " + mois + " " + a;
}
async function charger(){
  const r = await fetch("/admin/api/publications");
  if(!r.ok){ document.getElementById("liste").innerHTML =
    '<div class="vide">Lecture impossible ('+r.status+')</div>'; return; }
  const d = await r.json();
  TOUT = d.publications; dessiner();
}
function dessiner(){
  const b = document.getElementById("barre");
  const n = (s)=>TOUT.filter(p=>p.statut===s).length;
  b.innerHTML = [["tous","Tout ("+TOUT.length+")"],["propose","À relire ("+n("propose")+")"],
    ["valide","Validé ("+n("valide")+")"],["publie","Publié ("+n("publie")+")"],
    ["refuse","Refusé ("+n("refuse")+")"]]
    .map(([k,l])=>'<button data-f="'+k+'" class="'+(filtre===k?"on":"")+'">'+l+"</button>").join("");
  b.querySelectorAll("button").forEach(x=>x.onclick=()=>{filtre=x.dataset.f;dessiner();});

  const vus = filtre==="tous" ? TOUT : TOUT.filter(p=>p.statut===filtre);
  const L = document.getElementById("liste");
  if(!vus.length){ L.innerHTML='<div class="vide">Rien ici.</div>'; return; }
  let html="", jour="";
  for(const p of vus){
    if(p.jour!==jour){ jour=p.jour; html+='<div class="jour">'+E(jourFr(jour))+"</div>"; }
    html += '<div class="ligne" data-id="'+E(p.id)+'">'
      + '<div class="tete"><div class="h">'+E(p.heure||"—")+"</div>"
      + '<div class="t"><b>'+E(p.titre)+"</b><span>"+E(p.canal)
      + (p.pilier?" · "+E(p.pilier):"")+"</span></div>"
      + '<div class="p p-'+E(p.statut)+'">'+LIB[p.statut]+"</div></div>"
      + '<div class="corps">'
      + "<label>Texte de la publication</label><textarea data-c=texte>"+E(p.texte)+"</textarea>"
      + "<label>Hashtags</label><input type=text data-c=hashtags value=\""+E(p.hashtags)+"\">"
      + "<label>Visuel</label><input type=text data-c=visuel value=\""+E(p.visuel)+"\">"
      + "<label>Note interne</label><input type=text data-c=note value=\""+E(p.note)+"\">"
      + "<label>Photos</label><div class=photos data-photos></div>"
      + '<div class="actions">'
      + "<button class=ok data-a=valide>Valider</button>"
      + "<button class=non data-a=refuse>Refuser</button>"
      + "<button class=fait data-a=publie>Marqué publié</button>"
      + "<button data-a=copier>Copier le texte</button>"
      + "<button data-a=enregistrer>Enregistrer</button>"
      + "<button class=sup data-a=supprimer>Supprimer</button>"
      + '<span class="etat"></span></div></div></div>';
  }
  L.innerHTML = html;
  L.querySelectorAll(".tete").forEach(t=>t.onclick=()=>{
    const li = t.parentElement;
    li.classList.toggle("ouvert");
    if(li.classList.contains("ouvert")) photos(li, "publication");
  });
  L.querySelectorAll(".actions button").forEach(x=>x.onclick=(e)=>agir(e.target));
}
// --- Photos -------------------------------------------------------
// Le meme code sert les publications et les produits : une publication
// porte le carrousel qui partira sur Instagram, un produit porte ses
// photos de boutique. Seule la cible change.
//
// L'ORDRE COMPTE. La premiere image d'un carrousel est celle qu'on voit
// dans le fil ; les suivantes demandent un geste. Ce n'est donc pas un
// detail d'affichage, et il se regle ici, avec deux fleches plutot
// qu'un glisser-deposer - qui ne marche pas au doigt sur telephone.
// Le troisieme argument, s'il existe, est un compte rendu a afficher une
// fois la zone reconstruite. Sans lui, le message ecrit avant le
// rechargement etait efface par le innerHTML de dessinePhotos : un
// fichier refuse disparaissait alors sans un mot. Trouve au navigateur,
// pas a la relecture.
async function photos(ligne, cible, rapport){
  const zone = ligne.querySelector("[data-photos]");
  if(!zone || zone.dataset.charge) return;
  zone.dataset.charge = "1";
  const id = ligne.dataset.id;
  zone.innerHTML = '<span class="attente">chargement…</span>';
  const r = await fetch("/admin/api/photos?cible=" + cible
    + "&id=" + encodeURIComponent(id));
  if(r.status === 503){
    zone.innerHTML = '<span class="attente">Stockage des photos pas encore '
      + "activé. Les photos arriveront ici dès que le seau existera.</span>";
    zone.dataset.charge = "";
    return;
  }
  if(!r.ok){
    zone.innerHTML = '<span class="attente">Lecture impossible (' + r.status + ")</span>";
    zone.dataset.charge = "";
    return;
  }
  const d = await r.json();
  dessinePhotos(zone, cible, id, d.photos || [], d.max || 10, rapport);
}

function poids(n){
  return n >= 1048576 ? (n/1048576).toFixed(1).replace(".", ",") + " Mo"
                      : Math.max(1, Math.round(n/1024)) + " ko";
}

function dessinePhotos(zone, cible, id, liste, max, rapport){
  const u = (c) => "/admin/api/photo?cle=" + encodeURIComponent(c);
  const reste = max - liste.length;

  zone.innerHTML = liste.map((p, i) =>
      '<div class="ph" data-cle="' + E(p.cle) + '">'
      + '<img src="' + u(p.cle) + '" alt="" loading="lazy">'
      + '<button class="x" title="Retirer">&times;</button>'
      + '<div class="rang">'
      +   '<button data-sens="-1" title="Avancer"' + (i === 0 ? " disabled" : "") + ">&#9664;</button>"
      +   "<span>" + (i + 1) + "</span>"
      +   '<button data-sens="1" title="Reculer"' + (i === liste.length - 1 ? " disabled" : "") + ">&#9654;</button>"
      + "</div>"
      + '<a href="' + u(p.cle) + '" download title="' + E(p.nom) + '">'
      + poids(p.octets) + "</a></div>").join("")
    + (reste > 0
        ? '<label class="depot">Déposer une photo'
          + '<input type=file accept="image/*" multiple>'
          + "<span>" + reste + (reste > 1 ? " places restantes" : " place restante") + "</span></label>"
        : '<span class="attente">' + max + " photos, c’est le maximum d’un carrousel.</span>")
    + '<div class="rapport"></div>';

  // Le compte rendu est pose apres la reconstruction, jamais avant.
  if(rapport) zone.querySelector(".rapport").innerHTML = rapport;

  const recharge = (message) => {
    zone.dataset.charge = "";
    photos(zone.closest(".ligne"), cible, message);
  };

  zone.querySelectorAll(".ph .x").forEach(b => b.onclick = async () => {
    const cle = b.closest(".ph").dataset.cle;
    b.disabled = true;
    const r = await fetch("/admin/api/photo?cle=" + encodeURIComponent(cle),
                          {method:"DELETE"});
    if(!r.ok){ b.disabled = false;
      recharge("Suppression impossible (" + r.status + ")."); return; }
    recharge("");
  });

  // Deplacer une image : on recalcule la liste entiere et on l'envoie,
  // plutot que d'echanger deux rangs. Le serveur ecrit le tout dans une
  // seule transaction, donc l'ordre ne peut pas rester a moitie fait.
  zone.querySelectorAll(".ph .rang button").forEach(b => b.onclick = async () => {
    const cle = b.closest(".ph").dataset.cle;
    const sens = Number(b.dataset.sens);
    const cles = liste.map(p => p.cle);
    const i = cles.indexOf(cle), j = i + sens;
    if(i < 0 || j < 0 || j >= cles.length) return;
    cles[i] = cles[j]; cles[j] = cle;
    zone.querySelectorAll(".rang button").forEach(x => x.disabled = true);
    const r = await fetch("/admin/api/photo/ordre", {method:"POST",
      headers:{"Content-Type":"application/json"}, body:JSON.stringify({cles})});
    recharge(r.ok ? "" : "Ordre non enregistré (" + r.status + ").");
  });

  const entree = zone.querySelector(".depot input");
  if(!entree) return;
  entree.onchange = async (e) => {
    const depot = zone.querySelector(".depot");
    const fichiers = [...e.target.files];
    const soucis = [];
    let passees = 0;

    for(let k = 0; k < fichiers.length; k++){
      const f = fichiers[k];
      depot.firstChild.textContent = "envoi " + (k+1) + " sur " + fichiers.length + "…";
      const r = await fetch("/admin/api/photo?cible=" + cible
          + "&id=" + encodeURIComponent(id)
          + "&nom=" + encodeURIComponent(f.name),
        {method:"PUT", body: f});
      if(r.ok){ passees++; continue; }
      // On ne s'arrete pas au premier refus : les suivants peuvent
      // passer, et l'utilisateur merite de savoir lesquels ont echoue
      // plutot que de voir disparaitre son depot en silence.
      const m = await r.json().catch(() => ({}));
      soucis.push(f.name + " — " + (m.erreur || "échec " + r.status));
    }

    recharge(soucis.length
      ? (passees ? "<b>" + passees + " déposée" + (passees > 1 ? "s" : "") + ".</b> " : "")
        + "Refusée" + (soucis.length > 1 ? "s" : "") + " : " + soucis.map(E).join(" · ")
      : "");
  };
}

async function agir(bouton){
  const ligne = bouton.closest(".ligne");
  const etat = ligne.querySelector(".etat");
  const id = ligne.dataset.id, a = bouton.dataset.a;
  const champ = (c)=>ligne.querySelector('[data-c='+c+']').value;

  if(a==="copier"){
    const t = champ("texte") + (champ("hashtags")?"\n\n"+champ("hashtags"):"");
    try{ await navigator.clipboard.writeText(t); etat.textContent="copié"; }
    catch{ ligne.querySelector("[data-c=texte]").select(); etat.textContent="sélectionné, Ctrl+C"; }
    return;
  }
  if(a==="supprimer"){
    if(!confirm("Supprimer cette publication, et ses photos ?")) return;
    etat.textContent = "…";
    const r = await fetch("/admin/api/publication", {method:"DELETE",
      headers:{"Content-Type":"application/json"}, body:JSON.stringify({id})});
    if(!r.ok){ etat.textContent = "échec ("+r.status+")"; return; }
    TOUT = TOUT.filter(p=>p.id!==id);
    dessiner();
    return;
  }
  const corps = {id, texte:champ("texte"), hashtags:champ("hashtags"),
                 visuel:champ("visuel"), note:champ("note")};
  if(a!=="enregistrer") corps.statut = a;
  etat.textContent = "…";
  const r = await fetch("/admin/api/publication",
    {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(corps)});
  if(!r.ok){ etat.textContent = "échec ("+r.status+")"; return; }
  const d = await r.json();
  const i = TOUT.findIndex(p=>p.id===id);
  if(i>=0) TOUT[i] = d.publication;
  const ouvert = ligne.classList.contains("ouvert");
  dessiner();
  if(ouvert){ const n = document.querySelector('.ligne[data-id="'+CSS.escape(id)+'"]');
              if(n){ n.classList.add("ouvert"); n.querySelector(".etat").textContent="enregistré"; } }
}
const CANAUX = ["Instagram + Facebook","Stories","Fiche Google","Blog","DM"];
document.getElementById("n-canal").innerHTML =
  CANAUX.map(c=>'<option>'+c+'</option>').join("");
document.getElementById("btn-neuve").onclick = () => {
  const f = document.getElementById("neuve");
  f.classList.toggle("ouvert");
  if(f.classList.contains("ouvert") && !document.getElementById("n-jour").value){
    document.getElementById("n-jour").value = new Date().toISOString().slice(0,10);
  }
};
document.getElementById("n-annuler").onclick = () =>
  document.getElementById("neuve").classList.remove("ouvert");
document.getElementById("n-ok").onclick = async () => {
  const v = (i) => document.getElementById("n-"+i).value.trim();
  const etat = document.getElementById("n-etat");
  if(!v("jour") || !v("titre")){ etat.textContent = "il faut au moins une date et un titre"; return; }
  etat.textContent = "…";
  const r = await fetch("/admin/api/publication", {method:"PUT",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({jour:v("jour"), heure:v("heure"), canal:v("canal"),
                          titre:v("titre"), texte:v("texte"), hashtags:v("hashtags")})});
  if(!r.ok){ const m = await r.json().catch(()=>({}));
             etat.textContent = m.erreur || ("échec "+r.status); return; }
  const d = await r.json();
  TOUT.push(d.publication);
  TOUT.sort((a,b)=> (a.jour+a.heure).localeCompare(b.jour+b.heure));
  ["titre","texte","hashtags","heure"].forEach(i=>document.getElementById("n-"+i).value="");
  etat.textContent = "créée";
  document.getElementById("neuve").classList.remove("ouvert");
  dessiner();
};
/* ---------------------------------------------------------------- stock */
const LIB_P = {brouillon:"brouillon", "en-vente":"en vente", epuise:"épuisé", retire:"retiré"};
let STOCK = [];

/* Les centimes ne redeviennent des euros qu'ici, au dernier moment et
   pour l'affichage seul. Tout le reste du chemin est en entiers. */
function euros(c){
  const n = Number(c||0);
  return (n/100).toFixed(2).replace(".", ",") + " €";
}

async function chargerStock(){
  const z = document.getElementById("stock");
  try{
    const r = await fetch("/admin/api/produits");
    if(!r.ok) throw new Error(r.status);
    STOCK = (await r.json()).produits || [];
    dessineStock();
  }catch(e){
    z.innerHTML = '<div class="vide">Le stock n\'a pas pu être chargé ('+E(e.message)+').</div>';
  }
}

function dessineStock(){
  const z = document.getElementById("stock");
  if(!STOCK.length){
    z.innerHTML = '<div class="vide">Aucun produit. Le premier se crée ci-dessus.</div>';
    return;
  }
  let html = "";
  for(const p of STOCK){
    const alerte = Number(p.seuil) > 0 && Number(p.quantite) <= Number(p.seuil);
    html += '<div class="ligne" data-id="'+E(p.id)+'">'
      + '<div class="grille-prod">'
      +   '<div><strong>'+E(p.nom)+'</strong>'
      +     (p.reference ? ' <span class="pastille">'+E(p.reference)+'</span>' : '')
      +     (p.description ? '<div class="etat">'+E(p.description).slice(0,120)+'</div>' : '')
      +   '</div>'
      +   '<div class="prix">'+E(euros(p.prix_cents))+'</div>'
      +   '<div class="qte'+(alerte?" bas":"")+'">'+E(p.quantite)+' '+E(p.unite||"")
      +     (alerte ? ' <span class="pastille alerte">sous le seuil de '+E(p.seuil)+'</span>' : '')
      +   '</div>'
      +   '<div><span class="pastille'+(p.statut==="en-vente"?" vente":"")+'">'
      +     E(LIB_P[p.statut]||p.statut)+'</span></div>'
      + '</div>'
      + '<div class="actions">'
      +   '<span class="mouvement">'
      +     '<input type="text" class="m-delta" placeholder="+12 ou -3" inputmode="numeric">'
      +     '<button data-faire="mouvement">Noter le mouvement</button>'
      +   '</span>'
      +   (p.statut!=="en-vente" ? '<button class="ok" data-faire="vente">Mettre en vente</button>' : '')
      +   (p.statut==="en-vente" ? '<button data-faire="brouillon">Retirer de la vente</button>' : '')
      +   '<button data-faire="prix">Changer le prix</button>'
      +   '<button data-faire="photos">Photos</button>'
      +   '<button class="sup" data-faire="supprimer">Supprimer</button>'
      +   '<span class="etat"></span>'
      + '</div>'
      + '<div class="photos" data-photos hidden></div>'
      + '</div>';
  }
  z.innerHTML = html;
  z.querySelectorAll("button[data-faire]").forEach(b => b.onclick = () => agirStock(b));
}

async function agirStock(bouton){
  const ligne = bouton.closest(".ligne");
  const id = ligne.dataset.id;
  const etat = ligne.querySelector(".etat");
  const faire = bouton.dataset.faire;
  const produit = STOCK.find(p => p.id === id);

  // Ouvrir les photos n'est pas une modification du produit : on sort
  // avant toute requete d'ecriture.
  if(faire === "photos"){
    const zone = ligne.querySelector("[data-photos]");
    zone.hidden = !zone.hidden;
    bouton.classList.toggle("on", !zone.hidden);
    if(!zone.hidden) photos(ligne, "produit");
    return;
  }

  let chemin = "/admin/api/produit", methode = "POST", corps = {id:id};
  if(faire === "mouvement"){
    const champ = ligne.querySelector(".m-delta");
    const v = champ.value.trim();
    if(!v){ etat.textContent = "indique un mouvement, par exemple -3"; return; }
    chemin = "/admin/api/produit/mouvement"; corps.delta = v;
  } else if(faire === "vente"){
    corps.statut = "en-vente";
  } else if(faire === "brouillon"){
    corps.statut = "brouillon";
  } else if(faire === "prix"){
    const v = prompt("Nouveau prix pour « "+produit.nom+" »", euros(produit.prix_cents).replace(" €",""));
    if(v === null) return;
    corps.prix = v;
  } else if(faire === "supprimer"){
    if(!confirm("Supprimer « "+produit.nom+" » ? Son histoire reste au journal, la fiche part.")) return;
    methode = "DELETE";
  }

  etat.textContent = "…";
  const r = await fetch(chemin, {method:methode,
    headers:{"Content-Type":"application/json"}, body: JSON.stringify(corps)});
  if(!r.ok){ const m = await r.json().catch(()=>({}));
             etat.textContent = m.erreur || ("échec "+r.status); return; }
  const d = await r.json();
  if(d.supprime){ STOCK = STOCK.filter(p => p.id !== id); }
  else { const i = STOCK.findIndex(p => p.id === id); if(i>=0) STOCK[i] = d.produit; }
  dessineStock();
}

document.getElementById("btn-np").onclick = () =>
  document.getElementById("np").classList.toggle("ouvert");
document.getElementById("np-annuler").onclick = () =>
  document.getElementById("np").classList.remove("ouvert");
document.getElementById("np-ok").onclick = async () => {
  const v = (i) => document.getElementById("np-"+i).value.trim();
  const etat = document.getElementById("np-etat");
  if(!v("nom")){ etat.textContent = "il faut au moins un nom"; return; }
  etat.textContent = "…";
  const r = await fetch("/admin/api/produit", {method:"PUT",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({nom:v("nom"), reference:v("reference"), unite:v("unite"),
                          prix:v("prix"), quantite:v("quantite"), seuil:v("seuil"),
                          description:v("description")})});
  if(!r.ok){ const m = await r.json().catch(()=>({}));
             etat.textContent = m.erreur || ("échec "+r.status); return; }
  const d = await r.json();
  STOCK.push(d.produit);
  STOCK.sort((a,b)=> String(a.nom).localeCompare(String(b.nom)));
  ["nom","reference","unite","prix","quantite","seuil","description"]
    .forEach(i=>document.getElementById("np-"+i).value="");
  etat.textContent = "créé";
  document.getElementById("np").classList.remove("ouvert");
  dessineStock();
};

/* Les onglets. Le stock ne se charge qu'a sa premiere ouverture : inutile
   d'interroger la base pour un ecran que personne ne regarde. */
let stockCharge = false;
function onglet(quoi){
  const pub = quoi === "pub";
  document.getElementById("vue-pub").hidden = !pub;
  document.getElementById("vue-stock").hidden = pub;
  document.getElementById("o-pub").classList.toggle("actif", pub);
  document.getElementById("o-stock").classList.toggle("actif", !pub);
  document.getElementById("titre").textContent = pub ? "Publications à relire" : "Stock de la boutique";
  document.title = (pub ? "Publications" : "Stock") + " — Grafycom";
  if(!pub && !stockCharge){ stockCharge = true; chargerStock(); }
  try{ location.hash = pub ? "" : "stock"; }catch(e){}
}
document.getElementById("o-pub").onclick = () => onglet("pub");
document.getElementById("o-stock").onclick = () => onglet("stock");

charger();
if(location.hash === "#stock") onglet("stock");
</script></body></html>`;
