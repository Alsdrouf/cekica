import { createSocket } from "node:dgram";

export const IN_MEMORY = ":memory:";
const MIN_CODE_LENGTH = 8;

export type Config = {
  port: number;
  /** L'adresse à montrer aux joueurs quand la page est ouverte sur localhost. */
  lanAddress: string | null;
  /** Où l'admin range ses questions, ou IN_MEMORY pour les tests. */
  dataDir: string;
  /** Le dossier où déposer des mods. Celui du jeu de base est à part. */
  modsDir: string;
  /** Null : le serveur en invente un et l'affiche au démarrage. */
  adminCode: string | null;
};

export async function readConfig(env: NodeJS.ProcessEnv): Promise<Config> {
  const adminCode = env["ADMIN_CODE"] || null;
  if (adminCode !== null && adminCode.length < MIN_CODE_LENGTH) {
    throw new Error(
      `ADMIN_CODE doit avoir au moins ${String(MIN_CODE_LENGTH)} caractères.`,
    );
  }
  return {
    port: Number(env["API_PORT"] ?? 4000),
    // Dans un conteneur, la machine ne connaît que l'adresse du conteneur.
    lanAddress:
      "LAN_ADDRESS" in env
        ? env["LAN_ADDRESS"] || null
        : await findLanAddress(),
    dataDir: env["DATA_DIR"] ?? "storage",
    modsDir: env["MODS_DIR"] ?? "../mods",
    adminCode,
  };
}

/**
 * L'adresse de la carte réseau qui mène à Internet, et pas celle d'une carte virtuelle
 * (WSL, VirtualBox…). « Connecter » un socket UDP n'envoie rien.
 */
function findLanAddress(): Promise<string | null> {
  return new Promise<string | null>((resolve): void => {
    const socket = createSocket("udp4");
    const finish = (address: string | null): void => {
      socket.close();
      resolve(address);
    };
    socket.once("error", (): void => finish(null));
    socket.connect(53, "1.1.1.1", (): void => finish(socket.address().address));
  });
}
