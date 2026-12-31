/** Écrit l'adresse Wi-Fi de cette machine dans .env, car un conteneur ne la connaît pas. */
import { createSocket } from "node:dgram";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../.env", import.meta.url);

const address = await new Promise<string>((resolve) => {
  const socket = createSocket("udp4");
  const finish = (found: string): void => {
    socket.close();
    resolve(found);
  };
  socket.once("error", () => {
    finish("");
  });
  // N'envoie rien : choisit seulement la carte réseau qui mène à Internet.
  socket.connect(53, "1.1.1.1", () => {
    finish(socket.address().address);
  });
});

const others = existsSync(FILE)
  ? readFileSync(FILE, "utf8")
      .split(/\r?\n/)
      .filter((line) => line !== "" && !line.startsWith("LAN_ADDRESS="))
  : [];
writeFileSync(FILE, [...others, `LAN_ADDRESS=${address}`, ""].join("\n"));
console.log(`Adresse pour les téléphones : ${address || "introuvable"}`);
