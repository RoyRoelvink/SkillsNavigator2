import Link from "next/link";
import { ConfirmSubmitButton } from "../../../components/confirm-submit-button";
import { AppShell } from "../../../components/app-shell";
import { getEmployee } from "../../../lib/api";
import { deactivateEmployeeAction, deleteEmployeeAction } from "../actions";

export const dynamic = "force-dynamic";

function formatValue(value: string | number | null) {
  if (value === null || value === "") {
    return "-";
  }

  return value;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function reviewStatusLabel(status: "draft" | "final" | "archived") {
  switch (status) {
    case "draft":
      return "Concept";
    case "final":
      return "Definitief";
    case "archived":
      return "Gearchiveerd";
  }
}

export default async function EmployeeDetailPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const { id } = await params;
  const employee = await getEmployee(id);
  const deactivateAction = deactivateEmployeeAction.bind(null, id);
  const deleteAction = deleteEmployeeAction.bind(null, id);

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Medewerker</p>
          <h1>{employee.displayName}</h1>
        </div>
        <div className="buttonRow">
          <Link className="secondaryButton" href="/medewerkers">
            Terug naar overzicht
          </Link>
          <Link className="primaryButton" href={`/medewerkers/${id}/bewerken`}>
            Bewerken
          </Link>
          <Link className="primaryButton" href={`/skillscans/nieuw?employeeId=${id}`}>
            Skillscan maken
          </Link>
        </div>
      </header>

      <section className="detailGrid">
        <article className="panel">
          <h2>Profiel</h2>
          <dl className="detailList">
            <div>
              <dt>E-mail</dt>
              <dd>{formatValue(employee.email)}</dd>
            </div>
            <div>
              <dt>Functie</dt>
              <dd>{formatValue(employee.jobRole?.name ?? null)}</dd>
            </div>
            <div>
              <dt>Afdeling</dt>
              <dd>{formatValue(employee.department?.name ?? null)}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>{formatValue(employee.team?.name ?? null)}</dd>
            </div>
            <div>
              <dt>Leidinggevende</dt>
              <dd>{formatValue(employee.manager?.displayName ?? null)}</dd>
            </div>
            <div>
              <dt>FTE</dt>
              <dd>{formatValue(employee.fte)}</dd>
            </div>
            <div>
              <dt>Uren per week</dt>
              <dd>{formatValue(employee.weeklyHours)}</dd>
            </div>
          </dl>
        </article>

        <article className="panel">
          <h2>Administratief</h2>
          <dl className="detailList">
            <div>
              <dt>Medewerkernummer</dt>
              <dd>{formatValue(employee.employeeNumber)}</dd>
            </div>
            <div>
              <dt>Externe sleutel</dt>
              <dd>{formatValue(employee.externalKey)}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{employee.status}</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="detailGrid">
        <article className="panel">
          <h2>Recente skillscans</h2>
          {employee.skillAssessments.length === 0 ? (
            <p className="mutedText">Nog geen skillscans vastgelegd.</p>
          ) : (
            <ul className="recordList">
              {employee.skillAssessments.map((assessment) => (
                <li key={assessment.id}>
                  <span>{formatDate(assessment.assessmentDate)}</span>
                  <strong>{reviewStatusLabel(assessment.status)}</strong>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="panel">
          <h2>Recente vlootschouw</h2>
          {employee.talentReviews.length === 0 ? (
            <p className="mutedText">Nog geen vlootschouwresultaten vastgelegd.</p>
          ) : (
            <ul className="recordList">
              {employee.talentReviews.map((review) => (
                <li key={review.id}>
                  <span>{formatDate(review.reviewDate)}</span>
                  <strong>
                    {reviewStatusLabel(review.status)} · P {formatValue(review.performanceScore)} · Pot{" "}
                    {formatValue(review.potentialScore)}
                  </strong>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>

      {employee.status === "active" ? (
        <section className="panel dangerPanel">
          <div>
            <h2>Medewerker deactiveren</h2>
            <p className="mutedText">
              Historische gegevens blijven bewaard. De medewerker wordt niet meer als actief meegenomen.
            </p>
          </div>
          <form action={deactivateAction}>
            <ConfirmSubmitButton className="dangerButton" message="Weet je zeker dat je deze medewerker inactief wilt maken?">
              Deactiveren
            </ConfirmSubmitButton>
          </form>
        </section>
      ) : null}

      <section className="panel dangerPanel">
        <div>
          <h2>Medewerker volledig verwijderen</h2>
          <p className="mutedText">
            Dit verwijdert ook gekoppelde scans en beoordelingen. Gebruik dit alleen voor foutieve imports of testdata.
          </p>
        </div>
        <form action={deleteAction}>
          <ConfirmSubmitButton
            className="dangerButton"
            message="Weet je zeker dat je deze medewerker volledig wilt verwijderen? Dit kan niet ongedaan worden gemaakt."
          >
            Volledig verwijderen
          </ConfirmSubmitButton>
        </form>
      </section>
    </AppShell>
  );
}
