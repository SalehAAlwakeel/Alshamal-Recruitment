"use client";

import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import InquiryFields from "./InquiryFields";
import PageHeader from "./PageHeader";

export default function InquireForm() {
  const { t } = useLanguage();
  const maidId = useSearchParams().get("maidId") || "GENERAL";

  return (
    <>
      <PageHeader title={t.inquire.title} />
      <div className="wrap max-w-xl py-12">
        <InquiryFields maidId={maidId} />
      </div>
    </>
  );
}
