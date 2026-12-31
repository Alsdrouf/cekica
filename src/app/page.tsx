import { Suspense, type ReactElement } from "react";

import { PlayerPage } from "@/components/player-page";

export default function Home(): ReactElement {
  return (
    // Le code de l'invitation est dans l'adresse, que la page prérendue ne connaît pas.
    <Suspense fallback={null}>
      <PlayerPage />
    </Suspense>
  );
}
