"use client";

import Link from "next/link";
import Hero from "@/components/Hero";
import PhoneList from "@/components/PhoneList";
import Requirements from "@/components/Requirements";
import { OfficeInfo, OfficeMap } from "@/components/OfficeInfo";
import { useLanguage } from "@/contexts/LanguageContext";

const reviews = [
  {
    name: "Noura Alfawaz",
    text: "اول تجربة والله وان شاءالله يعتمد هالمكتب انا واختي قدمنا عن طريقهم والعاملة وصلت لنا بعد شهر بالضبط. خدمة العملاء ممتازة ومتجاوبين الله يجزاهم خير، والعاملة للحين امورها زينة معنا الله يتمم لنا ولكم كل خير 🙏🏼",
  },
  {
    name: "Danah S",
    text: "الاستقبال والتعامل مع الاخ ايمن رائع جدًا وعدوني ان العامله بتوصل خلال شهر وفعلًا جتني خلال شهر و ٥ ايام كل الشكر لهم جميعًا",
  },
  {
    name: "Wafa Als",
    text: "فعلاً مكتب قمة في المهنية والاحتراف. تعامل محترم مع العميل ومتابعة مستمرة ورد سريع على استفسارات العميل، شاكرة لكم.",
  },
  {
    name: "سعود عبدالله",
    text: "خدمه ممتازه وصلتني العامله بالوقت المحدد لي، اخص بالشكر الاخ ايمن تعامل واسلوب اكثر من رائع 👍👍👍",
  },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />

      <section className="py-16 md:py-24">
        <div className="wrap">
          <h2 className="section-title">{t.home.processTitle}</h2>
          <p className="mt-3 text-lg text-slate-600">{t.home.processBody}</p>

          <ol className="mt-10 md:mt-14 md:grid md:grid-cols-4 md:gap-y-12">
            {t.home.steps.map((step, i) => (
              <li
                key={step.title}
                className="relative flex gap-5 pb-8 last:pb-0 md:block md:pb-0 md:pe-8"
              >
                {/* line to the next step: down on phones, across on desktop */}
                {i < t.home.steps.length - 1 && (
                  <span
                    aria-hidden
                    className={`absolute bottom-0 start-[21px] top-11 w-0.5 bg-leaf-100 md:bottom-auto md:end-0 md:start-11 md:top-[21px] md:h-0.5 md:w-auto ${
                      i === 3 ? "md:hidden" : ""
                    }`}
                  />
                )}
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-leaf-600 text-lg font-bold tabular-nums text-white">
                  {i + 1}
                </span>
                <div className="pt-1.5 md:pt-5">
                  <h3 className="text-lg font-bold text-primary-800">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-slate-600">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">{t.requirements.title}</h2>
              <p className="mt-3 text-lg text-slate-600">
                {t.requirements.body}
              </p>
            </div>
            <Link href="/requirements" className="btn-outline">
              {t.requirements.more}
            </Link>
          </div>
          <div className="mt-10">
            <Requirements />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <h2 className="section-title">{t.home.aboutTitle}</h2>
            {t.home.about.map((p) => (
              <p key={p} className="mt-5 text-lg leading-loose text-slate-700">
                {p}
              </p>
            ))}
          </div>
          <div>
            <h2 className="section-title">{t.home.reviewsTitle}</h2>
            <div
              dir="rtl"
              lang="ar"
              className="mt-6 gap-x-10 text-right sm:columns-2"
            >
              {reviews.map((r) => (
                <figure
                  key={r.name}
                  className="mb-8 break-inside-avoid border-t-2 border-leaf-500 pt-4"
                >
                  <blockquote className="leading-loose text-slate-700">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-3 font-semibold text-primary-800">
                    {r.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-paper py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title">{t.home.contactTitle}</h2>
            <div className="mt-7">
              <PhoneList />
            </div>
            <div className="mt-8">
              <OfficeInfo />
            </div>
          </div>
          <OfficeMap className="h-80 lg:h-full lg:min-h-[30rem]" />
        </div>
      </section>
    </>
  );
}
