import Link from "next/link";
import { ConfirmSubmitButton } from "../../../components/confirm-submit-button";
import { AppShell } from "../../../components/app-shell";
import { getEmployees, getSkillProfile, getSkills } from "../../../lib/api";
import {
  activateSkillProfileAction,
  addSkillRequirementAction,
  deleteSkillProfileAction,
  removeSkillRequirementAction,
  updateSkillRequirementAction,
} from "../actions";

export const dynamic = "force-dynamic";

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

function requirementLabel(requirementType: "required" | "desired") {
  return requirementType === "required" ? "Verplicht" : "Wenselijk";
}

export default async function SkillProfileDetailPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const { id } = await params;
  const [profile, skills, employees] = await Promise.all([getSkillProfile(id), getSkills(), getEmployees()]);
  const addAction = addSkillRequirementAction.bind(null, id);
  const activateAction = activateSkillProfileAction.bind(null, id);
  const deleteAction = deleteSkillProfileAction.bind(null, id);
  const usedSkillIds = new Set(profile.requirements.map((requirement) => requirement.skill.id));
  const availableSkills = skills.filter((skill) => !usedSkillIds.has(skill.id));
  const relevantEmployees = employees.filter((employee) => {
    if (profile.targetType === "job_role") {
      return employee.jobRole?.id === profile.targetId;
    }
    if (profile.targetType === "department") {
      return employee.department?.id === profile.targetId;
    }
    if (profile.targetType === "team") {
      return employee.team?.id === profile.targetId;
    }
    return false;
  });

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">{targetLabel(profile.targetType)}</p>
          <h1>{profile.name}</h1>
        </div>
        <div className="buttonRow">
          <Link className="secondaryButton" href="/skillkaarten">
            Terug naar overzicht
          </Link>
          <form action={deleteAction}>
            <ConfirmSubmitButton className="dangerButton" message="Weet je zeker dat je deze skillkaart wilt archiveren?">
              Verwijderen
            </ConfirmSubmitButton>
          </form>
        </div>
      </header>

      <section className="detailGrid">
        <article className="panel">
          <h2>Kaartinformatie</h2>
          <dl className="detailList">
            <div>
              <dt>Status</dt>
              <dd>{profile.status}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{targetLabel(profile.targetType)}</dd>
            </div>
            <div>
              <dt>Aantal skills</dt>
              <dd>{profile.requirements.length}</dd>
            </div>
            <div>
              <dt>Relevantie</dt>
              <dd>
                {profile.targetType === "work_item"
                  ? "Project/opgave"
                  : `${relevantEmployees.length} medewerker${relevantEmployees.length === 1 ? "" : "s"}`}
              </dd>
            </div>
          </dl>
        </article>

        <article className="panel">
          <h2>Omschrijving</h2>
          <p className="mutedText">{profile.description || "Nog geen omschrijving toegevoegd."}</p>
          {profile.targetType !== "work_item" ? (
            <p className="relevanceNote">
              Deze skillkaart wordt automatisch gebruikt voor medewerkers met deze {targetLabel(profile.targetType).toLowerCase()}.
            </p>
          ) : null}
        </article>
      </section>

      <section className="tablePanel" aria-label="Skills op kaart">
        {profile.requirements.length === 0 ? (
          <div className="emptyState">
            <h2>Nog geen skills</h2>
            <p>Voeg skills toe voordat je de kaart activeert.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Skill</th>
                <th>Gewenst niveau</th>
                <th>Type</th>
                <th>Weging</th>
                <th>Actie</th>
              </tr>
            </thead>
            <tbody>
              {profile.requirements.map((requirement) => (
                <tr key={requirement.id}>
                  <td>
                    <strong>{requirement.skill.name}</strong>
                    <details className="skillDefinitionDetails">
                      <summary>Definitie en metadata</summary>
                      <p>{requirement.skill.description || "Nog geen definitie vastgelegd voor deze skill."}</p>
                    </details>
                  </td>
                  <td colSpan={3}>
                    <form
                      action={updateSkillRequirementAction.bind(null, id, requirement.id)}
                      className="inlineRequirementForm"
                    >
                      <label>
                        <span>Niveau</span>
                        <input
                          defaultValue={requirement.requiredLevel}
                          max="5"
                          min="1"
                          name="requiredLevel"
                          type="number"
                        />
                      </label>
                      <label>
                        <span>Type</span>
                        <select defaultValue={requirement.requirementType} name="requirementType">
                          <option value="required">{requirementLabel("required")}</option>
                          <option value="desired">{requirementLabel("desired")}</option>
                        </select>
                      </label>
                      <label>
                        <span>Weging</span>
                        <input
                          defaultValue={String(requirement.weight ?? 1)}
                          max="10"
                          min="0"
                          name="weight"
                          step="0.1"
                          type="number"
                        />
                      </label>
                      <button className="smallButton" type="submit">
                        Opslaan
                      </button>
                    </form>
                  </td>
                  <td>
                    <form action={removeSkillRequirementAction.bind(null, id, requirement.id)}>
                      <button className="smallDangerButton" type="submit">
                        Verwijderen
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="detailGrid detailGridSpaced">
        <article className="formPanel">
          <h2>Skill toevoegen</h2>
          <form action={addAction}>
            <div className="formGrid singleColumn">
              <label>
                <span>Skill</span>
                <select defaultValue="" name="skillId" required>
                  <option value="">Kies een skill</option>
                  {availableSkills.map((skill) => (
                    <option key={skill.id} value={skill.id}>
                      {skill.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Gewenst niveau</span>
                <input defaultValue="3" max="5" min="1" name="requiredLevel" type="number" />
              </label>

              <label>
                <span>Type</span>
                <select defaultValue="required" name="requirementType">
                  <option value="required">Verplicht</option>
                  <option value="desired">Wenselijk</option>
                </select>
              </label>
            </div>

            <div className="formActions">
              <button disabled={availableSkills.length === 0} type="submit">
                Skill toevoegen
              </button>
            </div>
          </form>
        </article>

        <article className="panel">
          <h2>Activeren</h2>
          <p className="mutedText">
            Een actieve skillkaart kan later worden gebruikt voor skillscans en matching.
          </p>
          <form action={activateAction}>
            <button disabled={profile.requirements.length === 0 || profile.status === "active"} type="submit">
              {profile.status === "active" ? "Al actief" : "Kaart activeren"}
            </button>
          </form>
        </article>
      </section>
    </AppShell>
  );
}
