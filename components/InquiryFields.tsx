"use client";

import { useState, type FormEvent } from "react";
import { submitLead } from "@/app/actions/leads";
import { leadSchema, cleanPhoneNumber } from "@/lib/validation";
import { whatsappLink } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChatIcon, CheckIcon } from "./Icons";

type Field = "name" | "phone" | "email" | "message";

export default function InquiryFields({ maidId }: { maidId: string }) {
  const { t } = useLanguage();
  const q = t.inquire;
  const displayId = maidId.replace("MAID", "");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<Field | "submit", string>>
  >({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = leadSchema.safeParse({
      maidId,
      name: form.name.trim(),
      phone: cleanPhoneNumber(form.phone),
      email: form.email.trim() || undefined,
      message: form.message.trim() || undefined,
    });
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field;
        next[field] =
          field === "name"
            ? q.nameError
            : field === "phone"
              ? q.phoneError
              : field === "email"
                ? q.emailError
                : issue.message;
      }
      setErrors(next);
      return;
    }

    setStatus("sending");
    try {
      const result = await submitLead(parsed.data);
      if (!result.success) throw new Error("not saved");
      setStatus("sent");
    } catch {
      setErrors({ submit: q.submitError });
      setStatus("idle");
    }
  };

  const whatsapp = (
    <a
      href={whatsappLink(`${q.whatsappMessage} ${displayId}.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-green"
    >
      <ChatIcon />
      {q.followWhatsapp}
    </a>
  );

  if (status === "sent") {
    return (
      <div className="py-8 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf-100 text-leaf-700">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-primary-800">
          {q.success}
        </h2>
        <p className="mb-7 mt-2 text-slate-600">{q.successMessage}</p>
        {whatsapp}
      </div>
    );
  }

  const field = (
    key: Field,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {}
  ) => (
    <div>
      <label htmlFor={`inquiry-${key}`} className="mb-2 block font-semibold">
        {label}
      </label>
      <input
        id={`inquiry-${key}`}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        aria-invalid={Boolean(errors[key])}
        className={`field ${errors[key] ? "field-error" : ""}`}
        {...props}
      />
      {errors[key] && (
        <p className="mt-1.5 text-sm text-red-700">{errors[key]}</p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {displayId && (
        <p className="rounded-xl bg-primary-50 px-4 py-3 text-primary-800">
          {t.maids.maidId}:{" "}
          <span dir="ltr" className="font-bold tabular-nums">
            {displayId}
          </span>
        </p>
      )}
      {field("name", q.name, { autoComplete: "name", maxLength: 100 })}
      {field("phone", q.phone, {
        type: "tel",
        inputMode: "tel",
        autoComplete: "tel",
        dir: "ltr",
        placeholder: q.phonePlaceholder,
      })}
      {field("email", q.email, {
        type: "email",
        autoComplete: "email",
        dir: "ltr",
      })}
      <div>
        <label htmlFor="inquiry-message" className="mb-2 block font-semibold">
          {q.message}
        </label>
        <textarea
          id="inquiry-message"
          rows={3}
          maxLength={1000}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="field"
        />
      </div>
      {errors.submit && (
        <div role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">
          <p className="mb-4">{errors.submit}</p>
          {whatsapp}
        </div>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-blue w-full"
      >
        {status === "sending" ? q.submitting : q.submit}
      </button>
    </form>
  );
}
