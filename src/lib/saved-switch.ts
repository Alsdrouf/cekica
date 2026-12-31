import { create } from "zustand";
import { persist } from "zustand/middleware";

import { GLASS_STORAGE } from "@/lib/look";

type SavedGlass = { glass: boolean };

/** Whether boxes look like glass. The script of the page reads it too, see look.ts. */
export const useGlass = create<SavedGlass>()(
  persist<SavedGlass>((): SavedGlass => ({ glass: false }), {
    name: GLASS_STORAGE,
  }),
);

type SavedSound = { isMuted: boolean };

export const useSound = create<SavedSound>()(
  persist<SavedSound>((): SavedSound => ({ isMuted: false }), {
    name: "cekica:sound",
  }),
);
