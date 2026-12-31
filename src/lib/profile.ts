import { create } from "zustand";
import { persist } from "zustand/middleware";

type Profile = { name: string; avatar: number };

export const randomAvatar = (): number =>
  Math.floor(Math.random() * 0xffff_ffff);

/** Le pseudo et la tête d'un joueur, d'une partie à l'autre. */
export const useProfile = create<Profile>()(
  // Pas de hasard ici : le serveur dessine la page avec ces valeurs.
  persist<Profile>((): Profile => ({ name: "", avatar: 7 }), {
    name: "cekica:profile",
    merge: (saved: unknown, current: Profile): Profile => {
      const { name, avatar } = (saved ?? {}) as Partial<
        Record<keyof Profile, unknown>
      >;
      return {
        name: typeof name === "string" ? name : current.name,
        avatar: typeof avatar === "number" ? avatar : randomAvatar(),
      };
    },
  }),
);
