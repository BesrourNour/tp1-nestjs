# TP2 – Gestionnaire de CV : Seed de la Base de Données

## 1. Objectif

L'objectif de cette partie est d'automatiser le remplissage de la base de données MySQL avec des données de test à l'aide de seeders développés avec NestJS.

Le travail consiste à :
- Générer automatiquement des utilisateurs, des compétences et des CV.
- Utiliser des données fictives pour alimenter la base de données.
- Respecter les relations entre les différentes entités.
- Simplifier la préparation de la base de données pour les tests.

## 2. Technologies utilisées

- **NestJS** : framework backend.
- **TypeORM** : gestion des entités et des relations avec MySQL.
- **MySQL** : système de gestion de la base de données.
- **@ngneat/falso** : bibliothèque de génération de données fictives.
- **ts-node** : exécution directe des fichiers TypeScript.

## 3. Bibliothèque de génération de données fictives

La bibliothèque `@ngneat/falso` permet de générer automatiquement des données aléatoires et réalistes, sans avoir à les saisir manuellement.

### Installation

```bash
npm install @ngneat/falso
```

### Fonctions utilisées

| Fonction | Utilisation |
|---|---|
| `randFullName()` | Générer un nom complet pour les utilisateurs. |
| `randFirstName()` | Générer un prénom pour les CV. |
| `randLastName()` | Générer un nom pour les CV. |
| `randJobTitle()` | Générer un intitulé de poste. |
| `randNumber()` | Générer un âge, un CIN ou un index aléatoire. |

Ces fonctions sont principalement utilisées dans les seeders des utilisateurs et des CV. Les compétences sont définies à partir d'une liste prédéfinie.

## 4. Organisation des seeders

Les seeders sont regroupés dans le dossier `src/commands/` :

```text
src/
└── commands/
    ├── user.seeder.ts
    ├── skill.seeder.ts
    ├── cv.seeder.ts
    └── main.seeder.ts
```

Chaque fichier possède un rôle précis :

- **user.seeder.ts** : génération et insertion des utilisateurs.
- **skill.seeder.ts** : génération et insertion des compétences.
- **cv.seeder.ts** : génération des CV et établissement de leurs relations.
- **main.seeder.ts** : initialisation de l'application NestJS et orchestration des trois seeders.

Cette organisation sépare la logique de génération des données de leur exécution globale.

## 5. Seeder des utilisateurs

Le fichier `user.seeder.ts` permet de générer **10 utilisateurs**.

Les données générées comprennent :
- Un nom d'utilisateur fictif.
- Une adresse e-mail avec un identifiant spécifique au seeder.
- Un mot de passe de test.

Les utilisateurs sont créés à l'aide de `UserService`.

## 6. Seeder des compétences

Le fichier `skill.seeder.ts` permet d'insérer **15 compétences prédéfinies**, notamment :

- JavaScript
- TypeScript
- Node.js
- NestJS
- Angular
- React
- Python
- Java
- SQL
- MySQL
- MongoDB
- Docker
- Git
- Linux
- C++

Les compétences sont créées à l'aide de `SkillService`.

## 7. Seeder des CV

Le fichier `cv.seeder.ts` permet de générer **20 CV** avec des données fictives.

Les informations générées comprennent :
- Nom et prénom.
- Âge.
- CIN.
- Poste occupé ou recherché.
- Chemin du fichier PDF.
- Utilisateur associé.
- Compétences associées.

La génération utilise `@ngneat/falso` pour produire des données aléatoires.

Chaque CV est associé à un utilisateur existant et à un ensemble de compétences sélectionnées aléatoirement (entre 2 et 5).

Les relations sont établies à l'aide de `CvService`.

## 8. Exécution des seeders

### Prérequis

Avant de lancer les seeders, il faut :
- Installer les dépendances du projet.
- Démarrer le serveur MySQL.
- Vérifier la configuration de connexion à la base de données.
- S'assurer que la base `tp1_nestjs` est disponible.

### Installation des dépendances

```bash
npm install
```

### Génération des données

Le fichier `main.seeder.ts` centralise l'exécution des trois seeders.

La commande suivante permet de lancer l'ensemble du processus :

```bash
npm run seed:cvs
```

Le script `seed:cvs` dans `package.json` exécute `main.seeder.ts`.

L'exécution suit cet ordre :

1. Génération des utilisateurs.
2. Génération des compétences.
3. Génération des CV et de leurs relations.

L'application est initialisée avec `NestFactory.createApplicationContext(AppModule)`, sans démarrer le serveur HTTP.

Les services nécessaires sont récupérés à l'aide de `app.get()`. Une fois le traitement terminé, le contexte NestJS est fermé automatiquement avec `app.close()`.

## 9. Vérification dans MySQL

Après l'exécution, les données peuvent être vérifiées avec les requêtes SQL suivantes :

```sql
USE tp1_nestjs;

SELECT COUNT(*) FROM user;
SELECT COUNT(*) FROM skill;
SELECT COUNT(*) FROM cv;
```

Si la base était initialement vide, les résultats attendus sont :

| Table | Nombre d'enregistrements |
|---|---:|
| User | 10 |
| Skill | 15 |
| Cv | 20 |

Les CV peuvent également être consultés pour vérifier leurs associations avec les utilisateurs et les compétences.

## 10. Conclusion

Cette partie permet d'automatiser le remplissage de la base de données avec des données fictives tout en respectant les relations entre les entités.

La séparation des responsabilités entre les différents seeders facilite l'organisation du code, tandis que `main.seeder.ts` centralise leur exécution.

L'utilisation de seeders facilite ainsi les tests de l'application et permet de disposer rapidement d'un jeu de données cohérent pour le développement.
