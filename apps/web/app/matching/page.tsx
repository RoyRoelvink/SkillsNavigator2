import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { getSkillProfiles, runMatching } from "../../lib/api";
import type { MatchingResult } from "../../lib/api";

export const dynamic = "force-dynamic";

function statusLabel(status: "met" | "partial" | "missing") {
  switch (status) {
    case "met":
      return "Voldoet";
    case "partial":
      return "Deels";
    case "missing":
      return "Ontbreekt";
  }
}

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

function teamProposal(results: MatchingResult[], teamSize: number) {
  const selected = results.slice(0, teamSize);
  const covered = new Set<string>();
  const partial = new Set<string>();
  const missing = new Map<string, { skillName: string; requiredLevel: number; bestCurrent: number | null }>();

  for (const result of selected) {
    for (const item of result.explanation) {
      if (item.status === "met") {
        covered.add(item.skillId);
        missing.delete(item.skillId);
      } else if (item.status === "partial") {
        partial.add(item.skillId);
        if (!missing.has(item.skillId)) {
          missing.set(item.skillId, {
            skillName: item.skillName,
            requiredLevel: item.requiredLevel,
            bestCurrent: item.currentLevel,
          });
        } else {
          const current = missing.get(item.skillId);
          if (current && (item.currentLevel ?? 0) > (current.bestCurrent ?? 0)) {
            current.bestCurrent = item.currentLevel;
          }
        }
      } else if (!covered.has(item.skillId) && !missing.has(item.skillId)) {
        missing.set(item.skillId, {
          skillName: item.skillName,
          requiredLevel: item.requiredLevel,
          bestCurrent: null,
        });
      }
    }
  }

  const allRequired = new Set(results[0]?.explanation.filter((item) => item.requirementType === "required").map((item) => item.skillId) ?? []);
  const requiredCovered = Array.from(allRequired).filter((skillId) => covered.has(skillId)).length;
  const coverage = allRequired.size === 0 ? 0 : Math.round((requiredCovered / allRequired.size) * 100);

  return {
    selected,
    coverage,
    requiredCovered,
    requiredTotal: allRequired.size,
    partialCount: partial.size,
    missing: Array.from(missing.values()).slice(0, 8),
  };
}

export default async function MatchingPage({
  searchParams,
}: Readonly<{
  searchParams: Promise<{ profileId?: string; teamSize?: string }>;
}>) {
  const { profileId, teamSize } = await searchParams;
  const profiles = await getSkillProfiles();
  const activeProfiles = profiles.filter((profile) => profile.status === "active");
  const selectedProfile = activeProfiles.find((profile) => profile.id === profileId);
  const selectedTeamSize = Math.min(8, Math.max(1, Number(teamSize ?? 4)));
  const matching = selectedProfile ? await runMatching(selectedProfile.id) : null;
  const proposal = matching ? teamProposal(matching.results, selectedTeamSize) : null;

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Matching</p>
          <h1>Teamvoorstel maken</h1>
        </div>
        <Link className="secondaryButton" href="/skillkaarten/bouwer?targetType=work_item">
          Skillkaart voor opgave maken
        </Link>
      </header>

      <section className="formPanel">
        <form className="profilePicker" method="get">
          <label>
            <span>Skillkaart voor matching</span>
            <select defaultValue={selectedProfile?.id ?? ""} name="profileId" required>
              <option value="">Kies een actieve skillkaart</option>
              {activeProfiles.map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {targetLabel(profile.targetType)} - {profile.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Gewenste teamgrootte</span>
            <select defaultValue={String(selectedTeamSize)} name="teamSize">
              <option value="2">2 personen</option>
              <option value="3">3 personen</option>
              <option value="4">4 personen</option>
              <option value="5">5 personen</option>
              <option value="6">6 personen</option>
              <option value="8">8 personen</option>
            </select>
          </label>
          <button disabled={activeProfiles.length === 0} type="submit">
            Team voorstellen
          </button>
        </form>
      </section>

      {!matching || !proposal ? (
        <section className="panel">
          <h2>Nog geen matching uitgevoerd</h2>
          <p className="mutedText">
            Kies een actieve skillkaart voor een project, opgave, functie of team om kandidaten te vergelijken.
          </p>
        </section>
      ) : (
        <>
          <section className="teamProposalHero">
            <div>
              <p className="eyebrow">Voorgesteld team</p>
              <h2>{proposal.coverage}% dekking op verplichte skills</h2>
              <p>
                {proposal.requiredCovered}/{proposal.requiredTotal} verplichte skills zijn minimaal door een teamlid op niveau.
              </p>
            </div>
            <dl>
              <div>
                <dt>Teamleden</dt>
                <dd>{proposal.selected.length}</dd>
              </div>
              <div>
                <dt>Deels aanwezig</dt>
                <dd>{proposal.partialCount}</dd>
              </div>
              <div>
                <dt>Risico's</dt>
                <dd>{proposal.missing.length}</dd>
              </div>
            </dl>
          </section>

          <section className="teamProposalGrid">
            <article className="panel">
              <div className="panelHeader compactHeader">
                <div>
                  <p className="eyebrow">Topteam</p>
                  <h2>Beste kandidaten</h2>
                </div>
              </div>
              <div className="teamMemberList">
                {proposal.selected.map((result, index) => (
                  <div className="teamMemberCard" key={result.employeeId}>
                    <span>{index + 1}</span>
                    <div>
                      <strong>{result.employeeName}</strong>
                      <small>
                        {result.requiredSkillsMet}/{result.requiredSkillsTotal} verplicht op niveau | gemiddeld{" "}
                        {result.averageCurrentLevel ?? "-"}
                      </small>
                    </div>
                    <b>{result.matchScore}%</b>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel">
              <div className="panelHeader compactHeader">
                <div>
                  <p className="eyebrow">Aandacht</p>
                  <h2>Resterende gaps</h2>
                </div>
              </div>
              {proposal.missing.length === 0 ? (
                <div className="emptyState compactEmptyState">
                  <h2>Geen kritieke gaps</h2>
                  <p>Het voorgestelde team dekt de verplichte skills.</p>
                </div>
              ) : (
                <div className="actionList">
                  {proposal.missing.map((item) => (
                    <div className="actionItem" key={item.skillName}>
                      <strong>{item.skillName}</strong>
                      <span>
                        Beste score {item.bestCurrent ?? "-"} / gewenst {item.requiredLevel}
                      </span>
                      <span className="gapPill gapWarning">Ontwikkel of voeg expertise toe</span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          </section>

          <section className="matchResults">
            <div className="panelHeader">
              <div>
                <p className="eyebrow">Alle kandidaten</p>
                <h2>Individuele matchscores</h2>
              </div>
            </div>
            {matching.results.map((result) => (
              <article className="panel matchCard" key={result.employeeId}>
                <div className="matchHeader">
                  <div>
                    <h2>{result.employeeName}</h2>
                    <p className="mutedText">
                      {result.requiredSkillsMet}/{result.requiredSkillsTotal} verplichte skills voldaan
                    </p>
                  </div>
                  <strong>{result.matchScore}%</strong>
                </div>

                <dl className="matchStats">
                  <div>
                    <dt>Verplicht nog niet op niveau</dt>
                    <dd>{result.missingRequiredCount}</dd>
                  </div>
                  <div>
                    <dt>Wenselijk voldaan</dt>
                    <dd>
                      {result.desiredSkillsMet}/{result.desiredSkillsTotal}
                    </dd>
                  </div>
                  <div>
                    <dt>Gemiddeld niveau</dt>
                    <dd>{result.averageCurrentLevel ?? "-"}</dd>
                  </div>
                </dl>

                <ul className="explanationList">
                  {result.explanation.map((item) => (
                    <li key={item.skillId}>
                      <span>{item.skillName}</span>
                      <strong>
                        {statusLabel(item.status)} | huidig {item.currentLevel ?? "-"} / gewenst {item.requiredLevel}
                      </strong>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>
        </>
      )}
    </AppShell>
  );
}
