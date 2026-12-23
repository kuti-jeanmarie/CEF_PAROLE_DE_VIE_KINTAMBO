// Le pied de page est inséré avant l’application des coordonnées dans infos.js.
document.querySelector(".pied-page").innerHTML = `
  <div class="cadre">
    <div class="pied-grille">
      <div class="pied-identite">
        <a class="marque" href="./Accueil.html" aria-label="Parole de Vie, accueil">
          <img src="./image/logo-pdv.svg" width="46" height="46" alt="Emblème de La Parole de Vie">
          <span><strong>Parole de Vie</strong><small>LA BORNE · KINTAMBO</small></span>
        </a>
        <p>Centre Évangélique Francophone La Parole de Vie / Kintambo</p>
      </div>
      <div>
        <h2>Nous trouver</h2>
        <address> Av Kivu N°18 <br><span data-info="adresse">Q/Salongo <br> C/Kintambo <br> Référence: Croisement OUA-COMORICO </span></address>
      </div>
      <div>
        <h2>En pratique</h2>
        <ul class="liens-pied">
          <li><a href="./Programme.html">Le programme</a></li>
          <li><a href="./Contact.html">Nous contacter</a></li>
        </ul>
      </div>
      <div>
        <h2>Réseaux sociaux</h2>
        <div class="reseaux">
          <a data-reseau="facebook" aria-label="Facebook"><img src="./image/icones/facebook.svg" alt="" width="19" height="19"></a>
          <a data-reseau="youtube" aria-label="YouTube"><img src="./image/icones/youtube.svg" alt="" width="19" height="19"></a>
          <a data-reseau="tiktok" aria-label="TikTok"><img src="./image/icones/tiktok.svg" alt="" width="19" height="19"></a>
          <a data-reseau="instagram" aria-label="Instagram"><img src="./image/icones/instagram.svg" alt="" width="19" height="19"></a>
        </div>
        <p class="note-reseaux" data-note-reseaux>Liens officiels à venir.</p>
      </div>
    </div>
    <div class="pied-bas">
      <span> Ingénier KUTI MBENGA JEAN-MARIE tél 0899611727</span>
      <a href="#haut">Haut de page <span aria-hidden="true">↑</span></a>
    </div>
  </div>`;
