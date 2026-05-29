"use server";

import { redirect } from "next/navigation";
import { addSkillAssessmentScores, createSkillAssessment, deleteSkillAssessment, updateSkillAssessment } from "../../lib/api";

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

export async function createSkillAssessmentAction(formData: FormData) {
  const employeeId = parseNullableString(formData.get("employeeId"));
  const skillProfileId = parseNullableString(formData.get("skillProfileId"));
  const assessmentDate = parseNullableString(formData.get("assessmentDate"));

  if (!employeeId || !skillProfileId || !assessmentDate) {
    throw new Error("Medewerker, skillkaart en datum zijn verplicht.");
  }

  const skillIds = formData.getAll("skillId").map((value) => String(value));
  const requiredLevels = formData.getAll("requiredLevel");
  const currentLevels = formData.getAll("currentLevel");
  const growthPotentials = formData.getAll("growthPotential");

  const assessment = await createSkillAssessment({
    employeeId,
    skillProfileId,
    assessmentDate,
    scores: skillIds.map((skillId, index) => ({
      skillId,
      requiredLevelSnapshot: parseNullableNumber(requiredLevels[index] ?? null),
      currentLevel: parseNullableNumber(currentLevels[index] ?? null),
      growthPotential: parseNullableNumber(growthPotentials[index] ?? null),
    })),
  });

  redirect(`/skillscans/${assessment.id}`);
}

export async function addMissingSkillScoresAction(id: string, formData: FormData) {
  const skillIds = formData.getAll("skillId").map((value) => String(value));
  const requiredLevels = formData.getAll("requiredLevel");
  const currentLevels = formData.getAll("currentLevel");
  const growthPotentials = formData.getAll("growthPotential");

  await addSkillAssessmentScores(id, {
    scores: skillIds.map((skillId, index) => ({
      skillId,
      requiredLevelSnapshot: parseNullableNumber(requiredLevels[index] ?? null),
      currentLevel: parseNullableNumber(currentLevels[index] ?? null),
      growthPotential: parseNullableNumber(growthPotentials[index] ?? null),
    })),
  });

  redirect(`/skillscans/${id}`);
}

export async function updateSkillAssessmentAction(id: string, formData: FormData) {
  const skillIds = formData.getAll("skillId").map((value) => String(value));
  const requiredLevels = formData.getAll("requiredLevel");
  const currentLevels = formData.getAll("currentLevel");
  const growthPotentials = formData.getAll("growthPotential");

  await updateSkillAssessment(id, {
    scores: skillIds.map((skillId, index) => ({
      skillId,
      requiredLevelSnapshot: parseNullableNumber(requiredLevels[index] ?? null),
      currentLevel: parseNullableNumber(currentLevels[index] ?? null),
      growthPotential: parseNullableNumber(growthPotentials[index] ?? null),
    })),
  });

  redirect(`/skillscans/${id}`);
}

export async function deleteSkillAssessmentAction(id: string) {
  await deleteSkillAssessment(id);
  redirect("/skillscans");
}
