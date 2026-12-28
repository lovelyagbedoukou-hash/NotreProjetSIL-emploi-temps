\# Workflow Git et GitHub



&#x20;1. Objectif



Git et GitHub sont utilisés pour gérer les versions du projet et faciliter le travail collaboratif.

&#x20;2. Les branches

La branche `main` contient la version principale du projet.



Les branches `feature` servent à développer séparément les nouvelles fonctionnalités sans modifier directement la branche principale.



Exemple :

\- `feature/page-acceuil` : développement de la page d'accueil.

\- `feature/documentation-structure` : documentation et organisation du projet.



&#x20;3. Les étapes de travail



1\. Créer ou sélectionner une branche de travail.

2\. Modifier ou ajouter les fichiers nécessaires.

3\. Vérifier les modifications avec `git status`.

4\. Préparer les fichiers avec `git add`.

5\. Enregistrer les modifications avec `git commit`.

6\. Envoyer la branche sur GitHub avec `git push`.

7\. Créer une Pull Request.

8\. Examiner les modifications avant de les fusionner dans `main`.



&#x20;4. Gestion des conflits



Un conflit peut apparaître lorsque plusieurs personnes modifient les mêmes parties d'un fichier.



Pour le résoudre, il faut examiner les modifications, choisir le contenu à conserver, corriger le fichier, puis enregistrer la résolution dans un nouveau commit.



&#x20;5. Bonnes pratiques



\- Utiliser des noms de branches clairs.

\- Faire des commits réguliers avec des messages explicites.

\- Vérifier les modifications avant de les envoyer.

\- Ne pas développer directement sur `main`.

\- Examiner les Pull Requests avant les fusions.

