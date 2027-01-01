"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Maid } from "@/types/maid";
import { getMaidDisplayId } from "@/lib/utils";
import { countries, findCountry, whatsappLink } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import MaidCard from "./MaidCard";
import PageHeader from "./PageHeader";
import { ChatIcon } from "./Icons";

interface MaidsClientProps {
  initialMaids: Maid[];
}

export default function MaidsClient({ initialMaids }: MaidsClientProps) {
  const { t, language } = useLanguage();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [countryKey, setCountryKey] = useState<string | null>(null);
  const lastRefreshAt = useRef(0);

  // Keep the public list in sync when the user switches back from the admin tab.
  useEffect(() => {
    const maybeRefresh = () => {
      const now = Date.now();
      if (now - lastRefreshAt.current < 2000) return;
      lastRefreshAt.current = now;
      router.refresh();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") maybeRefresh();
    };

    window.addEventListener("focus", maybeRefresh);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("focus", maybeRefresh);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [router]);

  // Countries that actually have helpers listed right now
  const available = useMemo(
    () =>
      countries.filter((c) =>
        initialMaids.some((m) => findCountry(m.nationality)?.key === c.key)
      ),
    [initialMaids]
  );

  const filteredMaids = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return initialMaids.filter((maid) => {
      if (countryKey && findCountry(maid.nationality)?.key !== countryKey) {
        return false;
      }
      return (
        !query ||
        getMaidDisplayId(maid, initialMaids).toLowerCase().includes(query)
      );
    });
  }, [initialMaids, searchQuery, countryKey]);

  const isEmpty = initialMaids.length === 0;

  return (
    <>
      <PageHeader title={t.maids.title}>{t.maids.intro}</PageHeader>

      <div className="wrap py-10 md:py-14">
        {!isEmpty && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div
              role="group"
              aria-label={t.maids.nationality}
              className="flex flex-wrap gap-2"
            >
              {[null, ...available].map((c) => {
                const active = countryKey === (c?.key ?? null);
                return (
                  <button
                    key={c?.key ?? "all"}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCountryKey(c?.key ?? null)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "border-primary-600 bg-primary-600 text-white"
                        : "border-slate-300 text-slate-700 hover:border-primary-400"
                    }`}
                  >
                    {c && (
                      <Image
                        src={c.flag}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="h-5 w-5 rounded-full object-cover ring-1 ring-black/10"
                      />
                    )}
                    {c ? c.name[language] : t.maids.all}
                  </button>
                );
              })}
            </div>

            <div className="w-full sm:w-72">
              <label
                htmlFor="helper-search"
                className="mb-2 block text-sm font-semibold"
              >
                {t.maids.searchLabel}
              </label>
              <input
                id="helper-search"
                type="search"
                inputMode="numeric"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.maids.searchPlaceholder}
                className="field"
              />
            </div>
          </div>
        )}

        {filteredMaids.length > 0 ? (
          <>
            <p className="mb-5 text-slate-600" aria-live="polite">
              {t.maids.count}: {filteredMaids.length}
            </p>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {filteredMaids.map((maid) => (
                <MaidCard
                  key={maid.id}
                  maid={maid}
                  maidDisplayId={getMaidDisplayId(maid, initialMaids)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-3xl bg-paper px-6 py-14 text-center">
            <p className="text-xl font-bold text-primary-800">
              {isEmpty ? t.maids.empty : t.maids.noResults}
            </p>
            <p className="mt-2 text-slate-600">
              {isEmpty ? t.maids.emptyHint : t.maids.noResultsHint}
            </p>
            <a
              href={whatsappLink(t.home.heroMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green mt-6"
            >
              <ChatIcon />
              {t.maids.askWhatsapp}
            </a>
          </div>
        )}
      </div>
    </>
  );
}
