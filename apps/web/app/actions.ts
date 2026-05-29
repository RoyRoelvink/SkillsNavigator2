"use server";

import { revalidatePath } from "next/cache";
import { createTenant, deleteTenant } from "../lib/api";

function parseString(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  return value.trim();
}

export async function createTenantAction(formData: FormData) {
  const name = parseString(formData.get("name"));

  if (!name) {
    throw new Error("Organisatienaam is verplicht.");
  }

  await createTenant({
    name,
    slug: parseString(formData.get("slug")),
    country: parseString(formData.get("country")) ?? "NL",
  });

  revalidatePath("/");
}

export async function deleteTenantAction(id: string) {
  await deleteTenant(id);
  revalidatePath("/");
}
