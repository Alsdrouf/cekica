import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AdminPage } from "@/components/admin-page";
import { PageLanguage } from "@/components/page-language";

export const metadata: Metadata = { title: "Mes questions" };

export default function Admin(): ReactElement {
  return (
    <>
      <AdminPage />
      <PageLanguage />
    </>
  );
}
