# TP2 NestJS

API REST développée avec NestJS et TypeORM. Le projet regroupe la gestion de CV, de compétences, d'utilisateurs et de tâches (*todos*), ainsi qu'une authentification par JWT avec des rôles utilisateur et administrateur.

## Fonctionnalités

- Inscription et connexion avec mot de passe haché et génération d'un jeton JWT.
- Gestion des CV associés à leur propriétaire et à des compétences.
- Accès aux CV protégé : un utilisateur consulte et modifie ses propres CV ; les routes d'administration permettent de consulter l'ensemble des CV.
- Gestion des utilisateurs, compétences et todos.
- Validation globale des données entrantes (DTO), avec rejet des propriétés non déclarées.
- Persistance MySQL via TypeORM.

## Prérequis

- Node.js et npm
- MySQL en fonctionnement

La configuration actuelle se trouve dans [`src/config/database.config.ts`](./src/config/database.config.ts) : hôte `127.0.0.1`, port `3306`, utilisateur `root`, mot de passe vide et base `tp1_nestjs`. Créez cette base avant de démarrer l'application ou adaptez la configuration à votre environnement. TypeORM synchronise automatiquement le schéma (`synchronize: true`) ; ce réglage est réservé au développement et ne doit pas être utilisé tel quel en production.

## Installation et démarrage

Depuis la racine du projet :

```bash
npm install
```

Définissez la clé nécessaire à la signature et à la validation des JWT :

```bash
export JWT_SECRET="une-cle-secrete-locale"
```

Vous pouvez aussi définir `PORT` pour choisir le port HTTP ; par défaut, l'API écoute sur le port `3000`.

```bash
npm run start:dev
```

L'API est alors accessible à `http://localhost:3000`.

Autres commandes utiles :

```bash
npm run build       # compiler l'application
npm run start       # démarrer l'application
npm run start:prod  # démarrer la version compilée
npm run lint        # lancer Oxlint
```

## Authentification

Créer un compte :

```http
POST /auth/register
Content-Type: application/json

{
  "username": "alice",
  "email": "alice@example.com",
  "password": "VotreMotDePasse"
}
```

Se connecter avec le nom d'utilisateur et le mot de passe :

```http
POST /auth/login
Content-Type: application/json

{
  "username": "alice",
  "password": "VotreMotDePasse"
}
```

Les deux routes renvoient un champ `access_token`. Pour appeler les routes CV protégées, transmettez-le dans l'en-tête :

```http
Authorization: Bearer <access_token>
```

## Routes principales

| Ressource | Routes | Accès |
|---|---|---|
| Authentification | `POST /auth/register`, `POST /auth/login` | Public |
| CV | `POST /cv`, `GET /cv`, `GET /cv/:id`, `PATCH /cv/:id`, `DELETE /cv/:id` | JWT ; accès limité aux CV du propriétaire |
| Tous les CV | `GET /cv/all` | JWT avec rôle administrateur |
| Compétences | `POST /skill`, `GET /skill`, `GET /skill/:id`, `PATCH /skill/:id`, `DELETE /skill/:id` | Routes disponibles sans garde dans le contrôleur |
| Utilisateurs | `POST /user`, `GET /user`, `GET /user/:id`, `PATCH /user/:id`, `DELETE /user/:id` | Routes disponibles sans garde dans le contrôleur |
| Todos | `POST /todos`, `GET /todos`, `GET /todos/:id`, `PATCH /todos/:id`, `DELETE /todos/:id` | Voir les routes et filtres dans le contrôleur |

Les todos proposent également la suppression logique (`DELETE /todos/:id/soft`), la restauration (`PATCH /todos/:id/restore`), les statistiques (`GET /todos/stats/status`) et un endpoint de test sans base de données (`POST /todos/test-without-database`). La liste peut être filtrée et paginée via les paramètres définis par le DTO de requête.

## Données de démonstration

La commande suivante peuple la base avec un administrateur, des utilisateurs, des compétences et des CV :

```bash
npm run seed:cvs
```

Les identifiants de l'administrateur peuvent être personnalisés avec `ADMIN_USERNAME`, `ADMIN_EMAIL` et `ADMIN_PASSWORD`. À défaut, le seeder utilise des valeurs de démonstration définies dans le code ; configurez vos propres identifiants et ne conservez pas ces valeurs par défaut en production.

Des exemples de requêtes HTTP sont disponibles dans [`requests.http`](./requests.http), [`cv-tests.http`](./cv-tests.http) et [`access-control.http`](./access-control.http).

## Tests

```bash
npm run test       # tests unitaires
npm run test:e2e   # tests end-to-end
npm run test:cov   # couverture
```
