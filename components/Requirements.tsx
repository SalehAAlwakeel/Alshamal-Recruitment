"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Requirements() {
  const { t } = useLanguage();
  const r = t.requirements;

  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-14">
      <div>
        <h3 className="text-xl font-bold text-primary-700">{r.docsTitle}</h3>
        <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {r.docs.map((item) => (
            <li key={item} className="py-4 leading-relaxed text-slate-700">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-xl font-bold text-primary-700">{r.visaTitle}</h3>
        <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {r.visa.map((item, i) => (
            <li
              key={item}
              className="flex gap-4 py-4 leading-relaxed text-slate-700"
            >
              <span className="w-5 shrink-0 font-bold tabular-nums text-leaf-600">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
