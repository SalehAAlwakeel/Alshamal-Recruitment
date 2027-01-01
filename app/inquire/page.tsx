import { Suspense } from "react";
import type { Metadata } from "next";
import InquireForm from "@/components/InquireForm";

export const metadata: Metadata = { title: "أرسل استفسارًا" };

export default function InquirePage() {
  return (
    <Suspense fallback={null}>
      <InquireForm />
    </Suspense>
  );
}
