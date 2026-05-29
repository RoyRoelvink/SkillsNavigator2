import Link from "next/link";
import { AppShell } from "../../../../components/app-shell";
import { getDepartments, getEmployee, getJobRoles, getTeams } from "../../../../lib/api";
import { updateEmployeeAction } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditEmployeePage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const { id } = await params;
  const [employee, departments, jobRoles, teams] = await Promise.all([
    getEmployee(id),
    getDepartments(),
    getJobRoles(),
    getTeams(),
  ]);

  const action = updateEmployeeAction.bind(null, id);

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Medewerkers</p>
          <h1>Medewerker bewerken</h1>
        </div>
        <Link className="secondaryButton" href={`/medewerkers/${id}`}>
          Terug
        </Link>
      </header>

      <section className="formPanel">
        <form action={action}>
          <div className="formGrid">
            <label>
              <span>Naam</span>
              <input defaultValue={employee.displayName} name="displayName" required type="text" />
            </label>

            <label>
              <span>E-mail</span>
              <input defaultValue={employee.email ?? ""} name="email" type="email" />
            </label>

            <label>
              <span>Functie</span>
              <select defaultValue={employee.jobRole?.id ?? ""} name="jobRoleId">
                <option value="">Geen functie gekozen</option>
                {jobRoles.map((jobRole) => (
                  <option key={jobRole.id} value={jobRole.id}>
                    {jobRole.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Nieuwe functie</span>
              <input
                name="newJobRoleName"
                placeholder="Bijvoorbeeld: Bakker"
                type="text"
              />
            </label>

            <label>
              <span>Omschrijving nieuwe functie</span>
              <input
                name="newJobRoleDescription"
                placeholder="Optioneel"
                type="text"
              />
            </label>

            <label>
              <span>Afdeling</span>
              <select defaultValue={employee.department?.id ?? ""} name="departmentId">
                <option value="">Geen afdeling gekozen</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Team</span>
              <select defaultValue={employee.team?.id ?? ""} name="teamId">
                <option value="">Geen team gekozen</option>
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                    {team.department ? ` (${team.department.name})` : ""}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>FTE</span>
              <input defaultValue={employee.fte ?? ""} max="1" min="0" name="fte" step="0.01" type="number" />
            </label>

            <label>
              <span>Uren per week</span>
              <input
                defaultValue={employee.weeklyHours ?? ""}
                min="0"
                name="weeklyHours"
                step="0.25"
                type="number"
              />
            </label>
          </div>

          <div className="formActions">
            <Link className="secondaryButton" href={`/medewerkers/${id}`}>
              Annuleren
            </Link>
            <button type="submit">Opslaan</button>
          </div>
        </form>
      </section>
    </AppShell>
  );
}
