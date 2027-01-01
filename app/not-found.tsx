"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="wrap py-24 text-center">
      <h1 className="section-title">{t.notFound.title}</h1>
      <p className="mt-3 text-lg text-slate-600">{t.notFound.body}</p>
      <Link href="/" className="btn-blue mt-8">
        {t.notFound.home}
      </Link>
    </div>
  );
}
