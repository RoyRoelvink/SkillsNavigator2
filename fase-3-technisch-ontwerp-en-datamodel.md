# Fase 3 - Technisch ontwerp en datamodel

## 1. Doel van deze fase

Dit document vertaalt het functioneel ontwerp naar een technische basis voor de MVP van SkillsNavigator.

Het doel is om vast te leggen:

- aanbevolen technische stack;
- datamodel;
- relaties tussen entiteiten;
- tenantisolatie;
- autorisatie;
- API-structuur;
- matchinglogica;
- AI-integratie;
- rapportage-aanpak;
- deploymentkeuzes;
- Europese alternatieven.

Dit document is bedoeld als basis voor de eerste echte bouwfase.

## 2. Architectuurprincipes

### 2.1 Cloud-portable

De applicatie moet op Azure kunnen draaien, maar ook op Europese aanbieders zoals Scaleway, OVHcloud, Exoscale, IONOS of STACKIT.

Daarom:

- gebruik PostgreSQL als primaire database;
- gebruik containers voor backend en frontend;
- gebruik S3-compatible object storage waar mogelijk;
- gebruik OpenID Connect voor authenticatie;
- koppel AI via een abstractielaag;
- voorkom harde afhankelijkheid van cloudspecifieke functies in de kernlogica.

### 2.2 Backend als bron van waarheid

Belangrijke logica hoort in de backend, niet in de frontend.

Voorbeelden:

- autorisatie;
- tenantfiltering;
- matching;
- scoreberekening;
- validatie;
- importvalidatie;
- auditlog;
- AI-aanroepen.

### 2.3 IDs boven namen

Alle koppelingen lopen via technische IDs.

Namen van medewerkers, functies, afdelingen en skills zijn wijzigbare labels. Ze mogen nooit de primaire koppelsleutel zijn.

### 2.4 Multi-tenant vanaf dag een

Elke klant is een tenant. Vrijwel alle klantdata krijgt een `tenant_id`.

De applicatie mag nooit op frontendfilters vertrouwen voor datasegregatie. Tenantfiltering gebeurt verplicht in backend en databasequeries.

### 2.5 Uitlegbaar en auditeerbaar

Omdat het gaat over medewerkers, beoordelingen, potentieel en matching, moet de applicatie uitlegbaar zijn.

Daarom:

- matchscore opsplitsen in componenten;
- wijzigingen loggen;
- definitieve beoordelingen beschermen;
- AI-output altijd als suggestie behandelen.

## 3. Aanbevolen technische stack

## 3.1 Voorkeursstack

Aanbevolen:

- **Frontend:** Next.js met React en TypeScript
- **Backend:** NestJS met TypeScript of .NET
- **Database:** PostgreSQL
- **ORM:** Prisma bij TypeScript-stack, Entity Framework bij .NET-stack
- **Authenticatie:** OpenID Connect
- **Bestandsopslag:** S3-compatible object storage
- **Queue/background jobs:** later BullMQ/Redis of cloud queue
- **AI:** provider-adapter, eerst één provider implementeren
- **Deployment:** container-based

## 3.2 Advies keuze backend

Voor dit product adviseer ik **TypeScript end-to-end**:

- Next.js frontend;
- NestJS backend;
- Prisma ORM;
- PostgreSQL.

Reden:

- sneller ontwikkelen;
- één taal voor frontend en backend;
- Prisma is prettig voor snel itereren op datamodel;
- brede beschikbaarheid van libraries voor auth, imports, exports en AI;
- makkelijk te containeriseren.

.NET blijft een prima alternatief als je vooral met Microsoft-georiënteerde ontwikkelaars of klanten werkt. Functioneel verandert het datamodel niet.

## 4. Globale systeemopzet

Componenten:

1. Webapp
2. Backend API
3. PostgreSQL database
4. Object storage
5. Auth provider
6. AI provider
7. Background worker
8. Monitoring/logging

### 4.1 Webapp

Taken:

- UI tonen;
- formulieren;
- tabellen;
- filters;
- validatiefouten tonen;
- sessie beheren;
- API aanroepen.

Niet in frontend:

- tenantbeslissingen;
- autorisatie als enige beveiligingslaag;
- matchinglogica;
- AI-aanroepen rechtstreeks naar provider.

### 4.2 Backend API

Taken:

- data lezen/schrijven;
- tenantcontext afdwingen;
- rechten controleren;
- matching uitvoeren;
- imports verwerken;
- exports maken;
- AI-aanroepen;
- auditlog schrijven.

### 4.3 Background worker

Voor MVP optioneel, maar voorbereiden.

Gebruik voor:

- grote imports;
- exports;
- AI-suggesties als async taak;
- rapportagepreparatie;
- later notificaties.

## 5. Datamodel overzicht

Het datamodel bestaat uit deze domeinen:

1. Tenant en gebruikers
2. Organisatie
3. Medewerkers
4. Skills
5. Skillprofielen / skillkaarten
6. Skillscans
7. Vlootschouw
8. Matching
9. Imports/exports
10. Auditlog
11. Configuratie

## 6. Tabellen MVP

## 6.1 Tenant en gebruikers

### `tenants`

Doel: klantomgeving.

Velden:

- `id`
- `name`
- `slug`
- `status`
- `country`
- `created_at`
- `updated_at`

Status:

- `active`
- `inactive`
- `trial`

### `users`

Doel: applicatiegebruikers.

Velden:

- `id`
- `email`
- `display_name`
- `status`
- `preferred_locale`
- `created_at`
- `updated_at`

Let op: een user kan later toegang hebben tot meerdere tenants.

### `tenant_users`

Doel: koppeling tussen gebruiker en klantomgeving.

Velden:

- `id`
- `tenant_id`
- `user_id`
- `role`
- `status`
- `last_login_at`
- `created_at`
- `updated_at`

Rollen:

- `admin`
- `hr`
- `manager`
- `project_user`
- `viewer`

### `external_identities`

Doel: login via Microsoft of andere identity provider.

Velden:

- `id`
- `user_id`
- `provider`
- `provider_subject`
- `provider_tenant_id`
- `email`
- `created_at`

Providers:

- `password`
- `microsoft_entra`
- later `google`, `saml`, `oidc_custom`

## 6.2 Organisatie

### `departments`

Doel: afdelingen.

Velden:

- `id`
- `tenant_id`
- `name`
- `description`
- `manager_employee_id`
- `status`
- `created_at`
- `updated_at`

### `job_roles`

Doel: functies.

Velden:

- `id`
- `tenant_id`
- `name`
- `description`
- `status`
- `created_at`
- `updated_at`

### `work_items`

Doel: projecten en opgaven als generiek object.

Velden:

- `id`
- `tenant_id`
- `type`
- `name`
- `description`
- `owner_user_id`
- `owner_employee_id`
- `status`
- `start_date`
- `end_date`
- `created_at`
- `updated_at`

Types:

- `project`
- `assignment`

Status:

- `draft`
- `active`
- `completed`
- `archived`

## 6.3 Medewerkers

### `employees`

Doel: medewerkers.

Velden:

- `id`
- `tenant_id`
- `employee_number`
- `external_key`
- `display_name`
- `email`
- `job_role_id`
- `department_id`
- `manager_employee_id`
- `fte`
- `weekly_hours`
- `status`
- `start_date`
- `end_date`
- `created_at`
- `updated_at`

Status:

- `active`
- `inactive`
- `out_of_scope`

Regels:

- hard delete vermijden;
- historische beoordelingen blijven bestaan;
- e-mail uniek per tenant indien gevuld;
- `external_key` gebruiken voor imports en toekomstige HR-koppelingen.

## 6.4 Skills

### `skill_categories`

Doel: ordening van skills.

Velden:

- `id`
- `tenant_id`
- `name`
- `description`
- `sort_order`
- `created_at`
- `updated_at`

### `skills`

Doel: centrale skillbibliotheek.

Velden:

- `id`
- `tenant_id`
- `name`
- `normalized_name`
- `description`
- `category_id`
- `source`
- `external_source`
- `external_source_id`
- `status`
- `created_at`
- `updated_at`

Source:

- `manual`
- `import`
- `esco`
- `ai`
- `system`

Status:

- `active`
- `inactive`
- `merged`

### `skill_aliases`

Doel: synoniemen en alternatieve schrijfwijzen.

Velden:

- `id`
- `tenant_id`
- `skill_id`
- `alias`
- `normalized_alias`
- `created_at`

### `skill_merges`

Doel: later kunnen vastleggen dat skills zijn samengevoegd.

Velden:

- `id`
- `tenant_id`
- `source_skill_id`
- `target_skill_id`
- `merged_by_user_id`
- `merged_at`
- `reason`

MVP kan samenvoegen nog beperkt of alleen administratief ondersteunen.

## 6.5 Skillprofielen / skillkaarten

In de techniek gebruiken we de term `skill_profiles`. In de UI kan dit gewoon "skillkaart" blijven.

### `skill_profiles`

Doel: skillkaart voor functie, afdeling of project/opgave.

Velden:

- `id`
- `tenant_id`
- `target_type`
- `target_id`
- `name`
- `description`
- `status`
- `owner_user_id`
- `created_at`
- `updated_at`
- `activated_at`

Target types:

- `job_role`
- `department`
- `work_item`

Status:

- `draft`
- `active`
- `archived`

Regel:

- per actief target maximaal één actieve skillkaart;
- oude skillkaarten kunnen gearchiveerd blijven.

### `skill_profile_requirements`

Doel: benodigde skills op een skillkaart.

Velden:

- `id`
- `tenant_id`
- `skill_profile_id`
- `skill_id`
- `required_level`
- `weight`
- `requirement_type`
- `description`
- `source`
- `sort_order`
- `created_at`
- `updated_at`

Requirement type:

- `required`
- `desired`

Source:

- `manual`
- `library`
- `ai`
- `import`

Regel:

- combinatie `skill_profile_id` + `skill_id` is uniek.

## 6.6 Skillscans

### `skill_assessments`

Doel: koprecord van een skillscan.

Velden:

- `id`
- `tenant_id`
- `employee_id`
- `skill_profile_id`
- `basis_type`
- `basis_id`
- `assessment_date`
- `status`
- `assessor_user_id`
- `notes`
- `created_at`
- `updated_at`
- `finalized_at`

Basis types:

- `job_role`
- `department`
- `work_item`

Status:

- `draft`
- `final`
- `archived`

### `skill_assessment_scores`

Doel: score per skill binnen een skillscan.

Velden:

- `id`
- `tenant_id`
- `skill_assessment_id`
- `skill_id`
- `required_level_snapshot`
- `current_level`
- `growth_potential`
- `notes`
- `created_at`
- `updated_at`

Regels:

- scores 1 tot 5;
- `required_level_snapshot` bewaren zodat historische scans begrijpelijk blijven als skillkaart later wijzigt;
- combinatie `skill_assessment_id` + `skill_id` is uniek.

## 6.7 Vlootschouw

### `talent_reviews`

Doel: vlootschouwmoment per medewerker.

Velden:

- `id`
- `tenant_id`
- `employee_id`
- `review_date`
- `cycle_name`
- `performance_score`
- `potential_score`
- `notes`
- `status`
- `reviewer_user_id`
- `created_at`
- `updated_at`
- `finalized_at`

Status:

- `draft`
- `final`
- `archived`

Scores:

- standaard 1 tot 5.

## 6.8 Matching

### `match_runs`

Doel: vastleggen van uitgevoerde matching.

Velden:

- `id`
- `tenant_id`
- `work_item_id`
- `skill_profile_id`
- `run_by_user_id`
- `filters_json`
- `created_at`

### `match_results`

Doel: resultaat per kandidaat.

Velden:

- `id`
- `tenant_id`
- `match_run_id`
- `employee_id`
- `match_score`
- `required_skills_total`
- `required_skills_met`
- `desired_skills_total`
- `desired_skills_met`
- `missing_required_count`
- `missing_desired_count`
- `average_current_level`
- `average_growth_potential`
- `explanation_json`
- `created_at`

MVP-keuze:

- matchresultaten mogen ook on-the-fly worden berekend;
- opslaan is handig voor export, reproduceerbaarheid en audit.

Advies: sla matchruns op vanaf MVP.

## 6.9 Imports en exports

### `import_jobs`

Doel: importhistorie.

Velden:

- `id`
- `tenant_id`
- `type`
- `status`
- `file_object_key`
- `created_by_user_id`
- `created_at`
- `completed_at`
- `summary_json`

Types:

- `employees`
- `skills`
- later `skill_profiles`

Status:

- `uploaded`
- `validated`
- `completed`
- `failed`

### `import_job_rows`

Doel: rijvalidatie en foutmeldingen.

Velden:

- `id`
- `tenant_id`
- `import_job_id`
- `row_number`
- `status`
- `raw_data_json`
- `errors_json`
- `warnings_json`

### `export_jobs`

Doel: exporthistorie.

Velden:

- `id`
- `tenant_id`
- `type`
- `status`
- `file_object_key`
- `created_by_user_id`
- `created_at`
- `completed_at`

## 6.10 Auditlog

### `audit_log`

Doel: belangrijke wijzigingen volgen.

Velden:

- `id`
- `tenant_id`
- `actor_user_id`
- `action`
- `entity_type`
- `entity_id`
- `old_values_json`
- `new_values_json`
- `metadata_json`
- `created_at`

Log minimaal:

- medewerker aangemaakt/gewijzigd/gedeactiveerd;
- skill aangemaakt/gewijzigd/gedeactiveerd;
- skillkaart gewijzigd/geactiveerd;
- skillscan definitief gemaakt;
- vlootschouw definitief gemaakt;
- gebruiker/rol gewijzigd;
- import uitgevoerd.

## 6.11 Configuratie

### `tenant_settings`

Doel: instellingen per klant.

Velden:

- `id`
- `tenant_id`
- `key`
- `value_json`
- `created_at`
- `updated_at`

Voorbeelden:

- `skill_score_labels`
- `talent_review_labels`
- `microsoft_login_enabled`
- `ai_suggestions_enabled`
- `exports_enabled`

## 7. Relaties hoofdmodel

Kernrelaties:

- tenant heeft veel users via `tenant_users`;
- tenant heeft veel employees;
- employee hoort optioneel bij department en job_role;
- employee kan manager zijn van andere employees;
- job_role, department en work_item kunnen een skill_profile hebben;
- skill_profile heeft veel skill_profile_requirements;
- skill_profile_requirement verwijst naar skill;
- skill_assessment verwijst naar employee en skill_profile;
- skill_assessment_score verwijst naar skill_assessment en skill;
- talent_review verwijst naar employee;
- match_run verwijst naar work_item en skill_profile;
- match_result verwijst naar match_run en employee.

## 8. Databasekeuzes

### 8.1 PostgreSQL

PostgreSQL is de voorkeursdatabase.

Redenen:

- relationele data past goed bij het domein;
- sterk in constraints en transacties;
- JSONB beschikbaar voor flexibele velden;
- breed beschikbaar bij Europese en Amerikaanse clouds;
- goede ondersteuning door Prisma en .NET;
- later geschikt voor rapportage en analytics.

### 8.2 UUIDs

Gebruik UUIDs als primaire keys.

Voordelen:

- veilig in API URLs;
- handig bij imports en toekomstige integraties;
- minder voorspelbaar dan oplopende IDs.

### 8.3 Soft delete

Gebruik statusvelden in plaats van hard delete voor kernobjecten.

Hard delete alleen voor:

- conceptrecords zonder historie;
- tijdelijke importrijen na bewaartermijn;
- technische cache.

### 8.4 Timestamps

Alle kernrecords krijgen:

- `created_at`
- `updated_at`

Definitieve records krijgen daarnaast:

- `finalized_at`
- gebruiker die definitief maakte.

## 9. Tenantisolatie

MVP-aanpak:

- gedeelde database;
- gedeelde tabellen;
- elke klantrecord heeft `tenant_id`;
- backend voegt tenantfilter verplicht toe;
- alle API-routes draaien binnen actieve tenantcontext.

Waarom:

- eenvoudiger beheer;
- lagere kosten;
- sneller ontwikkelen;
- geschikt voor MVP en eerste klanten.

Extra bescherming:

- unieke constraints altijd inclusief `tenant_id`;
- service-layer checks;
- geautomatiseerde tests op tenantlekkage;
- optioneel later PostgreSQL Row Level Security.

Voorbeeld:

- skillnaam uniek per tenant: `(tenant_id, normalized_name)`;
- e-mail medewerker uniek per tenant: `(tenant_id, lower(email))`.

Later mogelijk:

- enterprise-klant op aparte database;
- aparte regio per klant;
- aparte encryptiesleutel per tenant.

## 10. Autorisatie

### 10.1 Authenticatie

Ondersteun:

- e-mail/wachtwoord of passwordless login;
- optioneel Microsoft Entra ID via OpenID Connect;
- later custom OIDC/SAML voor grotere klanten.

### 10.2 Autorisatie

Gebruik rolgebaseerde autorisatie in MVP.

Rollen:

- admin;
- hr;
- manager;
- project_user;
- viewer.

### 10.3 Scope voor leidinggevenden

Leidinggevende mag standaard:

- eigen medewerkers zien;
- medewerkers in eigen afdeling zien indien instelling actief;
- rapportages voor eigen scope zien.

Technische implementatie:

- policyfunctie berekent toegestane employee IDs;
- API gebruikt policy bij query.

### 10.4 Rechtenmatrix MVP

| Actie | Admin | HR | Manager | Project user | Viewer |
|---|---:|---:|---:|---:|---:|
| Medewerkers bekijken | Ja | Ja | Scope | Beperkt | Ja |
| Medewerkers wijzigen | Ja | Ja | Nee | Nee | Nee |
| Skills beheren | Ja | Ja | Nee | Nee | Nee |
| Skillkaarten beheren | Ja | Ja | Beperkt | Project/opgave | Nee |
| Skillscan invullen | Ja | Ja | Scope | Nee | Nee |
| Vlootschouw invullen | Ja | Ja | Scope | Nee | Nee |
| Matching uitvoeren | Ja | Ja | Optioneel | Ja | Nee |
| Rapportages bekijken | Ja | Ja | Scope | Beperkt | Ja |
| Gebruikers beheren | Ja | Nee | Nee | Nee | Nee |
| Instellingen beheren | Ja | Nee | Nee | Nee | Nee |

## 11. API-structuur

Gebruik REST API voor MVP. GraphQL is niet nodig.

Basis:

- `/api/auth`
- `/api/tenants`
- `/api/users`
- `/api/employees`
- `/api/departments`
- `/api/job-roles`
- `/api/work-items`
- `/api/skills`
- `/api/skill-profiles`
- `/api/skill-assessments`
- `/api/talent-reviews`
- `/api/matching`
- `/api/reports`
- `/api/imports`
- `/api/exports`
- `/api/settings`
- `/api/audit-log`

### 11.1 Voorbeeld endpoints

Medewerkers:

- `GET /api/employees`
- `POST /api/employees`
- `GET /api/employees/:id`
- `PATCH /api/employees/:id`
- `POST /api/employees/:id/deactivate`

Skillkaarten:

- `GET /api/skill-profiles`
- `POST /api/skill-profiles`
- `GET /api/skill-profiles/:id`
- `PATCH /api/skill-profiles/:id`
- `POST /api/skill-profiles/:id/activate`
- `POST /api/skill-profiles/:id/requirements`
- `PATCH /api/skill-profiles/:id/requirements/:requirementId`
- `DELETE /api/skill-profiles/:id/requirements/:requirementId`

Skillscan:

- `POST /api/skill-assessments/start`
- `GET /api/skill-assessments/:id`
- `PATCH /api/skill-assessments/:id`
- `POST /api/skill-assessments/:id/finalize`

Matching:

- `POST /api/matching/run`
- `GET /api/matching/runs/:id`
- `GET /api/matching/runs/:id/results`

AI:

- `POST /api/ai/skill-suggestions`

Imports:

- `POST /api/imports/employees/upload`
- `POST /api/imports/:id/validate`
- `POST /api/imports/:id/commit`
- `GET /api/imports/:id`

## 12. Matchinglogica MVP

### 12.1 Input

Input:

- `work_item_id`
- actieve skillkaart van project/opgave;
- actieve medewerkers binnen tenant;
- optionele filters;
- meest recente definitieve skillscan per medewerker per skill.

### 12.2 Berekening per skill

Voor elke requirement:

- required level ophalen;
- huidig niveau medewerker ophalen;
- requirement type bepalen: verplicht of wenselijk;
- gewicht ophalen.

Skillscore:

- ontbrekende score: 0;
- score lager dan gevraagd: gedeeltelijke punten;
- score gelijk of hoger: volledige punten;
- ontwikkelpotentieel apart tonen als signaal.

Eenvoudige formule:

```text
skill_ratio = min(current_level / required_level, 1)
weighted_skill_score = skill_ratio * weight * type_multiplier
```

Type multiplier:

- verplicht: 1.0
- wenselijk: 0.5

Totaalscore:

```text
match_score = sum(weighted_skill_score) / sum(max_possible_weighted_score) * 100
```

### 12.3 Uitleg

Bewaar in `explanation_json`:

- aanwezige verplichte skills;
- ontbrekende verplichte skills;
- aanwezige wenselijke skills;
- ontbrekende wenselijke skills;
- skills onder gewenst niveau;
- gebruikte scanmomenten;
- gemiddelde scores.

### 12.4 Belangrijke MVP-regels

- Alleen actieve medewerkers.
- Alleen definitieve skillscans.
- Gebruik meest recente score per medewerker en skill.
- Geen automatische teamplaatsing.
- Geen capaciteit of beschikbaarheid in score, hooguit tonen als veld als FTE bekend is.

## 13. AI-integratie

### 13.1 AI-doelen MVP

AI wordt alleen gebruikt voor:

- skillvoorstellen bij functie, afdeling of opgave;
- eventueel opschonen/herformuleren van skillomschrijvingen later.

Niet gebruiken voor:

- automatische beoordeling van medewerkers;
- automatische plaatsing in teams;
- beslissingen over potentieel;
- verborgen scoring.

### 13.2 AI-provider adapter

Maak een interne interface:

```text
AiSkillSuggestionProvider
- suggestSkills(input): SkillSuggestion[]
```

Input:

- tenant_id;
- target_type;
- target_name;
- target_description;
- existing_skills;
- language;

Output:

- skill name;
- description;
- category suggestion;
- confidence optional;
- reason optional.

### 13.3 Providerkeuze

Eerste implementatie kan met:

- OpenAI met Europese data residency indien passend;
- Azure OpenAI in EU-regio als Microsoft-klanten belangrijk zijn;
- Mistral AI als Europese provider;
- later Aleph Alpha of self-hosted model.

Advies:

- technisch abstraheren;
- contractueel per klant kunnen kiezen;
- AI-suggesties loggen zonder onnodig persoonsgegevens te sturen.

### 13.4 Privacyregels AI

Voor skillvoorstellen is meestal geen medewerkerdata nodig.

Stuur bij voorkeur alleen:

- functie/opgavenaam;
- omschrijving;
- bestaande skillnamen.

Vermijd:

- namen van medewerkers;
- beoordelingsscores;
- gevoelige HR-notities.

## 14. Rapportage

### 14.1 MVP-aanpak

Rapportages worden eerst via backendqueries geleverd.

Geen aparte datawarehouse nodig in MVP.

Rapportages:

- medewerkers per functie/afdeling;
- ontbrekende skillscans;
- skilldekking;
- gemiddelde skillscore;
- vlootschouwmatrix;
- matchingexport.

### 14.2 Later

Later mogelijk:

- materialized views;
- aparte analytics schema;
- Power BI dataset;
- Metabase/Superset;
- datawarehouse.

## 15. Import en export

### 15.1 Import MVP

Start met medewerkerimport.

Formaat:

- Excel;
- CSV.

Stappen:

1. Upload naar object storage.
2. Preview en kolomherkenning.
3. Validatie.
4. Fouten tonen.
5. Commit.
6. Importlog opslaan.

### 15.2 Importstrategie

Gebruik `external_key` voor upserts.

Als `external_key` ontbreekt:

- match op e-mail;
- als e-mail ontbreekt, alleen nieuwe medewerker maken na expliciete bevestiging.

### 15.3 Export MVP

Ondersteun CSV/Excel-export voor:

- medewerkers;
- skillkaarten;
- skillscanoverzicht;
- vlootschouwmatrix;
- matchingresultaten.

## 16. Security en privacy

### 16.1 Minimale maatregelen MVP

- HTTPS verplicht;
- wachtwoorden nooit zelf plaintext opslaan;
- password hashing via bewezen auth library indien eigen login;
- RBAC;
- tenantfiltering;
- auditlog;
- soft delete;
- databasebackups;
- secrets in secret manager of environment variables;
- least privilege database user;
- logging zonder gevoelige inhoud waar mogelijk.

### 16.2 AVG/GDPR aandachtspunten

Gegevens zijn HR-gevoelig.

Belangrijk:

- verwerkersovereenkomst;
- dataclassificatie;
- bewaartermijnen;
- exportrecht;
- verwijder-/anonimiseerproces;
- auditlog;
- toegangsbeheer;
- subverwerkers inzichtelijk.

### 16.3 Gevoelige velden

Extra zorgvuldig:

- vlootschouwscores;
- potentieel;
- toelichtingen;
- skillbeoordelingen;
- matchinguitkomsten.

Advies:

- geen onnodige persoonsgegevens naar AI;
- toelichtingen niet gebruiken in AI zonder expliciete keuze;
- goed nadenken over wie potentieel-scores mag zien.

## 17. Deploymentkeuze

## 17.1 Startadvies

Start met eenvoudige containerdeployment.

Optie A:

- Azure Container Apps;
- Azure Database for PostgreSQL;
- Azure Blob Storage;
- Entra ID optioneel.

Optie B:

- Scaleway/OVHcloud/Exoscale/STACKIT compute of managed containers;
- managed PostgreSQL;
- S3-compatible object storage;
- Keycloak/Auth-provider of hosted auth-oplossing.

### Advies

Ontwikkel cloud-portable en kies eerste hosting pragmatisch.

Voor eerste Nederlandse klanten is Azure commercieel makkelijk als zij Microsoft-minded zijn. Voor privacybewuste positionering is een Europese provider interessant. De applicatie moet beide aankunnen.

## 17.2 Europese opties

Geschikte Europese aanbieders:

- Scaleway;
- OVHcloud;
- Exoscale;
- IONOS;
- STACKIT;
- Hetzner voor compute, maar let op managed database-aanbod en beheerlast.

Praktische voorkeursopties:

- **Scaleway:** developer-vriendelijk, managed PostgreSQL, object storage, containers/Kubernetes.
- **OVHcloud:** brede Europese cloud, managed PostgreSQL, object storage.
- **Exoscale:** Europese cloud met managed PostgreSQL en cloud-native diensten.
- **STACKIT:** sterk Europees/soeverein verhaal, vooral interessant voor publieke/enterprise klanten.
- **Azure EU-regio:** sterk voor Microsoft-integratie, maar geen Europese aanbieder.

## 18. Omgevingen

Gebruik minimaal:

- development;
- staging;
- production.

Elke omgeving:

- eigen database;
- eigen object storage bucket/container;
- eigen secrets;
- eigen AI-configuratie;
- eigen monitoring.

## 19. Monitoring en beheer

MVP minimaal:

- applicatielogs;
- error tracking;
- database backup monitoring;
- uptime check;
- auditlog in applicatie;
- import/export jobstatus.

Later:

- performance metrics;
- tracing;
- security alerts;
- usage analytics per tenant.

## 20. Eerste technische backlog

### Fundament

1. Repo opzetten.
2. Docker setup.
3. PostgreSQL lokaal.
4. Prisma schema of EF model.
5. Migraties.
6. Seeddata.

### Auth en tenant

7. Loginbasis.
8. Tenantcontext.
9. Rollenmodel.
10. Autorisatie policies.

### Kernmodules

11. Medewerkers API.
12. Functies API.
13. Afdelingen API.
14. Projecten/opgaven API.
15. Skills API.
16. Skillkaarten API.
17. Skillscans API.
18. Vlootschouw API.
19. Matching API.

### Ondersteunend

20. Auditlog.
21. Import medewerkers.
22. Export CSV/Excel.
23. AI-skillvoorstellen.
24. Basisrapportages.

## 21. Mermaid ERD

```mermaid
erDiagram
    tenants ||--o{ tenant_users : has
    users ||--o{ tenant_users : belongs_to
    users ||--o{ external_identities : has
    tenants ||--o{ employees : owns
    tenants ||--o{ departments : owns
    tenants ||--o{ job_roles : owns
    tenants ||--o{ work_items : owns
    departments ||--o{ employees : contains
    job_roles ||--o{ employees : assigned_to
    employees ||--o{ employees : manages

    tenants ||--o{ skills : owns
    skill_categories ||--o{ skills : categorizes
    skills ||--o{ skill_aliases : has

    tenants ||--o{ skill_profiles : owns
    skill_profiles ||--o{ skill_profile_requirements : contains
    skills ||--o{ skill_profile_requirements : required_skill

    employees ||--o{ skill_assessments : assessed
    skill_profiles ||--o{ skill_assessments : basis
    skill_assessments ||--o{ skill_assessment_scores : contains
    skills ||--o{ skill_assessment_scores : scored_skill

    employees ||--o{ talent_reviews : reviewed
    work_items ||--o{ match_runs : matched
    match_runs ||--o{ match_results : contains
    employees ||--o{ match_results : candidate
```

## 22. Beslissingen voor start bouw

Aanbevolen besluiten:

1. Gebruik TypeScript end-to-end: Next.js + NestJS.
2. Gebruik PostgreSQL.
3. Gebruik Prisma als ORM.
4. Gebruik UUIDs.
5. Gebruik gedeelde database met `tenant_id`.
6. Gebruik REST API.
7. Gebruik rolgebaseerde autorisatie.
8. Start met medewerkerimport als eerste import.
9. Start met CSV/Excel-export.
10. Maak AI-provider verwisselbaar.
11. Bouw matching uitlegbaar en regelgebaseerd.
12. Kies eerste deployment later, maar bouw containerized.

## 23. Fase 3 Resultaat

Na fase 3 ligt vast:

- technische stack;
- datamodel;
- tenantstrategie;
- autorisatiestructuur;
- API-indeling;
- matchingformule;
- AI-integratieprincipe;
- rapportageaanpak;
- deploymentstrategie;
- eerste technische backlog.

Volgende fase: **bouwvoorbereiding en projectsetup**.

Daarin maken we:

- repositorystructuur;
- lokale ontwikkelomgeving;
- eerste database schema;
- eerste migraties;
- basisapp met login/tenantcontext;
- eerste CRUD-schermen voor medewerkers, functies, afdelingen en skills.
