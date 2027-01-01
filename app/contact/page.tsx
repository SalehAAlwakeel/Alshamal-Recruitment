import type { Metadata } from "next";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description:
    "أرقام شركة الشمال للاستقدام وعنوان المكتب في حي الازدهار بالرياض وأوقات العمل.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactContent />;
}
