# Portfolio — Léa Spagnuolo / Bleu Citron

Version complète du portfolio, à déposer à la racine du repository GitHub Pages.

## Fichiers
- `index.html` — structure et contenus
- `styles.css` — direction artistique et responsive
- `script.js` — fiches projets et interactions
- `assets/CV_Lea_Spagnuolo.pdf` — CV téléchargeable
- `assets/` — deux photos de la Hero
- `assets/media/` — vidéos et photos des projets

## Médias à placer dans `assets/media/`

Respecter exactement les noms et la casse :

| Fichier | Utilisation |
|---|---|
| Vidéo YouTube Shorts `sPxFTwQtieg` | Hero — troisième média du collage (intégrée, aucun fichier à ajouter) |
| Vidéo YouTube Shorts `OHnAiziEpOs` | Les Ardentes — vidéo portrait (intégrée, aucun fichier à ajouter) |
| `ardente-01.jpeg` | Les Ardentes — photo 1 |
| `ardentes-02.jpg` | Les Ardentes — photo 2 |
| `ardentes-03.jpg` | Les Ardentes — photo 3 |
| `ardentes-04.JPG` | Les Ardentes — photo 4 |
| `the-roof-logo.png` | The Roof — logo unique |
| `chant-eole-01.jpg` | Chant d’Éole — photo verticale |
| `dansaert-01.jpg` | Dansaert Athletics — photo |
| `premiere-action-01.jpg` | Première partie — photo 1 |
| `premiere-action-02.jpg` | Première partie — photo 2 |

La Conception utilise sa vidéo YouTube intégrée dans la fiche projet : aucun fichier supplémentaire n'est requis.

## Publication
1. Décompresser l'archive.
2. Déposer le contenu du dossier `BLEU_CITRON_FINAL_COMPLET` à la racine du repository GitHub existant, en remplaçant `index.html`, `styles.css`, `script.js` et `README.md`.
3. Conserver les dossiers `assets/` et `assets/media/` existants sur GitHub : ajouter les médias ci-dessus dans `assets/media/` sans supprimer les fichiers déjà présents.
4. Vérifier dans **Settings → Pages** que la publication utilise la branche `main` et `/ (root)`.

Les médias ne sont pas inclus dans cette archive : ils restent dans ton repository GitHub. Si un nom de fichier ne correspond pas exactement, la fiche affiche désormais un emplacement de vérification explicite plutôt qu'une case vide.


## Chemins des médias
Le code accepte les photos dans `assets/` ou dans `assets/media/` : il essaie automatiquement l'autre emplacement si le premier ne répond pas. Pour éviter toute ambiguïté, garde idéalement tous les médias dans `assets/media/` avec les noms exacts ci-dessous. Les extensions et majuscules doivent correspondre.

- `ardente-01.jpeg`
- `ardentes-02.jpg`
- `ardentes-03.jpg`
- `ardentes-04.JPG`
- `the-roof-logo.png`
- `chant-eole-01.jpg`
- `dansaert-01.jpg`
- `premiere-action-01.jpg`
- `premiere-action-02.jpg`

Pour les vidéos, un fichier MP4 encodé en H.264 est le format le plus fiable sur les navigateurs. Si tu conserves les `.mov`, leur codec doit être compatible avec le navigateur.

## Liens vidéo intégrés
- Hero : https://youtube.com/shorts/sPxFTwQtieg
- Les Ardentes : https://youtube.com/shorts/OHnAiziEpOs
- La Conception : vidéo YouTube intégrée au format paysage 16:9.

Les vidéos Shorts sont intégrées directement depuis YouTube : aucun fichier `.mov` ou `.mp4` n'est nécessaire pour ces deux emplacements.

## Dernières modifications (V4)
- La vidéo Hero utilise le Short YouTube `sPxFTwQtieg` dans le grand cadre vertical 9:16.
- La fiche Les Ardentes utilise le Short YouTube `OHnAiziEpOs` en 9:16.
- Les quatre photos des Ardentes sont cadrées en 4:5. Le code teste plusieurs variantes de nom pour la première photo (`ardente-01` / `ardentes-01`, `.jpg` / `.jpeg`, majuscules/minuscules) dans `assets/media/` et `assets/`.
- Les numéros des expériences et le repère « EXPÉRIENCE / 01 » dans les fiches sont affichés en stickers plus visibles.
- Ajout d'un onglet Playlist avec le lecteur Spotify fourni.

Les vidéos YouTube et la playlist Spotify nécessitent une connexion internet pour s'afficher.


## Derniers réglages V5
- Vidéo Hero : YouTube Short `OHnAiziEpOs`, dans le grand cadre de gauche.
- Vidéo Les Ardentes : YouTube Short `sPxFTwQtieg`, dans la fiche projet.
- Les quatre photos des Ardentes sont affichées ensemble en grille 2 × 2, au format 4:5, sans carrousel.
- Les autres sections et contenus ont été conservés.
