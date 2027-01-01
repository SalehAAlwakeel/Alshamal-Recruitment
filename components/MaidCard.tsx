"use client";

import { useState } from "react";
import Image from "next/image";
import type { Maid } from "@/types/maid";
import { findCountry } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import ImageLightbox from "./ImageLightbox";
import InquiryModal from "./InquiryModal";

interface MaidCardProps {
  maid: Maid;
  maidDisplayId: string;
}

export default function MaidCard({ maid, maidDisplayId }: MaidCardProps) {
  const { t, language } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  // Show "0001" instead of "MAID0001"
  const displayId = maidDisplayId.replace("MAID", "");
  const country = findCountry(maid.nationality);

  return (
    <>
      <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <button
          type="button"
          disabled={maid.photos.length === 0}
          onClick={() => {
            setCurrentImageIndex(0);
            setLightboxOpen(true);
          }}
          aria-label={`${t.maids.viewPhotos} ${displayId}`}
          className="relative block aspect-[4/5] w-full bg-slate-100"
        >
          <Image
            src={maid.photos[0] || "/helpers/placeholder.svg"}
            alt=""
            fill
            sizes="(min-width: 1280px) 270px, (min-width: 1024px) 33vw, 50vw"
            className="object-cover"
          />
          {maid.photos.length > 1 && (
            <span
              dir="ltr"
              className="absolute end-2 top-2 rounded-full bg-primary-950/75 px-2.5 py-1 text-xs font-semibold text-white"
            >
              +{maid.photos.length - 1}
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <p
              dir="ltr"
              className="text-lg font-bold tabular-nums text-primary-800"
            >
              {displayId}
            </p>
            {country && (
              <p className="flex items-center gap-1.5 text-sm text-slate-600">
                <Image
                  src={country.flag}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="h-5 w-5 rounded-full object-cover ring-1 ring-black/10"
                />
                {country.name[language]}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setInquiryModalOpen(true)}
            className="mt-auto w-full rounded-full bg-leaf-600 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-700 sm:text-base"
          >
            {t.maids.inquire}
          </button>
        </div>
      </article>

      <ImageLightbox
        images={maid.photos}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setCurrentImageIndex}
        maidId={displayId}
        maidName={t.maids.maidId}
        onInquire={() => {
          setLightboxOpen(false);
          setInquiryModalOpen(true);
        }}
      />

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        maidId={maidDisplayId}
      />
    </>
  );
}
