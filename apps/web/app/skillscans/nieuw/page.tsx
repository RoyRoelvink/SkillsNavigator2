import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { getDepartments, getEmployees, getJobRoles, getSkillProfile, getSkillProfiles, getTeams } from "../../../lib/api";
import { createSkillAssessmentAction } from "../actions";

export const dynamic = "force-dynamic";

function searchValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

function targetLabel(targetType: "job_role" | "department" | "team" | "work_item") {
  switch (targetType) {
    case "job_role":
      return "Functie";
    case "department":
      return "Afdeling";
    case "team":
      return "Team";
    case "work_item":
      return "Project/opgave";
  }
}

export default async function NewSkillAssessmentPage({
  searchParams,
}: Readonly<{
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}>) {
  const params = searchParams ? await searchParams : {};
  const employeeId = searchValue(params.employeeId);
  const profileId = searchValue(params.profileId);
  const jobRoleId = searchValue(params.jobRoleId);
  const departmentId = searchValue(params.departmentId);
  const teamId = searchValue(params.teamId);
  const [employees, profiles, jobRoles, departments, teams] = await Promise.all([
    getEmployees(),
    getSkillProfiles(),
    getJobRoles(),
    getDepartments(),
    getTeams(),
  ]);
  const usableProfiles = profiles.filter((profile) => profile.requirements.length > 0 && profile.status !== "archived");
  const filteredEmployees = employees.filter((employee) => {
    if (jobRoleId && employee.jobRole?.id !== jobRoleId) return false;
    if (departmentId && employee.department?.id !== departmentId) return false;
    if (teamId && employee.team?.id !== teamId) return false;
    return true;
  });
  const selectedEmployee = filteredEmployees.find((employee) => employee.id === employeeId) ?? employees.find((employee) => employee.id === employeeId);
  const recommendedProfiles = usableProfiles.filter((profile) => {
    if (!selectedEmployee) return false;

    return (
      (profile.targetType === "job_role" && profile.targetId === selectedEmployee.jobRole?.id) ||
      (profile.targetType === "team" && profile.targetId === selectedEmployee.team?.id) ||
      (profile.targetType === "department" && profile.targetId === selectedEmployee.department?.id)
    );
  });
  const selectedProfileFromList =
    recommendedProfiles.find((profile) => profile.id === profileId) ??
    recommendedProfiles[0] ??
    null;
  const selectedProfile = selectedProfileFromList ? await getSkillProfile(selectedProfileFromList.id) : null;
  const requiredCount = selectedProfile?.requirements.filter((requirement) => requirement.requirementType === "required").length ?? 0;
  const desiredCount = selectedProfile?.requirements.filter((requirement) => requirement.requirementType === "desired").length ?? 0;

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Skillscans</p>
          <h1>Skillscan toevoegen</h1>
        </div>
        <Link className="secondaryButton" href="/skillscans">
          Terug
        </Link>
      </header>

      <section className="formPanel">
        <form className="scanSelectionPanel" method="get">
          <div className="scanFilterGrid">
            <label>
              <span>Filter functie</span>
              <select defaultValue={jobRoleId} name="jobRoleId">
                <option value="">Alle functies</option>
                {jobRoles.map((jobRole) => (
                  <option key={jobRole.id} value={jobRole.id}>
                    {jobRole.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Filter afdeling</span>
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
              <span>Filter team</span>
              <select defaultValue={teamId} name="teamId">
                <option value="">Alle teams</option>
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="scanPicker">
            <label>
              <span>Medewerker</span>
              <select defaultValue={selectedEmployee?.id ?? ""} name="employeeId">
                <option value="">Kies een medewerker</option>
                {filteredEmployees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.displayName}
                    {employee.jobRole?.name ? ` - ${employee.jobRole.name}` : ""}
                    {employee.department?.name ? ` - ${employee.department.name}` : ""}
                    {employee.team?.name ? ` - ${employee.team.name}` : ""}
                  </option>
                ))}
              </select>
            </label>

            {selectedEmployee && recommendedProfiles.length > 0 ? (
              <label>
                <span>Gebruik gekoppelde skillkaart</span>
                <select defaultValue={selectedProfile?.id ?? ""} name="profileId">
                  {recommendedProfiles.map((profile) => (
                    <option key={profile.id} value={profile.id}>
                      {targetLabel(profile.targetType)} - {profile.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <button type="submit">Selectie toepassen</button>
          </div>
        </form>

        {selectedEmployee ? (
          <section className="scanContext">
            <div>
              <p className="eyebrow">Gekozen medewerker</p>
              <h2>{selectedEmployee.displayName}</h2>
              <p>
                Functie: {selectedEmployee.jobRole?.name ?? "geen functie"} · Afdeling:{" "}
                {selectedEmployee.department?.name ?? "geen afdeling"} · Team: {selectedEmployee.team?.name ?? "geen team"}
              </p>
            </div>
            {selectedProfile ? (
              <div className="scanStats">
                <span>{selectedProfile.requirements.length} skills</span>
                <span>{requiredCount} verplicht</span>
                <span>{desiredCount} wenselijk</span>
              </div>
            ) : null}
          </section>
        ) : null}

        {selectedEmployee && !selectedProfile ? (
          <div className="emptyState compactEmptyState">
            <h2>Geen gekoppelde skillkaart gevonden</h2>
            <p>
              Maak eerst een skillkaart voor de functie, afdeling of het team van deze medewerker. Daarna wordt die
              hier automatisch voorgesteld.
            </p>
          </div>
        ) : null}

        {selectedEmployee && selectedProfile ? (
          <form action={createSkillAssessmentAction}>
            <input name="employeeId" type="hidden" value={selectedEmployee.id} />
            <input name="skillProfileId" type="hidden" value={selectedProfile.id} />
            <div className="formGrid">
              <label>
                <span>Skillkaart</span>
                <input disabled value={`${targetLabel(selectedProfile.targetType)} - ${selectedProfile.name}`} />
              </label>
              <label>
                <span>Datum</span>
                <input defaultValue={new Date().toISOString().slice(0, 10)} name="assessmentDate" required type="date" />
              </label>
            </div>

            <section className="tablePanel inlineTable skillScoreTable">
              <table>
                <thead>
                  <tr>
                    <th>Skill</th>
                    <th>Gewenst</th>
                    <th>Huidig niveau</th>
                    <th>Ontwikkelpotentieel</th>
                    <th>Indicatie</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedProfile.requirements.map((requirement) => (
                    <tr key={requirement.id}>
                      <td>
                        <strong>{requirement.skill.name}</strong>
                        <span className="scoreSubtle">
                          {requirement.requirementType === "required" ? "Verplicht" : "Wenselijk"}
                        </span>
                        <input name="skillId" type="hidden" value={requirement.skill.id} />
                        <input name="requiredLevel" type="hidden" value={requirement.requiredLevel} />
                      </td>
                      <td>{requirement.requiredLevel}</td>
                      <td>
                        <select defaultValue="" name="currentLevel">
                          <option value="">Nog niet gescoord</option>
                          <option value="1">1 - basis</option>
                          <option value="2">2 - beperkt zelfstandig</option>
                          <option value="3">3 - zelfstandig</option>
                          <option value="4">4 - gevorderd</option>
                          <option value="5">5 - expert</option>
                        </select>
                      </td>
                      <td>
                        <select defaultValue="" name="growthPotential">
                          <option value="">Niet inschatten</option>
                          <option value="1">1 - laag</option>
                          <option value="2">2 - beperkt</option>
                          <option value="3">3 - aanwezig</option>
                          <option value="4">4 - hoog</option>
                          <option value="5">5 - zeer hoog</option>
                        </select>
                      </td>
                      <td>
                        <span className="scoreHint">
                          Score 3 is zelfstandig, score {requirement.requiredLevel} is gewenst.
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <div className="formActions">
              <Link className="secondaryButton" href="/skillscans">
                Annuleren
              </Link>
              <button type="submit">Opslaan</button>
            </div>
          </form>
        ) : null}
      </section>
    </AppShell>
  );
}
