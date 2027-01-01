import { PIXEL_LEVELS } from "@api/contract";

/** L'image change douze fois. */
const STEPS = 12;
/** Derrière les objets détourés : ni les clairs ni les foncés ne s'y perdent. */
const BACKDROP = "#7d8794";
/** En dessous, c'est un dessin en pixels : le lisser le rendrait flou. */
const SPRITE_SIZE = 130;
const small: { canvas: HTMLCanvasElement | null } = { canvas: null };

/** Combien de carrés de large, à ce moment de la manche. */
export function stepAt(progress: number, level: number): number {
  const { start, end } = PIXEL_LEVELS[level] ?? PIXEL_LEVELS[1];
  const step = Math.min(STEPS - 1, Math.floor(Math.max(0, progress) * STEPS));
  return Math.round(start * (end / start) ** (step / (STEPS - 1)));
}

/** La partie de l'image qui a la forme du canvas, plutôt vers le haut, où sont les visages. */
function crop(
  { naturalWidth, naturalHeight }: HTMLImageElement,
  ratio: number,
): readonly [x: number, y: number, width: number, height: number] {
  const width = Math.min(naturalWidth, naturalHeight * ratio);
  const height = width / ratio;
  return [
    (naturalWidth - width) / 2,
    Math.min(naturalHeight - height, naturalHeight * 0.04),
    width,
    height,
  ];
}

/** `cells` : la largeur en carrés d'une image carrée. À null, l'image est nette. */
export function drawPixels(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  cells: number | null,
): void {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  const part = crop(image, width / height);
  context.fillStyle = BACKDROP;
  context.fillRect(0, 0, width, height);
  if (cells === null || cells >= Math.min(width, height)) {
    context.imageSmoothingEnabled =
      Math.max(image.naturalWidth, image.naturalHeight) >= SPRITE_SIZE;
    context.drawImage(image, ...part, 0, 0, width, height);
    return;
  }
  // Autant de carrés en tout, quelle que soit la forme de l'image.
  const stretch = Math.sqrt(width / height);
  const columns = Math.max(1, Math.round(cells * stretch));
  const rows = Math.max(1, Math.round(cells / stretch));
  // Réduit par moitiés : d'un coup, le navigateur sauterait des points de l'image.
  small.canvas ??= document.createElement("canvas");
  const draft = small.canvas;
  let scale = 1;
  while (Math.max(columns, rows) * scale * 2 <= 512) scale *= 2;
  draft.width = columns * scale;
  draft.height = rows * scale;
  const pen = draft.getContext("2d");
  if (!pen) return;
  pen.imageSmoothingQuality = "high";
  pen.drawImage(image, ...part, 0, 0, draft.width, draft.height);
  pen.globalCompositeOperation = "copy";
  for (; scale > 1; scale /= 2) {
    const w = columns * scale;
    const h = rows * scale;
    pen.drawImage(draft, 0, 0, w, h, 0, 0, w / 2, h / 2);
  }
  context.imageSmoothingEnabled = false;
  context.drawImage(draft, 0, 0, columns, rows, 0, 0, width, height);
}
