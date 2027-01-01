"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { whatsappLink } from "@/lib/site";
import PageHeader from "./PageHeader";
import PhoneList from "./PhoneList";
import { OfficeInfo, OfficeMap } from "./OfficeInfo";
import { ChatIcon } from "./Icons";

export default function ContactContent() {
  const { t } = useLanguage();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});

  // Opens WhatsApp with the message filled in, so it always reaches the office.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = {
      name: form.name.trim() ? undefined : c.nameRequired,
      message: form.message.trim() ? undefined : c.messageRequired,
    };
    setErrors(next);
    if (next.name || next.message) return;
    window.open(
      whatsappLink(`${c.name}: ${form.name.trim()}\n${form.message.trim()}`),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <PageHeader title={c.title}>{c.subtitle}</PageHeader>

      <section className="py-14 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <PhoneList />
            <div className="mt-8">
              <OfficeInfo />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="self-start rounded-3xl bg-paper p-6 sm:p-8"
          >
            <h2 className="text-2xl font-bold text-primary-800">
              {c.formTitle}
            </h2>
            <p className="mt-2 text-slate-600">{c.formBody}</p>

            <label htmlFor="name" className="mt-6 block font-semibold">
              {c.name}
            </label>
            <input
              id="name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={`field mt-2 ${errors.name ? "field-error" : ""}`}
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-sm text-red-700">
                {errors.name}
              </p>
            )}

            <label htmlFor="message" className="mt-5 block font-semibold">
              {c.message}
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`field mt-2 ${errors.message ? "field-error" : ""}`}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-sm text-red-700">
                {errors.message}
              </p>
            )}

            <button type="submit" className="btn-green mt-6 w-full">
              <ChatIcon />
              {c.send}
            </button>
          </form>
        </div>
      </section>

      <div className="wrap pb-16 md:pb-24">
        <OfficeMap className="h-80 md:h-96" />
      </div>
    </>
  );
}
