export type DashboardSummary = {
  activeEmployees: number;
  skills: number;
  activeSkillProfiles: number;
  openAssessments: number;
};

export type EmployeeSummary = {
  id: string;
  displayName: string;
  email: string | null;
  fte: string | number | null;
  weeklyHours: string | number | null;
  status: "active" | "inactive" | "out_of_scope";
  department: {
    id: string;
    name: string;
  } | null;
  team: {
    id: string;
    name: string;
  } | null;
  jobRole: {
    id: string;
    name: string;
  } | null;
  manager: {
    id: string;
    displayName: string;
  } | null;
};

export type EmployeeDetail = EmployeeSummary & {
  employeeNumber: string | null;
  externalKey: string | null;
  skillAssessments: Array<{
    id: string;
    assessmentDate: string;
    status: "draft" | "final" | "archived";
  }>;
  talentReviews: Array<{
    id: string;
    reviewDate: string;
    status: "draft" | "final" | "archived";
    performanceScore: number | null;
    potentialScore: number | null;
  }>;
};

export type DepartmentSummary = {
  id: string;
  name: string;
  description?: string | null;
  _count?: {
    employees: number;
  };
};

export type CreateDepartmentInput = {
  name: string;
  description?: string | null;
};

export type TeamSummary = {
  id: string;
  name: string;
  description?: string | null;
  department: {
    id: string;
    name: string;
  } | null;
  _count?: {
    employees: number;
  };
};

export type TenantSummary = {
  id: string;
  name: string;
  slug: string;
  status: "trial" | "active" | "inactive";
  country: string;
  _count: {
    departments: number;
    teams: number;
    jobRoles: number;
    employees: number;
  };
};

export type JobRoleSummary = {
  id: string;
  name: string;
  description?: string | null;
};

export type CreateJobRoleInput = {
  name: string;
  description?: string | null;
};

export type SkillSummary = {
  id: string;
  name: string;
  description: string | null;
  source: "manual" | "import" | "esco" | "ai" | "system";
  status: "active" | "inactive" | "merged";
  category: {
    id: string;
    name: string;
  } | null;
  aliases: Array<{
    id: string;
    alias: string;
  }>;
  _count: {
    profileRequirements: number;
    assessmentScores: number;
  };
};

export type SkillSuggestion = {
  name: string;
  description: string;
  cluster: string;
  reason: string;
};

export type CreateSkillInput = {
  name: string;
  description?: string | null;
  source?: "manual" | "import" | "esco" | "ai" | "system";
};

export type UpdateSkillInput = Partial<CreateSkillInput> & {
  status?: "active" | "inactive" | "merged";
};

export type SkillProfileSummary = {
  id: string;
  targetType: "job_role" | "department" | "team" | "work_item";
  targetId: string;
  name: string;
  description: string | null;
  status: "draft" | "active" | "archived";
  requirements: Array<{
    id: string;
    requiredLevel: number;
    weight: string | number;
    requirementType: "required" | "desired";
    skill: {
      id: string;
      name: string;
      description: string | null;
    };
  }>;
};

export type SkillAssessmentSummary = {
  id: string;
  assessmentDate: string;
  status: "draft" | "final" | "archived";
  employee: EmployeeSummary;
  skillProfile: {
    id: string;
    name: string;
  };
  scores: Array<{
    id: string;
    currentLevel: number | null;
    growthPotential: number | null;
    requiredLevelSnapshot?: number | null;
    skill?: {
      id: string;
      name: string;
    };
  }>;
};

export type SkillAssessmentDetail = {
  id: string;
  assessmentDate: string;
  status: "draft" | "final" | "archived";
  employee: EmployeeSummary;
  skillProfile: SkillProfileSummary;
  scores: Array<{
    id: string;
    requiredLevelSnapshot: number | null;
    currentLevel: number | null;
    growthPotential: number | null;
    skill: {
      id: string;
      name: string;
    };
  }>;
};

export type CreateSkillAssessmentInput = {
  employeeId: string;
  skillProfileId: string;
  assessmentDate: string;
  scores: Array<{
    skillId: string;
    requiredLevelSnapshot?: number | null;
    currentLevel?: number | null;
    growthPotential?: number | null;
  }>;
};

export type TalentReviewSummary = {
  id: string;
  reviewDate: string;
  cycleName: string | null;
  performanceScore: number | null;
  potentialScore: number | null;
  status: "draft" | "final" | "archived";
  employee: {
    id: string;
    displayName: string;
  };
};

export type CreateTalentReviewInput = {
  employeeId: string;
  reviewDate: string;
  cycleName?: string | null;
  performanceScore?: number | null;
  potentialScore?: number | null;
  notes?: string | null;
};

export type MatchingResult = {
  employeeId: string;
  employeeName: string;
  matchScore: number;
  requiredSkillsTotal: number;
  requiredSkillsMet: number;
  desiredSkillsTotal: number;
  desiredSkillsMet: number;
  missingRequiredCount: number;
  averageCurrentLevel: number | null;
  explanation: Array<{
    skillId: string;
    skillName: string;
    requirementType: "required" | "desired";
    requiredLevel: number;
    currentLevel: number | null;
    growthPotential: number | null;
    status: "met" | "partial" | "missing";
  }>;
};

export type MatchingResponse = {
  skillProfile: {
    id: string;
    name: string;
  };
  results: MatchingResult[];
};

export type CreateSkillProfileInput = {
  targetType: "job_role" | "department" | "team" | "work_item";
  targetId: string;
  name: string;
  description?: string | null;
};

export type AddSkillRequirementInput = {
  skillId: string;
  requiredLevel?: number;
  requirementType?: "required" | "desired";
  source?: "manual" | "library" | "ai" | "import";
};

export type UpdateSkillRequirementInput = {
  requiredLevel?: number;
  weight?: number;
  requirementType?: "required" | "desired";
};

export type CreateEmployeeInput = {
  displayName: string;
  email?: string | null;
  jobRoleId?: string | null;
  departmentId?: string | null;
  teamId?: string | null;
  fte?: number | null;
  weeklyHours?: number | null;
};

export type UpdateEmployeeInput = Partial<CreateEmployeeInput> & {
  status?: "active" | "inactive" | "out_of_scope";
};

export type EmployeeImportField =
  | "employeeNumber"
  | "displayName"
  | "email"
  | "jobRole"
  | "department"
  | "team"
  | "manager"
  | "fte"
  | "weeklyHours";

export type EmployeeImportRow = Record<string, string | number | null>;

export type EmployeeImportPreview = {
  rowCount: number;
  columns: string[];
  suggestions: Array<{
    field: EmployeeImportField;
    label: string;
    required: boolean;
    column: string | null;
    confidence: number;
    candidates: Array<{ column: string; confidence: number }>;
  }>;
  previewRows: Array<{
    rowNumber: number;
    values: Record<string, string | number | null>;
    warnings: string[];
  }>;
};

export type EmployeeImportResult = {
  imported: number;
  skipped: number;
  warnings: Array<{ rowNumber: number; warnings: string[] }>;
};

const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:4000";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const response = await fetch(`${API_BASE_URL}/dashboard/summary`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Dashboardgegevens konden niet worden geladen.");
  }

  return response.json() as Promise<DashboardSummary>;
}

export async function getEmployees(): Promise<EmployeeSummary[]> {
  const response = await fetch(`${API_BASE_URL}/employees`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Medewerkers konden niet worden geladen.");
  }

  return response.json() as Promise<EmployeeSummary[]>;
}

export async function getEmployee(id: string): Promise<EmployeeDetail> {
  const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Medewerker kon niet worden geladen.");
  }

  return response.json() as Promise<EmployeeDetail>;
}

export async function getDepartments(): Promise<DepartmentSummary[]> {
  const response = await fetch(`${API_BASE_URL}/departments`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Afdelingen konden niet worden geladen.");
  }

  return response.json() as Promise<DepartmentSummary[]>;
}

export async function createDepartment(input: CreateDepartmentInput) {
  const response = await fetch(`${API_BASE_URL}/departments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Afdeling kon niet worden opgeslagen.");
  }

  return response.json() as Promise<DepartmentSummary>;
}

export async function getTeams(): Promise<TeamSummary[]> {
  const response = await fetch(`${API_BASE_URL}/teams`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Teams konden niet worden geladen.");
  }

  return response.json() as Promise<TeamSummary[]>;
}

export async function getTenants(): Promise<TenantSummary[]> {
  const response = await fetch(`${API_BASE_URL}/tenants`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Organisaties konden niet worden geladen.");
  }

  return response.json() as Promise<TenantSummary[]>;
}

export async function getCurrentTenant(): Promise<TenantSummary> {
  const response = await fetch(`${API_BASE_URL}/tenants/current`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Organisatiecontext kon niet worden geladen.");
  }

  return response.json() as Promise<TenantSummary>;
}

export async function createTenant(input: { name: string; slug?: string | null; country?: string | null }) {
  const response = await fetch(`${API_BASE_URL}/tenants`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Organisatie kon niet worden toegevoegd.");
  }

  return response.json() as Promise<TenantSummary>;
}

export async function deleteTenant(id: string) {
  const response = await fetch(`${API_BASE_URL}/tenants/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Organisatie kon niet worden verwijderd. Controleer of er nog afhankelijke data bestaat.");
  }

  return response.json() as Promise<{ deleted: boolean }>;
}

export async function getJobRoles(): Promise<JobRoleSummary[]> {
  const response = await fetch(`${API_BASE_URL}/job-roles`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Functies konden niet worden geladen.");
  }

  return response.json() as Promise<JobRoleSummary[]>;
}

export async function createJobRole(input: CreateJobRoleInput) {
  const response = await fetch(`${API_BASE_URL}/job-roles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Functie kon niet worden opgeslagen.");
  }

  return response.json() as Promise<JobRoleSummary>;
}

export async function createEmployee(input: CreateEmployeeInput) {
  const response = await fetch(`${API_BASE_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Medewerker kon niet worden opgeslagen.");
  }

  return response.json() as Promise<EmployeeSummary>;
}

export async function previewEmployeeImport(rows: EmployeeImportRow[]) {
  const response = await fetch(`${API_BASE_URL}/employees/import/preview`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ rows }),
  });

  if (!response.ok) {
    throw new Error("Importvoorbeeld kon niet worden gemaakt.");
  }

  return response.json() as Promise<EmployeeImportPreview>;
}

export async function commitEmployeeImport(
  rows: EmployeeImportRow[],
  mapping: Partial<Record<EmployeeImportField, string>>,
) {
  const response = await fetch(`${API_BASE_URL}/employees/import/commit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ rows, mapping }),
  });

  if (!response.ok) {
    throw new Error("Medewerkers konden niet worden geimporteerd.");
  }

  return response.json() as Promise<EmployeeImportResult>;
}

export async function getSkills(): Promise<SkillSummary[]> {
  const response = await fetch(`${API_BASE_URL}/skills`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Skills konden niet worden geladen.");
  }

  return response.json() as Promise<SkillSummary[]>;
}

export async function createSkill(input: CreateSkillInput) {
  const response = await fetch(`${API_BASE_URL}/skills`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Skill kon niet worden opgeslagen.");
  }

  return response.json() as Promise<SkillSummary>;
}

export async function updateSkill(id: string, input: UpdateSkillInput) {
  const response = await fetch(`${API_BASE_URL}/skills/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Skill kon niet worden bijgewerkt.");
  }

  return response.json() as Promise<SkillSummary>;
}

export async function deleteSkill(id: string) {
  const response = await fetch(`${API_BASE_URL}/skills/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Skill kon niet worden verwijderd.");
  }

  return response.json() as Promise<{ deleted: boolean; archived: boolean }>;
}

export async function suggestSkills(context: string, desiredCount = 15) {
  const response = await fetch(`${API_BASE_URL}/skills/suggest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ context, desiredCount }),
  });

  if (!response.ok) {
    throw new Error("Skillvoorstellen konden niet worden gemaakt.");
  }

  return response.json() as Promise<{ provider: "openai" | "fallback"; suggestions: SkillSuggestion[] }>;
}

export async function getSkillProfiles(): Promise<SkillProfileSummary[]> {
  const response = await fetch(`${API_BASE_URL}/skill-profiles`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Skillkaarten konden niet worden geladen.");
  }

  return response.json() as Promise<SkillProfileSummary[]>;
}

export async function getSkillProfile(id: string): Promise<SkillProfileSummary> {
  const response = await fetch(`${API_BASE_URL}/skill-profiles/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Skillkaart kon niet worden geladen.");
  }

  return response.json() as Promise<SkillProfileSummary>;
}

export async function createSkillProfile(input: CreateSkillProfileInput) {
  const response = await fetch(`${API_BASE_URL}/skill-profiles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Skillkaart kon niet worden opgeslagen.");
  }

  return response.json() as Promise<SkillProfileSummary>;
}

export async function addSkillRequirement(id: string, input: AddSkillRequirementInput) {
  const response = await fetch(`${API_BASE_URL}/skill-profiles/${id}/requirements`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Skill kon niet aan de skillkaart worden toegevoegd.");
  }

  return response.json();
}

export async function removeSkillRequirement(id: string, requirementId: string) {
  const response = await fetch(`${API_BASE_URL}/skill-profiles/${id}/requirements/${requirementId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Skill kon niet van de skillkaart worden verwijderd.");
  }

  return response.json();
}

export async function updateSkillRequirement(
  id: string,
  requirementId: string,
  input: UpdateSkillRequirementInput,
) {
  const response = await fetch(`${API_BASE_URL}/skill-profiles/${id}/requirements/${requirementId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Skillinstellingen konden niet worden opgeslagen.");
  }

  return response.json();
}

export async function activateSkillProfile(id: string) {
  const response = await fetch(`${API_BASE_URL}/skill-profiles/${id}/activate`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Skillkaart kon niet worden geactiveerd.");
  }

  return response.json() as Promise<SkillProfileSummary>;
}

export async function deleteSkillProfile(id: string) {
  const response = await fetch(`${API_BASE_URL}/skill-profiles/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Skillkaart kon niet worden verwijderd.");
  }

  return response.json() as Promise<{ archived: boolean }>;
}

export async function getSkillAssessments(): Promise<SkillAssessmentSummary[]> {
  const response = await fetch(`${API_BASE_URL}/skill-assessments`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Skillscans konden niet worden geladen.");
  }

  return response.json() as Promise<SkillAssessmentSummary[]>;
}

export async function updateSkillAssessment(
  id: string,
  input: {
    scores: Array<{
      skillId: string;
      requiredLevelSnapshot?: number | null;
      currentLevel?: number | null;
      growthPotential?: number | null;
      notes?: string | null;
    }>;
  },
) {
  const response = await fetch(`${API_BASE_URL}/skill-assessments/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Skillscan kon niet worden bijgewerkt.");
  }

  return response.json() as Promise<SkillAssessmentDetail>;
}

export async function deleteSkillAssessment(id: string) {
  const response = await fetch(`${API_BASE_URL}/skill-assessments/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Skillscan kon niet worden verwijderd.");
  }

  return response.json() as Promise<{ deleted: boolean }>;
}

export async function getSkillAssessment(id: string): Promise<SkillAssessmentDetail> {
  const response = await fetch(`${API_BASE_URL}/skill-assessments/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Skillscan kon niet worden geladen.");
  }

  return response.json() as Promise<SkillAssessmentDetail>;
}

export async function createSkillAssessment(input: CreateSkillAssessmentInput) {
  const response = await fetch(`${API_BASE_URL}/skill-assessments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Skillscan kon niet worden opgeslagen.");
  }

  return response.json() as Promise<SkillAssessmentDetail>;
}

export async function addSkillAssessmentScores(id: string, input: Pick<CreateSkillAssessmentInput, "scores">) {
  const response = await fetch(`${API_BASE_URL}/skill-assessments/${id}/scores`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Aanvullende skills konden niet worden opgeslagen.");
  }

  return response.json() as Promise<SkillAssessmentDetail>;
}

export async function getTalentReviews(): Promise<TalentReviewSummary[]> {
  const response = await fetch(`${API_BASE_URL}/talent-reviews`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Vlootschouwresultaten konden niet worden geladen.");
  }

  return response.json() as Promise<TalentReviewSummary[]>;
}

export async function createTalentReview(input: CreateTalentReviewInput) {
  const response = await fetch(`${API_BASE_URL}/talent-reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Vlootschouw kon niet worden opgeslagen.");
  }

  return response.json() as Promise<TalentReviewSummary>;
}

export async function runMatching(skillProfileId: string): Promise<MatchingResponse> {
  const response = await fetch(`${API_BASE_URL}/matching/run`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ skillProfileId }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Matching kon niet worden uitgevoerd.");
  }

  return response.json() as Promise<MatchingResponse>;
}

export async function updateEmployee(id: string, input: UpdateEmployeeInput) {
  const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Medewerker kon niet worden bijgewerkt.");
  }

  return response.json() as Promise<EmployeeSummary>;
}

export async function deactivateEmployee(id: string) {
  const response = await fetch(`${API_BASE_URL}/employees/${id}/deactivate`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Medewerker kon niet worden gedeactiveerd.");
  }

  return response.json() as Promise<EmployeeSummary>;
}

export async function deleteEmployee(id: string) {
  const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Medewerker kon niet volledig worden verwijderd.");
  }

  return response.json() as Promise<{ deleted: boolean }>;
}

export async function bulkDeleteEmployees(mode: "inactive" | "all") {
  const response = await fetch(`${API_BASE_URL}/employees/bulk-delete`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mode }),
  });

  if (!response.ok) {
    throw new Error("Medewerkers konden niet in bulk worden verwijderd.");
  }

  return response.json() as Promise<{ deleted: number; mode: "inactive" | "all" }>;
}
