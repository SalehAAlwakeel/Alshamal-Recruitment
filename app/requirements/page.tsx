import type { Metadata } from "next";
import RequirementsContent from "@/components/RequirementsContent";

export const metadata: Metadata = {
  title: "متطلبات الاستقدام",
  description: "الوثائق المطلوبة وخطوات إصدار تأشيرة الاستقدام عبر منصة مساند.",
  alternates: { canonical: "/requirements" },
};

export default function RequirementsPage() {
  return <RequirementsContent />;
}
