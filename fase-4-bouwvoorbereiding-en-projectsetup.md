# Fase 4 - Bouwvoorbereiding en projectsetup

## 1. Doel van deze fase

Deze fase maakt de overgang van ontwerp naar bouw.

Doel:

- projectstructuur neerzetten;
- technische keuzes concretiseren;
- eerste database schema vastleggen;
- lokale ontwikkelomgeving voorbereiden;
- eerste bouwbacklog bepalen;
- zorgen dat de applicatie stap voor stap kan groeien zonder opnieuw te beginnen.

## 2. Gekozen startstack

Voor de eerste bouwversie gebruiken we:

- **Monorepo:** npm workspaces
- **Frontend:** Next.js met TypeScript
- **Backend:** NestJS met TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Lokale database:** Docker Compose met PostgreSQL
- **Auth:** voorbereid op OpenID Connect en Microsoft-login, maar nog niet volledig gebouwd
- **AI:** voorbereid via provider-adapter, nog niet gekoppeld in de eerste basis

Deze keuze volgt het advies uit fase 3: snel kunnen bouwen, cloud-portable blijven en later kunnen deployen op Azure of een Europese provider.

## 3. Repositorystructuur

Voorgestelde structuur:

```text
.
├── apps
│   ├── api
│   └── web
├── packages
│   └── database
├── docs
├── docker-compose.yml
├── package.json
├── .env.example
└── README.md
```

### `apps/web`

Frontend applicatie.

Later bevat dit:

- dashboard;
- medewerkersschermen;
- organisatiebeheer;
- skillbibliotheek;
- skillkaarten;
- skillscans;
- vlootschouw;
- matching;
- rapportages;
- beheer.

### `apps/api`

Backend API.

Later bevat dit:

- REST endpoints;
- tenantcontext;
- autorisatie;
- validatie;
- matchingservice;
- AI-service;
- import/export;
- auditlog.

### `packages/database`

Gedeelde database-definitie.

Bevat:

- Prisma schema;
- migraties;
- seeddata;
- database utilities.

## 4. Eerste technische mijlpalen

### Mijlpaal 1 - Fundament

Resultaat:

- monorepo staat;
- lokale PostgreSQL draait;
- Prisma schema bestaat;
- eerste migratie kan gemaakt worden;
- seeddata kan worden toegevoegd.

### Mijlpaal 2 - Backendbasis

Resultaat:

- API start lokaal;
- health endpoint werkt;
- tenantcontext voorbereid;
- eerste endpoints voor medewerkers, functies, afdelingen en skills.

### Mijlpaal 3 - Frontendbasis

Resultaat:

- webapp start lokaal;
- basislayout en navigatie;
- dashboard placeholder;
- eerste CRUD-schermen voor medewerkers en skills.

### Mijlpaal 4 - Eerste end-to-end flow

Resultaat:

- medewerker aanmaken;
- functie/afdeling kiezen;
- skill aanmaken;
- skillkaart maken;
- skillscan invullen.

## 5. Lokale ontwikkelomgeving

Benodigd:

- Node.js LTS;
- npm;
- Docker Desktop;
- PostgreSQL via Docker Compose.

Lokale services:

- PostgreSQL op poort `5432`;
- API op poort `4000`;
- webapp op poort `3000`.

## 6. Environment variabelen

Belangrijkste variabelen:

- `DATABASE_URL`
- `API_PORT`
- `WEB_APP_URL`
- `API_BASE_URL`
- `AUTH_SECRET`
- `OIDC_ENABLED`
- `MICROSOFT_CLIENT_ID`
- `MICROSOFT_CLIENT_SECRET`
- `MICROSOFT_TENANT_ID`
- `AI_PROVIDER`
- `AI_API_KEY`

In de eerste lokale versie zijn Microsoft-login en AI nog uitgeschakeld.

## 7. Eerste database scope

De eerste Prisma-versie bevat:

- tenants;
- users;
- tenant_users;
- departments;
- job_roles;
- work_items;
- employees;
- skill_categories;
- skills;
- skill_aliases;
- skill_profiles;
- skill_profile_requirements;
- skill_assessments;
- skill_assessment_scores;
- talent_reviews;
- match_runs;
- match_results;
- import_jobs;
- import_job_rows;
- export_jobs;
- audit_log;
- tenant_settings.

Dit is breed genoeg om de MVP te dragen, maar nog compact genoeg om iteratief te verbeteren.

## 8. Bouwvolgorde

Aanbevolen volgorde:

1. Database schema finaliseren.
2. Seeddata toevoegen voor demo-tenant en rollen.
3. Backend health endpoint.
4. Backend CRUD voor medewerkers.
5. Backend CRUD voor functies en afdelingen.
6. Backend CRUD voor skills.
7. Frontend basislayout.
8. Medewerkersoverzicht frontend.
9. Skillbibliotheek frontend.
10. Skillkaarten backend.
11. Skillkaarten frontend.
12. Skillscan flow.
13. Vlootschouw flow.
14. Matching flow.

## 9. Wat nu bewust nog niet gebouwd wordt

Nog niet in de technische start:

- volledige loginflow;
- Microsoft-login;
- AI-aanroepen;
- bestandsimports;
- Excel-export;
- volledige autorisatie;
- styling/design system;
- productie-deployment;
- testsuite.

Deze onderdelen worden wel voorbereid in structuur en configuratie.

## 10. Eerste acceptatiecriteria bouwvoorbereiding

Deze fase is afgerond als:

- repositorystructuur bestaat;
- root `package.json` bestaat;
- Docker Compose voor PostgreSQL bestaat;
- `.env.example` bestaat;
- Prisma schema bestaat;
- README met startinstructies bestaat;
- volgende concrete bouwtaken duidelijk zijn.

## 11. Volgende stap

Na deze fase kan de eerste echte bouwstap starten:

**Mijlpaal 1: database en lokale basis draaiend maken.**

Daarvoor moeten de dependencies worden geïnstalleerd en moet Prisma de eerste migratie maken.
