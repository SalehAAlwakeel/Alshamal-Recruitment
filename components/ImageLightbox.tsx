"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

interface ImageLightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  maidId: string;
  maidName: string;
  onInquire?: () => void;
}

export default function ImageLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  maidId,
  maidName,
  onInquire,
}: ImageLightboxProps) {
  const { t } = useLanguage();

  useEffect(() => {
    const header = document.querySelector("header") as HTMLElement | null;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (header) {
        header.style.opacity = "0";
        header.style.pointerEvents = "none";
      }
    } else {
      document.body.style.overflow = "unset";
      if (header) {
        header.style.opacity = "";
        header.style.pointerEvents = "";
      }
    }
    return () => {
      document.body.style.overflow = "unset";
      if (header) {
        header.style.opacity = "";
        header.style.pointerEvents = "";
      }
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        onNavigate((currentIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen) return null;

  const handlePrevious = () => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-primary-950"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 text-white transition-colors hover:text-gray-300"
            aria-label={t.maids.close}
          >
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Previous button */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
              className="absolute left-4 z-10 text-white transition-colors hover:text-gray-300"
              aria-label={t.maids.previous}
            >
              <svg
                className="h-10 w-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          {/* Next button */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 z-10 text-white transition-colors hover:text-gray-300"
              aria-label={t.maids.next}
            >
              <svg
                className="h-10 w-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}

          {/* Image container */}
          <div
            className="relative flex h-full max-h-[90vh] w-full max-w-7xl flex-col items-center justify-center px-4 pb-32"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative flex h-full w-full items-center justify-center"
            >
              <Image
                src={images[currentIndex] || "/helpers/placeholder.svg"}
                alt={`${maidName} - Photo ${currentIndex + 1}`}
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            {/* Image counter */}
            {images.length > 1 && (
              <div className="absolute top-4 rounded bg-black bg-opacity-50 px-3 py-1 text-sm text-white">
                {currentIndex + 1} / {images.length}
              </div>
            )}

            {/* Inquire button */}
            <div className="absolute bottom-24">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (onInquire) {
                    onInquire();
                  } else {
                    // Fallback: close lightbox and let parent handle
                    onClose();
                  }
                }}
                className="btn-green"
              >
                {t.maids.inquire}
              </button>
            </div>
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="absolute bottom-0 left-0 right-0 overflow-x-auto bg-black bg-opacity-50 p-4">
              <div className="flex justify-center gap-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(index);
                    }}
                    className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded border-2 transition-all ${
                      index === currentIndex
                        ? "scale-110 border-primary-500"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
