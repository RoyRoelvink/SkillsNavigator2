"use server";

import { redirect } from "next/navigation";
import {
  commitEmployeeImport,
  createEmployee,
  createJobRole,
  deactivateEmployee,
  deleteEmployee,
  previewEmployeeImport,
  type EmployeeImportField,
  type EmployeeImportRow,
  updateEmployee,
  bulkDeleteEmployees,
} from "../../lib/api";

function parseNullableNumber(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseNullableString(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  return value.trim();
}

export async function createEmployeeAction(formData: FormData) {
  const displayName = parseNullableString(formData.get("displayName"));
  const newJobRoleName = parseNullableString(formData.get("newJobRoleName"));

  if (!displayName) {
    throw new Error("Naam is verplicht.");
  }

  let jobRoleId = parseNullableString(formData.get("jobRoleId"));

  if (!jobRoleId && newJobRoleName) {
    const jobRole = await createJobRole({
      name: newJobRoleName,
      description: parseNullableString(formData.get("newJobRoleDescription")),
    });
    jobRoleId = jobRole.id;
  }

  await createEmployee({
    displayName,
    email: parseNullableString(formData.get("email")),
    jobRoleId,
    departmentId: parseNullableString(formData.get("departmentId")),
    teamId: parseNullableString(formData.get("teamId")),
    fte: parseNullableNumber(formData.get("fte")),
    weeklyHours: parseNullableNumber(formData.get("weeklyHours")),
  });

  redirect("/medewerkers");
}

export async function updateEmployeeAction(id: string, formData: FormData) {
  const displayName = parseNullableString(formData.get("displayName"));
  const newJobRoleName = parseNullableString(formData.get("newJobRoleName"));

  if (!displayName) {
    throw new Error("Naam is verplicht.");
  }

  let jobRoleId = parseNullableString(formData.get("jobRoleId"));

  if (!jobRoleId && newJobRoleName) {
    const jobRole = await createJobRole({
      name: newJobRoleName,
      description: parseNullableString(formData.get("newJobRoleDescription")),
    });
    jobRoleId = jobRole.id;
  }

  await updateEmployee(id, {
    displayName,
    email: parseNullableString(formData.get("email")),
    jobRoleId,
    departmentId: parseNullableString(formData.get("departmentId")),
    teamId: parseNullableString(formData.get("teamId")),
    fte: parseNullableNumber(formData.get("fte")),
    weeklyHours: parseNullableNumber(formData.get("weeklyHours")),
  });

  redirect(`/medewerkers/${id}`);
}

export async function deactivateEmployeeAction(id: string) {
  await deactivateEmployee(id);
  redirect(`/medewerkers/${id}`);
}

export async function deleteEmployeeAction(id: string) {
  await deleteEmployee(id);
  redirect("/medewerkers");
}

export async function bulkDeleteEmployeesAction(formData: FormData) {
  const mode = formData.get("mode") === "all" ? "all" : "inactive";
  const result = await bulkDeleteEmployees(mode);
  redirect(`/medewerkers?bulkDeleted=${result.deleted}&bulkMode=${mode}`);
}

export async function previewEmployeeImportAction(rows: EmployeeImportRow[]) {
  return previewEmployeeImport(rows);
}

export async function commitEmployeeImportAction(
  rows: EmployeeImportRow[],
  mapping: Partial<Record<EmployeeImportField, string>>,
) {
  return commitEmployeeImport(rows, mapping);
}
