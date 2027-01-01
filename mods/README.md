# Faire un mod

Le plus simple : la page `/create` du jeu. Elle marche sans code admin, garde tout dans le navigateur,
et donne un `.zip`. L'admin l'installe ensuite dans `/admin`, onglet **Mods**, **Installer un mod**. Elle
sait aussi ouvrir le `.zip` d'un mod pour le changer.

Ce qui suit explique ce qu'il y a dans ce `.zip`, pour l'écrire à la main. Un mod est un dossier. Le jeu
de base en est un aussi : [`backend/mods/base`](../backend/mods/base).

Pour commencer, copie `_exemple` sous un autre nom. Un dossier qui commence par `_` ou `.` est ignoré.
Laisse-le ici puis clique sur **Relire le dossier « mods »**, ou fais-en un `.zip` et installe-le. L'onglet
**Mods** montre aussi ce qui ne va pas dedans : une question fausse est sautée, les autres restent.

Un mod ne contient que du texte, des images, des sons et des vidéos, jamais de code.

```text
mon-mod/
  mod.json
  locales/            facultatif
    fr.json
    en.json
  pictures/           une catégorie
    jeux/             un thème
      theme.json
      epee.png
      objets/         un sous-thème
        theme.json
```

## mod.json

```json
{
  "format": 1,
  "name": "Mon mod",
  "version": "1.0.0",
  "authors": ["Moi"],
  "url": "https://example.com",
  "description": "De quoi ça parle."
}
```

`authors`, `url` et `description` sont facultatifs.

## Les catégories

| Dossier        | Dans le jeu   | D'où vient le fichier   |
| -------------- | ------------- | ----------------------- |
| `pictures`     | Photo         | `file` ou `url`         |
| `music`        | Musique       | `file` ou `deezer`      |
| `videos`       | Vidéo         | `file` ou `url`         |
| `geoguesser`   | Géoguesser    | `file` ou `url`         |
| `real-or-fake` | Est-ce réel ? | `file`, `url` ou `logo` |
| `quiz`         | Quiz          | rien, voir plus bas     |

Une question de `quiz` n'a pas de fichier : `question` est obligatoire, jusqu'à 160 caractères, et il
vaut mieux écrire au moins trois mauvais choix.

```json
{
  "question": "Combien de cœurs a une pieuvre ?",
  "answer": "3",
  "choices": ["1", "2", "8"]
}
```

## theme.json

Seul `name` est obligatoire.

| Champ          | Rôle                                                             |
| -------------- | ---------------------------------------------------------------- |
| `name`         | Le nom dans les menus                                            |
| `question`     | Ce qu'on demande, par exemple « C'est quel jeu ? »               |
| `color`        | Une couleur de Mantine, comme `teal` ou `red`                    |
| `people`       | `true` pour des gens : image carrée, et le nom de famille suffit |
| `fixedChoices` | De 2 à 6 réponses, toujours les mêmes, comme `["Vrai", "Faux"]`  |
| `closed`       | `true` pour que l'admin ne puisse rien y ajouter                 |
| `order`        | Un nombre, les plus petits d'abord                               |
| `maps`         | Pour `geoguesser`, voir plus bas                                 |
| `items`        | Les questions                                                    |
| `themes`       | Des sous-thèmes, écrits comme un `theme.json`                    |

Il y a deux façons de ranger des sous-thèmes, qu'on peut mélanger : un dossier avec son propre
`theme.json`, ou la liste `themes`. Jusqu'à six niveaux. Un sous-thème reprend la question, la
couleur et les cartes de celui qui le contient.

```json
{
  "name": "Jeux vidéo",
  "themes": [{ "name": "Objets", "items": [] }]
}
```

## Une question

```json
{
  "answer": "Un cercle",
  "file": "cercle.png",
  "aliases": ["Un rond"],
  "choices": ["Un ovale", "Un carré", "Un triangle", "Un losange"],
  "hints": [{ "at": 50, "text": "Aucun angle" }]
}
```

| Champ             | Rôle                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `answer`          | La bonne réponse                                                                         |
| `aliases`         | D'autres réponses acceptées au clavier                                                   |
| `choices`         | Les mauvais choix possibles. Le jeu en tire trois, et complète avec les autres questions |
| `hints`           | `at` est la part du temps écoulée, de 0 à 100                                            |
| `question`        | Remplace celle du thème                                                                  |
| `detail`          | Une précision montrée avec la réponse, pour une image ou une vidéo                       |
| `year`            | Pour le choix des années : musiques et jeux                                              |
| `origin`          | `fr`, `us`, `jp` ou `world`                                                              |
| `set`             | Les questions du même lot servent d'abord de mauvais choix entre elles                   |
| `title`, `artist` | Pour une musique, montrés avec la réponse                                                |
| `start`           | Pour une vidéo, la seconde où l'extrait commence                                         |
| `map`, `x`, `y`   | Pour un lieu : sa carte, et sa place de 0 à 1 depuis le coin en haut à gauche            |
| `brand`, `twists` | Pour `logo` : la marque, et les retouches du dessin                                      |

Il faut un seul de `file`, `url`, `deezer` (le numéro d'une piste) ou `logo` (un SVG).

## Les cartes

```json
{
  "name": "Mon jeu",
  "maps": { "ile": { "name": "L'île", "file": "carte.jpg", "ratio": 0.75 } },
  "items": [
    {
      "answer": "Le port",
      "file": "port.jpg",
      "map": "ile",
      "x": 0.4,
      "y": 0.8
    }
  ]
}
```

`ratio` est la hauteur divisée par la largeur. `map` est inutile s'il n'y a qu'une carte.

`near`, facultatif, dit à quelle part de la largeur un point compte comme trouvé : `0.1` d'habitude,
moins pour une carte du monde.

`games`, facultatif, est le nom du jeu suivi des autres qu'on accepte :
`"games": ["Elden Ring", "ER"]`. Si l'hôte le choisit, il faut alors trouver le jeu avant ou après
avoir posé son point. Sans `games`, c'est le nom du lieu qu'il faut trouver.

## Les fichiers

- `file` est un chemin **depuis le dossier du thème**, avec des `/`. Pas de `..`, pas de chemin
  absolu, pas de raccourci vers un autre dossier.
- Images JPEG, PNG, GIF, WebP ou AVIF, jusqu'à 12 Mo. Sons MP3, M4A, OGG, FLAC ou WAV, jusqu'à
  20 Mo. Vidéos MP4 ou WebM, jusqu'à 60 Mo.
- `url` n'accepte que les sites connus, en `https`. La liste est dans
  [`sites.ts`](../backend/src/mods/sites.ts) : Wikimedia, Steam, TVmaze, des wikis de jeux et les
  bandes-annonces d'Apple.

## Les traductions

`locales/fr.json` et `locales/en.json` donnent, pour un texte du mod, celui à montrer. Ce qui n'y est
pas s'affiche tel quel, et au clavier les réponses de toutes les langues sont acceptées.

```json
{ "Un cercle": "A circle", "Aucun angle": "No corners" }
```
