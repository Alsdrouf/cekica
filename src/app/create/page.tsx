import type { Metadata } from "next";
import type { ReactElement } from "react";

import { CreatePage } from "@/components/create-page";
import { PageLanguage } from "@/components/page-language";

export const metadata: Metadata = { title: "Créer un mod" };

export default function Create(): ReactElement {
  return (
    <>
      <CreatePage />
      <PageLanguage />
    </>
  );
}
