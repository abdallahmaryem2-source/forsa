# Cahier des charges — FORSA

## Idée, public et objectif

FORSA est une place de marché de proximité où des particuliers peuvent découvrir ou proposer des objets déjà utilisés : vêtements, appareils électroniques, livres, meubles et décoration, voitures et motos. Le public visé est constitué de personnes qui cherchent une bonne affaire, veulent désencombrer leur logement ou préfèrent réutiliser un objet. Le prototype met en scène des annonces fictives situées en Tunisie.

L'objectif de cette première version est de rendre le parcours principal compréhensible : chercher, parcourir une catégorie, examiner une annonce, garder un favori, ajouter des articles au panier et passer une commande démo avec paiement à la livraison.

## Périmètre fonctionnel

### Inclus dans le prototype

- Navigation commune, adaptée au mobile et au clavier.
- Recherche par nom, filtre de catégorie et tri par prix sur vingt-sept annonces statiques.
- Page de détail sélectionnée par son identifiant dans l'URL.
- Ajout et retrait de favoris persistés avec `localStorage`.
- Panier persistant dans `localStorage`, quantités modifiables et récapitulatif de livraison.
- Formulaire de commande avec paiement à la livraison et confirmation simulée dans le navigateur.
- Thème clair/sombre, avec préférence locale.
- Formulaire de dépôt avec champs requis et validation native du navigateur.
- Statut de confirmation annoncé aux technologies d'assistance.

### Hors périmètre

Aucun compte, serveur, base de données, publication réelle, traitement de paiement, messagerie, livraison réelle, modération ou téléversement de photo n'est fourni. Les données d'annonces restent fictives et définies côté client. Le panier et la confirmation de paiement à la livraison ne font qu'illustrer l'interface : aucune commande n'est transmise. Le bouton de contact ouvre un brouillon e-mail de démonstration.

## Arborescence des pages

```text
Accueil (index.html)
├── Les annonces (annonces.html)
│   └── Détail (annonce.html?id=...)
├── Mes favoris (favoris.html)
├── Panier et commande démo (panier.html)
├── Déposer une annonce (publier.html)
└── À propos (a-propos.html)
```

Chaque page partage l'en-tête, la navigation et le pied de page. La page annonces comprend vingt-sept cartes; `annonce.html` est le détail; `publier.html` porte le formulaire.

## Organisation des fichiers

```text
.
├── index.html, annonces.html, annonce.html
├── publier.html, favoris.html, panier.html, a-propos.html
├── assets/
│   ├── css/styles.css
│   └── js/
│       ├── loader.js
│       ├── file-app.js
│       ├── listings-data-global.js
│       ├── main.js
│       ├── catalog.js
│       ├── detail.js
│       ├── favorites.js
│       ├── cart.js
│       └── listings-data.js
└── docs/
    ├── cahier-des-charges.md
    ├── rapport-ia.md
    └── rapport-presentation.md
```

## Design system et CSS

La feuille de style commence par `@layer reset, tokens, base, layout, components, utilities`. Les tokens de niveau 1 décrivent les couleurs, espacements, polices, rayons et ombres bruts. Les tokens de niveau 2 leur donnent un rôle d'interface (fond, surface, texte, accent, bordure et focus) et changent en mode sombre. Les classes suivent le nommage BEM, par exemple `product-card__image` ou `site-header__inner`. Le nesting CSS regroupe les états d'un composant. Une container query adapte la typographie des cartes selon leur largeur.

Composants réutilisés : marque, en-tête/navigation, boutons, cartes catégories, cartes produits, favoris, fil d'Ariane, badges, formulaire et pied de page. Les micro-interactions incluent le survol des cartes, l'état du bouton favori, le menu mobile, le thème et les notifications flottantes.

## Maquettes et zoning

### Accueil — mobile

```text
┌ Marque                 Menu  Thème ┐
│ Accroche et texte                 │
│ Recherche                         │
│ Visuel produit + étiquettes       │
│ Catégories (2 colonnes)           │
│ Nouveautés (2 colonnes)           │
│ Bandeau pour vendre               │
│ Pied de page                      │
└───────────────────────────────────┘
```

### Accueil — bureau

```text
┌ Marque      Navigation commune     Thème ┐
│ Accroche + recherche │ Visuel produit     │
│ Catégories (4 cartes en ligne)           │
│ Nouveautés (4 cartes en ligne)           │
│ Bandeau pour vendre + appel à l'action   │
│ Pied de page                             │
└─────────────────────────────────────────┘
```

### Annonces — mobile et bureau

Le mobile place le titre, la recherche et les filtres au-dessus d'une grille de deux colonnes. Sur bureau, les filtres restent au-dessus et la grille passe à quatre colonnes. Le détail place la galerie avant les informations sur mobile et côte à côte sur grand écran.

## Responsive, médias et accessibilité

La mise en page est mobile-first, avec des seuils à 42 rem et 64 rem, Grid pour les cartes, Flexbox pour les barres et commandes, et tailles fluides via `clamp()`. Les images produit sont différées (`loading="lazy"`) sauf le visuel principal. Les photos sont hébergées sur Unsplash; le chargement de polices Google est facultatif à l'affichage.

Le HTML emploie des régions et titres sémantiques, un lien d'évitement, des libellés masqués pour les commandes, `aria-current`, `aria-expanded`, `aria-pressed` et `aria-live`. Les contrôles sont accessibles au clavier et ont un focus visible. Les animations respectent `prefers-reduced-motion`. Il reste à vérifier le rendu avec axe, les validateurs W3C et plusieurs navigateurs avant de déclarer une conformité WCAG 2.2 AA.

## Architecture JavaScript

`loader.js` choisit les modules ES sur HTTP(S) et un script classique de compatibilité lorsque la page est ouverte en `file://`, car Chromium bloque les imports ES modules dans ce mode. `listings-data-global.js` fournit une seule source de données aux deux modes; `listings-data.js` l'expose aux modules ES. La version hébergée démarre par `main.js`, qui active le menu, le thème et les favoris, puis charge les modules de page. `catalog.js` filtre et trie les cartes HTML de base, qui restent visibles sans JavaScript. `cart.js` gère le panier et simule une confirmation de commande avec paiement à la livraison. Les interactions persistent uniquement dans `localStorage`; aucun framework ni backend n'est utilisé.

## Travail collaboratif Git

Pour le travail de groupe, créer un dépôt public, convenir de branches courtes par fonctionnalité et passer par des pull requests relues par les autres membres. Chaque personne doit apporter des commits compréhensibles et pouvoir expliquer les fichiers qu'elle a touchés. Ce dossier ne contient pas de contribution inventée : l'historique collectif reste à créer par le groupe.
