import { BadRequestException, Injectable, Logger } from "@nestjs/common";
import { EmployeeStatus } from "@prisma/client";
import { AuditLogService } from "../audit-log.service";
import { PrismaService } from "../prisma.service";

type ImportField =
  | "employeeNumber"
  | "displayName"
  | "email"
  | "jobRole"
  | "department"
  | "team"
  | "manager"
  | "fte"
  | "weeklyHours";

type ImportRow = Record<string, string | number | null | undefined>;

type ImportMapping = Partial<Record<ImportField, string>>;

const fieldLabels: Record<ImportField, string> = {
  employeeNumber: "Personeelsnummer",
  displayName: "Naam",
  email: "E-mail",
  jobRole: "Functie",
  department: "Afdeling",
  team: "Team",
  manager: "Leidinggevende",
  fte: "FTE",
  weeklyHours: "Uren",
};

const fieldSynonyms: Record<ImportField, string[]> = {
  employeeNumber: ["personeelsnummer", "medewerkernummer", "employee id", "employee number", "personeelsnr", "pers nr", "nummer", "id"],
  displayName: ["naam", "naam medewerker", "medewerker", "display name", "full name", "volledige naam"],
  email: ["email", "e-mail", "mail", "werkmail", "e-mailadres", "emailadres"],
  jobRole: ["functie", "functienaam", "functieomschrijving", "job role", "role", "functie titel", "job title"],
  department: ["afdeling", "department", "directie", "unit", "organisatieonderdeel", "org unit"],
  team: ["team", "groep", "subteam", "cluster", "squad"],
  manager: ["leidinggevende", "manager", "supervisor", "teamleider", "leiding", "reports to"],
  fte: ["fte", "deeltijdfactor", "formatie", "aanstelling"],
  weeklyHours: ["uren", "uren per week", "contracturen", "weekly hours", "hours", "arbeidsduur", "arbeidsuren"],
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function stringValue(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}

function parseNumber(value: unknown) {
  const normalized = stringValue(value).replace(",", ".");
  if (!normalized) {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function scoreColumn(column: string, field: ImportField) {
  const normalizedColumn = normalize(column);
  let best = 0;

  for (const synonym of fieldSynonyms[field]) {
    const normalizedSynonym = normalize(synonym);
    if (normalizedColumn === normalizedSynonym) best = Math.max(best, 1);
    if (normalizedColumn.includes(normalizedSynonym)) best = Math.max(best, 0.88);
    if (normalizedSynonym.includes(normalizedColumn)) best = Math.max(best, 0.74);

    const columnTokens = new Set(normalizedColumn.split(" "));
    const synonymTokens = normalizedSynonym.split(" ");
    const overlap = synonymTokens.filter((token) => columnTokens.has(token)).length;
    if (overlap > 0) {
      best = Math.max(best, Math.min(0.68, overlap / synonymTokens.length));
    }
  }

  return best;
}

@Injectable()
export class EmployeeImportService {
  private readonly logger = new Logger(EmployeeImportService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
  ) {}

  preview(rows: ImportRow[]) {
    if (!Array.isArray(rows) || rows.length === 0) {
      throw new BadRequestException("Geen importregels gevonden.");
    }

    const columns = Array.from(new Set(rows.flatMap((row) => Object.keys(row)))).filter(Boolean);
    const suggestions = (Object.keys(fieldLabels) as ImportField[]).map((field) => {
      const candidates = columns
        .map((column) => ({
          column,
          confidence: Math.round(scoreColumn(column, field) * 100),
        }))
        .sort((a, b) => b.confidence - a.confidence);
      const best = candidates[0];

      return {
        field,
        label: fieldLabels[field],
        required: ["displayName", "jobRole", "department", "team"].includes(field),
        column: best && best.confidence >= 55 ? best.column : null,
        confidence: best?.confidence ?? 0,
        candidates: candidates.slice(0, 4),
      };
    });

    const mapping = Object.fromEntries(
      suggestions.filter((suggestion) => suggestion.column).map((suggestion) => [suggestion.field, suggestion.column]),
    ) as ImportMapping;

    return {
      rowCount: rows.length,
      columns,
      suggestions,
      previewRows: this.validateRows(rows.slice(0, 8), mapping),
    };
  }

  async commit(input: { rows: ImportRow[]; mapping: ImportMapping }, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const rows = input.rows;
    const mapping = input.mapping;

    if (!Array.isArray(rows) || rows.length === 0) {
      throw new BadRequestException("Geen importregels gevonden.");
    }

    const validation = this.validateRows(rows, mapping);
    const imported: string[] = [];
    const warnings: Array<{ rowNumber: number; warnings: string[] }> = [];

    for (const row of validation) {
      if (row.warnings.length > 0) {
        warnings.push({ rowNumber: row.rowNumber, warnings: row.warnings });
      }

      if (!row.values.displayName) {
        continue;
      }

      const department = row.values.department
        ? await this.prisma.department.upsert({
            where: { tenantId_name: { tenantId: resolvedTenantId, name: row.values.department } },
            update: {},
            create: { tenantId: resolvedTenantId, name: row.values.department },
          })
        : null;
      const team = row.values.team
        ? await this.prisma.team.upsert({
            where: { tenantId_name: { tenantId: resolvedTenantId, name: row.values.team } },
            update: { departmentId: department?.id ?? undefined },
            create: {
              tenantId: resolvedTenantId,
              name: row.values.team,
              departmentId: department?.id ?? null,
            },
          })
        : null;
      const jobRole = row.values.jobRole
        ? await this.prisma.jobRole.upsert({
            where: { tenantId_name: { tenantId: resolvedTenantId, name: row.values.jobRole } },
            update: {},
            create: { tenantId: resolvedTenantId, name: row.values.jobRole },
          })
        : null;

      const manager = row.values.manager
        ? await this.prisma.employee.findFirst({
            where: { tenantId: resolvedTenantId, displayName: row.values.manager },
            select: { id: true },
          })
        : null;

      const data = {
        tenantId: resolvedTenantId,
        employeeNumber: row.values.employeeNumber || null,
        displayName: row.values.displayName,
        email: row.values.email || null,
        jobRoleId: jobRole?.id ?? null,
        departmentId: department?.id ?? null,
        teamId: team?.id ?? null,
        managerEmployeeId: manager?.id ?? null,
        fte: row.values.fte,
        weeklyHours: row.values.weeklyHours,
        status: EmployeeStatus.active,
      };

      const employee = row.values.employeeNumber
        ? await this.prisma.employee.upsert({
            where: {
              tenantId_employeeNumber: {
                tenantId: resolvedTenantId,
                employeeNumber: row.values.employeeNumber,
              },
            },
            update: data,
            create: data,
          })
        : row.values.email
          ? await this.prisma.employee.upsert({
              where: {
                tenantId_email: {
                  tenantId: resolvedTenantId,
                  email: row.values.email,
                },
              },
              update: data,
              create: data,
            })
          : await this.prisma.employee.create({ data });

      imported.push(employee.id);
    }

    this.logger.log(`Imported ${imported.length} employees for tenant ${resolvedTenantId}`);
    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "import",
      entityType: "employee",
      entityId: "bulk",
      newValues: { imported: imported.length, warnings: warnings.length },
    });

    return {
      imported: imported.length,
      skipped: rows.length - imported.length,
      warnings,
    };
  }

  private validateRows(rows: ImportRow[], mapping: ImportMapping) {
    return rows.map((row, index) => {
      const values = {
        employeeNumber: stringValue(row[mapping.employeeNumber ?? ""]),
        displayName: stringValue(row[mapping.displayName ?? ""]),
        email: stringValue(row[mapping.email ?? ""]),
        jobRole: stringValue(row[mapping.jobRole ?? ""]),
        department: stringValue(row[mapping.department ?? ""]),
        team: stringValue(row[mapping.team ?? ""]),
        manager: stringValue(row[mapping.manager ?? ""]),
        fte: parseNumber(row[mapping.fte ?? ""]),
        weeklyHours: parseNumber(row[mapping.weeklyHours ?? ""]),
      };
      const warnings: string[] = [];

      if (!values.displayName) warnings.push("Naam ontbreekt.");
      if (!values.jobRole) warnings.push("Functie ontbreekt.");
      if (!values.department) warnings.push("Afdeling ontbreekt.");
      if (!values.team) warnings.push("Team ontbreekt.");
      if (values.email && !values.email.includes("@")) warnings.push("E-mail lijkt ongeldig.");
      if (values.fte !== null && (values.fte < 0 || values.fte > 1.5)) warnings.push("FTE valt buiten de verwachte bandbreedte.");
      if (values.weeklyHours !== null && (values.weeklyHours < 0 || values.weeklyHours > 60)) {
        warnings.push("Uren per week valt buiten de verwachte bandbreedte.");
      }

      return {
        rowNumber: index + 1,
        raw: row,
        values,
        warnings,
      };
    });
  }
}
