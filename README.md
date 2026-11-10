# Middleware d'authentification — TP2 (partie Todo)

## Objectif

Protéger les routes de persistance du contrôleur `TodoController` à l'aide d'un JWT transmis dans l'en-tête HTTP `auth-user`. Le middleware vérifie le token, récupère `userId` et le rend disponible dans la requête pour que le contrôleur et le service puissent identifier le propriétaire du Todo.

## Fichiers concernés

- `src/common/middlewares/auth.middleware.ts` : lecture et vérification du JWT, validation de `userId`, injection dans `request`.
- `src/todo/todo.module.ts` : enregistrement du middleware sur `TodoController`.
- `src/todo/todo.controller.ts` : récupération de `req.userId` et transmission au service pour les opérations qui nécessitent le contrôle du propriétaire.
- `src/todo/todo.service.ts` : association du Todo au `userId` lors de la création et vérification du propriétaire avant modification ou suppression.
- `src/todo/entities/todo.entity.ts` : champ `userId` qui identifie le propriétaire du Todo.

## Fonctionnement du middleware

1. Le client envoie le JWT dans le header `auth-user`.
2. `AuthMiddleware` vérifie que le header existe et contient une seule valeur.
3. `verify()` de `jsonwebtoken` vérifie la signature et la validité du JWT avec `JWT_SECRET`.
4. Le middleware vérifie que le payload contient un `userId` valide, entier et strictement positif.
5. Le `userId` est ajouté à la requête (`req.userId`), puis `next()` autorise la poursuite du traitement.
6. Si le header est absent, si le JWT est invalide ou si `userId` est absent/invalide, le middleware renvoie une réponse HTTP `401` avec un message JSON.

La clé utilisée est `process.env.JWT_SECRET`. Le code possède aussi une valeur de secours de développement (`tp2-nestjs-secret-dev`) ; en dehors des tests locaux, il faut définir `JWT_SECRET` dans l'environnement et utiliser la même clé pour signer les tokens.

## Enregistrement et routes concernées

Dans `TodoModule`, `AuthMiddleware` est appliqué à `TodoController`.

La route `POST /todos/test-without-database` est explicitement exclue du middleware, car elle simule une création sans persistance. Les autres routes du contrôleur sont soumises à la vérification du token.

## Utilisation de `userId` pour protéger les Todos

Le contrôleur doit récupérer l'identifiant injecté avec `@Req()` puis le transmettre au service :

- `POST /todos` : transmettre `userId` à `addTodo()` afin d'enregistrer le créateur dans `TodoEntity.userId`.
- `PATCH /todos/:id` : transmettre `userId` à `updateTodo()`.
- `DELETE /todos/:id` : transmettre `userId` à `deleteTodo()`.
- `DELETE /todos/:id/soft` : transmettre `userId` à `softDeleteTodo()`.
- `PATCH /todos/:id/restore` : transmettre `userId` à `restoreTodo()`.

Dans le service, la vérification se fait en deux temps :

1. rechercher le Todo par son identifiant ; s'il n'existe pas, renvoyer `404 Not Found` ;
2. comparer `todo.userId` avec le `userId` issu du token ; s'ils sont différents, renvoyer `403 Forbidden`.

La suppression temporaire utilise `softDelete()`. La restauration recherche aussi les éléments supprimés avec `withDeleted: true`, puis vérifie le propriétaire avant `restore()`.

## Préparer les tests

Démarrer l'application, puis générer deux JWT de test contenant chacun un `userId` différent. Exemple avec la clé de développement utilisée par défaut dans le middleware :

```bash
node -e "const jwt=require('jsonwebtoken'); console.log(jwt.sign({userId:1}, 'tp2-nestjs-secret-dev', {expiresIn:'1h'}))"
node -e "const jwt=require('jsonwebtoken'); console.log(jwt.sign({userId:2}, 'tp2-nestjs-secret-dev', {expiresIn:'1h'}))"
```

Si `JWT_SECRET` est défini dans l'environnement, signer les deux tokens avec cette valeur à la place de la clé de secours.

Dans Postman, ajouter le header suivant aux requêtes protégées :

| Key | Value |
|---|---|
| `auth-user` | Le JWT de l'utilisateur testé |
| `Content-Type` | `application/json` (pour les requêtes avec un body JSON) |

## Scénarios de test Postman

| N° | Requête / scénario | Résultat attendu |
|---:|---|---|
| 1 | `POST /todos` avec le token User 1 et un body contenant `name` et `description` | `201 Created` ; le Todo est associé à `userId = 1` |
| 2 | `PATCH /todos/:id` avec le token User 1 sur son Todo | `200 OK` ; le Todo est modifié |
| 3 | `PATCH /todos/:id` avec le token User 2 sur le Todo de User 1 | `403 Forbidden` ; aucune modification |
| 4 | `DELETE /todos/:id` avec le token User 2 sur le Todo de User 1 | `403 Forbidden` ; le Todo n'est pas supprimé |
| 5 | `DELETE /todos/:id` avec le token du propriétaire | `204 No Content` |
| 6 | `DELETE /todos/:id/soft` avec le token du propriétaire | `204 No Content` ; `deletedAt` est renseigné en base |
| 7 | `DELETE /todos/:id/soft` avec le token d'un autre utilisateur | `403 Forbidden` |
| 8 | `PATCH /todos/:id/restore` avec le token du propriétaire, après soft delete | `200 OK` ; `deletedAt` redevient `NULL` |
| 9 | `PATCH /todos/:id/restore` avec le token d'un autre utilisateur | `403 Forbidden` |
| 10 | Requête protégée sans header `auth-user` | `401 Unauthorized` |
| 11 | Requête protégée avec un JWT invalide ou sans `userId` | `401 Unauthorized` |
| 12 | Requête avec un identifiant de Todo inexistant | `404 Not Found` |

Pour vérifier le soft delete dans la base, consulter la ligne correspondante : `deletedAt` doit contenir une date après la suppression temporaire, puis être `NULL` après restauration.





