# 🌿 FloraDesk

**Application web de gestion d'une pépinière avec suivi météorologique.**

## 📌 Présentation du projet

FloraDesk est une application web qui permet de gérer facilement les plantes d'une pépinière. Elle offre un tableau de bord pour suivre les indicateurs principaux, un espace de gestion de l'inventaire et une section météo pour consulter les conditions météorologiques d'une ville.

## 🎯 Objectifs

- Faciliter la gestion quotidienne d'une pépinière.
- Organiser et suivre le stock des plantes.
- Simplifier l'ajout, la modification et la suppression des plantes.
- Consulter les informations météorologiques pour mieux adapter l'arrosage.

## ✨ Fonctionnalités principales

- **Tableau de bord :** affichage des statistiques et des indicateurs de stock.
- **Gestion de l'inventaire :** affichage des plantes disponibles.
- **Ajout de plantes :** formulaire avec validation des champs.
- **Modification et suppression :** gestion des informations des plantes.
- **Recherche et filtrage :** recherche par nom et filtrage par catégorie.
- **Tri :** classement des plantes selon différents critères.
- **Météo :** recherche d'une ville et affichage de la température, du vent et des précipitations.
- **Conseil d'arrosage :** recommandation selon les conditions météorologiques.
- **Gestion des erreurs :** affichage des messages et indicateurs de chargement.
- **Interface responsive :** adaptation aux différentes tailles d'écran.

## 🖥️ Captures d'écran

### Tableau de bord
![Dashboard](assets/images/screenshot-dashboard.png)

### Inventaire
![Inventaire](assets/images/screenshot-inventaire.png)

### Formulaire
![Formulaire](assets/images/screenshot-formulaire.png)

### Météo
![Météo](assets/images/screenshot-meteo.png)

## 🛠️ Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript (Vanilla JS)
- Vite
- JSON
- API Open-Meteo
- Git et GitHub

## 🚀 Installation et lancement

### Prérequis

- Node.js
- npm
- Git

### Étapes d'installation

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/benddri/FloraDesk.git
   ```

2. Accéder au dossier du projet :

   ```bash
   cd FloraDesk
   ```

3. Installer les dépendances :

   ```bash
   npm install
   ```

4. Lancer le serveur de développement :

   ```bash
   npm run dev
   ```

5. Ouvrir dans le navigateur l'adresse locale indiquée dans le terminal.

### Générer la version de production

```bash
npm run build
```

Les fichiers générés seront disponibles dans le dossier `dist/`.

## 🌐 Liens du projet

- **Application en ligne :** https://benddri.github.io/FloraDesk/
- **Dépôt GitHub :** https://github.com/benddri/FloraDesk
- **Présentation Canva :** https://canva.link/dymslz5qwnppllx

## 🌦️ API météo

L'application utilise l'API [Open-Meteo](https://open-meteo.com/) pour récupérer les données météorologiques. Aucune clé API n'est nécessaire.

---

**FloraDesk – Projet de développement web | 2026**