"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { phones, site, telLink, whatsappLink } from "@/lib/site";
import { usePhoneLabel } from "./PhoneList";
import { InstagramIcon } from "./Icons";

export default function Footer() {
  const { t, language } = useLanguage();
  const label = usePhoneLabel();

  return (
    <footer className="bg-primary-900 text-primary-100">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_0.8fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="" width={52} height={52} unoptimized />
            <p className="text-lg font-extrabold text-white">
              {site.name[language]}
            </p>
          </div>
          <p className="mt-4 max-w-xs leading-relaxed">{t.footer.tagline}</p>
          <p className="mt-3 text-sm text-primary-200">
            {t.footer.register} <span dir="ltr">{site.commercialRegister}</span>
          </p>
        </div>

        <div>
          <h2 className="font-bold text-white">{t.footer.contactUs}</h2>
          <ul className="mt-4 space-y-3">
            {phones.map((p) => (
              <li key={p.number}>
                <a
                  href={
                    p.call
                      ? telLink(p.number)
                      : whatsappLink(undefined, p.number)
                  }
                  className="group inline-block"
                >
                  <span
                    dir="ltr"
                    className="font-semibold tabular-nums text-white group-hover:text-mint"
                  >
                    {p.number}
                  </span>
                  <span className="block text-sm">{label(p)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-white">{t.footer.links}</h2>
          <ul className="mt-4 space-y-3">
            {[
              ["/", t.nav.home],
              ["/helpers", t.nav.browseMaids],
              ["/requirements", t.nav.requirements],
              ["/contact", t.nav.contactUs],
            ].map(([href, text]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-white">{t.footer.visit}</h2>
          <p className="mt-4 leading-relaxed">{site.address[language]}</p>
          <p className="mt-3 leading-relaxed">{site.hours[language]}</p>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 hover:text-white"
          >
            <InstagramIcon />
            <span dir="ltr">{site.instagram.handle}</span>
          </a>
        </div>
      </div>
      <div className="wrap">
        <p className="flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 py-6 text-sm text-primary-200">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name[language]}
          </span>
          <span>{t.footer.rights}</span>
        </p>
      </div>
    </footer>
  );
}
