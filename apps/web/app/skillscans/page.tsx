import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { getDepartments, getEmployees, getJobRoles, getSkillAssessments, getTeams } from "../../lib/api";

export const dynamic = "force-dynamic";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function searchValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function matches(value: string | null | undefined, filter: string) {
  return !filter || value === filter;
}

function matchesSearch(...values: Array<string | null | undefined>) {
  return (query: string) => {
    const normalizedQuery = query.trim().toLowerCase();
    return !normalizedQuery || values.some((value) => value?.toLowerCase().includes(normalizedQuery));
  };
}

export default async function SkillAssessmentsPage({
  searchParams,
}: Readonly<{
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}>) {
  const params = searchParams ? await searchParams : {};
  const departmentId = searchValue(params.departmentId);
  const teamId = searchValue(params.teamId);
  const jobRoleId = searchValue(params.jobRoleId);
  const query = searchValue(params.q);

  const [assessments, employees, departments, teams, jobRoles] = await Promise.all([
    getSkillAssessments(),
    getEmployees(),
    getDepartments(),
    getTeams(),
    getJobRoles(),
  ]);

  const activeEmployees = employees.filter((employee) => employee.status === "active");
  const filteredEmployees = activeEmployees.filter(
    (employee) =>
      matches(employee.department?.id, departmentId) &&
      matches(employee.team?.id, teamId) &&
      matches(employee.jobRole?.id, jobRoleId) &&
      matchesSearch(employee.displayName, employee.email, employee.department?.name, employee.team?.name, employee.jobRole?.name)(query),
  );
  const filteredEmployeeIds = new Set(filteredEmployees.map((employee) => employee.id));
  const filteredAssessments = assessments.filter((assessment) => filteredEmployeeIds.has(assessment.employee.id));
  const latestAssessmentByEmployee = new Map<string, (typeof assessments)[number]>();

  for (const assessment of filteredAssessments) {
    const current = latestAssessmentByEmployee.get(assessment.employee.id);
    if (!current || new Date(assessment.assessmentDate) > new Date(current.assessmentDate)) {
      latestAssessmentByEmployee.set(assessment.employee.id, assessment);
    }
  }

  const employeesWithScan = filteredEmployees.filter((employee) => latestAssessmentByEmployee.has(employee.id));
  const employeesWithoutScan = filteredEmployees.filter((employee) => !latestAssessmentByEmployee.has(employee.id));
  const coverage = filteredEmployees.length === 0 ? 0 : Math.round((employeesWithScan.length / filteredEmployees.length) * 100);

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Beoordelingen</p>
          <h1>Skillscans</h1>
        </div>
        <Link className="primaryButton" href="/skillscans/nieuw">
          Skillscan toevoegen
        </Link>
      </header>

      <section className="scanOverviewHero">
        <div>
          <p className="eyebrow">Voortgang</p>
          <h2>{coverage}% van selectie heeft een skillscan</h2>
          <p>
            {employeesWithScan.length} van {filteredEmployees.length} actieve medewerkers zijn gescand binnen de huidige selectie.
          </p>
        </div>
        <div className="scanCoverageMeter" aria-label={`Skillscan dekking ${coverage}%`}>
          <span style={{ width: `${coverage}%` }} />
        </div>
      </section>

      <section className="filterPanel" aria-label="Skillscan filters">
        <form className="scanFilterGrid" action="/skillscans">
          <label>
            <span>Zoeken</span>
            <input defaultValue={query} name="q" placeholder="Naam, e-mail, functie, team" />
          </label>
          <label>
            <span>Afdeling</span>
            <select defaultValue={departmentId} name="departmentId">
              <option value="">Alle afdelingen</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Team</span>
            <select defaultValue={teamId} name="teamId">
              <option value="">Alle teams</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Functie</span>
            <select defaultValue={jobRoleId} name="jobRoleId">
              <option value="">Alle functies</option>
              {jobRoles.map((jobRole) => (
                <option key={jobRole.id} value={jobRole.id}>
                  {jobRole.name}
                </option>
              ))}
            </select>
          </label>
          <button type="submit">Toon selectie</button>
        </form>
      </section>

      <section className="scanStatusGrid">
        <article className="tablePanel" aria-label="Medewerkers met skillscan">
          <div className="panelHeader compactHeader">
            <div>
              <p className="eyebrow">Wel gescand</p>
              <h2>{employeesWithScan.length} medewerkers</h2>
            </div>
          </div>
          {employeesWithScan.length === 0 ? (
            <div className="emptyState">
              <h2>Nog geen skillscans in deze selectie</h2>
              <p>Start een skillscan voor de eerste medewerker.</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Medewerker</th>
                  <th>Functie</th>
                  <th>Laatste scan</th>
                  <th>Skills</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {employeesWithScan.map((employee) => {
                  const assessment = latestAssessmentByEmployee.get(employee.id);
                  return assessment ? (
                    <tr key={employee.id}>
                      <td>
                        <Link className="tableLink" href={`/skillscans/${assessment.id}`}>
                          <strong>{employee.displayName}</strong>
                        </Link>
                      </td>
                      <td>{employee.jobRole?.name ?? "-"}</td>
                      <td>{formatDate(assessment.assessmentDate)}</td>
                      <td>{assessment.scores.length}</td>
                      <td>
                        <span className={`statusPill status-${assessment.status}`}>
                          {assessment.status === "final" ? "Definitief" : assessment.status}
                        </span>
                      </td>
                    </tr>
                  ) : null;
                })}
              </tbody>
            </table>
          )}
        </article>

        <article className="tablePanel" aria-label="Medewerkers zonder skillscan">
          <div className="panelHeader compactHeader">
            <div>
              <p className="eyebrow">Nog te scannen</p>
              <h2>{employeesWithoutScan.length} medewerkers</h2>
            </div>
          </div>
          {employeesWithoutScan.length === 0 ? (
            <div className="emptyState">
              <h2>Alles in beeld</h2>
              <p>Alle medewerkers in deze selectie hebben minimaal een skillscan.</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Medewerker</th>
                  <th>Afdeling</th>
                  <th>Team</th>
                  <th>Actie</th>
                </tr>
              </thead>
              <tbody>
                {employeesWithoutScan.map((employee) => (
                  <tr className="clickableScanRow" key={employee.id}>
                    <td>
                      <Link className="scanStartCellLink" href={`/skillscans/nieuw?employeeId=${employee.id}`}>
                        <strong>{employee.displayName}</strong>
                        <span className="mutedCell">{employee.jobRole?.name ?? "Geen functie"}</span>
                      </Link>
                    </td>
                    <td>
                      <Link className="scanStartCellLink" href={`/skillscans/nieuw?employeeId=${employee.id}`}>
                        {employee.department?.name ?? "-"}
                      </Link>
                    </td>
                    <td>
                      <Link className="scanStartCellLink" href={`/skillscans/nieuw?employeeId=${employee.id}`}>
                        {employee.team?.name ?? "-"}
                      </Link>
                    </td>
                    <td>
                      <Link className="smallButton" href={`/skillscans/nieuw?employeeId=${employee.id}`}>
                        Start scan
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </article>
      </section>
    </AppShell>
  );
}
