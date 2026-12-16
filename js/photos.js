// Si une photo est déplacée pendant une mise à jour, le cadre reste lisible.
for (const photo of document.querySelectorAll("img[data-photo]")) {
  function afficherAttente() {
    photo.removeEventListener("error", afficherAttente);
    photo.src = "./image/photo-en-attente.svg";
    photo.alt = "Photographie à venir";
  }

  photo.addEventListener("error", afficherAttente);
  if (photo.complete && photo.naturalWidth === 0) afficherAttente();
}
