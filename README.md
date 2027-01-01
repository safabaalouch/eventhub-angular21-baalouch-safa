# EventHub – Catalogue d'événements

## 1. Description du projet

EventHub est une application web développée avec Angular 21. Elle permet aux étudiants de consulter et gérer les événements organisés par une association étudiante : ateliers, conférences et compétitions sportives.

L'application permet de :
- Consulter la liste des événements.
- Filtrer les événements par catégorie.
- Consulter les détails d'un événement.
- Ajouter et retirer des événements des favoris.
- Ajouter de nouveaux événements.
- Supprimer des événements.
- Consulter les statistiques des événements.

Le projet est réalisé exclusivement côté client. Les données sont gérées dans le code TypeScript à travers un service Angular. Aucune API ni base de données n'est utilisée.

## 2. Technologies et versions utilisées

- Angular : 21.2.28
- Angular CLI : 21.2.34
- Angular Build : 21.2.34
- Node.js : 22.23.5
- npm : 11.21.3
- TypeScript : 5.9.3
- RxJS : 7.8.2
- HTML5
- CSS3
- Angular Signals
- Reactive Forms
- Angular Router
- Git et GitHub

## 3. Installation du projet

Cloner le dépôt :

```bash
git clone https://github.com/safabaalouch/eventhub-angular21-baalouch-safa.git
```

Accéder au projet :

```bash
cd eventhub-angular21-baalouch-safa
```

Installer les dépendances :

```bash
npm install
```

Lancer l'application :

```bash
ng serve
```

Ouvrir le navigateur :

http://localhost:4200

## 4. Structure des composants

### Header
Affiche le titre EventHub et le menu de navigation entre les pages.

### EventList
Affiche la liste des événements. Il gère le filtre par catégorie, les favoris et la suppression des événements.

### EventCard
Affiche les informations d'un événement. Il reçoit les données avec `input()` et transmet les actions avec `output()`.

### EventDetails
Affiche les informations détaillées d'un événement à partir de son identifiant.

### EventForm
Permet d'ajouter un nouvel événement avec un formulaire réactif et des validations.

### EventService
Centralise les données des événements et des favoris. Il utilise les Signals pour gérer l'état de l'application.

### About
Présente l'application. Ce composant est chargé avec Lazy Loading.

### NotFound
Affiche un message lorsque l'utilisateur accède à une URL inexistante.

## 5. Fonctionnalités réalisées

### Partie 1 : Catalogue d'événements

- Affichage de six événements.
- Trois catégories : Atelier, Conférence et Sport.
- Deux événements gratuits.
- Filtrage par catégorie.
- Gestion des favoris.
- Compteur automatique des favoris.
- Affichage conditionnel avec `@if` et `@else`.
- Affichage de la liste avec `@for` et `@empty`.
- Utilisation des Angular Signals.
- Communication parent/enfant avec `input()` et `output()`.
- Navigation avec Angular Router.
- Affichage des détails par identifiant.
- Gestion des routes inconnues.
- Lazy Loading de la page About.
- Interface responsive pour ordinateur et téléphone.

### Partie 2 : Gestion des événements

- Création d'un service `EventService` avec `providedIn: 'root'`.
- Centralisation des événements et des favoris dans le service.
- Utilisation de `signal()` et `asReadonly()`.
- Utilisation de `computed()` pour calculer les statistiques.
- Ajout d'un événement avec génération automatique de son identifiant.
- Suppression d'un événement avec confirmation.
- Suppression automatique d'un événement supprimé de la liste des favoris.
- Création d'un formulaire avec Reactive Forms.
- Validation des champs :
  - Titre obligatoire (5 à 50 caractères).
  - Catégorie obligatoire.
  - Date obligatoire.
  - Lieu obligatoire (minimum 3 caractères).
  - Prix supérieur ou égal à 0.
  - Description obligatoire (minimum 20 caractères).
- Réinitialisation du formulaire après l'ajout.
- Navigation vers la liste après l'ajout.

### Statistiques

- Nombre total d'événements.
- Nombre de favoris.
- Nombre d'événements gratuits.

Les statistiques sont mises à jour automatiquement grâce aux Angular Signals.

## 6. Routes

| URL | Description |
|---|---|
| `/events` | Catalogue des événements |
| `/events/add` | Ajouter un événement |
| `/events/:id` | Détails d'un événement |
| `/about` | Présentation de l'application |
| `**` | Page introuvable |

## 7. Captures d'écran

### Liste des événements

![Events](screenshots/events.png)

### Détails d'un événement

![Details](screenshots/details.png)

### Formulaire d'ajout

![Formulaire](screenshots/image.png)