import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { getEmployees } from "../../../lib/api";
import { createTalentReviewAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewTalentReviewPage() {
  const employees = await getEmployees();

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Vlootschouw</p>
          <h1>Vlootschouw toevoegen</h1>
        </div>
        <Link className="secondaryButton" href="/vlootschouw">
          Terug
        </Link>
      </header>

      <section className="formPanel">
        <form action={createTalentReviewAction}>
          <div className="formGrid">
            <label>
              <span>Medewerker</span>
              <select defaultValue="" name="employeeId" required>
                <option value="">Kies een medewerker</option>
                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.displayName}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Datum</span>
              <input defaultValue={new Date().toISOString().slice(0, 10)} name="reviewDate" required type="date" />
            </label>

            <label>
              <span>Cyclus</span>
              <input name="cycleName" placeholder="Bijvoorbeeld Voorjaar 2026" type="text" />
            </label>

            <label>
              <span>Presteren</span>
              <input max="5" min="1" name="performanceScore" type="number" />
            </label>

            <label>
              <span>Potentieel</span>
              <input max="5" min="1" name="potentialScore" type="number" />
            </label>
          </div>

          <label className="fullWidthField">
            <span>Toelichting</span>
            <textarea name="notes" rows={4} />
          </label>

          <div className="formActions">
            <Link className="secondaryButton" href="/vlootschouw">
              Annuleren
            </Link>
            <button type="submit">Opslaan</button>
          </div>
        </form>
      </section>
    </AppShell>
  );
}
