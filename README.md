# SantéMada – Plateforme Nationale de Santé Numérique

## 1. Présentation du projet

**SantéMada** est une plateforme numérique de santé conçue pour faciliter l'accès aux services sanitaires à Madagascar. Elle a pour objectif de centraliser les informations relatives aux patients, aux professionnels de santé et aux établissements sanitaires au sein d'un système informatique unique.

La plateforme vise à simplifier les interactions entre les patients et les professionnels de santé grâce à des services numériques permettant notamment la recherche de médecins, la prise de rendez-vous et la gestion des informations personnelles.

Ce projet s'inscrit dans une démarche de transformation numérique du secteur de la santé à Madagascar.

## 2. Objectifs du projet

- Faciliter l'accès aux informations sanitaires.
- Centraliser les données relatives aux patients, aux professionnels et aux établissements de santé.
- Simplifier la recherche de professionnels de santé selon leur spécialité et leur localisation.
- Permettre la prise et le suivi des rendez-vous médicaux.
- Proposer des espaces adaptés aux différents profils d'utilisateurs.
- Améliorer la gestion des activités des professionnels de santé.
- Assurer la sécurité et la confidentialité des données personnelles et médicales.

## 3. Fonctionnalités principales

### Espace patient
- Création de compte et authentification.
- Gestion du profil patient.
- Recherche de professionnels de santé.
- Consultation des informations des médecins.
- Prise et suivi des rendez-vous médicaux.
- Accès aux informations personnelles autorisées.

### Espace professionnel de santé
- Authentification sécurisée.
- Gestion du profil professionnel.
- Gestion de l'agenda et des rendez-vous.
- Consultation des informations des patients autorisés.
- Accès aux fonctionnalités selon les droits attribués.

### Espace administrateur
- Gestion des utilisateurs.
- Gestion des patients et des professionnels.
- Gestion des établissements sanitaires.
- Gestion des spécialités et des services.
- Suivi et administration de la plateforme.

## 4. Technologies utilisées

| Domaine | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Base de données | MySQL |
| API | API REST |
| Authentification | JSON Web Token (JWT) |
| Sécurité | Middleware et gestion des rôles |

## 5. Architecture technique

SantéMada repose sur une architecture client-serveur composée de trois éléments principaux :

- **Frontend :** interface utilisateur développée avec React.js.
- **Backend :** serveur développé avec Node.js et Express.js, chargé de gérer les traitements métier et les API.
- **Base de données :** MySQL, utilisée pour stocker et organiser les données de la plateforme.

Les échanges entre le frontend et le backend sont réalisés à travers des API REST. L'authentification repose sur des jetons JWT et un système de contrôle des accès selon les rôles des utilisateurs.

## 6. État d'avancement

Le projet est en cours de développement et de finalisation. Les travaux portent notamment sur :

- La finalisation des fonctionnalités frontend.
- L'amélioration et la vérification des API backend.
- La consolidation de l'authentification et de la gestion des autorisations.
- La vérification des échanges entre le frontend et le backend.
- Les tests fonctionnels et la correction des anomalies.

## 7. Objectif final

L'objectif final de SantéMada est de mettre à disposition une plateforme de santé numérique centralisée, évolutive et sécurisée, adaptée au contexte malgache, permettant d'améliorer l'accès aux services sanitaires et de contribuer à la modernisation du système de santé à Madagascar.