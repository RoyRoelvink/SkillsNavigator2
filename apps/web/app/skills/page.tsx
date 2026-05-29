import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { getSkills } from "../../lib/api";
import { SkillsClient } from "./skills-client";

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  const skills = await getSkills();
  const usedInProfiles = skills.filter((skill) => skill._count.profileRequirements > 0).length;
  const scoredSkills = skills.filter((skill) => skill._count.assessmentScores > 0).length;
  const skillsWithDefinitions = skills.filter((skill) => skill.description?.trim()).length;
  const taxonomyCoverage = skills.length === 0 ? 0 : Math.round((usedInProfiles / skills.length) * 100);
  const scanCoverage = skills.length === 0 ? 0 : Math.round((scoredSkills / skills.length) * 100);
  const definitionCoverage = skills.length === 0 ? 0 : Math.round((skillsWithDefinitions / skills.length) * 100);
  const maturity = Math.min(100, Math.round((taxonomyCoverage + scanCoverage + definitionCoverage) / 3));

  return (
    <AppShell>
      <header className="topbar">
        <div>
          <p className="eyebrow">Module 2</p>
          <h1>Skill Intelligence</h1>
        </div>
        <Link className="primaryButton" href="/skills/nieuw">
          Skill toevoegen
        </Link>
      </header>

      <section className="skillIntelligenceHero">
        <div>
          <h2>Van losse skills naar een levende skilltaxonomie</h2>
          <p>
            Beheer skills per organisatie, genereer AI-voorstellen uit tekst en leg definities vast die later in
            skillkaarten, scans en matching worden hergebruikt.
          </p>
        </div>
        <div className="intelligenceScore">
          <span>Taxonomie volwassenheid</span>
          <strong>{maturity}%</strong>
        </div>
      </section>

      <section className="maturityPanel">
        <div>
          <p className="eyebrow">Uitleg volwassenheid</p>
          <h2>Wat betekent deze score?</h2>
          <p>
            De score combineert definitiedekking, gebruik in skillkaarten en aanwezigheid van scanscores. Hoe meer
            skills zijn gedefinieerd, genormeerd en gebruikt in scans, hoe betrouwbaarder de taxonomie.
          </p>
        </div>
        <div className="maturityBreakdown">
          <span>Definities {definitionCoverage}%</span>
          <progress max="100" value={definitionCoverage} />
          <span>Skillkaarten {taxonomyCoverage}%</span>
          <progress max="100" value={taxonomyCoverage} />
          <span>Scanscores {scanCoverage}%</span>
          <progress max="100" value={scanCoverage} />
        </div>
        <ul>
          {definitionCoverage < 80 ? <li>Vul definities aan voor skills zonder beschrijving.</li> : null}
          {taxonomyCoverage < 80 ? <li>Koppel meer skills aan skillkaarten voor functies, afdelingen en teams.</li> : null}
          {scanCoverage < 80 ? <li>Voer meer skillscans uit om de taxonomie te ijken op echte scores.</li> : null}
        </ul>
      </section>

      <section className="metricGrid" aria-label="Skill intelligence cijfers">
        <div>
          <span>Skills in bibliotheek</span>
          <strong>{skills.length}</strong>
        </div>
        <div>
          <span>Gebruikt in skillkaarten</span>
          <strong>{usedInProfiles}</strong>
        </div>
        <div>
          <span>Met scanscores</span>
          <strong>{scoredSkills}</strong>
        </div>
        <div>
          <span>AI-voorstellen</span>
          <strong>15</strong>
        </div>
      </section>

      <SkillsClient initialSkills={skills} />
    </AppShell>
  );
}
