#  FloraDesk

**FloraDesk est une application web pour gérer une pépinière et consulter la météo.**

##  Présentation

J'ai réalisé ce projet pour faciliter la gestion des plantes dans une pépinière.

L'application permet d'ajouter des plantes, de modifier leurs informations, de les supprimer et de consulter les informations météorologiques d'une ville.

##  Objectifs

- Organiser les plantes dans un seul endroit.
- Suivre les quantités et les prix.
- Faciliter la gestion des plantes.
- Consulter la météo pour avoir une idée sur les besoins en arrosage.

##  Fonctionnalités

- **Tableau de bord :** afficher les statistiques principales.
- **Inventaire :** afficher la liste des plantes.
- **Ajouter une plante :** ajouter une nouvelle plante avec un formulaire.
- **Modifier une plante :** changer les informations d'une plante.
- **Supprimer une plante :** retirer une plante de la liste.
- **Recherche :** chercher une plante par son nom.
- **Filtres :** filtrer les plantes par catégorie.
- **Tri :** trier les plantes selon le nom, le prix ou la quantité.
- **Météo :** rechercher une ville et afficher sa température, le vent et les précipitations.
- **Conseil d'arrosage :** afficher un conseil selon la météo.
- **Gestion des erreurs :** afficher des messages en cas de problème.
- **Responsive :** utiliser l'application sur différents écrans.

##  Captures d'écran

### Tableau de bord
![Dashboard](assets/images/screenshot-dashboard.png)

### Inventaire
![Inventaire](assets/images/screenshot-inventaire.png)

### Formulaire
![Formulaire](assets/images/screenshot-formulaire.png)

### Météo
![Météo](assets/images/screenshot-meteo.png)

##  Structure du projet

Voici comment les fichiers du projet sont organisés :

```text
FloraDesk/
│
├── assets/
│   └── images/
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── affichage.js
│   ├── crud.js
│   ├── validation.js
│   ├── dashboard.js
│   ├── filtres.js
│   └── meteo.js
│
├── index.html
├── plants.json
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

##  Technologies utilisées

- HTML
- Tailwind CSS
- JavaScript (Vanilla JS)
- Vite
- JSON
- API Open-Meteo
- Git et GitHub

##  Installation et lancement

Pour lancer le projet sur votre ordinateur, suivez ces étapes :

**1. Cloner le projet :**

```bash
git clone https://github.com/benddri/FloraDesk.git
```

**2. Entrer dans le dossier :**

```bash
cd FloraDesk
```

**3. Installer les dépendances :**

```bash
npm install
```

**4. Lancer le projet :**

```bash
npm run dev
```

**5.** Ouvrir dans le navigateur l'adresse affichée dans le terminal.

### Générer la version de production

```bash
npm run build
```

Les fichiers générés seront dans le dossier `dist/`.

##  Liens du projet

- **Application en ligne :** https://benddri.github.io/FloraDesk/
- **Dépôt GitHub :** https://github.com/benddri/FloraDesk
- **Présentation Canva :** https://canva.link/bv6jx0ok8n0qxm7

##  API météo

Pour la météo, j'ai utilisé l'API [Open-Meteo](https://open-meteo.com/).

Elle permet de récupérer les informations météorologiques sans avoir besoin d'une clé API.

---

**FloraDesk – Projet de développement web | 2026**