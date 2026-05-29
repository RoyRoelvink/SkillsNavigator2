import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import {
  getAiSuggestions,
  getCatalogSuggestions,
  normalizeSkillName,
  parseManualSkillLines,
} from "../../../lib/skill-sources";
import type { SkillCandidate } from "../../../lib/skill-sources";
import { getDepartments, getJobRoles, getSkills } from "../../../lib/api";
import { createSkillProfileBuilderAction } from "../actions";
import { SkillProfileBuilderClient } from "./skill-profile-builder-client";

export const dynamic = "force-dynamic";

function searchValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[value.length - 1] ?? "";
  }

  return value ?? "";
}

export default async function SkillProfileBuilderPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = searchParams ? await searchParams : {};
  const targetType = searchValue(params.targetType) || "job_role";
  const targetId = searchValue(params.targetId);
  const newJobRoleName = searchValue(params.newJobRoleName);
  const newDepartmentName = searchValue(params.newDepartmentName);
  const newJobRoleDescription = searchValue(params.newJobRoleDescription);
  const workItemName = searchValue(params.workItemName);
  const context = searchValue(params.context);
  const manualSkills = searchValue(params.manualSkills);
  const desiredCount = Math.min(25, Math.max(1, Number(searchValue(params.desiredCount) || 15)));
  const includeEsco = searchValue(params.includeEsco) !== "off";
  const includeAi = searchValue(params.includeAi) !== "off";

  const [departments, jobRoles, skills] = await Promise.all([
    getDepartments(),
    getJobRoles(),
    getSkills(),
  ]);
  const selectedJobRole = jobRoles.find((jobRole) => jobRole.id === targetId);
  const selectedDepartment = departments.find((department) => department.id === targetId);
  const targetDisplay =
    targetType === "job_role"
      ? selectedJobRole?.name || newJobRoleName
      : targetType === "department"
        ? selectedDepartment?.name || newDepartmentName
        : workItemName || "";
  const selectedDescription =
    targetType === "job_role"
      ? selectedJobRole?.description || newJobRoleDescription || context
      : targetType === "department"
        ? selectedDepartment?.description || context
        : context;
  const existingNames = new Set(skills.map((skill) => normalizeSkillName(skill.name)));
  const suggestionContext = [
    targetType,
    selectedJobRole?.name,
    selectedJobRole?.description,
    selectedDepartment?.name,
    selectedDepartment?.description,
    newJobRoleName,
    newDepartmentName,
    newJobRoleDescription,
    workItemName,
    context,
    manualSkills,
  ]
    .filter(Boolean)
    .join(" ");
  const manualCandidates = parseManualSkillLines(manualSkills, existingNames);
  const escoCandidates = includeEsco ? getCatalogSuggestions(suggestionContext, "esco", existingNames) : [];
  const aiCandidates = includeAi
    ? getAiSuggestions(
        suggestionContext,
        targetDisplay || selectedDescription || context,
        existingNames,
        desiredCount,
      )
    : [];
  const candidates = [...manualCandidates, ...escoCandidates, ...aiCandidates]
    .filter(
      (candidate, index, all) =>
        all.findIndex((other) => normalizeSkillName(other.name) === normalizeSkillName(candidate.name)) === index,
    )
    .slice(0, desiredCount)
    .map((candidate, index) => ({ ...candidate, index }));

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Skill Intelligence</p>
          <h1>Skillkaart bouwer</h1>
        </div>
        <Link className="secondaryButton" href="/skillkaarten">
          Terug naar skillkaarten
        </Link>
      </header>

      <SkillProfileBuilderClient
        action={createSkillProfileBuilderAction}
        candidates={candidates as Array<SkillCandidate & { index: number }>}
        departments={departments}
        initial={{
          context,
          desiredCount,
          includeAi,
          includeEsco,
          manualSkills,
        newJobRoleDescription,
        newJobRoleName,
          newDepartmentName,
          selectedDescription,
          targetDisplay,
          targetId,
          targetType,
          workItemName,
        }}
        jobRoles={jobRoles}
      />
    </AppShell>
  );
}
