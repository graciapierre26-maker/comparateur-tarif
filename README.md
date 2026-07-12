# PPG Comparateur achats

Application interne de comparaison de prix fournisseurs.

## Fonctionnalités

- Import de bons de commande PDF au format Loudet.
- Extraction des colonnes `Notre réf.` et `Qté` sur toutes les pages.
- Comparaison PPG Direct, Promopaint et Colorbox.
- Exclusion des paniers incomplets du classement global.
- Modification et ajout de références et tarifs.
- Sauvegarde locale du catalogue dans le navigateur.
- Import/export du catalogue et export des résultats.

## Lancer l'application

Depuis ce dossier :

```powershell
python -m http.server 8080
```

Puis ouvrez http://localhost:8080. Un serveur local est préférable à l'ouverture directe de `index.html` pour l'import PDF.

## Données

- `assets/data/catalogue.js` contient le catalogue initial.
- Les changements sont enregistrés dans le `localStorage` du navigateur.
- L'export JSON permet de sauvegarder ou transférer les tarifs.

## Publication GitHub Pages

Dans les paramètres du dépôt GitHub, activez **Pages**, choisissez **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`.

## Structure

```text
ppg-comparateur/
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── data/catalogue.js
│   └── js/app.js
├── .gitignore
└── README.md
```
