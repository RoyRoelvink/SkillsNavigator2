# Fase 6 - Eerste API-modules

## 1. Doel

Deze fase voegt de eerste echte backendfunctionaliteit toe bovenop het Prisma-datamodel.

Gebouwd:

- database service;
- tenant-resolutie;
- CRUD-endpoints voor medewerkers;
- CRUD-endpoints voor afdelingen;
- CRUD-endpoints voor functies;
- CRUD-endpoints voor skills.

## 2. Nieuwe API-basis

Toegevoegd:

- `PrismaService`
- `normalizeName`
- `EmployeesController`
- `EmployeesService`
- `DepartmentsController`
- `DepartmentsService`
- `JobRolesController`
- `JobRolesService`
- `SkillsController`
- `SkillsService`

## 3. Tenantgedrag

De API ondersteunt voorlopig:

- tenant via header `x-tenant-id`;
- fallback naar demo-tenant met slug `demo`.

Let op:

De fallback werkt pas runtime als de database is gemigreerd en seeddata is geladen.

## 4. Endpoints

### Medewerkers

- `GET /employees`
- `GET /employees/:id`
- `POST /employees`
- `PATCH /employees/:id`
- `POST /employees/:id/deactivate`

### Afdelingen

- `GET /departments`
- `POST /departments`
- `PATCH /departments/:id`

### Functies

- `GET /job-roles`
- `POST /job-roles`
- `PATCH /job-roles/:id`

### Skills

- `GET /skills`
- `POST /skills`
- `PATCH /skills/:id`

## 5. Buildcontrole

Uitgevoerd:

```bash
npm run build -w apps/api
npm run build -w apps/web
```

Resultaat:

- API-build geslaagd.
- Web-build geslaagd.

## 6. Bewuste beperkingen

Nog niet toegevoegd:

- volledige requestvalidatie;
- nette foutafhandeling;
- OpenAPI/Swagger;
- authenticatie;
- volledige autorisatie;
- auditlog bij wijzigingen;
- runtime-test tegen echte database.

Deze onderdelen komen na het beschikbaar maken van PostgreSQL of zodra we de eerste end-to-end flow bouwen.

## 7. Volgende stap

Er zijn twee logische vervolgroutes.

### Route A - Database runtime afronden

Nodig:

- Docker Desktop of lokale PostgreSQL beschikbaar maken;
- `npm run db:migrate`;
- `npm run db:seed`;
- API runtime starten;
- endpoints testen met echte data.

### Route B - Frontend voorbereiden

Kan ook zonder database:

- API client helper maken;
- schermroutes toevoegen;
- medewerkersoverzicht als UI bouwen;
- skillbibliotheek als UI bouwen;
- later koppelen zodra API runtime beschikbaar is.

Advies:

Route A heeft de voorkeur, omdat echte databasefeedback belangrijk is. Als Docker lokaal nog niet lukt, kan Route B alvast door.
