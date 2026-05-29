import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { getEmployees, getSkillAssessments } from "../../../lib/api";

export const dynamic = "force-dynamic";

type ActionItem = {
  assessmentId: string;
  employeeId: string;
  employeeName: string;
  context: string;
  skillName: string;
  current: number | null;
  required: number | null;
  gap: number;
  type: "gap" | "strength";
  priority: "Hoog" | "Middel" | "Laag" | "Kans";
};

function priorityForGap(gap: number, required: number | null) {
  if (gap >= 2 || (gap >= 1 && (required ?? 0) >= 4)) return "Hoog";
  if (gap === 1) return "Middel";
  return "Laag";
}

function priorityClass(priority: ActionItem["priority"]) {
  if (priority === "Hoog") return "gapRisk";
  if (priority === "Middel") return "gapWarning";
  if (priority === "Kans") return "gapStrong";
  return "gapNeutral";
}

function employeeContext(employee: { jobRole?: { name: string } | null; department?: { name: string } | null; team?: { name: string } | null }) {
  return [employee.jobRole?.name, employee.department?.name, employee.team?.name].filter(Boolean).join(" | ") || "Geen context";
}

export default async function ActionsReportPage() {
  const [employees, assessments] = await Promise.all([getEmployees(), getSkillAssessments()]);
  const activeEmployees = employees.filter((employee) => employee.status === "active");
  const latestByEmployee = new Map<string, (typeof assessments)[number]>();

  for (const assessment of assessments) {
    const current = latestByEmployee.get(assessment.employee.id);
    if (!current || new Date(assessment.assessmentDate) > new Date(current.assessmentDate)) {
      latestByEmployee.set(assessment.employee.id, assessment);
    }
  }

  const items: ActionItem[] = [];
  for (const assessment of latestByEmployee.values()) {
    for (const score of assessment.scores) {
      if (!score.skill || score.requiredLevelSnapshot === null || score.requiredLevelSnapshot === undefined) continue;

      if (score.currentLevel === null) {
        items.push({
          assessmentId: assessment.id,
          employeeId: assessment.employee.id,
          employeeName: assessment.employee.displayName,
          context: employeeContext(assessment.employee),
          skillName: score.skill.name,
          current: null,
          required: score.requiredLevelSnapshot,
          gap: score.requiredLevelSnapshot,
          type: "gap",
          priority: "Hoog",
        });
        continue;
      }

      const difference = score.currentLevel - score.requiredLevelSnapshot;
      if (difference < 0) {
        items.push({
          assessmentId: assessment.id,
          employeeId: assessment.employee.id,
          employeeName: assessment.employee.displayName,
          context: employeeContext(assessment.employee),
          skillName: score.skill.name,
          current: score.currentLevel,
          required: score.requiredLevelSnapshot,
          gap: Math.abs(difference),
          type: "gap",
          priority: priorityForGap(Math.abs(difference), score.requiredLevelSnapshot),
        });
      } else if (difference > 0) {
        items.push({
          assessmentId: assessment.id,
          employeeId: assessment.employee.id,
          employeeName: assessment.employee.displayName,
          context: employeeContext(assessment.employee),
          skillName: score.skill.name,
          current: score.currentLevel,
          required: score.requiredLevelSnapshot,
          gap: difference,
          type: "strength",
          priority: "Kans",
        });
      }
    }
  }

  const gaps = items
    .filter((item) => item.type === "gap")
    .sort((a, b) => b.gap - a.gap || a.employeeName.localeCompare(b.employeeName));
  const strengths = items
    .filter((item) => item.type === "strength")
    .sort((a, b) => b.gap - a.gap || a.employeeName.localeCompare(b.employeeName));
  const missingScanEmployees = activeEmployees.filter((employee) => !latestByEmployee.has(employee.id));
  const highPriority = gaps.filter((item) => item.priority === "Hoog").length;

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Acties</p>
          <h1>Actiegericht gap-overzicht</h1>
        </div>
        <div className="buttonRow">
          <Link className="secondaryButton" href="/rapportages/skills-matrix">
            Naar matrix
          </Link>
          <Link className="primaryButton" href="/rapportages/ontwikkeling">
            Ontwikkeladvies
          </Link>
        </div>
      </header>

      <section className="metricGrid">
        <div>
          <span>Hoge prioriteit</span>
          <strong>{highPriority}</strong>
        </div>
        <div>
          <span>Skillgaps</span>
          <strong>{gaps.length}</strong>
        </div>
        <div>
          <span>Inzetbare overskills</span>
          <strong>{strengths.length}</strong>
        </div>
        <div>
          <span>Ontbrekende scans</span>
          <strong>{missingScanEmployees.length}</strong>
        </div>
      </section>

      <section className="actionBoard">
        <article className="panel">
          <div className="panelHeader compactHeader">
            <div>
              <p className="eyebrow">Prioriteit</p>
              <h2>Grootste skillgaps</h2>
            </div>
          </div>
          {gaps.length === 0 ? (
            <div className="emptyState compactEmptyState">
              <h2>Geen gaps gevonden</h2>
              <p>Alle gescoorde skills liggen op of boven het gewenste niveau.</p>
            </div>
          ) : (
            <div className="actionList">
              {gaps.slice(0, 12).map((item) => (
                <Link className="actionItem" href={`/skillscans/${item.assessmentId}`} key={`${item.assessmentId}-${item.skillName}`}>
                  <div>
                    <strong>{item.skillName}</strong>
                    <span>{item.employeeName} | {item.context}</span>
                  </div>
                  <span className={`gapPill ${priorityClass(item.priority)}`}>{item.priority}</span>
                  <small>
                    Huidig {item.current ?? "-"} / gewenst {item.required ?? "-"}
                  </small>
                </Link>
              ))}
            </div>
          )}
        </article>

        <article className="panel">
          <div className="panelHeader compactHeader">
            <div>
              <p className="eyebrow">Kansen</p>
              <h2>Meer/hoger dan nodig</h2>
            </div>
          </div>
          {strengths.length === 0 ? (
            <div className="emptyState compactEmptyState">
              <h2>Nog geen overskills zichtbaar</h2>
              <p>Bij hogere scores dan gewenst verschijnen hier coach- en mentor-kansen.</p>
            </div>
          ) : (
            <div className="actionList">
              {strengths.slice(0, 10).map((item) => (
                <Link className="actionItem" href={`/skillscans/${item.assessmentId}`} key={`${item.assessmentId}-${item.skillName}`}>
                  <div>
                    <strong>{item.skillName}</strong>
                    <span>{item.employeeName} | {item.context}</span>
                  </div>
                  <span className="gapPill gapStrong">Help anderen</span>
                  <small>
                    Huidig {item.current ?? "-"} / gewenst {item.required ?? "-"}
                  </small>
                </Link>
              ))}
            </div>
          )}
        </article>

        <article className="panel">
          <div className="panelHeader compactHeader">
            <div>
              <p className="eyebrow">Datakwaliteit</p>
              <h2>Nog geen skillscan</h2>
            </div>
          </div>
          {missingScanEmployees.length === 0 ? (
            <div className="emptyState compactEmptyState">
              <h2>Iedereen heeft een scan</h2>
              <p>Alle actieve medewerkers hebben minimaal een skillscan.</p>
            </div>
          ) : (
            <div className="actionList">
              {missingScanEmployees.slice(0, 12).map((employee) => (
                <Link className="actionItem" href={`/skillscans/nieuw?employeeId=${employee.id}`} key={employee.id}>
                  <div>
                    <strong>{employee.displayName}</strong>
                    <span>{employeeContext(employee)}</span>
                  </div>
                  <span className="gapPill gapWarning">Scan starten</span>
                </Link>
              ))}
            </div>
          )}
        </article>
      </section>
    </AppShell>
  );
}
