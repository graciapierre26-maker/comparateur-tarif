# Déploiement sécurisé Supabase + Vercel

## 1. Sécuriser le dépôt GitHub

Le dépôt doit être **privé**, car les premiers commits contenaient le catalogue historique. Avant toute utilisation réelle, rendre le dépôt privé et, si nécessaire, réécrire l’historique Git pour supprimer les anciens tarifs.

## 2. Créer le projet Supabase

1. Créer un projet dans Supabase, région européenne si possible.
2. Ouvrir **SQL Editor** et exécuter `supabase/schema.sql`.
3. Dans **Authentication**, désactiver les inscriptions publiques.
4. Créer le premier utilisateur dans Authentication.
5. Promouvoir ce premier utilisateur administrateur :

```sql
update public.profiles set role = 'admin' where id = '<UUID_UTILISATEUR>';
```

6. Déployer la fonction d’invitation :

```bash
supabase functions deploy invite-user
```

La variable `SUPABASE_SERVICE_ROLE_KEY` est fournie automatiquement aux Edge Functions Supabase. Elle ne doit jamais être ajoutée au dépôt ou au navigateur.

## 3. Migrer les données

Lancer l’application localement en mode administrateur, importer la sauvegarde JSON du catalogue, puis laisser la synchronisation envoyer les fournisseurs, produits et prix vers Supabase. Vérifier les nombres de lignes dans `products` et `supplier_prices` avant de supprimer une sauvegarde locale.

## 4. Déployer sur Vercel

1. Importer le dépôt GitHub dans Vercel.
2. Ajouter les variables de production :

```text
SUPABASE_URL=https://<projet>.supabase.co
SUPABASE_ANON_KEY=<clé anon publique>
```

3. Déployer. `vercel.json` applique les en-têtes de sécurité et le build retire les prix initiaux du bundle public.
4. Ajouter l’URL Vercel dans les URL autorisées de Supabase Auth.

## 5. Rôles

- `viewer` : consultation et comparaison, aucune écriture.
- `buyer` : catalogue, tarifs, analyses et historique.
- `admin` : fournisseurs, utilisateurs, rôles et toutes les fonctions acheteur.

## 6. Contrôles avant production

- dépôt GitHub privé ;
- inscription publique désactivée ;
- RLS activée sur toutes les tables ;
- aucun secret `service_role` dans Git ou Vercel côté navigateur ;
- test avec un compte de chaque rôle ;
- sauvegarde JSON initiale conservée dans un emplacement interne sécurisé ;
- frais de port et minimums confirmés pour chaque fournisseur.
