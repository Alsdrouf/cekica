# Cékiça

Un party game pour jouer entre amis : l'hôte ouvre le salon sur la télé ou l'ordi, les autres
rejoignent avec leur téléphone, par QR code ou avec un code de quatre lettres.

- **Photo** : des stars, des jaquettes, des lieux et des objets de jeux vidéo, des affiches et
  des personnages de séries et d'animés. L'image devient nette petit à petit, plus vite = plus de points,
  et l'hôte choisit à quel point elle est pixelisée au départ.
- **Musique** : films, séries et animés, jeux vidéo, gros tubes.
- **Vidéo** : un court extrait de film, de série ou d'animé, un clip, ou la bande-annonce d'un jeu.
- **Géoguesser** : un vrai lieu du monde ou de France, ou une vue d'un jeu (Zelda, GTA, Fallout, Elden Ring, Apex, Sea of Thieves, Clair Obscur), et un
  point à poser sur sa carte. Plus près = plus de points.
- **Est-ce réel ?** : vraie photo ou image IA, vrai ou faux logo, et le bon logo parmi quatre.
- **Quiz** : une question écrite, du calcul mental à la culture générale.
- **Quatre choix**, **au clavier**, ou **l'hôte corrige** : chacun écrit, et l'hôte accepte ou refuse
  les réponses à la fin de la partie.
- **Tout le monde répond**, ou **au buzzer** : le premier répond, et une erreur rend la main.
- **Chacun pour soi**, ou de deux à quatre **équipes**. En équipe, chacun voit sur son
  téléphone ce que ses alliés ont répondu.
- **Au choix** : les thèmes et quatre origines (français, américain, japonais, reste du monde),
  pour jouer par exemple avec du français uniquement.
- **Tes questions** : tes photos, tes sons, tes vidéos et tes cartes, sur la page `/admin`.
- **Mods** : fabrique le tien sur `/create`, sans code ni fichier à écrire, puis installe son `.zip`
  dans `/admin`. Tout le jeu de base en est un aussi, et chacun se coupe.
  [Comment en faire un](mods/README.md).
- **En français ou en anglais**, avec les petits drapeaux des réglages.
- **Quitte ou double** et **50/50** (ou un indice au clavier), une fois par partie.
- Séries, dernière manche à points doublés, podium et récompenses.

## Lancer

Avec [Node.js](https://nodejs.org) 24 :

```bash
npm install
npm run build
npm start
```

Ou avec [Docker](https://docs.docker.com/get-docker/) :

```bash
npm run docker:prod
```

Ou sans télécharger le code, avec les images déjà construites. Il faut seulement
[`docker-compose.images.yml`](docker-compose.images.yml) :

```bash
docker compose -f docker-compose.images.yml up -d
```

Dans ce cas, ouvre la page avec l'adresse Wi-Fi de la machine plutôt que `localhost`, par exemple
`http://192.168.1.10:3000`, pour que le QR code marche. Pour mettre à jour, ajoute `--pull always`.

Derrière un [Traefik](https://traefik.io) déjà installé, prends plutôt
[`docker-compose.traefik.yml`](docker-compose.traefik.yml), copie [`.env.example`](.env.example) sous
le nom `.env` et mets-y tes valeurs :

```bash
docker network create traefik-cekica
docker network connect traefik-cekica traefik   # le nom du conteneur de Traefik
docker compose -f docker-compose.traefik.yml up -d
```

Un réseau par application évite qu'elles se voient entre elles : seul Traefik est sur tous. Ajoute aussi
`traefik-cekica` aux réseaux (`external: true`) du compose de Traefik, sinon il le quitte quand son
conteneur est recréé.

Ouvre http://localhost:3000 sur le grand écran, puis « Héberger une partie ». Les téléphones
doivent être sur le même Wi-Fi. Si Windows demande d'autoriser Node.js ou Docker sur le
réseau privé, il faut accepter.

Un conteneur ne connaît pas l'adresse Wi-Fi de la machine : `npm run docker:prod` l'écrit dans
`.env` avant de démarrer. Relance-le si elle change.

Il faut Internet : tout est lu chez la source au moment de jouer, et le projet ne contient que des
adresses.

| Quoi                                                                      | D'où                                                                                                                                                                                                           |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stars, logos, vraies photos et IA, lieux et cartes du monde               | Wikipédia et Wikimedia Commons                                                                                                                                                                                 |
| Musiques                                                                  | Deezer, extraits de 30 secondes                                                                                                                                                                                |
| Jaquettes et lieux de jeux                                                | Steam et Wikipédia                                                                                                                                                                                             |
| Objets de jeux                                                            | Le wiki de chaque jeu, et PokéAPI                                                                                                                                                                              |
| Affiches et personnages de séries                                         | [TVmaze](https://www.tvmaze.com), CC BY-SA                                                                                                                                                                     |
| Extraits vidéo et clips                                                   | Apple, bandes-annonces et aperçus                                                                                                                                                                              |
| Bandes-annonces de jeux                                                   | Steam                                                                                                                                                                                                          |
| Cartes et vues d'ARK, Mafia, Palworld, PUBG, World of Warcraft…           | Le wiki de chaque jeu sur [wiki.gg](https://wiki.gg), CC BY-SA                                                                                                                                                 |
| Old School RuneScape, Guild Wars 2, Final Fantasy XIV, Minecraft Dungeons | [OSRS Wiki](https://oldschool.runescape.wiki), [Guild Wars 2 Wiki](https://wiki.guildwars2.com), [Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com), [Minecraft Wiki](https://minecraft.wiki) |
| Cartes d'Elden Ring, Apex Legends, Sea of Thieves et Clair Obscur         | [wiki.gg](https://wiki.gg), CC BY-SA                                                                                                                                                                           |
| Carte et vues de Zelda                                                    | [Zelda Wiki](https://zeldawiki.wiki), points relevés sur [objmap](https://objmap.zeldamods.org)                                                                                                                |
| Cartes et vues des GTA                                                    | [Grand Theft Wiki](https://www.grandtheftwiki.com)                                                                                                                                                             |
| Cartes et vues des Fallout                                                | [The Fallout Wiki](https://fallout.wiki)                                                                                                                                                                       |

## Ajouter ses questions

Ouvre `/admin`, ou « Ajouter mes questions » dans le salon. La page demande un code, que le serveur
affiche à chaque démarrage (avec Docker : `docker compose logs api`). Pour choisir le tien, donne-le
dans `ADMIN_CODE`, avec au moins huit caractères.

- **Photo** : cherche un nom, ou envoie la tienne.
- **Son** : cherche un titre, colle un lien YouTube (son titre sert à trouver l'extrait sur
  Deezer), ou envoie un fichier et choisis les 30 secondes à garder.
- **Vidéo** : envoie un fichier MP4 ou WebM de 60 Mo au plus, et choisis où il commence.
- **Carte** : envoie la carte d'un jeu et une vue, puis pose le bon point.
- **IA ou pas** : envoie une image, et dis si une IA l'a faite.
- **Masquer** : retire une question du jeu, même une de celles d'origine.

Tout est dans un seul fichier, `backend/storage/cekica.db` (`DATA_DIR` change le dossier), ou dans le
volume Docker `storage`. Git l'ignore : copie-le pour faire une sauvegarde.

Pour les questions d'origine, il y a une ligne par question dans les listes de `scripts/`
(`people.mts` pour les stars, `music*.mts` pour les musiques, `games.mts`, `items.mts`, `shows.mts`,
`videos.mts`, `places.mts` et `real.mts`), puis :

```bash
npm run packs
```

Cela refait le mod de base, `backend/mods/base`. Ses traductions sont dans `scripts/english.json`.

Chaque extrait trouvé s'affiche : vérifie que ce n'est pas une reprise. On peut imposer une piste
Deezer avec son numéro, par exemple `#3135556`.

## Développer

```bash
npm run dev          # ou npm run docker:dev, avec rechargement à chaud
npm run lint
npm test
```

| Partie  | Où                        | Avec                            |
| ------- | ------------------------- | ------------------------------- |
| Site    | `src/`                    | Next.js, Mantine, zustand       |
| API     | `backend/src/`            | NestJS, WebSocket, SQLite       |
| Contrat | `backend/src/contract.ts` | Les types partagés par les deux |

À chaque envoi sur `main`, GitHub vérifie tout, lance les tests, puis publie les deux images
([`ci.yml`](.github/workflows/ci.yml)). Une pull request les construit sans les publier.

Les parties vivent en mémoire, seules les questions de l'admin sont enregistrées.

Le site passe `/api`, WebSocket compris, à l'API (`API_URL`, lue pendant `next build`). Les
téléphones n'ont donc besoin que d'un port. `PORT` change celui du site, `API_PORT` celui de
l'API.
