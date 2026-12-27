# EventHub – Catalogue d'événements

## 1. Description du projet

EventHub est une application web développée avec Angular 21. Elle permet aux étudiants de consulter les événements organisés par une association étudiante : ateliers, conférences et compétitions sportives.

L'application permet de :
- Consulter la liste des événements.
- Filtrer les événements par catégorie.
- Consulter les détails d'un événement.
- Ajouter et retirer des événements des favoris.
- Consulter le nombre total de favoris.

Le projet est réalisé exclusivement côté client. Les données sont définies dans le code TypeScript. Aucune API ni base de données n'est utilisée.

## 2. Technologies et versions utilisées
## Technologies et versions utilisées

- Angular : 21.2.28
- Angular CLI : 21.2.34
- Angular Build : 21.2.34
- Node.js : 22.23.5
- npm : 11.21.3
- TypeScript : 5.9.3
- RxJS : 7.8.2
- HTML5
- CSS3

## 3. Installation du projet

Cloner le dépôt :

```bash
git clone URL_DU_DEPOT
```

Accéder au projet :

```bash
cd eventhub-safa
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
Affiche la liste des événements. Il gère les Signals, le filtre par catégorie et les favoris.

### EventCard
Affiche les informations d'un événement. Il reçoit les données avec input() et transmet les actions de favoris avec output().

### EventDetails
Affiche les informations détaillées d'un événement à partir de son identifiant.

### About
Présente l'application. Ce composant est chargé avec Lazy Loading.

### NotFound
Affiche un message lorsque l'utilisateur accède à une URL inexistante.

## 5. Fonctionnalités réalisées

- Affichage de six événements.
- Trois catégories : Atelier, Conférence et Sport.
- Deux événements gratuits.
- Filtrage par catégorie.
- Gestion des favoris.
- Compteur automatique des favoris.
- Affichage conditionnel avec @if et @else.
- Affichage de la liste avec @for et @empty.
- Utilisation des Angular Signals.
- Communication parent/enfant avec input() et output().
- Navigation avec Angular Router.
- Affichage des détails par identifiant.
- Gestion des routes inconnues.
- Lazy Loading de la page About.
- Interface responsive pour ordinateur et téléphone.

## 6. Routes

| URL | Description |
|---|---|
| /events | Catalogue des événements |
| /events/:id | Détails d'un événement |
| /about | Présentation de l'application |
| ** | Page introuvable |
## 7. Captures d'écran

### Liste des événements

![Events](https://raw.githubusercontent.com/safabaalouch/eventhub-angular21-baalouch-safa/main/src/events.png)

### Détails d'un événement

![Details](https://raw.githubusercontent.com/safabaalouch/eventhub-angular21-baalouch-safa/main/src/details.png)

