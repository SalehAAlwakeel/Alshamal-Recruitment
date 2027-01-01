"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { findCountry } from "@/lib/site";
import type { Maid } from "@/types/maid";
import MaidDetailImages from "./MaidDetailImages";
import InquiryModal from "./InquiryModal";

interface MaidDetailContentProps {
  maid: Maid;
  maidDisplayId: string;
}

export default function MaidDetailContent({
  maid,
  maidDisplayId,
}: MaidDetailContentProps) {
  const { t, language } = useLanguage();
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const displayId = maidDisplayId.replace("MAID", "");

  // Age, arrival and experience are left out: the admin form fills in the same
  // placeholder values for every helper.
  const details: [string, string][] = [
    [
      t.maids.nationality,
      findCountry(maid.nationality)?.name[language] ?? maid.nationality,
    ],
  ];
  if (maid.notes) details.push([t.maids.notes, maid.notes]);

  return (
    <div className="wrap py-10 md:py-14">
      <Link
        href="/helpers"
        className="font-semibold text-primary-600 underline underline-offset-4 hover:text-primary-800"
      >
        {t.maids.backToMaids}
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <MaidDetailImages
          photos={maid.photos}
          maidId={maidDisplayId}
          maidName={`${t.maids.maidId} ${displayId}`}
        />
        <div>
          <h1 className="text-3xl font-extrabold text-primary-800 md:text-4xl">
            {t.maids.maidId} <span dir="ltr">{displayId}</span>
          </h1>
          <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-4">
                <dt className="text-slate-600">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => setInquiryModalOpen(true)}
            className="btn-green mt-8"
          >
            {t.maids.inquire}
          </button>
        </div>
      </div>

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        maidId={maidDisplayId}
      />
    </div>
  );
}
