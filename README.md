# SkillsNavigator

SkillsNavigator is een SaaS-app voor Nederlandse organisaties die medewerkers, skills, skillkaarten, skillscans, vlootschouw en matching willen combineren.

## Documenten

- [Fase 1 - Productdefinitie](./fase-1-productdefinitie.md)
- [Fase 2 - Functioneel ontwerp](./fase-2-functioneel-ontwerp.md)
- [Fase 3 - Technisch ontwerp en datamodel](./fase-3-technisch-ontwerp-en-datamodel.md)
- [Fase 4 - Bouwvoorbereiding en projectsetup](./fase-4-bouwvoorbereiding-en-projectsetup.md)

## Projectstructuur

```text
apps/web              Frontend app
apps/api              Backend API
packages/database     Prisma database schema en migraties
docs                  Aanvullende technische documentatie
```

## Lokale start

Deze repository is voorbereid en de basis-build is gecontroleerd. Als npm buiten de projectmap geen cache mag schrijven, gebruik dan tijdelijk een lokale cache:

```powershell
$env:npm_config_cache = (Join-Path (Get-Location) '.npm-cache')
```

Verwachte stappen:

```bash
npm install
docker compose up -d
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Let op: Docker moet beschikbaar zijn voor de lokale PostgreSQL-container.

Lokale poorten:

- Webapp: `http://localhost:3000`
- API: `http://localhost:4000`
- PostgreSQL: `localhost:5432`

## Eerste bouwfocus

1. Database migratie maken.
2. Demo-tenant en seeddata toevoegen.
3. API health endpoint bouwen.
4. CRUD voor medewerkers, functies, afdelingen en skills bouwen.
5. Basis frontend met navigatie en eerste tabellen bouwen.
