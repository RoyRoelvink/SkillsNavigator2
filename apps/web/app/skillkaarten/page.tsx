import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { getDepartments, getJobRoles, getSkillProfiles, getTeams } from "../../lib/api";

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

function searchValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function matchesQuery(name: string, query: string) {
  return query.trim() === "" || name.toLowerCase().includes(query.toLowerCase());
}

export default async function SkillProfilesPage({
  searchParams,
}: Readonly<{
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}>) {
  const params = searchParams ? await searchParams : {};
  const missingQuery = searchValue(params.missingQuery);
  const [profiles, jobRoles, departments, teams] = await Promise.all([
    getSkillProfiles(),
    getJobRoles(),
    getDepartments(),
    getTeams(),
  ]);
  const profileKeys = new Set(profiles.filter((profile) => profile.status !== "archived").map((profile) => `${profile.targetType}:${profile.targetId}`));
  const missingJobRoles = jobRoles.filter((item) => !profileKeys.has(`job_role:${item.id}`) && matchesQuery(item.name, missingQuery));
  const missingDepartments = departments.filter((item) => !profileKeys.has(`department:${item.id}`) && matchesQuery(item.name, missingQuery));
  const missingTeams = teams.filter((item) => !profileKeys.has(`team:${item.id}`) && matchesQuery(item.name, missingQuery));

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Profielen</p>
          <h1>Skillkaarten</h1>
        </div>
        <div className="buttonRow">
          <Link className="secondaryButton" href="/skillkaarten/nieuw">
            Handmatig toevoegen
          </Link>
          <Link className="primaryButton" href="/skillkaarten/bouwer">
            Skillkaart bouwer
          </Link>
        </div>
      </header>

      <section className="panel panelHeader">
        <div>
          <h2>Overzicht</h2>
          <p>{profiles.length} skillkaart{profiles.length === 1 ? "" : "en"}</p>
        </div>
      </section>

      <section className="missingProfilesPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Ontbrekende skillkaarten</p>
            <h2>Nog aan te maken</h2>
            <p>Functies, afdelingen en teams zonder actieve skillkaart.</p>
          </div>
          <form className="inlineSearchForm" action="/skillkaarten">
            <label>
              <span>Zoeken</span>
              <input defaultValue={missingQuery} name="missingQuery" placeholder="Zoek functie, afdeling of team" />
            </label>
            <button type="submit">Filter</button>
          </form>
        </div>
        <div className="missingProfilesGrid">
          <article>
            <h3>Functies</h3>
            <p>{missingJobRoles.length} ontbrekend</p>
            <div className="missingProfilesList">
              {missingJobRoles.map((item) => (
                <Link key={item.id} href={`/skillkaarten/bouwer?targetType=job_role&targetId=${item.id}`}>
                  {item.name}
                </Link>
              ))}
              {missingJobRoles.length === 0 ? <span className="mutedText">Geen ontbrekende functies gevonden.</span> : null}
            </div>
          </article>
          <article>
            <h3>Afdelingen</h3>
            <p>{missingDepartments.length} ontbrekend</p>
            <div className="missingProfilesList">
              {missingDepartments.map((item) => (
                <Link key={item.id} href={`/skillkaarten/bouwer?targetType=department&targetId=${item.id}`}>
                  {item.name}
                </Link>
              ))}
              {missingDepartments.length === 0 ? <span className="mutedText">Geen ontbrekende afdelingen gevonden.</span> : null}
            </div>
          </article>
          <article>
            <h3>Teams</h3>
            <p>{missingTeams.length} ontbrekend</p>
            <div className="missingProfilesList">
              {missingTeams.map((item) => (
                <Link key={item.id} href={`/skillkaarten/nieuw?targetType=team&targetId=${item.id}`}>
                  {item.name}
                </Link>
              ))}
              {missingTeams.length === 0 ? <span className="mutedText">Geen ontbrekende teams gevonden.</span> : null}
            </div>
          </article>
        </div>
      </section>

      <section className="tablePanel" aria-label="Skillkaartenoverzicht">
        {profiles.length === 0 ? (
          <div className="emptyState">
            <h2>Nog geen skillkaarten</h2>
            <p>Maak een eerste skillkaart om benodigde skills vast te leggen.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Naam</th>
                <th>Type</th>
                <th>Skills</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((profile) => (
                <tr key={profile.id}>
                  <td>
                    <Link className="tableLink" href={`/skillkaarten/${profile.id}`}>
                      <strong>{profile.name}</strong>
                    </Link>
                  </td>
                  <td>{targetLabel(profile.targetType)}</td>
                  <td>{profile.requirements.length}</td>
                  <td>
                    <span className={`statusPill status-${profile.status}`}>
                      {profile.status === "active" ? "Actief" : profile.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </AppShell>
  );
}
