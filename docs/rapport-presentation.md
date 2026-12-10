# Rapport de présentation de l’application FORSA

## Présentation

FORSA est un prototype pédagogique de marché tunisien de seconde main. Son interface en français présente des annonces de mode, high-tech, maison, livres, voitures et motos, avec des prix en dinars tunisiens (DT). Les parcours visibles permettent de parcourir les articles, ouvrir une annonce, gérer des favoris et un panier, puis suivre une commande de démonstration avec paiement à la livraison.

Les captures ci-dessous documentent les vues réellement fournies : ordinateur en mode clair et sombre, ainsi que mobile en mode clair. Aucune capture mobile en mode sombre ne faisait partie du jeu remis.

## Périmètre fonctionnel et limites

Le site est réalisé en HTML, CSS et JavaScript natifs, sans framework ni backend. Le thème, les favoris et le panier sont conservés localement dans le navigateur. Les annonces et les prix de démonstration sont fictifs. Le formulaire de commande et le paiement à la livraison illustrent un parcours d’interface : aucune commande réelle n’est transmise, aucun vendeur n’est contacté et aucun paiement n’est effectué. Le dépôt d’annonce aboutit à une prévisualisation côté navigateur.

## Captures et fonctionnalités

### 1. Accueil — ordinateur, thème clair

![Accueil FORSA sur ordinateur en mode clair](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20210151.png)

L’en-tête donne accès à l’accueil, aux annonces, au panier, aux favoris et au dépôt d’annonce. Le bandeau principal présente FORSA et son slogan en arabe, ainsi qu’une recherche qui mène au catalogue. La capture montre l’entrée du parcours de découverte.

### 2. Catégories — ordinateur, thème clair

![Catégories de produits sur ordinateur en mode clair](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20210415.png)

Les cartes Mode, High-tech, Auto & moto, Maison et Livres ouvrent le catalogue filtré par catégorie. Cette vue aide à commencer la recherche à partir d’un type d’objet.

### 3. Sélection récente — ordinateur, thème clair

![Annonces récemment ajoutées sur ordinateur](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20210459.png)

Les cartes affichent photo, état, catégorie, prix en DT et localisation. Le bouton cœur sert à gérer les favoris, et le bouton « Ajouter au panier » ajoute l’article à la sélection.

### 4. Catalogue — ordinateur, thème clair

![Catalogue FORSA sur ordinateur](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20210634.png)

La grille présente notamment des annonces de maison et une voiture. Chaque carte relie à la fiche détaillée et permet d’ajouter l’article au panier ou aux favoris. Les compteurs d’en-tête reflètent les sélections affichées dans la démonstration.

![Suite du catalogue sur ordinateur](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20210743.png)

Cette seconde vue montre d’autres annonces, dont des livres, vêtements et objets pour la maison, avec leurs prix et états. Elle illustre la continuité de la grille quand on fait défiler le catalogue.

### 5. Catalogue filtré — mobile, thème clair

![Catalogue filtré sur téléphone](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20211645.png)

Sur petit écran, la navigation est repliée derrière un bouton de menu. Le champ de recherche et le choix de catégorie restent accessibles ; l’exemple montre le filtre Maison et une grille de résultats adaptée au téléphone.

### 6. Fiche d’annonce — ordinateur, thème sombre

![Fiche d’un sweat en mode sombre, haut de page](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20212022.png)

La fiche rassemble une grande photo, la catégorie, le titre, le prix, l’état, la taille et la description. Elle aide l’acheteur à examiner l’annonce avant d’agir.

![Actions de la fiche en mode sombre, bas de page](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20212104.png)

La partie inférieure présente les actions de contact, d’ajout aux favoris et au panier, ainsi qu’un rappel de prudence pour la remise en personne. Le mode sombre conserve le contraste et la hiérarchie de la page.

### 7. Panier — mobile, thème clair

![Panier FORSA sur téléphone](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20212559.png)

Le panier récapitule les articles sélectionnés, leur quantité et leur sous-total. Les commandes plus et moins permettent d’ajuster les quantités ; un lien permet de retirer un article avant de poursuivre vers la livraison.

### 8. Livraison et paiement — mobile, thème clair

![Formulaire de livraison mobile, informations de saisie masquées](captures/paiement-mobile-clair-masque.png)

Le formulaire demande le nom, un numéro tunisien, le gouvernorat et une adresse ou un point de rencontre. Il affiche l’estimation des frais de livraison et indique le paiement en espèces à la livraison. Le nom et le numéro présents dans la capture d’origine sont masqués dans cette copie de présentation.

### 9. Confirmation — mobile, thème clair

![Confirmation de commande de démonstration sur téléphone](../capture%20d'ecran/Capture%20d'écran%202026-12-06%20212829.png)

L’écran confirme que la commande de démonstration est prête et rappelle que le paiement à la livraison a été choisi. Le bouton « Retour aux annonces » permet de reprendre la navigation. Ce message confirme uniquement l’état de la maquette : il ne déclenche aucune commande réelle.

## Couverture des captures

| Appareil | Mode clair | Mode sombre |
|---|---|---|
| Ordinateur | Accueil, catégories, annonces et catalogue | Fiche d’annonce |
| Mobile | Catalogue filtré, panier, livraison et confirmation | Aucune capture fournie |

## Parcours présenté

1. Depuis l’accueil, rechercher un article ou choisir une catégorie.
2. Parcourir le catalogue et consulter une fiche.
3. Ajouter un produit aux favoris ou au panier et ajuster les quantités.
4. Renseigner les informations de livraison dans le formulaire de démonstration.
5. Afficher la confirmation simulée de paiement à la livraison.

## Conseils pour la démonstration orale

- Présenter FORSA, son public tunisien et les catégories d’objets.
- Parcourir l’accueil, une catégorie, une carte produit et sa fiche.
- Montrer les favoris, le panier et l’adaptation mobile.
- Basculer le thème pour illustrer le mode sombre.
- Expliquer que les données, la commande et le paiement sont simulés côté interface et qu’aucun backend ne traite de transaction.

