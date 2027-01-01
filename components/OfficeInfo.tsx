"use client";

import { site } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { ClockIcon, InstagramIcon, PinIcon } from "./Icons";

export function OfficeInfo() {
  const { t, language } = useLanguage();

  return (
    <dl className="space-y-5 text-slate-700">
      <div className="flex gap-3">
        <PinIcon className="mt-1 h-5 w-5 shrink-0 text-primary-600" />
        <div>
          <dt className="font-semibold text-primary-800">
            {t.contact.location}
          </dt>
          <dd className="mt-1 leading-relaxed">{site.address[language]}</dd>
        </div>
      </div>
      <div className="flex gap-3">
        <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-primary-600" />
        <div>
          <dt className="font-semibold text-primary-800">{t.contact.hours}</dt>
          <dd className="mt-1 leading-relaxed">{site.hours[language]}</dd>
        </div>
      </div>
      <div className="flex gap-3">
        <InstagramIcon className="mt-1 h-5 w-5 shrink-0 text-primary-600" />
        <div>
          <dt className="font-semibold text-primary-800">
            {t.contact.followUs}
          </dt>
          <dd className="mt-1">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="text-primary-600 underline underline-offset-4 hover:text-primary-800"
            >
              {site.instagram.handle}
            </a>
          </dd>
        </div>
      </div>
    </dl>
  );
}

export function OfficeMap({ className = "" }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <iframe
      src={site.mapEmbed}
      title={t.contact.mapTitle}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`w-full rounded-3xl border-0 bg-slate-200 ${className}`}
    />
  );
}
