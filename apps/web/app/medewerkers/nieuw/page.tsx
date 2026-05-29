import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { getDepartments, getJobRoles, getTeams } from "../../../lib/api";
import { createEmployeeAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewEmployeePage() {
  const [departments, jobRoles, teams] = await Promise.all([getDepartments(), getJobRoles(), getTeams()]);

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Medewerkers</p>
          <h1>Medewerker toevoegen</h1>
        </div>
        <Link className="secondaryButton" href="/medewerkers">
          Terug
        </Link>
      </header>

      <section className="formPanel">
        <form action={createEmployeeAction}>
          <div className="formGrid">
            <label>
              <span>Naam</span>
              <input name="displayName" required type="text" />
            </label>

            <label>
              <span>E-mail</span>
              <input name="email" type="email" />
            </label>

            <label>
              <span>Functie</span>
              <select defaultValue="" name="jobRoleId">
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
              <select defaultValue="" name="departmentId">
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
              <select defaultValue="" name="teamId">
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
              <input max="1" min="0" name="fte" step="0.01" type="number" />
            </label>

            <label>
              <span>Uren per week</span>
              <input min="0" name="weeklyHours" step="0.25" type="number" />
            </label>
          </div>

          <div className="formActions">
            <Link className="secondaryButton" href="/medewerkers">
              Annuleren
            </Link>
            <button type="submit">Opslaan</button>
          </div>
        </form>
      </section>
    </AppShell>
  );
}
