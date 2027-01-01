"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import PageHeader from "./PageHeader";
import Requirements from "./Requirements";

export default function RequirementsContent() {
  const { t } = useLanguage();
  const r = t.requirements;

  return (
    <>
      <PageHeader title={r.title}>{r.body}</PageHeader>

      <section className="py-14 md:py-20">
        <div className="wrap">
          <Requirements />
        </div>
      </section>

      <section className="bg-paper py-14 md:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title">{r.musanedTitle}</h2>
            <p className="mt-4 text-lg leading-loose text-slate-700">
              {r.musanedBody}
            </p>
            <a
              href="https://www.musaned.com.sa/ar/login"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue mt-7"
            >
              {r.musanedLink}
            </a>
          </div>
          <div>
            <div className="relative overflow-hidden rounded-3xl bg-primary-900 pt-[56.25%]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/wlLjqeDDi2Y"
                title={r.videoTitle}
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
                allow="encrypted-media; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-slate-600">{r.videoTitle}</p>
          </div>
        </div>
      </section>
    </>
  );
}
