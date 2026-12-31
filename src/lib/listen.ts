import { create } from "zustand";

/** L'extrait qu'on écoute dans la page d'admin. Un seul à la fois. */
export const useListening = create<{ url: string | null }>()(() => ({
  url: null,
}));

let audio: HTMLAudioElement | null = null;

export function stopListening(): void {
  audio?.pause();
  audio = null;
  useListening.setState({ url: null });
}

/** `from` et `length` en secondes, pour n'écouter qu'un morceau. */
export async function listen(
  url: string,
  from = 0,
  length = Infinity,
): Promise<void> {
  stopListening();
  const player = new Audio(url);
  audio = player;
  useListening.setState({ url });
  player.currentTime = from;
  player.ontimeupdate = (): void => {
    if (audio === player && player.currentTime >= from + length) {
      stopListening();
    }
  };
  player.onended = (): void => {
    if (audio === player) stopListening();
  };
  try {
    await player.play();
  } catch {
    if (audio === player) stopListening();
  }
}
