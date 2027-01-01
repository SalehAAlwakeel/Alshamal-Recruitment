"use server";

import { nanoid } from "nanoid";
import { createLead } from "@/lib/data";
import { leadSchema } from "@/lib/validation";

export async function submitLead(
  input: unknown
): Promise<{ success: boolean }> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) return { success: false };

  try {
    await createLead({
      ...parsed.data,
      id: nanoid(),
      email: parsed.data.email || undefined,
      createdAt: new Date().toISOString(),
    });
    return { success: true };
  } catch (err) {
    console.error("submitLead error:", err);
    return { success: false };
  }
}
