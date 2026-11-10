# TP2 – Gestionnaire de CV : Partie Base de Données (CRUD)

## 1. Objectif

L'objectif de cette partie est de réaliser un petit gestionnaire de CV avec NestJS et TypeORM.

Le travail consiste à :
- Créer les modules, contrôleurs et services nécessaires.
- Définir les entités et leurs relations.
- Connecter l'application à une base de données MySQL.
- Implémenter les opérations CRUD (Create, Read, Update, Delete).
- Factoriser le code afin d'éviter les répétitions.

## 2. Technologies utilisées

- NestJS : framework backend.
- TypeORM : ORM pour gérer les entités et les relations.
- MySQL : système de gestion de base de données.
- class-validator : validation des données envoyées.
- bcrypt : hachage des mots de passe.
- Postman : test des API REST.

## 3. Modélisation des entités

Le gestionnaire contient trois entités principales :

### User

Représente un utilisateur de l'application.

Attributs :
- id
- username
- email
- password

### Cv

Représente le CV d'un utilisateur.

Attributs :
- id
- name
- firstname
- age
- cin
- job
- path

### Skill

Représente une compétence.

Attributs :
- id
- designation

## 4. Relations entre les entités

Deux relations sont définies :

### User – Cv : OneToMany / ManyToOne

- Un utilisateur peut posséder plusieurs CV.
- Un CV appartient à un seul utilisateur.

### Cv – Skill : ManyToMany

- Un CV peut contenir plusieurs compétences.
- Une compétence peut être associée à plusieurs CV.

Ces relations sont définies avec les décorateurs TypeORM :
`@OneToMany`, `@ManyToOne`, `@ManyToMany` et `@JoinTable`.

## 5. Configuration de la base de données

La connexion à MySQL est configurée avec TypeORM.

Base de données utilisée : `tp1_nestjs`

Les entités `User`, `Cv` et `Skill` sont enregistrées dans la configuration TypeORM.

L'option `synchronize: true` permet de synchroniser automatiquement les tables avec les entités pendant le développement.

## 6. Organisation des modules

Trois modules NestJS sont créés :

- **UserModule** : gestion des utilisateurs.
- **CvModule** : gestion des CV.
- **SkillModule** : gestion des compétences.

Chaque module contient :
- Une entité.
- Un DTO de création.
- Un DTO de modification.
- Un service.
- Un contrôleur.

## 7. Opérations CRUD

Les opérations CRUD sont implémentées dans les services et exposées à travers les contrôleurs.

### User

| Méthode HTTP | Route | Opération |
|---|---|---|
| POST | `/user` | Créer un utilisateur |
| GET | `/user` | Récupérer tous les utilisateurs |
| GET | `/user/:id` | Récupérer un utilisateur |
| PATCH | `/user/:id` | Modifier un utilisateur |
| DELETE | `/user/:id` | Supprimer un utilisateur |

### Skill

| Méthode HTTP | Route | Opération |
|---|---|---|
| POST | `/skill` | Créer une compétence |
| GET | `/skill` | Récupérer toutes les compétences |
| GET | `/skill/:id` | Récupérer une compétence |
| PATCH | `/skill/:id` | Modifier une compétence |
| DELETE | `/skill/:id` | Supprimer une compétence |

### Cv

| Méthode HTTP | Route | Opération |
|---|---|---|
| POST | `/cv` | Créer un CV |
| GET | `/cv` | Récupérer tous les CV |
| GET | `/cv/:id` | Récupérer un CV |
| PATCH | `/cv/:id` | Modifier un CV |
| DELETE | `/cv/:id` | Supprimer un CV |

## 8. Validation des données

Les DTO sont utilisés pour définir les données acceptées par les API.

Les décorateurs de `class-validator` permettent notamment de vérifier :
- Les chaînes de caractères.
- Les adresses e-mail.
- Les champs obligatoires.
- Les nombres entiers.
- Les identifiants des relations.

Un `ValidationPipe` global est configuré dans `main.ts` avec :
- `whitelist: true` pour supprimer les propriétés non déclarées et non validées dans les DTO.
- `transform: true` pour transformer les données lorsque cela est nécessaire.

## 9. Sécurisation des mots de passe

Les mots de passe des utilisateurs sont hachés avec **bcrypt** avant leur enregistrement dans MySQL.

Le hachage est réalisé avec `bcrypt.hash()` et un coût de calcul de 10.

La vérification d'un mot de passe peut être réalisée avec `bcrypt.compare()`.

Les mots de passe ne doivent pas être exposés dans les réponses de l'API.

## 10. Factorisation du code

Afin d'éviter les répétitions, certaines opérations sont réutilisées dans les services.

Par exemple, la méthode `findOne()` :
- Recherche une entité à partir de son identifiant.
- Vérifie si elle existe.
- Déclenche une `NotFoundException` si elle n'existe pas.

Cette méthode est ensuite réutilisée dans `update()` et `remove()`.

Les DTO de modification utilisent également `PartialType` pour reprendre les propriétés et validations du DTO de création en les rendant facultatives.

## 11. Tests avec Postman

Les API des trois ressources sont testées avec Postman.

Les tests comprennent :
- La création d'un utilisateur, d'une compétence et d'un CV.
- La récupération de toutes les ressources.
- La récupération d'une ressource par son identifiant.
- La modification d'une ressource.
- La suppression d'une ressource.
- La vérification des relations entre les utilisateurs, les CV et les compétences.
- La vérification du hachage des mots de passe dans MySQL.

Pour créer un CV, il faut fournir l'identifiant d'un utilisateur existant et, si nécessaire, les identifiants des compétences à associer.

## 12. Conclusion

Cette partie permet de mettre en pratique la création d'une API REST avec NestJS et TypeORM, la modélisation des entités, la gestion des relations entre les tables MySQL et l'implémentation des opérations CRUD.

Elle permet également d'utiliser les DTO, la validation des données, le hachage des mots de passe et la factorisation du code.