import { getCurrentTenant, getDashboardSummary, getTenants } from "../lib/api";
import { AppShell } from "../components/app-shell";
import { ConfirmSubmitButton } from "../components/confirm-submit-button";
import Link from "next/link";
import { createTenantAction, deleteTenantAction } from "./actions";

export const dynamic = "force-dynamic";

const suiteModules = [
  {
    number: "1",
    title: "Workforce Core",
    subtitle: "De basis op orde",
    description: "Medewerkers, functies, teams en rollen als betrouwbaar fundament.",
    href: "/medewerkers",
    status: "Actief",
    tone: "blue",
    bullets: ["Medewerkersbeheer", "Functies en afdelingen", "Organisatiecontext"],
  },
  {
    number: "2",
    title: "Skill Intelligence",
    subtitle: "Inzicht in wat mensen kunnen",
    description: "Skillbibliotheek, skillkaarten en gaps tussen nodig en aanwezig.",
    href: "/skills",
    status: "Actief",
    tone: "teal",
    bullets: ["Skilltaxonomie", "Skillkaarten", "Skill gaps"],
  },
  {
    number: "3",
    title: "Talent Intelligence",
    subtitle: "Vlootschouw en potentieel",
    description: "Presteren, potentieel, groei en risico's gestructureerd in beeld.",
    href: "/vlootschouw",
    status: "Actief",
    tone: "purple",
    bullets: ["9-grid", "Talentreviews", "Risico op uitstroom"],
  },
  {
    number: "4",
    title: "AI Workforce Advisor",
    subtitle: "Intelligente HR-copilot",
    description: "Adviezen, signalen en verklaringen op basis van workforce-data.",
    href: "/matching",
    status: "Basis aanwezig",
    tone: "indigo",
    bullets: ["Slimme matching", "Skill gaps", "Aanbevelingen"],
  },
  {
    number: "5",
    title: "Workforce Marketplace",
    subtitle: "Talent koppelen aan werk",
    description: "Projecten en opgaven matchen met beschikbare kennis en capaciteit.",
    href: "/matching",
    status: "Volgende bouwstap",
    tone: "green",
    bullets: ["Projecten", "Opgaven", "Teamvoorstellen"],
  },
  {
    number: "6",
    title: "Learning & Growth",
    subtitle: "Ontwikkelen wat nodig is",
    description: "Leerpaden en ontwikkeladviezen vanuit skill gaps en ambities.",
    status: "Later",
    tone: "amber",
    bullets: ["Leerpaden", "Ontwikkeladvies", "Voortgang"],
  },
  {
    number: "7",
    title: "Strategic Workforce Planning",
    subtitle: "Vooruitkijken op behoefte",
    description: "Toekomstige skills, formatie en strategische personeelsplanning.",
    status: "Later",
    tone: "red",
    bullets: ["Toekomstige vraag", "Kraptes", "Scenario's"],
  },
  {
    number: "8",
    title: "Organizational Intelligence",
    subtitle: "Samenwerking begrijpen",
    description: "Inzicht in netwerken, sleutelpersonen en verborgen talent.",
    status: "Later",
    tone: "cyan",
    bullets: ["Netwerken", "Experts", "Teamdynamiek"],
  },
  {
    number: "9",
    title: "Scenario Engine",
    subtitle: "Simuleren en voorspellen",
    description: "Wat-als scenario's voor capaciteit, risico's en veranderopgaven.",
    status: "Later",
    tone: "orange",
    bullets: ["Wat-als", "Impact", "Risicoanalyse"],
  },
  {
    number: "10",
    title: "Executive Insights",
    subtitle: "Van data naar sturing",
    description: "Dashboards en KPI's voor management en strategische besluitvorming.",
    status: "Later",
    tone: "navy",
    bullets: ["KPI's", "Dashboards", "Bestuursinformatie"],
  },
];

export default async function HomePage() {
  const [summary, currentTenant, tenants] = await Promise.all([
    getDashboardSummary(),
    getCurrentTenant(),
    getTenants(),
  ]);

  return (
    <AppShell>
      <header className="suiteHero">
        <div>
          <p className="eyebrow">AI Workforce Intelligence Platform</p>
          <h1>SkillsNavigator Suite</h1>
          <p>
            Een geintegreerd platform voor inzicht, groei en toekomstbestendige
            organisaties. De kernmodules zijn verbonden rond medewerkers,
            skills, talent, matching en strategische sturing.
          </p>
        </div>
        <Link className="primaryButton" href="/matching">
          Start met matching
        </Link>
      </header>

      <section className="organizationContext" aria-label="Organisatiecontext">
        <div>
          <p className="eyebrow">Organisatiecontext</p>
          <h2>{currentTenant.name}</h2>
          <p>
            De applicatie is voorbereid op meerdere organisaties. In deze demo werk je binnen deze organisatie;
            rollen zoals beheerder, HR, directeur en manager worden hier straks aan gekoppeld.
          </p>
        </div>
        <div className="organizationSelector">
          <label>
            <span>Actieve organisatie</span>
            <select defaultValue={currentTenant.id}>
              {tenants.map((tenant) => (
                <option key={tenant.id} value={tenant.id}>
                  {tenant.name}
                </option>
              ))}
            </select>
          </label>
          <dl>
            <div>
              <dt>Afdelingen</dt>
              <dd>{currentTenant._count.departments}</dd>
            </div>
            <div>
              <dt>Teams</dt>
              <dd>{currentTenant._count.teams}</dd>
            </div>
            <div>
              <dt>Functies</dt>
              <dd>{currentTenant._count.jobRoles}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="organizationManagement">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Organisatiebeheer</p>
            <h2>Organisaties beheren</h2>
            <p>Voeg demo-organisaties toe of verwijder lege organisaties. Organisaties met data worden beschermd.</p>
          </div>
        </div>
        <div className="organizationManagementGrid">
          <form action={createTenantAction} className="organizationCreateForm">
            <label>
              <span>Nieuwe organisatie</span>
              <input name="name" placeholder="Bijvoorbeeld: Gemeente Voorbeeld" required />
            </label>
            <label>
              <span>Korte code</span>
              <input name="slug" placeholder="Optioneel" />
            </label>
            <input name="country" type="hidden" value="NL" />
            <button type="submit">Organisatie toevoegen</button>
          </form>
          <div className="organizationList">
            {tenants.map((tenant) => {
              const dependencyCount =
                tenant._count.departments + tenant._count.teams + tenant._count.jobRoles + tenant._count.employees;
              return (
                <article key={tenant.id}>
                  <div>
                    <strong>{tenant.name}</strong>
                    <span>
                      {tenant._count.employees} medewerkers | {tenant._count.departments} afdelingen |{" "}
                      {tenant._count.teams} teams
                    </span>
                  </div>
                  <form action={deleteTenantAction.bind(null, tenant.id)}>
                    <ConfirmSubmitButton
                      className="smallDangerButton"
                      message={
                        dependencyCount > 0
                          ? "Deze organisatie bevat nog data. Verwijderen zal worden geweigerd totdat de data is opgeschoond."
                          : `Weet je zeker dat je ${tenant.name} wilt verwijderen?`
                      }
                    >
                      Verwijderen
                    </ConfirmSubmitButton>
                  </form>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="metricGrid suiteMetrics" aria-label="Kerncijfers">
        <div>
          <span>Actieve medewerkers</span>
          <strong>{summary.activeEmployees}</strong>
        </div>
        <div>
          <span>Skills</span>
          <strong>{summary.skills}</strong>
        </div>
        <div>
          <span>Skillkaarten</span>
          <strong>{summary.activeSkillProfiles}</strong>
        </div>
        <div>
          <span>Open scans</span>
          <strong>{summary.openAssessments}</strong>
        </div>
      </section>

      <section className="suitePrinciples" aria-label="Platformprincipes">
        <span>AI-gedreven</span>
        <span>Datagedreven inzichten</span>
        <span>Mens centraal</span>
        <span>Toekomstgericht</span>
      </section>

      <section className="flowGuidePanel" aria-label="Aanbevolen werkvolgorde">
        <div>
          <p className="eyebrow">Werkvolgorde</p>
          <h2>Van basisdata naar inzicht</h2>
          <p>Gebruik deze route als houvast wanneer je een nieuwe organisatie inricht.</p>
        </div>
        <ol>
          <li>
            <strong>Medewerkers importeren</strong>
            <span>Controleer functies, afdelingen en teams.</span>
          </li>
          <li>
            <strong>Skillkaarten maken</strong>
            <span>Leg per functie, afdeling of team vast wat nodig is.</span>
          </li>
          <li>
            <strong>Skillscans invullen</strong>
            <span>Score medewerkers en bewaak ontbrekende scans.</span>
          </li>
          <li>
            <strong>Matrix analyseren</strong>
            <span>Bekijk gaps, overschot en ontwikkelkansen.</span>
          </li>
        </ol>
      </section>

      <section className="suiteGrid" aria-label="Modules">
        {suiteModules.map((module) => {
          const card = (
            <article className={`suiteCard tone-${module.tone}`}>
              <div className="suiteCardHeader">
                <span className="moduleNumber">{module.number}</span>
                <span className="moduleStatus">{module.status}</span>
              </div>
              <h2>{module.title}</h2>
              <p className="moduleSubtitle">{module.subtitle}</p>
              <p className="moduleDescription">{module.description}</p>
              <ul>
                {module.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          );

          if (!module.href) {
            return (
              <div className="suiteCardLink disabledModule" key={module.number}>
                {card}
              </div>
            );
          }

          return (
            <Link className="suiteCardLink" href={module.href} key={module.number}>
              {card}
            </Link>
          );
        })}
      </section>

      <section className="suiteNextStep">
        <div>
          <p className="eyebrow">Volgende productstap</p>
          <h2>Workforce Marketplace uitbouwen</h2>
          <p>
            De logische volgende uitbreiding is projecten en opgaven vastleggen,
            benodigde skills bepalen en daar automatisch een passend teamvoorstel
            bij maken.
          </p>
        </div>
        <Link className="secondaryButton" href="/matching">
          Bekijk huidige matching
        </Link>
      </section>
    </AppShell>
  );
}
