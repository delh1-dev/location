## location

# Initialisation

- créer un readme
- initialiser un frontend
  - npm create vite@latest frontend - React - TypeScript - ESLint - Installer et démarrer : Y
  - nettoyer le repo créé
  - supprimer frontend/src/\*.css
  - supprimer les -appels au css dans frontend/src/\*.tsx
  - vider le fichier frontend/src/App.tsx
  - supprimer dossier frontend/src/assets
  - supprimer frontend/public/icons.svg
- initialiser un backend
  - cloner le template Express TypeScript du formateur dans le dossier backend
  - supprimer le dossier caché backend/.git
  - npm install
  - copier .env.sample en .env et définir API_PORT
  - supprimer la route /pokemon dans backend/src/index.ts
  - ajouter une route de test sur /
  - npm run dev pour vérifier que le serveur démarre
- créer le repo GitHub "location" et le lier (git init, git remote add origin)
- utiliser le git workflow (main < dev < features)

le suget

- initialiser une bdd PostgreSQL
  - create database machin
  - create table character

- lier le backend à la bdd
  - package pg et @types/pg
  - environnement (dotnev)
  - crée la connexion
  - crée la premier requete
- lier le frontend au backend
  - useEffect, useState
  - créer un type Ts custum
  - fetch
  - .map

- afficher un seul tuple de ma base
- [bdd] une requete SQL
- [backend] une nouvelle route GET/voitures/:id
- [frontend]
  - une nouvelle page
  - un composant
  - react-router
  - main.tsx browserRouter
  - App.tsx
  - un bouton "supprimer"
  - ajouter une confirmation
  - ajouter des toasts
  - supprimer un article
- créer un log
- [sql] requete d'insertion
- [back] nouvelle route
  - utilisation de req.body
  - ajout de app.use(json())
  - ATTENTION AUX INJECTIONS SQL
- [front] formulaire
  - créer nouvelle page
  - update menu navigation
  - créer formulaire
    - onSubmit
    - FormData
    - fetch

- Header
  - le header le Logo et menu de navigationdans et button de connexion
- bannier
  - la bannière affiche une grande image avec une Ferrari et le Colisée, le titre avec un drapeau italien, et une barre de recherche pour trouver une voiture
- contenu principal
  - chaque carte affiche l'image de la voiture, son prix par jour et un bouton pour la louer et les avantages du service
  - La page de réservation affiche les informations de la voiture choisie et un formulaire à remplir et le button pour confirmer
- footer
  - le footer contient le logo, les informations de contact, les liens vers les réseaux sociaux et le copyright
- page login
  - formulaire avec email, mot de passe et bouton de connexion
-
- créer un PBacklog
- créer un SBacklog
