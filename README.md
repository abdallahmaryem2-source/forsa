# FORSA

Prototype pédagogique d'une place de marché tunisienne de proximité, en français, pour acheter et revendre des objets de seconde main : mode, high-tech, auto et moto, maison et livres. Les exemples sont affichés en dinars tunisiens (DT).

## Lancer le site

Le site est entièrement statique et n'a pas de backend. Tu peux ouvrir `index.html` directement : un petit script de compatibilité active les boutons dans ce mode. Pour utiliser la version ES modules dans un navigateur, tu peux aussi lancer un serveur de fichiers statiques local (Python est une option, pas une dépendance du site) :

```sh
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Pages

- `index.html` : accueil, recherche et catégories
- `annonces.html` : grille de vingt-sept annonces, filtres et tri
- `annonce.html?id=veste-jean` : détail d'une annonce (l'identifiant est modifiable)
- `favoris.html` : favoris enregistrés localement dans le navigateur
- `panier.html` : panier, estimation de livraison et commande démo avec paiement à la livraison
- `publier.html` : formulaire de dépôt avec validation côté navigateur
- `a-propos.html` : intention et périmètre du prototype

## Limites de la démo

Les annonces et commandes sont fictives, les images sont chargées depuis Unsplash et aucun serveur ne reçoit de données. Le formulaire vendeur confirme une prévisualisation. Le panier, les favoris et le thème sont sauvegardés localement si le navigateur l'autorise. Le paiement à la livraison est simulé dans l'interface : aucun vendeur n'est contacté et aucun paiement réel n'est traité.

## Technologies

HTML sémantique, CSS natif (tokens, `@layer`, BEM, nesting et container queries) et JavaScript natif. Sur HTTP(S), le site utilise les ES modules; l'ouverture directe utilise un petit fallback classique à cause du blocage `file://` de Chromium. Les deux modes partagent les mêmes données. Aucune bibliothèque d'interface ni framework.

Voir le [cahier des charges](docs/cahier-des-charges.md), le [rapport IA à compléter](docs/rapport-ia.md) et le [rapport de présentation à compléter](docs/rapport-presentation.md).
