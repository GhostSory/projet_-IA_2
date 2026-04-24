# Galerie Produits

Galerie de présentation de produits avec animations fluides et bascule thème clair/foncé, construite en HTML, CSS et JavaScript vanilla — sans framework.

Ce projet a été conçu en collaboration avec les IA **ChatGPT** (OpenAI) et **DeepSeek**, utilisées pour générer la structure initiale des composants, proposer des effets de survol et affiner les animations CSS/JS. Le code a ensuite été organisé, adapté et amélioré manuellement.

## Aperçu

Trois cartes produits animées, filtrables par catégorie, avec un design éditorial inspiré des maisons de luxe.

## Fonctionnalités

- Bascule thème clair / foncé avec persistance via `localStorage`
- Animations d'apparition au scroll (`IntersectionObserver`)
- Effets de survol sur les cartes : élévation, bordure accent, overlay CTA
- Filtres par catégorie avec re-animation en cascade
- Design responsive (mobile, tablette, desktop)
- Zéro dépendance externe — HTML, CSS, JS uniquement

## Structure du projet

```
.
├── index.html   — Structure HTML (squelette, cartes, footer)
├── style.css    — Styles, variables de thème, animations, responsive
└── script.js    — Bascule de thème, IntersectionObserver, filtres
```

## Lancer le projet

Ouvre `index.html` directement dans un navigateur — aucun serveur requis.

```bash
# Optionnel : serveur local
npx serve .
```

## Workflow IA utilisé

1. Prompt envoyé à ChatGPT et DeepSeek :
   > "Crée une galerie de produits à trois cartes avec des effets de survol, une bascule de thème (clair/foncé) et des animations en fondu en utilisant HTML/CSS/JS."
2. Code généré collé et testé dans l'éditeur local.
3. Améliorations apportées : séparation en 3 fichiers, refactorisation JS, ajout des filtres avec re-animation, design éditorial personnalisé.

## Technologies

- HTML5 sémantique
- CSS3 : variables CSS, transitions, `@keyframes`, Grid, Flexbox
- JavaScript ES6 : `IntersectionObserver`, `localStorage`, gestion d'événements

## Auteur

Diarrassouba Nayerehoua — [GhostSory](https://github.com/GhostSory)
