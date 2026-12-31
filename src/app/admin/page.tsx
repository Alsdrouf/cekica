import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AdminPage } from "@/components/admin-page";

export const metadata: Metadata = { title: "Mes questions" };

export default function Admin(): ReactElement {
  return <AdminPage />;
}
