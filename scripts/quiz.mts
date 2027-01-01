/**
 * Les questions sans image ni son. Une ligne par question :
 * question | réponse | autres réponses, … | trois mauvais choix / … | question en anglais |
 * réponse et mauvais choix en anglais / …, seulement s'ils changent.
 */
import { CULTURE } from "./quiz-culture.mts";
import type { ThemeId } from "./themes.mts";

export type QuizRow = {
  prompt: string;
  answer: string;
  aliases: readonly string[];
  wrong?: readonly string[];
};

/** Le français, puis l'anglais. */
export const QUIZ_ENGLISH = new Map<string, string>();
function say(french: string, english: string): string {
  const known = QUIZ_ENGLISH.get(french);
  if (known !== undefined && known !== english) {
    throw new Error(`Deux traductions : ${french} → ${known}, ${english}`);
  }
  QUIZ_ENGLISH.set(french, english);
  return french;
}

const split = (text: string, by: string): string[] =>
  text
    .split(by)
    .map((part) => part.trim())
    .filter(Boolean);

function read(text: string): QuizRow[] {
  return split(text, "\n").map((line) => {
    const [prompt = "", answer = "", aliases = "", others = "", ...english] =
      line.split("|").map((part) => part.trim());
    const wrong = split(others, " / ");
    const [inEnglish = "", names = ""] = english;
    const translated = split(names, " / ");
    const choices = [answer, ...wrong];
    if (wrong.length !== 3 || !inEnglish || ![0, 4].includes(translated.length))
      throw new Error(`Ligne incomplète : ${line}`);
    say(prompt, inEnglish);
    for (const [index, name] of choices.entries()) {
      say(name, translated[index] ?? name);
    }
    return { prompt, answer, aliases: split(aliases, ","), wrong };
  });
}

// --- Calcul mental

/** Les trois premières erreurs possibles qui ne sont pas la réponse. */
const near = (answer: number, slips: readonly number[]): string[] =>
  [...new Set([...slips, answer + 10, answer + 2, answer + 1, answer + 5])]
    .filter((slip) => slip > 0 && slip !== answer)
    .slice(0, 3)
    .map(String);

const sum = (
  french: string,
  answer: number,
  slips: readonly number[],
  english = french,
): QuizRow => ({
  prompt: say(`${french} = ?`, `${english} = ?`),
  answer: String(answer),
  aliases: [],
  wrong: near(answer, slips),
});

const pairs = (text: string): [number, number][] =>
  split(text, ",").map((pair) => {
    const [a = 0, b = 0] = pair.trim().split(" ").map(Number);
    return [a, b];
  });

const calcul: QuizRow[] = [
  ...pairs(
    "6 7, 7 8, 8 9, 6 9, 7 9, 6 8, 8 8, 9 9, 7 7, 4 9, 12 8, 11 12, 12 12, 13 7, 15 6, 14 5, 25 8, 16 4, 19 5, 21 9, 18 6, 15 15, 24 5, 35 4",
  ).map(([a, b]) =>
    sum(`${String(a)} × ${String(b)}`, a * b, [
      a * (b + 1),
      a * b - b,
      a * b + 2,
    ]),
  ),
  ...pairs(
    "27 38, 46 57, 68 75, 89 34, 125 96, 148 275, 99 99, 365 48, 777 33, 56 87, 39 64, 450 275",
  ).map(([a, b]) =>
    sum(`${String(a)} + ${String(b)}`, a + b, [
      a + b - 10,
      a + b + 10,
      a + b + 1,
    ]),
  ),
  ...pairs(
    "83 47, 100 37, 121 65, 200 86, 1000 365, 72 29, 154 78, 500 124, 91 56, 300 111, 63 28, 1000 1",
  ).map(([a, b]) =>
    sum(`${String(a)} − ${String(b)}`, a - b, [
      a - b + 10,
      a - b - 10,
      a - b + 1,
    ]),
  ),
  ...pairs(
    "56 7, 72 8, 81 9, 144 12, 96 6, 84 4, 125 5, 200 8, 132 11, 91 7, 1000 8, 98 2, 360 9, 78 6",
  ).map(([a, b]) =>
    sum(`${String(a)} ÷ ${String(b)}`, a / b, [
      a / b + 1,
      a / b - 1,
      a / b + 2,
    ]),
  ),
  ...pairs(
    "10 250, 20 150, 25 80, 50 86, 75 40, 30 90, 15 200, 5 300, 40 60, 60 150, 90 50, 12 100",
  ).map(([a, b]) =>
    sum(
      `${String(a)} % de ${String(b)}`,
      (a * b) / 100,
      [(a * b) / 100 + 5, (a * b) / 100 - 5, (a * b) / 100 + 10],
      `${String(a)}% of ${String(b)}`,
    ),
  ),
  ...[11, 13, 14, 16, 20, 25, 30].map((a) =>
    sum(`${String(a)}²`, a * a, [a * a - a, a * a + 10, a * 2]),
  ),
  ...[36, 64, 81, 100, 121, 144, 225, 400].map((a) => {
    const root = Math.sqrt(a);
    return sum(`√${String(a)}`, root, [root + 1, root - 1, root + 2]);
  }),
  sum("2 + 3 × 4", 14, [20, 24, 11]),
  sum("10 − 2 × 3", 4, [24, 16, 7]),
  sum("(5 + 7) × 3", 36, [26, 22, 33]),
  sum("18 ÷ 2 + 7", 16, [2, 9, 18]),
  sum("6 × 6 − 6", 30, [36, 0, 24]),
  sum("5 × 4 × 3", 60, [47, 12, 50]),
  sum("2³", 8, [6, 9, 5]),
  sum("3³", 27, [9, 18, 33]),
  sum("2 × 2 × 2 × 2 × 2", 32, [10, 16, 64]),
  sum("1 + 2 + 3 + 4 + 5 + 6", 21, [20, 22, 24]),
  sum("100 ÷ 4 × 2", 50, [12, 25, 75]),
  sum("7 × 0 + 7", 7, [0, 14, 49]),
];

// --- Problèmes

const probleme = `
Un train roule à 120 km/h. Combien de kilomètres fait-il en 30 minutes ? | 60 | 60 km | 40 / 90 / 30 | A train goes 120 km/h. How many kilometres does it cover in 30 minutes?
Combien y a-t-il de minutes dans 3 heures et demie ? | 210 | | 180 / 200 / 230 | How many minutes are there in three and a half hours?
Combien y a-t-il de secondes dans une heure ? | 3600 | | 360 / 6000 / 1440 | How many seconds are there in an hour?
Combien y a-t-il d'heures dans une semaine ? | 168 | | 148 / 144 / 172 | How many hours are there in a week?
Quel nombre vient après 2, 4, 8, 16 ? | 32 | | 24 / 20 / 30 | What comes after 2, 4, 8, 16?
Quel nombre vient après 1, 1, 2, 3, 5, 8 ? | 13 | | 11 / 12 / 15 | What comes after 1, 1, 2, 3, 5, 8?
Quel nombre vient après 1, 4, 9, 16 ? | 25 | | 20 / 23 / 32 | What comes after 1, 4, 9, 16?
Quel nombre vient après 3, 6, 12, 24 ? | 48 | | 36 / 30 / 42 | What comes after 3, 6, 12, 24?
Quel nombre vient après 100, 93, 86, 79 ? | 72 | | 71 / 73 / 69 | What comes after 100, 93, 86, 79?
Quel nombre vient après 2, 3, 5, 7, 11 ? | 13 | | 12 / 15 / 14 | What comes after 2, 3, 5, 7, 11?
Un jean à 80 € est soldé à moins 25 %. Combien coûte-t-il, en euros ? | 60 | 60 euros | 55 / 65 / 20 | An €80 pair of jeans is 25% off. How much is it, in euros?
Une raquette et une balle coûtent 11 € ensemble. La raquette coûte 10 € de plus que la balle. Combien de centimes coûte la balle ? | 50 | 50 centimes | 100 / 10 / 150 | A racket and a ball cost €11 together. The racket costs €10 more than the ball. How many cents is the ball?
Il y a 3 pommes et tu en prends 2. Combien de pommes as-tu ? | 2 | deux, two | 1 / 3 / 5 | There are 3 apples and you take away 2. How many apples do you have?
Tu doubles le deuxième dans une course. Tu es à quelle place ? | Deuxième | 2, 2e, second, 2nd | Premier / Troisième / Dernier | You overtake the runner in second place. What place are you in? | Second / First / Third / Last
Un nénuphar double de taille chaque jour et couvre l'étang en 30 jours. En combien de jours en couvrait-il la moitié ? | 29 | | 15 / 20 / 28 | A lily pad doubles in size every day and covers the pond in 30 days. How many days did it take to cover half?
5 machines font 5 objets en 5 minutes. Combien de minutes faut-il à 100 machines pour faire 100 objets ? | 5 | | 100 / 20 / 50 | 5 machines make 5 items in 5 minutes. How many minutes do 100 machines need to make 100 items?
Combien de côtés a un hexagone ? | 6 | six | 5 / 7 / 8 | How many sides does a hexagon have?
Combien de côtés a un octogone ? | 8 | huit, eight | 6 / 7 / 10 | How many sides does an octagon have?
Combien de faces a un cube ? | 6 | six | 4 / 8 / 12 | How many faces does a cube have?
Combien d'arêtes a un cube ? | 12 | | 6 / 8 / 10 | How many edges does a cube have?
Combien de degrés fait la somme des angles d'un triangle ? | 180 | | 90 / 270 / 360 | How many degrees do the angles of a triangle add up to?
Combien de degrés fait un angle droit ? | 90 | | 45 / 180 / 60 | How many degrees is a right angle?
Quelle est l'aire d'un rectangle de 7 m sur 12 m, en m² ? | 84 | | 38 / 72 / 96 | What is the area of a 7 m by 12 m rectangle, in m²?
Quel est le périmètre d'un carré de 9 cm de côté, en cm ? | 36 | | 18 / 81 / 27 | What is the perimeter of a square with 9 cm sides, in cm?
Quel est le seul nombre premier pair ? | 2 | deux, two | 4 / 1 / 6 | What is the only even prime number?
Lequel de ces nombres est premier ? | 17 | | 15 / 21 / 27 | Which of these numbers is prime?
Lequel de ces nombres n'est pas premier ? | 51 | | 53 / 47 / 59 | Which of these numbers is not prime?
Combien de zéros y a-t-il dans un milliard ? | 9 | neuf, nine | 6 / 12 / 8 | How many zeros are there in a billion?
Que vaut le chiffre romain L ? | 50 | | 100 / 500 / 10 | What is the Roman numeral L worth?
Que vaut le chiffre romain D ? | 500 | | 50 / 100 / 1000 | What is the Roman numeral D worth?
Comment s'écrit 9 en chiffres romains ? | IX | | XI / VIIII / IV | How do you write 9 in Roman numerals?
Combien font un quart plus un quart plus une moitié ? | 1 | un, one | 2 / 3 / 4 | What is a quarter plus a quarter plus a half?
Combien de poignées de main si 4 amis se serrent tous la main une fois ? | 6 | six | 8 / 12 / 4 | How many handshakes if 4 friends all shake hands with each other once?
Combien de fois écrit-on le chiffre 9 en allant de 1 à 100 ? | 20 | | 10 / 11 / 19 | How many times do you write the digit 9 when counting from 1 to 100?
Tu lances deux dés. Quel total sort le plus souvent ? | 7 | sept, seven | 6 / 8 / 12 | You roll two dice. Which total comes up most often?
Il est 15 h 45. Combien de minutes avant 17 h ? | 75 | | 65 / 85 / 90 | It's 3:45 pm. How many minutes until 5 pm?
Un escargot monte 3 m le jour et redescend 2 m la nuit. En combien de jours sort-il d'un puits de 5 m ? | 3 | trois, three | 5 / 4 / 2 | A snail climbs 3 m by day and slips 2 m by night. In how many days does it get out of a 5 m well?
Si 3 stylos coûtent 4,50 €, combien d'euros coûtent 10 stylos ? | 15 | 15 euros | 12 / 45 / 18 | If 3 pens cost €4.50, how many euros do 10 pens cost?
Quel nombre, multiplié par lui-même, donne 169 ? | 13 | | 12 / 14 / 17 | Which number times itself makes 169?
Quelle est la moitié de 378 ? | 189 | | 179 / 199 / 184 | What is half of 378?
`;

/** Ceux d'un même continent se servent de mauvais choix. */
const CAPITALS: Readonly<Record<string, string>> = {
  europe: `
de l'Espagne | Madrid | Spain
de l'Italie | Rome | Italy
du Portugal | Lisbonne | Portugal | Lisbon
de l'Allemagne | Berlin | Germany
de la Grèce | Athènes | Greece | Athens
de la Pologne | Varsovie | Poland | Warsaw
de l'Autriche | Vienne | Austria | Vienna
de la Hongrie | Budapest | Hungary
de la Suède | Stockholm | Sweden
de la Norvège | Oslo | Norway
de la Finlande | Helsinki | Finland
du Danemark | Copenhague | Denmark | Copenhagen
de l'Irlande | Dublin | Ireland
de l'Islande | Reykjavik | Iceland
de la Suisse | Berne | Switzerland | Bern
de la Roumanie | Bucarest | Romania | Bucharest
de la Bulgarie | Sofia | Bulgaria
de la Croatie | Zagreb | Croatia
de la Serbie | Belgrade | Serbia
de l'Ukraine | Kiev | Ukraine | Kyiv`,
  asie: `
du Japon | Tokyo | Japan
de la Chine | Pékin | China | Beijing
de la Corée du Sud | Séoul | South Korea | Seoul
de la Thaïlande | Bangkok | Thailand
du Vietnam | Hanoï | Vietnam | Hanoi
de l'Inde | New Delhi | India
du Népal | Katmandou | Nepal | Kathmandu
de la Turquie | Ankara | Turkey
de l'Iran | Téhéran | Iran | Tehran
de l'Irak | Bagdad | Iraq | Baghdad
des Philippines | Manille | the Philippines | Manila
de la Mongolie | Oulan-Bator | Mongolia | Ulaanbaatar`,
  amerique: `
du Canada | Ottawa | Canada
des États-Unis | Washington | the United States
du Mexique | Mexico | Mexico | Mexico City
du Brésil | Brasilia | Brazil
de l'Argentine | Buenos Aires | Argentina
du Chili | Santiago | Chile
du Pérou | Lima | Peru
de la Colombie | Bogota | Colombia
de Cuba | La Havane | Cuba | Havana
du Venezuela | Caracas | Venezuela
de l'Uruguay | Montevideo | Uruguay`,
  afrique: `
du Maroc | Rabat | Morocco
de l'Algérie | Alger | Algeria | Algiers
de la Tunisie | Tunis | Tunisia
de l'Égypte | Le Caire | Egypt | Cairo
du Sénégal | Dakar | Senegal
du Mali | Bamako | Mali
du Kenya | Nairobi | Kenya
de l'Éthiopie | Addis-Abeba | Ethiopia | Addis Ababa
du Nigeria | Abuja | Nigeria
du Ghana | Accra | Ghana
de Madagascar | Antananarivo | Madagascar`,
};

const capitals = Object.entries(CAPITALS).map(([continent, text]) => ({
  theme: "quizcapitale" as const,
  group: `capitale ${continent}`,
  rows: split(text, "\n").map((line): QuizRow => {
    const [country = "", city = "", english = "", other = city] = line
      .split("|")
      .map((part) => part.trim());
    return {
      prompt: say(
        `Quelle est la capitale ${country} ?`,
        `What is the capital of ${english}?`,
      ),
      answer: say(city, other),
      aliases: [],
    };
  }),
}));

export const quiz: readonly {
  theme: ThemeId;
  group: string;
  rows: readonly QuizRow[];
}[] = [
  { theme: "calcul", group: "calcul", rows: calcul },
  { theme: "probleme", group: "probleme", rows: read(probleme) },
  ...capitals,
  ...CULTURE.map(({ theme, list }) => ({
    theme,
    group: theme,
    rows: read(list),
  })),
];
