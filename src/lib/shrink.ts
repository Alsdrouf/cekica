/** Prépare les fichiers dans le navigateur, pour n'envoyer que ce que le jeu utilise. */

const MAX_SIDE = 900;
/** Assez pour un blind test, et trois fois plus léger que la qualité d'un CD. */
const SAMPLE_RATE = 32_000;
/** La plus longue manche. */
export const CLIP_SECONDS = 30;

/** En JPEG, réduite. Le fichier perd ainsi le lieu et la date de la photo. */
export async function shrinkPhoto(
  file: Blob,
  maxSide: number = MAX_SIDE,
): Promise<Blob> {
  const image = await createImageBitmap(file).catch((): never => {
    throw new Error("Cette image ne s'ouvre pas. Essaie en JPEG ou en PNG.");
  });
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Cette image ne s'ouvre pas.");
  // Le JPEG n'a pas de transparence.
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("Cette image ne s'ouvre pas.")),
      "image/jpeg",
      0.86,
    );
  });
}

/** Lit un son, ou celui d'une vidéo si le navigateur sait faire. */
export async function openSound(file: Blob): Promise<AudioBuffer> {
  const context = new OfflineAudioContext(1, 1, SAMPLE_RATE);
  try {
    return await context.decodeAudioData(await file.arrayBuffer());
  } catch {
    throw new Error("Ce son ne s'ouvre pas. Essaie en MP3.");
  }
}

/** Le volume de chaque tranche, de 0 à 1, pour dessiner le son. */
export function readPeaks(sound: AudioBuffer, count: number): number[] {
  const samples = sound.getChannelData(0);
  const size = Math.max(1, Math.floor(samples.length / count));
  const peaks = Array.from({ length: count }, (_, index) => {
    let peak = 0;
    // Une valeur sur seize suffit pour un dessin.
    for (let i = index * size; i < (index + 1) * size; i += 16) {
      peak = Math.max(peak, Math.abs(samples[i] ?? 0));
    }
    return peak;
  });
  const highest = Math.max(...peaks, 0.01);
  return peaks.map((peak) => peak / highest);
}

/** 30 secondes en WAV mono : tous les téléphones savent le lire. */
export function cutSound(sound: AudioBuffer, from: number): Blob {
  const { sampleRate, numberOfChannels, length } = sound;
  const start = Math.floor(from * sampleRate);
  const count = Math.min(length - start, CLIP_SECONDS * sampleRate);
  const channels = Array.from({ length: numberOfChannels }, (_, index) =>
    sound.getChannelData(index),
  );
  const view = new DataView(new ArrayBuffer(44 + count * 2));
  const write = (at: number, text: string): void => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(at + i, text.charCodeAt(i));
    }
  };
  write(0, "RIFF");
  view.setUint32(4, 36 + count * 2, true);
  write(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, "data");
  view.setUint32(40, count * 2, true);
  for (let i = 0; i < count; i++) {
    const sum = channels.reduce(
      (total, samples) => total + (samples[start + i] ?? 0),
      0,
    );
    const value = Math.max(-1, Math.min(1, sum / numberOfChannels));
    view.setInt16(44 + i * 2, value * 0x7fff, true);
  }
  return new Blob([view], { type: "audio/wav" });
}
