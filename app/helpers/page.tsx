import type { Metadata } from "next";
import { getMaids } from "@/lib/data";
import { findCountry } from "@/lib/site";
import { getMaidDisplayId } from "@/lib/utils";
import MaidsClient from "@/components/MaidsClient";
import type { Maid } from "@/types/maid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "تصفح العاملات",
  description:
    "العاملات المتاحات للاستقدام. اختر العاملة المناسبة وأرسل استفسارك.",
  alternates: { canonical: "/helpers" },
};

export default async function HelpersPage() {
  let maids: Maid[] = [];
  try {
    // Only helpers from the countries in lib/site.ts are public.
    // The others stay in the database and on the admin page.
    const all = await getMaids();
    maids = all
      .map((m) => ({ ...m, maidId: getMaidDisplayId(m, all) }))
      .filter((m) => findCountry(m.nationality));
  } catch (err) {
    // Don't crash the whole site if Supabase isn't configured yet.
    console.error("HelpersPage error:", err);
  }

  return <MaidsClient initialMaids={maids} />;
}
