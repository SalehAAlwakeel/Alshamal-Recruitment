import type { Metadata } from "next";
import { requireAuth } from "@/lib/auth";
import { getLeads, getMaids } from "@/lib/data";
import AdminMaidsClient from "@/components/AdminMaidsClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminHelpersPage() {
  await requireAuth();

  try {
    const [maids, leads] = await Promise.all([getMaids(), getLeads()]);
    return <AdminMaidsClient initialMaids={maids} leads={leads} />;
  } catch (err) {
    console.error("AdminHelpersPage error:", err);

    return (
      <div dir="ltr" lang="en" className="wrap max-w-2xl py-16">
        <h1 className="section-title">The admin page could not load</h1>
        <p className="mt-4 leading-relaxed text-slate-700">
          The website could not read the Supabase database. In Netlify, check
          that SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set under
          environment variables, then deploy again. The tables{" "}
          <code>maids</code> and <code>leads</code> must also exist.
        </p>
        <p
          role="alert"
          className="mt-5 whitespace-pre-wrap rounded-xl bg-red-50 p-4 text-sm text-red-800"
        >
          {err instanceof Error ? err.message : "Unknown error"}
        </p>
      </div>
    );
  }
}
