/** Le dernier extrait demandé. */
let loaded: { url: string; address: Promise<string> } | null = null;

/**
 * Télécharge l'extrait en entier avant de le lire : il démarre au bon moment, et Safari
 * refuse une vidéo que le serveur ne sait pas découper.
 */
export function loadClip(url: string): Promise<string> {
  if (loaded?.url === url) return loaded.address;
  forgetClip();
  const address: Promise<string> = fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error("L'extrait ne se charge pas.");
      return response.blob();
    })
    .then((blob) => URL.createObjectURL(blob));
  loaded = { url, address };
  return address;
}

/** Libère la mémoire : un extrait pèse jusqu'à 15 Mo. */
export function forgetClip(): void {
  loaded?.address.then(
    (address): void => URL.revokeObjectURL(address),
    (): void => undefined,
  );
  loaded = null;
}
