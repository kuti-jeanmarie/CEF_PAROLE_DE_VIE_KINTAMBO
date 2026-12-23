// Ce fichier est chargé avec « defer » sur chaque page.
// Les liens du menu se modifient ici, une seule fois pour tout le site.
const entete = document.querySelector(".entete");
entete.innerHTML = `
  <a class="evitement" href="#contenu">Aller au contenu</a>
  <div class="cadre barre">
    <a class="marque" href="./Accueil.html" aria-label="Parole de Vie, accueil">
      <img src="./image/logo-pdv.svg" width="48" height="48" alt="Emblème de Parole de Vie">
      <span><strong>C.E.F La Parole de Vie</strong><small>LA BORNE · KINTAMBO</small></span>
    </a>
    <button class="menu-mobile" type="button" aria-expanded="false" aria-controls="menu" hidden>
      <span class="hamburger" aria-hidden="true"></span> Menu
    </button>
    <nav class="menu" id="menu" aria-label="Navigation principale">
      <ul class="menu-liste">
        <li><a href="./Accueil.html">Accueil</a></li>
        <li><a href="./Apropos.html">À propos</a></li>
        <li><a href="./Programme.html">Programme</a></li>
        <li class="groupe-menu">
          <div class="choix">
            <a href="./Departements.html">Départements</a>
            <button class="ouvrir-sous-menu" type="button" aria-label="Sous-menu Départements"
                    aria-controls="sous-menu" aria-expanded="false">
              <span class="chevron" aria-hidden="true"></span>
            </button>
          </div>
          <ul class="sous-menu" id="sous-menu" hidden>
            <li><a href="./Chorale.html">Chorale</a></li>
            <li><a href="./Protocole.html">Protocole</a></li>
            <li><a href="./Evangelisation.html">Évangélisation</a></li>
            <li><a href="./Intercession.html">Intercession</a></li>
            <li><a href="./Communication.html">Communication</a></li>
          </ul>
        </li>
        <li><a href="./Pasteur.html">Pasteur</a></li>
        <li><a class="menu-contact" href="./Contact.html"><img src="./image/icones/enveloppe.svg" alt="" width="16" height="16">Contact</a></li>
      </ul>
    </nav>
  </div>`;

const menu = document.querySelector("#menu");
const boutonMenu = document.querySelector(".menu-mobile");
const groupe = document.querySelector(".groupe-menu");
const boutonSousMenu = document.querySelector(".ouvrir-sous-menu");
const sousMenu = document.querySelector("#sous-menu");
const petitEcran = window.matchMedia("(max-width: 55rem)");

// Le nom du fichier suffit, y compris quand on ouvre la page par double-clic.
const fichier = location.pathname.split("/").pop();
const page = !fichier || fichier === "index.html" ? "Accueil.html" : fichier;
for (const lien of menu.querySelectorAll("a")) {
  if (lien.getAttribute("href") === "./" + page) {
    lien.setAttribute("aria-current", "page");
    if (sousMenu.contains(lien)) groupe.classList.add("actif");
  }
}

function afficherSousMenu(ouvert) {
  sousMenu.hidden = !ouvert;
  boutonSousMenu.setAttribute("aria-expanded", String(ouvert));
}

function afficherMenu(ouvert) {
  menu.hidden = !ouvert;
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
  if (!ouvert) afficherSousMenu(false);
}

function adapterMenu() {
  boutonMenu.hidden = !petitEcran.matches;
  afficherMenu(!petitEcran.matches);
  afficherSousMenu(false);
}

adapterMenu();
petitEcran.addEventListener("change", adapterMenu);
boutonMenu.addEventListener("click", () => afficherMenu(menu.hidden));
boutonSousMenu.addEventListener("click", () => afficherSousMenu(sousMenu.hidden));
boutonSousMenu.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    afficherSousMenu(true);
    sousMenu.querySelector("a").focus();
  }
});

entete.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!sousMenu.hidden) {
    afficherSousMenu(false);
    boutonSousMenu.focus();
  } else if (petitEcran.matches && !menu.hidden) {
    afficherMenu(false);
    boutonMenu.focus();
  }
});

function fermerSiExterieur(cible) {
  if (!groupe.contains(cible)) afficherSousMenu(false);
  if (petitEcran.matches && !entete.contains(cible)) afficherMenu(false);
}

document.addEventListener("click", (event) => fermerSiExterieur(event.target));
entete.addEventListener("focusout", (event) => {
  if (event.relatedTarget) fermerSiExterieur(event.relatedTarget);
});
