# Parole de Vie / Kintambo

Site vitrine du **CENTRE ÉVANGÉLIQUE FRANCOPHONE PAROLE DE VIE / KINTAMBO**, une extension des églises LA BORNE (Assemblée de Dieu). Les onze pages sont écrites en HTML, avec une feuille de style et de petits scripts en JavaScript natif. Toutes les ressources sont locales.

## Ouvrir le site

1. Extrayez tout le contenu du ZIP dans un dossier.
2. Ouvrez **Accueil.html** dans votre navigateur. JavaScript doit être activé pour afficher le menu et le pied de page communs.
3. Pour travailler dans VS Code, ouvrez le dossier du projet. Avec l’extension Live Server, faites un clic droit sur **Accueil.html** puis choisissez **Open with Live Server**.

Vous pouvez aussi lancer un serveur depuis PowerShell, dans le dossier qui contient les fichiers HTML, si Python est installé.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Ouvrez ensuite [l’accueil local](http://127.0.0.1:8000/Accueil.html). Utilisez `Ctrl+C` pour arrêter le serveur. Le fichier `index.html` redirige la racine du site vers `Accueil.html`.

## Retrouver les fichiers

| Fichier ou dossier | Contenu |
| --- | --- |
| `Accueil.html` | Accueil, message de bienvenue et aperçu du programme |
| `Apropos.html` | Identité, appartenance à LA BORNE et histoire à compléter |
| `Programme.html` | Cultes, activités et horaires à confirmer |
| `Departements.html` | Accès aux cinq départements |
| `Chorale.html`, `Protocole.html`, `Evangelisation.html`, `Intercession.html`, `Communication.html` | Une présentation et trois photos par département |
| `Pasteur.html` | Présentation, portrait et galerie du pasteur |
| `Contact.html` | Adresse, téléphone, e-mail et réseaux sociaux |
| `css/style.css` | Couleurs, typographie, disposition des pages et règles pour les petits écrans |
| `js/navigation.js` | HTML de l’en-tête, page active et ouverture des menus |
| `js/pied-page.js` | HTML du pied de page |
| `js/infos.js` | Coordonnées et liens des réseaux sociaux, partagés entre Contact et le pied de page |
| `js/photos.js` | Affichage d’un visuel d’attente en cas de fichier photo manquant |
| `image/`, `image/icones/` | Logo, illustration, emplacements photo et petites icônes locales |

## Renseigner les informations de l’église

- **Coordonnées et réseaux sociaux.** Ouvrez `js/infos.js`. Dans `coordonnees`, remplissez `adresse`, `telephone` et `email`. Dans `reseaux`, collez l’URL officielle complète de chaque compte Facebook, YouTube, TikTok et Instagram, avec `https://`. Laissez une chaîne vide pour toute information encore inconnue. Le script active chaque lien renseigné et actualise le pied de page et la page Contact. Le téléphone ouvre le composeur et l’adresse e-mail ouvre la messagerie du visiteur.
- **Programme.** Confirmez avec l’église les cultes, les rencontres et leurs horaires. Modifiez les trois entrées de `Programme.html` et le résumé de `Accueil.html`. Les identifiants `culte`, `intercession` et `chorale` relient les cartes de l’accueil aux rubriques correspondantes.
- **Pasteur et histoire.** Insérez le nom et la biographie validés dans `Pasteur.html`. Le paragraphe « L’histoire de l’église » dans `Apropos.html` accueille l’historique officiel.
- **Départements.** Ouvrez le fichier de chaque département pour modifier sa description, ses légendes et ses liens.

## Remplacer le logo et les images

Le logo fourni est un emblème provisoire de livre et de croix. Remplacez `image/logo-eglise.svg` par le logo officiel au format SVG. Pour utiliser un logo JPEG ou PNG, modifiez le chemin de la balise `<img>` dans `js/navigation.js` et `js/pied-page.js`. Si vous changez aussi l’icône de l’onglet, actualisez le `<link rel="icon">` des pages.

Les JPEG de galerie fournis portent la mention **Photo à venir**. Écrasez directement le fichier voulu avec la photo définitive au format JPEG. Dans la page HTML correspondante, décrivez la photo réelle dans `alt` et ajustez le `<figcaption>`. Gardez l’attribut `data-photo` pour bénéficier du visuel de secours lorsqu’un fichier est déplacé.

| Usage | Chemins dans `image/` |
| --- | --- |
| Illustration décorant l’accueil | `accueil-bible.jpg` |
| Portrait principal | `pasteur-portrait.jpg` |
| Galerie du pasteur | `pasteur-1.jpg` à `pasteur-3.jpg` |
| Chorale | `chorale-1.jpg` à `chorale-3.jpg` |
| Protocole | `protocole-1.jpg` à `protocole-3.jpg` |
| Évangélisation | `evangelisation-1.jpg` à `evangelisation-3.jpg` |
| Intercession | `intercession-1.jpg` à `intercession-3.jpg` |
| Communication | `communication-1.jpg` à `communication-3.jpg` |

Les cadres de galerie sont au format paysage (800 × 544 pour les gabarits). Le portrait utilise le format 4:3. Si vous changez le format ou le nom d’une image, mettez à jour son chemin dans le HTML. Respectez les majuscules et les minuscules des noms de fichiers.

<details>
<summary>Origine de l’illustration d’accueil</summary>

La gravure de la Bible a été créée avec l’outil intégré ImageGen. Le paysage est imaginaire. Le visuel livré se trouve dans [image/accueil-bible.jpg](image/accueil-bible.jpg).

Consigne de génération utilisée

> Gravure éditoriale originale pour la moitié droite de la bannière d’un site d’église. Format horizontal 3:2. Au premier plan une grande Bible ouverte, vue de trois quarts, pages souples et lumineuses finement gravées, avec un seul ruban marque-page. Derrière elle un grand disque solaire ocre mat émerge des collines et éclaire une rivière sinueuse au creux d’une vallée imaginaire. Composition ample, paisible, d’une belle profondeur, centrée sur le livre et le soleil. Linogravure artisanale haut de gamme sur papier encré, hachures fines et lignes de relief, quelques grands aplats pour une silhouette forte. Palette imprimée limitée au bleu de Prusse très sombre #102e4c, au bleu ardoise, à l’ivoire et à l’or patiné. Tout le pourtour se dissout naturellement dans le fond uniforme bleu de Prusse. Illustration seule à fond perdu, sans cadre, sans personnages, sans lettres, sans texte, sans chiffres ni signature.

</details>

## Modifier les éléments communs

Chaque page contient un en-tête et un pied de page qui servent de points d’insertion. Les scripts chargés avec `defer` s’exécutent après la lecture du HTML, dans l’ordre où ils apparaissent dans la page.

1. `navigation.js` place son bloc HTML dans `.entete`, identifie le lien actif et gère les boutons du menu.
2. `pied-page.js` place son bloc HTML dans `.pied-page`.
3. `infos.js` remplit les champs `data-info` et les liens `data-reseau` à partir des valeurs officielles saisies en haut du fichier.

Le menu et le pied de page sont inclus directement par ces scripts locaux. Ils fonctionnent après un double-clic et sur un hébergement statique. Les textes de chaque page restent dans leur propre fichier HTML.

Dans le menu, le lien **Départements** ouvre la vue d’ensemble. Le bouton à chevron affiche les cinq départements. Au clavier, utilisez `Tab` ou `Maj+Tab` pour vous déplacer, `Entrée` ou `Espace` pour activer un bouton et `Échap` pour refermer le menu. La touche `↓` sur le chevron ouvre aussi le sous-menu et place le focus sur Chorale.
