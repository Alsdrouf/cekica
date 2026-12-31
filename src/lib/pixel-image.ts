/** Combien de carrés de large, du début à la fin de la manche. */
const STEPS: readonly number[] = [5, 6, 7, 9, 11, 13, 16, 19, 23, 28, 34, 42];
const small: { canvas: HTMLCanvasElement | null } = { canvas: null };

export const stepAt = (progress: number): number =>
  STEPS[
    Math.min(STEPS.length - 1, Math.floor(Math.max(0, progress) * STEPS.length))
  ] ?? 5;

/** Coupe l'image en carré, plutôt vers le haut, où sont les visages. */
function crop({
  naturalWidth: width,
  naturalHeight: height,
}: HTMLImageElement): readonly [x: number, y: number, size: number] {
  const size = Math.min(width, height);
  return [(width - size) / 2, Math.min(height - size, height * 0.04), size];
}

/** `cells` à null dessine l'image nette. */
export function drawPixels(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  cells: number | null,
): void {
  const context = canvas.getContext("2d");
  if (!context) return;
  const [x, y, size] = crop(image);
  const { width } = canvas;
  if (cells === null || cells >= width) {
    context.imageSmoothingEnabled = true;
    context.drawImage(image, x, y, size, size, 0, 0, width, width);
    return;
  }
  // Réduit par moitiés : d'un coup, le navigateur sauterait des points de l'image.
  small.canvas ??= document.createElement("canvas");
  const draft = small.canvas;
  let now = cells;
  while (now * 2 <= 512) now *= 2;
  draft.width = draft.height = now;
  const pen = draft.getContext("2d");
  if (!pen) return;
  pen.imageSmoothingQuality = "high";
  pen.drawImage(image, x, y, size, size, 0, 0, now, now);
  while (now > cells) {
    pen.globalCompositeOperation = "copy";
    pen.drawImage(draft, 0, 0, now, now, 0, 0, now / 2, now / 2);
    now /= 2;
  }
  context.imageSmoothingEnabled = false;
  context.drawImage(draft, 0, 0, cells, cells, 0, 0, width, width);
}
