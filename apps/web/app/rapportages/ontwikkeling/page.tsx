import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { getSkillAssessments } from "../../../lib/api";

export const dynamic = "force-dynamic";

function adviceFor(skill: string, gap: number, potential: number | null) {
  if (gap >= 2) return `Plan gerichte begeleiding of training voor ${skill}.`;
  if ((potential ?? 0) >= 4) return `Geef uitdagende praktijkopdracht om ${skill} snel te ontwikkelen.`;
  return `Bespreek concrete werksituaties waarin ${skill} geoefend kan worden.`;
}

function priorityFor(gap: number, required: number | null) {
  if (gap >= 2 || (gap >= 1 && (required ?? 0) >= 4)) return { label: "Hoog", className: "gapRisk" };
  if (gap === 1) return { label: "Middel", className: "gapWarning" };
  return { label: "Laag", className: "gapNeutral" };
}

export default async function DevelopmentAdvicePage() {
  const assessments = await getSkillAssessments();
  const latestByEmployee = new Map<string, (typeof assessments)[number]>();

  for (const assessment of assessments) {
    const current = latestByEmployee.get(assessment.employee.id);
    if (!current || new Date(assessment.assessmentDate) > new Date(current.assessmentDate)) {
      latestByEmployee.set(assessment.employee.id, assessment);
    }
  }

  const employees = Array.from(latestByEmployee.values())
    .map((assessment) => {
      const gaps = assessment.scores
        .filter((score) => score.skill && score.requiredLevelSnapshot !== null && score.requiredLevelSnapshot !== undefined)
        .map((score) => {
          const gap = Math.max(0, (score.requiredLevelSnapshot ?? 0) - (score.currentLevel ?? 0));
          return { ...score, gap };
        })
        .filter((score) => score.gap > 0)
        .sort((a, b) => b.gap - a.gap || (b.requiredLevelSnapshot ?? 0) - (a.requiredLevelSnapshot ?? 0));
      const strengths = assessment.scores
        .filter(
          (score) =>
            score.skill &&
            score.currentLevel !== null &&
            score.requiredLevelSnapshot !== null &&
            score.requiredLevelSnapshot !== undefined &&
            score.currentLevel > score.requiredLevelSnapshot,
        )
        .map((score) => ({ ...score, surplus: (score.currentLevel ?? 0) - (score.requiredLevelSnapshot ?? 0) }))
        .sort((a, b) => b.surplus - a.surplus);
      const topGap = gaps[0];
      const topPriority = topGap ? priorityFor(topGap.gap, topGap.requiredLevelSnapshot ?? null) : null;

      return {
        assessment,
        gaps,
        strengths,
        topPriority,
      };
    })
    .sort((a, b) => {
      const priorityOrder = { Hoog: 0, Middel: 1, Laag: 2 };
      const aPriority = a.topPriority ? priorityOrder[a.topPriority.label as keyof typeof priorityOrder] : 3;
      const bPriority = b.topPriority ? priorityOrder[b.topPriority.label as keyof typeof priorityOrder] : 3;
      return aPriority - bPriority || a.assessment.employee.displayName.localeCompare(b.assessment.employee.displayName);
    });

  const highPriority = employees.filter((employee) => employee.topPriority?.label === "Hoog").length;
  const withStrengths = employees.filter((employee) => employee.strengths.length > 0).length;

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Ontwikkeling</p>
          <h1>Ontwikkeladvies per medewerker</h1>
        </div>
        <Link className="secondaryButton" href="/rapportages/acties">
          Naar acties
        </Link>
      </header>

      <section className="metricGrid">
        <div>
          <span>Medewerkers met advies</span>
          <strong>{employees.length}</strong>
        </div>
        <div>
          <span>Hoge prioriteit</span>
          <strong>{highPriority}</strong>
        </div>
        <div>
          <span>Kan anderen helpen</span>
          <strong>{withStrengths}</strong>
        </div>
        <div>
          <span>Bron</span>
          <strong>Laatste scan</strong>
        </div>
      </section>

      {employees.length === 0 ? (
        <section className="panel">
          <h2>Nog geen ontwikkeladvies</h2>
          <p className="mutedText">Maak eerst skillscans om adviezen te tonen.</p>
        </section>
      ) : (
        <section className="developmentGrid">
          {employees.map(({ assessment, gaps, strengths, topPriority }) => (
            <article className="developmentCard" key={assessment.id}>
              <div className="developmentHeader">
                <div>
                  <p className="eyebrow">{assessment.employee.jobRole?.name ?? "Geen functie"}</p>
                  <h2>{assessment.employee.displayName}</h2>
                  <p>
                    {assessment.employee.department?.name ?? "Geen afdeling"} | {assessment.employee.team?.name ?? "Geen team"}
                  </p>
                </div>
                {topPriority ? (
                  <span className={`gapPill ${topPriority.className}`}>{topPriority.label}</span>
                ) : (
                  <span className="gapPill gapGood">Op niveau</span>
                )}
              </div>

              {gaps.length === 0 ? (
                <div className="adviceNote positive">
                  <strong>Geen ontwikkelgap gevonden</strong>
                  <span>Gebruik deze medewerker eventueel als mentor of voorbeeld in het team.</span>
                </div>
              ) : (
                <div className="developmentAdviceList">
                  {gaps.slice(0, 3).map((score) => {
                    const priority = priorityFor(score.gap, score.requiredLevelSnapshot ?? null);
                    return (
                      <div key={score.id}>
                        <strong>{score.skill?.name}</strong>
                        <span>
                          Huidig {score.currentLevel ?? "-"} / gewenst {score.requiredLevelSnapshot ?? "-"} | gap {score.gap}
                        </span>
                        <p>{adviceFor(score.skill?.name ?? "deze skill", score.gap, score.growthPotential)}</p>
                        <span className={`gapPill ${priority.className}`}>{priority.label}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {strengths.length > 0 ? (
                <div className="adviceNote">
                  <strong>Kans om anderen te helpen</strong>
                  <span>
                    Sterk op {strengths.slice(0, 3).map((score) => score.skill?.name).filter(Boolean).join(", ")}.
                  </span>
                </div>
              ) : null}

              <Link className="secondaryButton" href={`/skillscans/${assessment.id}`}>
                Bekijk scan
              </Link>
            </article>
          ))}
        </section>
      )}
    </AppShell>
  );
}
