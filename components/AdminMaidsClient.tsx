"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Maid } from "@/types/maid";
import type { Lead } from "@/types/lead";
import { getMaidDisplayId } from "@/lib/utils";
import { findCountry, telLink, whatsappLink } from "@/lib/site";
import { deleteMaidAction } from "@/app/actions/maids";
import { logoutAction } from "@/app/actions/auth";
import MaidForm from "./MaidForm";

interface AdminMaidsClientProps {
  initialMaids: Maid[];
  leads: Lead[];
}

/** 0501234567, 501234567 and +966501234567 all become 0501234567. */
const localPhone = (phone: string) => `0${phone.replace(/^(\+966|0)/, "")}`;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Riyadh",
});

export default function AdminMaidsClient({
  initialMaids,
  leads,
}: AdminMaidsClientProps) {
  const [maids, setMaids] = useState<Maid[]>(initialMaids);
  const [editingMaid, setEditingMaid] = useState<Maid | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const router = useRouter();

  // Sync state with props when initialMaids changes (after refresh)
  useEffect(() => {
    setMaids(initialMaids);
  }, [initialMaids]);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this helper and her photos? This cannot be undone.")) {
      return;
    }

    const result = await deleteMaidAction(id);
    if (result.success) {
      setMaids(maids.filter((m) => m.id !== id));
      showToast("Helper deleted", "success");
      router.refresh();
    } else {
      showToast(result.error || "The helper was not deleted", "error");
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingMaid(null);
  };

  const handleFormSuccess = () => {
    showToast(editingMaid ? "Helper updated" : "Helper added", "success");
    closeForm();
    router.refresh();
  };

  return (
    <div dir="ltr" lang="en" className="wrap py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="section-title">Admin</h1>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              setEditingMaid(null);
              setShowForm(true);
            }}
            className="btn-blue"
          >
            Add helper
          </button>
          <button
            type="button"
            onClick={() => logoutAction()}
            className="btn-outline"
          >
            Log out
          </button>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full px-6 py-3 font-semibold text-white ${
            toast.type === "success" ? "bg-leaf-700" : "bg-red-700"
          }`}
        >
          {toast.message}
        </div>
      )}

      {showForm && (
        <MaidForm
          maid={editingMaid}
          allMaids={maids}
          onSuccess={handleFormSuccess}
          onCancel={closeForm}
        />
      )}

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-primary-800">
          Inquiries ({leads.length})
        </h2>
        {leads.length === 0 ? (
          <p className="mt-3 text-slate-600">
            Inquiries that visitors send from the helpers page appear here.
          </p>
        ) : (
          <ul className="mt-4 max-h-[36rem] divide-y divide-slate-200 overflow-y-auto border-y border-slate-200">
            {leads.map((lead) => {
              const phone = localPhone(lead.phone);
              return (
                <li
                  key={lead.id}
                  className="grid gap-x-6 gap-y-2 py-4 md:grid-cols-[1.2fr_1fr_2fr_auto] md:items-center"
                >
                  <div>
                    <p className="font-semibold">
                      <bdi>{lead.name}</bdi>
                    </p>
                    <p
                      className="text-sm text-slate-600"
                      suppressHydrationWarning
                    >
                      {dateFormat.format(new Date(lead.createdAt))}
                    </p>
                  </div>
                  <p className="text-sm">
                    Helper {lead.maidId.replace("MAID", "")}
                  </p>
                  <p dir="auto" className="text-sm text-slate-700">
                    {[lead.message, lead.email].filter(Boolean).join("\n")}
                  </p>
                  <p className="flex flex-wrap gap-4 text-sm font-semibold">
                    <a
                      href={telLink(phone)}
                      className="text-primary-600 underline"
                    >
                      {phone}
                    </a>
                    <a
                      href={whatsappLink(undefined, phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-leaf-700 underline"
                    >
                      WhatsApp
                    </a>
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-primary-800">
          Helpers ({maids.length})
        </h2>
        <p className="mt-2 text-slate-600">
          Helpers from countries that you no longer offer stay here, but
          visitors cannot see them.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {maids.map((maid) => {
            const displayId = getMaidDisplayId(maid, maids);
            const isPublic = Boolean(findCountry(maid.nationality));
            return (
              <article
                key={maid.id}
                className="overflow-hidden rounded-2xl border border-slate-200"
              >
                <div className="relative aspect-[4/5] bg-slate-100">
                  <Image
                    src={maid.photos[0] || "/helpers/placeholder.svg"}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 270px, 50vw"
                    className={`object-cover ${isPublic ? "" : "opacity-50"}`}
                  />
                </div>
                <div className="p-4">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(displayId);
                      showToast(`${displayId} copied`, "success");
                    }}
                    title="Copy the helper number"
                    className="font-bold tabular-nums text-primary-800 hover:underline"
                  >
                    {displayId}
                  </button>
                  <p className="text-sm text-slate-600">
                    {maid.nationality}
                    {!isPublic && " (hidden from visitors)"}
                  </p>
                  <div className="mt-3 flex gap-4 text-sm font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingMaid(maid);
                        setShowForm(true);
                      }}
                      className="py-1 text-primary-600 underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(maid.id)}
                      className="py-1 text-red-700 underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
