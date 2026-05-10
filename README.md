# TP8 - Microservices avec REST, GraphQL et gRPC

## Informations générales

- **Matière :** SoA et Architecture Microservices
- **Année universitaire :** 2025/2026
- **Classe :** 4Info
- **Réalisé par :** Souha Guezguez

---

## Description du projet

Ce projet consiste à mettre en place une architecture basée sur des **microservices** avec **Node.js**.

L'application contient deux microservices indépendants :

- un microservice pour la gestion des films ;
- un microservice pour la gestion des séries TV.

Les microservices communiquent avec l'API Gateway à travers **gRPC**.  
L'API Gateway représente le point d'entrée principal de l'application et expose les données aux clients à travers :

- des endpoints REST ;
- un endpoint GraphQL.

---

## Objectifs réalisés

- Création d'un microservice gRPC pour les films.
- Création d'un microservice gRPC pour les séries TV.
- Définition des contrats de communication avec Protocol Buffers.
- Mise en place d'une API Gateway avec Express.js.
- Exposition des données via des routes REST.
- Exposition des données via GraphQL avec Apollo Server.
- Communication entre l'API Gateway et les microservices via gRPC.
- Ajout des opérations CRUD pour les films.
- Ajout des opérations CRUD pour les séries TV.
- Test des endpoints REST avec Postman.
- Test des requêtes et mutations GraphQL avec Postman.

---

## Technologies utilisées

- Node.js
- Express.js
- gRPC
- Protocol Buffers
- @grpc/grpc-js
- @grpc/proto-loader
- GraphQL
- Apollo Server
- @as-integrations/express4
- CORS
- Postman
- Git / GitHub

---

## Architecture globale

```text
Client REST / Client GraphQL
             |
             v
        API Gateway
       Port : 3000
        /        \
       /          \
      v            v
Movie Service   TV Show Service
Port : 50051    Port : 50052
   gRPC            gRPC
```

---

## Architecture du projet

```text
TP8_MICROSERVICES/
│
├── movie.proto
├── tvShow.proto
├── movieMicroservice.js
├── tvShowMicroservice.js
├── schema.gql
├── resolvers.js
├── apiGateway.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

## Rôle des fichiers

### `movie.proto`

Ce fichier définit le contrat gRPC du microservice des films.

Il contient :

- le message `Movie` ;
- les messages de requête et de réponse ;
- le service `MovieService` ;
- les méthodes gRPC pour consulter, rechercher, créer, modifier et supprimer des films.

### `tvShow.proto`

Ce fichier définit le contrat gRPC du microservice des séries TV.

Il contient :

- le message `TVShow` ;
- les messages de requête et de réponse ;
- le service `TVShowService` ;
- les méthodes gRPC pour consulter, rechercher, créer, modifier et supprimer des séries TV.

### `movieMicroservice.js`

Ce fichier contient le microservice gRPC responsable des films.

Il écoute sur le port :

```text
50051
```

Il permet de gérer les films à travers les opérations CRUD.

### `tvShowMicroservice.js`

Ce fichier contient le microservice gRPC responsable des séries TV.

Il écoute sur le port :

```text
50052
```

Il permet de gérer les séries TV à travers les opérations CRUD.

### `schema.gql`

Ce fichier contient le schéma GraphQL.

Il définit :

- le type `Movie` ;
- le type `TVShow` ;
- les requêtes GraphQL ;
- les mutations GraphQL.

### `resolvers.js`

Ce fichier contient les resolvers GraphQL.

Les resolvers appellent les microservices correspondants via gRPC pour récupérer ou modifier les données.

### `apiGateway.js`

Ce fichier représente l'API Gateway.

Il permet de :

- démarrer un serveur Express sur le port `3000` ;
- exposer des routes REST ;
- exposer l'endpoint GraphQL `/graphql` ;
- communiquer avec les microservices via gRPC.

---

## Installation du projet

### 1. Cloner le projet

```bash
git clone https://github.com/12888950s/TP8_MICROSERVICES.git
```

### 2. Accéder au dossier du projet

```bash
cd TP8_MICROSERVICES
```

### 3. Installer les dépendances

```bash
npm install
```

---

## Exécution du projet

L'ordre de démarrage est important. Il faut lancer les deux microservices avant l'API Gateway.

### 1. Lancer le microservice des films

Dans un premier terminal :

```bash
node movieMicroservice.js
```

Résultat attendu :

```text
Microservice Movies démarré sur le port 50051
```

### 2. Lancer le microservice des séries TV

Dans un deuxième terminal :

```bash
node tvShowMicroservice.js
```

Résultat attendu :

```text
Microservice TV Shows démarré sur le port 50052
```

### 3. Lancer l'API Gateway

Dans un troisième terminal :

```bash
node apiGateway.js
```

Résultat attendu :

```text
API Gateway démarrée sur http://localhost:3000
GraphQL disponible sur http://localhost:3000/graphql
```

---

## Endpoints REST

### Films

| Méthode | Route | Description |
|---|---|---|
| GET | `/movies` | Afficher tous les films |
| GET | `/movies/:id` | Afficher un film par ID |
| POST | `/movies` | Créer un film |
| PUT | `/movies/:id` | Modifier un film |
| DELETE | `/movies/:id` | Supprimer un film |

### Séries TV

| Méthode | Route | Description |
|---|---|---|
| GET | `/tvshows` | Afficher toutes les séries TV |
| GET | `/tvshows/:id` | Afficher une série TV par ID |
| POST | `/tvshows` | Créer une série TV |
| PUT | `/tvshows/:id` | Modifier une série TV |
| DELETE | `/tvshows/:id` | Supprimer une série TV |

---

## Exemples de tests REST

### Afficher tous les films

```text
GET http://localhost:3000/movies
```

### Afficher un film par ID

```text
GET http://localhost:3000/movies/1
```

### Créer un film

```text
POST http://localhost:3000/movies
```

Body JSON :

```json
{
  "title": "Avatar",
  "description": "Un film de science-fiction."
}
```

### Modifier un film

```text
PUT http://localhost:3000/movies/1
```

Body JSON :

```json
{
  "title": "Inception Updated",
  "description": "Description modifiée."
}
```

### Supprimer un film

```text
DELETE http://localhost:3000/movies/1
```

### Afficher toutes les séries TV

```text
GET http://localhost:3000/tvshows
```

### Créer une série TV

```text
POST http://localhost:3000/tvshows
```

Body JSON :

```json
{
  "title": "Stranger Things",
  "description": "Une série fantastique."
}
```

---

## Endpoint GraphQL

L'endpoint GraphQL est disponible à l'adresse suivante :

```text
http://localhost:3000/graphql
```

---

## Exemples de requêtes GraphQL

### Afficher tous les films

```graphql
{
  movies {
    id
    title
    description
  }
}
```

### Afficher un film par ID

```graphql
{
  movie(id: "1") {
    id
    title
    description
  }
}
```

### Créer un film

```graphql
mutation {
  createMovie(
    title: "Titanic"
    description: "Film dramatique et romantique."
  ) {
    id
    title
    description
  }
}
```

### Modifier un film

```graphql
mutation {
  updateMovie(
    id: "1"
    title: "Inception Modified"
    description: "Film modifié avec GraphQL."
  ) {
    id
    title
    description
  }
}
```

### Supprimer un film

```graphql
mutation {
  deleteMovie(id: "1")
}
```

### Afficher toutes les séries TV

```graphql
{
  tvShows {
    id
    title
    description
  }
}
```

### Créer une série TV

```graphql
mutation {
  createTVShow(
    title: "The Last of Us"
    description: "Série post-apocalyptique."
  ) {
    id
    title
    description
  }
}
```

### Modifier une série TV

```graphql
mutation {
  updateTVShow(
    id: "1"
    title: "Dark Updated"
    description: "Série modifiée avec GraphQL."
  ) {
    id
    title
    description
  }
}
```

### Supprimer une série TV

```graphql
mutation {
  deleteTVShow(id: "1")
}
```

---

## Fonctionnement de l'application

Le client ne communique pas directement avec les microservices.

Le fonctionnement est le suivant :

```text
Client REST / GraphQL
        ↓
API Gateway
        ↓
Appel gRPC vers MovieService ou TVShowService
        ↓
Réponse retournée au client
```

L'API Gateway joue donc le rôle d'intermédiaire entre les clients et les microservices.

---

## Tests effectués

Les tests suivants ont été réalisés avec Postman :

- démarrage du microservice des films ;
- démarrage du microservice des séries TV ;
- démarrage de l'API Gateway ;
- test REST : affichage des films ;
- test REST : création d'un film ;
- test REST : suppression d'un film ;
- test REST : affichage des séries TV ;
- test REST : création d'une série TV ;
- test GraphQL : affichage des films ;
- test GraphQL : création d'un film ;
- test GraphQL : affichage des séries TV ;
- test GraphQL : création d'une série TV.

---
## Captures de lancement des serveurs

Les captures suivantes montrent le lancement des différents serveurs nécessaires au fonctionnement de l'architecture microservices.

### Microservice des films

![Microservice Movies](screenshots/movie-service.png)

### Microservice des séries TV

![Microservice TV Shows](screenshots/tvshow-service.png)

### API Gateway

![API Gateway](screenshots/api-gateway.png)
## Liens du projet

### Repository GitHub

[Accéder au repository GitHub](https://github.com/12888950s/TP8_MICROSERVICES)

### Workspace Postman

[Accéder au workspace Postman TP8_SOA](https://www.postman.com/planetary-zodiac-528910/workspace/tp8-soa)

### Collections Postman

- [Collection REST - TP8_SOA](https://www.postman.com/planetary-zodiac-528910/workspace/tp8-soa/collection/6a00c2ec4a99981e9e0cfc33?action=share&source=copy-link&creator=26050060)
- [Collection GraphQL - GRAPHQL](https://www.postman.com/planetary-zodiac-528910/workspace/tp8-soa/collection/26050060-2f791ee3-f1f1-4be6-8035-85288e8c5336?action=share&source=copy-link&creator=26050060)

---

## Remarque

Les données utilisées dans ce projet sont stockées en mémoire dans les microservices.  
Elles sont donc réinitialisées à chaque redémarrage des services.

---

## Auteur

**Souha Guezguez**
