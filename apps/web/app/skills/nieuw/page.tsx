import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { createSkillAction } from "../actions";

export const dynamic = "force-dynamic";

export default function NewSkillPage() {
  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Skills</p>
          <h1>Skill toevoegen</h1>
        </div>
        <Link className="secondaryButton" href="/skills">
          Terug
        </Link>
      </header>

      <section className="formPanel">
        <form action={createSkillAction}>
          <div className="formGrid singleColumn">
            <label>
              <span>Naam</span>
              <input name="name" required type="text" />
            </label>

            <label>
              <span>Omschrijving</span>
              <textarea name="description" rows={5} />
            </label>
          </div>

          <div className="formActions">
            <Link className="secondaryButton" href="/skills">
              Annuleren
            </Link>
            <button type="submit">Opslaan</button>
          </div>
        </form>
      </section>
    </AppShell>
  );
}
