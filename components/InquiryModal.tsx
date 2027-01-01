"use client";

import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import InquiryFields from "./InquiryFields";
import { CloseIcon } from "./Icons";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  maidId: string;
}

export default function InquiryModal({
  isOpen,
  onClose,
  maidId,
}: InquiryModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-primary-950/60 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.inquire.title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl sm:p-8"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-primary-800">
            {t.inquire.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.maids.close}
            className="-me-2 flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <CloseIcon />
          </button>
        </div>
        <InquiryFields maidId={maidId} />
      </div>
    </div>
  );
}
