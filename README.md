# MiniBlog Explorer

## Présentation

MiniBlog Explorer est une application web développée avec React JS
dans le cadre du module Développement Front-End.

Elle permet de consulter des articles, de découvrir leurs auteurs,
de lire les commentaires et de gérer une liste de favoris.

## Technologies utilisées

- React JS
- JavaScript
- React Router DOM
- Vite
- CSS
- API REST JSONPlaceholder
- LocalStorage

## Fonctionnalités

- Navigation entre les pages sans rechargement
- Affichage des articles et des commentaires
- Consultation des profils des auteurs
- Recherche par titre en temps réel
- Ajout et suppression des favoris
- Sauvegarde des favoris dans localStorage
- Création simulée d'un article
- Gestion des erreurs et du chargement
- Page 404

## Installation

```bash
git clone https://github.com/riyadlmsaouri-code/miniblog.git
cd miniblog
npm install
npm run dev
```

## Routes

| Route | Description |
|-------|-------------|
| / | Page d'accueil |
| /articles | Liste des articles |
| /articles/:id | Détail d'un article |
| /auteurs | Liste des auteurs |
| /auteurs/:id | Profil d'un auteur |
| /favoris | Liste des favoris |
| /nouveau | Création d'un article |
| * | Page introuvable |

## Hooks utilisés

- useState : gestion des états locaux
- useEffect : appels API et sauvegarde des favoris
- useContext : partage des favoris
- useParams : récupération des identifiants
- useNavigate : navigation et redirection
- useFetch : hook personnalisé pour les requêtes GET
- useMemo : mémorisation des résultats du filtrage

## Bonus

- Pagination de 10 articles par page
- Optimisation du filtrage avec useMemo

## API utilisée

https://jsonplaceholder.typicode.com

La création des articles est simulée par l'API.
Les nouveaux articles ne sont pas enregistrés sur le serveur.

## Captures d'écran

### Accueil

![Accueil](screenshots/accueil.png)

### Articles

![Articles](screenshots/articles.png)

### Détail d'un article

![Detail](screenshots/detail.png)

### Auteurs

![Auteurs](screenshots/auteurs.png)

### Favoris

![Favoris](screenshots/favoris.png)

### Nouvel article

![Nouveau](screenshots/nouveau.png)

## Auteur

Riyad Lemsaouri

Développement Digital Full Stack - 2ème année

ISTA Témara - OFPPT

Année de formation 2026-2027