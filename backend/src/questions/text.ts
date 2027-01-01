import type { Question } from "./question.js";

/** Sans accents, majuscules, ponctuation ni article au début. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/&/g, " et ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/^(?:les?|la|l|the|un|une) (?=.)/, "");
}

/** Combien de lettres il faut changer, ajouter ou enlever. */
export function distance(a: string, b: string): number {
  let row: number[] = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next: number[] = [i];
    for (let j = 1; j <= b.length; j++) {
      next.push(
        Math.min(
          (row[j] ?? 0) + 1,
          (next[j - 1] ?? 0) + 1,
          (row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
        ),
      );
    }
    row = next;
  }
  return row[b.length] ?? 0;
}

/** Les chiffres, romains aussi : « Louis XV » n'est pas « Louis XVI ». */
const digits = (text: string): string =>
  (text.match(/\d|\b[ivx]{2,}\b/g) ?? []).join("");
const typosAllowed = (length: number): number =>
  length <= 4 ? 0 : length <= 7 ? 1 : 2;

export function acceptedAnswers({
  in: theme,
  answer,
  aliases,
}: Question): string[] {
  const accepted: string[] = [answer, ...aliases].map(normalize);
  const isPerson = theme.kind === "image" && !theme.isWhole;
  // Le nom de famille suffit pour une personne.
  const lastName = normalize(answer).split(" ").at(-1);
  if (isPerson && lastName && lastName.length >= 4) {
    accepted.push(lastName);
  }
  return accepted;
}

export type Verdict = "right" | "close" | "wrong";

export function judge(question: Question, text: string): Verdict {
  const guess = normalize(text);
  const accepts = acceptedAnswers(question);
  // « Vitamine A » n'est pas une faute de frappe de « Vitamine D ».
  const isTrap =
    !accepts.includes(guess) &&
    question.wrong.some((wrong) => normalize(wrong) === guess);
  if (isTrap) return "wrong";
  let isClose = false;
  for (const accepted of accepts) {
    const typos = distance(guess, accepted);
    const allowed = typosAllowed(accepted.length);
    // « GTA 5 » n'est pas une faute de frappe de « GTA 4 ».
    if (typos <= allowed && digits(guess) === digits(accepted)) return "right";
    if (accepted.length > 4 && typos <= allowed + 2) isClose = true;
  }
  return isClose ? "close" : "wrong";
}

/** « Château de », « Lac d' »… : sans ça, on sait quand même de quoi on parle. */
const KIND_OF_PLACE =
  /^(?:abbaye|basilique|cath[ée]drale|ch[âa]teau|cirque|cit[ée]|forteresse|gorges|grottes?|[îi]le|lac|mosqu[ée]e|mus[ée]e|palais|parc national|pont|sanctuaire|stade|temple|tour|vall[ée]e|volcan)(?:-\p{L}+)? (?:de la |de l['’]|des |du |de |d['’])/iu;

/** « Château de Chambord, Loir-et-Cher » s'écrit aussi « Château de Chambord » ou « Chambord ». */
export function placeNames(answer: string): string[] {
  const [short = answer] = answer.split(", ");
  return [...new Set([short, short.replace(KIND_OF_PLACE, ""), answer])];
}

/** « Harry Potter » donne « H____ P_____ ». */
export function firstLetters(answer: string): string {
  return answer.replace(/(?<=[\p{L}\p{N}])[\p{L}\p{N}]/gu, "_");
}
