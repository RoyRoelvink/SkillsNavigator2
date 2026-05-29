import { AppShell } from "../../components/app-shell";
import { ConfirmSubmitButton } from "../../components/confirm-submit-button";
import { getEmployees } from "../../lib/api";
import Link from "next/link";
import { bulkDeleteEmployeesAction, deleteEmployeeAction } from "./actions";

export const dynamic = "force-dynamic";

function formatCapacity(value: string | number | null) {
  if (value === null) {
    return "-";
  }

  return typeof value === "number" ? value.toString() : value;
}

function statusLabel(status: "active" | "inactive" | "out_of_scope") {
  switch (status) {
    case "active":
      return "Actief";
    case "inactive":
      return "Inactief";
    case "out_of_scope":
      return "Buiten scope";
  }
}

function searchValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

type SortKey =
  | "name"
  | "email"
  | "jobRole"
  | "department"
  | "team"
  | "manager"
  | "fte"
  | "weeklyHours"
  | "status";

const sortLabels: Record<SortKey, string> = {
  name: "Naam",
  email: "E-mail",
  jobRole: "Functie",
  department: "Afdeling",
  team: "Team",
  manager: "Leidinggevende",
  fte: "FTE",
  weeklyHours: "Uren",
  status: "Status",
};

function isSortKey(value: string): value is SortKey {
  return Object.keys(sortLabels).includes(value);
}

function sortValue(employee: Awaited<ReturnType<typeof getEmployees>>[number], sort: SortKey) {
  switch (sort) {
    case "name":
      return employee.displayName;
    case "email":
      return employee.email ?? "";
    case "jobRole":
      return employee.jobRole?.name ?? "";
    case "department":
      return employee.department?.name ?? "";
    case "team":
      return employee.team?.name ?? "";
    case "manager":
      return employee.manager?.displayName ?? "";
    case "fte":
      return Number(employee.fte ?? -1);
    case "weeklyHours":
      return Number(employee.weeklyHours ?? -1);
    case "status":
      return employee.status;
  }
}

function sortHref(sort: SortKey, currentSort: SortKey, direction: "asc" | "desc") {
  const nextDirection = sort === currentSort && direction === "asc" ? "desc" : "asc";
  return `/medewerkers?sort=${sort}&direction=${nextDirection}`;
}

function SortHeader({
  sort,
  currentSort,
  direction,
}: Readonly<{
  sort: SortKey;
  currentSort: SortKey;
  direction: "asc" | "desc";
}>) {
  const active = sort === currentSort;

  return (
    <Link className={`sortHeader ${active ? "active" : ""}`} href={sortHref(sort, currentSort, direction)}>
      {sortLabels[sort]}
      {active ? <span>{direction === "asc" ? "↑" : "↓"}</span> : null}
    </Link>
  );
}

export default async function EmployeesPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = searchParams ? await searchParams : {};
  const imported = searchValue(params.imported);
  const skipped = searchValue(params.skipped);
  const bulkDeleted = searchValue(params.bulkDeleted);
  const requestedSort = searchValue(params.sort);
  const sort: SortKey = isSortKey(requestedSort) ? requestedSort : "name";
  const direction = searchValue(params.direction) === "desc" ? "desc" : "asc";
  const employees = (await getEmployees()).sort((a, b) => {
    const left = sortValue(a, sort);
    const right = sortValue(b, sort);
    const comparison =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right), "nl", { sensitivity: "base" });

    return direction === "asc" ? comparison : -comparison;
  });
  const departments = Array.from(new Map(employees.map((employee) => [employee.department?.id ?? "none", employee.department?.name ?? "Geen afdeling"])));
  const inactiveCount = employees.filter((employee) => employee.status === "inactive").length;

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Beheer</p>
          <h1>Medewerkers</h1>
        </div>
        <div className="buttonRow">
          <Link className="secondaryButton" href="/medewerkers/importeren">
            Excel importeren
          </Link>
          <Link className="primaryButton" href="/medewerkers/nieuw">
            Medewerker toevoegen
          </Link>
        </div>
      </header>

      <section className="panel panelHeader">
        <div>
          <h2>Overzicht</h2>
          <p>{employees.length} medewerker{employees.length === 1 ? "" : "s"}</p>
        </div>
      </section>

      {imported ? (
        <section className="successPanel importResultBanner">
          <h2>Import afgerond</h2>
          <p>
            {imported} medewerkers verwerkt{skipped ? `, ${skipped} regels overgeslagen` : ""}. Het overzicht is
            vernieuwd.
          </p>
        </section>
      ) : null}

      {bulkDeleted ? (
        <section className="successPanel importResultBanner">
          <h2>Opschonen afgerond</h2>
          <p>{bulkDeleted} medewerkers verwijderd. Het overzicht is vernieuwd.</p>
        </section>
      ) : null}

      <section className="employeeToolsGrid">
        <article className="panel">
          <p className="eyebrow">Organogram</p>
          <h2>Organisatie, afdelingen en teams</h2>
          <div className="orgTree">
            <details open>
              <summary>Demo organisatie <span>{employees.length} medewerkers</span></summary>
              {departments.map(([departmentId, departmentName]) => {
                const departmentEmployees = employees.filter((employee) => (employee.department?.id ?? "none") === departmentId);
                const teams = Array.from(
                  new Map(departmentEmployees.map((employee) => [employee.team?.id ?? "none", employee.team?.name ?? "Geen team"])),
                );
                return (
                  <details key={departmentId}>
                    <summary>{departmentName} <span>{departmentEmployees.length}</span></summary>
                    {teams.map(([teamId, teamName]) => {
                      const teamEmployees = departmentEmployees.filter((employee) => (employee.team?.id ?? "none") === teamId);
                      return (
                        <details key={teamId}>
                          <summary>{teamName} <span>{teamEmployees.length}</span></summary>
                          <ul>
                            {teamEmployees.slice(0, 20).map((employee) => (
                              <li key={employee.id}>
                                <Link href={`/medewerkers/${employee.id}`}>{employee.displayName}</Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      );
                    })}
                  </details>
                );
              })}
            </details>
          </div>
        </article>

        <article className="panel dangerPanel bulkDeletePanel">
          <div>
            <p className="eyebrow">Testdata opschonen</p>
            <h2>Medewerkers bulk verwijderen</h2>
            <p className="mutedText">
              Gebruik dit voor importtests. Inactief verwijderen raakt {inactiveCount} medewerkers; alles verwijderen raakt {employees.length} medewerkers.
            </p>
          </div>
          <form action={bulkDeleteEmployeesAction} className="bulkDeleteActions">
            <input name="mode" type="hidden" value="inactive" />
            <ConfirmSubmitButton className="smallDangerButton" message={`Verwijder ${inactiveCount} inactieve medewerkers?`}>
              Inactieven verwijderen
            </ConfirmSubmitButton>
          </form>
          <form action={bulkDeleteEmployeesAction} className="bulkDeleteActions">
            <input name="mode" type="hidden" value="all" />
            <ConfirmSubmitButton
              className="dangerButton"
              message={`LET OP: verwijder alle ${employees.length} medewerkers inclusief gekoppelde scans en reviews?`}
            >
              Alles verwijderen
            </ConfirmSubmitButton>
          </form>
        </article>
      </section>

      <section className="tablePanel" aria-label="Medewerkersoverzicht">
        {employees.length === 0 ? (
          <div className="emptyState">
            <h2>Nog geen medewerkers</h2>
            <p>Voeg een medewerker toe of importeer een medewerkersbestand.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th><SortHeader currentSort={sort} direction={direction} sort="name" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="email" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="jobRole" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="department" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="team" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="manager" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="fte" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="weeklyHours" /></th>
                <th><SortHeader currentSort={sort} direction={direction} sort="status" /></th>
                <th>Actie</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <Link className="tableLink" href={`/medewerkers/${employee.id}`}>
                      <strong>{employee.displayName}</strong>
                    </Link>
                  </td>
                  <td>{employee.email ?? "-"}</td>
                  <td>{employee.jobRole?.name ?? "-"}</td>
                  <td>{employee.department?.name ?? "-"}</td>
                  <td>{employee.team?.name ?? "-"}</td>
                  <td>{employee.manager?.displayName ?? "-"}</td>
                  <td>{formatCapacity(employee.fte)}</td>
                  <td>{formatCapacity(employee.weeklyHours)}</td>
                  <td>
                    <span className={`statusPill status-${employee.status}`}>
                      {statusLabel(employee.status)}
                    </span>
                  </td>
                  <td>
                    <form action={deleteEmployeeAction.bind(null, employee.id)}>
                      <ConfirmSubmitButton
                        className="smallDangerButton"
                        message={`Weet je zeker dat je ${employee.displayName} volledig wilt verwijderen? Dit kan niet ongedaan worden gemaakt.`}
                      >
                        Verwijderen
                      </ConfirmSubmitButton>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </AppShell>
  );
}
