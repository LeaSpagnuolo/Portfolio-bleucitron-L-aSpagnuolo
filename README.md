# Portfolio — Léa Spagnuolo / Bleu Citron

Site statique prêt à être déposé à la racine du repository GitHub existant.

## Structure

- `index.html` : contenu du portfolio
- `styles.css` : identité visuelle, textures et mise en page responsive
- `script.js` : interactions et fiches détaillées des expériences
- `assets/CV_Lea_Spagnuolo.pdf` : CV téléchargeable
- `assets/` : les deux images de la Hero
- `assets/media/` : photos et logo des projets

## Médias à déposer

Conserver exactement ces noms de fichiers (minuscules, sans accents, sans espaces).

| Emplacement | Nom du fichier | Utilisation |
|---|---|---|
| `assets/` | `lea-festival.jpg` | Hero — photo principale |
| `assets/` | `interview-event.jpg` | Hero — deuxième photo |
| `assets/media/` | `the-roof-logo.png` | The Roof — logo uniquement |
| `assets/media/` | `ardentes-01.jpg` à `ardentes-04.jpg` | Les Ardentes — 4 photos |
| `assets/media/` | `conception-01.jpg` à `conception-03.jpg` | La Conception — 3 photos |
| `assets/media/` | `chant-eole-01.jpg` | Chant d’Éole — photo verticale 9:16 |
| `assets/media/` | `dansaert-01.jpg` | Dansaert Athletics — 1 photo |

Cela représente 12 médias au total, en comptant les deux photos de la Hero et le logo de The Roof.

### Formats et cadrage

- Les images de la Hero sont cadrées en paysage/portrait dans les cadres du montage. Le site utilise `object-fit: cover` pour remplir les cadres sans déformer les photos.
- Les galeries de projets s'adaptent au nombre de visuels disponibles et conservent le ratio natif de chaque image : aucun recadrage forcé.
- Chant d’Éole conserve son format vertical 9:16 et s'affiche sans recadrage destructeur.
- Le logo de The Roof est affiché sur un fond neutre, sans être étiré.
- Les photos sont en noir et blanc au repos et passent en couleur au survol. Les cadres suivent les proportions des fichiers ; les photos verticales restent verticales et les paysages restent en paysage.

Tu peux utiliser `.png`, `.jpg` ou `.webp`, mais si tu changes un nom ou une extension, il faudra aussi modifier le nom correspondant dans `script.js` ou dans `index.html`.

## Identité visuelle

La direction graphique repose sur le bleu électrique, le jaune acide et le vert citron pastel, avec :
- une trame de points de densité variable ;
- des étoiles graphiques à cinq branches, tramées (pas des pictogrammes décoratifs) ;
- une texture légère de grain imprimé ;
- des compositions asymétriques et des aplats francs.

## Mise en ligne sur GitHub

1. Dépose le contenu de ce dossier à la racine de ton repository existant.
2. Dans **Settings → Pages**, vérifie que la publication se fait depuis la branche `main` et le dossier `/ (root)`.
3. Enregistre. GitHub Pages publiera le site.

## À vérifier avant publication

- Remplacer les deux photos provisoires de la Hero par les photos originales si tu en as de meilleures.
- Ajouter les médias de projets dans `assets/media/` avec les noms exacts ci-dessus.
- Vérifier les dates, intitulés et coordonnées.
- Remplacer le lien LinkedIn générique par ton URL exacte.
