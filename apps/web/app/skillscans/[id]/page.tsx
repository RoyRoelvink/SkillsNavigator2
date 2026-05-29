import Link from "next/link";
import { ConfirmSubmitButton } from "../../../components/confirm-submit-button";
import { AppShell } from "../../../components/app-shell";
import { getSkillAssessment } from "../../../lib/api";
import { addMissingSkillScoresAction, deleteSkillAssessmentAction, updateSkillAssessmentAction } from "../actions";

export const dynamic = "force-dynamic";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function levelLabel(value: number | null) {
  if (value === null) {
    return "Niet gescoord";
  }

  switch (value) {
    case 1:
      return "1 - basis";
    case 2:
      return "2 - beperkt zelfstandig";
    case 3:
      return "3 - zelfstandig";
    case 4:
      return "4 - gevorderd";
    case 5:
      return "5 - expert";
    default:
      return String(value);
  }
}

function gapStatus(currentLevel: number | null, requiredLevel: number | null) {
  if (requiredLevel === null) {
    return { label: "Geen norm", className: "gapNeutral", gap: 0 };
  }

  if (currentLevel === null) {
    return { label: "Nog niet gescoord", className: "gapNeutral", gap: requiredLevel };
  }

  const gap = Math.max(0, requiredLevel - currentLevel);

  if (gap === 0) {
    return { label: "Op niveau", className: "gapGood", gap };
  }

  if (gap === 1) {
    return { label: "Kleine gap", className: "gapWarning", gap };
  }

  return { label: "Ontwikkelprioriteit", className: "gapRisk", gap };
}

function developmentPriority(
  gap: number,
  growthPotential: number | null,
  requiredLevel: number | null,
) {
  if (gap >= 2 || (gap >= 1 && requiredLevel !== null && requiredLevel >= 4)) {
    return { label: "Hoog", className: "gapRisk" };
  }

  if (gap === 1 && (growthPotential ?? 0) >= 4) {
    return { label: "Middel", className: "gapWarning" };
  }

  return { label: "Laag", className: "gapNeutral" };
}

function developmentAction(
  skillName: string,
  gap: number,
  growthPotential: number | null,
) {
  const normalized = skillName.toLowerCase();

  if (gap >= 2) {
    return "Plan gerichte training of begeleiding en laat de skill daarna opnieuw scoren.";
  }

  if ((growthPotential ?? 0) >= 4) {
    return "Geef praktijkopdrachten of projectervaring; het ontwikkelpotentieel is hoog.";
  }

  if (
    normalized.includes("communicatie") ||
    normalized.includes("stakeholder") ||
    normalized.includes("samenwerk")
  ) {
    return "Koppel aan coaching, feedbackmomenten en oefenen in echte gesprekken.";
  }

  if (
    normalized.includes("analyse") ||
    normalized.includes("data") ||
    normalized.includes("diagnose")
  ) {
    return "Laat de medewerker meelopen met een ervaren collega en concrete casussen uitwerken.";
  }

  return "Maak een kleine ontwikkelafspraak voor toepassing in het werk en evalueer na 6 tot 8 weken.";
}

function developmentReason(
  gap: number,
  requiredLevel: number | null,
  growthPotential: number | null,
) {
  const parts = [`gap ${gap}`];

  if (requiredLevel !== null && requiredLevel >= 4) {
    parts.push("hoog gewenst niveau");
  }

  if ((growthPotential ?? 0) >= 4) {
    parts.push("hoog ontwikkelpotentieel");
  }

  return parts.join(", ");
}

export default async function SkillAssessmentDetailPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const { id } = await params;
  const assessment = await getSkillAssessment(id);
  const scored = assessment.scores.filter((score) => score.currentLevel !== null);
  const onLevel = assessment.scores.filter((score) => {
    const requiredLevel = score.requiredLevelSnapshot ?? 0;
    return score.currentLevel !== null && score.currentLevel >= requiredLevel;
  });
  const gaps = assessment.scores
    .map((score) => ({
      ...score,
      status: gapStatus(score.currentLevel, score.requiredLevelSnapshot ?? null),
    }))
    .filter((score) => score.status.gap > 0)
    .sort((a, b) => b.status.gap - a.status.gap || a.skill.name.localeCompare(b.skill.name));
  const strengths = assessment.scores
    .map((score) => {
      const requiredLevel = score.requiredLevelSnapshot ?? null;
      const surplus =
        score.currentLevel !== null && requiredLevel !== null
          ? Math.max(0, score.currentLevel - requiredLevel)
          : 0;

      return {
        ...score,
        surplus,
      };
    })
    .filter((score) => score.surplus > 0)
    .sort((a, b) => b.surplus - a.surplus || a.skill.name.localeCompare(b.skill.name));
  const highPotentialGaps = gaps.filter((score) => (score.growthPotential ?? 0) >= 4);
  const scoredSkillIds = new Set(assessment.scores.map((score) => score.skill.id));
  const missingRequirements = assessment.skillProfile.requirements.filter(
    (requirement) => !scoredSkillIds.has(requirement.skill.id),
  );
  const addMissingAction = addMissingSkillScoresAction.bind(null, id);
  const updateAction = updateSkillAssessmentAction.bind(null, id);
  const deleteAction = deleteSkillAssessmentAction.bind(null, id);
  const developmentAdvice = gaps.slice(0, 6).map((score) => {
    const priority = developmentPriority(
      score.status.gap,
      score.growthPotential,
      score.requiredLevelSnapshot,
    );

    return {
      ...score,
      priority,
      action: developmentAction(score.skill.name, score.status.gap, score.growthPotential),
      reason: developmentReason(
        score.status.gap,
        score.requiredLevelSnapshot,
        score.growthPotential,
      ),
    };
  });
  const completion = assessment.scores.length === 0 ? 0 : Math.round((scored.length / assessment.scores.length) * 100);
  const fit = assessment.scores.length === 0 ? 0 : Math.round((onLevel.length / assessment.scores.length) * 100);

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Skillscan resultaat</p>
          <h1>{assessment.employee.displayName}</h1>
        </div>
        <div className="buttonRow">
          <Link className="secondaryButton" href="/skillscans">
            Terug naar scans
          </Link>
          <Link className="primaryButton" href={`/skillscans/nieuw?employeeId=${assessment.employee.id}`}>
            Nieuwe scan
          </Link>
          <form action={deleteAction}>
            <ConfirmSubmitButton className="dangerButton" message="Weet je zeker dat je deze skillscan wilt verwijderen?">
              Verwijderen
            </ConfirmSubmitButton>
          </form>
        </div>
      </header>

      <section className="scanResultHero">
        <div>
          <h2>{assessment.skillProfile.name}</h2>
          <p>
            {formatDate(assessment.assessmentDate)} · Functie:{" "}
            {assessment.employee.jobRole?.name ?? "geen functie"} · Afdeling:{" "}
            {assessment.employee.department?.name ?? "geen afdeling"}
          </p>
        </div>
        <div className="scanResultScore">
          <span>Fit op skillkaart</span>
          <strong>{fit}%</strong>
        </div>
      </section>

      <section className="metricGrid" aria-label="Skillscan kerncijfers">
        <div>
          <span>Gescoorde skills</span>
          <strong>
            {scored.length}/{assessment.scores.length}
          </strong>
        </div>
        <div>
          <span>Op niveau</span>
          <strong>{onLevel.length}</strong>
        </div>
        <div>
          <span>Gaps</span>
          <strong>{gaps.length}</strong>
        </div>
        <div>
          <span>Boven niveau</span>
          <strong>{strengths.length}</strong>
        </div>
      </section>

      <section className="detailGrid">
        <article className="panel">
          <h2>Ontwikkelprioriteiten</h2>
          {gaps.length === 0 ? (
            <p className="mutedText">Alle gescoorde skills zijn op of boven het gewenste niveau.</p>
          ) : (
            <ul className="priorityList">
              {gaps.slice(0, 5).map((score) => (
                <li key={score.id}>
                  <div>
                    <strong>{score.skill.name}</strong>
                    <span>
                      Huidig {score.currentLevel ?? "-"} · gewenst {score.requiredLevelSnapshot ?? "-"} · gap{" "}
                      {score.status.gap}
                    </span>
                  </div>
                  <span className={`gapPill ${score.status.className}`}>{score.status.label}</span>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="panel">
          <h2>Sterktes en inzetkansen</h2>
          {strengths.length === 0 ? (
            <p className="mutedText">
              Er zijn nog geen skills boven het gewenste niveau gescoord.
            </p>
          ) : (
            <ul className="priorityList">
              {strengths.slice(0, 5).map((score) => (
                <li key={score.id}>
                  <div>
                    <strong>{score.skill.name}</strong>
                    <span>
                      Huidig {score.currentLevel} · gewenst {score.requiredLevelSnapshot} · +{score.surplus}
                    </span>
                  </div>
                  <span className="gapPill gapStrong">Expertise inzetten</span>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>

      {strengths.length > 0 ? (
        <section className="strengthPanel detailGridSpaced">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Talent benutten</p>
              <h2>Waar deze medewerker meer kan brengen dan gevraagd</h2>
              <p>
                Skills boven het gewenste niveau zijn kansen voor mentoring,
                kennisdeling, kwaliteitsborging of inzet op complexere opgaven.
              </p>
            </div>
          </div>

          <div className="adviceGrid">
            {strengths.slice(0, 6).map((score) => (
              <article className="adviceCard strengthCard" key={score.id}>
                <div className="adviceHeader">
                  <div>
                    <span className="adviceLabel">Inzetkans</span>
                    <h3>{score.skill.name}</h3>
                  </div>
                  <span className="gapPill gapStrong">+{score.surplus}</span>
                </div>
                <p>
                  Zet deze medewerker in als vraagbaak, buddy of kwaliteitschecker
                  voor collega's die deze skill nog ontwikkelen.
                </p>
                <dl>
                  <div>
                    <dt>Waarom</dt>
                    <dd>
                      Huidig niveau {score.currentLevel}, gewenst niveau{" "}
                      {score.requiredLevelSnapshot}; dus boven de norm.
                    </dd>
                  </div>
                  <div>
                    <dt>Mogelijke inzet</dt>
                    <dd>Mentoring, coaching, review of complexe opdrachten.</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {missingRequirements.length > 0 ? (
        <section className="missingScorePanel detailGridSpaced">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Skillkaart gewijzigd</p>
              <h2>Alleen nieuwe skills aanvullend scoren</h2>
              <p>
                Deze skills zijn later aan de skillkaart toegevoegd en staan nog
                niet in deze skillscan. Je hoeft alleen deze extra skills te scoren.
              </p>
            </div>
          </div>

          <form action={addMissingAction}>
            <section className="tablePanel inlineTable skillScoreTable">
              <table>
                <thead>
                  <tr>
                    <th>Nieuwe skill</th>
                    <th>Gewenst</th>
                    <th>Huidig niveau</th>
                    <th>Ontwikkelpotentieel</th>
                  </tr>
                </thead>
                <tbody>
                  {missingRequirements.map((requirement) => (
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
                        <select defaultValue="" name="currentLevel" required>
                          <option value="">Kies niveau</option>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <div className="formActions">
              <button type="submit">Aanvullende scores opslaan</button>
            </div>
          </form>
        </section>
      ) : null}

      <section className="developmentPlan detailGridSpaced">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Learning & Growth</p>
            <h2>Persoonlijk ontwikkeladvies</h2>
            <p>
              Advies op basis van de grootste gaps, het gewenste niveau en het
              vastgelegde ontwikkelpotentieel.
            </p>
          </div>
        </div>

        {developmentAdvice.length === 0 ? (
          <div className="emptyState compactEmptyState">
            <h2>Geen ontwikkeladvies nodig</h2>
            <p>Er zijn geen gaps gevonden op deze skillkaart.</p>
          </div>
        ) : (
          <div className="adviceGrid">
            {developmentAdvice.map((advice) => (
              <article className="adviceCard" key={advice.id}>
                <div className="adviceHeader">
                  <div>
                    <span className="adviceLabel">Ontwikkelactie</span>
                    <h3>{advice.skill.name}</h3>
                  </div>
                  <span className={`gapPill ${advice.priority.className}`}>
                    {advice.priority.label}
                  </span>
                </div>
                <p>{advice.action}</p>
                <dl>
                  <div>
                    <dt>Waarom</dt>
                    <dd>{advice.reason}</dd>
                  </div>
                  <div>
                    <dt>Huidig / gewenst</dt>
                    <dd>
                      {advice.currentLevel ?? "-"} / {advice.requiredLevelSnapshot ?? "-"}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="tablePanel detailGridSpaced" aria-label="Alle skillscores">
        <table>
          <thead>
            <tr>
              <th>Skill</th>
              <th>Huidig niveau</th>
              <th>Gewenst niveau</th>
              <th>Gap</th>
              <th>Potentieel</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {assessment.scores.map((score) => {
              const status = gapStatus(score.currentLevel, score.requiredLevelSnapshot ?? null);

              return (
                <tr key={score.id}>
                  <td>
                    <strong>{score.skill.name}</strong>
                  </td>
                  <td>{levelLabel(score.currentLevel)}</td>
                  <td>{score.requiredLevelSnapshot ?? "-"}</td>
                  <td>{status.gap}</td>
                  <td>{score.growthPotential ?? "-"}</td>
                  <td>
                    <span className={`gapPill ${status.className}`}>{status.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="formPanel detailGridSpaced">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Bewerken</p>
            <h2>Scores aanpassen</h2>
            <p>Wijzig bestaande scores zonder een nieuwe skillscan aan te maken.</p>
          </div>
        </div>
        <form action={updateAction}>
          <table>
            <thead>
              <tr>
                <th>Skill</th>
                <th>Huidig</th>
                <th>Gewenst</th>
                <th>Potentieel</th>
              </tr>
            </thead>
            <tbody>
              {assessment.scores.map((score) => (
                <tr key={score.id}>
                  <td>
                    <strong>{score.skill.name}</strong>
                    <input name="skillId" type="hidden" value={score.skill.id} />
                  </td>
                  <td>
                    <input defaultValue={score.currentLevel ?? ""} max="5" min="1" name="currentLevel" type="number" />
                  </td>
                  <td>
                    <input defaultValue={score.requiredLevelSnapshot ?? ""} max="5" min="1" name="requiredLevel" type="number" />
                  </td>
                  <td>
                    <input defaultValue={score.growthPotential ?? ""} max="5" min="1" name="growthPotential" type="number" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="formActions">
            <button type="submit">Gewijzigde scores opslaan</button>
          </div>
        </form>
      </section>
    </AppShell>
  );
}
