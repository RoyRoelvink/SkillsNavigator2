"use server";

import { redirect } from "next/navigation";
import { createTalentReview } from "../../lib/api";

function parseNullableString(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  return value.trim();
}

function parseNullableNumber(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export async function createTalentReviewAction(formData: FormData) {
  const employeeId = parseNullableString(formData.get("employeeId"));
  const reviewDate = parseNullableString(formData.get("reviewDate"));

  if (!employeeId || !reviewDate) {
    throw new Error("Medewerker en datum zijn verplicht.");
  }

  await createTalentReview({
    employeeId,
    reviewDate,
    cycleName: parseNullableString(formData.get("cycleName")),
    performanceScore: parseNullableNumber(formData.get("performanceScore")),
    potentialScore: parseNullableNumber(formData.get("potentialScore")),
    notes: parseNullableString(formData.get("notes")),
  });

  redirect("/vlootschouw");
}
