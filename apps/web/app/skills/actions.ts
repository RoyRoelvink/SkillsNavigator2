"use server";

import { redirect } from "next/navigation";
import { createSkill, deleteSkill, suggestSkills, updateSkill } from "../../lib/api";

function parseNullableString(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  return value.trim();
}

export async function createSkillAction(formData: FormData) {
  const name = parseNullableString(formData.get("name"));
  const sourceValue = parseNullableString(formData.get("source"));

  if (!name) {
    throw new Error("Naam is verplicht.");
  }

  await createSkill({
    name,
    description: parseNullableString(formData.get("description")),
    source: sourceValue === "ai" ? "ai" : "manual",
  });

  redirect("/skills");
}

export async function createSkillInlineAction(input: { name: string; description?: string | null; source?: "manual" | "ai" }) {
  return createSkill({
    name: input.name,
    description: input.description ?? null,
    source: input.source ?? "manual",
  });
}

export async function updateSkillAction(id: string, formData: FormData) {
  const name = parseNullableString(formData.get("name"));

  if (!name) {
    throw new Error("Naam is verplicht.");
  }

  await updateSkill(id, {
    name,
    description: parseNullableString(formData.get("description")),
  });

  redirect("/skills");
}

export async function deleteSkillAction(id: string) {
  await deleteSkill(id);
  redirect("/skills");
}

export async function suggestSkillsAction(context: string, desiredCount = 15) {
  return suggestSkills(context, desiredCount);
}
