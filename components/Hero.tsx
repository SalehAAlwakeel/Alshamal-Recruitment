"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { whatsappLink } from "@/lib/site";
import FeeBoard from "./FeeBoard";
import { ChatIcon, CheckIcon } from "./Icons";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-primary-700 text-white">
      {/* The ring of the company logo, enlarged past the edge of the page */}
      <svg
        aria-hidden
        viewBox="0 0 800 800"
        className="pointer-events-none absolute -top-40 end-[-22rem] h-[56rem] w-[56rem] text-primary-500/35 md:-top-56 md:end-[-16rem] md:h-[70rem] md:w-[70rem]"
      >
        <circle
          cx="400"
          cy="400"
          r="340"
          fill="none"
          stroke="currentColor"
          strokeWidth="44"
        />
      </svg>

      <div className="wrap relative grid items-center gap-8 py-8 md:py-16 lg:grid-cols-[1fr_minmax(0,540px)] lg:gap-14 lg:py-20">
        <div>
          <h1 className="text-[min(10.6vw,3.4rem)] font-black leading-[1.25] sm:text-7xl sm:leading-[1.16] lg:text-[4.4rem] xl:text-[5rem]">
            {t.home.heroLine1} <br className="hidden lg:block" />
            <span className="whitespace-nowrap text-mint">
              {t.home.heroLine2}
            </span>
          </h1>
          <p className="mt-3 max-w-[30rem] leading-relaxed text-primary-100 sm:mt-5 sm:text-lg sm:leading-loose">
            {t.home.heroBody}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
            <a
              href={whatsappLink(t.home.heroMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[15px]"
            >
              <ChatIcon />
              {t.home.heroWhatsapp}
            </a>
            <Link
              href="/helpers"
              className="btn border-2 border-white/50 py-3 text-white hover:border-white hover:bg-white/10 max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[15px]"
            >
              {t.nav.browseMaids}
            </Link>
          </div>
        </div>

        <FeeBoard />
      </div>

      <div className="relative bg-primary-900">
        <ul className="wrap grid gap-x-8 gap-y-3 py-5 text-[15px] text-primary-100 sm:grid-cols-2 lg:flex lg:justify-between">
          {t.home.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2.5">
              <CheckIcon className="h-5 w-5 shrink-0 text-mint" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
