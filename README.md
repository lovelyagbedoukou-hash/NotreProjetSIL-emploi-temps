# NotreProjetSIL-emploi-temps

## 1. Présentation du projet

NotreProjetSIL-emploi-temps est un projet réalisé dans le cadre du cours de Génie Logiciel. Il a pour objectif de proposer une plateforme permettant aux étudiants de consulter plus facilement les informations relatives à leur emploi du temps universitaire.

## 2. Fonctionnalités

La version actuelle comprend :

- Une page d'accueil présentant le projet.
- Un formulaire de connexion avec validation des champs.
- Une page profil étudiant.
- Un menu de navigation commun.
- Un pied de page commun.
- Une page d'erreur 404.
- Une interface adaptée aux ordinateurs et aux téléphones.

**Remarque :** le formulaire de connexion réalise une validation des champs, mais ne dispose pas encore d'un système d'authentification réel.

## 3. Technologies utilisées

- HTML5 : structure des pages.
- CSS3 : mise en forme et design.
- JavaScript : validation du formulaire et chargement des composants.
- Git : gestion des versions.
- GitHub : hébergement du projet et collaboration.

## 4. Installation et utilisation

1. Cloner le dépôt :

```bash
git clone https://github.com/lovelyagbedoukou-hash/NotreProjetSIL-emploi-temps.git
```

2. Entrer dans le dossier du projet :

```bash
cd NotreProjetSIL-emploi-temps
```

3. Démarrer un serveur local avec Python :

```bash
py -m http.server 8000
```

4. Ouvrir le navigateur à l'adresse :

`http://localhost:8000/src/views/home.html`

Aucune installation supplémentaire n'est nécessaire pour consulter le projet.

## 5. Structure du projet

```text
NotreProjetSIL-emploi-temps/
├── config/
├── docs/
│   ├── organisation.md
│   └── workflow-git.md
├── public/
│   ├── css/
│   │   ├── 404.css
│   │   ├── footer.css
│   │   ├── home.css
│   │   ├── login.css
│   │   ├── navbar.css
│   │   └── profile.css
│   ├── images/
│   └── js/
│       ├── components.js
│       ├── login.js
│       └── navbar.js
├── src/
│   ├── controllers/
│   ├── models/
│   └── views/
│       ├── 404.html
│       ├── footer.html
│       ├── home.html
│       ├── login.html
│       ├── navbar.html
│       └── profile.html
├── tests/
├── .gitignore
├── LICENSE
└── README.md
```

## 6. Gestion du projet

Le projet utilise Git et GitHub pour le suivi des modifications et le travail collaboratif.

Les fonctionnalités sont développées dans des branches distinctes avant leur intégration dans la branche principale à l'aide des Pull Requests.

## 7. État du projet

Le projet dispose actuellement de ses principales pages HTML, de leurs feuilles de style et des scripts JavaScript nécessaires à la navigation et à la validation du formulaire.

Le développement pourra être poursuivi avec l'ajout d'un système d'authentification réel et de fonctionnalités dynamiques liées aux emplois du temps étudiants.