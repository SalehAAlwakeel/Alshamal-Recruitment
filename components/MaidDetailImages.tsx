"use client";

import { useState } from "react";
import Image from "next/image";
import ImageLightbox from "./ImageLightbox";
import InquiryModal from "./InquiryModal";
import { useLanguage } from "@/contexts/LanguageContext";

interface MaidDetailImagesProps {
  photos: string[];
  maidId: string;
  maidName: string;
}

export default function MaidDetailImages({
  photos,
  maidId,
  maidName,
}: MaidDetailImagesProps) {
  const { t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div>
        <button
          type="button"
          aria-label={t.maids.viewPhotos}
          className="relative block aspect-[4/5] w-full overflow-hidden rounded-3xl bg-slate-100"
          onClick={() => handleImageClick(0)}
        >
          <Image
            src={photos[0] || "/helpers/placeholder.svg"}
            alt={maidName}
            fill
            className="object-cover"
          />
          {photos.length > 1 && (
            <span className="absolute end-4 top-4 rounded-full bg-primary-950/75 px-3 py-1 text-sm text-white">
              {t.maids.viewPhotos} ({photos.length})
            </span>
          )}
        </button>

        {/* Additional photos */}
        {photos.length > 1 && (
          <div className="mt-6">
            <h2 className="mb-4 text-xl font-bold text-primary-800">
              {t.maids.additionalPhotos}
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {photos.slice(1).map((photo, index) => (
                <div
                  key={index}
                  className="relative h-48 cursor-pointer transition-opacity hover:opacity-80"
                  onClick={() => handleImageClick(index + 1)}
                >
                  <Image
                    src={photo}
                    alt={`${maidName} - Photo ${index + 2}`}
                    fill
                    className="rounded-lg object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ImageLightbox
        images={photos}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setCurrentImageIndex}
        maidId={maidId}
        maidName={maidName}
        onInquire={() => {
          setLightboxOpen(false);
          setInquiryModalOpen(true);
        }}
      />

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        maidId={maidId}
      />
    </>
  );
}
