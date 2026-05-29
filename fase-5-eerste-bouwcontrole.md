# Fase 5 - Eerste bouwcontrole

## 1. Doel

Deze fase controleert of de technische basis uit fase 4 daadwerkelijk installeerbaar en compileerbaar is.

## 2. Uitgevoerde stappen

### Dependencies installeren

Status: geslaagd.

Opmerking:

- npm gebruikte eerst de standaard cache buiten de projectmap.
- Dat gaf een permissiefout.
- Daarna is de cache tijdelijk naar `.npm-cache` binnen de projectmap gezet.
- Installatie is daarna gelukt.

### Prisma client genereren

Status: geslaagd.

Uitgevoerd:

```bash
npm run db:generate
```

Resultaat:

- Prisma schema is geldig genoeg om een client te genereren.
- Prisma Client is aangemaakt.

### API build

Status: geslaagd.

Uitgevoerd:

```bash
npm run build -w apps/api
```

Resultaat:

- NestJS API compileert.
- Buildoutput staat in `apps/api/dist`.

### Web build

Status: geslaagd.

Uitgevoerd:

```bash
npm run build -w apps/web
```

Resultaat:

- Next.js frontend compileert.
- Dashboard-placeholder wordt als statische pagina gebouwd.
- Buildoutput staat in `apps/web/.next`.

## 3. Niet volledig uitgevoerd

### PostgreSQL starten via Docker

Status: niet uitgevoerd.

Reden:

Docker is op deze machine niet beschikbaar via de terminal:

```text
docker: The term 'docker' is not recognized
```

Gevolg:

- PostgreSQL-container is niet gestart.
- Prisma migratie is nog niet uitgevoerd.
- Seeddata is nog niet naar een echte database geschreven.

### API health endpoint runtime-test

Status: niet volledig uitgevoerd.

Reden:

Een achtergrondproces starten voor de lokale API werd door de sandbox geblokkeerd.

Wel gecontroleerd:

- API compileert;
- `apps/api/dist/main.js` bestaat.

## 4. Kleine correcties

Aangepast:

- `.npm-cache/` toegevoegd aan `.gitignore`;
- verouderde Prisma-seedconfig uit `packages/database/package.json` verwijderd om waarschuwingen te verminderen.

## 5. Open punten

Voor een volledige lokale run is nog nodig:

1. Docker Desktop installeren of beschikbaar maken in PATH.
2. PostgreSQL starten:

```bash
docker compose up -d postgres
```

3. Migratie draaien:

```bash
npm run db:migrate
```

4. Seeddata laden:

```bash
npm run db:seed
```

5. API starten:

```bash
npm run dev:api
```

6. Webapp starten:

```bash
npm run dev:web
```

## 6. Resultaat

De codebasis is nu geen los ontwerp meer, maar een installeerbare en compileerbare monorepo.

Geslaagd:

- dependencies geïnstalleerd;
- Prisma schema gevalideerd via generate;
- API build geslaagd;
- web build geslaagd;
- basisstructuur staat;
- eerste dashboard-placeholder bestaat.

Nog geblokkeerd:

- echte database-migratie;
- seed naar database;
- runtime-test met lokale server.

## 7. Volgende bouwfase

Zodra PostgreSQL beschikbaar is, is de volgende stap:

**Mijlpaal 1 afronden: database migreren en seeddata laden.**

Daarna:

1. database service toevoegen aan API;
2. tenantcontext toevoegen;
3. eerste medewerkers API bouwen;
4. eerste medewerkersscherm koppelen aan API.
