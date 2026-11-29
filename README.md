# Le Grand Arbre aux Histoires

Histoires interactives pour les petits, lues à voix haute.
L'enfant écoute, puis choisit la suite (A, B ou C)… ou laisse le hasard choisir.
Chaque page a son dessin. 21 histoires, plus de 200 pages, aucun mauvais choix.

Fonctionne sur téléphone, tablette et ordinateur, sans compte. Pas de publicité, pas de suivi.

## Ce que contient ce dépôt

```
site/
  index.html          la page (histoires, dessins, boutons)
  audio/claude-1.mp3  la voix (1re partie)
  audio/claude-2.mp3  la voix (2e partie)
  manifest.webmanifest, sw.js, icone-*.png, apple-touch-icon.png
                      pour installer le site comme une appli qui marche sans internet
```

C'est tout : un simple site statique, sans serveur spécial ni base de données.

## L'utiliser chez soi

### 1. Le plus simple : sur son ordinateur

1. Clique sur le bouton vert **Code**, puis **Download ZIP**.
2. Décompresse le fichier ZIP.
3. Ouvre le dossier `site`, puis double-clique sur `index.html`.

La page s'ouvre dans le navigateur. Garde bien le dossier `audio` à côté de `index.html`, sinon il n'y a pas de voix.

### 2. Sur son propre serveur, avec Docker

Dans le dossier téléchargé, lance :

```
docker run -d --name histoires -p 8080:80 -v "$(pwd)/site:/usr/share/nginx/html:ro" nginx:alpine
```

Puis ouvre `http://localhost:8080` (ou l'adresse de ton serveur, port 8080).

### 3. Avec Coolify (ou un outil du même genre)

Crée une application depuis ce dépôt public, choisis le type **Static** et le dossier de base `/site`. C'est tout.

### 4. Sur n'importe quel hébergement web

Copie le contenu du dossier `site` (la page + le dossier `audio`) sur ton hébergement.

## Sur une tablette, sans internet

Ouvre le site une fois avec internet et attends le message « Prêt : les histoires marchent sans internet ».
- **Android (Chrome)** : menu ⋮, puis « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- **iPad (Safari)** : bouton Partager, puis « Sur l'écran d'accueil ».

Ensuite l'icône du Grand Arbre s'ouvre même sans internet. Quand la tablette retrouve internet, les nouvelles histoires et leurs voix arrivent toutes seules.

## L'appli Android

Pour tablette ou téléphone Android, même sans Chrome (par exemple un appareil d'enfant géré par Family Link) :
https://github.com/elproduktorone/app-histoires/releases/download/appli-android/histoires.apk

Télécharge le fichier, autorise l'installation quand Android le demande, puis « Installer ». Ouvre l'appli une fois avec internet. Ensuite elle marche sans internet, et les nouvelles histoires arrivent toutes seules.

## Les thèmes

La nuit et le noir, les cauchemars, la colère, la jalousie, partager et dire non, la patience, le droit de se tromper, la timidité, les moqueries, être exclu d'un jeu, la différence et le handicap, le premier jour d'école, aller chez le médecin, goûter de nouveaux aliments, les écrans, se perdre dans un lieu public, « mon corps m'appartient », un bébé qui arrive, un déménagement, la séparation des parents, quand quelqu'un meurt.

Le bouton **Coin des parents**, en haut de la page, est fait pour les adultes.

---

Un projet **elproduktor**.
