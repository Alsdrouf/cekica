import type { Metadata } from "next";
import type { ReactElement } from "react";

import { HostPage } from "@/components/host-page";
import { PageLanguage } from "@/components/page-language";

export const metadata: Metadata = { title: "Héberger" };

export default function Host(): ReactElement {
  return (
    <>
      <HostPage />
      <PageLanguage />
    </>
  );
}
