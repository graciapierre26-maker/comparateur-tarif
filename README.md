# OptiAchats

Application interne sécurisée de comparaison de tarifs et d’optimisation de commandes fournisseurs.

## Fonctions principales

- lecture des bons de commande PDF Loudet, Excel, CSV et TXT ;
- écran de validation des références et quantités avant calcul ;
- catalogue éditable, recherche, doublons et prix manquants ;
- fournisseurs dynamiques avec franco en montant ou poids, frais de port et minimum de commande ;
- trois scénarios : prix minimum, meilleur compromis et panier complet unique ;
- plan d’achat détaillé : produits et quantités à commander chez chaque fournisseur ;
- import tarifaire Excel/CSV avec aperçu avant validation, sauvegarde JSON et exports CSV/PDF ;
- historique des analyses et journal des modifications ;
- Supabase Auth, rôles, RLS et invitations administrateur ;
- build sécurisé pour Vercel.

## Développement local

```powershell
npm run serve
```

Ouvrir `http://localhost:8080`. Sans configuration Supabase, l’application fonctionne en mode local avec `localStorage`.

## Tests et build

```powershell
npm test
npm run build
```

Le build est généré dans `dist/`. Si `SUPABASE_URL` est défini, le catalogue initial est retiré du bundle de production et les données doivent provenir de Supabase.

## Structure

```text
assets/js/app.js             interface
assets/js/state.js           état local et migration
assets/js/order-parser.js    PDF, Excel, CSV et TXT
assets/js/optimizer.js       moteur multi-scénarios
assets/js/supabase-client.js authentification et synchronisation
assets/data/initial-data.js  données de démonstration locale
supabase/schema.sql          tables, rôles et RLS
supabase/functions/          invitation sécurisée
scripts/build.mjs            build Vercel
```

Consultez [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) pour Supabase et Vercel.
