-- Prepare organisation structure for department/team scoping and future authorisation.
ALTER TYPE "SkillProfileTargetType" ADD VALUE IF NOT EXISTS 'team';
ALTER TYPE "AssessmentBasisType" ADD VALUE IF NOT EXISTS 'team';

CREATE TABLE "teams" (
    "id" TEXT NOT NULL,
    "tenant_id" TEXT NOT NULL,
    "department_id" TEXT,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "manager_employee_id" TEXT,
    "status" "RecordStatus" NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "teams_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "teams_tenant_id_name_key" ON "teams"("tenant_id", "name");
CREATE INDEX "teams_tenant_id_idx" ON "teams"("tenant_id");
CREATE INDEX "teams_department_id_idx" ON "teams"("department_id");

ALTER TABLE "teams" ADD CONSTRAINT "teams_tenant_id_fkey"
  FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "teams" ADD CONSTRAINT "teams_department_id_fkey"
  FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "teams" ADD CONSTRAINT "teams_manager_employee_id_fkey"
  FOREIGN KEY ("manager_employee_id") REFERENCES "employees"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "employees" ADD COLUMN "team_id" TEXT;
CREATE INDEX "employees_team_id_idx" ON "employees"("team_id");
ALTER TABLE "employees" ADD CONSTRAINT "employees_team_id_fkey"
  FOREIGN KEY ("team_id") REFERENCES "teams"("id") ON DELETE SET NULL ON UPDATE CASCADE;
