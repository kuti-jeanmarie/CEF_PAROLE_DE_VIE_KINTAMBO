// Remplacez les chaînes vides par les coordonnées officielles.
// Une valeur vide conserve le texte provisoire et laisse le lien inactif.
const coordonnees = {
  adresse: "",
  telephone: "",
  email: "",
};

const reseaux = {
  facebook: "",
  youtube: "",
  tiktok: "",
  instagram: "",
};

// Ces attributs figurent sur la page Contact et dans le pied de page.
for (const element of document.querySelectorAll("[data-info]")) {
  const cle = element.dataset.info;
  const valeur = coordonnees[cle].trim();
  if (!valeur) continue;

  element.textContent = valeur;
  if (cle === "email") element.href = "mailto:" + valeur;
  if (cle === "telephone") element.href = "tel:" + valeur.replace(/[\s().-]/g, "");
}

for (const lien of document.querySelectorAll("[data-reseau]")) {
  const adresse = reseaux[lien.dataset.reseau].trim();
  const nom = lien.getAttribute("aria-label");
  if (adresse) {
    lien.href = adresse;
  } else {
    lien.setAttribute("role", "link");
    lien.setAttribute("aria-disabled", "true");
    lien.setAttribute("aria-label", nom + ", lien à venir");
    lien.title = nom + " — lien à venir";
  }
}

const disponibles = Object.values(reseaux).filter((adresse) => adresse.trim()).length;
for (const note of document.querySelectorAll("[data-note-reseaux]")) {
  if (disponibles === Object.keys(reseaux).length) note.hidden = true;
  else if (disponibles > 0) note.textContent = "Certains liens officiels sont à venir.";
}
