"use server";

import { redirect } from "next/navigation";
import {
  activateSkillProfile,
  addSkillRequirement,
  createDepartment,
  createSkill,
  createJobRole,
  createSkillProfile,
  deleteSkillProfile,
  getSkills,
  removeSkillRequirement,
  updateSkillRequirement,
} from "../../lib/api";
import { normalizeSkillName } from "../../lib/skill-sources";

function parseNullableString(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  return value.trim();
}

export async function createSkillProfileAction(formData: FormData) {
  const targetType = parseNullableString(formData.get("targetType"));
  const targetId = parseNullableString(formData.get("targetId"));
  const name = parseNullableString(formData.get("name"));
  const skillId = parseNullableString(formData.get("skillId"));
  const requiredLevel = Number(formData.get("requiredLevel") ?? 3);
  const requirementType = parseNullableString(formData.get("requirementType"));

  if (targetType !== "job_role" && targetType !== "department" && targetType !== "team") {
    throw new Error("Type is verplicht.");
  }
  if (!targetId || !name) {
    throw new Error("Doel en naam zijn verplicht.");
  }

  const profile = await createSkillProfile({
    targetType,
    targetId,
    name,
    description: parseNullableString(formData.get("description")),
  });

  if (skillId) {
    await addSkillRequirement(profile.id, {
      skillId,
      requiredLevel: Number.isFinite(requiredLevel) ? requiredLevel : 3,
      requirementType: requirementType === "desired" ? "desired" : "required",
    });
  }

  redirect("/skillkaarten");
}

function parseNumber(value: FormDataEntryValue | null, fallback: number) {
  const parsed = Number(value ?? fallback);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export async function createSkillProfileBuilderAction(formData: FormData) {
  const targetType = parseNullableString(formData.get("targetType"));
  const targetIdFromSelect = parseNullableString(formData.get("targetId"));
  const newJobRoleName = parseNullableString(formData.get("newJobRoleName"));
  const newDepartmentName = parseNullableString(formData.get("newDepartmentName"));
  const workItemName = parseNullableString(formData.get("workItemName"));
  const name = parseNullableString(formData.get("name"));
  const description = parseNullableString(formData.get("description"));
  const selectedIndexes = formData.getAll("selectedCandidate");

  if (targetType !== "job_role" && targetType !== "department" && targetType !== "team" && targetType !== "work_item") {
    throw new Error("Type is verplicht.");
  }

  let targetId = targetType === "work_item" ? workItemName : targetIdFromSelect;

  if (targetType === "job_role" && !targetId && newJobRoleName) {
    const jobRole = await createJobRole({
      name: newJobRoleName,
      description: parseNullableString(formData.get("newJobRoleDescription")),
    });
    targetId = jobRole.id;
  }

  if (targetType === "department" && !targetId && newDepartmentName) {
    const department = await createDepartment({
      name: newDepartmentName,
      description,
    });
    targetId = department.id;
  }

  if (!targetId || !name) {
    throw new Error("Doel en naam zijn verplicht.");
  }

  if (selectedIndexes.length === 0) {
    throw new Error("Selecteer minimaal een skill.");
  }

  const existingSkills = await getSkills();
  const skillsByName = new Map(existingSkills.map((skill) => [normalizeSkillName(skill.name), skill]));
  const selectedCandidates = new Map<
    string,
    {
      name: string;
      description: string | null;
      source: "manual" | "esco" | "ai";
      requiredLevel: number;
      requirementType: "required" | "desired";
    }
  >();

  for (const rawIndex of selectedIndexes) {
    const index = String(rawIndex);
    const candidateName = parseNullableString(formData.get(`candidateName-${index}`));

    if (!candidateName) {
      continue;
    }

    const source = parseNullableString(formData.get(`candidateSource-${index}`));
    const requirementType = parseNullableString(formData.get(`candidateRequirementType-${index}`));
    const normalizedName = normalizeSkillName(candidateName);

    selectedCandidates.set(normalizedName, {
      name: candidateName,
      description: parseNullableString(formData.get(`candidateDescription-${index}`)),
      source: source === "esco" || source === "ai" ? source : "manual",
      requiredLevel: Math.min(5, Math.max(1, parseNumber(formData.get(`candidateLevel-${index}`), 3))),
      requirementType: requirementType === "desired" ? "desired" : "required",
    });
  }

  const profile = await createSkillProfile({
    targetType,
    targetId,
    name,
    description,
  });

  for (const candidate of selectedCandidates.values()) {
    let skill = skillsByName.get(normalizeSkillName(candidate.name));

    if (!skill) {
      skill = await createSkill({
        name: candidate.name,
        description: candidate.description,
        source: candidate.source === "esco" ? "esco" : candidate.source,
      });
      skillsByName.set(normalizeSkillName(skill.name), skill);
    }

    await addSkillRequirement(profile.id, {
      skillId: skill.id,
      requiredLevel: candidate.requiredLevel,
      requirementType: candidate.requirementType,
      source: candidate.source === "esco" ? "library" : candidate.source,
    });
  }

  redirect(`/skillkaarten/${profile.id}`);
}

export async function addSkillRequirementAction(id: string, formData: FormData) {
  const skillId = parseNullableString(formData.get("skillId"));
  const requiredLevel = Number(formData.get("requiredLevel") ?? 3);
  const requirementType = parseNullableString(formData.get("requirementType"));

  if (!skillId) {
    throw new Error("Skill is verplicht.");
  }

  await addSkillRequirement(id, {
    skillId,
    requiredLevel: Number.isFinite(requiredLevel) ? requiredLevel : 3,
    requirementType: requirementType === "desired" ? "desired" : "required",
  });

  redirect(`/skillkaarten/${id}`);
}

export async function removeSkillRequirementAction(
  id: string,
  requirementId: string,
) {
  await removeSkillRequirement(id, requirementId);
  redirect(`/skillkaarten/${id}`);
}

export async function updateSkillRequirementAction(
  id: string,
  requirementId: string,
  formData: FormData,
) {
  const requiredLevel = Math.min(5, Math.max(1, parseNumber(formData.get("requiredLevel"), 3)));
  const weight = Math.min(10, Math.max(0, parseNumber(formData.get("weight"), 1)));
  const requirementType = parseNullableString(formData.get("requirementType"));

  await updateSkillRequirement(id, requirementId, {
    requiredLevel,
    weight,
    requirementType: requirementType === "desired" ? "desired" : "required",
  });

  redirect(`/skillkaarten/${id}`);
}

export async function activateSkillProfileAction(id: string) {
  await activateSkillProfile(id);
  redirect(`/skillkaarten/${id}`);
}

export async function deleteSkillProfileAction(id: string) {
  await deleteSkillProfile(id);
  redirect("/skillkaarten");
}
