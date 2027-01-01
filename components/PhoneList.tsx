"use client";

import { phones, telLink, whatsappLink, type Phone } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChatIcon, PhoneIcon } from "./Icons";

export function usePhoneLabel() {
  const { t } = useLanguage();
  return (p: Phone) =>
    p.whatsapp && p.call
      ? t.phones.both
      : p.whatsapp
        ? t.phones.whatsappOnly
        : t.phones.callOnly;
}

/** Large, tappable numbers used in the contact sections. */
export default function PhoneList() {
  const { t } = useLanguage();
  const label = usePhoneLabel();

  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {phones.map((p) => (
        <li
          key={p.number}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4"
        >
          <div>
            <p
              dir="ltr"
              className="text-2xl font-bold tabular-nums text-primary-800 rtl:text-right"
            >
              {p.number}
            </p>
            <p className="mt-0.5 text-sm text-slate-600">{label(p)}</p>
          </div>
          <div className="flex gap-2">
            {p.whatsapp && (
              <a
                href={whatsappLink(undefined, p.number)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-leaf-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-700"
              >
                <ChatIcon className="h-4 w-4" />
                {t.phones.whatsapp}
              </a>
            )}
            {p.call && (
              <a
                href={telLink(p.number)}
                className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                <PhoneIcon className="h-4 w-4" />
                {t.phones.call}
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
