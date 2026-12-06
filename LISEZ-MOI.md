# Heures de trajet : version installable (PWA)

Pas d'APK ici. Vous mettez ces fichiers sur internet, puis vous « installez » la page depuis Chrome.
Les pointages restent dans le navigateur du téléphone et ne sont envoyés nulle part.

## Contenu du dossier

- `index.html` : l'appli complète
- `manifest.webmanifest` : nom, couleurs et icônes de l'appli installée
- `sw.js` : permet d'utiliser l'appli sans réseau
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` : icônes

Gardez tous ces fichiers ensemble, au même niveau (pas de sous-dossier).

## 1. Mettre les fichiers en ligne avec GitHub Pages (gratuit)

1. Créez un compte sur https://github.com si vous n'en avez pas.
2. Cliquez sur **+** en haut à droite, puis **New repository**.
   - Nom : `heures-trajet` (lettres minuscules, sans espace ni accent)
   - Visibilité : **Public** (obligatoire pour Pages gratuit)
   - Cliquez sur **Create repository**
3. Sur la page du dépôt vide, cliquez sur le lien **uploading an existing file**.
4. Glissez **les 7 fichiers** du dossier (pas le dossier lui-même) dans la zone, puis cliquez sur **Commit changes**.
5. Allez dans **Settings > Pages**.
   - **Source** : *Deploy from a branch*
   - **Branch** : `main`, dossier `/ (root)`, puis **Save**
6. Attendez 1 à 2 minutes, puis rechargez la page Pages. L'adresse s'affiche :
   `https://VOTRE-PSEUDO.github.io/heures-trajet/`

Le dépôt est public : n'importe qui connaissant l'adresse peut voir **la page**. Elle ne contient aucune donnée personnelle. Vos pointages ne sont pas dans le dépôt, uniquement dans votre navigateur.

## 2. Installer sur le téléphone

1. Ouvrez l'adresse dans **Chrome**.
2. Menu **⋮** > **Ajouter à l'écran d'accueil** (ou **Installer l'application**).
3. Confirmez. L'icône « Trajets » apparaît sur l'écran d'accueil.
4. Ouvrez-la **une première fois avec du réseau** : c'est là qu'elle se met en cache pour marcher ensuite hors connexion.

## 3. Vérifier

- Faites un pointage, fermez l'appli, rouvrez-la : l'heure doit rester.
- Passez en mode avion et rouvrez l'appli : elle doit s'afficher et accepter un pointage.
- Testez **Exporter tout l'historique (CSV)** : un fichier se télécharge.

## 4. Mettre à jour plus tard

1. Remplacez `index.html` dans le dépôt GitHub (bouton **Add file > Upload files**, mêmes noms de fichiers).
2. Dans `sw.js`, changez `heures-trajet-v1` en `heures-trajet-v2` (puis `v3`, etc.), pour que le téléphone abandonne l'ancienne copie en cache.
3. Rouvrez l'appli avec du réseau. Fermez-la et rouvrez-la une seconde fois si l'ancienne version s'affiche encore.

Vos pointages sont conservés, car ils sont stockés à part du code.

## À savoir sur vos données

- Elles sont stockées dans Chrome, pour cette adresse précise. **Vider les données de Chrome pour ce site, ou désinstaller l'appli, les efface.**
- Les pointages faits dans l'appli installée et ceux faits dans un onglet Chrome de la même adresse sont communs.
- Un autre téléphone ou un PC n'aura pas vos pointages. Pour les transférer : **Exporter** sur l'un, **Importer un CSV** sur l'autre.
- Exportez le CSV en fin de mois. C'est aussi votre sauvegarde.

## Si quelque chose bloque

- **« Ajouter à l'écran d'accueil » n'apparaît pas** : vérifiez que vous êtes dans Chrome (pas dans un navigateur intégré à une autre appli) et que l'adresse commence par `https://`. Sur un téléphone géré par l'entreprise, l'option peut être désactivée par la politique de sécurité.
- **Page blanche ou 404** : les fichiers ne sont pas à la racine du dépôt, ou Pages n'a pas fini de se déployer. Attendez 2 minutes.
- **L'adresse github.io est bloquée** : un filtre d'entreprise la refuse. Dites-le-moi, il existe d'autres hébergeurs gratuits (Netlify, Cloudflare Pages).
