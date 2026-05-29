import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { EmployeeImportClient } from "./employee-import-client";

export const dynamic = "force-dynamic";

export default function EmployeeImportPage() {
  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Medewerkers</p>
          <h1>Medewerkers importeren</h1>
        </div>
        <Link className="secondaryButton" href="/medewerkers">
          Terug naar overzicht
        </Link>
      </header>

      <section className="builderIntro compactBuilderIntro">
        <div>
          <h2>Slimme Excel-import</h2>
          <p>
            Upload een medewerkersbestand. De applicatie herkent kolommen zoals naam, functie, afdeling,
            team, leidinggevende, FTE en uren. Bij twijfel kun je de mapping zelf corrigeren.
          </p>
        </div>
      </section>

      <EmployeeImportClient />
    </AppShell>
  );
}
