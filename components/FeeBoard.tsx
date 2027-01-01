"use client";

import Image from "next/image";
import { countries, formatFee, showFees, whatsappLink } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChatIcon } from "./Icons";

/** The price board: one row per country, each opens WhatsApp about it. */
export default function FeeBoard() {
  const { t, language } = useLanguage();

  return (
    <div className="overflow-hidden rounded-[28px] bg-white text-ink shadow-[0_30px_70px_-20px_rgba(3,18,40,0.55)]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
        <h2 className="text-xl font-extrabold text-primary-700 sm:text-2xl">
          {showFees ? t.fees.title : t.fees.titleNoFees}
        </h2>
        {showFees && <p className="text-sm text-slate-600">{t.fees.vat}</p>}
      </div>

      <ul>
        {countries.map((c) => (
          <li key={c.key} className="border-t border-slate-200">
            <a
              href={whatsappLink(`${t.fees.message} ${c.name[language]}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-leaf-50 focus-visible:bg-leaf-50 min-[360px]:gap-3.5 min-[360px]:px-5 sm:gap-4 sm:px-7 sm:py-[18px]"
            >
              <Image
                src={c.flag}
                alt=""
                width={52}
                height={52}
                unoptimized
                className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-black/10 sm:h-[52px] sm:w-[52px]"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold leading-tight sm:text-xl">
                  {c.name[language]}
                </span>
                <span className="mt-1 block text-sm text-slate-600">
                  {c.role[language]}
                </span>
              </span>
              {showFees && (
                <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="text-[min(6.8vw,26px)] font-extrabold tabular-nums leading-none text-leaf-600 sm:text-[32px]">
                    {formatFee(c.fee)}
                  </span>
                  <span className="text-sm text-slate-600">
                    {t.fees.currency}
                  </span>
                </span>
              )}
              <ChatIcon className="hidden h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-leaf-600 sm:block" />
            </a>
          </li>
        ))}
      </ul>

      <p className="bg-primary-50 px-5 py-3.5 text-sm text-primary-800 sm:px-7">
        {t.fees.hint}
      </p>
    </div>
  );
}
