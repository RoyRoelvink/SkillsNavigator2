import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { getDepartments, getJobRoles, getSkills, getTeams } from "../../../lib/api";
import { createSkillProfileAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewSkillProfilePage() {
  const [departments, jobRoles, teams, skills] = await Promise.all([
    getDepartments(),
    getJobRoles(),
    getTeams(),
    getSkills(),
  ]);

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Skillkaarten</p>
          <h1>Skillkaart toevoegen</h1>
        </div>
        <Link className="secondaryButton" href="/skillkaarten">
          Terug
        </Link>
      </header>

      <section className="formPanel">
        <form action={createSkillProfileAction}>
          <div className="formGrid">
            <label>
              <span>Type</span>
              <select defaultValue="job_role" name="targetType">
                <option value="job_role">Functie</option>
                <option value="department">Afdeling</option>
                <option value="team">Team</option>
              </select>
            </label>

            <label>
              <span>Doel</span>
              <select defaultValue="" name="targetId" required>
                <option value="">Kies een functie, afdeling of team</option>
                <optgroup label="Functies">
                  {jobRoles.map((jobRole) => (
                    <option key={jobRole.id} value={jobRole.id}>
                      {jobRole.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Afdelingen">
                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Teams">
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>

            <label>
              <span>Naam</span>
              <input name="name" required type="text" />
            </label>

            <label>
              <span>Eerste skill</span>
              <select defaultValue="" name="skillId">
                <option value="">Nog geen skill toevoegen</option>
                {skills.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Gewenst niveau eerste skill</span>
              <input defaultValue="3" max="5" min="1" name="requiredLevel" type="number" />
            </label>

            <label>
              <span>Soort eerste skill</span>
              <select defaultValue="required" name="requirementType">
                <option value="required">Verplicht</option>
                <option value="desired">Wenselijk</option>
              </select>
            </label>
          </div>

          <label className="fullWidthField">
            <span>Omschrijving</span>
            <textarea name="description" rows={4} />
          </label>

          <div className="formActions">
            <Link className="secondaryButton" href="/skillkaarten">
              Annuleren
            </Link>
            <button type="submit">Opslaan</button>
          </div>
        </form>
      </section>
    </AppShell>
  );
}
