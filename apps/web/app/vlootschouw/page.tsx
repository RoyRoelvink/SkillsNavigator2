import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { getTalentReviews } from "../../lib/api";

export const dynamic = "force-dynamic";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

export default async function TalentReviewsPage() {
  const reviews = await getTalentReviews();

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Talent</p>
          <h1>Vlootschouw</h1>
        </div>
        <Link className="primaryButton" href="/vlootschouw/nieuw">
          Vlootschouw toevoegen
        </Link>
      </header>

      <section className="panel panelHeader">
        <div>
          <h2>Overzicht</h2>
          <p>{reviews.length} {reviews.length === 1 ? "resultaat" : "resultaten"}</p>
        </div>
      </section>

      <section className="tablePanel" aria-label="Vlootschouwoverzicht">
        {reviews.length === 0 ? (
          <div className="emptyState">
            <h2>Nog geen vlootschouwresultaten</h2>
            <p>Leg een eerste beoordeling vast voor een medewerker.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Medewerker</th>
                <th>Datum</th>
                <th>Cyclus</th>
                <th>Presteren</th>
                <th>Potentieel</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id}>
                  <td>
                    <strong>{review.employee.displayName}</strong>
                  </td>
                  <td>{formatDate(review.reviewDate)}</td>
                  <td>{review.cycleName ?? "-"}</td>
                  <td>{review.performanceScore ?? "-"}</td>
                  <td>{review.potentialScore ?? "-"}</td>
                  <td>{review.status === "final" ? "Definitief" : review.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </AppShell>
  );
}
