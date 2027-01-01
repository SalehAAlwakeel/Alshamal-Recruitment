"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { phones, site, telLink, whatsappLink } from "@/lib/site";
import LanguageSwitcher from "./LanguageSwitcher";
import { usePhoneLabel } from "./PhoneList";
import { ChatIcon, ClockIcon, CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

function PhoneBar() {
  const { t, language } = useLanguage();
  const label = usePhoneLabel();

  return (
    <div className="bg-primary-900 text-white">
      <div className="mx-auto flex h-10 w-full max-w-6xl items-center justify-between gap-6 px-2 sm:px-6">
        <ul className="flex w-full items-center justify-between sm:justify-start sm:gap-6 lg:w-auto">
          {phones.map((p) => (
            <li key={p.number} className="flex items-center">
              {p.whatsapp && (
                <a
                  href={whatsappLink(undefined, p.number)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.phones.whatsapp} ${p.number}`}
                  className="flex h-10 items-center gap-[3px] px-0.5 text-mint hover:text-white min-[380px]:gap-1 min-[380px]:px-1"
                >
                  <ChatIcon className="h-3.5 w-3.5 min-[380px]:h-4 min-[380px]:w-4" />
                  {!p.call && <PhoneNumber value={p.number} />}
                </a>
              )}
              {p.call && (
                <a
                  href={telLink(p.number)}
                  aria-label={`${t.phones.call} ${p.number}`}
                  className="flex h-10 items-center gap-[3px] px-0.5 text-mint hover:text-white min-[380px]:gap-1 min-[380px]:px-1"
                >
                  <PhoneIcon className="h-3 w-3 min-[380px]:h-3.5 min-[380px]:w-3.5" />
                  <PhoneNumber value={p.number} />
                </a>
              )}
              <span className="hidden ps-1 text-xs text-primary-200 md:inline">
                {label(p)}
              </span>
            </li>
          ))}
        </ul>
        <p className="hidden shrink-0 items-center gap-2 text-xs text-primary-100 lg:flex">
          <ClockIcon className="h-4 w-4" />
          {site.hours[language]}
        </p>
      </div>
    </div>
  );
}

const PhoneNumber = ({ value }: { value: string }) => (
  <span
    dir="ltr"
    className="text-[clamp(10px,3.1vw,12px)] font-semibold tabular-nums text-white min-[400px]:text-[13px] sm:text-sm"
  >
    {value}
  </span>
);

export default function Navbar() {
  const { t, language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenuOpen(false), [pathname]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/helpers", label: t.nav.browseMaids },
    { href: "/requirements", label: t.nav.requirements },
    { href: "/contact", label: t.nav.contactUs },
  ];

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 shadow-[0_1px_0_rgba(11,44,86,0.12)]">
      <PhoneBar />
      <nav aria-label={t.nav.label} className="bg-white">
        <div className="wrap flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Image
              src="/logo.svg"
              alt=""
              width={48}
              height={48}
              priority
              unoptimized
              className="h-11 w-11 shrink-0 md:h-12 md:w-12"
            />
            <span className="truncate text-[min(4.3vw,1rem)] font-extrabold text-primary-700 md:text-lg">
              {site.name[language]}
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-[15px] transition-colors ${
                  isCurrent(l.href)
                    ? "bg-primary-50 font-semibold text-primary-700"
                    : "text-slate-600 hover:text-primary-700"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary-700 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 border-t border-slate-200 bg-white px-4 pb-6 pt-2 shadow-xl md:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className={`block border-b border-slate-100 py-4 text-lg ${
                  isCurrent(l.href)
                    ? "font-bold text-primary-700"
                    : "text-slate-700"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-4">
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
